import * as THREE from 'three';
import { Synth } from '../audio/synth';
import { CharacterView } from '../render/character';
import { Effects } from '../render/effects';
import { buildMapView, type MapView } from '../render/mapView';
import { ViewModel } from '../render/viewmodel';
import { eyeHeight } from '../sim/hitbox';
import { zoneAt } from '../sim/map';
import { angleDiff, clamp, lerp, yawTo } from '../sim/math';
import { RULES, Sim, TICK } from '../sim/sim';
import { emptyCommand, type Actor, type Command, type MatchConfig, type SimEvent } from '../sim/types';
import { WEAPONS, type Slot, type WeaponId } from '../sim/weapons';
import { HudStore, initialHud, type KillEntry, type RosterEntry, type Settings } from '../state/store';
import { Input } from '../state/input';

/** 每帧直写 DOM 的高频数据 */
export interface FrameInfo {
  sim: Sim;
  view: Actor;
  /** 准星半径（像素） */
  gap: number;
  scope: number;
  useProgress: number;
  hitAge: number;
  hitHead: boolean;
  hitKill: boolean;
  hurtAge: number;
  hurtAngle: number;
  /** 屏幕是否显示准星 */
  crosshair: boolean;
  dt: number;
}

export const BUY_LIST: WeaponId[] = ['harrow', 'lancet', 'longcall', 'minnow', 'hush', 'anvil'];
const SLOTS: Slot[] = ['primary', 'secondary', 'melee'];

export class Engine {
  readonly sim: Sim;
  readonly hud = new HudStore();
  readonly synth: Synth;
  readonly input: Input;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private sun = new THREE.DirectionalLight(0xffdcae, 3);
  private views: CharacterView[] = [];
  private map: MapView;
  private fx = new Effects();
  private vm: ViewModel;
  private frameSubs = new Set<(f: FrameInfo) => void>();
  private raf = 0;
  private last = 0;
  private acc = 0;
  private paused = true;
  private started = false;
  private disposed = false;
  private yaw = 0;
  private pitch = 0;
  private eyeH = 1.66;
  private fov = 78;
  private spectateId = -1;
  private deadFor = 0;
  private lastSlot: Slot = 'secondary';
  private hudIn = 0;
  private killKey = 0;
  private killTimes: number[] = [];
  private hitAt = -9;
  private hitHead = false;
  private hitKill = false;
  private hurtAt = -9;
  private hurtFrom = { x: 0, y: 0, z: 0 };
  private noticeUntil = 0;
  private clock = 0;
  private rosterKey = '';

  constructor(private host: HTMLElement, config: MatchConfig, private settings: Settings, synth: Synth) {
    this.synth = synth;
    this.sim = new Sim(config);
    this.renderer = new THREE.WebGLRenderer({ antialias: settings.quality === 'high', powerPreference: 'high-performance' });
    this.renderer.autoClear = false;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.92;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(this.renderer.domElement);
    this.camera = new THREE.PerspectiveCamera(settings.fov, 1, 0.06, 500);
    this.camera.rotation.order = 'YXZ';
    this.fov = settings.fov;

    this.scene.fog = new THREE.Fog(0xdcc6b4, 60, 260);
    this.scene.add(new THREE.HemisphereLight(0xcfe3ea, 0xa8917c, 1.65));
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.left = sc.bottom = -42; sc.right = sc.top = 42; sc.near = 1; sc.far = 160;
    this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.04;
    this.scene.add(this.sun, this.sun.target);
    this.map = buildMapView(this.sim.world.boxes);
    this.scene.add(this.map.group, this.fx.group);
    for (let i = 0; i < 10; i++) { const v = new CharacterView(); this.views.push(v); this.scene.add(v.root); }
    this.vm = new ViewModel(this.fx.flashTex);

    this.input = new Input(this.renderer.domElement);
    this.input.onLockChange = (l) => this.setPaused(!l);
    this.applySettings(settings);
    addEventListener('resize', this.resize);
    document.addEventListener('visibilitychange', this.onHide);
    this.resetView();
    this.hud.set({ ...initialHud, myTeam: config.team });
    this.raf = requestAnimationFrame(this.frame);
  }

  // ------------------------------------------------------------------ 生命周期
  /** 需在用户点击中调用，以便解锁音频与指针 */
  start() {
    this.started = true;
    this.synth.unlock();
    this.input.enabled = true;
    if (this.sim.config.spectate) { this.input.fallback = true; this.setPaused(false); } else this.input.lock();
    this.synth.roundStart();
  }

  private setPaused(p: boolean) {
    this.paused = p;
    if (p) this.synth.suspend(); else this.synth.resume();
    this.hud.set({ paused: p && this.started });
  }
  resume() { this.synth.unlock(); if (this.sim.config.spectate) { this.input.fallback = true; this.setPaused(false); } else this.input.lock(); }
  private onHide = () => { if (document.hidden) { this.input.unlock(); this.setPaused(true); } };

  applySettings(s: Settings) {
    this.settings = s;
    this.synth.setVolume(s.volume);
    const high = s.quality === 'high';
    if (this.renderer.shadowMap.enabled !== high) {
      this.renderer.shadowMap.enabled = high;
      this.scene.traverse((o) => { const m = (o as THREE.Mesh).material; if (m && !Array.isArray(m)) m.needsUpdate = true; });
    }
    this.renderer.setPixelRatio(high ? Math.min(devicePixelRatio, 1.75) : Math.min(devicePixelRatio, 1) * 0.8);
    this.resize();
  }

  private resize = () => {
    const w = this.host.clientWidth || innerWidth, h = this.host.clientHeight || innerHeight;
    this.renderer.setSize(w, h);
    this.camera.aspect = this.vm.camera.aspect = w / h;
    this.camera.updateProjectionMatrix(); this.vm.camera.updateProjectionMatrix();
  };

  onFrame(f: (i: FrameInfo) => void) { this.frameSubs.add(f); return () => { this.frameSubs.delete(f); }; }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    removeEventListener('resize', this.resize);
    document.removeEventListener('visibilitychange', this.onHide);
    this.input.onLockChange = () => {};
    this.input.dispose();
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh && !(o as THREE.Sprite).isSprite) return;
      const mat = m.material as THREE.Material & { map?: THREE.Texture | null };
      mat.map?.dispose(); mat.dispose();
      m.geometry?.dispose();
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  // ------------------------------------------------------------------ 视角对象
  private get viewActor(): Actor {
    const c = this.sim.actors[this.sim.controlledId];
    if (c && (c.alive || this.deadFor < 1.6)) return c;
    return this.sim.actors[this.spectateId] ?? c ?? this.sim.actors[0];
  }

  private resetView() {
    const a = this.sim.actors[this.sim.playerId];
    this.spectateId = this.sim.config.spectate ? 0 : -1;
    this.deadFor = 0;
    if (a) { this.yaw = a.yaw; this.pitch = 0; }
  }

  private cycleSpectate(dir: number) {
    const l = this.sim.config.spectate ? this.sim.actors.filter((a) => a.alive) : this.sim.alive(this.sim.actors[this.sim.playerId].team);
    if (!l.length) { this.spectateId = -1; return; }
    const i = l.findIndex((a) => a.id === this.spectateId);
    this.spectateId = l[(i + dir + l.length) % l.length].id;
  }

  private notice(s: string, sec = 2.2) { this.hud.set({ notice: s }); this.noticeUntil = this.clock + sec; }

  // ------------------------------------------------------------------ 输入 → 指令
  private buildCommand(): Command {
    const { input: k, sim } = this;
    const me = sim.actors[sim.controlledId];
    const c = emptyCommand(this.yaw, this.pitch);
    const edges = k.takeEdges();
    for (const e of edges) this.handleEdge(e, me, c);
    if (k.wheel && me?.alive) {
      const own = SLOTS.filter((s) => me.weapons[s]);
      c.slot = own[(own.indexOf(me.slot) + Math.sign(k.wheel) + own.length) % own.length];
    }
    k.wheel = 0;
    const d = k.down;
    c.forward = (d.has('KeyW') ? 1 : 0) - (d.has('KeyS') ? 1 : 0);
    c.right = (d.has('KeyD') ? 1 : 0) - (d.has('KeyA') ? 1 : 0);
    c.jump = d.has('Space');
    c.crouch = d.has('KeyC');
    c.walk = d.has('ShiftLeft') || d.has('ShiftRight');
    // 用沿事件兜底：极快点击也不会丢枪
    c.fire = d.has('Mouse0') || edges.includes('Mouse0');
    c.use = d.has('KeyE');
    if (me && c.slot && c.slot !== me.slot) this.lastSlot = me.slot;
    return c;
  }

  private handleEdge(e: string, me: Actor | undefined, c: Command) {
    const sim = this.sim;
    if (e === 'Tab') return;
    if (e === 'KeyB') { if (sim.phase === 'freeze' && !sim.config.spectate) this.hud.set({ buyOpen: !this.hud.get().buyOpen }); return; }
    if (this.hud.get().buyOpen && /^Digit[1-6]$/.test(e)) { this.buy(BUY_LIST[+e[5] - 1]); return; }
    if (!me || !me.alive) {
      if (e === 'Mouse0' || e === 'Mouse2') this.cycleSpectate(e === 'Mouse0' ? 1 : -1);
      if (e === 'KeyF' && this.spectateId >= 0 && this.sim.takeOver(this.spectateId)) {
        const a = sim.actors[this.spectateId];
        this.yaw = a.yaw; this.pitch = a.pitch;
        this.deadFor = 0;
        this.notice('已接管 ' + a.name);
      }
      return;
    }
    switch (e) {
      case 'Digit1': c.slot = 'primary'; break;
      case 'Digit2': c.slot = 'secondary'; break;
      case 'Digit3': c.slot = 'melee'; break;
      case 'KeyQ': c.slot = this.lastSlot; break;
      case 'KeyR': c.reload = true; break;
      case 'Mouse2': c.scope = true; break;
      case 'KeyG': if (sim.bomb.status === 'carried' && sim.bomb.carrier === me.id && sim.phase !== 'freeze') sim.dropBomb(me); break;
    }
  }

  buy(id: WeaponId) { if (this.sim.chooseWeapon(id)) this.notice('已装备 ' + WEAPONS[id].name, 1.4); }

  // ------------------------------------------------------------------ 主循环
  private frame = (now: number) => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.frame);
    const dt = clamp((now - this.last) / 1000, 0, 0.1);
    this.last = now;
    this.advance(dt);
    this.render(dt);
  };

  /** 物理固定 64Hz，渲染按显示器刷新率插值 */
  advance(dt: number) {
    if (this.paused) return;
    this.clock += dt;
    const { sim, input } = this;
    const me = sim.actors[sim.controlledId];
    if (me?.alive) {
      const zoom = this.camera.fov / this.settings.fov;
      const s = 0.0021 * this.settings.sensitivity * zoom;
      this.yaw -= input.dx * s;
      this.pitch = clamp(this.pitch - input.dy * s, -1.5, 1.5);
    }
    input.dx = input.dy = 0;
    this.acc += dt;
    if (this.acc >= TICK) {
      let cmd = this.buildCommand();
      let n = 0;
      while (this.acc >= TICK) {
        this.acc -= TICK;
        if (++n > 8) { this.acc = 0; break; }
        sim.step(TICK, cmd);
        // 沿触发输入只作用于第一个子步
        cmd = { ...cmd, scope: false, reload: false, slot: null, fire: input.down.has('Mouse0') };
      }
      const ev = sim.events;
      sim.events = [];
      for (const e of ev) this.onEvent(e);
    }
    const cur = sim.actors[sim.controlledId];
    if (!cur || !cur.alive) {
      const before = this.deadFor;
      this.deadFor += dt;
      const sp = sim.actors[this.spectateId];
      if ((before < 1.6 && this.deadFor >= 1.6) || (this.deadFor >= 1.6 && sp && !sp.alive)) this.cycleSpectate(1);
    }
    this.hudIn -= dt;
    if (this.hudIn <= 0) { this.hudIn = 0.08; this.publish(); }
  }

  // ------------------------------------------------------------------ 事件 → 声音 / 特效 / HUD
  private onEvent(e: SimEvent) {
    const { sim, synth, fx } = this;
    const view = this.viewActor;
    const mine = (id: number) => id === view.id;
    switch (e.type) {
      case 'shot': {
        const w = WEAPONS[e.weapon];
        const own = mine(e.actor);
        synth.shot(w.sound, own ? null : e.from);
        const size = w.sound === 'sniper' ? 1.1 : w.slot === 'primary' ? 0.75 : 0.45;
        let m: THREE.Vector3;
        if (own) {
          const d = new THREE.Vector3(e.to.x - e.from.x, e.to.y - e.from.y, e.to.z - e.from.z).normalize();
          m = new THREE.Vector3(e.from.x, e.from.y - 0.12, e.from.z).addScaledVector(d, 0.9).add(new THREE.Vector3(Math.cos(view.yaw) * 0.14, 0, -Math.sin(view.yaw) * 0.14));
        } else m = this.views[e.actor].muzzle().clone();
        if (w.sound !== 'pistolQuiet') fx.muzzle(m, size, !own);
        fx.tracer(m, e.to);
        if (e.hitWorld && e.normal) fx.impact(e.to, e.normal);
        break;
      }
      case 'swing': synth.shot('knife', mine(e.actor) ? null : e.pos); break;
      case 'hit':
        fx.hit(e.pos, e.armor, e.zone === 'head');
        if (mine(e.attacker) && e.victim !== e.attacker) {
          this.hitAt = this.clock; this.hitHead = e.zone === 'head'; this.hitKill = false;
          synth.hitMark(e.zone === 'head');
        }
        if (mine(e.victim)) {
          synth.hurt(); this.hurtAt = this.clock;
          this.hurtFrom = { ...sim.actors[e.attacker].pos };
        }
        break;
      case 'kill': this.onKill(e, view); break;
      case 'reload': synth.reload(WEAPONS[e.weapon].reloadTime, mine(e.actor) ? null : e.pos); break;
      case 'dry': synth.dry(mine(e.actor) ? null : e.pos); break;
      case 'draw': if (mine(e.actor)) synth.draw(); break;
      case 'scope': if (mine(e.actor)) synth.scope(e.level > 0); break;
      case 'step': synth.step(mine(e.actor) ? null : e.pos, e.surface === 'metal'); break;
      case 'land': synth.land(mine(e.actor) ? null : e.pos); break;
      case 'beep': synth.beep(e.pos); fx.blink(); break;
      case 'plantStart': synth.plantStart(e.pos); break;
      case 'planted': synth.planted(e.pos); this.notice(`C4 已安放在 ${sim.bomb.site} 点`, 3); break;
      case 'defuseStart': synth.defuseStart(e.pos); break;
      case 'defused': synth.defused(); break;
      case 'exploded': synth.explode(e.pos); fx.explode(e.pos); break;
      case 'bombDrop': if (view.team === 'atk') this.notice('C4 已掉落'); break;
      case 'bombPickup':
        if (view.team === 'atk') { synth.pickup(); this.notice(mine(e.actor) ? '你已拾取 C4' : sim.actors[e.actor].name + ' 拾取了 C4'); }
        break;
      case 'roundStart':
        fx.clear(); synth.roundStart(); this.resetView();
        this.hud.set({ kills: [], notice: '', buyOpen: false });
        this.killTimes = [];
        break;
      case 'live': synth.live(); this.hud.set({ buyOpen: false }); break;
      case 'roundEnd': synth.roundEnd(e.winner === (sim.actors[sim.playerId] ?? view).team); break;
      case 'swapSides': this.notice('攻守互换', 4); break;
      case 'matchEnd':
        this.hud.set({ matchWinner: e.winner ?? 'draw' });
        this.publish();
        this.input.unlock();
        break;
    }
  }

  private onKill(e: Extract<SimEvent, { type: 'kill' }>, view: Actor) {
    const { sim } = this;
    const a = sim.actors[e.attacker], v = sim.actors[e.victim];
    const mine = a.id === view.id && a !== v;
    const entry: KillEntry = {
      key: ++this.killKey, attacker: a === v ? '' : a.name, attackerTeam: a.team, victim: v.name, victimTeam: v.team,
      weapon: e.weapon, headshot: e.headshot, mine: mine || v.id === view.id,
    };
    const kills = [...this.hud.get().kills, entry];
    this.killTimes.push(this.clock);
    while (kills.length > 6) { kills.shift(); this.killTimes.shift(); }
    this.hud.set({ kills });
    if (mine) { this.synth.kill(); this.hitKill = true; this.hitAt = this.clock; }
    this.synth.death(v.pos);
    if (v.id === sim.controlledId) { this.deadFor = 0; this.spectateId = -1; }
  }

  // ------------------------------------------------------------------ React 快照
  private publish() {
    const { sim, hud } = this;
    if (this.killTimes.length && this.clock - this.killTimes[0] > 6) { this.killTimes.shift(); hud.set({ kills: hud.get().kills.slice(1) }); }
    if (hud.get().notice && this.clock > this.noticeUntil) hud.set({ notice: '' });
    const v = this.viewActor;
    const st = v.weapons[v.slot]!;
    const b = sim.bomb;
    const own = sim.actors[sim.playerId];
    const controlled = sim.actors[sim.controlledId];
    const alive = !!controlled?.alive;
    const seesCarrier = v.team === 'atk';
    const key = sim.actors.map((a) => `${a.team}${a.alive}${a.hp}${a.kills}${a.deaths}`).join() + b.status + b.carrier + sim.controlledId;
    let roster = hud.get().roster;
    if (key !== this.rosterKey) {
      this.rosterKey = key;
      roster = sim.actors.map((a): RosterEntry => ({
        id: a.id, name: a.name, team: a.team, alive: a.alive, hp: a.hp, kills: a.kills, deaths: a.deaths,
        me: a.id === sim.playerId, bomb: seesCarrier && b.status === 'carried' && b.carrier === a.id,
      }));
    }
    let prompt = '';
    if (alive && !v.using) {
      if (sim.canPlant(v)) prompt = '按住 E 安放 C4';
      else if (sim.canDefuse(v)) prompt = '按住 E 拆除 C4';
      else if (b.status === 'carried' && b.carrier === v.id && sim.phase === 'live') prompt = '携带 C4 —— 前往 A 或 B 点';
    }
    hud.set({
      phase: sim.phase, time: Math.ceil(Math.max(0, sim.phase === 'planted' ? b.timer : sim.phaseTime)), round: sim.round, pistol: sim.pistolRound,
      scoreAtk: sim.score.atk, scoreDef: sim.score.def, myTeam: own?.team ?? 'atk', alive,
      hp: Math.max(0, v.hp), armor: v.armor, helmet: v.helmet && v.armor > 0, slot: v.slot, weapon: st.id, ammo: st.ammo, reserve: st.reserve,
      reloading: v.reloading > 0, scope: v.scope, hasBomb: b.status === 'carried' && b.carrier === v.id,
      bomb: b.status, bombSite: b.site, use: v.using, prompt, zone: zoneAt(v.pos)?.name ?? '',
      spectating: alive || v.id === sim.controlledId ? '' : v.name,
      canTakeOver: !alive && !sim.config.spectate && v.alive && v.id !== sim.controlledId && (sim.phase === 'live' || sim.phase === 'planted'),
      controlling: alive && sim.controlledId !== sim.playerId ? controlled.name : '',
      winner: sim.winner, reason: sim.winReason, roster, scoreboard: this.input.down.has('Tab'),
    });
    const s = SLOTS.map((x) => v.weapons[x]?.id ?? null);
    if (s.join() !== hud.get().slots.join()) hud.set({ slots: s });
  }

  // ------------------------------------------------------------------ 渲染
  render(dt: number) {
    const { sim, camera } = this;
    const alpha = clamp(this.acc / TICK, 0, 1);
    const v = this.viewActor;
    const playing = v.id === sim.controlledId && v.alive;
    const first = v.alive;
    const time = sim.time + (this.paused ? 0 : this.acc);

    if (playing) { v.yaw = this.yaw; v.pitch = this.pitch; }
    const x = lerp(v.prev.x, v.pos.x, alpha), z = lerp(v.prev.z, v.pos.z, alpha);
    const y = lerp(v.prev.y, v.pos.y, alpha) + v.stepOffset;
    this.eyeH += (eyeHeight(v) - this.eyeH) * (1 - Math.exp(-dt * 16));
    if (first) {
      camera.position.set(x, y + this.eyeH, z);
      camera.rotation.set(v.pitch + v.punchPitch, v.yaw + v.punchYaw, 0);
    } else {
      // 阵亡镜头：拉到身后上方，并避免穿墙
      const t = clamp(this.deadFor / 1.2, 0, 1);
      const o = { x: v.pos.x, y: v.pos.y + 1.1, z: v.pos.z };
      const d = { x: Math.sin(this.yaw) * 0.8, y: 0.6, z: Math.cos(this.yaw) * 0.8 };
      const hit = sim.world.raycast(o, d, 3.2);
      const r = Math.min(3.2 * t, hit ? hit.t - 0.25 : 9);
      camera.position.set(o.x + d.x * r, o.y + d.y * r, o.z + d.z * r);
      camera.lookAt(v.pos.x, v.pos.y + 0.4, v.pos.z);
    }
    if (this.fx.shake > 0.01) {
      camera.position.x += (Math.random() - 0.5) * this.fx.shake * 0.22;
      camera.position.y += (Math.random() - 0.5) * this.fx.shake * 0.22;
      camera.rotation.z += (Math.random() - 0.5) * this.fx.shake * 0.05;
    }
    const w = WEAPONS[v.weapons[v.slot]!.id];
    const scoped = first && v.scope > 0;
    const targetFov = scoped ? w.scopeFov[v.scope - 1] : this.settings.fov;
    this.fov += (targetFov - this.fov) * (1 - Math.exp(-dt * 26));
    if (Math.abs(camera.fov - this.fov) > 0.01) { camera.fov = this.fov; camera.updateProjectionMatrix(); }

    for (const a of sim.actors) {
      this.views[a.id].update(a, alpha, time, dt);
      this.views[a.id].root.visible = !(a === v && first);
    }
    const b = sim.bomb;
    this.fx.bomb.visible = b.status !== 'exploded' && !(b.status === 'carried' && b.carrier === v.id && first);
    if (b.status === 'carried') {
      const c = sim.actors[b.carrier];
      this.fx.bomb.position.set(lerp(c.prev.x, c.pos.x, alpha) + Math.sin(c.yaw) * 0.27, lerp(c.prev.y, c.pos.y, alpha) + (c.crouching ? 0.85 : 1.2), lerp(c.prev.z, c.pos.z, alpha) + Math.cos(c.yaw) * 0.27);
      this.fx.bomb.rotation.set(Math.PI / 2, c.yaw, 0, 'YXZ');
    } else { this.fx.bomb.position.set(b.pos.x, b.pos.y, b.pos.z); this.fx.bomb.rotation.set(0, 0.6, 0); }
    if (!this.paused) this.fx.update(dt);
    this.vm.update(v, time, this.paused ? 0 : dt, first && !scoped);

    // 阴影跟随视点并吸附到纹素，防止闪烁
    const sx = Math.round(x / 2) * 2, sz = Math.round(z / 2) * 2;
    this.sun.target.position.set(sx, 0, sz);
    this.sun.position.set(sx - 38, 50, sz + 31);
    this.map.updateLamps(x, z);
    this.synth.setListener(camera.position, camera.rotation.y);

    const r = this.renderer;
    r.clear();
    r.render(this.scene, camera);
    r.clearDepth();
    r.render(this.vm.scene, this.vm.camera);

    const px = this.host.clientHeight / 2 / Math.tan((camera.fov * Math.PI) / 360);
    const info: FrameInfo = {
      sim, view: v, gap: Math.tan(Math.min(0.3, sim.spread(v))) * px, scope: scoped ? v.scope : 0,
      useProgress: v.using ? v.usingTime / (v.using === 'plant' ? RULES.plant : RULES.defuse) : 0,
      hitAge: this.clock - this.hitAt, hitHead: this.hitHead, hitKill: this.hitKill,
      hurtAge: this.clock - this.hurtAt,
      hurtAngle: angleDiff(yawTo(v.pos, this.hurtFrom), v.yaw),
      crosshair: first && w.sound !== 'sniper', dt,
    };
    this.frameSubs.forEach((f) => f(info));
  }
}

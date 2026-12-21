import { clamp, wrapAngle, yawTo } from '../core/math';
import { ZONE_LABEL } from '../map/level';
import { BASE_FOV, Renderer, type ViewState } from '../render/renderer';
import { emptyCmd, type MatchConfig, type SimEvent, type Team, type WinReason } from '../sim/types';
import { WEAPONS, type Slot, type WeaponId } from '../sim/weapons';
import { GameSim, TICK, TIMES } from '../sim/world';
import { AudioEngine } from './audio';
import { Input } from './input';
import { store, type Hud } from './store';

const REASON: Record<WinReason, string> = {
  elimination: '对方全员阵亡', explosion: 'C4 已引爆', defuse: 'C4 已拆除', time: '时间耗尽，包点守住了',
};
export const TEAM_NAME: Record<Team, string> = { T: '潮匪', CT: '港卫' };
const HUD_INTERVAL = 1 / 15;
const SENS = 0.0021;

/**
 * 主控：一个 rAF 循环串起 输入 → 固定步长模拟 → 事件分发(音频/特效/HUD) → 插值渲染。
 * React 只挂载 canvas 并订阅 store，不参与逐帧逻辑。
 */
export class Game {
  sim: GameSim;
  readonly renderer: Renderer;
  readonly audio = new AudioEngine();
  readonly input: Input;
  private raf = 0;
  private last = 0;
  private acc = 0;
  private cmd = emptyCmd();
  private hudAt = 0;
  private wall = 0;
  private key = 1;
  private disposed = false;
  yaw = 0;
  pitch = 0;
  /** 阵亡后正在观看的队友，-1 = 还在看自己的尸体 */
  private spec = -1;
  private view: ViewState = { viewId: -1, firstPerson: false, yaw: null, pitch: null };
  /** 性能探针 */
  readonly perf = { frames: 0, ms: 0, fps: 0 };

  constructor(private canvas: HTMLCanvasElement) {
    this.sim = this.menuSim();
    this.renderer = new Renderer(canvas, this.sim, store.get().settings.quality);
    this.input = new Input(canvas);
    this.input.onUnlock = () => {
      const s = store.get();
      if (s.screen === 'game' && !s.loadout) this.pause();
    };
    this.input.onAction = this.action;
    this.input.onScoreboard = (open) => {
      if (store.get().screen === 'game' && store.get().scoreboard !== open) store.set({ scoreboard: open });
    };
    this.audio.setVolume(store.get().settings.volume);
    store.set({ screen: 'menu' });
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  /** 菜单背景是一场真实的 AI 对局 */
  private menuSim() {
    return new GameSim({ playerTeam: 'T', mode: 'rifle', difficulty: 'normal', pistolArmor: false, roundsToWin: 99, seed: (Math.random() * 1e9) | 0, spectate: true });
  }
  private adopt(sim: GameSim) {
    this.sim = sim;
    this.renderer.setSim(sim);
    this.acc = 0;
    this.spec = -1;
  }

  // ================================================================= 流程
  start(seed = (Math.random() * 1e9) | 0) {
    const cfg: MatchConfig = { ...store.get().config, seed };
    this.audio.unlock();
    this.audio.suspend(false);
    this.adopt(new GameSim(cfg));
    this.input.active = true;
    this.input.clear();
    store.set({ screen: 'game', feed: [], radio: [], banner: null, hit: null, hurt: [], scoreboard: false, loadout: false, matchWinner: null });
    this.syncView();
    this.pushHud();
    void this.input.lock();
  }
  pause() {
    if (store.get().screen !== 'game') return;
    this.input.active = false;
    this.input.clear();
    this.input.unlock();
    this.audio.suspend(true);
    store.set({ screen: 'paused', scoreboard: false, loadout: false });
  }
  resume() {
    this.audio.unlock();
    this.audio.suspend(false);
    this.input.active = true;
    this.input.clear();
    store.set({ screen: 'game' });
    void this.input.lock();
  }
  quit() {
    this.input.active = false;
    this.input.unlock();
    this.audio.suspend(true);
    this.adopt(this.menuSim());
    store.set({ screen: 'menu', hud: null, banner: null, loadout: false, scoreboard: false, hurt: [] });
  }

  setLoadout(primary: WeaponId | null, secondary: WeaponId | null) {
    this.sim.setLoadout(primary, secondary);
    this.audio.ui();
  }
  toggleLoadout(open: boolean) {
    if (open && !this.sim.canChangeLoadout) return;
    if (store.get().loadout === open) return;
    store.set({ loadout: open });
    if (open) {
      this.input.clear();
      this.input.unlock();
    } else void this.input.lock();
  }

  private action = (a: 'loadout' | 'takeover' | 'next' | 'prev' | 'lastSlot') => {
    if (store.get().screen !== 'game') return;
    const me = this.sim.actors[this.sim.controlledId];
    if (!me) return;
    if (a === 'loadout') return this.toggleLoadout(!store.get().loadout);
    if (a === 'lastSlot') return void (me.inv[me.lastSlot] && this.input.setSlot(me.lastSlot));
    if (me.alive) return;
    if (a === 'takeover') {
      if (this.spec < 0) this.cycle(1);
      if (this.spec >= 0) this.sim.takeOver(this.spec);
    } else this.cycle(a === 'next' ? 1 : -1);
  };

  private cycle(dir: number) {
    const me = this.sim.actors[this.sim.controlledId];
    const mates = this.sim.actors.filter((a) => a.team === me.team && a.alive).map((a) => a.id);
    if (!mates.length) {
      this.spec = -1;
      return;
    }
    const i = mates.indexOf(this.spec);
    this.spec = i < 0 ? mates[0] : mates[(i + dir + mates.length) % mates.length];
  }

  private syncView() {
    const me = this.sim.actors[this.sim.controlledId];
    if (!me) return;
    this.yaw = me.yaw;
    this.pitch = me.pitch;
  }

  // ================================================================= 主循环
  private frame = (t: number) => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(0.1, Math.max(0, (t - this.last) / 1000));
    this.last = t;
    this.wall += dt;
    const t0 = performance.now();
    this.tickFrame(dt);
    this.perf.frames++;
    this.perf.ms = this.perf.ms * 0.95 + (performance.now() - t0) * 0.05;
    if (dt > 0) this.perf.fps = this.perf.fps * 0.95 + (1 / dt) * 0.05;
  };

  private tickFrame(dt: number) {
    const ui = store.get();
    const playing = ui.screen === 'game' || ui.screen === 'matchEnd';
    const running = playing || ui.screen === 'menu';
    const sim = this.sim;
    const me = sim.controlledId >= 0 ? sim.actors[sim.controlledId] : null;

    // 鼠标视角：逐帧直接生效，不等 tick，避免手感发涩
    if (playing && me?.alive && !ui.loadout) {
      const zoom = Math.tan((this.renderer.currentFov * Math.PI) / 360) / Math.tan((BASE_FOV * Math.PI) / 360);
      const k = SENS * ui.settings.sens * zoom;
      this.yaw = wrapAngle(this.yaw - this.input.dx * k);
      this.pitch = clamp(this.pitch - this.input.dy * k, -1.5, 1.5);
      if (this.input.wheelDir) this.wheelSlot(this.input.wheelDir);
    }
    this.input.dx = this.input.dy = this.input.wheelDir = 0;

    if (running) {
      this.acc += dt;
      while (this.acc >= TICK) {
        this.acc -= TICK;
        const controlled = sim.controlledId;
        this.input.sample(this.cmd, playing && !ui.loadout);
        this.cmd.yaw = this.yaw;
        this.cmd.pitch = this.pitch;
        sim.step(playing ? this.cmd : null);
        for (const e of sim.drain()) this.handle(e, playing);
        if (sim.controlledId !== controlled) this.syncView();
      }
    }

    this.updateViewTarget(playing || ui.screen === 'paused');
    this.renderer.resize(this.canvas.clientWidth, this.canvas.clientHeight, window.devicePixelRatio || 1);
    this.renderer.render(this.view, this.acc / TICK, running ? dt : 0);
    if (this.view.viewId >= 0) this.audio.listener(this.renderer.camera.position, this.renderer.camera.rotation.y);

    if (playing && this.wall - this.hudAt > HUD_INTERVAL) {
      this.hudAt = this.wall;
      this.pushHud();
    }
  }

  private wheelSlot(dir: number) {
    const me = this.sim.actors[this.sim.controlledId];
    const order = (['primary', 'secondary', 'melee'] as Slot[]).filter((s) => me.inv[s]);
    const i = order.indexOf(me.slot);
    this.input.setSlot(order[(i + dir + order.length) % order.length]);
  }

  private updateViewTarget(inMatch: boolean) {
    const { sim, view } = this;
    if (!inMatch || sim.controlledId < 0) {
      view.viewId = -1;
      view.firstPerson = false;
      view.yaw = view.pitch = null;
      return;
    }
    const me = sim.actors[sim.controlledId];
    if (me.alive) {
      this.spec = -1;
      view.viewId = me.id;
      view.firstPerson = true;
      view.yaw = this.yaw;
      view.pitch = this.pitch;
      return;
    }
    if (this.spec >= 0 && !sim.actors[this.spec].alive) this.cycle(1);
    if (this.spec < 0 && sim.time - me.diedAt > 1.7) this.cycle(1);
    if (this.spec >= 0) {
      view.viewId = this.spec;
      view.firstPerson = true;
      view.yaw = view.pitch = null;
    } else {
      view.viewId = me.id;
      view.firstPerson = false;
      view.yaw = this.yaw;
      view.pitch = -0.15;
    }
  }

  // ================================================================= 事件分发
  private handle(e: SimEvent, playing: boolean) {
    this.renderer.onEvent(e, this.view);
    if (!playing) return;
    const { sim, audio } = this;
    const vid = this.view.viewId;
    const own = (id: number) => id === vid;
    const at = (id: number) => (own(id) ? null : sim.actors[id].pos);
    const me = sim.actors[sim.controlledId];
    switch (e.t) {
      case 'shot':
        audio.shot(e.weapon, own(e.id) ? null : e.from);
        if (e.surface) audio.impact(e.to, e.surface === 'metal');
        break;
      case 'swing': audio.swing(e.hit, at(e.id)); break;
      case 'dry': if (own(e.id)) audio.dry(); break;
      case 'reload': audio.reload(e.weapon, WEAPONS[e.weapon].reload, at(e.id)); break;
      case 'draw': if (own(e.id)) audio.draw(e.weapon); break;
      case 'scope': if (own(e.id)) audio.scope(e.level); break;
      case 'step': audio.step(e.id, own(e.id), e.pos, e.pos.y > 1.5); break;
      case 'jump': audio.jump(own(e.id), e.pos); break;
      case 'land': audio.land(own(e.id), e.pos); break;
      case 'hit':
        if (e.attacker === me.id) {
          audio.hitmarker(e.part === 'head', e.armored);
          store.set({ hit: { key: this.key++, kind: e.part === 'head' ? 'head' : 'hit' } });
        }
        if (e.victim === vid) {
          audio.hurt();
          const a = sim.actors[vid];
          const angle = -wrapAngle(yawTo(e.from.x - a.pos.x, e.from.z - a.pos.z) - (this.view.yaw ?? a.yaw));
          const key = this.key++;
          store.set({ hurt: [...store.get().hurt.slice(-4), { key, angle, amount: e.dmg }] });
          window.setTimeout(() => store.set({ hurt: store.get().hurt.filter((h) => h.key !== key) }), 1100);
        }
        break;
      case 'kill': {
        const a = e.attacker >= 0 ? sim.actors[e.attacker] : null;
        const v = sim.actors[e.victim];
        const mine = e.attacker === me.id;
        if (mine) {
          audio.kill(e.head);
          store.set({ hit: { key: this.key++, kind: 'kill' } });
        }
        const key = this.key++;
        store.set({
          feed: [
            ...store.get().feed.slice(-5),
            {
              key, attacker: a ? a.name : null, attackerTeam: a ? a.team : 'T', assist: e.assist >= 0 ? sim.actors[e.assist].name : null,
              victim: v.name, victimTeam: v.team, weapon: e.weapon, head: e.head, mine: mine || e.victim === me.id,
            },
          ],
        });
        window.setTimeout(() => store.set({ feed: store.get().feed.filter((f) => f.key !== key) }), 6500);
        break;
      }
      case 'bomb':
        if (e.k === 'beep') audio.beep(e.pos, 1 - (sim.bomb.explodeAt - sim.time) / TIMES.bomb);
        else if (e.k === 'plantStart' || e.k === 'plantTick') audio.plantKey(at(e.id));
        else if (e.k === 'planted') {
          audio.planted();
          this.banner('C4 已安放', `${sim.bomb.site} 点 · 40 秒后引爆`, 'T', 2600);
        } else if (e.k === 'defuseStart') audio.defuseStart(at(e.id));
        else if (e.k === 'defused') audio.defused();
        else if (e.k === 'explode') audio.explode(e.pos);
        else if (e.k === 'pickup' && e.id === me.id) this.banner('你携带着 C4', '在 A 点或 B 点范围内按住 E 安放', 'T', 2600);
        else if (e.k === 'drop' && me.team === 'T') this.radio('系统', 'C4 掉落');
        break;
      case 'round':
        this.onRound(e, me.team);
        break;
      case 'takeover':
        this.spec = -1;
        this.banner(`已接管 ${sim.actors[e.id].name}`, '本回合由你操控', sim.actors[e.id].team, 1800);
        break;
      case 'radio':
        if (e.team === me.team) this.radio(sim.actors[e.id].name, e.text);
        break;
      default:
        break;
    }
  }

  private onRound(e: Extract<SimEvent, { t: 'round' }>, team: Team) {
    const { sim, audio } = this;
    if (e.k === 'freeze') {
      this.syncView();
      this.spec = -1;
      const r = sim.round;
      const mine = sim.actors[sim.homeId];
      store.set({ loadout: false });
      this.banner(
        r.pistol ? '手枪局' : `第 ${r.no} 回合`,
        mine?.hasBomb ? '你携带着 C4' : r.pistol ? `仅默认手枪${sim.cfg.pistolArmor ? ' · 轻型护甲' : ' · 无护甲'}` : '按 B 选择武器',
        mine?.team ?? 'neutral', 3200,
      );
    } else if (e.k === 'live') audio.roundStart();
    else if (e.k === 'halftime') this.radio('系统', '攻守互换');
    else if (e.k === 'end' && e.winner && e.reason) {
      audio.roundEnd(e.winner === team);
      this.banner(`${TEAM_NAME[e.winner]} 获胜`, REASON[e.reason], e.winner, TIMES.over * 1000 - 300);
    } else if (e.k === 'match') {
      this.input.active = false;
      this.input.unlock();
      this.pushHud();
      store.set({ screen: 'matchEnd', matchWinner: e.winner, banner: null, loadout: false });
    }
  }

  private banner(title: string, sub: string, tone: 'T' | 'CT' | 'neutral', ms: number) {
    const key = this.key++;
    store.set({ banner: { key, title, sub, tone } });
    window.setTimeout(() => {
      if (store.get().banner?.key === key) store.set({ banner: null });
    }, ms);
  }
  private radio(who: string, text: string) {
    const key = this.key++;
    store.set({ radio: [...store.get().radio.slice(-3), { key, who, text }] });
    window.setTimeout(() => store.set({ radio: store.get().radio.filter((r) => r.key !== key) }), 5200);
  }

  // ================================================================= HUD 快照
  private pushHud() {
    const { sim } = this;
    const me = sim.actors[sim.controlledId];
    if (!me) return;
    const v = this.view.viewId >= 0 ? sim.actors[this.view.viewId] : me;
    const w = sim.weapon(v);
    const def = WEAPONS[w.id];
    const b = sim.bomb;
    const r = sim.round;
    const planted = b.mode === 'planted' && r.phase === 'live';
    const spectating = !me.alive && v.id !== me.id;

    let prompt: string | null = null;
    if (me.alive && r.phase === 'live') {
      if (sim.canPlant(me) && b.planter !== me.id) prompt = '按住 E 安放 C4';
      else if (sim.canDefuse(me) && b.defuser !== me.id) prompt = `按住 E 拆除 C4${me.kit ? '（拆弹钳）' : ''}`;
      else if (w.ammo === 0 && def.mag && w.reserve > 0 && me.reloadEnd === 0) prompt = '按 R 换弹';
    }
    const progress: Hud['progress'] =
      b.planter === v.id && b.plantProgress > 0
        ? { kind: 'plant', value: b.plantProgress, total: TIMES.plant }
        : b.defuser === v.id && b.defuseProgress > 0
          ? { kind: 'defuse', value: b.defuseProgress, total: v.kit ? TIMES.defuseKit : TIMES.defuse }
          : null;
    const zone = sim.level.zoneAt(v.pos.x, v.pos.z);
    const hud: Hud = {
      phase: r.phase, roundNo: r.no, pistol: r.pistol,
      // 下包后倒计时不显示具体秒数，只提示已安放
      clock: r.phase === 'over' || r.phase === 'matchEnd' ? 0 : Math.max(0, Math.ceil(r.phaseEnd - sim.time)),
      bombClock: planted,
      score: { ...sim.score }, roundsToWin: sim.cfg.roundsToWin,
      players: sim.actors.map((a) => ({
        id: a.id, name: a.name, team: a.team, alive: a.alive, hp: a.hp, kills: a.kills, deaths: a.deaths, assists: a.assists,
        bomb: a.hasBomb && me.team === 'T', you: a.id === me.id,
      })),
      team: me.team,
      view: { id: v.id, name: v.name, alive: v.alive, hp: Math.max(0, v.hp), armor: v.armor, helmet: v.helmet, kit: v.kit },
      weapon: {
        id: w.id, name: def.name, slot: def.slot, ammo: w.ammo, mag: def.mag, reserve: w.reserve,
        reloading: v.reloadEnd > 0 ? clamp(1 - (v.reloadEnd - sim.time) / def.reload, 0.01, 1) : 0,
      },
      slots: (['primary', 'secondary', 'melee'] as Slot[]).filter((s) => v.inv[s]).map((s) => ({ slot: s, id: v.inv[s]!.id })),
      scope: v.alive ? v.scope : 0,
      spectating,
      canTakeOver: spectating && r.phase === 'live',
      hasBomb: v.hasBomb,
      bombMode: b.mode, bombSite: b.site,
      progress, prompt,
      zone: zone ? ZONE_LABEL[zone] : '',
      canLoadout: sim.canChangeLoadout,
    };
    store.set({ hud });
    if (store.get().loadout && !hud.canLoadout) this.toggleLoadout(false);
  }

  // ================================================================= 供逐帧组件读取
  /** 准星间距（px）：由真实弹道扩散换算 */
  crosshairGap(): number {
    const v = this.view.viewId >= 0 ? this.sim.actors[this.view.viewId] : null;
    if (!v) return 0;
    const s = this.sim.spreadOf(v);
    const h = this.canvas.clientHeight;
    return (Math.tan(s) / Math.tan((this.renderer.currentFov * Math.PI) / 360)) * (h / 2);
  }
  get viewState() {
    return this.view;
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.input.dispose();
    this.audio.dispose();
    this.renderer.dispose();
  }
}

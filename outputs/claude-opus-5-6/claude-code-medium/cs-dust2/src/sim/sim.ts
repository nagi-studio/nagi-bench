import { Bot, type TeamBrain, newBrain } from './bot';
import { CROUCH_H, STAND_H, eyeHeight, rayActor } from './hitbox';
import { SPAWNS, buildMap, plantSiteAt } from './map';
import { clamp, copy, dirFrom, dist2D, dist3D, pick, shuffle, v3, type Vec3 } from './math';
import { NavGrid } from './nav';
import { CollisionWorld, canStand, moveBody } from './physics';
import {
  emptyCommand, other, type Actor, type Bomb, type Command, type MatchConfig, type Phase,
  type SimEvent, type Team, type WeaponState, type WinReason,
} from './types';
import { WEAPONS, computeDamage, type HitZone, type Slot, type WeaponDef, type WeaponId } from './weapons';

export const TICK = 1 / 64;
export const RULES = {
  freeze: 5, round: 105, bomb: 40, over: 5.5,
  plant: 3.2, defuse: 7, defuseRange: 1.7, pickupRange: 1.3,
  winRounds: 8, halftime: 7, maxRounds: 15, blastRadius: 26,
};
const RUN_SPEED = 5.6;
const JUMP_V = 6.0;
const GRAVITY = 16.5;

const NAMES = ['苇', '砾', '桅', '鸥', '炉', '澜', '钉', '雾', '桨'];

export interface Loadout { primary: WeaponId; secondary: WeaponId }

export class Sim {
  readonly world = new CollisionWorld(buildMap());
  readonly nav = new NavGrid(this.world, SPAWNS.atk[0]);
  readonly actors: Actor[] = [];
  readonly bots: Bot[] = [];
  readonly brains: Record<Team, TeamBrain> = { atk: newBrain(), def: newBrain() };
  readonly score: Record<Team, number> = { atk: 0, def: 0 };
  events: SimEvent[] = [];
  time = 0;
  phase: Phase = 'freeze';
  phaseTime = 0;
  round = 0;
  pistolRound = false;
  winner: Team | null = null;
  winReason: WinReason | null = null;
  bomb: Bomb = {
    status: 'carried', carrier: -1, pos: v3(), site: null, timer: 0, nextBeep: 0, blockUntil: 0, blockId: -1,
  };
  /** 玩家自己的角色；观战模式为 -1 */
  playerId = -1;
  /** 当前由真人操控的角色（可能是被接管的队友） */
  controlledId = -1;
  loadout: Loadout = { primary: 'harrow', secondary: 'minnow' };
  private loadoutTouched = { primary: false, secondary: false };

  constructor(readonly config: MatchConfig) {
    const enemy = other(config.team);
    const names = shuffle(NAMES);
    for (let i = 0; i < 10; i++) {
      const team = i < 5 ? config.team : enemy;
      const human = i === 0 && !config.spectate;
      this.actors.push(this.makeActor(i, human ? '你' : i === 0 ? '舟' : names[i - 1], team, human));
    }
    if (!config.spectate) this.playerId = 0;
    for (const a of this.actors) this.bots.push(new Bot(this, a, config.difficulty));
    this.startRound();
  }

  private makeActor(id: number, name: string, team: Team, human: boolean): Actor {
    return {
      id, name, team, human, alive: true, pos: v3(), prev: v3(), vel: v3(), height: STAND_H, onGround: true, stepOffset: 0,
      yaw: 0, pitch: 0, hp: 100, armor: 0, helmet: false,
      weapons: { primary: null, secondary: null, melee: null }, slot: 'secondary',
      cooldown: 0, drawing: 0, reloading: 0, triggerHeld: false, bloom: 0, punchPitch: 0, punchYaw: 0, scope: 0,
      crouching: false, walking: false, stepDist: 0, lastShot: -99, lastHurt: -99,
      usingTime: 0, using: null, deathTime: 0, deathDir: 0, kills: 0, deaths: 0, spottedAt: -99,
    };
  }

  // ------------------------------------------------------------------ 回合
  startRound() {
    this.round++;
    const cfg = this.config;
    if (cfg.mode !== 'pistol' && this.round === RULES.halftime + 1) this.swapSides();
    this.pistolRound = cfg.mode === 'pistol' || (cfg.mode === 'match' && (this.round === 1 || this.round === RULES.halftime + 1));
    this.phase = 'freeze';
    this.phaseTime = RULES.freeze;
    this.winner = null;
    this.winReason = null;
    this.controlledId = this.playerId;
    for (const team of ['atk', 'def'] as Team[]) {
      const spots = shuffle(SPAWNS[team]);
      const members = this.actors.filter((a) => a.team === team);
      const sniper = pick(members.filter((m) => !m.human));
      members.forEach((a, i) => {
        a.alive = true; a.hp = 100;
        a.armor = this.pistolRound ? cfg.pistolArmor : 100;
        a.helmet = !this.pistolRound;
        a.pos = copy(spots[i]); a.prev = copy(spots[i]); a.vel = v3();
        a.yaw = team === 'atk' ? SPAWNS.atkYaw : SPAWNS.defYaw;
        a.pitch = 0; a.height = STAND_H; a.crouching = false; a.onGround = true; a.stepOffset = 0;
        a.cooldown = 0; a.reloading = 0; a.bloom = 0; a.punchPitch = 0; a.punchYaw = 0; a.scope = 0;
        a.using = null; a.usingTime = 0; a.spottedAt = -99; a.lastShot = -99; a.lastHurt = -99; a.triggerHeld = false;
        const def = this.defaultLoadout(team);
        if (a.human) {
          if (!this.loadoutTouched.primary) this.loadout.primary = def.primary;
          if (!this.loadoutTouched.secondary || this.pistolRound) this.loadout.secondary = def.secondary;
          this.giveWeapons(a, this.loadout);
        } else {
          this.giveWeapons(a, {
            primary: a === sniper && Math.random() < 0.6 ? 'longcall' : def.primary,
            secondary: Math.random() < 0.25 && !this.pistolRound ? 'anvil' : def.secondary,
          });
        }
      });
    }
    const carrier = pick(this.actors.filter((a) => a.team === 'atk'));
    Object.assign(this.bomb, { status: 'carried', carrier: carrier.id, site: null, timer: 0, blockUntil: 0, blockId: -1 });
    this.brains.atk = newBrain();
    this.brains.def = newBrain();
    Bot.planRound(this);
    this.events.push({ type: 'roundStart', pistol: this.pistolRound, round: this.round });
  }

  private swapSides() {
    for (const a of this.actors) a.team = other(a.team);
    const s = this.score.atk; this.score.atk = this.score.def; this.score.def = s;
    this.loadoutTouched = { primary: false, secondary: false };
    this.events.push({ type: 'swapSides' });
  }

  defaultLoadout(team: Team): Loadout {
    return team === 'atk' ? { primary: 'harrow', secondary: 'minnow' } : { primary: 'lancet', secondary: 'hush' };
  }

  private giveWeapons(a: Actor, l: Loadout) {
    const mk = (id: WeaponId): WeaponState => ({ id, ammo: WEAPONS[id].mag, reserve: WEAPONS[id].reserve });
    a.weapons.primary = this.pistolRound ? null : mk(l.primary);
    a.weapons.secondary = mk(l.secondary);
    a.weapons.melee = mk('knife');
    a.slot = a.weapons.primary ? 'primary' : 'secondary';
    a.drawing = 0;
  }

  /** 准备阶段更换装备 */
  chooseWeapon(id: WeaponId): boolean {
    const a = this.actors[this.playerId];
    const w = WEAPONS[id];
    if (!a || this.phase !== 'freeze' || w.slot === 'melee') return false;
    if (this.pistolRound) return false; // 手枪局：全员只带阵营默认手枪
    if (w.slot === 'primary') { this.loadout.primary = id; this.loadoutTouched.primary = true; }
    else { this.loadout.secondary = id; this.loadoutTouched.secondary = true; }
    this.giveWeapons(a, this.loadout);
    a.slot = w.slot;
    this.events.push({ type: 'draw', actor: a.id, weapon: id });
    return true;
  }

  alive(team: Team) { return this.actors.filter((a) => a.team === team && a.alive); }

  /** 阵亡后接管一名存活队友 */
  takeOver(id: number): boolean {
    const a = this.actors[id], me = this.actors[this.playerId], cur = this.actors[this.controlledId];
    if (!a || !me || !a.alive || a.team !== me.team || (cur && cur.alive)) return false;
    if (this.phase !== 'live' && this.phase !== 'planted') return false;
    this.controlledId = id;
    a.triggerHeld = true; // 防止点击接管时误射
    return true;
  }

  private endRound(winner: Team, reason: WinReason) {
    if (this.phase === 'over' || this.phase === 'match') return;
    this.phase = 'over';
    this.phaseTime = RULES.over;
    this.winner = winner;
    this.winReason = reason;
    this.score[winner]++;
    this.events.push({ type: 'roundEnd', winner, reason });
  }

  // ------------------------------------------------------------------ 主步进
  step(dt: number, human: Command | null) {
    if (this.phase === 'match') return;
    this.time += dt;
    this.phaseTime -= dt;
    for (const a of this.actors) { a.prev.x = a.pos.x; a.prev.y = a.pos.y; a.prev.z = a.pos.z; }

    this.updateVision();
    for (const a of this.actors) {
      if (!a.alive) continue;
      const cmd = a.id === this.controlledId ? (human ?? emptyCommand(a.yaw, a.pitch)) : this.bots[a.id].update(dt);
      this.stepActor(a, cmd, dt);
    }
    this.separate();
    this.updateBomb(dt);
    this.updatePhase();
  }

  private updatePhase() {
    if (this.phase === 'freeze') {
      if (this.phaseTime <= 0) { this.phase = 'live'; this.phaseTime = RULES.round; this.events.push({ type: 'live' }); }
      return;
    }
    if (this.phase === 'over') {
      if (this.phaseTime > 0) return;
      const { atk, def } = this.score;
      if (Math.max(atk, def) >= RULES.winRounds || this.round >= RULES.maxRounds) {
        this.phase = 'match';
        this.events.push({ type: 'matchEnd', winner: atk === def ? null : atk > def ? 'atk' : 'def' });
      } else this.startRound();
      return;
    }
    const atk = this.alive('atk').length, def = this.alive('def').length;
    if (def === 0) this.endRound('atk', 'elimination');
    else if (atk === 0 && this.phase === 'live') this.endRound('def', 'elimination');
    else if (this.phase === 'live' && this.phaseTime <= 0) this.endRound('def', 'timeout');
  }

  // ------------------------------------------------------------------ 视野共享
  private visionCursor = 0;
  /** 每 tick 轮询一个观察者，约 6Hz 刷新全队共享视野（小地图与 AI 通报共用） */
  private updateVision() {
    const a = this.actors[this.visionCursor++ % this.actors.length];
    if (!a.alive) return;
    for (const e of this.actors) {
      if (!e.alive || e.team === a.team) continue;
      if (this.canSee(a, e)) {
        e.spottedAt = this.time;
        this.brains[a.team].intel.set(e.id, { pos: copy(e.pos), time: this.time });
      }
    }
  }

  eye(a: Actor): Vec3 { return v3(a.pos.x, a.pos.y + eyeHeight(a), a.pos.z); }

  canSee(a: Actor, e: Actor): boolean {
    const eye = this.eye(a);
    const dx = e.pos.x - eye.x, dz = e.pos.z - eye.z;
    const d = Math.hypot(dx, dz);
    if (d > 95) return false;
    const f = dirFrom(a.yaw, 0);
    if (d > 2 && (dx * f.x + dz * f.z) / d < 0.5) return false; // 120° 视野锥
    const k = e.height / STAND_H;
    return this.world.clear(eye, v3(e.pos.x, e.pos.y + 1.65 * k, e.pos.z))
      || this.world.clear(eye, v3(e.pos.x, e.pos.y + 1.15 * k, e.pos.z));
  }

  // ------------------------------------------------------------------ 角色
  current(a: Actor): WeaponState { return a.weapons[a.slot]!; }
  def(a: Actor): WeaponDef { return WEAPONS[this.current(a).id]; }

  maxSpeed(a: Actor): number {
    let s = RUN_SPEED * this.def(a).mobility;
    if (a.crouching) s *= 0.4;
    else if (a.walking) s *= 0.5;
    if (a.scope > 0) s *= 0.5;
    return s;
  }

  /** 当前总散布（弧度），准星与弹道共用同一数值 */
  spread(a: Actor): number {
    const s = this.def(a).spread;
    const speed = Math.hypot(a.vel.x, a.vel.z);
    const moving = clamp((speed - 1.4) / (RUN_SPEED - 1.4), 0, 1);
    let v = s.base * (a.crouching ? 0.7 : 1) + a.bloom * (a.crouching ? 0.8 : 1) + s.move * moving;
    if (!a.onGround) v += s.air;
    if (s.unscoped && a.scope === 0) v += s.unscoped;
    return v;
  }

  private stepActor(a: Actor, c: Command, dt: number) {
    const frozen = this.phase === 'freeze';
    a.yaw = c.yaw;
    a.pitch = clamp(c.pitch, -1.5, 1.5);
    const busy = this.updateUse(a, c, dt);

    // 下蹲
    if (c.crouch && !a.crouching) { a.crouching = true; a.height = CROUCH_H; }
    else if (!c.crouch && a.crouching && canStand(this.world, a.pos, STAND_H)) { a.crouching = false; a.height = STAND_H; }
    a.walking = c.walk;

    // 水平加速度模型：地面高加速 + 摩擦，空中弱控制
    let f = clamp(c.forward, -1, 1), r = clamp(c.right, -1, 1);
    const len = Math.hypot(f, r);
    if (len > 1) { f /= len; r /= len; }
    if (frozen || busy) { f = 0; r = 0; }
    const max = this.maxSpeed(a);
    const sy = Math.sin(a.yaw), cy = Math.cos(a.yaw);
    const wx = (-sy * f + cy * r) * max, wz = (-cy * f - sy * r) * max;
    const accel = (a.onGround ? (len > 0.01 ? 46 : 38) : 9) * dt;
    if (a.onGround || len > 0.01) {
      const dx = wx - a.vel.x, dz = wz - a.vel.z, dl = Math.hypot(dx, dz);
      const k = dl > accel ? accel / dl : 1;
      a.vel.x += dx * k; a.vel.z += dz * k;
    }
    if (c.jump && a.onGround && !frozen && !busy) { a.vel.y = JUMP_V; a.onGround = false; a.crouching = false; a.height = STAND_H; }
    else a.vel.y -= GRAVITY * dt;
    const airborne = !a.onGround, fall = a.vel.y;
    moveBody(this.world, a, dt);
    if (airborne && a.onGround && fall < -2) {
      this.events.push({ type: 'land', actor: a.id, pos: copy(a.pos) });
      if (fall < -10.5) this.applyDamage(a, a, 'c4', 'leg', Math.round((-fall - 10.5) * 9), 0, copy(a.pos));
    }
    a.stepOffset *= Math.exp(-dt * 14);

    // 脚步
    const speed = Math.hypot(a.vel.x, a.vel.z);
    if (a.onGround && speed > 3.2 && !a.walking && !a.crouching) {
      a.stepDist += speed * dt;
      if (a.stepDist > 2.1) {
        a.stepDist = 0;
        this.events.push({ type: 'step', actor: a.id, pos: copy(a.pos), surface: a.pos.y > 2 ? 'metal' : 'stone' });
        this.noise(a, 15);
      }
    }
    this.stepWeapon(a, c, dt, frozen || busy);
  }

  /** 让敌方 AI 听到声音 */
  private noise(a: Actor, radius: number) {
    for (const e of this.actors) {
      if (e.alive && e.team !== a.team && dist2D(a.pos, e.pos) < radius) this.bots[e.id].hear(a.pos);
    }
  }

  switchSlot(a: Actor, slot: Slot) {
    if (slot === a.slot || !a.weapons[slot]) return;
    a.slot = slot;
    a.reloading = 0; a.scope = 0; a.bloom = 0;
    a.drawing = this.def(a).drawTime;
    a.triggerHeld = true;
    this.events.push({ type: 'draw', actor: a.id, weapon: this.current(a).id });
  }

  private stepWeapon(a: Actor, c: Command, dt: number, locked: boolean) {
    if (c.slot) this.switchSlot(a, c.slot);
    const st = this.current(a), w = WEAPONS[st.id];
    a.cooldown -= dt;
    a.drawing = Math.max(0, a.drawing - dt);
    a.bloom = Math.max(0, a.bloom - w.spread.recover * dt * (this.time - a.lastShot > 0.12 ? 1 : 0.2));
    const rec = Math.exp(-w.recoil.recover * dt * (this.time - a.lastShot > 60 / w.rpm + 0.03 ? 1 : 0.18));
    a.punchPitch *= rec; a.punchYaw *= rec;

    if (a.reloading > 0) {
      a.reloading -= dt;
      if (a.reloading <= 0) {
        a.reloading = 0;
        const n = Math.min(w.mag - st.ammo, st.reserve);
        st.ammo += n; st.reserve -= n;
      }
    }
    if (c.scope && w.scopeFov.length && a.drawing <= 0 && a.reloading <= 0) {
      a.scope = (a.scope + 1) % (w.scopeFov.length + 1);
      this.events.push({ type: 'scope', actor: a.id, level: a.scope });
    }
    if (c.reload) this.startReload(a);

    const pressed = c.fire && !a.triggerHeld;
    a.triggerHeld = c.fire;
    if (locked || !c.fire || (!w.auto && !pressed)) return;
    if (a.cooldown > 0 || a.drawing > 0 || a.reloading > 0) {
      // 半自动武器：冷却末尾按下时保留输入，避免吞枪
      if (!w.auto && pressed && a.cooldown < 0.08) a.triggerHeld = false;
      return;
    }
    if (w.slot === 'melee') { this.swing(a, w); return; }
    if (st.ammo <= 0) {
      if (pressed) this.events.push({ type: 'dry', actor: a.id, pos: copy(a.pos) });
      this.startReload(a);
      return;
    }
    this.fire(a, st, w);
  }

  startReload(a: Actor) {
    const st = this.current(a), w = WEAPONS[st.id];
    if (a.reloading > 0 || a.drawing > 0 || st.ammo >= w.mag || st.reserve <= 0 || w.slot === 'melee') return;
    a.reloading = w.reloadTime;
    a.scope = 0;
    this.events.push({ type: 'reload', actor: a.id, weapon: st.id, pos: copy(a.pos) });
  }

  private fire(a: Actor, st: WeaponState, w: WeaponDef) {
    st.ammo--;
    const interval = 60 / w.rpm;
    a.cooldown = a.cooldown > -TICK * 1.5 ? a.cooldown + interval : interval;
    const ang = Math.random() * Math.PI * 2, rad = this.spread(a) * Math.sqrt(Math.random());
    const dir = dirFrom(a.yaw + a.punchYaw + Math.cos(ang) * rad, a.pitch + a.punchPitch + Math.sin(ang) * rad);
    const eye = this.eye(a);

    const wall = this.world.raycast(eye, dir, w.range);
    let t = wall ? wall.t : w.range;
    let victim: Actor | null = null, zone: HitZone = 'chest';
    for (const e of this.actors) {
      if (!e.alive || e.team === a.team) continue; // 无友伤，子弹穿过队友
      const h = rayActor(eye, dir, e, t);
      if (h) { t = h.t; zone = h.zone; victim = e; }
    }
    const to = v3(eye.x + dir.x * t, eye.y + dir.y * t, eye.z + dir.z * t);
    this.events.push({
      type: 'shot', actor: a.id, weapon: w.id, from: eye, to,
      hitWorld: !victim && !!wall, normal: wall && !victim ? v3(wall.nx, wall.ny, wall.nz) : null,
    });
    if (victim) {
      const dmg = computeDamage(w, zone, t, victim.armor, victim.helmet);
      victim.armor -= dmg.armor;
      this.applyDamage(victim, a, w.id, zone, dmg.hp, dmg.armor, to);
    }
    a.lastShot = this.time;
    a.bloom = Math.min(w.spread.max, a.bloom + w.spread.perShot);
    a.punchPitch = Math.min(w.recoil.max, a.punchPitch + w.recoil.pitch * (0.85 + Math.random() * 0.3));
    a.punchYaw = clamp(a.punchYaw + (Math.random() - 0.5) * 2 * w.recoil.yaw, -w.recoil.max * 0.5, w.recoil.max * 0.5);
    if (w.sound === 'sniper') a.scope = 0;
    this.noise(a, w.sound === 'pistolQuiet' ? 18 : 48);
  }

  private swing(a: Actor, w: WeaponDef) {
    a.cooldown = 60 / w.rpm;
    a.lastShot = this.time;
    const eye = this.eye(a), dir = dirFrom(a.yaw, a.pitch);
    this.events.push({ type: 'swing', actor: a.id, pos: eye });
    for (const e of this.actors) {
      if (!e.alive || e.team === a.team) continue;
      const c = v3(e.pos.x, e.pos.y + e.height * 0.65, e.pos.z);
      const d = dist3D(eye, c);
      if (d > w.range || !this.world.clear(eye, c)) continue;
      const dot = ((c.x - eye.x) * dir.x + (c.y - eye.y) * dir.y + (c.z - eye.z) * dir.z) / d;
      if (dot < 0.7) continue;
      const f = dirFrom(e.yaw, 0), g = dirFrom(a.yaw, 0);
      const back = f.x * g.x + f.z * g.z > 0.5;
      const dmg = computeDamage(w, 'chest', d, e.armor, e.helmet, back ? 2.4 : 1);
      e.armor -= dmg.armor;
      this.applyDamage(e, a, 'knife', 'chest', dmg.hp, dmg.armor, c);
      return;
    }
  }

  applyDamage(v: Actor, by: Actor, weapon: WeaponId | 'c4', zone: HitZone, hp: number, armor: number, pos: Vec3) {
    if (!v.alive) return;
    v.hp -= hp;
    v.lastHurt = this.time;
    // 受击减速
    v.vel.x *= 0.75; v.vel.z *= 0.75;
    this.events.push({ type: 'hit', attacker: by.id, victim: v.id, zone, damage: hp, pos, armor: armor > 0 });
    if (by !== v) this.bots[v.id].hurt(by);
    if (v.hp > 0) return;
    v.hp = 0; v.alive = false; v.deaths++;
    v.deathTime = this.time;
    v.deathDir = Math.atan2(v.pos.x - by.pos.x, v.pos.z - by.pos.z);
    v.scope = 0; v.using = null;
    if (by !== v && by.team !== v.team) by.kills++;
    this.events.push({ type: 'kill', attacker: by.id, victim: v.id, weapon, headshot: zone === 'head', time: this.time });
    if (this.bomb.status === 'carried' && this.bomb.carrier === v.id) this.dropBomb(v);
  }

  /** 角色间软推挤，避免重叠也避免堵门 */
  private separate() {
    for (let i = 0; i < 10; i++) {
      for (let j = i + 1; j < 10; j++) {
        const a = this.actors[i], b = this.actors[j];
        if (!a.alive || !b.alive || Math.abs(a.pos.y - b.pos.y) > 1.5) continue;
        const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z;
        const d = Math.hypot(dx, dz);
        if (d > 0.66) continue;
        const nx = d > 0.01 ? dx / d : 1, nz = d > 0.01 ? dz / d : 0, push = (0.66 - d) * 0.25;
        for (const [p, s] of [[a, -1], [b, 1]] as [Actor, number][]) {
          const old = copy(p.pos);
          p.pos.x += nx * push * s; p.pos.z += nz * push * s;
          if (!canStand(this.world, p.pos, p.height)) { p.pos.x = old.x; p.pos.z = old.z; }
        }
      }
    }
  }

  // ------------------------------------------------------------------ C4
  dropBomb(a: Actor) {
    const f = a.alive ? dirFrom(a.yaw, 0) : v3();
    const p = v3(a.pos.x + f.x, a.pos.y, a.pos.z + f.z);
    const pos = a.alive && this.world.clear(this.eye(a), v3(p.x, a.pos.y + 0.6, p.z)) ? p : copy(a.pos);
    // 落到下方地面
    const g = this.world.raycast(v3(pos.x, pos.y + 0.6, pos.z), v3(0, -1, 0), 12);
    if (g) pos.y = pos.y + 0.6 - g.t;
    Object.assign(this.bomb, { status: 'dropped', carrier: -1, pos, blockUntil: this.time + 1.5, blockId: a.id });
    this.events.push({ type: 'bombDrop', pos, actor: a.id });
  }

  canPlant(a: Actor) {
    return this.phase === 'live' && this.bomb.status === 'carried' && this.bomb.carrier === a.id && a.onGround && !!plantSiteAt(a.pos);
  }
  canDefuse(a: Actor) {
    // 已经开始后允许因推挤短暂离地，但不能在跳跃中开始
    return this.phase === 'planted' && a.team === 'def' && this.bomb.status === 'planted' && (a.onGround || a.using === 'defuse')
      && dist3D(a.pos, this.bomb.pos) < RULES.defuseRange;
  }

  /** 处理按住 E；返回是否占用双手 */
  private updateUse(a: Actor, c: Command, dt: number): boolean {
    const want = c.use ? (this.canPlant(a) ? 'plant' : this.canDefuse(a) ? 'defuse' : null) : null;
    if (!want) { a.using = null; a.usingTime = 0; return false; }
    if (a.using !== want) {
      a.using = want; a.usingTime = 0; a.scope = 0; a.reloading = 0;
      this.events.push({ type: want === 'plant' ? 'plantStart' : 'defuseStart', pos: copy(a.pos), actor: a.id });
      this.noise(a, 14);
    }
    a.usingTime += dt;
    if (want === 'plant' && a.usingTime >= RULES.plant) {
      Object.assign(this.bomb, {
        status: 'planted', carrier: -1, pos: copy(a.pos), site: plantSiteAt(a.pos), timer: RULES.bomb, nextBeep: 1,
      });
      this.phase = 'planted';
      this.phaseTime = RULES.bomb;
      a.using = null;
      this.events.push({ type: 'planted', pos: copy(a.pos), actor: a.id });
    } else if (want === 'defuse' && a.usingTime >= RULES.defuse) {
      this.bomb.status = 'defused';
      a.using = null;
      this.events.push({ type: 'defused', pos: copy(this.bomb.pos), actor: a.id });
      this.endRound('def', 'defuse');
    }
    return true;
  }

  private updateBomb(dt: number) {
    const b = this.bomb;
    if (b.status === 'carried') {
      const c = this.actors[b.carrier];
      if (c) { b.pos.x = c.pos.x; b.pos.y = c.pos.y; b.pos.z = c.pos.z; }
    } else if (b.status === 'dropped') {
      for (const a of this.actors) {
        if (!a.alive || a.team !== 'atk' || (a.id === b.blockId && this.time < b.blockUntil)) continue;
        if (dist3D(a.pos, b.pos) < RULES.pickupRange) {
          b.status = 'carried'; b.carrier = a.id; b.pos = copy(a.pos);
          this.events.push({ type: 'bombPickup', pos: copy(a.pos), actor: a.id });
          break;
        }
      }
    } else if (b.status === 'planted') {
      // 回合已由清场结算后炸弹仍会走完，但不再改变胜负
      b.timer -= dt;
      b.nextBeep -= dt;
      if (b.nextBeep <= 0) {
        b.nextBeep = 0.12 + 0.95 * Math.pow(Math.max(0, b.timer) / RULES.bomb, 0.9);
        this.events.push({ type: 'beep', pos: copy(b.pos), actor: -1 });
      }
      if (b.timer <= 0) this.explode();
    }
  }

  private explode() {
    const b = this.bomb;
    b.status = 'exploded';
    this.events.push({ type: 'exploded', pos: copy(b.pos), actor: -1 });
    const settled = this.phase === 'over';
    if (!settled) this.endRound('atk', 'explosion');
    for (const a of this.actors) {
      if (!a.alive) continue;
      const d = dist3D(a.pos, b.pos);
      if (d < RULES.blastRadius) {
        const dmg = Math.round(260 * Math.pow(1 - d / RULES.blastRadius, 1.6) * (a.armor > 0 ? 0.7 : 1));
        if (dmg > 0) this.applyDamage(a, a, 'c4', 'chest', dmg, 0, copy(a.pos));
      }
    }
  }
}

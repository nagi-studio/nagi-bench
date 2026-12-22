import { Actor, RADIUS, Team, emptyIntent, other, rayActor } from './actor';
import { BotBrain, TeamMind } from './ai';
import { SPAWNS, Site, siteAt } from './layout';
import { V3, clamp, dirFrom, dist2D, dist3D, pick, rand, shuffle, v3, yawTo } from './math';
import { Nav } from './nav';
import { HIT_MULT, HitGroup, Slot, WeaponDef, WeaponId, makeWeapon } from './weapons';
import { World } from './world';

export type Mode = 'match' | 'pistol' | 'rifle';
export type Difficulty = 'easy' | 'normal' | 'hard';
export interface MatchConfig {
  team: Team; mode: Mode; difficulty: Difficulty;
  /** 手枪局护甲：标准第一回合无甲，可选轻甲 */
  pistolArmor: boolean;
  /** 手枪局副武器：阵营默认 / 全员大口径 */
  pistolHeavy: boolean;
}
export type Phase = 'idle' | 'freeze' | 'live' | 'post' | 'over';
export type EndReason = 'elim' | 'bomb' | 'defuse' | 'time';
export type BombMode = 'carried' | 'dropped' | 'planted' | 'defused' | 'exploded';
export interface Bomb { mode: BombMode; carrier: number; pos: V3; at: number; explodeAt: number; site: Site | null; nextBeep: number }

export const RULES = { tick: 1 / 64, freeze: 5, round: 105, post: 5.5, fuse: 40, plant: 3.2, defuse: 6, win: 8, half: 7, blast: 17 };
const GRAVITY = 15.5, JUMP = 5.75, BOTS_T = ['砂砾', '余烬', '驼铃', '赭石', '焰尾'], BOTS_CT = ['铜绿', '潮汐', '石榴', '灯塔', '孔雀'];

/** 模拟层对外事件：渲染、音频、UI 各自订阅，模拟层不知道它们存在 */
export type GameEvent =
  | { t: 'shot'; id: number; weapon: WeaponDef; from: V3; to: V3; hitWorld: boolean; n: V3 }
  | { t: 'swing'; id: number; pos: V3; heavy: boolean }
  | { t: 'hit'; id: number; by: number; pos: V3; group: HitGroup; damage: number; armored: boolean }
  | { t: 'kill'; id: number; by: number; weapon: string; head: boolean }
  | { t: 'step'; id: number; pos: V3; loud: number }
  | { t: 'land'; id: number; pos: V3 }
  | { t: 'reload'; id: number; pos: V3; dur: number }
  | { t: 'draw'; id: number; pos: V3 }
  | { t: 'dry'; id: number; pos: V3 }
  | { t: 'scope'; id: number; on: boolean }
  | { t: 'plantStart' | 'defuseStart' | 'planted' | 'beep' | 'defused' | 'exploded' | 'bombDrop' | 'bombPick'; id: number; pos: V3 }
  | { t: 'round'; n: number; pistol: boolean }
  | { t: 'live' }
  | { t: 'end'; winner: Team; reason: EndReason; matchOver: boolean };

export class Game {
  readonly world = new World();
  readonly nav = new Nav(this.world);
  actors: Actor[] = [];
  time = 0;
  phase: Phase = 'idle';
  phaseEnd = 0;
  round = 0;
  pistol = false;
  score: Record<Team, number> = { T: 0, CT: 0 };
  bomb: Bomb = { mode: 'carried', carrier: -1, pos: v3(), at: 0, explodeAt: 0, site: null, nextBeep: 0 };
  /** 玩家本体 id 与当前操控 id（接管 bot 后两者不同） */
  readonly meId = 0;
  controlled = 0;
  spectating = 0;
  cfg: MatchConfig = { team: 'T', mode: 'match', difficulty: 'normal', pistolArmor: false, pistolHeavy: false };
  loadout: { primary: WeaponId; secondary: WeaponId | null } = { primary: 'kr7', secondary: null };
  minds: Record<Team, TeamMind> = { T: new TeamMind(this, 'T'), CT: new TeamMind(this, 'CT') };
  /** 无人操控模式：测试/菜单背景用 */
  autopilot = false;
  private nextSpot = 0;
  private subs = new Set<(e: GameEvent) => void>();

  on(fn: (e: GameEvent) => void) { this.subs.add(fn); return () => { this.subs.delete(fn); }; }
  emit(e: GameEvent) { for (const f of this.subs) f(e); }

  get me() { return this.actors[this.controlled]; }
  get body() { return this.actors[this.meId]; }
  isBot(a: Actor) { return this.autopilot || a.id !== this.controlled; }
  alive(t: Team) { return this.actors.filter(a => a.team === t && a.alive); }

  // ───────────── 比赛 / 回合流程 ─────────────
  start(cfg: MatchConfig) {
    this.cfg = { ...cfg };
    this.score = { T: 0, CT: 0 };
    this.round = 0;
    this.loadout = { primary: cfg.team === 'T' ? 'kr7' : 'vx4', secondary: null };
    const names = { T: shuffle([...BOTS_T]), CT: shuffle([...BOTS_CT]) };
    this.actors = [];
    for (let i = 0; i < 10; i++) {
      const team = i < 5 ? cfg.team : other(cfg.team);
      const a = new Actor(i, i === 0 ? '你' : names[team].pop()!, team);
      a.brain = new BotBrain(this, a);
      this.actors.push(a);
    }
    this.newRound();
  }

  private newRound() {
    this.round++;
    if (this.round === RULES.half + 1) { // 半场换边
      for (const a of this.actors) a.team = other(a.team);
      this.score = { T: this.score.CT, CT: this.score.T };
      this.loadout = { primary: this.body.team === 'T' ? 'kr7' : 'vx4', secondary: null };
    }
    const m = this.cfg.mode;
    this.pistol = m === 'pistol' || (m === 'match' && (this.round === 1 || this.round === RULES.half + 1));
    this.controlled = this.spectating = this.meId;
    for (const t of ['T', 'CT'] as const) {
      const spots = shuffle([...SPAWNS[t]]);
      this.actors.filter(a => a.team === t).forEach((a, i) => this.spawn(a, spots[i]));
    }
    const carrier = pick(this.alive('T'));
    carrier.hasBomb = true;
    this.bomb = { mode: 'carried', carrier: carrier.id, pos: v3(), at: 0, explodeAt: 0, site: null, nextBeep: 0 };
    this.minds.T.plan(); this.minds.CT.plan();
    this.phase = 'freeze';
    this.phaseEnd = this.time + RULES.freeze;
    this.emit({ t: 'round', n: this.round, pistol: this.pistol });
  }

  private spawn(a: Actor, s: V3) {
    a.pos = { ...s }; a.prev = { ...s }; a.vel = v3();
    a.yaw = yawTo(s, v3(48, 0, 38)); a.pitch = 0;
    Object.assign(a, {
      onGround: true, crouch: 0, stepOffset: 0, hp: 100, alive: true, readyAt: 0, nextFire: 0, reloadStart: 0, reloadEnd: 0,
      bloom: 0, punchP: 0, punchY: 0, shots: 0, scoped: false, rescope: false, hasBomb: false, action: null, actionT: 0,
      lastSeenByEnemy: -9, hurtAt: -9, intent: emptyIntent(),
    });
    this.equip(a);
    a.brain.reset();
  }

  /** 按回合类型配发装备 */
  private equip(a: Actor) {
    const std: WeaponId = a.team === 'T' ? 'wren' : 'hush';
    if (this.pistol) {
      a.armor = this.cfg.pistolArmor ? 50 : 0; a.helmet = false;
      a.slots = { primary: null, secondary: makeWeapon(this.cfg.pistolHeavy ? 'basilisk' : std), melee: makeWeapon('fang') };
      a.slot = 'secondary';
    } else {
      a.armor = 100; a.helmet = true;
      const me = a.id === this.meId && !this.autopilot;
      const rifle: WeaponId = me ? this.loadout.primary : Math.random() < 0.18 ? 'lr90' : a.team === 'T' ? 'kr7' : 'vx4';
      const side: WeaponId = me && this.loadout.secondary ? this.loadout.secondary : !me && Math.random() < 0.2 ? 'basilisk' : std;
      a.slots = { primary: makeWeapon(rifle), secondary: makeWeapon(side), melee: makeWeapon('fang') };
      a.slot = 'primary';
    }
    a.lastSlot = a.slot === 'primary' ? 'secondary' : 'melee';
  }

  /** 冻结时间内可更换装备（手枪局除外） */
  setLoadout(primary: WeaponId, secondary: WeaponId | null) {
    this.loadout = { primary, secondary };
    if (this.phase === 'freeze' && !this.pistol && this.body.alive && this.controlled === this.meId) {
      this.equip(this.body);
      this.emit({ t: 'draw', id: this.meId, pos: this.body.pos });
      return true;
    }
    return false;
  }
  get canBuy() { return this.phase === 'freeze' && !this.pistol; }

  private endRound(winner: Team, reason: EndReason) {
    if (this.phase !== 'live') return;
    this.score[winner]++;
    const over = this.score[winner] >= RULES.win;
    this.phase = 'post';
    this.phaseEnd = this.time + RULES.post;
    this.emit({ t: 'end', winner, reason, matchOver: over });
  }

  private checkEnd() {
    if (this.phase !== 'live') return;
    const planted = this.bomb.mode === 'planted';
    if (!this.alive('CT').length) this.endRound('T', 'elim');
    else if (!this.alive('T').length && !planted) this.endRound('CT', 'elim');
    else if (!planted && this.time >= this.phaseEnd) this.endRound('CT', 'time');
  }

  // ───────────── 主循环（固定步长） ─────────────
  tick(dt: number) {
    if (this.phase === 'idle' || this.phase === 'over') return;
    this.time += dt;
    if (this.phase === 'freeze' && this.time >= this.phaseEnd) {
      this.phase = 'live'; this.phaseEnd = this.time + RULES.round;
      this.emit({ t: 'live' });
    } else if (this.phase === 'post' && this.time >= this.phaseEnd) {
      if (Math.max(this.score.T, this.score.CT) >= RULES.win) { this.phase = 'over'; return; }
      this.newRound();
      return;
    }
    for (const a of this.actors) {
      a.prev.x = a.pos.x; a.prev.y = a.pos.y; a.prev.z = a.pos.z;
      if (a.alive && this.isBot(a)) a.brain.update(dt);
    }
    for (const a of this.actors) if (a.alive) this.updateActor(a, dt);
    this.separate();
    if (!this.me.alive && this.spectating === this.controlled && this.time > this.me.diedAt + 1.2) this.cycleSpectate(1);
    if (this.time > this.nextSpot) { this.nextSpot = this.time + 0.12; this.spotForPlayer(); }
    this.updateBomb(dt);
    this.checkEnd();
  }

  private updateActor(a: Actor, dt: number) {
    const i = a.intent, frozen = this.phase === 'freeze';
    this.updateAction(a, dt);
    const locked = frozen || a.action !== null;
    // 蹲起
    const want = i.crouch || a.action !== null ? 1 : 0;
    if (want > a.crouch) a.crouch = Math.min(1, a.crouch + dt * 7);
    else if (want < a.crouch && this.world.isFree(a.pos, RADIUS, 1.8)) a.crouch = Math.max(0, a.crouch - dt * 7);
    // 移动：地面加速度 + 摩擦，空中弱控制
    let f = locked ? 0 : i.fwd, s = locked ? 0 : i.side;
    const l = Math.hypot(f, s);
    if (l > 1) { f /= l; s /= l; }
    const max = a.weapon.def.speed * (a.scoped ? 0.45 : 1) * (1 - 0.6 * a.crouch) * (i.walk ? 0.5 : 1);
    const sn = Math.sin(a.yaw), cs = Math.cos(a.yaw);
    const wx = (-sn * f + cs * s) * max, wz = (-cs * f - sn * s) * max;
    const k = a.onGround ? 1 - Math.exp(-dt * (l > 0 ? 11 : 13)) : 1 - Math.exp(-dt * 1.6);
    a.vel.x += (wx - a.vel.x) * k; a.vel.z += (wz - a.vel.z) * k;
    if (i.jump && a.onGround && !locked) { a.vel.y = JUMP; a.onGround = false; this.emit({ t: 'step', id: a.id, pos: { ...a.pos }, loud: 0.7 }); }
    a.vel.y -= GRAVITY * dt;
    const wasGround = a.onGround, fall = a.vel.y;
    a.stepOffset += this.world.move(a, RADIUS, a.height, dt);
    a.stepOffset *= Math.exp(-dt * 14);
    if (!wasGround && a.onGround && fall < -3) {
      this.emit({ t: 'land', id: a.id, pos: { ...a.pos } });
      if (fall < -9.5) this.damage(a, a, Math.round((-fall - 9.5) * 12), 'leg', '坠落', false);
      if (!a.alive) return;
    }
    // 脚步
    if (a.onGround) {
      a.stepDist += a.speed2D * dt;
      if (a.stepDist > 2.1) {
        a.stepDist = 0;
        if (a.speed2D > 2.9) { this.emit({ t: 'step', id: a.id, pos: { ...a.pos }, loud: 1 }); this.hear(a, 13); }
      }
    }
    this.updateWeapon(a, dt, frozen);
  }

  // ───────────── 武器 ─────────────
  selectSlot(a: Actor, s: Slot) {
    if (!a.slots[s] || a.slot === s || a.action) return;
    a.lastSlot = a.slot; a.slot = s;
    a.readyAt = this.time + a.weapon.def.draw;
    a.reloadEnd = 0; a.bloom = 0; a.rescope = false;
    this.setScope(a, false);
    this.emit({ t: 'draw', id: a.id, pos: a.pos });
  }
  setScope(a: Actor, on: boolean) {
    if (a.scoped === on) return;
    a.scoped = on;
    this.emit({ t: 'scope', id: a.id, on });
  }

  private updateWeapon(a: Actor, dt: number, frozen: boolean) {
    const w = a.weapon, d = w.def, i = a.intent;
    const firing = this.time - a.lastShot < 60 / d.rpm + 0.06;
    a.bloom = Math.max(0, a.bloom - d.spread.recover * dt * (firing ? 0.25 : 1));
    const rec = Math.exp(-dt * (firing ? 1.4 : 7));
    a.punchP *= rec; a.punchY *= rec;
    if (!firing) a.shots = 0;

    if (a.reloading && this.time >= a.reloadEnd) {
      const n = Math.min(d.mag - w.mag, w.reserve);
      w.mag += n; w.reserve -= n; a.reloadEnd = 0;
    }
    const altEdge = i.alt && !a.altLatch;
    a.altLatch = i.alt;
    const trigger = i.fire && (d.auto || !a.fireLatch);
    if (!i.fire) a.fireLatch = false;
    if (a.action || this.time < a.readyAt) return;

    if (d.scope) {
      if (altEdge && !a.reloading) { this.setScope(a, !a.scoped); a.rescope = false; }
      if (a.rescope && this.time >= a.nextFire && !a.reloading && w.mag > 0) { a.rescope = false; this.setScope(a, true); }
    }
    if (i.reload || (w.mag === 0 && this.time > a.nextFire)) this.reload(a);
    if (frozen || a.reloading || this.time < a.nextFire) return;
    if (d.slot === 'melee') {
      if (i.fire || i.alt) this.melee(a, !i.fire);
      return;
    }
    if (!trigger) return;
    a.fireLatch = true;
    if (w.mag <= 0) { a.nextFire = this.time + 0.3; this.emit({ t: 'dry', id: a.id, pos: a.pos }); return; }
    this.fire(a);
  }

  private reload(a: Actor) {
    const w = a.weapon;
    if (a.reloading || w.def.slot === 'melee' || w.mag >= w.def.mag || w.reserve <= 0) return;
    a.reloadStart = this.time; a.reloadEnd = this.time + w.def.reload;
    a.rescope = false; this.setScope(a, false);
    this.emit({ t: 'reload', id: a.id, pos: a.pos, dur: w.def.reload });
  }

  private fire(a: Actor) {
    const w = a.weapon, d = w.def;
    w.mag--;
    a.nextFire = this.time + 60 / d.rpm;
    const o = a.eye(), sp = a.spread();
    const ang = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * sp;
    const dir = dirFrom(a.yaw + a.punchY + Math.cos(ang) * r, clamp(a.pitch + a.punchP + Math.sin(ang) * r, -1.55, 1.55));
    const wh = this.world.raycast(o, dir, 200);
    let t = wh ? wh.t : 200;
    let target: Actor | null = null, group: HitGroup = 'chest';
    for (const e of this.actors) {
      if (!e.alive || e.team === a.team) continue;
      const h = rayActor(e, o, dir, t);
      if (h) { t = h.t; target = e; group = h.group; }
    }
    const to = v3(o.x + dir.x * t, o.y + dir.y * t, o.z + dir.z * t);
    this.emit({ t: 'shot', id: a.id, weapon: d, from: o, to, hitWorld: !!wh && !target, n: wh ? v3(wh.nx, wh.ny, wh.nz) : v3(0, 1, 0) });
    // 后坐力：前几发几乎纯上扬，随后左右摆动
    a.shots++;
    const ramp = Math.min(1, 0.55 + a.shots * 0.12), cap = d.recoil.up * 9;
    a.punchP = Math.min(cap, a.punchP + d.recoil.up * ramp);
    a.punchY += d.recoil.side * (a.shots < 4 ? rand(-0.35, 0.35) : Math.sin(a.shots * 0.72) + rand(-0.4, 0.4));
    a.bloom = Math.min(d.spread.max, a.bloom + d.spread.shot);
    a.lastShot = this.time;
    if (a.scoped) { this.setScope(a, false); a.rescope = true; }
    this.hear(a, d.id === 'hush' ? 16 : 42);
    if (target) this.damage(target, a, d.damage * HIT_MULT[group] * Math.pow(d.falloff, t / 25), group, d.name, group === 'head', d.armorPen, to);
  }

  private melee(a: Actor, heavy: boolean) {
    const d = a.weapon.def, o = a.eye();
    a.nextFire = this.time + (heavy ? 1 : 60 / d.rpm);
    a.lastShot = this.time;
    this.emit({ t: 'swing', id: a.id, pos: o, heavy });
    let hit: { e: Actor; t: number; group: HitGroup } | null = null;
    for (const off of [0, -0.18, 0.18, -0.34, 0.34]) { // 扇形扫过
      const dir = dirFrom(a.yaw + off, a.pitch);
      const wall = this.world.raycast(o, dir, d.range!);
      for (const e of this.actors) {
        if (!e.alive || e.team === a.team) continue;
        const h = rayActor(e, o, dir, wall ? wall.t : d.range!);
        if (h && (!hit || h.t < hit.t)) hit = { e, t: h.t, group: h.group };
      }
      if (hit) break;
    }
    if (!hit) return;
    const f = dirFrom(hit.e.yaw, 0), g = dirFrom(a.yaw, 0);
    const back = f.x * g.x + f.z * g.z > 0.55;
    const dmg = (heavy ? 70 : d.damage) * (back ? 2.4 : 1) * HIT_MULT[hit.group];
    this.damage(hit.e, a, dmg, hit.group, d.name, hit.group === 'head', d.armorPen, hit.e.chest());
  }

  damage(e: Actor, by: Actor, raw: number, group: HitGroup, weapon: string, head: boolean, pen = 1, pos: V3 = e.chest()) {
    if (!e.alive || this.phase === 'freeze') return;
    let dmg = raw;
    const covered = e.armor > 0 && pen < 1 && group !== 'leg' && (group !== 'head' || e.helmet);
    if (covered) { // 护甲吸收一部分伤害，并按吸收量损耗
      const absorbed = Math.min(raw * (1 - pen), e.armor * 2);
      dmg = raw - absorbed;
      e.armor = Math.max(0, Math.round(e.armor - absorbed * 0.5));
    }
    dmg = Math.max(1, Math.round(dmg));
    e.hp -= dmg;
    e.hurtAt = this.time;
    this.emit({ t: 'hit', id: e.id, by: by.id, pos, group, damage: dmg, armored: covered });
    if (by !== e) e.brain.onHurt(by);
    if (e.hp <= 0) this.kill(e, by, weapon, head);
  }

  private kill(e: Actor, by: Actor, weapon: string, head: boolean) {
    e.hp = 0; e.alive = false; e.deaths++; e.diedAt = this.time;
    e.scoped = false; e.action = null; e.reloadEnd = 0;
    const l = dist2D(e.pos, by.pos) || 1;
    e.deathDir = v3((e.pos.x - by.pos.x) / l, 0, (e.pos.z - by.pos.z) / l);
    if (by !== e) by.kills++;
    this.emit({ t: 'kill', id: e.id, by: by.id, weapon, head });
    if (e.hasBomb) this.dropBomb(e);
    if (e.id === this.controlled) this.spectating = e.id; // 先停留在死亡镜头，稍后自动切到队友
    else if (e.id === this.spectating) this.cycleSpectate(1);
  }

  private hear(src: Actor, range: number) {
    for (const a of this.actors) if (a.alive && a.team !== src.team && dist3D(a.pos, src.pos) < range) a.brain.onHear(src.pos);
  }

  // ───────────── 观战 / 接管 ─────────────
  cycleSpectate(dir: number) {
    const team = this.body.team;
    let pool = this.alive(team);
    if (!pool.length) pool = this.actors.filter(a => a.alive);
    if (!pool.length) return;
    const k = pool.findIndex(a => a.id === this.spectating);
    this.spectating = pool[(k + dir + pool.length) % pool.length].id;
  }
  get canTakeover() {
    const s = this.actors[this.spectating];
    return !this.me?.alive && !!s?.alive && s.team === this.body.team && this.phase === 'live';
  }
  takeover() {
    if (!this.canTakeover) return false;
    const a = this.actors[this.spectating];
    a.intent = emptyIntent(); a.punchP = a.punchY = 0;
    this.controlled = a.id;
    return true;
  }
  /** 当前镜头所在角色 */
  get view() { return this.me?.alive ? this.me : this.actors[this.spectating]; }

  /** 玩家亲眼看到的敌人同样写入队伍情报（小地图、队友 AI 共用） */
  private spotForPlayer() {
    const a = this.me;
    if (this.autopilot || !a.alive || this.phase !== 'live') return;
    for (const e of this.actors) if (e.alive && e.team !== a.team && a.brain.canSee(e)) this.minds[a.team].report(e);
  }

  // ───────────── C4 ─────────────
  canPlant(a: Actor) { return this.phase === 'live' && a.hasBomb && a.onGround && siteAt(a.pos) !== null; }
  canDefuse(a: Actor) {
    return this.phase === 'live' && a.team === 'CT' && this.bomb.mode === 'planted' && dist3D(a.pos, this.bomb.pos) < 1.7;
  }
  dropBomb(a: Actor) {
    if (!a.hasBomb) return;
    a.hasBomb = false; a.action = null;
    const f = a.alive ? dirFrom(a.yaw, 0) : v3();
    const p = { x: a.pos.x + f.x * 1.2, y: a.pos.y, z: a.pos.z + f.z * 1.2 };
    // 避免扔进墙里
    const at = this.world.isFree({ ...p, y: p.y + 0.1 }, 0.2, 0.4) && this.world.los(a.chest(), { ...p, y: p.y + 0.3 }) ? p : { ...a.pos };
    const g = this.world.raycast({ ...at, y: at.y + 0.5 }, v3(0, -1, 0), 12);
    this.bomb = { ...this.bomb, mode: 'dropped', carrier: a.id, pos: { ...at, y: g ? at.y + 0.5 - g.t : at.y }, at: this.time };
    this.emit({ t: 'bombDrop', id: a.id, pos: this.bomb.pos });
  }

  private updateAction(a: Actor, dt: number) {
    const can = a.intent.use && !a.reloading ? (this.canPlant(a) ? 'plant' : this.canDefuse(a) ? 'defuse' : null) : null;
    if (can !== a.action) {
      a.action = can; a.actionT = 0;
      if (can) {
        this.setScope(a, false);
        this.emit({ t: can === 'plant' ? 'plantStart' : 'defuseStart', id: a.id, pos: { ...a.pos } });
        if (can === 'defuse') this.hear(a, 18);
      }
    }
    if (!a.action) return;
    a.actionT += dt;
    if (a.action === 'plant' && a.actionT >= RULES.plant) {
      a.action = null; a.hasBomb = false;
      const f = dirFrom(a.yaw, 0);
      const p = { x: a.pos.x + f.x * 0.45, y: a.pos.y, z: a.pos.z + f.z * 0.45 };
      this.bomb = {
        mode: 'planted', carrier: a.id, pos: this.world.isFree(p, 0.15, 0.3) ? p : { ...a.pos }, at: this.time,
        explodeAt: this.time + RULES.fuse, site: siteAt(a.pos), nextBeep: this.time + 1,
      };
      this.emit({ t: 'planted', id: a.id, pos: this.bomb.pos });
      this.minds.T.onPlanted(); this.minds.CT.onPlanted();
    } else if (a.action === 'defuse' && a.actionT >= RULES.defuse) {
      a.action = null;
      this.bomb.mode = 'defused';
      this.emit({ t: 'defused', id: a.id, pos: this.bomb.pos });
      this.endRound('CT', 'defuse');
    }
  }

  private updateBomb(_dt: number) {
    const b = this.bomb;
    if (b.mode === 'carried') {
      const c = this.actors[b.carrier]; b.pos = { ...c.pos };
    } else if (b.mode === 'dropped') {
      for (const a of this.actors) {
        if (!a.alive || a.team !== 'T' || dist3D(a.pos, b.pos) > 1.1) continue;
        if (a.id === b.carrier && this.time - b.at < 1.5) continue; // 刚丢下的人不立刻捡回
        a.hasBomb = true; b.mode = 'carried'; b.carrier = a.id;
        this.emit({ t: 'bombPick', id: a.id, pos: { ...a.pos } });
        break;
      }
    } else if (b.mode === 'planted') {
      if (this.time >= b.nextBeep) {
        const left = b.explodeAt - this.time;
        b.nextBeep = this.time + clamp(left / RULES.fuse, 0.1, 1);
        this.emit({ t: 'beep', id: -1, pos: b.pos });
      }
      if (this.time >= b.explodeAt) {
        b.mode = 'exploded';
        this.emit({ t: 'exploded', id: -1, pos: b.pos });
        this.endRound('T', 'bomb');
        const planter = this.actors[b.carrier];
        for (const a of this.actors) {
          const d = dist3D(a.pos, b.pos);
          if (a.alive && d < RULES.blast) this.damage(a, a.id === planter.id ? a : planter, 260 * Math.pow(1 - d / RULES.blast, 1.3), 'chest', 'C4', false, 0.8);
        }
      }
    }
  }

  /** 角色之间柔性分离，避免重叠；位移仍走世界碰撞 */
  private separate() {
    for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) {
      const a = this.actors[i], b = this.actors[j];
      if (!a.alive || !b.alive || Math.abs(a.pos.y - b.pos.y) > 1.6) continue;
      const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d = Math.hypot(dx, dz), min = RADIUS * 1.9;
      if (d >= min) continue;
      const nx = d > 0.01 ? dx / d : 1, nz = d > 0.01 ? dz / d : 0, push = (min - d) * 0.25;
      for (const [q, s] of [[a, -1], [b, 1]] as const) {
        if (q.action) continue;
        // 切向分量让迎面相遇的两人互相绕开，而不是顶死；放不下时退回纯切向/纯法向
        for (const [n, t] of [[1, 0.8], [0, 1], [1, 0]]) {
          const p = { x: q.pos.x + (nx * n - nz * t) * push * s, y: q.pos.y, z: q.pos.z + (nz * n + nx * t) * push * s };
          if (this.world.isFree(p, RADIUS, q.height)) { q.pos.x = p.x; q.pos.z = p.z; break; }
        }
      }
    }
  }
}

import type { Game } from './game';
import { Actor, Team, emptyIntent } from './actor';
import { HOLDS, HoldSpot, PLANT_SPOTS, ROUTES, Site } from './layout';
import { V3, angDiff, clamp, dirFrom, dist2D, dist3D, pick, pitchTo, rand, shuffle, v3, yawTo } from './math';

const SKILL = {
  easy: { react: [0.5, 0.85], err: 0.075, settle: 1.1, turn: 5, head: 0.1 },
  normal: { react: [0.28, 0.5], err: 0.048, settle: 2, turn: 7.5, head: 0.25 },
  hard: { react: [0.15, 0.28], err: 0.028, settle: 3.2, turn: 11, head: 0.45 },
} as const;
const FOV_COS = Math.cos((62 * Math.PI) / 180);
const VIEW = 75;

/** 队伍层：开局分工、共享情报、下包后的全队指令 */
export class TeamMind {
  site: Site = 'A';
  /** 共享情报：敌人 id → 最后已知位置 */
  intel = new Map<number, { pos: V3; at: number }>();
  constructor(private g: Game, private team: Team) {}

  plan() {
    this.intel.clear();
    const bots = shuffle(this.g.actors.filter(a => a.team === this.team));
    if (this.team === 'T') {
      this.site = Math.random() < 0.5 ? 'A' : 'B';
      const lanes = this.site === 'A' ? ['long', 'long', 'cat', 'cat', 'long'] : ['tunnel', 'tunnel', 'lower', 'mid', 'tunnel'];
      bots.forEach((a, i) => a.brain.assignRoute([...ROUTES[this.site][lanes[i]]], a.hasBomb ? 3 : i * 0.35));
    } else {
      const jobs: (Site | 'M')[] = ['A', 'B', 'A', 'B', 'M'];
      const pools = { A: shuffle([...HOLDS.A]), B: shuffle([...HOLDS.B]), M: shuffle([...HOLDS.M]) };
      bots.forEach((a, i) => a.brain.assignHold(jobs[i], pools[jobs[i]].pop()!));
    }
  }

  report(e: Actor) {
    this.intel.set(e.id, { pos: { ...e.pos }, at: this.g.time });
    e.lastSeenByEnemy = this.g.time;
    if (this.team !== 'CT' || this.g.bomb.mode === 'planted') return;
    // 守方回防：某点附近连续发现 2+ 敌人时，中路与另一点抽人支援
    const near = { A: 0, B: 0 };
    for (const i of this.intel.values()) {
      if (this.g.time - i.at > 8) continue;
      if (i.pos.z > 48 && i.pos.x > 40) near.A++;
      if (i.pos.z < 26 && i.pos.x > 28) near.B++;
    }
    for (const s of ['A', 'B'] as const) {
      if (near[s] < 2) continue;
      const move = this.g.alive('CT').filter(a => a.brain.job !== s);
      const quota = a2(this.g.alive('CT').filter(a => a.brain.job === s).length);
      for (const a of move.slice(0, quota)) a.brain.assignHold(s, pick(HOLDS[s]));
    }
  }
  onPlanted() {
    for (const a of this.g.alive(this.team)) a.brain.interrupt();
  }
  /** 离炸弹最近的存活守方 bot 负责拆除 */
  isDefuser(a: Actor) {
    const g = this.g, bots = g.alive('CT').filter(b => g.isBot(b));
    bots.sort((p, q) => dist2D(p.pos, g.bomb.pos) - (p.brain.defusing ? 3 : 0) - dist2D(q.pos, g.bomb.pos) + (q.brain.defusing ? 3 : 0));
    return bots[0] === a;
  }
}
const a2 = (have: number) => Math.max(0, 4 - have);

export type BotState = 'advance' | 'hold' | 'engage' | 'hunt' | 'plant' | 'guard' | 'defuse' | 'fetch';

/** 单兵状态机：感知 → 选状态 → 设定移动目标 + 瞄准目标 → 写入 Intent */
export class BotBrain {
  state: BotState = 'advance';
  job: Site | 'M' = 'A';
  defusing = false;
  private route: V3[] = [];
  private spot: HoldSpot | null = null;
  private holdUntil = 0;
  private delayUntil = 0;
  // 感知
  private target: Actor | null = null;
  private seenAt = 0; private reactAt = 0; private lostAt = -9;
  private lastPos: V3 | null = null;
  private noise: { pos: V3; at: number } | null = null;
  private nextSense = 0;
  // 瞄准
  private errY = 0; private errP = 0; private aimHead = false;
  private lookYaw = 0; private lookUntil = 0;
  private burst = 0; private pauseUntil = 0;
  private strafe = 1; private strafeUntil = 0;
  // 导航
  private path: V3[] = []; private pi = 0; private goal: V3 | null = null; private repathAt = 0;
  private stuckPos = v3(); private stuckAt = 0; private stuckN = 0; private nudgeUntil = 0; private nudge = 1;
  private readonly seed: number;

  constructor(private g: Game, private a: Actor) { this.seed = a.id * 7.3 + 1; }

  reset() {
    this.state = 'advance'; this.target = null; this.lastPos = null; this.noise = null; this.spot = null;
    this.route = []; this.path = []; this.goal = null; this.defusing = false; this.holdUntil = 0; this.stuckN = 0;
    this.lostAt = -9; this.nextSense = 0; this.lookYaw = this.a.yaw; this.burst = 0; this.pauseUntil = 0; this.nudgeUntil = 0;
  }
  interrupt() { this.route = []; this.spot = null; this.goal = null; this.noise = null; }
  assignRoute(r: V3[], delay: number) {
    this.route = r.map(p => ({ ...p })); this.job = this.g.minds.T.site; this.spot = null; this.delayUntil = this.g.time + 5 + delay;
  }
  assignHold(job: Site | 'M', s: HoldSpot) { this.job = job; this.spot = s; this.holdUntil = 0; }
  onHurt(by: Actor) {
    if (!this.target) { this.noise = { pos: { ...by.pos }, at: this.g.time }; this.lookYaw = yawTo(this.a.pos, by.pos); this.lookUntil = this.g.time + 1.2; }
  }
  onHear(p: V3) {
    if (this.target || (this.noise && this.g.time - this.noise.at < 0.6)) return;
    this.noise = { pos: { x: p.x + rand(-1.5, 1.5), y: p.y, z: p.z + rand(-1.5, 1.5) }, at: this.g.time };
  }

  private get skill() { return SKILL[this.g.cfg.difficulty]; }

  // ───────────── 感知 ─────────────
  canSee(e: Actor): boolean {
    const o = this.a.eye(), h = e.head(), d = dist3D(o, h);
    if (d > VIEW) return false;
    const f = dirFrom(this.a.yaw, 0);
    const cos = ((h.x - o.x) * f.x + (h.z - o.z) * f.z) / Math.max(0.01, Math.hypot(h.x - o.x, h.z - o.z));
    if (cos < FOV_COS && d > 2.2) return false;
    return this.g.world.los(o, h) || this.g.world.los(o, e.chest());
  }
  private sense() {
    const g = this.g, now = g.time;
    let best: Actor | null = null, bs = Infinity;
    for (const e of g.actors) {
      if (!e.alive || e.team === this.a.team || !this.canSee(e)) continue;
      g.minds[this.a.team].report(e);
      const score = dist3D(e.pos, this.a.pos) + Math.abs(angDiff(yawTo(this.a.pos, e.pos), this.a.yaw)) * 8 - (e === this.target ? 6 : 0) - (e.action ? 10 : 0);
      if (score < bs) { bs = score; best = e; }
    }
    if (best) {
      if (best !== this.target) {
        const quick = now - this.lostAt < 1.5 && this.target === null ? 0.5 : 1;
        this.seenAt = now;
        this.reactAt = now + rand(this.skill.react[0], this.skill.react[1]) * quick;
        const e = this.skill.err * (1 + dist3D(best.pos, this.a.pos) * 0.012);
        this.errY = rand(-e, e) * 1.6; this.errP = rand(-e, e);
        this.aimHead = Math.random() < this.skill.head;
        this.burst = 0;
      }
      this.target = best; this.lastPos = { ...best.pos };
    } else if (this.target) {
      this.target = null; this.lostAt = now;
    }
  }

  // ───────────── 导航 ─────────────
  /** 返回是否已到达 */
  private goTo(p: V3, tol = 0.7): boolean {
    const a = this.a, now = this.g.time;
    if (dist2D(a.pos, p) < tol && Math.abs(a.pos.y - p.y) < 1.2) { this.goal = null; return true; }
    if (!this.goal || dist3D(this.goal, p) > 1 || now > this.repathAt) {
      this.goal = { ...p };
      this.path = this.g.nav.find(a.pos, p, this.seed) ?? [];
      this.pi = 0; this.repathAt = now + rand(3.5, 5);
      if (!this.path.length) return true;
    }
    const nav = this.g.nav;
    while (this.pi < this.path.length - 1 && dist2D(a.pos, this.path[this.pi]) < 0.45) this.pi++;
    // 拉直：跳到最远可直达节点
    for (let k = Math.min(this.path.length - 1, this.pi + 9); k > this.pi; k--) {
      if (nav.clear(a.pos, this.path[k])) { this.pi = k; break; }
    }
    const last = this.pi >= this.path.length - 1;
    const t = this.path[this.pi];
    if (last && dist2D(a.pos, t) < 0.35) { this.goal = null; return true; }
    this.moveToward(t);
    // 卡住检测：横移脱困 → 跳跃 → 重新寻路
    if (now - this.stuckAt > 0.7) {
      if (dist2D(a.pos, this.stuckPos) < 0.35) {
        this.stuckN++;
        this.nudge = Math.random() < 0.5 ? -1 : 1; this.nudgeUntil = now + 0.35;
        if (this.stuckN > 2) a.intent.jump = true;
        this.goal = null;
      } else this.stuckN = 0;
      this.stuckAt = now; this.stuckPos = { ...a.pos };
    }
    return false;
  }
  private moveToward(t: V3) {
    const a = this.a, y = yawTo(a.pos, t) - a.yaw;
    a.intent.fwd = Math.cos(y); a.intent.side = -Math.sin(y);
    if (this.g.time < this.nudgeUntil) {
      a.intent.fwd = -Math.sin(y) * this.nudge * -1; a.intent.side = -Math.cos(y) * this.nudge;
    }
    if (!this.target && this.g.time > this.lookUntil) this.lookYaw = yawTo(a.pos, t);
  }

  // ───────────── 主更新 ─────────────
  update(dt: number) {
    const g = this.g, a = this.a, now = g.time;
    a.intent = emptyIntent();
    if (g.phase === 'freeze') return;
    if (now >= this.nextSense) { this.nextSense = now + 0.09 + (a.id % 3) * 0.01; this.sense(); }
    if (this.target && !this.target.alive) { this.target = null; this.lostAt = now - 9; this.lastPos = null; }
    this.defusing = a.action === 'defuse';

    if (this.target) {
      const urgent = this.defusing && (g.bomb.explodeAt - now < 7 || a.actionT > 4);
      const sticky = a.action === 'plant' && a.actionT > 2;
      if (urgent || sticky) a.intent.use = true;
      else { this.state = 'engage'; this.engage(dt, this.target); return; }
    } else this.objective();
    this.manageWeapon();
    this.aimAt(this.lookYaw, this.lookPitch(), dt, this.skill.turn * 0.7);
  }
  private lookPitch() { return this.state === 'plant' || this.state === 'defuse' ? -0.6 : 0; }

  /** 无可见敌人时的目标选择 */
  private objective() {
    const g = this.g, a = this.a, now = g.time, b = g.bomb;
    if (g.phase !== 'live') return;
    // 炸弹优先级最高
    if (b.mode === 'planted') { if (a.team === 'CT') this.retake(); else this.guard(b.pos); return; }
    if (a.team === 'T' && b.mode === 'dropped') {
      const mates = g.alive('T').filter(m => g.isBot(m)).sort((p, q) => dist2D(p.pos, b.pos) - dist2D(q.pos, b.pos));
      if (mates.indexOf(a) < 2) { this.state = 'fetch'; this.goTo(b.pos, 0.5); return; }
    }
    // 追击刚丢失的目标（持包者不追）
    if (this.lastPos && now - this.lostAt < 3.5 && !a.hasBomb) {
      this.state = 'hunt';
      if (a.team === 'CT' && this.spot && dist2D(a.pos, this.lastPos) > 9) { // 守方远距离保持架枪
        this.lookYaw = yawTo(a.pos, this.lastPos); return;
      }
      if (this.goTo(this.lastPos, 1)) { this.lastPos = null; this.lookYaw += rand(-1.5, 1.5); }
      return;
    }
    if (a.team === 'T') this.attack(); else this.defend();
    // 听到动静：看向声源
    if (this.noise && now - this.noise.at < 1.6) this.lookYaw = yawTo(a.pos, this.noise.pos);
  }

  private attack() {
    const g = this.g, a = this.a, now = g.time;
    if (now < this.delayUntil) return;
    if (this.route.length) {
      this.state = 'advance';
      if (this.goTo(this.route[0], 1.6)) this.route.shift();
      return;
    }
    const site = g.minds.T.site;
    if (a.hasBomb) {
      this.state = 'plant';
      if (!this.spot) { const p = pick(PLANT_SPOTS[site]); this.spot = { pos: p, look: p }; }
      if (this.goTo(this.spot.pos, 0.6)) a.intent.use = true;
      if (a.action === 'plant') { a.intent = emptyIntent(); a.intent.use = true; }
      return;
    }
    // 清点并等待：若炸弹长时间没来（例如在玩家手上），就在点内巡逻
    this.patrol(HOLDS[site], [4, 8]);
  }
  private defend() {
    this.patrol(this.job === 'M' ? HOLDS.M : HOLDS[this.job], [11, 20]);
  }
  /** 在一组据点间轮换 */
  private patrol(spots: HoldSpot[], stay: [number, number]) {
    const now = this.g.time;
    if (!this.spot || (this.holdUntil > 0 && now > this.holdUntil)) { this.spot = pick(spots); this.holdUntil = 0; }
    const s = this.spot;
    if (this.holdUntil > 0) { this.scan(s); return; }
    this.state = 'advance';
    if (this.goTo(s.pos, 0.7)) this.holdUntil = now + rand(stay[0], stay[1]);
  }
  private scan(s: HoldSpot) {
    this.state = 'hold';
    if (this.g.time > this.lookUntil) {
      this.lookYaw = yawTo(this.a.pos, s.look) + rand(-0.3, 0.3);
      this.lookUntil = this.g.time + rand(1.2, 2.8);
    }
  }
  private guard(p: V3) {
    const g = this.g, site = g.bomb.site ?? 'A', now = g.time;
    // 有人在拆 → 立刻压上
    if (g.actors.some(e => e.alive && e.action === 'defuse')) { this.state = 'hunt'; this.goTo(p, 2); return; }
    if (g.bomb.explodeAt - now < 6 && dist2D(this.a.pos, p) < 20) { this.state = 'guard'; this.goTo(site === 'A' ? v3(56.5, 0, 62.5) : v3(40.5, 0, 17.5), 2); return; }
    this.patrol(HOLDS[site], [6, 12]);
    if (this.state === 'hold') {
      this.state = 'guard';
      if (now > this.lookUntil - 0.02) this.lookYaw = yawTo(this.a.pos, pick([p, v3(74, 0, 38), v3(60, 0, 38)]));
    }
  }
  private retake() {
    const g = this.g, a = this.a, b = g.bomb, left = b.explodeAt - g.time;
    const d = dist2D(a.pos, b.pos);
    if (left < 6.2 - (a.action === 'defuse' ? a.actionT : 0) && d < 25) { // 来不及拆，撤离爆炸范围
      this.state = 'advance'; this.goTo(b.site === 'A' ? v3(84.5, 0, 34.5) : v3(84.5, 0, 38.5), 2); return;
    }
    if (g.minds.CT.isDefuser(a)) {
      this.state = 'defuse';
      if (d < 1.4 && g.canDefuse(a)) { a.intent.use = true; this.lookYaw = yawTo(a.pos, b.pos); }
      else this.goTo(b.pos, 0.9);
    } else if (d > 9) { this.state = 'advance'; this.goTo(b.pos, 8); }
    else { this.state = 'guard'; this.patrol(HOLDS[b.site ?? 'A'], [4, 8]); }
  }

  // ───────────── 交战 ─────────────
  private engage(dt: number, e: Actor) {
    const g = this.g, a = this.a, now = g.time, w = a.weapon, d = dist3D(a.pos, e.pos);
    const sniper = !!w.def.scope;
    // 弹匣打空：近距离切副武器
    if (w.mag === 0 && a.slot === 'primary' && a.slots.secondary!.mag > 0) g.selectSlot(a, 'secondary');
    if (w.def.slot === 'melee') {
      if (a.slots.primary && a.slots.primary.mag > 0) g.selectSlot(a, 'primary');
      else if (a.slots.secondary!.mag > 0) g.selectSlot(a, 'secondary');
      else { this.goTo(e.pos, 1.2); a.intent.fire = d < 1.8; }
    }
    // 瞄准：初始误差随时间收敛，叠加持续抖动；主动压枪
    const settle = Math.exp(-(now - this.seenAt) * this.skill.settle);
    const j = this.skill.err * 0.2;
    const ey = this.errY * settle + Math.sin(now * 3.1 + this.seed) * j, ep = this.errP * settle + Math.cos(now * 2.7 + this.seed) * j * 0.7;
    const p = this.aimHead ? e.head() : e.chest(), o = a.eye();
    const lead = 0.05;
    p.x += e.vel.x * lead; p.z += e.vel.z * lead;
    const ty = yawTo(o, p), tp = pitchTo(o, p);
    const comp = this.g.cfg.difficulty === 'hard' ? 0.9 : 0.7;
    this.lookYaw = ty;
    this.aimAt(ty + ey - a.punchY * comp, tp + ep - a.punchP * comp, dt, this.skill.turn);

    const off = Math.hypot(angDiff(ty, a.yaw + a.punchY), tp - a.pitch - a.punchP);
    const okAim = off < Math.max(0.03, 0.45 / d) + (sniper ? 0 : 0.01);
    if (sniper && !a.scoped && !a.rescope && !a.reloading && now > a.readyAt && d > 6) a.intent.alt = !a.altLatch;
    // 走位：步枪短点射时急停，间歇横移
    if (now > this.strafeUntil) { this.strafe = pick([-1, 0, 1, 0]); this.strafeUntil = now + rand(0.35, 0.9); }
    const shooting = this.burst > 0 && now >= this.reactAt;
    if (d < 9 || !shooting) a.intent.side = this.strafe * (sniper ? 0.4 : 1);
    if (d > 32 && !sniper && w.def.slot === 'secondary') a.intent.fwd = 0.8;
    if (a.intent.side && !this.g.nav.walkable(a.pos.x + Math.cos(a.yaw) * a.intent.side * 0.8, a.pos.z - Math.sin(a.yaw) * a.intent.side * 0.8)) this.strafe *= -1;
    if (d > 14 && shooting && a.id % 2) a.intent.crouch = true;

    if (now < this.reactAt || now < this.pauseUntil) return;
    if (this.burst <= 0) this.burst = sniper ? 1 : d > 28 ? 3 : d > 13 ? 5 : 11;
    if (okAim && (!sniper || a.scoped || d < 6) && now >= a.nextFire && now >= a.readyAt && !a.reloading) {
      a.intent.fire = !a.fireLatch || w.def.auto;
      if (a.intent.fire && --this.burst <= 0) {
        this.pauseUntil = now + (w.def.auto ? rand(0.22, 0.5) : rand(0.12, 0.3));
        if (Math.random() < 0.3) this.aimHead = Math.random() < this.skill.head;
      }
    } else if (w.def.auto && okAim) a.intent.fire = now >= a.nextFire;
  }

  private aimAt(yaw: number, pitch: number, dt: number, speed: number) {
    const a = this.a, k = 1 - Math.exp(-dt * speed), cap = speed * 0.9 * dt;
    a.yaw += clamp(angDiff(yaw, a.yaw) * k * 1.4, -cap, cap);
    a.pitch += clamp((pitch - a.pitch) * k * 1.4, -cap, cap);
    a.pitch = clamp(a.pitch, -1.4, 1.4);
  }

  /** 安全时换弹、切回主武器 */
  private manageWeapon() {
    const a = this.a, g = this.g, w = a.weapon;
    if (a.action || a.reloading) return;
    if (a.scoped) a.intent.alt = !a.altLatch;
    const p = a.slots.primary;
    if (a.slot !== 'primary' && p && p.mag + p.reserve > 0 && g.time - this.lostAt > 0.8) { g.selectSlot(a, 'primary'); return; }
    if (a.slot === 'melee' && !p && a.slots.secondary!.mag + a.slots.secondary!.reserve > 0) { g.selectSlot(a, 'secondary'); return; }
    if (w.mag < w.def.mag * 0.55 && g.time - this.lostAt > 1.4 && !a.intent.use) a.intent.reload = true;
  }
}

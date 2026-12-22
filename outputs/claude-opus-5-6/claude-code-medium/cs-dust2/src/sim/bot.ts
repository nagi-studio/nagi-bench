import { HOLDS, ROUTES, inRect, PLANT, siteCenter, zoneAt, type HoldSpot, type Site } from './map';
import { angleDiff, clamp, copy, dist2D, pick, pitchTo, rand, shuffle, v3, yawTo, type Vec3 } from './math';
import type { Sim } from './sim';
import { emptyCommand, type Actor, type Command, type Difficulty, type Team } from './types';
import { WEAPONS } from './weapons';

/** 全队共享的战术信息 */
export interface TeamBrain {
  intel: Map<number, { pos: Vec3; time: number }>;
  site: Site;
  /** 守方判定的主攻方向 */
  alert: Site | null;
  alertAt: number;
}
export const newBrain = (): TeamBrain => ({ intel: new Map(), site: 'A', alert: null, alertAt: -99 });

export type BotState =
  | 'idle' | 'advance' | 'hold' | 'engage' | 'search' | 'plant' | 'defuse' | 'retrieve' | 'guard' | 'retake' | 'flee';

interface Skill { react: [number, number]; error: number; settle: number; turn: number; head: number; recoil: number }
const SKILLS: Record<Difficulty, Skill> = {
  easy: { react: [0.55, 0.95], error: 0.085, settle: 1.3, turn: 6, head: 0.08, recoil: 0.35 },
  normal: { react: [0.32, 0.6], error: 0.055, settle: 2.2, turn: 9, head: 0.2, recoil: 0.6 },
  hard: { react: [0.18, 0.34], error: 0.034, settle: 3.4, turn: 13, head: 0.4, recoil: 0.85 },
};

const THINK = 0.1;

export class Bot {
  state: BotState = 'idle';
  private skill: Skill;
  private thinkIn = Math.random() * THINK;
  // --- 移动 ---
  private path: Vec3[] = [];
  private pathIdx = 0;
  private goal: Vec3 | null = null;
  private repathAt = 0;
  private stuckPos = v3();
  private stuckAt = 0;
  private unstickUntil = 0;
  private unstickDir = 1;
  // --- 战术 ---
  private route: Vec3[] = [];
  private routeIdx = 0;
  private delay = 0;
  private spot: HoldSpot | null = null;
  private group: 'A' | 'B' | 'mid' = 'mid';
  private guardPos: Vec3 | null = null;
  private plantPos: Vec3 | null = null;
  private safePos: Vec3 | null = null;
  private relocateAt = 0;
  private lookAt: Vec3 | null = null;
  private lookUntil = 0;
  // --- 交战 ---
  private target: Actor | null = null;
  private targetSince = 0;
  private lastSeen = 0;
  private lastPos = v3();
  private react = 0.4;
  private errYaw = 0;
  private errPitch = 0;
  private aimHead = false;
  private strafe = 1;
  private strafeUntil = 0;
  private burstUntil = 0;
  private pauseUntil = 0;
  private yaw = 0;
  private pitch = 0;

  constructor(private sim: Sim, readonly me: Actor, difficulty: Difficulty) {
    this.skill = SKILLS[difficulty];
  }

  // ------------------------------------------------------------------ 回合部署
  static planRound(sim: Sim) {
    const site: Site = Math.random() < 0.5 ? 'A' : 'B';
    sim.brains.atk.site = site;
    const routes = ROUTES[site];
    const main = Math.floor(Math.random() * routes.length);
    const split = Math.random() < 0.55;
    shuffle(sim.alive('atk')).forEach((a, i) => {
      const b = sim.bots[a.id];
      b.reset();
      const carrying = sim.bomb.carrier === a.id;
      b.route = routes[split && !carrying && i >= 3 ? (main + 1) % routes.length : main].map((p) =>
        v3(p.x + rand(-0.8, 0.8), p.y, p.z + rand(-0.8, 0.8)));
      b.delay = sim.time + sim.phaseTime + (carrying ? 1.6 : rand(0, 1.2));
    });
    const groups: ('A' | 'B' | 'mid')[] = ['A', 'A', 'mid', 'B', 'B'];
    const spots = { A: shuffle(HOLDS.A), B: shuffle(HOLDS.B), mid: shuffle(HOLDS.mid) };
    shuffle(sim.alive('def')).forEach((a, i) => {
      const b = sim.bots[a.id];
      b.reset();
      b.group = groups[i % groups.length];
      b.spot = spots[b.group].pop() ?? HOLDS[b.group][0];
    });
  }

  reset() {
    Object.assign(this, {
      state: 'idle', path: [], pathIdx: 0, goal: null, route: [], routeIdx: 0, delay: 0, spot: null,
      guardPos: null, plantPos: null, safePos: null, target: null, lookAt: null, lookUntil: 0, relocateAt: 0, unstickUntil: 0,
    });
    this.yaw = this.me.yaw;
    this.pitch = 0;
  }

  /** 从真人手里交还控制权或刚被接管时同步视角 */
  private syncView() {
    if (Math.abs(angleDiff(this.me.yaw, this.yaw)) > 0.6) { this.yaw = this.me.yaw; this.pitch = this.me.pitch; }
  }

  hear(pos: Vec3) {
    if (this.target || this.sim.time < this.lookUntil - 0.5) return;
    // 声音定位存在误差
    this.lookAt = v3(pos.x + rand(-1.5, 1.5), pos.y + 1.4, pos.z + rand(-1.5, 1.5));
    this.lookUntil = this.sim.time + 1.2;
  }

  hurt(by: Actor) {
    if (this.target) return;
    this.lookAt = v3(by.pos.x, by.pos.y + 1.4, by.pos.z);
    this.lookUntil = this.sim.time + 1.6;
    this.lastPos = copy(by.pos);
    this.lastSeen = this.sim.time - 1;
  }

  // ------------------------------------------------------------------ 主循环
  update(dt: number): Command {
    const { sim, me } = this;
    this.syncView();
    this.thinkIn -= dt;
    if (this.thinkIn <= 0) {
      this.thinkIn = THINK;
      this.perceive();
      this.decide();
    }
    const cmd = emptyCommand(this.yaw, this.pitch);
    if (sim.phase === 'freeze') return cmd;

    if (this.state === 'engage' && this.target) this.fight(cmd, dt);
    else {
      this.act(cmd);
      this.aimAhead(dt);
      this.maintainWeapon(cmd);
    }
    cmd.yaw = this.yaw;
    cmd.pitch = this.pitch;
    // 移动方向以世界坐标给出后转换为视角相对输入
    if (me.using) { cmd.forward = 0; cmd.right = 0; }
    return cmd;
  }

  /** 视野索敌：只会锁定没有被墙挡住、且在视野锥内的敌人 */
  private perceive() {
    const { sim, me } = this;
    let best: Actor | null = null, bs = Infinity;
    for (const e of sim.actors) {
      if (!e.alive || e.team === me.team || !sim.canSee(me, e)) continue;
      let s = dist2D(me.pos, e.pos);
      if (e === this.target) s *= 0.6;
      if (e.using) s *= 0.5;
      if (s < bs) { bs = s; best = e; }
    }
    if (best) {
      if (best !== this.target) {
        const recent = sim.time - this.lastSeen < 1.5;
        this.target = best;
        this.targetSince = sim.time;
        // 静止架枪者已预瞄通道：反应更快、初始误差更小
        const holding = this.state === 'hold' && Math.hypot(me.vel.x, me.vel.z) < 1;
        this.react = rand(...this.skill.react) * (recent ? 0.5 : holding ? 0.55 : 1);
        const e = this.skill.error * (1 + bs / 60) * (holding ? 0.55 : 1);
        this.errYaw = rand(-e, e); this.errPitch = rand(-e, e) * 0.6;
        this.aimHead = Math.random() < this.skill.head;
      }
      this.lastSeen = sim.time;
      this.lastPos = copy(best.pos);
    } else if (this.target && (!this.target.alive || sim.time - this.lastSeen > 0.35)) this.target = null;
  }

  private decide() {
    const { sim, me } = this;
    const bomb = sim.bomb;
    if (sim.phase === 'freeze' || sim.phase === 'match') { this.state = 'idle'; return; }
    // 拆弹 / 下包临近完成时不被打断
    const committed = me.using === 'defuse' ? me.usingTime > 5 || bomb.timer < 8 : me.using === 'plant' && me.usingTime > 2.3;
    if (this.target && !committed) { this.state = 'engage'; return; }
    if (sim.phase === 'over') { this.state = this.target ? 'engage' : 'idle'; return; }
    // C4 即将爆炸且已来不及拆除：撤离爆炸范围
    if (bomb.status === 'planted' && !me.using && bomb.timer < (me.team === 'atk' ? 9 : 7.2)) { this.state = 'flee'; return; }
    if (me.team === 'atk') this.decideAttack();
    else this.decideDefend();
  }

  /** 在可达点中抽样，取离自己最近且在爆炸半径外的位置 */
  private findSafe(): Vec3 {
    const { sim, me } = this;
    let best = copy(me.pos), bd = Infinity;
    for (let i = 0; i < 60; i++) {
      const p = sim.nav.point(pick(sim.nav.reachable));
      const d = dist2D(p, me.pos);
      if (dist2D(p, sim.bomb.pos) > 28 && d < bd) { bd = d; best = p; }
    }
    return best;
  }

  private closest(team: Team, p: Vec3, n: number): boolean {
    const l = this.sim.alive(team).filter((a) => a.id !== this.sim.controlledId)
      .sort((a, b) => dist2D(a.pos, p) - dist2D(b.pos, p));
    return l.slice(0, n).includes(this.me);
  }

  private searching(): boolean {
    const dt = this.sim.time - this.lastSeen;
    return dt > 0.3 && dt < 3.5 && dist2D(this.me.pos, this.lastPos) < 18 && dist2D(this.me.pos, this.lastPos) > 1.5;
  }

  private decideAttack() {
    const { sim, me } = this;
    const bomb = sim.bomb, brain = sim.brains.atk;
    if (bomb.status === 'planted') { this.state = 'guard'; return; }
    if (bomb.status === 'dropped' && this.closest('atk', bomb.pos, 2)) { this.state = 'retrieve'; return; }
    if (bomb.carrier === me.id) {
      // 时间不足时直接选更近的点
      const urgent = sim.phaseTime < 32;
      if (urgent && me.using !== 'plant') {
        const near: Site = dist2D(me.pos, siteCenter('A')) < dist2D(me.pos, siteCenter('B')) ? 'A' : 'B';
        if (near !== brain.site && this.routeIdx < 3) { brain.site = near; this.plantPos = null; }
      }
      if (inRect(me.pos, PLANT[brain.site]) || this.routeIdx >= this.route.length || urgent) { this.state = 'plant'; return; }
    } else if (this.searching()) { this.state = 'search'; return; }
    this.state = this.routeIdx < this.route.length ? 'advance' : 'guard';
  }

  private decideDefend() {
    const { sim, me } = this;
    const bomb = sim.bomb, brain = sim.brains.def;
    if (bomb.status === 'planted') {
      const mates = sim.alive('def');
      const someone = mates.some((m) => m !== me && m.using === 'defuse');
      if (!someone && this.closest('def', bomb.pos, 1)) { this.state = 'defuse'; return; }
      this.state = dist2D(me.pos, bomb.pos) < 9 ? (this.searching() ? 'search' : 'guard') : 'retake';
      return;
    }
    // 根据队友通报判断主攻点并轮转
    const count = { A: 0, B: 0 };
    for (const i of brain.intel.values()) {
      if (sim.time - i.time > 5) continue;
      const z = zoneAt(i.pos)?.id;
      if (z === 'long' || z === 'siteA' || (z === 'gantry' && i.pos.x > 55)) count.A++;
      else if (z === 'tunnel' || z === 'siteB') count.B++;
    }
    const lead: Site = count.A >= count.B ? 'A' : 'B';
    // 看见持包者即视为主攻方向，否则需要至少两名敌人
    const seenCarrier = brain.intel.get(bomb.carrier);
    const carrierHere = !!seenCarrier && sim.time - seenCarrier.time < 1.5 && count[lead] >= 1;
    if ((count[lead] >= 2 || carrierHere) && lead !== brain.alert) { brain.alert = lead; brain.alertAt = sim.time; }
    if (brain.alert && this.group !== brain.alert && sim.time - brain.alertAt > 0.4) {
      // 另一侧留一人以防假打
      const stay = this.group !== 'mid' && sim.alive('def').filter((d) => sim.bots[d.id].group === this.group).length <= 1;
      if (!stay) {
        this.group = brain.alert;
        this.spot = pick(HOLDS[brain.alert]);
      }
    }
    this.state = this.searching() && Math.random() < 0.9 && dist2D(this.lastPos, me.pos) < 12 ? 'search' : 'hold';
  }

  // ------------------------------------------------------------------ 状态执行
  private act(cmd: Command) {
    const { sim, me } = this;
    const bomb = sim.bomb;
    switch (this.state) {
      case 'advance': {
        if (sim.time < this.delay) return;
        const wp = this.route[this.routeIdx];
        if (!wp) return; // 路线走完，等待下一次决策
        if (dist2D(me.pos, wp) < 2.2) { this.routeIdx++; return; }
        this.goTo(cmd, wp);
        return;
      }
      case 'plant': {
        if (!this.plantPos) {
          const r = PLANT[sim.brains.atk.site];
          for (let i = 0; i < 20; i++) {
            const p = sim.nav.point(sim.nav.nearest(v3(rand(r.x0 + 1, r.x1 - 1), sim.brains.atk.site === 'A' ? 1 : 0, rand(r.z0 + 1, r.z1 - 1))));
            if (inRect(p, r)) { this.plantPos = p; break; }
          }
        }
        if (!this.plantPos) return;
        if (dist2D(me.pos, this.plantPos) < 0.7 && sim.canPlant(me)) { cmd.use = true; this.pitchDown(); }
        else this.goTo(cmd, this.plantPos);
        return;
      }
      case 'retrieve': this.goTo(cmd, bomb.pos); return;
      case 'defuse':
        if (sim.canDefuse(me) && dist2D(me.pos, bomb.pos) < 1.3) { cmd.use = true; this.pitchDown(); }
        else this.goTo(cmd, bomb.pos);
        return;
      case 'retake': this.goTo(cmd, bomb.pos); return;
      case 'flee':
        this.safePos ??= this.findSafe();
        if (dist2D(me.pos, this.safePos) > 1) this.goTo(cmd, this.safePos);
        else this.scan();
        return;
      case 'search': this.goTo(cmd, this.lastPos); return;
      case 'guard': {
        const c = bomb.status === 'planted' ? bomb.pos : siteCenter(sim.brains.atk.site);
        if (!this.guardPos || sim.time > this.relocateAt || dist2D(this.guardPos, c) > 17) {
          this.guardPos = sim.nav.randomNear(c, 4, 11, true);
          this.relocateAt = sim.time + rand(7, 13);
        }
        if (dist2D(me.pos, this.guardPos) > 0.8) this.goTo(cmd, this.guardPos);
        else this.scan();
        return;
      }
      case 'hold': {
        if (!this.spot) return;
        if (sim.time > this.relocateAt) {
          if (this.relocateAt > 0) this.spot = pick(HOLDS[this.group]);
          this.relocateAt = sim.time + rand(16, 30);
        }
        if (dist2D(me.pos, this.spot.at) > 0.8) this.goTo(cmd, this.spot.at);
        else if (sim.time > this.lookUntil) {
          this.lookAt = v3(this.spot.look.x + rand(-2, 2), this.spot.look.y, this.spot.look.z + rand(-2, 2));
          this.lookUntil = sim.time + rand(1, 2.5);
        }
        return;
      }
      default: return;
    }
  }

  /** 原地扫视：挑一个视线较长的方向 */
  private scan() {
    if (this.sim.time < this.lookUntil) return;
    const eye = this.sim.eye(this.me);
    let best: Vec3 | null = null, bl = 0;
    for (let i = 0; i < 5; i++) {
      const a = rand(0, Math.PI * 2), d = v3(Math.cos(a), 0, Math.sin(a));
      const l = this.sim.world.raycast(eye, d, 40)?.t ?? 40;
      if (l > bl) { bl = l; best = v3(eye.x + d.x * l, eye.y - 0.1, eye.z + d.z * l); }
    }
    this.lookAt = best;
    this.lookUntil = this.sim.time + rand(0.9, 2);
  }

  private pitchDown() {
    const b = dirPoint(this.me, 1.1);
    this.lookAt = b;
    this.lookUntil = this.sim.time + 0.1;
  }

  // ------------------------------------------------------------------ 移动
  private goTo(cmd: Command, dest: Vec3) {
    const { sim, me } = this;
    const now = sim.time;
    if (!this.goal || dist2D(this.goal, dest) > 1 || Math.abs(this.goal.y - dest.y) > 1 || now > this.repathAt) {
      this.goal = copy(dest);
      this.path = sim.nav.findPath(me.pos, dest) ?? [];
      this.pathIdx = 0;
      this.repathAt = now + rand(4, 6);
    }
    // 近距离且可直达时忽略旧路径，避免被推挤后仍沿过期路径绕行
    if (dist2D(me.pos, dest) < 4 && sim.nav.walkable(me.pos, dest)) { this.path = [copy(dest)]; this.pathIdx = 0; }
    while (this.pathIdx < this.path.length && dist2D(me.pos, this.path[this.pathIdx]) < 0.45) this.pathIdx++;
    const wp = this.path[this.pathIdx];
    if (!wp) { if (dist2D(me.pos, dest) > 1) this.repathAt = 0; return; }

    // 卡住检测：0.8 秒内位移过小则侧移 + 起跳 + 重新寻路
    if (now - this.stuckAt > 0.8) {
      if (now - this.stuckAt < 1.2 && dist2D(this.stuckPos, me.pos) < 0.5) {
        this.unstickUntil = now + 0.35;
        this.unstickDir = Math.random() < 0.5 ? -1 : 1;
        this.repathAt = 0;
      }
      this.stuckAt = now;
      this.stuckPos = copy(me.pos);
    }
    let dx = wp.x - me.pos.x, dz = wp.z - me.pos.z;
    const l = Math.hypot(dx, dz) || 1;
    dx /= l; dz /= l;
    if (now < this.unstickUntil) {
      const ox = dx;
      dx = dx * 0.3 - dz * this.unstickDir; dz = dz * 0.3 + ox * this.unstickDir;
      cmd.jump = true;
    }
    this.moveWorld(cmd, dx, dz);
    // 接近敌情区域时放慢脚步
    cmd.walk = me.team === 'def' && this.state === 'search';
    if (now > this.lookUntil) {
      const far = this.path[Math.min(this.pathIdx + 1, this.path.length - 1)];
      const f = dist2D(far, me.pos) > 1.5 ? far : wp;
      if (dist2D(f, me.pos) > 0.8) this.lookAt = v3(f.x, f.y + 1.55, f.z);
    }
  }

  private moveWorld(cmd: Command, dx: number, dz: number) {
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    cmd.forward = -s * dx - c * dz;
    cmd.right = c * dx - s * dz;
  }

  private turn(yaw: number, pitch: number, dt: number, rate: number) {
    const k = 1 - Math.exp(-rate * dt);
    const max = rate * 0.9 * dt;
    this.yaw += clamp(angleDiff(yaw, this.yaw) * k, -max, max);
    this.pitch += clamp((pitch - this.pitch) * k, -max, max);
  }

  private aimAhead(dt: number) {
    if (!this.lookAt) return;
    const eye = this.sim.eye(this.me);
    const flat = dist2D(eye, this.lookAt);
    this.turn(flat > 0.3 ? yawTo(eye, this.lookAt) : this.yaw, clamp(pitchTo(eye, this.lookAt), -1.2, 0.6), dt, this.skill.turn);
  }

  // ------------------------------------------------------------------ 武器与交战
  private maintainWeapon(cmd: Command) {
    const { sim, me } = this;
    if (me.using) return;
    const quiet = sim.time - this.lastSeen > 1.6;
    const st = sim.current(me), w = WEAPONS[st.id];
    if (me.scope > 0 && this.state !== 'hold') cmd.scope = true;
    if (me.scope === 0 && this.state === 'hold' && w.scopeFov.length && quiet && !cmd.forward && !cmd.right && this.thinkIn > THINK * 0.8) cmd.scope = true;
    if (quiet && w.mag && st.ammo < w.mag * 0.55 && st.reserve > 0) cmd.reload = true;
    const p = me.weapons.primary;
    if (quiet && me.slot !== 'primary' && p && p.ammo + p.reserve > 0) cmd.slot = 'primary';
  }

  private fight(cmd: Command, dt: number) {
    const { sim, me } = this;
    const t = this.target!;
    const now = sim.time;
    const st = sim.current(me), w = WEAPONS[st.id];
    const d = dist2D(me.pos, t.pos);
    const seen = now - this.targetSince;

    // 瞄准：误差随跟踪时间收敛，并叠加缓慢漂移
    const settle = Math.exp(-this.skill.settle * dt);
    this.errYaw *= settle; this.errPitch *= settle;
    const wob = this.skill.error * 0.16;
    const k = t.height / 1.8;
    const eye = sim.eye(me);
    const aim = v3(t.pos.x + t.vel.x * 0.03, t.pos.y + (this.aimHead ? 1.66 : 1.28) * k, t.pos.z + t.vel.z * 0.03);
    const yaw = yawTo(eye, aim) + this.errYaw + Math.sin(now * 2.3 + me.id) * wob - me.punchYaw * this.skill.recoil;
    const pitch = pitchTo(eye, aim) + this.errPitch + Math.cos(now * 1.9 + me.id) * wob - me.punchPitch * this.skill.recoil;
    if (seen > this.react * 0.5) this.turn(yaw, pitch, dt, this.skill.turn * 1.4);

    const sniper = w.scopeFov.length > 0;
    if (sniper && me.scope === 0 && d > 7 && me.cooldown < 0.25 && me.reloading <= 0 && me.drawing <= 0 && this.thinkIn > THINK * 0.8) cmd.scope = true;

    // 武器管理：打空时近距离切副武器，否则换弹
    if (st.ammo === 0 && me.reloading <= 0) {
      const s = me.weapons.secondary;
      if (me.slot === 'primary' && s && s.ammo > 0) cmd.slot = 'secondary';
      else if (st.reserve > 0) cmd.reload = true;
      else cmd.slot = me.slot === 'secondary' && me.weapons.primary && me.weapons.primary.ammo > 0 ? 'primary' : 'melee';
    }
    if (w.slot === 'melee') {
      this.goTo(cmd, t.pos);
      cmd.fire = d < 1.8;
      return;
    }

    // 走位：短促横移 + 停下开火
    if (now > this.strafeUntil) {
      this.strafe = Math.random() < 0.35 ? 0 : Math.random() < 0.5 ? -1 : 1;
      this.strafeUntil = now + rand(0.25, 0.65);
    }
    const reloading = me.reloading > 0 || st.ammo === 0;
    const err = Math.hypot(angleDiff(yaw, this.yaw), pitch - this.pitch);
    const tolerance = Math.max(0.02, 0.34 / Math.max(1, d)) * (sniper ? 0.7 : 1.3);
    const visible = now - this.lastSeen < 0.2;
    const ready = seen > this.react && visible && err < tolerance && !reloading && me.drawing <= 0 && (!sniper || me.scope > 0 || d < 7);
    if (now > this.burstUntil && now > this.pauseUntil) {
      // 距离越远点射越短
      const burst = d > 30 ? rand(0.18, 0.3) : d > 14 ? rand(0.3, 0.55) : rand(0.6, 1.1);
      this.burstUntil = now + burst;
      this.pauseUntil = this.burstUntil + (d > 14 ? rand(0.18, 0.4) : rand(0.05, 0.15));
    }
    const shooting = ready && now < this.burstUntil;
    const speed = Math.hypot(me.vel.x, me.vel.z);
    const accurate = speed < 1.8 || d < 6 || w.slot === 'secondary';
    if (shooting && accurate) cmd.fire = w.auto ? true : !me.triggerHeld;
    if (!shooting || w.slot === 'secondary') {
      if (this.strafeSafe()) cmd.right = this.strafe;
      if (reloading && d < 25) cmd.forward = -0.6;
      if (cmd.forward < 0 && !this.dirSafe(0, -1)) cmd.forward = 0;
    }
    if (shooting && d > 22 && w.auto) cmd.crouch = me.id % 2 === 0;
  }

  private strafeSafe() { return this.strafe !== 0 && this.dirSafe(this.strafe, 0); }
  /** 避免走位时从高台跌落或顶墙 */
  private dirSafe(right: number, forward: number): boolean {
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    const p = this.me.pos;
    const to = v3(p.x + (-s * forward + c * right) * 0.9, p.y, p.z + (-c * forward - s * right) * 0.9);
    return this.sim.nav.walkable(p, to);
  }
}

function dirPoint(a: Actor, d: number): Vec3 {
  return v3(a.pos.x - Math.sin(a.yaw) * d, a.pos.y + 0.2, a.pos.z - Math.cos(a.yaw) * d);
}

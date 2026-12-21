import { clamp, dirFromAngles, dist2D, wrapAngle, yawTo, type Rng, type V3 } from '../../core/math';
import type { P2 } from '../../map/nav';
import type { Spot } from '../../map/level';
import { emptyCmd, type Actor, type Cmd, type Difficulty } from '../types';
import { WEAPONS } from '../weapons';
import type { GameSim } from '../world';
import { HOLD, PLANT_SPOTS, POSTPLANT, RETAKE, ROUTES, type Waypoint } from './tactics';

export type BotState = 'freeze' | 'route' | 'stage' | 'hold' | 'engage' | 'hunt' | 'plant' | 'defuse' | 'retrieve' | 'guard' | 'retake' | 'save';

interface Skill {
  reaction: [number, number];
  /** 稳态瞄准误差 (rad) 与首见附加倍率 */
  aim: number;
  settle: number;
  turn: number;
  recoilComp: number;
  headshot: number;
}
export const SKILLS: Record<Difficulty, Skill> = {
  easy: { reaction: [0.5, 0.85], aim: 0.03, settle: 0.9, turn: 6, recoilComp: 0.35, headshot: 0.08 },
  normal: { reaction: [0.3, 0.55], aim: 0.017, settle: 0.6, turn: 9, recoilComp: 0.6, headshot: 0.22 },
  hard: { reaction: [0.17, 0.32], aim: 0.0095, settle: 0.4, turn: 13, recoilComp: 0.85, headshot: 0.42 },
};

/**
 * 单个 AI 的有限状态机。每个 tick 产出一条 Cmd，与真人走完全相同的移动 / 开火管线，
 * 因此不会穿墙、不会无视后坐力。
 */
export class Bot {
  state: BotState = 'freeze';
  private cmd: Cmd = emptyCmd();
  // 感知
  target = -1;
  private acquiredAt = 0;
  private reactAt = 0;
  private lastSeen = 0;
  private aimHead = false;
  private lastKnown: V3 | null = null;
  private lastKnownAt = -99;
  private heard: V3 | null = null;
  private heardAt = -99;
  // 瞄准噪声
  private errY = 0;
  private errP = 0;
  private errTY = 0;
  private errTP = 0;
  private errNext = 0;
  // 射击节奏
  private burst = 0;
  private burstPause = 0;
  private strafe = 0;
  private strafeUntil = 0;
  private crouchFight = false;
  // 移动
  private path: P2[] | null = null;
  private pathI = 0;
  private pathGoal: P2 | null = null;
  private nextPathCheck = 0;
  private stuckPos: P2 = { x: 0, z: 0 };
  private stuckAt = 0;
  private stuckN = 0;
  private dodge = 0;
  private dodgeUntil = 0;
  private routeI = 0;
  private stageSince = -1;
  private holdSpot: Spot | null = null;
  private holdUntil = 0;
  private lookPhase = 0;
  /** 测试指标：卡住次数 */
  stuckCount = 0;

  constructor(private sim: GameSim, readonly me: Actor, private rng: Rng) {}

  reset() {
    this.state = 'freeze';
    this.target = -1;
    this.lastKnown = null;
    this.heard = null;
    this.lastKnownAt = this.heardAt = -99;
    this.path = null;
    this.pathGoal = null;
    this.routeI = 0;
    this.stageSince = -1;
    this.holdSpot = null;
    this.holdUntil = 0;
    this.stuckN = 0;
    this.burst = 0;
    this.lookPhase = this.rng.next() * 10;
    this.stuckAt = this.sim.time;
    this.stuckPos = { x: this.me.pos.x, z: this.me.pos.z };
  }

  /** 真人放手后由 AI 接续：找最近的路线点继续 */
  resume() {
    this.reset();
    const r = this.route();
    let best = 0;
    let bd = Infinity;
    r.forEach((p, i) => {
      const d = dist2D(p, this.me.pos);
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    this.routeI = best;
  }

  hear(pos: V3, strength: number) {
    const e = strength * 0.12;
    this.heard = { x: pos.x + this.rng.gauss() * e, y: pos.y, z: pos.z + this.rng.gauss() * e };
    this.heardAt = this.sim.time;
  }

  private skill() {
    return SKILLS[this.sim.cfg.difficulty];
  }

  // ================================================================= 主循环
  think(dt: number): Cmd {
    const { sim, me, cmd } = this;
    const now = sim.time;
    cmd.f = cmd.s = 0;
    cmd.fire = cmd.alt = cmd.jump = cmd.reload = cmd.use = cmd.walk = cmd.crouch = cmd.dropBomb = false;
    cmd.slot = null;
    if (sim.round.phase === 'freeze') {
      this.state = 'freeze';
      cmd.yaw = me.yaw;
      cmd.pitch = me.pitch;
      this.stuckAt = now;
      return cmd;
    }

    this.updateTarget(now);
    const engaged = this.target >= 0 && this.shouldFight(now);
    if (engaged) this.fight(now, dt);
    else this.objective(now, dt);
    this.manageWeapon(now, engaged);
    this.detectStuck(now);
    return cmd;
  }

  // ================================================================= 索敌
  private updateTarget(now: number) {
    const { sim, me } = this;
    let best = -1;
    let bs = Infinity;
    for (const e of sim.actors) {
      if (e.team === me.team || !e.alive || !sim.canSee(me.id, e.id)) continue;
      const d = dist2D(me.pos, e.pos);
      const ang = Math.abs(wrapAngle(yawTo(e.pos.x - me.pos.x, e.pos.z - me.pos.z) - me.yaw));
      const score = d + ang * 9 - (e.id === this.target ? 9 : 0) - (sim.bomb.defuser === e.id || sim.bomb.planter === e.id ? 12 : 0);
      if (score < bs) {
        bs = score;
        best = e.id;
      }
    }
    if (best >= 0) {
      const e = sim.actors[best];
      if (best !== this.target) {
        const sk = this.skill();
        const alert = now - this.lastKnownAt < 3 || now - this.heardAt < 1.5 ? 0.65 : this.state === 'hold' ? 0.62 : 1;
        this.acquiredAt = now;
        this.reactAt = now + this.rng.range(sk.reaction[0], sk.reaction[1]) * alert;
        this.aimHead = this.rng.chance(sk.headshot);
        this.crouchFight = this.rng.chance(0.3);
        this.burst = 0;
        this.burstPause = 0;
        this.target = best;
      }
      this.lastSeen = now;
      this.lastKnown = { ...e.pos };
      this.lastKnownAt = now;
    } else if (this.target >= 0) {
      const e = sim.actors[this.target];
      if (!e.alive) {
        this.target = -1;
        this.lastKnown = null;
      } else if (now - this.lastSeen > 0.45) this.target = -1;
    }
  }

  /** 拆包 / 下包只差一点时宁可做完 */
  private shouldFight(_now: number): boolean {
    const b = this.sim.bomb;
    if (b.defuser === this.me.id && b.defuseProgress > 0.8) return false;
    if (b.planter === this.me.id && b.plantProgress > 0.75) return false;
    return true;
  }

  // ================================================================= 交战
  private fight(now: number, dt: number) {
    const { sim, me, cmd, rng } = this;
    this.state = 'engage';
    const e = sim.actors[this.target];
    const sk = this.skill();
    const eye = sim.eye(me);
    const w = me.inv[me.slot]!;
    const def = WEAPONS[w.id];
    const visible = now - this.lastSeen < 0.12;
    const aimP = visible ? e.pos : this.lastKnown ?? e.pos;
    const k = 1 - e.crouch * 0.28;
    const ay = aimP.y + (this.aimHead ? 1.62 : 1.26) * k;
    const dx = aimP.x - eye.x;
    const dz = aimP.z - eye.z;
    const d = Math.hypot(dx, dz);

    // 误差随锁定时间收敛
    const since = now - this.acquiredAt;
    const mag = sk.aim * (1 + 2.6 * Math.exp(-since / sk.settle)) * (Math.hypot(e.vel.x, e.vel.z) > 2 ? 1.35 : 1);
    if (now > this.errNext) {
      this.errNext = now + rng.range(0.12, 0.3);
      this.errTY = rng.gauss() * mag * 1.6;
      this.errTP = rng.gauss() * mag * 1.1;
    }
    this.errY += (this.errTY - this.errY) * Math.min(1, dt * 9);
    this.errP += (this.errTP - this.errP) * Math.min(1, dt * 9);
    // 近身误差按目标张角放宽，避免贴脸打不中显得呆板
    const nearK = clamp(d / 7, 0.4, 1) + (d < 7 ? 0.3 : 0);
    const wantYaw = yawTo(dx, dz) + this.errY * nearK - me.punch.y * sk.recoilComp;
    const wantPitch = Math.atan2(ay - eye.y, d) + this.errP * nearK - me.punch.p * sk.recoilComp;
    this.turn(wantYaw, wantPitch, dt, 1);

    if (def.slot === 'melee' && !me.inv.secondary?.ammo && !me.inv.primary?.ammo) {
      this.moveTo(e.pos, now);
      cmd.fire = d < 1.8;
      return;
    }

    const isSniper = !!def.scope;
    const off = Math.hypot(wrapAngle(wantYaw - me.yaw), wantPitch - me.pitch);
    const tol = clamp(0.32 / Math.max(d, 1), 0.012, 0.16);
    const ready = now >= this.reactAt && visible && off < tol + 0.01;

    if (isSniper && d > 7 && me.scope === 0 && now > me.nextFire && me.reloadEnd === 0) cmd.alt = !me.prevAlt;

    // 走打节奏：射击时停稳，间歇横移
    if (this.burst > 0) {
      const scoped = !isSniper || me.scope > 0 || d <= 7;
      const steady = Math.hypot(me.vel.x, me.vel.z) < (d < 6 ? 6 : 1.6);
      if (ready && scoped && steady && now >= me.nextFire) {
        cmd.fire = true;
        this.burst--;
        if (this.burst === 0) this.burstPause = now + rng.range(0.18, 0.42) * (d > 22 ? 1.5 : 1);
      }
      if (this.crouchFight && d > 8 && visible) cmd.crouch = true;
      if (d < 6) this.strafeMove(now, 0.8);
    } else if (now > this.burstPause) {
      if (isSniper) this.burst = 1;
      else if (def.slot === 'secondary') this.burst = d > 18 ? 1 + rng.int(2) : 2 + rng.int(4);
      else this.burst = d > 28 ? 2 + rng.int(3) : d > 12 ? 4 + rng.int(4) : 9 + rng.int(8);
    } else this.strafeMove(now, 1);

    // 只剩残影：短暂压枪等待后交还状态机
    if (!visible && me.hasBomb) this.strafeMove(now, 1);
  }

  private strafeMove(now: number, amount: number) {
    const { me, sim, cmd, rng } = this;
    if (now > this.strafeUntil) {
      this.strafeUntil = now + rng.range(0.25, 0.6);
      this.strafe = rng.chance(0.5) ? 1 : -1;
    }
    // 别横移进墙或掉下平台
    const rx = Math.cos(me.yaw) * this.strafe;
    const rz = -Math.sin(me.yaw) * this.strafe;
    if (!sim.nav.lineWalkable(me.pos.x, me.pos.z, me.pos.x + rx * 1.1, me.pos.z + rz * 1.1)) {
      this.strafe = -this.strafe;
      this.strafeUntil = now + 0.3;
      amount = 0;
    }
    cmd.s = this.strafe * amount;
  }

  private turn(yaw: number, pitch: number, dt: number, gain: number) {
    const { me, cmd } = this;
    const sk = this.skill();
    const maxStep = sk.turn * dt * gain;
    const k = 1 - Math.exp(-14 * dt);
    cmd.yaw = me.yaw + clamp(wrapAngle(yaw - me.yaw) * k, -maxStep, maxStep);
    cmd.pitch = clamp(me.pitch + clamp((pitch - me.pitch) * k, -maxStep, maxStep), -1.4, 1.4);
  }

  // ================================================================= 目标决策
  private route(): Waypoint[] {
    const id = this.sim.plan.tRoute.get(this.me.id) ?? 'tunnelB';
    const r = ROUTES[id];
    const goalSite = this.sim.plan.t.site;
    const routeSite = id === 'longA' || id === 'catA' || id === 'midCT' ? 'A' : 'B';
    return goalSite === routeSite ? r : ROUTES[goalSite === 'A' ? 'catA' : 'tunnelB'];
  }

  private objective(now: number, dt: number) {
    const { sim, me } = this;
    const b = sim.bomb;

    if (me.team === 'T') {
      if (b.mode === 'planted') {
        // 快炸了就撤，除非有人在拆
        if (b.explodeAt - now < 6 && b.defuser < 0) {
          this.state = 'save';
          return this.travel(b.site === 'A' ? { x: 38, z: 12 } : { x: 32, z: 60 }, now, dt);
        }
        return this.guardBomb(now, dt, POSTPLANT[b.site!]);
      }
      if (b.mode === 'dropped' && sim.nearestBot('T', b.pos) === me.id) {
        this.state = 'retrieve';
        return this.travel(b.pos, now, dt);
      }
      if (this.tryHunt(now, dt, me.hasBomb ? 0 : 0.6)) return;
      return this.attack(now, dt);
    }

    if (b.mode === 'planted') {
      const tAlive = sim.aliveCount('T');
      // 时间不够拆完 → 保枪撤离爆炸半径
      const need = (me.kit ? 5 : 10) * (b.defuser === me.id ? 1 - b.defuseProgress : 1) + dist2D(me.pos, b.pos) / 5.2;
      if (b.explodeAt - now < need && b.defuser < 0) {
        this.state = 'save';
        if (dist2D(me.pos, { x: 97, z: 41 }) < 1.5) {
          this.stuckAt = now;
          this.lookAt({ x: 85, y: 1.4, z: 40 }, dt);
          return;
        }
        return this.travel({ x: 97, z: 41 }, now, dt);
      }
      // 不单人送：等到有队友就位、T 已清空，或时间逼近极限才上前拆
      const near = sim.actors.filter((a) => a.team === 'CT' && a.alive && a.id !== me.id && dist2D(a.pos, b.pos) < 15).length;
      const go = tAlive === 0 || near >= Math.min(2, sim.aliveCount('CT') - 1) || b.explodeAt - now < need + 7 || b.defuser === me.id;
      if (tAlive === 0 || (go && sim.nearestBot('CT', b.pos) === me.id)) {
        this.state = 'defuse';
        const d = dist2D(me.pos, b.pos);
        if (d < 1.15 && Math.abs(me.pos.y - b.pos.y) < 1) {
          this.cmd.use = true;
          this.cmd.crouch = true;
          this.turn(yawTo(b.pos.x - me.pos.x, b.pos.z - me.pos.z), -0.9, dt, 1);
          this.stuckAt = now;
          return;
        }
        return this.travel(b.pos, now, dt);
      }
      return this.guardBomb(now, dt, RETAKE[b.site!]);
    }
    if (this.tryHunt(now, dt, 0.3)) return;
    this.defend(now, dt);
  }

  /** 追击最后目击点；prob 为 0 时只看不追 */
  private tryHunt(now: number, dt: number, prob: number): boolean {
    const age = now - this.lastKnownAt;
    if (!this.lastKnown || age > 5) return false;
    const chase = ((this.me.id * 37 + this.sim.round.no * 17) % 100) / 100 < prob;
    const d = dist2D(this.me.pos, this.lastKnown);
    if (chase && d > 2 && d < 30) {
      this.state = 'hunt';
      this.travel(this.lastKnown, now, dt);
      return true;
    }
    if (d <= 2) this.lastKnown = null;
    if (this.lastKnown && age < 2.2 && prob > 0) {
      this.state = 'hold';
      this.lookAt(this.lastKnown, dt);
      this.stuckAt = now;
      return true;
    }
    return false;
  }

  /** T：沿路线推进 → 集结 → 进点 → 下包 / 架枪 */
  private attack(now: number, dt: number) {
    const { sim, me, cmd } = this;
    const plan = sim.plan;
    const route = this.route();
    const rush = sim.round.phaseEnd - now < 42;
    if (this.routeI < route.length) {
      const wp = route[this.routeI];
      const d = dist2D(me.pos, wp);
      if (d < 2.4) {
        if (wp.stage && !rush) {
          if (this.stageSince < 0) this.stageSince = now;
          plan.staged.add(me.id);
          const mates = sim.actors.filter((a) => a.team === 'T' && a.alive && a.id !== me.id && !sim.isHuman(a.id));
          const ready = mates.every((a) => plan.staged.has(a.id));
          if (!ready && now - this.stageSince < 9) {
            this.state = 'stage';
            const next = route[Math.min(route.length - 1, this.routeI + 1)];
            this.lookAt({ x: next.x, y: me.pos.y + 1.4, z: next.z }, dt);
            this.stuckAt = now;
            return;
          }
        }
        this.routeI++;
      }
      this.state = 'route';
      if (this.routeI < route.length) return this.travel(route[this.routeI], now, dt);
    }
    if (me.hasBomb) {
      const p = PLANT_SPOTS[plan.t.site][plan.plantSpot];
      const site = sim.level.siteAt(me.pos.x, me.pos.z);
      this.state = 'plant';
      if (site === plan.t.site && (dist2D(me.pos, p) < 0.9 || sim.bomb.planter === me.id)) {
        cmd.use = true;
        cmd.crouch = true;
        this.turn(me.yaw, -0.8, dt, 0.6);
        this.stuckAt = now;
        return;
      }
      return this.travel(p, now, dt);
    }
    // 掩护下包：占住架枪点
    this.hold(now, dt, POSTPLANT[plan.t.site], me.id);
  }

  private guardBomb(now: number, dt: number, spots: Spot[]) {
    const { sim, me } = this;
    const b = sim.bomb;
    // 听到有人拆包 → 扑过去打断
    if (me.team === 'T' && b.defuser >= 0) {
      this.state = 'guard';
      return this.travel(b.pos, now, dt);
    }
    if (this.tryHunt(now, dt, me.team === 'CT' ? 0.5 : 0.15)) return;
    this.hold(now, dt, spots, me.id);
    this.state = me.team === 'T' ? 'guard' : 'retake';
  }

  /** CT：守分配的位置，周期性换位巡逻；情报显示另一侧被攻时转点 */
  private defend(now: number, dt: number) {
    const { sim, me } = this;
    const a = sim.plan.ct.get(me.id);
    if (!a) return;
    this.hold(now, dt, HOLD[a.area], a.spot);
  }

  relocate() {
    this.holdSpot = null;
    this.path = null;
  }

  private hold(now: number, dt: number, spots: Spot[], seed: number) {
    if (!this.holdSpot || !spots.includes(this.holdSpot)) {
      this.holdSpot = spots[seed % spots.length];
      this.holdUntil = 0;
    }
    const sp = this.holdSpot;
    if (dist2D(this.me.pos, sp) > 0.9) {
      this.travel(sp, now, dt);
      this.state = 'route';
      return;
    }
    this.state = 'hold';
    this.stuckAt = now;
    if (this.holdUntil === 0) this.holdUntil = now + this.rng.range(14, 26);
    else if (now > this.holdUntil) {
      this.holdSpot = this.rng.pick(spots);
      this.holdUntil = 0;
    }
    if (this.heard && now - this.heardAt < 2.5 && dist2D(this.me.pos, this.heard) < 24) {
      this.lookAt({ x: this.heard.x, y: this.heard.y + 1.3, z: this.heard.z }, dt);
      return;
    }
    // 架枪时小幅扫视
    const base = yawTo(sp.lx - this.me.pos.x, sp.lz - this.me.pos.z);
    const y = this.sim.level.floorAt(sp.lx, sp.lz) + 1.4;
    const pitch = Math.atan2(y - this.sim.eye(this.me).y, Math.hypot(sp.lx - this.me.pos.x, sp.lz - this.me.pos.z));
    this.turn(base + Math.sin(now * 0.6 + this.lookPhase) * 0.22, pitch, dt, 0.5);
  }

  private lookAt(p: V3 | (P2 & { y: number }), dt: number) {
    const eye = this.sim.eye(this.me);
    const dx = p.x - eye.x;
    const dz = p.z - eye.z;
    this.turn(yawTo(dx, dz), clamp(Math.atan2(p.y - eye.y, Math.max(1, Math.hypot(dx, dz))), -0.5, 0.5), dt, 0.8);
  }

  // ================================================================= 寻路移动
  /** 前往目标点并看向行进方向 */
  private travel(goal: P2, now: number, dt: number) {
    this.moveTo(goal, now);
    const { me, sim } = this;
    if (this.heard && now - this.heardAt < 1.6 && dist2D(me.pos, this.heard) < 13) {
      this.lookAt({ x: this.heard.x, y: this.heard.y + 1.3, z: this.heard.z }, dt);
    } else if (this.lastKnown && now - this.lastKnownAt < 2) {
      this.lookAt({ x: this.lastKnown.x, y: this.lastKnown.y + 1.3, z: this.lastKnown.z }, dt);
    } else if (this.path && this.path.length) {
      // 看向路径前方约 5m
      let i = Math.min(this.pathI, this.path.length - 1);
      while (i < this.path.length - 1 && dist2D(me.pos, this.path[i]) < 4) i++;
      const p = this.path[i];
      if (dist2D(me.pos, p) > 0.8) {
        const y = sim.level.floorAt(p.x, p.z) + 1.5;
        this.lookAt({ x: p.x, y, z: p.z }, dt);
      }
    }
    // 朝向改变后需重算局部移动方向
    this.applyMoveDir();
  }

  private mdx = 0;
  private mdz = 0;

  private moveTo(goal: P2, now: number) {
    const { me, sim, rng } = this;
    this.mdx = this.mdz = 0;
    if (!this.path || !this.pathGoal || dist2D(this.pathGoal, goal) > 0.8) {
      this.path = sim.nav.findPath(me.pos.x, me.pos.z, goal.x, goal.z, rng, me.grounded ? me.pos.y : undefined);
      this.pathGoal = { x: goal.x, z: goal.z };
      this.pathI = 0;
      this.nextPathCheck = now + 0.5;
    }
    if (!this.path) return;
    while (this.pathI < this.path.length && dist2D(me.pos, this.path[this.pathI]) < (this.pathI === this.path.length - 1 ? 0.3 : 0.45)) this.pathI++;
    let node: P2;
    if (this.pathI >= this.path.length) {
      if (dist2D(me.pos, goal) < 0.4) return;
      node = goal;
    } else node = this.path[this.pathI];
    if (now > this.nextPathCheck) {
      this.nextPathCheck = now + 0.45;
      if (this.pathI < this.path.length && !sim.nav.lineWalkable(me.pos.x, me.pos.z, node.x, node.z)) {
        this.pathGoal = null; // 被推离路线，下帧重算
      }
    }
    let dx = node.x - me.pos.x;
    let dz = node.z - me.pos.z;
    const l = Math.hypot(dx, dz) || 1;
    dx /= l;
    dz /= l;
    if (now < this.dodgeUntil) {
      const ox = dx;
      dx = dx * 0.35 - dz * this.dodge;
      dz = dz * 0.35 + ox * this.dodge;
    }
    this.mdx = dx;
    this.mdz = dz;
    this.cmd.yaw = me.yaw;
    this.cmd.pitch = me.pitch;
    this.applyMoveDir();
  }

  private applyMoveDir() {
    const yaw = this.cmd.yaw;
    const sy = Math.sin(yaw);
    const cy = Math.cos(yaw);
    this.cmd.f = -sy * this.mdx - cy * this.mdz;
    this.cmd.s = cy * this.mdx - sy * this.mdz;
  }

  private detectStuck(now: number) {
    const { me, cmd, rng } = this;
    const trying = Math.hypot(cmd.f, cmd.s) > 0.3 && this.state !== 'engage';
    if (!trying) {
      this.stuckAt = now;
      this.stuckPos = { x: me.pos.x, z: me.pos.z };
      return;
    }
    if (now - this.stuckAt < 0.7) return;
    const moved = dist2D(me.pos, this.stuckPos);
    this.stuckAt = now;
    this.stuckPos = { x: me.pos.x, z: me.pos.z };
    if (moved > 0.7) {
      this.stuckN = 0;
      return;
    }
    this.stuckN++;
    this.stuckCount++;
    this.dodge = rng.chance(0.5) ? 1 : -1;
    this.dodgeUntil = now + 0.35;
    if (this.stuckN >= 2) {
      cmd.jump = true;
      this.pathGoal = null;
    }
  }

  // ================================================================= 枪械管理
  private manageWeapon(now: number, engaged: boolean) {
    const { me, cmd } = this;
    if (me.reloadEnd > 0) return;
    const cur = me.inv[me.slot]!;
    const pri = me.inv.primary;
    const sec = me.inv.secondary;
    if (engaged) {
      if (me.slot !== 'melee' && cur.ammo === 0) {
        const e = this.sim.actors[this.target];
        const d = e ? dist2D(me.pos, e.pos) : 99;
        if (me.slot === 'primary' && sec && sec.ammo > 0 && d < 20) cmd.slot = 'secondary';
        else if (cur.reserve > 0) cmd.reload = true;
        else cmd.slot = pri && pri.ammo + pri.reserve > 0 ? 'primary' : sec && sec.ammo + sec.reserve > 0 ? 'secondary' : 'melee';
      }
      return;
    }
    const best = pri && pri.ammo + pri.reserve > 0 ? 'primary' : sec && sec.ammo + sec.reserve > 0 ? 'secondary' : 'melee';
    if (now - this.lastSeen > 1.2 && me.slot !== best) {
      cmd.slot = best;
      return;
    }
    if (me.scope > 0 && this.state !== 'hold' && now - this.lastSeen > 1) cmd.alt = !me.prevAlt;
    const def = WEAPONS[cur.id];
    if (def.mag && cur.reserve > 0 && cur.ammo < def.mag * 0.45 && now - this.lastSeen > 1.4) cmd.reload = true;
  }

  /** 供调试：当前朝向射线 */
  facing() {
    return dirFromAngles(this.me.yaw, this.me.pitch);
  }
}

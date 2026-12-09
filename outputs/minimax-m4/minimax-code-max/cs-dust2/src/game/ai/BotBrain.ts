import type { Character } from '../entities/Character';
import type { Game } from '../Game';
import { TAU, angleDiff, clamp, damp, dist2D, forwardX, forwardZ, lerp, pitchTo, wrapAngle, yawTo } from '../math';
import type { Difficulty, Slot, Vec3 } from '../types';

export interface Skill {
  reactionMin: number;
  reactionMax: number;
  /** Maximum turn speed in rad/s. */
  turnRate: number;
  /** Standard deviation of the aim error in radians. */
  aimNoise: number;
  /** Fraction of the recoil a bot pulls down. */
  recoilControl: number;
  /** Chance to aim for the head instead of the chest. */
  headAim: number;
}

export const SKILLS: Record<Difficulty, Skill> = {
  easy: { reactionMin: 0.55, reactionMax: 0.95, turnRate: 4, aimNoise: 0.05, recoilControl: 0.3, headAim: 0.08 },
  normal: { reactionMin: 0.3, reactionMax: 0.6, turnRate: 7, aimNoise: 0.03, recoilControl: 0.55, headAim: 0.22 },
  hard: { reactionMin: 0.16, reactionMax: 0.34, turnRate: 11, aimNoise: 0.017, recoilControl: 0.78, headAim: 0.45 },
};

export interface BotTask {
  kind: 'hold' | 'plant' | 'defuse' | 'fetch' | 'hunt';
  dest: Vec3;
  /** Point to watch once in position. */
  look: Vec3 | null;
  /** Optional waypoints to visit before `dest`. */
  route: Vec3[] | null;
  /** Chase enemies that were just lost instead of holding the angle. */
  pursue: boolean;
}

/** Distance beyond which a bot keeps going about its business instead of duelling. */
const ENGAGE_RANGE: Record<string, number> = { rifle: 42, pistol: 22, sniper: 75, knife: 5 };

interface Memory {
  x: number;
  y: number;
  z: number;
  time: number;
}

const eye: Vec3 = { x: 0, y: 0, z: 0 };

/**
 * One bot's state machine.
 *
 * Every tick the brain perceives (staggered line-of-sight checks), picks a target,
 * then either fights or works on its task (travel along a nav path, hold an angle,
 * plant, defuse, fetch the bomb). Movement is expressed through the same `InputFrame`
 * a human player produces, so bots obey exactly the same physics and weapon rules.
 */
export class BotBrain {
  task: BotTask | null = null;
  /** Tactical post currently assigned by the team brain (CT rotations). */
  postId = '';
  readonly memory = new Map<number, Memory>();
  private readonly visible = new Set<number>();
  private target: Character | null = null;
  private targetVisible = false;
  private lostTimer = 0;
  private reaction = 0;
  private perceiveTimer = 0;
  private aimHead = false;
  /** Set up at a hold position when the current target appeared. */
  private settled = false;

  private desiredYaw = 0;
  private desiredPitch = 0;
  private noiseYaw = 0;
  private noisePitch = 0;
  private noiseTY = 0;
  private noiseTP = 0;
  private noiseTimer = 0;

  private burstLeft = 0;
  private burstPause = 0;
  private tapTimer = 0;
  private lastAmmo = 0;
  private strafeDir = 0;
  private strafeTimer = 0;
  private crouchCombat = false;

  private path: Vec3[] = [];
  private pathIdx = 0;
  private pathGoal: Vec3 | null = null;
  private routeIdx = 0;
  private repathTimer = 0;
  private arrived = false;

  private stuckTimer = 0;
  private stuckX = 0;
  private stuckZ = 0;
  private stuckCount = 0;
  private nudgeTimer = 0;
  private nudgeX = 0;
  private nudgeZ = 0;
  /** True when the brain asked to move this tick (diagnostics / stuck detection). */
  wantsMove = false;

  private alertTimer = 0;
  private alertX = 0;
  private alertZ = 0;
  private scanPhase = 0;
  private crouchAtPost = false;

  constructor(
    private readonly game: Game,
    readonly char: Character,
    readonly skill: Skill,
  ) {
    this.reset();
  }

  reset(): void {
    const rng = this.game.rng;
    this.task = null;
    this.postId = '';
    this.memory.clear();
    this.visible.clear();
    this.target = null;
    this.targetVisible = false;
    this.lostTimer = 0;
    this.reaction = 0;
    this.path = [];
    this.pathIdx = 0;
    this.pathGoal = null;
    this.routeIdx = 0;
    this.repathTimer = 0;
    this.arrived = false;
    this.burstLeft = 0;
    this.burstPause = 0;
    this.tapTimer = 0;
    this.lastAmmo = 0;
    this.strafeTimer = 0;
    this.stuckTimer = 0;
    this.stuckX = this.char.pos.x;
    this.stuckZ = this.char.pos.z;
    this.stuckCount = 0;
    this.nudgeTimer = 0;
    this.alertTimer = 0;
    this.wantsMove = false;
    this.scanPhase = rng.next() * TAU;
    this.crouchAtPost = rng.chance(0.3);
    this.crouchCombat = rng.chance(0.3);
    this.desiredYaw = this.char.yaw;
    this.desiredPitch = 0;
    this.perceiveTimer = rng.next() * 0.15;
  }

  setTask(task: BotTask): void {
    this.task = task;
    this.arrived = false;
    this.routeIdx = 0;
    this.pathGoal = null;
    this.repathTimer = 0;
  }

  /** A loud noise nearby: glance towards it. */
  hear(x: number, z: number): void {
    if (this.target && this.targetVisible) return;
    this.alertTimer = 1.2;
    this.alertX = x;
    this.alertZ = z;
  }

  onHurt(attacker: Character): void {
    this.alertTimer = 1.5;
    this.alertX = attacker.pos.x;
    this.alertZ = attacker.pos.z;
  }

  // ── Main loop ─────────────────────────────────────────────────────────────
  think(dt: number): void {
    const c = this.char;
    if (!c.alive || c.controlledByPlayer) return;
    const inp = c.input;
    inp.forward = 0;
    inp.right = 0;
    inp.jump = false;
    inp.crouch = false;
    inp.walk = false;
    inp.fire = false;
    inp.firePressed = false;
    inp.fire2Pressed = false;
    inp.reloadPressed = false;
    inp.use = false;
    inp.usePressed = false;
    inp.switchSlot = null;
    inp.switchNext = 0;
    this.wantsMove = false;

    this.perceiveTimer -= dt;
    if (this.perceiveTimer <= 0) {
      this.perceiveTimer = 0.1 + (c.id % 7) * 0.01;
      this.perceive();
    }
    this.pickTarget(dt);
    this.chooseWeapon();

    const w = c.activeWeapon();
    const ammo = w ? w.ammo : 0;
    if (ammo < this.lastAmmo && this.burstLeft > 0) {
      this.burstLeft--;
      if (this.burstLeft <= 0) this.burstPause = this.game.rng.range(0.22, 0.55);
    }
    this.lastAmmo = ammo;
    if (this.burstPause > 0) this.burstPause -= dt;
    if (this.tapTimer > 0) this.tapTimer -= dt;

    if (this.target && this.targetVisible) this.combat(dt);
    else this.work(dt);

    this.turn(dt);
    this.checkStuck(dt);
  }

  // ── Perception ────────────────────────────────────────────────────────────
  private perceive(): void {
    const c = this.char;
    const g = this.game;
    c.eye(eye);
    const fx = forwardX(c.yaw);
    const fz = forwardZ(c.yaw);
    for (const e of g.characters) {
      if (e.team === c.team || !e.alive) continue;
      const dx = e.pos.x - c.pos.x;
      const dz = e.pos.z - c.pos.z;
      const d2 = dx * dx + dz * dz;
      let vis = false;
      if (d2 < 4900) {
        const d = Math.sqrt(d2);
        const facing = d > 0.01 ? (dx * fx + dz * fz) / d : 1;
        const hurtBy = c.lastHurtBy === e.id && g.time - c.lastHurtTime < 1.5;
        // ~140° field of view, anything within 3 m, or whoever just shot us.
        if (facing > 0.35 || d < 3 || hurtBy) {
          vis =
            !g.world.segmentBlocked(eye.x, eye.y, eye.z, e.pos.x, e.pos.y + e.eyeHeight(), e.pos.z) ||
            !g.world.segmentBlocked(eye.x, eye.y, eye.z, e.pos.x, e.pos.y + 1.0, e.pos.z);
        }
      }
      if (vis) {
        let m = this.memory.get(e.id);
        if (!m) {
          m = { x: 0, y: 0, z: 0, time: 0 };
          this.memory.set(e.id, m);
        }
        m.x = e.pos.x;
        m.y = e.pos.y;
        m.z = e.pos.z;
        m.time = g.time;
        if (!this.visible.has(e.id)) {
          this.visible.add(e.id);
          // A bot that is already set up watching an angle reacts faster than one on the move.
          this.settled = this.task?.kind === 'hold' && this.arrived && Math.hypot(c.vel.x, c.vel.z) < 0.5;
          const scale = this.settled ? 0.6 : 1;
          this.reaction = Math.max(this.reaction, g.rng.range(this.skill.reactionMin, this.skill.reactionMax) * scale);
        }
      } else {
        this.visible.delete(e.id);
      }
    }
  }

  private pickTarget(dt: number): void {
    const g = this.game;
    const c = this.char;
    if (this.reaction > 0) this.reaction -= dt;
    const w = c.activeWeapon();
    const range = w ? ENGAGE_RANGE[w.def.kind] : 30;
    let best: Character | null = null;
    let bestScore = Infinity;
    for (const id of this.visible) {
      const e = g.characters[id];
      if (!e.alive) {
        this.visible.delete(id);
        continue;
      }
      const score0 = Math.hypot(e.pos.x - c.pos.x, e.pos.y - c.pos.y, e.pos.z - c.pos.z);
      // Ignore enemies that are out of effective range unless they are hurting us.
      const hurting = c.lastHurtBy === e.id && g.time - c.lastHurtTime < 2;
      if (score0 > range && score0 > 10 && !hurting) continue;
      let score = score0;
      if (this.target === e) score *= 0.7;
      if (e.hasBomb) score *= 0.8;
      if (e.defusing) score *= 0.5;
      if (score < bestScore) {
        bestScore = score;
        best = e;
      }
    }
    if (best) {
      if (best !== this.target) {
        this.target = best;
        this.aimHead = g.rng.chance(this.skill.headAim + (this.settled ? 0.2 : 0));
        this.burstLeft = 0;
      }
      this.targetVisible = true;
      this.lostTimer = 0;
    } else {
      this.targetVisible = false;
      if (this.target) {
        if (!this.target.alive) this.target = null;
        else this.lostTimer += dt;
      }
    }
  }

  private chooseWeapon(): void {
    const c = this.char;
    const inp = c.input;
    const usable = (w: Character['primary']): boolean => w !== null && (w.def.magSize === 0 || w.ammo > 0 || w.reserve > 0);
    const want: Slot = usable(c.primary) ? 'primary' : usable(c.secondary) ? 'secondary' : 'melee';
    if (c.activeSlot !== want && c.pendingSlot === null) inp.switchSlot = want;
    const w = c.activeWeapon();
    const safe = !(this.target && this.targetVisible);
    if (w && safe && w.def.magSize > 0 && w.ammo < w.def.magSize * 0.4 && w.reserve > 0 && c.reloadTimer <= 0) {
      inp.reloadPressed = true;
    }
    // No target: drop the scope so the rifle can be carried at full speed.
    if (safe && w && w.def.scope && c.scopeLevel > 0 && c.scopeResume === 0) inp.fire2Pressed = true;
  }

  // ── Combat ────────────────────────────────────────────────────────────────
  private combat(dt: number): void {
    const c = this.char;
    const t = this.target!;
    const g = this.game;
    const inp = c.input;
    const w = c.activeWeapon();
    const dx = t.pos.x - c.pos.x;
    const dz = t.pos.z - c.pos.z;
    const aimY = t.pos.y + (this.aimHead ? t.eyeHeight() + 0.02 : 1.3 * lerp(1, 0.75, t.crouchAmount));
    const dy = aimY - (c.pos.y + c.eyeHeight());
    const dist = Math.hypot(dx, dz);
    this.desiredYaw = yawTo(dx, dz);
    this.desiredPitch = pitchTo(dx, dy, dz);

    const sniping = !!w && w.def.kind === 'sniper';
    const knife = !!w && w.def.kind === 'knife';
    const speed = Math.hypot(c.vel.x, c.vel.z);
    if (knife) {
      inp.forward = 1;
      this.wantsMove = true;
    } else if (sniping || dist > 24) {
      inp.crouch = this.crouchCombat;
    } else if (dist > 7) {
      // At range: plant your feet first, then shoot. Running fire is hopeless, so the
      // bot that arrives at a held angle has to stop before its first accurate burst.
      inp.crouch = this.crouchCombat && speed < 0.5;
    } else {
      this.strafeTimer -= dt;
      if (this.strafeTimer <= 0) {
        this.strafeTimer = g.rng.range(0.35, 1.0);
        const r = g.rng.next();
        this.strafeDir = r < 0.4 ? -1 : r < 0.8 ? 1 : 0;
      }
      // Stand still while sending a burst at range: moving ruins accuracy.
      if (this.burstLeft > 0 && dist > 7) {
        inp.right = 0;
      } else {
        inp.right = this.strafeDir;
        this.wantsMove = this.strafeDir !== 0;
      }
    }

    if (!w || this.reaction > 0) return;
    if (dist > 7 && speed > 1.0) return; // still settling
    const err = Math.hypot(Math.abs(angleDiff(this.desiredYaw, c.yaw)), Math.abs(this.desiredPitch - c.pitch));
    if (err > Math.max(0.012, Math.atan2(0.4, Math.max(1, dist)))) return;
    if (knife) {
      if (dist < 1.5) inp.firePressed = true;
      return;
    }
    if (c.reloadTimer > 0 || w.ammo === 0) return;
    if (sniping) {
      if (c.scopeLevel === 0) {
        if (c.scopeResume === 0) inp.fire2Pressed = true;
        return;
      }
      if (speed > 0.5) return;
      if (c.fireCooldown <= 0) inp.firePressed = true;
      return;
    }
    if (this.burstPause > 0) return;
    if (w.def.automatic) {
      if (this.burstLeft <= 0) this.burstLeft = dist < 9 ? 8 + g.rng.int(8) : 3 + g.rng.int(4);
      inp.fire = true;
    } else if (this.tapTimer <= 0) {
      inp.firePressed = true;
      this.tapTimer = dist < 8 ? 0.15 + g.rng.next() * 0.1 : 0.28 + g.rng.next() * 0.25;
    }
  }

  // ── Task execution ────────────────────────────────────────────────────────
  private work(dt: number): void {
    const c = this.char;
    const g = this.game;
    const inp = c.input;
    const task = this.task;

    // A target just slipped out of sight: keep the crosshair on where it was.
    if (this.target && this.lostTimer < 2.2) {
      const m = this.memory.get(this.target.id);
      if (m) {
        this.desiredYaw = yawTo(m.x - c.pos.x, m.z - c.pos.z);
        this.desiredPitch = pitchTo(m.x - c.pos.x, m.y + 1.3 - (c.pos.y + c.eyeHeight()), m.z - c.pos.z);
        if (task && task.pursue && this.lostTimer > 0.5) this.navigate({ x: m.x, y: m.y, z: m.z }, dt);
        return;
      }
    }

    let lookOverride = false;
    if (this.alertTimer > 0) {
      this.alertTimer -= dt;
      lookOverride = true;
      this.desiredYaw = yawTo(this.alertX - c.pos.x, this.alertZ - c.pos.z);
      this.desiredPitch = 0;
    }
    if (!task) return;

    if (task.kind === 'plant') {
      if (!c.hasBomb) {
        this.task = null;
        return;
      }
      const site = g.map.siteAt(c.pos.x, c.pos.z);
      const hurry = g.round.timeLeft < 28;
      if (site && c.onGround && (hurry || dist2D(c.pos.x, c.pos.z, task.dest.x, task.dest.z) < 4.5)) {
        inp.use = true;
        if (!lookOverride) this.scan(dt, 0.25);
        return;
      }
    } else if (task.kind === 'defuse') {
      const b = g.round.bomb;
      if (b.state === 'planted' && dist2D(c.pos.x, c.pos.z, b.pos.x, b.pos.z) < 1.0 && Math.abs(c.pos.y - b.pos.y) < 1.2) {
        inp.use = true;
        if (!lookOverride) this.scan(dt, 0.3);
        return;
      }
    } else if (task.kind === 'fetch') {
      const b = g.round.bomb;
      if (b.state !== 'dropped') {
        this.task = null;
        return;
      }
      task.dest.x = b.pos.x;
      task.dest.y = b.pos.y;
      task.dest.z = b.pos.z;
    } else if (task.kind === 'hold' && this.arrived) {
      if (!lookOverride) {
        if (task.look) this.desiredYaw = yawTo(task.look.x - c.pos.x, task.look.z - c.pos.z);
        this.scan(dt, task.look ? 0.2 : 0.5);
        this.desiredPitch = 0;
      }
      inp.crouch = this.crouchAtPost;
      return;
    }

    this.navigate(this.currentGoal(task), dt, lookOverride);
  }

  private currentGoal(task: BotTask): Vec3 {
    const c = this.char;
    const r = task.route;
    if (r) {
      while (this.routeIdx < r.length) {
        const wp = r[this.routeIdx];
        if (dist2D(c.pos.x, c.pos.z, wp.x, wp.z) < 2.2) this.routeIdx++;
        else return wp;
      }
    }
    return task.dest;
  }

  private navigate(goal: Vec3, dt: number, keepLook = false): void {
    const c = this.char;
    const g = this.game;
    const inp = c.input;
    if (dist2D(c.pos.x, c.pos.z, goal.x, goal.z) < 0.55) {
      this.arrived = true;
      return;
    }
    this.arrived = false;
    this.repathTimer -= dt;
    if (!this.pathGoal || this.repathTimer <= 0 || dist2D(this.pathGoal.x, this.pathGoal.z, goal.x, goal.z) > 1.2) {
      this.path = g.nav.findPath(c.pos.x, c.pos.z, goal.x, goal.z) ?? [{ x: goal.x, y: goal.y, z: goal.z }];
      this.pathIdx = 0;
      this.pathGoal = { x: goal.x, y: goal.y, z: goal.z };
      this.repathTimer = 3 + g.rng.next() * 1.5;
    }
    const path = this.path;
    while (this.pathIdx < path.length - 1 && dist2D(c.pos.x, c.pos.z, path[this.pathIdx].x, path[this.pathIdx].z) < 0.45) {
      this.pathIdx++;
    }
    const wp = path[Math.min(this.pathIdx, path.length - 1)];
    let dx = wp.x - c.pos.x;
    let dz = wp.z - c.pos.z;
    const len = Math.hypot(dx, dz);
    if (len < 0.05) return;
    dx /= len;
    dz /= len;

    if (this.nudgeTimer > 0) {
      this.nudgeTimer -= dt;
      dx = this.nudgeX;
      dz = this.nudgeZ;
    }

    // Keep a little distance from other characters so bots do not jam in corridors.
    for (const o of g.characters) {
      if (o === c || !o.alive) continue;
      const ox = c.pos.x - o.pos.x;
      const oz = c.pos.z - o.pos.z;
      const od = Math.hypot(ox, oz);
      if (od < 1.1 && od > 1e-3 && Math.abs(o.pos.y - c.pos.y) < 1.5) {
        const k = ((1.1 - od) / 1.1) * 1.4;
        dx += (ox / od) * k;
        dz += (oz / od) * k;
      }
    }
    const l = Math.hypot(dx, dz) || 1;
    dx /= l;
    dz /= l;

    // World direction → local forward / right relative to where the bot is facing.
    const fx = forwardX(c.yaw);
    const fz = forwardZ(c.yaw);
    inp.forward = dx * fx + dz * fz;
    inp.right = dx * -fz + dz * fx;
    this.wantsMove = true;

    if (!keepLook) {
      // Look a few metres down the path so corners are checked before turning them.
      let ax = wp.x;
      let az = wp.z;
      let acc = dist2D(c.pos.x, c.pos.z, wp.x, wp.z);
      for (let i = this.pathIdx + 1; i < path.length && acc < 7; i++) {
        acc += dist2D(path[i - 1].x, path[i - 1].z, path[i].x, path[i].z);
        ax = path[i].x;
        az = path[i].z;
      }
      this.desiredYaw = yawTo(ax - c.pos.x, az - c.pos.z);
      this.desiredPitch = 0;
    }
  }

  private scan(dt: number, amount: number): void {
    this.scanPhase += dt * 0.9;
    this.desiredYaw += Math.sin(this.scanPhase) * amount;
  }

  // ── Aim ───────────────────────────────────────────────────────────────────
  private turn(dt: number): void {
    const c = this.char;
    const g = this.game;
    const fighting = this.target !== null && this.targetVisible;
    this.noiseTimer -= dt;
    if (this.noiseTimer <= 0) {
      this.noiseTimer = 0.25 + g.rng.next() * 0.2;
      // A scoped sniper waits for a clean shot, so its wobble is much smaller.
      const scoped = c.scopeLevel > 0 && c.activeWeapon()?.def.kind === 'sniper';
      // Holding an angle with the crosshair already on the spot is steadier than snapping onto a target.
      const n = fighting ? this.skill.aimNoise * (scoped ? 0.3 : 1) * (this.settled ? 0.65 : 1) : 0.006;
      this.noiseTY = g.rng.gauss() * n;
      this.noiseTP = g.rng.gauss() * n * 0.6;
    }
    this.noiseYaw = damp(this.noiseYaw, this.noiseTY, 6, dt);
    this.noisePitch = damp(this.noisePitch, this.noiseTP, 6, dt);

    // Pull down against the recoil, like a player would.
    const ty = this.desiredYaw + this.noiseYaw - c.punchYaw * this.skill.recoilControl;
    const tp = this.desiredPitch + this.noisePitch - c.punchPitch * this.skill.recoilControl;
    const maxStep = this.skill.turnRate * dt;
    const gain = Math.min(1, 14 * dt);
    c.yaw = wrapAngle(c.yaw + clamp(angleDiff(ty, c.yaw) * gain, -maxStep, maxStep));
    c.pitch = clamp(c.pitch + clamp((tp - c.pitch) * gain, -maxStep, maxStep), -1.5, 1.5);
  }

  private checkStuck(dt: number): void {
    const c = this.char;
    this.stuckTimer += dt;
    if (this.stuckTimer < 0.5) return;
    this.stuckTimer = 0;
    const moved = dist2D(c.pos.x, c.pos.z, this.stuckX, this.stuckZ);
    this.stuckX = c.pos.x;
    this.stuckZ = c.pos.z;
    if (this.wantsMove && moved < 0.2) {
      this.stuckCount++;
      this.repathTimer = 0;
      if (this.stuckCount === 2 || this.stuckCount === 5) c.input.jump = true;
      if (this.stuckCount >= 3) {
        const a = this.game.rng.next() * TAU;
        this.nudgeX = Math.cos(a);
        this.nudgeZ = Math.sin(a);
        this.nudgeTimer = 0.35;
      }
    } else {
      this.stuckCount = 0;
    }
  }
}

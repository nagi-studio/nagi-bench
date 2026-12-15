import type { GameEngine } from '../GameEngine';
import type { BotMode, BotRole, Character } from '../models';
import type { WeaponDef } from '../types';
import { PLANT_ZONES, CT_HOLDS, CT_ROTATOR_HOLD, T_LURKER_HOLD, T_SPOTS } from '../map/dust2Data';
import type { BombSite } from '../types';
import { WEAPONS, EYE_HEIGHT, findSlotIndex } from '../weapons/weapons';
import {
  DEG,
  angleDiff,
  approachAngle,
  approachValue,
  clamp,
  dist2D,
  forwardX,
  forwardZ,
  randRange,
  rightX,
  rightZ,
  yawTo,
} from '../math';

const DIFFICULTY = {
  easy: { reactMin: 0.52, reactMax: 0.82, rifle: 2.15, pistol: 2.75, sniper: 1.15, turn: 4.2 },
  normal: { reactMin: 0.3, reactMax: 0.5, rifle: 1.15, pistol: 1.75, sniper: 0.68, turn: 5.8 },
  hard: { reactMin: 0.19, reactMax: 0.31, rifle: 0.66, pistol: 1.05, sniper: 0.36, turn: 7.3 },
};

export class BotController {
  readonly owner: Character;
  readonly role: BotRole;
  readonly homeSite: BombSite | null;
  spotIndex: number;

  mode: BotMode = 'freeze';
  targetId: number | null = null;
  targetVisible = false;
  reactionDuration = 0.4;
  reactionTimer = 0;
  lastSeenTime = -100;
  lastSeenPos: { x: number; z: number } | null = null;

  goal: { x: number; z: number } | null = null;
  path: { x: number; z: number }[] = [];
  pathIndex = 0;
  repathTimer = 0;
  thinkTimer = 0;
  site: BombSite | null = null;

  attemptingPlant = false;
  attemptingDefuse = false;
  isDefuser = false;

  burstLeft = 0;
  burstPause = 0;
  strafeDir = 0;
  strafeTimer = 0;

  stuckTime = 0;
  noReloadUntil = 0;
  alertUntil = 0;
  forcedLookPos: { x: number; z: number } | null = null;
  forcedLookUntil = 0;
  headBias = 0.04;

  private scanSeed = 0;

  constructor(owner: Character, role: BotRole, spotIndex: number, homeSite: BombSite | null) {
    this.owner = owner;
    this.role = role;
    this.spotIndex = spotIndex;
    this.homeSite = homeSite;
    this.scanSeed = Math.random() * 10;
  }

  prepareRound(engine: GameEngine): void {
    this.mode = 'freeze';
    this.targetId = null;
    this.targetVisible = false;
    this.reactionTimer = 0;
    this.lastSeenTime = -100;
    this.lastSeenPos = null;
    this.goal = null;
    this.path = [];
    this.pathIndex = 0;
    this.repathTimer = 0;
    this.thinkTimer = Math.random() * 0.12;
    this.site = this.homeSite;
    this.attemptingPlant = false;
    this.attemptingDefuse = false;
    this.isDefuser = false;
    this.burstLeft = 0;
    this.burstPause = 0;
    this.strafeDir = 0;
    this.strafeTimer = 0;
    this.stuckTime = 0;
    this.noReloadUntil = engine.time + 2.0;
    this.alertUntil = 0;
    this.forcedLookPos = null;
    this.forcedLookUntil = 0;
    this.headBias = Math.random() < 0.28 ? 0.25 : 0.03;
  }

  /** Called by the engine when the bot takes damage. */
  alertTo(engine: GameEngine, attackerPos: { x: number; z: number } | null): void {
    this.alertUntil = engine.time + 3.2;
    this.thinkTimer = Math.min(this.thinkTimer, 0.04);
    if (attackerPos) {
      this.forcedLookPos = { x: attackerPos.x, z: attackerPos.z };
      this.forcedLookUntil = engine.time + 1.7;
    }
    if (this.mode === 'plant') this.attemptingPlant = false;
    this.burstLeft = 0;
    this.burstPause = 0;
  }

  private clearTarget(): void {
    this.targetId = null;
    this.targetVisible = false;
    this.burstLeft = 0;
  }

  private diffCfg(engine: GameEngine) {
    return DIFFICULTY[engine.matchConfig.difficulty];
  }

  private hasSight(engine: GameEngine, enemy: Character): boolean {
    const me = this.owner;
    const ex = me.pos.x;
    const ey = me.pos.y + EYE_HEIGHT;
    const ez = me.pos.z;
    const map = engine.map;
    // Try torso, head and stomach points — low crates may conceal some parts.
    if (map.hasLOS(ex, ey, ez, enemy.pos.x, enemy.pos.y + 1.34, enemy.pos.z)) return true;
    if (map.hasLOS(ex, ey, ez, enemy.pos.x, enemy.pos.y + 1.68, enemy.pos.z)) return true;
    if (map.hasLOS(ex, ey, ez, enemy.pos.x, enemy.pos.y + 1.02, enemy.pos.z)) return true;
    return false;
  }

  private perceive(engine: GameEngine): void {
    const me = this.owner;
    const alerted = engine.time < this.alertUntil;
    const halfFov = (alerted ? 78 : 57) * DEG;
    let best: Character | null = null;
    let bestScore = Infinity;
    for (const e of engine.chars) {
      if (!e.alive || e.team === me.team) continue;
      const dx = e.pos.x - me.pos.x;
      const dz = e.pos.z - me.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 70) continue;
      if (dist > 2.6) {
        const dirYaw = Math.atan2(-dx, -dz);
        if (Math.abs(angleDiff(me.yaw, dirYaw)) > halfFov) continue;
      }
      if (!this.hasSight(engine, e)) continue;
      let score = dist;
      if (e.id === this.targetId) score -= 7;
      if (e.id === engine.c4.carrierId) score -= 2.5;
      if (score < bestScore) {
        bestScore = score;
        best = e;
      }
    }
    if (best) {
      const isNew = best.id !== this.targetId || !this.targetVisible;
      const dist = dist2D(me.pos.x, me.pos.z, best.pos.x, best.pos.z);
      if (isNew) {
        const cfg = this.diffCfg(engine);
        this.reactionDuration = randRange(cfg.reactMin, cfg.reactMax) * (dist > 34 ? 1.2 : dist < 9 ? 0.82 : 1);
        this.reactionTimer = this.reactionDuration;
        this.burstLeft = 0;
        this.burstPause = 0;
      }
      this.targetId = best.id;
      this.targetVisible = true;
      this.lastSeenTime = engine.time;
      this.lastSeenPos = { x: best.pos.x, z: best.pos.z };
      // Spread CT alerts when a CT sees an enemy on a site
      if (me.team === 'CT') {
        const s = engine.map.plantSiteAt(best.pos.x, best.pos.z) ?? engine.map.plantSiteAt(me.pos.x, me.pos.z);
        if (s) engine.reportCtAlert(s, engine.time);
      }
    } else {
      this.targetVisible = false;
      if (this.targetId !== null) {
        const old = engine.chars[this.targetId];
        if (!old || !old.alive || engine.time - this.lastSeenTime > 1.5) {
          this.targetId = null;
          this.burstLeft = 0;
        }
      }
    }
  }

  private assignGoal(engine: GameEngine, x: number, z: number, mode: BotMode): void {
    const changed = !this.goal || Math.hypot(this.goal.x - x, this.goal.z - z) > 0.55;
    if (changed) {
      this.goal = { x, z };
      this.path = [];
      this.pathIndex = 0;
      this.repathTimer = 0;
      this.stuckTime = 0;
    }
    this.mode = mode;
  }

  private assignHold(x: number, z: number): void {
    this.goal = { x, z };
    this.path = [];
    this.pathIndex = 0;
    this.mode = 'hold';
    this.stuckTime = 0;
  }

  private setHoldOrMove(engine: GameEngine, x: number, z: number, holdRadius = 0.95): void {
    const d = dist2D(this.owner.pos.x, this.owner.pos.z, x, z);
    if (d <= holdRadius) this.assignHold(x, z);
    else this.assignGoal(engine, x, z, 'move');
  }

  private think(engine: GameEngine): void {
    const me = this.owner;
    if (!me.alive || engine.phase !== 'live') return;
    this.perceive(engine);

    const c4 = engine.c4;
    const plan = engine.roundPlan;
    const visible = this.targetVisible;

    if (me.team === 'T') {
      this.site = plan.tSite;
      // --- Bomb planted: defend the site ------------------------------------
      if (c4.status === 'planted') {
        const bs = c4.site ?? plan.tSite;
        this.site = bs;
        if (visible) {
          this.mode = 'engage';
          return;
        }
        const spot = T_SPOTS[bs][this.spotIndex % T_SPOTS[bs].length];
        this.setHoldOrMove(engine, spot[0], spot[1]);
        return;
      }

      // --- Bomb dropped: nearest AI T goes for pickup -----------------------
      if (c4.status === 'dropped') {
        if (me.id === engine.getBombPickerId()) {
          if (visible) {
            this.mode = 'engage';
            return;
          }
          const d = dist2D(me.pos.x, me.pos.z, c4.pos.x, c4.pos.z);
          if (d < 2.15) {
            if (engine.pickupBomb(me, true)) this.thinkTimer = 0;
            return;
          }
          this.assignGoal(engine, c4.pos.x, c4.pos.z, 'pickup');
          return;
        }
        // Not the designated picker: continue normal site play
      }

      const iAmCarrier = c4.status === 'carried' && c4.carrierId === me.id;
      if (iAmCarrier) {
        if (visible) {
          this.mode = 'engage';
          return;
        }
        const here = engine.map.plantSiteAt(me.pos.x, me.pos.z);
        if (here) {
          const pz = PLANT_ZONES[here];
          this.site = here;
          const d = dist2D(me.pos.x, me.pos.z, pz.cx, pz.cz);
          if (d < 1.2) {
            this.mode = 'plant';
            this.goal = { x: pz.cx, z: pz.cz };
            this.path = [];
            this.pathIndex = 0;
            this.stuckTime = 0;
            return;
          }
          this.assignGoal(engine, pz.cx, pz.cz, 'move');
          return;
        }
        const pz = PLANT_ZONES[plan.tSite];
        this.assignGoal(engine, pz.cx, pz.cz, 'move');
        return;
      }

      // --- Not carrying: push / hold with the team --------------------------
      if (visible) {
        this.mode = 'engage';
        return;
      }
      if (this.role === 'lurker' && engine.time < plan.lurkerReleaseTime) {
        this.setHoldOrMove(engine, T_LURKER_HOLD[0], T_LURKER_HOLD[1], 0.9);
        return;
      }
      const spot = T_SPOTS[plan.tSite][this.spotIndex % T_SPOTS[plan.tSite].length];
      this.setHoldOrMove(engine, spot[0], spot[1]);
      return;
    }

    // ------------------------------ CT side ---------------------------------
    if (c4.status === 'planted') {
      const site = c4.site ?? plan.ctAlertSite ?? this.homeSite ?? 'A';
      plan.ctAlertSite = site;
      const defuserId = engine.getDefuserId();
      this.isDefuser = defuserId === me.id;
      if (this.isDefuser) {
        if (visible && c4.timer >= 14) {
          this.mode = 'engage';
          return;
        }
        const d = dist2D(me.pos.x, me.pos.z, c4.pos.x, c4.pos.z);
        if (d < 2.2) {
          this.mode = 'defuse';
          this.goal = { x: c4.pos.x, z: c4.pos.z };
          this.path = [];
          this.pathIndex = 0;
          this.stuckTime = 0;
          return;
        }
        this.assignGoal(engine, c4.pos.x, c4.pos.z, 'defuse');
        return;
      }
      this.site = site;
      if (visible) {
        this.mode = 'engage';
        return;
      }
      const holds = CT_HOLDS[site];
      const spot = holds[this.spotIndex % holds.length];
      this.setHoldOrMove(engine, spot[0], spot[1], 1.0);
      return;
    }

    this.isDefuser = false;
    if (visible) {
      this.mode = 'engage';
      return;
    }
    if (this.role === 'rotator') {
      if (plan.ctAlertSite) {
        this.site = plan.ctAlertSite;
        const spot = CT_HOLDS[plan.ctAlertSite][2];
        this.setHoldOrMove(engine, spot[0], spot[1], 1.05);
      } else {
        this.site = null;
        this.setHoldOrMove(engine, CT_ROTATOR_HOLD[0], CT_ROTATOR_HOLD[1], 0.95);
      }
      return;
    }
    const hs = this.homeSite ?? 'A';
    this.site = hs;
    const spot = CT_HOLDS[hs][this.spotIndex % 2];
    this.setHoldOrMove(engine, spot[0], spot[1], 0.95);
  }

  private holdScanYaw(engine: GameEngine): number {
    const me = this.owner;
    const t = engine.time;
    const sway = Math.sin(t * 0.58 + this.scanSeed) * 0.95;
    if (me.team === 'T') {
      const site = this.site ?? engine.roundPlan.tSite;
      // T defenders watch the CT entries (ramp / B doors)
      const base =
        site === 'A'
          ? yawTo(me.pos.x, me.pos.z, 32.5, 35.0)
          : yawTo(me.pos.x, me.pos.z, -31.5, -7.0);
      if (this.role === 'lurker' && engine.c4.status !== 'planted' && t < engine.roundPlan.lurkerReleaseTime) {
        return yawTo(me.pos.x, me.pos.z, 0, -16) + Math.sin(t * 0.7 + this.scanSeed) * 0.8;
      }
      return base + sway;
    }
    // CT:
    const c4 = engine.c4;
    if (c4.status === 'planted' && c4.site) {
      return yawTo(me.pos.x, me.pos.z, c4.pos.x, c4.pos.z) + Math.sin(t * 0.5 + this.scanSeed) * 0.35;
    }
    if (this.role === 'rotator' && !engine.roundPlan.ctAlertSite) {
      return yawTo(me.pos.x, me.pos.z, 0, -15) + Math.sin(t * 0.62 + this.scanSeed) * 0.75;
    }
    const site = this.site ?? this.homeSite ?? engine.roundPlan.tSite;
    const c = PLANT_ZONES[site];
    return yawTo(me.pos.x, me.pos.z, c.cx, c.cz) + Math.sin(t * 0.55 + this.scanSeed) * 1.0;
  }

  private lookAlongGoalOrPath(engine: GameEngine, fallbackYaw: number): { yaw: number; pitch: number } {
    const me = this.owner;
    let tx: number | null = null;
    let tz: number | null = null;
    if (this.path.length > 0 && this.pathIndex < this.path.length) {
      tx = this.path[this.pathIndex].x;
      tz = this.path[this.pathIndex].z;
      if (dist2D(me.pos.x, me.pos.z, tx, tz) < 0.55 && this.pathIndex + 1 < this.path.length) {
        tx = this.path[this.pathIndex + 1].x;
        tz = this.path[this.pathIndex + 1].z;
      }
    } else if (this.goal) {
      tx = this.goal.x;
      tz = this.goal.z;
    }
    if (tx === null || tz === null) return { yaw: fallbackYaw, pitch: -0.02 };
    const d = dist2D(me.pos.x, me.pos.z, tx, tz);
    if (d < 0.35) return { yaw: this.holdScanYaw(engine), pitch: -0.02 };
    return { yaw: yawTo(me.pos.x, me.pos.z, tx, tz), pitch: -0.03 };
  }

  private extraSpread(engine: GameEngine, def: WeaponDef): number {
    const cfg = this.diffCfg(engine);
    let e: number;
    if (def.category === 'sniper') e = cfg.sniper;
    else if (def.category === 'pistol') e = cfg.pistol;
    else if (def.category === 'melee') e = 0;
    else e = cfg.rifle;
    // Moving shooters are less accurate, and sustained bursts open up a bit
    e += Math.min(0.9, this.owner.moveSpeedNorm * 0.7);
    return e;
  }

  private repath(engine: GameEngine, jitter = false): void {
    if (!this.goal) {
      this.path = [];
      this.pathIndex = 0;
      return;
    }
    let gx = this.goal.x;
    let gz = this.goal.z;
    if (jitter) {
      gx += randRange(-0.8, 0.8);
      gz += randRange(-0.8, 0.8);
      if (!engine.map.isFree(gx, gz, 0.4)) {
        gx = this.goal.x;
        gz = this.goal.z;
      }
    }
    this.path = engine.map.findPath(this.owner.pos.x, this.owner.pos.z, gx, gz);
    this.pathIndex = 0;
    this.repathTimer = 1.5 + Math.random() * 1.0;
  }

  /** Returns true if the bot actually tried to move. */
  private followPath(engine: GameEngine, dt: number, speedMul = 1): boolean {
    const me = this.owner;
    if (!this.goal) return false;
    this.repathTimer -= dt;
    if (this.repathTimer <= 0) {
      this.repath(engine);
    }
    // skip reached waypoints
    let guard = 0;
    while (guard++ < 4 && this.pathIndex < this.path.length) {
      const wp = this.path[this.pathIndex];
      if (dist2D(me.pos.x, me.pos.z, wp.x, wp.z) < 0.48) this.pathIndex++;
      else break;
    }
    if (this.pathIndex >= this.path.length) {
      // close to goal but maybe not within hold radius -> nudge directly if line is clear
      const d = dist2D(me.pos.x, me.pos.z, this.goal.x, this.goal.z);
      if (d > 0.55 && engine.map.lineClear(me.pos.x, me.pos.z, this.goal.x, this.goal.z, 0.4)) {
        const dx = (this.goal.x - me.pos.x) / d;
        const dz = (this.goal.z - me.pos.z) / d;
        const inst = me.loadout[me.current];
        const def = WEAPONS[inst.defId];
        const moved = engine.moveCharacter(me, dx, dz, def.moveSpeed * speedMul * 0.9, dt, false);
        return moved > 0.0001;
      }
      return false;
    }
    const wp = this.path[this.pathIndex];
    let dx = wp.x - me.pos.x;
    let dz = wp.z - me.pos.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.001) return false;
    dx /= d;
    dz /= d;
    const inst = me.loadout[me.current];
    const def = WEAPONS[inst.defId];
    let speed = def.moveSpeed * speedMul;
    if (me.reloading) speed *= 0.92;
    if (this.mode === 'defuse') speed *= 1.05;
    const moved = engine.moveCharacter(me, dx, dz, speed, dt, false);
    if (moved < speed * dt * 0.25) {
      this.stuckTime += dt;
      if (this.stuckTime > 0.55) {
        this.stuckTime = 0;
        this.repath(engine, true);
      }
    } else {
      this.stuckTime = Math.max(0, this.stuckTime - dt * 0.8);
    }
    return moved > 0.0001;
  }

  private pickUsableWeapon(engine: GameEngine): number {
    const me = this.owner;
    // Prefer any weapon with ammo; primary > secondary > melee
    for (const slot of ['primary', 'secondary', 'melee'] as const) {
      const idx = findSlotIndex(me.loadout, slot);
      if (idx < 0) continue;
      const def = WEAPONS[me.loadout[idx].defId];
      if (def.category === 'melee') return idx;
      if (me.loadout[idx].mag > 0 || me.loadout[idx].reserve > 0) return idx;
    }
    return findSlotIndex(me.loadout, 'secondary');
  }

  private tryFire(engine: GameEngine, target: Character, dist: number, def: WeaponDef, aimErrorRad: number): void {
    const me = this.owner;
    if (me.reloading || me.equipTimer > 0 || me.fireCooldown > 0) return;
    if (this.reactionTimer > 0) return;
    if (def.category === 'melee') {
      if (dist < 2.2) engine.fireBotWeapon(me, 0);
      return;
    }
    const inst = me.loadout[me.current];
    if (inst.mag <= 0) return;
    const threshold = def.category === 'sniper' ? 0.045 : dist < 7 ? 0.3 : 0.13;
    if (aimErrorRad > threshold) return;

    // Burst pacing
    if (this.burstPause > 0) return;
    if (this.burstLeft <= 0) {
      if (def.category === 'sniper') this.burstLeft = 1;
      else if (def.automatic) this.burstLeft = dist < 9 ? 7 + Math.floor(Math.random() * 5) : 4 + Math.floor(Math.random() * 4);
      else this.burstLeft = 2 + (Math.random() < 0.4 ? 1 : 0);
    }
    const extra = this.extraSpread(engine, def);
    engine.fireBotWeapon(me, extra);
    this.burstLeft--;
    if (this.burstLeft <= 0) {
      if (def.category === 'sniper') this.burstPause = 0.3 + Math.random() * 0.3;
      else if (def.automatic) this.burstPause = dist < 9 ? 0.16 + Math.random() * 0.22 : 0.26 + Math.random() * 0.34;
      else this.burstPause = 0.18 + Math.random() * 0.26;
    }
    void target;
  }

  update(engine: GameEngine, dt: number): void {
    const me = this.owner;
    if (!me.alive) {
      this.attemptingPlant = false;
      this.attemptingDefuse = false;
      return;
    }
    if (engine.phase !== 'live') {
      this.attemptingPlant = false;
      this.attemptingDefuse = false;
      this.mode = 'freeze';
      // Face the round's general objective while frozen (spawn orientation is already good)
      return;
    }

    // Think ticks
    this.thinkTimer -= dt;
    if (this.thinkTimer <= 0) {
      this.thinkTimer = 0.1 + (me.id % 4) * 0.014;
      this.think(engine);
    }

    // Validate target
    if (this.targetId !== null) {
      const e = engine.chars[this.targetId];
      if (!e || !e.alive) {
        this.clearTarget();
        this.thinkTimer = 0;
      }
    }
    if (this.reactionTimer > 0) this.reactionTimer = Math.max(0, this.reactionTimer - dt);
    if (this.burstPause > 0) this.burstPause = Math.max(0, this.burstPause - dt);
    if (this.forcedLookUntil < engine.time) this.forcedLookPos = null;

    const inst = me.loadout[me.current];
    const def = WEAPONS[inst.defId];

    // Auto reload / switch to a usable weapon
    if (!me.reloading && me.equipTimer <= 0) {
      if (def.category !== 'melee' && inst.mag <= 0) {
        if (inst.reserve > 0) engine.startReload(me);
        else {
          const idx = this.pickUsableWeapon(engine);
          if (idx >= 0 && idx !== me.current) engine.switchWeapon(me, idx);
          else engine.startReload(me);
        }
      } else if (
        (this.mode === 'move' || this.mode === 'hold') &&
        def.category !== 'melee' &&
        !this.targetVisible &&
        inst.mag <= Math.floor(def.magazine * 0.28) &&
        inst.reserve > 0 &&
        engine.time > this.noReloadUntil
      ) {
        engine.startReload(me);
      }
    }

    const target = this.targetId !== null ? engine.chars[this.targetId] : null;
    const canEngage = !!(target && target.alive && this.targetVisible);

    // Compute desired facing direction
    let desiredYaw = me.yaw;
    let desiredPitch = me.pitch;
    let aimErrorRad = Math.PI;
    let distTarget = 0;

    if (canEngage && target) {
      const dx = target.pos.x - me.pos.x;
      const dz = target.pos.z - me.pos.z;
      distTarget = Math.hypot(dx, dz);
      desiredYaw = Math.atan2(-dx, -dz);
      const aimY = target.pos.y + (def.category === 'sniper' ? 1.26 : 1.25 + this.headBias);
      const dy = aimY - (me.pos.y + EYE_HEIGHT);
      desiredPitch = Math.atan2(dy, Math.max(0.2, distTarget));
    } else if (this.forcedLookPos) {
      desiredYaw = yawTo(me.pos.x, me.pos.z, this.forcedLookPos.x, this.forcedLookPos.z);
      desiredPitch = -0.02;
    } else {
      switch (this.mode) {
        case 'hold': {
          desiredYaw = this.holdScanYaw(engine);
          desiredPitch = -0.03 + Math.sin(engine.time * 0.4 + this.scanSeed) * 0.025;
          break;
        }
        case 'plant': {
          const pz = PLANT_ZONES[this.site ?? engine.roundPlan.tSite];
          desiredYaw = yawTo(me.pos.x, me.pos.z, pz.cx, pz.cz) + 0.45;
          desiredPitch = -0.38;
          break;
        }
        case 'defuse': {
          desiredYaw = yawTo(me.pos.x, me.pos.z, engine.c4.pos.x, engine.c4.pos.z);
          desiredPitch = -0.4;
          break;
        }
        default: {
          const look = this.lookAlongGoalOrPath(engine, me.yaw);
          desiredYaw = look.yaw;
          desiredPitch = look.pitch;
          // occasional scanning while advancing in quiet areas
          if (this.mode === 'move' && !engine.c4.status) desiredYaw += Math.sin(engine.time * 0.6 + this.scanSeed) * 0.12;
          break;
        }
      }
    }

    const cfg = this.diffCfg(engine);
    const turn = (canEngage ? cfg.turn * (def.category === 'sniper' ? 0.72 : def.category === 'pistol' ? 1.06 : 1) : 4.6) * dt;
    me.yaw = approachAngle(me.yaw, desiredYaw, turn);
    me.pitch = clamp(approachValue(me.pitch, desiredPitch, turn * 0.8), -1.2, 1.2);
    aimErrorRad = Math.max(Math.abs(angleDiff(me.yaw, desiredYaw)), Math.abs(me.pitch - desiredPitch) * 0.8);

    // Mode behaviour -----------------------------------------------------------
    this.attemptingPlant = false;
    this.attemptingDefuse = false;

    if (this.mode === 'engage') {
      if (!canEngage || !target) {
        this.thinkTimer = Math.min(this.thinkTimer, 0.02);
        return;
      }
      // Strafe a little while shooting (not with AWP; bots hold still to aim)
      if (def.category !== 'sniper' && def.category !== 'melee' && !me.reloading && me.equipTimer <= 0 && distTarget > 4.5 && distTarget < 30) {
        this.strafeTimer -= dt;
        if (this.strafeTimer <= 0) {
          this.strafeTimer = 0.55 + Math.random() * 0.75;
          this.strafeDir = Math.random() < 0.5 ? -1 : 1;
          if (Math.random() < 0.28) this.strafeDir = 0;
        }
        if (this.strafeDir !== 0) {
          const rx = rightX(me.yaw) * this.strafeDir;
          const rz = rightZ(me.yaw) * this.strafeDir;
          engine.moveCharacter(me, rx, rz, def.moveSpeed * 0.46, dt, false);
        }
      }
      this.tryFire(engine, target, distTarget, def, aimErrorRad);
      return;
    }

    if (this.mode === 'plant') {
      const c4 = engine.c4;
      if (c4.status === 'carried' && c4.carrierId === me.id && engine.map.plantSiteAt(me.pos.x, me.pos.z) && !canEngage) {
        if (this.reactionTimer > 0) this.reactionTimer = 0;
        this.attemptingPlant = true;
      } else if (canEngage) {
        this.thinkTimer = Math.min(this.thinkTimer, 0.02);
      }
      return;
    }

    if (this.mode === 'defuse') {
      const c4 = engine.c4;
      if (c4.status !== 'planted') return;
      if (canEngage && c4.timer >= 14 && this.reactionTimer <= 0) {
        this.thinkTimer = Math.min(this.thinkTimer, 0.02);
        return;
      }
      const distToBomb = dist2D(me.pos.x, me.pos.z, c4.pos.x, c4.pos.z);
      if (distToBomb < 2.2) {
        this.attemptingDefuse = true;
        return;
      }
      this.followPath(engine, dt, 1.08);
      return;
    }

    if (this.mode === 'pickup') {
      const c4 = engine.c4;
      if (c4.status !== 'dropped') {
        this.thinkTimer = 0;
        return;
      }
      if (canEngage) {
        this.thinkTimer = Math.min(this.thinkTimer, 0.02);
        return;
      }
      const d = dist2D(me.pos.x, me.pos.z, c4.pos.x, c4.pos.z);
      if (d < 2.15) {
        if (engine.pickupBomb(me, true)) this.thinkTimer = 0;
        return;
      }
      this.followPath(engine, dt, 1.0);
      return;
    }

    if (this.mode === 'move') {
      if (canEngage) {
        this.thinkTimer = Math.min(this.thinkTimer, 0.02);
        return;
      }
      this.followPath(engine, dt, 1.0);
      return;
    }

    // hold / freeze: stay put
    void forwardX;
    void forwardZ;
  }
}

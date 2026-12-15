import {
  CT_HOLDS, CT_POST_PLANT_GUARDS, PLANT_SPOTS, T_ESCORT_SPOTS, T_GUARDS, T_ROUTES,
} from './mapData';
import { segmentClear } from './physics';
import { WEAPONS } from './weapons';
import type { Actor, BotBrain, SiteId, Vec2 } from './types';
import type { GameEngine } from './engine';

// ---------------------------------------------------------------------------
// Bot AI — state machine driven by a team objective + tactical targeting.
//   objective layer : attack / escort / carrier / guard / hold / pickup / defuse
//   combat layer    : vision + FOV -> reaction -> aim -> bursts / strafing
//   locomotion      : A* grid path, door funneling, collision sliding, repath
// ---------------------------------------------------------------------------
const BOT_SPEED = 4.3;
const DEFUSE_RANGE = 2.2;
const FOV_HALF = 1.38; // ~79° half-angle (158° total)
const VISION_RANGE = 70;

export function newBotBrain(seed: number): BotBrain {
  return {
    seed,
    role: 'hold',
    site: null,
    points: [],
    pointIndex: 0,
    via: null,
    viaPassed: false,
    path: [],
    pathIndex: 0,
    pathGoal: null,
    repathTimer: 0,
    waitTimer: 0,
    stuckTimer: 0,
    scanTimer: Math.random() * 0.12,
    targetId: null,
    targetSince: 0,
    lastSeenAt: -99,
    reactionLeft: 0,
    burstLeft: 0,
    burstPause: 0,
    strafeDir: 0,
    strafeTimer: 0.3 + Math.random() * 0.5,
    atPoint: false,
    lookSeed: seed * 1.91 + Math.random() * 6,
    alertedAt: -99,
    alertedYaw: 0,
    arrivedOnce: false,
  };
}

const dist2 = (ax: number, az: number, bx: number, bz: number): number => Math.hypot(ax - bx, az - bz);
const yawToDir = (dx: number, dz: number): number => Math.atan2(-dx, -dz);
const angleDelta = (target: number, current: number): number => {
  let d = target - current;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
};
const turnToward = (current: number, target: number, maxStep: number): number => {
  const d = angleDelta(target, current);
  if (Math.abs(d) <= maxStep) return target;
  return current + Math.sign(d) * maxStep;
};

function findPath(engine: GameEngine, actor: Actor, goal: Vec2, via: Vec2 | null): Vec2[] {
  return engine.world.nav.findPath(actor.x, actor.z, goal.x, goal.z, via);
}

interface ObjectiveSpec {
  role: BotBrain['role'];
  points: Vec2[];
  via?: Vec2 | null;
  site?: SiteId | null;
}

function setObjective(engine: GameEngine, actor: Actor, spec: ObjectiveSpec): void {
  const ai = actor.ai;
  if (!ai) return;
  // Snap static points onto legal free cells (they already are, but keeps data safe).
  const pts = spec.points.map((p) => engine.world.grid.snapToFree(p.x, p.z));
  ai.role = spec.role;
  ai.site = spec.site ?? null;
  ai.points = pts.length ? pts : [{ x: actor.x, z: actor.z }];
  ai.pointIndex = 0;
  ai.via = spec.via ?? null;
  ai.viaPassed = false;
  ai.path = [];
  ai.pathIndex = 0;
  ai.pathGoal = null;
  ai.repathTimer = 0;
  ai.waitTimer = 1.6 + Math.random() * 2.2;
  ai.stuckTimer = 0;
  ai.atPoint = false;
  ai.arrivedOnce = false;
  // cancel an unfinished plant/defuse if the objective changed
  if (actor.action !== 'none' && actor.actionByBot) {
    engine.cancelBotAction(actor);
  }
}

// ---------------------------------------------------------------------------
// Team-level planning
// ---------------------------------------------------------------------------
function tBots(engine: GameEngine): Actor[] {
  return engine.actors.filter((a) => a.team === 'T' && a.ai && !a.controlled);
}

function planTAttack(engine: GameEngine, site: SiteId, carrier: Actor | null): void {
  const bots = tBots(engine);
  const carrierIsBot = !!carrier && carrier.ai !== null && !carrier.controlled;
  const viaLong = T_ROUTES[site].viaLong;
  const viaB = T_ROUTES[site].viaB;
  const viaCat = T_ROUTES[site].viaCat;

  let escortIdx = 0;
  const longEscorts = site === 'A' ? (carrierIsBot ? 1 : 2) : 0;

  for (const bot of bots) {
    if (carrier && bot.id === carrier.id) {
      setObjective(engine, bot, {
        role: 'carrier',
        points: [PLANT_SPOTS[site]],
        via: site === 'A' ? viaLong : viaB,
        site,
      });
      continue;
    }
    if (site === 'A') {
      if (escortIdx < longEscorts) {
        const pts = T_ESCORT_SPOTS.A;
        const p = escortIdx === 0 ? pts[0] : pts[3];
        setObjective(engine, bot, { role: 'escort', points: [p], via: viaLong, site });
      } else {
        const ci = (escortIdx - longEscorts) % 2;
        const p = T_ESCORT_SPOTS.A[ci === 0 ? 1 : 2];
        setObjective(engine, bot, { role: 'escort', points: [p], via: viaCat, site });
      }
    } else {
      const p = T_ESCORT_SPOTS.B[escortIdx % T_ESCORT_SPOTS.B.length];
      setObjective(engine, bot, { role: 'escort', points: [p], via: viaB, site });
    }
    escortIdx++;
  }
}

export function planRoundStart(engine: GameEngine): void {
  const site = engine.tSite;
  const carrier = engine.actors.find((a) => a.team === 'T' && a.hasBomb) ?? null;
  engine.ctDefuserId = null;
  engine.bombChaserId = null;

  // ---- Terrorists ----
  planTAttack(engine, site, carrier);

  // ---- Counter-Terrorists ----
  let ctIdx = 0;
  for (const a of engine.actors) {
    if (a.team !== 'CT' || !a.ai || a.controlled) continue;
    const hold = CT_HOLDS[ctIdx % CT_HOLDS.length];
    setObjective(engine, a, { role: 'hold', points: hold.points, site: null });
    ctIdx++;
  }
}

export function planBombPlanted(engine: GameEngine): void {
  const site: SiteId = engine.bombSite ?? 'A';
  const bomb = engine.bombPos;
  engine.bombChaserId = null;

  // Terrorist guards take up crossfire positions around the site.
  let tIdx = 0;
  for (const a of engine.actors) {
    if (a.team !== 'T' || !a.ai || a.controlled) {
      if (a.team === 'T') tIdx++;
      continue;
    }
    const spots = T_GUARDS[site];
    const p = spots[tIdx % spots.length];
    setObjective(engine, a, { role: 'guard', points: [p], site });
    tIdx++;
  }

  // Closest CT bot (that is not human-controlled) becomes the defuser.
  const cts = engine.actors.filter((a) => a.team === 'CT' && a.alive && a.ai && !a.controlled);
  cts.sort((a, b) => dist2(a.x, a.z, bomb.x, bomb.z) - dist2(b.x, b.z, bomb.x, bomb.z));
  const defuser = cts[0] ?? null;
  engine.ctDefuserId = defuser ? defuser.id : null;
  const goal = engine.world.grid.nearestFreeCell(bomb.x, bomb.z);

  let gIdx = 0;
  for (const a of engine.actors) {
    if (a.team !== 'CT' || !a.ai || a.controlled) continue;
    if (defuser && a.id === defuser.id) {
      setObjective(engine, a, { role: 'defuse', points: [{ x: goal.x, z: goal.z }], site });
    } else {
      const spots = CT_POST_PLANT_GUARDS[site];
      setObjective(engine, a, { role: 'guard', points: [spots[gIdx % spots.length]], site });
      gIdx++;
    }
  }
}

export function planBombDropped(engine: GameEngine): void {
  if (engine.bombState !== 'dropped') return;
  const bomb = engine.bombPos;
  const ts = engine.actors.filter((a) => a.team === 'T' && a.alive && a.ai && !a.controlled);
  ts.sort((a, b) => dist2(a.x, a.z, bomb.x, bomb.z) - dist2(b.x, b.z, bomb.x, bomb.z));
  const chaser = ts[0] ?? null;
  engine.bombChaserId = chaser ? chaser.id : null;
  if (!chaser) return;
  const goal = engine.world.grid.nearestFreeCell(bomb.x, bomb.z);
  // Only reassign the chaser; other Ts keep escorts / guard positions.
  const ai = chaser.ai!;
  const via = ai.via; // unlikely relevant, clear for pickup
  void via;
  setObjective(engine, chaser, { role: 'pickup', points: [{ x: goal.x, z: goal.z }], site: engine.tSite });
}

export function planBombPickedUp(engine: GameEngine, picker: Actor): void {
  engine.bombChaserId = null;
  if (engine.phase !== 'live') return;
  planTAttack(engine, engine.tSite, picker);
}

// ---------------------------------------------------------------------------
// Perception
// ---------------------------------------------------------------------------
export function botEye(actor: Actor): [number, number, number] {
  return [actor.x, actor.y + 1.56, actor.z];
}

/** LOS check from a bot's eye to a target's chest or head. */
export function botHasLos(engine: GameEngine, actor: Actor, target: Actor): boolean {
  const eye = botEye(actor);
  const cols = engine.world.colliders;
  const chest: [number, number, number] = [target.x, target.y + 1.3, target.z];
  if (segmentClear(eye[0], eye[1], eye[2], chest[0], chest[1], chest[2], cols)) return true;
  const head: [number, number, number] = [target.x, target.y + 1.72, target.z];
  return segmentClear(eye[0], eye[1], eye[2], head[0], head[1], head[2], cols);
}

function chooseTarget(engine: GameEngine, actor: Actor, currentId: number | null): Actor | null {
  const eye = botEye(actor);
  const fx = -Math.sin(actor.yaw);
  const fz = -Math.cos(actor.yaw);
  let best: Actor | null = null;
  let bestScore = Infinity;
  for (const other of engine.actors) {
    if (!other.alive || other.team === actor.team) continue;
    const dx = other.x - actor.x;
    const dz = other.z - actor.z;
    const d = Math.hypot(dx, dz);
    if (d > VISION_RANGE) continue;
    if (d > 4.2) {
      const dot = (dx * fx + dz * fz) / Math.max(0.001, d);
      const ang = Math.acos(Math.max(-1, Math.min(1, dot)));
      if (ang > FOV_HALF && other.id !== currentId) continue;
    }
    if (!botHasLos(engine, actor, other)) continue;
    // prefer the current target slightly (avoids twitchy target swapping)
    const score = d - (other.id === currentId ? 3.5 : 0);
    if (score < bestScore) {
      bestScore = score;
      best = other;
    }
  }
  return best;
}

function pickWeapon(engine: GameEngine, actor: Actor) {
  const order: ('primary' | 'secondary' | 'melee')[] = ['primary', 'secondary', 'melee'];
  // if current gun is completely dry, fall back to the next available slot
  const cur = actor.loadout[actor.currentSlot];
  if (cur && !WEAPONS[cur.id].melee && cur.ammo <= 0 && cur.reserve <= 0) {
    for (const slot of order) {
      const w = actor.loadout[slot];
      if (!w) continue;
      if (WEAPONS[w.id].melee || w.ammo > 0 || w.reserve > 0) {
        actor.currentSlot = slot;
        break;
      }
    }
  }
  let st = actor.loadout[actor.currentSlot];
  if (!st) {
    const slot = actor.loadout.primary ? 'primary' : actor.loadout.secondary ? 'secondary' : 'melee';
    actor.currentSlot = slot;
    st = actor.loadout[slot]!;
  }
  return { state: st, def: WEAPONS[st.id] };
}

// ---------------------------------------------------------------------------
// Per-bot update
// ---------------------------------------------------------------------------
export function updateBot(actor: Actor, engine: GameEngine, dt: number): void {
  const ai = actor.ai;
  if (!ai || !actor.alive || actor.controlled || engine.phase === 'freeze' || engine.phase === 'menu') return;
  if (!['live', 'planted'].includes(engine.phase)) return;

  const now = engine.now;
  const cols = engine.world.colliders;

  // Committed actions (engine advances progress and completes them)
  if (actor.action !== 'none') {
    ai.strafeDir = 0;
    return;
  }

  const { state: ws, def } = pickWeapon(engine, actor);

  // Reload when dry. Bots reload during lulls or while strafing under fire.
  if (actor.reloadTimer <= 0) {
    if (!def.melee && ws.ammo <= 0) {
      if (ws.reserve > 0) engine.startReload(actor);
    }
  }

  // ---- perception --------------------------------------------------------
  ai.scanTimer -= dt;
  let target: Actor | null = ai.targetId !== null ? engine.getActor(ai.targetId) ?? null : null;
  if (target && !target.alive) target = null;
  if (ai.scanTimer <= 0) {
    ai.scanTimer = 0.11 + Math.random() * 0.05;
    const chosen = chooseTarget(engine, actor, ai.targetId);
    if (!chosen) {
      target = null;
      ai.targetId = null;
    } else {
      if (chosen.id !== ai.targetId) {
        ai.targetId = chosen.id;
        ai.targetSince = now;
        // CT bots are slightly crisper on the trigger to offset the attackers'
        // numbers advantage and keep AI-vs-AI matches competitive.
        const reactMul = actor.team === 'CT' ? 0.94 : 1.0;
        ai.reactionLeft = (def.bot.reactionMin + Math.random() * (def.bot.reactionMax - def.bot.reactionMin)) * reactMul;
        ai.burstLeft = 0;
        ai.burstPause = 0.05;
        ai.strafeTimer = 0.25 + Math.random() * 0.35;
      }
      target = chosen;
    }
  }

  // ---- combat ------------------------------------------------------------
  if (target && target.alive) {
    const dx = target.x - actor.x;
    const dz = target.z - actor.z;
    const visible = botHasLos(engine, actor, target);
    if (visible) {
      const desiredYaw = yawToDir(dx, dz);
      const turnRate = def.bot.turnRate * (actor.team === 'CT' ? 1.02 : 1.0) * (ai.reactionLeft > 0 ? 0.85 : 1);
      actor.yaw = turnToward(actor.yaw, desiredYaw, turnRate * dt);

      // strafe perpendicular to the line of fire to avoid being a static target
      ai.strafeTimer -= dt;
      if (ai.strafeTimer <= 0) {
        ai.strafeTimer = 0.4 + Math.random() * 0.7;
        const r = Math.random();
        if (def.kind === 'sniper') ai.strafeDir = r < 0.78 ? 0 : r < 0.9 ? -1 : 1;
        else if (def.kind === 'pistol') ai.strafeDir = r < 0.35 ? 0 : r < 0.68 ? -1 : 1;
        else ai.strafeDir = r < 0.48 ? 0 : r < 0.74 ? -1 : 1;
      }
      if (ai.strafeDir !== 0) {
        // world right vector for this yaw: (cos yaw, -sin yaw)
        const rx = Math.cos(actor.yaw) * ai.strafeDir;
        const rz = -Math.sin(actor.yaw) * ai.strafeDir;
        const step = BOT_SPEED * def.speedMult * 0.55 * dt;
        const res = engine.botMove(actor, rx, rz, step);
        if (res.hit) ai.strafeDir = -ai.strafeDir;
      }

      ai.reactionLeft -= dt;
      if (ai.burstPause > 0) ai.burstPause -= dt;
      const yawErr = Math.abs(angleDelta(desiredYaw, actor.yaw));
      const canShoot = actor.reloadTimer <= 0 && ws.ammo > 0 && actor.fireCooldown <= 0
        && ai.reactionLeft <= 0 && ai.burstPause <= 0 && yawErr < 0.24 && actor.switchTimer <= 0;
      if (canShoot) {
        const fired = engine.botShoot(actor);
        if (fired) {
          if (def.auto) {
            if (ai.burstLeft <= 0) {
              ai.burstLeft = Math.floor(def.bot.burstMin + Math.random() * (def.bot.burstMax - def.bot.burstMin + 1));
            }
            ai.burstLeft--;
            if (ai.burstLeft <= 0) {
              ai.burstPause = def.bot.burstPauseMin + Math.random() * (def.bot.burstPauseMax - def.bot.burstPauseMin);
            }
          } else {
            ai.burstPause = def.bot.burstPauseMin + Math.random() * (def.bot.burstPauseMax - def.bot.burstPauseMin);
          }
        }
      }
      // reset objective path progress marker; once the fight ends bots rebuild their route
      ai.atPoint = false;
      return;
    }
  }

  // ---- being shot from an unseen angle: snap around before resuming -------
  if (now - ai.alertedAt < 1.2 && now - ai.alertedAt >= 0) {
    const diff = angleDelta(ai.alertedYaw, actor.yaw);
    actor.yaw = turnToward(actor.yaw, ai.alertedYaw, 6.8 * dt);
    if (Math.abs(diff) > 0.22) {
      ai.atPoint = false;
      return;
    }
  }

  // ---- objective movement ------------------------------------------------
  if (ai.points.length === 0) {
    ai.points = [engine.world.grid.snapToFree(actor.x, actor.z)];
  }

  // Dynamic goals (bomb can be anywhere inside a free cell)
  if (ai.role === 'pickup' && engine.bombState === 'dropped') {
    const goal = engine.world.grid.nearestFreeCell(engine.bombPos.x, engine.bombPos.z);
    ai.points = [{ x: goal.x, z: goal.z }];
    ai.pointIndex = 0;
  } else if (ai.role === 'defuse' && engine.bombState === 'planted') {
    const goal = engine.world.grid.nearestFreeCell(engine.bombPos.x, engine.bombPos.z);
    ai.points = [{ x: goal.x, z: goal.z }];
    ai.pointIndex = 0;
  }

  const pt = ai.points[ai.pointIndex % ai.points.length];
  const dpt = dist2(actor.x, actor.z, pt.x, pt.z);

  // Interaction checks before pure path following
  if (ai.role === 'carrier' && actor.hasBomb && engine.phase === 'live' && engine.inBombsite(actor.x, actor.z)) {
    if (dpt < 1.8) {
      engine.startBotPlant(actor);
      return;
    }
  }
  if (ai.role === 'defuse' && engine.bombState === 'planted') {
    if (dist2(actor.x, actor.z, engine.bombPos.x, engine.bombPos.z) <= DEFUSE_RANGE - 0.05) {
      engine.startBotDefuse(actor);
      return;
    }
  }
  if (ai.role === 'pickup' && engine.bombState === 'dropped') {
    if (dist2(actor.x, actor.z, engine.bombPos.x, engine.bombPos.z) <= 1.35) {
      return; // engine picks it up automatically
    }
  }

  // Via waypoint bookkeeping
  if (ai.via && !ai.viaPassed) {
    if (dist2(actor.x, actor.z, ai.via.x, ai.via.z) < 1.8) ai.viaPassed = true;
  }

  // (Re)compute path periodically or when the goal moved
  ai.repathTimer -= dt;
  const goalMoved = !ai.pathGoal || dist2(pt.x, pt.z, ai.pathGoal.x, ai.pathGoal.z) > 0.6;
  if (goalMoved || ai.repathTimer <= 0 || ai.pathIndex >= ai.path.length + 1) {
    const via = ai.via && !ai.viaPassed ? ai.via : null;
    ai.path = findPath(engine, actor, pt, via);
    ai.pathIndex = 0;
    ai.pathGoal = { x: pt.x, z: pt.z };
    ai.repathTimer = 1.6 + Math.random() * 1.0;
  }

  // consume reached waypoints
  while (ai.pathIndex < ai.path.length && dist2(actor.x, actor.z, ai.path[ai.pathIndex].x, ai.path[ai.pathIndex].z) < 0.44) {
    ai.pathIndex++;
  }

  let arrived = ai.pathIndex >= ai.path.length;
  let steer: Vec2 | null = null;

  if (!arrived) {
    steer = ai.path[ai.pathIndex];
  } else if (dpt > 0.58) {
    // path ended at the goal cell centre but the true point is slightly further
    steer = pt;
    arrived = false;
  }

  if (!arrived && steer) {
    ai.atPoint = false;
    const dx = steer.x - actor.x;
    const dz = steer.z - actor.z;
    const d = Math.hypot(dx, dz);
    if (d > 1e-4) {
      const nx = dx / d;
      const nz = dz / d;
      const desiredYaw = yawToDir(nx, nz);
      actor.yaw = turnToward(actor.yaw, desiredYaw, 7.5 * dt);
      const reloadSlow = actor.reloadTimer > 0 ? 0.86 : 1;
      const step = BOT_SPEED * def.speedMult * reloadSlow * dt;
      const res = engine.botMove(actor, nx, nz, step);
      if (res.hit || res.moved < step * 0.25) {
        ai.stuckTimer += dt;
        if (ai.stuckTimer > 0.6) {
          ai.stuckTimer = 0;
          ai.path = [];
          ai.pathGoal = null;
          ai.repathTimer = 0;
          // after repeated trouble, stop forcing the lane waypoint
          if (Math.random() < 0.35) ai.viaPassed = true;
        }
      } else {
        ai.stuckTimer = Math.max(0, ai.stuckTimer - dt * 0.5);
      }
    }
    return;
  }

  // ---- arrived: look around / hold / patrol ------------------------------
  ai.atPoint = true;
  const recentlyHit = now - ai.alertedAt < 2.4;
  if (recentlyHit) {
    actor.yaw = turnToward(actor.yaw, ai.alertedYaw, 5 * dt);
  } else {
    actor.yaw += Math.sin(now * 0.85 + ai.lookSeed) * 0.6 * dt;
  }

  const canPatrol = ai.points.length > 1 && ai.role !== 'carrier' && ai.role !== 'pickup' && ai.role !== 'defuse';
  if (canPatrol) {
    ai.waitTimer -= dt;
    if (ai.waitTimer <= 0) {
      ai.waitTimer = 2.4 + Math.random() * 2.8;
      ai.pointIndex = (ai.pointIndex + 1) % ai.points.length;
      ai.atPoint = false;
      ai.path = [];
      ai.pathIndex = 0;
      ai.pathGoal = null;
      ai.repathTimer = 0;
    }
  }
}

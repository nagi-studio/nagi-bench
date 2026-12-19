import { DUST2_MAP, getBombSiteAt } from './mapData';
import { findNavPath } from './navigation';
import { EYE_HEIGHT_STAND, hasLineOfSight } from './physics';
import { BombState, CombatantState, Vec3 } from './types';

export interface BotMemory {
  path: Vec3[];
  pathTargetKey: string;
  repathTimer: number;
  targetEnemyId: string | null;
  reactionTimer: number;
  lastEnemyPos: Vec3 | null;
  strafeDir: number;
  strafeTimer: number;
  stuckCheckPos: Vec3;
  stuckTimer: number;
  unstickTimer: number;
  unstickDir: Vec3;
  holdPos: Vec3;
  entryPos: Vec3 | null;
  entryReached: boolean;
  skill: number; // 0.45..0.9
  preferredSite: 'A' | 'B';
  roleIndex: number;
  burstTimer: number;
  pauseTimer: number;
  lookSweepPhase: number;
}

export interface BotCommand {
  moveDirX: number; // world X desired dir (-1..1)
  moveDirZ: number; // world Z desired dir (-1..1)
  targetYaw: number;
  targetPitch: number;
  fire: boolean;
  reload: boolean;
  wantSlot?: 1 | 2 | 3 | 4;
  crouch: boolean;
  usePlantOrDefuse: boolean;
  scopeDesired?: boolean;
}

export function createBotMemory(roleIndex: number, roundTargetSite: 'A' | 'B'): BotMemory {
  return {
    path: [],
    pathTargetKey: '',
    repathTimer: Math.random() * 0.4,
    targetEnemyId: null,
    reactionTimer: 0,
    lastEnemyPos: null,
    strafeDir: Math.random() > 0.5 ? 1 : -1,
    strafeTimer: 1 + Math.random() * 1.5,
    stuckCheckPos: { x: 0, y: 0, z: 0 },
    stuckTimer: 0,
    unstickTimer: 0,
    unstickDir: { x: 1, y: 0, z: 0 },
    holdPos: pickInitialHoldPos('CT', roleIndex, roundTargetSite),
    entryPos: null,
    entryReached: false,
    skill: 0.48 + Math.random() * 0.36,
    preferredSite: roundTargetSite,
    roleIndex,
    burstTimer: 0,
    pauseTimer: 0,
    lookSweepPhase: Math.random() * Math.PI * 2,
  };
}

export function pickInitialEntryPos(team: 'T' | 'CT', roleIndex: number, roundTargetSite: 'A' | 'B'): Vec3 | null {
  if (team === 'CT') return null;
  const wp = DUST2_MAP.waypoints;
  if (roundTargetSite === 'A') {
    // Organic Dust2 A-split: Long Doors push + Catwalk/Short A push!
    const entries: Vec3[] = [wp.long_doors, wp.long_doors, wp.catwalk_base, wp.long_doors, wp.catwalk];
    return { ...entries[roleIndex % entries.length] };
  }
  // Organic Dust2 B-split: Upper B Tunnels rush + Lower Tunnels lurk!
  const entries: Vec3[] = [wp.outside_tunnels, wp.upper_tunnels, wp.lower_tunnels, wp.outside_tunnels, wp.upper_tunnels];
  return { ...entries[roleIndex % entries.length] };
}

export function pickInitialHoldPos(team: 'T' | 'CT', roleIndex: number, roundTargetSite: 'A' | 'B'): Vec3 {
  const wp = DUST2_MAP.waypoints;
  if (team === 'CT') {
    const spots: Vec3[] = [
      wp.a_site,        // 0: A Site anchor
      wp.a_ramp,        // 1: A Long watch
      wp.ct_mid,        // 2: Mid Doors watch
      wp.b_site,        // 3: B Site anchor
      wp.b_plat,        // 4: B Plat / Tunnels watch
    ];
    return { ...spots[roleIndex % spots.length] };
  }
  // T execute routes toward target site with natural split flanking!
  if (roundTargetSite === 'A') {
    const spots: Vec3[] = [wp.a_plant, wp.a_long, wp.short_a, wp.a_site, wp.catwalk];
    return { ...spots[roleIndex % spots.length] };
  }
  const spots: Vec3[] = [wp.b_plant, wp.b_site, wp.upper_tunnels, wp.b_plat, wp.lower_tunnels];
  return { ...spots[roleIndex % spots.length] };
}

function wrapAngleDiff(target: number, current: number): number {
  let d = target - current;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function eyePos(actor: CombatantState): Vec3 {
  return {
    x: actor.pos.x,
    y: actor.pos.y + EYE_HEIGHT_STAND - actor.crouchAmount * 0.48,
    z: actor.pos.z,
  };
}

function chestPos(actor: CombatantState): Vec3 {
  return {
    x: actor.pos.x,
    y: actor.pos.y + 1.24 - actor.crouchAmount * 0.36,
    z: actor.pos.z,
  };
}

function headPos(actor: CombatantState): Vec3 {
  return {
    x: actor.pos.x,
    y: actor.pos.y + 1.62 - actor.crouchAmount * 0.42,
    z: actor.pos.z,
  };
}

export function updateBotAI(
  bot: CombatantState,
  mem: BotMemory,
  allActors: CombatantState[],
  bomb: BombState,
  dt: number,
  timeSec: number,
  roundTargetSite: 'A' | 'B',
  isClosestCTToBomb: boolean
): BotCommand {
  const cmd: BotCommand = {
    moveDirX: 0,
    moveDirZ: 0,
    targetYaw: bot.yaw,
    targetPitch: 0,
    fire: false,
    reload: false,
    crouch: false,
    usePlantOrDefuse: false,
  };

  // Pick best weapon slot (primary if available, else pistol)
  const activeInst = bot.slots[bot.activeSlot];
  if (bot.slots[1] && (bot.slots[1].ammoInMag > 0 || bot.slots[1].reserveAmmo > 0)) {
    if (bot.activeSlot !== 1) cmd.wantSlot = 1;
  } else if (bot.slots[2] && bot.activeSlot !== 2) {
    cmd.wantSlot = 2;
  }

  // Reload if mag empty
  if (activeInst && activeInst.ammoInMag === 0 && activeInst.reserveAmmo > 0 && !bot.reloading) {
    cmd.reload = true;
  }

  // ===== 1. VISION / ENEMY DETECTION (LOS RAYCAST!) =====
  const myEye = eyePos(bot);
  let bestEnemy: CombatantState | null = null;
  let bestDist = Infinity;

  for (const other of allActors) {
    if (!other.isAlive || other.team === bot.team) continue;
    const dx = other.pos.x - bot.pos.x;
    const dz = other.pos.z - bot.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 68) continue;

    // FOV check (~125 deg cone unless enemy very close or already engaged)
    const angleToEnemy = Math.atan2(-dx, -dz);
    const angleDiff = Math.abs(wrapAngleDiff(angleToEnemy, bot.yaw));
    const alreadyTarget = mem.targetEnemyId === other.id;
    if (!alreadyTarget && dist > 9 && angleDiff > 1.25) continue;

    // Actual wall & Mid Door occlusion check!
    const canSeeChest = hasLineOfSight(myEye, chestPos(other));
    const canSeeHead = !canSeeChest && hasLineOfSight(myEye, headPos(other));
    if (!canSeeChest && !canSeeHead) continue;

    // Mark enemy spotted for minimap sharing!
    other.spottedUntil = Math.max(other.spottedUntil, timeSec + 2.2);
    other.lastSeenPos = { x: other.pos.x, y: other.pos.y, z: other.pos.z };

    if (dist < bestDist) {
      bestDist = dist;
      bestEnemy = other;
    }
  }

  if (bestEnemy) {
    if (mem.targetEnemyId !== bestEnemy.id) {
      mem.targetEnemyId = bestEnemy.id;
      mem.reactionTimer = 0.24 + (1 - mem.skill) * 0.28; // realistic human reaction delay!
    }
    mem.lastEnemyPos = { ...bestEnemy.pos };
  } else {
    mem.targetEnemyId = null;
  }

  // ===== 2. TACTICAL OBJECTIVE (C4 PLANT / RETRIEVE / DEFUSE / HOLD) =====
  let goal: Vec3 = mem.holdPos;
  let goalKey = `hold_${mem.roleIndex}`;
  let wantPlantHere = false;
  let wantDefuseHere = false;
  let holdPosition = false;

  const isCarrier = bomb.status === 'carried' && bomb.carrierId === bot.id;

  if (bomb.status === 'planted') {
    if (bot.team === 'CT') {
      goal = { x: bomb.x, y: bomb.y, z: bomb.z };
      goalKey = 'planted_bomb';
      const distBomb = Math.hypot(bomb.x - bot.pos.x, bomb.z - bot.pos.z);
      if (distBomb < 2.0 && isClosestCTToBomb && (!bestEnemy || distBomb < 1.8 && bestDist > 12)) {
        wantDefuseHere = true;
        holdPosition = true;
      } else if (distBomb < 5.5 && !isClosestCTToBomb) {
        holdPosition = true; // guard defuser!
      }
    } else {
      // T defends planted bomb!
      const distBomb = Math.hypot(bomb.x - bot.pos.x, bomb.z - bot.pos.z);
      goal = { x: bomb.x, y: bomb.y, z: bomb.z };
      goalKey = 'defend_plant';
      if (distBomb < 8.5) holdPosition = true;
    }
  } else if (bot.team === 'T') {
    if (bomb.status === 'dropped') {
      goal = { x: bomb.x, y: bomb.y, z: bomb.z };
      goalKey = 'dropped_bomb';
    } else if (isCarrier) {
      if (mem.entryPos && !mem.entryReached) {
        if (Math.hypot(mem.entryPos.x - bot.pos.x, mem.entryPos.z - bot.pos.z) < 2.8) {
          mem.entryReached = true;
        } else {
          goal = mem.entryPos;
          goalKey = `entry_${roundTargetSite}_${mem.roleIndex}`;
        }
      }
      if (!mem.entryPos || mem.entryReached) {
        const siteCenter = roundTargetSite === 'A' ? DUST2_MAP.waypoints.a_plant : DUST2_MAP.waypoints.b_plant;
        goal = siteCenter;
        goalKey = `plant_${roundTargetSite}`;
        const siteNow = getBombSiteAt(bot.pos.x, bot.pos.y, bot.pos.z);
        if (siteNow === roundTargetSite && !bestEnemy) {
          wantPlantHere = true;
          holdPosition = true;
        } else if (siteNow && !bestEnemy) {
          wantPlantHere = true;
          holdPosition = true;
        }
      }
    } else {
      // Escort carrier through assigned split lane (A Long / Catwalk / Upper B / Lower B)
      if (mem.entryPos && !mem.entryReached) {
        if (Math.hypot(mem.entryPos.x - bot.pos.x, mem.entryPos.z - bot.pos.z) < 2.8) {
          mem.entryReached = true;
        } else {
          goal = mem.entryPos;
          goalKey = `entry_${roundTargetSite}_${mem.roleIndex}`;
        }
      } else {
        goal = mem.holdPos;
        goalKey = `t_exec_${roundTargetSite}_${mem.roleIndex}`;
        const distGoal = Math.hypot(goal.x - bot.pos.x, goal.z - bot.pos.z);
        if (distGoal < 3.5) holdPosition = true;
      }
    }
  } else {
    // CT default defense/patrol around assigned site
    if (mem.lastEnemyPos && timeSec % 10 > 7) {
      goal = mem.lastEnemyPos;
      goalKey = `investigate_${mem.roleIndex}`;
    } else {
      const distGoal = Math.hypot(goal.x - bot.pos.x, goal.z - bot.pos.z);
      if (distGoal < 2.2) holdPosition = true;
    }
  }

  // ===== 3. A* PATHFINDING & ANTI-STUCK =====
  if (!holdPosition && !wantPlantHere && !wantDefuseHere) {
    mem.repathTimer -= dt;
    if (mem.repathTimer <= 0 || mem.pathTargetKey !== goalKey || mem.path.length === 0) {
      mem.path = findNavPath(bot.pos, goal);
      mem.pathTargetKey = goalKey;
      mem.repathTimer = 0.85 + Math.random() * 0.55;
    }

    // Pop reached waypoints
    while (mem.path.length > 0) {
      const next = mem.path[0];
      if (Math.hypot(next.x - bot.pos.x, next.z - bot.pos.z) < 1.15) {
        mem.path.shift();
      } else {
        break;
      }
    }

    if (mem.path.length > 0) {
      const wp = mem.path[0];
      const dx = wp.x - bot.pos.x;
      const dz = wp.z - bot.pos.z;
      const len = Math.hypot(dx, dz) || 1;
      cmd.moveDirX = dx / len;
      cmd.moveDirZ = dz / len;
    }

    // Anti-stuck watchdog
    mem.stuckTimer += dt;
    if (mem.stuckTimer >= 0.75) {
      const moved = Math.hypot(bot.pos.x - mem.stuckCheckPos.x, bot.pos.z - mem.stuckCheckPos.z);
      mem.stuckCheckPos = { ...bot.pos };
      mem.stuckTimer = 0;
      if (moved < 0.4 && Math.hypot(cmd.moveDirX, cmd.moveDirZ) > 0.2) {
        // Nudge laterally & force repath
        const side = Math.random() > 0.5 ? 1 : -1;
        mem.unstickDir = { x: -cmd.moveDirZ * side, y: 0, z: cmd.moveDirX * side };
        mem.unstickTimer = 0.45;
        mem.repathTimer = 0;
      }
    }
    if (mem.unstickTimer > 0) {
      mem.unstickTimer -= dt;
      cmd.moveDirX = cmd.moveDirX * 0.35 + mem.unstickDir.x * 0.85;
      cmd.moveDirZ = cmd.moveDirZ * 0.35 + mem.unstickDir.z * 0.85;
    }
  }

  // ===== 4. SEPARATION STEERING (prevent teammates clumping in doorways!) =====
  let sepX = 0;
  let sepZ = 0;
  for (const other of allActors) {
    if (!other.isAlive || other.id === bot.id) continue;
    const dx = bot.pos.x - other.pos.x;
    const dz = bot.pos.z - other.pos.z;
    const d = Math.hypot(dx, dz);
    if (d > 0.01 && d < 1.35) {
      const push = (1.35 - d) / 1.35;
      sepX += (dx / d) * push * 0.75;
      sepZ += (dz / d) * push * 0.75;
    }
  }
  cmd.moveDirX += sepX;
  cmd.moveDirZ += sepZ;

  // Normalize movement vector
  const mLen = Math.hypot(cmd.moveDirX, cmd.moveDirZ);
  if (mLen > 1) {
    cmd.moveDirX /= mLen;
    cmd.moveDirZ /= mLen;
  }

  // ===== 5. COMBAT AIM, STRAFING & BURST FIRE =====
  if (wantPlantHere || wantDefuseHere) {
    cmd.usePlantOrDefuse = true;
    cmd.moveDirX = 0;
    cmd.moveDirZ = 0;
    cmd.crouch = true;
    if (bomb.status === 'planted') {
      cmd.targetYaw = Math.atan2(-(bomb.x - bot.pos.x), -(bomb.z - bot.pos.z));
      cmd.targetPitch = -0.55;
    }
    return cmd;
  }

  if (bestEnemy) {
    const aimPoint = mem.skill > 0.76 && Math.random() < 0.35 ? headPos(bestEnemy) : chestPos(bestEnemy);
    const dx = aimPoint.x - myEye.x;
    const dy = aimPoint.y - myEye.y;
    const dz = aimPoint.z - myEye.z;
    const horiz = Math.hypot(dx, dz) || 1;

    // Slight realistic aim jitter scaled by inverse skill
    const jitter = (1 - mem.skill) * 0.055;
    cmd.targetYaw = Math.atan2(-dx, -dz) + Math.sin(timeSec * 4.3 + mem.roleIndex) * jitter;
    cmd.targetPitch = Math.atan2(dy, horiz) + Math.cos(timeSec * 3.7 + mem.roleIndex) * jitter * 0.6;

    // Tactical combat strafe
    mem.strafeTimer -= dt;
    if (mem.strafeTimer <= 0) {
      mem.strafeDir *= -1;
      mem.strafeTimer = 0.55 + Math.random() * 0.75;
    }
    const rightX = Math.cos(cmd.targetYaw);
    const rightZ = -Math.sin(cmd.targetYaw);
    if (bestDist < 16) {
      cmd.moveDirX = rightX * mem.strafeDir * 0.75;
      cmd.moveDirZ = rightZ * mem.strafeDir * 0.75;
    } else {
      // Stop slightly at long range for better accuracy
      cmd.moveDirX *= 0.25;
      cmd.moveDirZ *= 0.25;
      cmd.crouch = bestDist > 24 && mem.skill > 0.65;
    }

    if (bot.slots[1]?.defId === 'awp' && bestDist > 12) {
      cmd.scopeDesired = true;
    }

    // Fire after reaction delay & with realistic burst/pause cadence
    mem.reactionTimer -= dt;
    if (mem.reactionTimer <= 0) {
      const aimErr = Math.abs(wrapAngleDiff(cmd.targetYaw, bot.yaw));
      if (aimErr < 0.24) {
        if (mem.pauseTimer > 0) {
          mem.pauseTimer -= dt;
        } else {
          cmd.fire = true;
          mem.burstTimer += dt;
          if (mem.burstTimer > 0.38 + mem.skill * 0.25) {
            mem.burstTimer = 0;
            mem.pauseTimer = 0.22 + (1 - mem.skill) * 0.22;
          }
        }
      }
    }
  } else {
    // Look smoothly along walking direction, or scan angles when holding a site
    if (Math.hypot(cmd.moveDirX, cmd.moveDirZ) > 0.25) {
      cmd.targetYaw = Math.atan2(-cmd.moveDirX, -cmd.moveDirZ);
      cmd.targetPitch = 0;
    } else {
      mem.lookSweepPhase += dt * 0.75;
      cmd.targetYaw = bot.yaw + Math.sin(mem.lookSweepPhase) * 0.015;
      cmd.targetPitch = 0;
    }
  }

  return cmd;
}

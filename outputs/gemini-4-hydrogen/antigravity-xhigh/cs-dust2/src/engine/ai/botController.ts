import { PHYSICS, ROUND_CONFIG } from '../constants';
import { Dust2NavGraph } from '../map/dust2Nav';
import type { ActorState, C4Data, NavNode, PlantZone, Vec3 } from '../../types/game';
import {
  clamp,
  dirToLookAngles,
  dist2D,
  dist3D,
  lerp,
  lerpAngle,
  normalizeAngle,
  randomRange,
} from '../math';
import type { WorldPhysics, MoveInput } from '../physics/worldPhysics';
import { WEAPONS } from '../weapons';

export interface BotActionOutput {
  move: MoveInput;
  fire: boolean;
  reload: boolean;
  wantPlant: boolean;
  wantDefuse: boolean;
  switchSlot: 'primary' | 'secondary' | 'melee' | 'c4' | null;
  wantScope: number; // 0 or 1
}

export class BotController {
  private readonly nav: Dust2NavGraph;
  private readonly physics: WorldPhysics;
  private roundTargetSite: 'A' | 'B' = 'A';

  constructor(nav: Dust2NavGraph, physics: WorldPhysics) {
    this.nav = nav;
    this.physics = physics;
  }

  public assignRoundRoles(actors: ActorState[], roundNumber: number): void {
    // Pick coordinated T attack site for this round
    this.roundTargetSite = (roundNumber + Math.floor(Math.random() * 2)) % 2 === 0 ? 'A' : 'B';

    const ctHoldNodes = [
      'a_site_goose',
      'long_a_mid',
      'ct_mid_center',
      'b_site_plat',
      'b_site_car',
    ];
    const tAEntryNodes = ['a_site_plant', 'a_site_goose', 'a_ramp_top', 'a_short_exit', 'a_site_sw'];
    const tBEntryNodes = ['b_site_plant', 'b_site_plat', 'b_site_north', 'b_site_car', 'b_doors_inside'];

    let ctIdx = 0;
    let tIdx = 0;

    for (const a of actors) {
      a.bot.targetEnemyId = null;
      a.bot.lastEnemySeenPos = null;
      a.bot.lastEnemySeenAt = -10;
      a.bot.reactionReadyAt = 0;
      a.bot.burstCounter = 0;
      a.bot.burstCooldownUntil = 0;
      a.bot.strafeDir = Math.random() < 0.5 ? -1 : 1;
      a.bot.strafeTimer = 0.8 + Math.random() * 0.7;
      a.bot.stuckTimer = 0;
      a.bot.lastProgressPos = { ...a.position };
      a.bot.repathAt = 0;
      a.bot.noiseOffset = Math.random() * 100 + 1;

      if (a.team === 'CT') {
        const node = ctHoldNodes[ctIdx % ctHoldNodes.length];
        ctIdx++;
        a.bot.intent = 'HOLD';
        a.bot.targetSite = node.startsWith('b_') ? 'B' : 'A';
        a.bot.assignedNodeId = node;
      } else {
        const list = this.roundTargetSite === 'A' ? tAEntryNodes : tBEntryNodes;
        const node = list[tIdx % list.length];
        tIdx++;
        a.bot.intent = 'PUSH_SITE';
        a.bot.targetSite = this.roundTargetSite;
        a.bot.assignedNodeId = a.hasC4
          ? this.roundTargetSite === 'A'
            ? 'a_site_plant'
            : 'b_site_plant'
          : node;
      }

      a.bot.path = [];
      a.bot.pathIndex = 0;
    }
  }

  public updateBot(
    bot: ActorState,
    allActors: ActorState[],
    c4: C4Data,
    plantZones: PlantZone[],
    timeNow: number,
    dt: number,
    isFreeze: boolean
  ): BotActionOutput {
    const idleMove: MoveInput = { wishX: 0, wishZ: 0, maxSpeed: 0, jump: false, crouch: false };
    if (!bot.alive || isFreeze) {
      return {
        move: idleMove,
        fire: false,
        reload: false,
        wantPlant: false,
        wantDefuse: false,
        switchSlot: null,
        wantScope: 0,
      };
    }

    // 1. Choose optimal weapon slot
    const switchSlot = this.chooseWeaponSlot(bot);

    // 2. Perception: scan visible enemies
    const enemy = this.updatePerception(bot, allActors, timeNow);

    // 3. Determine Tactical Intent
    this.updateIntent(bot, allActors, c4, plantZones, timeNow);

    const activeSpec =
      bot.activeSlot === 'c4'
        ? WEAPONS[bot.inventory.secondary?.weaponId ?? 'glock']
        : WEAPONS[bot.inventory[bot.activeSlot]?.weaponId ?? 'knife'];
    const activeRuntime =
      bot.activeSlot === 'c4' ? null : bot.inventory[bot.activeSlot];

    // Need reload?
    const needReload =
      activeRuntime !== null &&
      !activeSpec.isMelee &&
      activeRuntime.ammoInMag === 0 &&
      activeRuntime.ammoReserve > 0;

    const lowMagSafeReload =
      activeRuntime !== null &&
      !activeSpec.isMelee &&
      !enemy &&
      activeRuntime.ammoInMag <= Math.floor(activeSpec.magSize * 0.25) &&
      activeRuntime.ammoReserve > 0;

    // 4. Special C4 Interactions (Planting / Defusing)
    if (bot.bot.intent === 'PLANT_C4' && bot.hasC4 && c4.state !== 'planted') {
      const zone = this.physics.getPlantZoneAt(bot.position);
      if (zone) {
        // Face slightly down/away from entrance while planting
        bot.pitch = lerp(bot.pitch, -0.25, 0.15);
        return {
          move: idleMove,
          fire: false,
          reload: false,
          wantPlant: true,
          wantDefuse: false,
          switchSlot: bot.activeSlot !== 'c4' ? 'c4' : null,
          wantScope: 0,
        };
      }
    }

    if (bot.bot.intent === 'DEFUSE_C4' && c4.state === 'planted') {
      const distToBomb = dist3D(bot.position, c4.position);
      if (distToBomb <= ROUND_CONFIG.C4_INTERACT_RADIUS - 0.15) {
        const ang = dirToLookAngles(
          c4.position.x - bot.position.x,
          c4.position.y - (bot.position.y + PHYSICS.STAND_EYE_HEIGHT),
          c4.position.z - bot.position.z
        );
        bot.yaw = lerpAngle(bot.yaw, ang.yaw, 0.2);
        bot.pitch = lerp(bot.pitch, clamp(ang.pitch, -1.1, 0.8), 0.2);
        return {
          move: idleMove,
          fire: false,
          reload: false,
          wantPlant: false,
          wantDefuse: true,
          switchSlot: bot.activeSlot === 'c4' ? 'secondary' : null,
          wantScope: 0,
        };
      }
    }

    // 5. Pathfinding & Movement Steering
    const goalPos = this.getGoalPosition(bot, c4, plantZones, timeNow);
    const stopDist =
      bot.bot.intent === 'ENGAGE' && enemy
        ? activeSpec.isMelee
          ? 1.4
          : 7.5
        : bot.bot.intent === 'HOLD' || bot.bot.intent === 'GUARD_C4'
          ? 1.1
          : 0.9;

    const move = this.computeSteering(bot, goalPos, stopDist, enemy !== null, activeSpec.moveSpeedMult, timeNow, dt);

    // 6. Aim & Firing Logic
    let fire = false;
    let wantScope = 0;

    if (enemy) {
      const targetHeight = enemy.crouching ? 0.92 : 1.38;
      const aimX = enemy.position.x;
      const aimY = enemy.position.y + targetHeight;
      const aimZ = enemy.position.z;
      const eyeY = bot.position.y + (bot.crouching ? PHYSICS.CROUCH_EYE_HEIGHT : PHYSICS.STAND_EYE_HEIGHT);

      const { yaw: targetYaw, pitch: targetPitch } = dirToLookAngles(
        aimX - bot.position.x,
        aimY - eyeY,
        aimZ - bot.position.z
      );

      const turnSpeed = clamp(dt * 8.5, 0, 1);
      bot.yaw = lerpAngle(bot.yaw, targetYaw, turnSpeed);
      bot.pitch = lerp(bot.pitch, clamp(targetPitch, -1.2, 1.2), turnSpeed);

      const yawErr = Math.abs(normalizeAngle(targetYaw - bot.yaw));
      const pitchErr = Math.abs(targetPitch - bot.pitch);
      const dist = dist3D(bot.position, enemy.position);

      if (activeSpec.id === 'awp' && dist > 10) {
        wantScope = 1;
      }

      if (
        timeNow >= bot.bot.reactionReadyAt &&
        timeNow >= bot.reloadingUntil &&
        yawErr < 0.22 &&
        pitchErr < 0.22 &&
        (!activeSpec.isMelee || dist <= activeSpec.range + 0.35)
      ) {
        // Burst cadence for rifles so bots feel tactical and fair
        if (timeNow >= bot.bot.burstCooldownUntil) {
          fire = true;
          bot.bot.burstCounter++;
          const maxBurst = activeSpec.isAutomatic ? 4 : 1;
          if (bot.bot.burstCounter >= maxBurst) {
            bot.bot.burstCounter = 0;
            bot.bot.burstCooldownUntil =
              timeNow + (activeSpec.isAutomatic ? randomRange(0.2, 0.38) : randomRange(0.08, 0.18));
          }
        }
      }
    } else if (bot.bot.lastEnemySeenPos && timeNow - bot.bot.lastEnemySeenAt < 3.0) {
      // Track last known enemy angle
      const eyeY = bot.position.y + PHYSICS.STAND_EYE_HEIGHT;
      const { yaw: lookYaw, pitch: lookPitch } = dirToLookAngles(
        bot.bot.lastEnemySeenPos.x - bot.position.x,
        bot.bot.lastEnemySeenPos.y + 1.3 - eyeY,
        bot.bot.lastEnemySeenPos.z - bot.position.z
      );
      bot.yaw = lerpAngle(bot.yaw, lookYaw, clamp(dt * 5.0, 0, 1));
      bot.pitch = lerp(bot.pitch, clamp(lookPitch, -0.8, 0.8), clamp(dt * 5.0, 0, 1));
    } else {
      // Look along movement direction or watch choke angle when holding
      const speed = Math.hypot(move.wishX, move.wishZ);
      if (speed > 0.1) {
        const moveYaw = Math.atan2(-move.wishX, -move.wishZ);
        bot.yaw = lerpAngle(bot.yaw, moveYaw, clamp(dt * 6.5, 0, 1));
        bot.pitch = lerp(bot.pitch, 0, clamp(dt * 5.0, 0, 1));
      } else {
        const watchPos = this.getWatchFocusForHold(bot);
        const { yaw: wYaw } = dirToLookAngles(
          watchPos.x - bot.position.x,
          0,
          watchPos.z - bot.position.z
        );
        bot.yaw = lerpAngle(bot.yaw, wYaw, clamp(dt * 3.5, 0, 1));
        bot.pitch = lerp(bot.pitch, 0, clamp(dt * 4.0, 0, 1));
      }
    }

    return {
      move,
      fire,
      reload: needReload || lowMagSafeReload,
      wantPlant: false,
      wantDefuse: false,
      switchSlot,
      wantScope,
    };
  }

  private chooseWeaponSlot(bot: ActorState): 'primary' | 'secondary' | 'melee' | null {
    const p = bot.inventory.primary;
    const s = bot.inventory.secondary;
    if (p && (p.ammoInMag > 0 || p.ammoReserve > 0)) {
      return bot.activeSlot !== 'primary' ? 'primary' : null;
    }
    if (s && (s.ammoInMag > 0 || s.ammoReserve > 0)) {
      return bot.activeSlot !== 'secondary' ? 'secondary' : null;
    }
    return bot.activeSlot !== 'melee' ? 'melee' : null;
  }

  private updatePerception(bot: ActorState, allActors: ActorState[], timeNow: number): ActorState | null {
    const eyePos: Vec3 = {
      x: bot.position.x,
      y: bot.position.y + (bot.crouching ? PHYSICS.CROUCH_EYE_HEIGHT : PHYSICS.STAND_EYE_HEIGHT),
      z: bot.position.z,
    };
    const fwdX = -Math.sin(bot.yaw);
    const fwdZ = -Math.cos(bot.yaw);

    let bestEnemy: ActorState | null = null;
    let bestScore = Infinity;

    for (const other of allActors) {
      if (!other.alive || other.team === bot.team) continue;

      const dx = other.position.x - bot.position.x;
      const dz = other.position.z - bot.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 78) continue;

      const dirX = dist > 0.01 ? dx / dist : fwdX;
      const dirZ = dist > 0.01 ? dz / dist : fwdZ;
      const dot = fwdX * dirX + fwdZ * dirZ;

      // 135 deg FOV or close awareness within 6m or recently firing nearby
      const recentlyShot = timeNow < other.muzzleFlashUntil + 0.5 && dist < 30;
      if (dot < 0.32 && dist > 6.0 && !recentlyShot) continue;

      const targetChest: Vec3 = {
        x: other.position.x,
        y: other.position.y + (other.crouching ? 0.85 : 1.25),
        z: other.position.z,
      };
      const targetHead: Vec3 = {
        x: other.position.x,
        y: other.position.y + (other.crouching ? 1.05 : 1.54),
        z: other.position.z,
      };

      const seesChest = this.physics.hasLineOfSight(eyePos, targetChest);
      const seesHead = seesChest || this.physics.hasLineOfSight(eyePos, targetHead);

      if (seesHead) {
        other.spottedByEnemyUntil = Math.max(other.spottedByEnemyUntil, timeNow + 0.45);
        const score = dist + (other.id === bot.bot.targetEnemyId ? -4 : 0);
        if (score < bestScore) {
          bestScore = score;
          bestEnemy = other;
        }
      }
    }

    if (bestEnemy) {
      if (bot.bot.targetEnemyId !== bestEnemy.id) {
        bot.bot.targetEnemyId = bestEnemy.id;
        bot.bot.reactionReadyAt = timeNow + randomRange(0.22, 0.38);
      }
      bot.bot.lastEnemySeenPos = { ...bestEnemy.position };
      bot.bot.lastEnemySeenAt = timeNow;
    } else if (timeNow - bot.bot.lastEnemySeenAt > 1.2) {
      bot.bot.targetEnemyId = null;
    }

    return bestEnemy;
  }

  private updateIntent(
    bot: ActorState,
    allActors: ActorState[],
    c4: C4Data,
    plantZones: PlantZone[],
    timeNow: number
  ): void {
    const hasVisibleEnemy = bot.bot.targetEnemyId !== null && timeNow - bot.bot.lastEnemySeenAt < 0.4;

    if (c4.state === 'planted') {
      if (bot.team === 'CT') {
        const someoneElseDefusing =
          c4.defuserId !== null &&
          c4.defuserId !== bot.id &&
          allActors.some((a) => a.id === c4.defuserId && a.alive);
        const distToBomb = dist3D(bot.position, c4.position);

        if (!someoneElseDefusing && distToBomb <= ROUND_CONFIG.C4_INTERACT_RADIUS - 0.15 && !hasVisibleEnemy) {
          bot.bot.intent = 'DEFUSE_C4';
        } else if (!someoneElseDefusing || distToBomb > 9) {
          bot.bot.intent = hasVisibleEnemy && distToBomb > 4 ? 'ENGAGE' : 'ROTATE_DEFUSE';
        } else {
          bot.bot.intent = hasVisibleEnemy ? 'ENGAGE' : 'GUARD_C4';
        }
        return;
      } else {
        // Terrorist post-plant: guard planted bomb
        bot.bot.intent = hasVisibleEnemy ? 'ENGAGE' : 'GUARD_C4';
        return;
      }
    }

    // C4 dropped on ground: closest alive T picks it up
    if (bot.team === 'T' && c4.state === 'dropped') {
      const closestT = this.findClosestAliveT(allActors, c4.position);
      if (closestT?.id === bot.id) {
        bot.bot.intent = hasVisibleEnemy && dist3D(bot.position, c4.position) > 4 ? 'ENGAGE' : 'PICKUP_C4';
        return;
      }
    }

    // T carrier inside plant zone plants if no immediate visible threat
    if (bot.team === 'T' && bot.hasC4) {
      const inZone = plantZones.find(
        (z) =>
          bot.position.x >= z.minX + 0.4 &&
          bot.position.x <= z.maxX - 0.4 &&
          bot.position.z >= z.minZ + 0.4 &&
          bot.position.z <= z.maxZ - 0.4 &&
          Math.abs(bot.position.y - z.y) <= 1.2
      );
      if (inZone && !hasVisibleEnemy) {
        bot.bot.intent = 'PLANT_C4';
        return;
      }
    }

    if (hasVisibleEnemy) {
      bot.bot.intent = 'ENGAGE';
      return;
    }

    if (bot.team === 'T') {
      bot.bot.intent = 'PUSH_SITE';
    } else {
      // CT investigates recently seen enemy or rotates to teammate's active firefight / spotted C4 carrier
      if (bot.bot.lastEnemySeenPos && timeNow - bot.bot.lastEnemySeenAt < 4.0) {
        bot.bot.intent = 'ENGAGE';
      } else {
        const teammateInFight = allActors.find(
          (m) =>
            m.alive &&
            m.team === 'CT' &&
            m.id !== bot.id &&
            m.bot.lastEnemySeenPos !== null &&
            timeNow - m.bot.lastEnemySeenAt < 2.0
        );
        if (teammateInFight?.bot.lastEnemySeenPos && timeNow > 6.5) {
          bot.bot.lastEnemySeenPos = { ...teammateInFight.bot.lastEnemySeenPos };
          bot.bot.lastEnemySeenAt = teammateInFight.bot.lastEnemySeenAt;
          bot.bot.intent = 'ENGAGE';
        } else {
          bot.bot.intent = 'HOLD';
        }
      }
    }
  }

  private findClosestAliveT(actors: ActorState[], pos: Vec3): ActorState | null {
    let best: ActorState | null = null;
    let bestD = Infinity;
    for (const a of actors) {
      if (!a.alive || a.team !== 'T' || a.isHuman) continue;
      const d = dist3D(a.position, pos);
      if (d < bestD) {
        bestD = d;
        best = a;
      }
    }
    return best;
  }

  private getGoalPosition(
    bot: ActorState,
    c4: C4Data,
    plantZones: PlantZone[],
    timeNow: number
  ): Vec3 {
    if (bot.bot.intent === 'PICKUP_C4' && c4.state === 'dropped') {
      return c4.position;
    }
    if (bot.bot.intent === 'ROTATE_DEFUSE' && c4.state === 'planted') {
      return c4.position;
    }
    if (bot.bot.intent === 'GUARD_C4' && c4.state === 'planted') {
      const siteNodes = this.nav.getNodesByTag(c4.site === 'B' ? 'hold_b' : 'hold_a');
      if (siteNodes.length > 0) {
        const idx = Math.floor(bot.bot.noiseOffset) % siteNodes.length;
        return siteNodes[idx];
      }
      return c4.position;
    }
    if (bot.bot.intent === 'ENGAGE' && bot.bot.lastEnemySeenPos && timeNow - bot.bot.lastEnemySeenAt < 4.0) {
      return bot.bot.lastEnemySeenPos;
    }
    if (bot.team === 'T' && bot.hasC4) {
      const zone = plantZones.find((z) => z.site === bot.bot.targetSite) ?? plantZones[0];
      return zone.center;
    }

    const node = this.nav.nodes.get(bot.bot.assignedNodeId);
    if (node) return node;
    return plantZones[0].center;
  }

  private getWatchFocusForHold(bot: ActorState): Vec3 {
    const id = bot.bot.assignedNodeId;
    if (id.includes('b_')) return { x: -31.5, y: 1.0, z: -15.0 }; // watch B tunnels exit
    if (id === 'ct_mid_center') return { x: 0, y: 0, z: -20 }; // watch Mid Doors
    if (id.includes('long')) return { x: 32, y: 0, z: 3 }; // watch Long Doors exit
    if (id.includes('a_')) return { x: 20, y: 2.6, z: -27 }; // watch A Short / Ramp
    return { x: 0, y: 0, z: 0 };
  }

  private computeSteering(
    bot: ActorState,
    goalPos: Vec3,
    stopDist: number,
    inCombat: boolean,
    weaponSpeedMult: number,
    timeNow: number,
    dt: number
  ): MoveInput {
    const distToGoal = dist3D(bot.position, goalPos);

    // Combat strafing when engaging an enemy in range
    if (inCombat && distToGoal < 24) {
      bot.bot.strafeTimer -= dt;
      if (bot.bot.strafeTimer <= 0) {
        bot.bot.strafeDir = -bot.bot.strafeDir;
        bot.bot.strafeTimer = randomRange(0.55, 1.15);
      }
      const rightX = Math.cos(bot.yaw);
      const rightZ = -Math.sin(bot.yaw);
      const fwdX = -Math.sin(bot.yaw);
      const fwdZ = -Math.cos(bot.yaw);

      const approach = distToGoal > 14 ? 0.45 : distToGoal < 4.5 ? -0.4 : 0;
      const wishX = rightX * bot.bot.strafeDir + fwdX * approach;
      const wishZ = rightZ * bot.bot.strafeDir + fwdZ * approach;
      return {
        wishX,
        wishZ,
        maxSpeed: PHYSICS.WALK_SPEED * 1.1 * weaponSpeedMult,
        jump: false,
        crouch: distToGoal > 18 && Math.sin(timeNow * 2 + bot.bot.noiseOffset) > 0.65,
      };
    }

    if (distToGoal <= stopDist) {
      return { wishX: 0, wishZ: 0, maxSpeed: 0, jump: false, crouch: false };
    }

    // Refresh A* path periodically or if empty
    if (
      bot.bot.path.length === 0 ||
      bot.bot.pathIndex >= bot.bot.path.length ||
      timeNow >= bot.bot.repathAt
    ) {
      const nodes: NavNode[] = this.nav.findPath(bot.position, goalPos, bot.bot.noiseOffset);
      bot.bot.path = nodes.map((n) => n.id);
      bot.bot.pathIndex = 0;
      bot.bot.repathAt = timeNow + randomRange(1.2, 2.0);
    }

    // Advance waypoint index when close
    while (bot.bot.pathIndex < bot.bot.path.length) {
      const wp = this.nav.nodes.get(bot.bot.path[bot.bot.pathIndex]);
      if (!wp) {
        bot.bot.pathIndex++;
        continue;
      }
      const d2 = dist2D(bot.position.x, bot.position.z, wp.x, wp.z);
      const dy = Math.abs(wp.y - bot.position.y);
      if (d2 < 1.3 && dy < 1.4) {
        bot.bot.pathIndex++;
      } else {
        break;
      }
    }

    let steerTarget = goalPos;
    if (bot.bot.pathIndex < bot.bot.path.length) {
      const wp = this.nav.nodes.get(bot.bot.path[bot.bot.pathIndex]);
      if (wp) steerTarget = wp;
    }

    let dx = steerTarget.x - bot.position.x;
    let dz = steerTarget.z - bot.position.z;

    // Stuck watchdog: recover smoothly if blocked
    let jump = false;
    bot.bot.stuckTimer += dt;
    if (bot.bot.stuckTimer > 0.65) {
      const moved = dist2D(
        bot.position.x,
        bot.position.z,
        bot.bot.lastProgressPos.x,
        bot.bot.lastProgressPos.z
      );
      bot.bot.lastProgressPos = { ...bot.position };
      bot.bot.stuckTimer = 0;
      if (moved < 0.35) {
        // Sidestep and force repath
        bot.bot.strafeDir = -bot.bot.strafeDir;
        jump = Math.random() < 0.55;
        const nodes = this.nav.findPath(bot.position, goalPos, bot.bot.noiseOffset + timeNow);
        bot.bot.path = nodes.map((n) => n.id);
        bot.bot.pathIndex = Math.min(1, bot.bot.path.length - 1);
        dx += -dz * bot.bot.strafeDir * 0.6;
        dz += dx * bot.bot.strafeDir * 0.6;
      }
    }

    return {
      wishX: dx,
      wishZ: dz,
      maxSpeed: PHYSICS.RUN_SPEED * 0.92 * weaponSpeedMult,
      jump,
      crouch: false,
    };
  }
}

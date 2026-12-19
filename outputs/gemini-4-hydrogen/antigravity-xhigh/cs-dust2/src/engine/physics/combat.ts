import { HITBOX_MULTIPLIERS, PHYSICS } from '../constants';
import type { ActorState, HitboxZone, MapBox, Vec3, WeaponSpec } from '../../types/game';
import { clamp, normalizeVec3, raycastMapBox } from '../math';
import type { WorldPhysics } from './worldPhysics';

interface LocalHitboxSpec {
  zone: HitboxZone;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

function getLocalHitboxes(crouching: boolean): LocalHitboxSpec[] {
  const s = crouching ? PHYSICS.CROUCH_HEIGHT / PHYSICS.STAND_HEIGHT : 1.0;
  return [
    {
      zone: 'head',
      minX: -0.145,
      maxX: 0.145,
      minY: 1.43 * s,
      maxY: 1.77 * s,
      minZ: -0.145,
      maxZ: 0.145,
    },
    {
      zone: 'chest',
      minX: -0.22,
      maxX: 0.22,
      minY: 1.08 * s,
      maxY: 1.43 * s,
      minZ: -0.15,
      maxZ: 0.15,
    },
    {
      zone: 'stomach',
      minX: -0.2,
      maxX: 0.2,
      minY: 0.78 * s,
      maxY: 1.08 * s,
      minZ: -0.14,
      maxZ: 0.14,
    },
    {
      zone: 'arm',
      minX: -0.36,
      maxX: -0.21,
      minY: 0.88 * s,
      maxY: 1.41 * s,
      minZ: -0.22,
      maxZ: 0.15,
    },
    {
      zone: 'arm',
      minX: 0.21,
      maxX: 0.36,
      minY: 0.88 * s,
      maxY: 1.41 * s,
      minZ: -0.22,
      maxZ: 0.15,
    },
    {
      zone: 'leg',
      minX: -0.21,
      maxX: -0.02,
      minY: 0.0,
      maxY: 0.78 * s,
      minZ: -0.15,
      maxZ: 0.15,
    },
    {
      zone: 'leg',
      minX: 0.02,
      maxX: 0.21,
      minY: 0.0,
      maxY: 0.78 * s,
      minZ: -0.15,
      maxZ: 0.15,
    },
  ];
}

export interface ShotRayResult {
  endPoint: Vec3;
  hitWorld: boolean;
  hitNormal?: Vec3;
  hitActor?: ActorState;
  hitZone?: HitboxZone;
  damage: number;
  armorAbsorbed: number;
}

export function raycastHitboxes(
  origin: Vec3,
  dir: Vec3,
  maxDist: number,
  shooter: ActorState,
  actors: ActorState[]
): { actor: ActorState; zone: HitboxZone; distance: number; point: Vec3 } | null {
  const nDir = normalizeVec3(dir);
  let bestDist = maxDist;
  let best: { actor: ActorState; zone: HitboxZone; distance: number; point: Vec3 } | null = null;

  for (const target of actors) {
    if (!target.alive || target.id === shooter.id || target.team === shooter.team) continue;

    // Quick bounding sphere pre-check
    const dx = target.position.x - origin.x;
    const dy = target.position.y + 0.9 - origin.y;
    const dz = target.position.z - origin.z;
    const approxDist = Math.hypot(dx, dy, dz);
    if (approxDist - 1.3 > bestDist) continue;

    const specs = getLocalHitboxes(target.crouching);
    for (const hb of specs) {
      const cosY = Math.cos(-target.yaw);
      const sinY = Math.sin(-target.yaw);
      const rx = origin.x - target.position.x;
      const rz = origin.z - target.position.z;
      const localOrigin: Vec3 = {
        x: rx * cosY - rz * sinY,
        y: origin.y - target.position.y,
        z: rx * sinY + rz * cosY,
      };
      const localDir: Vec3 = {
        x: nDir.x * cosY - nDir.z * sinY,
        y: nDir.y,
        z: nDir.x * sinY + nDir.z * cosY,
      };
      const localBox: MapBox = {
        id: `${target.id}_${hb.zone}`,
        minX: hb.minX,
        maxX: hb.maxX,
        minY: hb.minY,
        maxY: hb.maxY,
        minZ: hb.minZ,
        maxZ: hb.maxZ,
        material: 'concrete',
      };
      const hit = raycastMapBox(localOrigin, localDir, bestDist, localBox);
      if (hit && hit.distance < bestDist) {
        bestDist = hit.distance;
        best = {
          actor: target,
          zone: hb.zone,
          distance: hit.distance,
          point: {
            x: origin.x + nDir.x * hit.distance,
            y: origin.y + nDir.y * hit.distance,
            z: origin.z + nDir.z * hit.distance,
          },
        };
      }
    }
  }

  return best;
}

export function computeWeaponDamage(
  weapon: WeaponSpec,
  zone: HitboxZone,
  target: ActorState
): { healthDamage: number; armorLoss: number } {
  const mult = HITBOX_MULTIPLIERS[zone];
  const rawDamage = weapon.baseDamage * mult;

  const zoneArmored =
    target.armor > 0 &&
    (zone === 'chest' ||
      zone === 'stomach' ||
      zone === 'arm' ||
      (zone === 'head' && target.hasHelmet));

  if (!zoneArmored) {
    return { healthDamage: Math.max(1, Math.round(rawDamage)), armorLoss: 0 };
  }

  const pen = clamp(weapon.armorPenetration, 0.25, 1.0);
  const potentialLoss = rawDamage * (1 - pen) * 0.55;
  const armorLoss = Math.min(target.armor, Math.ceil(potentialLoss));
  const armorRatio = potentialLoss > 0 ? armorLoss / potentialLoss : 1;
  const mitigatedDamage = rawDamage * pen + rawDamage * (1 - pen) * (1 - armorRatio);

  return {
    healthDamage: Math.max(1, Math.round(mitigatedDamage)),
    armorLoss,
  };
}

export function resolveShotRay(
  origin: Vec3,
  dir: Vec3,
  weapon: WeaponSpec,
  shooter: ActorState,
  actors: ActorState[],
  physics: WorldPhysics
): ShotRayResult {
  const worldHit = physics.raycastWorld(origin, dir, weapon.range, 'bullet');
  const maxDist = worldHit ? worldHit.distance : weapon.range;

  const actorHit = raycastHitboxes(origin, dir, maxDist, shooter, actors);
  if (actorHit) {
    const { healthDamage, armorLoss } = computeWeaponDamage(weapon, actorHit.zone, actorHit.actor);
    return {
      endPoint: actorHit.point,
      hitWorld: false,
      hitActor: actorHit.actor,
      hitZone: actorHit.zone,
      damage: healthDamage,
      armorAbsorbed: armorLoss,
    };
  }

  if (worldHit) {
    return {
      endPoint: worldHit.point,
      hitWorld: true,
      hitNormal: worldHit.normal,
      damage: 0,
      armorAbsorbed: 0,
    };
  }

  const nDir = normalizeVec3(dir);
  return {
    endPoint: {
      x: origin.x + nDir.x * weapon.range,
      y: origin.y + nDir.y * weapon.range,
      z: origin.z + nDir.z * weapon.range,
    },
    hitWorld: false,
    damage: 0,
    armorAbsorbed: 0,
  };
}

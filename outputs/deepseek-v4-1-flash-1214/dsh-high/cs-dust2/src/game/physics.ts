import type { Actor, Collider, HitZone } from './types';

export interface RaycastWorldHit {
  t: number;
  collider: Collider;
  x: number;
  y: number;
  z: number;
}

/** Slab test against one AABB. Returns entry distance or -1 when missed. */
export function rayAABB(
  ox: number, oy: number, oz: number,
  dx: number, dy: number, dz: number,
  minX: number, maxX: number, minY: number, maxY: number, minZ: number, maxZ: number,
  maxDist: number,
): number {
  let tmin = 0;
  let tmax = maxDist;

  if (Math.abs(dx) < 1e-9) {
    if (ox < minX || ox > maxX) return -1;
  } else {
    let t1 = (minX - ox) / dx;
    let t2 = (maxX - ox) / dx;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return -1;
  }
  if (Math.abs(dy) < 1e-9) {
    if (oy < minY || oy > maxY) return -1;
  } else {
    let t1 = (minY - oy) / dy;
    let t2 = (maxY - oy) / dy;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return -1;
  }
  if (Math.abs(dz) < 1e-9) {
    if (oz < minZ || oz > maxZ) return -1;
  } else {
    let t1 = (minZ - oz) / dz;
    let t2 = (maxZ - oz) / dz;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return -1;
  }
  return tmin;
}

/** Nearest world geometry hit along a ray (normalised direction). */
export function raycastWorld(
  ox: number, oy: number, oz: number,
  dx: number, dy: number, dz: number,
  colliders: Collider[], maxDist: number,
  skipTag?: string,
): RaycastWorldHit | null {
  let bestT = maxDist;
  let bestCol: Collider | null = null;
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (skipTag && c.tag === skipTag) continue;
    // quick reject using ray AABB already handles it; compute
    const t = rayAABB(ox, oy, oz, dx, dy, dz, c.minX, c.maxX, c.minY, c.maxY, c.minZ, c.maxZ, bestT);
    if (t >= 0 && t < bestT) {
      bestT = t;
      bestCol = c;
    }
  }
  if (!bestCol) return null;
  return { t: bestT, collider: bestCol, x: ox + dx * bestT, y: oy + dy * bestT, z: oz + dz * bestT };
}

/** True when nothing blocks the straight segment between two points. */
export function segmentClear(
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number,
  colliders: Collider[],
): boolean {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const len = Math.hypot(dx, dy, dz);
  if (len < 1e-5) return true;
  const nx = dx / len;
  const ny = dy / len;
  const nz = dz / len;
  const hit = raycastWorld(ax, ay, az, nx, ny, nz, colliders, len - 0.12);
  return hit === null;
}

// ---------------------------------------------------------------------------
// Hitboxes (local to the actor, rotated by yaw)
// head: 2x damage | chest: 1.0 | abdomen: 0.8 | arms: 0.65 | legs: 0.75
// ---------------------------------------------------------------------------
export const HITBOX_MULTIPLIER: Record<HitZone, number> = {
  head: 2.0,
  chest: 1.0,
  abdomen: 0.8,
  arms: 0.65,
  legs: 0.75,
};

interface LocalBox {
  zone: HitZone;
  minX: number; maxX: number;
  minY: number; maxY: number;
  minZ: number; maxZ: number;
}

const HITBOXES: LocalBox[] = [
  // head (with a little helmet volume)
  { zone: 'head', minX: -0.135, maxX: 0.135, minY: 1.57, maxY: 1.83, minZ: -0.145, maxZ: 0.145 },
  // chest / torso
  { zone: 'chest', minX: -0.24, maxX: 0.24, minY: 1.14, maxY: 1.58, minZ: -0.17, maxZ: 0.17 },
  // abdomen / pelvis
  { zone: 'abdomen', minX: -0.21, maxX: 0.21, minY: 0.88, maxY: 1.14, minZ: -0.15, maxZ: 0.15 },
  // left & right arms
  { zone: 'arms', minX: -0.4, maxX: -0.23, minY: 1.0, maxY: 1.52, minZ: -0.2, maxZ: 0.18 },
  { zone: 'arms', minX: 0.23, maxX: 0.4, minY: 1.0, maxY: 1.52, minZ: -0.2, maxZ: 0.18 },
  // legs (left + right, merged for forgiving hit registration)
  { zone: 'legs', minX: -0.215, maxX: 0.215, minY: 0.0, maxY: 0.88, minZ: -0.15, maxZ: 0.15 },
];

export interface ActorHit {
  actorId: number;
  zone: HitZone;
  t: number;
  x: number;
  y: number;
  z: number;
}

/**
 * Ray vs every hitbox of one actor. The ray is transformed into the actor's
 * local frame (yaw only), where hitboxes are axis-aligned volumes.
 */
export function raycastActor(
  actor: Actor,
  ox: number, oy: number, oz: number,
  dx: number, dy: number, dz: number,
  maxDist: number,
): ActorHit | null {
  const cos = Math.cos(actor.yaw);
  const sin = Math.sin(actor.yaw);
  const rx = ox - actor.x;
  const ry = oy - actor.y;
  const rz = oz - actor.z;
  // world -> local (inverse Y rotation)
  const lox = rx * cos - rz * sin;
  const loz = rx * sin + rz * cos;
  const ldx = dx * cos - dz * sin;
  const ldz = dx * sin + dz * cos;

  let bestT = maxDist;
  let bestZone: HitZone | null = null;
  for (const b of HITBOXES) {
    const t = rayAABB(lox, ry, loz, ldx, dy, ldz, b.minX, b.maxX, b.minY, b.maxY, b.minZ, b.maxZ, bestT);
    if (t >= 0 && t < bestT) {
      bestT = t;
      bestZone = b.zone;
    }
  }
  if (!bestZone) return null;
  return {
    actorId: actor.id,
    zone: bestZone,
    t: bestT,
    x: ox + dx * bestT,
    y: oy + dy * bestT,
    z: oz + dz * bestT,
  };
}

// ---------------------------------------------------------------------------
// Circle-vs-AABB movement with slide, resolved per axis
// ---------------------------------------------------------------------------
export const ACTOR_RADIUS = 0.36;

export function moveWithCollision(
  actor: { x: number; z: number },
  dx: number,
  dz: number,
  colliders: Collider[],
  radius: number = ACTOR_RADIUS,
): { hitX: boolean; hitZ: boolean } {
  let hitX = false;
  let hitZ = false;

  if (dx !== 0) {
    actor.x += dx;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (c.maxY <= 0.2) continue;
      if (actor.x + radius <= c.minX || actor.x - radius >= c.maxX) continue;
      if (actor.z + radius <= c.minZ || actor.z - radius >= c.maxZ) continue;
      // overlapping on this axis pass
      if (dx > 0) actor.x = c.minX - radius;
      else actor.x = c.maxX + radius;
      hitX = true;
    }
  }
  if (dz !== 0) {
    actor.z += dz;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (c.maxY <= 0.2) continue;
      if (actor.x + radius <= c.minX || actor.x - radius >= c.maxX) continue;
      if (actor.z + radius <= c.minZ || actor.z - radius >= c.maxZ) continue;
      if (dz > 0) actor.z = c.minZ - radius;
      else actor.z = c.maxZ + radius;
      hitZ = true;
    }
  }
  return { hitX, hitZ };
}

export function actorOverlapsCollider(x: number, z: number, radius: number, c: Collider): boolean {
  return x + radius > c.minX && x - radius < c.maxX && z + radius > c.minZ && z - radius < c.maxZ;
}

import { COLLIDERS, WORLD_BOXES } from './map';
import type { WorldBox } from './map';
import type { Actor, Vec3 } from './types';

export const GRAVITY = 20;

export function overlapsXZ(p: Vec3, radius: number, b: WorldBox): boolean {
  return p.x + radius > b.min.x && p.x - radius < b.max.x && p.z + radius > b.min.z && p.z - radius < b.max.z;
}

function verticalOverlap(actor: Actor, b: WorldBox): boolean {
  return actor.position.y + actor.height > b.min.y + 0.02 && actor.position.y < b.max.y - 0.06;
}

export function moveActor(actor: Actor, dx: number, dz: number): void {
  // Axis-separated resolution gives natural wall sliding and prevents tunnelling at capped speed.
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / 0.2));
  for (let i = 0; i < steps; i++) {
    actor.position.x += dx / steps;
    for (const b of COLLIDERS) {
      if (verticalOverlap(actor, b) && overlapsXZ(actor.position, actor.radius, b)) {
        actor.position.x = dx > 0 ? b.min.x - actor.radius : b.max.x + actor.radius;
        actor.velocity.x = 0;
      }
    }
    actor.position.z += dz / steps;
    for (const b of COLLIDERS) {
      if (verticalOverlap(actor, b) && overlapsXZ(actor.position, actor.radius, b)) {
        actor.position.z = dz > 0 ? b.min.z - actor.radius : b.max.z + actor.radius;
        actor.velocity.z = 0;
      }
    }
  }
}

export function groundHeight(actor: Actor, previousY: number, nextY: number): number {
  let ground = 0;
  if (!overlapsXZ(actor.position, actor.radius * 0.55, {
    id: 'world', min: { x: -37, y: -1, z: -40 }, max: { x: 37, y: 0, z: 40 }, kind: 'wall',
  })) ground = -20;
  for (const b of COLLIDERS) {
    const top = b.max.y;
    if (top <= previousY + 0.35 && nextY <= top && previousY >= top - 0.4 && overlapsXZ(actor.position, actor.radius * 0.55, b)) {
      ground = Math.max(ground, top);
    }
  }
  return ground;
}

export function integrateVertical(actor: Actor, dt: number): void {
  const oldY = actor.position.y;
  actor.velocity.y -= GRAVITY * dt;
  const nextY = oldY + actor.velocity.y * dt;
  const ground = groundHeight(actor, oldY, nextY);
  if (nextY <= ground && actor.velocity.y <= 0) {
    actor.position.y = ground;
    actor.velocity.y = 0;
    actor.grounded = true;
  } else {
    actor.position.y = nextY;
    actor.grounded = false;
  }
  if (actor.position.y < -5) {
    actor.position.y = 0;
    actor.velocity.y = 0;
  }
}

export function canOccupy(position: Vec3, radius = 0.36, height = 1.78): boolean {
  if (position.x < -36.7 || position.x > 36.7 || position.z < -39.7 || position.z > 39.7) return false;
  return !COLLIDERS.some((b) =>
    position.y < b.max.y - 0.06 && position.y + height > b.min.y && overlapsXZ(position, radius, b),
  );
}

export function segmentBoxFraction(start: Vec3, end: Vec3, b: WorldBox): number | null {
  let tMin = 0;
  let tMax = 1;
  const axes = ['x', 'y', 'z'] as const;
  for (const axis of axes) {
    const origin = start[axis];
    const delta = end[axis] - start[axis];
    const min = b.min[axis];
    const max = b.max[axis];
    if (Math.abs(delta) < 1e-8) {
      if (origin < min || origin > max) return null;
    } else {
      let t1 = (min - origin) / delta;
      let t2 = (max - origin) / delta;
      if (t1 > t2) [t1, t2] = [t2, t1];
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return null;
    }
  }
  return tMin;
}

export function hasLineOfSight(a: Vec3, b: Vec3): boolean {
  for (const box of WORLD_BOXES) {
    const t = segmentBoxFraction(a, b, box);
    if (t !== null && t > 0.001 && t < 0.995) return false;
  }
  return true;
}

export function rayWorldDistance(origin: Vec3, direction: Vec3, maxDistance: number): number {
  const end = { x: origin.x + direction.x * maxDistance, y: origin.y + direction.y * maxDistance, z: origin.z + direction.z * maxDistance };
  let closest = maxDistance;
  for (const box of WORLD_BOXES) {
    const t = segmentBoxFraction(origin, end, box);
    if (t !== null && t >= 0 && t * maxDistance < closest) closest = t * maxDistance;
  }
  return closest;
}

export function walkLineClear(a: Vec3, b: Vec3, radius = 0.42): boolean {
  const distance = Math.hypot(b.x - a.x, b.z - a.z);
  const steps = Math.max(1, Math.ceil(distance / 0.45));
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    if (!canOccupy({ x: a.x + (b.x - a.x) * t, y: 0, z: a.z + (b.z - a.z) * t }, radius)) return false;
  }
  return true;
}

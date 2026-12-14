import * as THREE from 'three';
import type { Collider } from './types';

export interface PhysicsBody {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  radius: number;
  height: number;
  onGround: boolean;
}

const EPSILON = 0.0001;

function active(box: Collider) {
  return !box.active || box.active();
}

function overlapsVertically(body: PhysicsBody, box: Collider) {
  return body.position.y < box.maxY - 0.045 && body.position.y + body.height > box.minY + 0.045;
}

function insideExpanded(body: PhysicsBody, box: Collider, x: number, z: number, padding = 0) {
  const r = body.radius + padding;
  return x > box.minX - r && x < box.maxX + r && z > box.minZ - r && z < box.maxZ + r;
}

export function moveBody(body: PhysicsBody, dx: number, dz: number, dt: number, colliders: Collider[], gravity = 22) {
  body.onGround = false;
  // Resolve each horizontal axis independently for stable wall sliding.
  if (dx !== 0) {
    body.position.x += dx;
    for (const box of colliders) {
      if (!active(box) || !overlapsVertically(body, box) || !insideExpanded(body, box, body.position.x, body.position.z)) continue;
      if (dx > 0) body.position.x = box.minX - body.radius - EPSILON;
      else body.position.x = box.maxX + body.radius + EPSILON;
      body.velocity.x = 0;
    }
  }
  if (dz !== 0) {
    body.position.z += dz;
    for (const box of colliders) {
      if (!active(box) || !overlapsVertically(body, box) || !insideExpanded(body, box, body.position.x, body.position.z)) continue;
      if (dz > 0) body.position.z = box.minZ - body.radius - EPSILON;
      else body.position.z = box.maxZ + body.radius + EPSILON;
      body.velocity.z = 0;
    }
  }

  const previousY = body.position.y;
  body.velocity.y -= gravity * dt;
  let nextY = previousY + body.velocity.y * dt;
  if (nextY <= 0) {
    nextY = 0; body.velocity.y = 0; body.onGround = true;
  }
  for (const box of colliders) {
    if (!active(box)) continue;
    const withinXZ = body.position.x + body.radius > box.minX && body.position.x - body.radius < box.maxX
      && body.position.z + body.radius > box.minZ && body.position.z - body.radius < box.maxZ;
    if (!withinXZ) continue;
    if (body.velocity.y <= 0 && previousY >= box.maxY - 0.06 && nextY <= box.maxY) {
      nextY = box.maxY; body.velocity.y = 0; body.onGround = true;
    } else if (body.velocity.y > 0 && previousY + body.height <= box.minY + 0.04 && nextY + body.height >= box.minY) {
      nextY = box.minY - body.height - EPSILON; body.velocity.y = 0;
    }
  }
  body.position.y = Math.max(0, nextY);
}

export function rayBoxDistance(origin: THREE.Vector3, direction: THREE.Vector3, box: Collider, maxDistance: number) {
  let tMin = 0, tMax = maxDistance;
  const mins = [box.minX, box.minY, box.minZ];
  const maxs = [box.maxX, box.maxY, box.maxZ];
  const o = [origin.x, origin.y, origin.z];
  const d = [direction.x, direction.y, direction.z];
  for (let i = 0; i < 3; i++) {
    if (Math.abs(d[i]) < 1e-8) {
      if (o[i] < mins[i] || o[i] > maxs[i]) return null;
      continue;
    }
    let t1 = (mins[i] - o[i]) / d[i], t2 = (maxs[i] - o[i]) / d[i];
    if (t1 > t2) [t1, t2] = [t2, t1];
    tMin = Math.max(tMin, t1); tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }
  return tMin >= 0 && tMin <= maxDistance ? tMin : null;
}

export function rayWorldDistance(origin: THREE.Vector3, direction: THREE.Vector3, colliders: Collider[], maxDistance: number) {
  let closest = maxDistance;
  for (const box of colliders) {
    if (!active(box)) continue;
    const distance = rayBoxDistance(origin, direction, box, closest);
    if (distance !== null && distance < closest) closest = distance;
  }
  return closest;
}

export function lineOfSight(from: THREE.Vector3, to: THREE.Vector3, colliders: Collider[]) {
  const delta = to.clone().sub(from);
  const distance = delta.length();
  if (distance < 0.001) return true;
  return rayWorldDistance(from, delta.multiplyScalar(1 / distance), colliders, distance) >= distance - 0.08;
}

export function pointInSite(x: number, z: number, site: 'A' | 'B') {
  return site === 'A'
    ? x > 19 && x < 42 && z > -31 && z < -15
    : x > -42 && x < -22 && z > -26 && z < -10;
}

export function distanceToSegmentXZ(px: number, pz: number, ax: number, az: number, bx: number, bz: number) {
  const dx = bx - ax, dz = bz - az;
  const lengthSq = dx * dx + dz * dz;
  const t = lengthSq ? THREE.MathUtils.clamp(((px - ax) * dx + (pz - az) * dz) / lengthSq, 0, 1) : 0;
  return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
}

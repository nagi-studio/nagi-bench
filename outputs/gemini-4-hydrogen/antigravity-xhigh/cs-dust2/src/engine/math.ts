import type { MapBox, MapRamp, Vec3 } from '../types/game';

export function clamp(val: number, min: number, max: number): number {
  return val < min ? min : val > max ? max : val;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export function lerpAngle(a: number, b: number, t: number): number {
  const diff = normalizeAngle(b - a);
  return normalizeAngle(a + diff * t);
}

export function dist2D(ax: number, az: number, bx: number, bz: number): number {
  return Math.hypot(bx - ax, bz - az);
}

export function dist3D(a: Vec3, b: Vec3): number {
  return Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
}

export function dot3(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

export function normalizeVec3(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z);
  if (len < 1e-8) return { x: 0, y: 0, z: -1 };
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

/**
 * Forward direction vector for Three.js camera convention:
 * yaw = 0 looks along -Z. yaw > 0 turns left (+yaw around +Y).
 */
export function lookAnglesToDir(yaw: number, pitch: number): Vec3 {
  const cosP = Math.cos(pitch);
  return {
    x: -Math.sin(yaw) * cosP,
    y: Math.sin(pitch),
    z: -Math.cos(yaw) * cosP,
  };
}

export function dirToLookAngles(dx: number, dy: number, dz: number): { yaw: number; pitch: number } {
  const horiz = Math.hypot(dx, dz);
  const yaw = Math.atan2(-dx, -dz);
  const pitch = Math.atan2(dy, Math.max(1e-5, horiz));
  return { yaw, pitch };
}

/**
 * Returns interpolated surface height at (x, z) for a Ramp, or null if outside XZ bounds.
 */
export function sampleRampHeight(ramp: MapRamp, x: number, z: number): number | null {
  if (x < ramp.minX || x > ramp.maxX || z < ramp.minZ || z > ramp.maxZ) {
    return null;
  }
  const t =
    ramp.axis === 'x'
      ? (x - ramp.minX) / Math.max(1e-5, ramp.maxX - ramp.minX)
      : (z - ramp.minZ) / Math.max(1e-5, ramp.maxZ - ramp.minZ);
  const factor = ramp.highAtMax ? clamp(t, 0, 1) : clamp(1 - t, 0, 1);
  return lerp(ramp.yMin, ramp.yMax, factor);
}

/**
 * Checks if circle (cx, cz, radius) overlaps an axis-aligned or yaw-rotated MapBox in XZ.
 * Returns pushout vector {px, pz} to resolve penetration, or null if no overlap.
 */
export function resolveCircleBoxXZ(
  cx: number,
  cz: number,
  radius: number,
  box: MapBox
): { px: number; pz: number } | null {
  const centerX = (box.minX + box.maxX) * 0.5;
  const centerZ = (box.minZ + box.maxZ) * 0.5;
  const halfW = (box.maxX - box.minX) * 0.5;
  const halfD = (box.maxZ - box.minZ) * 0.5;

  if (!box.yaw) {
    const closestX = clamp(cx, box.minX, box.maxX);
    const closestZ = clamp(cz, box.minZ, box.maxZ);
    const dx = cx - closestX;
    const dz = cz - closestZ;
    const distSq = dx * dx + dz * dz;
    if (distSq >= radius * radius) return null;

    const dist = Math.sqrt(distSq);
    if (dist > 1e-6) {
      const pen = radius - dist;
      return { px: (dx / dist) * pen, pz: (dz / dist) * pen };
    }
    // Center is inside AABB: push out along shallowest axis
    const overlapLeft = cx - box.minX;
    const overlapRight = box.maxX - cx;
    const overlapBack = cz - box.minZ;
    const overlapFront = box.maxZ - cz;
    const minOverlap = Math.min(overlapLeft, overlapRight, overlapBack, overlapFront);
    if (minOverlap === overlapLeft) return { px: -(overlapLeft + radius), pz: 0 };
    if (minOverlap === overlapRight) return { px: overlapRight + radius, pz: 0 };
    if (minOverlap === overlapBack) return { px: 0, pz: -(overlapBack + radius) };
    return { px: 0, pz: overlapFront + radius };
  }

  // Yaw-rotated OBB in XZ
  const cosY = Math.cos(-box.yaw);
  const sinY = Math.sin(-box.yaw);
  const relX = cx - centerX;
  const relZ = cz - centerZ;
  const localX = relX * cosY - relZ * sinY;
  const localZ = relX * sinY + relZ * cosY;

  const closestX = clamp(localX, -halfW, halfW);
  const closestZ = clamp(localZ, -halfD, halfD);
  const dx = localX - closestX;
  const dz = localZ - closestZ;
  const distSq = dx * dx + dz * dz;
  if (distSq >= radius * radius) return null;

  let pushLocalX = 0;
  let pushLocalZ = 0;
  const dist = Math.sqrt(distSq);
  if (dist > 1e-6) {
    const pen = radius - dist;
    pushLocalX = (dx / dist) * pen;
    pushLocalZ = (dz / dist) * pen;
  } else {
    const ox = halfW - Math.abs(localX);
    const oz = halfD - Math.abs(localZ);
    if (ox < oz) {
      pushLocalX = (localX >= 0 ? 1 : -1) * (ox + radius);
    } else {
      pushLocalZ = (localZ >= 0 ? 1 : -1) * (oz + radius);
    }
  }

  const cosPos = Math.cos(box.yaw);
  const sinPos = Math.sin(box.yaw);
  return {
    px: pushLocalX * cosPos - pushLocalZ * sinPos,
    pz: pushLocalX * sinPos + pushLocalZ * cosPos,
  };
}

export interface RayHitResult {
  distance: number;
  point: Vec3;
  normal: Vec3;
}

/**
 * Ray vs AABB (or yaw-rotated box) intersection using slab method.
 */
export function raycastMapBox(
  origin: Vec3,
  dir: Vec3,
  maxDist: number,
  box: MapBox
): RayHitResult | null {
  if (!box.yaw) {
    let tmin = 0;
    let tmax = maxDist;
    let nx = 0;
    let ny = 0;
    let nz = 0;

    const axes: Array<[number, number, number, number, number]> = [
      [origin.x, dir.x, box.minX, box.maxX, 0],
      [origin.y, dir.y, box.minY, box.maxY, 1],
      [origin.z, dir.z, box.minZ, box.maxZ, 2],
    ];

    for (const [o, d, bmin, bmax, axisIdx] of axes) {
      if (Math.abs(d) < 1e-8) {
        if (o < bmin || o > bmax) return null;
      } else {
        const inv = 1 / d;
        let t1 = (bmin - o) * inv;
        let t2 = (bmax - o) * inv;
        let sign = -1;
        if (t1 > t2) {
          const tmp = t1;
          t1 = t2;
          t2 = tmp;
          sign = 1;
        }
        if (t1 > tmin) {
          tmin = t1;
          nx = axisIdx === 0 ? sign : 0;
          ny = axisIdx === 1 ? sign : 0;
          nz = axisIdx === 2 ? sign : 0;
        }
        if (t2 < tmax) tmax = t2;
        if (tmin > tmax) return null;
      }
    }

    if (tmin <= 0 || tmin > maxDist) return null;
    return {
      distance: tmin,
      point: {
        x: origin.x + dir.x * tmin,
        y: origin.y + dir.y * tmin,
        z: origin.z + dir.z * tmin,
      },
      normal: { x: nx, y: ny, z: nz },
    };
  }

  // Transform ray into box local space
  const cx = (box.minX + box.maxX) * 0.5;
  const cz = (box.minZ + box.maxZ) * 0.5;
  const halfW = (box.maxX - box.minX) * 0.5;
  const halfD = (box.maxZ - box.minZ) * 0.5;

  const cosY = Math.cos(-box.yaw);
  const sinY = Math.sin(-box.yaw);
  const relOx = origin.x - cx;
  const relOz = origin.z - cz;

  const localOrigin: Vec3 = {
    x: relOx * cosY - relOz * sinY,
    y: origin.y,
    z: relOx * sinY + relOz * cosY,
  };
  const localDir: Vec3 = {
    x: dir.x * cosY - dir.z * sinY,
    y: dir.y,
    z: dir.x * sinY + dir.z * cosY,
  };

  const localBox: MapBox = {
    id: box.id,
    minX: -halfW,
    maxX: halfW,
    minY: box.minY,
    maxY: box.maxY,
    minZ: -halfD,
    maxZ: halfD,
    material: box.material,
  };

  const localHit = raycastMapBox(localOrigin, localDir, maxDist, localBox);
  if (!localHit) return null;

  const cosP = Math.cos(box.yaw);
  const sinP = Math.sin(box.yaw);
  return {
    distance: localHit.distance,
    point: {
      x: origin.x + dir.x * localHit.distance,
      y: origin.y + dir.y * localHit.distance,
      z: origin.z + dir.z * localHit.distance,
    },
    normal: {
      x: localHit.normal.x * cosP - localHit.normal.z * sinP,
      y: localHit.normal.y,
      z: localHit.normal.x * sinP + localHit.normal.z * cosP,
    },
  };
}

/**
 * Ray vs Sphere intersection (for head/limb precision if needed)
 */
export function raycastSphere(
  origin: Vec3,
  dir: Vec3,
  maxDist: number,
  center: Vec3,
  radius: number
): number | null {
  const ocX = origin.x - center.x;
  const ocY = origin.y - center.y;
  const ocZ = origin.z - center.z;
  const b = ocX * dir.x + ocY * dir.y + ocZ * dir.z;
  const c = ocX * ocX + ocY * ocY + ocZ * ocZ - radius * radius;
  const disc = b * b - c;
  if (disc < 0) return null;
  const t = -b - Math.sqrt(disc);
  if (t > 0 && t <= maxDist) return t;
  return null;
}

/**
 * Ray vs Ramp wedge (treats ramp top sloped surface + base AABB).
 * Samples or checks ray intersection against the sloped top plane and sides.
 */
export function raycastRamp(
  origin: Vec3,
  dir: Vec3,
  maxDist: number,
  ramp: MapRamp
): RayHitResult | null {
  const baseMinY = Math.min(ramp.yMin, ramp.yMax) - 2.0;
  const boundingBox: MapBox = {
    id: ramp.id,
    minX: ramp.minX,
    maxX: ramp.maxX,
    minY: baseMinY,
    maxY: Math.max(ramp.yMin, ramp.yMax),
    minZ: ramp.minZ,
    maxZ: ramp.maxZ,
    material: ramp.material,
  };

  // First quick reject against bounding box
  const bHit = raycastMapBox(origin, dir, maxDist, boundingBox);
  if (!bHit) return null;

  // Plane equation of ramp surface: y = a * coord + b
  const span =
    ramp.axis === 'x'
      ? Math.max(1e-5, ramp.maxX - ramp.minX)
      : Math.max(1e-5, ramp.maxZ - ramp.minZ);
  const slope = ((ramp.highAtMax ? 1 : -1) * (ramp.yMax - ramp.yMin)) / span;
  const startCoord = ramp.axis === 'x' ? ramp.minX : ramp.minZ;
  const startY = ramp.highAtMax ? ramp.yMin : ramp.yMax;

  // Solve origin.y + dir.y * t = startY + slope * ((originCoord + dirCoord * t) - startCoord)
  const oCoord = ramp.axis === 'x' ? origin.x : origin.z;
  const dCoord = ramp.axis === 'x' ? dir.x : dir.z;
  const denom = dir.y - slope * dCoord;

  if (Math.abs(denom) > 1e-6) {
    const t = (startY + slope * (oCoord - startCoord) - origin.y) / denom;
    if (t > 0 && t <= maxDist) {
      const hx = origin.x + dir.x * t;
      const hy = origin.y + dir.y * t;
      const hz = origin.z + dir.z * t;
      if (hx >= ramp.minX - 1e-4 && hx <= ramp.maxX + 1e-4 && hz >= ramp.minZ - 1e-4 && hz <= ramp.maxZ + 1e-4) {
        const n = normalizeVec3({
          x: ramp.axis === 'x' ? -slope : 0,
          y: 1,
          z: ramp.axis === 'z' ? -slope : 0,
        });
        return {
          distance: t,
          point: { x: hx, y: hy, z: hz },
          normal: n,
        };
      }
    }
  }

  // Otherwise check if hit point on bounding box lies below the ramp surface
  const surfY = sampleRampHeight(ramp, bHit.point.x, bHit.point.z);
  if (surfY !== null && bHit.point.y <= surfY + 0.02) {
    return bHit;
  }
  return null;
}

export function randomRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

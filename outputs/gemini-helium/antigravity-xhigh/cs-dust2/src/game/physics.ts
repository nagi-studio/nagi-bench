import { DUST2_MAP } from './mapData';
import { Hitbox, OrientedBox, SolidBox, SurfaceMaterial, Vec3 } from './types';

export const PLAYER_RADIUS = 0.4;
export const PLAYER_HEIGHT_STAND = 1.82;
export const PLAYER_HEIGHT_CROUCH = 1.24;
export const EYE_HEIGHT_STAND = 1.62;
export const EYE_HEIGHT_CROUCH = 1.06;
export const STEP_HEIGHT = 0.62;
export const GRAVITY = 22.5;
export const JUMP_VELOCITY = 7.4;

/**
 * Sample highest walkable ground height beneath (x, z) reachable from footY.
 */
export function sampleSupportHeight(x: number, z: number, footY: number): number {
  let best = -5.0;
  const maxStep = footY + STEP_HEIGHT;

  for (const f of DUST2_MAP.floors) {
    if (x >= f.xMin && x <= f.xMax && z >= f.zMin && z <= f.zMax) {
      if (f.y <= maxStep && f.y > best) best = f.y;
    }
  }

  for (const r of DUST2_MAP.ramps) {
    if (x >= r.xMin && x <= r.xMax && z >= r.zMin && z <= r.zMax) {
      const t =
        r.axis === 'x'
          ? Math.max(0, Math.min(1, (x - r.xMin) / (r.xMax - r.xMin)))
          : Math.max(0, Math.min(1, (z - r.zMin) / (r.zMax - r.zMin)));
      const ry = r.yStart + (r.yEnd - r.yStart) * t;
      if (ry <= maxStep && ry > best) best = ry;
    }
  }

  // Also allow standing on top of crates / low boxes!
  for (const b of DUST2_MAP.solids) {
    if (b.decorative) continue;
    if (x >= b.xMin - 0.15 && x <= b.xMax + 0.15 && z >= b.zMin - 0.15 && z <= b.zMax + 0.15) {
      if (b.yMax <= maxStep && b.yMax > best) best = b.yMax;
    }
  }

  return best;
}

/**
 * Check lowest ceiling strictly above footY so jump doesn't clip through tunnel roofs.
 */
export function sampleCeilingHeight(x: number, z: number, footY: number): number {
  let ceil = 100.0;
  for (const b of DUST2_MAP.solids) {
    if (b.decorative) continue;
    if (x >= b.xMin && x <= b.xMax && z >= b.zMin && z <= b.zMax) {
      if (b.yMin > footY + 0.4 && b.yMin < ceil) {
        ceil = b.yMin;
      }
    }
  }
  return ceil;
}

/**
 * Push a vertical cylinder (footY..footY+height, radius) out of an AABB in XZ.
 */
function resolveCircleAABB(pos: Vec3, radius: number, height: number, b: SolidBox): void {
  if (b.decorative) return;
  // Ignore boxes that we're standing on or clearly beneath/above
  if (b.yMax <= pos.y + STEP_HEIGHT * 0.85) return;
  if (b.yMin >= pos.y + height - 0.05) return;

  const closestX = Math.max(b.xMin, Math.min(b.xMax, pos.x));
  const closestZ = Math.max(b.zMin, Math.min(b.zMax, pos.z));
  const dx = pos.x - closestX;
  const dz = pos.z - closestZ;
  const distSq = dx * dx + dz * dz;

  if (distSq >= radius * radius) return;

  if (distSq > 1e-8) {
    const dist = Math.sqrt(distSq);
    const push = radius - dist;
    pos.x += (dx / dist) * push;
    pos.z += (dz / dist) * push;
  } else {
    // Inside box center — push out along shallowest axis
    const left = pos.x - b.xMin;
    const right = b.xMax - pos.x;
    const back = pos.z - b.zMin;
    const front = b.zMax - pos.z;
    const min = Math.min(left, right, back, front);
    if (min === left) pos.x = b.xMin - radius;
    else if (min === right) pos.x = b.xMax + radius;
    else if (min === back) pos.z = b.zMin - radius;
    else pos.z = b.zMax + radius;
  }
}

/**
 * Push a vertical cylinder out of a Y-axis-rotated OBB (e.g. angled Mid Doors!).
 */
function resolveCircleOBB(pos: Vec3, radius: number, height: number, b: OrientedBox): void {
  const yMin = b.cy - b.halfY;
  const yMax = b.cy + b.halfY;
  if (yMax <= pos.y + STEP_HEIGHT * 0.85) return;
  if (yMin >= pos.y + height - 0.05) return;

  const cos = Math.cos(b.yaw);
  const sin = Math.sin(b.yaw);
  const wx = pos.x - b.cx;
  const wz = pos.z - b.cz;

  // Transform world delta into box local XZ frame (inverse of Three.js rotation.y = yaw)
  const lx = wx * cos - wz * sin;
  const lz = wx * sin + wz * cos;

  const cx = Math.max(-b.halfX, Math.min(b.halfX, lx));
  const cz = Math.max(-b.halfZ, Math.min(b.halfZ, lz));
  const dx = lx - cx;
  const dz = lz - cz;
  const distSq = dx * dx + dz * dz;

  if (distSq >= radius * radius) return;

  let plx = 0;
  let plz = 0;
  if (distSq > 1e-8) {
    const dist = Math.sqrt(distSq);
    const push = radius - dist;
    plx = (dx / dist) * push;
    plz = (dz / dist) * push;
  } else {
    const px = b.halfX - Math.abs(lx) + radius;
    const pz = b.halfZ - Math.abs(lz) + radius;
    if (px < pz) plx = lx >= 0 ? px : -px;
    else plz = lz >= 0 ? pz : -pz;
  }

  // Transform push vector back to world XZ (Three.js rotation.y = yaw)
  pos.x += plx * cos + plz * sin;
  pos.z += -plx * sin + plz * cos;
}

/**
 * Prevent walking straight off a steep vertical drop when trying to pass through solid walls.
 * Also runs 3 relaxation iterations for tight corners.
 */
export function resolveWorldCollision(pos: Vec3, radius = PLAYER_RADIUS, height = PLAYER_HEIGHT_STAND): void {
  for (let iter = 0; iter < 3; iter++) {
    for (const b of DUST2_MAP.solids) {
      resolveCircleAABB(pos, radius, height, b);
    }
    for (const ob of DUST2_MAP.orientedBoxes) {
      resolveCircleOBB(pos, radius, height, ob);
    }
  }
  // Absolute world safety clamp
  pos.x = Math.max(-45.5, Math.min(45.5, pos.x));
  pos.z = Math.max(-43.5, Math.min(45.5, pos.z));
}

export interface RayHit {
  t: number;
  point: Vec3;
  normal: Vec3;
  material: SurfaceMaterial;
  penetrable: boolean;
}

/**
 * Analytic ray-vs-AABB intersection (slab method).
 */
export function rayIntersectAABB(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  xMin: number,
  yMin: number,
  zMin: number,
  xMax: number,
  yMax: number,
  zMax: number,
  maxDist: number
): { t: number; nx: number; ny: number; nz: number } | null {
  let tMin = 0;
  let tMax = maxDist;
  let nx = 0, ny = 0, nz = 0;

  if (Math.abs(dx) < 1e-8) {
    if (ox < xMin || ox > xMax) return null;
  } else {
    const inv = 1 / dx;
    let t1 = (xMin - ox) * inv;
    let t2 = (xMax - ox) * inv;
    let s = -1;
    if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; s = 1; }
    if (t1 > tMin) { tMin = t1; nx = s; ny = 0; nz = 0; }
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }

  if (Math.abs(dy) < 1e-8) {
    if (oy < yMin || oy > yMax) return null;
  } else {
    const inv = 1 / dy;
    let t1 = (yMin - oy) * inv;
    let t2 = (yMax - oy) * inv;
    let s = -1;
    if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; s = 1; }
    if (t1 > tMin) { tMin = t1; nx = 0; ny = s; nz = 0; }
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }

  if (Math.abs(dz) < 1e-8) {
    if (oz < zMin || oz > zMax) return null;
  } else {
    const inv = 1 / dz;
    let t1 = (zMin - oz) * inv;
    let t2 = (zMax - oz) * inv;
    let s = -1;
    if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; s = 1; }
    if (t1 > tMin) { tMin = t1; nx = 0; ny = 0; nz = s; }
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }

  if (tMin <= 0 || tMin > maxDist) return null;
  return { t: tMin, nx, ny, nz };
}

/**
 * Analytic ray-vs-Y-rotated-OBB intersection.
 */
export function rayIntersectOBB(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  box: { cx: number; cy: number; cz: number; halfX: number; halfY: number; halfZ: number; yaw: number },
  maxDist: number
): { t: number; nx: number; ny: number; nz: number } | null {
  const cos = Math.cos(box.yaw);
  const sin = Math.sin(box.yaw);

  const rx = ox - box.cx;
  const ry = oy - box.cy;
  const rz = oz - box.cz;

  // Transform origin and direction into OBB local frame (inverse of Three.js rotation.y = yaw)
  const lox = rx * cos - rz * sin;
  const loz = rx * sin + rz * cos;
  const ldx = dx * cos - dz * sin;
  const ldz = dx * sin + dz * cos;

  const hit = rayIntersectAABB(
    lox, ry, loz,
    ldx, dy, ldz,
    -box.halfX, -box.halfY, -box.halfZ,
    box.halfX, box.halfY, box.halfZ,
    maxDist
  );
  if (!hit) return null;

  // Rotate normal back to world space (Three.js rotation.y = yaw)
  return {
    t: hit.t,
    nx: hit.nx * cos + hit.nz * sin,
    ny: hit.ny,
    nz: -hit.nx * sin + hit.nz * cos,
  };
}

export function raycastHitbox(
  origin: Vec3,
  dir: Vec3,
  hb: Hitbox,
  maxDist: number
): { t: number; point: Vec3; normal: Vec3 } | null {
  const hit = rayIntersectOBB(origin.x, origin.y, origin.z, dir.x, dir.y, dir.z, hb, maxDist);
  if (!hit) return null;
  return {
    t: hit.t,
    point: {
      x: origin.x + dir.x * hit.t,
      y: origin.y + dir.y * hit.t,
      z: origin.z + dir.z * hit.t,
    },
    normal: { x: hit.nx, y: hit.ny, z: hit.nz },
  };
}

/**
 * Raycast against all map solid walls, angled wooden doors, floors, and ramps.
 * If ignorePenetrable is true, skips wooden Mid/Long/B doors (used for wallbangs).
 */
export function raycastMap(
  origin: Vec3,
  dir: Vec3,
  maxDist: number,
  options?: { ignorePenetrable?: boolean }
): RayHit | null {
  let closest: RayHit | null = null;
  let bestT = maxDist;

  for (const b of DUST2_MAP.solids) {
    if (b.decorative) continue;
    if (options?.ignorePenetrable && b.penetrable) continue;
    const hit = rayIntersectAABB(
      origin.x, origin.y, origin.z,
      dir.x, dir.y, dir.z,
      b.xMin, b.yMin, b.zMin,
      b.xMax, b.yMax, b.zMax,
      bestT
    );
    if (hit && hit.t < bestT) {
      bestT = hit.t;
      closest = {
        t: hit.t,
        point: { x: origin.x + dir.x * hit.t, y: origin.y + dir.y * hit.t, z: origin.z + dir.z * hit.t },
        normal: { x: hit.nx, y: hit.ny, z: hit.nz },
        material: b.material,
        penetrable: Boolean(b.penetrable),
      };
    }
  }

  for (const ob of DUST2_MAP.orientedBoxes) {
    if (options?.ignorePenetrable && ob.penetrable) continue;
    const hit = rayIntersectOBB(
      origin.x, origin.y, origin.z,
      dir.x, dir.y, dir.z,
      ob,
      bestT
    );
    if (hit && hit.t < bestT) {
      bestT = hit.t;
      closest = {
        t: hit.t,
        point: { x: origin.x + dir.x * hit.t, y: origin.y + dir.y * hit.t, z: origin.z + dir.z * hit.t },
        normal: { x: hit.nx, y: hit.ny, z: hit.nz },
        material: ob.material,
        penetrable: Boolean(ob.penetrable),
      };
    }
  }

  // Floors
  if (dir.y < -1e-6) {
    for (const f of DUST2_MAP.floors) {
      const t = (f.y - origin.y) / dir.y;
      if (t > 0 && t < bestT) {
        const px = origin.x + dir.x * t;
        const pz = origin.z + dir.z * t;
        if (px >= f.xMin && px <= f.xMax && pz >= f.zMin && pz <= f.zMax) {
          bestT = t;
          closest = {
            t,
            point: { x: px, y: f.y, z: pz },
            normal: { x: 0, y: 1, z: 0 },
            material: f.material,
            penetrable: false,
          };
        }
      }
    }
  }

  // Ramps (approximate as plane intersection clipped to XZ bounds)
  for (const r of DUST2_MAP.ramps) {
    let slope = 0;
    let baseH = r.yStart;
    if (r.axis === 'x') {
      slope = (r.yEnd - r.yStart) / (r.xMax - r.xMin);
      // Plane: y - (yStart + slope*(x - xMin)) = 0
      const denom = dir.y - slope * dir.x;
      if (Math.abs(denom) > 1e-6) {
        const t = (baseH + slope * (origin.x - r.xMin) - origin.y) / denom;
        if (t > 0 && t < bestT) {
          const px = origin.x + dir.x * t;
          const pz = origin.z + dir.z * t;
          if (px >= r.xMin && px <= r.xMax && pz >= r.zMin && pz <= r.zMax) {
            bestT = t;
            const len = Math.hypot(slope, 1);
            closest = {
              t,
              point: { x: px, y: origin.y + dir.y * t, z: pz },
              normal: { x: -slope / len, y: 1 / len, z: 0 },
              material: r.material,
              penetrable: false,
            };
          }
        }
      }
    } else {
      slope = (r.yEnd - r.yStart) / (r.zMax - r.zMin);
      const denom = dir.y - slope * dir.z;
      if (Math.abs(denom) > 1e-6) {
        const t = (baseH + slope * (origin.z - r.zMin) - origin.y) / denom;
        if (t > 0 && t < bestT) {
          const px = origin.x + dir.x * t;
          const pz = origin.z + dir.z * t;
          if (px >= r.xMin && px <= r.xMax && pz >= r.zMin && pz <= r.zMax) {
            bestT = t;
            const len = Math.hypot(slope, 1);
            closest = {
              t,
              point: { x: px, y: origin.y + dir.y * t, z: pz },
              normal: { x: 0, y: 1 / len, z: -slope / len },
              material: r.material,
              penetrable: false,
            };
          }
        }
      }
    }
  }

  return closest;
}

/**
 * Check clear line-of-sight between two world points.
 * Doors block sight so AI won't stare blindly through wood panels!
 */
export function hasLineOfSight(from: Vec3, to: Vec3): boolean {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dz = to.z - from.z;
  const dist = Math.hypot(dx, dy, dz);
  if (dist < 0.05) return true;
  const dir = { x: dx / dist, y: dy / dist, z: dz / dist };
  const hit = raycastMap(from, dir, dist - 0.15);
  return hit === null;
}

/**
 * Compute world-space Hitboxes matching the procedural humanoid character rig.
 */
export function getCharacterHitboxes(
  pos: Vec3,
  yaw: number,
  crouchAmount: number,
  _walkPhase = 0
): Hitbox[] {
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  const toWorld = (lx: number, ly: number, lz: number) => ({
    x: pos.x + lx * cos + lz * sin,
    y: pos.y + ly,
    z: pos.z - lx * sin + lz * cos,
  });

  const drop = crouchAmount * 0.44;
  const headCenter = toWorld(0, 1.62 - drop, -0.02);
  const chestCenter = toWorld(0, 1.24 - drop * 0.85, 0);
  const stomachCenter = toWorld(0, 0.94 - drop * 0.72, 0);
  const leftArmCenter = toWorld(-0.29, 1.19 - drop * 0.85, -0.08);
  const rightArmCenter = toWorld(0.29, 1.19 - drop * 0.85, -0.08);
  const leftLegCenter = toWorld(-0.12, 0.42 - drop * 0.25, 0);
  const rightLegCenter = toWorld(0.12, 0.42 - drop * 0.25, 0);

  return [
    { zone: 'head', cx: headCenter.x, cy: headCenter.y, cz: headCenter.z, halfX: 0.16, halfY: 0.175, halfZ: 0.16, yaw },
    { zone: 'chest', cx: chestCenter.x, cy: chestCenter.y, cz: chestCenter.z, halfX: 0.21, halfY: 0.21, halfZ: 0.15, yaw },
    { zone: 'stomach', cx: stomachCenter.x, cy: stomachCenter.y, cz: stomachCenter.z, halfX: 0.19, halfY: 0.15, halfZ: 0.14, yaw },
    { zone: 'arm', cx: leftArmCenter.x, cy: leftArmCenter.y, cz: leftArmCenter.z, halfX: 0.1, halfY: 0.22, halfZ: 0.18, yaw },
    { zone: 'arm', cx: rightArmCenter.x, cy: rightArmCenter.y, cz: rightArmCenter.z, halfX: 0.1, halfY: 0.22, halfZ: 0.18, yaw },
    { zone: 'leg', cx: leftLegCenter.x, cy: leftLegCenter.y, cz: leftLegCenter.z, halfX: 0.11, halfY: 0.42 - drop * 0.18, halfZ: 0.12, yaw },
    { zone: 'leg', cx: rightLegCenter.x, cy: rightLegCenter.y, cz: rightLegCenter.z, halfX: 0.11, halfY: 0.42 - drop * 0.18, halfZ: 0.12, yaw },
  ];
}

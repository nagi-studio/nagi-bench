// AABB 物理：移动解算、地面采样、射线检测。纯逻辑，不依赖 three。

import { CFG } from './config.ts';
import { terrainHeight } from './map/layout.ts';
import type { V3 } from './types.ts';

export interface Box {
  minX: number; minY: number; minZ: number;
  maxX: number; maxY: number; maxZ: number;
}

export function boxFromCenter(x: number, y: number, z: number, w: number, h: number, d: number): Box {
  return {
    minX: x - w / 2, maxX: x + w / 2,
    minY: y, maxY: y + h,
    minZ: z - d / 2, maxZ: z + d / 2,
  };
}

/** 射线 vs AABB（slab）。命中返回 t（>=0），未命中返回 -1。dir 需归一化。 */
export function rayBox(o: V3, d: V3, b: Box, maxT: number): number {
  let tmin = 0;
  let tmax = maxT;

  if (Math.abs(d.x) < 1e-9) {
    if (o.x < b.minX || o.x > b.maxX) return -1;
  } else {
    const inv = 1 / d.x;
    let t1 = (b.minX - o.x) * inv;
    let t2 = (b.maxX - o.x) * inv;
    if (t1 > t2) { const t = t1; t1 = t2; t2 = t; }
    if (t1 > tmin) tmin = t1;
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return -1;
  }
  if (Math.abs(d.y) < 1e-9) {
    if (o.y < b.minY || o.y > b.maxY) return -1;
  } else {
    const inv = 1 / d.y;
    let t1 = (b.minY - o.y) * inv;
    let t2 = (b.maxY - o.y) * inv;
    if (t1 > t2) { const t = t1; t1 = t2; t2 = t; }
    if (t1 > tmin) tmin = t1;
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return -1;
  }
  if (Math.abs(d.z) < 1e-9) {
    if (o.z < b.minZ || o.z > b.maxZ) return -1;
  } else {
    const inv = 1 / d.z;
    let t1 = (b.minZ - o.z) * inv;
    let t2 = (b.maxZ - o.z) * inv;
    if (t1 > t2) { const t = t1; t1 = t2; t2 = t; }
    if (t1 > tmin) tmin = t1;
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return -1;
  }
  return tmin;
}

export interface RayHit {
  t: number;
  index: number;
}

/** 对所有 AABB 做射线检测，返回最近命中 */
export function raycastBoxes(o: V3, d: V3, maxT: number, boxes: Box[]): RayHit | null {
  let best: RayHit | null = null;
  for (let i = 0; i < boxes.length; i++) {
    const t = rayBox(o, d, boxes[i], maxT);
    if (t >= 0 && (!best || t < best.t)) best = { t, index: i };
  }
  return best;
}

/** 两点间视线是否通畅（只测世界盒子） */
export function segmentClear(a: V3, b: V3, boxes: Box[]): boolean {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dz = b.z - a.z;
  const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (dist < 1e-6) return true;
  const d = { x: dx / dist, y: dy / dist, z: dz / dist };
  const hit = raycastBoxes(a, d, dist - 0.05, boxes);
  return hit === null;
}

/** 地面高度：地形 + 可站立的箱体顶面（顶面不高于 feetY + step） */
export function groundHeightAt(x: number, z: number, feetY: number, boxes: Box[], radius: number): number {
  let g = terrainHeight(x, z);
  const r = radius * 0.8;
  for (const b of boxes) {
    if (b.maxY > feetY + CFG.stepHeight) continue;
    if (b.maxY <= g) continue;
    if (x + r < b.minX || x - r > b.maxX || z + r < b.minZ || z - r > b.maxZ) continue;
    g = b.maxY;
  }
  return g;
}

export interface MoveState {
  pos: V3; // 脚部位置（原地修改）
  vy: number;
  grounded: boolean;
}

export interface MoveResult {
  grounded: boolean;
  hitWall: boolean;
}

/** 角色胶囊（以 AABB 近似）移动解算：水平分轴 + 台阶限制 + 垂直落地 */
export function moveBody(
  st: MoveState,
  vx: number,
  vz: number,
  dt: number,
  boxes: Box[],
): MoveResult {
  const r = CFG.radius;
  const height = CFG.height;
  const step = CFG.stepHeight;
  let hitWall = false;

  const collides = (x: number, z: number, feetY: number): boolean => {
    const y0 = feetY + 0.05;
    const y1 = feetY + height - 0.05;
    for (const b of boxes) {
      if (b.maxY <= feetY + step) continue; // 可跨上的矮障碍视为地面
      if (b.minY >= y1 || b.maxY <= y0) continue;
      if (x + r <= b.minX || x - r >= b.maxX) continue;
      if (z + r <= b.minZ || z - r >= b.maxZ) continue;
      return true;
    }
    return false;
  };

  const stepOk = (x: number, z: number, feetY: number): boolean => {
    const g = groundHeightAt(x, z, feetY, boxes, r);
    return g - feetY <= step;
  };

  // X 轴
  const nx = st.pos.x + vx * dt;
  if (!collides(nx, st.pos.z, st.pos.y) && stepOk(nx, st.pos.z, st.pos.y)) {
    st.pos.x = nx;
  } else if (Math.abs(vx) > 1e-6) {
    hitWall = true;
  }
  // Z 轴
  const nz = st.pos.z + vz * dt;
  if (!collides(st.pos.x, nz, st.pos.y) && stepOk(st.pos.x, nz, st.pos.y)) {
    st.pos.z = nz;
  } else if (Math.abs(vz) > 1e-6) {
    hitWall = true;
  }

  // 垂直
  st.vy -= CFG.gravity * dt;
  let ny = st.pos.y + st.vy * dt;
  const ground = groundHeightAt(st.pos.x, st.pos.z, Math.max(st.pos.y, ny), boxes, r);
  let grounded = false;
  if (st.vy <= 0 && ny <= ground) {
    ny = ground;
    st.vy = 0;
    grounded = true;
  }
  // 站在地面上时贴地（下坡/下台阶）
  if (!grounded && st.vy <= 0) {
    const g2 = groundHeightAt(st.pos.x, st.pos.z, st.pos.y, boxes, r);
    if (st.pos.y - g2 <= step && st.pos.y > g2) {
      ny = g2;
      st.vy = 0;
      grounded = true;
    }
  }
  st.pos.y = ny;

  return { grounded, hitWall };
}

/** 实体局部空间 hitbox 射线检测。yaw 为实体朝向。命中返回 {t, part} 或 null */
export function rayEntityHitboxes(
  o: V3,
  d: V3,
  maxT: number,
  feet: V3,
  yaw: number,
  hitboxes: { part: string; min: [number, number, number]; max: [number, number, number] }[],
): { t: number; part: string } | null {
  // 世界 -> 实体局部（绕 Y 轴旋转 -yaw）
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  const ox = o.x - feet.x;
  const oy = o.y - feet.y;
  const oz = o.z - feet.z;
  const lox = cos * ox - sin * oz;
  const loz = sin * ox + cos * oz;
  const ldx = cos * d.x - sin * d.z;
  const ldz = sin * d.x + cos * d.z;
  const lo = { x: lox, y: oy, z: loz };
  const ld = { x: ldx, y: d.y, z: ldz };

  let bestT = maxT;
  let bestPart: string | null = null;
  for (const hb of hitboxes) {
    const box: Box = {
      minX: hb.min[0], minY: hb.min[1], minZ: hb.min[2],
      maxX: hb.max[0], maxY: hb.max[1], maxZ: hb.max[2],
    };
    const t = rayBox(lo, ld, box, bestT);
    if (t >= 0 && t < bestT) {
      bestT = t;
      bestPart = hb.part;
    }
  }
  return bestPart ? { t: bestT, part: bestPart } : null;
}

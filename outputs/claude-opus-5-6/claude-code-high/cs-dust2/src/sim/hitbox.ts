import type { V3 } from '../core/math';
import type { HitPart } from './weapons';

/** 站立尺寸。渲染骨架（render/character.ts）与此共用同一套比例。 */
export const STAND_H = 1.78;
export const CROUCH_H = 1.28;
export const EYE_STAND = 1.62;
export const EYE_CROUCH = 1.14;
export const HALF_W = 0.32;

interface HBox {
  part: HitPart;
  x: number; y: number; z: number;
  hx: number; hy: number; hz: number;
}

/** 角色局部空间（-z 为正前方，脚底为原点） */
export const HITBOXES: HBox[] = [
  { part: 'head', x: 0, y: 1.64, z: -0.03, hx: 0.125, hy: 0.145, hz: 0.14 },
  { part: 'chest', x: 0, y: 1.3, z: 0, hx: 0.22, hy: 0.19, hz: 0.16 },
  { part: 'stomach', x: 0, y: 0.99, z: 0, hx: 0.19, hy: 0.12, hz: 0.15 },
  { part: 'arm', x: -0.27, y: 1.24, z: -0.16, hx: 0.075, hy: 0.2, hz: 0.24 },
  { part: 'arm', x: 0.27, y: 1.24, z: -0.12, hx: 0.075, hy: 0.2, hz: 0.22 },
  { part: 'leg', x: -0.12, y: 0.435, z: 0, hx: 0.1, hy: 0.435, hz: 0.15 },
  { part: 'leg', x: 0.12, y: 0.435, z: 0, hx: 0.1, hy: 0.435, hz: 0.15 },
];

export interface BodyPose {
  pos: V3;
  yaw: number;
  /** 0 站立 → 1 蹲下 */
  crouch: number;
}

/** 射线 vs 分区盒，返回最近部位 */
export function rayBody(o: V3, d: V3, body: BodyPose, maxT: number): { t: number; part: HitPart } | null {
  const rx = o.x - body.pos.x;
  const ry = o.y - body.pos.y;
  const rz = o.z - body.pos.z;
  // 粗筛：到身体轴线的水平距离
  const along = -(rx * d.x + rz * d.z) / Math.max(1e-6, d.x * d.x + d.z * d.z);
  const px = rx + d.x * Math.max(0, along);
  const pz = rz + d.z * Math.max(0, along);
  if (px * px + pz * pz > 0.45) return null;
  const c = Math.cos(body.yaw);
  const s = Math.sin(body.yaw);
  // 世界 → 局部：绕 y 旋转 -yaw
  const ox = rx * c - rz * s;
  const oz = rx * s + rz * c;
  const dx = d.x * c - d.z * s;
  const dz = d.x * s + d.z * c;
  const k = 1 - body.crouch * (1 - CROUCH_H / STAND_H);
  let best = maxT;
  let part: HitPart | null = null;
  for (const b of HITBOXES) {
    let t0 = 0;
    let t1 = best;
    const test = (oo: number, dd: number, lo: number, hi: number) => {
      if (Math.abs(dd) < 1e-9) return oo >= lo && oo <= hi;
      let a = (lo - oo) / dd;
      let e = (hi - oo) / dd;
      if (a > e) [a, e] = [e, a];
      if (a > t0) t0 = a;
      if (e < t1) t1 = e;
      return t0 <= t1;
    };
    if (!test(ox, dx, b.x - b.hx, b.x + b.hx)) continue;
    if (!test(ry, d.y, (b.y - b.hy) * k, (b.y + b.hy) * k)) continue;
    if (!test(oz, dz, b.z - b.hz, b.z + b.hz)) continue;
    if (t0 < best) {
      best = t0;
      part = b.part;
    }
  }
  return part ? { t: best, part } : null;
}

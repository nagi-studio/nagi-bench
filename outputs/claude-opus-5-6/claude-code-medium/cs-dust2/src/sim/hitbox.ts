import type { Vec3 } from './math';
import { rayBox } from './physics';
import type { Actor } from './types';
import type { HitZone } from './weapons';

interface Part { zone: HitZone; x0: number; y0: number; z0: number; x1: number; y1: number; z1: number }

/** 角色局部坐标（-Z 为前方），尺寸与 render/character.ts 的站姿比例一致 */
const PARTS: Part[] = [
  { zone: 'head', x0: -0.13, y0: 1.53, z0: -0.17, x1: 0.13, y1: 1.82, z1: 0.13 },
  { zone: 'chest', x0: -0.22, y0: 1.18, z0: -0.15, x1: 0.22, y1: 1.53, z1: 0.15 },
  { zone: 'stomach', x0: -0.19, y0: 0.9, z0: -0.13, x1: 0.19, y1: 1.18, z1: 0.13 },
  { zone: 'arm', x0: 0.19, y0: 1.1, z0: -0.38, x1: 0.34, y1: 1.5, z1: 0.1 },
  { zone: 'arm', x0: -0.34, y0: 1.1, z0: -0.5, x1: -0.19, y1: 1.5, z1: 0.1 },
  { zone: 'leg', x0: 0.02, y0: 0, z0: -0.15, x1: 0.2, y1: 0.9, z1: 0.15 },
  { zone: 'leg', x0: -0.2, y0: 0, z0: -0.15, x1: -0.02, y1: 0.9, z1: 0.15 },
];

export const STAND_H = 1.8;
export const CROUCH_H = 1.3;
export const eyeHeight = (a: Actor) => (a.crouching ? 1.18 : 1.66);

export interface ActorHit { t: number; zone: HitZone }

/** 把射线变换到角色局部空间后逐部位求交，取最近命中 */
export function rayActor(o: Vec3, d: Vec3, a: Actor, max: number): ActorHit | null {
  const dx = o.x - a.pos.x, dz = o.z - a.pos.z;
  // 粗筛：射线到角色轴线的水平距离
  const along = -(dx * d.x + dz * d.z);
  const h2 = d.x * d.x + d.z * d.z;
  if (h2 > 1e-6) {
    const t = along / h2;
    const px = dx + d.x * t, pz = dz + d.z * t;
    if (px * px + pz * pz > 0.5) return null;
  }
  const c = Math.cos(a.yaw), s = Math.sin(a.yaw);
  const lo = { x: dx * c - dz * s, y: o.y - a.pos.y, z: dx * s + dz * c };
  const ld = { x: d.x * c - d.z * s, y: d.y, z: d.x * s + d.z * c };
  const k = a.crouching ? CROUCH_H / STAND_H : 1;
  let best: ActorHit | null = null;
  for (const p of PARTS) {
    const h = rayBox(lo, ld, p.x0, p.y0 * k, p.z0, p.x1, p.y1 * k, p.z1, best ? best.t : max);
    if (h) best = { t: h.t, zone: p.zone };
  }
  return best;
}

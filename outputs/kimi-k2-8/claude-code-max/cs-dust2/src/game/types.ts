// 共享基础类型 —— 纯数据，不依赖 three，可在 Node 中直接测试。

export type Team = 'CT' | 'T';
export type Slot = 'primary' | 'secondary' | 'melee';
export type HitPart = 'head' | 'chest' | 'stomach' | 'armL' | 'armR' | 'legL' | 'legR';

export interface V3 {
  x: number;
  y: number;
  z: number;
}

export interface Zone {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
}

export function zoneContains(z: Zone, x: number, zz: number): boolean {
  return x >= z.x1 && x <= z.x2 && zz >= z.z1 && zz <= z.z2;
}

export function otherTeam(t: Team): Team {
  return t === 'CT' ? 'T' : 'CT';
}

export function v3(x: number, y: number, z: number): V3 {
  return { x, y, z };
}

export function dist2D(ax: number, az: number, bx: number, bz: number): number {
  const dx = ax - bx;
  const dz = az - bz;
  return Math.sqrt(dx * dx + dz * dz);
}

export function dist3D(a: V3, b: V3): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

export function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** 角度差，归一化到 [-PI, PI] */
export function angleDiff(a: number, b: number): number {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

/** yaw 约定：forward = (-sin(yaw), 0, -cos(yaw))，yaw=0 朝北(-z) */
export function forwardX(yaw: number): number {
  return -Math.sin(yaw);
}
export function forwardZ(yaw: number): number {
  return -Math.cos(yaw);
}

/** 从 from 指向 to 的 yaw */
export function yawTo(fromX: number, fromZ: number, toX: number, toZ: number): number {
  return Math.atan2(-(toX - fromX), -(toZ - fromZ));
}

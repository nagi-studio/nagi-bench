// Dust2 核心区域布局 —— 纯数据 + 栅格化，不依赖 three。
// 坐标系：x 东正西负，z 南正北负。CT 在北（z<0），T 在南（z>0）。单位：米。
//
// 连通结构（与 Dust2 走位一致）：
//   T出生点 ──┬── B洞(tunnels) ── B点 ── B门走廊 ──┐
//             ├── 中门(mid doors) ── 中路 ── 连接廊 ──┼── CT出生点 ── A斜坡 ── A点
//             └── 长走廊(long doors) ── A大 ──────────┘        ↑
//                        中路 ── 猫道楼梯 ── 猫道(高台) ──跳落──┘

import type { Zone } from '../types.ts';

export interface FloorRectDef {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  /** 地面高度（起点），ramp!=none 时从 h0 渐变到 h1 */
  h0: number;
  h1: number;
  ramp: 'none' | 'x' | 'z';
  name: string;
}

export interface ObstacleDef {
  x: number; // 中心
  z: number;
  y: number; // 底部
  w: number;
  h: number;
  d: number;
  kind: 'crate' | 'door' | 'ceiling' | 'prop';
  color?: number;
}

export interface WallBox {
  minX: number; minY: number; minZ: number;
  maxX: number; maxY: number; maxZ: number;
  color: number;
}

// ---------------------------------------------------------------------------
// 地面区域
// ---------------------------------------------------------------------------
export const FLOOR_RECTS: FloorRectDef[] = [
  { x1: -22, z1: 36, x2: 22, z2: 54, h0: 0, h1: 0, ramp: 'none', name: 'tspawn' },
  { x1: -44, z1: 38, x2: -22, z2: 46, h0: 0, h1: 0, ramp: 'none', name: 't_to_b' },
  { x1: -49, z1: 2, x2: -39, z2: 44, h0: 0, h1: 0, ramp: 'none', name: 'b_tunnels' },
  { x1: -58, z1: -24, x2: -26, z2: 4, h0: 0, h1: 0, ramp: 'none', name: 'bsite' },
  { x1: -26, z1: -18, x2: -4, z2: -10, h0: 0, h1: 0, ramp: 'none', name: 'b_doors' },
  { x1: -6, z1: -36, x2: 2, z2: -8, h0: 0, h1: 0, ramp: 'none', name: 'ct_b_corridor' },
  { x1: -10, z1: -52, x2: 46, z2: -36, h0: 0, h1: 0, ramp: 'none', name: 'ctspawn' },
  { x1: 2, z1: -36, x2: 10, z2: -4, h0: 0, h1: 0, ramp: 'none', name: 'connector' },
  { x1: -8, z1: -4, x2: 8, z2: 22, h0: 0, h1: 0, ramp: 'none', name: 'mid' },
  { x1: -6, z1: 22, x2: 6, z2: 40, h0: 0, h1: 0, ramp: 'none', name: 'mid_approach' },
  { x1: 22, z1: 38, x2: 46, z2: 46, h0: 0, h1: 0, ramp: 'none', name: 't_to_long' },
  { x1: 42, z1: 30, x2: 50, z2: 42, h0: 0, h1: 0, ramp: 'none', name: 'long_south' },
  { x1: 42, z1: 4, x2: 50, z2: 34, h0: 0, h1: 0, ramp: 'none', name: 'long_north' },
  { x1: 26, z1: -24, x2: 58, z2: 6, h0: 0, h1: 0, ramp: 'none', name: 'asite' },
  { x1: 8, z1: 2, x2: 16, z2: 10, h0: 0, h1: 2.6, ramp: 'x', name: 'cat_stairs' },
  { x1: 16, z1: 0, x2: 26, z2: 10, h0: 2.6, h1: 2.6, ramp: 'none', name: 'catwalk' },
  { x1: 34, z1: -36, x2: 44, z2: -24, h0: 0, h1: 0, ramp: 'none', name: 'a_ramp' },
];

// ---------------------------------------------------------------------------
// 障碍物（门体 / 箱子 / 顶棚）
// ---------------------------------------------------------------------------
const DOOR_H = 4.2;
const DOOR_T = 0.7;

export const OBSTACLES: ObstacleDef[] = [
  // 中门（双开门，中间留 2m 缝隙可通过）
  { x: -4.75, z: 22, y: 0, w: 6.5, h: DOOR_H, d: DOOR_T, kind: 'door', color: 0x8c6a3f },
  { x: 4.75, z: 22, y: 0, w: 6.5, h: DOOR_H, d: DOOR_T, kind: 'door', color: 0x8c6a3f },
  { x: 0, z: 22, y: 2.5, w: 3.2, h: DOOR_H - 2.5, d: DOOR_T, kind: 'door', color: 0x8c6a3f },
  // 长门（A大）
  { x: 43.25, z: 32, y: 0, w: 2.5, h: DOOR_H, d: DOOR_T, kind: 'door', color: 0x8c6a3f },
  { x: 48.75, z: 32, y: 0, w: 2.5, h: DOOR_H, d: DOOR_T, kind: 'door', color: 0x8c6a3f },
  { x: 46, z: 32, y: 2.5, w: 3.2, h: DOOR_H - 2.5, d: DOOR_T, kind: 'door', color: 0x8c6a3f },

  // 顶棚（B洞 / 中门 / 长门通道）
  { x: -44, z: 16, y: 3.3, w: 10.6, h: 0.5, d: 26, kind: 'ceiling', color: 0xb39a72 },
  { x: 0, z: 22, y: 3.3, w: 16.6, h: 0.5, d: 5.2, kind: 'ceiling', color: 0xb39a72 },
  { x: 46, z: 32, y: 3.3, w: 8.6, h: 0.5, d: 9.2, kind: 'ceiling', color: 0xb39a72 },

  // 中路箱子
  { x: 5, z: 9, y: 0, w: 1.6, d: 1.6, h: 1.3, kind: 'crate' },
  { x: -5, z: 0, y: 0, w: 1.2, d: 1.2, h: 1.0, kind: 'crate' },
  { x: -3.6, z: 0.2, y: 0, w: 1.0, d: 1.0, h: 0.8, kind: 'crate' },
  // A 点箱子（goose 双层 / ramp 箱 / 三点箱）
  { x: 53, z: -18, y: 0, w: 2.4, d: 2.4, h: 1.4, kind: 'crate' },
  { x: 53, z: -18, y: 1.4, w: 1.6, d: 1.6, h: 1.0, kind: 'crate' },
  { x: 36, z: -19, y: 0, w: 1.8, d: 1.8, h: 1.0, kind: 'crate' },
  { x: 41, z: -6, y: 0, w: 1.5, d: 1.5, h: 1.4, kind: 'crate' },
  { x: 42.6, z: -5.6, y: 0, w: 1.2, d: 1.2, h: 0.9, kind: 'crate' },
  { x: 30, z: 3, y: 0, w: 1.6, d: 1.6, h: 1.2, kind: 'crate' },
  // B 点箱子
  { x: -48, z: -16, y: 0, w: 2.6, d: 2.6, h: 1.4, kind: 'crate' },
  { x: -48, z: -16, y: 1.4, w: 1.7, d: 1.7, h: 1.0, kind: 'crate' },
  { x: -33, z: -3, y: 0, w: 1.5, d: 1.5, h: 1.1, kind: 'crate' },
  { x: -40, z: -20, y: 0, w: 1.8, d: 1.4, h: 1.0, kind: 'crate' },
  // B 洞箱子
  { x: -46.5, z: 20, y: 0, w: 1.4, d: 1.4, h: 1.2, kind: 'crate' },
  // 长走廊箱子
  { x: 48.3, z: 8, y: 0, w: 1.4, d: 1.4, h: 1.3, kind: 'crate' },
  // T 家 / CT 家杂物
  { x: -12, z: 50, y: 0, w: 1.4, d: 1.4, h: 1.2, kind: 'crate' },
  { x: 14, z: 50.5, y: 0, w: 1.2, d: 1.2, h: 0.9, kind: 'crate' },
  { x: 0, z: -40, y: 0, w: 1.5, d: 1.5, h: 1.1, kind: 'crate' },
  // 猫道上的箱子
  { x: 21, z: 8.2, y: 2.6, w: 1.2, d: 1.2, h: 1.0, kind: 'crate' },
  // A 斜坡装饰箱
  { x: 36, z: -30, y: 0, w: 1.4, d: 1.4, h: 1.1, kind: 'crate' },
];

// ---------------------------------------------------------------------------
// 栅格化
// ---------------------------------------------------------------------------
export const GRID = {
  ox: -62,
  oz: -56,
  cs: 1,
  w: 124,
  h: 112,
};

export const WALL_HEIGHT = 4.6;

export interface BuiltMap {
  /** 地面可走（未考虑障碍） */
  floorWalk: Uint8Array;
  /** 导航可走（含障碍剔除） */
  navWalk: Uint8Array;
  /** 每格地面高度 */
  height: Float32Array;
  walls: WallBox[];
  obstacles: ObstacleDef[];
  zones: {
    aSite: Zone;
    bSite: Zone;
    tSpawn: Zone;
    ctSpawn: Zone;
  };
  spawns: {
    T: { x: number; z: number; yaw: number }[];
    CT: { x: number; z: number; yaw: number }[];
  };
  routes: {
    toA_long: { x: number; z: number }[];
    toA_cat: { x: number; z: number }[];
    toB: { x: number; z: number }[];
    mid: { x: number; z: number }[];
  };
  ctSpots: {
    A: { x: number; z: number; yaw: number }[];
    B: { x: number; z: number; yaw: number }[];
    mid: { x: number; z: number; yaw: number }[];
  };
}

export function floorHeightAt(def: FloorRectDef, x: number, z: number): number {
  if (def.ramp === 'none') return def.h0;
  let t: number;
  if (def.ramp === 'x') t = (x - def.x1) / (def.x2 - def.x1);
  else t = (z - def.z1) / (def.z2 - def.z1);
  t = Math.max(0, Math.min(1, t));
  return def.h0 + (def.h1 - def.h0) * t;
}

export function buildMap(): BuiltMap {
  const { ox, oz, cs, w, h } = GRID;
  const floorWalk = new Uint8Array(w * h);
  const navWalk = new Uint8Array(w * h);
  const height = new Float32Array(w * h);

  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const cx = ox + (i + 0.5) * cs;
      const cz = oz + (j + 0.5) * cs;
      let walk = 0;
      let hh = 0;
      for (const r of FLOOR_RECTS) {
        if (cx >= r.x1 && cx <= r.x2 && cz >= r.z1 && cz <= r.z2) {
          walk = 1;
          const rh = floorHeightAt(r, cx, cz);
          if (rh > hh) hh = rh;
        }
      }
      floorWalk[j * w + i] = walk;
      height[j * w + i] = hh;
      navWalk[j * w + i] = walk;
    }
  }

  // 障碍剔除导航格：障碍垂直范围与 [地面, 地面+2] 相交则不可走
  for (const ob of OBSTACLES) {
    if (ob.kind === 'ceiling') continue;
    const inflate = 0.32;
    const minX = ob.x - ob.w / 2 - inflate;
    const maxX = ob.x + ob.w / 2 + inflate;
    const minZ = ob.z - ob.d / 2 - inflate;
    const maxZ = ob.z + ob.d / 2 + inflate;
    const i0 = Math.max(0, Math.floor((minX - ox) / cs));
    const i1 = Math.min(w - 1, Math.floor((maxX - ox) / cs));
    const j0 = Math.max(0, Math.floor((minZ - oz) / cs));
    const j1 = Math.min(h - 1, Math.floor((maxZ - oz) / cs));
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const cx = ox + (i + 0.5) * cs;
        const cz = oz + (j + 0.5) * cs;
        if (cx < minX || cx > maxX || cz < minZ || cz > maxZ) continue;
        const gh = height[j * w + i];
        if (ob.y < gh + 2.0 && ob.y + ob.h > gh + 0.3) navWalk[j * w + i] = 0;
      }
    }
  }

  // 墙体生成：floorWalk 格的不可走邻居边上生成墙段，按行/列合并
  const palette = [0xc9b18c, 0xbfa87f, 0xd4bd96, 0xbba27a];
  const walls: WallBox[] = [];
  const T = 0.5; // 墙厚
  const isFloor = (i: number, j: number) =>
    i >= 0 && i < w && j >= 0 && j < h && floorWalk[j * w + i] === 1;

  // 东西向边界（墙沿 z 方向延伸）：边界线 x = ox + i*cs，分隔 (i-1,j) 与 (i,j)
  for (let i = 0; i <= w; i++) {
    let runStart = -1;
    for (let j = 0; j <= h; j++) {
      const leftFloor = isFloor(i - 1, j);
      const rightFloor = isFloor(i, j);
      const need = j < h && leftFloor !== rightFloor;
      if (need && runStart < 0) runStart = j;
      if (!need && runStart >= 0) {
        const x = ox + i * cs;
        walls.push({
          minX: x - T / 2, maxX: x + T / 2,
          minZ: oz + runStart * cs, maxZ: oz + j * cs,
          minY: -0.5, maxY: WALL_HEIGHT,
          color: palette[(i * 31 + runStart) % palette.length],
        });
        runStart = -1;
      }
    }
  }
  // 南北向边界（墙沿 x 方向延伸）：边界线 z = oz + j*cs
  for (let j = 0; j <= h; j++) {
    let runStart = -1;
    for (let i = 0; i <= w; i++) {
      const upFloor = isFloor(i, j - 1);
      const downFloor = isFloor(i, j);
      const need = i < w && upFloor !== downFloor;
      if (need && runStart < 0) runStart = i;
      if (!need && runStart >= 0) {
        const z = oz + j * cs;
        walls.push({
          minX: ox + runStart * cs, maxX: ox + i * cs,
          minZ: z - T / 2, maxZ: z + T / 2,
          minY: -0.5, maxY: WALL_HEIGHT,
          color: palette[(j * 17 + runStart) % palette.length],
        });
        runStart = -1;
      }
    }
  }

  return {
    floorWalk,
    navWalk,
    height,
    walls,
    obstacles: OBSTACLES,
    zones: {
      aSite: { x1: 30, z1: -20, x2: 48, z2: 2 },
      bSite: { x1: -54, z1: -20, x2: -32, z2: 0 },
      tSpawn: { x1: -22, z1: 36, x2: 22, z2: 54 },
      ctSpawn: { x1: -10, z1: -52, x2: 46, z2: -36 },
    },
    spawns: {
      T: [
        { x: -6, z: 48, yaw: 0 },
        { x: -2, z: 50, yaw: 0 },
        { x: 3, z: 48, yaw: 0 },
        { x: 7, z: 50, yaw: 0 },
        { x: 0, z: 45, yaw: 0 },
      ],
      CT: [
        { x: 4, z: -44, yaw: Math.PI },
        { x: 9, z: -46, yaw: Math.PI },
        { x: 14, z: -44, yaw: Math.PI },
        { x: 19, z: -46, yaw: Math.PI },
        { x: 24, z: -44, yaw: Math.PI },
      ],
    },
    routes: {
      toA_long: [
        { x: 34, z: 42 },
        { x: 46, z: 36 },
        { x: 46, z: 10 },
      ],
      toA_cat: [
        { x: 0, z: 30 },
        { x: 0, z: 10 },
        { x: 12, z: 6 },
        { x: 21, z: 5 },
      ],
      toB: [
        { x: -33, z: 42 },
        { x: -44, z: 30 },
        { x: -44, z: 8 },
      ],
      mid: [
        { x: 0, z: 30 },
        { x: 0, z: 8 },
      ],
    },
    ctSpots: {
      A: [
        { x: 44, z: -16, yaw: Math.PI },
        { x: 33, z: -8, yaw: Math.PI * 0.75 },
        { x: 52, z: -10, yaw: Math.PI },
      ],
      B: [
        { x: -48, z: -12, yaw: 0 },
        { x: -36, z: -8, yaw: 0.3 },
        { x: -44, z: -2, yaw: 0 },
      ],
      mid: [{ x: 6, z: -26, yaw: 0 }],
    },
  };
}

export const MAP = buildMap();

/** 世界坐标 -> 格索引，越界返回 -1 */
export function cellIndex(x: number, z: number): number {
  const i = Math.floor((x - GRID.ox) / GRID.cs);
  const j = Math.floor((z - GRID.oz) / GRID.cs);
  if (i < 0 || i >= GRID.w || j < 0 || j >= GRID.h) return -1;
  return j * GRID.w + i;
}

/** 地形高度（不含箱体等障碍顶面） */
export function terrainHeight(x: number, z: number): number {
  const idx = cellIndex(x, z);
  if (idx < 0) return 0;
  return MAP.height[idx];
}

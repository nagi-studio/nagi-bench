import { V3, hash2, v3 } from './math';

/**
 * 原创地图「藏红花之门」。
 * 1m 网格高度场：NaN = 实心墙，其余为该格地面高度；再叠加箱体（箱子/门/屋顶）。
 * 物理、寻路、渲染、小地图全部从这一份数据派生，因此不会互相错位。
 * 坐标：x 向东 0..96，z 向南 0..76。攻方在西，守方在东。
 */
export const MAP_W = 96;
export const MAP_D = 76;

export type SolidKind = 'floor' | 'wall' | 'crate' | 'sack' | 'vat' | 'gate' | 'lintel' | 'roof';
export interface Box {
  x0: number; y0: number; z0: number; x1: number; y1: number; z1: number;
  kind: SolidKind; tint?: number;
}
export type Site = 'A' | 'B';
export interface Zone { id: string; name: string; label: string; x0: number; z0: number; x1: number; z1: number }

const floor = new Float32Array(MAP_W * MAP_D).fill(NaN);
const idx = (x: number, z: number) => z * MAP_W + x;

/** 含端点的矩形开凿 */
function carve(x0: number, z0: number, x1: number, z1: number, h: number) {
  for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) floor[idx(x, z)] = h;
}
const fill = (x0: number, z0: number, x1: number, z1: number) => carve(x0, z0, x1, z1, NaN);

// ── 攻方营地及三个出口 ─────────────────────────────
carve(3, 28, 18, 46, 1.2);
carve(19, 35, 19, 41, 0.8); carve(20, 35, 20, 41, 0.4); carve(21, 35, 23, 41, 0);
carve(8, 47, 13, 47, 0.8); carve(8, 48, 13, 48, 0.4); carve(8, 49, 13, 57, 0);
carve(6, 27, 11, 27, 0.8); carve(6, 26, 11, 26, 0.4); carve(6, 14, 11, 25, 0);
// ── 南线：长堤 ─────────────────────────────
carve(8, 58, 62, 66, 0);
fill(22, 58, 23, 60); fill(22, 65, 23, 66); // 拱门收窄
carve(36, 55, 42, 57, 0);
carve(52, 67, 60, 67, -0.4); carve(52, 68, 60, 71, -0.8);
carve(63, 58, 63, 65, 0.4); carve(64, 58, 64, 65, 0.8); carve(65, 58, 65, 65, 1.2); carve(66, 58, 67, 65, 1.6);
// ── A 点：染坊 ───────────────────────────────────
carve(68, 50, 86, 68, 1.6);
// ── 中庭 + 铜门 ──────────────────────────────────
carve(24, 33, 53, 42, 0);
carve(54, 36, 55, 39, 0);
carve(56, 33, 66, 42, 0);
carve(67, 35, 71, 42, 0);
// ── 高渠：比中庭高 2m ──────────────────────
carve(30, 43, 32, 47, 0);
for (let i = 0; i < 5; i++) carve(33 + i, 43, 33 + i, 47, 0.4 * (i + 1));
carve(38, 43, 52, 47, 2); carve(53, 44, 70, 47, 2); carve(64, 48, 70, 49, 2);
// ── 守方庭院 ────────────────────────────────────
carve(72, 28, 90, 44, 0);
carve(78, 45, 83, 46, 0); carve(78, 47, 83, 47, 0.4); carve(78, 48, 83, 48, 0.8); carve(78, 49, 83, 49, 1.2);
carve(73, 25, 76, 27, 0);
// ── 北线：蓄水隧道 ──────────────────────────
carve(6, 8, 33, 13, 0); carve(27, 14, 33, 20, 0); carve(34, 15, 55, 19, 0);
carve(34, 20, 37, 32, 0); // 通往中庭的下水支线
// ── B 点：盐仓 ───────────────────────────────────
carve(56, 5, 76, 24, 0);
carve(64, 5, 72, 10, 0.8); carve(64, 11, 72, 11, 0.4);
carve(60, 25, 63, 32, 0);

export const floorAt = (x: number, z: number) => {
  const cx = Math.floor(x), cz = Math.floor(z);
  return cx < 0 || cz < 0 || cx >= MAP_W || cz >= MAP_D ? NaN : floor[idx(cx, cz)];
};
export const wallHeight = (x: number, z: number) =>
  5.6 + Math.floor(hash2(Math.floor(x / 9), Math.floor(z / 8)) * 4) * 0.9;

export const boxes: Box[] = [];

/** 贪心合并同高度格子为 AABB，数量从 7000+ 降到几百 */
function mergeCells() {
  const key = new Float32Array(MAP_W * MAP_D);
  for (let z = 0; z < MAP_D; z++) for (let x = 0; x < MAP_W; x++) {
    const h = floor[idx(x, z)];
    key[idx(x, z)] = Number.isNaN(h) ? 100 + wallHeight(x, z) : h;
  }
  const used = new Uint8Array(MAP_W * MAP_D);
  for (let z = 0; z < MAP_D; z++) for (let x = 0; x < MAP_W; x++) {
    if (used[idx(x, z)]) continue;
    const k = key[idx(x, z)];
    let w = 1;
    while (x + w < MAP_W && !used[idx(x + w, z)] && key[idx(x + w, z)] === k) w++;
    let d = 1;
    grow: while (z + d < MAP_D) {
      for (let i = 0; i < w; i++) if (used[idx(x + i, z + d)] || key[idx(x + i, z + d)] !== k) break grow;
      d++;
    }
    for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) used[idx(x + i, z + j)] = 1;
    const wall = k >= 50;
    boxes.push({ x0: x, z0: z, x1: x + w, z1: z + d, y0: -4, y1: wall ? k - 100 : k, kind: wall ? 'wall' : 'floor' });
  }
}
mergeCells();

/** 放在所在格地面上的物件 */
function prop(kind: SolidKind, x: number, z: number, w: number, d: number, h: number, lift = 0, tint = 0) {
  const base = floorAt(x + 0.01, z + 0.01) + lift;
  boxes.push({ x0: x, z0: z, x1: x + w, z1: z + d, y0: base, y1: base + h, kind, tint });
}
const crate = (x: number, z: number, s = 1, h = s, lift = 0, tint = 0) => prop('crate', x, z, s, s, h, lift, tint);

// A 点
prop('vat', 72, 53, 2, 2, 1, 0, 0); prop('vat', 72, 56, 2, 2, 1, 0, 1); prop('vat', 82, 63, 2, 2, 1, 0, 2);
crate(76, 59, 2); crate(76, 59, 1, 1, 2); crate(78, 60, 1); crate(83, 55, 2, 1.6); crate(70, 66, 2);
// 长堤
crate(34, 58, 2); crate(36, 59, 1); crate(48, 64, 2, 1.4); prop('sack', 27, 65, 3, 1, 1.1); crate(58, 58, 2);
// 中庭
crate(29, 33, 2); crate(44, 40, 2, 1.4); crate(48, 33, 1); prop('sack', 38, 36, 2, 1, 1);
crate(60, 40, 2); crate(68, 37, 2, 2.4); prop('sack', 64, 33, 2, 1, 1.1);
// 高渠
crate(57, 44, 1, 1.1); crate(69, 44, 1, 1);
// 隧道
crate(18, 12, 1); crate(24, 8, 2, 1.4); crate(31, 19, 1); crate(44, 15, 1, 1.1);
// B 点
prop('sack', 61, 13, 3, 1, 1.1, 0, 1); crate(68, 14, 2); crate(70, 14, 1); crate(68, 14, 1, 1, 2);
crate(58, 6, 2); prop('sack', 73, 18, 1, 3, 1.2, 0, 1); crate(58, 21, 2, 1.5); crate(66, 5, 2, 1.2);
// 出生点
crate(4, 29, 2); crate(15, 44, 2); prop('sack', 4, 38, 1, 3, 1); crate(87, 29, 2); crate(86, 42, 2, 1.4);
prop('vat', 80, 33, 2, 2, 1, 0, 1);

// 铜门：两扇门体半开，中间 2m 可穿行
boxes.push({ x0: 54.2, x1: 54.45, z0: 36, z1: 37, y0: 0, y1: 3.6, kind: 'gate' });
boxes.push({ x0: 55.55, x1: 55.8, z0: 39, z1: 40, y0: 0, y1: 3.6, kind: 'gate' });
const lintel = (x0: number, z0: number, x1: number, z1: number, y0: number, y1: number) =>
  boxes.push({ x0, z0, x1, z1, y0, y1, kind: 'lintel' });
lintel(54, 36, 56, 40, 3.6, 6.4);
lintel(22, 61, 24, 65, 3.6, 6); // 长堤拱门
lintel(60, 27, 64, 29, 3.2, 6); lintel(73, 25, 77, 27, 3.2, 6); // B 侧门
// 隧道顶
const roof = (x0: number, z0: number, x1: number, z1: number) =>
  boxes.push({ x0, z0, x1: x1 + 1, z1: z1 + 1, y0: 3.3, y1: 3.9, kind: 'roof' });
roof(12, 8, 33, 13); roof(27, 14, 33, 20); roof(34, 15, 55, 19); roof(34, 20, 37, 32);

export const ZONES: Zone[] = [
  { id: 'tspawn', name: '驼队营地 · 攻方出生点', label: '攻', x0: 3, z0: 28, x1: 19, z1: 47 },
  { id: 'ctspawn', name: '卫戍庭院 · 守方出生点', label: '守', x0: 72, z0: 28, x1: 91, z1: 45 },
  { id: 'asite', name: '染坊 · A 点', label: 'A', x0: 68, z0: 50, x1: 87, z1: 69 },
  { id: 'bsite', name: '盐仓 · B 点', label: 'B', x0: 56, z0: 5, x1: 77, z1: 25 },
  { id: 'cat', name: '高渠', label: '高渠', x0: 30, z0: 43, x1: 71, z1: 50 },
  { id: 'gate', name: '铜门', label: '铜门', x0: 51, z0: 33, x1: 58, z1: 43 },
  { id: 'mid', name: '中庭', label: '', x0: 19, z0: 33, x1: 72, z1: 43 },
  { id: 'long', name: '长堤', label: '长堤', x0: 8, z0: 47, x1: 68, z1: 72 },
  { id: 'lower', name: '下水支线', label: '', x0: 34, z0: 20, x1: 38, z1: 33 },
  { id: 'tunnel', name: '蓄水隧道', label: '隧道', x0: 6, z0: 8, x1: 56, z1: 28 },
  { id: 'bdoor', name: '盐仓侧门', label: '', x0: 60, z0: 25, x1: 77, z1: 33 },
  { id: 'aramp', name: '染坊坡道', label: '', x0: 78, z0: 45, x1: 84, z1: 50 },
];
export const zoneAt = (p: V3) => ZONES.find(z => p.x >= z.x0 && p.x < z.x1 && p.z >= z.z0 && p.z < z.z1) ?? null;

/** 可安放范围 */
export const BOMB_SITES: Record<Site, { x0: number; z0: number; x1: number; z1: number }> = {
  A: { x0: 70, z0: 52, x1: 84, z1: 66 },
  B: { x0: 58, z0: 6, x1: 74, z1: 22 },
};
export function siteAt(p: V3): Site | null {
  for (const s of ['A', 'B'] as const) {
    const b = BOMB_SITES[s];
    if (p.x >= b.x0 && p.x <= b.x1 && p.z >= b.z0 && p.z <= b.z1) return s;
  }
  return null;
}

const at = (x: number, z: number) => v3(x, floorAt(x, z), z);
export const SPAWNS = {
  T: [at(11, 36.5), at(8.5, 33.5), at(8.5, 40.5), at(13.5, 32.5), at(13.5, 41.5)],
  CT: [at(84.5, 37.5), at(86.5, 34.5), at(86.5, 39.5), at(79.5, 39.5), at(78.5, 31.5)],
};
export interface HoldSpot { pos: V3; look: V3 }
const hold = (x: number, z: number, lx: number, lz: number): HoldSpot => ({ pos: at(x, z), look: at(lx, lz) });

/** 守方驻防点：位置 + 枪线朝向 */
export const HOLDS: Record<Site | 'M', HoldSpot[]> = {
  A: [hold(81.5, 58.5, 64.5, 61.5), hold(75.5, 62.5, 60.5, 62.5), hold(79.5, 53.5, 67.5, 47.5), hold(84.5, 65.5, 67.5, 61.5), hold(75.5, 51.5, 60.5, 46)],
  B: [hold(71.5, 9.5, 55.5, 17.5), hold(71.5, 16.5, 55.5, 17.5), hold(75.5, 22.5, 56.5, 17.5), hold(65.5, 8.5, 56.5, 17.5), hold(62.5, 22.5, 55.5, 17.5)],
  M: [hold(63.5, 38.5, 50.5, 38), hold(62.5, 35.5, 54.5, 38), hold(58.5, 41.5, 54.5, 37.5)],
};
export const PLANT_SPOTS: Record<Site, V3[]> = {
  A: [at(75.5, 57.5), at(79.5, 58.5), at(74.5, 60.5), at(80.5, 61.5)],
  B: [at(66.5, 12.5), at(66.5, 16.5), at(71.5, 12.5), at(64.5, 18.5)],
};
/** 攻方路线（途经点） */
export const ROUTES: Record<Site, Record<string, V3[]>> = {
  A: {
    long: [at(10.5, 54.5), at(30.5, 62.5), at(56.5, 62.5), at(66.5, 61.5)],
    cat: [at(26.5, 38.5), at(31.5, 45.5), at(50.5, 45.5), at(66.5, 46.5)],
  },
  B: {
    tunnel: [at(8.5, 20.5), at(22.5, 11.5), at(30.5, 16.5), at(52.5, 17.5)],
    lower: [at(26.5, 38.5), at(35.5, 28.5), at(40.5, 17.5), at(53.5, 17.5)],
    mid: [at(26.5, 38.5), at(46.5, 37.5), at(57.5, 38), at(61.5, 29.5)],
  },
};

import type { Rect, SiteId, Team, Vec2 } from './types';

// ---------------------------------------------------------------------------
// DUST2 — core layout, built on a 2m occupancy grid.
// All coordinates are metres. +X is east, +Z is south, +Y is up.
// ---------------------------------------------------------------------------
export const CELL = 2;
export const WORLD = { minX: -58, maxX: 66, minZ: -54, maxZ: 52 };
export const GRID_COLS = (WORLD.maxX - WORLD.minX) / CELL; // 62
export const GRID_ROWS = (WORLD.maxZ - WORLD.minZ) / CELL; // 53
export const WALL_HEIGHT = 5.6;

export interface ZoneDef {
  id: string;
  name: string;
  en: string;
  rect: Rect;
  style: FloorStyle;
  label?: Vec2;
  labelSize?: number;
  showLabel?: boolean;
}

export type FloorStyle = 'sand' | 'site' | 'long' | 'mid' | 'catwalk' | 'tunnel' | 'spawnT' | 'spawnCT' | 'corridor';

export const WALKABLE_RECTS: Rect[] = [
  // --- T side -------------------------------------------------------------
  { x1: 36, x2: 64, z1: -12, z2: 18 }, // T spawn
  { x1: 46, x2: 64, z1: -46, z2: -12 }, // long vertical
  { x1: -22, x2: 64, z1: -46, z2: -30 }, // long A
  { x1: 8, x2: 36, z1: 6, z2: 20 }, // T mid connector
  { x1: 40, x2: 56, z1: 18, z2: 42 }, // B tunnels vertical
  { x1: -22, x2: 56, z1: 28, z2: 42 }, // B tunnels horizontal
  // --- centre -------------------------------------------------------------
  { x1: -8, x2: 8, z1: -30, z2: 22 }, // mid
  { x1: -22, x2: -8, z1: -30, z2: -22 }, // catwalk
  // --- A side -------------------------------------------------------------
  { x1: -52, x2: -22, z1: -46, z2: -22 }, // A site
  { x1: -48, x2: -38, z1: -22, z2: -10 }, // CT -> A connector
  // --- CT side ------------------------------------------------------------
  { x1: -52, x2: -34, z1: -10, z2: 14 }, // CT spawn
  { x1: -34, x2: -8, z1: -8, z2: 6 }, // CT mid
  { x1: -44, x2: -34, z1: 14, z2: 24 }, // CT -> B connector
  // --- B side -------------------------------------------------------------
  { x1: -52, x2: -22, z1: 18, z2: 46 }, // B site
];

export const ZONES: ZoneDef[] = [
  {
    id: 'T_SPAWN', name: 'T 出生点', en: 'T SPAWN',
    rect: { x1: 36, x2: 64, z1: -12, z2: 18 }, style: 'spawnT',
    label: { x: 50, z: 3 }, showLabel: true, labelSize: 1.15,
  },
  {
    id: 'A_LONG', name: 'A大', en: 'LONG A',
    rect: { x1: 46, x2: 64, z1: -46, z2: -12 }, style: 'long',
  },
  {
    id: 'A_LONG_H', name: 'A大', en: 'LONG A',
    rect: { x1: -22, x2: 64, z1: -46, z2: -30 }, style: 'long',
    label: { x: 8, z: -38 }, showLabel: true, labelSize: 1.1,
  },
  {
    id: 'A_SITE', name: 'A点', en: 'BOMBSITE A',
    rect: { x1: -52, x2: -22, z1: -46, z2: -22 }, style: 'site',
    label: { x: -38, z: -35 }, showLabel: true, labelSize: 1.2,
  },
  {
    id: 'CATWALK', name: '猫道', en: 'CATWALK',
    rect: { x1: -22, x2: -8, z1: -30, z2: -22 }, style: 'catwalk',
    label: { x: -15, z: -26 }, showLabel: true, labelSize: 1.05,
  },
  {
    id: 'B_TUN_V', name: 'B洞', en: 'B TUNNELS',
    rect: { x1: 40, x2: 56, z1: 18, z2: 42 }, style: 'tunnel',
    label: { x: 48, z: 24 }, showLabel: true, labelSize: 1.0,
  },
  {
    id: 'B_TUN_H', name: 'B洞', en: 'B TUNNELS',
    rect: { x1: -22, x2: 56, z1: 28, z2: 42 }, style: 'tunnel',
    label: { x: 8, z: 35 }, showLabel: true, labelSize: 1.0,
  },
  {
    id: 'B_SITE', name: 'B点', en: 'BOMBSITE B',
    rect: { x1: -52, x2: -22, z1: 18, z2: 46 }, style: 'site',
    label: { x: -38, z: 36 }, showLabel: true, labelSize: 1.2,
  },
  {
    id: 'MID', name: '中门', en: 'MID DOORS',
    rect: { x1: -8, x2: 8, z1: -30, z2: 22 }, style: 'mid',
    label: { x: 0, z: 9 }, showLabel: true, labelSize: 1.0,
  },
  {
    id: 'MID', name: '中路', en: 'MID',
    rect: { x1: -8, x2: 8, z1: -30, z2: 22 }, style: 'mid',
  },
  {
    id: 'CT_SPAWN', name: 'CT 出生点', en: 'CT SPAWN',
    rect: { x1: -52, x2: -34, z1: -10, z2: 14 }, style: 'spawnCT',
    label: { x: -43, z: 3 }, showLabel: true, labelSize: 1.1,
  },
  {
    id: 'T_MID', name: 'T 侧中路', en: 'T MID',
    rect: { x1: 8, x2: 36, z1: 6, z2: 20 }, style: 'corridor',
  },
  {
    id: 'CT_MID', name: 'CT 中路', en: 'CT MID',
    rect: { x1: -34, x2: -8, z1: -8, z2: 6 }, style: 'corridor',
  },
  {
    id: 'CT_A_CONN', name: 'A 坡', en: 'A RAMP',
    rect: { x1: -48, x2: -38, z1: -22, z2: -10 }, style: 'corridor',
  },
  {
    id: 'CT_B_CONN', name: 'B 坡', en: 'B RAMP',
    rect: { x1: -44, x2: -34, z1: 14, z2: 24 }, style: 'corridor',
  },
];

export interface CrateDef {
  x: number;
  z: number;
  sx: number; // half extent X
  sz: number; // half extent Z
  h: number;
  style: 'wood' | 'metal' | 'crateStack';
}

// All crates are snapped to the 2m grid. They block both movement and navigation.
export const CRATES: CrateDef[] = [
  // A site
  { x: -39, z: -37, sx: 1, sz: 1, h: 2.2, style: 'wood' },
  { x: -37, z: -37, sx: 1, sz: 1, h: 1.8, style: 'wood' },
  { x: -31, z: -41, sx: 1, sz: 1, h: 2.3, style: 'metal' },
  { x: -49, z: -37, sx: 1, sz: 1, h: 2.2, style: 'wood' },
  { x: -45, z: -25, sx: 1, sz: 1, h: 1.9, style: 'wood' },
  { x: -25, z: -45, sx: 1, sz: 1, h: 2.1, style: 'wood' },
  { x: -27, z: -25, sx: 1, sz: 1, h: 1.9, style: 'wood' },
  // B site
  { x: -39, z: 31, sx: 1, sz: 1, h: 2.3, style: 'wood' },
  { x: -37, z: 31, sx: 1, sz: 1, h: 1.9, style: 'wood' },
  { x: -49, z: 43, sx: 1, sz: 1, h: 2.2, style: 'metal' },
  { x: -29, z: 41, sx: 1, sz: 1, h: 2.1, style: 'wood' },
  { x: -45, z: 43, sx: 1, sz: 1, h: 2.2, style: 'wood' },
  { x: -25, z: 21, sx: 1, sz: 1, h: 1.9, style: 'wood' },
  { x: -31, z: 23, sx: 1, sz: 1, h: 2.1, style: 'wood' },
  // Long A
  { x: 37, z: -43, sx: 2, sz: 1, h: 2.3, style: 'crateStack' },
  { x: 25, z: -43, sx: 1, sz: 1, h: 1.9, style: 'metal' },
  { x: 13, z: -33, sx: 1, sz: 1, h: 2.0, style: 'wood' },
  { x: -9, z: -43, sx: 1, sz: 1, h: 2.1, style: 'wood' },
  { x: -17, z: -33, sx: 1, sz: 1, h: 1.9, style: 'wood' },
  { x: 47, z: -37, sx: 1, sz: 1, h: 2.1, style: 'wood' },
  { x: 51, z: -19, sx: 1, sz: 1, h: 2.0, style: 'wood' },
  { x: 61, z: -41, sx: 1, sz: 1, h: 1.9, style: 'metal' },
  // Mid
  { x: -5, z: 17, sx: 1, sz: 1, h: 2.1, style: 'wood' },
  { x: 5, z: 1, sx: 1, sz: 1, h: 2.1, style: 'wood' },
  { x: -5, z: -15, sx: 1, sz: 1, h: 2.2, style: 'metal' },
  { x: 5, z: -27, sx: 1, sz: 1, h: 1.9, style: 'wood' },
  // Catwalk
  { x: -11, z: -29, sx: 1, sz: 1, h: 1.8, style: 'wood' },
  // T mid connector
  { x: 21, z: 17, sx: 1, sz: 1, h: 2.0, style: 'wood' },
  // CT mid
  { x: -21, z: 5, sx: 1, sz: 1, h: 2.0, style: 'wood' },
  { x: -29, z: -5, sx: 1, sz: 1, h: 2.1, style: 'wood' },
  // B tunnels
  { x: 47, z: 23, sx: 1, sz: 1, h: 2.1, style: 'wood' },
  { x: 53, z: 39, sx: 1, sz: 1, h: 2.0, style: 'wood' },
  { x: 25, z: 31, sx: 1, sz: 1, h: 2.1, style: 'wood' },
  { x: 9, z: 39, sx: 1, sz: 1, h: 1.9, style: 'wood' },
  { x: -7, z: 33, sx: 1, sz: 1, h: 2.0, style: 'wood' },
  { x: -15, z: 39, sx: 1, sz: 1, h: 1.9, style: 'wood' },
];

export const MID_DOOR_Z = 6;
export const MID_DOOR_OPENING = 6.4; // half width of passable opening
export const MID_DOORS: { x1: number; x2: number; z1: number; z2: number }[] = [
  // door frame posts — physical colliders
  { x1: -8, x2: -MID_DOOR_OPENING, z1: MID_DOOR_Z - 0.35, z2: MID_DOOR_Z + 0.35 },
  { x1: MID_DOOR_OPENING, x2: 8, z1: MID_DOOR_Z - 0.35, z2: MID_DOOR_Z + 0.35 },
];

// ---------------------------------------------------------------------------
// Spawns, objectives and tactical callouts (all on free nav cells)
// ---------------------------------------------------------------------------
export interface SpawnPoint {
  x: number;
  z: number;
  yaw: number;
}

export const SPAWN_CAVES: Record<Team, SpawnPoint[]> = {
  CT: [
    { x: -45, z: 1, yaw: -Math.PI / 2 },
    { x: -49, z: -5, yaw: -Math.PI / 2 },
    { x: -49, z: 7, yaw: -Math.PI / 2 },
    { x: -39, z: -3, yaw: -Math.PI / 2 },
    { x: -39, z: 9, yaw: -Math.PI / 2 },
  ],
  T: [
    { x: 53, z: 1, yaw: Math.PI / 2 },
    { x: 57, z: -5, yaw: Math.PI / 2 },
    { x: 57, z: 7, yaw: Math.PI / 2 },
    { x: 49, z: -5, yaw: Math.PI / 2 },
    { x: 49, z: 9, yaw: Math.PI / 2 },
  ],
};

export const BOMBSITES: Record<SiteId, Rect> = {
  A: { x1: -52, x2: -22, z1: -46, z2: -22 },
  B: { x1: -52, x2: -22, z1: 18, z2: 46 },
};

export const SITE_CALL = (site: SiteId): Vec2 => (site === 'A' ? { x: -38, z: -35 } : { x: -38, z: 36 });

export const PLANT_SPOTS: Record<SiteId, Vec2> = {
  A: { x: -33, z: -35 },
  B: { x: -35, z: 33 },
};

// T attack routes. `via` forces bots down iconic lanes (A大 / 猫道 / B洞).
export const T_ROUTES: Record<SiteId, { viaLong: Vec2; viaCat: Vec2; viaB: Vec2 }> = {
  A: {
    viaLong: { x: 51, z: -35 },
    viaCat: { x: 1, z: 11 },
    viaB: { x: 49, z: 31 },
  },
  B: {
    viaLong: { x: 51, z: -35 },
    viaCat: { x: 1, z: 11 },
    viaB: { x: 49, z: 31 },
  },
};

export const T_ESCORT_SPOTS: Record<SiteId, Vec2[]> = {
  A: [
    { x: -27, z: -31 }, // long entrance
    { x: -27, z: -27 }, // catwalk exit
    { x: -33, z: -29 }, // site cross
    { x: -43, z: -41 }, // back site
  ],
  B: [
    { x: -27, z: 37 }, // tunnel exit
    { x: -27, z: 31 }, // tunnel exit high
    { x: -43, z: 39 }, // back site
    { x: -41, z: 43 }, // CT side
  ],
};

export const T_GUARDS: Record<SiteId, Vec2[]> = {
  A: [
    { x: -27, z: -33 },
    { x: -27, z: -27 },
    { x: -43, z: -27 },
    { x: -41, z: -41 },
    { x: -33, z: -27 },
  ],
  B: [
    { x: -27, z: 37 },
    { x: -27, z: 31 },
    { x: -43, z: 21 },
    { x: -41, z: 43 },
    { x: -33, z: 43 },
  ],
};

// CT setup: each bot gets an anchor + a secondary patrol point in the same area.
export const CT_HOLDS: { label: string; points: Vec2[]; yaw: number }[] = [
  { label: 'A 点', points: [{ x: -43, z: -39 }, { x: -39, z: -33 }], yaw: Math.PI * 0.35 },
  { label: 'A 猫道', points: [{ x: -29, z: -27 }, { x: -27, z: -31 }], yaw: -Math.PI * 0.25 },
  { label: 'B 点', points: [{ x: -43, z: 31 }, { x: -39, z: 35 }], yaw: Math.PI * 0.65 },
  { label: '中路', points: [{ x: -1, z: 3 }, { x: -13, z: 3 }], yaw: 0 },
  { label: 'B 后点', points: [{ x: -33, z: 41 }, { x: -41, z: 43 }], yaw: Math.PI * 0.8 },
];

export const CT_POST_PLANT_GUARDS: Record<SiteId, Vec2[]> = {
  A: [
    { x: -43, z: -27 },
    { x: -27, z: -27 },
    { x: -27, z: -39 },
    { x: -43, z: -41 },
    { x: -33, z: -29 },
  ],
  B: [
    { x: -43, z: 23 },
    { x: -27, z: 31 },
    { x: -27, z: 39 },
    { x: -43, z: 41 },
    { x: -33, z: 43 },
  ],
};

// Labels shown as floating sprites inside the 3D world.
export const WORLD_LABELS: { text: string; sub?: string; x: number; z: number; y: number; size: number; tone?: 'site' | 'zone' }[] = [
  { text: 'T 出生点', sub: 'T SPAWN', x: 50, z: 3, y: 4.1, size: 4.6, tone: 'zone' },
  { text: 'CT 出生点', sub: 'CT SPAWN', x: -43, z: 2, y: 4.1, size: 4.6, tone: 'zone' },
  { text: 'A 大', sub: 'LONG A', x: 8, z: -38, y: 4.2, size: 5.0, tone: 'zone' },
  { text: 'A 大', sub: 'LONG A', x: 55, z: -27, y: 4.2, size: 4.2, tone: 'zone' },
  { text: 'A 点', sub: 'BOMBSITE A', x: -38, z: -35, y: 4.4, size: 5.6, tone: 'site' },
  { text: '猫道', sub: 'CATWALK', x: -15, z: -26, y: 3.9, size: 4.0, tone: 'zone' },
  { text: '中门', sub: 'MID DOORS', x: 0, z: 11.5, y: 4.3, size: 4.0, tone: 'zone' },
  { text: 'B 洞', sub: 'B TUNNELS', x: 48, z: 24, y: 4.0, size: 4.0, tone: 'zone' },
  { text: 'B 洞', sub: 'B TUNNELS', x: 8, z: 35, y: 4.0, size: 4.4, tone: 'zone' },
  { text: 'B 点', sub: 'BOMBSITE B', x: -38, z: 36, y: 4.4, size: 5.6, tone: 'site' },
];

// Handy references used by the engine, HUD and minimap.
export const BOMB_SITE_CENTERS: Record<SiteId, Vec2> = { A: { x: -38, z: -35 }, B: { x: -38, z: 36 } };
export const MAP_CENTER: Vec2 = { x: 4, z: -1 };

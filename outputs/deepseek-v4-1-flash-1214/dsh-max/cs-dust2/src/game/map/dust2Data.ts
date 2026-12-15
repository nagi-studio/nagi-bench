import type { BombSite, Team } from '../types';

/** Grid bounds (meters). Every floor rectangle is contained inside these bounds. */
export const MAP_MIN_X = -46;
export const MAP_MAX_X = 46;
export const MAP_MIN_Z = -54;
export const MAP_MAX_Z = 44;
export const CELL = 1;
export const GRID_W = MAP_MAX_X - MAP_MIN_X; // 92
export const GRID_H = MAP_MAX_Z - MAP_MIN_Z; // 98

export type FloorMat = 'dirt' | 'cobble' | 'site';

export type ZoneId =
  | 'tspawn'
  | 'b_upper'
  | 'b_upper_neck'
  | 'bsite'
  | 'b_lower_entry'
  | 'b_lower'
  | 'ct_tunnel'
  | 'ctspawn'
  | 'ct_mid'
  | 'mid_top'
  | 'mid_doors'
  | 'mid_lower'
  | 'catwalk'
  | 'a_short'
  | 'asite'
  | 'ct_ramp'
  | 'a_ramp'
  | 'long_top'
  | 't_long'
  | 'long_doors'
  | 'along';

export interface ZoneInfo {
  label: string;
  radarColor: string;
  mat: FloorMat;
}

export const ZONE_INFO: Record<ZoneId, ZoneInfo> = {
  tspawn: { label: 'T 出生点', radarColor: '#ad8a5e', mat: 'cobble' },
  b_upper: { label: 'B 洞', radarColor: '#a58560', mat: 'dirt' },
  b_upper_neck: { label: 'B 洞口', radarColor: '#aa8a64', mat: 'dirt' },
  bsite: { label: 'B 点', radarColor: '#d2ad74', mat: 'site' },
  b_lower_entry: { label: 'B 门', radarColor: '#9c7f5c', mat: 'dirt' },
  b_lower: { label: 'B 下层通道', radarColor: '#9b7e5b', mat: 'dirt' },
  ct_tunnel: { label: 'CT 通道', radarColor: '#9d815e', mat: 'dirt' },
  ctspawn: { label: 'CT 出生点', radarColor: '#a78f6d', mat: 'cobble' },
  ct_mid: { label: 'CT 中路', radarColor: '#b29163', mat: 'dirt' },
  mid_top: { label: '中路', radarColor: '#c09c67', mat: 'dirt' },
  mid_doors: { label: '中门', radarColor: '#b28b58', mat: 'dirt' },
  mid_lower: { label: '中路', radarColor: '#b99563', mat: 'dirt' },
  catwalk: { label: '猫道', radarColor: '#b79a71', mat: 'cobble' },
  a_short: { label: 'A 小道', radarColor: '#c3a273', mat: 'cobble' },
  asite: { label: 'A 点', radarColor: '#d2ad74', mat: 'site' },
  ct_ramp: { label: 'CT 坡', radarColor: '#a98d65', mat: 'dirt' },
  a_ramp: { label: 'A 坡', radarColor: '#b59464', mat: 'dirt' },
  long_top: { label: 'A 大外', radarColor: '#b39062', mat: 'dirt' },
  t_long: { label: 'A 大入口', radarColor: '#aa895f', mat: 'dirt' },
  long_doors: { label: 'A 大门', radarColor: '#a07f56', mat: 'dirt' },
  along: { label: 'A 大', radarColor: '#bb9865', mat: 'dirt' },
};

export interface FloorRect {
  x0: number;
  z0: number;
  x1: number;
  z1: number;
  zone: ZoneId;
}

/**
 * The whole playable layout as a union of axis-aligned floor rectangles.
 * Rectangles touching along an edge are connected (1m grid, 4-neighbour walkability).
 * Later rectangles override zone labels in overlaps.
 */
export const FLOOR_RECTS: FloorRect[] = [
  // B side (north-west)
  { x0: -40, z0: -48, x1: -12, z1: -41, zone: 'b_upper' },
  { x0: -37, z0: -41, x1: -30, z1: -34, zone: 'b_upper_neck' },
  { x0: -44, z0: -34, x1: -26, z1: -16, zone: 'bsite' },
  { x0: -35, z0: -16, x1: -28, z1: -8, zone: 'b_lower_entry' },
  { x0: -35, z0: -11, x1: -7, z1: -5, zone: 'b_lower' },
  { x0: -23, z0: -8, x1: -16, z1: 28, zone: 'ct_tunnel' },
  // CT side (south)
  { x0: -12, z0: 8, x1: -3, z1: 28, zone: 'ct_mid' },
  // Mid column
  { x0: -5, z0: -38, x1: 3, z1: -16, zone: 'mid_top' },
  { x0: -2, z0: -16, x1: 2, z1: -14, zone: 'mid_doors' },
  { x0: -7, z0: -14, x1: 5, z1: 8, zone: 'mid_lower' },
  // Catwalk / A short
  { x0: 5, z0: 4, x1: 16, z1: 9, zone: 'catwalk' },
  { x0: 16, z0: 3, x1: 22, z1: 12, zone: 'a_short' },
  // CT ramp + A ramp into A site
  { x0: -2, z0: 31, x1: 36, z1: 37, zone: 'ct_ramp' },
  { x0: 30, z0: 28, x1: 36, z1: 32, zone: 'a_ramp' },
  // A site
  { x0: 22, z0: 8, x1: 44, z1: 28, zone: 'asite' },
  // A long
  { x0: 16, z0: -48, x1: 28, z1: -36, zone: 'long_top' },
  { x0: 22, z0: -36, x1: 26, z1: -34, zone: 'long_doors' },
  { x0: 21, z0: -34, x1: 27, z1: 8, zone: 'along' },
  { x0: 10, z0: -47, x1: 22, z1: -41, zone: 't_long' },
  // Spawns (highest priority in overlaps)
  { x0: -12, z0: -52, x1: 10, z1: -38, zone: 'tspawn' },
  { x0: -24, z0: 27, x1: -2, z1: 41, zone: 'ctspawn' },
];

export const SPAWNS: Record<Team, { x: number; z: number; yaw: number }[]> = {
  T: [
    { x: -4, z: -45, yaw: Math.PI },
    { x: -8, z: -47, yaw: Math.PI },
    { x: -1, z: -48.5, yaw: Math.PI },
    { x: 3.5, z: -46, yaw: Math.PI },
    { x: 6.5, z: -42, yaw: Math.PI },
  ],
  CT: [
    { x: -18, z: 34, yaw: 0 },
    { x: -13, z: 36, yaw: 0 },
    { x: -8, z: 34, yaw: 0 },
    { x: -18, z: 38.5, yaw: 0 },
    { x: -9, z: 38.5, yaw: 0 },
  ],
};

export interface PlantZoneDef {
  site: BombSite;
  x0: number;
  z0: number;
  x1: number;
  z1: number;
  /** Preferred bot plant position (open, reachable). */
  cx: number;
  cz: number;
  decalX: number;
  decalZ: number;
  decalSize: number;
}

export const PLANT_ZONES: Record<BombSite, PlantZoneDef> = {
  A: { site: 'A', x0: 24.5, z0: 12.5, x1: 41.0, z1: 25.5, cx: 32.5, cz: 19.5, decalX: 32.6, decalZ: 19.2, decalSize: 12.2 },
  B: { site: 'B', x0: -42.5, z0: -32.0, x1: -27.5, z1: -18.5, cx: -35.0, cz: -25.0, decalX: -35.0, decalZ: -25.0, decalSize: 11.0 },
};

export type PropKind = 'crate' | 'stack' | 'container' | 'car';

export interface PropDef {
  id: string;
  kind: PropKind;
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  /** Optional colour/style tag */
  variant?: 'blue' | 'green' | 'rust' | 'sand';
}

/** Static cover props. All are solid colliders and also block navigation. */
export const PROP_DEFS: PropDef[] = [
  // T spawn
  { id: 'tspawn-crate-a', kind: 'crate', x: -9.2, z: -50.2, w: 1.8, d: 1.8, h: 1.4 },
  { id: 'tspawn-stack', kind: 'stack', x: 7.8, z: -50.0, w: 2.0, d: 2.0, h: 1.6 },
  // Upper B tunnel
  { id: 'bupper-crate', kind: 'crate', x: -23.0, z: -46.8, w: 2.0, d: 1.4, h: 1.3 },
  // Outside long
  { id: 'longtop-stack', kind: 'stack', x: 26.4, z: -46.4, w: 2.0, d: 1.8, h: 2.2 },
  // A long
  { id: 'along-container', kind: 'container', x: 22.18, z: -10.0, w: 2.15, d: 10.0, h: 2.55, variant: 'blue' },
  { id: 'along-crate-mid', kind: 'crate', x: 26.1, z: -27.0, w: 1.4, d: 1.8, h: 1.3 },
  { id: 'along-crate-end', kind: 'crate', x: 26.15, z: 4.2, w: 1.5, d: 1.6, h: 1.3 },
  // A site
  { id: 'asite-crate-short', kind: 'crate', x: 26.4, z: 14.8, w: 2.0, d: 1.8, h: 1.6 },
  { id: 'asite-stack', kind: 'stack', x: 41.3, z: 14.2, w: 1.8, d: 1.8, h: 2.2 },
  { id: 'asite-crate-north', kind: 'crate', x: 33.8, z: 10.7, w: 2.0, d: 1.2, h: 1.0 },
  { id: 'asite-car', kind: 'car', x: 39.0, z: 22.6, w: 3.4, d: 2.0, h: 1.8, variant: 'sand' },
  { id: 'asite-crate-sw', kind: 'crate', x: 25.2, z: 25.6, w: 1.8, d: 1.8, h: 1.5 },
  // B site
  { id: 'bsite-stack', kind: 'stack', x: -41.2, z: -31.4, w: 2.0, d: 2.0, h: 2.4 },
  { id: 'bsite-crate-ne', kind: 'crate', x: -28.3, z: -31.2, w: 2.0, d: 1.8, h: 1.6 },
  { id: 'bsite-crate-sw', kind: 'crate', x: -41.3, z: -18.2, w: 2.0, d: 2.0, h: 1.5 },
  { id: 'bsite-crate-se', kind: 'crate', x: -27.9, z: -18.6, w: 1.8, d: 1.8, h: 1.4 },
  // Lower B corridor
  { id: 'blower-crate', kind: 'crate', x: -30.2, z: -6.2, w: 1.8, d: 1.3, h: 1.2 },
  // CT tunnel
  { id: 'cttunnel-crate', kind: 'crate', x: -17.1, z: 1.0, w: 1.6, d: 1.8, h: 1.4 },
  // CT mid
  { id: 'ctmid-crate', kind: 'crate', x: -4.5, z: 16.0, w: 1.8, d: 1.8, h: 1.5 },
  // Lower mid (xbox style crate near west wall)
  { id: 'mid-crate', kind: 'crate', x: -5.8, z: -2.5, w: 1.6, d: 1.6, h: 1.4 },
  // A short corner
  { id: 'ashort-crate', kind: 'crate', x: 17.2, z: 4.2, w: 1.4, d: 1.4, h: 1.3 },
  // CT ramp
  { id: 'ctramp-crate-a', kind: 'crate', x: 10.5, z: 32.2, w: 2.0, d: 1.4, h: 1.4 },
  { id: 'ctramp-crate-b', kind: 'crate', x: 23.5, z: 36.0, w: 1.8, d: 1.4, h: 1.3 },
  // CT spawn
  { id: 'ctspawn-crate-a', kind: 'crate', x: -22.2, z: 39.4, w: 2.0, d: 2.0, h: 1.6 },
  { id: 'ctspawn-stack', kind: 'stack', x: -3.6, z: 39.2, w: 2.0, d: 2.0, h: 1.6 },
];

/** Bot staging / post-plant spots and CT hold spots. [x, z] */
export const T_SPOTS: Record<BombSite, [number, number][]> = {
  A: [
    [37.0, 18.2],
    [29.2, 23.0],
    [34.2, 12.6],
    [26.8, 17.8],
    [31.0, 25.0],
  ],
  B: [
    [-38.6, -22.2],
    [-30.6, -21.0],
    [-32.8, -28.6],
    [-38.6, -28.8],
    [-35.0, -20.5],
  ],
};

export const CT_HOLDS: Record<BombSite, [number, number][]> = {
  A: [
    [28.6, 12.6],
    [39.2, 17.6],
    [35.8, 25.2],
  ],
  B: [
    [-29.6, -28.2],
    [-38.6, -21.6],
    [-32.0, -19.8],
  ],
};

export const CT_ROTATOR_HOLD: [number, number] = [-8.2, 13.0];
export const T_LURKER_HOLD: [number, number] = [0.5, 6.2];

export interface DoorDef {
  id: 'mid' | 'long' | 'b';
  /** Centre of the opening in x/z, width along x. */
  x: number;
  z: number;
  width: number;
  height: number;
  /** Thickness of the wall the door sits in. */
  wallDepth: number;
  sign: string;
  signColor: string;
  doubleLeaves: boolean;
}

export const DOOR_DEFS: DoorDef[] = [
  { id: 'mid', x: 0, z: -15, width: 4.0, height: 3.25, wallDepth: 2.0, sign: 'MID', signColor: '#7a2d1d', doubleLeaves: true },
  { id: 'long', x: 24, z: -35, width: 4.0, height: 3.25, wallDepth: 2.0, sign: 'LONG', signColor: '#6f3b20', doubleLeaves: true },
  { id: 'b', x: -31.5, z: -16.0, width: 7.0, height: 3.1, wallDepth: 1.0, sign: 'B TUNNELS', signColor: '#4f5b2f', doubleLeaves: false },
];

/** Static minimap labels in world coordinates. */
export const MAP_LABELS: { text: string; x: number; z: number; size?: 'big' | 'small' }[] = [
  { text: 'A', x: 33.0, z: 19.5, size: 'big' },
  { text: 'B', x: -35.0, z: -25.0, size: 'big' },
  { text: 'T 出生', x: -1.0, z: -45.0, size: 'small' },
  { text: 'CT 出生', x: -13.0, z: 34.0, size: 'small' },
  { text: '中门', x: 0.0, z: -15.0, size: 'small' },
  { text: '猫道', x: 10.5, z: 6.4, size: 'small' },
  { text: 'A 大', x: 24.0, z: -22.0, size: 'small' },
  { text: 'B 洞', x: -26.0, z: -44.5, size: 'small' },
];

/** Ambient / menu cinematic anchors. */
export const MENU_CAMERA_FOCUS = { x: 33, y: 1.2, z: 18 };

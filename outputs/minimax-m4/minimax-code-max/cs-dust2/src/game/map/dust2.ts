import type { AreaId, Material, Rect, SiteId, Team } from '../types';

/**
 * Dust2 layout data.
 *
 * Coordinate system: +X = east, +Z = south, +Y = up. Metres.
 *
 * The whole map is described by the *walkable* floor regions below. Everything that is
 * not floor is solid building mass: `MapBuilder` rasterises the regions on a 0.5 m grid
 * and grows the walls around them, so it is impossible to leave the playable space.
 *
 *                    N (-Z)
 *      x=-46      -22        -8   0    14   20      44
 * z=-46 +---------+----------+-----+-----+---+-------+
 *       |  B SITE | B window | CT SPAWN  |   A SITE |
 *       |         +----------+  ct_ramp  |          |
 * z=-32 |         | B doors  | CT mid   +----------+
 * z=-26 +----+----+          |          | short A  |
 *       |exit|    +----------+----------+ catwalk  |
 * z=-18 |    | upper tunnels | mid doors|          |
 *       |    +---+  lower    |   mid    +----------+
 * z=-12 |        |  tunnels  |          |          |
 *       |        |           |          |  A LONG  |
 * z=6   |        +-----------+  mid     |          |
 *       | outside tunnels    |  slope   |          |
 * z=12  |                    +----------+          |
 *       |                    | top mid  | long doors
 * z=18  |        +-----------+          |          |
 *       |        |   T SPAWN  | t_to_long  outside |
 * z=30  +--------+-----------+----------+----------+
 */

export interface FloorDef {
  id: string;
  /** Callout shown in the HUD. */
  zone: string;
  area: AreaId;
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  /** Height of the flat floor, or the highest point of a ramp. */
  h: number;
  /** Linear slope: h0 at the minimum coordinate of `axis`, h1 at the maximum. */
  ramp?: { axis: 'x' | 'z'; h0: number; h1: number };
  /** Render as visible steps (collision is sliced either way). */
  stairs?: boolean;
  floorMat?: Material;
  wallMat?: Material;
  /** Height of the surrounding building mass above the floor. */
  wallH?: number;
  /** Colour multiplier applied to the surrounding walls. */
  tint?: number;
}

export interface PropDef {
  kind: 'crate' | 'container' | 'car' | 'pillar' | 'door' | 'wall';
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  /** Base height; defaults to the floor height under the centre. */
  y?: number;
  mat: Material;
  /** Bullet damage multiplier after passing through (0 = stops bullets). */
  pen?: number;
  tint?: number;
}

export interface RoofDef {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  y1: number;
  y2: number;
  mat: Material;
}

export interface SpawnPoint {
  x: number;
  z: number;
  /** Point the character faces at the start of a round. */
  look: [number, number];
}

export interface TacticalPoint {
  id: string;
  x: number;
  z: number;
  look?: [number, number];
  site?: SiteId;
}

export const MAP_BOUNDS = { x1: -50, z1: -50, x2: 48, z2: 34 } as const;
export const CELL = 0.5;
/** Everything solid extends down to this height so nothing can ever get underneath. */
export const BASE_Y = -14;

const TINT_WARM = 0xfff1dc;
const TINT_PALE = 0xf4f1e6;
const TINT_GOLD = 0xffe9c4;
const TINT_DARK = 0xd9cdb8;

export const FLOORS: FloorDef[] = [
  // ── T side ────────────────────────────────────────────────────────────────
  { id: 't_spawn', zone: 'T 出生点', area: 'MID', x1: -20, z1: 18, x2: 10, z2: 30, h: 3.0, tint: TINT_GOLD },
  { id: 'top_mid', zone: '顶中', area: 'MID', x1: -6, z1: 6, x2: 4, z2: 18, h: 3.0, ramp: { axis: 'z', h0: 0.8, h1: 3.0 }, tint: TINT_GOLD },
  { id: 'mid_slope', zone: '中路', area: 'MID', x1: -5, z1: -6, x2: 4, z2: 6, h: 0.8, ramp: { axis: 'z', h0: 0.0, h1: 0.8 }, tint: TINT_WARM },
  { id: 'mid', zone: '中路', area: 'MID', x1: -5, z1: -18, x2: 4, z2: -6, h: 0, tint: TINT_WARM },
  { id: 'mid_doors', zone: '中门', area: 'MID', x1: -2, z1: -20, x2: 2, z2: -18, h: 0, tint: TINT_WARM },
  { id: 'ct_mid', zone: 'CT 中路', area: 'MID', x1: -10, z1: -32, x2: 4, z2: -20, h: 0, tint: TINT_PALE },
  { id: 'ct_ramp', zone: 'CT 出生点', area: 'MID', x1: -4, z1: -36, x2: 6, z2: -32, h: 0.8, ramp: { axis: 'z', h0: 0.8, h1: 0.0 }, tint: TINT_PALE },
  { id: 'ct_spawn', zone: 'CT 出生点', area: 'MID', x1: -8, z1: -46, x2: 14, z2: -36, h: 0.8, tint: TINT_PALE },
  { id: 'a_ct_ramp', zone: 'CT 出生点', area: 'MID', x1: 14, z1: -46, x2: 20, z2: -38, h: 1.6, ramp: { axis: 'x', h0: 0.8, h1: 1.6 }, tint: TINT_PALE },

  // ── Catwalk / short A ─────────────────────────────────────────────────────
  { id: 'cat_stairs', zone: '猫道', area: 'A', x1: 4, z1: -10, x2: 12, z2: -4, h: 1.6, ramp: { axis: 'x', h0: 0.0, h1: 1.6 }, stairs: true, tint: TINT_WARM },
  { id: 'catwalk', zone: '猫道', area: 'A', x1: 4, z1: -30, x2: 14, z2: -10, h: 1.6, tint: TINT_WARM },
  { id: 'short_a', zone: 'A 小道', area: 'A', x1: 10, z1: -36, x2: 20, z2: -30, h: 1.6, tint: TINT_WARM },

  // ── A long ────────────────────────────────────────────────────────────────
  { id: 'a_site', zone: 'A 点', area: 'A', x1: 20, z1: -46, x2: 44, z2: -28, h: 1.6, tint: TINT_GOLD },
  { id: 'a_ramp', zone: 'A 坡', area: 'A', x1: 30, z1: -28, x2: 40, z2: -22, h: 1.6, ramp: { axis: 'z', h0: 1.6, h1: 0.0 }, tint: TINT_GOLD },
  { id: 'a_long', zone: 'A 大道', area: 'A', x1: 30, z1: -22, x2: 40, z2: 12, h: 0, tint: TINT_GOLD },
  { id: 'long_doors', zone: '长门', area: 'A', x1: 33, z1: 12, x2: 37, z2: 14, h: 0, tint: TINT_GOLD },
  { id: 'outside_long', zone: '长门外', area: 'A', x1: 26, z1: 14, x2: 40, z2: 30, h: 0, tint: TINT_GOLD },
  { id: 't_to_long', zone: '长门外', area: 'A', x1: 10, z1: 22, x2: 26, z2: 30, h: 3.0, ramp: { axis: 'x', h0: 3.0, h1: 0.0 }, tint: TINT_GOLD },

  // ── B side ────────────────────────────────────────────────────────────────
  { id: 'b_site', zone: 'B 点', area: 'B', x1: -46, z1: -46, x2: -22, z2: -26, h: 1.6, tint: TINT_PALE },
  { id: 'b_doors', zone: 'B 门', area: 'B', x1: -22, z1: -32, x2: -10, z2: -26, h: 1.6, ramp: { axis: 'x', h0: 1.6, h1: 0.0 }, tint: TINT_PALE },
  { id: 'b_window', zone: 'B 窗口', area: 'B', x1: -22, z1: -44, x2: -8, z2: -40, h: 1.6, ramp: { axis: 'x', h0: 1.6, h1: 0.8 }, tint: TINT_PALE },
  { id: 'b_tunnel_exit', zone: 'B 洞', area: 'B', x1: -40, z1: -26, x2: -32, z2: -18, h: 1.6, ramp: { axis: 'z', h0: 1.6, h1: 0.0 }, floorMat: 'stone', wallMat: 'stone', tint: TINT_DARK },
  { id: 'upper_tunnels', zone: 'B 洞', area: 'B', x1: -42, z1: -18, x2: -30, z2: 6, h: 0, floorMat: 'stone', wallMat: 'stone', tint: TINT_DARK },
  { id: 'outside_tunnels', zone: 'B 洞外', area: 'B', x1: -42, z1: 6, x2: -32, z2: 30, h: 0, tint: TINT_GOLD },
  { id: 't_to_tunnels', zone: 'B 洞外', area: 'B', x1: -32, z1: 20, x2: -20, z2: 28, h: 3.0, ramp: { axis: 'x', h0: 0.0, h1: 3.0 }, tint: TINT_GOLD },
  { id: 'lower_tunnels', zone: 'B 洞下层', area: 'MID', x1: -26, z1: -12, x2: -14, z2: -6, h: -1.6, floorMat: 'stone', wallMat: 'stone', tint: TINT_DARK },
  { id: 'lower_stairs', zone: 'B 洞下层', area: 'MID', x1: -14, z1: -12, x2: -5, z2: -6, h: 0, ramp: { axis: 'x', h0: -1.6, h1: 0.0 }, stairs: true, floorMat: 'stone', wallMat: 'stone', tint: TINT_DARK },
  { id: 'lower_stairs_b', zone: 'B 洞下层', area: 'MID', x1: -30, z1: -12, x2: -26, z2: -6, h: 0, ramp: { axis: 'x', h0: 0.0, h1: -1.6 }, stairs: true, floorMat: 'stone', wallMat: 'stone', tint: TINT_DARK },
];

const A = 1.6; // A / B site height
const DOOR_PEN = 0.5; // bullets lose half their damage through a wooden door leaf

export const PROPS: PropDef[] = [
  // ── A site ──
  { kind: 'crate', x: 31.2, z: -36.3, w: 1.4, d: 1.4, h: 1.3, mat: 'crate' },
  { kind: 'crate', x: 38, z: -43.5, w: 2.4, d: 1.6, h: 1.4, mat: 'crate' },
  { kind: 'crate', x: 38.3, z: -43.5, w: 1.4, d: 1.4, h: 1.2, y: A + 1.4, mat: 'crate' },
  { kind: 'crate', x: 22, z: -44.6, w: 1.4, d: 1.4, h: 1.3, mat: 'crate' },
  { kind: 'crate', x: 43, z: -44.6, w: 1.6, d: 1.6, h: 1.5, mat: 'crate' },
  { kind: 'crate', x: 28.5, z: -31, w: 1.2, d: 1.2, h: 1.0, mat: 'crate' },
  { kind: 'crate', x: 41.5, z: -31, w: 1.4, d: 1.4, h: 1.3, mat: 'crate' },
  // ── A long / outside long ──
  { kind: 'container', x: 31.5, z: 6, w: 2.4, d: 6, h: 2.6, mat: 'container' },
  { kind: 'crate', x: 38.8, z: -15, w: 1.4, d: 1.4, h: 1.3, mat: 'crate' },
  { kind: 'crate', x: 39, z: 10.6, w: 1.4, d: 1.4, h: 1.3, mat: 'crate' },
  { kind: 'crate', x: 38.6, z: 27.6, w: 1.6, d: 1.6, h: 1.4, mat: 'crate' },
  { kind: 'crate', x: 27.4, z: 15.4, w: 1.2, d: 1.2, h: 1.0, mat: 'crate' },
  // ── Mid ──
  { kind: 'crate', x: 3.1, z: -13, w: 1.6, d: 1.6, h: 1.25, mat: 'crate' }, // "Xbox"
  { kind: 'crate', x: -4.2, z: -16.6, w: 1.2, d: 1.2, h: 1.2, mat: 'crate' },
  { kind: 'crate', x: -4.6, z: 10, w: 1.4, d: 1.4, h: 1.3, mat: 'crate' },
  { kind: 'crate', x: -8.6, z: -22, w: 1.4, d: 1.4, h: 1.3, mat: 'crate' },
  // ── CT spawn ──
  { kind: 'crate', x: 10, z: -44.6, w: 1.6, d: 1.6, h: 1.4, mat: 'crate' },
  { kind: 'crate', x: 12.6, z: -37.4, w: 1.2, d: 1.2, h: 1.0, mat: 'crate' },
  // ── Catwalk / short ──
  { kind: 'crate', x: 12.6, z: -11.4, w: 1.2, d: 1.2, h: 1.1, mat: 'crate' },
  { kind: 'crate', x: 17, z: -35, w: 1.2, d: 1.2, h: 1.2, mat: 'crate' },
  // ── B site ──
  { kind: 'crate', x: -35, z: -37, w: 1.4, d: 1.4, h: 1.3, mat: 'crate' },
  { kind: 'crate', x: -42.5, z: -43.6, w: 1.6, d: 1.6, h: 1.4, mat: 'crate' },
  { kind: 'crate', x: -42.5, z: -43.6, w: 1.4, d: 1.4, h: 1.2, y: A + 1.4, mat: 'crate' },
  { kind: 'crate', x: -40.8, z: -43.6, w: 1.4, d: 1.4, h: 1.3, mat: 'crate' },
  { kind: 'crate', x: -28, z: -44.6, w: 2.4, d: 1.6, h: 1.5, mat: 'crate' },
  { kind: 'car', x: -25, z: -38, w: 2.0, d: 4.4, h: 1.0, mat: 'car' },
  { kind: 'car', x: -25, z: -37.8, w: 1.8, d: 2.2, h: 0.6, y: A + 1.0, mat: 'car' },
  { kind: 'crate', x: -44.6, z: -29, w: 1.4, d: 1.4, h: 1.3, mat: 'crate' },
  { kind: 'crate', x: -30, z: -28, w: 1.2, d: 1.2, h: 1.0, mat: 'crate' },
  // ── Tunnels ──
  { kind: 'pillar', x: -36, z: -4, w: 1.2, d: 1.2, h: 3.4, mat: 'stone' },
  { kind: 'pillar', x: -36, z: -12, w: 1.2, d: 1.2, h: 3.4, mat: 'stone' },
  { kind: 'crate', x: -40.6, z: 12, w: 1.6, d: 1.6, h: 1.4, mat: 'crate' },
  // ── T spawn ──
  { kind: 'crate', x: -16, z: 20, w: 1.6, d: 1.6, h: 1.4, mat: 'crate' },
  { kind: 'crate', x: 6, z: 28.6, w: 1.4, d: 1.4, h: 1.3, mat: 'crate' },

  // ── Mid doors: two wooden leaves with a 1.6 m gap, lintel above ──
  { kind: 'door', x: -1.4, z: -19, w: 1.2, d: 0.16, h: 2.8, mat: 'door', pen: DOOR_PEN },
  { kind: 'door', x: 1.4, z: -19, w: 1.2, d: 0.16, h: 2.8, mat: 'door', pen: DOOR_PEN },
  { kind: 'wall', x: 0, z: -19, w: 4, d: 2, h: 4.1, y: 2.9, mat: 'plaster', tint: TINT_WARM },
  // ── Long doors ──
  { kind: 'door', x: 33.6, z: 13, w: 1.2, d: 0.16, h: 2.8, mat: 'door', pen: DOOR_PEN },
  { kind: 'door', x: 36.4, z: 13, w: 1.2, d: 0.16, h: 2.8, mat: 'door', pen: DOOR_PEN },
  { kind: 'wall', x: 35, z: 13, w: 4, d: 2, h: 4.1, y: 2.9, mat: 'plaster', tint: TINT_GOLD },
  // ── B doors (door plane runs along Z) ──
  { kind: 'wall', x: -21.5, z: -31.5, w: 1, d: 1, h: 7.6, y: 1.4, mat: 'plaster', tint: TINT_PALE },
  { kind: 'wall', x: -21.5, z: -26.5, w: 1, d: 1, h: 7.6, y: 1.4, mat: 'plaster', tint: TINT_PALE },
  { kind: 'door', x: -21.5, z: -30.4, w: 0.16, d: 1.2, h: 2.9, y: 1.45, mat: 'door', pen: DOOR_PEN },
  { kind: 'door', x: -21.5, z: -27.6, w: 0.16, d: 1.2, h: 2.9, y: 1.45, mat: 'door', pen: DOOR_PEN },
  { kind: 'wall', x: -21.5, z: -29, w: 1, d: 4, h: 4.6, y: 4.4, mat: 'plaster', tint: TINT_PALE },
];

export const ROOFS: RoofDef[] = [
  { x1: -42, z1: -18, x2: -30, z2: 6, y1: 3.4, y2: 4.4, mat: 'concrete' },
  { x1: -40, z1: -26, x2: -32, z2: -18, y1: 4.3, y2: 5.3, mat: 'concrete' },
  { x1: -30, z1: -12, x2: -14, z2: -6, y1: 2.6, y2: 3.6, mat: 'concrete' },
  { x1: -14, z1: -12, x2: -5, z2: -6, y1: 2.6, y2: 3.6, mat: 'concrete' },
];

export const SITES: Record<SiteId, Rect> = {
  A: { x1: 27, z1: -44, x2: 39, z2: -34 },
  B: { x1: -44, z1: -44, x2: -31, z2: -34 },
};

export const SPAWNS: Record<Team, SpawnPoint[]> = {
  // T looks towards the top-of-mid entrance, CT towards the ramp down to mid.
  t: [
    { x: -14, z: 24, look: [-1, 15] },
    { x: -9, z: 26, look: [-1, 15] },
    { x: -4, z: 23.5, look: [-1, 15] },
    { x: 1, z: 26, look: [-1, 15] },
    { x: 6, z: 23.5, look: [-1, 15] },
  ],
  ct: [
    { x: -4, z: -41, look: [1, -34] },
    { x: 0, z: -43, look: [1, -34] },
    { x: 4, z: -40, look: [1, -34] },
    { x: 8, z: -42, look: [1, -34] },
    { x: 12, z: -40, look: [1, -34] },
  ],
};

/** Defensive positions for the CT side. */
export const CT_POSTS: TacticalPoint[] = [
  { id: 'a_long', site: 'A', x: 32, z: -39.5, look: [35, -25] },
  { id: 'a_short', site: 'A', x: 39.5, z: -40, look: [20, -33] },
  { id: 'a_close', site: 'A', x: 41.5, z: -32.7, look: [35, -25] },
  { id: 'a_back', site: 'A', x: 24, z: -41, look: [34, -29] },
  { id: 'b_tunnels', site: 'B', x: -33, z: -41, look: [-36, -27] },
  { id: 'b_doors', site: 'B', x: -40, z: -38, look: [-23, -29] },
  { id: 'b_back', site: 'B', x: -43, z: -40.5, look: [-24, -31] },
  { id: 'b_close', site: 'B', x: -31.5, z: -30.6, look: [-36, -26] },
  { id: 'mid', x: 1.5, z: -28, look: [0, -19] },
  { id: 'mid_close', x: -3, z: -23.5, look: [0, -19] },
];

/** Positions the T side takes around a planted bomb. */
export const T_GUARDS: TacticalPoint[] = [
  { id: 'a_g1', site: 'A', x: 24.5, z: -42, look: [20, -35] },
  { id: 'a_g2', site: 'A', x: 41, z: -41, look: [19, -42] },
  { id: 'a_g3', site: 'A', x: 36, z: -45.2, look: [19, -42] },
  { id: 'a_g4', site: 'A', x: 41, z: -29.5, look: [35, -22] },
  { id: 'a_g5', site: 'A', x: 29.5, z: -44.6, look: [19, -42] },
  { id: 'b_g1', site: 'B', x: -44, z: -31.6, look: [-23, -29] },
  { id: 'b_g2', site: 'B', x: -27, z: -41.8, look: [-22, -42] },
  { id: 'b_g3', site: 'B', x: -38, z: -40, look: [-23, -29] },
  { id: 'b_g4', site: 'B', x: -43.5, z: -35, look: [-23, -32] },
  { id: 'b_g5', site: 'B', x: -31, z: -33, look: [-36, -27] },
];

/** Where the CT side regroups before retaking a planted site. */
export const CT_RALLY: Record<SiteId, [number, number][]> = {
  A: [[15.5, -44.6], [16.5, -42], [18, -40.4], [14.8, -41.4], [17.6, -44.2]],
  B: [[-10, -42.6], [-12, -41], [-14, -42.6], [-11, -41.4], [-13, -43.3]],
};

export const PLANT_SPOTS: Record<SiteId, { x: number; z: number }> = {
  A: { x: 33.3, z: -38.2 },
  B: { x: -36.3, z: -37.2 },
};

/** Waypoint sequences the T side follows for each strategy. */
export const ROUTES: Record<string, [number, number][]> = {
  A_LONG: [[32, 26], [35, 16], [35, 4], [35, -18], [35, -31]],
  B_RUSH: [[-37, 22], [-36, 0], [-36, -20], [-36, -30]],
  MID_B: [[0, 10], [0, -8], [-10, -9], [-22, -9], [-28, -9], [-36, -13], [-36, -20], [-36, -30]],
  MID_A: [[0, 10], [0, -7], [8, -7], [9, -22], [15, -33], [25, -37]],
};

export function floorHeightOf(f: FloorDef, x: number, z: number): number {
  const r = f.ramp;
  if (!r) return f.h;
  const t = r.axis === 'x' ? (x - f.x1) / (f.x2 - f.x1) : (z - f.z1) / (f.z2 - f.z1);
  return r.h0 + (r.h1 - r.h0) * Math.min(1, Math.max(0, t));
}

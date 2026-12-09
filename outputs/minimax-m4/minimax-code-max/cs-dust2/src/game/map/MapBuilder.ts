import type { Material, Rect, SiteId, Team, Vec3 } from '../types';
import {
  BASE_Y,
  CELL,
  CT_POSTS,
  CT_RALLY,
  FLOORS,
  MAP_BOUNDS,
  PLANT_SPOTS,
  PROPS,
  ROOFS,
  ROUTES,
  SITES,
  SPAWNS,
  T_GUARDS,
  floorHeightOf,
} from './dust2';
import type { FloorDef, TacticalPoint } from './dust2';
import { yawTo } from '../math';

export type BoxKind = 'wall' | 'floor' | 'step' | 'prop' | 'roof' | 'door';

export interface Box {
  id: number;
  minX: number;
  minY: number;
  minZ: number;
  maxX: number;
  maxY: number;
  maxZ: number;
  /** Material of the top face. */
  mat: Material;
  /** Material of the four side faces (and bottom). */
  sideMat: Material;
  kind: BoxKind;
  /** Blocks movement. */
  solid: boolean;
  /** Drawn by the renderer. */
  render: boolean;
  /** Bullet damage multiplier after passing through; 0 = stops bullets. */
  pen: number;
  tint: number;
}

export interface BuiltMap {
  boxes: Box[];
  floors: FloorDef[];
  bounds: Rect;
  cell: number;
  cols: number;
  rows: number;
  /** Region index per grid cell, -1 for solid. */
  cellFloor: Int16Array;
  /** Exact floor height at a point, NaN outside the playable area. */
  floorHeight(x: number, z: number): number;
  floorAt(x: number, z: number): FloorDef | null;
  siteAt(x: number, z: number): SiteId | null;
  spawns: Record<Team, (Vec3 & { yaw: number })[]>;
  ctPosts: TacticalPoint[];
  tGuards: TacticalPoint[];
  ctRally: Record<SiteId, Vec3[]>;
  plantSpots: Record<SiteId, Vec3>;
  routes: Record<string, Vec3[]>;
}

const DEFAULT_WALL_H = 7;
/** Solid cells further than this (in cells) from any floor are not generated at all. */
const WALL_DEPTH_CELLS = 8;
const RAMP_SLICE = 0.5;

export function buildMap(): BuiltMap {
  const bounds: Rect = { ...MAP_BOUNDS };
  const cols = Math.round((bounds.x2 - bounds.x1) / CELL);
  const rows = Math.round((bounds.z2 - bounds.z1) / CELL);
  const n = cols * rows;
  const cellFloor = new Int16Array(n).fill(-1);

  // ── 1. Rasterise the floor regions ────────────────────────────────────────
  FLOORS.forEach((f, fi) => {
    const c0 = Math.round((f.x1 - bounds.x1) / CELL);
    const c1 = Math.round((f.x2 - bounds.x1) / CELL);
    const r0 = Math.round((f.z1 - bounds.z1) / CELL);
    const r1 = Math.round((f.z2 - bounds.z1) / CELL);
    for (let r = r0; r < r1; r++) {
      for (let c = c0; c < c1; c++) {
        const i = r * cols + c;
        if (cellFloor[i] >= 0) {
          const other = FLOORS[cellFloor[i]];
          const h = floorHeightOf(f, bounds.x1 + (c + 0.5) * CELL, bounds.z1 + (r + 0.5) * CELL);
          const ho = floorHeightOf(other, bounds.x1 + (c + 0.5) * CELL, bounds.z1 + (r + 0.5) * CELL);
          if (Math.abs(h - ho) > 1e-3) {
            throw new Error(`Floor overlap: ${f.id} and ${other.id}`);
          }
          continue;
        }
        cellFloor[i] = fi;
      }
    }
  });

  // ── 2. Every solid cell inherits the nearest region (BFS) ─────────────────
  const nearest = new Int16Array(n).fill(-1);
  const dist = new Int16Array(n).fill(-1);
  const queue = new Int32Array(n);
  let qh = 0;
  let qt = 0;
  for (let i = 0; i < n; i++) {
    if (cellFloor[i] >= 0) {
      nearest[i] = cellFloor[i];
      dist[i] = 0;
      queue[qt++] = i;
    }
  }
  while (qh < qt) {
    const i = queue[qh++];
    const d = dist[i];
    if (d >= WALL_DEPTH_CELLS) continue;
    const c = i % cols;
    const r = (i - c) / cols;
    const visit = (j: number) => {
      if (dist[j] >= 0) return;
      dist[j] = d + 1;
      nearest[j] = nearest[i];
      queue[qt++] = j;
    };
    if (c > 0) visit(i - 1);
    if (c < cols - 1) visit(i + 1);
    if (r > 0) visit(i - cols);
    if (r < rows - 1) visit(i + cols);
  }

  // ── 3. Emit collision boxes ───────────────────────────────────────────────
  const boxes: Box[] = [];
  const add = (b: Omit<Box, 'id'>): Box => {
    const box: Box = { ...b, id: boxes.length };
    boxes.push(box);
    return box;
  };

  // 3a. Building mass around the walkable area (greedy-meshed).
  const used = new Uint8Array(n);
  const wallTop = (fi: number): number => Math.ceil(FLOORS[fi].h - 1e-6) + (FLOORS[fi].wallH ?? DEFAULT_WALL_H);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      if (cellFloor[i] >= 0 || used[i] || dist[i] < 0) continue;
      const fi = nearest[i];
      const top = wallTop(fi);
      let w = 1;
      while (c + w < cols) {
        const j = r * cols + c + w;
        if (cellFloor[j] >= 0 || used[j] || nearest[j] !== fi) break;
        w++;
      }
      let h = 1;
      grow: while (r + h < rows) {
        for (let k = 0; k < w; k++) {
          const j = (r + h) * cols + c + k;
          if (cellFloor[j] >= 0 || used[j] || nearest[j] !== fi) break grow;
        }
        h++;
      }
      for (let rr = r; rr < r + h; rr++) {
        for (let cc = c; cc < c + w; cc++) used[rr * cols + cc] = 1;
      }
      const f = FLOORS[fi];
      const mat: Material = f.wallMat ?? 'plaster';
      add({
        minX: bounds.x1 + c * CELL,
        maxX: bounds.x1 + (c + w) * CELL,
        minZ: bounds.z1 + r * CELL,
        maxZ: bounds.z1 + (r + h) * CELL,
        minY: BASE_Y,
        maxY: top,
        mat,
        sideMat: mat,
        kind: 'wall',
        solid: true,
        render: true,
        pen: 0,
        tint: f.tint ?? 0xffffff,
      });
    }
  }

  // 3b. Floor slabs. Ramps are sliced into low steps so that the whole world is
  //     plain axis-aligned boxes; smooth ramps are drawn as a slope by the renderer.
  for (const f of FLOORS) {
    const floorMat: Material = f.floorMat ?? 'sand';
    const sideMat: Material = f.wallMat ?? 'plaster';
    const tint = f.tint ?? 0xffffff;
    if (!f.ramp) {
      add({
        minX: f.x1,
        maxX: f.x2,
        minZ: f.z1,
        maxZ: f.z2,
        minY: BASE_Y,
        maxY: f.h,
        mat: floorMat,
        sideMat,
        kind: 'floor',
        solid: true,
        render: true,
        pen: 0,
        tint,
      });
      continue;
    }
    const alongX = f.ramp.axis === 'x';
    const len = alongX ? f.x2 - f.x1 : f.z2 - f.z1;
    const slices = Math.max(1, Math.round(len / RAMP_SLICE));
    const step = len / slices;
    for (let s = 0; s < slices; s++) {
      const a0 = (alongX ? f.x1 : f.z1) + s * step;
      const a1 = a0 + step;
      const h0 = floorHeightOf(f, alongX ? a0 : f.x1, alongX ? f.z1 : a0);
      const h1 = floorHeightOf(f, alongX ? a1 : f.x1, alongX ? f.z1 : a1);
      add({
        minX: alongX ? a0 : f.x1,
        maxX: alongX ? a1 : f.x2,
        minZ: alongX ? f.z1 : a0,
        maxZ: alongX ? f.z2 : a1,
        minY: BASE_Y,
        maxY: Math.min(h0, h1),
        mat: floorMat,
        sideMat,
        kind: 'step',
        solid: true,
        render: !!f.stairs,
        pen: 0,
        tint,
      });
    }
  }

  // 3c. Props, doors and wall pieces.
  const cellIndex = (x: number, z: number): number => {
    const c = Math.floor((x - bounds.x1) / CELL);
    const r = Math.floor((z - bounds.z1) / CELL);
    if (c < 0 || r < 0 || c >= cols || r >= rows) return -1;
    return r * cols + c;
  };
  for (const p of PROPS) {
    const base = p.y ?? floorHeightOf(FLOORS[cellFloor[cellIndex(p.x, p.z)]], p.x, p.z);
    const isDoor = p.kind === 'door';
    add({
      minX: p.x - p.w / 2,
      maxX: p.x + p.w / 2,
      minZ: p.z - p.d / 2,
      maxZ: p.z + p.d / 2,
      minY: base,
      maxY: base + p.h,
      mat: p.mat,
      sideMat: p.mat,
      kind: isDoor ? 'door' : 'prop',
      solid: true,
      render: true,
      pen: p.pen ?? 0,
      tint: p.tint ?? 0xffffff,
    });
  }

  // 3d. Roof slabs over the tunnels.
  for (const r of ROOFS) {
    add({
      minX: r.x1,
      maxX: r.x2,
      minZ: r.z1,
      maxZ: r.z2,
      minY: r.y1,
      maxY: r.y2,
      mat: r.mat,
      sideMat: r.mat,
      kind: 'roof',
      solid: true,
      render: true,
      pen: 0,
      tint: 0xffffff,
    });
  }

  // ── 4. Lookup helpers ─────────────────────────────────────────────────────
  const floorHeight = (x: number, z: number): number => {
    const i = cellIndex(x, z);
    if (i < 0 || cellFloor[i] < 0) return NaN;
    return floorHeightOf(FLOORS[cellFloor[i]], x, z);
  };
  const floorAt = (x: number, z: number): FloorDef | null => {
    const i = cellIndex(x, z);
    if (i < 0 || cellFloor[i] < 0) return null;
    return FLOORS[cellFloor[i]];
  };
  const siteAt = (x: number, z: number): SiteId | null => {
    for (const id of ['A', 'B'] as const) {
      const s = SITES[id];
      if (x >= s.x1 && x <= s.x2 && z >= s.z1 && z <= s.z2) return id;
    }
    return null;
  };

  const point = (x: number, z: number): Vec3 => ({ x, y: floorHeight(x, z), z });
  const spawns = {
    t: SPAWNS.t.map((s) => ({ ...point(s.x, s.z), yaw: yawTo(s.look[0] - s.x, s.look[1] - s.z) })),
    ct: SPAWNS.ct.map((s) => ({ ...point(s.x, s.z), yaw: yawTo(s.look[0] - s.x, s.look[1] - s.z) })),
  };
  const routes: Record<string, Vec3[]> = {};
  for (const [k, pts] of Object.entries(ROUTES)) routes[k] = pts.map(([x, z]) => point(x, z));

  return {
    boxes,
    floors: FLOORS,
    bounds,
    cell: CELL,
    cols,
    rows,
    cellFloor,
    floorHeight,
    floorAt,
    siteAt,
    spawns,
    ctPosts: CT_POSTS,
    tGuards: T_GUARDS,
    ctRally: { A: CT_RALLY.A.map(([x, z]) => point(x, z)), B: CT_RALLY.B.map(([x, z]) => point(x, z)) },
    plantSpots: { A: point(PLANT_SPOTS.A.x, PLANT_SPOTS.A.z), B: point(PLANT_SPOTS.B.x, PLANT_SPOTS.B.z) },
    routes,
  };
}

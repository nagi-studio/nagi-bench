import {
  BOMBSITES, CELL, CRATES, GRID_COLS, GRID_ROWS, MID_DOORS, WALKABLE_RECTS, WALL_HEIGHT, WORLD, ZONES,
} from './mapData';
import type { Collider, FloorStyle, Rect, SiteId, Vec2 } from './types';

// ---------------------------------------------------------------------------
// Grid helpers
// ---------------------------------------------------------------------------
export const cellCenterX = (ix: number): number => WORLD.minX + ix * CELL + CELL / 2;
export const cellCenterZ = (iz: number): number => WORLD.minZ + iz * CELL + CELL / 2;
export const toCellX = (x: number): number => Math.floor((x - WORLD.minX) / CELL);
export const toCellZ = (z: number): number => Math.floor((z - WORLD.minZ) / CELL);
export const insideCell = (ix: number, iz: number): boolean => ix >= 0 && ix < GRID_COLS && iz >= 0 && iz < GRID_ROWS;
export const idx = (ix: number, iz: number): number => iz * GRID_COLS + ix;
export const fromIdx = (i: number): { ix: number; iz: number } => ({ ix: i % GRID_COLS, iz: Math.floor(i / GRID_COLS) });
export const cellKey = (ix: number, iz: number): string => `${ix},${iz}`;

const inRect = (x: number, z: number, r: Rect): boolean => x >= r.x1 && x < r.x2 && z >= r.z1 && z < r.z2;

// ---------------------------------------------------------------------------
// Occupancy, walls, crates, colliders
// ---------------------------------------------------------------------------
export class MapGrid {
  readonly walkable: Uint8Array = new Uint8Array(GRID_COLS * GRID_ROWS); // raw floor cells
  readonly free: Uint8Array = new Uint8Array(GRID_COLS * GRID_ROWS); // walkable & not blocked by crate
  readonly crateCells: Uint8Array = new Uint8Array(GRID_COLS * GRID_ROWS);
  readonly wallCells: { ix: number; iz: number }[] = [];
  readonly floorCells: { ix: number; iz: number; style: FloorStyle }[] = [];
  readonly colliders: Collider[] = [];
  readonly crateColliders: Collider[] = [];
  readonly wallColliders: Collider[] = [];
  readonly doorColliders: Collider[] = [];

  constructor() {
    this.build();
  }

  private build(): void {
    // 1. raw floor
    for (let iz = 0; iz < GRID_ROWS; iz++) {
      for (let ix = 0; ix < GRID_COLS; ix++) {
        const cx = cellCenterX(ix);
        const cz = cellCenterZ(iz);
        if (WALKABLE_RECTS.some((r) => inRect(cx, cz, r))) {
          this.walkable[idx(ix, iz)] = 1;
        }
      }
    }

    // 2. crates occupy grid cells (all crates are aligned to the 2m grid)
    for (const c of CRATES) {
      for (let iz = 0; iz < GRID_ROWS; iz++) {
        for (let ix = 0; ix < GRID_COLS; ix++) {
          const cx = cellCenterX(ix);
          const cz = cellCenterZ(iz);
          // A cell is blocked when its 2x2 area overlaps the crate footprint.
          const overlapsX = cx + CELL / 2 > c.x - c.sx + 0.01 && cx - CELL / 2 < c.x + c.sx - 0.01;
          const overlapsZ = cz + CELL / 2 > c.z - c.sz + 0.01 && cz - CELL / 2 < c.z + c.sz - 0.01;
          if (overlapsX && overlapsZ) {
            if (!this.walkable[idx(ix, iz)]) {
              console.warn('[map] crate outside walkable area', c);
            }
            this.crateCells[idx(ix, iz)] = 1;
          }
        }
      }
      const col: Collider = {
        minX: c.x - c.sx, maxX: c.x + c.sx, minY: 0, maxY: c.h, minZ: c.z - c.sz, maxZ: c.z + c.sz,
        kind: 'crate', tag: c.style,
      };
      this.crateColliders.push(col);
      this.colliders.push(col);
    }

    for (let iz = 0; iz < GRID_ROWS; iz++) {
      for (let ix = 0; ix < GRID_COLS; ix++) {
        const i = idx(ix, iz);
        if (this.walkable[i] && !this.crateCells[i]) this.free[i] = 1;
        if (!this.walkable[i]) {
          let adjacent = false;
          for (let dz = -1; dz <= 1 && !adjacent; dz++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (!dx && !dz) continue;
              const nx = ix + dx;
              const nz = iz + dz;
              if (insideCell(nx, nz) && this.walkable[idx(nx, nz)]) {
                adjacent = true;
                break;
              }
            }
          }
          if (adjacent) {
            this.wallCells.push({ ix, iz });
            const cx = cellCenterX(ix);
            const cz = cellCenterZ(iz);
            const col: Collider = {
              minX: cx - CELL / 2, maxX: cx + CELL / 2, minY: 0, maxY: WALL_HEIGHT + (ix + iz) % 2 * 0.45,
              minZ: cz - CELL / 2, maxZ: cz + CELL / 2, kind: 'wall',
            };
            this.wallColliders.push(col);
            this.colliders.push(col);
          }
        }
      }
    }

    // 3. mid door frame posts (physical) — central opening is passable
    for (const d of MID_DOORS) {
      const col: Collider = {
        minX: d.x1, maxX: d.x2, minY: 0, maxY: 4.8, minZ: d.z1, maxZ: d.z2, kind: 'door', tag: 'mid-doors',
      };
      this.doorColliders.push(col);
      this.colliders.push(col);
    }

    // 4. floor visual styles per walkable cell
    const styleOrder: { style: FloorStyle; rect: Rect }[] = [
      { style: 'tunnel', rect: { x1: 40, x2: 56, z1: 18, z2: 42 } },
      { style: 'tunnel', rect: { x1: -22, x2: 56, z1: 28, z2: 42 } },
      { style: 'site', rect: BOMBSITES.A },
      { style: 'site', rect: BOMBSITES.B },
      { style: 'catwalk', rect: { x1: -22, x2: -8, z1: -30, z2: -22 } },
      { style: 'long', rect: { x1: 46, x2: 64, z1: -46, z2: -12 } },
      { style: 'long', rect: { x1: -22, x2: 64, z1: -46, z2: -30 } },
      { style: 'mid', rect: { x1: -8, x2: 8, z1: -30, z2: 22 } },
      { style: 'spawnT', rect: { x1: 36, x2: 64, z1: -12, z2: 18 } },
      { style: 'spawnCT', rect: { x1: -52, x2: -34, z1: -10, z2: 14 } },
      { style: 'corridor', rect: { x1: 8, x2: 36, z1: 6, z2: 20 } },
      { style: 'corridor', rect: { x1: -34, x2: -8, z1: -8, z2: 6 } },
      { style: 'corridor', rect: { x1: -48, x2: -38, z1: -22, z2: -10 } },
      { style: 'corridor', rect: { x1: -44, x2: -34, z1: 14, z2: 24 } },
    ];
    for (let iz = 0; iz < GRID_ROWS; iz++) {
      for (let ix = 0; ix < GRID_COLS; ix++) {
        if (!this.walkable[idx(ix, iz)]) continue;
        const cx = cellCenterX(ix);
        const cz = cellCenterZ(iz);
        const found = styleOrder.find((s) => inRect(cx, cz, s.rect));
        this.floorCells.push({ ix, iz, style: found ? found.style : 'sand' });
      }
    }
  }

  isFreeCell(ix: number, iz: number): boolean {
    return insideCell(ix, iz) && this.free[idx(ix, iz)] === 1;
  }

  isWalkableCell(ix: number, iz: number): boolean {
    return insideCell(ix, iz) && this.walkable[idx(ix, iz)] === 1;
  }

  nearestFreeCell(x: number, z: number): { ix: number; iz: number; x: number; z: number } {
    const startX = Math.min(GRID_COLS - 1, Math.max(0, toCellX(x)));
    const startZ = Math.min(GRID_ROWS - 1, Math.max(0, toCellZ(z)));
    if (this.isFreeCell(startX, startZ)) {
      return { ix: startX, iz: startZ, x: cellCenterX(startX), z: cellCenterZ(startZ) };
    }
    // ring search for the closest free cell
    let bestIx = -1;
    let bestIz = -1;
    let bestD = Number.POSITIVE_INFINITY;
    const maxR = 12;
    for (let r = 1; r <= maxR; r++) {
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
          const nx = startX + dx;
          const nz = startZ + dz;
          if (!this.isFreeCell(nx, nz)) continue;
          const d = dx * dx + dz * dz;
          if (d < bestD) {
            bestD = d;
            bestIx = nx;
            bestIz = nz;
          }
        }
      }
      if (bestIx >= 0) break;
    }
    if (bestIx < 0) return { ix: startX, iz: startZ, x: cellCenterX(startX), z: cellCenterZ(startZ) };
    return { ix: bestIx, iz: bestIz, x: cellCenterX(bestIx), z: cellCenterZ(bestIz) };
  }

  /** Clamp a point inside the nearest free cell center (for tactical waypoints). */
  snapToFree(x: number, z: number): Vec2 {
    const c = this.nearestFreeCell(x, z);
    return { x: c.x, z: c.z };
  }
}

// ---------------------------------------------------------------------------
// Zone lookup
// ---------------------------------------------------------------------------
export function zoneAt(x: number, z: number): { id: string; name: string; en: string } {
  let fallback = { id: 'UNKNOWN', name: '未知区域', en: 'UNKNOWN' };
  for (const zn of ZONES) {
    const r = zn.rect;
    if (x >= r.x1 && x <= r.x2 && z >= r.z1 && z <= r.z2) {
      // Prefer specific zones over their broad umbrella rects.
      if (zn.id === 'MID' && (z < -14 || z > 14)) {
        if (zn.en === 'MID') return { id: zn.id, name: '中路', en: 'MID' };
        fallback = { id: zn.id, name: '中路', en: 'MID' };
        continue;
      }
      return { id: zn.id, name: zn.name, en: zn.en };
    }
  }
  return fallback;
}

export function inBombsite(x: number, z: number): SiteId | null {
  for (const site of ['A', 'B'] as SiteId[]) {
    const r = BOMBSITES[site];
    if (x >= r.x1 && x <= r.x2 && z >= r.z1 && z <= r.z2) return site;
  }
  return null;
}

// ---------------------------------------------------------------------------
// A* pathfinding over the free-cell grid (8-way, no corner cutting)
// ---------------------------------------------------------------------------
class MinHeap {
  private items: { i: number; f: number }[] = [];
  push(i: number, f: number): void {
    const a = this.items;
    a.push({ i, f });
    let n = a.length - 1;
    while (n > 0) {
      const p = (n - 1) >> 1;
      if (a[p].f <= a[n].f) break;
      [a[p], a[n]] = [a[n], a[p]];
      n = p;
    }
  }
  pop(): { i: number; f: number } | undefined {
    const a = this.items;
    if (a.length === 0) return undefined;
    const top = a[0];
    const last = a.pop()!;
    if (a.length > 0) {
      a[0] = last;
      let n = 0;
      for (;;) {
        const l = n * 2 + 1;
        const r = l + 1;
        let m = n;
        if (l < a.length && a[l].f < a[m].f) m = l;
        if (r < a.length && a[r].f < a[m].f) m = r;
        if (m === n) break;
        [a[m], a[n]] = [a[n], a[m]];
        n = m;
      }
    }
    return top;
  }
  get size(): number {
    return this.items.length;
  }
}

const DIRS: { dx: number; dz: number; cost: number }[] = [
  { dx: 1, dz: 0, cost: 1 }, { dx: -1, dz: 0, cost: 1 },
  { dx: 0, dz: 1, cost: 1 }, { dx: 0, dz: -1, cost: 1 },
  { dx: 1, dz: 1, cost: Math.SQRT2 }, { dx: 1, dz: -1, cost: Math.SQRT2 },
  { dx: -1, dz: 1, cost: Math.SQRT2 }, { dx: -1, dz: -1, cost: Math.SQRT2 },
];

export class Navigator {
  private grid: MapGrid;
  private gScore: Float32Array = new Float32Array(GRID_COLS * GRID_ROWS);
  private cameFrom: Int32Array = new Int32Array(GRID_COLS * GRID_ROWS);
  private closed: Uint8Array = new Uint8Array(GRID_COLS * GRID_ROWS);
  private stamp = 0;
  private seen: Int32Array = new Int32Array(GRID_COLS * GRID_ROWS);

  constructor(grid: MapGrid) {
    this.grid = grid;
  }

  private heuristic(ax: number, az: number, bx: number, bz: number): number {
    const dx = Math.abs(ax - bx);
    const dz = Math.abs(az - bz);
    return Math.max(dx, dz) + (Math.SQRT2 - 1) * Math.min(dx, dz);
  }

  /** Returns world-space waypoints (cell centres) from start to goal, excluding the start cell. */
  findPathCells(sx: number, sz: number, gx: number, gz: number): Vec2[] {
    const grid = this.grid;
    const start = grid.nearestFreeCell(sx, sz);
    const goal = grid.nearestFreeCell(gx, gz);
    const sIdx = idx(start.ix, start.iz);
    const gIdx = idx(goal.ix, goal.iz);
    if (sIdx === gIdx) return [{ x: goal.x, z: goal.z }];

    this.stamp++;
    this.closed.fill(0);
    const heap = new MinHeap();
    this.seen[sIdx] = this.stamp;
    this.gScore[sIdx] = 0;
    this.cameFrom[sIdx] = -1;
    heap.push(sIdx, this.heuristic(start.ix, start.iz, goal.ix, goal.iz));

    let found = false;
    while (heap.size > 0) {
      const top = heap.pop()!;
      const cur = top.i;
      if (cur === gIdx) {
        found = true;
        break;
      }
      if (this.closed[cur]) continue;
      this.closed[cur] = 1;
      const cx = cur % GRID_COLS;
      const cz = Math.floor(cur / GRID_COLS);
      for (const d of DIRS) {
        const nx = cx + d.dx;
        const nz = cz + d.dz;
        if (!grid.isFreeCell(nx, nz)) continue;
        if (d.dx !== 0 && d.dz !== 0) {
          // Do not cut corners through blocked cells
          if (!grid.isFreeCell(cx + d.dx, cz) || !grid.isFreeCell(cx, cz + d.dz)) continue;
        }
        const ni = idx(nx, nz);
        if (this.closed[ni]) continue;
        const ng = this.gScore[cur] + d.cost;
        if (this.seen[ni] !== this.stamp || ng < this.gScore[ni]) {
          this.seen[ni] = this.stamp;
          this.gScore[ni] = ng;
          this.cameFrom[ni] = cur;
          this.closed[ni] = 0;
          heap.push(ni, ng + this.heuristic(nx, nz, goal.ix, goal.iz));
        }
      }
    }
    if (!found) return [];

    const cells: number[] = [];
    let c = gIdx;
    let guard = 0;
    while (c !== -1 && guard++ < 5000) {
      cells.push(c);
      if (c === sIdx) break;
      c = this.cameFrom[c];
    }
    cells.reverse();
    const raw: Vec2[] = [];
    for (let i = 1; i < cells.length; i++) {
      const ix = cells[i] % GRID_COLS;
      const iz = Math.floor(cells[i] / GRID_COLS);
      raw.push({ x: cellCenterX(ix), z: cellCenterZ(iz) });
    }
    return this.routeThroughMidDoors(raw, sx, sz);
  }

  /**
   * The centre of mid hosts the twin door frame posts. Grid pathing is cell based,
   * so whenever an edge would cross z = 6 outside the passable centre we insert
   * two approach points that funnel the walker through the open doorway.
   */
  private routeThroughMidDoors(points: Vec2[], sx: number, sz: number): Vec2[] {
    const DOOR_Z = 6;
    const SAFE_X = 5;
    const raw: Vec2[] = [{ x: sx, z: sz }, ...points];
    const res: Vec2[] = [];
    const push = (p: Vec2): void => {
      const last = res[res.length - 1];
      if (!last || Math.hypot(last.x - p.x, last.z - p.z) > 0.2) res.push(p);
    };
    for (let i = 1; i < raw.length; i++) {
      const a = raw[i - 1];
      const b = raw[i];
      const crosses = (a.z <= DOOR_Z && b.z > DOOR_Z) || (a.z >= DOOR_Z && b.z < DOOR_Z);
      // Only the centre corridor actually contains the door frame.
      const nearMid = Math.min(Math.abs(a.x), Math.abs(b.x)) <= 8.01;
      if (crosses && nearMid && (Math.abs(a.x) > SAFE_X || Math.abs(b.x) > SAFE_X)) {
        let dx = (a.x + b.x) / 2;
        dx = Math.max(-SAFE_X, Math.min(SAFE_X, dx));
        dx = 2 * Math.round((dx - 1) / 2) + 1; // odd cell-centre X
        dx = Math.max(-SAFE_X, Math.min(SAFE_X, dx));
        if (Math.abs(dx) % 2 === 0) dx = dx >= 0 ? 5 : -5;
        const fromZ = a.z > DOOR_Z ? 7 : 5;
        const toZ = b.z > DOOR_Z ? 7 : 5;
        push({ x: dx, z: fromZ });
        push({ x: dx, z: toZ });
      }
      push(b);
    }
    // the first entry is the (unmodified) start position — drop it from the output
    if (res.length > 0 && Math.hypot(res[0].x - sx, res[0].z - sz) < 0.25) res.shift();
    return res;
  }

  /** Path with optional forced intermediate waypoint (e.g. a lane entrance). */
  findPath(sx: number, sz: number, gx: number, gz: number, via?: Vec2 | null): Vec2[] {
    if (via) {
      const a = this.findPathCells(sx, sz, via.x, via.z);
      const b = this.findPathCells(via.x, via.z, gx, gz);
      const combined = [...a];
      for (const p of b) {
        const last = combined[combined.length - 1];
        if (!last || Math.hypot(last.x - p.x, last.z - p.z) > 0.3) combined.push(p);
      }
      return combined;
    }
    return this.findPathCells(sx, sz, gx, gz);
  }

  /** Connectivity check used for dev diagnostics. */
  allFreeCellsReachable(): boolean {
    const grid = this.grid;
    let total = 0;
    let startI = -1;
    for (let i = 0; i < grid.free.length; i++) {
      if (grid.free[i]) {
        total++;
        if (startI < 0) startI = i;
      }
    }
    if (startI < 0) return false;
    const q: number[] = [startI];
    const seen = new Uint8Array(grid.free.length);
    seen[startI] = 1;
    let reached = 0;
    while (q.length) {
      const cur = q.shift()!;
      reached++;
      const cx = cur % GRID_COLS;
      const cz = Math.floor(cur / GRID_COLS);
      for (const d of DIRS) {
        const nx = cx + d.dx;
        const nz = cz + d.dz;
        if (!grid.isFreeCell(nx, nz)) continue;
        if (d.dx !== 0 && d.dz !== 0 && (!grid.isFreeCell(cx + d.dx, cz) || !grid.isFreeCell(cx, cz + d.dz))) continue;
        const ni = idx(nx, nz);
        if (!seen[ni]) {
          seen[ni] = 1;
          q.push(ni);
        }
      }
    }
    return reached === total;
  }
}

import type { BombSite } from '../types';
import { clamp } from '../math';
import {
  CELL,
  CT_HOLDS,
  CT_ROTATOR_HOLD,
  FLOOR_RECTS,
  GRID_H,
  GRID_W,
  MAP_MAX_X,
  MAP_MAX_Z,
  MAP_MIN_X,
  MAP_MIN_Z,
  PLANT_ZONES,
  PROP_DEFS,
  SPAWNS,
  T_LURKER_HOLD,
  T_SPOTS,
  ZONE_INFO,
  type FloorMat,
  type PropDef,
  type ZoneId,
} from './dust2Data';

export interface AABB {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
  kind: 'wall' | 'prop';
  id?: string;
}

export interface WorldRayHit {
  t: number;
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
  kind: 'wall' | 'prop' | 'ground';
}

export interface WallCell {
  ix: number;
  iz: number;
  x: number;
  z: number;
  height: number;
}

export interface Vec2 {
  x: number;
  z: number;
}

class MinHeap {
  private items: number[] = [];
  private scores: number[] = [];

  get size(): number {
    return this.items.length;
  }

  push(item: number, score: number): void {
    this.items.push(item);
    this.scores.push(score);
    let i = this.items.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.scores[p] <= this.scores[i]) break;
      this.swap(i, p);
      i = p;
    }
  }

  pop(): number {
    const top = this.items[0];
    const lastItem = this.items.pop()!;
    const lastScore = this.scores.pop()!;
    if (this.items.length > 0) {
      this.items[0] = lastItem;
      this.scores[0] = lastScore;
      let i = 0;
      const n = this.items.length;
      for (;;) {
        const l = i * 2 + 1;
        const r = l + 1;
        let m = i;
        if (l < n && this.scores[l] < this.scores[m]) m = l;
        if (r < n && this.scores[r] < this.scores[m]) m = r;
        if (m === i) break;
        this.swap(i, m);
        i = m;
      }
    }
    return top;
  }

  private swap(a: number, b: number): void {
    const ti = this.items[a];
    this.items[a] = this.items[b];
    this.items[b] = ti;
    const ts = this.scores[a];
    this.scores[a] = this.scores[b];
    this.scores[b] = ts;
  }
}

/**
 * The complete Dust2 core map: 1m walkability grid, auto-generated perimeter walls,
 * prop colliders, navigation grid + A* pathfinder, ray casting and spatial queries.
 */
export class Dust2Map {
  readonly W = GRID_W;
  readonly H = GRID_H;
  readonly minX = MAP_MIN_X;
  readonly minZ = MAP_MIN_Z;
  readonly floor = new Uint8Array(GRID_W * GRID_H);
  readonly zoneGrid: (ZoneId | null)[] = new Array(GRID_W * GRID_H).fill(null);
  readonly floorMatGrid: (FloorMat | null)[] = new Array(GRID_W * GRID_H).fill(null);
  readonly navWalkable = new Uint8Array(GRID_W * GRID_H);

  readonly props: PropDef[] = PROP_DEFS;
  readonly propColliders: AABB[] = [];
  readonly wallColliders: AABB[] = [];
  readonly colliders: AABB[] = [];
  readonly wallCells: WallCell[] = [];

  // A* scratch storage (reused, generation-stamped)
  private gScore = new Float32Array(GRID_W * GRID_H);
  private parent = new Int32Array(GRID_W * GRID_H);
  private stamp = new Int32Array(GRID_W * GRID_H);
  private closed = new Uint8Array(GRID_W * GRID_H);
  private searchGen = 0;

  constructor() {
    this.buildFloor();
    this.buildWallCells();
    this.buildPropColliders();
    for (const wc of this.wallCells) {
      this.wallFlag[this.idx(wc.ix, wc.iz)] = 1;
    }
    this.buildWallColliders();
    this.colliders = [...this.wallColliders, ...this.propColliders];
    this.buildNavGrid();
  }

  private idx(ix: number, iz: number): number {
    return ix + iz * this.W;
  }

  cellX(ix: number): number {
    return this.minX + ix + 0.5;
  }

  cellZ(iz: number): number {
    return this.minZ + iz + 0.5;
  }

  ixOf(x: number): number {
    return Math.floor(x - this.minX);
  }

  izOf(z: number): number {
    return Math.floor(z - this.minZ);
  }

  inGrid(ix: number, iz: number): boolean {
    return ix >= 0 && iz >= 0 && ix < this.W && iz < this.H;
  }

  private buildFloor(): void {
    for (const rect of FLOOR_RECTS) {
      const x0 = Math.round(rect.x0 - this.minX);
      const x1 = Math.round(rect.x1 - this.minX);
      const z0 = Math.round(rect.z0 - this.minZ);
      const z1 = Math.round(rect.z1 - this.minZ);
      for (let iz = z0; iz < z1; iz++) {
        for (let ix = x0; ix < x1; ix++) {
          if (!this.inGrid(ix, iz)) continue;
          const id = this.idx(ix, iz);
          this.floor[id] = 1;
          this.zoneGrid[id] = rect.zone;
          this.floorMatGrid[id] = ZONE_INFO[rect.zone].mat;
        }
      }
    }
  }

  private buildWallCells(): void {
    for (let iz = 0; iz < this.H; iz++) {
      for (let ix = 0; ix < this.W; ix++) {
        if (this.floor[this.idx(ix, iz)]) continue;
        const adj =
          (this.inGrid(ix + 1, iz) && this.floor[this.idx(ix + 1, iz)]) ||
          (this.inGrid(ix - 1, iz) && this.floor[this.idx(ix - 1, iz)]) ||
          (this.inGrid(ix, iz + 1) && this.floor[this.idx(ix, iz + 1)]) ||
          (this.inGrid(ix, iz - 1) && this.floor[this.idx(ix, iz - 1)]);
        if (!adj) continue;
        const x = this.cellX(ix);
        const z = this.cellZ(iz);
        this.wallCells.push({ ix, iz, x, z, height: wallHeightAt(x, z) });
      }
    }
  }

  private buildPropColliders(): void {
    for (const p of this.props) {
      this.propColliders.push({
        minX: p.x - p.w / 2,
        maxX: p.x + p.w / 2,
        minY: 0,
        maxY: p.h,
        minZ: p.z - p.d / 2,
        maxZ: p.z + p.d / 2,
        kind: 'prop',
        id: p.id,
      });
    }
  }

  private buildWallColliders(): void {
    // Merge wall cells into horizontal runs per row for cheaper ray tests.
    for (let iz = 0; iz < this.H; iz++) {
      let runStart = -1;
      for (let ix = 0; ix <= this.W; ix++) {
        const isWall = ix < this.W && this.wallFlag[this.idx(ix, iz)] === 1;
        if (isWall && runStart < 0) runStart = ix;
        if (!isWall && runStart >= 0) {
          this.wallColliders.push({
            minX: this.minX + runStart,
            maxX: this.minX + ix,
            minY: 0,
            maxY: 14,
            minZ: this.minZ + iz,
            maxZ: this.minZ + iz + 1,
            kind: 'wall',
          });
          runStart = -1;
        }
      }
    }
  }

  private wallFlag = new Uint8Array(GRID_W * GRID_H);

  private buildNavGrid(): void {
    for (let iz = 0; iz < this.H; iz++) {
      for (let ix = 0; ix < this.W; ix++) {
        const id = this.idx(ix, iz);
        if (!this.floor[id]) continue;
        const cx = this.cellX(ix);
        const cz = this.cellZ(iz);
        this.navWalkable[id] = this.collidesCircle(cx, cz, 0.47) ? 0 : 1;
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Spatial helpers
  // ---------------------------------------------------------------------------

  isFloorCell(ix: number, iz: number): boolean {
    return this.inGrid(ix, iz) && this.floor[this.idx(ix, iz)] === 1;
  }

  isNavWalkable(ix: number, iz: number): boolean {
    return this.inGrid(ix, iz) && this.navWalkable[this.idx(ix, iz)] === 1;
  }

  zoneAt(x: number, z: number): ZoneId | null {
    const ix = this.ixOf(x);
    const iz = this.izOf(z);
    if (!this.inGrid(ix, iz)) return null;
    return this.zoneGrid[this.idx(ix, iz)];
  }

  calloutAt(x: number, z: number): string {
    const zone = this.zoneAt(x, z);
    return zone ? ZONE_INFO[zone].label : '炙热沙城';
  }

  plantSiteAt(x: number, z: number): BombSite | null {
    for (const site of ['A', 'B'] as BombSite[]) {
      const p = PLANT_ZONES[site];
      if (x >= p.x0 && x <= p.x1 && z >= p.z0 && z <= p.z1) return site;
    }
    return null;
  }

  /** True if a circle at (x,z) intersects any non-walkable cell or prop. */
  collidesCircle(x: number, z: number, r: number): boolean {
    const ix0 = Math.floor(x - r - this.minX);
    const ix1 = Math.floor(x + r - this.minX);
    const iz0 = Math.floor(z - r - this.minZ);
    const iz1 = Math.floor(z + r - this.minZ);
    const r2 = r * r;
    for (let iz = iz0; iz <= iz1; iz++) {
      for (let ix = ix0; ix <= ix1; ix++) {
        if (ix >= 0 && iz >= 0 && ix < this.W && iz < this.H && this.floor[this.idx(ix, iz)]) continue;
        const cx0 = this.minX + ix;
        const cz0 = this.minZ + iz;
        const nx = clamp(x, cx0, cx0 + 1);
        const nz = clamp(z, cz0, cz0 + 1);
        const dx = x - nx;
        const dz = z - nz;
        if (dx * dx + dz * dz < r2 - 1e-9) return true;
      }
    }
    for (let i = 0; i < this.propColliders.length; i++) {
      if (circleHitsAABB(x, z, r, this.propColliders[i])) return true;
    }
    return false;
  }

  /** True if a point has clearance radius r from walls/props. */
  isFree(x: number, z: number, r = 0.42): boolean {
    return !this.collidesCircle(x, z, r);
  }

  lineClear(ax: number, az: number, bx: number, bz: number, r = 0.43): boolean {
    const dx = bx - ax;
    const dz = bz - az;
    const dist = Math.hypot(dx, dz);
    const steps = Math.max(1, Math.ceil(dist / 0.22));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      if (this.collidesCircle(ax + dx * t, az + dz * t, r)) return false;
    }
    return true;
  }

  nearestNavCell(x: number, z: number, maxRing = 5): { ix: number; iz: number } | null {
    const cx = clamp(Math.floor(x - this.minX), 0, this.W - 1);
    const cz = clamp(Math.floor(z - this.minZ), 0, this.H - 1);
    if (this.isNavWalkable(cx, cz)) return { ix: cx, iz: cz };
    let best: { ix: number; iz: number } | null = null;
    let bestD = Infinity;
    for (let ring = 1; ring <= maxRing; ring++) {
      for (let dz = -ring; dz <= ring; dz++) {
        for (let dx = -ring; dx <= ring; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== ring) continue;
          const ix = cx + dx;
          const iz = cz + dz;
          if (!this.isNavWalkable(ix, iz)) continue;
          const d = (this.cellX(ix) - x) ** 2 + (this.cellZ(iz) - z) ** 2;
          if (d < bestD) {
            bestD = d;
            best = { ix, iz };
          }
        }
      }
      if (best) return best;
    }
    return best;
  }

  // ---------------------------------------------------------------------------
  // Ray casting
  // ---------------------------------------------------------------------------

  raycastWorld(
    ox: number,
    oy: number,
    oz: number,
    dx: number,
    dy: number,
    dz: number,
    maxDist: number,
    includeGround = true,
    includeProps = true,
  ): WorldRayHit | null {
    let best: WorldRayHit | null = null;
    let bestT = maxDist;
    const lists = includeProps ? [this.wallColliders, this.propColliders] : [this.wallColliders];
    for (const list of lists) {
      for (let i = 0; i < list.length; i++) {
        const box = list[i];
        const hit = rayAABB(ox, oy, oz, dx, dy, dz, box, bestT);
        if (hit && hit.t < bestT) {
          bestT = hit.t;
          best = {
            t: hit.t,
            x: ox + dx * hit.t,
            y: oy + dy * hit.t,
            z: oz + dz * hit.t,
            nx: hit.nx,
            ny: hit.ny,
            nz: hit.nz,
            kind: box.kind,
          };
        }
      }
    }
    if (includeGround && dy < -1e-6) {
      const t = -oy / dy;
      if (t > 0.001 && t < bestT) {
        bestT = t;
        best = { t, x: ox + dx * t, y: 0, z: oz + dz * t, nx: 0, ny: 1, nz: 0, kind: 'ground' };
      }
    }
    return best;
  }

  hasLOS(ax: number, ay: number, az: number, bx: number, by: number, bz: number): boolean {
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;
    const dist = Math.hypot(dx, dy, dz);
    if (dist < 0.001) return true;
    const inv = 1 / dist;
    const hit = this.raycastWorld(ax, ay, az, dx * inv, dy * inv, dz * inv, dist - 0.05, false, true);
    return hit === null;
  }

  /** Faster 2D-safe world LOS from eye height to a target point. */
  hasLOS2D(ax: number, az: number, bx: number, bz: number, ay = 1.6, by = 1.6): boolean {
    return this.hasLOS(ax, ay, az, bx, by, bz);
  }

  // ---------------------------------------------------------------------------
  // A* navigation
  // ---------------------------------------------------------------------------

  findPath(sx: number, sz: number, gx: number, gz: number): Vec2[] {
    const start = this.nearestNavCell(sx, sz, 6);
    const goal = this.nearestNavCell(gx, gz, 6);
    if (!start || !goal) return [];
    const startId = this.idx(start.ix, start.iz);
    const goalId = this.idx(goal.ix, goal.iz);

    const goalPassable = !this.collidesCircle(gx, gz, 0.44);
    const finalPoint: Vec2 = goalPassable ? { x: gx, z: gz } : { x: this.cellX(goal.ix), z: this.cellZ(goal.iz) };

    if (startId === goalId) return [finalPoint];

    this.searchGen++;
    const gen = this.searchGen;
    const W = this.W;
    const H = this.H;
    const open = new MinHeap();
    const g = this.gScore;
    const parent = this.parent;
    const stamp = this.stamp;
    const closed = this.closed;

    const heuristic = (ix: number, iz: number): number => {
      const dx = Math.abs(ix - goal.ix);
      const dz = Math.abs(iz - goal.iz);
      return Math.max(dx, dz) + (Math.SQRT2 - 1) * Math.min(dx, dz);
    };

    stamp[startId] = gen;
    g[startId] = 0;
    parent[startId] = -1;
    closed[startId] = 0;
    open.push(startId, heuristic(start.ix, start.iz));

    const dirs = [
      [1, 0, 1],
      [-1, 0, 1],
      [0, 1, 1],
      [0, -1, 1],
      [1, 1, Math.SQRT2],
      [1, -1, Math.SQRT2],
      [-1, 1, Math.SQRT2],
      [-1, -1, Math.SQRT2],
    ];

    let found = false;
    let guard = 0;
    while (open.size > 0 && guard++ < 40000) {
      const cur = open.pop();
      if (closed[cur] === 1 && stamp[cur] === gen) continue;
      // closed flag is per-search via stamp: use negative encoding isn't necessary;
      // we mark closed using a second stamp array bit.
      if (this.closedStamp[cur] === gen) continue;
      this.closedStamp[cur] = gen;
      if (cur === goalId) {
        found = true;
        break;
      }
      const cix = cur % W;
      const ciz = (cur / W) | 0;
      const cg = g[cur];
      for (let d = 0; d < 8; d++) {
        const dx = dirs[d][0];
        const dz = dirs[d][1];
        const cost = dirs[d][2];
        const nix = cix + dx;
        const niz = ciz + dz;
        if (!this.isNavWalkable(nix, niz)) continue;
        if (dx !== 0 && dz !== 0) {
          // prevent cutting corners
          if (!this.isNavWalkable(cix + dx, ciz) || !this.isNavWalkable(cix, ciz + dz)) continue;
        }
        const nid = nix + niz * W;
        if (this.closedStamp[nid] === gen) continue;
        const ng = cg + cost;
        if (stamp[nid] !== gen || ng < g[nid]) {
          stamp[nid] = gen;
          g[nid] = ng;
          parent[nid] = cur;
          open.push(nid, ng + heuristic(nix, niz));
        }
      }
    }
    if (!found) return [];

    const raw: Vec2[] = [];
    let cur = goalId;
    let safety = 0;
    while (cur !== -1 && safety++ < 20000) {
      const ix = cur % W;
      const iz = (cur / W) | 0;
      raw.push({ x: this.cellX(ix), z: this.cellZ(iz) });
      if (cur === startId) break;
      cur = parent[cur];
    }
    raw.reverse();
    raw[raw.length - 1] = finalPoint;

    // String-pull smoothing with collision clearance.
    const smoothed: Vec2[] = [];
    let i = 0;
    while (i < raw.length) {
      smoothed.push(raw[i]);
      let j = raw.length - 1;
      for (; j > i + 1; j--) {
        if (this.lineClear(raw[i].x, raw[i].z, raw[j].x, raw[j].z, 0.42)) break;
      }
      if (j <= i) {
        i++;
      } else {
        i = j;
      }
    }
    // Drop the first point if it's practically where we already are.
    if (smoothed.length > 1 && Math.hypot(smoothed[0].x - sx, smoothed[0].z - sz) < 0.35) {
      smoothed.shift();
    }
    return smoothed;
  }

  private closedStamp = new Int32Array(GRID_W * GRID_H);

  // ---------------------------------------------------------------------------
  // Validation helpers (used by tests / debug overlay)
  // ---------------------------------------------------------------------------

  validateConnectivity(): { ok: boolean; unreachableKeyPoints: string[]; navCells: number } {
    const start = this.nearestNavCell(SPAWNS.T[0].x, SPAWNS.T[0].z, 4)!;
    const seen = new Uint8Array(this.W * this.H);
    const queue: number[] = [this.idx(start.ix, start.iz)];
    seen[queue[0]] = 1;
    let head = 0;
    let count = 0;
    while (head < queue.length) {
      const cur = queue[head++];
      count++;
      const ix = cur % this.W;
      const iz = (cur / this.W) | 0;
      const ns = [
        [ix + 1, iz],
        [ix - 1, iz],
        [ix, iz + 1],
        [ix, iz - 1],
      ];
      for (const [nx, nz] of ns) {
        if (!this.isNavWalkable(nx, nz)) continue;
        const nid = this.idx(nx, nz);
        if (seen[nid]) continue;
        seen[nid] = 1;
        queue.push(nid);
      }
    }
    let total = 0;
    for (let iz = 0; iz < this.H; iz++) for (let ix = 0; ix < this.W; ix++) if (this.navWalkable[this.idx(ix, iz)]) total++;

    const keyPoints: [string, number, number][] = [
      ...SPAWNS.T.map((s, i) => [`T spawn ${i}`, s.x, s.z] as [string, number, number]),
      ...SPAWNS.CT.map((s, i) => [`CT spawn ${i}`, s.x, s.z] as [string, number, number]),
      ['A plant spot', PLANT_ZONES.A.cx, PLANT_ZONES.A.cz],
      ['B plant spot', PLANT_ZONES.B.cx, PLANT_ZONES.B.cz],
      ['A site centre', 32.6, 19.2],
      ['B site centre', -35, -25],
      ['Mid doors north', 0, -18],
      ['Mid doors south', 0, -12],
      ['Catwalk mid', 10, 6.5],
      ['A long doors north', 24, -37.5],
      ['A long doors south', 24, -32.5],
      ['B upper neck', -33.5, -37],
      ['B lower door', -31.5, -12],
      ...T_SPOTS.A.map((p, i) => [`T spot A${i}`, p[0], p[1]] as [string, number, number]),
      ...T_SPOTS.B.map((p, i) => [`T spot B${i}`, p[0], p[1]] as [string, number, number]),
      ...CT_HOLDS.A.map((p, i) => [`CT hold A${i}`, p[0], p[1]] as [string, number, number]),
      ...CT_HOLDS.B.map((p, i) => [`CT hold B${i}`, p[0], p[1]] as [string, number, number]),
      ['CT rotator hold', CT_ROTATOR_HOLD[0], CT_ROTATOR_HOLD[1]],
      ['T lurker hold', T_LURKER_HOLD[0], T_LURKER_HOLD[1]],
    ];
    const unreachable: string[] = [];
    for (const [name, x, z] of keyPoints) {
      const cell = this.nearestNavCell(x, z, 3);
      if (!cell) {
        unreachable.push(`${name} (no nav cell)`);
        continue;
      }
      if (!seen[this.idx(cell.ix, cell.iz)]) unreachable.push(name);
      else if (Math.hypot(this.cellX(cell.ix) - x, this.cellZ(cell.iz) - z) > 1.6) unreachable.push(`${name} (nearest nav cell far)`);
    }
    return { ok: unreachable.length === 0 && count === total, unreachableKeyPoints: unreachable, navCells: total };
  }
}

export function wallHeightAt(x: number, z: number): number {
  const a = 0.5 + 0.5 * Math.sin(x * 0.17 + z * 0.07 + 1.3);
  const b = 0.55 + 0.45 * Math.cos(z * 0.13 - x * 0.045 + 0.4);
  return 5.4 + a * b * 2.1;
}

export function circleHitsAABB(x: number, z: number, r: number, box: AABB): boolean {
  const nx = clamp(x, box.minX, box.maxX);
  const nz = clamp(z, box.minZ, box.maxZ);
  const dx = x - nx;
  const dz = z - nz;
  return dx * dx + dz * dz < r * r - 1e-9;
}

export function rayAABB(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  box: AABB,
  maxDist: number,
): { t: number; nx: number; ny: number; nz: number } | null {
  let tmin = 0;
  let tmax = maxDist;
  let nx = 0;
  let ny = 0;
  let nz = 0;
  // X axis
  if (Math.abs(dx) < 1e-8) {
    if (ox < box.minX || ox > box.maxX) return null;
  } else {
    const inv = 1 / dx;
    let t1 = (box.minX - ox) * inv;
    let t2 = (box.maxX - ox) * inv;
    let sign = -1;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
      sign = 1;
    }
    if (t1 > tmin) {
      tmin = t1;
      nx = sign;
      ny = 0;
      nz = 0;
    }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  // Y axis
  if (Math.abs(dy) < 1e-8) {
    if (oy < box.minY || oy > box.maxY) return null;
  } else {
    const inv = 1 / dy;
    let t1 = (box.minY - oy) * inv;
    let t2 = (box.maxY - oy) * inv;
    let sign = -1;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
      sign = 1;
    }
    if (t1 > tmin) {
      tmin = t1;
      nx = 0;
      ny = sign;
      nz = 0;
    }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  // Z axis
  if (Math.abs(dz) < 1e-8) {
    if (oz < box.minZ || oz > box.maxZ) return null;
  } else {
    const inv = 1 / dz;
    let t1 = (box.minZ - oz) * inv;
    let t2 = (box.maxZ - oz) * inv;
    let sign = -1;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
      sign = 1;
    }
    if (t1 > tmin) {
      tmin = t1;
      nx = 0;
      ny = 0;
      nz = sign;
    }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  if (tmin <= 0.0001) return null;
  return { t: tmin, nx, ny, nz };
}

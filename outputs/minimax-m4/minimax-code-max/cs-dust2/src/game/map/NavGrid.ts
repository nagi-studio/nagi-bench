import { PLAYER } from '../config';
import type { Rect, Vec3 } from '../types';
import type { CollisionWorld } from './Collision';
import type { BuiltMap } from './MapBuilder';

/** Half-width used when testing whether a cell can hold a character. */
const AGENT_HALF = 0.42;
/** Largest drop a bot is willing to take off a ledge. */
const MAX_DROP = 3.2;
const CLEAR_CAP = 5;
const SQRT2 = Math.SQRT2;
/** Extra path cost (metres) for cells hugging a wall, by clearance in cells. */
const WALL_PENALTY = [0, 1.6, 0.7, 0.25, 0.08, 0];

/**
 * Walkability grid generated from the collision world plus A* path finding.
 *
 * Because the grid is derived from the same boxes the characters collide with, bots can
 * never plan a route through geometry. Diagonal moves never cut corners, and one-way
 * "drop" edges let bots hop down ledges (e.g. catwalk → mid) without being able to climb
 * them.
 */
export class NavGrid {
  readonly cols: number;
  readonly rows: number;
  readonly cell: number;
  readonly ox: number;
  readonly oz: number;
  readonly walk: Uint8Array;
  readonly height: Float32Array;
  /** Distance to the nearest blocked cell in cells (capped). */
  readonly clear: Uint8Array;
  walkableCount = 0;

  private readonly g: Float32Array;
  private readonly parent: Int32Array;
  private readonly mark: Uint32Array;
  private gen = 0;
  private heapNode: Int32Array;
  private heapKey: Float32Array;
  private heapSize = 0;

  constructor(
    private readonly map: BuiltMap,
    world: CollisionWorld,
  ) {
    this.cols = map.cols;
    this.rows = map.rows;
    this.cell = map.cell;
    this.ox = map.bounds.x1;
    this.oz = map.bounds.z1;
    const n = this.cols * this.rows;
    this.walk = new Uint8Array(n);
    this.height = new Float32Array(n).fill(NaN);
    this.clear = new Uint8Array(n);
    this.g = new Float32Array(n);
    this.parent = new Int32Array(n);
    this.mark = new Uint32Array(n);
    this.heapNode = new Int32Array(n * 2);
    this.heapKey = new Float32Array(n * 2);

    const bodyH = PLAYER.height - PLAYER.stepHeight - 0.01;
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const i = r * this.cols + c;
        const x = this.ox + (c + 0.5) * this.cell;
        const z = this.oz + (r + 0.5) * this.cell;
        const h = map.floorHeight(x, z);
        if (Number.isNaN(h)) continue;
        if (world.overlapsBody(x, h + PLAYER.stepHeight + 0.01, z, AGENT_HALF, bodyH)) continue;
        this.walk[i] = 1;
        this.height[i] = h;
        this.walkableCount++;
      }
    }

    // Clearance: multi-source BFS from blocked cells.
    const queue = new Int32Array(n);
    let qh = 0;
    let qt = 0;
    for (let i = 0; i < n; i++) {
      if (!this.walk[i]) {
        this.clear[i] = 0;
        queue[qt++] = i;
      } else {
        this.clear[i] = CLEAR_CAP;
      }
    }
    while (qh < qt) {
      const i = queue[qh++];
      const d = this.clear[i];
      if (d >= CLEAR_CAP) continue;
      const c = i % this.cols;
      const r = (i - c) / this.cols;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const rr = r + dr;
          const cc = c + dc;
          if (rr < 0 || cc < 0 || rr >= this.rows || cc >= this.cols) continue;
          const j = rr * this.cols + cc;
          if (this.clear[j] > d + 1) {
            this.clear[j] = d + 1;
            queue[qt++] = j;
          }
        }
      }
    }
  }

  index(x: number, z: number): number {
    const c = Math.floor((x - this.ox) / this.cell);
    const r = Math.floor((z - this.oz) / this.cell);
    if (c < 0 || r < 0 || c >= this.cols || r >= this.rows) return -1;
    return r * this.cols + c;
  }

  isWalkable(x: number, z: number): boolean {
    const i = this.index(x, z);
    return i >= 0 && this.walk[i] === 1;
  }

  /** Height of the walkable surface at a point, NaN when blocked. */
  heightAt(x: number, z: number): number {
    const i = this.index(x, z);
    return i >= 0 && this.walk[i] ? this.height[i] : NaN;
  }

  center(i: number, out: Vec3): Vec3 {
    const c = i % this.cols;
    const r = (i - c) / this.cols;
    out.x = this.ox + (c + 0.5) * this.cell;
    out.z = this.oz + (r + 0.5) * this.cell;
    out.y = this.height[i];
    return out;
  }

  /** Closest walkable cell index within `maxR` cells, or -1. */
  nearestWalkable(x: number, z: number, maxR = 8): number {
    const c0 = Math.floor((x - this.ox) / this.cell);
    const r0 = Math.floor((z - this.oz) / this.cell);
    let best = -1;
    let bestD = Infinity;
    for (let ring = 0; ring <= maxR; ring++) {
      if (best >= 0 && (ring - 1) * this.cell > Math.sqrt(bestD)) break;
      for (let dr = -ring; dr <= ring; dr++) {
        for (let dc = -ring; dc <= ring; dc++) {
          if (Math.max(Math.abs(dr), Math.abs(dc)) !== ring) continue;
          const c = c0 + dc;
          const r = r0 + dr;
          if (c < 0 || r < 0 || c >= this.cols || r >= this.rows) continue;
          const i = r * this.cols + c;
          if (!this.walk[i]) continue;
          const px = this.ox + (c + 0.5) * this.cell - x;
          const pz = this.oz + (r + 0.5) * this.cell - z;
          const d = px * px + pz * pz;
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        }
      }
    }
    return best;
  }

  /** Snap a point onto the nearest walkable cell centre. */
  snap(x: number, z: number, out: Vec3 = { x: 0, y: 0, z: 0 }): Vec3 {
    const i = this.nearestWalkable(x, z, 12);
    if (i < 0) {
      out.x = x;
      out.y = this.map.floorHeight(x, z);
      out.z = z;
      return out;
    }
    return this.center(i, out);
  }

  /** Random walkable point inside a rectangle (falls back to the nearest cell). */
  randomPointIn(rect: Rect, rnd: () => number, out: Vec3 = { x: 0, y: 0, z: 0 }): Vec3 {
    for (let k = 0; k < 24; k++) {
      const x = rect.x1 + (rect.x2 - rect.x1) * rnd();
      const z = rect.z1 + (rect.z2 - rect.z1) * rnd();
      const i = this.index(x, z);
      if (i >= 0 && this.walk[i] && this.clear[i] >= 2) {
        out.x = x;
        out.z = z;
        out.y = this.height[i];
        return out;
      }
    }
    return this.snap((rect.x1 + rect.x2) / 2, (rect.z1 + rect.z2) / 2, out);
  }

  // ── Binary heap ───────────────────────────────────────────────────────────
  private heapPush(node: number, key: number): void {
    if (this.heapSize >= this.heapNode.length) {
      const nn = new Int32Array(this.heapNode.length * 2);
      nn.set(this.heapNode);
      this.heapNode = nn;
      const nk = new Float32Array(this.heapKey.length * 2);
      nk.set(this.heapKey);
      this.heapKey = nk;
    }
    let i = this.heapSize++;
    const nodes = this.heapNode;
    const keys = this.heapKey;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (keys[p] <= key) break;
      nodes[i] = nodes[p];
      keys[i] = keys[p];
      i = p;
    }
    nodes[i] = node;
    keys[i] = key;
  }

  private heapPop(): number {
    const nodes = this.heapNode;
    const keys = this.heapKey;
    const top = nodes[0];
    const size = --this.heapSize;
    if (size > 0) {
      const node = nodes[size];
      const key = keys[size];
      let i = 0;
      for (;;) {
        let child = i * 2 + 1;
        if (child >= size) break;
        if (child + 1 < size && keys[child + 1] < keys[child]) child++;
        if (keys[child] >= key) break;
        nodes[i] = nodes[child];
        keys[i] = keys[child];
        i = child;
      }
      nodes[i] = node;
      keys[i] = key;
    }
    return top;
  }

  /** Can a character step from cell a to the adjacent cell b? */
  private canStep(a: number, b: number): boolean {
    if (!this.walk[b]) return false;
    const dh = this.height[b] - this.height[a];
    return dh <= PLAYER.stepHeight && dh >= -MAX_DROP;
  }

  /**
   * A* from (sx, sz) to (tx, tz). Returns the smoothed list of waypoints (start excluded)
   * or null when no route exists.
   */
  findPath(sx: number, sz: number, tx: number, tz: number): Vec3[] | null {
    const start = this.nearestWalkable(sx, sz, 6);
    const goal = this.nearestWalkable(tx, tz, 10);
    if (start < 0 || goal < 0) return null;
    const goalPt: Vec3 = { x: 0, y: 0, z: 0 };
    this.center(goal, goalPt);
    if (this.index(tx, tz) === goal) {
      goalPt.x = tx;
      goalPt.z = tz;
    }
    if (start === goal) return [goalPt];

    const cols = this.cols;
    const rows = this.rows;
    const gen = (this.gen += 2);
    const OPEN = gen;
    const CLOSED = gen + 1;
    const g = this.g;
    const parent = this.parent;
    const mark = this.mark;
    const gc = goal % cols;
    const gr = (goal - gc) / cols;
    const h = (i: number): number => {
      const c = i % cols;
      const r = (i - c) / cols;
      const dc = Math.abs(c - gc);
      const dr = Math.abs(r - gr);
      return (Math.max(dc, dr) + (SQRT2 - 1) * Math.min(dc, dr)) * this.cell;
    };

    this.heapSize = 0;
    g[start] = 0;
    parent[start] = -1;
    mark[start] = OPEN;
    this.heapPush(start, h(start));

    let found = false;
    while (this.heapSize > 0) {
      const cur = this.heapPop();
      if (mark[cur] === CLOSED) continue;
      mark[cur] = CLOSED;
      if (cur === goal) {
        found = true;
        break;
      }
      const c = cur % cols;
      const r = (cur - c) / cols;
      const curH = this.height[cur];
      const curG = g[cur];
      for (let dr = -1; dr <= 1; dr++) {
        const rr = r + dr;
        if (rr < 0 || rr >= rows) continue;
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const cc = c + dc;
          if (cc < 0 || cc >= cols) continue;
          const nb = rr * cols + cc;
          if (mark[nb] === CLOSED || !this.canStep(cur, nb)) continue;
          const diag = dr !== 0 && dc !== 0;
          if (diag) {
            // Never cut a corner: both orthogonal neighbours must be passable too.
            if (!this.canStep(cur, r * cols + cc) || !this.canStep(cur, rr * cols + c)) continue;
          }
          const dh = this.height[nb] - curH;
          let cost = (diag ? SQRT2 : 1) * this.cell + WALL_PENALTY[this.clear[nb]];
          if (dh < -PLAYER.stepHeight) cost += 1.5;
          const ng = curG + cost;
          if (mark[nb] === OPEN && ng >= g[nb]) continue;
          g[nb] = ng;
          parent[nb] = cur;
          mark[nb] = OPEN;
          this.heapPush(nb, ng + h(nb));
        }
      }
    }
    if (!found) return null;

    const cells: number[] = [];
    for (let i = goal; i >= 0; i = parent[i]) cells.push(i);
    cells.reverse();

    // String pulling: skip waypoints that can be reached in a straight walkable line.
    const pts: Vec3[] = cells.map((i) => this.center(i, { x: 0, y: 0, z: 0 }));
    pts[pts.length - 1] = goalPt;
    const out: Vec3[] = [];
    let anchor = 0;
    while (anchor < pts.length - 1) {
      let far = anchor + 1;
      const limit = Math.min(pts.length - 1, anchor + 48);
      for (let j = limit; j > anchor + 1; j--) {
        if (this.lineWalkable(pts[anchor], pts[j])) {
          far = j;
          break;
        }
      }
      out.push(pts[far]);
      anchor = far;
    }
    return out;
  }

  /** Straight-line walkability test used for path smoothing. */
  lineWalkable(a: Vec3, b: Vec3): boolean {
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz);
    const n = Math.max(1, Math.ceil(len / 0.2));
    let prev = this.heightAt(a.x, a.z);
    if (Number.isNaN(prev)) return false;
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const idx = this.index(a.x + dx * t, a.z + dz * t);
      if (idx < 0 || !this.walk[idx] || this.clear[idx] < 2) return false;
      const hh = this.height[idx];
      if (Math.abs(hh - prev) > PLAYER.stepHeight) return false;
      prev = hh;
    }
    return true;
  }
}

import type { CollisionWorld } from './collision';
import type { Rng } from '../core/math';

export const NAV_CELL = 0.5;
const RADIUS = 0.4;
const HEIGHT = 1.8;
const STEP = 0.5;
const MAX_DROP = 3.3;

export interface P2 {
  x: number;
  z: number;
}

/**
 * 导航网格：从出生点泛洪得到“人能站的格子 + 高度”，边是有向的（可以跳下猫道，但爬不上来）。
 * 寻路 A* + 拉绳平滑，全部自实现。
 */
export class NavGrid {
  readonly cols: number;
  readonly rows: number;
  readonly h: Float32Array; // NaN = 不可走
  private wallCost: Float32Array;
  private g: Float32Array;
  private from: Int32Array;
  private gen: Int32Array;
  private closed: Int32Array;
  private curGen = 0;
  private heapK: Float32Array;
  private heapV: Int32Array;

  constructor(private world: CollisionWorld, w: number, d: number, seed: P2 & { y: number }) {
    this.cols = Math.round(w / NAV_CELL);
    this.rows = Math.round(d / NAV_CELL);
    const n = this.cols * this.rows;
    this.h = new Float32Array(n).fill(NaN);
    this.wallCost = new Float32Array(n);
    this.g = new Float32Array(n);
    this.from = new Int32Array(n);
    this.gen = new Int32Array(n);
    this.closed = new Int32Array(n);
    this.heapK = new Float32Array(n * 4);
    this.heapV = new Int32Array(n * 4);
    this.flood(seed);
    this.computeWallCost();
  }

  idx(x: number, z: number): number {
    const c = Math.floor(x / NAV_CELL);
    const r = Math.floor(z / NAV_CELL);
    if (c < 0 || r < 0 || c >= this.cols || r >= this.rows) return -1;
    return r * this.cols + c;
  }
  cx(i: number) {
    return ((i % this.cols) + 0.5) * NAV_CELL;
  }
  cz(i: number) {
    return (Math.floor(i / this.cols) + 0.5) * NAV_CELL;
  }
  walkable(i: number) {
    return i >= 0 && this.h[i] === this.h[i];
  }

  /** 从高度 y 走到 (x,z)，返回落脚高度；走不过去返回 NaN */
  private probe(x: number, z: number, y: number): number {
    const s = this.world.support(x, z, RADIUS, y + STEP);
    if (s === -Infinity || y - s > MAX_DROP) return NaN;
    // 要能从旧高度平移过去：头顶空间从 max(y,s) 算起
    const top = Math.max(y, s) + HEIGHT;
    if (this.world.overlaps(x - RADIUS, s + 0.02, z - RADIUS, x + RADIUS, top, z + RADIUS)) return NaN;
    return s;
  }

  private flood(seed: P2 & { y: number }) {
    const s = this.idx(seed.x, seed.z);
    const h0 = this.probe(this.cx(s), this.cz(s), seed.y);
    this.h[s] = h0;
    const queue = [s];
    // 按高度从高到低不需要：低处若被高处占位会 probe 失败，自然留给高处写入
    for (let q = 0; q < queue.length; q++) {
      const i = queue[q];
      const c = i % this.cols;
      const r = Math.floor(i / this.cols);
      for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nc = c + dc;
        const nr = r + dr;
        if (nc < 0 || nr < 0 || nc >= this.cols || nr >= this.rows) continue;
        const j = nr * this.cols + nc;
        if (this.walkable(j)) continue;
        const y = this.probe(this.cx(j), this.cz(j), this.h[i]);
        if (y !== y) continue;
        this.h[j] = y;
        queue.push(j);
      }
    }
  }

  private computeWallCost() {
    const { cols, rows } = this;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        if (!this.walkable(i)) continue;
        let cost = 0;
        for (let dr = -2; dr <= 2; dr++)
          for (let dc = -2; dc <= 2; dc++) {
            const rr = r + dr;
            const cc = c + dc;
            const ring = Math.max(Math.abs(dr), Math.abs(dc));
            if (!ring) continue;
            const out = rr < 0 || cc < 0 || rr >= rows || cc >= cols;
            const j = rr * cols + cc;
            if (out || !this.walkable(j) || Math.abs(this.h[j] - this.h[i]) > 1.2) cost = Math.max(cost, ring === 1 ? 1.6 : 0.6);
          }
        this.wallCost[i] = cost;
      }
  }

  /** 最近可走格；给出 y 时只吸附到同一层，避免贴着台阶侧面时吸到台阶上 */
  nearest(x: number, z: number, y?: number, maxR = 12): number {
    const i = this.idx(x, z);
    const level = (j: number) => y === undefined || Math.abs(this.h[j] - y) < 0.55;
    if (this.walkable(i) && level(i)) return i;
    const c0 = Math.floor(x / NAV_CELL);
    const r0 = Math.floor(z / NAV_CELL);
    let best = -1;
    let bd = Infinity;
    for (let ring = 1; ring <= maxR && best < 0; ring++)
      for (let r = r0 - ring; r <= r0 + ring; r++)
        for (let c = c0 - ring; c <= c0 + ring; c++) {
          if (Math.max(Math.abs(r - r0), Math.abs(c - c0)) !== ring) continue;
          if (r < 0 || c < 0 || r >= this.rows || c >= this.cols) continue;
          const j = r * this.cols + c;
          if (!this.walkable(j) || !level(j)) continue;
          const d = Math.hypot(this.cx(j) - x, this.cz(j) - z);
          if (d < bd) {
            bd = d;
            best = j;
          }
        }
    return best;
  }

  private canStep(a: number, b: number): boolean {
    const d = this.h[b] - this.h[a];
    return d <= STEP + 0.01 && d >= -MAX_DROP; // NaN 比较为 false
  }

  /** A*。rng 存在时给格子加随机扰动，让不同 bot 走出不同路线。 */
  findPath(sx: number, sz: number, tx: number, tz: number, rng?: Rng, sy?: number): P2[] | null {
    let start = this.nearest(sx, sz, sy);
    if (start < 0) start = this.nearest(sx, sz);
    const goal = this.nearest(tx, tz);
    if (start < 0 || goal < 0) return null;
    if (start === goal) return [{ x: this.cx(goal), z: this.cz(goal) }];
    const { cols, rows, g, from, gen, closed } = this;
    const G = ++this.curGen;
    const gc = goal % cols;
    const gr = Math.floor(goal / cols);
    const seedA = rng ? rng.next() * 100 : 0;
    const amp = rng ? 0.9 : 0;
    const heur = (i: number) => {
      const dc = Math.abs((i % cols) - gc);
      const dr = Math.abs(Math.floor(i / cols) - gr);
      return Math.max(dc, dr) + 0.4142 * Math.min(dc, dr);
    };
    let size = 0;
    const K = this.heapK;
    const V = this.heapV;
    const push = (k: number, v: number) => {
      if (size >= K.length) return;
      let i = size++;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (K[p] <= k) break;
        K[i] = K[p];
        V[i] = V[p];
        i = p;
      }
      K[i] = k;
      V[i] = v;
    };
    const pop = () => {
      const v = V[0];
      const k = K[--size];
      const x = V[size];
      let i = 0;
      for (;;) {
        let c = i * 2 + 1;
        if (c >= size) break;
        if (c + 1 < size && K[c + 1] < K[c]) c++;
        if (K[c] >= k) break;
        K[i] = K[c];
        V[i] = V[c];
        i = c;
      }
      K[i] = k;
      V[i] = x;
      return v;
    };
    g[start] = 0;
    gen[start] = G;
    from[start] = -1;
    push(heur(start), start);
    while (size > 0) {
      const i = pop();
      if (closed[i] === G) continue;
      closed[i] = G;
      if (i === goal) break;
      const c = i % cols;
      const r = Math.floor(i / cols);
      for (let dr = -1; dr <= 1; dr++)
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nc = c + dc;
          const nr = r + dr;
          if (nc < 0 || nr < 0 || nc >= cols || nr >= rows) continue;
          const j = nr * cols + nc;
          if (closed[j] === G || !this.canStep(i, j)) continue;
          const diag = dr !== 0 && dc !== 0;
          if (diag) {
            const a = r * cols + nc;
            const b = nr * cols + c;
            // 斜穿要求两侧都平整，避免削墙角
            if (!(Math.abs(this.h[a] - this.h[i]) <= STEP) || !(Math.abs(this.h[b] - this.h[i]) <= STEP)) continue;
          }
          const drop = this.h[i] - this.h[j] > STEP ? 6 : 0;
          const noise = amp ? amp * (0.5 + 0.5 * Math.sin(seedA + nc * 0.11 + Math.cos(seedA * 1.7 + nr * 0.13) * 3)) : 0;
          const cost = (diag ? 1.4142 : 1) * (1 + this.wallCost[j] + noise) + drop;
          const ng = g[i] + cost;
          if (gen[j] !== G || ng < g[j]) {
            g[j] = ng;
            gen[j] = G;
            from[j] = i;
            push(ng + heur(j), j);
          }
        }
    }
    if (closed[goal] !== G) return null;
    const cells: number[] = [];
    for (let i = goal; i >= 0; i = from[i]) cells.push(i);
    cells.reverse();
    return this.smooth(cells);
  }

  private smooth(cells: number[]): P2[] {
    const out: P2[] = [];
    let a = 0;
    const pt = (i: number) => ({ x: this.cx(cells[i]), z: this.cz(cells[i]) });
    while (a < cells.length - 1) {
      let b = Math.min(cells.length - 1, a + 24);
      while (b > a + 1 && !this.lineWalkable(this.cx(cells[a]), this.cz(cells[a]), this.cx(cells[b]), this.cz(cells[b]))) b--;
      out.push(pt(b));
      a = b;
    }
    return out;
  }

  /** 直线平走判定（不含跳落），带贴墙余量 */
  lineWalkable(x0: number, z0: number, x1: number, z1: number): boolean {
    const l = Math.hypot(x1 - x0, z1 - z0);
    const n = Math.ceil(l / 0.2);
    let prev = this.idx(x0, z0);
    if (!this.walkable(prev)) return false;
    for (let k = 1; k <= n; k++) {
      const t = k / n;
      const i = this.idx(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t);
      if (i === prev) continue;
      if (!this.walkable(i) || Math.abs(this.h[i] - this.h[prev]) > STEP) return false;
      const ca = prev % this.cols;
      const cb = i % this.cols;
      const ra = Math.floor(prev / this.cols);
      const rb = Math.floor(i / this.cols);
      if (ca !== cb && ra !== rb) {
        if (!this.walkable(ra * this.cols + cb) || !this.walkable(rb * this.cols + ca)) return false;
      }
      prev = i;
    }
    return true;
  }
}

import { CollisionWorld, STEP_HEIGHT, type Box } from './physics';
import { MAP_D, MAP_W } from './map';
import { v3, type Vec3 } from './math';

const CS = 0.5;
const W = MAP_W / CS;
const D = MAP_D / CS;
const CLEAR = 0.42;
const DX = [1, 0, -1, 0, 1, -1, -1, 1];
const DZ = [0, 1, 0, -1, 1, 1, -1, -1];

/** 多层导航网格：由碰撞几何自动体素化，支持楼梯与高架；A* + 视线拉直。 */
export class NavGrid {
  readonly x: number[] = [];
  readonly y: number[] = [];
  readonly z: number[] = [];
  private cells: number[][] = [];
  private links: Int32Array;
  private penalty: Float32Array;
  private ok: Uint8Array;
  private g: Float32Array;
  private from: Int32Array;
  private seen: Int32Array;
  private closed: Int32Array;
  private run = 0;
  /** 可达节点下标，供随机取点 */
  readonly reachable: number[] = [];

  constructor(private world: CollisionWorld, seed: Vec3) {
    const buf: Box[] = [];
    const tmp: Box[] = [];
    for (let j = 0; j < D; j++) {
      for (let i = 0; i < W; i++) {
        const cx = (i + 0.5) * CS, cz = (j + 0.5) * CS;
        const list: number[] = [];
        world.query(cx - 0.01, -2, cz - 0.01, cx + 0.01, 20, cz + 0.01, buf);
        for (const b of buf) {
          const top = b.y1;
          if (top > 4) continue;
          if (world.query(cx - 0.01, top + 0.01, cz - 0.01, cx + 0.01, top + 1.85, cz + 0.01, tmp).length) continue;
          if (world.query(cx - CLEAR, top + STEP_HEIGHT + 0.01, cz - CLEAR, cx + CLEAR, top + 1.85, cz + CLEAR, tmp).length) continue;
          list.push(this.x.length);
          this.x.push(cx); this.y.push(top); this.z.push(cz);
        }
        this.cells.push(list);
      }
    }
    const n = this.x.length;
    this.links = new Int32Array(n * 8).fill(-1);
    this.penalty = new Float32Array(n);
    this.ok = new Uint8Array(n);
    this.g = new Float32Array(n);
    this.from = new Int32Array(n);
    this.seen = new Int32Array(n);
    this.closed = new Int32Array(n);

    for (let a = 0; a < n; a++) {
      const i = Math.floor(this.x[a] / CS), j = Math.floor(this.z[a] / CS);
      for (let k = 0; k < 8; k++) {
        const b = this.layerAt(i + DX[k], j + DZ[k], this.y[a]);
        if (b >= 0) this.links[a * 8 + k] = b;
      }
      // 斜向移动要求两侧直向均可通行，避免切角
      for (let k = 4; k < 8; k++) {
        const s1 = k === 4 || k === 7 ? 0 : 2;
        const s2 = k === 4 || k === 5 ? 1 : 3;
        if (this.links[a * 8 + s1] < 0 || this.links[a * 8 + s2] < 0) this.links[a * 8 + k] = -1;
      }
    }
    const raw = new Float32Array(n);
    for (let a = 0; a < n; a++) for (let k = 0; k < 8; k++) if (this.links[a * 8 + k] < 0) raw[a] += 0.12;
    for (let a = 0; a < n; a++) {
      let p = raw[a];
      for (let k = 0; k < 8; k++) { const b = this.links[a * 8 + k]; if (b >= 0) p = Math.max(p, raw[b] * 0.6); }
      this.penalty[a] = p;
    }
    // 从出生点洪泛，仅保留连通主分量
    const stack = [this.nearest(seed, false)];
    this.ok[stack[0]] = 1;
    while (stack.length) {
      const a = stack.pop()!;
      this.reachable.push(a);
      for (let k = 0; k < 8; k++) {
        const b = this.links[a * 8 + k];
        if (b >= 0 && !this.ok[b]) { this.ok[b] = 1; stack.push(b); }
      }
    }
  }

  private layerAt(i: number, j: number, y: number): number {
    if (i < 0 || j < 0 || i >= W || j >= D) return -1;
    let best = -1, bd = STEP_HEIGHT + 0.01;
    for (const c of this.cells[j * W + i]) {
      const d = Math.abs(this.y[c] - y);
      if (d < bd) { bd = d; best = c; }
    }
    return best;
  }

  /** 最近的可达节点 */
  nearest(p: Vec3, onlyReachable = true): number {
    const ci = Math.floor(p.x / CS), cj = Math.floor(p.z / CS);
    let best = -1, bd = Infinity;
    for (let r = 0; r < 24; r++) {
      for (let j = cj - r; j <= cj + r; j++) {
        for (let i = ci - r; i <= ci + r; i++) {
          if (Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== r) continue;
          if (i < 0 || j < 0 || i >= W || j >= D) continue;
          for (const c of this.cells[j * W + i]) {
            if (onlyReachable && !this.ok[c]) continue;
            const d = Math.hypot(this.x[c] - p.x, this.z[c] - p.z) + Math.abs(this.y[c] - p.y) * 1.5;
            if (d < bd) { bd = d; best = c; }
          }
        }
      }
      if (best >= 0 && bd < r * CS) break;
    }
    return best;
  }

  point(i: number): Vec3 { return v3(this.x[i], this.y[i], this.z[i]); }

  /** 直线行走检测（沿途每 0.2m 都必须有可走层） */
  walkable(a: Vec3, b: Vec3): boolean {
    const dx = b.x - a.x, dz = b.z - a.z;
    const steps = Math.ceil(Math.hypot(dx, dz) / 0.2);
    let y = a.y;
    for (let s = 0; s <= steps; s++) {
      const t = steps ? s / steps : 0;
      const c = this.layerAt(Math.floor((a.x + dx * t) / CS), Math.floor((a.z + dz * t) / CS), y);
      if (c < 0 || !this.ok[c]) return false;
      y = this.y[c];
    }
    return Math.abs(y - b.y) < STEP_HEIGHT;
  }

  findPath(from: Vec3, to: Vec3): Vec3[] | null {
    const s = this.nearest(from), e = this.nearest(to);
    if (s < 0 || e < 0) return null;
    const run = ++this.run;
    const { x, z, g, links } = this;
    const heap: number[] = [];
    const keys: number[] = [];
    const h = (a: number) => Math.hypot(x[a] - x[e], z[a] - z[e]);
    const push = (node: number, key: number) => {
      let i = heap.length;
      heap.push(node); keys.push(key);
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (keys[p] <= key) break;
        heap[i] = heap[p]; keys[i] = keys[p]; i = p;
      }
      heap[i] = node; keys[i] = key;
    };
    const pop = (): number => {
      const top = heap[0];
      const ln = heap.pop()!, lk = keys.pop()!;
      const len = heap.length;
      if (len) {
        let i = 0;
        for (;;) {
          let c = i * 2 + 1;
          if (c >= len) break;
          if (c + 1 < len && keys[c + 1] < keys[c]) c++;
          if (keys[c] >= lk) break;
          heap[i] = heap[c]; keys[i] = keys[c]; i = c;
        }
        heap[i] = ln; keys[i] = lk;
      }
      return top;
    };
    g[s] = 0; this.from[s] = -1; this.seen[s] = run;
    push(s, h(s));
    while (heap.length) {
      const a = pop();
      if (this.closed[a] === run) continue;
      this.closed[a] = run;
      if (a === e) break;
      for (let k = 0; k < 8; k++) {
        const b = links[a * 8 + k];
        if (b < 0 || this.closed[b] === run) continue;
        const c = g[a] + (k < 4 ? CS : CS * 1.4142) * (1 + this.penalty[b]);
        if (this.seen[b] !== run || c < g[b]) {
          this.seen[b] = run; g[b] = c; this.from[b] = a;
          push(b, c + h(b));
        }
      }
    }
    if (this.closed[e] !== run) return null;
    const pts: Vec3[] = [];
    for (let a = e; a >= 0; a = this.from[a]) pts.push(this.point(a));
    pts.reverse();
    // 视线拉直（限制跳跃跨度以保留贴墙惩罚的效果）
    const out: Vec3[] = [];
    let i = 0;
    while (i < pts.length - 1) {
      let j = Math.min(pts.length - 1, i + 24);
      while (j > i + 1 && !this.walkable(pts[i], pts[j])) j--;
      out.push(pts[j]);
      i = j;
    }
    return out.length ? out : [pts[0]];
  }

  /** 在圆环内随机取一个可达点；可要求对目标点有视线 */
  randomNear(c: Vec3, rMin: number, rMax: number, needSight: boolean): Vec3 {
    for (let t = 0; t < 40; t++) {
      const a = Math.random() * Math.PI * 2, r = rMin + Math.random() * (rMax - rMin);
      const n = this.nearest(v3(c.x + Math.cos(a) * r, c.y, c.z + Math.sin(a) * r));
      if (n < 0) continue;
      const p = this.point(n);
      const d = Math.hypot(p.x - c.x, p.z - c.z);
      if (d < rMin * 0.7 || d > rMax * 1.3) continue;
      if (needSight && !this.world.clear(v3(p.x, p.y + 1.6, p.z), v3(c.x, c.y + 0.5, c.z))) continue;
      return p;
    }
    return this.point(this.nearest(c));
  }
}

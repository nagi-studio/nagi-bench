import { MAP_D, MAP_W, floorAt } from './layout';
import { V3, hash2 } from './math';
import { STEP_UP, World } from './world';

const N = MAP_W * MAP_D;
const DROP = 2.2;

/** 最小二叉堆 */
class Heap {
  private n: number[] = [];
  private k: number[] = [];
  get size() { return this.n.length; }
  push(node: number, key: number) {
    let i = this.n.length;
    this.n.push(node); this.k.push(key);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.k[p] <= key) break;
      this.n[i] = this.n[p]; this.k[i] = this.k[p]; i = p;
    }
    this.n[i] = node; this.k[i] = key;
  }
  pop(): number {
    const top = this.n[0], node = this.n.pop()!, key = this.k.pop()!, len = this.n.length;
    if (len) {
      let i = 0;
      for (;;) {
        let c = i * 2 + 1;
        if (c >= len) break;
        if (c + 1 < len && this.k[c + 1] < this.k[c]) c++;
        if (this.k[c] >= key) break;
        this.n[i] = this.n[c]; this.k[i] = this.k[c]; i = c;
      }
      this.n[i] = node; this.k[i] = key;
    }
    return top;
  }
}

/** 1m 网格 A*：允许走台阶、允许从高处跳下，靠墙格子加权以避免贴墙蹭 */
export class Nav {
  readonly h = new Float32Array(N).fill(NaN);
  private near = new Float32Array(N);
  private g = new Float32Array(N);
  private from = new Int32Array(N);
  private seen = new Uint32Array(N);
  private closed = new Uint32Array(N);
  private run = 0;

  constructor(world: World) {
    for (let z = 0; z < MAP_D; z++) for (let x = 0; x < MAP_W; x++) {
      const f = floorAt(x, z);
      if (Number.isNaN(f)) continue;
      // 用角色实际体积检测，箱子/门体自动成为障碍
      if (world.overlap(x + 0.1, f + 0.02, z + 0.1, x + 0.9, f + 1.8, z + 0.9).length === 0) this.h[z * MAP_W + x] = f;
    }
    for (let i = 0; i < N; i++) {
      if (Number.isNaN(this.h[i])) continue;
      let c = 0;
      for (const d of [-1, 1, -MAP_W, MAP_W]) if (Number.isNaN(this.h[i + d] ?? NaN)) c++;
      this.near[i] = c * 0.45;
    }
  }
  walkable(x: number, z: number) {
    return x >= 0 && z >= 0 && x < MAP_W && z < MAP_D && !Number.isNaN(this.h[Math.floor(z) * MAP_W + Math.floor(x)]);
  }
  private nearest(p: V3): number {
    const cx = Math.floor(p.x), cz = Math.floor(p.z);
    let best = -1, bd = Infinity;
    for (let r = 0; r <= 4 && best < 0; r++)
      for (let z = cz - r; z <= cz + r; z++) for (let x = cx - r; x <= cx + r; x++) {
        if (!this.walkable(x, z)) continue;
        const d = (x + 0.5 - p.x) ** 2 + (z + 0.5 - p.z) ** 2 + (this.h[z * MAP_W + x] - p.y) ** 2 * 2;
        if (d < bd) { bd = d; best = z * MAP_W + x; }
      }
    return best;
  }
  private canStep(a: number, b: number, drop = DROP) {
    const d = this.h[b] - this.h[a];
    return d <= STEP_UP && d >= -drop; // NaN 比较为 false
  }

  /** seed 使不同 bot 选择略有差异的路径 */
  find(a: V3, b: V3, seed = 0): V3[] | null {
    const s = this.nearest(a), e = this.nearest(b);
    if (s < 0 || e < 0) return null;
    const run = ++this.run, ex = e % MAP_W, ez = Math.floor(e / MAP_W);
    const heap = new Heap();
    this.g[s] = 0; this.seen[s] = run; this.from[s] = -1;
    heap.push(s, 0);
    while (heap.size) {
      const c = heap.pop();
      if (this.closed[c] === run) continue;
      this.closed[c] = run;
      if (c === e) {
        const path: V3[] = [];
        for (let n = e; n >= 0; n = this.from[n]) path.push({ x: (n % MAP_W) + 0.5, y: this.h[n], z: Math.floor(n / MAP_W) + 0.5 });
        return path.reverse();
      }
      const cx = c % MAP_W, cz = Math.floor(c / MAP_W);
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        if ((!dx && !dz) || !this.walkable(cx + dx, cz + dz)) continue;
        const n = c + dx + dz * MAP_W;
        if (this.closed[n] === run || !this.canStep(c, n)) continue;
        if (dx && dz) {
          const p = c + dx, q = c + dz * MAP_W; // 禁止切角
          if (!this.canStep(c, p, STEP_UP) || !this.canStep(c, q, STEP_UP) || !this.canStep(p, n, STEP_UP) || !this.canStep(q, n, STEP_UP)) continue;
        }
        const drop = this.h[c] - this.h[n] > STEP_UP ? 3 : 0;
        const ng = this.g[c] + (dx && dz ? 1.414 : 1) + this.near[n] + drop + (seed ? hash2(n % 997, seed) * 0.35 : 0);
        if (this.seen[n] !== run || ng < this.g[n]) {
          this.g[n] = ng; this.seen[n] = run; this.from[n] = c;
          heap.push(n, ng + Math.hypot(ex - cx - dx, ez - cz - dz));
        }
      }
    }
    return null;
  }

  /** 直线可走性（按身体宽度采样两侧），用于路径拉直 */
  clear(a: V3, b: V3): boolean {
    const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz);
    if (l < 0.01) return true;
    const nx = (-dz / l) * 0.42, nz = (dx / l) * 0.42;
    const steps = Math.ceil(l / 0.25);
    for (const s of [-1, 1]) {
      let prev = -1;
      for (let i = 0; i <= steps; i++) {
        const x = a.x + (dx * i) / steps + nx * s, z = a.z + (dz * i) / steps + nz * s;
        if (!this.walkable(x, z)) return false;
        const c = Math.floor(z) * MAP_W + Math.floor(x);
        if (prev >= 0 && prev !== c && Math.abs(this.h[c] - this.h[prev]) > STEP_UP) return false;
        prev = c;
      }
    }
    return true;
  }
}

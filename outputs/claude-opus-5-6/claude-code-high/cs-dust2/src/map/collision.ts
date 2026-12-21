import type { V3 } from '../core/math';
import type { LevelBox, MatId } from './level';

export interface RayHit {
  t: number;
  nx: number;
  ny: number;
  nz: number;
  box: number;
}

const CELL = 2;

/** 静态 AABB 世界：均匀网格宽相 + DDA 射线。玩家、AI、子弹、寻路、AO 烘焙都走这里。 */
export class CollisionWorld {
  readonly count: number;
  readonly b: Float64Array; // minx miny minz maxx maxy maxz
  readonly mats: MatId[];
  private cols: number;
  private rows: number;
  private grid: Int32Array[];
  private stamp: Int32Array;
  private tick = 0;

  constructor(boxes: LevelBox[], w: number, d: number) {
    this.count = boxes.length;
    this.b = new Float64Array(boxes.length * 6);
    this.mats = boxes.map((x) => x.mat);
    this.cols = Math.ceil(w / CELL);
    this.rows = Math.ceil(d / CELL);
    const lists: number[][] = Array.from({ length: this.cols * this.rows }, () => []);
    boxes.forEach((box, i) => {
      this.b.set([...box.min, ...box.max], i * 6);
      const cx0 = Math.max(0, Math.floor(box.min[0] / CELL));
      const cx1 = Math.min(this.cols - 1, Math.floor((box.max[0] - 1e-6) / CELL));
      const cz0 = Math.max(0, Math.floor(box.min[2] / CELL));
      const cz1 = Math.min(this.rows - 1, Math.floor((box.max[2] - 1e-6) / CELL));
      for (let z = cz0; z <= cz1; z++) for (let x = cx0; x <= cx1; x++) lists[z * this.cols + x].push(i);
    });
    this.grid = lists.map((l) => Int32Array.from(l));
    this.stamp = new Int32Array(boxes.length);
  }

  /** 遍历与给定体积严格相交的盒；回调返回 true 则提前结束 */
  query(
    x0: number, y0: number, z0: number, x1: number, y1: number, z1: number,
    cb: (o: number) => boolean | void,
  ): boolean {
    const b = this.b;
    const cx0 = Math.max(0, Math.floor(x0 / CELL));
    const cx1 = Math.min(this.cols - 1, Math.floor(x1 / CELL));
    const cz0 = Math.max(0, Math.floor(z0 / CELL));
    const cz1 = Math.min(this.rows - 1, Math.floor(z1 / CELL));
    const s = ++this.tick;
    for (let cz = cz0; cz <= cz1; cz++)
      for (let cx = cx0; cx <= cx1; cx++) {
        const list = this.grid[cz * this.cols + cx];
        for (let k = 0; k < list.length; k++) {
          const i = list[k];
          if (this.stamp[i] === s) continue;
          this.stamp[i] = s;
          const o = i * 6;
          if (b[o] < x1 && b[o + 3] > x0 && b[o + 1] < y1 && b[o + 4] > y0 && b[o + 2] < z1 && b[o + 5] > z0) {
            if (cb(o)) return true;
          }
        }
      }
    return false;
  }

  overlaps(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): boolean {
    return this.query(x0, y0, z0, x1, y1, z1, () => true);
  }

  private hitOut: RayHit = { t: 0, nx: 0, ny: 0, nz: 0, box: -1 };

  /** 返回最近命中（复用同一对象，需要保留请自行拷贝） */
  raycast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxT: number): RayHit | null {
    const b = this.b;
    const s = ++this.tick;
    let best = maxT;
    let bestBox = -1;
    let axis = 0;
    const ix = dx !== 0 ? 1 / dx : Infinity;
    const iy = dy !== 0 ? 1 / dy : Infinity;
    const iz = dz !== 0 ? 1 / dz : Infinity;
    let cx = Math.floor(ox / CELL);
    let cz = Math.floor(oz / CELL);
    const sx = dx > 0 ? 1 : -1;
    const sz = dz > 0 ? 1 : -1;
    const tdx = dx !== 0 ? Math.abs(CELL * ix) : Infinity;
    const tdz = dz !== 0 ? Math.abs(CELL * iz) : Infinity;
    let tx = dx !== 0 ? ((dx > 0 ? (cx + 1) * CELL : cx * CELL) - ox) * ix : Infinity;
    let tz = dz !== 0 ? ((dz > 0 ? (cz + 1) * CELL : cz * CELL) - oz) * iz : Infinity;
    let tCell = 0;
    for (let guard = 0; guard < 256 && tCell <= best; guard++) {
      if (cx >= 0 && cz >= 0 && cx < this.cols && cz < this.rows) {
        const list = this.grid[cz * this.cols + cx];
        for (let k = 0; k < list.length; k++) {
          const i = list[k];
          if (this.stamp[i] === s) continue;
          this.stamp[i] = s;
          const o = i * 6;
          // slab
          let t0 = 0;
          let t1 = best;
          let ax = -1;
          if (dx !== 0) {
            let a = (b[o] - ox) * ix;
            let c = (b[o + 3] - ox) * ix;
            if (a > c) [a, c] = [c, a];
            if (a > t0) { t0 = a; ax = 0; }
            if (c < t1) t1 = c;
          } else if (ox <= b[o] || ox >= b[o + 3]) continue;
          if (dy !== 0) {
            let a = (b[o + 1] - oy) * iy;
            let c = (b[o + 4] - oy) * iy;
            if (a > c) [a, c] = [c, a];
            if (a > t0) { t0 = a; ax = 1; }
            if (c < t1) t1 = c;
          } else if (oy <= b[o + 1] || oy >= b[o + 4]) continue;
          if (dz !== 0) {
            let a = (b[o + 2] - oz) * iz;
            let c = (b[o + 5] - oz) * iz;
            if (a > c) [a, c] = [c, a];
            if (a > t0) { t0 = a; ax = 2; }
            if (c < t1) t1 = c;
          } else if (oz <= b[o + 2] || oz >= b[o + 5]) continue;
          if (t0 < t1 && t0 < best) {
            best = t0;
            bestBox = i;
            axis = ax;
          }
        }
      } else if ((cx < 0 && sx < 0) || (cz < 0 && sz < 0) || (cx >= this.cols && sx > 0) || (cz >= this.rows && sz > 0)) break;
      if (tx < tz) {
        tCell = tx;
        tx += tdx;
        cx += sx;
      } else {
        tCell = tz;
        tz += tdz;
        cz += sz;
      }
      if (tCell === Infinity) break;
    }
    if (bestBox < 0) return null;
    const h = this.hitOut;
    h.t = best;
    h.box = bestBox;
    h.nx = axis === 0 ? -Math.sign(dx) : 0;
    h.ny = axis === 1 ? -Math.sign(dy) : 0;
    h.nz = axis === 2 ? -Math.sign(dz) : 0;
    return h;
  }

  /** 两点间无遮挡 */
  clear(a: V3, c: V3): boolean {
    const dx = c.x - a.x;
    const dy = c.y - a.y;
    const dz = c.z - a.z;
    const l = Math.hypot(dx, dy, dz);
    if (l < 1e-4) return true;
    return this.raycast(a.x, a.y, a.z, dx / l, dy / l, dz / l, l - 0.01) === null;
  }

  /** 脚印范围内 ≤ yMax 的最高支撑面 */
  support(x: number, z: number, r: number, yMax: number): number {
    let best = -Infinity;
    const b = this.b;
    this.query(x - r, -100, z - r, x + r, yMax + 100, z + r, (o) => {
      const top = b[o + 4];
      if (top <= yMax && top > best) best = top;
    });
    return best;
  }
}

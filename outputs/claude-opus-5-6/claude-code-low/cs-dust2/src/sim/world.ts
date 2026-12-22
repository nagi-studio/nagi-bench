import { Box, MAP_D, MAP_W, boxes } from './layout';
import { V3 } from './math';

const CELL = 4;
const GW = Math.ceil(MAP_W / CELL), GD = Math.ceil(MAP_D / CELL);
export const STEP_UP = 0.5;
const EPS = 0.001;

export interface RayHit { t: number; nx: number; ny: number; nz: number; box: Box }
export interface Body { pos: V3; vel: V3; onGround: boolean }

/** 静态 AABB 世界：均匀网格 broadphase + 角色轴分离碰撞 + 射线 DDA */
export class World {
  private grid: number[][] = Array.from({ length: GW * GD }, () => []);
  private stamp = new Uint32Array(boxes.length);
  private tick = 0;
  private tmp: Box[] = [];

  constructor() {
    boxes.forEach((b, i) => {
      for (let z = Math.floor(b.z0 / CELL); z <= Math.floor((b.z1 - EPS) / CELL); z++)
        for (let x = Math.floor(b.x0 / CELL); x <= Math.floor((b.x1 - EPS) / CELL); x++)
          this.grid[z * GW + x].push(i);
    });
  }

  /** 枚举与给定 AABB 相交的箱体 */
  overlap(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, out: Box[] = []): Box[] {
    out.length = 0;
    this.tick++;
    const gx0 = Math.max(0, Math.floor(x0 / CELL)), gx1 = Math.min(GW - 1, Math.floor(x1 / CELL));
    const gz0 = Math.max(0, Math.floor(z0 / CELL)), gz1 = Math.min(GD - 1, Math.floor(z1 / CELL));
    for (let gz = gz0; gz <= gz1; gz++) for (let gx = gx0; gx <= gx1; gx++) {
      for (const i of this.grid[gz * GW + gx]) {
        if (this.stamp[i] === this.tick) continue;
        this.stamp[i] = this.tick;
        const b = boxes[i];
        if (b.x0 < x1 && b.x1 > x0 && b.y0 < y1 && b.y1 > y0 && b.z0 < z1 && b.z1 > z0) out.push(b);
      }
    }
    return out;
  }

  private body(p: V3, r: number, h: number, y = p.y) {
    return this.overlap(p.x - r, y + EPS, p.z - r, p.x + r, y + h, p.z + r, this.tmp);
  }
  isFree(p: V3, r: number, h: number) { return this.body(p, r, h).length === 0; }

  /** 移动角色；返回本次台阶抬升量，供相机平滑 */
  move(b: Body, r: number, h: number, dt: number): number {
    const p = b.pos, startY = p.y;
    let stepped = 0;
    for (const axis of ['x', 'z'] as const) {
      const d = b.vel[axis] * dt;
      if (d === 0) continue;
      const old = p[axis];
      p[axis] += d;
      const hits = this.body(p, r, h);
      if (!hits.length) continue;
      let top = -Infinity, lo = Infinity, hi = -Infinity;
      for (const q of hits) {
        top = Math.max(top, q.y1);
        lo = Math.min(lo, axis === 'x' ? q.x0 : q.z0);
        hi = Math.max(hi, axis === 'x' ? q.x1 : q.z1);
      }
      const rise = top - p.y;
      if (b.onGround && rise > 0 && rise <= STEP_UP + EPS && this.body(p, r, h, top).length === 0) {
        p.y = top;
        stepped += rise;
        continue;
      }
      p[axis] = d > 0 ? Math.max(old, lo - r - EPS) : Math.min(old, hi + r + EPS);
      b.vel[axis] = 0;
    }
    const wasGround = b.onGround;
    p.y += b.vel.y * dt;
    const hits = this.body(p, r, h);
    if (hits.length) {
      if (b.vel.y <= 0) { p.y = Math.max(...hits.map(q => q.y1)); b.onGround = true; }
      else { p.y = Math.min(...hits.map(q => q.y0)) - h - EPS; b.onGround = false; }
      b.vel.y = 0;
    } else {
      b.onGround = false;
      if (wasGround && b.vel.y <= 0) { // 下台阶贴地
        const below = this.body(p, r, STEP_UP, p.y - STEP_UP);
        if (below.length) {
          const top = Math.max(...below.map(q => q.y1));
          if (top <= startY + STEP_UP) { stepped += top - p.y; p.y = top; b.vel.y = 0; b.onGround = true; }
        }
      }
    }
    return stepped;
  }

  raycast(o: V3, d: V3, max: number): RayHit | null {
    this.tick++;
    let gx = Math.floor(o.x / CELL), gz = Math.floor(o.z / CELL);
    const sx = d.x > 0 ? 1 : -1, sz = d.z > 0 ? 1 : -1;
    const ix = 1 / d.x, iy = 1 / d.y, iz = 1 / d.z;
    let tx = d.x === 0 ? Infinity : ((gx + (sx > 0 ? 1 : 0)) * CELL - o.x) * ix;
    let tz = d.z === 0 ? Infinity : ((gz + (sz > 0 ? 1 : 0)) * CELL - o.z) * iz;
    const dtx = Math.abs(CELL * ix), dtz = Math.abs(CELL * iz);
    let best: Box | null = null, bt = max, axis = 0;
    let t0 = 0, t1 = 0, ax = -1;
    const slab = (oo: number, dd: number, inv: number, lo: number, hi: number, a: number) => {
      if (dd === 0) return oo > lo && oo < hi;
      let n = (lo - oo) * inv, f = (hi - oo) * inv;
      if (n > f) { const s = n; n = f; f = s; }
      if (n > t0) { t0 = n; ax = a; }
      if (f < t1) t1 = f;
      return t0 <= t1;
    };
    while (gx >= 0 && gz >= 0 && gx < GW && gz < GD) {
      for (const i of this.grid[gz * GW + gx]) {
        if (this.stamp[i] === this.tick) continue;
        this.stamp[i] = this.tick;
        const b = boxes[i];
        t0 = 0; t1 = bt; ax = -1;
        if (slab(o.x, d.x, ix, b.x0, b.x1, 0) && slab(o.y, d.y, iy, b.y0, b.y1, 1) && slab(o.z, d.z, iz, b.z0, b.z1, 2) && ax >= 0 && t0 < bt) {
          bt = t0; best = b; axis = ax;
        }
      }
      if (Math.min(tx, tz) >= bt) break;
      if (tx < tz) { gx += sx; tx += dtx; } else { gz += sz; tz += dtz; }
    }
    if (!best) return null;
    return {
      t: bt, box: best,
      nx: axis === 0 ? -Math.sign(d.x) : 0, ny: axis === 1 ? -Math.sign(d.y) : 0, nz: axis === 2 ? -Math.sign(d.z) : 0,
    };
  }

  /** 两点间无遮挡 */
  los(a: V3, b: V3): boolean {
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, l = Math.hypot(dx, dy, dz);
    if (l < 0.01) return true;
    return !this.raycast(a, { x: dx / l, y: dy / l, z: dz / l }, l);
  }
}

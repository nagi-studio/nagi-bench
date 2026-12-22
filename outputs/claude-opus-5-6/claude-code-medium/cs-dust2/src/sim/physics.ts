import type { Vec3 } from './math';

export type Mat =
  | 'wall' | 'brick' | 'crate' | 'metal' | 'concrete' | 'roof' | 'door' | 'ground' | 'salt' | 'machine';
export type CustomShape = 'barrel' | 'heap' | 'boiler' | 'pump' | 'boat';

export interface Box {
  x0: number; y0: number; z0: number;
  x1: number; y1: number; z1: number;
  mat: Mat;
  /** 仅作碰撞体，外形由渲染层另行绘制 */
  custom?: CustomShape;
}

export interface RayHit { t: number; nx: number; ny: number; nz: number; box: Box }

export const STEP_HEIGHT = 0.55;
export const RADIUS = 0.34;
const CELL = 4;
const EPS = 1e-4;

/** 静态 AABB 世界，均匀网格加速 */
export class CollisionWorld {
  private grid = new Map<number, Box[]>();
  private stamp = new Map<Box, number>();
  private tick = 0;

  constructor(readonly boxes: Box[]) {
    for (const b of boxes) {
      for (let i = Math.floor(b.x0 / CELL); i <= Math.floor(b.x1 / CELL); i++) {
        for (let j = Math.floor(b.z0 / CELL); j <= Math.floor(b.z1 / CELL); j++) {
          const k = this.key(i, j);
          const l = this.grid.get(k);
          if (l) l.push(b);
          else this.grid.set(k, [b]);
        }
      }
    }
  }

  private key(i: number, j: number) { return (i + 64) * 1024 + (j + 64); }

  /** 返回与给定范围相交的盒子 */
  query(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, out: Box[] = []): Box[] {
    out.length = 0;
    const id = ++this.tick;
    for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++) {
      for (let j = Math.floor(z0 / CELL); j <= Math.floor(z1 / CELL); j++) {
        const l = this.grid.get(this.key(i, j));
        if (!l) continue;
        for (const b of l) {
          if (b.x1 <= x0 || b.x0 >= x1 || b.y1 <= y0 || b.y0 >= y1 || b.z1 <= z0 || b.z0 >= z1) continue;
          if (this.stamp.get(b) === id) continue;
          this.stamp.set(b, id);
          out.push(b);
        }
      }
    }
    return out;
  }

  /** 网格 DDA 射线检测 */
  raycast(o: Vec3, d: Vec3, max: number): RayHit | null {
    let best: RayHit | null = null;
    let bestT = max;
    let i = Math.floor(o.x / CELL);
    let j = Math.floor(o.z / CELL);
    const si = d.x > 0 ? 1 : -1;
    const sj = d.z > 0 ? 1 : -1;
    const dtx = d.x !== 0 ? Math.abs(CELL / d.x) : Infinity;
    const dtz = d.z !== 0 ? Math.abs(CELL / d.z) : Infinity;
    let tx = d.x !== 0 ? ((i + (si > 0 ? 1 : 0)) * CELL - o.x) / d.x : Infinity;
    let tz = d.z !== 0 ? ((j + (sj > 0 ? 1 : 0)) * CELL - o.z) / d.z : Infinity;
    let enter = 0;
    for (let guard = 0; guard < 400 && enter <= bestT; guard++) {
      const l = this.grid.get(this.key(i, j));
      if (l) {
        for (const b of l) {
          const h = rayBox(o, d, b.x0, b.y0, b.z0, b.x1, b.y1, b.z1, bestT);
          if (h && h.t < bestT) { bestT = h.t; best = { ...h, box: b }; }
        }
      }
      if (tx < tz) { enter = tx; tx += dtx; i += si; }
      else { enter = tz; tz += dtz; j += sj; }
    }
    return best;
  }

  /** 两点间是否无遮挡 */
  clear(a: Vec3, b: Vec3): boolean {
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.01) return true;
    return !this.raycast(a, { x: dx / len, y: dy / len, z: dz / len }, len - 0.02);
  }
}

export interface SlabHit { t: number; nx: number; ny: number; nz: number }

export function rayBox(
  o: Vec3, d: Vec3, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, max: number,
): SlabHit | null {
  let tmin = 0, tmax = max, axis = -1, sign = 0;
  for (let a = 0; a < 3; a++) {
    const O = a === 0 ? o.x : a === 1 ? o.y : o.z;
    const D = a === 0 ? d.x : a === 1 ? d.y : d.z;
    const lo = a === 0 ? x0 : a === 1 ? y0 : z0;
    const hi = a === 0 ? x1 : a === 1 ? y1 : z1;
    if (Math.abs(D) < 1e-9) {
      if (O < lo || O > hi) return null;
      continue;
    }
    const inv = 1 / D;
    let t1 = (lo - O) * inv, t2 = (hi - O) * inv, s = -1;
    if (t1 > t2) { const t = t1; t1 = t2; t2 = t; s = 1; }
    if (t1 > tmin) { tmin = t1; axis = a; sign = s; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  if (axis < 0) return null; // 起点在盒内：忽略
  return { t: tmin, nx: axis === 0 ? sign : 0, ny: axis === 1 ? sign : 0, nz: axis === 2 ? sign : 0 };
}

export interface Body {
  pos: Vec3;
  vel: Vec3;
  height: number;
  onGround: boolean;
  /** 上下台阶的瞬时高度差，由渲染层平滑掉 */
  stepOffset: number;
}

const tmp: Box[] = [];

function overlaps(w: CollisionWorld, p: Vec3, h: number): Box[] {
  return w.query(p.x - RADIUS, p.y + EPS, p.z - RADIUS, p.x + RADIUS, p.y + h, p.z + RADIUS, tmp);
}

export const canStand = (w: CollisionWorld, p: Vec3, h: number) => overlaps(w, p, h).length === 0;

/** 水平单轴移动：先直走，再尝试上台阶，最后贴墙。 */
function moveAxis(w: CollisionWorld, b: Body, axis: 'x' | 'z', delta: number) {
  if (delta === 0) return;
  const p = b.pos;
  const from = p[axis];
  p[axis] = from + delta;
  let hits = overlaps(w, p, b.height);
  if (!hits.length) return;
  if (b.onGround) {
    let top = p.y;
    for (const h of hits) top = Math.max(top, h.y1);
    if (top - p.y <= STEP_HEIGHT) {
      const oldY = p.y;
      p.y = top;
      if (!overlaps(w, p, b.height).length) { b.stepOffset -= top - oldY; return; }
      p.y = oldY;
      hits = overlaps(w, p, b.height);
    }
  }
  const lo = axis === 'x' ? 'x0' : 'z0';
  const hi = axis === 'x' ? 'x1' : 'z1';
  let v = p[axis];
  for (const h of hits) v = delta > 0 ? Math.min(v, h[lo] - RADIUS - EPS) : Math.max(v, h[hi] + RADIUS + EPS);
  p[axis] = delta > 0 ? Math.max(v, from) : Math.min(v, from);
  if (overlaps(w, p, b.height).length) p[axis] = from;
  b.vel[axis] = 0;
}

export function moveBody(w: CollisionWorld, b: Body, dt: number) {
  const wasGround = b.onGround;
  moveAxis(w, b, 'x', b.vel.x * dt);
  moveAxis(w, b, 'z', b.vel.z * dt);
  const p = b.pos;
  const dy = b.vel.y * dt;
  if (b.vel.y > 0) {
    b.onGround = false;
    p.y += dy;
    const hits = overlaps(w, p, b.height);
    if (hits.length) {
      let c = p.y;
      for (const h of hits) c = Math.min(c, h.y0 - b.height - EPS);
      p.y = Math.max(c, p.y - dy);
      b.vel.y = 0;
    }
    return;
  }
  // 下落或贴地：在地面时额外向下探测一个台阶，避免下楼梯腾空
  const reach = wasGround ? STEP_HEIGHT : -dy + EPS;
  const hits = w.query(p.x - RADIUS, p.y - reach, p.z - RADIUS, p.x + RADIUS, p.y + EPS * 2, p.z + RADIUS, tmp);
  let ground = -Infinity;
  for (const h of hits) if (h.y1 <= p.y + EPS * 3) ground = Math.max(ground, h.y1);
  if (ground > -Infinity) {
    if (wasGround) b.stepOffset += p.y - ground;
    p.y = ground;
    b.vel.y = 0;
    b.onGround = true;
  } else {
    p.y += dy;
    b.onGround = false;
  }
}

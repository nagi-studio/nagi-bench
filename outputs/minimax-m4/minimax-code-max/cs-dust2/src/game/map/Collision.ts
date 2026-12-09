import { PLAYER } from '../config';
import type { Rect, Vec3 } from '../types';
import type { Box } from './MapBuilder';

export interface Body {
  pos: Vec3;
  vel: Vec3;
  halfWidth: number;
  height: number;
  onGround: boolean;
}

export interface RayHit {
  /** Distance along the ray to the entry point. */
  t: number;
  /** Distance along the ray to the exit point (thickness for penetration). */
  tExit: number;
  box: Box;
  nx: number;
  ny: number;
  nz: number;
}

const EPS = 1e-4;
const GRID = 4;

/**
 * Axis-aligned collision world.
 *
 * Characters are vertical boxes that slide along the static boxes, can walk up ledges
 * up to `PLAYER.stepHeight` and are stopped by anything taller. All static geometry —
 * including the sliced ramps — is plain AABB, which keeps the solver exact and cheap.
 */
export class CollisionWorld {
  private readonly ox: number;
  private readonly oz: number;
  private readonly cols: number;
  private readonly rows: number;
  private readonly cells: Int32Array[];
  private readonly stamp: Int32Array;
  private stampId = 0;
  private readonly scratchH: Box[] = [];
  private readonly scratchV: Box[] = [];
  private readonly hit: RayHit = { t: 0, tExit: 0, box: null as unknown as Box, nx: 0, ny: 0, nz: 0 };

  constructor(
    readonly boxes: Box[],
    bounds: Rect,
  ) {
    this.ox = bounds.x1;
    this.oz = bounds.z1;
    this.cols = Math.ceil((bounds.x2 - bounds.x1) / GRID);
    this.rows = Math.ceil((bounds.z2 - bounds.z1) / GRID);
    const lists: number[][] = Array.from({ length: this.cols * this.rows }, () => []);
    for (const b of boxes) {
      if (!b.solid) continue;
      const c0 = this.cx(b.minX);
      const c1 = this.cx(b.maxX);
      const r0 = this.cz(b.minZ);
      const r1 = this.cz(b.maxZ);
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) lists[r * this.cols + c].push(b.id);
      }
    }
    this.cells = lists.map((l) => Int32Array.from(l));
    this.stamp = new Int32Array(boxes.length);
  }

  private cx(x: number): number {
    const c = Math.floor((x - this.ox) / GRID);
    return c < 0 ? 0 : c >= this.cols ? this.cols - 1 : c;
  }

  private cz(z: number): number {
    const r = Math.floor((z - this.oz) / GRID);
    return r < 0 ? 0 : r >= this.rows ? this.rows - 1 : r;
  }

  /** Unique solid boxes whose XZ footprint intersects the rectangle. The result is reused. */
  private query(minX: number, minZ: number, maxX: number, maxZ: number, out: Box[]): Box[] {
    out.length = 0;
    const id = ++this.stampId;
    const c0 = this.cx(minX);
    const c1 = this.cx(maxX);
    const r0 = this.cz(minZ);
    const r1 = this.cz(maxZ);
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const list = this.cells[r * this.cols + c];
        for (let k = 0; k < list.length; k++) {
          const bi = list[k];
          if (this.stamp[bi] === id) continue;
          this.stamp[bi] = id;
          const b = this.boxes[bi];
          if (b.maxX <= minX || b.minX >= maxX || b.maxZ <= minZ || b.minZ >= maxZ) continue;
          out.push(b);
        }
      }
    }
    return out;
  }

  /**
   * Slide a character through the world. `vel.y` must already include gravity for this
   * tick. Sets `onGround` and zeroes velocity components that ran into something.
   * Returns true when a wall was hit horizontally.
   */
  move(b: Body, dx: number, dz: number, dt: number): boolean {
    const r = b.halfWidth;
    const stepLimit = b.onGround ? PLAYER.stepHeight : PLAYER.airStep;
    const feet = b.pos.y;
    const head = feet + b.height;
    let hitWall = false;

    if (dx !== 0) {
      let nx = b.pos.x + dx;
      const list = this.query(Math.min(b.pos.x, nx) - r, b.pos.z - r, Math.max(b.pos.x, nx) + r, b.pos.z + r, this.scratchH);
      for (let i = 0; i < list.length; i++) {
        const box = list[i];
        if (box.maxY <= feet + stepLimit + EPS || box.minY >= head - EPS) continue;
        if (b.pos.z + r <= box.minZ + EPS || b.pos.z - r >= box.maxZ - EPS) continue;
        if (dx > 0 && b.pos.x + r <= box.minX + EPS) nx = Math.min(nx, box.minX - r - EPS);
        else if (dx < 0 && b.pos.x - r >= box.maxX - EPS) nx = Math.max(nx, box.maxX + r + EPS);
      }
      if (nx !== b.pos.x + dx) {
        hitWall = true;
        b.vel.x = 0;
      }
      b.pos.x = nx;
    }

    if (dz !== 0) {
      let nz = b.pos.z + dz;
      const list = this.query(b.pos.x - r, Math.min(b.pos.z, nz) - r, b.pos.x + r, Math.max(b.pos.z, nz) + r, this.scratchH);
      for (let i = 0; i < list.length; i++) {
        const box = list[i];
        if (box.maxY <= feet + stepLimit + EPS || box.minY >= head - EPS) continue;
        if (b.pos.x + r <= box.minX + EPS || b.pos.x - r >= box.maxX - EPS) continue;
        if (dz > 0 && b.pos.z + r <= box.minZ + EPS) nz = Math.min(nz, box.minZ - r - EPS);
        else if (dz < 0 && b.pos.z - r >= box.maxZ - EPS) nz = Math.max(nz, box.maxZ + r + EPS);
      }
      if (nz !== b.pos.z + dz) {
        hitWall = true;
        b.vel.z = 0;
      }
      b.pos.z = nz;
    }

    // ── Vertical ──
    const wasOnGround = b.onGround;
    const fr = r - 0.01;
    let ny = feet + b.vel.y * dt;
    const list = this.query(b.pos.x - fr, b.pos.z - fr, b.pos.x + fr, b.pos.z + fr, this.scratchV);

    if (b.vel.y > 0) {
      const oldHead = feet + b.height;
      for (let i = 0; i < list.length; i++) {
        const box = list[i];
        if (box.minY >= oldHead - EPS && box.minY < ny + b.height) {
          ny = box.minY - b.height - EPS;
          b.vel.y = 0;
        }
      }
    }

    const stepUp = wasOnGround ? PLAYER.stepHeight : PLAYER.airStep;
    let ground = -Infinity;
    for (let i = 0; i < list.length; i++) {
      const top = list[i].maxY;
      if (top <= feet + stepUp + EPS && top > ground) ground = top;
    }

    if (b.vel.y <= 0) {
      if (ground >= ny - EPS) {
        ny = ground;
        b.onGround = true;
      } else if (wasOnGround && feet - ground <= PLAYER.stepHeight + EPS) {
        // Stay glued to ramps and stairs while walking down.
        ny = ground;
        b.onGround = true;
      } else {
        b.onGround = false;
      }
      if (b.onGround) b.vel.y = 0;
    } else {
      if (ground > ny) ny = ground;
      b.onGround = false;
    }
    b.pos.y = ny;
    return hitWall;
  }

  /** True when a character-sized box at this position would intersect something solid. */
  overlapsBody(x: number, y: number, z: number, halfWidth: number, height: number): boolean {
    const list = this.query(x - halfWidth, z - halfWidth, x + halfWidth, z + halfWidth, this.scratchV);
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (b.maxY <= y + EPS || b.minY >= y + height - EPS) continue;
      if (b.maxX <= x - halfWidth + EPS || b.minX >= x + halfWidth - EPS) continue;
      if (b.maxZ <= z - halfWidth + EPS || b.minZ >= z + halfWidth - EPS) continue;
      return true;
    }
    return false;
  }

  /** Highest surface under a point that is not above `yFrom`. */
  groundAt(x: number, z: number, yFrom: number): number {
    const list = this.query(x - 0.05, z - 0.05, x + 0.05, z + 0.05, this.scratchV);
    let g = -Infinity;
    for (let i = 0; i < list.length; i++) {
      const top = list[i].maxY;
      if (top <= yFrom + EPS && top > g) g = top;
    }
    return g;
  }

  /**
   * Nearest solid box hit by a ray. A box that contains the origin is reported as an
   * immediate hit (this is what stops a bullet that just left a door leaf from carrying
   * on into the wall next to it). The returned object is reused between calls.
   */
  raycast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxDist: number): RayHit | null {
    const ix = Math.abs(dx) > 1e-9 ? 1 / dx : 0;
    const iy = Math.abs(dy) > 1e-9 ? 1 / dy : 0;
    const iz = Math.abs(dz) > 1e-9 ? 1 / dz : 0;
    const zx = ix === 0;
    const zy = iy === 0;
    const zz = iz === 0;
    let best = maxDist;
    let bestBox: Box | null = null;
    let bestExit = 0;
    let bestAxis = 0;
    const boxes = this.boxes;
    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      if (!b.solid) continue;
      let tmin = -Infinity;
      let tmax = Infinity;
      let axis = 0;
      if (zx) {
        if (ox < b.minX || ox > b.maxX) continue;
      } else {
        let t1 = (b.minX - ox) * ix;
        let t2 = (b.maxX - ox) * ix;
        if (t1 > t2) {
          const t = t1;
          t1 = t2;
          t2 = t;
        }
        if (t1 > tmin) {
          tmin = t1;
          axis = 0;
        }
        if (t2 < tmax) tmax = t2;
        if (tmin > tmax) continue;
      }
      if (zy) {
        if (oy < b.minY || oy > b.maxY) continue;
      } else {
        let t1 = (b.minY - oy) * iy;
        let t2 = (b.maxY - oy) * iy;
        if (t1 > t2) {
          const t = t1;
          t1 = t2;
          t2 = t;
        }
        if (t1 > tmin) {
          tmin = t1;
          axis = 1;
        }
        if (t2 < tmax) tmax = t2;
        if (tmin > tmax) continue;
      }
      if (zz) {
        if (oz < b.minZ || oz > b.maxZ) continue;
      } else {
        let t1 = (b.minZ - oz) * iz;
        let t2 = (b.maxZ - oz) * iz;
        if (t1 > t2) {
          const t = t1;
          t1 = t2;
          t2 = t;
        }
        if (t1 > tmin) {
          tmin = t1;
          axis = 2;
        }
        if (t2 < tmax) tmax = t2;
        if (tmin > tmax) continue;
      }
      if (tmax < 0) continue; // entirely behind the ray
      const t = tmin < 0 ? 0 : tmin; // origin inside the box counts as an immediate hit
      if (t >= best) continue;
      best = t;
      bestBox = b;
      bestExit = tmax;
      bestAxis = tmin < 0 ? -1 : axis;
    }
    if (!bestBox) return null;
    const h = this.hit;
    h.t = best;
    h.tExit = bestExit;
    h.box = bestBox;
    if (bestAxis < 0) {
      // Inside the box: report the opposite of the dominant ray axis.
      const ax = Math.abs(dx);
      const ay = Math.abs(dy);
      const az = Math.abs(dz);
      h.nx = ax >= ay && ax >= az ? -Math.sign(dx) : 0;
      h.ny = ay > ax && ay >= az ? -Math.sign(dy) : 0;
      h.nz = az > ax && az > ay ? -Math.sign(dz) : 0;
    } else {
      h.nx = bestAxis === 0 ? (dx > 0 ? -1 : 1) : 0;
      h.ny = bestAxis === 1 ? (dy > 0 ? -1 : 1) : 0;
      h.nz = bestAxis === 2 ? (dz > 0 ? -1 : 1) : 0;
    }
    return h;
  }

  /** Line-of-sight test between two points. */
  segmentBlocked(ax: number, ay: number, az: number, bx: number, by: number, bz: number): boolean {
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;
    const len = Math.hypot(dx, dy, dz);
    if (len < 1e-4) return false;
    return this.raycast(ax, ay, az, dx / len, dy / len, dz / len, len - 0.02) !== null;
  }
}

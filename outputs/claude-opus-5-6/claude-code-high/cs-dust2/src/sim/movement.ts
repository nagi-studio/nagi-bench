import { clamp } from '../core/math';
import type { CollisionWorld } from '../map/collision';
import { CROUCH_H, HALF_W, STAND_H } from './hitbox';
import type { Actor, Cmd } from './types';

export const GRAVITY = 17;
export const JUMP_V = 5.7;
const STEP_UP = 0.46;
const GROUND_ACCEL = 62;
const FRICTION = 9;
const AIR_ACCEL = 14;

export const bodyHeight = (crouch: number) => STAND_H - (STAND_H - CROUCH_H) * crouch;

export interface MoveResult {
  jumped: boolean;
  landed: boolean;
  impact: number;
}

/** 沿单轴推进并夹到障碍边缘；返回实际坐标 */
function slideAxis(
  world: CollisionWorld, x: number, y: number, z: number, h: number, axis: 0 | 2, delta: number,
): number {
  const start = axis === 0 ? x : z;
  if (delta === 0) return start;
  let next = start + delta;
  const r = HALF_W;
  const nx = axis === 0 ? next : x;
  const nz = axis === 2 ? next : z;
  const b = world.b;
  world.query(nx - r, y + 0.01, nz - r, nx + r, y + h, nz + r, (o) => {
    if (delta > 0) next = Math.min(next, b[o + axis] - r - 1e-4);
    else next = Math.max(next, b[o + axis + 3] + r + 1e-4);
  });
  // 夹取不能把人弹回比起点更远的地方
  return delta > 0 ? Math.max(start, next) : Math.min(start, next);
}

/** 位移一段水平距离，含上台阶逻辑。供行走与角色间推挤共用。 */
export function moveHorizontal(world: CollisionWorld, a: Actor, dx: number, dz: number) {
  const h = bodyHeight(a.crouch);
  const p = a.pos;
  const x1 = slideAxis(world, p.x, p.y, p.z, h, 0, dx);
  const z1 = slideAxis(world, x1, p.y, p.z, h, 2, dz);
  const blocked = Math.abs(x1 - p.x - dx) > 1e-3 || Math.abs(z1 - p.z - dz) > 1e-3;
  if (blocked && a.grounded) {
    const r = HALF_W;
    const up = p.y + STEP_UP;
    if (!world.overlaps(p.x - r, p.y + 0.01, p.z - r, p.x + r, up + h, p.z + r)) {
      const x2 = slideAxis(world, p.x, up, p.z, h, 0, dx);
      const z2 = slideAxis(world, x2, up, p.z, h, 2, dz);
      if (Math.hypot(x2 - p.x, z2 - p.z) > Math.hypot(x1 - p.x, z1 - p.z) + 1e-4) {
        const s = world.support(x2, z2, r, up + 0.001);
        if (s > p.y - 0.01) {
          p.x = x2;
          p.z = z2;
          p.y = Math.max(p.y, s);
          return;
        }
      }
    }
  }
  if (Math.abs(x1 - p.x - dx) > 1e-3) a.vel.x = 0;
  if (Math.abs(z1 - p.z - dz) > 1e-3) a.vel.z = 0;
  p.x = x1;
  p.z = z1;
}

export function moveActor(world: CollisionWorld, a: Actor, cmd: Cmd, maxSpeed: number, frozen: boolean, dt: number): MoveResult {
  const res: MoveResult = { jumped: false, landed: false, impact: 0 };
  const r = HALF_W;
  const p = a.pos;
  const v = a.vel;

  // 蹲伏：起身前检查头顶
  let want = cmd.crouch ? 1 : 0;
  if (!want && a.crouch > 0 && world.overlaps(p.x - r, p.y + 0.05, p.z - r, p.x + r, p.y + STAND_H, p.z + r)) want = 1;
  a.crouch = clamp(a.crouch + (want - a.crouch > 0 ? 1 : -1) * dt * 7, Math.min(a.crouch, want), Math.max(a.crouch, want));

  // 期望速度
  let f = frozen ? 0 : cmd.f;
  let s = frozen ? 0 : cmd.s;
  const l = Math.hypot(f, s);
  if (l > 1) {
    f /= l;
    s /= l;
  }
  const sp = maxSpeed * (1 - 0.62 * a.crouch) * (cmd.walk ? 0.5 : 1);
  const sy = Math.sin(a.yaw);
  const cy = Math.cos(a.yaw);
  const wx = (-sy * f + cy * s) * sp;
  const wz = (-cy * f - sy * s) * sp;

  if (a.grounded) {
    const speed = Math.hypot(v.x, v.z);
    if (speed > 0) {
      const drop = Math.max(speed, 1.6) * FRICTION * dt;
      const k = Math.max(0, speed - drop) / speed;
      v.x *= k;
      v.z *= k;
    }
    const ax = wx - v.x;
    const az = wz - v.z;
    const al = Math.hypot(ax, az);
    if (al > 0) {
      const add = Math.min(al, GROUND_ACCEL * dt);
      v.x += (ax / al) * add;
      v.z += (az / al) * add;
    }
    if (cmd.jump && !frozen) {
      v.y = JUMP_V;
      a.grounded = false;
      res.jumped = true;
    }
  } else {
    // 空中只允许向期望方向补速
    const wl = Math.hypot(wx, wz);
    if (wl > 0.01) {
      const cur = (v.x * wx + v.z * wz) / wl;
      const add = clamp(wl - cur, 0, AIR_ACCEL * dt);
      v.x += (wx / wl) * add;
      v.z += (wz / wl) * add;
    }
  }

  const wasGrounded = a.grounded;
  moveHorizontal(world, a, v.x * dt, v.z * dt);

  // 垂直
  const h = bodyHeight(a.crouch);
  if (wasGrounded) {
    const s0 = world.support(p.x, p.z, r, p.y + 0.02);
    if (p.y - s0 <= STEP_UP + 0.02) {
      p.y = s0;
      v.y = 0;
    } else {
      a.grounded = false;
      v.y = 0;
    }
  }
  if (!a.grounded) {
    v.y -= GRAVITY * dt;
    const ny = p.y + v.y * dt;
    if (v.y <= 0) {
      const s1 = world.support(p.x, p.z, r, p.y + 0.02);
      if (ny <= s1) {
        p.y = s1;
        res.landed = a.airTime > 0.18;
        res.impact = -v.y;
        v.y = 0;
        a.grounded = true;
      } else p.y = ny;
    } else {
      let lim = ny;
      const b = world.b;
      world.query(p.x - r, p.y + h - 0.01, p.z - r, p.x + r, ny + h, p.z + r, (o) => {
        lim = Math.min(lim, b[o + 1] - h - 1e-3);
      });
      if (lim < ny) v.y = 0;
      p.y = Math.max(p.y, lim);
    }
  }
  a.airTime = a.grounded ? 0 : a.airTime + dt;
  return res;
}

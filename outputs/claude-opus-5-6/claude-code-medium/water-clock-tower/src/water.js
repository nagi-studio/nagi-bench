// 水:按质量守恒的"水团"计算。水团自由落体 → 落进哪只壶,质量就加到哪只壶;
// 壶内水面始终水平(按截面积求解),倾斜到装不下时溢出,重新成为下落的水团。
import * as L from './layout.js';
import { TUNE } from './tune.js';

const G = 9.81, RHO = 1000, WIDTH = 2 * L.SCOOP_HALF_W;
const POLY = L.SCOOP_POLY;
const FULL = 13.2;

function clipBelow(poly, level) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ia = a[1] <= level, ib = b[1] <= level;
    if (ia) out.push(a);
    if (ia !== ib) {
      const t = (level - a[1]) / (b[1] - a[1]);
      out.push([a[0] + (b[0] - a[0]) * t, level]);
    }
  }
  return out;
}
function areaCentroid(p) {
  let A = 0, cx = 0, cy = 0;
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length], k = a[0] * b[1] - b[0] * a[1];
    A += k; cx += (a[0] + b[0]) * k; cy += (a[1] + b[1]) * k;
  }
  A /= 2;
  if (Math.abs(A) < 1e-9) return [0, p[0]?.[0] ?? 0, p[0]?.[1] ?? 0];
  return [Math.abs(A), cx / (6 * A), cy / (6 * A)];
}
/** 给定倾角与水量,求水面以下的截面多边形(已转到世界朝向,相对铰点) */
export function solveWater(th, mass) {
  const P = POLY.map(([z, y]) => L.rotZY(z, y, th));
  const brim = Math.min(P[2][1], P[3][1]);
  const lo0 = Math.min(P[0][1], P[1][1], P[2][1], P[3][1]);
  const cap = brim <= lo0 + 1e-4 ? 0 : areaCentroid(clipBelow(P, brim))[0] * WIDTH * RHO;
  const m = Math.min(mass, cap);
  const outer = P[2][1] < P[3][1] ? P[2] : P[3];
  if (m < 0.02) return { cap, m: 0, poly: null, c: [0.15, -0.1], level: lo0, outer };
  let lo = lo0, hi = brim;
  const A = m / (WIDTH * RHO);
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (areaCentroid(clipBelow(P, mid))[0] < A) lo = mid; else hi = mid;
  }
  const poly = clipBelow(P, hi), ac = areaCentroid(poly);
  return { cap, m, poly, c: [ac[1], ac[2]], level: hi, outer };
}

export class Water {
  constructor(machine) {
    this.m = machine;
    this.flow = TUNE.flow;            // kg/s(演示加速后的流量,恒定)
    this.parcels = [];
    this.acc = 0; this.seed = 7; this.k = 0;
    this.caught = 0;
  }
  rnd() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647 - 0.5; }
  scoopState(s) {
    const p = s.body.translation(), q = s.body.rotation();
    s.z = p.z; s.y = p.y;
    s.th = 2 * Math.atan2(q.x, q.w) + s.off;
  }
  prime() {
    // 开场时机器已在运行:受水位以下的几只壶里已经有水
    for (const s of this.m.scoops) {
      this.scoopState(s);
      s.sol = null;
      const phi = Math.atan2(s.y - L.YW, s.z);
      if (phi < L.PHI_FILL - 0.05 && phi > -1.2) s.water = solveWater(s.th + L.SAG, FULL * 0.95).m;
      if (Math.abs(phi - L.PHI_FILL) < 0.05) s.water = 3;
    }
  }
  spawn(z, y, vz, vy, m, kind) {
    if (this.parcels.length >= 420) return;
    this.parcels.push({
      x: L.XW + this.rnd() * (kind ? 0.3 : 0.012), y, z, vx: kind ? this.rnd() * 0.25 : 0, vy, vz, m, kind, age: 0,
    });
  }
  splash(p) {
    for (let i = 0; i < 2; i++) {
      this.parcels.push({ x: p.x, y: p.y + 0.02, z: p.z, vx: this.rnd() * 0.9, vy: 0.7 + this.rnd() * 0.9, vz: this.rnd() * 0.9, m: 0, kind: 2, age: 0, floor: p.y - 0.05 });
    }
  }
  step(dt) {
    // 出水口:平水壶水位恒定 → 流速恒定
    this.acc += this.flow * dt;
    const unit = 0.12;
    while (this.acc >= unit) {
      this.acc -= unit;
      this.spawn(L.STREAM_Z + this.rnd() * 0.004, L.YW + L.STREAM_Y, 0, -0.9, unit, 0);
    }
    // 天池向平水壶补水(只作演示,不进入受水壶的质量计算)
    if (this.k % 4 === 0) this.parcels.length < 420 && this.parcels.push({ x: L.XW + 0.1, y: 4.64, z: 2.42, vx: 0, vy: -0.2, vz: 0.15 + this.rnd() * 0.1, m: 0, kind: 3, age: 0, floor: 4.15 });
    this.k++;
    const scoops = this.m.scoops;
    for (let i = 0; i < scoops.length; i++) {
      const s = scoops[i];
      this.scoopState(s);
      s.body.resetForces(false); s.body.resetTorques(false);
      if (s.water <= 0.01) { s.sol = null; continue; }
      if (!s.sol || (this.k + i) % 3 === 0) s.sol = solveWater(s.th, s.water);
      const over = s.water - s.sol.cap;
      if (over > 0) {
        const out = Math.min(s.water, Math.max(over * Math.min(1, dt * 14), Math.min(over, 0.05)));
        s.water -= out; s.spill = (s.spill || 0) + out;
        if (s.water < 0.05) { s.spill += s.water; s.water = 0; }
      }
      if (s.spill > 0.12 || (s.spill > 0 && s.water === 0)) {
        const o = s.sol.outer;
        this.spawn(s.z + o[0], s.y + o[1], 0.25 + this.rnd() * 0.3, -0.3, s.spill, 1);
        s.spill = 0;
      }
      // 水的重量:作用在水的形心上
      s.body.addForceAtPoint({ x: 0, y: -s.water * G, z: 0 }, { x: L.XW, y: s.y + s.sol.c[1], z: s.z + s.sol.c[0] }, true);
    }
    // 水团
    const ps = this.parcels;
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i];
      p.vy -= G * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.x += p.vx * dt; p.age += dt;
      let dead = p.y < (p.floor ?? 0.3);
      if (!p.kind && p.y < L.YW + 1.1) {
        for (const s of scoops) {
          const dz = p.z - s.z, dy = p.y - s.y;
          if (dz < -0.05 || dz > 0.36 || dy > 0.12 || dy < -0.25) continue;
          const [lz, ly] = L.rotZY(dz, dy, -s.th);
          if (lz > 0 && lz < 0.31 && ly < 0.0 && ly > -0.2) {
            s.water += p.m; this.caught += p.m; dead = true; this.splash(p);
            break;
          }
        }
      }
      if (dead) { ps[i] = ps[ps.length - 1]; ps.pop(); }
    }
  }
}

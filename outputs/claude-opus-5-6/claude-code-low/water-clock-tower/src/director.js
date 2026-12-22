// 影片时间线（不依赖渲染）：影片时钟 ↔ 物理时钟、慢动作触发、镜头关键帧、字幕。
// 机构本身只由 sim 决定；这里只控制“看哪里、放多快”。
import { DT } from './spec.js';

export const FILM_END = 33;
export const WARMUP = 6.1; // 开拍前先让机器自己运转一会儿（秒，物理时间）
const SLOW = 0.2;

export class Director {
  constructor(sim) {
    this.sim = sim;
    this.t = 0; // 影片时间
    this.phase = 'wait'; // wait → armed → slow → done
    this.marks = {}; // 慢动作中各环节真正发生的影片时刻
    this.events = [];
    for (let i = 0; i < WARMUP / DT; i++) sim.step();
    sim.drain();
    this.scale = 1;
  }
  // 由物理状态触发慢动作：10.6 秒后，等下一只壶刚被水压得开始下沉时放慢，直到水轮重新锁死
  get wanted() {
    const s = this.sim, a = s.zAngle(s.fork);
    if (this.phase === 'wait' && this.t > 10.6 && s.time - (s.last.lock ?? 0) < 0.15) this.phase = 'armed';
    if (this.phase === 'armed' && a > 0.03 && s.time - s.last.lock > 0.35) { this.phase = 'slow'; this.marks.dip = this.t; this.lock0 = s.last.lock; }
    if (this.phase === 'slow') {
      const m = this.marks;
      if (!m.chain && s.zAngle(s.beam) < -0.012) m.chain = this.t;
      if (!m.open && s.zAngle(s.hook) < -0.1) m.open = this.t;
      if (!m.turn && m.open && Math.abs(s.wheel.angvel().z) > 0.12) m.turn = this.t;
      if (s.last.lock > this.lock0) { m.lock = this.t; this.phase = 'done'; }
    }
    if (this.phase === 'slow') return SLOW;
    return 1;
  }
  // 推进到影片时刻 T；返回渲染插值系数
  advance(T, budget = 400) {
    while (this.t < T && budget-- > 0) {
      const w = this.wanted;
      this.scale += (w - this.scale) * (w < this.scale ? 0.12 : 0.03);
      this.sim.step();
      this.t += DT / this.scale;
      for (const e of this.sim.drain()) this.events.push({ ...e, film: this.t });
    }
    return Math.max(0, Math.min(1, 1 - (this.t - T) / (DT / this.scale)));
  }
  takeEvents() { const e = this.events; this.events = []; return e; }
}

/* 镜头：以注视点为中心的球坐标（az=0 正南，90 东，180 北）；绕塔一周，仅在击鼓之后切一次机位 */
const CUT = 23.85;
// [时刻, 注视点 x,y,z, 方位角, 仰角, 距离, 视场角]
const SHOTS = [[
  [0, 0, 7.4, 1.0, 24, 5, 31, 32],
  [3.4, 0, 7.1, 1.0, 38, 6, 28, 32],
  [6.2, 1.9, 3.1, 0, 138, 14, 7.2, 36],
  [9.2, 1.95, 2.65, 0, 158, 9, 3.6, 36],
  [11.0, 1.02, 3.55, -0.2, 180, 2, 5.6, 38],
  [16.4, 1.0, 3.55, -0.2, 184, 3, 5.3, 38],
  [18.4, 0.0, 3.05, 1.35, 262, 13, 4.3, 38],
  [20.4, 0.0, 3.8, 2.3, 268, 22, 4.8, 38],
  [22.0, -0.08, 4.38, 4.55, 226, 11, 2.35, 42],
  [23.9, -0.02, 4.4, 4.6, 219, 9, 2.2, 42],
], [
  [23.8, 0.0, 4.55, 4.7, 334, 7, 3.7, 38],
  [25.4, 0.06, 4.6, 4.7, 350, 6, 3.9, 38],
  [27.7, 0.06, 4.62, 4.7, 361, 4, 4.3, 38],
  [30.0, 0.0, 10.7, 1.4, 371, 4, 11.5, 36],
  [32.9, 0, 6.0, 1.0, 394, 5, 38, 32],
  [60, 0, 6.0, 1.0, 420, 5, 38, 32],
]];
export function cameraAt(t) {
  const KEYS = SHOTS[t < CUT ? 0 : 1];
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const a = KEYS[i], b = KEYS[i + 1], h = b[0] - a[0], u = Math.max(0, Math.min(1, (t - a[0]) / h));
  const slope = (k, c) => { // 单调三次插值的切线，避免过冲
    if (k <= 0 || k >= KEYS.length - 1) return 0;
    const p = KEYS[k - 1], q = KEYS[k], r = KEYS[k + 1];
    const d0 = (q[c] - p[c]) / (q[0] - p[0]), d1 = (r[c] - q[c]) / (r[0] - q[0]);
    return d0 * d1 <= 0 ? 0 : (2 * d0 * d1) / (d0 + d1);
  };
  const u2 = u * u, u3 = u2 * u, out = [];
  for (let c = 1; c < 8; c++) {
    out.push((2 * u3 - 3 * u2 + 1) * a[c] + (u3 - 2 * u2 + u) * h * slope(i, c) + (3 * u2 - 2 * u3) * b[c] + (u3 - u2) * h * slope(i + 1, c));
  }
  const [x, y, z, az, el, dist, fov] = out, A = (az * Math.PI) / 180, E = (el * Math.PI) / 180;
  return { target: [x, y, z], pos: [x + dist * Math.sin(A) * Math.cos(E), y + dist * Math.sin(E), z + dist * Math.cos(A) * Math.cos(E)], fov, az: A, dist };
}

const ramp = (t, a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
/* 外壳剖切高度：开场自上而下剖开，结尾合拢 */
export const shellHeight = (t) => -1 + 18.5 * (1 - ramp(t, 3.0, 5.4)) + 11.75 * ramp(t, 28.3, 29.5) + 6.75 * ramp(t, 30.7, 32);

/* 传动链进度：到第几环（顶部小图标） */
export const CHAIN = [['水', 6], ['斗', 7.6], ['锁', 11], ['轮', 14.2], ['轴', 17.6], ['钟鼓', 22.6]];

export const CAPTIONS = [
  { a: 5.7, b: 9.9, text: '水面高度不变，<b>水流就匀</b>——每灌满一斗，用时都一样' },
  { a: 17.4, b: 20.5, text: '每走一格，<b>齿轮</b>就把这一拍传给<b>立轴</b>' },
  { a: 20.7, b: 23.2, text: '立轴带动报时轮，轮上的<b>拨牙</b>推起木人手臂' },
  { a: 23.4, b: 27.7, text: '拨牙一滑脱，手臂落下——<b>到点，自己敲响</b>' },
  { a: 28.0, b: 30.6, text: '同一根轴，还带着星球仪和观星仪<b>跟着天转</b>' },
];

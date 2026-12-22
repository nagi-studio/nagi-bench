// 导演:只管镜头、字幕、高亮与"放映速度"。机件怎么动,全由物理说了算。
import * as L from './layout.js';

export const DURATION = 35;
export const PREROLL = 2.0; // 开片前先让机器跑起来的物理秒数

// 段落:外观 → 恒流 → 擒纵 → 节拍 → 传动 → 木人 → 收束
export const ESC_T = [7.4, 15.4];
const T_BEAT = 15.4, T_TRAIN = 18.2, T_JACK = 22.2, T_END = 30.4;

const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => { x = clamp(x); return x * x * x * (x * (6 * x - 15) + 10); };

/** 放映速度:物理步长恒定,只是每帧推进的步数不同。擒纵段随机件状态放慢 */
export function speedAt(t, phase) {
  if (t < 4) return 1;
  if (t < ESC_T[0]) return 0.85;
  if (t < ESC_T[1]) return [0, 0.24, 0.15, 0.31, 0.2][phase] || 0.3;
  if (t < T_TRAIN) return 1.25;
  if (t < T_JACK) return 1.8;
  if (t < T_END) return t < 24.4 ? 1.9 : 2.15;
  return 1.6;
}
export const badgeAt = (t) => (t > ESC_T[0] && t < ESC_T[1] - 0.2 ? '慢镜头' : t > T_TRAIN + 0.3 && t < T_END ? '快放' : '');

// 镜头:一镜到底,沿着"力"的传递方向走
const CAM = [
  { t: 0, p: [-11.4, 2.6, 22], l: [-3.0, 5.7, 0], f: 38 },
  { t: 3.4, p: [-10.4, 4.6, 17], l: [-1.9, 5.2, 0.3], f: 38 },
  { t: 4.8, p: [-7.2, 5.3, 7.0], l: [-2.2, 4.0, 2.2], f: 34 },
  { t: 6.9, p: [-7.0, 4.7, 5.9], l: [-2.25, 3.7, 1.9], f: 33 },
  { t: 8.0, p: [-8.2, 3.85, 3.0], l: [-2.6, 3.5, 1.22], f: 25 },
  { t: 15.0, p: [-8.1, 3.75, 2.4], l: [-2.6, 3.48, 1.15], f: 24.5 },
  { t: 16.5, p: [-9.3, 3.5, 5.2], l: [-2.0, 2.5, 0.2], f: 35 },
  { t: 17.9, p: [-8.6, 3.5, 6.2], l: [-1.8, 2.45, 0.2], f: 35 },
  { t: 19.2, p: [-0.75, 2.75, 6.1], l: [-0.95, 1.98, 0], f: 33 },
  { t: 20.2, p: [-0.75, 2.9, 6.1], l: [-0.92, 2.1, 0], f: 33 },
  { t: 21.8, p: [-1.0, 5.0, 7.2], l: [-0.05, 4.35, 0.2], f: 36 },
  { t: 23.0, p: [0.62, 2.5, 4.9], l: [0.36, 1.14, 1.45], f: 23 },
  { t: 25.1, p: [0.66, 2.42, 4.9], l: [0.38, 1.14, 1.45], f: 23 },
  { t: 26.4, p: [0.9, 2.2, 6.5], l: [0.76, 1.5, 1.3], f: 32 },
  { t: 30.4, p: [0.65, 2.2, 6.3], l: [0.76, 1.5, 1.3], f: 32 },
  { t: 32.6, p: [-8.0, 6.8, 21.6], l: [-0.3, 5.7, 0], f: 38 },
  { t: 40, p: [-9.8, 5.6, 20.8], l: [-0.3, 5.7, 0], f: 38 },
];
export function cameraAt(t, cam, aspect) {
  let i = 1;
  while (i < CAM.length - 1 && t > CAM[i].t) i++;
  const a = CAM[i - 1], b = CAM[i], move = b.t - a.t < 1.8 || i === CAM.length - 2 ? ease : (x) => x;
  const k = move(clamp((t - a.t) / (b.t - a.t))), m = (u, v) => u + (v - u) * k;
  const l = [0, 1, 2].map((j) => m(a.l[j], b.l[j]));
  const p = [0, 1, 2].map((j) => m(a.p[j], b.p[j]));
  // 窄屏时后退,保证主体不出画
  const back = Math.max(1, 1.55 / aspect);
  cam.position.set(l[0] + (p[0] - l[0]) * back, l[1] + (p[1] - l[1]) * back, l[2] + (p[2] - l[2]) * back);
  cam.fov = m(a.f, b.f);
  cam.lookAt(l[0], l[1], l[2]);
  cam.updateProjectionMatrix();
}

export const shellAt = (t) => 1 - ease((t - 2.7) / 1.4);
export const screenAt = (t) => ease((t - 7.0) / 0.9) * (1 - ease((t - 15.0) / 0.9));

// 字幕:一句话只讲一个因果
export const LINES = [
  [0.4, 2.7, '九百多年前，这座约十二米高的木楼，<b>只靠流水就能自己报时</b>'],
  [2.9, 4.4, '拆开外墙，看水怎样变成时间'],
  [4.7, 7.2, '壶里<b>水位不变</b>，流出的水就<b>不快不慢</b>'],
  [15.5, 18.0, '一斗水，走一格：水流变成了<b>均匀的节拍</b>'],
  [18.3, 22.0, '大轮带动<b>天柱</b>，天柱拨动<b>报时轮</b>'],
  [22.4, 25.6, '轮上的<b>小钉</b>推动木人背后的拨杆：手臂抬起，滑脱，落下'],
  [25.8, 30.2, '到点就<b>摇铃、击鼓、敲钟</b>，门里换出时辰牌'],
  [30.8, 34.9, '水的重量，变成一停一放的节拍，再变成钟鼓声'],
];
/** 擒纵段的字幕不按时间写死,而是由机件的实际状态触发 */
export const ESC_LINES = {
  1: '水注入斗中。斗没满，大轮被<b>天关</b>卡住，一动不动',
  2: '斗满了！压下<b>格叉</b>，拉动<b>天条</b>，把天关<b>抬起来</b>',
  3: '天关一抬，满斗的重量推着大轮<b>转过一格</b>',
  4: '天关落回，<b>咔</b>，又锁住，等下一斗水',
};

// 传动链进度
export const CHAIN = ['流水', '水斗', '大轮', '天柱', '报时轮', '木人'];
export const chainAt = (t) => (t < 4.4 ? -1 : t < 7.4 ? 0 : t < T_BEAT ? 1 : t < T_TRAIN ? 2 : t < 20.4 ? 3 : t < T_JACK ? 4 : t < T_END ? 5 : t < 34.8 ? 6 : -1);

/** 从刚体读数判断擒纵走到哪一步 */
export class Escapement {
  constructor() { this.phase = 1; this.t0 = 0; this.lock = null; }
  update(m, t) {
    const a = m.angX(m.wheel) * (180 / Math.PI), near = Math.round(a / 10) * 10, dip = m.forkDip();
    this.lock ??= near;
    let d = a - this.lock; d -= Math.round(d / 360) * 360;
    let p = this.phase;
    if (p === 1 && dip > 0.05 && Math.abs(d) < 1.5) p = 2;
    if (p !== 3 && d > 1.4 && d < 9) p = 3;
    else if (p === 3 && d > 9.3) { p = 4; this.lock = near; }
    else if (p === 4 && t - this.t0 > 1.15) p = 1;
    if (p !== this.phase) { this.phase = p; this.t0 = t; }
    return this.phase;
  }
}

// 立体标签:[起, 止, 名称, 说明, 锚点, 偏移px]
const Y = L.YW;
export const TAGS = [
  [4.9, 7.1, '天池', '不断补水', () => [L.XW - 0.4, 4.85, 3.5], [150, 20]],
  [5.2, 7.1, '平水壶', '水位恒定', () => [L.XW - 0.26, 4.0, 3.0], [130, 60]],
  [7.9, 15.0, '天关', '卡住大轮', () => [L.XE, Y + 1.68, 0.06], [-130, -36]],
  [8.2, 15.0, '水斗', '', () => [L.XW - 0.2, Y + 0.58, 1.52], [-120, 40]],
  [8.6, 15.0, '格叉', '托住水斗', (m) => m.pt.fork, [150, 66]],
  [9.0, 15.0, '天条', '', (m) => m.pt.chain, [96, -20]],
  [16.2, 18.0, '枢轮', '三十六只水斗', () => [L.XW - 0.1, Y + 0.9, -1.15], [-150, -60]],
  [19.0, 20.9, '齿轮', '枢轮轴带动', () => [L.X2 - 0.3, L.Y_G1, 0.4], [-150, -70]],
  [19.3, 20.8, '天柱', '竖轴', () => [L.X2, 2.72, 0.1], [-120, -60]],
  [21.0, 22.1, '机轮', '报时轮', () => [L.XJ + 0.3, L.Y_G2, L.ZJ + 1.25], [130, 50]],
  [22.9, 25.4, '拨牙', '小钉', (m) => m.pt.peg, [60, -130]],
  [26.3, 30.2, '摇铃', '时辰开始', () => [L.XJ - 0.8, L.Y_SH + 0.12, L.ZJ + 0.85], [-120, -40]],
  [26.5, 30.2, '击鼓', '每到一刻', () => [L.XJ + 0.5, L.Y_SH - 0.3, L.ZJ + 1.35], [-165, 22]],
  [26.7, 30.2, '敲钟', '时辰过半', () => [L.XJ + 1.18, L.Y_SH - 0.2, L.ZJ + 0.72], [110, 10]],
  [27.0, 30.2, '时辰牌', '', () => [L.XJ + 0.12, 2.5, L.ZJ + 1.05], [230, 10]],
  [32.4, 34.8, '浑仪', '观测星空', () => [0.4, 9.7, -0.4], [150, -10]],
  [32.7, 34.8, '浑象', '天球随轴同转', () => [L.X2 + 0.5, 7.1, 0.6], [210, 6]],
];

export function glowAt(t, phase) {
  if (t < 4.4) return {};
  if (t < 7.2) return { tank: t < 6 ? 0.8 : 0.25, scoop: t > 6 ? 0.6 : 0 };
  if (t < 15.3) return [{}, { stop: 1, scoop: 0.2 }, { fork: 1, chain: 1, beam: 0.7, stop: 0.7 }, { wheel: 0.5 }, { stop: 1, pins: 0.5 }][phase];
  if (t < T_TRAIN) return { wheel: 0.4 };
  if (t < 20.4) return { g1: 0.8, shaft: 0.7 };
  if (t < T_JACK) return { shaft: 0.3, jack: 0.5 };
  if (t < 25.6) return { pegs: 1, arm: 0.3 };
  if (t < 32) return {};
  return { globe: 0.6 };
}

// —— 混音:声音随镜头远近 ——
export function nearTick(kind, t) {
  if (kind === 'tick') return t < 3 ? 0.25 : t < 7.4 ? 0.4 : t < 15.4 ? 1 : t < T_TRAIN ? 0.85 : t < T_JACK ? 0.45 : t < T_END ? 0.1 : 0.3;
  if (kind === 'fork') return t > ESC_T[0] && t < ESC_T[1] ? 0.8 : 0;
  return t > 21.8 && t < T_END + 0.4 ? 1 : t > T_END ? 0.5 : 0.1;
}
export const hush = (t) => (t < 2.8 ? 0.05 : t < 4.4 ? 0.12 : t < 7.4 ? 0.3 : t < T_BEAT ? 0.2 : t < T_TRAIN ? 0.16 : t < T_JACK ? 0.07 : t < T_END ? 0.035 : t < DURATION ? 0.09 : 0.03);

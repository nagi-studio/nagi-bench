/**
 * timeline.js — the 30-second storyboard (camera choreography, subtitles,
 * 3D callouts and section cards). Only camera and typography live here;
 * every mechanism motion is read from the physics world.
 */
export const DURATION = 30.0;
export const CUTS = [4.4, 9.4, 15.2, 20.4, 22.4, 26.4];

const easeInOut = (x) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));
const easeOut = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 2.2);

export const SHOTS = [
  {
    id: 'opening', start: 0.0, end: 4.4, fov: [33.5, 33.5],
    pos: [[8.3, 3.25, 29.0], [5.1, 4.55, 25.6]],
    target: [[-1.9, 7.15, 0.0], [-1.3, 7.85, 0.0]],
    ease: easeInOut,
  },
  {
    id: 'power', start: 4.4, end: 9.4, fov: [35, 35],
    pos: [[-7.45, 4.55, 10.4], [-5.45, 4.3, 8.55]],
    target: [[-2.55, 3.72, -0.45], [-2.35, 3.66, -0.45]],
    ease: easeInOut,
  },
  {
    id: 'escapement', start: 9.4, end: 15.2, fov: [33, 33],
    pos: [[0.05, 4.7, 6.55], [-0.85, 4.52, 5.35]],
    target: [[-1.93, 4.28, -0.25], [-1.95, 4.3, -0.25]],
    ease: easeInOut,
  },
  {
    id: 'transmission', start: 15.2, end: 20.4, fov: [35.5, 35.5],
    pos: [[1.5, 4.55, 12.3], [-1.15, 10.15, 13.7]],
    target: [[-0.25, 4.85, -0.5], [0.2, 9.55, -0.3]],
    ease: easeInOut,
  },
  {
    id: 'cams', start: 20.4, end: 22.4, fov: [32, 32],
    pos: [[6.7, 3.55, 4.8], [6.18, 3.3, 5.35]],
    target: [[3.05, 3.16, 1.2], [3.05, 3.1, 1.2]],
    ease: easeInOut,
  },
  {
    id: 'report', start: 22.4, end: 26.4, fov: [31.5, 31.5],
    pos: [[4.3, 3.18, 10.95], [3.62, 3.36, 9.55]],
    target: [[3.1, 3.16, 1.62], [3.12, 3.18, 1.62]],
    ease: easeInOut,
  },
  {
    id: 'finale', start: 26.4, end: 30.0, fov: [33.5, 33.5],
    pos: [[-7.7, 4.1, 27.6], [-4.6, 5.3, 29.6]],
    target: [[0.25, 7.55, 0.0], [0.3, 7.95, 0.0]],
    ease: easeInOut,
  },
];

export function shotAt(t) {
  const tt = Math.min(DURATION, Math.max(0, t));
  for (const s of SHOTS) if (tt >= s.start && tt < s.end) return s;
  return SHOTS[SHOTS.length - 1];
}

function mix3(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }

/** Camera pose at time t. Returns position, target and fov. */
export function cameraAt(t) {
  const s = shotAt(t);
  const u = Math.min(1, Math.max(0, (t - s.start) / (s.end - s.start)));
  const k = s.ease(u);
  const pos = mix3(s.pos[0], s.pos[1], k);
  const target = mix3(s.target[0], s.target[1], k);
  const fov = s.fov[0] + (s.fov[1] - s.fov[0]) * k;
  // gentle "breathing" drift so locked-off frames still feel alive
  const br = 1 - Math.abs(2 * k - 1);
  pos[0] += Math.sin(t * 0.52 + s.start) * 0.045 * br;
  pos[1] += Math.sin(t * 0.41 + 1.3) * 0.03 * br;
  target[0] += Math.sin(t * 0.37 + 0.7) * 0.025 * br;
  target[1] += Math.cos(t * 0.33 + 0.4) * 0.02 * br;
  return { pos, target, fov, shot: s.id };
}

export const SUBTITLES = [
  { start: 0.55, end: 4.25, text: '北宋苏颂造了一座木塔：不用人推，只靠水力，就能观星、报时。' },
  { start: 4.6, end: 9.15, text: '河车把水提上天池，平水壶稳住水流，注入枢轮的水斗；水斗越重，轮子越想做功。' },
  { start: 9.65, end: 12.25, text: '水斗注满，压过天衡；天关抬起，放行一齿。' },
  { start: 12.25, end: 15.0, text: '天锁立刻卡住下一齿：枢轮只走一格，水流成了均匀的“滴答”。' },
  { start: 15.4, end: 17.9, text: '枢轮经天梯、天柱，把动力送上高处，再分成三路。' },
  { start: 17.9, end: 20.2, text: '浑仪追星观测，浑象演示天象；另一路，去按时报时。' },
  { start: 20.6, end: 22.35, text: '报时轮上，凸轮转到时辰，就推出一层木人。' },
  { start: 22.55, end: 24.35, text: '齿轮把一圈，均匀分成时辰与刻。' },
  { start: 24.35, end: 26.3, text: '时辰一到，对应层的木人便出门：摇铃、击鼓、扣钟。' },
  { start: 26.65, end: 29.05, text: '水为力，擒纵为律，齿轮为序——一座木塔，装下了星辰与时间。', quote: true },
];

export const SECTION_CARDS = [
  { start: 4.55, end: 7.15, num: '壹', title: '提水入塔', sub: '水力循环 · 河车 · 天池 · 平水壶' },
  { start: 9.55, end: 12.1, num: '贰', title: '擒纵分格', sub: '天衡 · 天关 · 天锁' },
  { start: 15.35, end: 17.9, num: '叁', title: '一轴三传', sub: '天梯 · 天柱 · 浑仪 · 浑象' },
  { start: 20.55, end: 23.2, num: '肆', title: '按时报时', sub: '报时轮 · 五层木人' },
];

/**
 * 3D callouts. anchor names map to Stage.anchors; dx/dy place the label
 * relative to its anchor dot in screen pixels; align left/right.
 */
export const CALLOUTS = [
  // power scene
  { start: 4.75, end: 9.3, anchor: 'lift', title: '河车', sub: '舀水上升', dx: -76, dy: 42, align: 'right', tone: 'c' },
  { start: 5.0, end: 9.3, anchor: 'tianchi', title: '天池', sub: '高位水箱', dx: 56, dy: -38, align: 'left', tone: 'g' },
  { start: 5.35, end: 9.3, anchor: 'pingshui', title: '平水壶', sub: '稳水位 · 匀水流', dx: 64, dy: 30, align: 'left', tone: 'g' },
  { start: 5.95, end: 9.3, anchor: 'wheelTop', title: '枢轮', sub: '36 只受水斗', dx: -88, dy: -12, align: 'right', tone: 'w' },
  // escapement scene
  { start: 9.75, end: 15.05, anchor: 'bucket', title: '受水斗', sub: '正在接水', dx: 74, dy: -30, align: 'left', tone: 'w' },
  { start: 9.85, end: 15.05, anchor: 'tianheng', title: '天衡', sub: '权衡杠杆', dx: -40, dy: -62, align: 'center', tone: 'g' },
  { start: 10.15, end: 15.05, anchor: 'tianguan', title: '天关', sub: '放行一齿', dx: 86, dy: 26, align: 'left', tone: 'g' },
  { start: 10.5, end: 15.05, anchor: 'tiansuo', title: '天锁', sub: '卡住下一齿', dx: -74, dy: -14, align: 'right', tone: 'g' },
  // transmission scene
  { start: 15.45, end: 20.25, anchor: 'driveMid', title: '天梯', sub: '横向传动轴', dx: -68, dy: 38, align: 'right', tone: 'w' },
  { start: 15.7, end: 20.25, anchor: 'tianzhuGear', title: '天柱', sub: '一轴分三路', dx: 66, dy: -12, align: 'left', tone: 'g' },
  { start: 16.55, end: 20.25, anchor: 'globe', title: '浑象', sub: '演示天象', dx: 82, dy: 14, align: 'left', tone: 'w' },
  { start: 17.75, end: 20.25, anchor: 'armillary', title: '浑仪', sub: '观测星辰', dx: 80, dy: -12, align: 'left', tone: 'g' },
  // cam cutaway
  { start: 20.55, end: 22.35, anchor: 'cam', title: '报时轮', sub: '五瓣凸轮 · 一层一瓣', dx: 74, dy: -26, align: 'left', tone: 'g' },
  { start: 20.75, end: 22.35, anchor: 'activePuppet', title: '木人', sub: '凸轮推它出门', dx: 82, dy: 28, align: 'left', tone: 'w' },
];

export function activeSubtitle(t) {
  for (const s of SUBTITLES) if (t >= s.start && t < s.end) return s;
  return null;
}
export function activeSection(t) {
  for (const s of SECTION_CARDS) if (t >= s.start && t < s.end) return s;
  return null;
}
export function activeCallouts(t) {
  return CALLOUTS.filter((c) => t >= c.start && t < c.end);
}

/** 0..1 opacity of the quick ink wipe used to hide camera cuts. */
export function cutWipe(t) {
  let w = 0;
  for (const c of CUTS) {
    const d = Math.abs(t - c);
    if (d < 0.24) w = Math.max(w, Math.pow(1 - d / 0.24, 1.7) * 0.9);
  }
  return w;
}

/** 0..1 opacity for the opening title card. */
export function openingTitleOpacity(t) {
  const fadeIn = Math.min(1, Math.max(0, (t - 0.15) / 0.8));
  const fadeOut = Math.min(1, Math.max(0, (4.15 - t) / 0.55));
  return Math.min(fadeIn, fadeOut);
}

/** Info about the chapter currently playing (for the progress HUD). */
export const CHAPTERS = [
  { start: 0, end: 4.4, label: '启幕' },
  { start: 4.4, end: 9.4, label: '提水' },
  { start: 9.4, end: 15.2, label: '擒纵' },
  { start: 15.2, end: 20.4, label: '传动' },
  { start: 20.4, end: 26.4, label: '报时' },
  { start: 26.4, end: 30.0, label: '尾声' },
];

export const REPORT_KINDS = {
  drum: { action: '击鼓', glyph: '鼓' },
  bell: { action: '摇铃', glyph: '铃' },
  chime: { action: '扣钟', glyph: '钟' },
};
export const FLOOR_NAMES = ['底层', '二层', '三层', '四层', '顶层'];

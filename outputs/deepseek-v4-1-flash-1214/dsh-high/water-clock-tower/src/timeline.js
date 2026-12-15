export const DURATION = 30.6;

export const STAGES = [
  { id: 'intro', start: 0.0, end: 4.8, num: '', name: '水运仪象台' },
  { id: 'water', start: 4.8, end: 9.6, num: '01', name: '水落生力', kicker: '第一步 · 水落生力', title: '一斗水，压动一座塔', body: '天池的水经平水壶稳压流出，注入枢轮边缘的水斗。水斗渐满、重量渐增，重力矩推动枢轮——力，就从水流交到了轮轴。' },
  { id: 'escape', start: 9.6, end: 14.4, num: '02', name: '一斗一停', kicker: '第二步 · 一斗一停', title: '擒纵器，把水流切成节拍', body: '天衡与天关、天条交替卡住轮齿：水未满时锁住不动，水满才放行一齿；随即回位，卡住下一齿。连续的水流，第一次有了“滴答”。' },
  { id: 'gears', start: 14.4, end: 19.2, num: '03', name: '齿轮传力', kicker: '第三步 · 齿轮传力', title: '一副齿轮，把力送向三层', body: '枢轮主轴带动小齿轮，过桥轮改变转向，天轮汇总动力：一路沿天轴向上，一路横向送入五层木阁。转速与扭矩，按齿数比逐级传递。' },
  { id: 'three', start: 19.2, end: 24.0, num: '04', name: '三层同动', kicker: '第四步 · 三层同动', title: '同一节拍，驱动三件大事', body: '上层浑仪环圈随天转动，用来测量星位；中层浑象演示星空运行；下层时轮与凸轮把节拍送进木阁。观星、演示、报时，共用同一套动力。' },
  { id: 'report', start: 24.0, end: 28.0, num: '05', name: '按时报时', kicker: '第五步 · 按时报时', title: '五层木阁，木人依时现身', body: '凸轮轴每转一格，顶开一层小门。木人或举牌报时、报刻，或击鼓、鸣锣、敲钟——不靠人看钟，全塔按水与齿轮的节拍，自己报时。' },
  { id: 'finale', start: 28.0, end: DURATION, num: '', name: '水与齿轮的答案' },
];

export const RAIL = [
  { id: 'water', num: '01', label: '水落生力' },
  { id: 'escape', num: '02', label: '一斗一停' },
  { id: 'gears', num: '03', label: '齿轮传力' },
  { id: 'three', num: '04', label: '三层同动' },
  { id: 'report', num: '05', label: '按时报时' },
];

const ease = (x) => {
  const c = Math.max(0, Math.min(1, x));
  return c * c * c * (c * (c * 6 - 15) + 10);
};

// Camera keys: each holds position, look-at target and vertical FOV.
export const CAMERA_KEYS = [
  { t: 0.0, pos: [14.9, 2.6, 27.7], tgt: [-3.7, 0.9, 0.0], fov: 35.5 },
  { t: 2.3, pos: [12.8, 1.95, 25.2], tgt: [-3.35, 0.85, 0.0], fov: 35.5 },
  { t: 3.5, pos: [10.1, 1.1, 22.0], tgt: [-2.15, 0.5, 0.0], fov: 35 },
  { t: 4.55, pos: [5.2, -0.55, 13.8], tgt: [-0.65, -1.15, 0.0], fov: 34.5 },
  { t: 5.4, pos: [1.65, -1.85, 10.9], tgt: [-2.55, -3.45, 0.15], fov: 33 },
  { t: 9.15, pos: [0.45, -2.2, 9.9], tgt: [-2.45, -3.5, 0.15], fov: 32.5 },
  { t: 9.95, pos: [-0.1, -0.9, 7.9], tgt: [-1.95, -2.82, 0.4], fov: 31 },
  { t: 13.95, pos: [0.35, -1.25, 7.45], tgt: [-1.9, -2.94, 0.4], fov: 31 },
  { t: 14.8, pos: [1.35, -1.85, 10.2], tgt: [-1.05, -3.55, 0.52], fov: 33 },
  { t: 18.75, pos: [1.65, -2.25, 9.6], tgt: [-0.8, -3.66, 0.52], fov: 33 },
  { t: 19.65, pos: [3.0, -1.95, 12.6], tgt: [0.25, -2.45, -0.1], fov: 34.5 },
  { t: 21.15, pos: [2.85, -0.25, 10.9], tgt: [0.38, 0.32, 0.02], fov: 33 },
  { t: 22.95, pos: [2.75, 2.85, 10.4], tgt: [0.38, 3.35, 0.0], fov: 33 },
  { t: 23.85, pos: [2.95, 4.1, 9.7], tgt: [0.38, 4.08, 0.05], fov: 33 },
  { t: 24.65, pos: [3.45, -2.12, 8.7], tgt: [2.14, -3.16, 0.25], fov: 31.5 },
  { t: 27.6, pos: [3.18, -2.42, 7.1], tgt: [2.2, -3.06, 0.36], fov: 30.5 },
  { t: 28.45, pos: [3.55, -2.42, 8.2], tgt: [2.02, -2.82, 0.3], fov: 31.5 },
  { t: 30.6, pos: [9.8, 1.55, 25.0], tgt: [-0.35, 0.45, 0.0], fov: 35.5 },
];

export function getCamera(t) {
  const k = CAMERA_KEYS;
  let i = 0;
  while (i < k.length - 2 && t > k[i + 1].t) i += 1;
  const a = k[i], b = Math.min(k.length - 1, i + 1);
  const span = Math.max(0.0001, k[b].t - a.t);
  const u = ease((t - a.t) / span);
  const lerp = (p, q) => p + (q - p) * u;
  // gentle floating drift for a hand-held documentary feel
  const driftX = Math.sin(t * 0.23 + 0.4) * 0.06;
  const driftY = Math.sin(t * 0.31 + 1.1) * 0.045;
  return {
    pos: [lerp(a.pos[0], k[b].pos[0]) + driftX, lerp(a.pos[1], k[b].pos[1]) + driftY, lerp(a.pos[2], k[b].pos[2])],
    tgt: [lerp(a.tgt[0], k[b].tgt[0]), lerp(a.tgt[1], k[b].tgt[1]), lerp(a.tgt[2], k[b].tgt[2])],
    fov: lerp(a.fov, k[b].fov),
  };
}

export function getStage(t) {
  for (let i = STAGES.length - 1; i >= 0; i--) {
    if (t >= STAGES[i].start) return STAGES[i];
  }
  return STAGES[0];
}

// Cutaway sweep: 12 = intact, 1.55 = front half removed.
export function getCutZ(t) {
  const a = 2.85, b = 3.85;
  const u = ease((t - a) / (b - a));
  return 12 - u * (12 - 1.55);
}

export const CALLOUTS = [
  { id: 'tank', anchor: 'tank', show: [5.15, 7.3], dx: -80, dy: -64, label: '天池 · 平水壶', sub: '恒压稳流，细细供水' },
  { id: 'wheel', anchor: 'wheel', show: [5.75, 8.95], dx: -36, dy: 42, label: '枢轮', sub: '36 只水斗，受水而生力矩' },
  { id: 'spout', anchor: 'spout', show: [6.25, 8.8], dx: 42, dy: -88, label: '水落 → 轮转', sub: '水的重量变成转动力' },
  { id: 'escort', anchor: 'escort', show: [9.95, 14.15], dx: -112, dy: -72, label: '天衡 · 擒纵器', sub: '天关 / 天条交替卡齿' },
  { id: 'tooth', anchor: 'teeth', show: [10.8, 13.9], dx: 74, dy: 22, label: '一斗 · 一齿', sub: '每次只放行 10°', accent: true },
  { id: 'gdrive', anchor: 'gearDrive', show: [14.75, 18.95], dx: -105, dy: -205, label: '主动轮', sub: '与枢轮同轴' },
  { id: 'gmid', anchor: 'gearMid', show: [15.1, 18.95], dx: -8, dy: -235, label: '过桥轮', sub: '换向 · 变速' },
  { id: 'gmain', anchor: 'gearMain', show: [15.45, 18.95], dx: 76, dy: -225, label: '天轮', sub: '汇总动力，再分三路' },
  { id: 'shaft1', anchor: 'shaft', show: [19.3, 20.55], dx: 118, dy: -24, label: '天轴', sub: '把力矩送上两层' },
  { id: 'globe', anchor: 'globe', show: [19.9, 22.0], dx: 236, dy: -80, label: '浑象', sub: '球面星图演示星空运行' },
  { id: 'arm', anchor: 'armillary', show: [21.65, 23.85], dx: 270, dy: -90, label: '浑仪', sub: '环圈随天转动，测量星位' },
  { id: 'pagoda', anchor: 'pagodaTop', show: [24.55, 25.9], dx: 86, dy: 26, label: '五层木阁', sub: '每层一门，各有一位木人' },
  { id: 'hero', anchor: 'pagodaHero', show: [25.8, 27.9], dx: 178, dy: -86, label: '午时三刻', sub: '举牌报时 · 无需人守', accent: true },
];

export const INTRO = {
  seal: '苏颂',
  overline: '北宋 · 元祐七年（1092）· 汴京',
  title: '水运仪象台',
  subtitle: '苏颂与韩公廉 造',
  question: '没有电，一座木塔如何自己准时报时？',
  small: '世界最早的水力天文钟塔之一 · 集观星、演示与报时于一身',
  credit: '全片机械运动由 Rapier 物理引擎实时计算 · 配乐与音效由 Web Audio 实时合成',
};

export const FINALE = {
  chain: ['水', '力矩', '擒纵', '齿轮', '观星 · 报时'],
  title: '把时间，交给水与齿轮。',
  sub: '水运仪象台 · 北宋元祐七年（1092）',
  foot: '水落生力 · 一斗一停 · 齿轮传力 · 三层同动 · 按时报时',
};

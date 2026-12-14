export const DURATION = 30;

export const chapters = [
  {
    start: 0, end: 4.5, number: '01', kicker: '水力启动', step: 0,
    title: '把一天，交给水。',
    deck: '水流冲击轮叶，重力成为第一股动力。',
    caption: '北宋的苏颂，把一座天文钟装进了楼阁。',
    labels: ['wheel'],
    camera: {
      arrive: 1,
      from: [15.2, 9.6, 21.5], to: [12.4, 8.5, 18.6],
      targetFrom: [-.45, 6.0, .1], targetTo: [-.7, 5.8, .2],
    },
  },
  {
    start: 4.5, end: 9.0, number: '02', kicker: '第一环 · 水轮', step: 0,
    title: '水落，轮转。',
    deck: '上层水槽持续供水；轮叶被推向一侧，轮轴开始旋转。',
    caption: '水从上层水槽流出，冲击轮叶；水的重力，变成轮轴的转动。',
    labels: ['wheel'],
    camera: {
      arrive: .16,
      from: [12.4, 8.5, 18.6], to: [-8.7, 4.8, 9.3],
      targetFrom: [-.7, 5.8, .2], targetTo: [-4.05, 3.35, 1.15],
    },
  },
  {
    start: 9.0, end: 13.5, number: '03', kicker: '第二环 · 天衡擒纵', step: 1,
    title: '一收，一放。',
    deck: '连杆带动天衡摇动；卡爪交替释放，让连续水流变成等快步节。',
    caption: '天衡与卡爪一收一放，让水轮不能猛转，而是按节拍“步行”。',
    labels: ['balance', 'wheel'],
    camera: {
      arrive: .3,
      from: [-8.7, 4.8, 9.3], to: [-6.0, 6.5, 8.0],
      targetFrom: [-4.05, 3.35, 1.15], targetTo: [-3.35, 4.65, 1.25],
    },
  },
  {
    start: 13.5, end: 18.5, number: '04', kicker: '第三环 · 轮系', step: 2,
    title: '大轮带小轮。',
    deck: '齿数决定快慢；一级一级，动力被送上贯通楼阁的主轴。',
    caption: '大轮带小轮，齿数决定快慢；一根主轴把动力送上楼。',
    labels: ['gears'],
    camera: {
      arrive: .28,
      from: [-6.0, 6.5, 8.0], to: [-3.4, 4.7, 9.4],
      targetFrom: [-3.35, 4.65, 1.25], targetTo: [-.9, 3.9, .75],
    },
  },
  {
    start: 18.5, end: 24.0, number: '05', kicker: '第四环 · 天体运行', step: 3,
    title: '让星空，随时间转。',
    deck: '同一根主轴驱动天球与浑象，把抽象的时间变成可见的天象。',
    caption: '同一根主轴带动天球与浑象：星图随夜旋转，时间变得可见。',
    labels: ['globe', 'armillary'],
    camera: {
      arrive: .3,
      from: [-3.4, 4.7, 9.4], to: [7.2, 11.9, 12.8],
      targetFrom: [-.9, 3.9, .75], targetTo: [0, 9.65, .4],
    },
  },
  {
    start: 24.0, end: 28.5, number: '06', kicker: '第五环 · 自动报时', step: 4,
    title: '到刻，木人出声。',
    deck: '主轴凸轮顶起木人手臂：一举牌，一击钟，一鸣鼓。',
    caption: '到刻，木人举牌、击钟鸣鼓，把天上的时间报给人间。',
    labels: ['report'],
    camera: {
      arrive: .22,
      from: [7.2, 11.9, 12.8], to: [5.2, 8.0, 10.1],
      targetFrom: [0, 9.65, .4], targetTo: [.15, 6.85, 1.85],
    },
  },
  {
    start: 28.5, end: 30.1, number: '06', kicker: '一座会自己行走的钟', step: 4,
    title: '水力 × 擒纵 × 轮系',
    deck: '从一滴水，到一声钟；苏颂让时间自己行走。',
    caption: '水力 × 擒纵 × 轮系 —— 让时间自己行走。',
    labels: ['wheel', 'globe', 'report'],
    camera: {
      arrive: .55,
      from: [5.2, 8.0, 10.1], to: [14.2, 9.3, 20.2],
      targetFrom: [.15, 6.85, 1.85], targetTo: [-.35, 6.05, .15],
    },
  },
];

export function chapterAt(time) {
  return chapters.findIndex((chapter) => time >= chapter.start && time < chapter.end);
}

const hourNames = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
export function chineseTime(time) {
  const index = Math.min(11, Math.floor(time / DURATION * 12));
  return `${hourNames[index]}${index % 2 ? '正' : '初'}`;
}

const vFrom = [0, 0, 0];
const vTo = [0, 0, 0];
const tFrom = [0, 0, 0];
const tTo = [0, 0, 0];
const ease = (t) => t * t * (3 - 2 * t);

export function updateCamera(camera, time) {
  let index = chapterAt(time);
  if (index < 0) index = chapters.length - 1;
  const chapter = chapters[index];
  const raw = Math.min(1, Math.max(0, (time - chapter.start) / (chapter.end - chapter.start)));
  const arrive = chapter.camera.arrive ?? 1;
  const move = Math.min(1, raw / arrive);
  const drift = raw > arrive ? (raw - arrive) / (1 - arrive) * .018 : 0;
  const t = Math.min(1, ease(move) + drift);
  for (let i = 0; i < 3; i++) {
    vFrom[i] = chapter.camera.from[i];
    vTo[i] = chapter.camera.to[i];
    tFrom[i] = chapter.camera.targetFrom[i];
    tTo[i] = chapter.camera.targetTo[i];
  }
  camera.position.set(
    vFrom[0] + (vTo[0] - vFrom[0]) * t,
    vFrom[1] + (vTo[1] - vFrom[1]) * t,
    vFrom[2] + (vTo[2] - vFrom[2]) * t,
  );
  camera.lookAt(
    tFrom[0] + (tTo[0] - tFrom[0]) * t,
    tFrom[1] + (tTo[1] - tFrom[1]) * t,
    tFrom[2] + (tTo[2] - tFrom[2]) * t,
  );
  camera.updateMatrixWorld();
  return { chapter, index };
}

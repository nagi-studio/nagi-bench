import {
  ARMILLARY_Y,
  BELL_PIVOT_X,
  BELL_PIVOT_Y,
  BELL_PIVOT_Z,
  GEAR_RADIUS,
  GLOBE_X,
  GLOBE_Y,
  GLOBE_Z,
  LOCK_Y_AT_REST,
  LOWER_CW_LOCAL_X,
  LOWER_PIVOT_X,
  LOWER_PIVOT_Y,
  LOWER_LEVER_Z,
  PINION_Y,
  PUPPET_WHEEL_Y,
  R_BUCKET_CENTER,
  SHAFT_X,
  SHAFT_Z,
  SPOUT_X,
  SPOUT_Y,
  TANK_X,
  TANK_Y,
  TANK_Z,
  UPPER_PIVOT_X,
  UPPER_PIVOT_Y,
  UPPER_LEVER_Z,
  WHEEL_X,
  WHEEL_Y,
  WHEEL_Z,
} from "../config";
import type { HighlightTargets } from "../render/towerBuilder";

export interface PartLabelDef {
  text: string;
  world: [number, number, number];
}

export interface StoryBeat {
  id: string;
  label: string;
  start: number;
  end: number;
  stepTag: string;
  captionMain: string;
  captionDetail: string;
  highlight: keyof HighlightTargets | null;
  camFrom: [number, number, number];
  camTo: [number, number, number];
  lookFrom: [number, number, number];
  lookTo: [number, number, number];
  fov?: number;
  labels: PartLabelDef[];
}

export const STORY_BEATS: StoryBeat[] = [
  {
    id: "intro",
    label: "开篇总览",
    start: 0.0,
    end: 5.4,
    stepTag: "北宋 · 元祐三年（1088）",
    captionMain: "苏颂建成世界最早的水力天文钟——水运仪象台",
    captionDetail: "不用发条与电力，只靠一注流水，就能日夜按时报时。",
    highlight: null,
    camFrom: [11.8, 9.4, 21.8],
    camTo: [8.8, 8.2, 17.6],
    lookFrom: [-0.2, 7.6, -0.9],
    lookTo: [-0.2, 7.1, -0.7],
    fov: 45,
    labels: [
      { text: "浑仪", world: [SHAFT_X + 1.55, ARMILLARY_Y + 0.58, SHAFT_Z] },
      { text: "报时木阁", world: [SHAFT_X - 3.35, PUPPET_WHEEL_Y + 0.72, SHAFT_Z + 1.1] },
      { text: "枢轮（水轮）", world: [WHEEL_X - 2.35, WHEEL_Y + 0.75, WHEEL_Z + 0.6] },
    ],
  },
  {
    id: "water-feed",
    label: "恒流注水",
    start: 5.4,
    end: 8.8,
    stepTag: "第一步 · 恒流供水",
    captionMain: "高位天池稳住水压，让水流匀速注入受水壶",
    captionDetail: "水位恒定，流速便恒定；每装满一壶，时间恰好过去一刻。",
    highlight: "spout",
    camFrom: [4.4, 5.15, 6.8],
    camTo: [3.6, 5.05, 5.6],
    lookFrom: [2.15, 4.45, 0.0],
    lookTo: [2.05, 4.2, 0.0],
    fov: 38,
    labels: [
      { text: "天池 · 恒位水箱", world: [TANK_X + 0.15, TANK_Y + 0.85, TANK_Z + 0.35] },
      { text: "铜质注水口", world: [SPOUT_X - 0.35, SPOUT_Y + 0.52, 0.15] },
      { text: "受水壶", world: [WHEEL_X + R_BUCKET_CENTER - 0.35, WHEEL_Y + 0.15, 0.45] },
    ],
  },
  {
    id: "escapement",
    label: "水满解锁",
    start: 8.8,
    end: 13.8,
    stepTag: "第二步 · 天衡擒纵",
    captionMain: "壶重压下「枢衡」，拉动「天关」，撬起顶端的「天锁」",
    captionDetail: "原台枢轮有三十六壶，此处简化为十二壶，便于看清每一步。",
    highlight: "tieRod",
    camFrom: [3.5, 5.5, 10.8],
    camTo: [2.6, 5.4, 9.8],
    lookFrom: [0.65, 4.7, 0.45],
    lookTo: [0.55, 4.8, 0.45],
    fov: 42,
    labels: [
      { text: "天锁（止轮爪）", world: [WHEEL_X - 0.15, LOCK_Y_AT_REST + 0.42, 0.45] },
      { text: "天衡（上杠杆）", world: [UPPER_PIVOT_X + 0.25, UPPER_PIVOT_Y + 0.38, UPPER_LEVER_Z] },
      { text: "天关（连杆）", world: [1.98 + 0.36, 5.25, LOWER_LEVER_Z] },
      { text: "枢衡 × 配重权", world: [LOWER_PIVOT_X + LOWER_CW_LOCAL_X * 0.72, LOWER_PIVOT_Y + 0.35, LOWER_LEVER_Z] },
    ],
  },
  {
    id: "lock-drain",
    label: "锁止倾水",
    start: 13.8,
    end: 18.2,
    stepTag: "第三步 · 走一格即锁",
    captionMain: "满壶离杆后配重拉回天锁，卡住下一齿；旧水倾入底池",
    captionDetail: "这便是古代钟表的灵魂「擒纵机构」，把连续流水切成均匀节拍。",
    highlight: "lock",
    camFrom: [4.5, 3.8, 10.6],
    camTo: [2.5, 3.3, 9.8],
    lookFrom: [0.1, 3.25, 0.1],
    lookTo: [-0.2, 2.95, 0.0],
    fov: 42,
    labels: [
      { text: "止轮牙 × 天锁", world: [WHEEL_X - 0.15, LOCK_Y_AT_REST + 0.38, 0.45] },
      { text: "反掣（防倒转爪）", world: [-3.1, 6.0, 0.48] },
      { text: "退水池", world: [0.9, 1.95, 0.5] },
    ],
  },
  {
    id: "gear-train",
    label: "齿轴传力",
    start: 18.2,
    end: 23.6,
    stepTag: "第四步 · 齿轴传动",
    captionMain: "立轮齿咬合横齿，带动中央「天柱」同步向上旋转",
    captionDetail: "底部的每一格水力节拍，就此传遍整座木阁的每一层。",
    highlight: "gears",
    camFrom: [2.85, 2.95, -1.95],
    camTo: [1.95, 2.75, -1.85],
    lookFrom: [-0.9, 2.55, -1.35],
    lookTo: [-0.9, 2.9, -1.45],
    fov: 44,
    labels: [
      { text: "立轮（枢轴冠齿）", world: [WHEEL_X + 0.45, WHEEL_Y - 0.65, -0.78] },
      { text: "平轮（天柱横齿）", world: [SHAFT_X + 0.62, PINION_Y + 0.15, SHAFT_Z + GEAR_RADIUS - 0.3] },
      { text: "天柱（主传力轴）", world: [SHAFT_X - 0.15, 4.35, SHAFT_Z] },
    ],
  },
  {
    id: "chime",
    label: "击钟报时",
    start: 23.6,
    end: 29.2,
    stepTag: "第五步 · 司辰报时",
    captionMain: "天柱转动司辰木人，拨齿带动木锤敲响钟鼓",
    captionDetail: "十二时辰木牌轮番现身窗前，满城百姓闻声知时。",
    highlight: "bell",
    camFrom: [2.2, 9.0, 5.2],
    camTo: [1.0, 8.75, 4.1],
    lookFrom: [-0.55, 8.65, -1.25],
    lookTo: [-0.55, 8.55, -1.3],
    fov: 42,
    labels: [
      { text: "青铜大钟", world: [BELL_PIVOT_X + 0.45, BELL_PIVOT_Y - 0.52, BELL_PIVOT_Z + 0.38] },
      { text: "司辰木人", world: [SHAFT_X - 0.35, PUPPET_WHEEL_Y + 0.62, SHAFT_Z + 1.25] },
      { text: "报时大鼓", world: [-2.42, 9.0, -1.0] },
    ],
  },
  {
    id: "globe-finale",
    label: "观天授时",
    start: 29.2,
    end: 34.0,
    stepTag: "第六步 · 观天授时",
    captionMain: "同一根天柱也带动楼顶浑象，与周天星辰同步运转",
    captionDetail: "一注流水，驱动了天地与时间。",
    highlight: "globe",
    camFrom: [3.2, 12.2, 4.2],
    camTo: [10.6, 9.4, 19.8],
    lookFrom: [GLOBE_X, GLOBE_Y, GLOBE_Z],
    lookTo: [-0.25, 7.6, -0.9],
    fov: 44,
    labels: [
      { text: "浑象（星图天球）", world: [GLOBE_X + 1.55, GLOBE_Y + 0.45, GLOBE_Z + 0.3] },
      { text: "浑仪（观星仪）", world: [SHAFT_X + 1.55, ARMILLARY_Y + 0.72, SHAFT_Z] },
    ],
  },
];

export function easeInOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function getBeatAt(time: number): { beat: StoryBeat; localT: number } {
  for (const b of STORY_BEATS) {
    if (time < b.end) {
      return { beat: b, localT: Math.max(0, Math.min(1, (time - b.start) / (b.end - b.start))) };
    }
  }
  const last = STORY_BEATS[STORY_BEATS.length - 1];
  return { beat: last, localT: 1 };
}

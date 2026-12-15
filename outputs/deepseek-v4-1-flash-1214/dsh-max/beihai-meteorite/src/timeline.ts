/** Master timing sheet for 陨石子弹 (348 s, hard limit 360 s). */
export const TOTAL_DURATION = 348;

export const SHOTS = {
  opening: { start: 0, end: 8 },
  hutong: { start: 8, end: 16 },
  collectorWide: { start: 16, end: 27 },
  tea: { start: 27, end: 42 },
  cabinetTour: { start: 42, end: 52 },
  microscope: { start: 52, end: 57 },
  teacup: { start: 57, end: 65 },
  stones: { start: 65, end: 82 },
  price: { start: 82, end: 98 },

  elevator: { start: 98, end: 112 },
  shipyard: { start: 112, end: 122 },
  briefing: { start: 122, end: 140 },
  officers: { start: 140, end: 150 },

  workshopWide: { start: 150, end: 164 },
  workshopClose: { start: 164, end: 178 },
  basementAssemble: { start: 178, end: 202 },
  basementTest: { start: 202, end: 220 },
  basementAftermath: { start: 220, end: 232 },

  orbitApproach: { start: 232, end: 244 },
  waiting: { start: 244, end: 258 },
  lineup: { start: 258, end: 272 },
  targets: { start: 272, end: 282 },
  prep: { start: 282, end: 292 },
  fire: { start: 292, end: 303 },
  flight: { start: 303, end: 313 },
  impact: { start: 313, end: 324 },
  coda: { start: 324, end: 338 },
  credits: { start: 338, end: 348 },
} as const;

export type ShotId = keyof typeof SHOTS;

export const SHOT_IDS = Object.keys(SHOTS) as ShotId[];

/** Shared firing schedule for the 30 rounds (absolute seconds). */
export interface FireEvent {
  time: number;
  target: 0 | 1 | 2;
  index: number; // 0..9 within this target
  round: number; // 0..29 overall
}

function buildFireSchedule(): FireEvent[] {
  const events: FireEvent[] = [];
  const start = 293.0;
  const gap = 0.28;
  const reload = 0.88;
  let t = start;
  let round = 0;
  for (let target = 0 as 0 | 1 | 2; target < 3; target = (target + 1) as 0 | 1 | 2) {
    for (let i = 0; i < 10; i++) {
      events.push({ time: Number(t.toFixed(3)), target, index: i, round });
      round++;
      t += gap;
    }
    t -= gap;
    t += reload + gap;
  }
  return events;
}

export const FIRE_SCHEDULE: FireEvent[] = buildFireSchedule();
/** first shot 293.00, second burst starts 297.16, third bursts starts 301.32, last shot 303.84 */
export const FIRE_START = FIRE_SCHEDULE[0].time;
export const FIRE_END = FIRE_SCHEDULE[FIRE_SCHEDULE.length - 1].time;
export const RELOAD_STARTS = [FIRE_SCHEDULE[10].time - 0.82, FIRE_SCHEDULE[20].time - 0.82];
export const IMPACT_TIME = 313.0;

/** Key narrative milestones inside the orbit sequence. */
export const HATCH_GREEN_TIME = 258.2;
export const HATCH_OPEN_START = 258.35;
export const EMERGE_START = 258.85;
export const EMERGE_STAGGER = 0.125;
export const EMERGE_FLIGHT = 3.2;
export const VISOR_CLEAR_START = 263.9;
export const VISOR_CLEAR_STAGGER = 0.052;
export const IMPACT_EVENTS = [313.12, 313.42, 313.72, 314.02, 314.3];
export const RETREAT_START = 315.15;

export const LOCATIONS: Record<ShotId, string> = {
  opening: "",
  hutong: "旧城 · 胡同深处",
  collectorWide: "陨石收藏者之家",
  tea: "陨石收藏者之家 · 会客室",
  cabinetTour: "陨石收藏者之家 · 藏石廊",
  microscope: "工作台 · 火星陨石",
  teacup: "陨石收藏者之家 · 会客室",
  stones: "陨石收藏者之家 · 工作台",
  price: "陨石收藏者之家 · 工作台",
  elevator: "同步轨道 · 太空电梯",
  shipyard: "同步轨道 · 星舰船坞",
  briefing: "太空军 · 作战会议室",
  officers: "第一特遣队 · 启程前",
  workshopWide: "太空军研究所 · 模型车间",
  workshopClose: "模型车间 · 数控机床",
  basementAssemble: "隐蔽地下室 · 工作台",
  basementTest: "隐蔽地下室 · 试射",
  basementAftermath: "隐蔽地下室 · 检验",
  orbitApproach: "同步轨道 · 距黄河站 5 公里",
  waiting: "同步轨道 · 日落时分",
  lineup: "黄河站 · 气闸舱外",
  targets: "光学瞄具 · 前排正中",
  prep: "同步轨道 · 射击阵位",
  fire: "同步轨道 · 三十次击发",
  flight: "光学瞄具 · 弹道飞行",
  impact: "黄河站 · 合影队列",
  coda: "同步轨道 · 暮色",
  credits: "",
};

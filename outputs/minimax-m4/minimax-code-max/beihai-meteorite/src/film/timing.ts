/**
 * The whole film on one clock. Every shot and every story event is an absolute
 * number of seconds; shots, subtitles, sound cues and staging all read from here.
 */
export const DURATION = 340;

export interface ShotTime {
  id: string;
  start: number;
  end: number;
}

/** Editorial structure: 41 shots, 340 s. */
export const SHOTS: ShotTime[] = [
  // 冷开场 —— 轨道上的一天
  { id: "black", start: 0, end: 1.6 },
  { id: "limb", start: 1.6, end: 8.0 },
  { id: "figure", start: 8.0, end: 14.6 },
  { id: "scope", start: 14.6, end: 19.6 },
  { id: "title", start: 19.6, end: 24.6 },
  // 胡同
  { id: "alley", start: 24.6, end: 35.6 },
  { id: "neighbours", start: 35.6, end: 46.0 },
  { id: "gate", start: 46.0, end: 55.0 },
  // 收藏者的家
  { id: "roomWide", start: 55.0, end: 62.0 },
  { id: "tea", start: 62.0, end: 70.4 },
  { id: "zhangClose", start: 70.4, end: 77.0 },
  { id: "cabinet", start: 77.0, end: 87.5 },
  { id: "cup", start: 87.5, end: 101.5 },
  { id: "stones", start: 101.5, end: 115.0 },
  { id: "price", start: 115.0, end: 133.0 },
  { id: "exit", start: 133.0, end: 142.0 },
  // 车间
  { id: "shopWide", start: 142.0, end: 148.0 },
  { id: "lathe", start: 148.0, end: 158.0 },
  { id: "tray", start: 158.0, end: 166.0 },
  { id: "dust", start: 166.0, end: 170.0 },
  // 地下室
  { id: "stairs", start: 170.0, end: 177.0 },
  { id: "bullets", start: 177.0, end: 187.0 },
  { id: "load", start: 187.0, end: 192.0 },
  { id: "fire", start: 192.0, end: 199.0 },
  { id: "beef", start: 199.0, end: 212.0 },
  { id: "wrap", start: 212.0, end: 222.0 },
  // 冬眠与跃迁
  { id: "jump", start: 222.0, end: 236.0 },
  // 轨道：等待
  { id: "wide", start: 236.0, end: 247.0 },
  { id: "float", start: 247.0, end: 259.0 },
  { id: "sunset", start: 259.0, end: 263.6 },
  { id: "raise", start: 263.6, end: 266.0 },
  { id: "hatch", start: 266.0, end: 274.0 },
  { id: "group", start: 274.0, end: 280.0 },
  // 轨道：射击
  { id: "glove", start: 280.0, end: 284.6 },
  { id: "draw", start: 284.6, end: 289.6 },
  { id: "aimSide", start: 289.6, end: 291.0 },
  { id: "aimPov", start: 291.0, end: 297.4 },
  { id: "insert", start: 297.4, end: 299.0 },
  { id: "firefly", start: 299.0, end: 301.2 },
  { id: "flight", start: 301.2, end: 304.3 },
  { id: "wait", start: 304.3, end: 306.0 },
  { id: "impact", start: 306.0, end: 309.6 },
  { id: "crack", start: 309.6, end: 312.6 },
  { id: "scatter", start: 312.6, end: 315.0 },
  { id: "flee", start: 315.0, end: 320.0 },
  // 离开
  { id: "turn", start: 320.0, end: 325.0 },
  { id: "leave", start: 325.0, end: 332.6 },
  { id: "endTitle", start: 332.6, end: 340.0 },
];

export const SHOT = Object.fromEntries(SHOTS.map((s) => [s.id, s])) as Record<string, ShotTime>;

export const startOf = (id: string): number => SHOT[id]!.start;
export const endOf = (id: string): number => SHOT[id]!.end;

/** Story events in the orbit sequences. */
export const EV = {
  /** Cold open: one muffled report before the title. */
  coldShot: 19.0,
  /** The Sun touches the limb. */
  sunTouch: 264.4,
  lampGreen: 267.5,
  hatchOpen: 268.3,
  exitStart: 269.0,
  exitGap: 0.22,
  exitTravel: 4.2,
  visorsStart: 275.5,
  visorsGap: 0.1,
  gloveOff: 283.2,
  pistolOut: 285.4,
  scopeMounted: 289.2,
  /** First shot of the first magazine. */
  fire: 296.0,
  burstGap: 1.65,
  shotGap: 0.11,
  /** Seconds a bullet needs to cross the stand-off. */
  flight: 10,
  photoFlash: 305.4,
  scream: 309.8,
  flee: 312.6,
  hatchClose: 319.2,
  thrust: 321.0,
} as const;

/** Film time of each of the thirty shots. */
export const SHOT_TIMES: number[] = (() => {
  const times: number[] = [];
  for (let burst = 0; burst < 3; burst++) {
    for (let i = 0; i < 10; i++) times.push(EV.fire + burst * EV.burstGap + i * EV.shotGap);
  }
  return times;
})();

/** Time of day on the orbit, keyed to film time. ~0.29 touches the limb, ~0.47 is dark. */
const SUN_KEYS: Array<[number, number]> = [
  [0, 0.0],
  [19.6, 0.1],
  [222, 0.04],
  [236, 0.08],
  [247, 0.16],
  [259, 0.24],
  [266, 0.3],
  [274, 0.33],
  [280, 0.35],
  [291, 0.385],
  [301.2, 0.42],
  [306, 0.44],
  [315, 0.47],
  [320, 0.5],
  [340, 0.62],
];

export function sunProgressAt(t: number): number {
  if (t <= SUN_KEYS[0]![0]) return SUN_KEYS[0]![1];
  for (let i = 1; i < SUN_KEYS.length; i++) {
    const [t1, v1] = SUN_KEYS[i]!;
    const [t0, v0] = SUN_KEYS[i - 1]!;
    if (t <= t1) return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
  }
  return SUN_KEYS[SUN_KEYS.length - 1]![1];
}

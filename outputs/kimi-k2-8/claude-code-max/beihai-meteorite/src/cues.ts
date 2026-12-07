import type { SoundCue, VoiceCue } from "@agentbench/cinematic-player";

/**
 * Master timeline. Every shot, voice cue and sound cue derives from these
 * constants, so the editorial rhythm lives in exactly one place.
 * Hard ceiling: 360 s. This film runs 334 s.
 */
export const DURATION = 334;

export const T = {
  coldOpen: [0, 12] as const,
  title: [12, 20] as const,
  // Act 1 — the collector
  hutong: [20, 30] as const,
  roomGreet: [30, 44] as const,
  roomStory: [44, 60] as const,
  roomRequest: [60, 76] as const,
  roomPrice: [76, 96] as const,
  roomWrap: [96, 110] as const,
  // Act 2 — fabrication
  workshop: [110, 126] as const,
  bench: [126, 140] as const,
  testfire: [140, 152] as const,
  // Act 3 — the wait
  reveal: [152, 164] as const,
  drift: [164, 180] as const,
  scopeWatch: [180, 196] as const,
  exodus: [196, 212] as const,
  lineup: [212, 228] as const,
  // Act 4 — the shooting
  prep: [228, 244] as const,
  volley: [244, 254] as const,
  flight: [254, 264] as const,
  impact: [264, 292] as const,
  // Act 5 — aftermath
  leave: [292, 306] as const,
  calm: [306, 322] as const,
  endcard: [322, 334] as const,
};

/** Three volleys of ten, 0.24 s apart; magazine swaps between volleys. */
export const VOLLEY_BASES = [244.2, 247.8, 251.4];
export const SHOT_INTERVAL = 0.24;
export const FIRE_TIMES: number[] = VOLLEY_BASES.flatMap((base) =>
  Array.from({ length: 10 }, (_, i) => base + i * SHOT_INTERVAL),
);
export const MAG_SWAP_TIMES = [247.0, 250.6];

/**
 * Muzzle velocity 500 m/s over ~4.94 km: 9.9 s of flight. Each volley's
 * impacts land while later volleys are still being fired — the cascade
 * crosses the whole flight shot. Ordered by first hit per victim.
 */
export const BULLET_FLIGHT = 9.9;
export const IMPACT_TIMES = [254.1, 255.0, 257.7, 258.6, 261.3];

/** Suit procedure beats (absolute seconds). */
export const PREP = {
  gloveOff: 230.0,
  pistolOut: 233.5,
  scopeMount: 237.0,
  magIn: 240.0,
};

/** Faceplates turn transparent. */
export const VISOR_CLEAR_T = 216.5;

/** Basement test shots. */
export const TEST_FIRE_TIMES = [144.2, 144.8, 145.5, 146.1];

/** ------------------------------------------------------------------ */
/** The one and only speech manifest. Seven fields per entry, no more. */
/** ------------------------------------------------------------------ */
export const voiceCues: VoiceCue[] = [
  {
    id: "v01",
    kind: "dialogue",
    speaker: "收藏者",
    text: "您是军人吧？现在的军人，已经不太像军人了——可您，我一眼就能看出来。",
    delivery: "热络、带着端详的笑意，语速从容",
    start: 31.0,
    end: 36.2,
  },
  {
    id: "v02",
    kind: "dialogue",
    speaker: "章北海",
    text: "您也曾经是军人。",
    delivery: "平稳，简短，不抬声调",
    start: 37.0,
    end: 38.6,
  },
  {
    id: "v03",
    kind: "dialogue",
    speaker: "收藏者",
    text: "好眼力。大半辈子在总参测绘局服役，后来在南极的雪底下找陨石，就迷上了这玩意儿。",
    delivery: "自豪、怀旧，尾音放松",
    start: 39.4,
    end: 45.2,
  },
  {
    id: "v04",
    kind: "dialogue",
    speaker: "收藏者",
    text: "它们来自尘世之外。每拿到一块，就像去了一个新的外星世界。",
    delivery: "痴迷、放轻，像在说心事",
    start: 46.4,
    end: 51.2,
  },
  {
    id: "v05",
    kind: "dialogue",
    speaker: "章北海",
    text: "地球本来就是块大陨石。您这杯茶——也是陨石泡的。",
    delivery: "难得的玩笑，举重若轻",
    start: 52.2,
    end: 57.0,
  },
  {
    id: "v06",
    kind: "dialogue",
    speaker: "收藏者",
    text: "哈哈……你这是在砍价啊！",
    delivery: "爽朗大笑，指着对方",
    start: 57.8,
    end: 60.4,
  },
  {
    id: "v07",
    kind: "dialogue",
    speaker: "章北海",
    text: "我要几块石头：比重大，受冲击不易碎，能上车床加工。",
    delivery: "收敛笑意，一字一句，像在念技术规格",
    start: 61.6,
    end: 66.2,
  },
  {
    id: "v08",
    kind: "dialogue",
    speaker: "收藏者",
    text: "铁陨石。一立方厘米八克多，车床随便车。这三块，成色都是顶尖的。",
    delivery: "内行、热情，越说越兴奋",
    start: 67.2,
    end: 73.6,
  },
  {
    id: "v09",
    kind: "dialogue",
    speaker: "收藏者",
    text: "市面上这种成色，一克二十美元。三块……十八万。",
    delivery: "试探着报价，尾音发虚",
    start: 77.6,
    end: 82.2,
  },
  {
    id: "v10",
    kind: "dialogue",
    speaker: "章北海",
    text: "账号给我，现在就付款。",
    delivery: "立刻接话，不容商量",
    start: 83.2,
    end: 85.6,
  },
  {
    id: "v11",
    kind: "dialogue",
    speaker: "收藏者",
    text: "……其实，我是准备你还价的。",
    delivery: "愣住，尴尬地笑，声音低下去",
    start: 86.8,
    end: 89.8,
  },
  {
    id: "v12",
    kind: "dialogue",
    speaker: "章北海",
    text: "就这个价。就算表示——我对要送的人的尊重。",
    delivery: "平静得近乎冷，句中停顿，一字千钧",
    start: 91.2,
    end: 96.4,
  },
  {
    id: "v13",
    kind: "broadcast",
    speaker: "广播",
    text: "太空军首批“增援未来”特遣队完成集训，下月进驻一号基地。专家坦言：太空舰队的建设，仍需一个世纪。",
    delivery: "新闻播报腔，克制、清晰，带车间回响",
    start: 112.0,
    end: 120.5,
  },
  {
    id: "v14",
    kind: "monologue",
    speaker: "章北海",
    text: "脚下没有大地，四周只有空间。不依附于任何世界——只是存在着。",
    delivery: "内心独白，空旷、缓慢，近乎耳语",
    start: 168.0,
    end: 174.5,
  },
  {
    id: "v15",
    kind: "monologue",
    speaker: "章北海",
    text: "父亲的在天之灵，大概也是这种感觉。",
    delivery: "内心独白，轻得几乎听不见，尾音散开",
    start: 186.0,
    end: 190.2,
  },
  {
    id: "v16",
    kind: "radio",
    speaker: "摄影师",
    text: "前排靠拢——好，都别动，笑一个！",
    delivery: "无线电，明快、职业，带电流毛边",
    start: 214.0,
    end: 217.6,
  },
  {
    id: "v17",
    kind: "monologue",
    speaker: "章北海",
    text: "他们也是无辜的。可他们的死，就算作对人类太空事业——最后的贡献。",
    delivery: "内心独白，冷静到残忍，句尾略沉",
    start: 255.6,
    end: 262.4,
  },
  {
    id: "v18",
    kind: "radio",
    speaker: "与会者",
    text: "漏气！有人中弹了——",
    delivery: "无线电，惊叫，声音劈裂",
    start: 264.8,
    end: 267.2,
  },
  {
    id: "v19",
    kind: "radio",
    speaker: "摄影师",
    text: "陨石雨！是陨石雨！全体——回站！",
    delivery: "无线电，嘶喊，背景一片嘈杂",
    start: 268.2,
    end: 271.4,
  },
  {
    id: "v20",
    kind: "radio",
    speaker: "安保",
    text: "医疗组到气闸集合！五个，有五个受伤！",
    delivery: "无线电，急促的指令腔，压着恐慌",
    start: 272.4,
    end: 276.0,
  },
  {
    id: "v21",
    kind: "monologue",
    speaker: "章北海",
    text: "我做了我能做的。父亲——我可以安心了。",
    delivery: "内心独白，卸下一口气，近乎温柔",
    start: 308.0,
    end: 314.0,
  },
];

/** ------------------------------------------------------------------ */
/** Sound design manifest. Every entry is synthesized at runtime.      */
/** ------------------------------------------------------------------ */
function sfx(id: string, sound: string, start: number, end: number, gain = 1, sustain = false, group = "sfx"): SoundCue {
  return { id, kind: "sound", sound, start, end, gain, sustain, group };
}

export const soundCues: SoundCue[] = [
  // Act 0 — void + title
  sfx("amb-drone-open", "droneOpen", T.coldOpen[0], T.title[1], 0.55, true, "music"),
  // Act 1 — hutong + room
  sfx("amb-hutong", "hutongEvening", T.hutong[0], T.hutong[1], 0.8, true, "amb"),
  sfx("sfx-footsteps", "footstepsGravel", 20.6, 26.0, 0.8),
  sfx("sfx-door-creak", "doorCreak", 26.2, 28.4, 0.9),
  sfx("amb-room", "roomToneOld", T.roomGreet[0], T.roomWrap[1], 0.7, true, "amb"),
  sfx("sfx-tea", "teaPour", 32.6, 34.4, 0.85),
  sfx("sfx-cup-set", "cupSet", 35.0, 35.5, 0.7),
  sfx("sfx-cabinet", "cabinetSlide", 67.4, 68.6, 0.8),
  sfx("sfx-stone-1", "stonePlace", 69.6, 70.1, 0.9),
  sfx("sfx-stone-2", "stonePlace", 71.0, 71.5, 0.9),
  sfx("sfx-stone-3", "stonePlace", 72.4, 72.9, 0.9),
  sfx("sfx-phone-tap", "phoneTap", 83.4, 84.2, 0.7),
  sfx("sfx-wrap", "clothWrap", 97.0, 101.5, 0.8),
  // Act 2 — workshop + basement
  sfx("amb-shop", "shopTone", T.workshop[0], T.workshop[1], 0.8, true, "amb"),
  sfx("sfx-cnc", "cncCut", 110.8, 122.5, 0.9),
  sfx("sfx-chip-brush", "chipBrush", 122.8, 125.0, 0.8),
  sfx("amb-basement", "basementTone", T.bench[0], T.testfire[1], 0.75, true, "amb"),
  sfx("sfx-pull-1", "bulletPull", 128.0, 128.7, 0.9),
  sfx("sfx-pull-2", "bulletPull", 130.4, 131.1, 0.9),
  sfx("sfx-pull-3", "bulletPull", 132.8, 133.5, 0.9),
  sfx("sfx-pull-4", "bulletPull", 135.2, 135.9, 0.9),
  sfx("sfx-glue-1", "glueDot", 129.2, 129.7, 0.7),
  sfx("sfx-glue-2", "glueDot", 131.6, 132.1, 0.7),
  sfx("sfx-glue-3", "glueDot", 134.0, 134.5, 0.7),
  sfx("sfx-glue-4", "glueDot", 136.4, 136.9, 0.7),
  sfx("sfx-magload", "magLoad", 141.2, 142.0, 0.9),
  sfx("sfx-rack", "slideRack", 142.6, 143.5, 0.95),
  sfx("sfx-test-1", "gunshotRoom", TEST_FIRE_TIMES[0]!, TEST_FIRE_TIMES[0]! + 2.4, 1.0),
  sfx("sfx-test-2", "gunshotRoom", TEST_FIRE_TIMES[1]!, TEST_FIRE_TIMES[1]! + 2.4, 1.0),
  sfx("sfx-test-3", "gunshotRoom", TEST_FIRE_TIMES[2]!, TEST_FIRE_TIMES[2]! + 2.4, 1.0),
  sfx("sfx-test-4", "gunshotRoom", TEST_FIRE_TIMES[3]!, TEST_FIRE_TIMES[3]! + 3.4, 1.0),
  sfx("sfx-unwrap", "clothWrap", 148.0, 150.5, 0.75),
  // Act 3 — space
  sfx("amb-drone-space", "droneSpace", T.reveal[0], T.impact[1], 0.5, true, "music"),
  sfx("amb-breath", "suitBreath", T.reveal[0] + 6, DURATION, 0.8, true, "suit"),
  sfx("amb-suit", "suitHum", T.reveal[0] + 6, DURATION, 0.7, true, "suit"),
  sfx("sfx-scope-up", "suitClick", 181.0, 181.6, 0.8),
  sfx("sfx-airlock", "airlockCycle", 197.2, 199.4, 0.9),
  sfx("sfx-squelch-0", "radioSquelch", 196.6, 197.1, 0.8),
  sfx("sfx-squelch-1", "radioSquelch", 213.6, 214.1, 0.8),
  sfx("amb-radio", "radioChatter", T.exodus[0] + 2, T.impact[1], 0.55, true, "radio"),
  // Act 4 — procedure, volley, impacts
  sfx("sfx-glove-off", "gloveOff", PREP.gloveOff, PREP.gloveOff + 1.2, 0.85),
  sfx("sfx-pistol-out", "suitClick", PREP.pistolOut, PREP.pistolOut + 0.6, 0.9),
  sfx("sfx-scope-mount", "magnetClunk", PREP.scopeMount, PREP.scopeMount + 0.5, 0.95),
  sfx("sfx-mag-in-0", "magLoadSuit", PREP.magIn, PREP.magIn + 0.7, 0.9),
  sfx("amb-heart", "heartbeat", 241.0, 267.0, 0.75, true, "suit"),
  ...FIRE_TIMES.map((t, i) => sfx(`sfx-vshot-${String(i + 1).padStart(2, "0")}`, "vacShot", t, t + 0.34, 1.0)),
  sfx("sfx-magswap-1", "magLoadSuit", MAG_SWAP_TIMES[0]!, MAG_SWAP_TIMES[0]! + 0.8, 0.9),
  sfx("sfx-magswap-2", "magLoadSuit", MAG_SWAP_TIMES[1]!, MAG_SWAP_TIMES[1]! + 0.8, 0.9),
  sfx("sfx-squelch-2", "radioSquelch", 264.6, 265.1, 0.9),
  sfx("sfx-squelch-3", "radioSquelch", 268.0, 268.5, 0.9),
  sfx("sfx-squelch-4", "radioSquelch", 272.2, 272.7, 0.9),
  sfx("sfx-radio-panic", "radioPanic", 264.6, 278.0, 0.7, false, "radio"),
  // Act 5 — departure + ending
  sfx("sfx-burn-away", "thrusterLong", 293.5, 300.0, 0.85),
  sfx("amb-drone-end", "droneEnd", T.leave[0], DURATION, 0.55, true, "music"),
];

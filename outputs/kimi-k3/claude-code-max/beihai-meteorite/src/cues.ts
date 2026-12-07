import type { SoundCue, VoiceCue } from "@agentbench/cinematic-player";

/** Hard cap from the brief: the whole film, titles included, stays under 360 s. */
export const DURATION = 350;

/** Absolute shot windows (seconds). Overlaps are intentional transitions only. */
export const SHOT_TIMES = {
  opening: { start: 0, end: 16 },
  collector: { start: 16, end: 62 },
  shop: { start: 62, end: 96 },
  basement: { start: 96, end: 132 },
  orbit: { start: 132, end: 162 },
  photo: { start: 162, end: 198 },
  prep: { start: 198, end: 230 },
  shots: { start: 230, end: 276 },
  impact: { start: 276, end: 318 },
  coda: { start: 318, end: 350 },
} as const;

/**
 * The single speech manifest. Every displayed subtitle is rendered from these
 * entries in the fixed 【speaker】text form; voices are dubbed later by id.
 */
export const voiceCues: VoiceCue[] = [
  { id: "v01", kind: "narration", speaker: "旁白", text: "危机纪元，第三年。太空电梯建成，可控核聚变突破——失败主义的阴云，第一次被压了下去。", delivery: "沉稳、纪录片式，语速慢", start: 2.5, end: 9.0 },
  { id: "v02", kind: "narration", speaker: "旁白", text: "太空军启动「增援未来」计划。章北海，首批特遣队指挥官。进入冬眠之前，他还有一件必须亲手完成的事。", delivery: "沉稳，尾句压低，留悬念", start: 9.5, end: 15.5 },
  { id: "v03", kind: "dialogue", speaker: "收藏者", text: "您是军人吧。现在的军人，已经不太像军人了——但您，我一眼就能看出来。", delivery: "热情、爽朗，带着端茶时的随意", start: 17.5, end: 22.5 },
  { id: "v04", kind: "dialogue", speaker: "章北海", text: "您也曾经是军人。", delivery: "平静、笃定，几乎不是疑问", start: 23.0, end: 25.5 },
  { id: "v05", kind: "dialogue", speaker: "收藏者", text: "好眼力。大半辈子在总参测绘局。后来随考察队穿越南极，在雪底下找陨石——从此就迷上了。", delivery: "欣慰地笑起来，陷入回忆", start: 26.0, end: 32.0 },
  { id: "v06", kind: "dialogue", speaker: "章北海", text: "地球本就是星际物质汇聚成的。脚下的石头是陨石，这茶杯里盛的，也是陨石。您这些东西，不稀罕。", delivery: "带一点笑意的从容，举杯示意", start: 34.0, end: 40.5 },
  { id: "v07", kind: "dialogue", speaker: "收藏者", text: "呵呵……你很精明，已经在砍价了。可我还是信自个儿的感觉。", delivery: "被逗乐，指着对方，毫不上当", start: 41.0, end: 45.5 },
  { id: "v08", kind: "dialogue", speaker: "收藏者", text: "铁陨石。比重大，好加工，车床上没问题。这样的成色，三块，十八万。", delivery: "转入生意口吻，为要价做铺垫", start: 47.0, end: 52.0 },
  { id: "v09", kind: "dialogue", speaker: "章北海", text: "给个账号。我现在就付款。", delivery: "毫无迟疑，打断式的干脆", start: 52.5, end: 55.0 },
  { id: "v10", kind: "dialogue", speaker: "收藏者", text: "……其实，我是准备你还价的。", delivery: "愣住后的尴尬苦笑，声音渐低", start: 55.3, end: 57.8 },
  { id: "v11", kind: "dialogue", speaker: "章北海", text: "不。就这个价——就算表示，我对要送的人的尊重。", delivery: "平静而意味深长，「尊重」二字放慢", start: 58.0, end: 61.5 },
  { id: "v12", kind: "narration", speaker: "旁白", text: "三块铁陨石，在数控机床上被切成三十六根铅笔粗细的小圆柱。碎屑，他一粒不剩地收走；刀具，也拆了下来。", delivery: "冷、克制，报 facts 般的精确", start: 64.0, end: 72.5 },
  { id: "v13", kind: "narration", speaker: "旁白", text: "三十六发七点六二毫米子弹。弹头，换成了来自尘世之外的石头。", delivery: "极低、极稳，近乎耳语", start: 98.0, end: 104.5 },
  { id: "v14", kind: "narration", speaker: "旁白", text: "三个月后。距黄河空间站五公里。航天系统的最高会议，正在站内举行。", delivery: "回到纪录片口吻，空旷感", start: 133.0, end: 140.0 },
  { id: "v15", kind: "monologue", speaker: "章北海", text: "四周只有空间。同地球、太阳和银河系一样，悬浮在宇宙中——只是，存在着。", delivery: "内心独白，极轻，近乎无意识", start: 144.0, end: 151.0 },
  { id: "v16", kind: "monologue", speaker: "章北海", text: "父亲的在天之灵……大概，也是这种感觉。", delivery: "独白，停顿长，尾音几乎消失", start: 152.5, end: 159.5 },
  { id: "v17", kind: "radio", speaker: "摄影师（无线电）", text: "各位领导，面罩调成透明，看镜头——前排，再靠拢一点。", delivery: "公共频道无线电，带失真与热情", start: 176.0, end: 182.5 },
  { id: "v18", kind: "monologue", speaker: "章北海", text: "是他们，开启了太空时代的黎明。也正是那段经历，禁锢了他们的思想。", delivery: "独白，敬重与冷酷并存", start: 207.0, end: 214.0 },
  { id: "v19", kind: "monologue", speaker: "章北海", text: "要得到能在恒星间航行的飞船——必须，消灭他们。", delivery: "独白，冷静到残酷，句尾无波澜", start: 215.5, end: 222.0 },
  { id: "v20", kind: "dialogue", speaker: "合影者", text: "陨石雨！", delivery: "真空中无声——只有惊叫的口型", start: 289.0, end: 292.5 },
  { id: "v21", kind: "monologue", speaker: "章北海", text: "我做了，自己能做的。", delivery: "独白，疲惫而平静", start: 320.0, end: 326.0 },
  { id: "v22", kind: "monologue", speaker: "章北海", text: "在父亲从冥冥中投下的目光里——我可以，安心了。", delivery: "独白，极慢，最后一个词落地", start: 327.0, end: 337.0 },
  { id: "v23", kind: "narration", speaker: "旁白", text: "三十颗陨石弹头——没有一粒，留下加工的痕迹。", delivery: "耳语般收束，余味冰冷", start: 340.0, end: 347.0 },
];

/** Firing schedule: 10 rounds per target, two magazine swaps between strings. */
export const FIRE_TIMES: number[] = [
  ...Array.from({ length: 10 }, (_, i) => 232.0 + i * 0.55),
  ...Array.from({ length: 10 }, (_, i) => 238.3 + i * 0.55),
  ...Array.from({ length: 10 }, (_, i) => 244.8 + i * 0.55),
];
export const MAG_SWAP_TIMES = [237.6, 244.1];

export const soundCues: SoundCue[] = [
  { id: "s-drone", kind: "sound", sound: "drone", group: "amb", gain: 0.5, sustain: true, start: 0, end: 9 },
  { id: "s-city", kind: "sound", sound: "city", group: "amb", gain: 0.35, sustain: true, start: 0, end: 16 },
  { id: "s-room", kind: "sound", sound: "room", group: "amb", gain: 0.3, sustain: true, start: 16, end: 62 },
  { id: "s-clink", kind: "sound", sound: "clink", group: "foly", gain: 0.55, start: 19.4, end: 19.9 },
  { id: "s-safe", kind: "sound", sound: "safe", group: "foly", gain: 0.5, start: 46.8, end: 47.7 },
  { id: "s-phone", kind: "sound", sound: "phone", group: "foly", gain: 0.5, start: 53.2, end: 54.0 },
  { id: "s-cnc", kind: "sound", sound: "cnc", group: "sfx", gain: 0.5, sustain: true, start: 66, end: 91 },
  { id: "s-spark1", kind: "sound", sound: "spark", group: "sfx", gain: 0.5, start: 70.5, end: 71.1 },
  { id: "s-spark2", kind: "sound", sound: "spark", group: "sfx", gain: 0.45, start: 76.2, end: 76.8 },
  { id: "s-spark3", kind: "sound", sound: "spark", group: "sfx", gain: 0.5, start: 82.8, end: 83.4 },
  { id: "s-spark4", kind: "sound", sound: "spark", group: "sfx", gain: 0.45, start: 88.4, end: 89.0 },
  { id: "s-clank", kind: "sound", sound: "clank", group: "foly", gain: 0.6, start: 92.5, end: 93.3 },
  { id: "s-door", kind: "sound", sound: "door", group: "foly", gain: 0.45, start: 94.5, end: 95.3 },
  { id: "s-base", kind: "sound", sound: "basement", group: "amb", gain: 0.28, sustain: true, start: 96, end: 132 },
  { id: "s-click1", kind: "sound", sound: "click", group: "foly", gain: 0.5, start: 100.5, end: 100.8 },
  { id: "s-click2", kind: "sound", sound: "click", group: "foly", gain: 0.5, start: 103.5, end: 103.8 },
  { id: "s-click3", kind: "sound", sound: "click", group: "foly", gain: 0.5, start: 106.5, end: 106.8 },
  { id: "s-click4", kind: "sound", sound: "click", group: "foly", gain: 0.5, start: 109.5, end: 109.8 },
  { id: "s-click5", kind: "sound", sound: "click", group: "foly", gain: 0.5, start: 112.5, end: 112.8 },
  { id: "s-click6", kind: "sound", sound: "click", group: "foly", gain: 0.5, start: 115.5, end: 115.8 },
  { id: "s-gun1", kind: "sound", sound: "gunroom", group: "sfx", gain: 0.9, start: 118.2, end: 118.9 },
  { id: "s-gun2", kind: "sound", sound: "gunroom", group: "sfx", gain: 0.9, start: 119.7, end: 120.4 },
  { id: "s-gun3", kind: "sound", sound: "gunroom", group: "sfx", gain: 0.9, start: 121.2, end: 121.9 },
  { id: "s-gun4", kind: "sound", sound: "gunroom", group: "sfx", gain: 0.9, start: 122.7, end: 123.4 },
  { id: "s-ring", kind: "sound", sound: "ring", group: "amb", gain: 0.22, sustain: true, start: 123.4, end: 127.5 },
  { id: "s-scrape", kind: "sound", sound: "scrape", group: "foly", gain: 0.5, start: 128.0, end: 130.0 },
  { id: "s-riser", kind: "sound", sound: "riser", group: "sfx", gain: 0.55, sustain: true, start: 130.5, end: 134.5 },
  { id: "s-breath", kind: "sound", sound: "breath", group: "amb", gain: 0.42, sustain: true, start: 132, end: 350 },
  { id: "s-radio1", kind: "sound", sound: "squelch", group: "sfx", gain: 0.45, start: 175.7, end: 176.2 },
  { id: "s-radio2", kind: "sound", sound: "squelch", group: "sfx", gain: 0.4, start: 182.6, end: 183.1 },
  { id: "s-cloth", kind: "sound", sound: "cloth", group: "foly", gain: 0.5, start: 199.5, end: 200.3 },
  { id: "s-zip", kind: "sound", sound: "zip", group: "foly", gain: 0.5, start: 205.0, end: 205.8 },
  { id: "s-metal", kind: "sound", sound: "metal", group: "foly", gain: 0.6, start: 209.5, end: 210.4 },
  { id: "s-mag1", kind: "sound", sound: "mag", group: "foly", gain: 0.55, start: 237.6, end: 238.3 },
  { id: "s-mag2", kind: "sound", sound: "mag", group: "foly", gain: 0.55, start: 244.1, end: 244.8 },
  ...FIRE_TIMES.map((t, i) => ({
    id: `s-fire${i}`, kind: "sound" as const, sound: "shotsuit", group: "sfx", gain: 0.5, start: t, end: t + 0.35,
  })),
  { id: "s-heart", kind: "sound", sound: "heart", group: "amb", gain: 0.38, sustain: true, start: 250, end: 276 },
  { id: "s-motor", kind: "sound", sound: "motor", group: "sfx", gain: 0.45, sustain: true, start: 322, end: 350 },
];

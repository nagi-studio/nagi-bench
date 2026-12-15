import type { SoundCue } from "@agentbench/cinematic-player";
import { FIRE_SCHEDULE, RELOAD_STARTS } from "../timeline";

/**
 * 全部程序化声音事件清单（Web Audio API 运行时合成，无任何音频文件）。
 * 每个 sound 名称都在 src/audio 中注册了对应的合成器工厂。
 */
export const soundCues: SoundCue[] = [];
let serial = 0;

function add(
  sound: string,
  start: number,
  end: number,
  gain: number,
  group: "music" | "amb" | "sfx" | "foley" | "space" | "radio",
  opts: { sustain?: boolean; id?: string } = {},
): void {
  serial++;
  const id = opts.id ?? `so-${String(serial).padStart(3, "0")}-${sound}`;
  const cue: SoundCue = {
    id,
    kind: "sound",
    sound,
    group,
    gain,
    sustain: opts.sustain ?? false,
    start: Number(start.toFixed(3)),
    end: Number(end.toFixed(3)),
  };
  soundCues.push(cue);
}

/* ————————————————————— score (original, procedural) ————————————————————— */
add("score-cosmos", 0, 8, 0.9, "music", { sustain: true });
add("score-warm", 16, 98, 0.62, "music", { sustain: true });
add("score-dawn", 98, 150, 0.72, "music", { sustain: true });
add("score-craft", 150, 202, 0.55, "music", { sustain: true });
add("score-basement", 202, 232, 0.6, "music", { sustain: true });
add("score-orbit", 232, 324, 0.68, "music", { sustain: true });
add("score-impact-swell", 313.0, 321.5, 0.62, "music");
add("score-coda", 324, 338, 0.82, "music", { sustain: true });
add("score-credits", 338, 348, 0.8, "music", { sustain: true });

/* ————————————————————— ambiences ————————————————————— */
add("amb-hutong", 8, 16, 0.85, "amb", { sustain: true });
add("amb-collector", 16, 98, 0.78, "amb", { sustain: true });
add("amb-briefing", 122, 140, 0.7, "amb", { sustain: true });
add("amb-hall", 140, 150, 0.65, "amb", { sustain: true });
add("amb-workshop", 150, 178, 0.72, "amb", { sustain: true });
add("amb-basement", 178, 232, 0.78, "amb", { sustain: true });
add("amb-suit-hum", 232, 338, 0.72, "amb", { sustain: true });
add("amb-suit-breath", 232, 324, 0.62, "amb", { sustain: true });
add("amb-suit-calm", 324, 338, 0.6, "amb", { sustain: true });

/* ————————————————————— opening / act I ————————————————————— */
add("meteor-whoosh", 1.2, 4.6, 0.55, "sfx");
add("steps-snow", 9.1, 13.1, 0.5, "foley");
add("wind-gust", 11.3, 14.1, 0.35, "sfx");
add("door-creak", 16.45, 17.95, 0.5, "foley");
add("chair-creak", 18.65, 19.45, 0.42, "foley");
add("pour", 28.15, 30.15, 0.42, "foley");
add("ceramic-clink", 30.22, 30.68, 0.4, "foley");
add("ceramic-clink", 39.55, 40.0, 0.32, "foley");
add("footsteps-wood", 42.15, 51.5, 0.34, "foley");
add("cabinet-slide", 43.05, 44.05, 0.4, "foley");
add("micro-adjust", 52.55, 53.45, 0.36, "foley");
add("cloth-rustle", 57.15, 57.85, 0.26, "foley");
add("cabinet-slide", 66.25, 67.25, 0.44, "foley");
add("meteor-set", 76.0, 76.9, 0.6, "foley");
add("meteor-set", 77.25, 78.15, 0.58, "foley");
add("meteor-set", 78.5, 79.4, 0.62, "foley");
add("phone-beep", 89.5, 90.1, 0.52, "foley");
add("pouch-slide", 95.85, 96.55, 0.4, "foley");
add("transition-boom", 98.0, 99.85, 0.55, "sfx");

/* ————————————————————— act II ————————————————————— */
add("elevator-cable", 98.2, 111.8, 0.42, "amb");
add("chime-soft", 101.6, 104.2, 0.35, "sfx");
add("welding", 112.6, 113.5, 0.36, "sfx");
add("welding", 114.5, 115.15, 0.38, "sfx");
add("welding", 116.7, 117.85, 0.4, "sfx");
add("welding", 119.1, 119.75, 0.34, "sfx");
add("holo-on", 122.25, 123.25, 0.45, "sfx");
add("boot-march", 140.8, 148.8, 0.42, "foley");
add("radio-beep", 141.0, 141.45, 0.34, "foley");
add("footsteps-hall", 143.8, 149.1, 0.3, "foley");

/* ————————————————————— act III-A: workshop ————————————————————— */
add("door-metal", 150.2, 151.1, 0.45, "foley");
add("cnc-start", 152.0, 154.8, 0.6, "sfx");
add("servo", 153.35, 154.0, 0.35, "sfx");
add("cnc-cut", 154.8, 160.2, 0.62, "sfx");
add("servo", 160.35, 161.0, 0.35, "sfx");
add("cnc-cut", 161.0, 166.8, 0.62, "sfx");
add("servo", 166.88, 167.44, 0.35, "sfx");
add("cnc-cut", 167.44, 172.9, 0.6, "sfx");
add("cnc-stop", 173.0, 175.4, 0.55, "sfx");
add("chips", 174.6, 176.0, 0.5, "foley");
add("metal-clack", 176.2, 176.78, 0.55, "foley");
add("door-metal", 176.95, 177.75, 0.38, "foley");

/* ————————————————————— act III-B: basement ————————————————————— */
add("steps-stairs", 178.2, 180.45, 0.52, "foley");
add("door-metal", 180.4, 181.08, 0.35, "foley");
add("bullet-work", 181.3, 182.4, 0.55, "foley");
add("bullet-work", 183.3, 184.4, 0.55, "foley");
add("bullet-work", 185.5, 186.6, 0.55, "foley");
add("bullet-work", 187.7, 188.8, 0.55, "foley");
add("bullet-work", 190.2, 191.3, 0.55, "foley");
add("bullet-work", 192.4, 193.5, 0.55, "foley");
add("bullet-work", 194.7, 195.8, 0.55, "foley");
add("bullet-work", 197.0, 198.1, 0.55, "foley");
add("mag-load", 199.6, 200.38, 0.55, "foley");
add("slide-rack", 200.82, 201.55, 0.55, "foley");
add("mag-load", 203.55, 204.35, 0.5, "foley");
add("slide-rack", 204.75, 205.5, 0.55, "foley");
add("cloth-rustle", 206.35, 207.15, 0.3, "foley");
add("gunshot-basement", 210.6, 212.45, 0.9, "sfx");
add("gunshot-basement", 212.5, 214.35, 0.9, "sfx");
add("gunshot-basement", 214.4, 216.25, 0.9, "sfx");
add("gunshot-basement", 216.3, 218.4, 0.9, "sfx");
add("ear-ring", 216.5, 220.4, 0.36, "sfx");
add("smoke-settle", 217.6, 220.4, 0.35, "sfx");
add("cloth-rustle", 222.0, 223.8, 0.5, "foley");
add("knife-slice", 224.3, 225.7, 0.48, "foley");
add("fragments-clink", 226.8, 228.2, 0.52, "foley");
add("bullet-work", 229.0, 230.2, 0.4, "foley");
add("switch", 231.0, 231.4, 0.5, "foley");
add("door-metal", 231.35, 232.05, 0.36, "foley");

/* ————————————————————— act IV: inside the suit only ————————————————————— */
add("thruster-internal", 232.0, 234.8, 0.55, "space");
add("radio-chatter", 236.0, 237.7, 0.22, "radio");
add("radio-chatter", 242.0, 243.4, 0.16, "radio");
add("gear-click", 253.8, 254.8, 0.35, "space");
add("radio-chatter", 258.0, 259.2, 0.2, "radio");
add("thruster-ghost", 259.0, 261.4, 0.16, "space");
add("thruster-ghost", 261.6, 264.2, 0.15, "space");
add("thruster-ghost", 264.4, 266.4, 0.14, "space");
add("lock-beep", 279.9, 280.25, 0.4, "space");
add("lock-beep", 280.35, 280.7, 0.4, "space");
add("lock-beep", 280.8, 281.15, 0.4, "space");
add("glove-unseal", 283.0, 283.9, 0.55, "space");
add("velcro-soft", 284.15, 284.6, 0.25, "space");
add("weapon-draw", 285.2, 286.05, 0.45, "space");
add("scope-magnet", 287.5, 288.0, 0.5, "space");
add("suit-rustle", 289.9, 291.1, 0.28, "space");

/* thirty trigger pulls, thirty soft suit-conducted thumps — vacuum has no gunshot */
for (const ev of FIRE_SCHEDULE) {
  add("suit-shot", ev.time, ev.time + 0.26, 0.62, "space", { id: `so-shot-${String(ev.round + 1).padStart(2, "0")}` });
}
add("mag-swap", RELOAD_STARTS[0] - 0.04, RELOAD_STARTS[0] + 0.6, 0.42, "space");
add("mag-swap", RELOAD_STARTS[1] - 0.04, RELOAD_STARTS[1] + 0.6, 0.42, "space");

/* the ten second fall */
add("heartbeat", 303.0, 313.0, 0.66, "space");
add("breath-hold", 303.0, 313.0, 0.44, "space");

/* impacts: seen and felt, never heard through vacuum */
add("impact-thud", 313.12, 313.6, 0.5, "space");
add("impact-thud", 313.42, 313.9, 0.48, "space");
add("impact-thud", 313.72, 314.2, 0.5, "space");
add("impact-thud", 314.02, 314.5, 0.44, "space");
add("impact-thud", 314.3, 314.8, 0.46, "space");
add("radio-alarm", 313.8, 319.6, 0.32, "radio");
add("radio-static", 314.0, 315.9, 0.3, "radio");
add("radio-static", 316.15, 319.35, 0.3, "radio");
add("thruster-ghost", 315.3, 318.0, 0.2, "space");
add("thruster-ghost", 318.1, 320.8, 0.22, "space");
add("thruster-ghost", 320.9, 323.6, 0.2, "space");
add("thruster-ghost", 321.0, 323.8, 0.18, "space");
add("radio-beep", 323.2, 323.75, 0.3, "radio");
add("ice-chimes", 324.4, 331.2, 0.5, "music");
add("thruster-internal", 331.2, 334.2, 0.42, "space");

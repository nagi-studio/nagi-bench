import type { SoundCue } from "@agentbench/cinematic-player";
import * as B from "./beats";
import { voiceCues } from "./voice";

const cues: SoundCue[] = [];
let n = 0;

/** One entry in the sound plan. `sustain` beds survive pause and seek. */
function s(sound: string, start: number, end: number, gain = 1, payload: Record<string, unknown> = {}, o: { group?: string; sustain?: boolean } = {}): void {
  cues.push({ id: `s${String(++n).padStart(3, "0")}-${sound}`, kind: "sound", sound, start, end, gain, payload, group: o.group ?? "sfx", sustain: o.sustain ?? false });
}
const bed = (sound: string, start: number, end: number, gain = 1, payload: Record<string, unknown> = {}, group = "ambience") => s(sound, start, end, gain, payload, { group, sustain: true });
const music = (sound: string, start: number, end: number, payload: Record<string, unknown>, gain = 1) => s(sound, start, end, gain, payload, { group: "score", sustain: sound !== "bells" });
const every = (from: number, to: number, step: number, base: number) => {
  const out: number[] = [];
  for (let t = from; t < to; t += step) out.push(+(t - base).toFixed(3));
  return out;
};

// I — void, then breath ---------------------------------------------------------
music("drone", 0, 31, { level: 0.24, note: 26, attack: 2.5, release: 2.5 });
music("bells", 4.5, 13, { level: 0.11, notes: [[0.1, 62], [0.55, 69], [1.0, 72], [1.45, 67, 0.9]], decay: 6 });
music("pad", 13.2, 31, { level: 0.075, notes: [50, 57, 60, 65], attack: 4, release: 2.5 });
bed("breath", 13.4, 31, 0.9, { level: 0.2, cycle: 4.8 });

// II — the only room with a clock in it --------------------------------------------
bed("lane", 30.9, 38.2, 0.85);
s("steps", 31, 36.5, 0.8, { times: every(31.3, 36.2, 0.61, 31), level: 0.4, body: 130, grit: 2600, room: "house" });
bed("wireless", 32.0, 40.4, 0.7, { click: true });
s("door", 38.0, 39.3, 0.6);
s("steps", 38.4, 41.3, 0.8, { times: every(38.6, 41.0, 0.53, 38.4), level: 0.5, body: 110, grit: 900, room: "house" });
s("cloth", 41.2, 42.2, 0.5);
bed("house", 37.8, 116, 1.9, { tick: 0.13 });
s("clink", 46.9, 47.5, 0.35);
s("pour", 47.2, 49.7, 1.3);
s("clink", 50.2, 50.8, 0.3);
music("bells", 52.4, 62, { level: 0.055, notes: [[0.1, 74], [1.7, 81], [3.3, 84, 0.8], [5.0, 79, 0.8]], decay: 5 });
s("clink", 62.9, 63.5, 0.4);
s("clink", 67.4, 68.0, 0.55);
music("drone", 73.6, 86, { level: 0.12, note: 26, attack: 4, release: 3 });
s("cloth", 84.0, 85.2, 0.5);
B.STONES_DOWN.forEach((t, i) => s("stonedown", t, t + 1.4, 0.95, { pitch: [1, 0.86, 1.12][i]! }));
music("pad", 98.4, 116, { level: 0.085, notes: [46, 53, 57, 62], attack: 3, release: 3.5, dark: 300, bright: 700 });
s("clink", 105.8, 106.4, 0.4);
s("steps", 109.6, 113.6, 0.75, { times: every(109.8, 113.2, 0.53, 109.6), level: 0.42, body: 110, grit: 900, room: "house" });
s("door", 111.0, B.DOOR_SHUT + 0.2, 0.6);
music("bells", 114.8, 121, { level: 0.09, notes: [[0, 38], [0.02, 50, 0.4]], decay: 6 });

// III — watching ----------------------------------------------------------------------
music("drone", 116, 136.1, { level: 0.24, note: 26, attack: 2, release: 0.15 });
music("pad", 117, 136.05, { level: 0.07, notes: [50, 57, 58, 64], attack: 7, release: 0.12, dark: 260, bright: 1000 });
bed("breath", 116.4, 136, 0.9, { level: 0.2, cycle: 4.5 });
s("handling", 119.5, 120, 0.5, { taps: [[0.05, 170, 0.5]], level: 0.5 });

// IV — manufacture -----------------------------------------------------------------------
s("breaker", 136.0, 136.8, 0.9);
bed("hall", 136, 168, 0.8);
bed("spindle", 138.3, 152.8, 1.2, { up: 2.0 }, "sfx");
bed("cutting", 141.8, 146.6, 1.25, { level: 0.5 }, "sfx");
bed("cutting", 146.6, 150.2, 1.25, { level: 0.36 }, "sfx");
bed("cutting", 151.0, 152.4, 1.25, { level: 0.42 }, "sfx");
music("pulse", 140.0, 165.2, { level: 0.24, step: 0.4 });
s("pieces", B.TRAY_START, B.TRAY_END + 1.2, 0.95, { times: Array.from({ length: 36 }, (_, i) => +(B.pieceTime(i) - B.TRAY_START).toFixed(3)) });
s("sweep", 160.8, 164.8, 0.6, { strokes: [[0, 1.6, 0.5], [2.1, 3.6, 0.42]] });
s("steps", 165.1, 168, 0.8, { times: every(165.2, 167.8, 0.53, 165.1), level: 0.4, body: 120, grit: 2000, room: "hall" });
s("breaker", B.LIGHTS_OUT, B.LIGHTS_OUT + 1.1, 1.0);

bed("cellar", 168, 208, 0.9);
s("pliers", 169.0, 171.6, 0.8, { pop: B.PULL - 169.0 });
s("gravel", 171.9, 172.4, 0.3, { grains: 5, seed: 2 });
s("seat", B.SEAT - 0.05, B.SEAT + 0.6, 0.85);
music("drone", 172, 190.4, { level: 0.22, note: 25, attack: 8, release: 0.1 });
music("bells", 176.2, 183, { level: 0.05, notes: [[0, 73], [2.2, 74], [4.2, 68]], decay: 4 });
s("action", 183.9, 184.9, 0.8, { taps: [[0, 1500, 0.4], [B.CLIP_IN - 183.9, 2100, 0.9]] });
s("action", 185.7, 186.8, 0.9, { taps: [[0, 1700, 0.7], [B.RACK + 0.1 - 185.7, 2400, 1.0]] });
B.TEST_SHOTS.forEach((t, i) => {
  s("gunshot", t, t + (i === 3 ? 3.4 : 2.6), 1.0);
  s("thump", t + 0.012, t + 0.3, 0.5);
});
s("tone", 190.7, 200.2, 1, { level: 0.03, freq: 4120, attack: 0.25 });
s("cloth", 197.3, 198.3, 0.7);
s("wet", 198.2, 199.6, 0.55);
s("gravel", B.CRUMBLE, 203, 0.75, { grains: 70, seed: 5, level: 0.42 });
s("gravel", 205.7, 207.7, 0.6, { grains: 110, seed: 9, level: 0.4, shape: 0.9 });

// V — alibi ---------------------------------------------------------------------------------
bed("vent", 208, 219, 0.9);
s("latch", B.UNIT_SET, B.UNIT_SET + 0.4, 0.7);
bed("locator", 208.2, 219, 0.9, { level: 0.08 });
music("pad", 208.4, 222, { level: 0.07, notes: [46, 53, 57, 60], attack: 3, release: 3, dark: 300, bright: 640 });

// VI — the photograph --------------------------------------------------------------------------
music("drone", 218.6, 264.5, { level: 0.2, note: 26, attack: 3, release: 5 });
bed("breath", 219.4, 244.2, 0.8, { level: 0.17, cycle: 4.6 });
music("pad", 232.8, 249.6, { level: 0.085, notes: [53, 57, 60, 65], attack: 4, release: 2.5, dark: 420, bright: 1100 });
music("bells", 244.3, 253.5, { level: 0.05, notes: [[0.1, 65], [1.3, 69], [2.5, 72], [5.0, 62, 1.2]], decay: 5 });
bed("breath", 244.2, 264, 0.95, { level: 0.2, cycle: 4.2 });
s("handling", 248.7, 250.4, 0.8, { cut: 1100, taps: [[0.05, 420, 0.35], [0.22, 440, 0.35], [0.4, 410, 0.4], [0.6, 430, 0.4], [B.GLOVE_OFF - 248.7, 230, 0.9]], level: 0.7 });
s("frost", 250.0, 253, 0.8);
s("handling", B.GUN_OUT, 254.4, 0.8, { taps: [[0, 160, 0.7], [0.16, 220, 0.4]], level: 0.7 });
s("magnet", B.SCOPE_SNAP, B.SCOPE_SNAP + 0.9, 0.85);
s("radiooff", B.RADIO_OFF, B.RADIO_OFF + 0.3, 0.9);
music("pad", 256, 270, { level: 0.06, notes: [38, 45, 50, 51], attack: 8, release: 0.3, dark: 260, bright: 700 });
bed("breath", 264, 270, 1.0, { level: 0.22, cycle: 3.6, hold: [4.6, 6] });
bed("heart", 264, 288, 0.9, { from: 60, to: 74, level: 0.4 }, "sfx");
s("conducted", 270, 273.2, 0.95, { times: B.CLIP_1.map((t) => +(t - 270).toFixed(3)), level: 0.85 });
s("handling", 273.2, 275.2, 0.9, { taps: [[B.RELOAD_1[0] - 273.2, 210, 0.6], [B.RELOAD_1[1] - 273.2, 240, 0.9], [1.75, 280, 0.7]], level: 0.8 });
// the wide shot is outside every suit: there is nothing to hear but the memory of it
s("conducted", 275.5, 278.4, 0.3, { times: B.CLIP_2.map((t) => +(t - 275.5).toFixed(3)), level: 0.5 });
s("handling", 278.7, 280.8, 0.9, { taps: [[B.RELOAD_2[0] - 278.7, 210, 0.6], [B.RELOAD_2[1] - 278.7, 240, 0.9], [1.75, 280, 0.7]], level: 0.8 });
s("conducted", 280.9, 286, 0.95, { times: B.CLIP_3.map((t) => +(t - 280.9).toFixed(3)), level: 0.85 });
bed("breath", 280.8, 286.2, 0.9, { level: 0.16, cycle: 3.4 });
s("ticks", B.FLIGHT_START, B.IMPACT - 0.2, 0.75, { level: 0.42, swell: 2.0 }, { group: "sfx", sustain: true });
bed("heart", 288, B.IMPACT, 1.0, { from: 74, to: 108, level: 0.35, swell: 1.9 }, "sfx");
music("drone", 288, B.IMPACT, { level: 0.3, note: 26, attack: 9.6, release: 0.05 });
music("pad", 289, B.IMPACT, { level: 0.075, notes: [50, 51, 57, 62], attack: 8.6, release: 0.05, dark: 300, bright: 1500 });
s("shutter", B.IMPACT, B.IMPACT + 0.5, 0.8);
s("decompress", B.IMPACT + 0.06, 299.6, 0.75);
// 299.6: cut to vacuum. Nothing crosses it.
s("tone", 300.4, 313, 1, { level: 0.014, freq: 3320, attack: 3 });
bed("breath", 303.2, 313.2, 0.75, { level: 0.13, cycle: 4.9 });
music("bells", 306.2, 316, { level: 0.04, notes: [[0.2, 86], [1.9, 81, 0.8], [3.4, 84, 0.7], [5.3, 79, 0.7]], decay: 6 });

// VII — where they go -----------------------------------------------------------------------------
music("drone", 316.5, 332.2, { level: 0.24, note: 26, attack: 5, release: 1.4 });
bed("breath", 317.8, 332, 0.9, { level: 0.19, cycle: 4.9 });
music("pad", 321, 334, { level: 0.09, notes: [50, 57, 62, 64], attack: 4, release: 3.5, dark: 300, bright: 820 });
s("handling", 323.4, 324.6, 0.7, { taps: [[0.3, 170, 0.5]], level: 0.6 });
bed("thruster", B.BURN, 332, 0.6, {}, "sfx");
bed("house", 331.8, 346, 1.9, { tick: 0.16 });
bed("wireless", 332.2, 341.6, 0.8);
s("clink", 335.0, 335.5, 0.2);
s("cloth", 338.2, 340.4, 0.35);
music("pad", 338.6, 347, { level: 0.06, notes: [46, 50, 53, 57], attack: 4, release: 2.5, dark: 260, bright: 560 });
s("breaker", B.LAMP_OFF, B.LAMP_OFF + 0.6, 0.5, { room: "house", level: 0.7 });
music("drone", 345.8, 356, { level: 0.22, note: 26, attack: 2, release: 3 });
music("bells", 347.6, 356, { level: 0.09, notes: [[0.2, 62], [1.5, 69], [2.8, 72], [4.4, 67], [6.0, 62, 1.1]], decay: 6 });

// Radio carriers follow the voice manifest, so retiming a line retimes its channel.
for (const v of voiceCues) {
  if (v.kind === "radio" && v.start < 296) s("carrier", Math.max(0, v.start - 0.12), v.end + 0.12, 0.8, { level: 0.045 }, { sustain: true });
  else if (v.kind === "radio") s("carrier", v.start - 0.12, B.IMPACT, 0.8, { level: 0.045 }, { sustain: true });
}

export const soundCues: SoundCue[] = cues;

import type { SoundCue } from "@agentbench/cinematic-player";
import { SHOTS_FIRED, TEST_SHOTS } from "../shots";
import { voiceCues } from "../voice";

/** Equal-tempered pitch from a MIDI number. */
const m = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

export const soundCues: SoundCue[] = [];
let serial = 0;
function cue(sound: string, start: number, end: number, gain: number, payload?: Record<string, unknown>, o: { sustain?: boolean; group?: string } = {}): void {
  soundCues.push({ id: `snd-${String(++serial).padStart(3, "0")}-${sound}`, kind: "sound", sound, start, end, gain, sustain: o.sustain ?? false, group: o.group ?? "sfx", payload });
}
const bed = (sound: string, start: number, end: number, gain: number, payload?: Record<string, unknown>) => cue(sound, start, end, gain * 0.5, payload, { sustain: true, group: "ambience" });
/** Score sits well under the lines and leaves the cellar gunshot as the loudest event. */
const MUSIC: Record<string, number> = { pad: 0.42, pluck: 0.9, bell: 0.8, pulse: 0.55, wire: 0.6 };
const music = (sound: string, start: number, end: number, gain: number, payload: Record<string, unknown>) => cue(sound, start, end, gain * MUSIC[sound]!, payload, { sustain: true, group: "music" });
/** Times given on the film clock, stored relative to the cue. */
const rel = (start: number, ts: readonly number[]) => ({ at: ts.map((t) => t - start) });

/* I. 0 – 77: stone, house, tea */
music("pad", 0.2, 11.4, 0.5, { chords: [[0, [m(26), m(38), m(45)]]], cut: 420, xf: 3 });
music("bell", 1.4, 11.4, 0.3, { notes: [[0.4, m(62), 0.5], [2.6, m(69), 0.4], [4.4, m(65), 0.42], [6.6, m(64), 0.36]] });
cue("switch", 11, 11.4, 0.8);
cue("flicker", 11, 12.4, 0.6);
bed("houseTone", 11, 77, 0.8);
cue("steps", 11.6, 15, 0.55, rel(11.6, [11.9, 12.5, 13.1, 13.7, 14.2]));
music("pluck", 18, 34, 0.34, { notes: [[0.2, m(50), 0.6], [1.0, m(57), 0.45], [1.9, m(60), 0.4], [3.4, m(62), 0.42], [5.0, m(57), 0.36], [7.0, m(53), 0.5], [8.0, m(60), 0.36], [10.0, m(55), 0.4], [11.2, m(62), 0.34]] });
cue("stoneDown", 33, 34, 0.9);
cue("cloth", 36.5, 37.2, 0.4);
cue("stoneDown", 41, 42.6, 0.5, { at: [0.15, 0.55, 0.95] });
music("pluck", 50.8, 70, 0.32, { notes: [[0.4, m(50), 0.6], [2.4, m(58), 0.4], [4.6, m(57), 0.42], [7.4, m(53), 0.5], [9.4, m(55), 0.36], [11.6, m(45), 0.6], [13.6, m(52), 0.36], [16.2, m(50), 0.5]] });
cue("porcelain", 67.2, 68, 0.4, { at: [0.1] });
cue("porcelain", 71.4, 72.2, 0.5, { at: [0.1, 0.17] });

/* 77 – 107: orbit */
music("pad", 72.5, 107, 0.62, { chords: [[0, [m(38), m(45), m(52)]], [9.5, [m(34), m(46), m(53), m(57)]], [19, [m(38), m(45), m(52), m(64)]], [28, [m(33), m(45), m(52)]]], cut: 820, xf: 3.4 });
cue("chime", 77.5, 78.6, 0.55);
cue("carrier", 78.4, 86.4, 0.7);
bed("suitFan", 87, 95.4, 0.8);
cue("breath", 86.6, 95.4, 0.7, { cycles: [[0.6, 0.9], [5.0, 0.8]] });
bed("cabinTone", 95.4, 101, 0.9);
cue("locator", 95.4, 101, 0.6, { at: [0.25, 5.1] });
cue("carrier", 96.0, 100.6, 0.35);
bed("suitFan", 101, 107, 0.8);
cue("breath", 101, 107, 0.85, { cycles: [[0.2, 1], [3.6, 1]] });

/* 107 – 142: workshop, built on the 0.7 s cycle of the parting blade */
bed("shopTone", 107, 141.8, 0.9);
cue("steps", 107.3, 109.6, 0.4, { ...rel(107.3, [107.5, 108.1, 108.7]), room: "hall" });
cue("servo", 109.8, 111.2, 0.8, { at: [0], dur: 0.9 });
cue("switch", 110.7, 111.2, 0.7);
bed("spindle", 112.3, 123.1, 0.55, { f: 172 });
bed("cutting", 114.2, 118.5, 0.5);
bed("cutting", 118.4, 122.9, 0.24);
bed("spindle", 122.7, 129, 0.42, { f: 228 });
music("pulse", 112.5, 135.6, 0.5, { every: 0.7, f: 41 });
cue("parting", 123, 128.9, 0.55, { at: Array.from({ length: 8 }, (_, i) => i * 0.7 + 0.27) });
music("pad", 118, 142, 0.34, { chords: [[0, [m(26), m(38), m(41)]], [10.6, [m(25), m(37), m(44)]]], cut: 460, xf: 3 });
cue("setDown", 128.6, 135, 0.6, { at: Array.from({ length: 9 }, (_, i) => i * 0.52 + 0.49) });
cue("sweep", 135, 140, 0.55, { at: [0.3, 1.3, 2.3] });
cue("cloth", 138.8, 139.6, 0.5);
cue("switch", 140.5, 141, 0.9);
cue("powerDown", 140.5, 141.9, 0.6);

/* 142 – 169: the open channel */
music("pad", 142, 169.4, 0.6, { chords: [[0, [m(38), m(50), m(57)]], [9.5, [m(41), m(48), m(57), m(60)]], [16.5, [m(34), m(46), m(53)]], [21.5, [m(33), m(45), m(49)]]], cut: 760, xf: 3 });
cue("carrier", 143.4, 151.6, 0.7);
cue("carrier", 152.4, 157.9, 0.6);
bed("suitFan", 151.8, 169, 0.8);
cue("breath", 151.8, 169, 0.6, { cycles: [[0.4, 0.8], [6.4, 0.9], [13.2, 0.7]] });

/* 169 – 214: cellar. No music at all. */
bed("cellarTone", 169, 214.5, 0.9);
cue("pliers", 175.5, 181, 0.9);
cue("graft", 181, 187.5, 0.8);
cue("magazine", 187.5, 191, 0.9, { at: [0.55, 1.98] });
cue("slide", 190.2, 191.4, 0.9);
cue("cloth", 192.1, 193, 0.4);
cue("gunshot", 195.4, 199.4, 1.05, rel(195.4, TEST_SHOTS));
bed("tinnitus", 195.9, 211, 0.8);
cue("flesh", 202.7, 205.4, 0.6, { at: [0.3, 1.5] });
cue("gravel", 205.7, 209, 0.7, { at: [0.1, 1.5] });
cue("cloth", 210.8, 212, 0.55, { at: [0.05, 0.6] });

/* 214 – 263: the portrait assembles */
cue("relay", 216.9, 217.3, 0.6);
cue("hatch", 217.8, 221.6, 0.42);
music("pad", 215, 242.4, 0.5, { chords: [[0, [m(38), m(45), m(54)]], [9.5, [m(43), m(50), m(59)]], [18, [m(38), m(50), m(57), m(66)]]], cut: 900, xf: 3.2 });
music("pluck", 229, 242, 0.26, { notes: [[0.2, m(62), 0.5], [1.6, m(66), 0.4], [3.0, m(69), 0.42], [5.8, m(67), 0.4], [7.2, m(66), 0.36], [9.4, m(62), 0.44], [11.2, m(57), 0.4]] });
cue("carrier", 221.8, 226.3, 0.6);
cue("carrier", 229.0, 242.0, 0.55);
bed("suitFan", 242, 263.2, 0.9);
cue("breath", 242, 257, 1, { cycles: [[0.1, 1], [4.0, 1.05], [7.6, 1.1], [11.1, 1.1]] });
cue("ratchet", 242.4, 244.6, 0.9);
cue("muffledClick", 249.6, 250.2, 1, { at: [0], lp: 760 });
music("pad", 243, 263.4, 0.46, { chords: [[0, [m(26), m(38)]], [9, [m(26), m(38), m(39)]], [15, [m(26), m(38), m(39), m(45)]]], cut: 420, xf: 3 });
cue("carrier", 257.2, 261.7, 0.4);
cue("heart", 252.4, 275.4, 0.75, { at: Array.from({ length: 22 }, (_, i) => i * 1.03 + 0.2) });
cue("breath", 257.2, 263.4, 0.8, { cycles: [[0.4, 1]] });

/* 263 – 284: thirty rounds, ten seconds. The guns are felt, never heard. */
const near = (a: number, b: number) => SHOTS_FIRED.filter((t) => t >= a && t < b);
cue("muffledGun", 263.2, 266.6, 0.7, rel(263.2, near(263.2, 266.6)));
cue("muffledClick", 266.6, 268, 0.9, { at: [0.12, 1.0], lp: 560 });
cue("carrier", 267.8, 275.0, 0.55);
cue("muffledGun", 271.4, 275.2, 0.7, rel(271.4, near(271.4, 275.2)));
bed("suitFan", 263.2, 268, 0.6);
bed("suitFan", 271.4, 275.2, 0.6);
music("wire", 274.6, 284.2, 0.42, { f: m(74), to: m(75) });
cue("carrier", 279.4, 284.2, 0.45);

/* 284 – 300: silence, and then only the radio */
cue("overload", 289.7, 292.8, 0.42);
cue("vent", 289.9, 296, 0.34);
cue("radioAlarm", 291.2, 298.86, 0.32);
cue("overload", 292.8, 298.85, 0.26);
cue("radioOff", 298.8, 299.1, 0.9);

/* 300 – 346: afterwards */
bed("suitFan", 300.4, 319, 0.7);
cue("breath", 300.4, 312, 0.75, { cycles: [[0.2, 0.8], [7.2, 0.9]] });
music("pad", 301, 322, 0.62, { chords: [[0, [m(38), m(45), m(53)]], [6, [m(34), m(46), m(50), m(58)]], [11.5, [m(41), m(48), m(57)]], [16, [m(38), m(45), m(52)]]], cut: 820, xf: 3 });
cue("thruster", 310.9, 318.8, 0.24);
bed("houseTone", 319, 339.4, 0.8);
bed("oldRadio", 319.4, 331.6, 0.7);
music("pluck", 331.2, 339, 0.3, { notes: [[0.4, m(50), 0.5], [2.0, m(57), 0.4], [5.0, m(53), 0.4]] });
cue("steps", 331.4, 333, 0.35, { at: [0.1, 0.8] });
cue("switch", 338.8, 339.3, 0.9);
music("pad", 338.9, 345.9, 0.5, { chords: [[0, [m(26), m(38), m(45)]]], cut: 420, xf: 2 });
music("bell", 339.6, 345.9, 0.3, { notes: [[0.2, m(62), 0.5], [2.0, m(69), 0.4], [3.6, m(65), 0.36]] });

// Duck nothing: lines sit in gaps by design. Guard that design here in development.
if (import.meta.env.DEV) for (const v of voiceCues) for (const s of TEST_SHOTS) if (s > v.start - 0.2 && s < v.end) console.warn("line under gunshot", v.id);

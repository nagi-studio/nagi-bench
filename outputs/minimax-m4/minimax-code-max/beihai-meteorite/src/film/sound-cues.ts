import type { SoundCue } from "@agentbench/cinematic-player";
import type { Mark } from "../stage/acting";
import { Z_MARKS as ALLEY } from "./seq-alley";
import { FIRE_T, T_GLUE, T_MAG, T_PLUCK, Z_MARKS as CELLAR } from "./seq-cellar";
import { C_MARKS, Z_MARKS as ROOM } from "./seq-room";
import { Z_MARKS as SHOP } from "./seq-shop";
import { stepTimes } from "./steps";
import { DURATION, EV, SHOT_TIMES } from "./timing";

/**
 * Every sound effect, ambience and musical bed, placed on the film clock.
 * All of them are synthesised at runtime with the Web Audio API (see audio/sounds.ts);
 * there are no audio files in this project.
 *
 * Timing is read from the same marks, event times and walk cycles the picture uses, so
 * a footfall lands on the foot and a shot rings on the flash.
 *
 * In vacuum nothing is heard from outside the suit. The orbit scenes use only breath,
 * the suit's own machinery and radio, and what reaches the body through the glove.
 */

/**
 * Mix level of every sound, set from offline measurements of the synthesised output
 * (peak and RMS per sound, against the level each one is meant to sit at).
 */
const MIX: Record<string, number> = {
  // air
  "roomTone:alley": 0.113,
  "roomTone:alleyNight": 0.119,
  "roomTone:room": 0.135,
  "roomTone:shop": 0.124,
  "roomTone:cellar": 0.123,
  radio: 0.318,
  fan: 0.324,
  sprinkle: 0.123,
  // feet and doors
  "step:stone": 0.179,
  "step:wood": 0.178,
  "step:concrete": 0.224,
  "door:wood": 0.277,
  "door:steel": 0.193,
  "door:steelOpen": 0.294,
  creak: 0.205,
  // hands
  tick: 0.093,
  dab: 0.074,
  press: 0.137,
  mag: 0.142,
  rack: 0.164,
  clank: 0.089,
  ping: 0.035,
  tap: 0.095,
  clink: 0.048,
  stone: 0.141,
  tin: 0.079,
  grit: 0.183,
  cut: 0.114,
  brush: 0.162,
  cloth: 0.17,
  safe: 0.127,
  relay: 0.187,
  pour: 0.387,
  chime: 0.06,
  // machines
  spindle: 0.27,
  spinDown: 0.27,
  // the four shots
  gunshot: 0.34,
  ring: 0.018,
  // the suit
  spaceShot: 0.11,
  breath: 0.38,
  comm: 0.102,
  beep: 0.068,
  glove: 0.111,
  snap: 0.096,
  reload: 0.158,
  thrust: 0.097,
  // music and the body
  drone: 0.05,
  "pad:title": 0.112,
  "pad:warm": 0.079,
  "pad:end": 0.104,
  heartbeat: 0.12,
  whoomp: 0.063,
  // the lane
  bell: 0.045,
  sparrow: 0.043,
};

type Payload = Record<string, unknown>;
interface Options {
  /** Which entry of MIX applies; defaults to the sound's name. */
  key?: string;
  gain?: number;
  group?: string;
  payload?: Payload;
}

const AMB = "amb";
const SFX = "sfx";
const MUSIC = "music";

const cues: SoundCue[] = [];
const add = (sound: string, start: number, end: number, o: Options = {}): void => {
  cues.push({
    id: `sfx-${String(cues.length + 1).padStart(3, "0")}`,
    kind: "sound",
    sound,
    start: Math.round(start * 1000) / 1000,
    end: Math.min(DURATION, Math.round(end * 1000) / 1000),
    group: o.group ?? SFX,
    gain: (MIX[o.key ?? sound] ?? 1) * (o.gain ?? 1),
    // every cue can pick up part-way through, so pause and seek never drop a sound
    sustain: true,
    payload: o.payload,
  });
};

/** One footfall for every step the walk cycle takes between two film times. */
const feet = (marks: Mark[], from: number, to: number, surface: "stone" | "wood" | "concrete", gain = 1): void => {
  const tail = surface === "concrete" ? 1.2 : 0.8;
  for (const t of stepTimes(marks, from, to)) add("step", t, t + tail, { key: `step:${surface}`, gain, payload: { surface } });
};

// --- 冷开场：轨道上的一天 ------------------------------------------------------
add("breath", 1.6, EV.coldShot, { payload: { period: 4.4 } });
add("drone", 1.6, 24.6, { group: MUSIC });
add("spaceShot", EV.coldShot, EV.coldShot + 0.9);
// he holds his breath; the title comes up on a chord
add("pad", 19.6, 24.6, { key: "pad:title", group: MUSIC, payload: { chord: "title", attack: 1.2, release: 1.8 } });

// --- 胡同 ----------------------------------------------------------------------
add("roomTone", 24.6, 55.0, { key: "roomTone:alley", group: AMB, payload: { kind: "alley" } });
add("radio", 25.6, 34.6, { group: AMB });
feet(ALLEY, 24.9, 55.0, "stone");
add("bell", 29.4, 30.9);
for (const t of [31.6, 38.4, 47.8]) add("sparrow", t, t + 1.0);
// the fan's strokes are read off the animation: sin(5.2 t), one stroke every π / 5.2 s
add("fan", 35.6, 46.0, { group: AMB, payload: { phase: (0.5 + 35.6 / (Math.PI / 5.2)) % 1 } });
add("sprinkle", 35.6, 46.0, { group: AMB });
add("creak", 51.2, 53.3, { payload: { dur: 1.8 } });
add("door", 54.7, 56.2, { key: "door:wood", payload: { kind: "wood" } });

// --- 收藏者的家 ----------------------------------------------------------------
add("roomTone", 55.0, 133.0, { key: "roomTone:room", group: AMB, payload: { kind: "room" } });
feet(ROOM, 55.2, 60.2, "wood");
feet(C_MARKS, 57.6, 60.4, "wood", 0.9);
feet(C_MARKS, 77.5, 80.6, "wood", 0.9);
feet(ROOM, 77.6, 81.4, "wood");
add("pour", 62.1, 64.6, { payload: { dur: 2.0 } });
add("clink", 65.0, 65.8);
add("safe", 81.2, 83.9);
add("clink", 101.48, 102.3);
for (const t of [109.8, 110.2, 110.6]) add("stone", t, t + 0.6);
add("cloth", 121.2, 121.9, { payload: { dur: 0.6 } });
add("chime", 123.7, 124.9);

// --- 离开：黄昏的胡同 ----------------------------------------------------------
add("roomTone", 133.0, 142.0, { key: "roomTone:alleyNight", group: AMB, payload: { kind: "alley", night: true } });
add("pad", 133.0, 142.0, { key: "pad:warm", group: MUSIC, payload: { chord: "warm", attack: 2.0, release: 2.5 } });
feet(ALLEY, 132.9, 142.0, "stone");
add("creak", 132.5, 134.0, { payload: { dur: 1.4 } });
add("door", 136.7, 138.2, { key: "door:wood", payload: { kind: "wood" } });

// --- 车间 ----------------------------------------------------------------------
add("roomTone", 142.0, 170.0, { key: "roomTone:shop", group: AMB, payload: { kind: "shop" } });
feet(SHOP, 142.2, 147.6, "concrete");
add("relay", 147.8, 148.4);
add("spindle", 147.8, 159.6, { payload: { motor: 10.6 } });
add("spinDown", 158.4, 160.8);
for (const t of [159.3, 160.5, 161.6, 162.7]) add("ping", t, t + 0.5);
add("clank", 163.75, 164.4);
add("brush", 166.05, 166.6);
add("brush", 166.67, 167.2);
add("clank", 167.88, 168.5);
add("relay", 168.5, 169.1);

// --- 地下室 --------------------------------------------------------------------
add("roomTone", 170.0, 222.0, { key: "roomTone:cellar", group: AMB, payload: { kind: "cellar" } });
feet(CELLAR, 170.9, 176.4, "concrete");
add("door", 174.15, 176.6, { key: "door:steel", payload: { kind: "steel" } });
// thirty-six tips off, thirty-six meteorite tips on
for (let i = 0; i < 36; i++) add("tick", T_PLUCK(i), T_PLUCK(i) + 0.25);
add("clank", 181.7, 182.9, { gain: 0.6, payload: { room: "cellar" } });
for (let i = 0; i < 36; i++) add("dab", T_GLUE(i), T_GLUE(i) + 0.25);
add("tap", 186.5, 186.9);
for (let k = 0; k < 4; k++) add("press", T_MAG(k), T_MAG(k) + 0.3);
add("mag", 190.33, 190.8);
add("rack", 190.8, 191.5);
for (const t of FIRE_T) add("gunshot", t, t + 2.3);
add("ring", 195.7, 200.6, { group: MUSIC });
feet(CELLAR, 196.4, 198.9, "concrete");
add("cloth", 200.5, 201.6, { payload: { dur: 0.9 } });
add("cut", 202.6, 203.3);
add("cut", 203.5, 204.2);
add("clank", 204.95, 206.15, { gain: 0.4, payload: { room: "cellar" } });
add("grit", 205.4, 206.6);
add("tin", 214.1, 214.7);
feet(CELLAR, 215.3, 221.6, "concrete");
add("door", 220.3, 222.0, { key: "door:steelOpen", payload: { kind: "steel", open: true } });

// --- 冬眠与跃迁 ----------------------------------------------------------------
add("drone", 222.0, 236.4, { group: MUSIC, payload: { root: 43.65, attack: 2.5, release: 3.0 } });
for (const t of [223.0, 225.6, 228.6, 232.0, 235.2]) add("heartbeat", t, t + 0.9, { group: MUSIC });
add("pad", 230.4, 237.0, { key: "pad:warm", group: MUSIC, payload: { chord: "warm", attack: 2.2, release: 3.0 } });

// --- 轨道：等待 ----------------------------------------------------------------
add("drone", 236.0, 332.6, { group: MUSIC, payload: { attack: 3, release: 4 } });
add("breath", 236.0, 289.6, { payload: { period: 4.4 } });
add("comm", 247.0, 251.4);
add("whoomp", EV.sunTouch, EV.sunTouch + 2.7, { group: MUSIC });
add("beep", EV.lampGreen, EV.lampGreen + 0.5);
add("whoomp", EV.hatchOpen, EV.hatchOpen + 2.7, { group: MUSIC });
add("glove", EV.gloveOff, EV.gloveOff + 0.8);
add("cloth", 285.2, 286.0, { payload: { dur: 0.7 } });
add("snap", EV.scopeMounted, EV.scopeMounted + 0.5);

// --- 轨道：射击 ----------------------------------------------------------------
// his breath quickens once the glove is off; it stops while he watches for the word
add("breath", 289.6, 309.6, { payload: { period: 2.7 } });
for (const t of SHOT_TIMES) add("spaceShot", t, t + 0.6);
add("reload", SHOT_TIMES[9]! + 0.03, SHOT_TIMES[9]! + 0.75);
add("reload", SHOT_TIMES[19]! + 0.03, SHOT_TIMES[19]! + 0.75);

// --- 离开 ----------------------------------------------------------------------
add("breath", 313.0, 332.6, { payload: { period: 2.9 } });
add("thrust", EV.thrust, EV.thrust + 14);
add("pad", 332.6, DURATION, { key: "pad:end", group: MUSIC, payload: { chord: "end", attack: 2.0, release: 2.6 } });

export const soundCues: SoundCue[] = cues;

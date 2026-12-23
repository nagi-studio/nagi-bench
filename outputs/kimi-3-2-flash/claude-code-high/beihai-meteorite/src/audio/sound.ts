import type { SoundCue, SoundFactory, WebAudioCueBus } from "@agentbench/cinematic-player";
import { voiceCues } from "../voice";
import { T } from "../timeline";
import {
  addNoiseBurst,
  addPluck,
  addStereoMode,
  bandpassCopy,
  crossfadeLoop,
  getBuffer,
  getImpulse,
  getNoiseBuffer,
  hashString,
  highpass,
  lowpass,
  mulberry32,
  pinkStep,
  schroeder,
  clamp,
} from "./dsp";

type Ctx = Parameters<SoundFactory>[0];

interface Cleanup {
  nodes: AudioNode[];
  sources: AudioScheduledSourceNode[];
  extra?: Array<() => void>;
}

function handleOf(c: Cleanup) {
  return {
    stop() {
      for (const s of c.sources) {
        try { s.stop(); } catch { /* already stopped */ }
      }
      for (const fn of c.extra ?? []) {
        try { fn(); } catch { /* ignore */ }
      }
      for (const n of c.nodes) {
        try { n.disconnect(); } catch { /* ignore */ }
      }
      c.sources.length = 0;
      c.nodes.length = 0;
    },
  };
}

function gainNode(ac: AudioContext, v: number, nodes: AudioNode[]): GainNode {
  const g = ac.createGain();
  g.gain.value = v;
  nodes.push(g);
  return g;
}

function filt(ac: AudioContext, type: BiquadFilterType, freq: number, q: number, nodes: AudioNode[]): BiquadFilterNode {
  const f = ac.createBiquadFilter();
  f.type = type;
  f.frequency.value = clamp(freq, 20, ac.sampleRate * 0.45);
  f.Q.value = q;
  nodes.push(f);
  return f;
}

function panNode(ac: AudioContext, pan: number, nodes: AudioNode[]): AudioNode {
  if (typeof ac.createStereoPanner !== "function") return gainNode(ac, 1, nodes);
  const p = ac.createStereoPanner();
  p.pan.value = clamp(pan, -1, 1);
  nodes.push(p);
  return p;
}

interface PlayOpts {
  when?: number;
  offset?: number;
  loop?: boolean;
  gain?: number;
  dur?: number;
  rate?: number;
  pan?: number;
  lowpass?: number;
  highpass?: number;
}

function playBuf(ac: AudioContext, output: AudioNode, buf: AudioBuffer, o: PlayOpts, nodes: AudioNode[], sources: AudioScheduledSourceNode[]): AudioBufferSourceNode {
  const now = ac.currentTime + (o.when ?? 0);
  const src = ac.createBufferSource();
  src.buffer = buf;
  src.loop = Boolean(o.loop);
  if (o.rate !== undefined) src.playbackRate.value = o.rate;
  let tail: AudioNode = src;
  if (o.highpass !== undefined) {
    const f = filt(ac, "highpass", o.highpass, 0.7, nodes);
    tail.connect(f);
    tail = f;
  }
  if (o.lowpass !== undefined) {
    const f = filt(ac, "lowpass", o.lowpass, 0.7, nodes);
    tail.connect(f);
    tail = f;
  }
  const g = gainNode(ac, o.gain ?? 1, nodes);
  tail.connect(g);
  const p = panNode(ac, o.pan ?? 0, nodes);
  g.connect(p);
  p.connect(output);
  nodes.push(src);
  sources.push(src);
  const offset = o.offset ?? 0;
  src.start(now, Math.max(0, offset));
  if (!o.loop && o.dur !== undefined) {
    src.stop(now + Math.max(0.02, o.dur));
  }
  return src;
}

function noiseSrc(ac: AudioContext, color: "white" | "pink" | "brown", seedOffset: number, nodes: AudioNode[], sources: AudioScheduledSourceNode[]): AudioBufferSourceNode {
  const src = ac.createBufferSource();
  src.buffer = getNoiseBuffer(ac, color);
  src.loop = true;
  nodes.push(src);
  sources.push(src);
  void seedOffset;
  return src;
}

function startNoiseLoop(
  ac: AudioContext,
  output: AudioNode,
  color: "white" | "pink" | "brown",
  filterType: BiquadFilterType,
  cutoff: number,
  q: number,
  gainVal: number,
  nodes: AudioNode[],
  sources: AudioScheduledSourceNode[],
  fadeSec = 0.6,
): { filter: BiquadFilterNode; gain: GainNode } {
  const src = noiseSrc(ac, color, 0, nodes, sources);
  const f = filt(ac, filterType, cutoff, q, nodes);
  const g = gainNode(ac, 0, nodes);
  src.connect(f).connect(g).connect(output);
  const now = ac.currentTime;
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(gainVal, now + fadeSec);
  const dur = 8.0;
  src.start(now, ((Math.random() * dur) % dur));
  return { filter: f, gain: g };
}

function tone(
  ac: AudioContext,
  output: AudioNode,
  type: OscillatorType,
  freq: number,
  gainVal: number,
  attack: number,
  dur: number,
  nodes: AudioNode[],
  sources: AudioScheduledSourceNode[],
  freqEnd?: number,
  lfoRate?: number,
  lfoDepth?: number,
): OscillatorNode {
  const now = ac.currentTime;
  const osc = ac.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (freqEnd !== undefined) osc.frequency.exponentialRampToValueAtTime(Math.max(1, freqEnd), now + Math.max(0.01, dur));
  const g = gainNode(ac, 0, nodes);
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(gainVal, now + attack);
  const releaseAt = now + Math.max(attack + 0.02, dur - 0.15);
  g.gain.setValueAtTime(gainVal, releaseAt);
  g.gain.setTargetAtTime(0, releaseAt, 0.045);
  osc.connect(g).connect(output);
  if (lfoRate !== undefined && lfoDepth !== undefined) {
    const lfo = ac.createOscillator();
    lfo.frequency.value = lfoRate;
    const lg = gainNode(ac, lfoDepth, nodes);
    lfo.connect(lg).connect(g.gain);
    lfo.start(now);
    lfo.stop(now + dur + 0.3);
    sources.push(lfo);
    nodes.push(lfo);
  }
  osc.start(now);
  osc.stop(now + dur + 0.4);
  sources.push(osc);
  nodes.push(osc);
  return osc;
}

// ---------- Sound cue construction ----------

export const soundCues: SoundCue[] = [];
let sid = 1;

function addS(
  sound: string,
  start: number,
  dur: number,
  opts: Partial<Pick<SoundCue, "group" | "gain" | "sustain" | "payload">> = {},
): void {
  const end = Math.min(DURATION_SAFE, start + Math.max(0.05, dur));
  if (end <= start) return;
  soundCues.push({
    id: `s-${String(sid++).padStart(4, "0")}`,
    kind: "sound",
    sound,
    group: opts.group ?? "sfx",
    gain: opts.gain ?? 1,
    sustain: opts.sustain ?? false,
    start: +start.toFixed(4),
    end: +end.toFixed(4),
    ...(opts.payload !== undefined ? { payload: opts.payload } : {}),
  });
}

const DURATION_SAFE = 352;

// Ambience beds
addS("amb_office", 10, 28.8, { group: "amb", gain: 0.55, sustain: true });
addS("amb_hutong_out", 38.8, 5.2, { group: "amb", gain: 0.85, sustain: true });
addS("amb_hutong", 44, 94, { group: "amb", gain: 0.62, sustain: true });
addS("amb_workshop", 138, 22.5, { group: "amb", gain: 0.6, sustain: true });
addS("amb_basement", 160.5, 28.5, { group: "amb", gain: 0.8, sustain: true });

// Hutong exterior & door
for (const t of [39.0, 39.55, 40.1, 40.65, 41.2]) addS("step_stone", t, 0.35, { gain: 0.6 });
addS("knock", 42.4, 0.4, { gain: 0.85, payload: { v: 0 } });
addS("knock", 42.72, 0.4, { gain: 0.85, payload: { v: 1 } });
addS("door_creak", 43.1, 1.4, { gain: 0.7 });

// Collector room foley
for (const t of [44.3, 44.85, 45.4]) addS("step_wood", t, 0.4, { gain: 0.5 });
addS("cloth", 46.1, 0.7, { gain: 0.5 });
addS("tea_pour", 47.55, 1.7, { gain: 0.65 });
addS("cup_clink", 49.4, 0.6, { gain: 0.55, payload: { f: 0 } });
addS("cup_clink", 49.95, 0.6, { gain: 0.4, payload: { f: 1 } });
addS("cloth", 56.5, 0.8, { gain: 0.45 });
addS("stone_tap", 62.0, 0.5, { gain: 0.6 });
addS("stone_tap", 65.5, 0.5, { gain: 0.4 });
addS("cup_pick", 69.5, 0.5, { gain: 0.5 });
addS("cup_clink", 75.9, 0.6, { gain: 0.35, payload: { f: 1 } });
addS("cloth", 76.9, 1.4, { gain: 0.55 });
for (const t of [83.4, 83.85]) addS("step_wood", t, 0.4, { gain: 0.5 });
addS("safe_dial", 84.0, 0.8, { gain: 0.65 });
addS("safe_open", 84.8, 1.5, { gain: 0.85 });
addS("microscope", 87.6, 0.7, { gain: 0.5 });
addS("microscope", 91.7, 0.7, { gain: 0.45 });
addS("step_wood", 105.35, 0.4, { gain: 0.45 });
addS("cabinet_open", 105.45, 0.9, { gain: 0.6 });
addS("stone_tap", 106.4, 0.5, { gain: 0.75, payload: { f: 0 } });
addS("stone_tap", 108.0, 0.5, { gain: 0.75, payload: { f: 1 } });
for (const t of [110.15, 110.42, 110.68]) addS("stone_tap", t, 0.5, { gain: 0.7 });
addS("stone_tap", 113.0, 0.4, { gain: 0.35 });
addS("cloth", 116.7, 0.5, { gain: 0.45 });
addS("phone_taps", 117.25, 1.1, { gain: 0.5 });
addS("cloth", 135.2, 2.2, { gain: 0.7 });

// Briefing office foley
addS("paper", 10.4, 0.8, { gain: 0.45 });
addS("holo_click", 14.6, 0.5, { gain: 0.45 });
addS("holo_click", 33.8, 0.5, { gain: 0.4 });

// CNC workshop
addS("cnc_start", 138.6, 3.4, { gain: 0.7 });
addS("cnc_idle", 139.5, 1.3, { gain: 0.5, sustain: true });
addS("cnc_idle", 145.2, 1.4, { gain: 0.5, sustain: true });
addS("cnc_idle", 149.3, 1.0, { gain: 0.5, sustain: true });
const roughCuts = [
  [140.6, 4.5], [146.4, 3.2],
];
const sliceCuts = [
  [150.2, 1.5], [152.4, 1.5], [154.2, 1.5], [156.0, 1.5],
];
for (const [s, d] of roughCuts) {
  addS("cnc_cut", s, d, { gain: 0.55, sustain: true, payload: { mode: "rough" } });
  addS("chip_tings", s, d, { gain: 0.5, sustain: true });
}
for (const [s, d] of sliceCuts) {
  addS("cnc_cut", s, d, { gain: 0.45, sustain: true, payload: { mode: "slice" } });
  addS("chip_tings", s, d, { gain: 0.45, sustain: true });
}
addS("cnc_stop", 157.6, 2.2, { gain: 0.65 });
addS("chip_handful", 158.0, 1.4, { gain: 0.6 });
addS("cnc_unclamp", 159.2, 1.2, { gain: 0.7 });
addS("wrench", 159.55, 1.0, { gain: 0.6 });

// Basement assembly foley
for (const t of T.pulls) addS("pliers", t, 0.6, { gain: 0.7 });
for (const t of T.glues) addS("glue", t, 0.5, { gain: 0.6 });
for (let i = 0; i < 10; i++) addS("rounds_set", 170.3 + i * 0.13, 0.3, { gain: 0.45 });
addS("mag_load", T.magLoadTest, 1.3, { gain: 0.7 });
addS("mag_in", T.magInTest, 0.4, { gain: 0.75, payload: { wet: 0.2 } });
addS("slide_rack", T.slideTest, 0.55, { gain: 0.85, payload: { wet: 0.2 } });
for (let i = 0; i < T.testShots.length; i++) {
  addS("gunshot_basement", T.testShots[i], 2.4, { gain: 0.82, payload: { v: i } });
}
addS("tinnitus", 176.75, 6.0, { group: "sfx", gain: 0.8, sustain: true });
for (const t of [178.6, 179.15, 179.7]) addS("step_stone", t, 0.4, { gain: 0.35 });
addS("cloth", 180.2, 1.0, { gain: 0.65 });
addS("knife_cut", T.knifeCut, 1.8, { gain: 0.75 });
addS("gravel", T.gravel, 1.1, { gain: 0.7 });
addS("rounds_set", 186.4, 0.6, { gain: 0.55 });
addS("rounds_set", 186.75, 0.6, { gain: 0.5 });
addS("switch_off", T.bulbOff, 0.5, { gain: 0.8 });

// Space: suit interior breathing & life support (strictly contiguous sustain windows)
addS("suit_loop", 0, 10, { group: "suit", gain: 0.55, sustain: true });
addS("suit_loop", 189, 70, { group: "suit", gain: 0.72, sustain: true });
addS("suit_loop", 259, 23.5, { group: "suit", gain: 0.86, sustain: true });
addS("suit_loop", 282.5, 29.7, { group: "suit", gain: 1.0, sustain: true });
addS("suit_loop", 312.2, 39.8, { group: "suit", gain: 0.72, sustain: true });

addS("heartbeat", 172.8, 4.3, { group: "suit", gain: 0.5, sustain: true });
addS("heartbeat", 267.5, 25, { group: "suit", gain: 0.55, sustain: true });
addS("heartbeat", 292.5, 20.6, { group: "suit", gain: 0.92, sustain: true });
addS("heartbeat", 313.1, 15.1, { group: "suit", gain: 0.65, sustain: true });

// Radio squelch right before every radio subtitle
for (const c of voiceCues) {
  if (c.kind === "radio") addS("radio_sq", Math.max(0, c.start - 0.28), 0.32, { group: "radio", gain: 0.75 });
}
addS("radio_sq", 325.2, 0.25, { group: "radio", gain: 0.5 });
addS("radio_sq", 326.6, 0.22, { group: "radio", gain: 0.45 });

// Hatch / prep / assembly foley (in-suit or conducted through gloves; vacuum has no air sound)
addS("hud_beep", T.scopeRaiseSpace, 0.3, { group: "suit", gain: 0.45 });
addS("hud_beep", T.scopeZoomClick, 0.3, { group: "suit", gain: 0.5, payload: { f: 1 } });
addS("hud_beep", T.hatchGreen, 0.35, { group: "suit", gain: 0.42, payload: { f: 2 } });
addS("cloth", 259.0, 0.8, { gain: 0.4 });
addS("glove_ring", T.gloveRing, 1.1, { group: "suit", gain: 0.7 });
addS("glove_pop", T.gloveOff, 0.7, { group: "suit", gain: 0.75 });
addS("cloth", 264.4, 0.7, { gain: 0.45 });
addS("mag_in_vac", 265.4, 0.35, { group: "suit", gain: 0.6 });
addS("magnet", T.scopeMount, 0.45, { group: "suit", gain: 0.85 });
addS("hud_beep", 269.8, 0.3, { group: "suit", gain: 0.38, payload: { f: 2 } });

// 30 vacuum shots: only suit-conducted dull thuds, never an external gunshot crack
for (let i = 0; i < T.allSpaceShots.length; i++) {
  const t = T.allSpaceShots[i];
  addS("vac_shot", t, 0.28, { group: "suit", gain: 0.85, payload: { v: i % 5 } });
}
addS("mag_out_vac", T.mag1Out, 0.4, { group: "suit", gain: 0.8 });
addS("mag_in_vac", T.mag2In, 0.4, { group: "suit", gain: 0.85 });
addS("mag_out_vac", T.mag2Out, 0.4, { group: "suit", gain: 0.8 });
addS("mag_in_vac", T.mag3In, 0.4, { group: "suit", gain: 0.85 });

// ZBH own thruster felt inside suit
addS("suit_jet", T.zbhIgnite, 23.5, { group: "suit", gain: 0.9, sustain: true });

// Guqin leitmotif (home / Earth / father) — sparse plucked notes
const guqinNotes: Array<[number, number, number?, number?]> = [
  // time, freq, bendTo, gain
  [44.9, 146.83, 1.0, 0.55],
  [46.5, 220.0, 0.98, 0.45],
  [61.8, 293.66, 1.06, 0.42],
  [63.6, 261.63, 1.0, 0.4],
  [65.4, 220.0, 1.04, 0.42],
  [67.4, 196.0, 1.0, 0.38],
  [69.0, 146.83, 0.97, 0.45],
  [77.5, 261.63, 1.03, 0.4],
  [79.2, 293.66, 1.0, 0.36],
  [88.6, 174.61, 1.05, 0.36],
  [95.0, 220.0, 1.0, 0.32],
  [106.2, 196.0, 1.03, 0.34],
  [111.2, 174.61, 1.0, 0.32],
  [120.3, 146.83, 0.98, 0.42], // single wry note in the awkward silence
  [136.2, 146.83, 1.03, 0.45],
  [241.8, 293.66, 1.04, 0.42], // father motif in space
  [244.0, 220.0, 0.98, 0.4],
  [345.8, 293.66, 1.03, 0.42], // final home cadence
  [347.4, 146.83, 0.99, 0.48],
];
for (const [t, f, bend, g] of guqinNotes) {
  addS("guqin", t, 6.0, { group: "music", gain: g, payload: { freq: f, bend: bend ?? 1 } });
}

// Music pads & drones
function pad(start: number, dur: number, freqs: number[], gain = 0.35): void {
  addS("music_pad", start, dur, { group: "music", gain, sustain: true, payload: { freqs } });
}
pad(0.2, 6.4, [36.71, 73.42, 110.0, 146.83], 0.42); // cold space firefly opening
pad(10.0, 9.5, [73.42, 110.0, 146.83, 174.61], 0.28); // briefing cold Dm
pad(19.0, 16.0, [65.41, 98.0, 130.81, 196.0], 0.25); // open fifths on shipyard holo
pad(61.0, 8.4, [146.83, 220.0], 0.11); // wonder glow at "外星世界"
pad(160.5, 14.0, [36.71, 55.0, 77.78], 0.28); // basement dark dissonant hum
pad(189.0, 12.0, [73.42, 110.0, 164.81, 174.61, 261.63], 0.34); // space Dm9
pad(200.0, 12.0, [58.27, 87.31, 146.83, 174.61, 220.0], 0.34); // Bbmaj7
pad(211.0, 12.0, [87.31, 130.81, 196.0, 220.0, 329.63], 0.32); // Fmaj9
pad(222.0, 12.5, [65.41, 98.0, 146.83, 164.81, 196.0], 0.32); // Cadd9
pad(233.0, 13.0, [73.42, 110.0, 174.61, 220.0, 329.63], 0.38); // father chord into sunset ring
pad(245.5, 12.5, [98.0, 146.83, 220.0, 293.66], 0.2); // group photo awe

addS("music_tense", 269.0, 13.5, { group: "music", gain: 0.4, sustain: true });
addS("music_tense", 292.0, 19.8, { group: "music", gain: 0.52, sustain: true });

pad(313.5, 16.5, [73.42, 110.0, 146.83, 220.0, 293.66], 0.4); // requiem swell Dm add9
pad(329.0, 14.5, [58.27, 87.31, 146.83, 174.61, 220.0], 0.42); // Bb warmth
pad(342.0, 9.2, [73.42, 110.0, 146.83, 220.0, 293.66, 329.63], 0.44); // final resolution, fades before 352

export const soundCuesAll: SoundCue[] = soundCues;

// ---------- Factories ----------

export function registerSoundEffects<C>(audio: WebAudioCueBus<C>): void {
  audio.setGroupGain("sfx", 0.9);
  audio.setGroupGain("amb", 0.6);
  audio.setGroupGain("music", 0.75);
  audio.setGroupGain("suit", 0.85);
  audio.setGroupGain("radio", 0.8);

  // --- Shared ambience loops ---
  const ambHutongLoop = (outdoor: boolean): SoundFactory => ({ audioContext: ac, output, cue, offset }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const dur = 12;
    const buf = getBuffer(ac, outdoor ? "hutong-out" : "hutong-in", dur, (L, R, sr) => {
      const rawL = new Float32Array(L.length + 4096);
      const rawR = new Float32Array(L.length + 4096);
      const rng = mulberry32(404);
      const pL = new Array(7).fill(0);
      const pR = new Array(7).fill(0);
      for (let i = 0; i < rawL.length; i++) {
        rawL[i] = pinkStep(pL, rng() * 2 - 1);
        rawR[i] = pinkStep(pR, rng() * 2 - 1);
      }
      lowpass(rawL, sr, outdoor ? 900 : 420);
      lowpass(rawR, sr, outdoor ? 900 : 420);
      crossfadeLoop(rawL, L, sr, 0.1);
      crossfadeLoop(rawR, R, sr, 0.1);
      const roomAmp = outdoor ? 0.09 : 0.035;
      for (let i = 0; i < L.length; i++) { L[i] *= roomAmp * 4; R[i] *= roomAmp * 4; }
      // Pendulum wall clock tick-tock each second
      for (let s = 0; s < dur; s++) {
        const f = s % 2 === 0 ? 1350 : 1080;
        addStereoMode(L, R, sr, f, s + 0.02, 0.06, outdoor ? 0.012 : 0.045, 0.001, undefined, -0.35);
        addStereoMode(L, R, sr, f * 1.62, s + 0.02, 0.035, outdoor ? 0.006 : 0.02, 0.001, undefined, -0.35);
      }
      // Distant bicycle bell from hutong outside
      for (const bt of [3.2, 3.48, 8.6]) {
        for (const mult of [1, 2.31, 3.87]) {
          addStereoMode(L, R, sr, 2450 * mult, bt, 1.2, (outdoor ? 0.024 : 0.009) / mult, 0.003, undefined, 0.6);
        }
      }
      // Distant cart / traffic rumble swell
      for (let i = 0; i < L.length; i++) {
        const t = i / sr;
        const swell = Math.exp(-Math.pow((t - 9.8) / 1.4, 2)) * 0.06;
        L[i] += L[i] * swell * 2;
        R[i] += R[i] * swell * 3;
      }
      schroeder(L, R, sr, 0.22, 0.7);
    });
    playBuf(ac, output, buf, { loop: true, offset: offset % dur, gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  };
  audio.define("amb_hutong", ambHutongLoop(false));
  audio.define("amb_hutong_out", ambHutongLoop(true));

  audio.define("amb_office", ({ audioContext: ac, output, offset }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "office-amb", 6, (L, R, sr) => {
      const rng = mulberry32(505);
      const pL = new Array(7).fill(0);
      for (let i = 0; i < L.length; i++) {
        const n = pinkStep(pL, rng() * 2 - 1) * 0.06;
        const hum = Math.sin(2 * Math.PI * 120 * i / sr) * 0.004 + Math.sin(2 * Math.PI * 240 * i / sr) * 0.002;
        const shimmer = Math.sin(2 * Math.PI * 528 * i / sr) * (0.0015 + 0.001 * Math.sin(2 * Math.PI * 0.4 * i / sr));
        L[i] = n + hum + shimmer;
        R[i] = n + hum + Math.sin(2 * Math.PI * 530 * i / sr) * 0.0014;
      }
    });
    playBuf(ac, output, buf, { loop: true, offset: offset % 6, gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("amb_workshop", ({ audioContext: ac, output, offset }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "shop-amb", 6, (L, R, sr) => {
      const rng = mulberry32(606);
      const pL = new Array(7).fill(0);
      const pR = new Array(7).fill(0);
      for (let i = 0; i < L.length; i++) {
        const fanL = pinkStep(pL, rng() * 2 - 1) * 0.1;
        const fanR = pinkStep(pR, rng() * 2 - 1) * 0.1;
        const buzz = (Math.sin(2 * Math.PI * 100 * i / sr) + 0.4 * Math.sin(2 * Math.PI * 300 * i / sr)) * 0.006;
        L[i] = fanL + buzz;
        R[i] = fanR + buzz;
      }
      lowpass(L, sr, 650);
      lowpass(R, sr, 650);
    });
    playBuf(ac, output, buf, { loop: true, offset: offset % 6, gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("amb_basement", ({ audioContext: ac, output, offset }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "base-amb", 10, (L, R, sr) => {
      const rng = mulberry32(707);
      let bL = 0;
      let bR = 0;
      for (let i = 0; i < L.length; i++) {
        bL = (bL + 0.02 * (rng() * 2 - 1)) / 1.02;
        bR = (bR + 0.02 * (rng() * 2 - 1)) / 1.02;
        const hum = Math.sin(2 * Math.PI * 50 * i / sr) * 0.01;
        L[i] = bL * 0.55 + hum;
        R[i] = bR * 0.55 + hum;
      }
      // Occasional water drip
      for (const dt of [2.4, 7.9]) {
        addStereoMode(L, R, sr, 920, dt, 0.09, 0.12, 0.001, 1750, 0.35);
        addNoiseBurst(L, R, sr, dt, 0.03, 0.06, 1800, 2, 0.001, 0.35, rng);
      }
      schroeder(L, R, sr, 0.3, 0.76);
    });
    playBuf(ac, output, buf, { loop: true, offset: offset % 10, gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  // --- Mechanical / domestic one-shots ---
  audio.define("knock", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const v = ((cue.payload as { v?: number })?.v ?? 0) * 0.06;
    const buf = getBuffer(ac, `knock${v}`, 0.35, (L, R, sr) => {
      for (let k = 0; k < 2; k++) {
        const st = k * 0.19;
        addNoiseBurst(L, R, sr, st, 0.05, 0.9, 620 + v * 500, 2.4, 0.001);
        addStereoMode(L, R, sr, 210 + v * 100, st, 0.14, 0.55, 0.001, 120);
        addStereoMode(L, R, sr, 440, st, 0.08, 0.25, 0.001);
      }
      schroeder(L, R, sr, 0.25, 0.65);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("door_creak", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "door-creak", 1.4, (L, R, sr) => {
      addNoiseBurst(L, R, sr, 0.0, 0.06, 0.5, 900, 3, 0.002); // latch click
      const rng = mulberry32(31);
      let ph = 0;
      for (let i = 0; i < L.length; i++) {
        const t = i / sr;
        const f = 165 + Math.sin(t * 19) * 22 + t * 28;
        ph += (2 * Math.PI * f) / sr;
        const env = Math.sin(Math.PI * Math.min(1, t / 1.3)) * (0.6 + 0.4 * Math.sin(t * 43));
        const s = (Math.sin(ph) + 0.5 * Math.sin(ph * 2.7)) * 0.035 * env + (rng() * 2 - 1) * 0.012 * env;
        L[i] += s; R[i] += s * 0.9;
      }
      schroeder(L, R, sr, 0.3, 0.7);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  const stepFactory = (wood: boolean): SoundFactory => ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const seed = hashString(cue.id) % 100;
    const buf = getBuffer(ac, `${wood ? "stepw" : "steps"}${seed}`, 0.4, (L, R, sr) => {
      const rng = mulberry32(seed);
      addNoiseBurst(L, R, sr, 0, 0.08, 0.7, wood ? 520 : 1400, 1.8, 0.002, 0, rng);
      addStereoMode(L, R, sr, wood ? 115 : 95, 0, 0.1, 0.45, 0.001, 55);
      if (!wood) addNoiseBurst(L, R, sr, 0.03, 0.09, 0.3, 2600, 1.4, 0.004, 0, rng);
      schroeder(L, R, sr, wood ? 0.2 : 0.35, 0.65);
    });
    playBuf(ac, output, buf, { gain: 1, rate: 0.92 + (seed % 15) * 0.01 }, nodes, sources);
    return handleOf({ nodes, sources });
  };
  audio.define("step_stone", stepFactory(false));
  audio.define("step_wood", stepFactory(true));

  audio.define("cloth", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const dur = Math.min(2.4, cue.end - cue.start);
    const seed = hashString(cue.id) % 999;
    const buf = getBuffer(ac, `cloth${seed}-${Math.round(dur * 10)}`, dur, (L, R, sr) => {
      const rng = mulberry32(seed);
      for (let k = 0; k < 3; k++) {
        addNoiseBurst(L, R, sr, k * (dur / 3.5), dur * 0.42, 0.35, 1500, 0.9, dur * 0.12, (k - 1) * 0.3, rng);
      }
      lowpass(L, sr, 2600);
      lowpass(R, sr, 2600);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("tea_pour", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "tea-pour", 1.8, (L, R, sr) => {
      const rng = mulberry32(88);
      // Noise stream base
      addNoiseBurst(L, R, sr, 0, 1.7, 0.25, 1800, 1.2, 0.12, 0, rng);
      // Bubble resonance pops with rising frequency as cup fills
      for (let i = 0; i < 46; i++) {
        const t = 0.05 + (i / 46) * 1.55 + rng() * 0.02;
        const base = 480 + (t / 1.7) * 820 + rng() * 140;
        addStereoMode(L, R, sr, base, t, 0.035, 0.11, 0.002, base * 1.35, (rng() - 0.5) * 0.4);
      }
      schroeder(L, R, sr, 0.2, 0.6);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("cup_clink", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const f = (cue.payload as { f?: number })?.f === 1 ? 1.12 : 1;
    const buf = getBuffer(ac, `cup-${f}`, 0.6, (L, R, sr) => {
      for (const m of [1, 1.59, 2.14, 2.89]) addStereoMode(L, R, sr, 2180 * f * m, 0, 0.5 / m, 0.22 / m, 0.001);
      addNoiseBurst(L, R, sr, 0, 0.02, 0.25, 3200, 1, 0.0005);
      schroeder(L, R, sr, 0.25, 0.65);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("cup_pick", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "cup-pick", 0.5, (L, R, sr) => {
      addNoiseBurst(L, R, sr, 0, 0.12, 0.35, 900, 1.2, 0.02);
      for (const m of [1, 1.6]) addStereoMode(L, R, sr, 2100 * m, 0.05, 0.3 / m, 0.09 / m, 0.001);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("stone_tap", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const seed = hashString(cue.id) % 50;
    const buf = getBuffer(ac, `stone${seed}`, 0.45, (L, R, sr) => {
      const rng = mulberry32(seed);
      addNoiseBurst(L, R, sr, 0, 0.04, 0.7, 1100, 1.5, 0.001, 0, rng);
      for (const f of [640, 1120, 1980, 2760]) addStereoMode(L, R, sr, f * (0.92 + (seed % 10) * 0.016), 0, 0.12, 0.18, 0.001);
      addStereoMode(L, R, sr, 180, 0, 0.08, 0.35, 0.001, 90);
      schroeder(L, R, sr, 0.22, 0.65);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("safe_dial", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "safe-dial", 0.85, (L, R, sr) => {
      for (let i = 0; i < 16; i++) {
        const t = i * 0.042;
        addNoiseBurst(L, R, sr, t, 0.02, 0.4, 2600, 4, 0.001);
        addStereoMode(L, R, sr, 3200, t, 0.025, 0.1, 0.001);
      }
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("safe_open", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "safe-open", 1.6, (L, R, sr) => {
      const rng = mulberry32(19);
      // Heavy steel bolts retracting
      for (const [t, f] of [[0.02, 140], [0.14, 180], [0.27, 160]]) {
        addNoiseBurst(L, R, sr, t, 0.08, 0.9, 700, 2, 0.001, 0, rng);
        addStereoMode(L, R, sr, f, t, 0.22, 0.6, 0.001, f * 0.6);
        addStereoMode(L, R, sr, 2140, t, 0.25, 0.14, 0.001);
      }
      // Heavy hinge groan + door thud
      let ph = 0;
      for (let i = 0; i < L.length; i++) {
        const t = i / sr;
        if (t < 0.35 || t > 1.2) continue;
        const f = 72 + Math.sin(t * 31) * 11;
        ph += (2 * Math.PI * f) / sr;
        const s = Math.sin(ph) * 0.07 * Math.sin(Math.PI * (t - 0.35) / 0.85);
        L[i] += s; R[i] += s;
      }
      addStereoMode(L, R, sr, 65, 1.18, 0.35, 0.6, 0.002, 38);
      schroeder(L, R, sr, 0.38, 0.74);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("microscope", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "micro-click", 0.7, (L, R, sr) => {
      for (let i = 0; i < 9; i++) {
        addNoiseBurst(L, R, sr, i * 0.055, 0.015, 0.35, 4200, 4, 0.0005);
        addStereoMode(L, R, sr, 5100, i * 0.055, 0.018, 0.08, 0.0005);
      }
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("cabinet_open", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "cabinet-open", 0.9, (L, R, sr) => {
      addNoiseBurst(L, R, sr, 0, 0.03, 0.4, 3200, 3, 0.001);
      addStereoMode(L, R, sr, 2600, 0, 0.2, 0.12, 0.001);
      // glass slide hum
      addStereoMode(L, R, sr, 920, 0.12, 0.55, 0.05, 0.08, 1080);
      addStereoMode(L, R, sr, 1840, 0.12, 0.55, 0.025, 0.08, 2160);
      addNoiseBurst(L, R, sr, 0.66, 0.05, 0.35, 1500, 2, 0.001);
      schroeder(L, R, sr, 0.3, 0.7);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("phone_taps", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "phone-taps", 1.1, (L, R, sr) => {
      for (let i = 0; i < 5; i++) {
        addStereoMode(L, R, sr, 1760 + (i % 3) * 220, i * 0.14, 0.05, 0.07, 0.002);
        addNoiseBurst(L, R, sr, i * 0.14, 0.015, 0.2, 2600, 2, 0.001);
      }
      // Soft transfer complete chime
      addStereoMode(L, R, sr, 1318.5, 0.85, 0.3, 0.06, 0.004);
      addStereoMode(L, R, sr, 1975.5, 0.97, 0.5, 0.06, 0.004);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("paper", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "paper", 0.8, (L, R, sr) => {
      const rng = mulberry32(41);
      for (let k = 0; k < 4; k++) addNoiseBurst(L, R, sr, k * 0.12, 0.18, 0.25, 3400, 1.1, 0.03, 0, rng);
      highpass(L, sr, 1800);
      highpass(R, sr, 1800);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("holo_click", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    tone(ac, output, "sine", 660, 0.12, 0.01, 0.16, nodes, sources, 1320);
    tone(ac, output, "sine", 1760, 0.05, 0.01, 0.25, nodes, sources, 1760);
    return handleOf({ nodes, sources });
  });

  // --- Workshop machines ---
  audio.define("cnc_start", ({ audioContext: ac, output, offset }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const osc = ac.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(40 + offset * 60, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(146, ac.currentTime + Math.max(0.2, 3.2 - offset));
    const f = filt(ac, "lowpass", 500, 1.5, nodes);
    const g = gainNode(ac, 0.18, nodes);
    osc.connect(f).connect(g).connect(output);
    osc.start(ac.currentTime);
    osc.stop(ac.currentTime + Math.max(0.3, 3.3 - offset));
    sources.push(osc); nodes.push(osc);
    startNoiseLoop(ac, output, "pink", "bandpass", 700, 1.5, 0.2, nodes, sources, 2.8);
    return handleOf({ nodes, sources });
  });

  audio.define("cnc_idle", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const now = ac.currentTime;
    for (const [f, g] of [[146, 0.06], [292, 0.035], [438, 0.02], [73, 0.05]]) {
      const o = ac.createOscillator();
      o.type = "triangle";
      o.frequency.value = f;
      const gn = gainNode(ac, 0, nodes);
      gn.gain.setValueAtTime(0, now);
      gn.gain.linearRampToValueAtTime(g, now + 0.3);
      o.connect(gn).connect(output);
      o.start(now);
      sources.push(o); nodes.push(o);
    }
    startNoiseLoop(ac, output, "pink", "bandpass", 1100, 2.2, 0.1, nodes, sources, 0.3);
    return handleOf({ nodes, sources });
  });

  audio.define("cnc_cut", ({ audioContext: ac, output, cue, offset }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const mode = (cue.payload as { mode?: string })?.mode ?? "rough";
    const dur = 4.0;
    const buf = getBuffer(ac, `cnc-cut-${mode}`, dur, (L, R, sr) => {
      const rng = mulberry32(mode === "rough" ? 51 : 52);
      const noise = new Float32Array(L.length + 4096);
      for (let i = 0; i < noise.length; i++) noise[i] = rng() * 2 - 1;
      const bp1 = bandpassCopy(noise, sr, mode === "rough" ? 1750 : 2950, 5.5);
      const bp2 = bandpassCopy(noise, sr, mode === "rough" ? 3300 : 4700, 9);
      const nL = bp1.length;
      let ph = 0;
      let ph2 = 0;
      const outL = new Float32Array(L.length);
      const outR = new Float32Array(L.length);
      const toothHz = mode === "rough" ? 31 : 47;
      for (let i = 0; i < L.length; i++) {
        const t = i / sr;
        const wander = Math.sin(2 * Math.PI * 2.7 * t) * 0.15 + Math.sin(2 * Math.PI * 0.9 * t) * 0.2;
        const am = 0.55 + 0.45 * Math.sin(2 * Math.PI * toothHz * t + wander * 3);
        const squealF = (mode === "rough" ? 3120 : 3890) * (1 + wander * 0.06);
        ph += (2 * Math.PI * squealF) / sr;
        ph2 += (2 * Math.PI * squealF * 1.503) / sr;
        const squeal = (Math.sin(ph) * 0.09 + Math.sin(ph2) * 0.04) * (0.4 + 0.6 * am);
        outL[i] = (bp1[i] * 1.8 + bp2[i] * 0.9) * am * 1.4 + squeal + noise[i] * 0.06;
        outR[i] = (bp1[(i + 331) % nL] * 1.8 + bp2[i] * 0.9) * am * 1.4 + squeal * 0.9 + noise[i] * 0.06;
      }
      crossfadeLoop(outL, L, sr, 0.05);
      crossfadeLoop(outR, R, sr, 0.05);
      // Coolant hiss on top
      const rng2 = mulberry32(93);
      for (let i = 0; i < L.length; i++) {
        const h = (rng2() * 2 - 1) * 0.04;
        L[i] += h; R[i] += h;
      }
    });
    playBuf(ac, output, buf, { loop: true, offset: offset % dur, gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("chip_tings", ({ audioContext: ac, output, offset }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const dur = 5.0;
    const buf = getBuffer(ac, "chip-tings", dur, (L, R, sr) => {
      const rng = mulberry32(64);
      for (let k = 0; k < 85; k++) {
        const t = rng() * dur;
        const f = 2600 + rng() * 5200;
        const amp = 0.025 + rng() * 0.055;
        const pan = (rng() - 0.5) * 1.4;
        addStereoMode(L, R, sr, f, t, 0.04 + rng() * 0.06, amp, 0.0006, undefined, pan);
        addStereoMode(L, R, sr, f * 1.47, t, 0.025, amp * 0.5, 0.0005, undefined, pan);
      }
      schroeder(L, R, sr, 0.18, 0.6);
    });
    playBuf(ac, output, buf, { loop: true, offset: offset % dur, gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("cnc_stop", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    tone(ac, output, "sawtooth", 146, 0.12, 0.02, 2.1, nodes, sources, 38);
    startNoiseLoop(ac, output, "pink", "lowpass", 600, 1, 0.15, nodes, sources, 0.05);
    return handleOf({ nodes, sources });
  });

  audio.define("chip_handful", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "chip-hand", 1.4, (L, R, sr) => {
      const rng = mulberry32(77);
      for (let k = 0; k < 55; k++) {
        const t = rng() * 1.1;
        const f = 2400 + rng() * 4800;
        addStereoMode(L, R, sr, f, t, 0.04, 0.07 * Math.sin(Math.PI * t / 1.3), 0.001, undefined, (rng() - 0.5) * 0.8);
      }
      addNoiseBurst(L, R, sr, 0.1, 1.0, 0.25, 4200, 0.8, 0.2, 0, rng);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("cnc_unclamp", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "unclamp", 1.2, (L, R, sr) => {
      const rng = mulberry32(82);
      addNoiseBurst(L, R, sr, 0, 0.42, 0.6, 3800, 0.8, 0.02, 0, rng); // pneumatic hiss
      addNoiseBurst(L, R, sr, 0.42, 0.1, 0.8, 850, 2, 0.001, 0, rng); // clunk
      addStereoMode(L, R, sr, 190, 0.42, 0.22, 0.6, 0.001, 90);
      addNoiseBurst(L, R, sr, 0.68, 0.07, 0.6, 1100, 2, 0.001, 0, rng);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("wrench", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "wrench", 1.1, (L, R, sr) => {
      for (let i = 0; i < 8; i++) {
        const t = i * 0.11;
        addNoiseBurst(L, R, sr, t, 0.025, 0.5, 2200 + (i % 2) * 500, 3, 0.001);
        addStereoMode(L, R, sr, 1450, t, 0.04, 0.12, 0.001);
      }
      addStereoMode(L, R, sr, 740, 0.92, 0.15, 0.2, 0.001); // bolt breaks free
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  // --- Basement foley ---
  audio.define("pliers", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const v = hashString(cue.id) % 30;
    const buf = getBuffer(ac, `pliers${v}`, 0.6, (L, R, sr) => {
      // Slight creak then pop of glued bullet head
      addStereoMode(L, R, sr, 1250 + v * 6, 0, 0.12, 0.08, 0.03, 1480);
      addNoiseBurst(L, R, sr, 0.13, 0.03, 0.85, 1500, 2.4, 0.0008); // pop!
      addStereoMode(L, R, sr, 820, 0.13, 0.06, 0.35, 0.001, 420);
      // Clink of pulled bullet head dropped on steel tray
      for (const f of [3420, 5210, 7140]) addStereoMode(L, R, sr, f * (1 + v * 0.004), 0.26, 0.16, 0.12, 0.0006);
      addNoiseBurst(L, R, sr, 0.26, 0.02, 0.3, 4000, 2, 0.0005);
      schroeder(L, R, sr, 0.25, 0.65);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("glue", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const v = hashString(cue.id) % 40;
    const buf = getBuffer(ac, `glue${v}`, 0.5, (L, R, sr) => {
      const rng = mulberry32(v + 5);
      addNoiseBurst(L, R, sr, 0, 0.3, 0.9, 420 + v, 3.2, 0.02, 0, rng);
      for (let i = 0; i < 6; i++) {
        const t = 0.04 + rng() * 0.2;
        addStereoMode(L, R, sr, 280 + rng() * 260, t, 0.05, 0.16, 0.004, 140);
      }
      addNoiseBurst(L, R, sr, 0.32, 0.05, 0.3, 900, 2, 0.002, 0, rng);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("rounds_set", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const seed = hashString(cue.id) % 40;
    const buf = getBuffer(ac, `rset${seed}`, 0.3, (L, R, sr) => {
      addNoiseBurst(L, R, sr, 0, 0.025, 0.5, 2400, 3, 0.0008);
      addStereoMode(L, R, sr, 2900 + seed * 14, 0, 0.08, 0.16, 0.0005);
      addStereoMode(L, R, sr, 4700, 0, 0.05, 0.08, 0.0005);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("mag_load", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "mag-load", 1.3, (L, R, sr) => {
      // spring press slide + 4 rounds seating with double clicks
      addNoiseBurst(L, R, sr, 0, 0.35, 0.3, 1800, 1.5, 0.04);
      for (let i = 0; i < 4; i++) {
        const t = 0.18 + i * 0.24;
        addNoiseBurst(L, R, sr, t, 0.03, 0.55, 2400, 3, 0.0008);
        addStereoMode(L, R, sr, 3100, t, 0.05, 0.16, 0.0006);
        addNoiseBurst(L, R, sr, t + 0.05, 0.02, 0.35, 3600, 4, 0.0008);
      }
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  const magMetal = (wet: number): SoundFactory => ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const isIn = cue.sound === "mag_in";
    const w = (cue.payload as { wet?: number })?.wet ?? wet;
    const key = `mag-${isIn ? "in" : "out"}-${w}-${hashString(cue.id) % 5}`;
    const buf = getBuffer(ac, key, 0.42, (L, R, sr) => {
      if (isIn) {
        addNoiseBurst(L, R, sr, 0.04, 0.05, 0.7, 1700, 2, 0.001);
        addStereoMode(L, R, sr, 620, 0.04, 0.1, 0.5, 0.001, 320);
        for (const f of [2350, 4190, 6410]) addStereoMode(L, R, sr, f, 0.05, 0.16, 0.16, 0.0005);
      } else {
        addNoiseBurst(L, R, sr, 0.02, 0.04, 0.5, 3200, 3, 0.001);
        addNoiseBurst(L, R, sr, 0.07, 0.18, 0.45, 1450, 1.8, 0.01); // friction slide out
        addStereoMode(L, R, sr, 1800, 0.08, 0.1, 0.12, 0.01, 1200);
      }
      if (w > 0) schroeder(L, R, sr, w, 0.68);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  };
  audio.define("mag_in", magMetal(0.2));
  audio.define("mag_out", magMetal(0.2));

  // In-suit conducted magazine handling in vacuum (low-passed, dull)
  const magVac = (isIn: boolean): SoundFactory => ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, `magvac-${isIn}`, 0.4, (L, R, sr) => {
      addNoiseBurst(L, R, sr, 0, 0.07, 0.6, isIn ? 320 : 420, 1.5, 0.002);
      addStereoMode(L, R, sr, isIn ? 95 : 120, 0, 0.12, 0.6, 0.002, 50);
      if (isIn) addStereoMode(L, R, sr, 260, 0.03, 0.05, 0.2, 0.001);
      lowpass(L, sr, 380);
      lowpass(R, sr, 380);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  };
  audio.define("mag_in_vac", magVac(true));
  audio.define("mag_out_vac", magVac(false));

  audio.define("slide_rack", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const w = (cue.payload as { wet?: number })?.wet ?? 0.2;
    const buf = getBuffer(ac, `slide-${w}`, 0.55, (L, R, sr) => {
      addNoiseBurst(L, R, sr, 0.02, 0.08, 0.6, 2600, 2, 0.003);
      addStereoMode(L, R, sr, 1680, 0.02, 0.06, 0.2, 0.002, 1100);
      addNoiseBurst(L, R, sr, 0.17, 0.04, 1.0, 2200, 2, 0.0008);
      addStereoMode(L, R, sr, 740, 0.17, 0.12, 0.5, 0.001, 420);
      for (const f of [2920, 4470, 6310]) addStereoMode(L, R, sr, f, 0.17, 0.15, 0.18, 0.0005);
      if (w > 0) schroeder(L, R, sr, w, 0.68);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("gunshot_basement", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const v = ((cue.payload as { v?: number })?.v ?? 0) * 0.04;
    const buf = getBuffer(ac, `gun-direct${v.toFixed(2)}`, 1.2, (L, R, sr) => {
      const rng = mulberry32(900 + Math.round(v * 100));
      // Supersonic crack: immediate wideband burst
      addNoiseBurst(L, R, sr, 0, 0.045, 2.2, 4200, 0.7, 0.0004, 0, rng);
      // Body blast: decaying low-mid noise
      addNoiseBurst(L, R, sr, 0, 0.42, 1.5, 900, 0.9, 0.001, 0, rng);
      // Chest punch sub sweep
      addStereoMode(L, R, sr, 145 * (1 + v), 0, 0.22, 1.4, 0.001, 38);
    });
    const dryFilter = filt(ac, "lowpass", 11500, 0.7, nodes);
    const dry = gainNode(ac, 0.42, nodes);
    const src = playBuf(ac, dryFilter, buf, { gain: 1 }, nodes, sources);
    dryFilter.connect(dry).connect(output);

    // Dedicated wet path from same source into basement convolver + slapback delay
    const conv = ac.createConvolver();
    conv.buffer = getImpulse(ac, "basement");
    const wetG = gainNode(ac, 0.72, nodes);
    src.connect(conv).connect(wetG).connect(output);
    nodes.push(conv);

    const delay = ac.createDelay(0.5);
    delay.delayTime.value = 0.0135;
    const fb = gainNode(ac, 0.42, nodes);
    const dLP = filt(ac, "lowpass", 2300, 1.0, nodes);
    const dG = gainNode(ac, 0.35, nodes);
    src.connect(delay);
    delay.connect(dLP).connect(fb).connect(delay);
    dLP.connect(dG).connect(output);
    nodes.push(delay);
    return handleOf({ nodes, sources });
  });

  audio.define("tinnitus", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const now = ac.currentTime;
    for (const [f, g] of [[3620, 0.028], [4810, 0.009]]) {
      const o = ac.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const gn = gainNode(ac, 0, nodes);
      gn.gain.setValueAtTime(0, now);
      gn.gain.linearRampToValueAtTime(g, now + 0.15);
      gn.gain.setTargetAtTime(0, now + 0.4, 1.4);
      o.connect(gn).connect(output);
      o.start(now);
      sources.push(o); nodes.push(o);
    }
    return handleOf({ nodes, sources });
  });

  audio.define("knife_cut", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "knife-cut", 1.8, (L, R, sr) => {
      const rng = mulberry32(313);
      for (let k = 0; k < 4; k++) {
        const st = k * 0.4;
        addNoiseBurst(L, R, sr, st, 0.32, 0.7, 1150, 1.4, 0.03, 0, rng);
        addNoiseBurst(L, R, sr, st + 0.05, 0.22, 0.4, 480, 2, 0.02, 0, rng);
      }
      // Cutting board thud
      addStereoMode(L, R, sr, 140, 0.28, 0.12, 0.35, 0.001, 70);
      lowpass(L, sr, 3000);
      lowpass(R, sr, 3000);
      schroeder(L, R, sr, 0.28, 0.7);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("gravel", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "gravel", 1.1, (L, R, sr) => {
      const rng = mulberry32(414);
      for (let i = 0; i < 34; i++) {
        const t = 0.05 + rng() * 0.85;
        addNoiseBurst(L, R, sr, t, 0.018, 0.35, 3400 + rng() * 2400, 2.5, 0.0006, (rng() - 0.5) * 0.6, rng);
        addStereoMode(L, R, sr, 2900 + rng() * 2200, t, 0.02, 0.06, 0.0005, undefined, 0);
      }
      schroeder(L, R, sr, 0.2, 0.6);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("switch_off", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "switch-off", 0.4, (L, R, sr) => {
      addNoiseBurst(L, R, sr, 0, 0.015, 0.8, 3500, 3, 0.0004);
      addStereoMode(L, R, sr, 2900, 0, 0.04, 0.25, 0.0005);
      addStereoMode(L, R, sr, 1850, 0.07, 0.08, 0.12, 0.0005);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  // --- Space suit, radio & conducted sounds ---
  audio.define("suit_loop", ({ audioContext: ac, output, offset }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const dur = 8.0;
    const buf = getBuffer(ac, "suit-loop", dur, (L, R, sr) => {
      const rng = mulberry32(1212);
      const nRaw = new Float32Array(L.length + 4096);
      for (let i = 0; i < nRaw.length; i++) nRaw[i] = rng() * 2 - 1;
      const inhale = bandpassCopy(nRaw, sr, 820, 1.4);
      const exhale = bandpassCopy(nRaw, sr, 460, 1.3);
      // Two breath cycles per 8 s loop
      const cycles = [0.4, 4.4];
      for (let i = 0; i < L.length; i++) {
        const t = i / sr;
        let br = 0;
        for (const c of cycles) {
          // inhale: c .. c+1.55
          if (t >= c && t < c + 1.55) {
            const u = (t - c) / 1.55;
            br += inhale[i] * Math.pow(Math.sin(Math.PI * u), 1.4) * 0.52;
          }
          // exhale: c+1.85 .. c+3.55
          if (t >= c + 1.85 && t < c + 3.55) {
            const u = (t - (c + 1.85)) / 1.7;
            const valve = 0.9 + 0.1 * Math.sin(2 * Math.PI * 17 * u);
            br += exhale[i] * Math.pow(Math.sin(Math.PI * u), 1.2) * 0.42 * valve;
          }
        }
        // Regulator click at inhale onsets
        const fan = Math.sin(2 * Math.PI * 96 * t) * 0.008 + nRaw[i] * 0.014;
        const s = br + fan;
        L[i] = s * 1.05 + fan * 0.2;
        R[i] = s * 1.0 + fan * 0.25;
      }
      // valve click at inhale starts
      for (const c of cycles) {
        addStereoMode(L, R, sr, 620, c, 0.025, 0.06, 0.001, 380);
        addStereoMode(L, R, sr, 540, c + 1.85, 0.03, 0.04, 0.001, 360);
      }
      lowpass(L, sr, 2600);
      lowpass(R, sr, 2600);
    });
    playBuf(ac, output, buf, { loop: true, offset: offset % dur, gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("heartbeat", ({ audioContext: ac, output, offset }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const dur = 0.78; // ~77 bpm
    const buf = getBuffer(ac, "heartbeat", dur, (L, R, sr) => {
      addStereoMode(L, R, sr, 58, 0.0, 0.16, 0.85, 0.004, 36, 0);
      addStereoMode(L, R, sr, 50, 0.21, 0.13, 0.55, 0.004, 34, 0);
      lowpass(L, sr, 180);
      lowpass(R, sr, 180);
    });
    playBuf(ac, output, buf, { loop: true, offset: offset % dur, gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("radio_sq", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "radio-sq", 0.32, (L, R, sr) => {
      const rng = mulberry32(55);
      const n = new Float32Array(L.length);
      for (let i = 0; i < n.length; i++) n[i] = rng() * 2 - 1;
      const bp = bandpassCopy(n, sr, 1900, 2.5);
      for (let i = 0; i < L.length; i++) {
        const t = i / sr;
        const crackle = (Math.sin(t * 211) > 0.7 ? 1.6 : 0.5);
        L[i] = bp[i] * crackle * 0.5;
        R[i] = bp[i] * crackle * 0.5;
      }
      addStereoMode(L, R, sr, 1180, 0.0, 0.055, 0.12, 0.002, undefined, 0);
      addStereoMode(L, R, sr, 1180, 0.24, 0.06, 0.1, 0.002, undefined, 0);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("hud_beep", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const f = (cue.payload as { f?: number })?.f ?? 0;
    tone(ac, output, "sine", f === 2 ? 1480 : f === 1 ? 1046 : 880, 0.14, 0.004, 0.11, nodes, sources);
    if (f === 2) tone(ac, output, "sine", 1976, 0.1, 0.004, 0.1, nodes, sources, undefined);
    return handleOf({ nodes, sources });
  });

  audio.define("glove_ring", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "glove-ring", 1.1, (L, R, sr) => {
      for (let i = 0; i < 24; i++) {
        const t = i * 0.038;
        addNoiseBurst(L, R, sr, t, 0.02, 0.4, 900 + (i % 3) * 120, 3, 0.001);
        addStereoMode(L, R, sr, 760 + i * 4, t, 0.025, 0.1, 0.001);
      }
      lowpass(L, sr, 1500);
      lowpass(R, sr, 1500);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("glove_pop", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "glove-pop", 0.6, (L, R, sr) => {
      addNoiseBurst(L, R, sr, 0, 0.08, 0.8, 360, 1.6, 0.003);
      addStereoMode(L, R, sr, 110, 0, 0.12, 0.5, 0.002, 55);
      addNoiseBurst(L, R, sr, 0.08, 0.25, 0.35, 480, 1, 0.03);
      lowpass(L, sr, 800);
      lowpass(R, sr, 800);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("magnet", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const buf = getBuffer(ac, "magnet", 0.45, (L, R, sr) => {
      addNoiseBurst(L, R, sr, 0, 0.03, 0.9, 700, 2, 0.0008);
      addStereoMode(L, R, sr, 210, 0, 0.12, 0.65, 0.001, 95);
      addStereoMode(L, R, sr, 640, 0.005, 0.12, 0.25, 0.001, 590);
      addStereoMode(L, R, sr, 1180, 0.02, 0.07, 0.1, 0.001);
      lowpass(L, sr, 1350);
      lowpass(R, sr, 1350);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("vac_shot", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const v = ((cue.payload as { v?: number })?.v ?? 0) * 5;
    const buf = getBuffer(ac, `vacshot${v}`, 0.26, (L, R, sr) => {
      // Strictly no external acoustic crack: only impulse conducted through glove/arm into suit
      addStereoMode(L, R, sr, 92 + v, 0, 0.1, 0.95, 0.001, 40);
      addNoiseBurst(L, R, sr, 0, 0.035, 0.55, 190, 1.2, 0.0015);
      // Damped mechanical action cycling felt in palm
      addNoiseBurst(L, R, sr, 0.032, 0.025, 0.25, 380, 2.5, 0.001);
      addStereoMode(L, R, sr, 340, 0.035, 0.035, 0.16, 0.001);
      lowpass(L, sr, 430);
      lowpass(R, sr, 430);
    });
    playBuf(ac, output, buf, { gain: 1 }, nodes, sources);
    return handleOf({ nodes, sources });
  });

  audio.define("suit_jet", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    startNoiseLoop(ac, output, "brown", "lowpass", 190, 0.8, 0.75, nodes, sources, 1.6);
    const o = ac.createOscillator();
    o.type = "sine";
    o.frequency.value = 46;
    const g = gainNode(ac, 0, nodes);
    const now = ac.currentTime;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.22, now + 1.5);
    o.connect(g).connect(output);
    o.start(now);
    sources.push(o); nodes.push(o);
    return handleOf({ nodes, sources });
  });

  // --- Music ---
  audio.define("guqin", ({ audioContext: ac, output, cue }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const p = (cue.payload ?? {}) as { freq?: number; bend?: number };
    const freq = p.freq ?? 146.83;
    const bend = p.bend ?? 1;
    const dur = 5.8;
    const buf = getBuffer(ac, `guqin-${freq.toFixed(2)}-${bend}`, dur, (L, R, sr) => {
      addPluck(L, R, sr, freq, 0.01, 5.6, 1.35, 0.9975, 0.42, bend, -0.15);
      // Soft octave harmonic shimmer characteristic of plucked silk string
      addPluck(L, R, sr, freq * 2.001, 0.02, 2.4, 0.22, 0.994, 0.6, 1.0, 0.15);
      lowpass(L, sr, 2800);
      lowpass(R, sr, 2800);
      schroeder(L, R, sr, 0.35, 0.84);
    });
    const playGain = gainNode(ac, 0.85, nodes);
    playBuf(ac, playGain, buf, { gain: 1 }, nodes, sources);
    playGain.connect(output);
    const conv = ac.createConvolver();
    conv.buffer = getImpulse(ac, "hall");
    const wet = gainNode(ac, 0.5, nodes);
    playGain.connect(conv).connect(wet).connect(output);
    nodes.push(conv);
    return handleOf({ nodes, sources });
  });

  audio.define("music_pad", ({ audioContext: ac, output, cue, offset }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const freqs = ((cue.payload as { freqs?: number[] })?.freqs ?? [73.42, 110, 174.61]).slice(0, 8);
    const dur = Math.max(2, cue.end - cue.start);
    const now = ac.currentTime;
    const lp = filt(ac, "lowpass", 880, 0.6, nodes);
    const masterEnv = gainNode(ac, 0, nodes);
    const attDur = Math.min(3.2, dur * 0.28);
    const relStart = Math.max(0.5, dur - Math.min(3.0, dur * 0.3));
    const levelAt = (u: number): number => {
      const a = attDur <= 0 ? 1 : Math.max(0, Math.min(1, u / attDur));
      const r = dur - relStart <= 0 ? 1 : Math.max(0, Math.min(1, (dur - u) / (dur - relStart)));
      return 0.22 * Math.min(a * a * (3 - 2 * a), r * r * (3 - 2 * r));
    };
    masterEnv.gain.setValueAtTime(levelAt(offset), now);
    if (offset < attDur) masterEnv.gain.linearRampToValueAtTime(0.22, now + (attDur - offset));
    if (offset < relStart) masterEnv.gain.setValueAtTime(0.22, now + Math.max(0.02, relStart - offset));
    masterEnv.gain.linearRampToValueAtTime(0, now + Math.max(0.05, dur - offset));
    lp.connect(masterEnv);
    masterEnv.connect(output);

    const conv = ac.createConvolver();
    conv.buffer = getImpulse(ac, "hall");
    const wet = gainNode(ac, 0.85, nodes);
    masterEnv.connect(conv).connect(wet).connect(output);
    nodes.push(conv);

    freqs.forEach((f, idx) => {
      for (const det of [-5, 5]) {
        const o = ac.createOscillator();
        o.type = idx < 2 ? "triangle" : "sawtooth";
        o.frequency.value = f * Math.pow(2, det / 1200);
        const og = gainNode(ac, idx < 2 ? 0.22 : 0.09, nodes);
        const pan = panNode(ac, det < 0 ? -0.45 : 0.45, nodes);
        o.connect(og).connect(pan).connect(lp);
        o.start(now);
        o.stop(now + dur + 0.1);
        sources.push(o);
        nodes.push(o);
      }
    });
    return handleOf({ nodes, sources });
  });

  audio.define("music_tense", ({ audioContext: ac, output }) => {
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    // Two close high sines create slow beating; sub drone under tension
    tone(ac, output, "sine", 587.33, 0.06, 2.5, 19, nodes, sources, undefined, 0.13, 0.025);
    tone(ac, output, "sine", 589.2, 0.06, 2.5, 19, nodes, sources, undefined, 0.17, 0.025);
    tone(ac, output, "sine", 36.71, 0.18, 2.0, 19, nodes, sources);
    return handleOf({ nodes, sources });
  });
}

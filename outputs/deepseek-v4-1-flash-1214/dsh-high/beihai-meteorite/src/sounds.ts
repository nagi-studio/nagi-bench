import type {
  SoundCue,
  SoundFactoryContext,
  SoundHandle,
  WebAudioCueBus,
} from "@agentbench/cinematic-player";

/* ================================================================== */
/* low-level runtime synthesis helpers (Web Audio API only)             */
/* ================================================================== */

type Stops = Array<() => void>;
type NoiseKind = "white" | "pink" | "brown";

function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

const noiseCache = new WeakMap<BaseAudioContext, Map<string, AudioBuffer>>();

function noiseBuffer(ac: BaseAudioContext, kind: NoiseKind, seed = 1): AudioBuffer {
  let map = noiseCache.get(ac);
  if (!map) {
    map = new Map();
    noiseCache.set(ac, map);
  }
  const key = `${kind}-${seed}`;
  const hit = map.get(key);
  if (hit) return hit;
  const seconds = 2.2;
  const len = Math.floor(ac.sampleRate * seconds);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  const r = rng(seed * 7919 + (kind === "white" ? 1 : kind === "pink" ? 2 : 3));
  if (kind === "white") {
    for (let i = 0; i < len; i++) data[i] = r() * 2 - 1;
  } else if (kind === "brown") {
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = r() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      data[i] = clamp(last * 3.5, -1, 1);
    }
  } else {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const w = r() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856;
      b4 = 0.55 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.016898;
      data[i] = clamp((b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11, -1, 1);
      b6 = w * 0.115926;
    }
  }
  map.set(key, buf);
  return buf;
}

function track<T extends AudioScheduledSourceNode>(stops: Stops, node: T): T {
  stops.push(() => {
    try {
      node.stop();
    } catch {
      /* already stopped */
    }
  });
  return node;
}

function handle(stops: Stops): SoundHandle {
  return {
    stop: () => {
      for (const s of stops.splice(0)) {
        try {
          s();
        } catch {
          /* ignore */
        }
      }
    },
  };
}

function gain(ac: AudioContext, dest: AudioNode, value = 1): GainNode {
  const g = ac.createGain();
  g.gain.value = value;
  g.connect(dest);
  return g;
}

function filter(ac: AudioContext, dest: AudioNode, type: BiquadFilterType, freq: number, q = 0.7, gainDb = 0): BiquadFilterNode {
  const f = ac.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  f.gain.value = gainDb;
  f.connect(dest);
  return f;
}

interface NoiseOpts {
  kind?: NoiseKind;
  seed?: number;
  when: number;
  dur: number;
  gain: number;
  attack?: number;
  hold?: number;
  rate?: number;
  offset?: number;
  filterType?: BiquadFilterType;
  freq?: number;
  freqEnd?: number;
  q?: number;
  filter2Type?: BiquadFilterType;
  freq2?: number;
  q2?: number;
  tremoloHz?: number;
  tremoloDepth?: number;
}

function playNoise(ac: AudioContext, dest: AudioNode, o: NoiseOpts, stops: Stops): AudioBufferSourceNode {
  const when = Math.max(ac.currentTime, o.when);
  const attack = Math.max(0.002, o.attack ?? 0.005);
  const hold = o.hold ?? 0;
  const dur = Math.max(attack + hold + 0.02, o.dur);
  let tail: AudioNode = dest;
  if (o.filter2Type && o.freq2) {
    tail = filter(ac, tail, o.filter2Type, o.freq2, o.q2 ?? 0.7);
  }
  let node: AudioNode = tail;
  if (o.filterType && o.freq) {
    const f = filter(ac, node, o.filterType, o.freq, o.q ?? 0.8);
    if (o.freqEnd) {
      f.frequency.setValueAtTime(Math.max(10, o.freq), when);
      f.frequency.exponentialRampToValueAtTime(Math.max(10, o.freqEnd), when + dur);
    }
    node = f;
  }
  const env = gain(ac, node, 0.0001);
  env.gain.setValueAtTime(0.0001, when);
  env.gain.linearRampToValueAtTime(o.gain, when + attack);
  if (hold > 0) env.gain.setValueAtTime(o.gain, when + attack + hold);
  env.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac, o.kind ?? "white", o.seed ?? 1);
  src.loop = true;
  src.playbackRate.value = o.rate ?? 1;
  if (o.tremoloHz) {
    const lfo = ac.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = o.tremoloHz;
    const lg = ac.createGain();
    lg.gain.value = (o.tremoloDepth ?? 0.5) * o.gain;
    lfo.connect(lg).connect(env.gain);
    track(stops, lfo);
    lfo.start(when);
    lfo.stop(when + dur + 0.05);
  }
  src.connect(env);
  src.start(when, o.offset ?? 0);
  src.stop(when + dur + 0.06);
  stops.push(() => {
    try {
      src.stop();
    } catch {
      /* ignore */
    }
  });
  return src;
}

interface ToneOpts {
  type?: OscillatorType;
  freq: number;
  freqEnd?: number;
  glide?: "exp" | "lin";
  when: number;
  dur: number;
  gain: number;
  attack?: number;
  hold?: number;
  detune?: number;
  vibHz?: number;
  vibDepth?: number;
}

function playTone(ac: AudioContext, dest: AudioNode, o: ToneOpts, stops: Stops): OscillatorNode {
  const when = Math.max(ac.currentTime, o.when);
  const rawDur = Math.max(0.03, o.dur);
  let attack = Math.max(0.002, o.attack ?? 0.004);
  if (attack > rawDur * 0.5) attack = rawDur * 0.5;
  let hold = Math.max(0, o.hold ?? 0);
  let dur = Math.max(attack + hold + 0.025, rawDur);
  if (attack + hold > dur - 0.02) {
    hold = Math.max(0, dur - attack - 0.02);
    dur = Math.max(attack + hold + 0.02, rawDur);
  }
  const osc = ac.createOscillator();
  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(Math.max(8, o.freq), when);
  if (o.freqEnd !== undefined) {
    if ((o.glide ?? "exp") === "lin") osc.frequency.linearRampToValueAtTime(Math.max(8, o.freqEnd), when + dur);
    else osc.frequency.exponentialRampToValueAtTime(Math.max(8, o.freqEnd), when + dur);
  }
  if (o.detune) osc.detune.value = o.detune;
  if (o.vibHz) {
    const lfo = ac.createOscillator();
    lfo.frequency.value = o.vibHz;
    const lg = ac.createGain();
    lg.gain.value = o.vibDepth ?? 4;
    lfo.connect(lg).connect(osc.frequency);
    lfo.start(when);
    lfo.stop(when + dur + 0.05);
    track(stops, lfo);
  }
  const env = gain(ac, dest, 0.0001);
  env.gain.setValueAtTime(0.0001, when);
  env.gain.linearRampToValueAtTime(o.gain, when + attack);
  if (hold > 0) env.gain.setValueAtTime(o.gain, when + attack + hold);
  env.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  osc.connect(env);
  osc.start(when);
  osc.stop(when + dur + 0.06);
  stops.push(() => {
    try {
      osc.stop();
    } catch {
      /* ignore */
    }
  });
  return osc;
}

function playSawPad(
  ac: AudioContext,
  dest: AudioNode,
  when: number,
  dur: number,
  freqs: number[],
  level: number,
  cutoff: number,
  stops: Stops,
  attack = 0.6,
  release = 1.2,
  cutoffEnd?: number,
): GainNode {
  const atk = Math.max(0.03, Math.min(attack, dur * 0.45));
  const rel = Math.max(0.05, Math.min(release, dur - atk * 0.8));
  const env = gain(ac, dest, 0.0001);
  env.gain.setValueAtTime(0.0001, when);
  env.gain.linearRampToValueAtTime(level, when + atk);
  env.gain.setValueAtTime(level, when + Math.max(atk + 0.01, dur - rel));
  env.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  const f = filter(ac, env, "lowpass", cutoff, 0.7);
  if (cutoffEnd) {
    f.frequency.setValueAtTime(cutoff, when);
    f.frequency.linearRampToValueAtTime(cutoffEnd, when + dur);
  }
  for (const freq of freqs) {
    for (const det of [-7, 6]) {
      const o = ac.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = freq;
      o.detune.value = det;
      const g = gain(ac, f, 0.16);
      o.connect(g);
      o.start(when);
      o.stop(when + dur + 0.08);
      stops.push(() => {
        try {
          o.stop();
        } catch {
          /* ignore */
        }
      });
    }
    const o2 = ac.createOscillator();
    o2.type = "triangle";
    o2.frequency.value = freq;
    const g2 = gain(ac, f, 0.42);
    o2.connect(g2);
    o2.start(when);
    o2.stop(when + dur + 0.08);
    stops.push(() => {
      try {
        o2.stop();
      } catch {
        /* ignore */
      }
    });
  }
  return env;
}

function makeEchoBus(ac: AudioContext, dest: AudioNode, wet = 0.32, time = 0.36, feedback = 0.26): GainNode {
  const input = ac.createGain();
  input.connect(dest);
  const delay = ac.createDelay(2);
  delay.delayTime.value = time;
  const fb = ac.createGain();
  fb.gain.value = feedback;
  const wetG = ac.createGain();
  wetG.gain.value = wet;
  input.connect(delay);
  delay.connect(fb);
  fb.connect(delay);
  delay.connect(wetG);
  wetG.connect(dest);
  return input;
}

function musicBox(ac: AudioContext, dest: AudioNode, when: number, freq: number, level: number, dur: number, stops: Stops, type: OscillatorType = "triangle"): void {
  playTone(ac, dest, { type, freq, when, dur: dur * 0.55, gain: level, attack: 0.006 }, stops);
  playTone(ac, dest, { type: "sine", freq: freq * 2, when, dur: dur * 0.32, gain: level * 0.24, attack: 0.004 }, stops);
  playTone(ac, dest, { type: "sine", freq: freq * 3.01, when, dur: dur * 0.18, gain: level * 0.08, attack: 0.003 }, stops);
}

const reverbBufCache = new WeakMap<BaseAudioContext, Map<string, AudioBuffer>>();

function reverbBuffer(ac: BaseAudioContext, seconds: number, decay: number, seed: number): AudioBuffer {
  let map = reverbBufCache.get(ac);
  if (!map) {
    map = new Map();
    reverbBufCache.set(ac, map);
  }
  const key = `${seconds}-${decay}-${seed}`;
  const hit = map.get(key);
  if (hit) return hit;
  const len = Math.floor(ac.sampleRate * seconds);
  const buf = ac.createBuffer(2, len, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    const r = rng(seed * 17 + ch * 131 + 5);
    for (let i = 0; i < len; i++) {
      const u = i / len;
      // exponential tail with a few discrete early reflections
      let v = (r() * 2 - 1) * Math.pow(1 - u, decay);
      if (i === Math.floor(ac.sampleRate * 0.011)) v += 0.9;
      if (i === Math.floor(ac.sampleRate * (0.017 + ch * 0.002))) v += 0.7;
      if (i === Math.floor(ac.sampleRate * (0.029 + ch * 0.003))) v -= 0.55;
      if (i === Math.floor(ac.sampleRate * 0.043)) v += 0.4;
      data[i] = clamp(v, -1, 1);
    }
  }
  map.set(key, buf);
  return buf;
}

function withReverb(ac: AudioContext, output: GainNode, dry: number, wet: number, seconds: number, decay: number, seed: number, preDelay = 0.018): GainNode {
  const input = ac.createGain();
  const dryG = gain(ac, output, dry);
  input.connect(dryG);
  const conv = ac.createConvolver();
  conv.buffer = reverbBuffer(ac, seconds, decay, seed);
  const wetG = gain(ac, output, wet);
  let tail: AudioNode = conv;
  if (preDelay > 0) {
    const d = ac.createDelay(0.2);
    d.delayTime.value = preDelay;
    input.connect(d);
    d.connect(conv);
  } else {
    input.connect(conv);
  }
  conv.connect(wetG);
  void tail;
  return input;
}

function noiseBurst(ac: AudioContext, dest: AudioNode, when: number, kind: NoiseKind, dur: number, level: number, filterType: BiquadFilterType, freq: number, q: number, stops: Stops, seed = 1, freqEnd?: number, attack = 0.003): void {
  playNoise(ac, dest, { kind, seed, when, dur, gain: level, attack, filterType, freq, freqEnd, q }, stops);
}

function addTail(ac: AudioContext, stops: Stops, node: AudioScheduledSourceNode, end: number): void {
  try {
    node.stop(end);
  } catch {
    /* ignore */
  }
  stops.push(() => {
    try {
      node.stop();
    } catch {
      /* ignore */
    }
  });
}

/* ================================================================== */
/* factories: title, hutong, collector, strategy                        */
/* ================================================================== */

const factories: Array<[string, (f: SoundFactoryContext) => SoundHandle]> = [];
function define(name: string, fn: (f: SoundFactoryContext) => SoundHandle): void {
  factories.push([name, fn]);
}

/* ---------- title ---------- */

define("title-drone", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const total = cue.end - cue.start;
  const remain = Math.max(0.4, total - offset);
  const bus = withReverb(ac, output, 0.85, 0.25, 3.2, 2.2, 3, 0.02);
  const env = gain(ac, bus, 0.0001);
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(1, now + Math.min(2.2, remain * 0.4));
  env.gain.setValueAtTime(1, now + Math.max(0.5, remain - 2.6));
  env.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  // sub pulse
  playTone(ac, env, { type: "sine", freq: 36.71, when: now, dur: remain, gain: 0.34, attack: 1.4, hold: remain - 3.2 }, stops);
  playTone(ac, env, { type: "sine", freq: 73.42, when: now, dur: remain, gain: 0.16, attack: 1.8, hold: remain - 3.6, vibHz: 0.11, vibDepth: 1.2 }, stops);
  // evolving minor pad
  const pad = playSawPad(ac, env, now, remain, [73.42, 110.0, 146.83, 174.61], 0.16, 260, stops, 2.2, 2.8, 620);
  pad.gain.value = 0.16;
  // airy high shimmer
  playNoise(ac, env, { kind: "pink", seed: 4, when: now, dur: remain, gain: 0.05, attack: 2.5, hold: remain - 3.2, filterType: "bandpass", freq: 2800, q: 0.6, tremoloHz: 0.17, tremoloDepth: 0.35 }, stops);
  playTone(ac, env, { type: "triangle", freq: 880, when: now + 0.6, dur: remain - 0.8, gain: 0.012, attack: 2.8, hold: remain - 4.0, vibHz: 0.21, vibDepth: 6 }, stops);
  return handle(stops);
});

define("title-boom", ({ audioContext: ac, output, cue }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const bus = withReverb(ac, output, 0.7, 0.5, 3.0, 2.4, 7, 0.02);
  playTone(ac, bus, { type: "sine", freq: 62, freqEnd: 28, when: now, dur: 2.6, gain: 0.8, attack: 0.02 }, stops);
  playTone(ac, bus, { type: "sine", freq: 123, freqEnd: 41, when: now, dur: 1.2, gain: 0.28, attack: 0.008 }, stops);
  noiseBurst(ac, bus, now, "brown", 1.4, 0.4, "lowpass", 180, 0.7, stops, 9);
  noiseBurst(ac, bus, now, "white", 0.25, 0.14, "bandpass", 1400, 0.7, stops, 3);
  void cue;
  return handle(stops);
});

define("title-chime", ({ audioContext: ac, output, cue }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const bus = withReverb(ac, output, 0.6, 0.55, 2.6, 2.8, 11, 0.02);
  const seed = cue.id.charCodeAt(cue.id.length - 1) || 1;
  musicBox(ac, bus, now, 1174.66, 0.16, 1.3, stops, "sine");
  musicBox(ac, bus, now + 0.09, 1760, 0.1, 1.1, stops, "sine");
  musicBox(ac, bus, now + 0.19, 2349.32, 0.06, 0.9, stops, "sine");
  noiseBurst(ac, bus, now - 0.05, "white", 0.8, 0.04, "highpass", 3200, 0.5, stops, 5 + seed);
  return handle(stops);
});

/* ---------- hutong ---------- */

define("hutong-amb", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const remain = Math.max(0.5, cue.end - cue.start - offset);
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + Math.min(1.0, remain * 0.3));
  bus.gain.setValueAtTime(1, now + Math.max(0.2, remain - 0.8));
  bus.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  // evening wind through the alley
  playNoise(ac, bus, { kind: "brown", seed: 12, when: now, dur: remain, gain: 0.22, attack: 1.2, hold: remain - 1.4, filterType: "lowpass", freq: 420, q: 0.4, tremoloHz: 0.13, tremoloDepth: 0.4 }, stops);
  playNoise(ac, bus, { kind: "pink", seed: 16, when: now, dur: remain, gain: 0.09, attack: 1.5, hold: remain - 1.6, filterType: "bandpass", freq: 880, q: 0.5, tremoloHz: 0.21, tremoloDepth: 0.5 }, stops);
  // the low hum of the city
  playTone(ac, bus, { type: "sine", freq: 55, when: now, dur: remain, gain: 0.07, attack: 1.0, hold: remain - 1.2 }, stops);
  playTone(ac, bus, { type: "sine", freq: 82.41, when: now, dur: remain, gain: 0.035, attack: 1.0, hold: remain - 1.2 }, stops);
  // sparrows far up in the eaves
  const r = rng(5);
  for (let t = 0.8; t < remain - 0.5; t += 1.6 + r() * 2.4) {
    const w = now + t;
    playTone(ac, bus, { type: "sine", freq: 2200 + r() * 900, freqEnd: 3200 + r() * 500, when: w, dur: 0.09, gain: 0.018, attack: 0.01 }, stops);
    if (r() > 0.4) playTone(ac, bus, { type: "sine", freq: 2600 + r() * 700, freqEnd: 2100, when: w + 0.13, dur: 0.08, gain: 0.014, attack: 0.01 }, stops);
  }
  return handle(stops);
});

define("hutong-footstep", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.005;
  noiseBurst(ac, output, now, "brown", 0.13, 0.34, "lowpass", 310, 0.8, stops, 21 + Math.floor(now * 7) % 5);
  playTone(ac, output, { type: "sine", freq: 92, freqEnd: 58, when: now, dur: 0.11, gain: 0.15, attack: 0.004 }, stops);
  noiseBurst(ac, output, now, "white", 0.045, 0.08, "bandpass", 1700, 1.1, stops, 6);
  return handle(stops);
});

define("bike-bell", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const bus = withReverb(ac, output, 0.8, 0.3, 1.2, 2.4, 14, 0.01);
  for (const [t, g] of [[0, 0.2], [0.14, 0.16], [0.3, 0.2]] as Array<[number, number]>) {
    playTone(ac, bus, { type: "sine", freq: 2090, when: now + t, dur: 0.7, gain: g, attack: 0.003 }, stops);
    playTone(ac, bus, { type: "sine", freq: 3140, when: now + t, dur: 0.5, gain: g * 0.5, attack: 0.003 }, stops);
    playTone(ac, bus, { type: "sine", freq: 5230, when: now + t, dur: 0.32, gain: g * 0.22, attack: 0.002 }, stops);
  }
  return handle(stops);
});

define("door-creak", ({ audioContext: ac, output, cue }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const dur = Math.min(1.7, cue.end - cue.start);
  const bus = withReverb(ac, output, 0.8, 0.35, 1.6, 2.2, 19, 0.015);
  const o = ac.createOscillator();
  o.type = "sawtooth";
  o.frequency.setValueAtTime(190, now);
  o.frequency.linearRampToValueAtTime(132, now + dur * 0.45);
  o.frequency.linearRampToValueAtTime(240, now + dur * 0.72);
  o.frequency.linearRampToValueAtTime(170, now + dur);
  const f = filter(ac, bus, "bandpass", 720, 3.2);
  const env = gain(ac, f, 0.0001);
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.17, now + 0.18);
  env.gain.setValueAtTime(0.14, now + dur * 0.55);
  env.gain.linearRampToValueAtTime(0.22, now + dur * 0.78);
  env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  const lfo = ac.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 7.3;
  const lg = ac.createGain();
  lg.gain.value = 0.07;
  lfo.connect(lg);
  lg.connect(env.gain);
  lfo.start(now);
  lfo.stop(now + dur + 0.05);
  track(stops, lfo);
  track(stops, o);
  o.connect(env);
  o.start(now);
  o.stop(now + dur + 0.05);
  noiseBurst(ac, bus, now, "pink", dur * 0.9, 0.05, "bandpass", 500, 1.5, stops, 8, 380, 0.2);
  return handle(stops);
});

/* ---------- collector's house ---------- */

const D_MAJOR_MELODY: number[][] = [
  [293.66, 369.99, 440.0, 369.99],
  [493.88, 440.0, 369.99, 293.66],
  [392.0, 493.88, 587.33, 493.88],
  [440.0, 329.63, 440.0, 493.88],
];

const CHORDS: Record<string, number[]> = {
  D: [146.83, 220.0, 293.66, 369.99],
  Bm: [123.47, 185.0, 246.94, 293.66, 369.99],
  G: [98.0, 196.0, 246.94, 293.66, 392.0],
  A: [110.0, 164.81, 220.0, 277.18, 329.63],
};

define("collector-music", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.02;
  const total = cue.end - cue.start;
  const master = gain(ac, output, 0.0001);
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(1, now + 1.6);
  master.gain.setValueAtTime(1, now + Math.max(1.8, total - offset - 2.4));
  master.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(2.0, total - offset));
  const echo = makeEchoBus(ac, master, 0.3, 0.37, 0.27);
  const beat = 1.12;
  const bar = beat * 4;
  const progression = ["D", "Bm", "G", "A", "D", "Bm", "G", "A", "G", "A", "D"];
  for (let i = 0; i < progression.length; i++) {
    const bs = i * bar;
    const be = bs + bar + 0.8;
    if (be < offset - 0.2) continue;
    const when = now + Math.max(0, bs - offset);
    const dur = Math.max(0.6, Math.min(bar + 0.9, total - Math.max(offset, bs)));
    const chord = CHORDS[progression[i]!]!;
    const padLevel = 0.09;
    playSawPad(ac, master, when, dur + 0.4, chord, padLevel, 680, stops, bs >= offset ? 1.1 : 0.25, 1.5);
    // sparse music-box melody
    const melody = D_MAJOR_MELODY[i % 4]!;
    const variation = i >= 8 ? [1.0, 0.0, 1.0, 0.0] : [1, 1, 1, 1];
    for (let k = 0; k < melody.length; k++) {
      if (!variation[k]) continue;
      const nt = bs + k * beat + 0.02;
      if (nt < offset - 0.05) continue;
      const w = now + Math.max(0, nt - offset);
      musicBox(ac, echo, w, melody[k]!, 0.15, 2.6, stops, "triangle");
    }
    if (i >= 8) {
      const nt = bs + 2.5 * beat;
      if (nt >= offset - 0.05) musicBox(ac, echo, now + Math.max(0, nt - offset), chord[chord.length - 1]! * 2, 0.075, 2.2, stops, "sine");
    }
  }
  // low warm bass pulse each bar
  for (let i = 0; i < progression.length; i++) {
    const bs = i * bar;
    if (bs + bar < offset) continue;
    const when = now + Math.max(0, bs - offset);
    playTone(ac, master, { type: "sine", freq: CHORDS[progression[i]!]![0]! / 2, when, dur: bar + 0.4, gain: 0.1, attack: 0.25, hold: bar - 0.2 }, stops);
  }
  return handle(stops);
});

define("collector-amb", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const remain = Math.max(0.5, cue.end - cue.start - offset);
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + 0.8);
  bus.gain.setValueAtTime(1, now + Math.max(0.2, remain - 1.0));
  bus.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  // old house room tone
  playNoise(ac, bus, { kind: "brown", seed: 31, when: now, dur: remain, gain: 0.2, attack: 1.0, hold: remain - 1.2, filterType: "lowpass", freq: 520, q: 0.4, tremoloHz: 0.09, tremoloDepth: 0.3 }, stops);
  playNoise(ac, bus, { kind: "pink", seed: 33, when: now, dur: remain, gain: 0.045, attack: 1.0, hold: remain - 1.2, filterType: "bandpass", freq: 1600, q: 0.5 }, stops);
  playTone(ac, bus, { type: "sine", freq: 50, when: now, dur: remain, gain: 0.035, attack: 0.8, hold: remain - 1.0 }, stops);
  // an old clock, steady
  for (let t = 0.3; t < remain - 0.4; t += 1.0) {
    const local = offset + t;
    const tick = Math.floor(local) % 2 === 0;
    const w = now + t;
    playTone(ac, bus, { type: tick ? "square" : "triangle", freq: tick ? 1900 : 1550, when: w, dur: 0.035, gain: 0.03, attack: 0.002 }, stops);
    noiseBurst(ac, bus, w, "white", 0.025, 0.026, "bandpass", tick ? 2400 : 1900, 1.5, stops, 4);
  }
  // occasional settling timber
  for (const t of [7.4, 19.6, 31.2, 43.4, 49.1]) {
    if (t < offset - 0.3 || t > offset + remain - 0.5) continue;
    const w = now + Math.max(0, t - offset);
    playTone(ac, bus, { type: "sawtooth", freq: 68, freqEnd: 52, when: w, dur: 0.55, gain: 0.03, attack: 0.18 } as unknown as ToneOpts, stops);
  }
  return handle(stops);
});

define("ceramic-clink", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const bus = withReverb(ac, output, 0.85, 0.22, 1.0, 2.6, 23, 0.008);
  playTone(ac, bus, { type: "sine", freq: 2460, when: now, dur: 0.3, gain: 0.2, attack: 0.002 }, stops);
  playTone(ac, bus, { type: "sine", freq: 3710, when: now, dur: 0.22, gain: 0.1, attack: 0.002 }, stops);
  playTone(ac, bus, { type: "sine", freq: 4840, when: now, dur: 0.14, gain: 0.04, attack: 0.002 }, stops);
  noiseBurst(ac, bus, now, "white", 0.04, 0.08, "bandpass", 3000, 1.5, stops, 7);
  return handle(stops);
});

define("meteor-clack", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const bus = withReverb(ac, output, 0.85, 0.2, 0.85, 2.8, 29, 0.006);
  noiseBurst(ac, bus, now, "white", 0.055, 0.22, "bandpass", 1350, 2.2, stops, 17);
  playTone(ac, bus, { type: "sine", freq: 430, when: now, dur: 0.09, gain: 0.15, attack: 0.002 }, stops);
  playTone(ac, bus, { type: "triangle", freq: 1880, when: now, dur: 0.05, gain: 0.06, attack: 0.001 }, stops);
  return handle(stops);
});

define("phone-tap", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.006;
  noiseBurst(ac, output, now, "white", 0.025, 0.12, "bandpass", 2100, 2.0, stops, 3);
  playTone(ac, output, { type: "sine", freq: 1320, when: now, dur: 0.06, gain: 0.08, attack: 0.002 }, stops);
  return handle(stops);
});

define("pay-chime", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const bus = withReverb(ac, output, 0.75, 0.3, 1.4, 2.8, 31, 0.01);
  playTone(ac, bus, { type: "sine", freq: 880, when: now, dur: 0.42, gain: 0.18, attack: 0.005 }, stops);
  playTone(ac, bus, { type: "sine", freq: 1320, when: now + 0.13, dur: 0.55, gain: 0.16, attack: 0.005 }, stops);
  playTone(ac, bus, { type: "sine", freq: 1760, when: now + 0.26, dur: 0.6, gain: 0.1, attack: 0.005 }, stops);
  return handle(stops);
});

/* ---------- strategy room ---------- */

define("strategy-amb", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const remain = Math.max(0.5, cue.end - cue.start - offset);
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + 0.9);
  bus.gain.setValueAtTime(1, now + Math.max(0.2, remain - 1.2));
  bus.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  playNoise(ac, bus, { kind: "brown", seed: 41, when: now, dur: remain, gain: 0.18, attack: 1.0, hold: remain - 1.2, filterType: "lowpass", freq: 380, q: 0.5 }, stops);
  playTone(ac, bus, { type: "sine", freq: 50, when: now, dur: remain, gain: 0.06, attack: 1.0, hold: remain - 1.2 }, stops);
  playTone(ac, bus, { type: "sawtooth", freq: 100, when: now, dur: remain, gain: 0.02, attack: 1.0, hold: remain - 1.2 } as unknown as ToneOpts, stops);
  // hologram projector whine
  playTone(ac, bus, { type: "sine", freq: 3160, when: now, dur: remain, gain: 0.009, attack: 1.2, hold: remain - 1.4, vibHz: 0.6, vibDepth: 14 }, stops);
  playTone(ac, bus, { type: "sine", freq: 4740, when: now, dur: remain, gain: 0.004, attack: 1.2, hold: remain - 1.4, vibHz: 0.4, vibDepth: 9 }, stops);
  playNoise(ac, bus, { kind: "pink", seed: 43, when: now, dur: remain, gain: 0.04, attack: 1.2, hold: remain - 1.4, filterType: "bandpass", freq: 2100, q: 0.4, tremoloHz: 0.23, tremoloDepth: 0.5 }, stops);
  return handle(stops);
});

define("strategy-beep", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  playTone(ac, output, { type: "sine", freq: 1040, when: now, dur: 0.085, gain: 0.11, attack: 0.004, hold: 0.045 }, stops);
  playTone(ac, output, { type: "sine", freq: 1560, when: now + 0.11, dur: 0.11, gain: 0.09, attack: 0.004, hold: 0.05 }, stops);
  noiseBurst(ac, output, now, "white", 0.05, 0.03, "highpass", 4200, 0.6, stops, 5);
  return handle(stops);
});

/* ---------- workshop ---------- */

define("workshop-amb", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const remain = Math.max(0.5, cue.end - cue.start - offset);
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + 0.6);
  bus.gain.setValueAtTime(1, now + Math.max(0.2, remain - 0.8));
  bus.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  playNoise(ac, bus, { kind: "brown", seed: 51, when: now, dur: remain, gain: 0.16, attack: 0.5, hold: remain - 0.8, filterType: "lowpass", freq: 450, q: 0.4 }, stops);
  playTone(ac, bus, { type: "sawtooth", freq: 50, when: now, dur: remain, gain: 0.03, attack: 0.5, hold: remain - 0.8 } as unknown as ToneOpts, stops);
  playTone(ac, bus, { type: "sine", freq: 100, when: now, dur: remain, gain: 0.045, attack: 0.5, hold: remain - 0.8 }, stops);
  playTone(ac, bus, { type: "sine", freq: 3150, when: now, dur: remain, gain: 0.007, attack: 0.5, hold: remain - 0.8 }, stops);
  return handle(stops);
});

define("button-beep", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.005;
  noiseBurst(ac, output, now, "white", 0.022, 0.12, "bandpass", 2500, 2, stops, 3);
  playTone(ac, output, { type: "square", freq: 1760, when: now + 0.025, dur: 0.1, gain: 0.045, attack: 0.003 }, stops);
  return handle(stops);
});

define("lathe-hum", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const remain = Math.max(0.4, cue.end - cue.start - offset);
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + 0.9);
  bus.gain.setValueAtTime(1, now + Math.max(0.2, remain - 0.45));
  bus.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  playTone(ac, bus, { type: "sawtooth", freq: 50, when: now, dur: remain, gain: 0.045, attack: 0.8, hold: remain - 1.0 } as unknown as ToneOpts, stops);
  playTone(ac, bus, { type: "sine", freq: 100, when: now, dur: remain, gain: 0.14, attack: 0.8, hold: remain - 1.0 }, stops);
  playTone(ac, bus, { type: "sine", freq: 600, freqEnd: 610, when: now, dur: remain, gain: 0.022, attack: 1.2, hold: remain - 1.4, vibHz: 8.3, vibDepth: 18 }, stops);
  playTone(ac, bus, { type: "triangle", freq: 1200, when: now, dur: remain, gain: 0.011, attack: 1.2, hold: remain - 1.4, vibHz: 11, vibDepth: 26 }, stops);
  playNoise(ac, bus, { kind: "pink", seed: 61, when: now, dur: remain, gain: 0.12, attack: 0.8, hold: remain - 1.0, filterType: "bandpass", freq: 950, q: 0.7, tremoloHz: 24, tremoloDepth: 0.2 }, stops);
  playNoise(ac, bus, { kind: "white", seed: 63, when: now, dur: remain, gain: 0.035, attack: 0.8, hold: remain - 1.0, filterType: "highpass", freq: 4200, q: 0.6 }, stops);
  return handle(stops);
});

define("lathe-cut", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const remain = Math.max(0.4, cue.end - cue.start - offset);
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + 0.25);
  bus.gain.setValueAtTime(1, now + Math.max(0.25, remain - 0.5));
  bus.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  // grinding chatter: bandpassed noise at tool contact
  playNoise(ac, bus, { kind: "white", seed: 67, when: now, dur: remain, gain: 0.24, attack: 0.2, hold: remain - 0.45, filterType: "bandpass", freq: 2700, freqEnd: 2300, q: 4.5, tremoloHz: 41, tremoloDepth: 0.65 }, stops);
  playNoise(ac, bus, { kind: "pink", seed: 69, when: now, dur: remain, gain: 0.25, attack: 0.2, hold: remain - 0.45, filterType: "bandpass", freq: 780, q: 1.8, tremoloHz: 27, tremoloDepth: 0.45 }, stops);
  // squeal of iron on carbide
  const sq = ac.createOscillator();
  sq.type = "sawtooth";
  sq.frequency.setValueAtTime(3020, now);
  sq.frequency.linearRampToValueAtTime(3170, now + 1.5);
  sq.frequency.linearRampToValueAtTime(2890, now + 3.4);
  sq.frequency.linearRampToValueAtTime(3230, now + 5.2);
  sq.frequency.linearRampToValueAtTime(2980, now + 7.0);
  sq.frequency.linearRampToValueAtTime(3110, now + remain);
  const sqF = filter(ac, bus, "bandpass", 3060, 14);
  const sqG = gain(ac, sqF, 0.0001);
  sqG.gain.setValueAtTime(0.0001, now);
  sqG.gain.linearRampToValueAtTime(0.12, now + 0.4);
  sqG.gain.setValueAtTime(0.1, now + Math.max(0.5, remain - 0.6));
  sqG.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  const vib = ac.createOscillator();
  vib.frequency.value = 5.6;
  const vg = ac.createGain();
  vg.gain.value = 0.04;
  vib.connect(vg);
  vg.connect(sqG.gain);
  vib.start(now);
  vib.stop(now + remain + 0.05);
  track(stops, vib);
  track(stops, sq);
  sq.connect(sqG);
  sq.start(now);
  sq.stop(now + remain + 0.05);
  // coolant hiss
  playNoise(ac, bus, { kind: "white", seed: 71, when: now, dur: remain, gain: 0.055, attack: 0.3, hold: remain - 0.5, filterType: "highpass", freq: 5200, q: 0.8 }, stops);
  // periodic heavy chip snap
  for (let t = 0.7; t < remain - 0.4; t += 1.85) {
    noiseBurst(ac, bus, now + t, "white", 0.055, 0.18, "bandpass", 1900, 2.2, stops, 17 + Math.floor(t * 10));
    playTone(ac, bus, { type: "triangle", freq: 1320, freqEnd: 900, when: now + t, dur: 0.07, gain: 0.07, attack: 0.002 }, stops);
  }
  return handle(stops);
});

define("lathe-stop", ({ audioContext: ac, output, cue }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const dur = Math.min(1.3, cue.end - cue.start);
  playTone(ac, output, { type: "sawtooth", freq: 440, freqEnd: 55, when: now, dur, gain: 0.08, attack: 0.02 } as unknown as ToneOpts, stops);
  playTone(ac, output, { type: "sine", freq: 120, freqEnd: 48, when: now, dur: dur * 0.9, gain: 0.16, attack: 0.02 }, stops);
  noiseBurst(ac, output, now, "pink", dur, 0.16, "bandpass", 1400, 0.8, stops, 73, 380, 0.08);
  return handle(stops);
});

define("tool-clink", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const bus = withReverb(ac, output, 0.85, 0.22, 1.0, 2.5, 37, 0.008);
  playTone(ac, bus, { type: "sine", freq: 2860, when: now, dur: 0.36, gain: 0.16, attack: 0.002 }, stops);
  playTone(ac, bus, { type: "sine", freq: 4300, when: now, dur: 0.22, gain: 0.08, attack: 0.002 }, stops);
  noiseBurst(ac, bus, now, "white", 0.035, 0.12, "bandpass", 3600, 2.0, stops, 5);
  return handle(stops);
});

/* ---------- basement ---------- */

define("basement-amb", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const remain = Math.max(0.5, cue.end - cue.start - offset);
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + 0.8);
  bus.gain.setValueAtTime(1, now + Math.max(0.2, remain - 1.0));
  bus.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  playNoise(ac, bus, { kind: "brown", seed: 81, when: now, dur: remain, gain: 0.24, attack: 0.9, hold: remain - 1.1, filterType: "lowpass", freq: 260, q: 0.5 }, stops);
  // transformer hum and bare bulb buzz
  playTone(ac, bus, { type: "sawtooth", freq: 50, when: now, dur: remain, gain: 0.035, attack: 0.8, hold: remain - 1.0 } as unknown as ToneOpts, stops);
  playTone(ac, bus, { type: "sine", freq: 100, when: now, dur: remain, gain: 0.05, attack: 0.8, hold: remain - 1.0 }, stops);
  playTone(ac, bus, { type: "square", freq: 200, when: now, dur: remain, gain: 0.006, attack: 0.8, hold: remain - 1.0 } as unknown as ToneOpts, stops);
  playNoise(ac, bus, { kind: "white", seed: 83, when: now, dur: remain, gain: 0.012, attack: 0.8, hold: remain - 1.0, filterType: "highpass", freq: 3600, q: 0.6, tremoloHz: 0.37, tremoloDepth: 0.6 }, stops);
  // water in a pipe
  for (let t = 2.5; t < remain - 0.6; t += 6.3) {
    playTone(ac, bus, { type: "sine", freq: 330, freqEnd: 250, when: now + t, dur: 0.16, gain: 0.04, attack: 0.01 }, stops);
  }
  return handle(stops);
});

define("tip-pop", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.005;
  const bus = withReverb(ac, output, 0.88, 0.15, 0.5, 2.4, 43, 0.004);
  noiseBurst(ac, bus, now, "white", 0.05, 0.2, "bandpass", 2800, 2.6, stops, 11);
  playTone(ac, bus, { type: "triangle", freq: 1420, freqEnd: 920, when: now, dur: 0.075, gain: 0.1, attack: 0.002 }, stops);
  playTone(ac, bus, { type: "sine", freq: 520, when: now + 0.015, dur: 0.07, gain: 0.055, attack: 0.002 }, stops);
  return handle(stops);
});

define("glue-squelch", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  playNoise(ac, output, { kind: "pink", seed: 47, when: now, dur: 0.15, gain: 0.12, attack: 0.02, filterType: "bandpass", freq: 420, freqEnd: 760, q: 3.0 }, stops);
  playTone(ac, output, { type: "sine", freq: 260, freqEnd: 390, when: now, dur: 0.11, gain: 0.045, attack: 0.02 }, stops);
  return handle(stops);
});

define("insert-click", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.006;
  const bus = withReverb(ac, output, 0.86, 0.16, 0.6, 2.4, 47, 0.004);
  noiseBurst(ac, bus, now, "white", 0.04, 0.2, "bandpass", 1700, 1.8, stops, 13);
  playTone(ac, bus, { type: "triangle", freq: 660, freqEnd: 420, when: now, dur: 0.08, gain: 0.11, attack: 0.002 }, stops);
  playTone(ac, bus, { type: "sine", freq: 1960, when: now + 0.02, dur: 0.045, gain: 0.06, attack: 0.002 }, stops);
  return handle(stops);
});

define("mag-load", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const bus = withReverb(ac, output, 0.86, 0.18, 0.7, 2.4, 51, 0.005);
  noiseBurst(ac, bus, now, "white", 0.07, 0.14, "bandpass", 1200, 1.4, stops, 9, 700, 0.015);
  noiseBurst(ac, bus, now + 0.34, "white", 0.045, 0.24, "bandpass", 1900, 2.2, stops, 15);
  playTone(ac, bus, { type: "triangle", freq: 540, freqEnd: 330, when: now + 0.34, dur: 0.09, gain: 0.14, attack: 0.002 }, stops);
  playTone(ac, bus, { type: "sine", freq: 188, when: now + 0.35, dur: 0.1, gain: 0.08, attack: 0.002 }, stops);
  return handle(stops);
});

define("basement-gunshot", ({ audioContext: ac, output, cue }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.004;
  const seed = 100 + (cue.id.charCodeAt(cue.id.length - 1) || 1);
  const r = rng(seed);
  const bus = withReverb(ac, output, 0.85, 0.95, 1.7, 2.35, 53, 0.022);
  // initial crack
  noiseBurst(ac, bus, now, "white", 0.11, 0.9, "highpass", 700, 0.7, stops, seed, 300, 0.001);
  noiseBurst(ac, bus, now, "white", 0.2, 0.7, "bandpass", 1900, 0.8, stops, seed + 3, 600, 0.001);
  // chest-thumping boom
  playTone(ac, bus, { type: "sine", freq: 132 - r() * 12, freqEnd: 40, when: now, dur: 0.34, gain: 0.95, attack: 0.002 }, stops);
  playTone(ac, bus, { type: "triangle", freq: 86, freqEnd: 34, when: now, dur: 0.5, gain: 0.5, attack: 0.002 }, stops);
  // low room bloom
  noiseBurst(ac, bus, now + 0.01, "brown", 0.75, 0.85, "lowpass", 280, 0.7, stops, seed + 5, 140, 0.012);
  // splashy mid echoes from tiled brick
  noiseBurst(ac, bus, now + 0.045, "pink", 0.55, 0.3, "bandpass", 900, 0.9, stops, seed + 7, 500, 0.01);
  // ear-splitting hiss
  playTone(ac, bus, { type: "sine", freq: 6300, when: now + 0.01, dur: 0.9, gain: 0.035, attack: 0.01 }, stops);
  return handle(stops);
});

define("ear-ring", ({ audioContext: ac, output, cue }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const dur = Math.max(1.0, cue.end - cue.start);
  playTone(ac, output, { type: "sine", freq: 6240, when: now, dur, gain: 0.03, attack: 0.08 }, stops);
  playTone(ac, output, { type: "sine", freq: 5320, when: now, dur: dur * 0.8, gain: 0.015, attack: 0.15 }, stops);
  return handle(stops);
});

define("beef-slice", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  playNoise(ac, output, { kind: "pink", seed: 57, when: now, dur: 0.18, gain: 0.13, attack: 0.02, filterType: "bandpass", freq: 1100, freqEnd: 620, q: 1.4 }, stops);
  playTone(ac, output, { type: "sine", freq: 150, freqEnd: 92, when: now + 0.02, dur: 0.14, gain: 0.05, attack: 0.02 }, stops);
  return handle(stops);
});

/* ================================================================== */
/* factories: orbit, breathing, radio, gunplay, music beds             */
/* ================================================================== */

define("space-amb", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const total = cue.end - cue.start;
  const remain = Math.max(0.3, total - offset);
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + Math.min(1.5, remain * 0.3));
  bus.gain.setValueAtTime(1, now + Math.max(0.3, remain - 2.5));
  bus.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  // the vacuum is not silent: it is the lowest drone in the room
  playTone(ac, bus, { type: "sine", freq: 36.71, when: now, dur: remain, gain: 0.24, attack: 1.5, hold: remain - 3.0 }, stops);
  playTone(ac, bus, { type: "sine", freq: 55.0, when: now, dur: remain, gain: 0.1, attack: 2.0, hold: remain - 3.4, vibHz: 0.07, vibDepth: 0.8 }, stops);
  playNoise(ac, bus, { kind: "brown", seed: 91, when: now, dur: remain, gain: 0.1, attack: 2.0, hold: remain - 3.0, filterType: "lowpass", freq: 140, q: 0.4 }, stops);
  playNoise(ac, bus, { kind: "pink", seed: 93, when: now, dur: remain, gain: 0.012, attack: 3.0, hold: remain - 4.0, filterType: "bandpass", freq: 3600, q: 0.3, tremoloHz: 0.11, tremoloDepth: 0.6 }, stops);
  return handle(stops);
});

define("suit-breath", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const total = cue.end - cue.start;
  const period = 5.8;
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + 0.8);
  bus.gain.setValueAtTime(1, now + Math.max(0.2, total - offset - 1.2));
  bus.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.3, total - offset));

  // helmet life-support hum
  playTone(ac, bus, { type: "sine", freq: 60, when: now, dur: Math.max(0.4, total - offset), gain: 0.035, attack: 0.9, hold: Math.max(0.1, total - offset - 1.2) }, stops);
  playTone(ac, bus, { type: "triangle", freq: 180, when: now, dur: Math.max(0.4, total - offset), gain: 0.009, attack: 0.9, hold: Math.max(0.1, total - offset - 1.2) }, stops);
  playNoise(ac, bus, { kind: "pink", seed: 97, when: now, dur: Math.max(0.4, total - offset), gain: 0.035, attack: 0.9, hold: Math.max(0.1, total - offset - 1.2), filterType: "bandpass", freq: 1200, q: 0.5 }, stops);

  // breath cycles: inhale, brief hold, exhale, rest
  const first = Math.floor(offset / period);
  const last = Math.ceil((offset + total) / period) + 1;
  for (let k = first - 1; k <= last; k++) {
    for (const [kind, startLocal, dur, level, fc] of [
      ["in", k * period + 0.35, 1.65, 0.24, 520],
      ["out", k * period + 2.65, 2.15, 0.19, 350],
    ] as Array<[string, number, number, number, number]>) {
      const endLocal = startLocal + dur;
      if (endLocal < offset + 0.05 || startLocal > offset + total - 0.2) continue;
      const s = Math.max(startLocal, offset);
      const e = Math.min(endLocal, offset + total - 0.05);
      const w = now + Math.max(0, s - offset);
      const d = Math.max(0.2, e - s);
      const atk = startLocal >= offset ? dur * 0.34 : 0.14;
      playNoise(ac, bus, {
        kind: "white",
        seed: kind === "in" ? 101 : 103,
        when: w,
        dur: d,
        gain: level,
        attack: atk,
        hold: Math.max(0, d - atk - dur * 0.34),
        filterType: "bandpass",
        freq: fc,
        freqEnd: kind === "in" ? 780 : 260,
        q: 1.1,
        filter2Type: "lowpass",
        freq2: 1800,
      }, stops);
    }
  }
  return handle(stops);
});

define("radio-chirp", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const bus = filter(ac, output, "bandpass", 1500, 0.8);
  playTone(ac, bus, { type: "square", freq: 1180, when: now, dur: 0.075, gain: 0.09, attack: 0.004, hold: 0.035 }, stops);
  playTone(ac, bus, { type: "square", freq: 1480, when: now + 0.09, dur: 0.075, gain: 0.085, attack: 0.004, hold: 0.03 }, stops);
  noiseBurst(ac, output, now - 0.04, "white", 0.25, 0.05, "bandpass", 2300, 1.2, stops, 5, 1700, 0.01);
  return handle(stops);
});

define("radio-static", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const remain = Math.max(0.3, cue.end - cue.start - offset);
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + 0.15);
  bus.gain.setValueAtTime(1, now + Math.max(0.1, remain - 0.3));
  bus.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  playNoise(ac, bus, { kind: "white", seed: 107, when: now, dur: remain, gain: 0.085, attack: 0.12, hold: remain - 0.3, filterType: "bandpass", freq: 2050, q: 0.9, tremoloHz: 0.7, tremoloDepth: 0.25 }, stops);
  playNoise(ac, bus, { kind: "pink", seed: 109, when: now, dur: remain, gain: 0.05, attack: 0.12, hold: remain - 0.3, filterType: "bandpass", freq: 700, q: 0.7 }, stops);
  const r = rng(cue.id.length * 13 + 5);
  for (let t = 0.35; t < remain - 0.2; t += 0.55 + r() * 0.6) {
    noiseBurst(ac, bus, now + t, "white", 0.03 + r() * 0.025, 0.08, "bandpass", 1800 + r() * 1300, 1.5, stops, 2 + Math.floor(r() * 9));
  }
  return handle(stops);
});

define("glove-release", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  noiseBurst(ac, output, now, "white", 0.42, 0.09, "highpass", 1900, 0.8, stops, 13, 4200, 0.03);
  noiseBurst(ac, output, now, "pink", 0.1, 0.18, "bandpass", 780, 2.2, stops, 15);
  playTone(ac, output, { type: "sine", freq: 150, freqEnd: 96, when: now + 0.01, dur: 0.12, gain: 0.12, attack: 0.004 }, stops);
  playTone(ac, output, { type: "sine", freq: 2260, when: now + 0.22, dur: 0.08, gain: 0.03, attack: 0.003 }, stops);
  return handle(stops);
});

define("pistol-draw", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  noiseBurst(ac, output, now, "white", 0.28, 0.1, "bandpass", 2100, 2.6, stops, 17, 3600, 0.06);
  noiseBurst(ac, output, now + 0.27, "white", 0.045, 0.2, "bandpass", 2400, 2, stops, 19);
  playTone(ac, output, { type: "triangle", freq: 420, freqEnd: 250, when: now + 0.27, dur: 0.08, gain: 0.1, attack: 0.002 }, stops);
  return handle(stops);
});

define("scope-attach", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  for (const [t, f, g] of [[0, 2300, 0.16], [0.13, 1850, 0.24]] as Array<[number, number, number]>) {
    noiseBurst(ac, output, now + t, "white", 0.035, g, "bandpass", f, 2.4, stops, 23 + Math.round(t * 100));
    playTone(ac, output, { type: "triangle", freq: f * 0.55, freqEnd: f * 0.32, when: now + t, dur: 0.06, gain: g * 0.55, attack: 0.002 }, stops);
    playTone(ac, output, { type: "sine", freq: 3100, when: now + t + 0.015, dur: 0.07, gain: 0.035, attack: 0.002 }, stops);
  }
  return handle(stops);
});

define("mag-insert", ({ audioContext: ac, output }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  noiseBurst(ac, output, now, "white", 0.07, 0.1, "bandpass", 1600, 2.0, stops, 27, 900, 0.02);
  noiseBurst(ac, output, now + 0.16, "white", 0.045, 0.22, "bandpass", 2000, 2.2, stops, 29);
  playTone(ac, output, { type: "triangle", freq: 600, freqEnd: 360, when: now + 0.16, dur: 0.08, gain: 0.13, attack: 0.002 }, stops);
  playTone(ac, output, { type: "sine", freq: 1900, when: now + 0.185, dur: 0.045, gain: 0.05, attack: 0.002 }, stops);
  return handle(stops);
});

/**
 * A shot fired in hard vacuum, heard only through the suit and the bones of the hand.
 * No air blast, no reverb, no echo. Just a muffled mechanical thud inside the helmet.
 */
define("vacuum-shot", ({ audioContext: ac, output, cue }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.004;
  const seed = cue.id.charCodeAt(cue.id.length - 1) + cue.id.charCodeAt(cue.id.length - 2) * 7;
  const r = rng(seed);
  // structure-borne thump through glove and forearm
  playTone(ac, output, { type: "sine", freq: 92 - r() * 8, freqEnd: 48, when: now, dur: 0.135, gain: 0.62, attack: 0.002 }, stops);
  playTone(ac, output, { type: "sine", freq: 142, freqEnd: 74, when: now, dur: 0.075, gain: 0.22, attack: 0.001 }, stops);
  playTone(ac, output, { type: "triangle", freq: 214, freqEnd: 128, when: now, dur: 0.1, gain: 0.09, attack: 0.002 }, stops);
  // slide, sear, hammer: tiny dry mechanics close to the ear
  noiseBurst(ac, output, now, "white", 0.032, 0.2, "bandpass", 2550, 2.4, stops, 5 + (seed % 7));
  noiseBurst(ac, output, now + 0.012, "white", 0.05, 0.1, "bandpass", 1350, 1.6, stops, 9 + (seed % 5));
  playTone(ac, output, { type: "square", freq: 330 - r() * 30, freqEnd: 210, when: now + 0.008, dur: 0.035, gain: 0.06, attack: 0.001 }, stops);
  playTone(ac, output, { type: "sine", freq: 3700 + r() * 400, when: now + 0.01, dur: 0.022, gain: 0.035, attack: 0.001 }, stops);
  // suit ring / body resonance
  playTone(ac, output, { type: "sine", freq: 310, when: now + 0.015, dur: 0.16, gain: 0.035, attack: 0.004 }, stops);
  return handle(stops);
});

define("impact-sub", ({ audioContext: ac, output, cue }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.004;
  const soft = cue.id.includes("soft");
  const g = soft ? 0.55 : 1;
  playTone(ac, output, { type: "sine", freq: 58, freqEnd: 28, when: now, dur: 1.15, gain: 0.62 * g, attack: 0.012 }, stops);
  playTone(ac, output, { type: "sine", freq: 116, freqEnd: 52, when: now, dur: 0.45, gain: 0.2 * g, attack: 0.008 }, stops);
  noiseBurst(ac, output, now, "brown", 0.9, 0.26 * g, "lowpass", 110, 0.5, stops, 11, 60, 0.03);
  playTone(ac, output, { type: "sine", freq: 4210, when: now + 0.01, dur: 0.75, gain: 0.022 * g, attack: 0.02 }, stops);
  return handle(stops);
});

define("radio-panic", ({ audioContext: ac, output, cue }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const dur = Math.min(4.0, cue.end - cue.start);
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + 0.15);
  bus.gain.setValueAtTime(1, now + dur - 0.5);
  bus.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  playNoise(ac, bus, { kind: "white", seed: 113, when: now, dur, gain: 0.09, attack: 0.12, hold: dur - 0.3, filterType: "bandpass", freq: 2400, q: 1.1, tremoloHz: 9.5, tremoloDepth: 0.5 }, stops);
  playNoise(ac, bus, { kind: "pink", seed: 115, when: now, dur, gain: 0.06, attack: 0.12, hold: dur - 0.3, filterType: "bandpass", freq: 880, q: 0.8, tremoloHz: 6.3, tremoloDepth: 0.4 }, stops);
  const r = rng(77);
  for (let t = 0.2; t < dur - 0.3; t += 0.32 + r() * 0.35) {
    noiseBurst(ac, bus, now + t, "white", 0.06, 0.1, "bandpass", 1700 + r() * 1500, 1.5, stops, 3 + (seedOr(r) % 9));
    playTone(ac, bus, { type: "square", freq: 520 + r() * 500, when: now + t, dur: 0.07, gain: 0.03, attack: 0.005 }, stops);
  }
  // muffled helmet alert
  playTone(ac, bus, { type: "sine", freq: 880, when: now + 0.6, dur: 0.19, gain: 0.035, attack: 0.01 }, stops);
  playTone(ac, bus, { type: "sine", freq: 880, when: now + 1.05, dur: 0.19, gain: 0.035, attack: 0.01 }, stops);
  playTone(ac, bus, { type: "sine", freq: 880, when: now + 1.5, dur: 0.19, gain: 0.03, attack: 0.01 }, stops);
  return handle(stops);
});

function seedOr(_r: () => number): number {
  return 5;
}

/* ---------- music beds ---------- */

define("orbit-theme", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.02;
  const total = cue.end - cue.start;
  const remain = Math.max(1.0, total - offset);
  const master = gain(ac, output, 0.0001);
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(1, now + 2.2);
  master.gain.setValueAtTime(1, now + Math.max(1.4, remain - 2.5));
  master.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  const echo = makeEchoBus(ac, master, 0.42, 0.52, 0.36);
  // low sine drone
  playTone(ac, master, { type: "sine", freq: 73.42, when: now, dur: remain, gain: 0.11, attack: 2.4, hold: remain - 4.0, vibHz: 0.08, vibDepth: 0.6 }, stops);
  playTone(ac, master, { type: "triangle", freq: 110.0, when: now, dur: remain, gain: 0.055, attack: 2.6, hold: remain - 4.2 }, stops);
  playTone(ac, master, { type: "sine", freq: 36.71, when: now, dur: remain, gain: 0.16, attack: 2.8, hold: remain - 4.2 }, stops);
  // glassy pad
  playSawPad(ac, master, now, remain, [293.66, 369.99, 440.0], 0.055, 840, stops, 3.2, 3.0, 1400);
  // slow air swell
  playNoise(ac, master, { kind: "pink", seed: 121, when: now, dur: remain, gain: 0.05, attack: 4.0, hold: remain - 6.0, filterType: "bandpass", freq: 1700, q: 0.5, tremoloHz: 0.09, tremoloDepth: 0.5 }, stops);
  playNoise(ac, master, { kind: "white", seed: 123, when: now, dur: remain, gain: 0.012, attack: 4.0, hold: remain - 6.0, filterType: "highpass", freq: 5200, q: 0.5, tremoloHz: 0.13, tremoloDepth: 0.5 }, stops);
  // distant bells, the collector's motif tilted toward the stars
  const events: Array<[number, number, number]> = [
    [2.8, 587.33, 0.18],
    [7.4, 440.0, 0.15],
    [11.6, 739.99, 0.17],
    [16.2, 659.25, 0.16],
    [21.0, 587.33, 0.19],
    [25.4, 493.88, 0.15],
    [29.8, 440.0, 0.15],
    [34.0, 739.99, 0.17],
    [38.4, 587.33, 0.18],
    [42.6, 659.25, 0.15],
    [46.8, 880.0, 0.13],
    [50.0, 587.33, 0.16],
  ];
  for (const [t, f, g] of events) {
    if (t + 1.5 < offset) continue;
    const w = now + Math.max(0, t - offset);
    musicBox(ac, echo, w, f, g, 4.4, stops, "sine");
  }
  playTone(ac, echo, { type: "sine", freq: 146.83, when: now + 0.5, dur: remain - 1.0, gain: 0.035, attack: 4.0 }, stops);
  return handle(stops);
});

define("tension-pulse", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.02;
  const total = cue.end - cue.start;
  const remain = Math.max(0.5, total - offset);
  const master = gain(ac, output, 0.0001);
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(1, now + 1.6);
  master.gain.setValueAtTime(1, now + Math.max(0.6, remain - 1.4));
  master.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  // a low interval that never quite resolves
  playTone(ac, master, { type: "sine", freq: 36.71, when: now, dur: remain, gain: 0.17, attack: 2.0, hold: remain - 3.0 }, stops);
  playTone(ac, master, { type: "triangle", freq: 73.42, when: now, dur: remain, gain: 0.06, attack: 2.0, hold: remain - 3.0 }, stops);
  playTone(ac, master, { type: "sine", freq: 77.78, when: now, dur: remain, gain: 0.03, attack: 2.5, hold: remain - 3.5 }, stops);
  // cold high air: two close, thin tones beating slowly
  const air = gain(ac, master, 0.0001);
  air.gain.setValueAtTime(0.0001, now);
  air.gain.linearRampToValueAtTime(0.034, now + Math.min(6.0, remain * 0.5));
  air.gain.setValueAtTime(0.034, now + Math.max(0.3, remain - 1.8));
  air.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  const airF = filter(ac, air, "bandpass", 2600, 6);
  for (const [f, g] of [[1244.51, 0.5], [1318.51, 0.35], [1864.66, 0.25]] as Array<[number, number]>) {
    const o = ac.createOscillator();
    o.type = "sawtooth";
    o.frequency.value = f;
    const og = gain(ac, airF, g * 0.32);
    o.connect(og);
    o.start(now);
    o.stop(now + remain + 0.05);
    stops.push(() => { try { o.stop(); } catch { /* ignore */ } });
  }
  // heartbeat, slowly quickening
  const first = Math.max(0, Math.floor(offset / 1.0) - 1);
  for (let k = first; k < 44; k++) {
    const bt = 0.45 + k * 1.0;
    if (bt > total - 0.3) break;
    if (bt + 0.5 < offset) continue;
    const w = now + Math.max(0, bt - offset);
    const prog = clamp(bt / total, 0, 1);
    const level = lerp(0.07, 0.16, prog * prog);
    playTone(ac, master, { type: "sine", freq: 52, freqEnd: 38, when: w, dur: 0.24, gain: level, attack: 0.012 }, stops);
    playTone(ac, master, { type: "sine", freq: 46, freqEnd: 34, when: w + 0.23, dur: 0.2, gain: level * 0.62, attack: 0.012 }, stops);
    noiseBurst(ac, master, w, "brown", 0.16, level * 0.35, "lowpass", 130, 0.6, stops, 31 + (k % 4), undefined, 0.012);
  }
  // high ticking counter
  for (let k = first * 2; k < 90; k++) {
    const tt = 0.95 + k * 0.5;
    if (tt > total - 0.2) break;
    if (tt < offset - 0.05) continue;
    const w = now + Math.max(0, tt - offset);
    playTone(ac, master, { type: "sine", freq: k % 2 === 0 ? 2200 : 1960, when: w, dur: 0.028, gain: 0.02, attack: 0.002 }, stops);
  }
  return handle(stops);
});

define("impact-swell", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const total = cue.end - cue.start;
  const remain = Math.max(0.6, total - offset);
  const master = gain(ac, output, 0.0001);
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(1, now + Math.min(1.2, remain * 0.2));
  master.gain.setValueAtTime(1, now + Math.max(0.4, remain - 2.4));
  master.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  // brassy cluster: D minor over a low D
  playSawPad(ac, master, now, remain, [73.42, 87.31, 110.0, 146.83], 0.23, 240, stops, 1.6, 2.2, 1500);
  playTone(ac, master, { type: "sine", freq: 36.71, when: now, dur: remain, gain: 0.42, attack: 1.4, hold: remain - 2.6 }, stops);
  playTone(ac, master, { type: "sine", freq: 73.42, when: now, dur: remain, gain: 0.2, attack: 1.4, hold: remain - 2.6 }, stops);
  // high anxious shimmer
  playSawPad(ac, master, now, remain, [622.25, 659.25, 932.33], 0.045, 1900, stops, 2.6, 2.2, 2900);
  playNoise(ac, master, { kind: "pink", seed: 131, when: now, dur: remain, gain: 0.06, attack: 2.0, hold: remain - 2.6, filterType: "bandpass", freq: 2100, q: 0.5, tremoloHz: 0.7, tremoloDepth: 0.35 }, stops);
  // low drums on the three arrival waves
  for (const [t, g] of [[0.05, 0.32], [2.6, 0.26], [5.2, 0.28], [6.8, 0.18]] as Array<[number, number]>) {
    if (t + 1.2 < offset) continue;
    const w = now + Math.max(0, t - offset);
    playTone(ac, master, { type: "sine", freq: 88, freqEnd: 38, when: w, dur: 0.9, gain: g, attack: 0.008 }, stops);
    noiseBurst(ac, master, w, "brown", 0.55, g * 0.7, "lowpass", 160, 0.6, stops, 17 + Math.round(t * 3), 80, 0.008);
  }
  return handle(stops);
});

define("aftermath-theme", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.02;
  const total = cue.end - cue.start;
  const master = gain(ac, output, 0.0001);
  const remain = Math.max(1.0, total - offset);
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(1, now + 1.8);
  master.gain.setValueAtTime(1, now + Math.max(1.8, remain - 4.4));
  master.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  const echo = makeEchoBus(ac, master, 0.36, 0.46, 0.31);
  const beat = 1.2;
  const bar = 4.8;
  const progression = ["D", "G", "Bm", "A", "D", "G", "Bm", "D"];
  const melodies: number[][] = [
    [293.66, 369.99, 440.0, 369.99],
    [493.88, 440.0, 392.0, 493.88],
    [587.33, 493.88, 440.0, 369.99],
    [329.63, 440.0, 554.37, 440.0],
    [293.66, 369.99, 440.0, 587.33],
    [493.88, 587.33, 440.0, 0],
    [369.99, 392.0, 440.0, 369.99],
    [293.66, 369.99, 440.0, 0],
  ];
  for (let i = 0; i < 8; i++) {
    const bs = i * bar;
    const be = bs + bar + 1.2;
    if (be < offset - 0.2) continue;
    const when = now + Math.max(0, bs - offset);
    const dur = Math.max(0.8, Math.min(bar + 1.1, total - Math.max(offset, bs)));
    const chord = CHORDS[progression[i]!]!;
    playSawPad(ac, master, when, dur + 0.4, chord, 0.085, 620, stops, bs >= offset ? 1.1 : 0.3, 1.8);
    playTone(ac, master, { type: "sine", freq: chord[0]! / 2, when, dur: dur + 0.3, gain: 0.1, attack: 0.4, hold: Math.max(0.1, dur - 0.4) }, stops);
    const mel = melodies[i]!;
    for (let k = 0; k < mel.length; k++) {
      const f = mel[k]!;
      if (!f) continue;
      const nt = bs + k * beat + 0.02 + (i >= 4 ? 0.06 : 0);
      if (nt < offset - 0.05) continue;
      musicBox(ac, echo, now + Math.max(0, nt - offset), f, 0.135 + (i >= 4 ? 0.015 : 0), 3.4, stops, "triangle");
    }
  }
  // final high D bell, the "star dust" note
  const finalT = 7 * bar + 2.0;
  if (finalT > offset - 0.05) {
    musicBox(ac, echo, now + Math.max(0, finalT - offset), 1174.66, 0.085, 5.5, stops, "sine");
    musicBox(ac, echo, now + Math.max(0, finalT - offset) + 0.42, 880.0, 0.06, 5.0, stops, "sine");
  }
  // warm low string bed
  playSawPad(ac, master, now, remain, [146.83, 220.0, 293.66], 0.055, 520, stops, 2.6, 3.0, 760);
  return handle(stops);
});

define("thruster-burn", ({ audioContext: ac, output, cue, offset }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const remain = Math.max(0.3, cue.end - cue.start - offset);
  const bus = gain(ac, output, 0.0001);
  bus.gain.setValueAtTime(0.0001, now);
  bus.gain.linearRampToValueAtTime(1, now + Math.min(0.25, remain * 0.3));
  bus.gain.setValueAtTime(1, now + Math.max(0.1, remain - 0.8));
  bus.gain.exponentialRampToValueAtTime(0.0001, now + remain);
  noiseBurst(ac, bus, now, "white", remain, 0.13, "bandpass", 1250, 0.65, stops, 137, 900, 0.2);
  noiseBurst(ac, bus, now, "pink", remain, 0.16, "lowpass", 520, 0.6, stops, 139, undefined, 0.2);
  playTone(ac, bus, { type: "sawtooth", freq: 68, when: now, dur: remain, gain: 0.05, attack: 0.25, hold: Math.max(0.1, remain - 0.9) } as unknown as ToneOpts, stops);
  return handle(stops);
});

define("shooting-star", ({ audioContext: ac, output, cue }) => {
  const stops: Stops = [];
  const now = ac.currentTime + 0.01;
  const seed = cue.id.charCodeAt(cue.id.length - 1) * 3 + (cue.id.charCodeAt(cue.id.length - 2) || 7) * 5;
  const r = rng(seed);
  const bus = withReverb(ac, output, 0.55, 0.5, 2.6, 2.7, 61, 0.03);
  const base = 2300 + r() * 900;
  for (let i = 0; i < 3; i++) {
    playTone(ac, bus, { type: "sine", freq: base * (1 + i * 0.23), freqEnd: base * (1.3 + i * 0.3), when: now + i * 0.045, dur: 0.6 + i * 0.18, gain: 0.085 - i * 0.02, attack: 0.006 }, stops);
  }
  noiseBurst(ac, bus, now, "white", 0.55, 0.032, "highpass", 4800, 0.6, stops, 11 + (seed % 7), 7200, 0.06);
  return handle(stops);
});

/* ================================================================== */
/* the procedural sound cue manifest                                   */
/* ================================================================== */

export const soundCues: SoundCue[] = [];
let cueCounter = 0;
function sound(
  soundName: string,
  start: number,
  end: number,
  options: { gain?: number; group?: string; sustain?: boolean; id?: string; fireOnSeek?: boolean } = {},
): SoundCue {
  cueCounter += 1;
  const cue: SoundCue = {
    id: options.id ?? `sfx-${String(cueCounter).padStart(3, "0")}-${soundName}`,
    kind: "sound",
    sound: soundName,
    group: options.group ?? "sfx",
    gain: options.gain ?? 0.6,
    sustain: options.sustain ?? false,
    start,
    end,
    ...(options.fireOnSeek ? { fireOnSeek: true } : {}),
  };
  soundCues.push(cue);
  return cue;
}

function sfx(name: string, start: number, dur: number, gain = 0.5, extra: { fireOnSeek?: boolean } = {}): SoundCue {
  return sound(name, start, start + dur, { gain, ...extra });
}

const clampEnd = (t: number) => Math.min(318, t);

/* ---------- title ---------- */
sound("title-drone", 0, 13, { gain: 0.72, group: "music", sustain: true });
sfx("title-boom", 2.35, 2.9, 0.62);
sfx("title-chime", 2.0, 1.3, 0.26);
sfx("title-chime", 7.7, 1.1, 0.22);
sfx("title-chime", 10.6, 1.15, 0.24);

/* ---------- hutong ---------- */
sound("hutong-amb", 13.0, 23.2, { gain: 0.62, group: "amb", sustain: true });
for (const [t, g] of [[13.9, 0.26], [14.48, 0.28], [15.06, 0.25], [15.64, 0.3], [16.22, 0.26], [16.8, 0.28], [17.38, 0.25], [17.96, 0.29], [18.54, 0.25], [19.12, 0.28], [19.7, 0.22]] as Array<[number, number]>) {
  sfx("hutong-footstep", t, 0.3, g);
}
sfx("bike-bell", 16.35, 0.95, 0.27);
sfx("door-creak", 19.28, 1.65, 0.34);
sfx("hutong-footstep", 21.72, 0.3, 0.3);
sfx("hutong-footstep", 22.2, 0.3, 0.28);

/* ---------- collector ---------- */
sound("collector-amb", 23.0, 75.25, { gain: 0.56, group: "amb", sustain: true });
sound("collector-music", 23.0, 75.2, { gain: 0.68, group: "music", sustain: true });
sfx("ceramic-clink", 31.72, 0.6, 0.28);
sfx("ceramic-clink", 44.18, 0.6, 0.22);
sfx("ceramic-clink", 52.56, 0.6, 0.2);
sfx("meteor-clack", 58.1, 0.5, 0.26);
sfx("meteor-clack", 62.86, 0.5, 0.22);
sfx("phone-tap", 68.0, 0.25, 0.22);
sfx("phone-tap", 69.05, 0.25, 0.22);
sfx("pay-chime", 69.36, 1.05, 0.24);

/* ---------- strategy ---------- */
sound("strategy-amb", 75.0, 103.2, { gain: 0.54, group: "amb", sustain: true });
sfx("strategy-beep", 79.4, 0.35, 0.18);
sfx("strategy-beep", 85.85, 0.35, 0.16);
sfx("strategy-beep", 90.95, 0.35, 0.16);
sfx("strategy-beep", 98.4, 0.35, 0.15);

/* ---------- workshop ---------- */
sound("workshop-amb", 103.0, 131.2, { gain: 0.5, group: "amb", sustain: true });
sfx("button-beep", 104.32, 0.22, 0.24);
sound("lathe-hum", 104.72, 124.4, { gain: 0.52, group: "amb", sustain: true });
sound("lathe-cut", 114.05, 123.95, { gain: 0.56, group: "sfx", sustain: true });
sfx("lathe-stop", 124.18, 1.3, 0.38);
sfx("tool-clink", 128.9, 0.55, 0.3);

/* ---------- basement ---------- */
sound("basement-amb", 131.0, 166.2, { gain: 0.58, group: "amb", sustain: true });
for (const t of [132.35, 134.85, 137.35, 139.85]) sfx("tip-pop", t, 0.25, 0.38);
for (const t of [133.05, 135.55, 138.05, 140.55]) sfx("glue-squelch", t, 0.22, 0.25);
for (const t of [133.65, 136.15, 138.65, 141.15]) sfx("insert-click", t, 0.24, 0.42);
sfx("mag-load", 146.1, 0.75, 0.42);
for (const t of [149.5, 149.78, 150.06, 150.34]) {
  sound("basement-gunshot", t, t + 2.25, { gain: 0.9, group: "sfx", id: `sfx-basement-gunshot-${Math.round(t * 100)}`, fireOnSeek: false });
}
sound("ear-ring", 150.4, 154.6, { gain: 0.35, group: "sfx", sustain: false });
sfx("beef-slice", 160.28, 0.28, 0.26);
sfx("beef-slice", 161.05, 0.28, 0.24);

/* ---------- orbit / float / sunset / shooting / coda ---------- */
sound("space-amb", 166.0, 318.0, { gain: 0.34, group: "amb", sustain: true });
sound("orbit-theme", 166.0, 219.0, { gain: 0.62, group: "music", sustain: true });
sound("suit-breath", 181.0, 201.0, { gain: 0.56, group: "sfx", sustain: true, id: "sfx-breath-float" });
sound("suit-breath", 201.0, 219.0, { gain: 0.56, group: "sfx", sustain: true, id: "sfx-breath-sunset" });
sound("radio-chirp", 197.45, 197.85, { gain: 0.42, group: "sfx" });
sound("radio-static", 197.78, 202.3, { gain: 0.62, group: "amb", sustain: true, id: "sfx-radio-static-1" });
sound("tension-pulse", 219.0, 262.0, { gain: 0.72, group: "music", sustain: true });
sound("suit-breath", 219.0, 279.0, { gain: 0.6, group: "sfx", sustain: true, id: "sfx-breath-shoot" });
sound("radio-chirp", 226.62, 227.02, { gain: 0.42, group: "sfx" });
sound("radio-static", 226.95, 231.9, { gain: 0.6, group: "amb", sustain: true, id: "sfx-radio-static-2" });
sfx("glove-release", 233.42, 0.75, 0.42);
sfx("pistol-draw", 235.52, 0.7, 0.46);
sfx("scope-attach", 237.22, 0.72, 0.52);
sfx("mag-insert", 238.42, 0.62, 0.52);

// thirty silenced-by-vacuum shots: the sound stays inside the suit
const FIRE_TIMES_AUDIO = [
  { start: 252.0, count: 10, step: 0.128 },
  { start: 254.6, count: 10, step: 0.128 },
  { start: 257.2, count: 10, step: 0.128 },
];
let vacIdx = 0;
for (const b of FIRE_TIMES_AUDIO) {
  for (let k = 0; k < b.count; k++) {
    vacIdx += 1;
    const t = b.start + k * b.step + 0.0001;
    sound("vacuum-shot", t, t + 0.23, { gain: 0.6, group: "sfx", id: `sfx-vac-shot-${String(vacIdx).padStart(2, "0")}` });
  }
}
// impacts: subjective sub-bass hits (no external bang can cross vacuum)
sound("impact-sub", 262.0, 263.4, { gain: 0.72, group: "sfx", id: "sfx-impact-target-1" });
sound("impact-sub", 262.36, 263.6, { gain: 0.42, group: "sfx", id: "sfx-impact-bystander-soft-1" });
sound("impact-sub", 264.6, 266.0, { gain: 0.72, group: "sfx", id: "sfx-impact-target-2" });
sound("impact-sub", 265.1, 266.3, { gain: 0.42, group: "sfx", id: "sfx-impact-bystander-soft-2" });
sound("impact-sub", 267.2, 268.6, { gain: 0.75, group: "sfx", id: "sfx-impact-target-3" });
sound("radio-panic", 270.3, 274.4, { gain: 0.62, group: "amb" });
sound("impact-swell", 262.0, 279.15, { gain: 0.78, group: "music", sustain: true });
sound("aftermath-theme", 279.0, 318.0, { gain: 0.74, group: "music", sustain: true });
sound("suit-breath", 279.0, 318.0, { gain: 0.52, group: "sfx", sustain: true, id: "sfx-breath-after" });
sound("thruster-burn", 287.15, 291.0, { gain: 0.56, group: "sfx" });
sound("thruster-burn", 299.95, 304.8, { gain: 0.5, group: "sfx" });
for (const t of [295.2, 295.9, 297.1, 298.4, 299.6, 300.8, 301.9, 303.1, 304.4, 305.8, 307.2, 308.4]) {
  sfx("shooting-star", t, 1.0, 0.24);
}
sound("title-boom", 306.55, 309.4, { gain: 0.44, group: "music" });

/* ================================================================== */
/* registration                                                        */
/* ================================================================== */

export function registerSoundFactories(bus: WebAudioCueBus<unknown>): void {
  for (const [name, fn] of factories) {
    bus.define(name, (ctx) => fn(ctx));
  }
}

// validate that every cue stays inside the film and has a factory
const factoryNames = new Set(factories.map(([name]) => name));
for (const c of soundCues) {
  if (!factoryNames.has(c.sound)) throw new Error(`Sound cue ${c.id} has no factory: ${c.sound}`);
  if (c.end > 318 || c.start < 0 || c.end <= c.start) throw new Error(`Sound cue ${c.id} has an invalid range`);
  if (c.end > 318) c.end = 318;
}
void clampEnd;

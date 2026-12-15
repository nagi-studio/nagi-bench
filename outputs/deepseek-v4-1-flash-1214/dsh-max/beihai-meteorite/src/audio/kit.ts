import type { SoundFactoryContext } from "@agentbench/cinematic-player";

export type AC = AudioContext;
export type CueFactory = (ctx: SoundFactoryContext) => { stop: () => void } | void;

/* ————————————————————————————— deterministic rng ————————————————————————————— */

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function cueSeed(ctx: SoundFactoryContext): number {
  return hashString(ctx.cue.id || ctx.cue.sound || "x");
}

/* ————————————————————————————— noise buffers ————————————————————————————— */

interface NoiseBank {
  white: AudioBuffer;
  brown: AudioBuffer;
}

const noiseBanks = new WeakMap<BaseAudioContext, NoiseBank>();

function buildNoiseBank(ac: BaseAudioContext): NoiseBank {
  const sr = ac.sampleRate;
  const len = Math.floor(sr * 3.0);
  const white = ac.createBuffer(1, len, sr);
  const w = white.getChannelData(0);
  const rnd = seeded(0xc0ffee);
  for (let i = 0; i < len; i++) w[i] = rnd() * 2 - 1;
  const brown = ac.createBuffer(1, len, sr);
  const b = brown.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const v = rnd() * 2 - 1;
    last = (last + 0.02 * v) / 1.02;
    b[i] = last * 3.2;
  }
  return { white, brown };
}

export function getNoise(ac: BaseAudioContext): NoiseBank {
  let bank = noiseBanks.get(ac);
  if (!bank) {
    bank = buildNoiseBank(ac);
    noiseBanks.set(ac, bank);
  }
  return bank;
}

export function noiseSource(ac: AC, kind: "white" | "brown" = "white", loop = true): AudioBufferSourceNode {
  const src = ac.createBufferSource();
  src.buffer = getNoise(ac)[kind];
  src.loop = loop;
  return src;
}

/* ————————————————————————————— nodes & envelopes ————————————————————————————— */

export function gainNode(ac: AC, value: number, ...destinations: AudioNode[]): GainNode {
  const g = ac.createGain();
  g.gain.value = value;
  for (const d of destinations) g.connect(d);
  return g;
}

/** Gain node used to modulate an AudioParam (LFO depth). */
export function paramGain(ac: AC, value: number, ...params: AudioParam[]): GainNode {
  const g = ac.createGain();
  g.gain.value = value;
  for (const p of params) g.connect(p);
  return g;
}

export function biquad(
  ac: AC,
  type: BiquadFilterType,
  freq: number,
  q = 1,
  gainDb = 0,
  ...destinations: AudioNode[]
): BiquadFilterNode {
  const f = ac.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  f.gain.value = gainDb;
  for (const d of destinations) f.connect(d);
  return f;
}

export function chain(...nodes: AudioNode[]): void {
  for (let i = 0; i < nodes.length - 1; i++) nodes[i].connect(nodes[i + 1]);
}

export function stereoPanner(ac: AC, pan: number, dest: AudioNode): StereoPannerNode {
  const p = ac.createStereoPanner();
  p.pan.value = Math.max(-1, Math.min(1, pan));
  p.connect(dest);
  return p;
}

/** Attack–hold–exponential-decay envelope on a gain param. */
export function env(
  param: AudioParam,
  t: number,
  peak: number,
  attack: number,
  hold: number,
  decay: number,
  floor = 0.0001,
): void {
  const a = Math.max(0.002, attack);
  const h = Math.max(0, hold);
  const d = Math.max(0.01, decay);
  param.setValueAtTime(floor, t);
  param.linearRampToValueAtTime(Math.max(floor, peak), t + a);
  if (h > 0) param.setValueAtTime(Math.max(floor, peak), t + a + h);
  param.exponentialRampToValueAtTime(Math.max(floor, floor), t + a + h + d);
}

export interface ToneOpts {
  t: number;
  dur: number;
  type?: OscillatorType;
  freq: number;
  freqEnd?: number;
  gain: number;
  attack?: number;
  hold?: number;
  decay?: number;
  detune?: number;
  pan?: number;
  filter?: { type: BiquadFilterType; freq: number; q?: number };
}

/** A single enveloped oscillator routed into `dest`. */
export function tone(ac: AC, dest: AudioNode, o: ToneOpts): OscillatorNode {
  const osc = ac.createOscillator();
  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(o.freq, o.t);
  if (o.freqEnd !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(1, o.freqEnd), o.t + o.dur);
  }
  if (o.detune) osc.detune.value = o.detune;
  const g = ac.createGain();
  const attack = o.attack ?? 0.01;
  const hold = o.hold ?? Math.max(0, o.dur - attack - (o.decay ?? 0.1));
  const decay = o.decay ?? 0.1;
  env(g.gain, o.t, o.gain, attack, hold, decay);
  let last: AudioNode = osc;
  if (o.filter) {
    const f = ac.createBiquadFilter();
    f.type = o.filter.type;
    f.frequency.value = o.filter.freq;
    f.Q.value = o.filter.q ?? 0.7;
    last.connect(f);
    last = f;
  }
  last.connect(g);
  if (o.pan !== undefined) {
    const p = ac.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, o.pan));
    g.connect(p);
    p.connect(dest);
  } else {
    g.connect(dest);
  }
  osc.start(o.t);
  osc.stop(o.t + o.dur + 0.05);
  return osc;
}

export interface BurstOpts {
  t: number;
  dur: number;
  gain: number;
  kind?: "white" | "brown";
  filterType?: BiquadFilterType;
  freq?: number;
  freqEnd?: number;
  q?: number;
  attack?: number;
  hold?: number;
  decay?: number;
  pan?: number;
  loop?: boolean;
  offset?: number;
}

/** A filtered, enveloped noise burst. */
export function noiseBurst(ac: AC, dest: AudioNode, o: BurstOpts): AudioBufferSourceNode {
  const src = noiseSource(ac, o.kind ?? "white", o.loop ?? true);
  const attack = o.attack ?? 0.005;
  const decay = o.decay ?? Math.max(0.02, o.dur - attack - (o.hold ?? 0));
  const hold = o.hold ?? Math.max(0, o.dur - attack - decay);
  const g = ac.createGain();
  env(g.gain, o.t, o.gain, attack, hold, decay);
  let node: AudioNode = src;
  if (o.filterType || o.freq) {
    const f = ac.createBiquadFilter();
    f.type = o.filterType ?? "bandpass";
    f.frequency.setValueAtTime(o.freq ?? 1000, o.t);
    if (o.freqEnd !== undefined) f.frequency.exponentialRampToValueAtTime(Math.max(20, o.freqEnd), o.t + o.dur);
    f.Q.value = o.q ?? 0.8;
    node.connect(f);
    node = f;
  }
  node.connect(g);
  if (o.pan !== undefined) {
    const p = ac.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, o.pan));
    g.connect(p);
    p.connect(dest);
  } else {
    g.connect(dest);
  }
  const off = o.offset ?? 0;
  src.start(o.t, off);
  if (!(o.loop ?? true)) src.stop(o.t + o.dur + 0.05);
  else src.stop(o.t + o.dur + 0.08);
  return src;
}

/** A short bell-like pluck with inharmonic partials. */
export function bell(
  ac: AC,
  dest: AudioNode,
  t: number,
  freq: number,
  gain: number,
  decay = 1.2,
  type: OscillatorType = "sine",
): void {
  tone(ac, dest, { t, dur: decay * 1.5, type, freq, gain, attack: 0.004, decay });
  tone(ac, dest, { t, dur: decay * 0.9, type, freq: freq * 2.01, gain: gain * 0.28, attack: 0.003, decay: decay * 0.6 });
  tone(ac, dest, { t, dur: decay * 0.5, type: "sine", freq: freq * 3.02, gain: gain * 0.1, attack: 0.002, decay: decay * 0.4 });
}

/* ————————————————————————————— reverb ————————————————————————————— */

const irCache = new WeakMap<BaseAudioContext, Map<string, AudioBuffer>>();

function getIR(ac: BaseAudioContext, key: string): AudioBuffer {
  let m = irCache.get(ac);
  if (!m) {
    m = new Map();
    irCache.set(ac, m);
  }
  const hit = m.get(key);
  if (hit) return hit;
  const specs: Record<string, { dur: number; decay: number; bright: number; early: number }> = {
    small: { dur: 1.1, decay: 4.4, bright: 0.55, early: 0.6 },
    room: { dur: 1.8, decay: 3.2, bright: 0.45, early: 0.5 },
    basement: { dur: 2.4, decay: 2.4, bright: 0.34, early: 0.85 },
    hall: { dur: 3.2, decay: 2.0, bright: 0.5, early: 0.3 },
    cosmic: { dur: 5.2, decay: 1.7, bright: 0.72, early: 0.1 },
  };
  const spec = specs[key] ?? specs.room;
  const sr = ac.sampleRate;
  const len = Math.floor(sr * spec.dur);
  const buf = ac.createBuffer(2, len, sr);
  const rng = seeded(hashString(key) + 7);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const u = t / spec.dur;
      const n = rng() * 2 - 1;
      // simple one-pole lowpass darkens the tail as it decays
      const a = spec.bright * (1 - 0.82 * u) + 0.03;
      lp += a * (n - lp);
      let v = lp * Math.exp(-spec.decay * t * 2.4);
      if (i < sr * 0.035) v *= i / (sr * 0.035);
      d[i] = v;
    }
    // sparse early reflections
    const er = [0.011, 0.019, 0.027, 0.039, 0.053, 0.071, 0.097];
    for (const e of er) {
      const idx = Math.floor((e + ch * 0.0023 + rng() * 0.004) * sr);
      if (idx < len) d[idx] += spec.early * (0.5 + rng() * 0.5) * (ch === 0 ? 1 : 0.86) * (rng() < 0.5 ? -1 : 1);
    }
  }
  m.set(key, buf);
  return buf;
}

export function reverb(
  ac: AC,
  dest: AudioNode,
  key: "small" | "room" | "basement" | "hall" | "cosmic",
  wet: number,
): ConvolverNode {
  const conv = ac.createConvolver();
  conv.buffer = getIR(ac, key);
  const g = ac.createGain();
  g.gain.value = wet;
  conv.connect(g);
  g.connect(dest);
  return conv;
}

/* ————————————————————————————— sustained pads ————————————————————————————— */

export interface PadVoice {
  freq: number;
  type?: OscillatorType;
  gain: number;
  detune?: number;
  /** cents of slow drift */
  drift?: number;
  pan?: number;
}

/** A slowly breathing multi-voice pad. Returns the oscillators so callers can stop them. */
export function pad(
  ac: AC,
  dest: AudioNode,
  voices: PadVoice[],
  t0: number,
  filterFreq: number,
  opts: { q?: number; lfoRate?: number; lfoDepth?: number; gain?: number } = {},
): { oscs: OscillatorNode[]; lfos: OscillatorNode[]; out: GainNode } {
  const out = ac.createGain();
  out.gain.value = opts.gain ?? 1;
  const lp = ac.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = filterFreq;
  lp.Q.value = opts.q ?? 0.5;
  lp.connect(out);
  out.connect(dest);
  const oscs: OscillatorNode[] = [];
  const lfos: OscillatorNode[] = [];
  const rng = seeded(Math.floor(filterFreq * 13) + voices.length * 7);
  voices.forEach((v, idx) => {
    const osc = ac.createOscillator();
    osc.type = v.type ?? "sine";
    osc.frequency.value = v.freq;
    osc.detune.value = v.detune ?? (rng() - 0.5) * 8;
    const g = ac.createGain();
    g.gain.value = v.gain;
    // slow amplitude drift per voice
    const lfo = ac.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.05 + rng() * 0.09;
    const lg = ac.createGain();
    lg.gain.value = v.gain * (v.drift ? v.drift / 100 : 0.28);
    lfo.connect(lg);
    lg.connect(g.gain);
    lfo.start(t0);
    lfos.push(lfo);
    let node: AudioNode = osc;
    if (v.drift) {
      const dl = ac.createOscillator();
      dl.frequency.value = 0.03 + rng() * 0.05;
      const dg = ac.createGain();
      dg.gain.value = v.drift;
      dl.connect(dg);
      dg.connect(osc.detune);
      dl.start(t0);
      lfos.push(dl);
    }
    if (v.pan !== undefined) {
      const p = ac.createStereoPanner();
      p.pan.value = v.pan;
      osc.connect(g);
      g.connect(p);
      p.connect(lp);
    } else {
      osc.connect(g);
      g.connect(lp);
    }
    osc.start(t0);
    oscs.push(osc);
  });
  if (opts.lfoRate) {
    const lfo = ac.createOscillator();
    lfo.frequency.value = opts.lfoRate;
    const g = ac.createGain();
    g.gain.value = opts.lfoDepth ?? filterFreq * 0.25;
    lfo.connect(g);
    g.connect(lp.frequency);
    lfo.start(t0);
    lfos.push(lfo);
  }
  return { oscs, lfos, out };
}

/** Fade-in / fade-out helper on a mix gain, finishing before the cue ends. */
export function cueFade(ac: AC, dest: AudioNode, t0: number, dur: number, fadeIn = 1.2, fadeOut = 1.2): GainNode {
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(1, t0 + Math.min(fadeIn, dur * 0.4));
  const fo = Math.max(fadeOut, 0.15);
  const holdEnd = Math.max(t0 + Math.min(fadeIn, dur * 0.4) + 0.05, t0 + dur - fo);
  g.gain.setValueAtTime(1, holdEnd);
  g.gain.linearRampToValueAtTime(0.0001, t0 + dur - 0.04);
  g.connect(dest);
  return g;
}

export function makeStopper(sources: AudioScheduledSourceNode[]): { stop: () => void } {
  return {
    stop: () => {
      for (const s of sources) {
        try {
          s.stop();
        } catch {
          /* already stopped */
        }
      }
    },
  };
}

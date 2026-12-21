import type { SoundFactoryContext, WebAudioCueBus } from "@agentbench/cinematic-player";
import { hash, rng } from "../engine/blocks";

/**
 * Every sound is computed here. No recordings, no voices.
 *
 * Kit times are cue-local seconds, so a sustained cue can be re-entered at any
 * offset after a pause or a seek and still line up with the picture.
 */

type NoiseKind = "white" | "pink" | "brown";
type SpaceName = "vault" | "hall" | "house" | "memory";

interface Bank {
  noise: Map<NoiseKind, AudioBuffer>;
  rooms: Map<SpaceName, AudioBuffer>;
}
const banks = new WeakMap<BaseAudioContext, Bank>();

function bank(ac: BaseAudioContext): Bank {
  let b = banks.get(ac);
  if (!b) banks.set(ac, (b = { noise: new Map(), rooms: new Map() }));
  return b;
}

function noiseBuffer(ac: BaseAudioContext, kind: NoiseKind): AudioBuffer {
  const { noise } = bank(ac);
  const hit = noise.get(kind);
  if (hit) return hit;
  const n = Math.floor(ac.sampleRate * 5);
  const buf = ac.createBuffer(1, n, ac.sampleRate);
  const d = buf.getChannelData(0);
  const r = rng(kind.length * 71);
  let brown = 0, b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < n; i++) {
    const w = r() * 2 - 1;
    if (kind === "white") d[i] = w * 0.6;
    else if (kind === "brown") {
      brown = (brown + 0.02 * w) / 1.02;
      d[i] = brown * 3.2;
    } else {
      b0 = 0.99765 * b0 + w * 0.099046;
      b1 = 0.963 * b1 + w * 0.2965164;
      b2 = 0.57 * b2 + w * 1.0526913;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.16;
    }
  }
  noise.set(kind, buf);
  return buf;
}

/** Synthetic impulse responses. The vault is hard concrete: early, dense, bright. */
function roomBuffer(ac: BaseAudioContext, name: SpaceName): AudioBuffer {
  const { rooms } = bank(ac);
  const hit = rooms.get(name);
  if (hit) return hit;
  const spec = {
    vault: { len: 2.0, decay: 4.2, damp: 0.42, early: [0.004, 0.0075, 0.011, 0.016, 0.0215, 0.028, 0.037, 0.049, 0.061], gain: 0.95 },
    hall: { len: 2.6, decay: 2.6, damp: 0.62, early: [0.021, 0.034, 0.051, 0.077], gain: 0.5 },
    house: { len: 0.6, decay: 11, damp: 0.6, early: [0.006, 0.011, 0.018], gain: 0.4 },
    memory: { len: 4.2, decay: 1.4, damp: 0.75, early: [], gain: 0.0 },
  }[name];
  const n = Math.floor(ac.sampleRate * spec.len);
  const buf = ac.createBuffer(2, n, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    const r = rng(ch * 911 + name.length);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / ac.sampleRate;
      const damp = Math.min(0.96, spec.damp + t * 0.16);
      lp = lp * damp + (r() * 2 - 1) * (1 - damp);
      d[i] = lp * Math.exp(-t * spec.decay) * Math.min(1, t * 90);
    }
    spec.early.forEach((t, k) => {
      const at = Math.floor((t * (1 + ch * 0.07)) * ac.sampleRate);
      for (let j = 0; j < 14; j++) d[at + j] = (d[at + j] ?? 0) + (k % 2 ? -1 : 1) * spec.gain * Math.exp(-k * 0.22) * Math.exp(-j * 0.32);
    });
  }
  rooms.set(name, buf);
  return buf;
}

type Points = Array<[number, number]>;

class Kit {
  readonly ac: AudioContext;
  readonly dur: number;
  readonly off: number;
  readonly abs: number;
  private readonly base: number;
  private readonly live: AudioScheduledSourceNode[] = [];
  readonly out: AudioNode;
  readonly data: Record<string, unknown>;

  constructor(c: SoundFactoryContext) {
    this.ac = c.audioContext;
    this.off = c.offset;
    this.dur = c.cue.end - c.cue.start;
    this.abs = c.cue.start;
    this.base = this.ac.currentTime + 0.006 - c.offset;
    this.out = c.output;
    this.data = (c.cue.payload ?? {}) as Record<string, unknown>;
  }

  num(key: string, fallback: number): number {
    const v = this.data[key];
    return typeof v === "number" ? v : fallback;
  }

  at(t: number): number {
    return Math.max(this.ac.currentTime, this.base + t);
  }

  /** Piecewise-linear automation that can be entered part-way through. */
  curve(p: AudioParam, points: Points): void {
    const o = this.off;
    let v = points[0]![1];
    for (let i = 1; i < points.length; i++) {
      const [t1, v1] = points[i]!;
      const [t0, v0] = points[i - 1]!;
      if (o >= t1) v = v1;
      else if (o > t0) v = v0 + ((v1 - v0) * (o - t0)) / (t1 - t0);
    }
    p.setValueAtTime(v, this.ac.currentTime);
    for (const [t, value] of points) if (t > o) p.linearRampToValueAtTime(value, this.at(t));
  }

  gain(points: Points | number, to: AudioNode = this.out): GainNode {
    const g = this.ac.createGain();
    if (typeof points === "number") g.gain.value = points;
    else this.curve(g.gain, points);
    g.connect(to);
    return g;
  }

  filter(type: BiquadFilterType, freq: number | Points, q: number, to: AudioNode): BiquadFilterNode {
    const f = this.ac.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    if (typeof freq === "number") f.frequency.value = freq;
    else this.curve(f.frequency, freq);
    f.connect(to);
    return f;
  }

  osc(type: OscillatorType, freq: number | Points, to: AudioNode, start = 0, stop = this.dur, detune = 0): OscillatorNode | undefined {
    if (stop <= this.off) return undefined;
    const o = this.ac.createOscillator();
    o.type = type;
    o.detune.value = detune;
    if (typeof freq === "number") o.frequency.value = freq;
    else this.curve(o.frequency, freq);
    o.connect(to);
    o.start(this.at(start));
    o.stop(this.at(stop));
    this.live.push(o);
    return o;
  }

  noise(kind: NoiseKind, to: AudioNode, start = 0, stop = this.dur, rate = 1): void {
    if (stop <= this.off) return;
    const s = this.ac.createBufferSource();
    s.buffer = noiseBuffer(this.ac, kind);
    s.loop = true;
    s.playbackRate.value = rate;
    s.connect(to);
    s.start(this.at(start), hash(start, this.abs) * 4);
    s.stop(this.at(stop));
    this.live.push(s);
  }

  room(name: SpaceName, wet: number, to: AudioNode = this.out): AudioNode {
    const c = this.ac.createConvolver();
    c.normalize = true;
    c.buffer = roomBuffer(this.ac, name);
    c.connect(this.gain(wet, to));
    return c;
  }

  /** Percussive envelope: attack, then exponential-feeling decay. */
  hit(t: number, peak: number, decay: number, to: AudioNode, attack = 0.002): GainNode | undefined {
    if (t + decay <= this.off) return undefined;
    const g = this.ac.createGain();
    const a = this.at(t);
    g.gain.setValueAtTime(0.0001, a);
    g.gain.linearRampToValueAtTime(peak, a + attack);
    g.gain.setTargetAtTime(0.00001, a + attack, decay / 5);
    g.connect(to);
    return g;
  }

  ping(t: number, freq: number, peak: number, decay: number, to: AudioNode, type: OscillatorType = "sine"): void {
    const g = this.hit(t, peak, decay, to);
    if (g) this.osc(type, freq, g, t, t + decay * 1.3);
  }

  burst(t: number, kind: NoiseKind, type: BiquadFilterType, freq: number, q: number, peak: number, decay: number, to: AudioNode): void {
    const g = this.hit(t, peak, decay, to);
    if (g) this.noise(kind, this.filter(type, freq, q, g), t, t + decay * 1.3);
  }

  drop(t: number, from: number, down: number, peak: number, decay: number, to: AudioNode): void {
    const g = this.hit(t, peak, decay, to);
    if (g && t >= this.off) {
      const o = this.osc("sine", from, g, t, t + decay * 1.3);
      o?.frequency.setValueAtTime(from, this.at(t));
      o?.frequency.exponentialRampToValueAtTime(down, this.at(t + decay * 0.6));
    }
  }

  stop(): void {
    for (const s of this.live) {
      try {
        s.stop();
      } catch {
        /* already finished */
      }
    }
  }
}

const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/** Long struck metal: the voice of the stones. */
function bell(k: Kit, t: number, note: number, level: number, decay: number, to: AudioNode): void {
  const f = midi(note);
  for (const [r, a, d] of [[1, 1, 1], [2.004, 0.34, 0.7], [2.76, 0.26, 0.5], [5.4, 0.1, 0.26], [8.93, 0.045, 0.14]] as const) k.ping(t, f * r, level * a, decay * d, to);
  k.ping(t, f * 1.0035, level * 0.5, decay * 0.9, to);
}

function clockTick(k: Kit, t: number, level: number, to: AudioNode): void {
  const odd = Math.round(t + k.abs) % 2;
  k.burst(t, "white", "bandpass", odd ? 2500 : 1950, 5, level * 1.4, 0.035, to);
  k.ping(t, odd ? 1240 : 980, level * 0.35, 0.05, to, "triangle");
  k.drop(t, 210, 120, level * 0.4, 0.05, to);
}

const FACTORIES: Record<string, (k: Kit) => void> = {
  // --- score -----------------------------------------------------------------
  drone(k) {
    const l = k.num("level", 0.2) * 0.2, a = k.num("attack", 3), r = k.num("release", 3);
    const g = k.gain([[0, 0], [a, l], [Math.max(a, k.dur - r), l], [k.dur, 0]]);
    const root = midi(k.num("note", 26));
    [1, 1.498, 2.003, 3.01].forEach((m, i) => {
      const v = k.gain([1, 0.55, 0.3, 0.07][i]!, g);
      k.osc("sine", root * m, v);
      k.osc("sine", root * m * 1.004, v);
    });
    k.noise("brown", k.filter("lowpass", 130, 0.5, k.gain(0.35, g)));
  },
  pad(k) {
    const l = k.num("level", 0.1) * 0.8, a = k.num("attack", 3), r = k.num("release", 3);
    const g = k.gain([[0, 0], [a, l], [Math.max(a, k.dur - r), l * 0.9], [k.dur, 0]]);
    const f = k.filter("lowpass", [[0, k.num("dark", 420)], [k.dur * 0.6, k.num("bright", 900)], [k.dur, k.num("dark", 420)]], 0.4, g);
    const wet = k.room("memory", 0.8, g);
    f.connect(wet);
    for (const n of (k.data.notes as number[]) ?? [50]) {
      for (const d of [-6, 5]) k.osc("triangle", midi(n), k.gain(0.28, f), 0, k.dur, d);
      k.osc("sawtooth", midi(n), k.gain(0.045, f), 0, k.dur, 2);
    }
  },
  bells(k) {
    const l = k.num("level", 0.1), decay = k.num("decay", 4.5);
    const dry = k.gain(0.7);
    const wet = k.room("memory", 1.1);
    const bus = k.gain(1, dry);
    bus.connect(wet);
    for (const [t, n, v] of k.data.notes as Array<[number, number, number?]>) bell(k, t, n, l * (v ?? 1), decay, bus);
  },
  /** Machine-hour pulse under the montage. */
  pulse(k) {
    const l = k.num("level", 0.2), step = k.num("step", 0.625);
    const bus = k.gain([[0, 0], [2, l], [k.dur - 1.2, l], [k.dur, 0]]);
    const notes = [38, 38, 41, 38, 45, 43, 41, 36];
    for (let i = 0; i * step < k.dur - 0.3; i++) {
      const t = i * step;
      if (t < k.off) continue;
      const f = midi(notes[Math.floor(i / 2) % notes.length]!);
      const g = k.hit(t, i % 2 ? 0.45 : 0.9, 0.42, bus, 0.006);
      if (g) k.osc("sawtooth", f, k.filter("lowpass", i % 4 === 0 ? 620 : 340, 3, g), t, t + 0.55);
      if (i % 2) k.burst(t, "white", "highpass", 6500, 0.7, 0.05, 0.045, bus);
    }
  },
  heart(k) {
    const a = k.num("from", 62), b = k.num("to", 84), l = k.num("level", 0.4);
    const bus = k.filter("lowpass", 170, 0.8, k.gain([[0, 0], [1.5, l], [k.dur - 0.05, l * k.num("swell", 1)], [k.dur, 0]]));
    let t = 0.2;
    while (t < k.dur) {
      if (t >= k.off) {
        k.drop(t, 78, 42, 1, 0.2, bus);
        k.drop(t + 0.2, 64, 38, 0.6, 0.18, bus);
      }
      t += 60 / (a + ((b - a) * t) / k.dur);
    }
  },
  /** Not a sound in the world: the ear inventing something to hold on to. */
  tone(k) {
    const l = k.num("level", 0.02);
    const g = k.gain([[0, 0], [k.num("attack", 0.5), l], [k.dur * 0.4, l * 0.7], [k.dur, 0]]);
    k.osc("sine", k.num("freq", 3950), g);
    k.osc("sine", k.num("freq", 3950) * 1.487, k.gain(0.25, g));
  },

  // --- the suit --------------------------------------------------------------
  /** Breath inside a helmet, plus the fan that keeps it from fogging. */
  breath(k) {
    const l = k.num("level", 0.2), cycle = k.num("cycle", 4.4), hold = k.data.hold as [number, number] | undefined;
    const bus = k.gain([[0, 0], [0.4, 1], [Math.max(0.5, k.dur - 0.4), 1], [k.dur, 0]]);
    k.osc("sine", 118, k.gain(0.012, bus));
    k.noise("pink", k.filter("bandpass", 420, 0.6, k.gain(0.035, bus)));
    for (let t = 0.3; t < k.dur - 0.6; t += cycle) {
      if (hold && t > hold[0] - 1.4 && t < hold[1]) continue;
      const inn = cycle * 0.34, out = cycle * 0.42, o = t + inn + cycle * 0.06;
      if (o + out < k.off) continue;
      const v = l * (0.85 + hash(t, k.abs) * 0.3);
      const gi = k.gain([[0, 0], [t, 0], [t + inn * 0.55, v * 0.8], [t + inn, 0], [k.dur, 0]], bus);
      k.noise("pink", k.filter("bandpass", [[0, 900], [t, 900], [t + inn, 1750]], 1.3, gi), t, t + inn + 0.05);
      const go = k.gain([[0, 0], [o, 0], [o + out * 0.2, v], [o + out, 0], [k.dur, 0]], bus);
      k.noise("pink", k.filter("bandpass", [[0, 980], [o, 980], [o + out, 430]], 0.9, go), o, o + out + 0.05);
      k.burst(o - 0.05, "white", "bandpass", 2100, 4, v * 0.25, 0.03, bus);
    }
  },
  /** Open voice channel: narrow hiss with a squelch click at each end. */
  carrier(k) {
    const l = k.num("level", 0.05);
    const f = k.filter("bandpass", 1500, 0.9, k.gain([[0, 0], [0.03, l], [k.dur - 0.04, l], [k.dur, 0]]));
    k.noise("white", f);
    k.ping(0.0, 1320, l * 1.2, 0.06, k.out, "square");
    k.burst(0, "white", "bandpass", 2200, 2, l * 5, 0.05, k.out);
    k.burst(k.dur - 0.07, "white", "bandpass", 1700, 2, l * 6, 0.06, k.out);
  },
  radiooff(k) {
    k.burst(0, "white", "bandpass", 1500, 1, 0.25, 0.09, k.out);
    k.ping(0.02, 420, 0.16, 0.05, k.out, "triangle");
    k.drop(0.02, 300, 120, 0.3, 0.07, k.out);
  },
  /** Gun fired in vacuum, as the arm bones and the suit frame report it. */
  conducted(k) {
    const l = k.num("level", 0.8);
    const lp = k.filter("lowpass", 260, 1.2, k.gain(l));
    for (const t of k.data.times as number[]) {
      k.drop(t, 96, 38, 1.0, 0.24, lp);
      k.burst(t, "brown", "lowpass", 220, 0.8, 0.9, 0.1, lp);
      k.ping(t + 0.012, 187, 0.16, 0.12, lp);
    }
  },
  /** Mechanical work heard through the glove. */
  handling(k) {
    const l = k.num("level", 0.5);
    const lp = k.filter("lowpass", k.num("cut", 700), 0.9, k.gain(l));
    for (const [t, f, v] of k.data.taps as Array<[number, number, number]>) {
      k.drop(t, f, f * 0.5, v, 0.09, lp);
      k.burst(t, "white", "bandpass", f * 4, 3, v * 0.6, 0.03, lp);
      k.ping(t + 0.004, f * 5.3, v * 0.12, 0.09, lp);
    }
  },
  magnet(k) {
    const lp = k.filter("lowpass", 1100, 0.8, k.gain(0.9));
    k.drop(0, 240, 70, 0.9, 0.16, lp);
    k.burst(0, "white", "bandpass", 1300, 3, 0.8, 0.04, lp);
    for (const [f, v] of [[612, 0.2], [1487, 0.1], [2210, 0.05]] as const) k.ping(0.003, f, v, 0.5, lp);
  },
  frost(k) {
    const r = rng(8);
    for (let i = 0; i < 42; i++) {
      const t = 0.2 + r() * (k.dur - 0.5);
      if (t > k.off) k.burst(t, "white", "bandpass", 3800 + r() * 3600, 14, 0.05 + r() * 0.07, 0.03, k.out);
    }
  },
  thruster(k) {
    const g = k.gain([[0, 0], [0.12, 1], [k.dur - 1.6, 0.8], [k.dur, 0]]);
    k.noise("brown", k.filter("lowpass", 210, 0.7, k.gain(0.75, g)));
    k.noise("pink", k.filter("bandpass", 480, 0.8, k.gain(0.16, g)));
    k.osc("sine", 47, k.gain(0.2, g));
  },
  /** Decompression, from inside the suit that is losing it. Sound leaves with the air. */
  decompress(k) {
    const g = k.gain([[0, 0], [0.02, 1], [0.35, 0.75], [k.dur - 0.12, 0.05], [k.dur, 0]]);
    const f = k.filter("lowpass", [[0, 9000], [0.4, 5200], [k.dur, 140]], 0.6, g);
    k.noise("white", k.filter("bandpass", [[0, 2600], [k.dur, 900]], 0.8, k.gain(0.8, f)));
    k.drop(0, 170, 44, 1.0, 0.18, f);
    k.burst(0, "white", "highpass", 2500, 0.7, 0.8, 0.03, f);
    k.drop(0.12, 150, 44, 0.7, 0.16, f);
    k.drop(0.3, 160, 44, 0.7, 0.16, f);
    for (let i = 0; i < 9; i++) {
      const t = 0.24 + i * 0.16;
      const a = k.gain([[0, 0], [t, 0], [t + 0.005, 0.26], [t + 0.08, 0.26], [t + 0.085, 0], [k.dur, 0]], f);
      k.osc("square", 1080, a, t, t + 0.09);
    }
  },
  shutter(k) {
    k.burst(0, "white", "bandpass", 3600, 1.2, 0.9, 0.022, k.out);
    k.burst(0.052, "white", "bandpass", 2500, 1.4, 0.7, 0.03, k.out);
    k.drop(0, 320, 130, 0.35, 0.05, k.out);
    const g = k.gain([[0, 0], [0.02, 0.05], [k.dur, 0]]);
    k.osc("sine", [[0, 5200], [k.dur, 9200]], g);
  },
  ticks(k) {
    const l = k.num("level", 0.4), swell = k.num("swell", 1);
    const wet = k.room("memory", 0.6);
    for (let t = 0; t < k.dur; t += 1) {
      const g = k.gain(l * (1 + ((swell - 1) * t) / k.dur));
      g.connect(wet);
      clockTick(k, t, 1, g);
    }
  },

  // --- lane and house ----------------------------------------------------------
  lane(k) {
    const g = k.gain([[0, 0], [1, 1], [k.dur - 0.6, 1], [k.dur, 0]]);
    const w = k.filter("bandpass", [[0, 320], [k.dur * 0.4, 540], [k.dur * 0.7, 380], [k.dur, 460]], 0.7, k.gain(0.36, g));
    k.noise("pink", w);
    k.noise("brown", k.filter("lowpass", 160, 0.5, k.gain(0.4, g)));
    const far = k.room("hall", 0.5);
    for (const t of [1.7, 1.86, 2.02]) k.ping(t, 2350, 0.03, 0.3, far), k.ping(t, 3120, 0.02, 0.22, far);
  },
  steps(k) {
    const l = k.num("level", 0.3), body = k.num("body", 150), grit = k.num("grit", 1800);
    const wet = k.room((k.data.room as SpaceName) ?? "house", 0.35);
    const bus = k.gain(l);
    bus.connect(wet);
    for (const t of k.data.times as number[]) {
      k.drop(t, body, body * 0.5, 0.8, 0.09, bus);
      k.burst(t + 0.004, "white", "bandpass", grit, 1.2, 0.3, 0.06, bus);
      k.burst(t + 0.09, "pink", "bandpass", grit * 0.7, 1.4, 0.3, 0.08, bus);
    }
  },
  door(k) {
    const wet = k.room("house", 0.5);
    const bus = k.gain(0.7);
    bus.connect(wet);
    const g = k.gain([[0, 0], [0.1, 0.12], [k.dur * 0.45, 0.05], [k.dur - 0.22, 0.09], [k.dur - 0.18, 0]], bus);
    k.osc("sawtooth", [[0, 92], [k.dur * 0.3, 134], [k.dur * 0.6, 101], [k.dur, 156]], k.filter("bandpass", [[0, 900], [k.dur, 1500]], 7, g));
    const shut = k.dur - 0.2;
    k.drop(shut, 130, 58, 0.9, 0.18, bus);
    k.burst(shut, "pink", "lowpass", 900, 0.8, 0.9, 0.1, bus);
    k.burst(shut + 0.07, "white", "bandpass", 2600, 4, 0.4, 0.03, bus);
  },
  house(k) {
    const g = k.gain([[0, 0], [0.8, 1], [k.dur - 0.5, 1], [k.dur, 0]]);
    k.noise("brown", k.filter("lowpass", 240, 0.5, k.gain(0.12, g)));
    k.osc("sine", 100, k.gain(0.006, g));
    const wet = k.room("house", 0.5, g);
    const bus = k.gain(k.num("tick", 0.11), g);
    bus.connect(wet);
    const first = Math.ceil(k.abs) - k.abs;
    for (let t = first; t < k.dur - 0.1; t += 1) if (t + 0.1 > k.off) clockTick(k, t, 1, bus);
  },
  /** The set itself: mains hum, crackle and a wandering heterodyne under the news. */
  wireless(k) {
    const g = k.gain([[0, 0], [0.15, 1], [k.dur - (k.data.click ? 0.03 : 0.8), 1], [k.dur, 0]]);
    const f = k.filter("bandpass", 1250, 0.8, g);
    k.noise("pink", k.gain(0.12, f));
    k.osc("sawtooth", 100, k.gain(0.02, f));
    k.osc("sine", [[0, 1480], [k.dur * 0.5, 1610], [k.dur, 1390]], k.gain(0.012, f));
    const r = rng(Math.floor(k.abs));
    for (let i = 0; i < k.dur * 7; i++) {
      const t = r() * k.dur;
      if (t > k.off) k.burst(t, "white", "bandpass", 1800 + r() * 1800, 2, 0.1 * r(), 0.012, f);
    }
    if (k.data.click) k.drop(k.dur - 0.05, 700, 200, 0.3, 0.05, k.out);
  },
  pour(k) {
    const g = k.gain([[0, 0], [0.25, 0.5], [k.dur - 0.3, 0.5], [k.dur, 0]]);
    k.noise("white", k.filter("bandpass", [[0, 900], [k.dur, 2100]], 2.2, k.gain(0.2, g)));
    const r = rng(3);
    for (let i = 0; i < k.dur * 26; i++) {
      const t = 0.1 + r() * (k.dur - 0.3);
      if (t < k.off) continue;
      const f = 500 + (t / k.dur) * 900 + r() * 700;
      const e = k.hit(t, 0.07 + r() * 0.08, 0.07, g);
      if (e) k.osc("sine", [[0, f], [t, f], [t + 0.07, f * 1.35]], e, t, t + 0.09);
    }
  },
  clink(k) {
    const wet = k.room("house", 0.4);
    for (const [f, v, d] of [[2630, 0.2, 0.4], [4120, 0.12, 0.28], [6890, 0.06, 0.16]] as const) k.ping(0, f, v, d, wet), k.ping(0, f, v, d, k.out);
    k.burst(0, "white", "highpass", 4000, 0.7, 0.2, 0.012, k.out);
  },
  /** A fist of iron set down on old wood; heavier than anyone expects. */
  stonedown(k) {
    const wet = k.room("house", 0.6);
    const bus = k.gain(0.9);
    bus.connect(wet);
    k.drop(0, 128, 46, 1.0, 0.26, bus);
    k.burst(0, "pink", "lowpass", 1400, 0.8, 0.8, 0.05, bus);
    for (const [f, v, d] of [[742, 0.12, 0.7], [1893, 0.07, 0.5], [3310, 0.03, 0.3]] as const) k.ping(0.002, f * k.num("pitch", 1), v, d, bus);
    k.burst(0.1, "white", "bandpass", 3000, 3, 0.08, 0.03, bus);
  },
  cloth(k) {
    const g = k.gain([[0, 0], [k.dur * 0.3, 0.2], [k.dur * 0.5, 0.06], [k.dur * 0.7, 0.16], [k.dur, 0]]);
    k.noise("pink", k.filter("bandpass", 2400, 0.7, g));
  },

  // --- the machine ---------------------------------------------------------------
  hall(k) {
    const g = k.gain([[0, 0], [0.4, 1], [k.dur - 0.05, 1], [k.dur, 0]]);
    k.noise("brown", k.filter("lowpass", 180, 0.5, k.gain(0.3, g)));
    k.osc("sawtooth", 100, k.filter("bandpass", 1200, 3, k.gain(0.05, g)));
    k.osc("sine", 50, k.gain(0.03, g));
  },
  spindle(k) {
    const up = k.num("up", 2.0);
    const g = k.gain([[0, 0], [0.2, 0.3], [up, 1], [k.dur - 0.05, 1], [k.dur, 0]]);
    const f: Points = [[0, 22], [up, 148], [k.dur, 151]];
    const f2: Points = f.map(([t, v]) => [t, v * 3.98]);
    const lp = k.filter("lowpass", [[0, 300], [up, 1300]], 0.7, g);
    k.osc("sawtooth", f, k.gain(0.09, lp));
    k.osc("sawtooth", f.map(([t, v]) => [t, v * 1.503] as [number, number]), k.gain(0.04, lp));
    k.osc("sine", f2, k.gain(0.035, g));
    k.noise("pink", k.filter("bandpass", 700, 0.8, k.gain(0.07, lp)));
    k.burst(0.02, "white", "bandpass", 1600, 2, 0.3, 0.05, k.out);
  },
  cutting(k) {
    const l = k.num("level", 0.5);
    const wet = k.room("hall", 0.35);
    const g = k.gain([[0, 0], [0.05, l], [k.dur - 0.06, l], [k.dur, 0]]);
    g.connect(wet);
    // chatter: the slug is out of round, so the cut comes and goes with each turn
    const am = k.gain(0.62, g);
    const lfo = k.gain(0.36, am.gain as unknown as AudioNode);
    k.osc("sawtooth", 24, lfo);
    for (const [f, q, v] of [[2850, 9, 1.5], [4300, 12, 1.1], [6700, 8, 0.6], [1150, 3, 0.35]] as const) k.noise("white", k.filter("bandpass", [[0, f], [k.dur * 0.5, f * 1.07], [k.dur, f * 0.96]], q, k.gain(v * 0.5, am)));
    k.osc("sawtooth", [[0, 2210], [k.dur, 2350]], k.filter("bandpass", 2300, 14, k.gain(0.05, am)));
    k.noise("brown", k.filter("lowpass", 300, 1, k.gain(0.5, am)));
  },
  /** Thirty-six small weights landing, each a different length of the same bar. */
  pieces(k) {
    const wet = k.room("hall", 0.4);
    const bus = k.gain(0.5);
    bus.connect(wet);
    (k.data.times as number[]).forEach((t, i) => {
      const f = 1560 * Math.pow(2, [0, 3, 5, 7, 10, 12][i % 6]! / 12) * (1 + Math.floor(i / 6) * 0.012);
      k.ping(t, f, 0.16, 0.32, bus);
      k.ping(t, f * 2.71, 0.07, 0.18, bus);
      k.burst(t, "white", "bandpass", 3200, 2, 0.3, 0.018, bus);
      k.drop(t, 190, 90, 0.3, 0.06, bus);
    });
  },
  sweep(k) {
    for (const [a, b, v] of k.data.strokes as Array<[number, number, number]>) {
      const g = k.gain([[0, 0], [a, 0], [a + (b - a) * 0.25, v], [b, 0], [k.dur, 0]]);
      k.noise("white", k.filter("bandpass", [[0, 1900], [a, 1900], [b, 3600]], 0.8, g), a, b);
      const r = rng(Math.floor(a * 100));
      for (let i = 0; i < 30; i++) {
        const t = a + r() * (b - a);
        if (t > k.off) k.ping(t, 3200 + r() * 4200, 0.02 * v * 5, 0.05, k.out);
      }
    }
  },
  breaker(k) {
    const wet = k.room((k.data.room as SpaceName) ?? "hall", 0.6);
    const bus = k.gain(k.num("level", 0.8));
    bus.connect(wet);
    k.drop(0, 260, 80, 0.9, 0.1, bus);
    k.burst(0, "white", "bandpass", 1700, 2, 0.8, 0.03, bus);
    k.burst(0.045, "white", "bandpass", 2700, 3, 0.4, 0.02, bus);
  },

  // --- the basement ---------------------------------------------------------------
  cellar(k) {
    const g = k.gain([[0, 0], [0.5, 1], [k.dur - 0.4, 1], [k.dur, 0]]);
    k.osc("sawtooth", 100, k.filter("bandpass", 600, 5, k.gain(0.045, g)));
    k.noise("brown", k.filter("lowpass", 140, 0.6, k.gain(0.3, g)));
    const wet = k.room("vault", 0.5, g);
    for (let t = 2.2; t < k.dur; t += 5.3) if (t > k.off) k.ping(t, 1330, 0.05, 0.09, wet), k.ping(t + 0.02, 1720, 0.03, 0.07, wet);
  },
  pliers(k) {
    const wet = k.room("vault", 0.12);
    const bus = k.gain(0.8);
    bus.connect(wet);
    k.burst(0, "white", "bandpass", 2300, 4, 0.4, 0.03, bus);
    const g = k.gain([[0, 0], [0.4, 0], [0.5, 0.1], [k.num("pop", 1.6) - 0.05, 0.16], [k.num("pop", 1.6), 0]], bus);
    k.osc("sawtooth", [[0, 340], [0.6, 390], [1.0, 330], [1.6, 470]], k.filter("bandpass", 2100, 9, g));
    const p = k.num("pop", 1.6);
    k.drop(p, 520, 150, 0.7, 0.07, bus);
    k.burst(p, "white", "bandpass", 1500, 1.5, 0.7, 0.04, bus);
    k.ping(p + 0.005, 3420, 0.08, 0.3, bus);
  },
  seat(k) {
    const bus = k.gain(0.8);
    bus.connect(k.room("vault", 0.12));
    k.burst(0, "pink", "bandpass", 700, 2, 0.5, 0.09, bus);
    k.drop(0.05, 340, 120, 0.7, 0.07, bus);
    k.ping(0.05, 1980, 0.08, 0.35, bus);
  },
  action(k) {
    const bus = k.gain(k.num("level", 0.8));
    bus.connect(k.room("vault", 0.3));
    for (const [t, f, v] of k.data.taps as Array<[number, number, number]>) {
      k.burst(t, "white", "bandpass", f, 2.4, v, 0.03, bus);
      k.drop(t, 330, 110, v * 0.7, 0.05, bus);
      k.ping(t + 0.003, f * 1.31, v * 0.12, 0.16, bus);
      k.ping(t + 0.003, f * 2.07, v * 0.06, 0.1, bus);
    }
  },
  /** Caseless pistol round in twenty square metres of concrete. */
  gunshot(k) {
    const dry = k.gain(1.0);
    const shaper = k.ac.createWaveShaper();
    const c = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) c[i] = Math.tanh(((i / 511.5) - 1) * 2.6);
    shaper.curve = c;
    shaper.connect(dry);
    shaper.connect(k.room("vault", 1.9));
    k.burst(0, "white", "highpass", 1200, 0.5, 1.5, 0.03, shaper);
    k.burst(0.001, "white", "lowpass", 3400, 0.6, 1.5, 0.16, shaper);
    k.burst(0.004, "brown", "lowpass", 480, 0.8, 1.6, 0.4, shaper);
    k.drop(0, 190, 38, 1.5, 0.34, shaper);
    // slap between the long walls
    for (let i = 1; i < 6; i++) k.burst(0.021 * i, "white", "bandpass", 1500 - i * 130, 0.8, 0.8 / i, 0.05, shaper);
  },
  thump(k) {
    const bus = k.gain(0.8);
    k.drop(0, 150, 55, 0.9, 0.14, bus);
    k.burst(0, "pink", "lowpass", 700, 0.8, 0.9, 0.07, bus);
  },
  wet(k) {
    const g = k.gain([[0, 0], [0.1, 0.35], [k.dur * 0.6, 0.14], [k.dur, 0]]);
    k.noise("pink", k.filter("bandpass", [[0, 500], [k.dur, 1400]], 2.6, g));
    const r = rng(12);
    for (let i = 0; i < 16; i++) k.burst(0.05 + r() * k.dur * 0.8, "white", "bandpass", 700 + r() * 1400, 5, 0.2 * r(), 0.03, k.out);
  },
  gravel(k) {
    const r = rng(k.num("seed", 5));
    const l = k.num("level", 0.4);
    const bus = k.gain(l);
    bus.connect(k.room("vault", 0.12));
    const n = k.num("grains", 60);
    for (let i = 0; i < n; i++) {
      const t = Math.pow(r(), k.num("shape", 1.4)) * (k.dur - 0.15);
      const f = 1500 + r() * 4200;
      if (t < k.off) continue;
      k.burst(t, "white", "bandpass", f, 6, 0.3 + r() * 0.6, 0.02 + r() * 0.02, bus);
      if (r() > 0.6) k.ping(t, f * 0.8, 0.06, 0.06, bus);
    }
  },

  // --- Base One ---------------------------------------------------------------------
  vent(k) {
    const g = k.gain([[0, 0], [0.5, 1], [k.dur - 0.5, 1], [k.dur, 0]]);
    k.noise("pink", k.filter("bandpass", 380, 0.6, k.gain(0.18, g)));
    k.noise("brown", k.filter("lowpass", 120, 0.6, k.gain(0.4, g)));
    k.osc("sine", 232, k.gain(0.008, g));
  },
  /** The locator, faithfully reporting where he is not. */
  locator(k) {
    const l = k.num("level", 0.09);
    for (let n = Math.ceil(k.abs / 1.25); n * 1.25 < k.abs + k.dur - 0.1; n++) {
      const t = n * 1.25 - k.abs;
      if (t < k.off) continue;
      k.ping(t, 1318, l, 0.14, k.out);
      k.ping(t + 0.07, 1976, l * 0.6, 0.12, k.out);
    }
  },
  latch(k) {
    const bus = k.gain(0.6);
    k.burst(0, "white", "bandpass", 1900, 2, 0.6, 0.03, bus);
    k.drop(0, 260, 110, 0.6, 0.06, bus);
    k.burst(0.08, "white", "bandpass", 2900, 3, 0.35, 0.02, bus);
  },
};

export const SOUND_NAMES = Object.keys(FACTORIES);

export function defineSounds<C>(bus: WebAudioCueBus<C>): void {
  for (const [name, make] of Object.entries(FACTORIES)) {
    bus.define(name, (context) => {
      const kit = new Kit(context);
      make(kit);
      return { stop: () => kit.stop() };
    });
  }
}

/** Direct entry used by the offline mix check. */
export function renderSound(name: string, context: SoundFactoryContext): void {
  FACTORIES[name]?.(new Kit(context));
}

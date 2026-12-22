import type { SoundFactoryContext, SoundHandle, WebAudioCueBus } from "@agentbench/cinematic-player";

/**
 * Everything audible is computed here, at runtime, from oscillators and sample
 * arrays. Each factory is one instrument; the cue list says when it plays and
 * passes its score through `payload`.
 */

type AC = AudioContext;
type Buf = AudioBuffer;

/* ---------- raw material ------------------------------------------------------ */

function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const cache = new WeakMap<AC, Map<string, Buf>>();
function make(ac: AC, key: string, seconds: number, channels: number, fill: (data: Float32Array[], sr: number) => void): Buf {
  let m = cache.get(ac);
  if (!m) cache.set(ac, (m = new Map()));
  let b = m.get(key);
  if (!b) {
    b = ac.createBuffer(channels, Math.max(1, Math.floor(seconds * ac.sampleRate)), ac.sampleRate);
    fill(Array.from({ length: channels }, (_, c) => b!.getChannelData(c)), ac.sampleRate);
    m.set(key, b);
  }
  return b;
}
function white(ac: AC): Buf {
  return make(ac, "white", 4, 1, ([d]) => { const r = rng(11); for (let i = 0; i < d!.length; i++) d![i] = r() * 2 - 1; });
}
function pink(ac: AC): Buf {
  return make(ac, "pink", 5, 1, ([d]) => {
    const r = rng(23);
    let a = 0, b = 0, c = 0;
    for (let i = 0; i < d!.length; i++) { const w = r() * 2 - 1; a = 0.997 * a + w * 0.029; b = 0.985 * b + w * 0.032; c = 0.95 * c + w * 0.048; d![i] = (a + b + c + w * 0.02) * 1.6; }
  });
}
function brown(ac: AC): Buf {
  return make(ac, "brown", 6, 1, ([d]) => { const r = rng(37); let a = 0; for (let i = 0; i < d!.length; i++) { a = 0.996 * a + (r() * 2 - 1) * 0.06; d![i] = a * 1.7; } });
}

/** Room responses: early reflections placed by hand, then a filtered tail. */
function impulse(ac: AC, kind: "cellar" | "room" | "hall" | "void"): Buf {
  const spec = {
    cellar: { len: 2.1, decay: 3.4, lp: 0.42, early: [[0.004, 0.95], [0.0072, 0.9], [0.011, 0.82], [0.0163, 0.78], [0.021, 0.7], [0.029, 0.62], [0.037, 0.55], [0.049, 0.46], [0.063, 0.38]], tail: 0.55 },
    room: { len: 0.7, decay: 9, lp: 0.3, early: [[0.006, 0.4], [0.013, 0.3], [0.021, 0.22]], tail: 0.2 },
    hall: { len: 1.8, decay: 3.4, lp: 0.35, early: [[0.012, 0.35], [0.027, 0.3], [0.045, 0.2]], tail: 0.25 },
    void: { len: 5, decay: 1.1, lp: 0.16, early: [], tail: 0.3 },
  }[kind];
  return make(ac, "ir-" + kind, spec.len, 2, (chs, sr) => {
    chs.forEach((d, c) => {
      const r = rng(91 + c * 17);
      let lp = 0;
      for (let i = 0; i < d.length; i++) {
        const t = i / sr;
        const cut = spec.lp * Math.exp(-t * 0.9);
        lp += cut * ((r() * 2 - 1) - lp);
        d[i] = lp * spec.tail * Math.exp(-t * spec.decay) * Math.min(1, t / 0.008);
      }
      for (const [t, g] of spec.early as [number, number][]) { const i = Math.floor((t * (1 + c * 0.07)) * sr); for (let k = 0; k < 24; k++) if (i + k < d.length) d[i + k]! += g * (k % 2 ? -0.5 : 1) * Math.exp(-k * 0.25); }
      // Unit energy, so a wet level means the same thing in every room.
      let e = 0;
      for (let i = 0; i < d.length; i++) e += d[i]! * d[i]!;
      const k = 1 / Math.sqrt(e || 1);
      for (let i = 0; i < d.length; i++) d[i]! *= k;
    });
  });
}

/** Karplus–Strong string, rendered once per pitch. */
function pluck(ac: AC, freq: number, damp = 0.5): Buf {
  return make(ac, `ks${freq.toFixed(2)}-${damp}`, 4.5, 1, ([d], sr) => {
    const n = Math.max(2, Math.round(sr / freq)), r = rng(Math.round(freq * 7)), line = new Float32Array(n);
    let p = 0;
    for (let i = 0; i < n; i++) { p += 0.45 * ((r() * 2 - 1) - p); line[i] = p; }
    let i = 0, prev = 0;
    for (let k = 0; k < d!.length; k++) {
      const v = line[i]!;
      const y = (v * (1 - damp * 0.5) + prev * damp * 0.5) * 0.9975;
      prev = v;
      line[i] = y;
      i = (i + 1) % n;
      d![k] = y * 2.2 * Math.min(1, k / 60);
    }
  });
}

/* ---------- patching helpers --------------------------------------------------- */

class Rig {
  readonly ac: AC;
  readonly now: number;
  readonly nodes: AudioScheduledSourceNode[] = [];
  constructor(readonly c: SoundFactoryContext) {
    this.ac = c.audioContext;
    this.now = this.ac.currentTime;
  }
  /** Audio-clock time of a moment measured from the cue's start. */
  at(t: number): number { return this.now + Math.max(0, t - this.c.offset); }
  passed(t: number): boolean { return t < this.c.offset - 0.02; }
  get length(): number { return this.c.cue.end - this.c.cue.start; }
  gain(v: number, to: AudioNode = this.c.output): GainNode { const g = this.ac.createGain(); g.gain.value = v; g.connect(to); return g; }
  /** Breakpoint envelope in cue time that also works when joined midway. */
  env(p: AudioParam, points: [number, number][]): void {
    const o = this.c.offset;
    let v = points[0]![1];
    for (let i = 1; i < points.length; i++) {
      const [ta, va] = points[i - 1]!, [tb, vb] = points[i]!;
      if (o >= tb) v = vb; else if (o > ta) v = va + ((vb - va) * (o - ta)) / (tb - ta);
    }
    p.cancelScheduledValues(0);
    p.setValueAtTime(v, this.now);
    for (const [t, x] of points) if (t > o) p.linearRampToValueAtTime(x, this.at(t));
  }
  /** Fade a whole bed in and out inside the cue so nothing ends on a click. */
  bed(level: number, fadeIn: number, fadeOut: number, to: AudioNode = this.c.output): GainNode {
    const g = this.gain(0, to), L = this.length;
    this.env(g.gain, [[0, 0], [fadeIn, level], [Math.max(fadeIn, L - fadeOut), level], [L - 0.01, 0]]);
    return g;
  }
  filter(type: BiquadFilterType, f: number, q: number, to: AudioNode): BiquadFilterNode { const n = this.ac.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.connect(to); return n; }
  loop(b: Buf, to: AudioNode, rate = 1): AudioBufferSourceNode {
    const s = this.ac.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; s.connect(to); s.start(this.now, (this.c.offset * rate) % b.duration); this.nodes.push(s); return s;
  }
  shot(b: Buf, t: number, to: AudioNode, dur?: number, rate = 1, from = 0): void {
    if (this.passed(t)) return;
    const s = this.ac.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; s.connect(to);
    s.start(this.at(t), from, dur === undefined ? undefined : dur * rate); this.nodes.push(s);
  }
  osc(type: OscillatorType, f: number, to: AudioNode, t = 0, dur?: number): OscillatorNode {
    const o = this.ac.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); o.start(this.at(t));
    if (dur !== undefined) o.stop(this.at(t + dur)); this.nodes.push(o); return o;
  }
  reverb(kind: Parameters<typeof impulse>[1], wet: number, to: AudioNode = this.c.output): ConvolverNode { const v = this.ac.createConvolver(); v.normalize = false; v.buffer = impulse(this.ac, kind); v.connect(this.gain(wet, to)); return v; }
  pan(p: number, to: AudioNode): StereoPannerNode { const n = this.ac.createStereoPanner(); n.pan.value = p; n.connect(to); return n; }
  /** Percussive noise burst. */
  tick(t: number, o: { f: number; q?: number; type?: BiquadFilterType; a?: number; d: number; v: number }, to: AudioNode): void {
    if (this.passed(t)) return;
    const T = this.at(t), g = this.gain(0, to);
    g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(o.v, T + (o.a ?? 0.001)); g.gain.exponentialRampToValueAtTime(0.0002, T + (o.a ?? 0.001) + o.d);
    this.shot(white(this.ac), t, this.filter(o.type ?? "bandpass", o.f, o.q ?? 1, g), o.d + 0.05, 1, (t * 1.37) % 3);
  }
  /** Struck resonance. */
  ping(t: number, f: number, d: number, v: number, to: AudioNode, type: OscillatorType = "sine", bendTo?: number): void {
    if (this.passed(t)) return;
    const T = this.at(t), g = this.gain(0, to);
    g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + 0.002); g.gain.exponentialRampToValueAtTime(0.0002, T + d);
    const o = this.osc(type, f, g, t, d + 0.05);
    if (bendTo) { o.frequency.setValueAtTime(f, T); o.frequency.exponentialRampToValueAtTime(bendTo, T + d * 0.6); }
  }
  done(): SoundHandle { return { stop: () => { for (const n of this.nodes) { try { n.stop(); } catch { /* already ended */ } } } }; }
}

type P = Record<string, unknown>;
const pay = (c: SoundFactoryContext) => (c.cue.payload ?? {}) as P;
const times = (c: SoundFactoryContext) => (pay(c).at as number[] | undefined) ?? [0];

/** Suit conduction: nothing above a few hundred hertz survives the trip through bone and fabric. */
const conducted = (r: Rig, to: AudioNode, f = 420) => r.filter("lowpass", f, 0.8, r.filter("lowpass", f * 1.4, 0.5, to));

export function registerSounds<C>(bus: WebAudioCueBus<C>): void {
  const def = (name: string, f: (r: Rig, c: SoundFactoryContext) => void) => bus.define(name, (c) => { const r = new Rig(c); f(r, c); return r.done(); });

  /* ---- score ---- */

  // Slow bowed pad: detuned saws under a breathing low-pass.
  def("pad", (r, c) => {
    const p = pay(c) as { chords: [number, number[]][]; cut?: number; xf?: number };
    const out = r.gain(1), wet = r.reverb("void", 0.5);
    const xf = p.xf ?? 2.5, L = r.length;
    p.chords.forEach(([t, notes], i) => {
      const end = p.chords[i + 1]?.[0] ?? L;
      if (r.c.offset > end + 0.1) return;
      const g = r.gain(0, out); g.connect(wet);
      const a = Math.min(xf, (end - t) * 0.45), z = Math.min(L - 0.02, end + (i < p.chords.length - 1 ? xf * 0.8 : 0));
      r.env(g.gain, t > 0 ? [[0, 0], [t, 0], [t + a, 1 / notes.length], [Math.max(t + a, end - 0.4), 1 / notes.length], [z, 0]] : [[0, 0], [a, 1 / notes.length], [Math.max(a, end - (i < p.chords.length - 1 ? 0.4 : xf)), 1 / notes.length], [z, 0]]);
      const lp = r.filter("lowpass", p.cut ?? 700, 0.4, g);
      r.env(lp.frequency, [[t, (p.cut ?? 700) * 0.55], [(t + end) / 2, p.cut ?? 700], [end, (p.cut ?? 700) * 0.6]]);
      notes.forEach((n, j) => [-1, 1].forEach((s) => { const o = r.osc("sawtooth", n, r.gain(0.32, r.pan(s * 0.5, lp))); o.detune.value = s * (5 + j * 1.4); }));
      r.osc("sine", notes[0]!, r.gain(0.45, g));
    });
  });
  // Plucked strings; score is [time, frequency, velocity].
  def("pluck", (r, c) => {
    const p = pay(c) as { notes: [number, number, number][]; damp?: number };
    const wet = r.reverb("void", 0.55), dry = r.gain(0.8);
    p.notes.forEach(([t, f, v], i) => { const g = r.gain(v, r.pan(Math.sin(i * 2.4) * 0.35, dry)); g.connect(wet); r.shot(pluck(r.ac, f, p.damp ?? 0.5), t, g); });
  });
  def("bell", (r, c) => {
    const p = pay(c) as { notes: [number, number, number][] };
    const wet = r.reverb("void", 0.8), dry = r.gain(0.5);
    for (const [t, f, v] of p.notes) for (const [k, a, d] of [[1, 1, 4.2], [2.01, 0.35, 2.6], [2.98, 0.16, 1.5], [5.43, 0.07, 0.7]] as const) { r.ping(t, f * k, d, v * a, dry); r.ping(t, f * k, d, v * a * 0.6, wet); }
  });
  // Sub pulse locked to the machine's cycle.
  def("pulse", (r, c) => {
    const p = pay(c) as { every: number; f: number; accent?: number };
    const out = r.bed(1, 1.2, 1.5), hall = r.reverb("hall", 0.25, out);
    const n = Math.floor(r.length / p.every);
    for (let i = 0; i < n; i++) {
      const t = i * p.every, a = i % (p.accent ?? 4) === 0;
      r.ping(t, (a ? 1 : 1.5) * p.f * 1.6, 0.42, a ? 0.55 : 0.28, out, "sine", (a ? 1 : 1.5) * p.f);
      r.tick(t + p.every / 2, { f: 5200, q: 3, d: 0.03, v: 0.05 }, out);
      if (a) r.ping(t, p.f * 6, 0.25, 0.03, hall, "triangle");
    }
  });
  // One bow stroke that never releases: the ten seconds.
  def("wire", (r, c) => {
    const p = pay(c) as { f: number; to: number };
    const L = r.length, g = r.gain(0);
    r.env(g.gain, [[0, 0], [L * 0.3, 0.25], [L * 0.97, 1], [L - 0.004, 1], [L - 0.001, 0]]);
    const lp = r.filter("lowpass", 1200, 1, g);
    r.env(lp.frequency, [[0, 700], [L, 5200]]);
    for (const [k, v] of [[1, 0.22], [1.004, 0.2], [2, 0.06], [2.995, 0.05]] as const) { const o = r.osc("sawtooth", p.f * k, r.gain(v, lp)); r.env(o.frequency, [[0, p.f * k], [L, p.to * k]]); }
    const sub = r.osc("sine", 36, r.gain(0.5, g)); r.env(sub.frequency, [[0, 32], [L, 49]]);
    g.connect(r.reverb("hall", 0.5));
  });

  /* ---- the old house ---- */

  def("houseTone", (r) => {
    const out = r.bed(1, 0.6, 0.8);
    r.loop(pink(r.ac), r.filter("lowpass", 380, 0.3, r.gain(0.09, out)));
    r.loop(brown(r.ac), r.filter("lowpass", 140, 0.3, r.gain(0.12, out)), 0.7);
    const wet = r.reverb("room", 0.6, out), n = Math.floor(r.length);
    // An old pendulum clock, tick and tock at different pitches.
    for (let i = 0; i < n; i++) { const t = i + 0.35; for (const to of [out, wet]) { r.tick(t, { f: i % 2 ? 2100 : 2700, q: 5, d: 0.028, v: 0.09 }, to); r.ping(t, i % 2 ? 410 : 520, 0.05, 0.018, to); } }
  });
  def("switch", (r, c) => { const w = r.reverb("room", 0.5); for (const t of times(c)) for (const to of [r.c.output, w]) { r.tick(t, { f: 3200, q: 2, d: 0.016, v: 0.7 }, to); r.tick(t + 0.028, { f: 1500, q: 2, d: 0.03, v: 0.5 }, to); r.ping(t + 0.028, 240, 0.05, 0.25, to); } });
  def("flicker", (r) => { const g = r.gain(0); r.env(g.gain, [[0, 0.25], [0.1, 0.02], [0.16, 0.3], [0.24, 0.05], [0.35, 0.22], [r.length - 0.05, 0]]); const bp = r.filter("bandpass", 1800, 1.4, g); r.osc("sawtooth", 100, bp); r.osc("square", 200, r.gain(0.3, bp)); });
  def("steps", (r, c) => {
    const w = r.reverb((pay(c).room as "room") ?? "room", 0.5);
    times(c).forEach((t, i) => { for (const to of [r.c.output, w]) { r.ping(t, 105 + (i % 2) * 14, 0.09, 0.4, to, "sine", 60); r.tick(t, { f: 700, q: 0.7, d: 0.05, v: 0.22 }, to); r.tick(t + 0.07, { f: 1700, q: 0.8, d: 0.045, v: 0.08 }, to); } });
  });
  def("stoneDown", (r, c) => {
    const w = r.reverb("room", 0.7);
    for (const t of times(c)) for (const to of [r.c.output, w]) { r.ping(t, 150, 0.22, 0.75, to, "sine", 74); r.tick(t, { f: 900, q: 0.8, d: 0.05, v: 0.5 }, to); r.ping(t + 0.004, 2310, 0.5, 0.035, to); r.ping(t + 0.004, 3470, 0.32, 0.02, to); }
  });
  def("porcelain", (r, c) => { const w = r.reverb("room", 0.5); for (const t of times(c)) for (const to of [r.c.output, w]) { r.ping(t, 2650, 0.5, 0.16, to); r.ping(t, 4120, 0.3, 0.09, to); r.ping(t, 6790, 0.15, 0.05, to); r.tick(t, { f: 5000, q: 1, d: 0.012, v: 0.2 }, to); } });
  def("cloth", (r, c) => { for (const t of times(c)) { const g = r.gain(0); r.env(g.gain, [[t, 0], [t + 0.09, 0.32], [t + 0.17, 0.1], [t + 0.28, 0.24], [t + 0.5, 0]]); r.shot(pink(r.ac), t, r.filter("bandpass", 2300, 0.6, g), 0.55, 1, (t * 0.7) % 3); } });

  /* ---- suit interior ---- */

  // Breath through a regulator, close to the ear. score: [inhale time, depth]
  def("breath", (r, c) => {
    const p = pay(c) as { cycles: [number, number][]; sharp?: number };
    const room = r.gain(1), body = r.filter("peaking", 520, 1.2, room);
    body.gain.value = 6;
    for (const [t, v] of p.cycles) {
      if (r.c.offset > t + 3.4) continue;
      const inh = r.gain(0, body), exh = r.gain(0, body);
      r.env(inh.gain, [[t, 0], [t + 0.5, 0.17 * v], [t + 1.0, 0.24 * v], [t + 1.25, 0]]);
      r.env(exh.gain, [[t + 1.55, 0], [t + 1.75, 0.3 * v], [t + 2.4, 0.12 * v], [t + 3.2, 0]]);
      const fi = r.filter("bandpass", 1250, 0.9, inh), fo = r.filter("bandpass", 620, 0.8, exh);
      r.env(fi.frequency, [[t, 800], [t + 1.1, 1700]]);
      r.env(fo.frequency, [[t + 1.55, 820], [t + 3, 380]]);
      r.shot(white(r.ac), t, fi, 1.3, 1, (t * 0.31) % 2);
      r.shot(white(r.ac), t + 1.5, fo, 1.8, 1, (t * 0.47) % 2);
      r.tick(t + 1.36, { f: 1600, q: 5, d: 0.02, v: 0.1 }, room); // valve
    }
  });
  def("suitFan", (r) => { const o = r.bed(1, 1.2, 1); r.loop(pink(r.ac), r.filter("bandpass", 260, 0.8, r.gain(0.1, o))); r.osc("triangle", 118, r.gain(0.012, o)); r.osc("sine", 236.6, r.gain(0.006, o)); r.loop(brown(r.ac), r.filter("lowpass", 90, 0.4, r.gain(0.16, o))); });
  def("heart", (r, c) => { for (const [i, t] of times(c).entries()) { const k = 0.75 + (i % 3) * 0.06; r.ping(t, 74, 0.17, 0.85 * k, r.c.output, "sine", 44); r.ping(t + 0.24, 62, 0.15, 0.5 * k, r.c.output, "sine", 40); r.tick(t, { f: 130, q: 1, type: "lowpass", d: 0.07, v: 0.35 }, r.c.output); } });

  /* ---- radio ---- */

  const channel = (r: Rig, out: AudioNode, level: number) => {
    const hp = r.filter("highpass", 420, 0.7, out), lp = r.filter("lowpass", 3100, 0.7, hp), g = r.gain(level, lp);
    r.loop(white(r.ac), g);
    return lp;
  };
  // Open carrier with squelch: chirp in, hiss, tail out.
  def("carrier", (r) => { const L = r.length, g = r.gain(1), b = r.bed(1, 0.02, 0.05, g); channel(r, b, 0.05); r.ping(0.0, 1180, 0.09, 0.1, g, "square"); r.tick(0, { f: 1900, q: 0.8, d: 0.05, v: 0.22 }, g); r.tick(Math.max(0, L - 0.16), { f: 1600, q: 0.7, d: 0.11, v: 0.25 }, g); });
  def("chime", (r, c) => { const lp = r.filter("bandpass", 1300, 0.6, r.gain(1)); const notes = (pay(c).notes as number[]) ?? [784, 988, 1175]; notes.forEach((n, i) => { r.ping(i * 0.2, n, 0.55, 0.28, lp, "triangle"); }); });
  def("overload", (r) => {
    const L = r.length, g = r.gain(0), sh = r.ac.createWaveShaper(), k = new Float32Array(257);
    for (let i = 0; i < 257; i++) { const x = (i - 128) / 128; k[i] = Math.tanh(x * 7); }
    sh.curve = k; sh.connect(r.filter("bandpass", 1500, 0.5, g));
    r.env(g.gain, [[0, 0.5], [0.12, 0.16], [0.5, 0.3], [0.62, 0.08], [1.3, 0.22], [1.5, 0.07], [L - 0.05, 0.1], [L - 0.002, 0]]);
    r.loop(white(r.ac), r.gain(0.8, sh));
    const w = r.osc("square", 730, r.gain(0.25, sh)); r.env(w.frequency, [[0, 1900], [0.2, 700], [0.55, 1250], [1.2, 480], [L, 900]]);
  });
  def("radioAlarm", (r) => { const L = r.length, g = r.bed(1, 0.02, 0.01), lp = r.filter("bandpass", 1700, 0.8, g); for (let t = 0; t < L - 0.2; t += 0.42) { r.ping(t, 1480, 0.17, 0.3, lp, "square"); r.ping(t + 0.17, 1110, 0.17, 0.3, lp, "square"); } });
  // A suit venting, heard only because its wearer's microphone is still open.
  def("vent", (r) => { const L = r.length, g = r.gain(0), hp = r.filter("bandpass", 2600, 0.7, g); r.env(g.gain, [[0, 0], [0.03, 0.5], [L * 0.4, 0.26], [L - 0.02, 0.01]]); r.env(hp.frequency, [[0, 3400], [L, 900]]); r.loop(white(r.ac), hp); });
  def("radioOff", (r) => { r.tick(0, { f: 1200, q: 1.5, d: 0.02, v: 0.8 }, r.c.output); r.ping(0, 190, 0.06, 0.5, r.c.output); });
  def("oldRadio", (r) => {
    const o = r.bed(1, 0.9, 0.7), bp = r.filter("bandpass", 1300, 0.5, o), w = r.reverb("room", 0.4, o);
    r.loop(pink(r.ac), r.gain(0.13, bp)); r.osc("sawtooth", 100, r.gain(0.012, bp));
    const n = Math.floor(r.length / 0.37), x = rng(5); for (let i = 0; i < n; i++) if (x() > 0.6) r.tick(i * 0.37 + x() * 0.3, { f: 2400, q: 1, d: 0.012, v: 0.12 * x() }, w);
  });

  /* ---- workshop ---- */

  def("shopTone", (r) => { const o = r.bed(1, 0.8, 0.5); for (const [f, v] of [[50, 0.09], [100, 0.06], [150, 0.02], [237, 0.012]] as const) r.osc("sine", f, r.gain(v, o)); r.loop(brown(r.ac), r.filter("lowpass", 210, 0.4, r.gain(0.24, o))); });
  def("servo", (r, c) => { const w = r.reverb("hall", 0.4), d = (pay(c).dur as number) ?? 0.9; for (const t of times(c)) { const g = r.gain(0); g.connect(w); r.env(g.gain, [[t, 0], [t + 0.06, 0.1], [t + d - 0.1, 0.1], [t + d, 0]]); const o = r.osc("sawtooth", 180, r.filter("bandpass", 900, 1.6, g), t, d); r.env(o.frequency, [[t, 160], [t + 0.2, 330], [t + d - 0.15, 330], [t + d, 120]]); r.tick(t + d, { f: 500, q: 0.9, d: 0.09, v: 0.5 }, w); r.tick(t + d, { f: 500, q: 0.9, d: 0.09, v: 0.5 }, r.c.output); } });
  // Spindle motor plus the chuck's jaw-passing tone.
  def("spindle", (r, c) => {
    const L = r.length, f = (pay(c).f as number) ?? 178, o = r.gain(0);
    r.env(o.gain, [[0, 0], [0.4, 0.5], [1.4, 1], [L - 0.5, 1], [L - 0.01, 0]]);
    o.connect(r.reverb("hall", 0.35));
    for (const [k, v] of [[1, 0.1], [2, 0.05], [3, 0.035], [6.02, 0.012]] as const) { const x = r.osc(k === 1 ? "triangle" : "sawtooth", f * k, r.gain(v, r.filter("lowpass", 1500, 0.5, o))); r.env(x.frequency, [[0, 30 * k], [1.4, f * k], [L - 0.5, f * k], [L, f * k * 0.7]]); }
    r.loop(pink(r.ac), r.filter("bandpass", 700, 0.7, r.gain(0.12, o)));
  });
  // Carbide on iron-nickel: a screaming resonance that hunts, over chips and coolant spit.
  def("cutting", (r) => {
    const L = r.length, o = r.gain(0);
    r.env(o.gain, [[0, 0], [0.06, 1], [L * 0.3, 0.75], [L * 0.55, 1], [L - 0.12, 0.85], [L - 0.01, 0]]);
    o.connect(r.reverb("hall", 0.3));
    for (const [f, v, d] of [[2870, 0.05, 140], [4310, 0.03, 230], [1430, 0.03, 60]] as const) { const x = r.osc("sawtooth", f, r.gain(v, r.filter("bandpass", f, 9, o))); r.osc("sine", 23 + d * 0.03, r.gain(d, x.frequency as unknown as AudioNode)); }
    r.loop(white(r.ac), r.filter("bandpass", 5200, 0.7, r.gain(0.16, o)));
    r.loop(white(r.ac), r.filter("bandpass", 1900, 1.6, r.gain(0.12, o)), 0.6);
  });
  def("parting", (r, c) => {
    const w = r.reverb("hall", 0.45);
    for (const t of times(c)) {
      const g = r.gain(0); g.connect(w);
      r.env(g.gain, [[t, 0], [t + 0.03, 0.42], [t + 0.15, 0.34], [t + 0.17, 0]]);
      if (!r.passed(t)) { const x = r.osc("sawtooth", 3100, r.filter("bandpass", 3100, 5, r.gain(0.3, g)), t, 0.2); r.env(x.frequency, [[t, 2600], [t + 0.17, 3900]]); }
      r.shot(white(r.ac), t, r.filter("bandpass", 4600, 0.8, r.gain(0.5, g)), 0.2);
      for (const to of [r.c.output, w]) { r.ping(t + 0.42, 3240, 0.28, 0.12, to); r.ping(t + 0.42, 5130, 0.16, 0.07, to); r.ping(t + 0.5, 3010, 0.18, 0.05, to); r.tick(t + 0.42, { f: 1500, q: 1, d: 0.03, v: 0.3 }, to); }
    }
  });
  def("setDown", (r, c) => { const w = r.reverb("hall", 0.35); times(c).forEach((t, i) => { for (const to of [r.c.output, w]) { r.ping(t, 2900 + (i % 6) * 85, 0.16, 0.1, to); r.ping(t, 640, 0.05, 0.2, to); r.tick(t, { f: 2600, q: 1, d: 0.02, v: 0.28 }, to); } }); });
  def("sweep", (r, c) => { for (const t of times(c)) { const g = r.gain(0); r.env(g.gain, [[t, 0], [t + 0.25, 0.2], [t + 0.7, 0.13], [t + 0.95, 0]]); r.shot(white(r.ac), t, r.filter("bandpass", 3600, 0.7, g), 1, 0.9, t % 2); } const x = rng(3); for (let i = 0; i < 26; i++) r.ping(times(c)[0]! + x() * 3.1, 3800 + x() * 3600, 0.05, 0.02 * x(), r.c.output); });
  def("powerDown", (r) => { const L = r.length, g = r.gain(0); r.env(g.gain, [[0, 0.2], [L * 0.6, 0.08], [L - 0.02, 0]]); const x = r.osc("triangle", 170, r.filter("lowpass", 700, 0.6, g)); r.env(x.frequency, [[0, 170], [L, 26]]); });

  /* ---- cellar ---- */

  def("cellarTone", (r) => {
    const L = r.length, o = r.bed(1, 0.8, 0.3);
    r.loop(brown(r.ac), r.filter("lowpass", 120, 0.6, r.gain(0.07, o)), 0.6);
    r.osc("sawtooth", 100, r.filter("bandpass", 400, 1.8, r.gain(0.012, o)));
    const w = r.reverb("cellar", 0.7, o);
    for (let i = 0, t = 1.6; t < L - 1; i++, t += 2.9 + ((i * 7) % 5) * 0.42) { r.ping(t, 900 + (i % 3) * 130, 0.09, 0.16, w, "sine", 1700); r.ping(t, 900, 0.07, 0.04, o, "sine", 1700); }
  });
  def("pliers", (r) => {
    const w = r.reverb("cellar", 0.16), o = r.c.output;
    for (const to of [o, w]) { r.tick(0.65, { f: 2200, q: 2, d: 0.03, v: 0.4 }, to); r.ping(0.65, 1450, 0.12, 0.06, to); }
    for (let i = 0; i < 9; i++) r.tick(1.35 + i * 0.075, { f: 900 + i * 90, q: 6, d: 0.03, v: 0.22 }, o); // adhesive giving way
    for (const to of [o, w]) { r.tick(2.07, { f: 1300, q: 0.7, d: 0.045, v: 0.95 }, to); r.ping(2.07, 330, 0.07, 0.4, to, "triangle", 170); r.ping(3.95, 3600, 0.4, 0.12, to); r.ping(4.05, 3500, 0.3, 0.07, to); }
  });
  def("graft", (r) => { const g = r.gain(0); r.env(g.gain, [[0.4, 0], [0.7, 0.16], [1.1, 0.05], [1.3, 0]]); r.shot(pink(r.ac), 0.4, r.filter("bandpass", 1300, 3, g), 1); const w = r.reverb("cellar", 0.14); for (const to of [r.c.output, w]) { r.tick(2.45, { f: 900, q: 0.9, d: 0.05, v: 0.6 }, to); r.ping(2.45, 210, 0.09, 0.4, to); r.ping(2.46, 2750, 0.3, 0.05, to); } });
  def("magazine", (r, c) => { const w = r.reverb("cellar", 0.2); for (const t of times(c)) for (const to of [r.c.output, w]) { r.tick(t, { f: 2600, q: 1.4, d: 0.025, v: 0.8 }, to); r.ping(t, 420, 0.06, 0.4, to, "triangle"); r.ping(t + 0.003, 1870, 0.14, 0.12, to); r.tick(t + 0.045, { f: 1400, q: 1.2, d: 0.04, v: 0.5 }, to); } });
  def("slide", (r, c) => { const w = r.reverb("cellar", 0.2); for (const t of times(c)) for (const to of [r.c.output, w]) { r.tick(t, { f: 3000, q: 0.8, a: 0.05, d: 0.09, v: 0.35 }, to); r.tick(t + 0.19, { f: 2100, q: 1, d: 0.045, v: 0.95 }, to); r.ping(t + 0.19, 960, 0.12, 0.2, to); r.ping(t + 0.19, 310, 0.07, 0.4, to, "triangle"); } });
  // The loudest thing in the film. Crack, blast, body, and concrete throwing it all back.
  def("gunshot", (r, c) => {
    const pre = r.gain(1), dry = r.gain(0.85, r.c.output);
    pre.connect(dry); pre.connect(r.reverb("cellar", 1.25));
    const slap = r.ac.createDelay(0.2); slap.delayTime.value = 0.058; pre.connect(slap); slap.connect(r.filter("lowpass", 2400, 0.4, r.gain(0.4)));
    for (const t of times(c)) {
      r.tick(t, { f: 6500, q: 0.4, a: 0.0004, d: 0.012, v: 1.3 }, pre);
      r.tick(t + 0.001, { f: 1500, q: 0.3, type: "lowpass", a: 0.001, d: 0.16, v: 1.5 }, pre);
      r.tick(t + 0.004, { f: 420, q: 0.4, type: "lowpass", a: 0.002, d: 0.34, v: 1.4 }, pre);
      r.ping(t, 165, 0.3, 1.2, pre, "sine", 38);
      r.tick(t + 0.09, { f: 2700, q: 2, d: 0.03, v: 0.2 }, pre);
      r.tick(t + 0.02, { f: 260, q: 1, d: 0.12, v: 0.7 }, pre); // hit in wet cloth
    }
  });
  def("tinnitus", (r) => { const L = r.length, g = r.gain(0); r.env(g.gain, [[0, 0], [0.4, 0.05], [2.6, 0.075], [L * 0.6, 0.03], [L - 0.02, 0]]); r.osc("sine", 5630, g); r.osc("sine", 5641, r.gain(0.5, g)); r.osc("sine", 7950, r.gain(0.22, g)); });
  def("flesh", (r, c) => { for (const t of times(c)) { const g = r.gain(0); r.env(g.gain, [[t, 0], [t + 0.12, 0.3], [t + 0.42, 0]]); const bp = r.filter("bandpass", 700, 2.4, g); r.env(bp.frequency, [[t, 1200], [t + 0.4, 340]]); r.shot(pink(r.ac), t, bp, 0.5); } });
  def("gravel", (r, c) => { const x = rng(8); for (const t of times(c)) for (let i = 0; i < 15; i++) { const u = t + x() * 0.7; r.tick(u, { f: 2200 + x() * 3000, q: 3, d: 0.014, v: 0.22 * x() }, r.c.output); r.ping(u, 2500 + x() * 2500, 0.05, 0.03 * x(), r.c.output); } });

  /* ---- vacuum: only what the suit itself carries ---- */

  def("muffledGun", (r, c) => {
    const o = conducted(r, r.gain(1), 210);
    for (const t of times(c)) { r.ping(t, 88, 0.15, 0.9, o, "sine", 40); r.tick(t, { f: 170, q: 0.8, type: "lowpass", d: 0.06, v: 0.8 }, o); r.ping(t + 0.05, 205, 0.05, 0.16, o, "triangle"); }
  });
  def("muffledClick", (r, c) => { const o = conducted(r, r.gain(1), (pay(c).lp as number) ?? 640); for (const t of times(c)) { r.tick(t, { f: 480, q: 1.2, d: 0.035, v: 1 }, o); r.ping(t, 150, 0.09, 0.8, o); r.ping(t, 560, 0.12, 0.22, o); } });
  def("ratchet", (r) => { const o = conducted(r, r.gain(1), 760); for (let i = 0; i < 8; i++) { r.tick(i * 0.085, { f: 640, q: 2, d: 0.022, v: 0.7 }, o); r.ping(i * 0.085, 190, 0.04, 0.4, o); } r.ping(0.86, 120, 0.13, 0.9, o); const g = r.gain(0); r.env(g.gain, [[0.86, 0], [0.9, 0.22], [1.25, 0.05], [1.7, 0]]); r.shot(white(r.ac), 0.86, r.filter("bandpass", 1500, 0.8, g), 0.9); });
  def("thruster", (r) => { const L = r.length, g = r.gain(0), o = conducted(r, g, 260); r.env(g.gain, [[0, 0], [0.18, 0.9], [0.6, 0.6], [Math.max(0.7, L - 1.6), 0.5], [L - 0.02, 0]]); r.loop(brown(r.ac), r.gain(1.0, o), 1.3); r.loop(pink(r.ac), r.gain(0.5, o)); });
  // Not a sound in space: the hull feeling its own hatch.
  def("hatch", (r) => { const o = r.gain(1), lp = conducted(r, o, 330); r.ping(0.3, 62, 0.6, 0.8, lp, "sine", 34); r.tick(0.3, { f: 200, q: 1, d: 0.12, v: 0.8 }, lp); const g = r.gain(0, lp); r.env(g.gain, [[0.6, 0], [0.8, 0.26], [2.3, 0.2], [2.6, 0]]); r.osc("sawtooth", 46, g); r.loop(brown(r.ac), g); r.ping(2.6, 54, 0.7, 0.9, lp, "sine", 30); });
  def("relay", (r, c) => { for (const t of times(c)) { r.tick(t, { f: 900, q: 2, d: 0.02, v: 0.5 }, r.c.output); r.ping(t + 0.02, 1046, 0.16, 0.1, r.c.output, "triangle"); } });
  def("locator", (r, c) => { const g = r.gain(1); for (const t of times(c)) { r.ping(t, 1760, 0.09, 0.14, g, "triangle"); r.ping(t + 0.1, 2349, 0.12, 0.1, g, "triangle"); } });
  def("cabinTone", (r) => { const o = r.bed(1, 0.05, 0.05); r.loop(pink(r.ac), r.filter("lowpass", 900, 0.4, r.gain(0.12, o))); r.osc("sine", 120, r.gain(0.03, o)); });
}

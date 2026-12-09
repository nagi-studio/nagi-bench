import type { SoundFactoryContext, SoundHandle } from "@agentbench/cinematic-player";

/**
 * A small synthesis kit shared by every sound in the film.
 *
 * Everything is built from Web Audio nodes at the moment a cue starts. A cue can also
 * start part-way through (after a pause or a seek), so every envelope is written in
 * *cue time* and picks up wherever the playhead is: `offset` seconds into the cue.
 */

export type NoiseColour = "white" | "pink" | "brown";
export type Room = "cellar" | "shop" | "room" | "alley";
export type Points = ReadonlyArray<readonly [number, number]>;

export const TAU = Math.PI * 2;

export function hashText(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** mulberry32: the same cue always sounds the same. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Noise and room responses, made once per audio context
// ---------------------------------------------------------------------------

const NOISE_SECONDS = 4;
const NOISE_RMS = 0.3;
const noiseCache = new WeakMap<BaseAudioContext, Map<NoiseColour, AudioBuffer>>();

function makeNoise(ctx: BaseAudioContext, colour: NoiseColour): AudioBuffer {
  const sr = ctx.sampleRate;
  const n = Math.floor(NOISE_SECONDS * sr);
  const seam = Math.floor(0.06 * sr);
  const buffer = ctx.createBuffer(2, n, sr);
  for (let ch = 0; ch < 2; ch++) {
    const rnd = seeded(hashText(colour) + ch * 7919);
    const raw = new Float32Array(n + seam);
    if (colour === "white") {
      for (let i = 0; i < raw.length; i++) raw[i] = rnd() * 2 - 1;
    } else if (colour === "pink") {
      // Paul Kellet's filter bank: equal energy per octave.
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < raw.length; i++) {
        const w = rnd() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856;
        b4 = 0.55 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.016898;
        raw[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
        b6 = w * 0.115926;
      }
    } else {
      // a leaky integrator: flat below ~150 Hz, falling 6 dB an octave above it
      let y = 0;
      for (let i = 0; i < raw.length; i++) {
        y = (y + 0.02 * (rnd() * 2 - 1)) / 1.02;
        raw[i] = y;
      }
    }
    let sum = 0;
    for (let i = 0; i < raw.length; i++) sum += raw[i]! * raw[i]!;
    const g = NOISE_RMS / Math.sqrt(sum / raw.length);
    const d = buffer.getChannelData(ch);
    for (let i = 0; i < n; i++) {
      const x = raw[i]! * g;
      // the tail is folded into the head so the loop has no seam
      d[i] = i < seam ? x + raw[n + i]! * g * (1 - i / seam) : x;
    }
  }
  return buffer;
}

export function noiseBuffer(ctx: BaseAudioContext, colour: NoiseColour): AudioBuffer {
  let byColour = noiseCache.get(ctx);
  if (!byColour) {
    byColour = new Map();
    noiseCache.set(ctx, byColour);
  }
  let buffer = byColour.get(colour);
  if (!buffer) {
    buffer = makeNoise(ctx, colour);
    byColour.set(colour, buffer);
  }
  return buffer;
}

/** Reverberation time of each place in the film. */
export const ROOM_SECONDS: Record<Room, number> = { cellar: 2.1, shop: 1.3, room: 0.8, alley: 0.55 };
const irCache = new WeakMap<BaseAudioContext, Map<Room, AudioBuffer>>();

function makeImpulse(ctx: BaseAudioContext, room: Room): AudioBuffer {
  const seconds = ROOM_SECONDS[room];
  const sr = ctx.sampleRate;
  const n = Math.floor(seconds * sr);
  const buffer = ctx.createBuffer(2, n, sr);
  const pre = Math.floor((room === "cellar" ? 0.014 : 0.006) * sr);
  for (let ch = 0; ch < 2; ch++) {
    const rnd = seeded(hashText(room) + ch * 977);
    const d = buffer.getChannelData(ch);
    // the late field: noise that loses its top end as it dies
    let lp = 0;
    for (let i = pre; i < n; i++) {
      const t = (i - pre) / sr;
      const k = 0.9 - 0.78 * Math.min(1, t / (seconds * 0.6));
      lp += k * (rnd() * 2 - 1 - lp);
      d[i] = (lp / Math.sqrt(k / (2 - k))) * Math.exp((-6.91 * t) / seconds);
    }
    // a few early reflections off the nearest surfaces
    const taps = room === "cellar" ? 9 : 6;
    for (let j = 0; j < taps; j++) {
      const i = Math.floor((0.004 + rnd() * (room === "cellar" ? 0.07 : 0.04)) * sr);
      d[i] = d[i]! + (rnd() > 0.5 ? 1 : -1) * (0.9 - j * 0.07) * (ch === 0 ? 1 : 0.85);
    }
    let energy = 0;
    for (let i = 0; i < n; i++) energy += d[i]! * d[i]!;
    const g = 1 / Math.sqrt(energy);
    for (let i = 0; i < n; i++) d[i] = d[i]! * g;
  }
  return buffer;
}

export function impulse(ctx: BaseAudioContext, room: Room): AudioBuffer {
  let byRoom = irCache.get(ctx);
  if (!byRoom) {
    byRoom = new Map();
    irCache.set(ctx, byRoom);
  }
  let buffer = byRoom.get(room);
  if (!buffer) {
    buffer = makeImpulse(ctx, room);
    byRoom.set(room, buffer);
  }
  return buffer;
}

// ---------------------------------------------------------------------------
// The kit
// ---------------------------------------------------------------------------

export interface BurstOptions {
  colour?: NoiseColour;
  type?: BiquadFilterType;
  /** Filter frequency, or the start of a sweep to `f1`. */
  f?: number;
  f1?: number;
  sweep?: number;
  q?: number;
  rate?: number;
  peak?: number;
  attack?: number;
  decay?: number;
  hold?: number;
}

export interface ToneOptions {
  wave?: OscillatorType;
  /** Frequency, or the start of a glide to `f1`. */
  f: number;
  f1?: number;
  glide?: number;
  peak?: number;
  attack?: number;
  decay?: number;
  hold?: number;
}

export class Kit {
  readonly ctx: BaseAudioContext;
  readonly sr: number;
  /** Context time at which the factory was called. */
  readonly now: number;
  /** Context time of the cue's own zero. */
  readonly t0: number;
  /** Seconds of the cue that have already gone by. */
  readonly offset: number;
  readonly len: number;
  readonly payload: Record<string, unknown>;
  readonly rnd: () => number;
  readonly bus: GainNode;
  private readonly live: AudioScheduledSourceNode[] = [];
  private readonly made: AudioNode[] = [];
  private readonly sends = new Map<Room, GainNode>();

  constructor(c: SoundFactoryContext) {
    this.ctx = c.audioContext;
    this.sr = this.ctx.sampleRate;
    this.now = this.ctx.currentTime;
    this.offset = Math.max(0, c.offset);
    this.t0 = this.now - this.offset;
    this.len = c.cue.end - c.cue.start;
    this.payload = (c.cue.payload ?? {}) as Record<string, unknown>;
    this.rnd = seeded(hashText(c.cue.id));
    this.bus = this.ctx.createGain();
    this.bus.connect(c.output);
    this.made.push(this.bus);
  }

  /** Context time of cue time τ. */
  at(tau: number): number {
    return this.t0 + tau;
  }

  gain(value = 1): GainNode {
    const node = this.ctx.createGain();
    node.gain.value = value;
    this.made.push(node);
    return node;
  }

  filter(type: BiquadFilterType, frequency: number, q = 0.707): BiquadFilterNode {
    const node = this.ctx.createBiquadFilter();
    node.type = type;
    node.frequency.value = frequency;
    node.Q.value = q;
    this.made.push(node);
    return node;
  }

  pan(position: number): StereoPannerNode {
    const node = this.ctx.createStereoPanner();
    node.pan.value = position;
    this.made.push(node);
    return node;
  }

  osc(type: OscillatorType, frequency: number): OscillatorNode {
    const node = this.ctx.createOscillator();
    node.type = type;
    node.frequency.value = frequency;
    this.made.push(node);
    return node;
  }

  /** A looping noise source; start it with `run`. */
  noise(colour: NoiseColour, rate = 1): AudioBufferSourceNode {
    const node = this.ctx.createBufferSource();
    node.buffer = noiseBuffer(this.ctx, colour);
    node.loop = true;
    node.playbackRate.value = rate;
    this.made.push(node);
    return node;
  }

  /** Connect nodes in series; the last one is the destination and is returned. */
  wire(...nodes: AudioNode[]): AudioNode {
    for (let i = 1; i < nodes.length; i++) nodes[i - 1]!.connect(nodes[i]!);
    return nodes[nodes.length - 1]!;
  }

  /** Add `source`, scaled by `depth`, to an AudioParam. */
  mod(source: AudioNode, param: AudioParam, depth: number): void {
    const scale = this.gain(depth);
    source.connect(scale);
    scale.connect(param);
  }

  /**
   * A looping control signal: `shape(u)` gives its value at phase u ∈ [0, 1). It starts
   * at `phase`, advanced by however much of the cue has already gone by.
   */
  loop(seconds: number, shape: (u: number) => number, phase = 0): AudioBufferSourceNode {
    const n = Math.max(2, Math.round(seconds * this.sr));
    const buffer = this.ctx.createBuffer(1, n, this.sr);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < n; i++) data[i] = shape(i / n);
    return this.playLoop(buffer, seconds, phase);
  }

  /** A looping texture: `fill` writes one period into a buffer. */
  loopBuffer(seconds: number, fill: (data: Float32Array, sr: number) => void, phase = 0): AudioBufferSourceNode {
    const n = Math.max(2, Math.round(seconds * this.sr));
    const buffer = this.ctx.createBuffer(1, n, this.sr);
    fill(buffer.getChannelData(0), this.sr);
    return this.playLoop(buffer, seconds, phase);
  }

  private playLoop(buffer: AudioBuffer, seconds: number, phase: number): AudioBufferSourceNode {
    const node = this.ctx.createBufferSource();
    node.buffer = buffer;
    node.loop = true;
    this.made.push(node);
    this.live.push(node);
    const start = (((phase + this.offset / seconds) % 1) + 1) % 1;
    node.start(this.now, start * seconds);
    node.stop(this.t0 + this.len + 0.05);
    return node;
  }

  /** Start a source at cue time τ (or now, if that is already past) and stop it at cue time `end`. */
  run(source: AudioScheduledSourceNode, tau: number, end: number, offset = 0): boolean {
    const stop = this.t0 + end;
    if (stop <= this.now) return false;
    const start = Math.max(this.now, this.t0 + tau);
    if (offset > 0 && source instanceof AudioBufferSourceNode) source.start(start, offset);
    else source.start(start);
    source.stop(stop);
    this.live.push(source);
    return true;
  }

  /**
   * Piecewise automation in cue time, linear or exponential. If the playhead is already
   * past the first point the curve starts from the value it would have by now.
   */
  line(param: AudioParam, pts: Points, exp = false): void {
    const o = this.offset;
    const between = (a: number, b: number, k: number): number => (exp ? a * Math.pow(b / a, k) : a + (b - a) * k);
    const [first, firstValue] = pts[0]!;
    if (first > o) param.setValueAtTime(firstValue, this.t0 + first);
    let value = firstValue;
    if (o > first) {
      value = pts[pts.length - 1]![1];
      for (let i = 1; i < pts.length; i++) {
        if (o <= pts[i]![0]) {
          const [t0, a] = pts[i - 1]!;
          const [t1, b] = pts[i]!;
          value = between(a, b, (o - t0) / (t1 - t0));
          break;
        }
      }
    }
    param.setValueAtTime(value, this.now);
    for (const [t, v] of pts) {
      if (t <= o) continue;
      if (exp) param.exponentialRampToValueAtTime(Math.max(1e-4, v), this.t0 + t);
      else param.linearRampToValueAtTime(v, this.t0 + t);
    }
  }

  /** Fade a sustained sound in and out across the whole cue. */
  fade(param: AudioParam, attack: number, release: number, level = 1): void {
    const a = Math.min(attack, this.len * 0.45);
    const r = Math.min(release, this.len * 0.45);
    this.line(param, [[0, 0], [a, level], [this.len - r, level], [this.len, 0]]);
  }

  /**
   * A percussive envelope: silence → `peak` over `attack`, an optional `hold`, then an
   * exponential fall with time constant `decay`. The event starts at cue time τ; if the
   * playhead is already inside it the envelope picks up where it would be.
   */
  hit(param: AudioParam, tau: number, peak: number, attack: number, decay: number, hold = 0): void {
    const start = this.t0 + tau;
    const release = start + attack + hold;
    const elapsed = Math.max(0, this.now - start);
    const value = elapsed < attack ? (peak * elapsed) / attack : elapsed < attack + hold ? peak : peak * Math.exp(-(elapsed - attack - hold) / decay);
    param.setValueAtTime(value, this.now);
    if (elapsed < attack) param.linearRampToValueAtTime(peak, start + attack);
    else if (hold > 0 && elapsed < attack + hold) param.setValueAtTime(peak, release);
    param.setTargetAtTime(0, Math.max(this.now, release), decay);
  }

  /** A filtered noise burst with a percussive envelope. */
  burst(dest: AudioNode, tau: number, o: BurstOptions): void {
    const attack = o.attack ?? 0.001;
    const decay = o.decay ?? 0.03;
    const hold = o.hold ?? 0;
    const len = attack + hold + decay * 9 + 0.02;
    if (this.at(tau) + len <= this.now) return;
    const g = this.gain(0);
    const source = this.noise(o.colour ?? "white", o.rate ?? 1);
    const f = this.filter(o.type ?? "bandpass", o.f ?? 1000, o.q ?? 0.8);
    if (o.f1 !== undefined) this.line(f.frequency, [[tau, o.f ?? 1000], [tau + (o.sweep ?? attack + decay), o.f1]], true);
    this.wire(source, f, g, dest);
    this.run(source, tau, tau + len, this.rnd() * NOISE_SECONDS * 0.9);
    this.hit(g.gain, tau, o.peak ?? 1, attack, decay, hold);
  }

  /** An oscillator with a percussive envelope and an optional glide. */
  tone(dest: AudioNode, tau: number, o: ToneOptions): void {
    const attack = o.attack ?? 0.002;
    const decay = o.decay ?? 0.05;
    const hold = o.hold ?? 0;
    const len = attack + hold + decay * 9 + 0.02;
    if (this.at(tau) + len <= this.now) return;
    const g = this.gain(0);
    const osc = this.osc(o.wave ?? "sine", o.f);
    if (o.f1 !== undefined) this.line(osc.frequency, [[tau, o.f], [tau + (o.glide ?? attack + decay), o.f1]], true);
    this.wire(osc, g, dest);
    this.run(osc, tau, tau + len);
    this.hit(g.gain, tau, o.peak ?? 1, attack, decay, hold);
  }

  /** Decaying sine partials: [frequency, peak, decay]. Struck metal, glass, porcelain. */
  partials(dest: AudioNode, tau: number, list: ReadonlyArray<readonly [number, number, number]>, attack = 0.001): void {
    for (const [f, peak, decay] of list) this.tone(dest, tau, { f, peak, attack, decay });
  }

  /** A point where dry sound and a reverb send meet. */
  mix(room: Room, wet: number, dry = 1): GainNode {
    const input = this.gain(dry);
    input.connect(this.bus);
    let send = this.sends.get(room);
    if (!send) {
      const conv = this.ctx.createConvolver();
      conv.normalize = false;
      conv.buffer = impulse(this.ctx, room);
      const out = this.gain(1);
      send = this.gain(1);
      this.wire(send, conv, out, this.bus);
      this.made.push(conv, out, send);
      this.sends.set(room, send);
    }
    this.wire(input, this.gain(wet), send);
    return input;
  }

  handle(): SoundHandle {
    return { stop: () => this.stop() };
  }

  private stop(): void {
    for (const source of this.live) {
      try {
        source.stop();
      } catch {
        // already stopped, or never started
      }
    }
    this.live.length = 0;
    for (const node of this.made) {
      try {
        node.disconnect();
      } catch {
        // already gone
      }
    }
    this.made.length = 0;
  }
}

/** Add a decaying sine chirp to a buffer at time `t0`. */
export function chirp(data: Float32Array, sr: number, t0: number, f0: number, f1: number, decay: number, peak: number): void {
  const start = Math.floor(t0 * sr);
  const n = Math.min(data.length - start, Math.floor(decay * 9 * sr));
  const rise = Math.max(1, Math.floor(0.0015 * sr));
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    phase += (TAU * (f0 + (f1 - f0) * Math.min(1, t / (decay * 1.5)))) / sr;
    data[start + i] = data[start + i]! + Math.sin(phase) * Math.exp(-t / decay) * peak * Math.min(1, i / rise);
  }
}

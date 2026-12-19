import type { SoundCue, WebAudioCueBus } from "@agentbench/cinematic-player";
import { T } from "../cues/timeline";

/**
 * Procedural Web Audio sound design for "尘世之外".
 * Everything is synthesized at runtime from oscillators, algorithmic noise,
 * computed impulse responses and filters. No audio files, no samples, no voices.
 *
 * Physical environment rules honoured here and in cues/sound.ts:
 *  - Basement gunshots: massive concrete early reflections + long hard reverb.
 *  - Vacuum exterior: ZERO airborne gunshots/explosions/impacts. Only suit-interior
 *    breath & heartbeat, body-conducted low-passed vibrations, suit-borne RF radio,
 *    and non-diegetic score pads.
 */

interface Handle {
  stop: () => void;
}

type FactoryCtx = { audioContext: AudioContext; output: GainNode; cue: SoundCue; offset: number };
type Factory = (ctx: FactoryCtx) => Handle | void;

const buffers = new WeakMap<AudioContext, Map<string, AudioBuffer>>();

function cacheFor(ac: AudioContext): Map<string, AudioBuffer> {
  let m = buffers.get(ac);
  if (!m) {
    m = new Map();
    buffers.set(ac, m);
  }
  return m;
}

function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function cachedBuffer(ac: AudioContext, key: string, build: (ac: AudioContext) => AudioBuffer): AudioBuffer {
  const m = cacheFor(ac);
  const found = m.get(key);
  if (found) return found;
  const b = build(ac);
  m.set(key, b);
  return b;
}

function noiseBuf(ac: AudioContext, key: string, seconds: number, color: "white" | "pink" | "brown" = "white", seed = 7): AudioBuffer {
  return cachedBuffer(ac, key, () => {
    const sr = ac.sampleRate;
    const len = Math.max(1, Math.floor(sr * seconds));
    const b = ac.createBuffer(1, len, sr);
    const d = b.getChannelData(0);
    const r = rng(seed);
    let b0 = 0, b1 = 0, b2 = 0, last = 0;
    for (let i = 0; i < len; i++) {
      const w = r() * 2 - 1;
      if (color === "white") d[i] = w;
      else if (color === "pink") {
        b0 = 0.99765 * b0 + w * 0.099046;
        b1 = 0.963 * b1 + w * 0.2965164;
        b2 = 0.57 * b2 + w * 1.0526913;
        d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
      } else {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      }
    }
    return b;
  });
}

/** Compute a stereo impulse response with discrete early reflections + diffuse tail. */
function irBuf(
  ac: AudioContext,
  key: string,
  seconds: number,
  decay: number,
  earlyMs: number[],
  earlyGain: number,
  damp: number,
  seed = 42,
): AudioBuffer {
  return cachedBuffer(ac, key, () => {
    const sr = ac.sampleRate;
    const len = Math.floor(sr * seconds);
    const buf = ac.createBuffer(2, len, sr);
    const r = rng(seed);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const env = Math.exp((-t / decay) * 6.9);
        const n = r() * 2 - 1;
        lp = lp + damp * (n - lp);
        d[i] = lp * env * 0.55;
      }
      earlyMs.forEach((ms, idx) => {
        const offset = Math.floor(((ms / 1000) * sr) * (ch === 0 ? 1 : 1.07) + (ch ? 3 : 0) * (idx + 1));
        if (offset < len) {
          const g = earlyGain * Math.pow(0.84, idx) * (idx % 2 === 0 ? 1 : 0.86);
          d[offset] += g;
          if (offset + 1 < len) d[offset + 1] += g * 0.5;
        }
      });
      // normalize energy so convolver is predictable
      let sum = 0;
      for (let i = 0; i < len; i++) sum += d[i] * d[i];
      const norm = sum > 0 ? 1 / Math.sqrt(sum / 2.5) : 1;
      for (let i = 0; i < len; i++) d[i] *= Math.min(1.6, norm);
    }
    return buf;
  });
}

function basementIR(ac: AudioContext): AudioBuffer {
  // Small concrete cellar: hard close walls (fast dense early taps), metallic ceiling slap.
  return irBuf(ac, "ir-basement", 1.55, 0.58, [6.5, 11, 16.5, 21, 29, 38, 49, 63, 79, 97, 118], 0.95, 0.62, 101);
}
function roomIR(ac: AudioContext): AudioBuffer {
  // Warm timber siheyuan interior: soft, short, woody.
  return irBuf(ac, "ir-room", 0.45, 0.16, [9, 17, 28, 41], 0.32, 0.28, 202);
}
function workshopIR(ac: AudioContext): AudioBuffer {
  // Big empty industrial hall: spacious slapback & metallic decay.
  return irBuf(ac, "ir-workshop", 1.3, 0.5, [23, 39, 61, 83, 119, 157], 0.45, 0.45, 303);
}

// ---------- node plumbing helpers ----------
interface Rig {
  ac: AudioContext;
  output: GainNode;
  offset: number;
  sources: AudioScheduledSourceNode[];
  nodes: AudioNode[];
  timers: number[];
  stopFns: Array<() => void>;
  room?: ConvolverNode;
  roomGain?: GainNode;
}

function makeRig(ctx: FactoryCtx, reverb?: "basement" | "room" | "workshop", wet = 0.4): Rig {
  const { audioContext: ac, output, offset } = ctx;
  const rig: Rig = { ac, output, offset, sources: [], nodes: [output], timers: [], stopFns: [] };
  if (reverb) {
    const conv = ac.createConvolver();
    conv.buffer = reverb === "basement" ? basementIR(ac) : reverb === "room" ? roomIR(ac) : workshopIR(ac);
    const wg = ac.createGain();
    wg.gain.value = wet;
    conv.connect(wg);
    wg.connect(output);
    rig.room = conv;
    rig.roomGain = wg;
  }
  return rig;
}

function nowT(r: Rig): number {
  return r.ac.currentTime;
}

function trackSrc(r: Rig, s: AudioScheduledSourceNode, startAt: number, stopAt?: number): AudioScheduledSourceNode {
  r.sources.push(s);
  try { s.start(startAt); } catch { /* ignore */ }
  if (stopAt !== undefined) {
    try { s.stop(stopAt); } catch { /* ignore */ }
  }
  return s;
}

function gain(r: Rig, val = 1, dest?: AudioNode): GainNode {
  const g = r.ac.createGain();
  g.gain.value = val;
  r.nodes.push(g);
  g.connect(dest ?? r.output);
  if (r.room && dest !== r.room) {
    // optional send configured by caller via connectSend
  }
  return g;
}

function sendToRoom(r: Rig, node: AudioNode, amount: number): void {
  if (!r.room || amount <= 0) return;
  const s = r.ac.createGain();
  s.gain.value = amount;
  node.connect(s);
  s.connect(r.room);
}

function filt(r: Rig, type: BiquadFilterType, freq: number, q = 1, dest?: AudioNode): BiquadFilterNode {
  const f = r.ac.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  f.connect(dest ?? r.output);
  r.nodes.push(f);
  return f;
}

function osc(r: Rig, type: OscillatorType, freq: number, dest: AudioNode): OscillatorNode {
  const o = r.ac.createOscillator();
  o.type = type;
  o.frequency.value = freq;
  o.connect(dest);
  r.nodes.push(o);
  return o;
}

function noiseSrc(r: Rig, color: "white" | "pink" | "brown" = "white", seed = 11, loop = true): AudioBufferSourceNode {
  const s = r.ac.createBufferSource();
  s.buffer = noiseBuf(r.ac, `noise-${color}`, color === "white" ? 3 : 4, color, seed);
  s.loop = loop;
  r.nodes.push(s);
  return s;
}

function panNode(r: Rig, pan: number, dest?: AudioNode): AudioNode {
  if (typeof r.ac.createStereoPanner === "function") {
    const p = r.ac.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, pan));
    p.connect(dest ?? r.output);
    r.nodes.push(p);
    return p;
  }
  return dest ?? r.output;
}

function shaper(r: Rig, amount = 40, dest?: AudioNode): WaveShaperNode {
  const ws = r.ac.createWaveShaper();
  const curve = new Float32Array(1024);
  for (let i = 0; i < 1024; i++) {
    const x = (i / 1023) * 2 - 1;
    curve[i] = Math.tanh(x * amount) / Math.tanh(amount);
  }
  ws.curve = curve;
  ws.oversample = "2x";
  ws.connect(dest ?? r.output);
  r.nodes.push(ws);
  return ws;
}

function finishRig(r: Rig): Handle {
  // clean up nodes that have already ended via time guard
  return {
    stop: () => {
      for (const id of r.timers) clearTimeout(id);
      for (const s of r.sources) {
        try { s.stop(); } catch { /* ignore */ }
        try { s.disconnect(); } catch { /* ignore */ }
      }
      for (const n of r.nodes) {
        if (n === r.output) continue;
        try { n.disconnect(); } catch { /* ignore */ }
      }
      r.sources.length = 0;
      r.nodes.length = 0;
    },
  };
}

// ---------- reusable pre-rendered loops ----------

/** Guzheng / guqin-like pentatonic plucked strings played through a small bedside radio. */
function guzhengRadioBuf(ac: AudioContext): AudioBuffer {
  return cachedBuffer(ac, "loop-guzheng-radio", () => {
    const sr = ac.sampleRate;
    const dur = 12.0;
    const buf = ac.createBuffer(1, Math.floor(sr * dur), sr);
    const out = buf.getChannelData(0);
    const r = rng(888);
    // D pentatonic minor-ish old Chinese melody (D4 F4 G4 A4 C5 D5 A3)
    const notes = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 220.0, 261.63];
    // compose a quiet, meandering phrase with rests
    const phrase: Array<[number, number, number]> = [
      [0.0, 0, 1.1], [0.9, 2, 0.8], [1.7, 3, 1.4], [3.1, 2, 0.9],
      [4.2, 1, 1.0], [5.1, 0, 2.2], [7.6, 5, 1.2], [8.6, 4, 0.9], [9.5, 3, 1.8],
    ];
    const noteBufs: AudioBuffer[] = [];
    for (const f of notes) {
      const len = Math.floor(sr * 3.2);
      const b = ac.createBuffer(1, len, sr);
      const d = b.getChannelData(0);
      // Karplus-Strong pluck
      const period = Math.max(2, Math.round(sr / f));
      const line = new Float32Array(period);
      for (let i = 0; i < period; i++) line[i] = r() * 2 - 1;
      // pre-smooth initial burst for softer plucked string timbre
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 1; i < period; i++) line[i] = (line[i] + line[i - 1]) * 0.5;
      }
      let idx = 0;
      let prev = 0;
      for (let i = 0; i < len; i++) {
        const cur = line[idx];
        const next = line[(idx + 1) % period];
        const v = 0.996 * (cur + next) * 0.5;
        line[idx] = v;
        prev = prev * 0.35 + v * 0.65;
        d[i] = prev * Math.exp(-i / (sr * 1.3));
        idx = (idx + 1) % period;
      }
      noteBufs.push(b);
    }
    for (const [start, noteIdx, gainVal] of phrase) {
      const nb = noteBufs[noteIdx % noteBufs.length];
      const off = Math.floor(start * sr);
      for (let i = 0; i < nb.length && off + i < out.length; i++) {
        out[off + i] += nb.getChannelData(0)[i] * 0.16 * gainVal;
      }
    }
    // gentle radio speaker filtering (band-limited via simple one-pole filters) + tiny hiss
    let hp = 0, lp = 0;
    for (let i = 0; i < out.length; i++) {
      const x = out[i];
      hp = 0.94 * (hp + x - (i > 0 ? out[i - 1] : 0));
      lp = lp * 0.82 + hp * 0.18;
      out[i] = lp + (r() * 2 - 1) * 0.0022;
    }
    // crossfade loop seam
    const fade = Math.floor(sr * 0.05);
    for (let i = 0; i < fade; i++) {
      const k = i / fade;
      out[i] *= k;
      out[out.length - 1 - i] *= k;
    }
    return buf;
  });
}

/** Suit-interior breathing loop: in (1.8s) - brief hold - out (2.4s), two cycles = 9s. */
function breathLoopBuf(ac: AudioContext, fast = false): AudioBuffer {
  const key = fast ? "loop-breath-fast" : "loop-breath-slow";
  return cachedBuffer(ac, key, () => {
    const sr = ac.sampleRate;
    const cycle = fast ? 2.5 : 4.6;
    const dur = cycle * 2;
    const b = ac.createBuffer(2, Math.floor(sr * dur), sr);
    const r = rng(fast ? 55 : 44);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      let lp1 = 0, lp2 = 0, hp = 0, prev = 0;
      for (let i = 0; i < d.length; i++) {
        const t = (i / sr) % cycle;
        let env = 0;
        let cutoff = 0.12;
        if (t < cycle * 0.36) {
          const u = t / (cycle * 0.36);
          env = Math.sin(u * Math.PI) * (fast ? 0.9 : 0.65);
          cutoff = 0.16;
        } else if (t < cycle * 0.42) {
          env = 0.05;
        } else if (t < cycle * 0.9) {
          const u = (t - cycle * 0.42) / (cycle * 0.48);
          env = Math.sin(u * Math.PI) * (fast ? 0.75 : 0.5);
          cutoff = 0.11;
        }
        const w = r() * 2 - 1;
        lp1 = lp1 + cutoff * (w - lp1);
        lp2 = lp2 + cutoff * (lp1 - lp2);
        hp = 0.96 * (hp + lp2 - prev);
        prev = lp2;
        // faint valve hiss on exhale
        const valve = t > cycle * 0.42 && t < cycle * 0.85 ? 0.06 * Math.sin(Math.PI * (t - cycle * 0.42) / (cycle * 0.43)) * w : 0;
        const panBias = ch === 0 ? 1.0 : 0.92;
        d[i] = (lp2 * env * 1.9 + valve + hp * 0.25 * env) * panBias;
      }
    }
    return b;
  });
}

/** Radio carrier hiss bed with occasional crackle. */
function radioStaticBuf(ac: AudioContext): AudioBuffer {
  return cachedBuffer(ac, "loop-radio-static", () => {
    const sr = ac.sampleRate;
    const dur = 5.0;
    const b = ac.createBuffer(1, Math.floor(sr * dur), sr);
    const d = b.getChannelData(0);
    const r = rng(909);
    let lp = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / sr;
      let env = 0.25 + 0.08 * Math.sin(t * 3.7);
      // occasional burst crackle
      if (Math.sin(t * 11.3) * Math.sin(t * 4.1) > 0.92) env += 0.45;
      const w = r() * 2 - 1;
      lp = lp * 0.55 + w * 0.45;
      d[i] = (w - lp) * 0.08 * env;
    }
    return b;
  });
}

// ---------- individual synthesis recipes ----------


export function registerSounds(audio: WebAudioCueBus<any>): void {
  // ===== Ambience beds =====

  audio.define("amb_siheyuan", ({ audioContext: ac, output, offset }) => {
    const r = makeRig({ audioContext: ac, output, cue: {} as SoundCue, offset }, "room", 0.25);
    const t = nowT(r);
    const dur = 600; // sustained; bus stops on cue exit/pause
    // faint warm room air
    const air = noiseSrc(r, "brown", 12);
    const lp = filt(r, "lowpass", 220, 0.6);
    const g = gain(r, 0.14);
    air.connect(lp); lp.disconnect(); lp.connect(g);
    trackSrc(r, air, t);
    // distant hutong pigeon whistle: hollow fluted wind tone far away with slow pitch glide
    const whistleGain = gain(r, 0);
    const wlp = filt(r, "bandpass", 980, 4);
    wlp.disconnect(); wlp.connect(whistleGain);
    whistleGain.connect(output);
    const wo = osc(r, "sine", 860, wlp);
    const wo2 = osc(r, "triangle", 1290, wlp);
    trackSrc(r, wo, t); trackSrc(r, wo2, t);
    const hootGain = gain(r, 0);
    const hootBp = filt(r, "bandpass", 520, 6);
    hootBp.disconnect(); hootBp.connect(hootGain);
    hootGain.connect(output);
    const hoot = osc(r, "sine", 480, hootBp);
    trackSrc(r, hoot, t);
    // schedule distant flutes & wind chimes over time via lookahead timer
    const schedule = () => {
      const now = ac.currentTime;
      const base = now + 0.2;
      // pigeon flute cluster (non-vocal wind instrument sound)
      for (let k = 0; k < 3; k++) {
        const t0 = base + k * 0.42;
        const f0 = 920 + k * 110;
        wo.frequency.setValueAtTime(f0, t0);
        wo.frequency.linearRampToValueAtTime(f0 * 1.12, t0 + 0.18);
        wo.frequency.linearRampToValueAtTime(f0 * 0.95, t0 + 0.36);
        whistleGain.gain.setValueAtTime(0, t0);
        whistleGain.gain.linearRampToValueAtTime(0.022, t0 + 0.05);
        whistleGain.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.38);
      }
      // faint distant street ambience (bike bell once every while)
      const bellT = now + 5.5;
      const blp = filt(r, "bandpass", 3200, 10);
      blp.disconnect(); blp.connect(output);
      const bg = gain(r, 0, blp);
      const bo = osc(r, "sine", 2450, bg);
      trackSrc(r, bo, now, now + 12);
      bg.gain.setValueAtTime(0, bellT);
      bg.gain.linearRampToValueAtTime(0.012, bellT + 0.003);
      bg.gain.exponentialRampToValueAtTime(0.0003, bellT + 1.2);
    };
    schedule();
    const iv = setInterval(schedule, 11000);
    (r.timers as unknown as unknown[]).push(iv);
    // patch clearTimeout for intervals
    const baseStop = finishRig(r);
    return {
      stop: () => {
        clearInterval(iv);
        baseStop.stop();
      },
    };
  });

  audio.define("radio_guzheng", ({ audioContext: ac, output }) => {
    const r = makeRig({ audioContext: ac, output, cue: {} as SoundCue, offset: 0 }, "room", 0.18);
    const src = r.ac.createBufferSource();
    src.buffer = guzhengRadioBuf(ac);
    src.loop = true;
    r.nodes.push(src);
    const bp = filt(r, "bandpass", 1400, 0.8, output);
    src.connect(bp);
    trackSrc(r, src, nowT(r));
    return finishRig(r);
  });

  audio.define("amb_workshop", ({ audioContext: ac, output }) => {
    const r = makeRig({ audioContext: ac, output, cue: {} as SoundCue, offset: 0 }, "workshop", 0.35);
    const t = nowT(r);
    // 50Hz transformer hum + distant ventilation
    const hum1 = osc(r, "sine", 50, gain(r, 0.035));
    const hum2 = osc(r, "sine", 150, gain(r, 0.012));
    trackSrc(r, hum1, t); trackSrc(r, hum2, t);
    const vent = noiseSrc(r, "brown", 31);
    const f = filt(r, "lowpass", 320, 0.7, gain(r, 0.22));
    vent.connect(f);
    trackSrc(r, vent, t);
    return finishRig(r);
  });

  audio.define("amb_basement", ({ audioContext: ac, output }) => {
    const r = makeRig({ audioContext: ac, output, cue: {} as SoundCue, offset: 0 }, "basement", 0.5);
    const t = nowT(r);
    // claustrophobic air hum & bulb ballast buzz
    const g1 = gain(r, 0.028);
    trackSrc(r, osc(r, "sine", 60, g1), t);
    trackSrc(r, osc(r, "triangle", 120, gain(r, 0.008)), t);
    const air = noiseSrc(r, "pink", 77);
    air.connect(filt(r, "bandpass", 180, 0.8, gain(r, 0.07)));
    trackSrc(r, air, t);
    // water drops from pipes on concrete — echoing in reverb
    const dropBus = gain(r, 0.5);
    sendToRoom(r, dropBus, 0.85);
    const drops: Array<[number, number]> = [[0.8, 1750], [3.3, 1420], [6.1, 1880], [9.4, 1310], [12.2, 1690]];
    const endAt = 20;
    for (const [tt, freq] of drops) {
      const dg = gain(r, 0, dropBus);
      const d = osc(r, "sine", freq, dg);
      d.frequency.setValueAtTime(freq, tt);
      d.frequency.exponentialRampToValueAtTime(freq * 0.55, tt + 0.045);
      dg.gain.setValueAtTime(0, tt);
      dg.gain.linearRampToValueAtTime(0.14, tt + 0.002);
      dg.gain.exponentialRampToValueAtTime(0.0005, tt + 0.09);
      trackSrc(r, d, t + tt, t + tt + 0.15);
    }
    return finishRig(r);
  });

  // ===== Siheyuan foley =====

  audio.define("wood_stamp", (ctx) => {
    const r = makeRig(ctx, "room", 0.3);
    const t = nowT(r);
    const g = gain(r, 0);
    sendToRoom(r, g, 0.5);
    g.gain.setValueAtTime(0.75, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    trackSrc(r, osc(r, "sine", 115, g), t, t + 0.2);
    trackSrc(r, osc(r, "triangle", 340, g), t, t + 0.12);
    const ns = noiseSrc(r, "pink", 88, false);
    ns.connect(filt(r, "lowpass", 900, 1, g));
    trackSrc(r, ns, t, t + 0.1);
    return finishRig(r);
  });

  audio.define("wood_door", (ctx) => {
    const r = makeRig(ctx, "room", 0.3);
    const t = nowT(r);
    // wooden latch clunk
    const lg = gain(r, 0.5);
    sendToRoom(r, lg, 0.4);
    trackSrc(r, osc(r, "triangle", 160, lg), t, t + 0.2);
    lg.gain.setValueAtTime(0.6, t);
    lg.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    // door creak: slow pitch-bending saw through resonant bandpass
    const creakBp = filt(r, "bandpass", 780, 9);
    const cg = gain(r, 0, creakBp);
    cg.disconnect(); creakBp.connect(outputGainNode(r));
    creakBp.connect(r.room!);
    const o = osc(r, "sawtooth", 210, creakBp);
    o.frequency.setValueAtTime(190, t + 0.25);
    o.frequency.linearRampToValueAtTime(285, t + 0.75);
    o.frequency.linearRampToValueAtTime(230, t + 1.15);
    const amp = gain(r, 0, creakBp);
    creakBp.disconnect();
    const env = gain(r, 0);
    creakBp.connect(env);
    env.connect(r.output);
    sendToRoom(r, env, 0.4);
    env.gain.setValueAtTime(0, t + 0.2);
    env.gain.linearRampToValueAtTime(0.05, t + 0.35);
    env.gain.setValueAtTime(0.04, t + 0.95);
    env.gain.exponentialRampToValueAtTime(0.0005, t + 1.3);
    trackSrc(r, o, t, t + 1.4);
    // heavy wooden door close thud 1.9s later
    const th = nowT(r) + 1.85;
    const thG = gain(r, 0);
    thG.gain.setValueAtTime(0.001, th);
    thG.gain.linearRampToValueAtTime(0.9, th + 0.008);
    thG.gain.exponentialRampToValueAtTime(0.001, th + 0.28);
    sendToRoom(r, thG, 0.6);
    (trackSrc(r, osc(r, "sine", 78, thG), th, th + 0.3) as OscillatorNode).frequency.setValueAtTime(110, th);
    const n = noiseSrc(r, "brown", 5);
    n.connect(filt(r, "lowpass", 300, 1, thG));
    trackSrc(r, n, th, th + 0.25);
    return finishRig(r);
  });

  audio.define("tea_pour", (ctx) => {
    const r = makeRig(ctx, "room", 0.28);
    const t = nowT(r);
    const dur = 2.4;
    const ns = noiseSrc(r, "pink", 19);
    const bp = filt(r, "bandpass", 700, 2.5);
    const g = gain(r, 0, bp);
    bp.disconnect(); bp.connect(g); g.connect(r.output);
    ns.connect(bp);
    sendToRoom(r, g, 0.35);
    bp.frequency.setValueAtTime(620, t);
    bp.frequency.linearRampToValueAtTime(1350, t + dur);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.22, t + 0.25);
    g.gain.setValueAtTime(0.18, t + dur - 0.3);
    g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    trackSrc(r, ns, t, t + dur + 0.05);
    // water droplets (hollow cavity bubble pings rising in pitch)
    const rr = rng(77);
    for (let i = 0; i < 26; i++) {
      const dt = 0.15 + (i / 26) * (dur - 0.3) + rr() * 0.05;
      const f0 = 500 + (dt / dur) * 900 + rr() * 200;
      const dg = gain(r, 0);
      const d = osc(r, "sine", f0, dg);
      d.frequency.exponentialRampToValueAtTime(f0 * 1.45, t + dt + 0.035);
      dg.gain.setValueAtTime(0, t + dt);
      dg.gain.linearRampToValueAtTime(0.05, t + dt + 0.004);
      dg.gain.exponentialRampToValueAtTime(0.0005, t + dt + 0.06);
      trackSrc(r, d, t + dt, t + dt + 0.08);
    }
    return finishRig(r);
  });

  audio.define("ceramic_cup", (ctx) => {
    const r = makeRig(ctx, "room", 0.35);
    const t = nowT(r);
    const g = gain(r, 0);
    sendToRoom(r, g, 0.5);
    [1950, 3120, 4680].forEach((f, i) => {
      const o = osc(r, "sine", f, g);
      trackSrc(r, o, t + i * 0.002, t + 0.22 - i * 0.04);
    });
    g.gain.setValueAtTime(0.32, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    // wooden table knock underneath
    const wg = gain(r, 0);
    sendToRoom(r, wg, 0.4);
    wg.gain.setValueAtTime(0.4, t);
    wg.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    trackSrc(r, osc(r, "triangle", 240, wg), t, t + 0.08);
    return finishRig(r);
  });

  audio.define("safe_open", (ctx) => {
    const r = makeRig(ctx, "room", 0.32);
    const t = nowT(r);
    // combination dial ticks (12 precise metallic clicks)
    for (let i = 0; i < 12; i++) {
      const tt = t + i * 0.11;
      const cg = gain(r, 0);
      cg.gain.setValueAtTime(0.25, tt);
      cg.gain.exponentialRampToValueAtTime(0.001, tt + 0.035);
      sendToRoom(r, cg, 0.45);
      trackSrc(r, osc(r, "triangle", 2300 + (i % 3) * 180, cg), tt, tt + 0.04);
      const ns = noiseSrc(r, "white", 100 + i, false);
      ns.connect(filt(r, "highpass", 3000, 1, cg));
      trackSrc(r, ns, tt, tt + 0.025);
    }
    // heavy bolt retract (1.8s) and heavy door swing (2.6s)
    const bt = t + 1.85;
    const bg = gain(r, 0);
    bg.gain.setValueAtTime(0.001, bt);
    bg.gain.linearRampToValueAtTime(0.75, bt + 0.012);
    bg.gain.exponentialRampToValueAtTime(0.002, bt + 0.32);
    sendToRoom(r, bg, 0.6);
    trackSrc(r, osc(r, "sine", 95, bg), bt, bt + 0.35);
    trackSrc(r, osc(r, "triangle", 420, bg), bt, bt + 0.2);
    // hinge groan
    const hb = filt(r, "bandpass", 420, 8);
    const hg = gain(r, 0);
    hb.connect(hg); hg.connect(r.output); sendToRoom(r, hg, 0.4);
    const ho = osc(r, "sawtooth", 140, hb);
    ho.frequency.linearRampToValueAtTime(195, t + 3.2);
    hg.gain.setValueAtTime(0, t + 2.5);
    hg.gain.linearRampToValueAtTime(0.05, t + 2.75);
    hg.gain.exponentialRampToValueAtTime(0.0005, t + 3.4);
    trackSrc(r, ho, t, t + 3.45);
    return finishRig(r);
  });

  // ===== Workshop machining & cleaning =====

  audio.define("cnc_machine_loop", ({ audioContext: ac, output, cue, offset }) => {
    const r = makeRig({ audioContext: ac, output, cue, offset }, "workshop", 0.42);
    const t = nowT(r);
    // Spindle motor hum with subtle vibrato
    const motorG = gain(r, 0.055);
    motorG.connect(output);
    sendToRoom(r, motorG, 0.3);
    const m1 = osc(r, "sawtooth", 175, motorG);
    const m2 = osc(r, "sine", 350, gain(r, 0.03));
    trackSrc(r, m1, t); trackSrc(r, m2, t);
    m1.frequency.setValueAtTime(120, t);
    m1.frequency.linearRampToValueAtTime(178, t + 1.4); // spin-up
    // Diamond wheel cutting screech (band-passed noise with resonant peaks)
    const cutNoise = noiseSrc(r, "white", 404);
    const bp1 = filt(r, "bandpass", 2900, 6);
    const bp2 = filt(r, "peaking", 4650, 12);
    bp2.gain.value = 12;
    const cutG = gain(r, 0.14);
    cutNoise.connect(bp1); bp1.connect(bp2); bp2.connect(cutG);
    sendToRoom(r, cutG, 0.55);
    trackSrc(r, cutNoise, t);
    // feed oscillation LFO on cut amplitude
    const lfo = osc(r, "sine", 7.3, gain(r, 0.05));
    lfo.disconnect();
    const lfoG = gain(r, 0.045);
    lfo.connect(lfoG); lfoG.connect(cutG.gain);
    trackSrc(r, lfo, t);
    cutG.gain.setValueAtTime(0.02, t);
    cutG.gain.linearRampToValueAtTime(0.15, t + 1.5);
    cutG.gain.setValueAtTime(0.14, t + 11);
    cutG.gain.exponentialRampToValueAtTime(0.004, t + 13.5);
    bp1.frequency.setValueAtTime(2600, t);
    bp1.frequency.linearRampToValueAtTime(3300, t + 12);
    // coolant spray hiss
    const cool = noiseSrc(r, "pink", 408);
    cool.connect(filt(r, "bandpass", 1400, 0.9, gain(r, 0.07)));
    trackSrc(r, cool, t);
    return finishRig(r);
  });

  audio.define("metal_rods_drop", (ctx) => {
    const r = makeRig(ctx, "workshop", 0.55);
    const t = nowT(r);
    const rr = rng(2024);
    // a cluster of small iron cylinders landing in a stainless tray over ~2.2s
    for (let i = 0; i < 22; i++) {
      const tt = t + (i / 22) * 2.1 + rr() * 0.05;
      const f0 = 1900 + rr() * 1600;
      const pan = (rr() - 0.5) * 0.6;
      const p = panNode(r, pan, r.output);
      const g = gain(r, 0, p);
      sendToRoom(r, g, 0.55);
      const ratios = [1, 2.71, 4.95];
      ratios.forEach((ratio, k) => {
        const o = osc(r, "sine", f0 * ratio, g);
        trackSrc(r, o, tt, tt + 0.18 - k * 0.045);
      });
      g.gain.setValueAtTime(0.001, tt);
      g.gain.linearRampToValueAtTime(0.13 - i * 0.002, tt + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0008, tt + 0.12);
    }
    return finishRig(r);
  });

  audio.define("brush_debris", (ctx) => {
    const r = makeRig(ctx, "workshop", 0.3);
    const t = nowT(r);
    const rr = rng(66);
    for (let s = 0; s < 7; s++) {
      const st = t + s * 0.55;
      const ns = noiseSrc(r, "white", 300 + s, false);
      const bp = filt(r, "bandpass", 3800, 1.2);
      const g = gain(r, 0, bp);
      bp.disconnect(); ns.connect(bp); bp.connect(g); g.connect(r.output);
      sendToRoom(r, g, 0.3);
      g.gain.setValueAtTime(0, st);
      g.gain.linearRampToValueAtTime(0.09, st + 0.12);
      g.gain.exponentialRampToValueAtTime(0.002, st + 0.38);
      trackSrc(r, ns, st, st + 0.42);
      // fine metallic grains tinkling into glass vial
      for (let k = 0; k < 5; k++) {
        const gt = st + 0.08 + rr() * 0.25;
        const gg = gain(r, 0);
        gg.gain.setValueAtTime(0.025, gt);
        gg.gain.exponentialRampToValueAtTime(0.0005, gt + 0.02);
        trackSrc(r, osc(r, "sine", 5200 + rr() * 3500, gg), gt, gt + 0.03);
      }
    }
    return finishRig(r);
  });

  audio.define("ratchet_tool", (ctx) => {
    const r = makeRig(ctx, "workshop", 0.35);
    const t = nowT(r);
    for (let grp = 0; grp < 3; grp++) {
      const gt = t + grp * 1.05;
      for (let k = 0; k < 7; k++) {
        const tt = gt + k * 0.055;
        const g = gain(r, 0);
        g.gain.setValueAtTime(0.22, tt);
        g.gain.exponentialRampToValueAtTime(0.001, tt + 0.022);
        sendToRoom(r, g, 0.4);
        const ns = noiseSrc(r, "white", 500 + k + grp * 10, false);
        ns.connect(filt(r, "bandpass", 2700 + k * 80, 4, g));
        trackSrc(r, ns, tt, tt + 0.03);
      }
      // tool clink onto metal
      const ct = gt + 0.62;
      const cg = gain(r, 0);
      cg.gain.setValueAtTime(0.2, ct);
      cg.gain.exponentialRampToValueAtTime(0.001, ct + 0.18);
      sendToRoom(r, cg, 0.5);
      trackSrc(r, osc(r, "sine", 1420, cg), ct, ct + 0.2);
      trackSrc(r, osc(r, "sine", 3890, cg), ct, ct + 0.1);
    }
    return finishRig(r);
  });

  // ===== Basement assembly & gun test =====

  audio.define("pliers_pull", (ctx) => {
    const r = makeRig(ctx, "basement", 0.38);
    const t = nowT(r);
    for (let i = 0; i < 3; i++) {
      const tt = t + i * 1.15;
      // twist scrape
      const ns = noiseSrc(r, "white", 610 + i, false);
      const bp = filt(r, "bandpass", 2200, 4);
      const g = gain(r, 0, bp);
      bp.disconnect(); ns.connect(bp); bp.connect(g); g.connect(r.output);
      sendToRoom(r, g, 0.4);
      g.gain.setValueAtTime(0, tt);
      g.gain.linearRampToValueAtTime(0.12, tt + 0.06);
      g.gain.exponentialRampToValueAtTime(0.002, tt + 0.28);
      trackSrc(r, ns, tt, tt + 0.32);
      // separation pop
      const pt = tt + 0.3;
      const pg = gain(r, 0);
      pg.gain.setValueAtTime(0.32, pt);
      pg.gain.exponentialRampToValueAtTime(0.001, pt + 0.06);
      (trackSrc(r, osc(r, "triangle", 520, pg), pt, pt + 0.07) as OscillatorNode).frequency.setValueAtTime(680, pt);
      // metal bullet laid on mat
      const lt = tt + 0.5;
      const lg = gain(r, 0);
      lg.gain.setValueAtTime(0.16, lt);
      lg.gain.exponentialRampToValueAtTime(0.001, lt + 0.12);
      sendToRoom(r, lg, 0.4);
      trackSrc(r, osc(r, "sine", 2900, lg), lt, lt + 0.14);
    }
    return finishRig(r);
  });

  audio.define("glue_press", (ctx) => {
    const r = makeRig(ctx, "basement", 0.3);
    const t = nowT(r);
    for (let i = 0; i < 2; i++) {
      const tt = t + i * 1.3;
      // trigger click
      const cg = gain(r, 0);
      cg.gain.setValueAtTime(0.2, tt);
      cg.gain.exponentialRampToValueAtTime(0.001, tt + 0.04);
      trackSrc(r, osc(r, "square", 800, cg), tt, tt + 0.05);
      // viscous squeeze hiss/squelch
      const ns = noiseSrc(r, "pink", 700 + i, false);
      const lp = filt(r, "lowpass", 850, 3);
      const g = gain(r, 0, lp);
      lp.disconnect(); ns.connect(lp); lp.connect(g); g.connect(r.output);
      g.gain.setValueAtTime(0, tt + 0.06);
      g.gain.linearRampToValueAtTime(0.22, tt + 0.16);
      g.gain.exponentialRampToValueAtTime(0.002, tt + 0.7);
      trackSrc(r, ns, tt + 0.05, tt + 0.75);
      // tiny stone-on-propellant press tap
      const pt = tt + 0.95;
      const pg = gain(r, 0);
      pg.gain.setValueAtTime(0.18, pt);
      pg.gain.exponentialRampToValueAtTime(0.001, pt + 0.05);
      trackSrc(r, osc(r, "triangle", 380, pg), pt, pt + 0.06);
    }
    return finishRig(r);
  });

  audio.define("mag_load_rack", (ctx) => {
    const r = makeRig(ctx, "basement", 0.48);
    const t = nowT(r);
    // 4 rounds pressed into magazine spring (rising pitch)
    for (let i = 0; i < 4; i++) {
      const tt = t + i * 0.62;
      const ns = noiseSrc(r, "white", 800 + i, false);
      const bp = filt(r, "bandpass", 1900 + i * 320, 5);
      const g = gain(r, 0, bp);
      bp.disconnect(); ns.connect(bp); bp.connect(g); g.connect(r.output);
      sendToRoom(r, g, 0.45);
      g.gain.setValueAtTime(0, tt);
      g.gain.linearRampToValueAtTime(0.16, tt + 0.08);
      g.gain.exponentialRampToValueAtTime(0.003, tt + 0.32);
      trackSrc(r, ns, tt, tt + 0.36);
      // click into place
      const ct = tt + 0.34;
      const cg = gain(r, 0);
      cg.gain.setValueAtTime(0.42, ct);
      cg.gain.exponentialRampToValueAtTime(0.001, ct + 0.05);
      sendToRoom(r, cg, 0.6);
      trackSrc(r, osc(r, "triangle", 1300 + i * 100, cg), ct, ct + 0.06);
    }
    // mag into well (t + 2.9) heavy clack
    const mt = t + 2.9;
    const mg = gain(r, 0);
    mg.gain.setValueAtTime(0.85, mt);
    mg.gain.exponentialRampToValueAtTime(0.002, mt + 0.14);
    sendToRoom(r, mg, 0.75);
    trackSrc(r, osc(r, "triangle", 240, mg), mt, mt + 0.16);
    trackSrc(r, osc(r, "sine", 1650, mg), mt, mt + 0.08);
    // slide rack: pull back (t + 4.0), slam home (t + 4.42)
    const rt = t + 4.0;
    for (const [st, heavy] of [[rt, 0], [rt + 0.42, 1]] as const) {
      const g = gain(r, 0);
      g.gain.setValueAtTime(heavy ? 1.0 : 0.65, st);
      g.gain.exponentialRampToValueAtTime(0.002, st + (heavy ? 0.22 : 0.14));
      sendToRoom(r, g, 0.9);
      const ns = noiseSrc(r, "white", 901 + heavy, false);
      ns.connect(filt(r, "highpass", 1800, 1, g));
      trackSrc(r, ns, st, st + 0.22);
      trackSrc(r, osc(r, "triangle", heavy ? 320 : 440, g), st, st + 0.15);
      trackSrc(r, osc(r, "sine", heavy ? 2450 : 2900, g), st, st + 0.11);
    }
    return finishRig(r);
  });

  audio.define("gunshot_basement", (ctx) => {
    // Cue duration ~0.6s; each trigger fires ONE loud shot with massive concrete reflections.
    // Sound cues for the 5 shots are scheduled individually (198.6, 198.86, ...).
    const r = makeRig(ctx, "basement", 1.05);
    const t = nowT(r);
    const dur = 0.55;

    // 1) supersonic crack: sharp saturated noise transient through highpass
    const crack = noiseSrc(r, "white", 1234, false);
    const hp = filt(r, "highpass", 900, 0.7);
    const shp = shaper(r, 18);
    const cg = gain(r, 0, hp);
    crack.connect(hp); hp.disconnect(); hp.connect(shp); shp.connect(cg);
    cg.gain.setValueAtTime(0.001, t);
    cg.gain.linearRampToValueAtTime(1.25, t + 0.0015);
    cg.gain.exponentialRampToValueAtTime(0.08, t + 0.055);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    sendToRoom(r, cg, 1.4);
    trackSrc(r, crack, t, t + dur);

    // 2) powder blast body: low-mid noise burst (boom)
    const body = noiseSrc(r, "pink", 4321, false);
    const blp = filt(r, "lowpass", 950, 1.1);
    const bg = gain(r, 0, blp);
    body.connect(blp);
    bg.gain.setValueAtTime(0.001, t);
    bg.gain.linearRampToValueAtTime(1.5, t + 0.004);
    bg.gain.exponentialRampToValueAtTime(0.02, t + 0.34);
    sendToRoom(r, bg, 1.1);
    trackSrc(r, body, t, t + dur);

    // 3) chest-punch sub thump: 125Hz -> 38Hz sine drop
    const subG = gain(r, 0);
    const sub = osc(r, "sine", 125, subG);
    sub.frequency.exponentialRampToValueAtTime(38, t + 0.14);
    subG.gain.setValueAtTime(0.001, t);
    subG.gain.linearRampToValueAtTime(1.1, t + 0.006);
    subG.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    sendToRoom(r, subG, 0.7);
    trackSrc(r, sub, t, t + 0.3);

    // 4) discrete close wall slap echoes (cement walls very near)
    [0.011, 0.023, 0.041, 0.067].forEach((d, i) => {
      const et = t + d;
      const eg = gain(r, 0);
      eg.gain.setValueAtTime(0.55 / (i + 1), et);
      eg.gain.exponentialRampToValueAtTime(0.001, et + 0.05);
      sendToRoom(r, eg, 0.8);
      const ns = noiseSrc(r, "white", 2000 + i, false);
      ns.connect(filt(r, "bandpass", 1400 + i * 300, 1.4, eg));
      trackSrc(r, ns, et, et + 0.06);
    });

    // 5) plaster dust falling after the blast
    const dt = t + 0.36;
    const dg = gain(r, 0);
    dg.gain.setValueAtTime(0.06, dt);
    dg.gain.exponentialRampToValueAtTime(0.0005, dt + 0.4);
    const dn = noiseSrc(r, "pink", 991, false);
    dn.connect(filt(r, "highpass", 3200, 0.8, dg));
    trackSrc(r, dn, dt, dt + 0.45);

    return finishRig(r);
  });

  audio.define("ear_ring", (ctx) => {
    const r = makeRig(ctx, "basement", 0.18);
    const t = nowT(r);
    // subjective ringing after the blast + muffled low heartbeat returning
    const g = gain(r, 0);
    const o = osc(r, "sine", 3650, g);
    g.gain.setValueAtTime(0.0005, t);
    g.gain.linearRampToValueAtTime(0.055, t + 0.12);
    g.gain.setValueAtTime(0.05, t + 1.4);
    g.gain.exponentialRampToValueAtTime(0.0003, t + 4.6);
    trackSrc(r, o, t, t + 4.7);
    // muffled thud of blood pressure
    const hg = gain(r, 0);
    for (let k = 0; k < 7; k++) {
      const ht = t + 0.25 + k * 0.82;
      const b = osc(r, "sine", 52, hg);
      b.frequency.setValueAtTime(64, ht);
      b.frequency.exponentialRampToValueAtTime(40, ht + 0.12);
      trackSrc(r, b, ht, ht + 0.16);
    }
    hg.gain.setValueAtTime(0.35, t);
    hg.gain.linearRampToValueAtTime(0.02, t + 5.5);
    return finishRig(r);
  });

  audio.define("knife_cut_meat", (ctx) => {
    const r = makeRig(ctx, "basement", 0.32);
    const t = nowT(r);
    for (let i = 0; i < 2; i++) {
      const st = t + i * 1.4;
      // fabric tear (harsh band noise)
      const ns = noiseSrc(r, "white", 1400 + i, false);
      const bp = filt(r, "bandpass", 1900, 1.3);
      const g = gain(r, 0, bp);
      bp.disconnect(); ns.connect(bp); bp.connect(g); g.connect(r.output);
      sendToRoom(r, g, 0.3);
      g.gain.setValueAtTime(0, st);
      g.gain.linearRampToValueAtTime(0.18, st + 0.08);
      g.gain.exponentialRampToValueAtTime(0.003, st + 0.55);
      trackSrc(r, ns, st, st + 0.6);
      // dull wet slice underneath
      const wn = noiseSrc(r, "brown", 1500 + i, false);
      const wlp = filt(r, "lowpass", 320, 1.5);
      const wg = gain(r, 0, wlp);
      wlp.disconnect(); wn.connect(wlp); wlp.connect(wg); wg.connect(r.output);
      wg.gain.setValueAtTime(0, st + 0.12);
      wg.gain.linearRampToValueAtTime(0.45, st + 0.24);
      wg.gain.exponentialRampToValueAtTime(0.002, st + 0.62);
      trackSrc(r, wn, st + 0.1, st + 0.65);
    }
    // tweezers metal click + gravel in palm (tiny dry pebble rattles)
    const tt = t + 3.2;
    for (let k = 0; k < 9; k++) {
      const pt = tt + k * 0.045;
      const pg = gain(r, 0);
      pg.gain.setValueAtTime(0.08 + (k % 3) * 0.02, pt);
      pg.gain.exponentialRampToValueAtTime(0.001, pt + 0.025);
      trackSrc(r, osc(r, "triangle", 3100 + (k % 4) * 650, pg), pt, pt + 0.03);
    }
    return finishRig(r);
  });

  audio.define("ammo_case_close", (ctx) => {
    const r = makeRig(ctx, "basement", 0.45);
    const t = nowT(r);
    // soft metallic placement of remaining rounds
    for (let i = 0; i < 10; i++) {
      const pt = t + i * 0.32;
      const pg = gain(r, 0);
      pg.gain.setValueAtTime(0.12, pt);
      pg.gain.exponentialRampToValueAtTime(0.001, pt + 0.08);
      sendToRoom(r, pg, 0.45);
      trackSrc(r, osc(r, "sine", 2200 + (i % 3) * 250, pg), pt, pt + 0.09);
    }
    // heavy box lid thud (t + 4.2)
    const lt = t + 4.2;
    const lg = gain(r, 0);
    lg.gain.setValueAtTime(0.85, lt);
    lg.gain.exponentialRampToValueAtTime(0.002, lt + 0.3);
    sendToRoom(r, lg, 0.6);
    (trackSrc(r, osc(r, "sine", 130, lg), lt, lt + 0.32) as OscillatorNode).frequency.setValueAtTime(150, lt);
    trackSrc(r, osc(r, "triangle", 430, lg), lt, lt + 0.2);
    // two latches click
    [0.48, 0.72].forEach((dt, i) => {
      const ct = lt + dt;
      const cg = gain(r, 0);
      cg.gain.setValueAtTime(0.6, ct);
      cg.gain.exponentialRampToValueAtTime(0.001, ct + 0.07);
      sendToRoom(r, cg, 0.6);
      trackSrc(r, osc(r, "square", 1750 + i * 400, cg), ct, ct + 0.08);
      trackSrc(r, osc(r, "triangle", 820, cg), ct, ct + 0.08);
    });
    // basement door close boom at end
    const dt = lt + 1.8;
    const dg = gain(r, 0);
    dg.gain.setValueAtTime(0.9, dt);
    dg.gain.exponentialRampToValueAtTime(0.002, dt + 0.5);
    sendToRoom(r, dg, 1.2);
    trackSrc(r, osc(r, "sine", 68, dg), dt, dt + 0.55);
    return finishRig(r);
  });

  // ===== Space suit interior & radio (vacuum-legal) =====

  audio.define("suit_breath", ({ audioContext: ac, output, cue, offset }) => {
    const r = makeRig({ audioContext: ac, output, cue, offset });
    const src = ac.createBufferSource();
    src.buffer = breathLoopBuf(ac, false);
    src.loop = true;
    r.nodes.push(src);
    const g = gain(r, 0.34);
    src.connect(g);
    trackSrc(r, src, nowT(r));
    return finishRig(r);
  });

  audio.define("suit_breath_fast", ({ audioContext: ac, output, cue, offset }) => {
    const r = makeRig({ audioContext: ac, output, cue, offset });
    const src = ac.createBufferSource();
    src.buffer = breathLoopBuf(ac, true);
    src.loop = true;
    r.nodes.push(src);
    const g = gain(r, 0.4);
    src.connect(g);
    trackSrc(r, src, nowT(r));
    // subtle fast heartbeat under breath
    const hg = gain(r, 0.55);
    const base = nowT(r);
    for (let k = 0; k < 100; k++) {
      const ht = base + k * 0.78;
      for (const [off, amp, f0] of [[0, 0.32, 64], [0.15, 0.2, 52]] as const) {
        const g = gain(r, 0);
        g.gain.setValueAtTime(amp, ht + off);
        g.gain.exponentialRampToValueAtTime(0.001, ht + off + 0.12);
        const o = osc(r, "sine", f0, g);
        o.frequency.exponentialRampToValueAtTime(38, ht + off + 0.1);
        trackSrc(r, o, ht + off, ht + off + 0.14);
      }
    }
    return finishRig(r);
  });

  audio.define("suit_heartbeat", (ctx) => {
    const r = makeRig(ctx);
    const t = nowT(r);
    for (let k = 0; k < 6; k++) {
      const ht = t + k * 0.88;
      for (const [off, amp, f0] of [[0, 0.45, 66], [0.19, 0.28, 54]] as const) {
        const g = gain(r, 0);
        g.gain.setValueAtTime(0.001, ht + off);
        g.gain.linearRampToValueAtTime(amp, ht + off + 0.012);
        g.gain.exponentialRampToValueAtTime(0.001, ht + off + 0.15);
        const o = osc(r, "sine", f0, g);
        o.frequency.exponentialRampToValueAtTime(34, ht + off + 0.12);
        trackSrc(r, o, ht + off, ht + off + 0.18);
      }
    }
    return finishRig(r);
  });

  audio.define("glove_ring_remove", (ctx) => {
    // Metal ring turning on pressure suit glove: heard through gloves/arms (bone conduction) -> muffled, intimate
    const r = makeRig(ctx, undefined, 0);
    const t = nowT(r);
    const lpOut = filt(r, "lowpass", 520, 0.8);
    lpOut.disconnect();
    const master = gain(r, 1, lpOut);
    lpOut.connect(r.output);
    for (let k = 0; k < 6; k++) {
      const tt = t + k * 0.28;
      const ns = noiseSrc(r, "pink", 1200 + k, false);
      ns.connect(master);
      // use gain envelope per sub-sound
      const g = gain(r, 0, master);
      ns.disconnect(); ns.connect(g);
      g.gain.setValueAtTime(0, tt);
      g.gain.linearRampToValueAtTime(0.6, tt + 0.04);
      g.gain.exponentialRampToValueAtTime(0.01, tt + 0.2);
      trackSrc(r, ns, tt, tt + 0.22);
    }
    // latch release clunk felt in hands (2.2s) and fabric slip
    const ct = t + 2.2;
    const cg = gain(r, 0, master);
    cg.gain.setValueAtTime(1.1, ct);
    cg.gain.exponentialRampToValueAtTime(0.01, ct + 0.14);
    trackSrc(r, osc(r, "triangle", 190, cg), ct, ct + 0.16);
    const ns = noiseSrc(r, "pink", 1290, false);
    const fg = gain(r, 0, master);
    ns.connect(fg);
    fg.gain.setValueAtTime(0.001, t + 2.5);
    fg.gain.linearRampToValueAtTime(0.7, t + 2.8);
    fg.gain.exponentialRampToValueAtTime(0.01, t + 3.4);
    trackSrc(r, ns, t, t + 3.5);
    return finishRig(r);
  });

  audio.define("suit_vib_pistol", (ctx) => {
    // Vacuum pistol shot: NO airborne bang! Only structure-borne recoil impulse felt through the hand/arm.
    const r = makeRig(ctx, undefined, 0);
    const t = nowT(r);
    const lp = filt(r, "lowpass", 240, 0.9, r.output);
    const g = gain(r, 0, lp);
    // damped mechanical thud conducted through wrist bone
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.95, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.02, t + 0.075);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 0.14);
    const o = osc(r, "triangle", 118, g);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.1);
    trackSrc(r, o, t, t + 0.16);
    // tiny metallic slide impulse muffled by glove contact
    const mg = gain(r, 0, lp);
    mg.gain.setValueAtTime(0.3, t + 0.018);
    mg.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    trackSrc(r, osc(r, "sine", 310, mg), t, t + 0.07);
    return finishRig(r);
  });

  audio.define("suit_mag_change", (ctx) => {
    const r = makeRig(ctx, undefined, 0);
    const t = nowT(r);
    const lp = filt(r, "lowpass", 420, 0.9, r.output);
    // magazine release press, old mag pulled, new mag seated
    const events: Array<[number, number, number]> = [
      [0.05, 0.35, 230], [0.3, 0.28, 160], [0.62, 0.85, 135], [0.92, 0.4, 260],
    ];
    for (const [off, amp, f] of events) {
      const g = gain(r, 0, lp);
      g.gain.setValueAtTime(amp, t + off);
      g.gain.exponentialRampToValueAtTime(0.002, t + off + 0.08);
      trackSrc(r, osc(r, "triangle", f, g), t + off, t + off + 0.1);
    }
    return finishRig(r);
  });

  audio.define("suit_magnet_attach", (ctx) => {
    const r = makeRig(ctx, undefined, 0);
    const t = nowT(r);
    const lp = filt(r, "lowpass", 650, 1, r.output);
    const g = gain(r, 0, lp);
    g.gain.setValueAtTime(0.65, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    trackSrc(r, osc(r, "triangle", 410, g), t + 0.12, t + 0.26);
    return finishRig(r);
  });

  audio.define("radio_onoff", (ctx) => {
    // PTT click-on, short squelch chirp and off click — received via suit radio speaker (RF, legal in vacuum)
    const r = makeRig(ctx, undefined, 0);
    const t = nowT(r);
    const bp = filt(r, "bandpass", 1800, 1.4, r.output);
    const click = (tt: number, f: number, amp: number, dur: number) => {
      const g = gain(r, 0, bp);
      g.gain.setValueAtTime(amp, tt);
      g.gain.exponentialRampToValueAtTime(0.001, tt + dur);
      const o = osc(r, "square", f, g);
      trackSrc(r, o, tt, tt + dur + 0.02);
    };
    click(t, 1560, 0.12, 0.045);
    click(t + 0.07, 1980, 0.09, 0.035);
    const ns = noiseSrc(r, "white", 77, false);
    const ng = gain(r, 0, bp);
    ng.gain.setValueAtTime(0.09, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    trackSrc(r, ns, t, t + 0.1);
    return finishRig(r);
  });

  audio.define("radio_bed_loop", ({ audioContext: ac, output, cue, offset }) => {
    const r = makeRig({ audioContext: ac, output, cue, offset });
    const src = ac.createBufferSource();
    src.buffer = radioStaticBuf(ac);
    src.loop = true;
    r.nodes.push(src);
    const bp = filt(r, "bandpass", 1900, 0.9);
    const g = gain(r, 0.55);
    src.connect(bp); bp.connect(g);
    trackSrc(r, src, nowT(r));
    return finishRig(r);
  });

  audio.define("radio_chatter_bed", ({ audioContext: ac, output, cue, offset }) => {
    // Non-vocal radio channel busyness: PTT clicks, carrier tones, digital squelches & static bursts
    const r = makeRig({ audioContext: ac, output, cue, offset });
    const bp = filt(r, "bandpass", 1750, 1.2, r.output);
    const t0 = nowT(r);
    const rr = rng(31415);
    for (let k = 0; k < 18; k++) {
      const tt = t0 + k * 0.42 + rr() * 0.12;
      const ns = noiseSrc(r, "white", 4000 + k, false);
      const g = gain(r, 0, bp);
      ns.connect(g);
      g.gain.setValueAtTime(0.06 + rr() * 0.08, tt);
      g.gain.exponentialRampToValueAtTime(0.002, tt + 0.05 + rr() * 0.09);
      trackSrc(r, ns, tt, tt + 0.16);
      const cg = gain(r, 0, bp);
      cg.gain.setValueAtTime(0.04, tt + 0.02);
      cg.gain.exponentialRampToValueAtTime(0.001, tt + 0.06);
      trackSrc(r, osc(r, "sine", 1200 + rr() * 1100, cg), tt + 0.02, tt + 0.07);
    }
    return finishRig(r);
  });

  audio.define("radio_alarm", ({ audioContext: ac, output, cue, offset }) => {
    const r = makeRig({ audioContext: ac, output, cue, offset });
    const bp = filt(r, "bandpass", 1550, 1.8, r.output);
    const t = nowT(r);
    // harsh helmet-radio emergency siren (two-tone square through bandpass)
    const o = osc(r, "square", 880, bp);
    for (let k = 0; k < 12; k++) {
      o.frequency.setValueAtTime(k % 2 === 0 ? 880 : 659, t + k * 0.16);
    }
    const og = gain(r, 0.07, bp);
    o.disconnect(); o.connect(og);
    trackSrc(r, o, t, t + 2.0);
    // violent static bursts & interference crackles
    for (let k = 0; k < 16; k++) {
      const tt = t + k * 0.12;
      const ns = noiseSrc(r, "white", 6000 + k, false);
      const g = gain(r, 0, bp);
      ns.connect(g);
      g.gain.setValueAtTime(0.22 * (k % 3 === 0 ? 1.5 : 1), tt);
      g.gain.exponentialRampToValueAtTime(0.004, tt + 0.07);
      trackSrc(r, ns, tt, tt + 0.09);
    }
    return finishRig(r);
  });

  audio.define("suit_thruster_loop", ({ audioContext: ac, output, cue, offset }) => {
    // External thruster firing in vacuum: heard only as low-frequency conduction through the backpack frame.
    const r = makeRig({ audioContext: ac, output, cue, offset });
    const t = nowT(r);
    const lp = filt(r, "lowpass", 260, 1.1, r.output);
    const ns = noiseSrc(r, "brown", 202, true);
    const g = gain(r, 0, lp);
    ns.connect(g);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.65, t + 1.2);
    g.gain.setValueAtTime(0.6, t + 18);
    g.gain.linearRampToValueAtTime(0.001, t + 24);
    trackSrc(r, ns, t);
    // faint valve resonance
    const o = osc(r, "sine", 92, gain(r, 0.05));
    trackSrc(r, o, t);
    return finishRig(r);
  });

  // ===== Non-diegetic score pads & celestial chime =====

  const padFactory = (freqs: number[], level: number, lpf: number, attack: number): Factory => ({ audioContext: ac, output, cue, offset }) => {
    const r = makeRig({ audioContext: ac, output, cue, offset }, "workshop", 0.75);
    const t = nowT(r);
    const master = gain(r, level);
    master.gain.setValueAtTime(0.0008, t);
    master.gain.linearRampToValueAtTime(level, t + attack);
    master.gain.setValueAtTime(level, t + 26);
    master.gain.linearRampToValueAtTime(0.0006, t + 36);
    const lp = filt(r, "lowpass", lpf, 0.7, master);
    freqs.forEach((f, i) => {
      for (const det of [-2.5, 2.5]) {
        const o = osc(r, i % 2 === 0 ? "sine" : "triangle", f, lp);
        o.detune.value = det;
        trackSrc(r, o, t);
      }
    });
    return finishRig(r);
  };

  audio.define("pad_warm", padFactory([146.83, 220.0, 293.66, 369.99], 0.05, 900, 4));
  audio.define("pad_cold", padFactory([65.41, 98.0, 138.59, 155.56], 0.055, 520, 3));
  audio.define("pad_space", padFactory([73.42, 110.0, 146.83, 220.0, 329.63], 0.045, 1100, 5));
  audio.define("pad_solemn", padFactory([55.0, 82.41, 123.47, 164.81, 246.94], 0.06, 950, 3));

  audio.define("chime_stone", (ctx) => {
    // Celestial meteor chime: struck iron-metallic bell with inharmonic partials & long cosmic decay
    const r = makeRig(ctx, undefined, 0);
    // reverb tail via generated long cosmic IR
    const conv = r.ac.createConvolver();
    conv.buffer = irBuf(r.ac, "ir-cosmic", 5.5, 2.4, [31, 57, 91, 139], 0.35, 0.25, 777);
    const wet = gain(r, 0.85, r.output);
    conv.connect(wet);
    const master = gain(r, 0.5, r.output);
    master.connect(conv);
    const t = nowT(r);
    const base = 392.0; // G4 — pure, distant
    const partials: Array<[number, number, number]> = [
      [1, 0.32, 4.8], [2.01, 0.18, 3.6], [2.76, 0.16, 3.0], [4.07, 0.1, 2.0], [5.43, 0.06, 1.4], [0.5, 0.2, 5.2],
    ];
    for (const [ratio, amp, dec] of partials) {
      const g = gain(r, 0, master);
      const o = osc(r, "sine", base * ratio, g);
      g.gain.setValueAtTime(0.0005, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0002, t + dec);
      trackSrc(r, o, t, t + dec + 0.1);
    }
    // tiny strike transient
    const ns = noiseSrc(r, "white", 88, false);
    const ng = gain(r, 0, master);
    ng.gain.setValueAtTime(0.2, t);
    ng.gain.exponentialRampToValueAtTime(0.0005, t + 0.03);
    trackSrc(r, ns, t, t + 0.04);
    return finishRig(r);
  });
}

function outputGainNode(r: { output: GainNode }): GainNode {
  return r.output;
}

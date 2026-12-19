import type { SoundFactoryContext, SoundHandle } from "@agentbench/cinematic-player";

export interface Rig {
  ac: AudioContext;
  now: number;
  cueStart: number;
  offset: number;
  remaining: number;
  master: GainNode;
  dry: GainNode;
  roomSend: GainNode;
  hallSend: GainNode;
  res: CoreResources;
  sources: AudioScheduledSourceNode[];
  nodes: AudioNode[];
  track<T extends AudioScheduledSourceNode>(src: T): T;
  addNode<T extends AudioNode>(n: T): T;
  gain(v?: number): GainNode;
  filter(type: BiquadFilterType, freq: number, q?: number): BiquadFilterNode;
  noise(type: "white" | "pink" | "brown", startAt?: number, loop?: boolean): AudioBufferSourceNode;
  osc(type: OscillatorType, freq: number, startAt?: number): OscillatorNode;
  at(rel: number): number;
  handle(): SoundHandle;
}

export interface CoreResources {
  white: AudioBuffer;
  pink: AudioBuffer;
  brown: AudioBuffer;
}

const coreCache = new WeakMap<AudioContext, CoreResources>();

function makeNoiseBuffer(ac: AudioContext, kind: "white" | "pink" | "brown"): AudioBuffer {
  const length = ac.sampleRate * 3;
  const buf = ac.createBuffer(1, length, ac.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
  let seed = kind === "white" ? 1234567 : kind === "pink" ? 89123 : 456789;
  const rand = (): number => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 4294967296) * 2 - 1;
  };
  for (let i = 0; i < length; i++) {
    const w = rand();
    if (kind === "white") d[i] = w * 0.8;
    else if (kind === "brown") {
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.2;
    } else {
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856;
      b4 = 0.55 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.016898;
      d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
      b6 = w * 0.115926;
    }
  }
  return buf;
}

function getResources(ac: AudioContext): CoreResources {
  let r = coreCache.get(ac);
  if (!r) {
    r = {
      white: makeNoiseBuffer(ac, "white"),
      pink: makeNoiseBuffer(ac, "pink"),
      brown: makeNoiseBuffer(ac, "brown"),
    };
    coreCache.set(ac, r);
  }
  return r;
}

export function createRig(ctx: SoundFactoryContext): Rig {
  const { audioContext: ac, output, cue, offset } = ctx;
  const res = getResources(ac);
  const master = ac.createGain();
  master.gain.value = 1;
  master.connect(output);

  const dry = ac.createGain();
  dry.gain.value = 1;
  dry.connect(master);

  const roomSend = ac.createGain();
  roomSend.gain.value = 1;
  const hallSend = ac.createGain();
  hallSend.gain.value = 1;

  const extraVerbNodes: AudioNode[] = [];
  const buildVerb = (inNode: GainNode, delays: number[], fbs: number[], cutoff: number): GainNode => {
    const wetOut = ac.createGain();
    wetOut.gain.value = 0.9;
    const pre = ac.createGain();
    pre.gain.value = 0.3;
    inNode.connect(pre).connect(wetOut);
    extraVerbNodes.push(pre);
    for (let i = 0; i < delays.length; i++) {
      const d = ac.createDelay(1);
      d.delayTime.value = delays[i]!;
      const lp = ac.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = cutoff;
      const fb = ac.createGain();
      fb.gain.value = fbs[i]!;
      inNode.connect(d);
      d.connect(lp).connect(fb).connect(d);
      const tap = ac.createGain();
      tap.gain.value = 0.28;
      lp.connect(tap).connect(wetOut);
      extraVerbNodes.push(d, lp, fb, tap);
    }
    extraVerbNodes.push(wetOut);
    return wetOut;
  };
  const roomWetOut = buildVerb(roomSend, [0.0293, 0.0377, 0.0431, 0.0539], [0.82, 0.81, 0.8, 0.79], 3600);
  roomWetOut.gain.value = 0.5;
  const roomOut = ac.createGain();
  roomOut.gain.value = 0.85;
  roomWetOut.connect(roomOut).connect(master);

  const hallWetOut = buildVerb(hallSend, [0.071, 0.089, 0.107, 0.131], [0.8, 0.79, 0.78, 0.77], 2400);
  hallWetOut.gain.value = 0.5;
  const hallOut = ac.createGain();
  hallOut.gain.value = 0.8;
  hallWetOut.connect(hallOut).connect(master);

  const nodes: AudioNode[] = [master, dry, roomOut, roomSend, hallOut, hallSend, ...extraVerbNodes];
  const sources: AudioScheduledSourceNode[] = [];
  const now = ac.currentTime;
  const remaining = Math.max(0.03, cue.end - cue.start - offset);

  const rig: Rig = {
    ac,
    now,
    cueStart: cue.start,
    offset,
    remaining,
    master,
    dry,
    roomSend,
    hallSend,
    res,
    sources,
    nodes,
    track<T extends AudioScheduledSourceNode>(src: T): T {
      sources.push(src);
      return src;
    },
    addNode<T extends AudioNode>(n: T): T {
      nodes.push(n);
      return n;
    },
    gain(v = 1): GainNode {
      const g = rig.addNode(ac.createGain());
      g.gain.value = v;
      return g;
    },
    filter(type: BiquadFilterType, freq: number, q = 0.7): BiquadFilterNode {
      const f = rig.addNode(ac.createBiquadFilter());
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = q;
      return f;
    },
    noise(type, startAt, loop = true) {
      const s = rig.track(ac.createBufferSource());
      s.buffer = res[type];
      s.loop = loop;
      if (startAt === undefined) s.start(now, offset % 2.5);
      else s.start(startAt, offset % 2.5);
      return s;
    },
    osc(type, freq, startAt) {
      const o = rig.addNode(ac.createOscillator());
      o.type = type;
      o.frequency.value = freq;
      rig.sources.push(o);
      o.start(startAt ?? now);
      return o;
    },
    at(rel) {
      return Math.max(now, now + rel);
    },
    handle() {
      return {
        stop() {
          for (const s of sources) {
            try {
              s.stop();
            } catch {
              // already stopped or not started
            }
          }
          for (const n of nodes) {
            try {
              n.disconnect();
            } catch {
              // ignore
            }
          }
        },
      };
    },
  };

  return rig;
}

export function fadeSustain(rig: Rig, level: number, fadeIn = 0.8, fadeOut = 1.2): GainNode {
  const g = rig.gain(1);
  g.connect(rig.dry);
  const p = rig.offset >= fadeIn ? level : Math.max(0.0001, (level * Math.max(0, rig.offset)) / fadeIn);
  const outTime = Math.max(0.06, rig.remaining - fadeOut);
  g.gain.setValueAtTime(Math.max(0.0001, p), rig.now);
  if (rig.offset < fadeIn) g.gain.linearRampToValueAtTime(level, rig.now + (fadeIn - rig.offset));
  g.gain.setValueAtTime(level, rig.now + outTime);
  g.gain.linearRampToValueAtTime(0.0001, rig.now + rig.remaining);
  return g;
}

export function midi(n: number): number {
  return 440 * Math.pow(2, (n - 69) / 12);
}

export function connectChain(...nodes: AudioNode[]): AudioNode {
  for (let i = 0; i < nodes.length - 1; i++) nodes[i]!.connect(nodes[i + 1]!);
  return nodes[nodes.length - 1]!;
}

export function scheduleTone(
  rig: Rig,
  type: OscillatorType,
  freqStart: number,
  freqEnd: number,
  t0: number,
  dur: number,
  peak: number,
  attack: number,
  dest: AudioNode,
): OscillatorNode | null {
  const absStart = rig.now + t0;
  const absEnd = absStart + dur;
  if (absEnd <= rig.now + 0.005 || absStart >= rig.now + rig.remaining + 0.05) return null;
  const o = rig.track(rig.ac.createOscillator());
  const g = rig.gain(0.0001);
  o.type = type;
  const realStart = Math.max(rig.now, absStart);
  o.frequency.setValueAtTime(freqStart, realStart);
  if (freqEnd !== freqStart) o.frequency.exponentialRampToValueAtTime(Math.max(1, freqEnd), absEnd);
  const atkEnd = Math.min(absEnd - 0.004, realStart + Math.max(0.002, attack));
  g.gain.setValueAtTime(0.0001, realStart);
  if (atkEnd > realStart + 0.0005) g.gain.linearRampToValueAtTime(peak, atkEnd);
  else g.gain.setValueAtTime(peak, realStart);
  g.gain.exponentialRampToValueAtTime(0.0001, absEnd);
  o.connect(g).connect(dest);
  o.start(realStart);
  o.stop(absEnd + 0.03);
  return o;
}

export function scheduleNoise(
  rig: Rig,
  filterType: BiquadFilterType,
  freqStart: number,
  freqEnd: number,
  q: number,
  t0: number,
  dur: number,
  peak: number,
  attack: number,
  dest: AudioNode,
  noiseType: "white" | "pink" | "brown" = "white",
): AudioBufferSourceNode | null {
  const absStart = rig.now + t0;
  const absEnd = absStart + dur;
  if (absEnd <= rig.now + 0.005 || absStart >= rig.now + rig.remaining + 0.05) return null;
  const s = rig.track(rig.ac.createBufferSource());
  s.buffer = rig.res[noiseType];
  s.loop = true;
  const f = rig.filter(filterType, freqStart, q);
  const g = rig.gain(0.0001);
  const realStart = Math.max(rig.now, absStart);
  if (freqEnd !== freqStart) {
    f.frequency.setValueAtTime(freqStart, realStart);
    f.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), absEnd);
  }
  const atkEnd = Math.min(absEnd - 0.004, realStart + Math.max(0, attack));
  g.gain.setValueAtTime(0.0001, realStart);
  if (atkEnd > realStart + 0.0005) g.gain.linearRampToValueAtTime(peak, atkEnd);
  else g.gain.setValueAtTime(peak, realStart);
  g.gain.exponentialRampToValueAtTime(0.0001, absEnd);
  s.connect(f).connect(g).connect(dest);
  s.start(realStart, (Math.abs(t0) * 1.37) % 2);
  s.stop(absEnd + 0.03);
  return s;
}

/** Modal metallic transient (bells, tools, magazines, receivers). */
export function metalPing(
  rig: Rig,
  baseFreq: number,
  t0: number,
  decay: number,
  peak: number,
  ratios: number[],
  dest: AudioNode,
): void {
  ratios.forEach((ratio, i) => {
    const amp = peak / (1 + i * 0.9);
    scheduleTone(rig, "sine", baseFreq * ratio, baseFreq * ratio * 0.995, t0, decay / (1 + i * 0.45), amp, 0.002, dest);
  });
}

/** Felt-piano / warm mallet voice. */
export function feltNote(rig: Rig, freq: number, t0: number, dur: number, peak: number, dest: AudioNode): void {
  scheduleTone(rig, "sine", freq, freq * 0.998, t0, dur, peak, 0.012, dest);
  scheduleTone(rig, "triangle", freq * 2, freq * 2, t0, dur * 0.55, peak * 0.24, 0.008, dest);
  scheduleTone(rig, "sine", freq * 3, freq * 3, t0, dur * 0.3, peak * 0.08, 0.005, dest);
}

/** Cold glass FM bell. */
export function glassBell(rig: Rig, freq: number, t0: number, dur: number, peak: number, dest: AudioNode, ratio = 2.76): void {
  const absStart = rig.now + t0;
  const absEnd = absStart + dur;
  if (absEnd <= rig.now + 0.01 || absStart >= rig.now + rig.remaining) return;
  const realStart = Math.max(rig.now, absStart);
  const carrier = rig.track(rig.ac.createOscillator());
  const mod = rig.track(rig.ac.createOscillator());
  const modGain = rig.gain(peak * 1.8);
  const out = rig.gain(0.0001);
  carrier.frequency.value = freq;
  mod.frequency.value = freq * ratio;
  modGain.gain.setValueAtTime(peak * 2.2, realStart);
  modGain.gain.exponentialRampToValueAtTime(0.5, absEnd);
  out.gain.setValueAtTime(0.0001, realStart);
  out.gain.linearRampToValueAtTime(peak, realStart + 0.015);
  out.gain.exponentialRampToValueAtTime(0.0001, absEnd);
  mod.connect(modGain).connect(carrier.frequency);
  carrier.connect(out).connect(dest);
  carrier.start(realStart);
  mod.start(realStart);
  carrier.stop(absEnd + 0.05);
  mod.stop(absEnd + 0.05);
}

/** Filtered saw pad chord (string / brass-like warmth or coldness). */
export function padChord(
  rig: Rig,
  freqs: number[],
  t0: number,
  dur: number,
  peak: number,
  cutoff: number,
  dest: AudioNode,
  attack = 1.6,
): void {
  const absStart = rig.now + t0;
  const absEnd = absStart + dur;
  if (absEnd <= rig.now + 0.02 || absStart >= rig.now + rig.remaining) return;
  const realStart = Math.max(rig.now, absStart);
  const lp = rig.filter("lowpass", cutoff, 0.8);
  const bus = rig.gain(0.0001);
  const span = Math.max(0.1, absEnd - realStart);
  const atk = Math.min(attack, span * 0.3);
  const relStart = Math.min(absEnd - 0.02, Math.max(realStart + atk + 0.01, absEnd - Math.min(2.2, span * 0.35)));
  bus.gain.setValueAtTime(0.0001, realStart);
  bus.gain.linearRampToValueAtTime(peak, realStart + atk);
  bus.gain.setValueAtTime(peak * 0.85, relStart);
  bus.gain.exponentialRampToValueAtTime(0.0001, absEnd);
  lp.connect(bus).connect(dest);
  for (const f of freqs) {
    for (const detune of [-5, 5]) {
      const o = rig.track(rig.ac.createOscillator());
      o.type = "sawtooth";
      o.frequency.value = f;
      o.detune.value = detune;
      o.connect(lp);
      o.start(realStart);
      o.stop(absEnd + 0.05);
    }
  }
}

/** Offset-aware linear parameter curve keyed by absolute timeline times. */
export function scheduleParamCurve(
  param: AudioParam,
  base: number,
  keys: Array<[number, number]>,
  rig: Rig,
): void {
  const absAtStart = rig.cueStart + rig.offset;
  let v0 = base;
  if (keys.length > 0) {
    if (absAtStart <= keys[0]![0]) v0 = keys[0]![1];
    else if (absAtStart >= keys[keys.length - 1]![0]) v0 = keys[keys.length - 1]![1];
    else {
      for (let i = 1; i < keys.length; i++) {
        const a = keys[i - 1]!, b = keys[i]!;
        if (absAtStart <= b[0]) {
          const u = (absAtStart - a[0]) / Math.max(0.0001, b[0] - a[0]);
          v0 = a[1] + (b[1] - a[1]) * u;
          break;
        }
      }
    }
  }
  param.setValueAtTime(v0, rig.now);
  for (const [absT, value] of keys) {
    const rel = absT - absAtStart;
    if (rel > 0.01 && rel < rig.remaining - 0.01) param.linearRampToValueAtTime(value, rig.now + rel);
  }
}

export function route(rig: Rig, source: AudioNode, dry = 1, room = 0, hall = 0): void {
  if (dry > 0) {
    const g = rig.gain(dry);
    source.connect(g).connect(rig.dry);
  }
  if (room > 0) {
    const g = rig.gain(room);
    source.connect(g).connect(rig.roomSend);
  }
  if (hall > 0) {
    const g = rig.gain(hall);
    source.connect(g).connect(rig.hallSend);
  }
}

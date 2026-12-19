import type { SoundFactoryContext, SoundHandle, WebAudioCueBus } from "@agentbench/cinematic-player";
import { makeRng } from "../config";

/**
 * 100% Web Audio API procedural sound synthesis.
 * Zero audio files, zero recordings, zero inline encoded audio URLs.
 *
 * Acoustic design honours physical environments:
 * - Courtyard: warm muted air, subtle distant hum, porcelain & stone transients.
 * - Workshop: metallic CNC servo harmonics, carbide hiss, iron chip clinks.
 * - Basement: intense small-room concrete convolution reverb on 4 pistol shots.
 * - Vacuum: NO external gunshots, NO airborne screams; only bone/suit-conducted
 *   low thumps, internal breathing, heartbeat, telemetry clicks, and sparse score.
 */

const noiseCache = new WeakMap<AudioContext, AudioBuffer>();
const pinkCache = new WeakMap<AudioContext, AudioBuffer>();
const basementIrCache = new WeakMap<AudioContext, AudioBuffer>();

function getWhiteNoise(ac: AudioContext): AudioBuffer {
  const existing = noiseCache.get(ac);
  if (existing) return existing;
  const length = ac.sampleRate * 4;
  const buffer = ac.createBuffer(2, length, ac.sampleRate);
  const rng = makeRng(42019);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < length; i++) data[i] = rng() * 2 - 1;
  }
  noiseCache.set(ac, buffer);
  return buffer;
}

function getPinkNoise(ac: AudioContext): AudioBuffer {
  const existing = pinkCache.get(ac);
  if (existing) return existing;
  const length = ac.sampleRate * 4;
  const buffer = ac.createBuffer(2, length, ac.sampleRate);
  const rng = makeRng(88421);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = rng() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const out = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.095;
      b6 = white * 0.115926;
      data[i] = Math.max(-1, Math.min(1, out));
    }
  }
  pinkCache.set(ac, buffer);
  return buffer;
}

/**
 * Synthetic small concrete bunker impulse response:
 * hard parallel-wall early reflections + tight dark decaying diffuse tail.
 */
function getBasementIR(ac: AudioContext): AudioBuffer {
  const existing = basementIrCache.get(ac);
  if (existing) return existing;
  const duration = 2.6;
  const length = Math.floor(ac.sampleRate * duration);
  const buffer = ac.createBuffer(2, length, ac.sampleRate);
  const rng = makeRng(2010762);
  const sr = ac.sampleRate;

  const taps = [
    { ms: 6.8, g: 0.78 },
    { ms: 13.4, g: 0.64 },
    { ms: 19.2, g: 0.56 },
    { ms: 27.6, g: 0.44 },
    { ms: 38.0, g: 0.38 },
    { ms: 51.5, g: 0.31 },
    { ms: 68.4, g: 0.24 },
  ];

  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / sr;
      const env = Math.exp(-t * 2.55) * (1 - Math.exp(-t * 140));
      const raw = rng() * 2 - 1;
      // Progressive high-frequency darkening mimics poured concrete absorption
      const alpha = Math.max(0.08, 0.55 * Math.exp(-t * 1.1));
      lp += alpha * (raw - lp);
      data[i] = lp * env * 0.46;
    }
    for (const tap of taps) {
      const jitter = ch === 0 ? 0 : 1.7;
      const idx = Math.floor(((tap.ms + jitter) / 1000) * sr);
      if (idx < length) data[idx] += tap.g * (ch === 0 ? 1 : -0.92);
    }
    // Slight stereo decorrelation
    data[0] = 0.65;
  }
  basementIrCache.set(ac, buffer);
  return buffer;
}

function makeCleanup(): { add: (fn: () => void) => void; stop: () => void } {
  const jobs: Array<() => void> = [];
  let done = false;
  return {
    add: (fn) => jobs.push(fn),
    stop: () => {
      if (done) return;
      done = true;
      for (const fn of jobs) {
        try {
          fn();
        } catch {
          // Node may have already ended
        }
      }
      jobs.length = 0;
    },
  };
}

function cueRemaining(ctx: SoundFactoryContext, minSec = 0.08): number {
  return Math.max(minSec, ctx.cue.end - ctx.cue.start - ctx.offset);
}

/** Smooth continuous ambience envelope helper */
function envInOut(gainParam: AudioParam, now: number, dur: number, peak: number, fadeIn: number, fadeOut: number): void {
  const fi = Math.min(fadeIn, dur * 0.45);
  const fo = Math.min(fadeOut, dur * 0.45);
  gainParam.cancelScheduledValues(now);
  gainParam.setValueAtTime(0.0001, now);
  gainParam.linearRampToValueAtTime(peak, now + fi);
  gainParam.setValueAtTime(peak, Math.max(now + fi, now + dur - fo));
  gainParam.exponentialRampToValueAtTime(0.0001, now + dur);
}

/** Register every procedural sound factory on the supplied WebAudioCueBus. */
export function registerSoundFactories<Context>(bus: WebAudioCueBus<Context>): void {
  // ---- Helmet Breathing (filtered pink noise in rhythmic inhale/exhale cycle) ----
  bus.define("suitBreath", (ctx): SoundHandle => {
    const { audioContext: ac, output, offset } = ctx;
    const dur = cueRemaining(ctx, 0.25);
    const now = ac.currentTime;
    const clean = makeCleanup();

    const src = ac.createBufferSource();
    src.buffer = getPinkNoise(ac);
    src.loop = true;

    const hp = ac.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 180;

    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 540;
    bp.Q.value = 1.6;

    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.0001, now);

    // Schedule deterministic breath cycles (~4.4s per cycle)
    const cycle = 4.4;
    const phaseStart = offset % cycle;
    const tEnd = now + dur;
    let cursor = now - phaseStart;
    while (cursor < tEnd) {
      const inhStart = cursor + 0.1;
      const inhPeak = cursor + 1.15;
      const inhEnd = cursor + 1.95;
      const exhStart = cursor + 2.2;
      const exhPeak = cursor + 2.85;
      const exhEnd = cursor + 3.95;
      if (inhEnd > now && inhStart < tEnd) {
        gain.gain.setValueAtTime(0.0001, Math.max(now, inhStart));
        gain.gain.linearRampToValueAtTime(0.28, Math.max(now + 0.05, inhPeak));
        gain.gain.exponentialRampToValueAtTime(0.0001, Math.max(now + 0.1, inhEnd));
        bp.frequency.setValueAtTime(620, Math.max(now, inhStart));
        bp.frequency.linearRampToValueAtTime(860, Math.max(now + 0.05, inhPeak));
      }
      if (exhEnd > now && exhStart < tEnd) {
        gain.gain.setValueAtTime(0.0001, Math.max(now, exhStart));
        gain.gain.linearRampToValueAtTime(0.22, Math.max(now + 0.05, exhPeak));
        gain.gain.exponentialRampToValueAtTime(0.0001, Math.max(now + 0.1, exhEnd));
        bp.frequency.setValueAtTime(520, Math.max(now, exhStart));
        bp.frequency.linearRampToValueAtTime(340, Math.max(now + 0.05, exhEnd));
      }
      cursor += cycle;
    }

    src.connect(hp).connect(bp).connect(gain).connect(output);
    src.start(now, offset % src.buffer.duration);
    src.stop(tEnd + 0.05);
    clean.add(() => src.stop());
    return { stop: clean.stop };
  });

  // ---- Heartbeat (slow / tense double lub-dub thump) ----
  const registerHeartbeat = (name: string, bpm: number, peak: number): void => {
    bus.define(name, (ctx): SoundHandle => {
      const { audioContext: ac, output, offset } = ctx;
      const dur = cueRemaining(ctx, 0.25);
      const now = ac.currentTime;
      const clean = makeCleanup();
      const period = 60 / bpm;
      let beat = now - (offset % period);

      const scheduleThump = (at: number, freq: number, amp: number, len: number): void => {
        if (at < now - 0.02 || at > now + dur) return;
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, at);
        osc.frequency.exponentialRampToValueAtTime(34, at + len);
        g.gain.setValueAtTime(0.0001, at);
        g.gain.linearRampToValueAtTime(amp, at + 0.014);
        g.gain.exponentialRampToValueAtTime(0.0001, at + len);
        osc.connect(g).connect(output);
        osc.start(at);
        osc.stop(at + len + 0.03);
        clean.add(() => osc.stop());
      };

      while (beat < now + dur) {
        scheduleThump(beat, 76, peak, 0.16);
        scheduleThump(beat + 0.22, 62, peak * 0.62, 0.13);
        beat += period;
      }
      return { stop: clean.stop };
    });
  };
  registerHeartbeat("heartbeatSlow", 56, 0.34);
  registerHeartbeat("heartbeatTense", 88, 0.42);

  // ---- Vacuum gunshot: strictly NO airborne sound — muted bone-conducted punch ----
  bus.define("suitShotThump", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();

    // Low chest/wrist recoil thump
    const sub = ac.createOscillator();
    const subGain = ac.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(98, now);
    sub.frequency.exponentialRampToValueAtTime(36, now + 0.14);
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.55, now + 0.005);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
    sub.connect(subGain).connect(output);
    sub.start(now);
    sub.stop(now + 0.22);
    clean.add(() => sub.stop());

    // Heavily low-passed internal mechanical bolt click conducted through the glove
    const click = ac.createBufferSource();
    click.buffer = getWhiteNoise(ac);
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(420, now);
    lp.frequency.exponentialRampToValueAtTime(140, now + 0.055);
    const cg = ac.createGain();
    cg.gain.setValueAtTime(0.32, now);
    cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    click.connect(lp).connect(cg).connect(output);
    click.start(now);
    click.stop(now + 0.09);
    clean.add(() => click.stop());
    return { stop: clean.stop };
  });

  // ---- Match cut pulse ----
  bus.define("matchCutPulse", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(82, now + 0.9);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.35, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
    osc.connect(g).connect(output);
    osc.start(now);
    osc.stop(now + 1.05);
    return { stop: () => { try { osc.stop(); } catch {} } };
  });

  // ---- Courtyard warm ambient bed ----
  bus.define("courtyardAmbience", (ctx): SoundHandle => {
    const { audioContext: ac, output, offset } = ctx;
    const dur = cueRemaining(ctx, 0.4);
    const now = ac.currentTime;
    const clean = makeCleanup();

    const src = ac.createBufferSource();
    src.buffer = getPinkNoise(ac);
    src.loop = true;

    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 390;

    const g = ac.createGain();
    envInOut(g.gain, now, dur, 0.18, 0.8, 1.0);

    // Distant quiet hutong air shimmer
    const lfo = ac.createOscillator();
    const lfoG = ac.createGain();
    lfo.frequency.value = 0.12;
    lfoG.gain.value = 95;
    lfo.connect(lfoG).connect(lp.frequency);

    src.connect(lp).connect(g).connect(output);
    src.start(now, offset % src.buffer.duration);
    src.stop(now + dur + 0.1);
    lfo.start(now);
    lfo.stop(now + dur + 0.1);
    clean.add(() => src.stop());
    clean.add(() => lfo.stop());
    return { stop: clean.stop };
  });

  bus.define("tungstenHum", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const dur = cueRemaining(ctx, 0.3);
    const now = ac.currentTime;
    const clean = makeCleanup();
    const g = ac.createGain();
    envInOut(g.gain, now, dur, 0.08, 0.6, 0.6);
    g.connect(output);
    for (const [freq, amp] of [[50, 0.5], [100, 0.25], [150, 0.12]] as const) {
      const o = ac.createOscillator();
      const og = ac.createGain();
      o.type = "sine";
      o.frequency.value = freq;
      og.gain.value = amp;
      o.connect(og).connect(g);
      o.start(now);
      o.stop(now + dur + 0.05);
      clean.add(() => o.stop());
    }
    return { stop: clean.stop };
  });

  // ---- Porcelain teacup clink & set ----
  bus.define("teacupClink", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    for (const [f, a, d] of [[2480, 0.25, 0.28], [3910, 0.15, 0.18], [5230, 0.08, 0.12]] as const) {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(a, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + d);
      o.connect(g).connect(output);
      o.start(now);
      o.stop(now + d + 0.04);
      clean.add(() => o.stop());
    }
    return { stop: clean.stop };
  });

  bus.define("teacupSet", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    // Wooden table thud + subtle ceramic ring
    const thud = ac.createOscillator();
    const tg = ac.createGain();
    thud.type = "sine";
    thud.frequency.setValueAtTime(160, now);
    thud.frequency.exponentialRampToValueAtTime(68, now + 0.09);
    tg.gain.setValueAtTime(0.32, now);
    tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    thud.connect(tg).connect(output);
    thud.start(now);
    thud.stop(now + 0.13);
    clean.add(() => thud.stop());

    const ring = ac.createOscillator();
    const rg = ac.createGain();
    ring.type = "sine";
    ring.frequency.value = 2180;
    rg.gain.setValueAtTime(0.14, now + 0.005);
    rg.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    ring.connect(rg).connect(output);
    ring.start(now + 0.005);
    ring.stop(now + 0.22);
    clean.add(() => ring.stop());
    return { stop: clean.stop };
  });

  bus.define("stoneSteps", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    for (let i = 0; i < 4; i++) {
      const at = now + i * 0.56;
      const n = ac.createBufferSource();
      n.buffer = getWhiteNoise(ac);
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 320 + (i % 2) * 80;
      bp.Q.value = 1.4;
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(0.28, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.13);
      n.connect(bp).connect(g).connect(output);
      n.start(at);
      n.stop(at + 0.15);
      clean.add(() => n.stop());
    }
    return { stop: clean.stop };
  });

  bus.define("safeLatch", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    const hits = [0, 0.24, 0.42];
    hits.forEach((off, idx) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "square";
      o.frequency.setValueAtTime(idx === 2 ? 180 : 540 - idx * 110, now + off);
      o.frequency.exponentialRampToValueAtTime(90, now + off + 0.09);
      const lp = ac.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1400;
      g.gain.setValueAtTime(0.24, now + off);
      g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.11);
      o.connect(lp).connect(g).connect(output);
      o.start(now + off);
      o.stop(now + off + 0.14);
      clean.add(() => o.stop());
    });
    return { stop: clean.stop };
  });

  bus.define("glassSlide", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const n = ac.createBufferSource();
    n.buffer = getPinkNoise(ac);
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(950, now);
    bp.frequency.linearRampToValueAtTime(1450, now + 0.75);
    bp.Q.value = 5.5;
    const g = ac.createGain();
    envInOut(g.gain, now, 0.85, 0.26, 0.12, 0.25);
    n.connect(bp).connect(g).connect(output);
    n.start(now);
    n.stop(now + 0.9);
    return { stop: () => { try { n.stop(); } catch {} } };
  });

  bus.define("ironStoneThud", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    // Heavy dull metallic-rock drop onto felt timber
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(128, now);
    o.frequency.exponentialRampToValueAtTime(48, now + 0.14);
    g.gain.setValueAtTime(0.48, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    o.connect(g).connect(output);
    o.start(now);
    o.stop(now + 0.22);
    clean.add(() => o.stop());

    const n = ac.createBufferSource();
    n.buffer = getWhiteNoise(ac);
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 680;
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.24, now);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    n.connect(lp).connect(ng).connect(output);
    n.start(now);
    n.stop(now + 0.1);
    clean.add(() => n.stop());
    return { stop: clean.stop };
  });

  bus.define("phoneChime", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    [880, 1174.66].forEach((freq, i) => {
      const t = now + i * 0.12;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "sine";
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.22, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      o.connect(g).connect(output);
      o.start(t);
      o.stop(t + 0.46);
      clean.add(() => o.stop());
    });
    return { stop: clean.stop };
  });

  // ---- Workshop CNC Machining ----
  bus.define("workshopHum", (ctx): SoundHandle => {
    const { audioContext: ac, output, offset } = ctx;
    const dur = cueRemaining(ctx, 0.3);
    const now = ac.currentTime;
    const clean = makeCleanup();
    const master = ac.createGain();
    envInOut(master.gain, now, dur, 0.24, 0.35, 0.4);
    master.connect(output);

    for (const [f, a] of [[60, 0.45], [120, 0.24], [180, 0.12]] as const) {
      const o = ac.createOscillator();
      const og = ac.createGain();
      o.type = "sawtooth";
      o.frequency.value = f;
      const lp = ac.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 340;
      og.gain.value = a;
      o.connect(lp).connect(og).connect(master);
      o.start(now);
      o.stop(now + dur + 0.05);
      clean.add(() => o.stop());
    }
    const air = ac.createBufferSource();
    air.buffer = getPinkNoise(ac);
    air.loop = true;
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 920;
    bp.Q.value = 0.9;
    const ag = ac.createGain();
    ag.gain.value = 0.18;
    air.connect(bp).connect(ag).connect(master);
    air.start(now, offset % air.buffer.duration);
    air.stop(now + dur + 0.05);
    clean.add(() => air.stop());
    return { stop: clean.stop };
  });

  bus.define("cncMachining", (ctx): SoundHandle => {
    const { audioContext: ac, output, offset } = ctx;
    const dur = cueRemaining(ctx, 0.3);
    const now = ac.currentTime;
    const clean = makeCleanup();
    const g = ac.createGain();
    envInOut(g.gain, now, dur, 0.32, 0.5, 0.35);
    g.connect(output);

    // Spindle servo pitch with subtle cutting-pass modulation
    const spindle = ac.createOscillator();
    spindle.type = "sawtooth";
    spindle.frequency.value = 265;
    const spLp = ac.createBiquadFilter();
    spLp.type = "bandpass";
    spLp.frequency.value = 640;
    spLp.Q.value = 3.2;

    const lfo = ac.createOscillator();
    lfo.frequency.value = 0.65;
    const lfoGain = ac.createGain();
    lfoGain.gain.value = 28;
    lfo.connect(lfoGain).connect(spindle.frequency);
    spindle.connect(spLp).connect(g);
    spindle.start(now);
    spindle.stop(now + dur + 0.05);
    lfo.start(now);
    lfo.stop(now + dur + 0.05);
    clean.add(() => spindle.stop());
    clean.add(() => lfo.stop());

    // Carbide-on-iron screech & spark crackle
    const scrape = ac.createBufferSource();
    scrape.buffer = getWhiteNoise(ac);
    scrape.loop = true;
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 3400;
    bp.Q.value = 4.6;
    const sg = ac.createGain();
    sg.gain.value = 0.16;
    const mod = ac.createOscillator();
    mod.frequency.value = 1.9;
    const modG = ac.createGain();
    modG.gain.value = 0.09;
    mod.connect(modG).connect(sg.gain);
    scrape.connect(bp).connect(sg).connect(g);
    scrape.start(now, offset % scrape.buffer.duration);
    scrape.stop(now + dur + 0.05);
    mod.start(now);
    mod.stop(now + dur + 0.05);
    clean.add(() => scrape.stop());
    clean.add(() => mod.stop());
    return { stop: clean.stop };
  });

  bus.define("cncSpindown", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const o = ac.createOscillator();
    const lp = ac.createBiquadFilter();
    const g = ac.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(265, now);
    o.frequency.exponentialRampToValueAtTime(32, now + 2.4);
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(980, now);
    lp.frequency.exponentialRampToValueAtTime(140, now + 2.4);
    g.gain.setValueAtTime(0.24, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
    o.connect(lp).connect(g).connect(output);
    o.start(now);
    o.stop(now + 2.6);
    return { stop: () => { try { o.stop(); } catch {} } };
  });

  bus.define("metalSweep", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    [0, 0.9, 1.85].forEach((off) => {
      const n = ac.createBufferSource();
      n.buffer = getWhiteNoise(ac);
      const hp = ac.createBiquadFilter();
      hp.type = "bandpass";
      hp.frequency.setValueAtTime(2600, now + off);
      hp.frequency.linearRampToValueAtTime(4200, now + off + 0.55);
      hp.Q.value = 1.8;
      const g = ac.createGain();
      envInOut(g.gain, now + off, 0.65, 0.16, 0.14, 0.25);
      n.connect(hp).connect(g).connect(output);
      n.start(now + off);
      n.stop(now + off + 0.7);
      clean.add(() => n.stop());
    });
    return { stop: clean.stop };
  });

  bus.define("slugClinks", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const rng = makeRng(3636);
    const clean = makeCleanup();
    for (let i = 0; i < 8; i++) {
      const at = now + i * 0.24 + rng() * 0.12;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "sine";
      o.frequency.value = 2800 + rng() * 1900;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(0.14, at + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.09);
      o.connect(g).connect(output);
      o.start(at);
      o.stop(at + 0.12);
      clean.add(() => o.stop());
    }
    return { stop: clean.stop };
  });

  bus.define("wrenchRatchet", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    for (let i = 0; i < 6; i++) {
      const at = now + i * 0.34;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "square";
      o.frequency.setValueAtTime(1400 + (i % 2) * 320, at);
      o.frequency.exponentialRampToValueAtTime(420, at + 0.035);
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 2100;
      g.gain.setValueAtTime(0.24, at);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.055);
      o.connect(bp).connect(g).connect(output);
      o.start(at);
      o.stop(at + 0.07);
      clean.add(() => o.stop());
    }
    return { stop: clean.stop };
  });

  bus.define("breakerClunk", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(220, now);
    o.frequency.exponentialRampToValueAtTime(46, now + 0.08);
    g.gain.setValueAtTime(0.45, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    o.connect(g).connect(output);
    o.start(now);
    o.stop(now + 0.14);
    clean.add(() => o.stop());

    const n = ac.createBufferSource();
    n.buffer = getWhiteNoise(ac);
    const hp = ac.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 1800;
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.26, now);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    n.connect(hp).connect(ng).connect(output);
    n.start(now);
    n.stop(now + 0.06);
    clean.add(() => n.stop());
    return { stop: clean.stop };
  });

  // ---- Basement ambience & gunsmithing ----
  bus.define("basementAmbience", (ctx): SoundHandle => {
    const { audioContext: ac, output, offset } = ctx;
    const dur = cueRemaining(ctx, 0.3);
    const now = ac.currentTime;
    const clean = makeCleanup();
    const src = ac.createBufferSource();
    src.buffer = getPinkNoise(ac);
    src.loop = true;
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 190;
    const g = ac.createGain();
    envInOut(g.gain, now, dur, 0.24, 0.4, 0.4);
    src.connect(lp).connect(g).connect(output);
    src.start(now, offset % src.buffer.duration);
    src.stop(now + dur + 0.05);
    clean.add(() => src.stop());

    // Bare bulb slight electrical filament hum
    const bulb = ac.createOscillator();
    const bg = ac.createGain();
    bulb.type = "sine";
    bulb.frequency.value = 100;
    envInOut(bg.gain, now, dur, 0.035, 0.4, 0.4);
    bulb.connect(bg).connect(output);
    bulb.start(now);
    bulb.stop(now + dur + 0.05);
    clean.add(() => bulb.stop());
    return { stop: clean.stop };
  });

  bus.define("pliersClick", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "square";
    o.frequency.setValueAtTime(2100, now);
    o.frequency.exponentialRampToValueAtTime(640, now + 0.035);
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 2200;
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    o.connect(bp).connect(g).connect(output);
    o.start(now);
    o.stop(now + 0.08);
    return { stop: () => { try { o.stop(); } catch {} } };
  });

  bus.define("glueDab", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const n = ac.createBufferSource();
    n.buffer = getPinkNoise(ac);
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(650, now);
    bp.frequency.exponentialRampToValueAtTime(1600, now + 0.3);
    bp.Q.value = 3.2;
    const g = ac.createGain();
    envInOut(g.gain, now, 0.45, 0.24, 0.08, 0.16);
    n.connect(bp).connect(g).connect(output);
    n.start(now);
    n.stop(now + 0.5);
    return { stop: () => { try { n.stop(); } catch {} } };
  });

  bus.define("bulletSeatSequence", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    [0, 0.65, 1.32, 1.98].forEach((off) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(980, now + off);
      o.frequency.exponentialRampToValueAtTime(310, now + off + 0.05);
      g.gain.setValueAtTime(0.24, now + off);
      g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.08);
      o.connect(g).connect(output);
      o.start(now + off);
      o.stop(now + off + 0.1);
      clean.add(() => o.stop());
    });
    return { stop: clean.stop };
  });

  bus.define("magLoadSequence", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    // 4 cartridge spring clicks + final mag slap
    [0, 0.36, 0.72, 1.08].forEach((off, i) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "square";
      o.frequency.setValueAtTime(1600 + i * 95, now + off);
      o.frequency.exponentialRampToValueAtTime(480, now + off + 0.032);
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1800;
      g.gain.setValueAtTime(0.22, now + off);
      g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.055);
      o.connect(bp).connect(g).connect(output);
      o.start(now + off);
      o.stop(now + off + 0.07);
      clean.add(() => o.stop());
    });
    // Mag slap into grip
    const slapAt = now + 1.56;
    const thud = ac.createOscillator();
    const tg = ac.createGain();
    thud.type = "triangle";
    thud.frequency.setValueAtTime(240, slapAt);
    thud.frequency.exponentialRampToValueAtTime(72, slapAt + 0.07);
    tg.gain.setValueAtTime(0.42, slapAt);
    tg.gain.exponentialRampToValueAtTime(0.0001, slapAt + 0.1);
    thud.connect(tg).connect(output);
    thud.start(slapAt);
    thud.stop(slapAt + 0.12);
    clean.add(() => thud.stop());
    return { stop: clean.stop };
  });

  bus.define("slideRack", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    // Pull back (metal zip + catch) then release snap!
    for (const [off, f0, f1, amp] of [
      [0, 1200, 2900, 0.25],
      [0.24, 3200, 920, 0.36],
    ] as const) {
      const n = ac.createBufferSource();
      n.buffer = getWhiteNoise(ac);
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(f0, now + off);
      bp.frequency.linearRampToValueAtTime(f1, now + off + 0.09);
      bp.Q.value = 3.2;
      const g = ac.createGain();
      g.gain.setValueAtTime(amp, now + off);
      g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.12);
      n.connect(bp).connect(g).connect(output);
      n.start(now + off);
      n.stop(now + off + 0.14);
      clean.add(() => n.stop());
    }
    const lock = ac.createOscillator();
    const lg = ac.createGain();
    lock.type = "square";
    lock.frequency.setValueAtTime(1750, now + 0.26);
    lock.frequency.exponentialRampToValueAtTime(320, now + 0.32);
    const lbp = ac.createBiquadFilter();
    lbp.type = "lowpass";
    lbp.frequency.value = 2600;
    lg.gain.setValueAtTime(0.32, now + 0.26);
    lg.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    lock.connect(lbp).connect(lg).connect(output);
    lock.start(now + 0.26);
    lock.stop(now + 0.36);
    clean.add(() => lock.stop());
    return { stop: clean.stop };
  });

  // ---- ACOUSTIC CLIMAX #1: Deafening Enclosed Concrete Basement Gunshot ----
  bus.define("basementGunshot", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();

    const dry = ac.createGain();
    dry.gain.value = 0.72;
    dry.connect(output);

    const wet = ac.createGain();
    wet.gain.value = 0.85;
    const conv = ac.createConvolver();
    conv.buffer = getBasementIR(ac);
    const wetLp = ac.createBiquadFilter();
    wetLp.type = "lowpass";
    wetLp.frequency.value = 3400;
    wet.connect(conv).connect(wetLp).connect(output);

    // 1. Sharp supersonic crack transient
    const crack = ac.createBufferSource();
    crack.buffer = getWhiteNoise(ac);
    const hp = ac.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.setValueAtTime(2400, now);
    hp.frequency.exponentialRampToValueAtTime(520, now + 0.14);
    hp.Q.value = 0.7;
    const cg = ac.createGain();
    cg.gain.setValueAtTime(0.0001, now);
    cg.gain.linearRampToValueAtTime(0.95, now + 0.002);
    cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    crack.connect(hp).connect(cg);
    cg.connect(dry);
    cg.connect(wet);
    crack.start(now);
    crack.stop(now + 0.26);
    clean.add(() => crack.stop());

    // 2. Heavy chest punch / blast wave body
    const boom = ac.createOscillator();
    boom.type = "triangle";
    boom.frequency.setValueAtTime(210, now);
    boom.frequency.exponentialRampToValueAtTime(42, now + 0.21);
    const bg = ac.createGain();
    bg.gain.setValueAtTime(0.0001, now);
    bg.gain.linearRampToValueAtTime(0.82, now + 0.003);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    boom.connect(bg);
    bg.connect(dry);
    bg.connect(wet);
    boom.start(now);
    boom.stop(now + 0.32);
    clean.add(() => boom.stop());

    // 3. Secondary mechanical slide clack right after the blast
    const mechAt = now + 0.055;
    const mech = ac.createBufferSource();
    mech.buffer = getWhiteNoise(ac);
    const mbp = ac.createBiquadFilter();
    mbp.type = "bandpass";
    mbp.frequency.value = 3100;
    mbp.Q.value = 2.6;
    const mg = ac.createGain();
    mg.gain.setValueAtTime(0.24, mechAt);
    mg.gain.exponentialRampToValueAtTime(0.0001, mechAt + 0.06);
    mech.connect(mbp).connect(mg).connect(dry);
    mech.start(mechAt);
    mech.stop(mechAt + 0.08);
    clean.add(() => mech.stop());

    return { stop: clean.stop };
  });

  bus.define("earRingFade", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const dur = cueRemaining(ctx, 0.5);
    const now = ac.currentTime;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "sine";
    o.frequency.value = 4180;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.2, now + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.connect(g).connect(output);
    o.start(now);
    o.stop(now + dur + 0.05);
    return { stop: () => { try { o.stop(); } catch {} } };
  });

  bus.define("fabricSlice", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const n = ac.createBufferSource();
    n.buffer = getPinkNoise(ac);
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1400, now);
    bp.frequency.linearRampToValueAtTime(3200, now + 0.55);
    bp.Q.value = 1.6;
    const g = ac.createGain();
    envInOut(g.gain, now, 0.9, 0.34, 0.08, 0.28);
    n.connect(bp).connect(g).connect(output);
    n.start(now);
    n.stop(now + 0.95);
    return { stop: () => { try { n.stop(); } catch {} } };
  });

  bus.define("crumbDrop", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const rng = makeRng(909);
    const clean = makeCleanup();
    for (let i = 0; i < 6; i++) {
      const at = now + i * 0.09 + rng() * 0.06;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "sine";
      o.frequency.value = 2100 + rng() * 1600;
      g.gain.setValueAtTime(0.14, at);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.07);
      o.connect(g).connect(output);
      o.start(at);
      o.stop(at + 0.09);
      clean.add(() => o.stop());
    }
    return { stop: clean.stop };
  });

  // ---- Orbital void & suit internal mechanics ----
  bus.define("spaceVoidBed", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const dur = cueRemaining(ctx, 0.4);
    const now = ac.currentTime;
    const clean = makeCleanup();
    const g = ac.createGain();
    envInOut(g.gain, now, dur, 0.22, 1.4, 1.2);
    g.connect(output);

    const sub = ac.createOscillator();
    sub.type = "sine";
    sub.frequency.value = 46;
    const sg = ac.createGain();
    sg.gain.value = 0.48;
    sub.connect(sg).connect(g);
    sub.start(now);
    sub.stop(now + dur + 0.05);
    clean.add(() => sub.stop());

    const air = ac.createBufferSource();
    air.buffer = getPinkNoise(ac);
    air.loop = true;
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 140;
    const ag = ac.createGain();
    ag.gain.value = 0.22;
    air.connect(lp).connect(ag).connect(g);
    air.start(now);
    air.stop(now + dur + 0.05);
    clean.add(() => air.stop());
    return { stop: clean.stop };
  });

  bus.define("locatorBeep", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "sine";
    o.frequency.value = 1480;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    o.connect(g).connect(output);
    o.start(now);
    o.stop(now + 0.18);
    return { stop: () => { try { o.stop(); } catch {} } };
  });

  bus.define("suitWristClick", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const o = ac.createOscillator();
    const lp = ac.createBiquadFilter();
    const g = ac.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(420, now);
    o.frequency.exponentialRampToValueAtTime(110, now + 0.075);
    lp.type = "lowpass";
    lp.frequency.value = 520;
    g.gain.setValueAtTime(0.38, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
    o.connect(lp).connect(g).connect(output);
    o.start(now);
    o.stop(now + 0.12);
    return { stop: () => { try { o.stop(); } catch {} } };
  });

  bus.define("magnetSnapMuted", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    // Bone-conducted crisp dull magnet snap
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(320, now);
    o.frequency.exponentialRampToValueAtTime(74, now + 0.11);
    g.gain.setValueAtTime(0.54, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    o.connect(g).connect(output);
    o.start(now);
    o.stop(now + 0.19);
    clean.add(() => o.stop());

    const tck = ac.createOscillator();
    const tg = ac.createGain();
    tck.type = "square";
    tck.frequency.value = 260;
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 580;
    tg.gain.setValueAtTime(0.24, now + 0.01);
    tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    tck.connect(lp).connect(tg).connect(output);
    tck.start(now + 0.01);
    tck.stop(now + 0.08);
    clean.add(() => tck.stop());
    return { stop: clean.stop };
  });

  bus.define("suitMagSwap", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    [0, 0.34].forEach((off, idx) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(idx === 0 ? 180 : 280, now + off);
      o.frequency.exponentialRampToValueAtTime(64, now + off + 0.09);
      const lp = ac.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 460;
      g.gain.setValueAtTime(0.36, now + off);
      g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.12);
      o.connect(lp).connect(g).connect(output);
      o.start(now + off);
      o.stop(now + off + 0.15);
      clean.add(() => o.stop());
    });
    return { stop: clean.stop };
  });

  // ---- Subjective visor crack crystal shimmer & faint suit alarm ----
  bus.define("crystalFractureSubjective", (ctx): SoundHandle => {
    const { audioContext: ac, output } = ctx;
    const now = ac.currentTime;
    const clean = makeCleanup();
    // Subtle high frozen-glass harmonic bloom (not a literal airborne shatter!)
    [1318.5, 1975.5, 2489.0, 3135.9].forEach((f, idx) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now + idx * 0.06);
      o.frequency.exponentialRampToValueAtTime(f * 0.992, now + 3.4);
      g.gain.setValueAtTime(0.0001, now + idx * 0.06);
      g.gain.linearRampToValueAtTime(0.11 / (idx * 0.4 + 1), now + idx * 0.06 + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);
      o.connect(g).connect(output);
      o.start(now + idx * 0.06);
      o.stop(now + 3.6);
      clean.add(() => o.stop());
    });
    return { stop: clean.stop };
  });

  bus.define("suitAlarmMuted", (ctx): SoundHandle => {
    const { audioContext: ac, output, offset } = ctx;
    const dur = cueRemaining(ctx, 0.3);
    const now = ac.currentTime;
    const clean = makeCleanup();
    const period = 1.05;
    let t = now - (offset % period);
    while (t < now + dur) {
      if (t >= now - 0.05) {
        const o = ac.createOscillator();
        const lp = ac.createBiquadFilter();
        const g = ac.createGain();
        o.type = "sine";
        o.frequency.value = 690;
        lp.type = "lowpass";
        lp.frequency.value = 920;
        g.gain.setValueAtTime(0.0001, Math.max(now, t));
        g.gain.linearRampToValueAtTime(0.18, Math.max(now + 0.01, t + 0.03));
        g.gain.exponentialRampToValueAtTime(0.0001, Math.max(now + 0.05, t + 0.24));
        o.connect(lp).connect(g).connect(output);
        o.start(Math.max(now, t));
        o.stop(Math.max(now + 0.06, t + 0.28));
        clean.add(() => o.stop());
      }
      t += period;
    }
    return { stop: clean.stop };
  });

  // ---- Zhang's own thruster burn (low bone-conducted frame rumble) ----
  bus.define("thrusterSuitRumble", (ctx): SoundHandle => {
    const { audioContext: ac, output, offset } = ctx;
    const dur = cueRemaining(ctx, 0.4);
    const now = ac.currentTime;
    const clean = makeCleanup();
    const src = ac.createBufferSource();
    src.buffer = getPinkNoise(ac);
    src.loop = true;
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 155;
    const g = ac.createGain();
    envInOut(g.gain, now, dur, 0.44, 1.0, 2.2);
    src.connect(lp).connect(g).connect(output);
    src.start(now, offset % src.buffer.duration);
    src.stop(now + dur + 0.08);
    clean.add(() => src.stop());

    const hum = ac.createOscillator();
    hum.type = "sine";
    hum.frequency.value = 54;
    const hg = ac.createGain();
    envInOut(hg.gain, now, dur, 0.16, 1.0, 2.2);
    hum.connect(hg).connect(output);
    hum.start(now);
    hum.stop(now + dur + 0.08);
    clean.add(() => hum.stop());
    return { stop: clean.stop };
  });

  // ---- Minimalist Procedural Film Score Pads ----
  const registerPad = (
    name: string,
    freqs: number[],
    type: OscillatorType,
    lpFreq: number,
    fadeIn: number,
    fadeOut: number,
    detuneCents = 4,
  ): void => {
    bus.define(name, (ctx): SoundHandle => {
      const { audioContext: ac, output } = ctx;
      const dur = cueRemaining(ctx, 0.5);
      const now = ac.currentTime;
      const clean = makeCleanup();
      const master = ac.createGain();
      envInOut(master.gain, now, dur, 0.28 / Math.sqrt(freqs.length), fadeIn, fadeOut);
      const lp = ac.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = lpFreq;
      master.connect(lp).connect(output);

      for (const f of freqs) {
        const o1 = ac.createOscillator();
        const o2 = ac.createOscillator();
        o1.type = type;
        o2.type = type;
        o1.frequency.value = f;
        o2.frequency.value = f;
        o1.detune.value = -detuneCents;
        o2.detune.value = detuneCents;
        o1.connect(master);
        o2.connect(master);
        o1.start(now);
        o2.start(now);
        o1.stop(now + dur + 0.08);
        o2.stop(now + dur + 0.08);
        clean.add(() => o1.stop());
        clean.add(() => o2.stop());
      }
      return { stop: clean.stop };
    });
  };

  // Warm nostalgic D major / sus2 fifths for Beijing courtyard
  registerPad("scoreWarmPad", [146.83, 220.0, 293.66, 329.63], "triangle", 760, 2.8, 3.2, 3);
  // Sparse cool suspended harmony for orbital vastness
  registerPad("scoreVoidPad", [110.0, 164.81, 246.94, 329.63], "sine", 980, 3.4, 3.6, 2.5);
  // Tense minor-second low cello-like drone for the price & aiming
  registerPad("scoreTensionDrone", [73.42, 77.78, 146.83], "sawtooth", 340, 2.2, 1.8, 6);
  // Deep dread sub pulse during 10-second vacuum flight
  registerPad("scoreDreadSub", [41.2, 55.0, 82.41], "sawtooth", 165, 1.8, 2.2, 5);
  // Fragile high crystalline fifth chord as Zhang drifts into the starfield
  registerPad("scoreEndingGlass", [146.83, 220.0, 440.0, 659.25], "sine", 1800, 2.8, 3.6, 2);
}

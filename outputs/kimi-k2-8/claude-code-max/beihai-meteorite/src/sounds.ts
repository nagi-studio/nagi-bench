import type { WebAudioCueBus } from "@agentbench/cinematic-player";
import { mulberry32 } from "./util";

/**
 * Sound direction, synthesized end to end. Nothing here is sampled: every
 * cue is computed as raw PCM or built from live oscillator/noise nodes.
 *
 * Physics policy:
 * - Interiors get full bodies and reflections (the cellar shot is huge).
 * - Space is silent. What we hear up there is inside Zhang's suit: breath,
 *   fan hum, conduction thumps, the comm channel, and his own pulse.
 * - The station's airlock "sound" arrives over the hot radio channel, which
 *   is why it is band-limited and slightly distorted.
 */

const SR = 44100;

/* ------------------------------------------------------------------ */
/* Offline DSP kit                                                      */
/* ------------------------------------------------------------------ */

const bufferCache = new Map<string, Float32Array>();

function cached(key: string, make: () => Float32Array): Float32Array {
  let b = bufferCache.get(key);
  if (!b) {
    b = make();
    bufferCache.set(key, b);
  }
  return b;
}

function render(seconds: number, fn: (t: number, i: number) => number): Float32Array {
  const n = Math.ceil(seconds * SR);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = fn(i / SR, i);
  return out;
}

/** One-pole low-pass applied in place. */
function lowpass(data: Float32Array, cutoff: number): Float32Array {
  const a = Math.exp((-2 * Math.PI * cutoff) / SR);
  let y = 0;
  for (let i = 0; i < data.length; i++) {
    y = data[i]! * (1 - a) + y * a;
    data[i] = y;
  }
  return data;
}

function highpass(data: Float32Array, cutoff: number): Float32Array {
  const a = Math.exp((-2 * Math.PI * cutoff) / SR);
  let prevIn = 0, prevOut = 0;
  for (let i = 0; i < data.length; i++) {
    const x = data[i]!;
    prevOut = a * (prevOut + x - prevIn);
    prevIn = x;
    data[i] = prevOut;
  }
  return data;
}

/** Naive band-pass: LP then HP. */
function bandpass(data: Float32Array, low: number, high: number): Float32Array {
  lowpass(data, high);
  highpass(data, low);
  return data;
}

function normalize(data: Float32Array, peak: number): Float32Array {
  let max = 0;
  for (let i = 0; i < data.length; i++) max = Math.max(max, Math.abs(data[i]!));
  if (max > 0) {
    const k = peak / max;
    for (let i = 0; i < data.length; i++) data[i] = data[i]! * k;
  }
  return data;
}

/** Crossfade the tail into the head so a loop has no seam. */
function seamlessLoop(data: Float32Array, fadeSec = 0.05): Float32Array {
  const n = Math.floor(fadeSec * SR);
  for (let i = 0; i < n; i++) {
    const k = i / n;
    data[i] = data[i]! * k + data[data.length - n + i]! * (1 - k);
  }
  return data.subarray(0, data.length - n) as Float32Array;
}

function envAD(t: number, a: number, d: number): number {
  if (t < 0) return 0;
  if (t < a) return t / a;
  return Math.exp(-(t - a) / d);
}

/* ------------------------------------------------------------------ */
/* Buffer recipes                                                       */
/* ------------------------------------------------------------------ */

function noise(seed: number): (t: number, i: number) => number {
  const rng = mulberry32(seed);
  const table = new Float32Array(1 << 16);
  for (let i = 0; i < table.length; i++) table[i] = rng() * 2 - 1;
  return (_t, i) => table[i & 65535]!;
}

function gunshotRoomBuffer(): Float32Array {
  // One deafening pistol shot in a small concrete cellar, reflections baked.
  const n = noise(777);
  const base = render(2.8, (t, i) => {
    let s = 0;
    // Crack: broadband burst.
    s += n(t, i) * envAD(t, 0.0008, 0.035) * 1.1;
    // Body boom.
    s += Math.sin(2 * Math.PI * (58 - t * 30) * t) * envAD(t, 0.001, 0.16) * 0.9;
    // Early reflections off concrete: dense, fast, dirty.
    const taps: [number, number][] = [[0.052, 0.5], [0.104, 0.36], [0.167, 0.26], [0.243, 0.18], [0.34, 0.12], [0.47, 0.08]];
    for (const [dt, g] of taps) {
      const tt = t - dt;
      if (tt > 0) s += n(tt, i) * envAD(tt, 0.001, 0.03) * g;
    }
    // Room tail.
    s += n(t, i + 9999) * envAD(t, 0.02, 0.4) * 0.16;
    return s;
  });
  lowpass(base, 5200);
  // Post-shot ear ring, quiet and subjective.
  for (let i = 0; i < base.length; i++) {
    const t = i / SR;
    if (t > 0.35) base[i] = base[i]! + Math.sin(2 * Math.PI * 3800 * t) * envAD(t - 0.35, 0.1, 1.1) * 0.018;
  }
  return normalize(base, 0.96);
}

function vacShotBuffer(): Float32Array {
  // A shot conducted through the suit: a heavy muffled thump, no crack.
  const n = noise(555);
  const base = render(0.36, (t, i) => {
    let s = 0;
    s += Math.sin(2 * Math.PI * 52 * t) * envAD(t, 0.001, 0.05) * 1.0;
    s += Math.sin(2 * Math.PI * 38 * t) * envAD(t, 0.002, 0.09) * 0.6;
    s += n(t, i) * envAD(t, 0.0008, 0.02) * 0.5;
    return s;
  });
  lowpass(base, 240);
  return normalize(base, 0.62);
}

function heartbeatBuffer(): Float32Array {
  const one = (t0: number, f: number, d: number) => (t: number) =>
    t > t0 ? Math.sin(2 * Math.PI * f * (t - t0)) * envAD(t - t0, 0.004, d) : 0;
  const lub = one(0.02, 52, 0.05);
  const dub = one(0.34, 44, 0.045);
  return seamlessLoop(render(1.0, (t) => lub(t) * 0.9 + dub(t) * 0.6), 0.02);
}

function breathBuffer(): Float32Array {
  const n = noise(313);
  const raw = render(4.4, (t, i) => {
    // Inhale 0.1-1.7 s, hold, exhale 2.3-4.0 s.
    let amp = 0;
    if (t > 0.1 && t < 1.7) amp = Math.sin(((t - 0.1) / 1.6) * Math.PI) * 0.75;
    else if (t > 2.3 && t < 4.0) amp = Math.sin(((t - 2.3) / 1.7) * Math.PI);
    return n(t, i) * amp;
  });
  bandpass(raw, 350, 1400);
  return normalize(seamlessLoop(raw, 0.15), 0.32);
}

function suitHumBuffer(): Float32Array {
  const n = noise(414);
  const raw = render(4.0, (t, i) => {
    const fan = n(t, i) * 0.25;
    const hum = Math.sin(2 * Math.PI * 187.5 * t) * 0.32 + Math.sin(2 * Math.PI * 375 * t) * 0.1;
    const lfo = 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.25 * t);
    return (fan + hum) * lfo;
  });
  lowpass(raw, 700);
  return normalize(seamlessLoop(raw, 0.1), 0.2);
}

function droneBuffer(kind: "open" | "space" | "end"): Float32Array {
  // Frequencies are quantized to 1/8 Hz so 8-second loops stay seamless.
  const partials: [number, number][] =
    kind === "open"
      ? [[110, 0.5], [110.75, 0.4], [164.75, 0.22], [220.5, 0.08]]
      : kind === "space"
        ? [[55, 0.6], [55.375, 0.5], [82.5, 0.28], [110.25, 0.1]]
        : [[65.5, 0.5], [98.25, 0.4], [131, 0.3], [196.25, 0.12]];
  const swellHz = kind === "end" ? 0.125 : 0.0625;
  const raw = render(8, (t) => {
    let s = 0;
    for (const [f, g] of partials) s += Math.sin(2 * Math.PI * f * t) * g;
    const swell = 0.7 + 0.3 * Math.sin(2 * Math.PI * swellHz * t - Math.PI / 2);
    return s * swell * 0.24;
  });
  lowpass(raw, kind === "space" ? 300 : 900);
  return seamlessLoop(raw, 0.4);
}

function radioChatterBuffer(): Float32Array {
  // Wordless comm static: bursts and clicks, never speech-shaped.
  const rng = mulberry32(2024);
  const n = noise(2024);
  const bursts: [number, number, number][] = [];
  let t = 0.3;
  while (t < 5.4) {
    bursts.push([t, 0.06 + rng() * 0.3, 0.3 + rng() * 0.7]);
    t += 0.25 + rng() * 1.1;
  }
  const raw = render(6, (t, i) => {
    let s = 0;
    for (const [t0, dur, g] of bursts) {
      const tt = t - t0;
      if (tt > 0 && tt < dur) s += n(t, i) * g * Math.min(1, tt / 0.01) * Math.min(1, (dur - tt) / 0.03);
    }
    return s;
  });
  bandpass(raw, 700, 2800);
  return normalize(seamlessLoop(raw, 0.05), 0.16);
}

function radioPanicBuffer(): Float32Array {
  const rng = mulberry32(3131);
  const n = noise(3131);
  const bursts: [number, number, number][] = [];
  let t = 0.1;
  while (t < 12.4) {
    bursts.push([t, 0.05 + rng() * 0.22, 0.4 + rng() * 0.6]);
    t += 0.12 + rng() * 0.5;
  }
  const raw = render(13, (t, i) => {
    let s = 0;
    for (const [t0, dur, g] of bursts) {
      const tt = t - t0;
      if (tt > 0 && tt < dur) s += n(t, i) * g * Math.min(1, tt / 0.008) * Math.min(1, (dur - tt) / 0.02);
    }
    return s;
  });
  bandpass(raw, 800, 3000);
  return normalize(raw, 0.2);
}

function hutongBuffer(): Float32Array {
  const n = noise(616);
  const raw = render(6, (t, i) => {
    let s = 0;
    // Wind through the alley.
    const windLfo = 0.6 + 0.4 * Math.sin(2 * Math.PI * (1 / 6) * t + 1.3);
    s += n(t, i) * 0.5 * windLfo;
    // Distant city hum.
    s += Math.sin(2 * Math.PI * 49.875 * t) * 0.06;
    // A bicycle bell, twice, far away.
    for (const bt of [1.7, 4.5]) {
      for (let k = 0; k < 5; k++) {
        const tt = t - bt - k * 0.07;
        if (tt > 0) {
          s += (Math.sin(2 * Math.PI * 2640 * tt) + Math.sin(2 * Math.PI * 3187.5 * tt) * 0.6)
            * envAD(tt, 0.002, 0.05) * 0.06;
        }
      }
    }
    return s;
  });
  lowpass(raw, 900);
  // Keep the bell bright: add it back unfiltered is overkill; the LP at 900
  // would kill 2.6 kHz — rebuild bell on top.
  for (let i = 0; i < raw.length; i++) {
    const t = i / SR;
    for (const bt of [1.7, 4.5]) {
      for (let k = 0; k < 5; k++) {
        const tt = t - bt - k * 0.07;
        if (tt > 0) {
          raw[i] = raw[i]! + (Math.sin(2 * Math.PI * 2640 * tt) + Math.sin(2 * Math.PI * 3187.5 * tt) * 0.6)
            * envAD(tt, 0.002, 0.045) * 0.045;
        }
      }
    }
  }
  return normalize(seamlessLoop(raw, 0.2), 0.24);
}

function roomToneBuffer(): Float32Array {
  const n = noise(717);
  const raw = render(6, (t, i) => {
    let s = n(t, i) * 0.35;
    // Clock ticks, alternating.
    for (let k = 0; k < 6; k++) {
      const tt = t - k;
      if (tt > 0 && tt < 0.03) {
        const f = k % 2 ? 1500 : 1900;
        s += Math.sin(2 * Math.PI * f * tt) * envAD(tt, 0.001, 0.008) * 0.12;
      }
    }
    // Old wood settling.
    for (const ct of [2.35, 5.1]) {
      const tt = t - ct;
      if (tt > 0 && tt < 0.3) s += Math.sin(2 * Math.PI * (240 - tt * 300) * tt) * envAD(tt, 0.01, 0.05) * 0.08;
    }
    return s;
  });
  lowpass(raw, 2400);
  return normalize(seamlessLoop(raw, 0.15), 0.14);
}

function shopToneBuffer(): Float32Array {
  const n = noise(818);
  const raw = render(6, (t, i) => {
    let s = n(t, i) * 0.3;
    s += Math.sin(2 * Math.PI * 100 * t) * 0.1 + Math.sin(2 * Math.PI * 200 * t) * 0.04;
    for (const ct of [1.4, 4.8]) {
      const tt = t - ct;
      if (tt > 0) s += Math.sin(2 * Math.PI * 512 * tt) * envAD(tt, 0.002, 0.2) * 0.05;
    }
    return s;
  });
  lowpass(raw, 500);
  return normalize(seamlessLoop(raw, 0.15), 0.16);
}

function basementToneBuffer(): Float32Array {
  const n = noise(919);
  const raw = render(6, (t, i) => {
    let s = n(t, i) * 0.22;
    s += Math.sin(2 * Math.PI * 50 * t) * 0.08; // mains hum
    // Water drip every ~2.7 s.
    for (const dt of [0.9, 3.6]) {
      const tt = t - dt;
      if (tt > 0 && tt < 0.2) s += Math.sin(2 * Math.PI * (900 + tt * 2200) * tt) * envAD(tt, 0.002, 0.03) * 0.1;
    }
    return s;
  });
  lowpass(raw, 800);
  return normalize(seamlessLoop(raw, 0.15), 0.15);
}

function cncCutBuffer(): Float32Array {
  const n = noise(121);
  const raw = render(11.8, (t, i) => {
    let s = 0;
    // Spindle spin-up / steady / spin-down.
    let rpm = 0;
    if (t < 1.2) rpm = t / 1.2;
    else if (t < 9.6) rpm = 1;
    else rpm = Math.max(0, 1 - (t - 9.6) / 2);
    const f = 60 + rpm * 180;
    s += Math.sin(2 * Math.PI * f * t) * 0.3 * rpm;
    s += Math.sin(2 * Math.PI * f * 2.01 * t) * 0.12 * rpm;
    // Cutting screech while engaged (1.4-9.4 s), with slow passes.
    if (t > 1.4 && t < 9.4) {
      const pass = Math.sin(2 * Math.PI * 0.35 * t);
      const engage = Math.max(0, Math.sin(2 * Math.PI * 0.35 * t)) ** 0.6;
      const screechF = 2100 + pass * 500;
      s += (Math.sin(2 * Math.PI * screechF * t) + Math.sin(2 * Math.PI * screechF * 1.51 * t) * 0.5)
        * 0.12 * engage * (0.7 + 0.3 * n(t, i));
      s += n(t, i) * 0.2 * engage;
    }
    // Coolant hiss.
    if (t > 1.4 && t < 9.4) s += highpassSample(n(t, i + 5000), 0.94) * 0.05;
    return s;
  });
  lowpass(raw, 6000);
  return normalize(raw, 0.4);
}

let hpState = 0;
function highpassSample(x: number, a: number): number {
  const y = a * (hpState + x);
  hpState = y - x;
  return y;
}

function footstepsBuffer(): Float32Array {
  const n = noise(232);
  const steps = [0.15, 1.05, 1.95, 2.85, 3.75, 4.65];
  const raw = render(5.4, (t, i) => {
    let s = 0;
    for (const st of steps) {
      const tt = t - st;
      if (tt > 0) {
        s += Math.sin(2 * Math.PI * 68 * tt) * envAD(tt, 0.002, 0.04) * 0.8; // heel
        s += n(t, i) * envAD(tt, 0.001, 0.05) * 0.5; // gravel crunch
      }
    }
    return s;
  });
  lowpass(raw, 1800);
  return normalize(raw, 0.5);
}

function doorCreakBuffer(): Float32Array {
  const rng = mulberry32(343);
  const raw = render(2.2, (t) => {
    let s = 0;
    // Stick-slip creak: irregular pulses over a low groan.
    if (t > 0.15 && t < 1.7) {
      const k = (t - 0.15) / 1.55;
      const pulseRate = 26 - k * 14;
      const phase = (t * pulseRate) % 1;
      if (phase < 0.12) {
        s += Math.sin(2 * Math.PI * (320 + rng() * 0) * t) * (1 - phase / 0.12) * 0.5;
      }
      s += Math.sin(2 * Math.PI * (84 - k * 18) * t) * 0.16;
    }
    // Latch at the end.
    const lt = t - 1.85;
    if (lt > 0) s += Math.sin(2 * Math.PI * 900 * lt) * envAD(lt, 0.001, 0.02) * 0.4;
    return s;
  });
  bandpass(raw, 120, 2400);
  return normalize(raw, 0.42);
}

function teaPourBuffer(): Float32Array {
  const n = noise(454);
  const raw = render(1.8, (t, i) => {
    let s = 0;
    if (t > 0.1 && t < 1.4) {
      const k = (t - 0.1) / 1.3;
      const amp = Math.sin(Math.min(1, k * 1.15) * Math.PI) * 0.8;
      s += n(t, i) * amp;
    }
    for (const pt of [1.42, 1.52, 1.62]) {
      const tt = t - pt;
      if (tt > 0) s += Math.sin(2 * Math.PI * 2400 * tt) * envAD(tt, 0.001, 0.02) * 0.15;
    }
    return s;
  });
  bandpass(raw, 500, 2400);
  return normalize(raw, 0.4);
}

function simpleKnock(seed: number, bodyF: number, knockF: number, peak: number): Float32Array {
  const n = noise(seed);
  const raw = render(0.5, (t, i) => {
    let s = Math.sin(2 * Math.PI * bodyF * t) * envAD(t, 0.001, 0.06) * 0.9;
    s += Math.sin(2 * Math.PI * knockF * t) * envAD(t, 0.0008, 0.03) * 0.5;
    s += n(t, i) * envAD(t, 0.0006, 0.012) * 0.4;
    return s;
  });
  lowpass(raw, 3000);
  return normalize(raw, peak);
}

function metalClick(seed: number, f1: number, f2: number, dur: number, peak: number, lp = 8000): Float32Array {
  const n = noise(seed);
  const raw = render(dur, (t, i) => {
    let s = Math.sin(2 * Math.PI * f1 * t) * envAD(t, 0.0006, dur * 0.18) * 0.7;
    s += Math.sin(2 * Math.PI * f2 * t) * envAD(t, 0.0006, dur * 0.1) * 0.4;
    s += n(t, i) * envAD(t, 0.0004, 0.006) * 0.5;
    return s;
  });
  lowpass(raw, lp);
  return normalize(raw, peak);
}

function slideRackBuffer(): Float32Array {
  const n = noise(565);
  const raw = render(0.9, (t, i) => {
    let s = 0;
    if (t > 0.05 && t < 0.32) s += n(t, i) * Math.sin(((t - 0.05) / 0.27) * Math.PI) * 0.5; // slide back
    const c1 = t - 0.34;
    if (c1 > 0) s += Math.sin(2 * Math.PI * 1700 * c1) * envAD(c1, 0.0006, 0.02) * 0.6;
    if (t > 0.42 && t < 0.62) s += n(t, i + 3000) * Math.sin(((t - 0.42) / 0.2) * Math.PI) * 0.4; // release
    const c2 = t - 0.64;
    if (c2 > 0) {
      s += Math.sin(2 * Math.PI * 1150 * c2) * envAD(c2, 0.0006, 0.03) * 0.8; // battery close
      s += Math.sin(2 * Math.PI * 210 * c2) * envAD(c2, 0.001, 0.04) * 0.5;
    }
    return s;
  });
  lowpass(raw, 6500);
  return normalize(raw, 0.55);
}

function squelchBuffer(): Float32Array {
  const n = noise(676);
  const raw = render(0.5, (t, i) => {
    let s = 0;
    if (t < 0.02) s += n(t, i) * 0.6;
    if (t > 0.04 && t < 0.24) s += n(t, i + 500) * 0.5 * (0.6 + 0.4 * Math.sin(2 * Math.PI * 37 * t));
    const bt = t - 0.28;
    if (bt > 0 && bt < 0.09) s += Math.sin(2 * Math.PI * 950 * bt) * 0.35;
    const ct = t - 0.4;
    if (ct > 0) s += n(t, i + 900) * envAD(ct, 0.001, 0.01) * 0.5;
    return s;
  });
  bandpass(raw, 500, 3200);
  return normalize(raw, 0.4);
}

function thrusterBuffer(): Float32Array {
  // Subjective: felt through the suit, not heard through vacuum.
  const n = noise(787);
  const raw = render(6.5, (t, i) => {
    let amp = 0;
    if (t < 0.8) amp = t / 0.8;
    else if (t < 4.6) amp = 1;
    else amp = Math.max(0, 1 - (t - 4.6) / 1.9);
    const pulse = 0.75 + 0.25 * Math.sin(2 * Math.PI * 9 * t);
    return (n(t, i) * 0.5 + Math.sin(2 * Math.PI * 58 * t) * 0.4) * amp * pulse;
  });
  lowpass(raw, 260);
  return normalize(raw, 0.5);
}

function airlockBuffer(): Float32Array {
  // Heard over the open comm channel: band-limited, compressed, slightly dirty.
  const n = noise(898);
  const raw = render(2.4, (t, i) => {
    let s = 0;
    if (t < 0.08) s += n(t, i) * envAD(t, 0.001, 0.02) * 0.8; // clunk open
    if (t > 0.2 && t < 1.2) {
      const k = (t - 0.2);
      s += Math.sin(2 * Math.PI * (380 + k * 300) * t) * 0.25; // servo
      s += n(t, i) * 0.2;
    }
    if (t > 1.2 && t < 1.9) s += n(t, i + 700) * 0.4 * Math.sin(((t - 1.2) / 0.7) * Math.PI); // pneumatic
    const ft = t - 2.0;
    if (ft > 0) s += Math.sin(2 * Math.PI * 160 * ft) * envAD(ft, 0.002, 0.05) * 0.7; // seal
    return s;
  });
  bandpass(raw, 500, 2800);
  // Soft clip for radio dirt.
  for (let i = 0; i < raw.length; i++) raw[i] = Math.tanh(raw[i]! * 1.8) * 0.5;
  return normalize(raw, 0.4);
}

function brushBuffer(): Float32Array {
  const n = noise(909);
  const raw = render(2.0, (t, i) => {
    let s = 0;
    for (const bt of [0.1, 0.5, 0.9, 1.3, 1.65]) {
      const tt = t - bt;
      if (tt > 0 && tt < 0.28) s += n(t, i) * Math.sin((tt / 0.28) * Math.PI) * 0.5;
    }
    return s;
  });
  highpass(raw, 1500);
  return normalize(raw, 0.3);
}

function wrapBuffer(): Float32Array {
  const n = noise(111);
  const raw = render(4.0, (t, i) => {
    let s = 0;
    for (const [wt, dur] of [[0.1, 0.7], [1.0, 0.9], [2.1, 0.6], [2.9, 0.8]] as [number, number][]) {
      const tt = t - wt;
      if (tt > 0 && tt < dur) s += n(t, i) * Math.sin((tt / dur) * Math.PI) * 0.45;
    }
    return s;
  });
  bandpass(raw, 300, 1800);
  return normalize(raw, 0.32);
}

/* ------------------------------------------------------------------ */
/* Registration                                                         */
/* ------------------------------------------------------------------ */

type AC = AudioContext;

function playBuffer(ac: AC, output: GainNode, data: Float32Array, offset: number, loop: boolean, fadeOutAt: number): { stop: () => void } {
  const buf = ac.createBuffer(1, data.length, SR);
  buf.getChannelData(0).set(data);
  const src = ac.createBufferSource();
  src.buffer = buf;
  src.loop = loop;
  const g = ac.createGain();
  const now = ac.currentTime;
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(1, now + (loop ? 0.4 : 0.01));
  if (fadeOutAt > 0) {
    g.gain.setValueAtTime(1, now + Math.max(0.05, fadeOutAt - 0.45));
    g.gain.linearRampToValueAtTime(0, now + Math.max(0.1, fadeOutAt));
  }
  src.connect(g).connect(output);
  const startOffset = loop ? offset % (data.length / SR) : Math.min(offset, data.length / SR - 0.01);
  src.start(now, Math.max(0, startOffset));
  return {
    stop: () => {
      try { src.stop(); } catch { /* already stopped */ }
    },
  };
}

export function defineSounds<C>(audio: WebAudioCueBus<C>): void {
  const def = (name: string, key: string, make: () => Float32Array, loop = false) => {
    audio.define(name, ({ audioContext, output, cue, offset }) => {
      const data = cached(key, make);
      const dur = cue.end - cue.start;
      const remaining = dur - offset;
      if (!loop && remaining <= 0.02) return;
      return playBuffer(audioContext, output, data, offset, loop, loop ? remaining : -1);
    });
  };

  // Music / drones.
  def("droneOpen", "droneOpen", () => droneBuffer("open"), true);
  def("droneSpace", "droneSpace", () => droneBuffer("space"), true);
  def("droneEnd", "droneEnd", () => droneBuffer("end"), true);
  // Interiors.
  def("hutongEvening", "hutong", hutongBuffer, true);
  def("roomToneOld", "roomTone", roomToneBuffer, true);
  def("shopTone", "shopTone", shopToneBuffer, true);
  def("basementTone", "basementTone", basementToneBuffer, true);
  def("footstepsGravel", "footsteps", footstepsBuffer);
  def("doorCreak", "doorCreak", doorCreakBuffer);
  def("teaPour", "teaPour", teaPourBuffer);
  def("cupSet", "cupSet", () => simpleKnock(313, 320, 2500, 0.3));
  def("cabinetSlide", "cabinet", () => {
    const n = noise(414);
    const raw = render(1.1, (t, i) => {
      let s = 0;
      if (t > 0.05 && t < 0.75) s += n(t, i) * Math.sin(((t - 0.05) / 0.7) * Math.PI) * 0.5;
      const rt = t - 0.8;
      if (rt > 0) s += Math.sin(2 * Math.PI * 2600 * rt) * envAD(rt, 0.002, 0.12) * 0.12;
      return s;
    });
    lowpass(raw, 3200);
    return normalize(raw, 0.35);
  });
  def("stonePlace", "stonePlace", () => simpleKnock(515, 92, 420, 0.5));
  def("phoneTap", "phoneTap", () => metalClick(616, 1900, 2600, 0.3, 0.25));
  def("clothWrap", "clothWrap", wrapBuffer);
  def("cncCut", "cncCut", cncCutBuffer);
  def("chipBrush", "chipBrush", brushBuffer);
  def("bulletPull", "bulletPull", () => {
    const n = noise(717);
    const raw = render(0.65, (t, i) => {
      let s = 0;
      if (t > 0.05 && t < 0.3) s += Math.sin(2 * Math.PI * (1100 + t * 600) * t) * Math.sin(((t - 0.05) / 0.25) * Math.PI) * 0.2;
      const pt = t - 0.34;
      if (pt > 0) {
        s += Math.sin(2 * Math.PI * 210 * pt) * envAD(pt, 0.001, 0.03) * 0.8;
        s += n(t, i) * envAD(pt, 0.0008, 0.01) * 0.4;
      }
      return s;
    });
    lowpass(raw, 4000);
    return normalize(raw, 0.45);
  });
  def("glueDot", "glueDot", () => {
    const n = noise(818);
    const raw = render(0.4, (t, i) => {
      let s = 0;
      if (t > 0.04 && t < 0.3) {
        const k = (t - 0.04) / 0.26;
        s += n(t, i) * Math.sin(k * Math.PI) * 0.5;
      }
      return s;
    });
    lowpass(raw, 500);
    return normalize(raw, 0.4);
  });
  def("magLoad", "magLoad", () => {
    const a = metalClick(919, 1500, 700, 0.28, 0.5);
    const b = metalClick(920, 900, 420, 0.4, 0.6);
    const out = new Float32Array(Math.ceil(0.75 * SR));
    out.set(a, 0);
    for (let i = 0; i < b.length; i++) out[i + Math.floor(0.32 * SR)] = (out[i + Math.floor(0.32 * SR)] ?? 0) + b[i]!;
    return normalize(out, 0.6);
  });
  def("slideRack", "slideRack", slideRackBuffer);
  def("gunshotRoom", "gunshotRoom", gunshotRoomBuffer);
  // Suit / space.
  def("suitBreath", "breath", breathBuffer, true);
  def("suitHum", "suitHum", suitHumBuffer, true);
  def("suitClick", "suitClick", () => metalClick(121, 700, 300, 0.25, 0.5, 1200));
  def("airlockCycle", "airlock", airlockBuffer);
  def("radioSquelch", "squelch", squelchBuffer);
  def("radioChatter", "chatter", radioChatterBuffer, true);
  def("radioPanic", "panic", radioPanicBuffer);
  def("gloveOff", "gloveOff", () => {
    const n = noise(131);
    const raw = render(1.2, (t, i) => {
      let s = 0;
      for (const [wt, dur] of [[0.05, 0.4], [0.55, 0.5]] as [number, number][]) {
        const tt = t - wt;
        if (tt > 0 && tt < dur) s += n(t, i) * Math.sin((tt / dur) * Math.PI) * 0.5;
      }
      return s;
    });
    bandpass(raw, 250, 900);
    return normalize(raw, 0.4);
  });
  def("magnetClunk", "magnet", () => {
    const n = noise(141);
    const raw = render(0.45, (t, i) => {
      let s = Math.sin(2 * Math.PI * 185 * t) * envAD(t, 0.001, 0.05) * 0.9;
      s += Math.sin(2 * Math.PI * 720 * t) * envAD(t, 0.0008, 0.02) * 0.4;
      s += n(t, i) * envAD(t, 0.0005, 0.008) * 0.5;
      return s;
    });
    lowpass(raw, 1600);
    return normalize(raw, 0.55);
  });
  def("magLoadSuit", "magSuit", () => {
    const a = metalClick(151, 800, 350, 0.25, 0.5, 1400);
    const b = metalClick(152, 500, 240, 0.35, 0.6, 1000);
    const out = new Float32Array(Math.ceil(0.7 * SR));
    out.set(a, 0);
    for (let i = 0; i < b.length; i++) out[i + Math.floor(0.3 * SR)] = (out[i + Math.floor(0.3 * SR)] ?? 0) + b[i]!;
    return normalize(out, 0.55);
  });
  def("heartbeat", "heartbeat", heartbeatBuffer, true);
  def("vacShot", "vacShot", vacShotBuffer);
  def("thrusterLong", "thruster", thrusterBuffer);
}

/** Pre-compute every PCM buffer so first playback never hitches. */
export function prewarmSounds(): void {
  const recipes: [string, () => Float32Array][] = [
    ["droneOpen", () => droneBuffer("open")],
    ["droneSpace", () => droneBuffer("space")],
    ["droneEnd", () => droneBuffer("end")],
    ["hutong", hutongBuffer],
    ["roomTone", roomToneBuffer],
    ["shopTone", shopToneBuffer],
    ["basementTone", basementToneBuffer],
    ["footsteps", footstepsBuffer],
    ["doorCreak", doorCreakBuffer],
    ["teaPour", teaPourBuffer],
    ["clothWrap", wrapBuffer],
    ["cncCut", cncCutBuffer],
    ["gunshotRoom", gunshotRoomBuffer],
    ["breath", breathBuffer],
    ["suitHum", suitHumBuffer],
    ["chatter", radioChatterBuffer],
    ["panic", radioPanicBuffer],
    ["squelch", squelchBuffer],
    ["vacShot", vacShotBuffer],
    ["heartbeat", heartbeatBuffer],
    ["thruster", thrusterBuffer],
    ["airlock", airlockBuffer],
  ];
  for (const [key, make] of recipes) cached(key, make);
}

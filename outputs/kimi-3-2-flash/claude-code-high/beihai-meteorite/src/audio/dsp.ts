/**
 * Procedural DSP helpers for Web Audio synthesis.
 * Everything here computes samples or node graphs in code at runtime;
 * no audio files, samples, or recordings exist anywhere.
 */

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

/** Crossfade loop boundary using extra generated tail samples into slot 0..n. */
export function crossfadeLoop(
  raw: Float32Array,
  out: Float32Array,
  sr: number,
  fadeSec = 0.08,
): void {
  const n = Math.min(out.length >> 2, Math.floor(sr * fadeSec));
  const len = out.length;
  out.set(raw.subarray(0, len));
  if (n <= 0 || len + n > raw.length) return;
  for (let i = 0; i < n; i++) {
    const k = i / n;
    out[i] = raw[i] * k + raw[len + i] * (1 - k);
  }
}

const bufferCache = new WeakMap<AudioContext, Map<string, AudioBuffer>>();

function getCacheMap(ac: AudioContext): Map<string, AudioBuffer> {
  let m = bufferCache.get(ac);
  if (!m) {
    m = new Map();
    bufferCache.set(ac, m);
  }
  return m;
}

export function getBuffer(
  ac: AudioContext,
  key: string,
  seconds: number,
  render: (left: Float32Array, right: Float32Array, sr: number) => void,
): AudioBuffer {
  const map = getCacheMap(ac);
  const fullKey = `${key}@${Math.round(seconds * 1000)}@${ac.sampleRate}`;
  const hit = map.get(fullKey);
  if (hit) return hit;
  const sr = ac.sampleRate;
  const len = Math.max(64, Math.floor(seconds * sr));
  const buf = ac.createBuffer(2, len, sr);
  const left = new Float32Array(len);
  const right = new Float32Array(len);
  render(left, right, sr);
  // Gentle saturation ceiling at 0.96 to prevent harsh digital clipping on overlapping transients
  for (const ch of [left, right]) {
    for (let i = 0; i < ch.length; i++) {
      const x = ch[i];
      const ax = Math.abs(x);
      if (ax > 0.85) {
        const sgn = x < 0 ? -1 : 1;
        ch[i] = sgn * (0.85 + 0.11 * Math.tanh((ax - 0.85) / 0.15));
      }
    }
  }
  buf.copyToChannel(left, 0);
  buf.copyToChannel(right, 1);
  map.set(fullKey, buf);
  return buf;
}

/** One-pole lowpass in-place. */
export function lowpass(arr: Float32Array, sr: number, cutoff: number): void {
  const rc = 1 / (2 * Math.PI * Math.max(10, cutoff));
  const dt = 1 / sr;
  const alpha = dt / (rc + dt);
  let y = 0;
  for (let i = 0; i < arr.length; i++) {
    y += alpha * (arr[i] - y);
    arr[i] = y;
  }
}

/** One-pole highpass in-place. */
export function highpass(arr: Float32Array, sr: number, cutoff: number): void {
  const rc = 1 / (2 * Math.PI * Math.max(10, cutoff));
  const dt = 1 / sr;
  const alpha = rc / (rc + dt);
  let y = 0;
  let prevX = 0;
  for (let i = 0; i < arr.length; i++) {
    const x = arr[i];
    y = alpha * (y + x - prevX);
    prevX = x;
    arr[i] = y;
  }
}

/** Chamberlin state-variable bandpass into a new array. */
export function bandpassCopy(src: Float32Array, sr: number, cutoff: number, q = 1.2): Float32Array {
  const f = 2 * Math.sin(Math.PI * clamp(cutoff, 20, sr * 0.45) / sr);
  const damp = 1 / q;
  let low = 0;
  let band = 0;
  const out = new Float32Array(src.length);
  for (let i = 0; i < src.length; i++) {
    const high = src[i] - low - damp * band;
    band += f * high;
    low += f * band;
    out[i] = band;
  }
  return out;
}

/** Add a damped sine mode (mono convenience wrapper). */
export function addMode(
  out: Float32Array,
  sr: number,
  freq: number,
  startSec: number,
  durSec: number,
  amp: number,
  attackSec = 0.002,
  freqEnd?: number,
): void {
  addStereoMode(out, new Float32Array(0), sr, freq, startSec, durSec, amp, attackSec, freqEnd, -1);
}

export function addStereoMode(
  L: Float32Array,
  R: Float32Array,
  sr: number,
  freq: number,
  startSec: number,
  durSec: number,
  amp: number,
  attackSec = 0.002,
  freqEnd?: number,
  pan = 0, // -1 left .. +1 right
): void {
  const hasR = R.length === L.length;
  const gl = hasR ? Math.cos(((pan + 1) * Math.PI) / 4) : 1;
  const gr = hasR ? Math.sin(((pan + 1) * Math.PI) / 4) : 0;
  const i0 = Math.max(0, Math.floor(startSec * sr));
  const i1 = Math.min(L.length, Math.floor((startSec + durSec) * sr));
  const span = Math.max(1, i1 - i0);
  let phase = 0;
  for (let i = i0; i < i1; i++) {
    const t = (i - i0) / sr;
    const k = (i - i0) / span;
    const f = freqEnd === undefined ? freq : freq + (freqEnd - freq) * k;
    phase += (2 * Math.PI * f) / sr;
    const env = Math.min(1, t / Math.max(0.0005, attackSec)) * Math.exp(-3.8 * k);
    const s = Math.sin(phase) * amp * env;
    L[i] += s * gl;
    R[i] += s * gr;
  }
}

/** Add filtered noise burst in stereo. */
export function addNoiseBurst(
  L: Float32Array,
  R: Float32Array,
  sr: number,
  startSec: number,
  durSec: number,
  amp: number,
  cutoff: number,
  q: number,
  attackSec: number,
  pan = 0,
  rng: () => number = Math.random,
): void {
  const i0 = Math.max(0, Math.floor(startSec * sr));
  const len = Math.floor(durSec * sr);
  if (len <= 0 || i0 >= L.length) return;
  const count = Math.min(len, L.length - i0);
  const tmp = new Float32Array(count);
  for (let i = 0; i < count; i++) tmp[i] = rng() * 2 - 1;
  const filtered = cutoff > 0 ? bandpassCopy(tmp, sr, cutoff, q) : tmp;
  const gl = Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < count; i++) {
    const t = i / sr;
    const k = i / count;
    const env = Math.min(1, t / Math.max(0.0004, attackSec)) * Math.exp(-4.2 * k);
    const s = filtered[i] * amp * env;
    L[i0 + i] += s * gl;
    R[i0 + i] += s * gr;
  }
}

/** Karplus-Strong plucked string, stereo out with pan. */
export function addPluck(
  L: Float32Array,
  R: Float32Array,
  sr: number,
  freq: number,
  startSec: number,
  durSec: number,
  amp: number,
  damp = 0.996,
  brightness = 0.5,
  bendTo = 1.0,
  pan = 0,
): void {
  const i0 = Math.max(0, Math.floor(startSec * sr));
  const i1 = Math.min(L.length, Math.floor((startSec + durSec) * sr));
  const basePeriod = Math.max(2, Math.round(sr / freq));
  const line = new Float32Array(basePeriod * 2);
  const rng = mulberry32(Math.round(freq * 977));
  let last = 0;
  for (let i = 0; i < line.length; i++) {
    const w = rng() * 2 - 1;
    last = last * (1 - brightness) + w * brightness;
    line[i] = last;
  }
  const gl = Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = Math.sin(((pan + 1) * Math.PI) / 4);
  let writeIdx = 0;
  let fracPhase = 0;
  for (let i = i0; i < i1; i++) {
    const t = (i - i0) / sr;
    const k = (i - i0) / (i1 - i0);
    // Subtle guqin-style pitch bend during first 0.35 s
    const bend = bendTo === 1 ? 1 : 1 + (bendTo - 1) * Math.min(1, t / 0.35);
    const period = Math.max(2, basePeriod / bend);
    fracPhase += 1;
    while (fracPhase >= period) {
      fracPhase -= period;
      const cur = line[writeIdx];
      const nxt = line[(writeIdx + 1) % line.length];
      line[writeIdx] = (cur + nxt) * 0.5 * damp;
      writeIdx = (writeIdx + 1) % line.length;
    }
    const attack = Math.min(1, t / 0.003);
    const fadeOut = k > 0.85 ? (1 - k) / 0.15 : 1;
    const s = line[writeIdx] * amp * attack * fadeOut;
    L[i] += s * gl;
    R[i] += s * gr;
  }
}

/** Simple Schroeder stereo reverb applied in-place (for baked loops/buffers). */
export function schroeder(
  L: Float32Array,
  R: Float32Array,
  sr: number,
  wet = 0.3,
  feedback = 0.78,
): void {
  const scales = [1, 1.07];
  const combs = [1557, 1617, 1491, 1422];
  const allpasses = [225, 556];
  for (let ch = 0; ch < 2; ch++) {
    const data = ch === 0 ? L : R;
    const input = new Float32Array(data);
    const out = new Float32Array(data.length);
    for (let c = 0; c < combs.length; c++) {
      const len = Math.max(4, Math.round(combs[c] * scales[ch] * (sr / 44100)));
      const buf = new Float32Array(len);
      let idx = 0;
      let store = 0;
      for (let i = 0; i < data.length; i++) {
        const y = buf[idx];
        store = y * 0.75 + store * 0.25; // damping lowpass
        buf[idx] = input[i] * 0.25 + store * feedback;
        out[i] += y * 0.25;
        idx = (idx + 1) % len;
      }
    }
    for (let a = 0; a < allpasses.length; a++) {
      const len = Math.max(2, Math.round(allpasses[a] * scales[ch] * (sr / 44100)));
      const buf = new Float32Array(len);
      let idx = 0;
      const g = 0.5;
      for (let i = 0; i < out.length; i++) {
        const bufOut = buf[idx];
        const x = out[i];
        const y = -x + bufOut;
        buf[idx] = x + bufOut * g;
        out[i] = y;
        idx = (idx + 1) % len;
      }
    }
    for (let i = 0; i < data.length; i++) data[i] = data[i] * (1 - wet) + out[i] * wet * 2.2;
  }
}

/** Procedural impulse response buffer for ConvolverNode. */
export function getImpulse(
  ac: AudioContext,
  kind: "basement" | "room" | "hall",
): AudioBuffer {
  const key = `ir:${kind}`;
  const map = getCacheMap(ac);
  const hit = map.get(key);
  if (hit) return hit;

  const sr = ac.sampleRate;
  const dur = kind === "basement" ? 2.2 : kind === "hall" ? 4.6 : 0.45;
  const len = Math.floor(sr * dur);
  const buf = ac.createBuffer(2, len, sr);
  const seed = kind === "basement" ? 101 : kind === "hall" ? 202 : 303;
  for (let ch = 0; ch < 2; ch++) {
    const rng = mulberry32(seed + ch * 77);
    const data = buf.getChannelData(ch);
    let lp = 0;
    const decayK = kind === "basement" ? 3.3 : kind === "hall" ? 5.2 : 11;
    const preDelay = kind === "hall" ? 0.024 : 0.003;
    const preSamples = Math.floor(preDelay * sr);
    for (let i = preSamples; i < len; i++) {
      const t = (i - preSamples) / sr;
      const env = Math.exp((-t * decayK) / (kind === "hall" ? 1.9 : 1));
      // Darken tail over time
      const alpha = kind === "hall" ? 0.45 - Math.min(0.35, t * 0.07) : 0.6;
      lp += alpha * ((rng() * 2 - 1) - lp);
      data[i] = lp * env * 0.42;
    }
    if (kind === "basement") {
      // Hard concrete early reflections + flutter echoes between close parallel walls
      const taps = [0.0058, 0.0093, 0.0131, 0.0187, 0.0264, 0.0369, 0.0512, 0.0704, 0.095];
      taps.forEach((tap, idx) => {
        const pos = Math.floor((tap + ch * 0.0013) * sr);
        if (pos < len) {
          const strength = (0.85 / (1 + idx * 0.42)) * (idx % 2 === 0 ? 1 : -0.85);
          data[pos] += strength;
          // flutter tail
          for (let f = 1; f < 9; f++) {
            const p2 = pos + Math.floor(tap * f * 1.7 * sr);
            if (p2 < len) data[p2] += strength * Math.pow(0.62, f) * 0.6;
          }
        }
      });
    }
  }
  map.set(key, buf);
  return buf;
}

/** Pink noise step (Paul Kellet refined). */
export function pinkStep(state: number[], white: number): number {
  state[0] = 0.99886 * state[0] + white * 0.0555179;
  state[1] = 0.99332 * state[1] + white * 0.0750759;
  state[2] = 0.96900 * state[2] + white * 0.1538520;
  state[3] = 0.86650 * state[3] + white * 0.3104856;
  state[4] = 0.55000 * state[4] + white * 0.5329522;
  state[5] = -0.7616 * state[5] - white * 0.0168980;
  state[6] = white * 0.115926;
  return (state[0] + state[1] + state[2] + state[3] + state[4] + state[5] + state[6]) * 0.11;
}

/** Render a noise buffer of given color for looping live sources. */
export function getNoiseBuffer(ac: AudioContext, color: "white" | "pink" | "brown"): AudioBuffer {
  return getBuffer(ac, `noise-${color}`, 8.0, (L, R, sr) => {
    const rawL = new Float32Array(L.length + Math.floor(sr * 0.1));
    const rawR = new Float32Array(rawL.length);
    const rng = mulberry32(color === "white" ? 11 : color === "pink" ? 22 : 33);
    const pL = new Array(7).fill(0);
    const pR = new Array(7).fill(0);
    let bL = 0;
    let bR = 0;
    for (let i = 0; i < rawL.length; i++) {
      const wL = rng() * 2 - 1;
      const wR = rng() * 2 - 1;
      if (color === "white") {
        rawL[i] = wL * 0.5;
        rawR[i] = wR * 0.5;
      } else if (color === "pink") {
        rawL[i] = pinkStep(pL, wL) * 2.2;
        rawR[i] = pinkStep(pR, wR) * 2.2;
      } else {
        bL = clamp((bL + 0.02 * wL) / 1.02, -1, 1) * 3.5;
        bR = clamp((bR + 0.02 * wR) / 1.02, -1, 1) * 3.5;
        rawL[i] = bL;
        rawR[i] = bR;
      }
    }
    crossfadeLoop(rawL, L, sr, 0.1);
    crossfadeLoop(rawR, R, sr, 0.1);
  });
}

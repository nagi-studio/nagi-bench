/**
 * Single source of truth for film duration, shared event timestamps,
 * and deterministic pseudo-random / math helpers.
 */

export const FILM_DURATION = 318.0; // 5:18 (hard ceiling: 360 s)

/** Cold open single muzzle-spark timestamp */
export const COLD_OPEN_FLASH_TIME = 12.2;

/** Act II: Basement 4 live-test pistol shots (deafening enclosed reverb!) */
export const BASEMENT_SHOT_TIMES: readonly number[] = [141.6, 142.3, 143.0, 143.7];

/** Act IV: Vacuum 30 silent pistol shots — 3 groups of 10 with 2 mag swaps */
export const ORBIT_MAG_SWAP_1 = 255.0;
export const ORBIT_MAG_SWAP_2 = 260.4;

export const ORBIT_SHOT_TIMES: readonly number[] = [
  // Group 1 (Target 1 — center-left VIP): 10 shots
  250.60, 251.02, 251.44, 251.86, 252.28,
  252.70, 253.12, 253.54, 253.96, 254.38,
  // Group 2 (Target 2 — center VIP): 10 shots
  256.00, 256.40, 256.80, 257.20, 257.60,
  258.00, 258.40, 258.80, 259.20, 259.60,
  // Group 3 (Target 3 — center-right VIP + slight intentional spread): 10 shots
  261.40, 261.82, 262.24, 262.66, 263.08,
  263.50, 263.92, 264.34, 264.76, 265.18,
];

/** Exact 10-second vacuum flight window */
export const BULLET_FLIGHT_START = 268.0;
export const BULLET_IMPACT_START = 278.0;
export const VISOR_CRACK_TIME = 282.5;
export const THRUSTER_PANIC_TIME = 290.6;
export const ZHANG_DEPART_BURN_TIME = 300.6;

/** Key courtyard action beats */
export const TEACUP_RAISE_TIME = 44.8;
export const TEACUP_SET_TIME = 50.2;
export const SAFE_OPEN_TIME = 55.0;
export const METEORITE_PLACE_TIMES: readonly number[] = [62.2, 65.4, 71.2];
export const PHONE_PAY_TIME = 85.0;

/** Key Base One locator blink times inside S15 (174..181) */
export const LOCATOR_BEEP_TIMES: readonly number[] = [175.1, 177.2, 179.3];

/** Seeded deterministic PRNG (Mulberry32) */
export function makeRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic 3D hash returning [0, 1) */
export function hash3(x: number, y: number, z: number): number {
  let h = Math.imul(Math.floor(x), 374761393)
    ^ Math.imul(Math.floor(y), 668265263)
    ^ Math.imul(Math.floor(z), 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Smooth deterministic value noise on integer grid */
export function valueNoise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const xf = x - xi;
  const yf = y - yi;
  const zf = z - zi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const w = zf * zf * (3 - 2 * zf);

  const n000 = hash3(xi, yi, zi);
  const n100 = hash3(xi + 1, yi, zi);
  const n010 = hash3(xi, yi + 1, zi);
  const n110 = hash3(xi + 1, yi + 1, zi);
  const n001 = hash3(xi, yi, zi + 1);
  const n101 = hash3(xi + 1, yi, zi + 1);
  const n011 = hash3(xi, yi + 1, zi + 1);
  const n111 = hash3(xi + 1, yi + 1, zi + 1);

  const x00 = n000 + (n100 - n000) * u;
  const x10 = n010 + (n110 - n010) * u;
  const x01 = n001 + (n101 - n001) * u;
  const x11 = n011 + (n111 - n011) * u;
  const y0 = x00 + (x10 - x00) * v;
  const y1 = x01 + (x11 - x01) * v;
  return y0 + (y1 - y0) * w;
}

export function fbm3(x: number, y: number, z: number, octaves = 3): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise3(x * freq, y * freq, z * freq) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.02;
  }
  return sum / norm;
}

export function easeOutCubic(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - x, 3);
}

export function easeInCubic(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * x;
}

export function pulseDecay(time: number, trigger: number, duration: number): number {
  const dt = time - trigger;
  if (dt < 0 || dt > duration) return 0;
  return 1 - dt / duration;
}

/** One figure texel in metres — the voxel kit's fixed scale (32 px = 1.8 m). */
export const PX = 1.8 / 32;
/** One environment block: four texels, so figures and sets share a grid. */
export const B = PX * 4;
export const DEG = Math.PI / 180;

export type V3 = [number, number, number];

export const v3 = {
  add: (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  scale: (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k],
  lerp: (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
  dot: (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a: V3): number => Math.hypot(a[0], a[1], a[2]),
  norm: (a: V3): V3 => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  },
};

export const clamp = (x: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, x));
export const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (x: number): number => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
export const smoother = (x: number): number => {
  const t = clamp01(x);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
export const easeOut = (x: number): number => 1 - Math.pow(1 - clamp01(x), 3);
export const easeIn = (x: number): number => Math.pow(clamp01(x), 3);
/** 0 before `a`, 1 after `b`, smooth in between. */
export const ramp = (t: number, a: number, b: number): number => smooth((t - a) / (b - a));
/** 1 inside [a,b] with soft edges of width `w`. */
export const window = (t: number, a: number, b: number, w = 0.3): number => Math.min(ramp(t, a, a + w), 1 - ramp(t, b - w, b));
/** Deterministic smooth 1-D noise in [-1, 1]. */
export const wobble = (t: number, seed = 0): number =>
  Math.sin(t * 1.31 + seed * 12.9898) * 0.5 + Math.sin(t * 2.17 + seed * 78.233) * 0.3 + Math.sin(t * 3.71 + seed * 37.719) * 0.2;
/** Deterministic pseudo-random in [0,1) from integers. */
export const hash = (a: number, b = 0, c = 0, d = 0): number => {
  let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 1440662683) ^ Math.imul(d | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};

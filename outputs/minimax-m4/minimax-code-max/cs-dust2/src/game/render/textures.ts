import * as THREE from 'three';
import type { Material } from '../types';

/**
 * Procedural textures. Nothing is loaded from disk: every surface is painted into a
 * canvas at start-up from tileable value noise and a few drawing primitives.
 */

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  return [c, c.getContext('2d')!];
}

/** Small deterministic PRNG so the map looks the same on every run. */
function prng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tileable fractal value noise in [0, 1]. */
function fbm(size: number, basePeriod: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rnd = prng(seed);
  let amp = 1;
  let total = 0;
  for (let o = 0; o < octaves; o++) {
    const period = basePeriod << o;
    const lattice = new Float32Array(period * period);
    for (let i = 0; i < lattice.length; i++) lattice[i] = rnd();
    const cell = size / period;
    for (let y = 0; y < size; y++) {
      const fy = y / cell;
      const y0 = Math.floor(fy);
      const ty = fy - y0;
      const sy = ty * ty * (3 - 2 * ty);
      const ya = (y0 % period) * period;
      const yb = ((y0 + 1) % period) * period;
      for (let x = 0; x < size; x++) {
        const fx = x / cell;
        const x0 = Math.floor(fx);
        const tx = fx - x0;
        const sx = tx * tx * (3 - 2 * tx);
        const xa = x0 % period;
        const xb = (x0 + 1) % period;
        const top = lattice[ya + xa] + (lattice[ya + xb] - lattice[ya + xa]) * sx;
        const bot = lattice[yb + xa] + (lattice[yb + xb] - lattice[yb + xa]) * sx;
        out[y * size + x] += (top + (bot - top) * sy) * amp;
      }
    }
    total += amp;
    amp *= 0.5;
  }
  for (let i = 0; i < out.length; i++) out[i] /= total;
  return out;
}

type RGB = [number, number, number];

/** Fill a canvas from a per-pixel colour function. */
function paint(size: number, fn: (x: number, y: number, out: RGB) => void): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(size);
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const c: RGB = [0, 0, 0];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      fn(x, y, c);
      const i = (y * size + x) * 4;
      d[i] = c[0];
      d[i + 1] = c[1];
      d[i + 2] = c[2];
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function toTexture(canvas: HTMLCanvasElement, repeat = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

function sandTexture(): THREE.CanvasTexture {
  const S = 256;
  const big = fbm(S, 4, 4, 11);
  const fine = fbm(S, 32, 2, 12);
  const rnd = prng(13);
  const canvas = paint(S, (x, y, c) => {
    const n = big[y * S + x];
    const f = fine[y * S + x];
    const k = 0.84 + n * 0.2 + (f - 0.5) * 0.14 + (rnd() - 0.5) * 0.05;
    c[0] = 216 * k;
    c[1] = 191 * k;
    c[2] = 142 * k;
  });
  // Pebbles.
  const ctx = canvas.getContext('2d')!;
  for (let i = 0; i < 70; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const r = 0.6 + rnd() * 1.6;
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(120,98,64,0.35)' : 'rgba(244,228,190,0.4)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  return toTexture(canvas);
}

function plasterTexture(): THREE.CanvasTexture {
  const S = 256;
  const big = fbm(S, 2, 5, 21);
  const fine = fbm(S, 64, 1, 22);
  const rnd = prng(23);
  const canvas = paint(S, (x, y, c) => {
    const n = big[y * S + x];
    const k = 0.86 + n * 0.2 + (fine[y * S + x] - 0.5) * 0.07 + (rnd() - 0.5) * 0.03;
    c[0] = 226 * k;
    c[1] = 208 * k;
    c[2] = 170 * k;
  });
  const ctx = canvas.getContext('2d')!;
  // Faint masonry courses and a few hairline cracks.
  ctx.strokeStyle = 'rgba(120,96,62,0.16)';
  ctx.lineWidth = 1;
  for (let y = 0; y < S; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(S, y + 0.5);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(90,70,45,0.28)';
  for (let i = 0; i < 5; i++) {
    let x = rnd() * S;
    let y = rnd() * S;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let k = 0; k < 9; k++) {
      x += (rnd() - 0.5) * 14;
      y += 6 + rnd() * 10;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  return toTexture(canvas);
}

function stoneTexture(): THREE.CanvasTexture {
  const S = 256;
  const big = fbm(S, 4, 4, 31);
  const rnd = prng(32);
  const tint: number[] = [];
  for (let i = 0; i < 64; i++) tint.push(0.82 + rnd() * 0.3);
  const canvas = paint(S, (x, y, c) => {
    const row = Math.floor(y / 32);
    const xo = (x + (row % 2) * 32) % S;
    const col = Math.floor(xo / 64);
    const bx = xo % 64;
    const by = y % 32;
    const mortar = bx < 3 || by < 3;
    const k = (mortar ? 0.62 : tint[(row % 8) * 8 + (col % 8)]) * (0.9 + big[y * S + x] * 0.2) + (rnd() - 0.5) * 0.04;
    c[0] = 176 * k;
    c[1] = 160 * k;
    c[2] = 132 * k;
  });
  return toTexture(canvas);
}

function concreteTexture(): THREE.CanvasTexture {
  const S = 128;
  const big = fbm(S, 4, 4, 41);
  const rnd = prng(42);
  return toTexture(
    paint(S, (x, y, c) => {
      const k = 0.8 + big[y * S + x] * 0.3 + (rnd() - 0.5) * 0.06;
      c[0] = 158 * k;
      c[1] = 152 * k;
      c[2] = 142 * k;
    }),
  );
}

function crateTexture(): THREE.CanvasTexture {
  const S = 256;
  const big = fbm(S, 8, 3, 51);
  const rnd = prng(52);
  const plankTint: number[] = [];
  for (let i = 0; i < 8; i++) plankTint.push(0.86 + rnd() * 0.24);
  const canvas = paint(S, (x, y, c) => {
    const plank = Math.floor(x / 64);
    const seam = x % 64 < 3;
    const frame = x < 26 || x >= S - 26 || y < 26 || y >= S - 26;
    // Diagonal brace.
    const diag = Math.abs(x - y) < 15 && !frame;
    let k = (frame ? 1.06 : diag ? 0.94 : plankTint[plank]) * (0.88 + big[y * S + x] * 0.2);
    if (seam && !frame && !diag) k *= 0.6;
    if (frame && (x < 3 || x >= S - 3 || y < 3 || y >= S - 3)) k *= 0.7;
    c[0] = 176 * k;
    c[1] = 128 * k;
    c[2] = 74 * k;
  });
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(40,30,20,0.75)';
  for (const [x, y] of [
    [13, 13],
    [S - 13, 13],
    [13, S - 13],
    [S - 13, S - 13],
  ]) {
    ctx.beginPath();
    ctx.arc(x, y, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  return toTexture(canvas, false);
}

function doorTexture(): THREE.CanvasTexture {
  const S = 256;
  const big = fbm(S, 8, 3, 61);
  const rnd = prng(62);
  const plankTint: number[] = [];
  for (let i = 0; i < 8; i++) plankTint.push(0.84 + rnd() * 0.26);
  const canvas = paint(S, (x, y, c) => {
    const plank = Math.floor(x / 32);
    const seam = x % 32 < 2;
    const band = (y > 44 && y < 66) || (y > 190 && y < 212);
    let k = plankTint[plank] * (0.86 + big[y * S + x] * 0.22);
    if (seam) k *= 0.55;
    if (band) {
      c[0] = 62 * k;
      c[1] = 60 * k;
      c[2] = 58 * k;
      return;
    }
    c[0] = 128 * k;
    c[1] = 90 * k;
    c[2] = 54 * k;
  });
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(20,18,16,0.8)';
  for (const y of [55, 201]) {
    for (let x = 16; x < S; x += 32) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return toTexture(canvas, false);
}

function containerTexture(): THREE.CanvasTexture {
  const S = 256;
  const big = fbm(S, 4, 4, 71);
  const canvas = paint(S, (x, y, c) => {
    const wave = 0.82 + 0.18 * Math.sin((x / 16) * Math.PI * 2);
    const rust = big[y * S + x] > 0.63 ? 1 : 0;
    const k = wave * (0.9 + big[y * S + x] * 0.16);
    if (rust) {
      c[0] = 150 * k;
      c[1] = 92 * k;
      c[2] = 58 * k;
    } else {
      c[0] = 58 * k;
      c[1] = 108 * k;
      c[2] = 172 * k;
    }
  });
  return toTexture(canvas);
}

function metalTexture(): THREE.CanvasTexture {
  const S = 128;
  const big = fbm(S, 4, 3, 81);
  const rnd = prng(82);
  return toTexture(
    paint(S, (x, y, c) => {
      const k = 0.84 + big[y * S + x] * 0.22 + (rnd() - 0.5) * 0.05;
      c[0] = 212 * k;
      c[1] = 212 * k;
      c[2] = 214 * k;
    }),
  );
}

function carTexture(): THREE.CanvasTexture {
  const S = 128;
  const big = fbm(S, 4, 3, 91);
  return toTexture(
    paint(S, (x, y, c) => {
      const k = 0.8 + big[y * S + x] * 0.3;
      c[0] = 150 * k;
      c[1] = 46 * k;
      c[2] = 38 * k;
    }),
  );
}

/** Soft round sprite used for dust, smoke and blood particles. */
export function particleTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(64);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return toTexture(canvas, false);
}

/** Bullet hole decal. */
export function bulletHoleTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(64);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
  g.addColorStop(0, 'rgba(8,6,4,0.95)');
  g.addColorStop(0.28, 'rgba(18,14,10,0.9)');
  g.addColorStop(0.5, 'rgba(60,48,34,0.45)');
  g.addColorStop(1, 'rgba(60,48,34,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return toTexture(canvas, false);
}

/** Round blob used as a cheap contact shadow under characters. */
export function blobShadowTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(64);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,0.6)');
  g.addColorStop(0.6, 'rgba(0,0,0,0.3)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return toTexture(canvas, false);
}

/** Big letter painted on a bomb site floor. */
export function siteDecalTexture(letter: string): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256);
  ctx.clearRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(190,60,40,0.75)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(128, 128, 104, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(190,60,40,0.8)';
  ctx.font = 'bold 170px Arial, Helvetica, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, 128, 138);
  return toTexture(canvas, false);
}

export interface SurfaceLook {
  material: THREE.MeshLambertMaterial;
  /** Metres covered by one texture repeat (0 = one repeat per face). */
  scale: number;
}

/** Build the material for every surface type. */
export function buildSurfaceLooks(): Record<Material, SurfaceLook> {
  // Every surface here is rough (sand, plaster, stone, wood, painted metal), so Lambert
  // shading looks the same as PBR while costing a fraction of the per-pixel work.
  const std = (map: THREE.Texture, _roughness: number, _metalness: number): THREE.MeshLambertMaterial =>
    new THREE.MeshLambertMaterial({ map, vertexColors: true });
  return {
    sand: { material: std(sandTexture(), 1, 0), scale: 4 },
    plaster: { material: std(plasterTexture(), 0.95, 0), scale: 4 },
    stone: { material: std(stoneTexture(), 0.95, 0), scale: 2.5 },
    concrete: { material: std(concreteTexture(), 0.9, 0), scale: 4 },
    crate: { material: std(crateTexture(), 0.85, 0), scale: 0 },
    door: { material: std(doorTexture(), 0.8, 0), scale: 0 },
    container: { material: std(containerTexture(), 0.55, 0.35), scale: 1.6 },
    car: { material: std(carTexture(), 0.45, 0.4), scale: 2 },
    metal: { material: std(metalTexture(), 0.5, 0.6), scale: 2 },
  };
}

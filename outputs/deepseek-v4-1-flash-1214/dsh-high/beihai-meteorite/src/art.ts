import * as THREE from "three";
import {
  buildVoxelGeometry,
  voxelMaterial,
  voxelModel,
  voxelSphere,
} from "@agentbench/voxel-kit";

/* ------------------------------------------------------------------ */
/* math                                                                */
/* ------------------------------------------------------------------ */

export const clamp = (v: number, a: number, b: number): number => Math.min(b, Math.max(a, v));
export const clamp01 = (v: number): number => clamp(v, 0, 1);
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const invLerp = (a: number, b: number, v: number): number => (v - a) / (b - a);
export const smooth = (t: number): number => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};
export const easeInOut = (t: number): number => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOut = (t: number): number => 1 - Math.pow(1 - clamp01(t), 3);
export const easeIn = (t: number): number => Math.pow(clamp01(t), 3);
export const sstep = (a: number, b: number, v: number): number => smooth((v - a) / (b - a));
export const pulse = (v: number, a: number, b: number, c: number, d: number): number => {
  if (v <= a || v >= d) return 0;
  if (v < b) return smooth((v - a) / (b - a));
  if (v > c) return 1 - smooth((v - c) / (d - c));
  return 1;
};

/** Deterministic PRNG so every frame and every seek sees the same world. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick<T>(arr: readonly T[], t: number): T {
  const n = arr.length;
  const i = clamp(Math.floor(t * n), 0, n - 1);
  return arr[i]!;
}

/** Piecewise keyframe interpolation with smooth per-segment easing. */
export function keyframes(time: number, keys: Array<[number, number]>, easing: (t: number) => number = smooth): number {
  if (keys.length === 0) return 0;
  if (time <= keys[0]![0]) return keys[0]![1];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i]!;
    const b = keys[i + 1]!;
    if (time <= b[0]) {
      const u = b[0] === a[0] ? 1 : (time - a[0]) / (b[0] - a[0]);
      return lerp(a[1], b[1], easing(u));
    }
  }
  return keys[keys.length - 1]![1];
}

export function keyframes3(
  time: number,
  keys: Array<[number, [number, number, number]]>,
  easing: (t: number) => number = smooth,
): [number, number, number] {
  if (keys.length === 0) return [0, 0, 0];
  if (time <= keys[0]![0]) return keys[0]![1];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i]!;
    const b = keys[i + 1]!;
    if (time <= b[0]) {
      const u = easing(b[0] === a[0] ? 1 : (time - a[0]) / (b[0] - a[0]));
      return [lerp(a[1][0], b[1][0], u), lerp(a[1][1], b[1][1], u), lerp(a[1][2], b[1][2], u)];
    }
  }
  return keys[keys.length - 1]![1];
}

/* ------------------------------------------------------------------ */
/* materials                                                           */
/* ------------------------------------------------------------------ */

export function mat(color: number, options: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0.02, ...options });
}

export function metal(color: number, options: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.72, ...options });
}

export function flat(color: number, options: THREE.MeshBasicMaterialParameters = {}): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({ color, toneMapped: false, ...options });
}

export function lum(color: number, intensity = 1.6, base?: number): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: base ?? color,
    emissive: color,
    emissiveIntensity: intensity,
    roughness: 0.5,
    metalness: 0.0,
  });
}

export function voxelMat(options: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial {
  return voxelMaterial({ roughness: 0.86, metalness: 0.04, ...options });
}

/* ------------------------------------------------------------------ */
/* geometry helpers                                                    */
/* ------------------------------------------------------------------ */

export interface BoxOptions {
  rx?: number;
  ry?: number;
  rz?: number;
  cast?: boolean;
  receive?: boolean;
  name?: string;
  order?: number;
}

export function box(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
  options: BoxOptions = {},
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  if (options.rx) mesh.rotation.x = options.rx;
  if (options.ry) mesh.rotation.y = options.ry;
  if (options.rz) mesh.rotation.z = options.rz;
  mesh.castShadow = options.cast ?? false;
  mesh.receiveShadow = options.receive ?? false;
  if (options.name) mesh.name = options.name;
  if (options.order !== undefined) mesh.renderOrder = options.order;
  parent.add(mesh);
  return mesh;
}

export function plane(
  parent: THREE.Object3D,
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
  options: { rx?: number; ry?: number; rz?: number; name?: string; order?: number; double?: boolean } = {},
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
  mesh.position.set(x, y, z);
  if (options.rx) mesh.rotation.x = options.rx;
  if (options.ry) mesh.rotation.y = options.ry;
  if (options.rz) mesh.rotation.z = options.rz;
  if (options.name) mesh.name = options.name;
  if (options.order !== undefined) mesh.renderOrder = options.order;
  parent.add(mesh);
  return mesh;
}

export type Vec3 = [number, number, number];

/* ------------------------------------------------------------------ */
/* procedural canvas textures                                          */
/* ------------------------------------------------------------------ */

const FONT_CN = '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "SimSun", "Noto Sans CJK SC", "Microsoft YaHei", serif';
const FONT_SANS = '"Noto Sans SC", "Source Han Sans SC", "PingFang SC", "Microsoft YaHei", ui-sans-serif, sans-serif';
const FONT_MONO = '"SFMono-Regular", "DejaVu Sans Mono", ui-monospace, monospace';

export function canvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  options: { nearest?: boolean; repeat?: [number, number]; colorSpace?: THREE.ColorSpace } = {},
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = !(options.nearest ?? false);
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = options.colorSpace ?? THREE.SRGBColorSpace;
  if (options.nearest) {
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
  } else {
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
  }
  if (options.repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(options.repeat[0], options.repeat[1]);
  }
  tex.needsUpdate = true;
  return tex;
}

/** Nearest-filtered pixel texture, good for brick, stone, wood and metal panels. */
export function pixelTexture(
  key: string,
  size: number,
  draw: (ctx: CanvasRenderingContext2D, s: number) => void,
  repeat: [number, number] = [1, 1],
): THREE.CanvasTexture {
  const tex = canvasTexture(size, size, draw, { nearest: true, repeat });
  tex.name = key;
  return tex;
}

export function brickTexture(base: string, light: string, mortar: string): THREE.CanvasTexture {
  return pixelTexture(`brick-${base}-${light}-${mortar}`, 64, (ctx, s) => {
    const r = rng(11);
    ctx.fillStyle = mortar;
    ctx.fillRect(0, 0, s, s);
    const bh = 8;
    const bw = 16;
    for (let row = 0; row < s / bh; row++) {
      const off = row % 2 === 0 ? 0 : -bw / 2;
      for (let col = -1; col < s / bw + 1; col++) {
        const x = col * bw + off + 1;
        const y = row * bh + 1;
        const v = r();
        ctx.fillStyle = v > 0.55 ? light : base;
        ctx.fillRect(x, y, bw - 2, bh - 2);
        ctx.fillStyle = "rgba(0,0,0,0.12)";
        ctx.fillRect(x, y + bh - 3, bw - 2, 2);
        if (r() > 0.7) {
          ctx.fillStyle = "rgba(255,255,255,0.06)";
          ctx.fillRect(x + 2, y + 1, 5, 2);
        }
      }
    }
  });
}

export function woodTexture(base: string, dark: string, light: string): THREE.CanvasTexture {
  return pixelTexture(`wood-${base}-${dark}-${light}`, 64, (ctx, s) => {
    const r = rng(23);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = r() > 0.5 ? dark : light;
      const y = Math.floor(r() * s);
      const x = Math.floor(r() * s);
      const w = 10 + Math.floor(r() * 44);
      ctx.globalAlpha = 0.25 + r() * 0.3;
      ctx.fillRect(x, y, w, 1);
      if (x + w > s) ctx.fillRect(0, y, x + w - s, 1);
    }
    ctx.globalAlpha = 1;
    for (let x = 0; x < s; x += 16) {
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.fillRect(x, 0, 1, s);
    }
  });
}

export function stoneTexture(base: string, light: string, dark: string): THREE.CanvasTexture {
  return pixelTexture(`stone-${base}-${light}-${dark}`, 64, (ctx, s) => {
    const r = rng(37);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = r() > 0.55 ? light : dark;
      ctx.globalAlpha = 0.18 + r() * 0.3;
      ctx.fillRect(Math.floor(r() * s), Math.floor(r() * s), 2 + Math.floor(r() * 6), 1 + Math.floor(r() * 3));
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = dark;
    ctx.fillRect(0, 31, s, 1);
    ctx.fillRect(0, 63, s, 1);
    ctx.fillRect(31, 0, 1, 32);
    ctx.fillRect(63, 32, 1, 32);
    ctx.fillStyle = light;
    ctx.fillRect(1, 1, 30, 1);
    ctx.fillRect(33, 33, 30, 1);
  });
}

export function metalPanelTexture(base: string, seam: string, highlight: string): THREE.CanvasTexture {
  return pixelTexture(`metalpanel-${base}-${seam}-${highlight}`, 64, (ctx, s) => {
    const r = rng(53);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = r() > 0.5 ? highlight : seam;
      ctx.globalAlpha = 0.08 + r() * 0.12;
      ctx.fillRect(Math.floor(r() * s), Math.floor(r() * s), 2, 14 + Math.floor(r() * 30));
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = seam;
    for (let i = 0; i < s; i += 16) {
      ctx.fillRect(i, 0, 1, s);
      ctx.fillRect(0, i, s, 1);
    }
    ctx.fillStyle = highlight;
    for (let i = 0; i < s; i += 16) {
      ctx.globalAlpha = 0.4;
      ctx.fillRect(i + 1, 1, 14, 1);
    }
    ctx.globalAlpha = 1;
  });
}

/** Clone a canvas texture with its own repeat so one image can tile differently on different walls. */
export function tiled(tex: THREE.Texture, rx: number, ry: number): THREE.Texture {
  const t = tex.clone();
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return t;
}

export function texMat(
  tex: THREE.Texture,
  repeat: [number, number],
  options: THREE.MeshStandardMaterialParameters = {},
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    map: tiled(tex, repeat[0], repeat[1]),
    roughness: 0.92,
    metalness: 0.0,
    ...options,
  });
}

/* ------------------------------------------------------------------ */
/* glow, sky, streaks                                                  */
/* ------------------------------------------------------------------ */

const radialCache = new Map<string, THREE.CanvasTexture>();

export function radialTexture(inner: string, outer: string, size = 128): THREE.CanvasTexture {
  const key = `${inner}|${outer}|${size}`;
  const hit = radialCache.get(key);
  if (hit) return hit;
  const tex = canvasTexture(size, size, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, inner);
    g.addColorStop(0.35, inner);
    g.addColorStop(0.72, outer);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
  radialCache.set(key, tex);
  return tex;
}

export function streakTexture(color = "#ffffff"): THREE.CanvasTexture {
  return canvasTexture(64, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "rgba(255,255,255,0)");
    g.addColorStop(0.55, "rgba(255,255,255,0.65)");
    g.addColorStop(0.9, "rgba(255,255,255,1)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(w * 0.32, 0, w * 0.36, h);
    const g2 = ctx.createLinearGradient(w * 0.3, 0, w * 0.7, 0);
    g2.addColorStop(0, "rgba(255,255,255,0)");
    g2.addColorStop(0.5, color);
    g2.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g2;
    ctx.globalAlpha = 0.5;
    ctx.fillRect(0, h * 0.55, w, h * 0.45);
    ctx.globalAlpha = 1;
  });
}

export function addGlow(
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  color: number | string,
  size: number,
  opacity = 0.8,
  options: { sx?: number; sy?: number; depthTest?: boolean; depthWrite?: boolean; order?: number; tex?: THREE.Texture; blending?: THREE.Blending } = {},
): THREE.Sprite {
  const css = typeof color === "number" ? `#${color.toString(16).padStart(6, "0")}` : color;
  const map = options.tex ?? radialTexture("rgba(255,255,255,0.95)", "rgba(255,255,255,0.18)");
  const material = new THREE.SpriteMaterial({
    map,
    color: new THREE.Color(css),
    transparent: true,
    opacity,
    blending: options.blending ?? THREE.AdditiveBlending,
    depthWrite: options.depthWrite ?? false,
    depthTest: options.depthTest ?? true,
    toneMapped: false,
  });
  const sprite = new THREE.Sprite(material);
  sprite.position.set(x, y, z);
  sprite.scale.set(size * (options.sx ?? 1), size * (options.sy ?? 1), 1);
  if (options.order !== undefined) sprite.renderOrder = options.order;
  parent.add(sprite);
  return sprite;
}

export function makeGlowTexture(hex: number): THREE.CanvasTexture {
  const css = `#${hex.toString(16).padStart(6, "0")}`;
  return radialTexture("rgba(255,255,255,0.9)", css, 128);
}

export function gradientTexture(stops: Array<[number, string]>, vertical = true): THREE.CanvasTexture {
  return canvasTexture(64, 256, (ctx, w, h) => {
    const g = vertical ? ctx.createLinearGradient(0, 0, 0, h) : ctx.createLinearGradient(0, 0, w, 0);
    for (const [p, c] of stops) g.addColorStop(p, c);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

export interface TextLine {
  text: string;
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  weight?: string | number;
  font?: "cn" | "sans" | "mono";
  align?: CanvasTextAlign;
  spacing?: number;
  alpha?: number;
}

export function drawTextLines(ctx: CanvasRenderingContext2D, w: number, h: number, lines: TextLine[]): void {
  for (const line of lines) {
    const family = line.font === "sans" ? FONT_SANS : line.font === "mono" ? FONT_MONO : FONT_CN;
    const size = line.size ?? 28;
    ctx.font = `${line.weight ?? 500} ${size}px ${family}`;
    ctx.textAlign = line.align ?? "left";
    ctx.textBaseline = "middle";
    ctx.globalAlpha = line.alpha ?? 1;
    ctx.fillStyle = line.color ?? "#f4ead8";
    if (line.spacing && "letterSpacing" in ctx) {
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${line.spacing}px`;
    } else if (line.spacing) {
      // fallback: manual spacing not needed on current browsers
    }
    ctx.fillText(line.text, line.x ?? 24, line.y ?? 40);
    if ("letterSpacing" in ctx) {
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";
    }
  }
  ctx.globalAlpha = 1;
}

export function displayTexture(
  width: number,
  height: number,
  lines: TextLine[],
  options: { bg?: string; border?: string; grid?: boolean; accent?: string; nearest?: boolean } = {},
): THREE.CanvasTexture {
  return canvasTexture(
    width,
    height,
    (ctx, w, h) => {
      ctx.fillStyle = options.bg ?? "#07111c";
      ctx.fillRect(0, 0, w, h);
      if (options.grid) {
        ctx.strokeStyle = "rgba(110,200,255,0.12)";
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 32) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 0; y < h; y += 32) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
      }
      if (options.accent) {
        ctx.fillStyle = options.accent;
        ctx.fillRect(0, 0, 7, h);
      }
      drawTextLines(ctx, w, h, lines);
      if (options.border) {
        ctx.strokeStyle = options.border;
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, w - 4, h - 4);
      }
    },
    { nearest: options.nearest ?? false },
  );
}

/* ------------------------------------------------------------------ */
/* voxel world primitives                                              */
/* ------------------------------------------------------------------ */

let earthGeo: THREE.BufferGeometry | null = null;
export const EARTH_BASE_RADIUS = 4.08;

/** One shared, blocky Earth. Land, sea, cloud and ice are all voxels. */
export function earthGeometry(): THREE.BufferGeometry {
  if (earthGeo) return earthGeo;
  const R = 46;
  earthGeo = voxelSphere(
    R,
    (x, y, z, d) => {
      const ux = (x + 0.5 - R) / R;
      const uy = (y + 0.5 - R) / R;
      const uz = (z + 0.5 - R) / R;
      const lat = Math.abs(uy);
      const n1 =
        Math.sin(ux * 7.1 + 1.3) * Math.cos(uz * 5.3 - 0.6) +
        0.55 * Math.sin(ux * 13.7 + uz * 9.1 + 2.2) +
        0.35 * Math.cos(uy * 11.3 + ux * 4.2);
      const n2 =
        Math.sin(ux * 15.2 + uy * 6.4 + 0.4) * Math.cos(uz * 12.1 - uy * 4.8) +
        0.45 * Math.sin((ux + uz) * 21.7 + 1.8);
      // polar ice
      if (lat > 0.87 + 0.05 * Math.sin(ux * 9 + uz * 7)) return 0xdce8ec;
      // cloud bands (painted over land and sea)
      if (n2 > 0.7 && lat < 0.84) return n2 > 0.98 ? 0xf2f5f3 : 0xd2dfe4;
      // continents
      if (n1 > 0.22) {
        if (lat < 0.3 && n1 < 0.45) return 0x4e7a43;
        if (n1 > 0.98) return 0xb59a6b;
        if (n1 > 0.68) return 0x66824a;
        return 0x3c6642;
      }
      // ocean shelves and deep blue basins
      if (n1 > -0.12) return 0x1a6d95;
      if (n1 > -0.52) return 0x0f4a7c;
      return d > 0.94 ? 0x1c5d92 : 0x0a2f5c;
    },
    { voxel: 4.08 / R },
  );
  return earthGeo;
}

export function earthMesh(radius: number, options: { emissive?: number; emissiveIntensity?: number } = {}): THREE.Mesh {
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.94,
    metalness: 0.0,
    emissive: new THREE.Color(options.emissive ?? 0x081422),
    emissiveIntensity: options.emissiveIntensity ?? 0.7,
  });
  const mesh = new THREE.Mesh(earthGeometry(), material);
  const s = radius / EARTH_BASE_RADIUS;
  mesh.scale.setScalar(s);
  return mesh;
}

export function addEarthHalo(parent: THREE.Object3D, radius: number, position: Vec3 = [0, 0, 0]): THREE.Group {
  const g = new THREE.Group();
  g.position.set(...position);
  const haloMat = new THREE.SpriteMaterial({
    map: radialTexture("rgba(90,170,255,0.55)", "rgba(40,110,220,0.22)", 128),
    color: 0x62a8ff,
    transparent: true,
    opacity: 0.62,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const halo = new THREE.Sprite(haloMat);
  halo.scale.setScalar(radius * 2.28);
  g.add(halo);
  const outerMat = haloMat.clone();
  outerMat.opacity = 0.22;
  const outer = new THREE.Sprite(outerMat);
  outer.scale.setScalar(radius * 2.72);
  g.add(outer);
  parent.add(g);
  return g;
}

export function addSun(parent: THREE.Object3D, position: Vec3, size = 14, glowColor = "#ffc77a"): THREE.Group {
  const g = new THREE.Group();
  g.position.set(...position);
  const core = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: radialTexture("rgba(255,246,222,0.96)", "rgba(255,200,130,0.8)", 128),
      color: 0xffe9c8,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
    }),
  );
  core.scale.setScalar(size);
  g.add(core);
  const corona = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: radialTexture(glowColor, "rgba(255,150,80,0.3)", 128),
      color: 0xffb266,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
    }),
  );
  corona.scale.setScalar(size * 3.4);
  g.add(corona);
  parent.add(g);
  return g;
}

let starGeoCache: { geo: THREE.BufferGeometry; mat: THREE.PointsMaterial } | null = null;

export function starsMesh(seed = 7, count = 1500): THREE.Points {
  if (!starGeoCache) {
    const r = rng(seed);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      [1, 1, 1],
      [0.78, 0.87, 1],
      [1, 0.92, 0.78],
      [0.68, 0.8, 1],
      [1, 0.82, 0.66],
    ];
    for (let i = 0; i < count; i++) {
      const u = r() * 2 - 1;
      const th = r() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      const radius = 220 + r() * 60;
      positions[i * 3] = Math.cos(th) * s * radius;
      positions[i * 3 + 1] = u * radius;
      positions[i * 3 + 2] = Math.sin(th) * s * radius - 40;
      const c = palette[Math.floor(r() * palette.length)]!;
      const b = 0.5 + r() * 0.5;
      colors[i * 3] = c[0]! * b;
      colors[i * 3 + 1] = c[1]! * b;
      colors[i * 3 + 2] = c[2]! * b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: 1.55,
      sizeAttenuation: false,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      toneMapped: false,
    });
    starGeoCache = { geo, mat: material };
  }
  const points = new THREE.Points(starGeoCache.geo, starGeoCache.mat);
  points.frustumCulled = false;
  points.renderOrder = -5;
  return points;
}

/** A blocky cylinder: a voxel disc extruded along Y. */
export function rodGeometry(
  radiusVox: number,
  heightVox: number,
  colorAt: (x: number, y: number, z: number, dist: number) => number,
  voxel = 0.05,
): THREE.BufferGeometry {
  const span = radiusVox * 2 + 1;
  return buildVoxelGeometry(
    {
      size: [span, heightVox, span],
      at(x, y, z) {
        const dx = x - radiusVox;
        const dz = z - radiusVox;
        const dist = Math.hypot(dx, dz);
        if (dist > radiusVox + 0.15) return null;
        return colorAt(x, y, z, dist);
      },
    },
    { voxel, anchor: "center" },
  );
}

let meteorGeos: THREE.BufferGeometry[] | null = null;

/** A handful of jagged block meteorites shared by every set. */
export function meteoriteGeometries(): THREE.BufferGeometry[] {
  if (meteorGeos) return meteorGeos;
  const palettes = [
    [0x37322e, 0x4b433c, 0x2a2624, 0x746a5e, 0x171514],
    [0x5a534b, 0x787066, 0x3e3934, 0x9b9082, 0x2c2926],
    [0x3c3a3b, 0x55504c, 0x282729, 0x8a7d6f, 0x191a1c],
    [0x4a3f35, 0x665544, 0x312a24, 0xa58b62, 0x201b17],
    [0x6a6a6e, 0x8a8782, 0x47474c, 0xc2b8a5, 0x2f3034],
    [0x823f2d, 0x9b5135, 0x5a2c21, 0xc88449, 0x3c1d17],
  ];
  meteorGeos = palettes.map((pal, idx) => {
    const seed = idx * 4.37 + 1.7;
    const R = 4;
    return voxelSphere(
      R,
      (x, y, z, d) => {
        const hash = Math.abs(Math.sin(x * 12.9898 + y * 78.233 + z * 37.719 + seed) * 43758.5453) % 1;
        const cut = 0.78 + 0.16 * Math.sin(x * 1.9 + seed) + 0.12 * Math.cos(y * 2.2 + seed * 1.3);
        if (d > cut) return null;
        const h = Math.abs(Math.sin(x * 3.1 + seed) + Math.cos(y * 2.7 + seed * 2.1) + Math.sin(z * 3.7 + seed));
        const shade = hash > 0.86 ? pal[3]! : h > 1.75 ? pal[1]! : h < 0.55 ? pal[2]! : hash < 0.1 ? pal[4]! : pal[0]!;
        return shade;
      },
      { voxel: 0.088 },
    );
  });
  return meteorGeos;
}

export function meteoriteMesh(
  variant: number,
  scale: number,
  options: { rough?: number; metal?: number; color?: number } = {},
): THREE.Mesh {
  const geos = meteoriteGeometries();
  const m = new THREE.Mesh(
    geos[((variant % geos.length) + geos.length) % geos.length]!,
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: options.rough ?? 0.74,
      metalness: options.metal ?? 0.25,
      color: options.color ?? 0xffffff,
    }),
  );
  m.scale.setScalar(scale);
  return m;
}

/** Square-ish voxel bullet casing/segment, used on the basement table. */
export function bulletGeometry(brass = false): THREE.BufferGeometry {
  const layers = brass
    ? ["bb", "bb", "bb", "bb", "BB", "..", ".."]
    : ["..", "..", "mm", "mm", "mm", "mm", "mm"];
  void layers;
  if (brass) {
    return voxelModel({
      palette: { b: 0xb98b45, B: 0xe0b86a },
      layers: [
        ["...", ".b.", ".b.", ".B.", ".B.", ".b.", ".b.", ".b."],
        ["...", ".b.", ".b.", ".B.", ".B.", ".b.", ".b.", ".b."],
        ["...", ".b.", ".b.", ".B.", ".B.", ".b.", ".b.", ".b."],
      ],
      axis: "x",
      voxel: 0.34,
    });
  }
  return voxelModel({
    palette: { m: 0x4d4842, n: 0x6a6258, k: 0x2e2b28 },
    layers: [
      ["...", ".n.", ".m.", ".m.", ".k.", ".k.", ".k.", "...", "...", "...", "..."],
      ["...", ".n.", ".m.", ".m.", ".k.", ".k.", ".k.", "...", "...", "...", "..."],
      ["...", ".n.", ".m.", ".m.", ".k.", ".k.", ".k.", "...", "...", "...", "..."],
    ],
    axis: "x",
    voxel: 0.31,
  });
}

/** A small tumbling meteor streak for the title and the coda. */
export function makeStreak(color = 0xfff1cf): THREE.Mesh {
  const material = new THREE.MeshBasicMaterial({
    map: streakTexture("#ffffff"),
    color,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 5.5), material);
  mesh.renderOrder = 2;
  return mesh;
}

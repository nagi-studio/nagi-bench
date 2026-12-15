import * as THREE from "three";

/* ————————————————————————————— math ————————————————————————————— */

export const TAU = Math.PI * 2;

export function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

export function clamp01(v: number): number {
  return clamp(v, 0, 1);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Clamped progress of t between a and b. */
export function seg(t: number, a: number, b: number): number {
  if (b <= a) return t >= b ? 1 : 0;
  return clamp01((t - a) / (b - a));
}

export function smooth(v: number): number {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
}

export function smoother(v: number): number {
  const x = clamp01(v);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

export function easeInOut(v: number): number {
  const x = clamp01(v);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutCubic(v: number): number {
  const x = clamp01(v);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInCubic(v: number): number {
  const x = clamp01(v);
  return x * x * x;
}

export function easeOutBack(v: number, overshoot = 1.4): number {
  const x = clamp01(v);
  const c3 = overshoot + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + overshoot * Math.pow(x - 1, 2);
}

/** Smooth 0→1→0 envelope. */
export function windowEnv(t: number, start: number, end: number, fadeIn = 0.4, fadeOut = 0.4): number {
  if (t <= start || t >= end) return 0;
  const a = fadeIn <= 0 ? 1 : clamp01((t - start) / fadeIn);
  const b = fadeOut <= 0 ? 1 : clamp01((end - t) / fadeOut);
  return smooth(Math.min(a, b));
}

/** Short pulse centered at `at` with asymmetric rise/fall. */
export function pulse(t: number, at: number, rise: number, fall: number): number {
  if (t < at - rise || t > at + fall) return 0;
  if (t <= at) return smooth((t - (at - rise)) / rise);
  return smooth(1 - (t - at) / fall);
}

/** Positive modulo. */
export function mod(a: number, b: number): number {
  return ((a % b) + b) % b;
}

/** Piecewise keyframe interpolation. keys: [time, value][] sorted by time. */
export function keyframes(t: number, keys: ReadonlyArray<readonly [number, number]>, ease: (v: number) => number = smooth): number {
  if (keys.length === 0) return 0;
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i];
    const [t1, v1] = keys[i + 1];
    if (t <= t1) {
      const p = t1 <= t0 ? 1 : ease((t - t0) / (t1 - t0));
      return lerp(v0, v1, p);
    }
  }
  return keys[keys.length - 1][1];
}

/* ————————————————————————————— random / noise ————————————————————————————— */

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rngRange(rng: () => number, lo: number, hi: number): number {
  return lo + (hi - lo) * rng();
}

function hashInt(x: number, y: number, z: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export function hash3(x: number, y: number, z: number): number {
  return hashInt(Math.floor(x), Math.floor(y), Math.floor(z));
}

export function noise2(x: number, y: number, seed = 0): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hashInt(xi, yi, seed);
  const b = hashInt(xi + 1, yi, seed);
  const c = hashInt(xi, yi + 1, seed);
  const d = hashInt(xi + 1, yi + 1, seed);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}

export function fbm2(x: number, y: number, octaves = 4, seed = 0): number {
  let amp = 0.5;
  let freq = 1;
  let sum = 0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise2(x * freq, y * freq, seed + i * 17);
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / norm;
}

export function noise3(x: number, y: number, z: number, seed = 0): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const xf = x - xi;
  const yf = y - yi;
  const zf = z - zi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const w = zf * zf * (3 - 2 * zf);
  const n000 = hashInt(xi + seed * 31, yi, zi);
  const n100 = hashInt(xi + 1 + seed * 31, yi, zi);
  const n010 = hashInt(xi + seed * 31, yi + 1, zi);
  const n110 = hashInt(xi + 1 + seed * 31, yi + 1, zi);
  const n001 = hashInt(xi + seed * 31, yi, zi + 1);
  const n101 = hashInt(xi + 1 + seed * 31, yi, zi + 1);
  const n011 = hashInt(xi + seed * 31, yi + 1, zi + 1);
  const n111 = hashInt(xi + 1 + seed * 31, yi + 1, zi + 1);
  const x00 = lerp(n000, n100, u);
  const x10 = lerp(n010, n110, u);
  const x01 = lerp(n001, n101, u);
  const x11 = lerp(n011, n111, u);
  return lerp(lerp(x00, x10, v), lerp(x01, x11, v), w);
}

export function fbm3(x: number, y: number, z: number, octaves = 4, seed = 0): number {
  let amp = 0.5;
  let freq = 1;
  let sum = 0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise3(x * freq, y * freq, z * freq, seed + i * 13);
    norm += amp;
    amp *= 0.5;
    freq *= 2.07;
  }
  return sum / norm;
}

/* ————————————————————————————— colours ————————————————————————————— */

export function mixHex(a: number, b: number, t: number): number {
  const ca = new THREE.Color(a);
  const cb = new THREE.Color(b);
  ca.lerp(cb, clamp01(t));
  return ca.getHex();
}

export function jitterHex(hex: number, amount: number, rng: () => number): number {
  const c = new THREE.Color(hex);
  const f = 1 + (rng() - 0.5) * 2 * amount;
  c.multiplyScalar(f);
  return c.getHex();
}

/* ————————————————————————————— textures ————————————————————————————— */

export interface CanvasTextureOptions {
  repeat?: [number, number];
  nearest?: boolean;
  colorSpace?: THREE.ColorSpace;
}

export function makeCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  options: CanvasTextureOptions = {},
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  draw(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = options.colorSpace ?? THREE.SRGBColorSpace;
  texture.magFilter = options.nearest === false ? THREE.LinearFilter : THREE.NearestFilter;
  texture.minFilter = options.nearest === false ? THREE.LinearMipmapLinearFilter : THREE.NearestFilter;
  texture.generateMipmaps = options.nearest === false;
  if (options.repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(options.repeat[0], options.repeat[1]);
  }
  texture.needsUpdate = true;
  return texture;
}

export const FONT_SANS = '"Noto Sans CJK SC", "WenQuanYi Micro Hei", "Noto Sans", sans-serif';
export const FONT_SERIF = '"Noto Serif CJK SC", "Songti SC", "Noto Serif", serif';
export const FONT_MONO = '"Noto Sans Mono", "DejaVu Sans Mono", monospace';

/* ————————————————————————————— shared geometry / materials ————————————————————————————— */

export const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);

export interface StandardOptions {
  roughness?: number;
  metalness?: number;
  emissive?: number;
  emissiveIntensity?: number;
  transparent?: boolean;
  opacity?: number;
  map?: THREE.Texture;
  vertexColors?: boolean;
  side?: THREE.Side;
  depthWrite?: boolean;
  flatShading?: boolean;
  blending?: THREE.Blending;
}

const matCache = new Map<string, THREE.Material>();

function optionsKey(prefix: string, color: number, opts: Record<string, unknown>): string {
  return prefix + color.toString(16) + JSON.stringify(opts);
}

/** Cached standard material. */
export function mat(color: number, opts: StandardOptions = {}): THREE.MeshStandardMaterial {
  const key = optionsKey("std", color, {
    ...opts,
    map: opts.map ? opts.map.uuid : undefined,
  });
  const hit = matCache.get(key);
  if (hit) return hit as THREE.MeshStandardMaterial;
  const { map, ...rest } = opts;
  const m = new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.86,
    metalness: opts.metalness ?? 0.02,
    ...rest,
    ...(map ? { map } : {}),
  });
  matCache.set(key, m);
  return m;
}

export function matBasic(color: number, opts: Partial<THREE.MeshBasicMaterialParameters> = {}): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({ color, ...opts });
}

export function matEmissive(color: number, intensity = 2.2, opts: StandardOptions = {}): THREE.MeshStandardMaterial {
  return mat(color, { emissive: color, emissiveIntensity: intensity, roughness: 0.5, ...opts });
}

export interface BoxOpts {
  cast?: boolean;
  receive?: boolean;
  rx?: number;
  ry?: number;
  rz?: number;
  name?: string;
}

export function addBox(
  parent: THREE.Object3D,
  material: THREE.Material,
  size: [number, number, number],
  pos: [number, number, number],
  opts: BoxOpts = {},
): THREE.Mesh {
  const mesh = new THREE.Mesh(UNIT_BOX, material);
  mesh.scale.set(size[0], size[1], size[2]);
  mesh.position.set(pos[0], pos[1], pos[2]);
  if (opts.rx) mesh.rotation.x = opts.rx;
  if (opts.ry) mesh.rotation.y = opts.ry;
  if (opts.rz) mesh.rotation.z = opts.rz;
  mesh.castShadow = opts.cast ?? false;
  mesh.receiveShadow = opts.receive ?? false;
  if (opts.name) mesh.name = opts.name;
  parent.add(mesh);
  return mesh;
}

export function addBeam(
  parent: THREE.Object3D,
  material: THREE.Material,
  a: [number, number, number],
  b: [number, number, number],
  width: number,
  depth = width,
  opts: BoxOpts = {},
): THREE.Mesh {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const dir = vb.clone().sub(va);
  const len = dir.length();
  const mesh = new THREE.Mesh(UNIT_BOX, material);
  mesh.scale.set(width, len, depth);
  mesh.position.copy(va).add(vb).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = opts.cast ?? false;
  mesh.receiveShadow = opts.receive ?? false;
  parent.add(mesh);
  return mesh;
}

export function addPointLight(
  parent: THREE.Object3D,
  color: number,
  intensity: number,
  distance: number,
  pos: [number, number, number],
  opts: { castShadow?: boolean; decay?: number; shadowSize?: number; bias?: number } = {},
): THREE.PointLight {
  const light = new THREE.PointLight(color, intensity, distance, opts.decay ?? 2);
  light.position.set(...pos);
  light.castShadow = opts.castShadow ?? false;
  if (light.castShadow) {
    light.shadow.mapSize.set(opts.shadowSize ?? 1024, opts.shadowSize ?? 1024);
    light.shadow.bias = opts.bias ?? -0.002;
    light.shadow.radius = 3;
  }
  parent.add(light);
  return light;
}

export function addDirLight(
  parent: THREE.Object3D,
  color: number,
  intensity: number,
  pos: [number, number, number],
  target: [number, number, number] = [0, 0, 0],
  opts: { castShadow?: boolean; shadowSize?: number; left?: number; right?: number; top?: number; bottom?: number; near?: number; far?: number; bias?: number } = {},
): THREE.DirectionalLight {
  const light = new THREE.DirectionalLight(color, intensity);
  light.position.set(...pos);
  light.target.position.set(...target);
  parent.add(light);
  parent.add(light.target);
  if (opts.castShadow) {
    light.castShadow = true;
    light.shadow.mapSize.set(opts.shadowSize ?? 2048, opts.shadowSize ?? 2048);
    const cam = light.shadow.camera;
    cam.left = opts.left ?? -8;
    cam.right = opts.right ?? 8;
    cam.top = opts.top ?? 8;
    cam.bottom = opts.bottom ?? -8;
    cam.near = opts.near ?? 0.5;
    cam.far = opts.far ?? 40;
    cam.updateProjectionMatrix();
    light.shadow.bias = opts.bias ?? -0.0015;
    light.shadow.radius = 2.5;
  }
  return light;
}

/* ————————————————————————————— voxel particles ————————————————————————————— */

export interface ParticleSpec {
  origin: [number, number, number];
  velocity: [number, number, number];
  accel?: [number, number, number];
  /** birth time (absolute timeline seconds); for looping particles use offset. */
  birth: number;
  life: number;
  size: number;
  color: number;
  /** size multiplier reached at end of life (default 1). */
  grow?: number;
  /** if true, particle wraps every `life` seconds from `birth` (ambience / continuous). */
  loop?: boolean;
  spin?: [number, number, number];
  /** shrink only during the final portion of its life, 0..1, default 0.25 for bursts. */
  tail?: number;
  opacity?: number;
  /** drag coefficient (velocity decays exponentially). */
  drag?: number;
}

/**
 * A deterministic, seek-safe field of little cubes.
 * Every instance state is a pure function of absolute timeline time.
 */
export class VoxelParticles {
  readonly mesh: THREE.InstancedMesh;
  private specs: ParticleSpec[] = [];
  private dummy = new THREE.Object3D();
  private tmpColor = new THREE.Color();
  private capacity: number;

  constructor(parent: THREE.Object3D, capacity: number, material: THREE.Material) {
    this.capacity = capacity;
    this.mesh = new THREE.InstancedMesh(UNIT_BOX, material, capacity);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    parent.add(this.mesh);
    // park every instance at zero scale
    this.dummy.scale.setScalar(0);
    this.dummy.position.set(0, -9999, 0);
    this.dummy.updateMatrix();
    for (let i = 0; i < capacity; i++) {
      this.mesh.setMatrixAt(i, this.dummy.matrix);
      this.mesh.setColorAt(i, this.tmpColor.setHex(0xffffff));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  add(spec: ParticleSpec): this {
    if (this.specs.length >= this.capacity) return this;
    const idx = this.specs.length;
    this.specs.push(spec);
    this.mesh.setColorAt(idx, this.tmpColor.setHex(spec.color));
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    return this;
  }

  addMany(specs: ParticleSpec[]): this {
    for (const s of specs) this.add(s);
    return this;
  }

  update(time: number): void {
    const d = this.dummy;
    const count = this.specs.length;
    for (let i = 0; i < count; i++) {
      const p = this.specs[i];
      let age = time - p.birth;
      let alive = true;
      if (p.loop) {
        const period = p.life;
        age = mod(age, period);
        if (age < 0) age += period;
      } else if (age < 0 || age > p.life) {
        alive = false;
      }
      if (!alive) {
        d.position.set(0, -9999, 0);
        d.scale.setScalar(0);
        d.updateMatrix();
        this.mesh.setMatrixAt(i, d.matrix);
        continue;
      }
      const acc = p.accel ?? [0, 0, 0];
      const k = p.drag ? (1 - Math.exp(-p.drag * age)) / p.drag : age;
      const x = p.origin[0] + p.velocity[0] * k + 0.5 * acc[0] * age * age;
      const y = p.origin[1] + p.velocity[1] * k + 0.5 * acc[1] * age * age;
      const z = p.origin[2] + p.velocity[2] * k + 0.5 * acc[2] * age * age;
      const lifeT = clamp01(age / p.life);
      let scale = p.size * (1 + ((p.grow ?? 1) - 1) * lifeT);
      const tail = p.tail ?? 0.22;
      if (!p.loop && tail > 0 && lifeT > 1 - tail) {
        const rem = (1 - lifeT) / tail;
        scale *= lerp(0.15, 1, rem);
      }
      if (p.loop && tail > 0 && lifeT > 1 - 0.12) {
        const rem = (1 - lifeT) / 0.12;
        scale *= lerp(0.25, 1, rem);
      }
      d.position.set(x, y, z);
      d.rotation.set(
        (p.spin?.[0] ?? 0) * age,
        (p.spin?.[1] ?? 0) * age,
        (p.spin?.[2] ?? 0) * age,
      );
      d.scale.setScalar(scale);
      d.updateMatrix();
      this.mesh.setMatrixAt(i, d.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** Convenience: create a soft, non-shadowed particle material. */
export function particleMaterial(color = 0xffffff, opts: Partial<THREE.MeshBasicMaterialParameters> = {}): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    ...opts,
  });
}

/* ————————————————————————————— misc helpers ————————————————————————————— */

/** Hide/show a whole subtree. */
export function showGroup(group: THREE.Object3D, visible: boolean): void {
  group.visible = visible;
}

/** A palette of soft glow / sprite-free helpers. */
export function makeGlowTexture(inner = "rgba(255,238,200,0.95)", outer = "rgba(255,150,60,0)"): THREE.CanvasTexture {
  return makeCanvasTexture(64, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2);
    g.addColorStop(0, inner);
    g.addColorStop(0.25, inner.replace(/0\.95\)$/, "0.55)"));
    g.addColorStop(0.6, "rgba(255,140,60,0.16)");
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Create a glow mesh (additive plane) for sun, welding, lamps etc. */
export function makeGlowPlane(size: number, color = 0xffb060, opacity = 0.8): THREE.Mesh {
  const tex = makeGlowTexture(
    color === 0xffb060 ? "rgba(255,238,200,0.95)" : "rgba(200,240,255,0.95)",
    "rgba(255,150,60,0)",
  );
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color,
      side: THREE.DoubleSide,
    }),
  );
  return m;
}

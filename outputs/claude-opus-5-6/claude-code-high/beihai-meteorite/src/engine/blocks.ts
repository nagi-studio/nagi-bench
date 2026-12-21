import * as THREE from "three";

/** Deterministic randomness: every frame must be reproducible from its time. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash(...n: number[]): number {
  let h = 2166136261;
  for (const v of n) {
    h ^= Math.floor(v * 1000) | 0;
    h = Math.imul(h, 16777619);
    h ^= h >>> 13;
  }
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
}

/** Smooth 3D value noise for terrain and rock. */
export function noise3(x: number, y: number, z: number, seed = 0): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const f = (t: number) => t * t * (3 - 2 * t);
  const u = f(x - xi), v = f(y - yi), w = f(z - zi);
  const g = (a: number, b: number, c: number) => {
    let h = Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ Math.imul(c, 1540483477) ^ Math.imul(seed + 1, 974634777);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const L = (a: number, b: number, t: number) => a + (b - a) * t;
  return L(
    L(L(g(xi, yi, zi), g(xi + 1, yi, zi), u), L(g(xi, yi + 1, zi), g(xi + 1, yi + 1, zi), u), v),
    L(L(g(xi, yi, zi + 1), g(xi + 1, yi, zi + 1), u), L(g(xi, yi + 1, zi + 1), g(xi + 1, yi + 1, zi + 1), u), v),
    w,
  );
}

export type TileName = "plain" | "wood" | "brick" | "plaster" | "concrete" | "panel" | "floor" | "cloth";

const tiles = new Map<TileName, THREE.CanvasTexture>();

/** 32x32 greyscale pixel tiles, two metres across; vertex colour supplies the hue. */
export function tile(name: TileName): THREE.CanvasTexture {
  const cached = tiles.get(name);
  if (cached) return cached;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext("2d")!;
  const r = rng(name.length * 977 + name.charCodeAt(0) * 31 + name.charCodeAt(1));
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      let v = 0.93 + (r() - 0.5) * 0.1;
      if (name === "wood") {
        const plank = Math.floor(y / 6);
        v = 0.86 + hash(plank, 3) * 0.12 + (hash(plank, Math.floor(x / 5)) - 0.5) * 0.12 + (r() - 0.5) * 0.05;
        if (y % 6 === 5) v *= 0.62;
        if ((x + plank * 11) % 32 === 0) v *= 0.7;
      } else if (name === "brick") {
        const row = Math.floor(y / 4);
        const bx = Math.floor((x + (row % 2) * 4) / 8) % 4;
        v = 0.78 + hash(row, bx) * 0.2 + (r() - 0.5) * 0.08;
        if (y % 4 === 3 || (x + (row % 2) * 4) % 8 === 7) v = 0.52 + r() * 0.08;
      } else if (name === "plaster") {
        v = 0.9 + (noise3(x / 5, y / 5, 0) - 0.5) * 0.16 + (r() - 0.5) * 0.05;
      } else if (name === "concrete") {
        v = 0.84 + (noise3(x / 4, y / 4, 1) - 0.5) * 0.3 + (r() - 0.5) * 0.1;
        if (y === 0 || x === 0) v *= 0.75;
      } else if (name === "panel") {
        v = 0.94 + (r() - 0.5) * 0.04;
        if (x % 16 === 0 || y % 16 === 0) v = 0.62;
        if ((x % 16 === 2 || x % 16 === 14) && (y % 16 === 2 || y % 16 === 14)) v = 0.72;
      } else if (name === "floor") {
        v = 0.82 + hash(Math.floor(x / 8), Math.floor(y / 8)) * 0.14 + (r() - 0.5) * 0.06;
        if (x % 8 === 0 || y % 8 === 0) v = 0.58;
      } else if (name === "cloth") {
        v = 0.92 + ((x + y) % 2 ? 0.04 : -0.04) + (r() - 0.5) * 0.05;
      }
      const c = Math.max(0, Math.min(255, Math.round(v * 255)));
      ctx.fillStyle = `rgb(${c},${c},${c})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestMipmapLinearFilter;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  tiles.set(name, texture);
  return texture;
}

/**
 * The whole world shares two surfaces: matte block, and iron with a hard glint.
 * Few programs means cuts stay instant even on a software rasteriser.
 */
const matte = new THREE.MeshLambertMaterial({ vertexColors: true });
export const voxel = (): THREE.MeshLambertMaterial => matte;
export const iron = new THREE.MeshPhongMaterial({ vertexColors: true, specular: 0x2c3138, shininess: 14 });

export interface BoxOptions {
  /** Darken the lower vertices, a cheap grounded occlusion. */
  ao?: number;
  yaw?: number;
  pitch?: number;
  roll?: number;
  /** Multiplier on the texel density. */
  uv?: number;
  /** Swap texture axes, e.g. vertical planks. */
  turn?: boolean;
}

type V3 = [number, number, number];

const FACES: Array<{ n: V3; c: V3[]; u: 0 | 1 | 2; v: 0 | 1 | 2 }> = [
  { n: [1, 0, 0], c: [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], u: 2, v: 1 },
  { n: [-1, 0, 0], c: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], u: 2, v: 1 },
  { n: [0, 1, 0], c: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], u: 0, v: 2 },
  { n: [0, -1, 0], c: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], u: 0, v: 2 },
  { n: [0, 0, 1], c: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], u: 0, v: 1 },
  { n: [0, 0, -1], c: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], u: 0, v: 1 },
];

/** Accumulates world-textured boxes into one draw call. */
export class Blocks {
  private pos: number[] = [];
  private nor: number[] = [];
  private col: number[] = [];
  private uvs: number[] = [];
  private idx: number[] = [];

  /** Centre-positioned box. */
  box(x: number, y: number, z: number, w: number, h: number, d: number, color: number, o: BoxOptions = {}): this {
    const c = new THREE.Color().setHex(color);
    const m = new THREE.Matrix4();
    const rotated = Boolean(o.yaw || o.pitch || o.roll);
    if (rotated) m.makeRotationFromEuler(new THREE.Euler(o.pitch ?? 0, o.yaw ?? 0, o.roll ?? 0, "YXZ"));
    const dim: V3 = [w, h, d];
    const at: V3 = [x, y, z];
    const v = new THREE.Vector3();
    const k = (o.uv ?? 1) / 2;
    for (const face of FACES) {
      const base = this.pos.length / 3;
      for (const corner of face.c) {
        const l: V3 = [(corner[0] - 0.5) * w, (corner[1] - 0.5) * h, (corner[2] - 0.5) * d];
        v.set(l[0], l[1], l[2]);
        if (rotated) v.applyMatrix4(m);
        this.pos.push(v.x + x, v.y + y, v.z + z);
        v.set(face.n[0], face.n[1], face.n[2]);
        if (rotated) v.applyMatrix4(m);
        this.nor.push(v.x, v.y, v.z);
        const shade = o.ao && corner[1] === 0 ? 1 - o.ao : 1;
        this.col.push(c.r * shade, c.g * shade, c.b * shade);
        const uu = (l[face.u] + (rotated ? 0 : at[face.u]) + dim[face.u]) * k;
        const vv = (l[face.v] + (rotated ? 0 : at[face.v]) + dim[face.v]) * k;
        if (o.turn) this.uvs.push(vv, uu);
        else this.uvs.push(uu, vv);
      }
      this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    return this;
  }

  geometry(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uvs, 2));
    g.setIndex(this.idx);
    return g;
  }

  mesh(name: TileName = "plain", o: { cast?: boolean; receive?: boolean; material?: THREE.Material } = {}): THREE.Mesh {
    const mesh = new THREE.Mesh(this.geometry(), o.material ?? new THREE.MeshLambertMaterial({ map: tile(name), vertexColors: true }));
    mesh.castShadow = o.cast ?? true;
    mesh.receiveShadow = o.receive ?? true;
    return mesh;
  }
}

export type GlowMesh = THREE.Mesh<THREE.BoxGeometry, THREE.MeshBasicMaterial>;

/** Unlit HDR block, for lamps, screens and signal lights. */
export function glow(color: number, power: number, w: number, h: number, d: number): GlowMesh {
  const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) });
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
}

export function setGlow(mesh: GlowMesh, color: number, power: number): void {
  mesh.material.color.set(color).multiplyScalar(power);
}

/** Instanced cubes positioned from pure functions of time. */
export class Cubes {
  readonly mesh: THREE.InstancedMesh;
  private readonly m = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly e = new THREE.Euler();
  private readonly p = new THREE.Vector3();
  private readonly s = new THREE.Vector3();
  private readonly c = new THREE.Color();
  private n = 0;

  constructor(readonly max: number, material: THREE.Material, geometry: THREE.BufferGeometry = new THREE.BoxGeometry(1, 1, 1)) {
    this.mesh = new THREE.InstancedMesh(geometry, material, max);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.setColorAt(0, this.c.set(0xffffff));
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
  }

  begin(): void {
    this.n = 0;
  }

  add(x: number, y: number, z: number, size: number, color: THREE.ColorRepresentation, power = 1, rx = 0, ry = 0): void {
    if (this.n >= this.max || size <= 0.00001) return;
    this.p.set(x, y, z);
    this.s.setScalar(size);
    this.q.setFromEuler(this.e.set(rx, ry, rx * 0.7));
    this.mesh.setMatrixAt(this.n, this.m.compose(this.p, this.q, this.s));
    this.mesh.setColorAt(this.n, this.c.set(color).multiplyScalar(power));
    this.n++;
  }

  end(): void {
    this.mesh.count = this.n;
    this.mesh.visible = this.n > 0;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}

/** Slow dust in a light beam. */
export class Dust {
  readonly cubes: Cubes;
  private readonly seeds: Array<[number, number, number, number, number]>;

  constructor(count: number, private readonly centre: V3, private readonly span: V3, private readonly size: number, color: number, power = 1) {
    this.cubes = new Cubes(count, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), transparent: true, opacity: 0.5, depthWrite: false }));
    const r = rng(count * 13 + 5);
    this.seeds = Array.from({ length: count }, () => [r(), r(), r(), r(), r()]);
  }

  update(t: number): void {
    this.cubes.begin();
    const f = (v: number) => v - Math.floor(v);
    for (const [a, b, c, d, e] of this.seeds) {
      this.cubes.add(
        this.centre[0] + (f(a + t * 0.006 * (d - 0.5)) - 0.5) * this.span[0] + Math.sin(t * 0.3 + e * 6) * 0.05,
        this.centre[1] + (f(b - t * 0.008 * (0.3 + e)) - 0.5) * this.span[1],
        this.centre[2] + (f(c + t * 0.005 * (e - 0.5)) - 0.5) * this.span[2],
        this.size * (0.5 + d), 0xffffff, 1, a * 6 + t * 0.2, b * 6 + t * 0.15,
      );
    }
    this.cubes.end();
  }
}

/** Additive light shaft, drawn as nested four-sided frusta rather than a smooth cone. */
export function shaft(top: number, bottom: number, height: number, color: number, power: number): THREE.Group {
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const k = 1 - i * 0.28;
    const geo = new THREE.CylinderGeometry(top * k, bottom * k, height, 4, 1, true);
    geo.rotateY(Math.PI / 4);
    const n = geo.attributes.position!;
    const col: number[] = [];
    for (let j = 0; j < n.count; j++) {
      const v = n.getY(j) > 0 ? 1 : 0;
      col.push(v, v, v);
    }
    geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(power), vertexColors: true, transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = -height / 2;
    g.add(mesh);
  }
  return g;
}

import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial } from "@agentbench/voxel-kit";
import { hash } from "./units";

export type Colour = number;
export type ColourFn = (x: number, y: number, z: number) => Colour | null;

/** Multiply a colour's brightness (k > 1 brightens, k < 1 darkens). */
export function shade(hex: Colour, k: number): Colour {
  const r = Math.min(255, Math.round(((hex >> 16) & 255) * k));
  const g = Math.min(255, Math.round(((hex >> 8) & 255) * k));
  const b = Math.min(255, Math.round((hex & 255) * k));
  return (r << 16) | (g << 8) | b;
}

/** Linear blend between two colours. */
export function mix(a: Colour, b: Colour, t: number): Colour {
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * t);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * t);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * t);
  return (r << 16) | (g << 8) | bl;
}

/** Per-voxel brightness jitter so flat surfaces read as masonry, cloth or hull plating. */
export function speckle(hex: Colour, x: number, y: number, z: number, amount: number, seed = 0): Colour {
  return shade(hex, 1 + (hash(x, y, z, seed) - 0.5) * 2 * amount);
}

/** Smooth 3-D value noise in [0,1). */
export function noise3(x: number, y: number, z: number, seed = 0): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const h = (a: number, b: number, c: number) => hash(xi + a, yi + b, zi + c, seed);
  const x00 = h(0, 0, 0) + (h(1, 0, 0) - h(0, 0, 0)) * u;
  const x10 = h(0, 1, 0) + (h(1, 1, 0) - h(0, 1, 0)) * u;
  const x01 = h(0, 0, 1) + (h(1, 0, 1) - h(0, 0, 1)) * u;
  const x11 = h(0, 1, 1) + (h(1, 1, 1) - h(0, 1, 1)) * u;
  const y0 = x00 + (x10 - x00) * v;
  const y1 = x01 + (x11 - x01) * v;
  return y0 + (y1 - y0) * w;
}

/** Fractal noise in [0,1). */
export function fbm3(x: number, y: number, z: number, octaves = 4, seed = 0): number {
  let sum = 0, amp = 0.5, norm = 0, f = 1;
  for (let i = 0; i < octaves; i++) {
    sum += noise3(x * f, y * f, z * f, seed + i * 17) * amp;
    norm += amp;
    amp *= 0.5;
    f *= 2;
  }
  return sum / norm;
}

/**
 * A dense voxel grid that turns into one merged, face-culled geometry.
 * Everything that is not a figure — walls, machines, planets, props — is authored
 * through this so the whole film speaks one blocky language.
 */
export class VoxelGrid {
  readonly data: Int32Array;

  constructor(readonly sx: number, readonly sy: number, readonly sz: number) {
    this.data = new Int32Array(sx * sy * sz).fill(-1);
  }

  inside(x: number, y: number, z: number): boolean {
    return x >= 0 && y >= 0 && z >= 0 && x < this.sx && y < this.sy && z < this.sz;
  }

  private index(x: number, y: number, z: number): number {
    return (y * this.sz + z) * this.sx + x;
  }

  set(x: number, y: number, z: number, colour: Colour | null): this {
    if (this.inside(x, y, z)) this.data[this.index(x, y, z)] = colour === null ? -1 : colour;
    return this;
  }

  get(x: number, y: number, z: number): Colour | null {
    if (!this.inside(x, y, z)) return null;
    const value = this.data[this.index(x, y, z)];
    return value < 0 ? null : value;
  }

  /** Fill an inclusive box with a colour or a per-voxel colour function. */
  box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, colour: Colour | ColourFn): this {
    const ax = Math.max(0, Math.min(x0, x1)), bx = Math.min(this.sx - 1, Math.max(x0, x1));
    const ay = Math.max(0, Math.min(y0, y1)), by = Math.min(this.sy - 1, Math.max(y0, y1));
    const az = Math.max(0, Math.min(z0, z1)), bz = Math.min(this.sz - 1, Math.max(z0, z1));
    const fn = typeof colour === "function" ? colour : null;
    for (let y = ay; y <= by; y++) {
      for (let z = az; z <= bz; z++) {
        for (let x = ax; x <= bx; x++) {
          const c = fn ? fn(x, y, z) : (colour as Colour);
          if (c !== null) this.data[this.index(x, y, z)] = c;
        }
      }
    }
    return this;
  }

  /** Carve an inclusive box empty. */
  carve(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): this {
    const ax = Math.max(0, Math.min(x0, x1)), bx = Math.min(this.sx - 1, Math.max(x0, x1));
    const ay = Math.max(0, Math.min(y0, y1)), by = Math.min(this.sy - 1, Math.max(y0, y1));
    const az = Math.max(0, Math.min(z0, z1)), bz = Math.min(this.sz - 1, Math.max(z0, z1));
    for (let y = ay; y <= by; y++) {
      for (let z = az; z <= bz; z++) {
        for (let x = ax; x <= bx; x++) this.data[this.index(x, y, z)] = -1;
      }
    }
    return this;
  }

  /** Only the outer shell of a box (wall thickness 1). */
  shell(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, colour: Colour | ColourFn): this {
    const fn: ColourFn = typeof colour === "function" ? colour : () => colour;
    return this.box(x0, y0, z0, x1, y1, z1, (x, y, z) =>
      x === x0 || x === x1 || y === y0 || y === y1 || z === z0 || z === z1 ? fn(x, y, z) : null,
    );
  }

  geometry(voxel: number, anchor: "center" | "min" = "min"): THREE.BufferGeometry {
    return buildVoxelGeometry(
      { size: [this.sx, this.sy, this.sz], at: (x, y, z) => this.get(x, y, z) },
      { voxel, anchor },
    );
  }

  mesh(voxel: number, material?: THREE.Material, anchor: "center" | "min" = "min"): THREE.Mesh {
    const mesh = new THREE.Mesh(this.geometry(voxel, anchor), material ?? voxelMaterial());
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }
}

/** Unlit, over-bright material for lamps, windows, sparks and the sun (feeds the bloom pass). */
export function glowMaterial(strength = 1, options: THREE.MeshBasicMaterialParameters = {}): THREE.MeshBasicMaterial {
  const material = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: true, ...options });
  material.color.setScalar(strength);
  return material;
}

/** Cheap diffuse material for big matte surfaces: walls, floors, hulls, planets. */
export function lambertMaterial(options: THREE.MeshLambertMaterialParameters = {}): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({ vertexColors: true, ...options });
}

/** Thin tinted glass for cabinet panes and visors. */
export function glassMaterial(colour: number, opacity: number): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: colour,
    transparent: true,
    opacity,
    roughness: 0.08,
    metalness: 0.1,
    depthWrite: false,
  });
}

import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial } from "@agentbench/voxel-kit";
import { GLYPHS } from "./glyphs";

/** Deterministic hashes: nothing in the film uses Math.random. */
export function hash(x: number, y = 0, z = 0): number {
  let h = (x | 0) * 374761393 + (y | 0) * 668265263 + (z | 0) * 2147483647;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = Math.imul(h ^ (h >>> 16), 1103515245);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}

export function noise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const s = (v: number) => v * v * (3 - 2 * v);
  const u = s(x - xi), v = s(y - yi), w = s(z - zi);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (i: number, j: number, k: number) => hash(xi + i, yi + j, zi + k);
  return l(
    l(l(c(0, 0, 0), c(1, 0, 0), u), l(c(0, 1, 0), c(1, 1, 0), u), v),
    l(l(c(0, 0, 1), c(1, 0, 1), u), l(c(0, 1, 1), c(1, 1, 1), u), v),
    w,
  );
}

export function fbm(x: number, y: number, z: number, octaves = 4): number {
  let sum = 0, amp = 0.5, total = 0;
  for (let i = 0; i < octaves; i++) {
    sum += noise3(x, y, z) * amp;
    total += amp;
    amp *= 0.5;
    x = x * 2.03 + 11.7; y = y * 2.03 + 5.1; z = z * 2.03 + 3.3;
  }
  return sum / total;
}

/** Multiply a hex colour's value. */
export function shade(hex: number, k: number): number {
  const f = (s: number) => Math.max(0, Math.min(255, Math.round(((hex >> s) & 255) * k)));
  return (f(16) << 16) | (f(8) << 8) | f(0);
}
export function mixHex(a: number, b: number, k: number): number {
  const f = (s: number) => Math.round(((a >> s) & 255) * (1 - k) + ((b >> s) & 255) * k);
  return (f(16) << 16) | (f(8) << 8) | f(0);
}

export type Paint = number | ((x: number, y: number, z: number) => number | null);

export interface MeshOptions {
  voxel: number;
  /** Corner occlusion strength, 0..1. */
  ao?: number;
  anchor?: "center" | "min";
  /** Drop faces lying on the outside of the grid so cameras can sit beyond a wall. */
  open?: boolean;
  material?: THREE.Material;
}

/** A drawable voxel grid on top of the kit's mesher, with baked corner occlusion. */
export class Grid {
  readonly cells: Int32Array;
  constructor(readonly sx: number, readonly sy: number, readonly sz: number) {
    this.cells = new Int32Array(sx * sy * sz).fill(-1);
  }
  private i(x: number, y: number, z: number): number {
    return (y * this.sz + z) * this.sx + x;
  }
  get(x: number, y: number, z: number): number {
    if (x < 0 || y < 0 || z < 0 || x >= this.sx || y >= this.sy || z >= this.sz) return -1;
    return this.cells[this.i(x, y, z)]!;
  }
  set(x: number, y: number, z: number, c: number | null): this {
    if (x < 0 || y < 0 || z < 0 || x >= this.sx || y >= this.sy || z >= this.sz) return this;
    this.cells[this.i(x, y, z)] = c === null ? -1 : c;
    return this;
  }
  /** Fill from a corner with an extent, all in voxels. */
  box(x: number, y: number, z: number, w: number, h: number, d: number, paint: Paint | null, grain = 0.06): this {
    for (let j = y; j < y + h; j++)
      for (let k = z; k < z + d; k++)
        for (let i = x; i < x + w; i++) {
          if (paint === null) this.set(i, j, k, null);
          else if (typeof paint === "function") {
            const c = paint(i, j, k);
            if (c !== null) this.set(i, j, k, c);
          } else this.set(i, j, k, shade(paint, 1 + (hash(i, j, k) - 0.5) * 2 * grain));
        }
    return this;
  }
  geometry(o: MeshOptions): THREE.BufferGeometry {
    const geo = buildVoxelGeometry(
      { size: [this.sx, this.sy, this.sz], at: (x, y, z) => { const c = this.get(x, y, z); return c < 0 ? null : c; } },
      { voxel: o.voxel, anchor: o.anchor ?? "center" },
    );
    const centre = (o.anchor ?? "center") === "center";
    const off = centre ? [this.sx / 2, this.sy / 2, this.sz / 2] : [0, 0, 0];
    const P = geo.attributes.position as THREE.BufferAttribute;
    const N = geo.attributes.normal as THREE.BufferAttribute;
    const C = geo.attributes.color as THREE.BufferAttribute;
    const ao = o.ao ?? 0.5;
    if (ao > 0) {
      for (let v = 0; v < P.count; v++) {
        const g = [
          Math.round(P.getX(v) / o.voxel + off[0]!),
          Math.round(P.getY(v) / o.voxel + off[1]!),
          Math.round(P.getZ(v) / o.voxel + off[2]!),
        ];
        const n = [N.getX(v), N.getY(v), N.getZ(v)];
        const axis = n[0] ? 0 : n[1] ? 1 : 2;
        const a = (axis + 1) % 3, b = (axis + 2) % 3;
        let solid = 0;
        for (const da of [0, -1]) for (const db of [0, -1]) {
          const c = [0, 0, 0];
          c[axis] = n[axis]! > 0 ? g[axis]! : g[axis]! - 1;
          c[a] = g[a]! + da;
          c[b] = g[b]! + db;
          if (this.get(c[0]!, c[1]!, c[2]!) >= 0) solid++;
        }
        const k = 1 - ao * Math.min(1, solid / 3);
        C.setXYZ(v, C.getX(v) * k, C.getY(v) * k, C.getZ(v) * k);
      }
    }
    if (o.open) {
      const src = geo.index!.array;
      const keep: number[] = [];
      const size = [this.sx, this.sy, this.sz];
      for (let f = 0; f < src.length; f += 6) {
        const v = src[f]!;
        const n = [N.getX(v), N.getY(v), N.getZ(v)];
        const axis = n[0] ? 0 : n[1] ? 1 : 2;
        const p = Math.round((axis === 0 ? P.getX(v) : axis === 1 ? P.getY(v) : P.getZ(v)) / o.voxel + off[axis]!);
        if ((p === 0 && n[axis]! < 0) || (p === size[axis] && n[axis]! > 0)) continue;
        for (let q = 0; q < 6; q++) keep.push(src[f + q]!);
      }
      geo.setIndex(keep);
    }
    return geo;
  }
  mesh(o: MeshOptions): THREE.Mesh {
    const m = new THREE.Mesh(this.geometry(o), o.material ?? matte());
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }
}

/**
 * Split a big static mesh into cells that share one vertex buffer, so close-ups
 * only pay for the walls they can see.
 */
export function chunked(mesh: THREE.Mesh, cell: number): THREE.Group {
  const geo = mesh.geometry as THREE.BufferGeometry;
  const P = geo.attributes.position as THREE.BufferAttribute, index = geo.index!.array;
  const bins = new Map<string, number[]>();
  for (let f = 0; f < index.length; f += 6) {
    const a = index[f]!, c = index[f + 2]!;
    const k = [P.getX(a) + P.getX(c), P.getY(a) + P.getY(c), P.getZ(a) + P.getZ(c)].map((v) => Math.floor(v / 2 / cell)).join();
    let bin = bins.get(k);
    if (!bin) bins.set(k, (bin = []));
    for (let q = 0; q < 6; q++) bin.push(index[f + q]!);
  }
  const root = new THREE.Group(), v = new THREE.Vector3();
  for (const bin of bins.values()) {
    const part = new THREE.BufferGeometry();
    for (const name of ["position", "normal", "color"]) part.setAttribute(name, geo.attributes[name]!);
    part.setIndex(bin);
    const box = new THREE.Box3();
    for (const i of bin) box.expandByPoint(v.fromBufferAttribute(P, i));
    part.boundingBox = box;
    part.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const m = new THREE.Mesh(part, mesh.material);
    m.receiveShadow = mesh.receiveShadow;
    root.add(m);
  }
  root.position.copy(mesh.position);
  root.rotation.copy(mesh.rotation);
  return root;
}

/** Cheap matte block material shared by everything that is not a figure. */
export function matte(o: THREE.MeshLambertMaterialParameters = {}): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({ vertexColors: true, ...o });
}
export function metal(roughness = 0.42, metalness = 0.35): THREE.MeshStandardMaterial {
  return voxelMaterial({ roughness, metalness });
}
/** Unlit block colour for practical lights and screens. */
export function glow(hex: number, intensity = 1): THREE.MeshBasicMaterial {
  const m = new THREE.MeshBasicMaterial();
  m.color.setHex(hex).multiplyScalar(intensity);
  return m;
}

export function boxMesh(w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}

/** Turn a baked bitmap into a one-voxel-deep plate of letter blocks. */
export function glyphGeometry(key: string, voxel: number, depth = 1): THREE.BufferGeometry {
  const rows = GLYPHS[key]!;
  const g = new Grid(rows[0]!.length, rows.length, depth);
  rows.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === "#") for (let z = 0; z < depth; z++) g.set(x, rows.length - 1 - y, z, 0xffffff);
  }));
  return g.geometry({ voxel, ao: 0 });
}
export function glyphMesh(key: string, voxel: number, mat: THREE.Material, depth = 1): THREE.Mesh {
  return new THREE.Mesh(glyphGeometry(key, voxel, depth), mat);
}

/** Small lumpy iron meteorite. Radius in voxels; r in metres. */
export function meteorite(seed: number, radius: number, metres: number, cut = false): THREE.Mesh {
  const n = Math.ceil(radius * 1.3) * 2;
  const g = new Grid(n, n, n);
  const c = n / 2;
  const sq = [1 + hash(seed, 1) * 0.12, 0.8 + hash(seed, 2) * 0.12, 0.92 + hash(seed, 3) * 0.12];
  // Regmaglypts: the thumbprint dents that ablation leaves in iron.
  const dents = Array.from({ length: 11 }, (_, i) => {
    const a = hash(seed, i, 5) * Math.PI * 2, y = hash(seed, i, 6) * 2 - 1, r = Math.sqrt(1 - y * y);
    return [Math.cos(a) * r, y, Math.sin(a) * r, 0.24 + hash(seed, i, 7) * 0.3] as const;
  });
  for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) {
    const dx = (x + 0.5 - c) / radius / sq[0]!, dy = (y + 0.5 - c) / radius / sq[1]!, dz = (z + 0.5 - c) / radius / sq[2]!;
    const d = Math.hypot(dx, dy, dz) || 1e-3;
    let lim = 0.82 + (fbm(dx * 1.6 + seed * 9, dy * 1.6, dz * 1.6, 3) - 0.5) * 0.75;
    let dent = 0;
    for (const [ax, ay, az, w] of dents) {
      const a = Math.acos(Math.max(-1, Math.min(1, (dx * ax + dy * ay + dz * az) / d)));
      if (a < w) dent = Math.max(dent, 1 - a / w);
    }
    lim -= dent * 0.17;
    if (d > lim) continue;
    const rust = fbm(dx * 3 + 40 + seed, dy * 3, dz * 3, 3);
    // Crossing lamellae stand in for the Widmanstätten figure on worn patches.
    const lam = (x + y + seed) % 5 === 0 || (x - z + 60) % 6 === 0;
    let col = mixHex(0x4a4746, 0x7a4a30, Math.max(0, Math.min(1, (rust - 0.45) * 3.4)));
    if (lam && rust < 0.5) col = 0x99968f;
    if (dent > 0.2) col = shade(col, 1 - dent * 0.45);
    if (cut && lam) col = 0xb8b4aa;
    g.set(x, y, z, shade(col, 0.85 + hash(x, y, z + seed) * 0.3));
  }
  return g.mesh({ voxel: metres / radius, ao: 0.45, material: metal(0.5, 0.25) });
}

/** Blocky cylinder lying along +Z. */
export function rod(diameter: number, length: number, voxel: number, paint: (z: number, edge: boolean) => number | null): THREE.BufferGeometry {
  const g = new Grid(diameter, diameter, length);
  const c = diameter / 2;
  for (let y = 0; y < diameter; y++) for (let x = 0; x < diameter; x++) {
    const d = Math.hypot(x + 0.5 - c, y + 0.5 - c);
    if (d > c + 0.1) continue;
    for (let z = 0; z < length; z++) {
      const p = paint(z, d > c - 1.1);
      if (p !== null) g.set(x, y, z, shade(p, 0.9 + hash(x, y, z) * 0.2));
    }
  }
  return g.geometry({ voxel, ao: 0 });
}

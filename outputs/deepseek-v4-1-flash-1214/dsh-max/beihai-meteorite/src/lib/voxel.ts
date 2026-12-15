import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelModel, voxelSphere } from "@agentbench/voxel-kit";
import { mulberry32, jitterHex, hash3 } from "./util";

/** Sparse voxel art builder that compiles into one face-culled vertex-coloured mesh. */
export class VoxelGrid {
  private cells = new Map<string, number>();
  private minX = Infinity;
  private minY = Infinity;
  private minZ = Infinity;
  private maxX = -Infinity;
  private maxY = -Infinity;
  private maxZ = -Infinity;

  private static key(x: number, y: number, z: number): string {
    return `${x},${y},${z}`;
  }

  set(x: number, y: number, z: number, color: number | null): this {
    const k = VoxelGrid.key(x, y, z);
    if (color === null) {
      this.cells.delete(k);
      return this;
    }
    this.cells.set(k, color);
    if (x < this.minX) this.minX = x;
    if (y < this.minY) this.minY = y;
    if (z < this.minZ) this.minZ = z;
    if (x > this.maxX) this.maxX = x;
    if (y > this.maxY) this.maxY = y;
    if (z > this.maxZ) this.maxZ = z;
    return this;
  }

  /** Inclusive box fill. */
  box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, color: number | ((x: number, y: number, z: number) => number)): this {
    const ax = Math.min(x0, x1);
    const bx = Math.max(x0, x1);
    const ay = Math.min(y0, y1);
    const by = Math.max(y0, y1);
    const az = Math.min(z0, z1);
    const bz = Math.max(z0, z1);
    for (let x = ax; x <= bx; x++) {
      for (let y = ay; y <= by; y++) {
        for (let z = az; z <= bz; z++) {
          this.set(x, y, z, typeof color === "function" ? color(x, y, z) : color);
        }
      }
    }
    return this;
  }

  clearBox(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): this {
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) {
      for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) {
        for (let z = Math.min(z0, z1); z <= Math.max(z0, z1); z++) {
          this.cells.delete(VoxelGrid.key(x, y, z));
        }
      }
    }
    return this;
  }

  get count(): number {
    return this.cells.size;
  }

  build(voxel = 1, options: { anchor?: "center" | "min" } = {}): THREE.BufferGeometry {
    if (this.cells.size === 0) return new THREE.BufferGeometry();
    const sx = this.maxX - this.minX + 1;
    const sy = this.maxY - this.minY + 1;
    const sz = this.maxZ - this.minZ + 1;
    const ox = this.minX;
    const oy = this.minY;
    const oz = this.minZ;
    const cells = this.cells;
    const geometry = buildVoxelGeometry(
      {
        size: [sx, sy, sz],
        at(x, y, z) {
          return cells.get(VoxelGrid.key(x + ox, y + oy, z + oz)) ?? null;
        },
      },
      { voxel, anchor: options.anchor ?? "center" },
    );
    return geometry;
  }

  buildMesh(voxel = 1, material?: THREE.Material, options: { anchor?: "center" | "min" } = {}): THREE.Mesh {
    const geo = this.build(voxel, options);
    const mesh = new THREE.Mesh(geo, material ?? voxelMaterial({ roughness: 0.9, metalness: 0.02 }));
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    return mesh;
  }
}

/* ————————————————————— meteorite vocabulary ————————————————————— */

export const METEOR_COLOURS = [0x3c332c, 0x4b4036, 0x2c2825, 0x5d5046, 0x6f6254, 0x79654f];

/** Irregular little blocky rock, surface only (cheap), with metal flecks. */
export function meteorGeometry(seed: number, radius = 3, voxel = 1): THREE.BufferGeometry {
  const rng = mulberry32(seed * 977 + 13);
  const span = Math.ceil(radius) * 3 + 1;
  const centre = span / 2;
  return buildVoxelGeometry(
    {
      size: [span, span, span],
      at(x, y, z) {
        const dx = x + 0.5 - centre;
        const dy = y + 0.5 - centre;
        const dz = z + 0.5 - centre;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) / radius;
        // lumpy silhouette
        const lump = 0.16 * Math.sin(x * 1.7 + seed) + 0.13 * Math.cos(y * 1.9 + seed * 0.7) + 0.12 * Math.sin(z * 2.3 + seed * 0.3);
        if (dist > 0.94 + lump) return null;
        if (dist > 0.72 && rng() < 0.22) return null;
        // keep only the outer shell – these rocks are never sliced open
        if (dist < 0.55) return null;
        const r = rng();
        let c: number;
        if (r < 0.08) c = 0x9a9388; // nickel-iron fleck
        else if (r < 0.14) c = 0xa2704d; // rust
        else if (r < 0.36) c = 0x2a2522;
        else if (r < 0.62) c = 0x43392f;
        else if (r < 0.82) c = 0x574b3f;
        else c = 0x655647;
        const f = 0.86 + hash3(x + seed, y, z + seed * 2) * 0.32;
        return jitterHex(c, 0.08, () => (f - 0.86) / 0.32);
      },
    },
    { voxel, anchor: "center" },
  );
}

export function meteorMaterial(opts: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial {
  return voxelMaterial({ roughness: 0.74, metalness: 0.28, ...opts });
}

/**
 * A little voxel prism used for “pencil-thin” meteorite rods.
 * Built as an extruded 3×3 cross-section with corners shaved off.
 */
export function rodGeometry(length = 7, cross = 3, seed = 1): THREE.BufferGeometry {
  const grid = new VoxelGrid();
  const rng = mulberry32(seed * 131 + 7);
  const half = Math.floor(cross / 2);
  for (let z = 0; z < length; z++) {
    for (let x = -half; x <= half; x++) {
      for (let y = -half; y <= half; y++) {
        const corner = Math.abs(x) === half && Math.abs(y) === half;
        if (corner && cross >= 3) continue;
        const r = rng();
        const c = r < 0.12 ? 0x928b7e : r < 0.35 ? 0x2c2724 : r < 0.68 ? 0x463c33 : 0x5a4d41;
        // tiny bevel on the ends: shave the last layer's outer ring
        if ((z === 0 || z === length - 1) && Math.abs(x) + Math.abs(y) === half + (cross > 2 ? 1 : 0)) continue;
        grid.set(x, y, z, c);
      }
    }
  }
  return grid.build(1, { anchor: "center" });
}

/** Collect a few tiny shard particles for meteorite debris. */
export function debrisSpecs(
  origin: [number, number, number],
  count: number,
  seed: number,
  opts: { speed?: number; size?: number; birth?: number; life?: number; up?: number; spread?: number } = {},
) {
  const rng = mulberry32(seed * 733 + 3);
  const out = [];
  const speed = opts.speed ?? 1.4;
  const size = opts.size ?? 0.02;
  const birth = opts.birth ?? 0;
  const life = opts.life ?? 1.2;
  const up = opts.up ?? 1;
  const spread = opts.spread ?? 1;
  for (let i = 0; i < count; i++) {
    const a = rng() * Math.PI * 2;
    const h = (rng() - 0.5) * spread;
    out.push({
      origin: [origin[0] + (rng() - 0.5) * 0.12, origin[1] + (rng() - 0.5) * 0.08, origin[2] + (rng() - 0.5) * 0.1] as [number, number, number],
      velocity: [Math.cos(a) * speed * rng(), up * speed * (0.3 + rng() * 0.9), Math.sin(a) * speed * rng() + h] as [number, number, number],
      accel: [0, -4.2, 0] as [number, number, number],
      birth,
      life: life * (0.55 + rng() * 0.6),
      size: size * (0.6 + rng() * 0.8),
      color: rng() < 0.2 ? 0x8b8378 : rng() < 0.5 ? 0x3b332c : 0x54473c,
      spin: [rng() * 6, rng() * 7, rng() * 5] as [number, number, number],
      tail: 0.3,
    });
  }
  return out;
}

export { voxelModel, voxelSphere, buildVoxelGeometry, voxelMaterial };

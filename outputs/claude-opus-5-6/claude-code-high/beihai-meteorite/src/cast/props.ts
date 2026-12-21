import * as THREE from "three";
import { buildVoxelGeometry, voxelModel } from "@agentbench/voxel-kit";
import { hash, iron, noise3, voxel } from "../engine/blocks";

export type StoneKind = "iron" | "cut" | "stony" | "pallasite" | "mars" | "ash";

/** Crossed bright lamellae at 0/60/120 degrees: the Widmanstätten figure. */
function lamella(u: number, v: number, seed: number): number {
  let best = 0;
  for (let k = 0; k < 3; k++) {
    const a = (k * Math.PI) / 3 + 0.3;
    const along = u * Math.cos(a) + v * Math.sin(a);
    const across = -u * Math.sin(a) + v * Math.cos(a);
    const band = Math.floor(across / 1.5 + hash(k, seed) * 3);
    if (hash(band, k, seed) > 0.6 && noise3(along / 7, band * 3.1, k * 9, seed) > 0.3) best = Math.max(best, 0.45 + hash(band, k) * 0.55);
  }
  return best;
}

const mixHex = (a: number, b: number, t: number) => new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();

export function stone(kind: StoneKind, radius: number, voxel: number, seed = 1): THREE.BufferGeometry {
  const span = Math.ceil(radius * 1.25) * 2;
  const c = span / 2;
  const cutAt = radius * 0.42;
  return buildVoxelGeometry({
    size: [span, span, span],
    at(x, y, z) {
      const dx = x + 0.5 - c, dy = (y + 0.5 - c) * 1.16, dz = (z + 0.5 - c) * 1.06;
      const d = Math.hypot(dx, dy, dz);
      const bump = (noise3(x / radius * 2.1, y / radius * 2.1, z / radius * 2.1, seed) - 0.5) * radius * 0.62;
      if (d > radius * 0.86 + bump) return null;
      const n = hash(x, y, z, seed);
      const pit = noise3(x / 2.6, y / 2.6, z / 2.6, seed + 4);
      if (kind === "cut" && dz > cutAt) return null;
      if (kind === "cut" && dz > cutAt - 1.1) {
        const edge = d > radius * 0.8 + bump;
        const l = lamella(dx, dy, seed);
        return edge ? 0x3b2f28 : mixHex(0x3d434c, 0xb4bcc4, l * 0.9 + n * 0.08);
      }
      switch (kind) {
        case "iron":
        case "cut":
          return n > 0.965 ? 0x9aa3ad : mixHex(0x201d1e, 0x54493f, pit * 0.8 + n * 0.2);
        case "pallasite":
          return pit > 0.5 ? mixHex(0x8a8a2c, 0xc9b648, n) : mixHex(0x45484e, 0x7d828a, n);
        case "mars":
          return mixHex(0x6b3a2a, 0xa1604a, pit * 0.7 + n * 0.3);
        case "ash":
          return mixHex(0x8c8a84, 0xc2beb4, pit * 0.6 + n * 0.4);
        default:
          return mixHex(0x3a332e, 0x77695a, pit * 0.7 + n * 0.3);
      }
    },
  }, { voxel });
}

export const ironMaterial = () => iron;

/** A turned slug of meteorite; long axis = Y. */
export function slug(voxel: number, seed = 1, length = 18): THREE.BufferGeometry {
  return buildVoxelGeometry({
    size: [8, length, 8],
    at(x, y, z) {
      const dx = Math.abs(x - 3.5), dz = Math.abs(z - 3.5);
      if (dx + dz > 5.2) return null;
      const l = lamella((x + z) * 1.1, y, seed);
      const end = y === 0 || y === length - 1;
      return mixHex(end ? 0x596069 : 0x33383f, 0xa9b1b9, l * 0.8 + hash(x, y, z, seed) * 0.16);
    },
  }, { voxel });
}

/** Caseless round body: a pressed block of propellant. Long axis = Y. */
export function propellant(voxel: number): THREE.BufferGeometry {
  return buildVoxelGeometry({
    size: [10, 16, 10],
    at(x, y, z) {
      const corner = (x === 0 || x === 9) && (z === 0 || z === 9);
      if (corner) return null;
      if (y === 15 && (x === 0 || x === 9 || z === 0 || z === 9)) return null;
      if (y < 2) return mixHex(0x7c4a24, 0x9a6232, hash(x, y, z));
      if (y === 4) return 0x4c4a36;
      return mixHex(0x8a8460, 0xa39c74, hash(x, y, z));
    },
  }, { voxel });
}

/** Factory copper projectile: stepped ogive, long axis = Y. */
export function copperHead(voxel: number): THREE.BufferGeometry {
  const r = [3.9, 3.9, 3.9, 3.9, 3.9, 3.9, 3.7, 3.6, 3.3, 3.0, 2.6, 2.1, 1.6, 1.0];
  return buildVoxelGeometry({
    size: [8, r.length, 8],
    at(x, y, z) {
      if (Math.hypot(x - 3.5, z - 3.5) > r[y]!) return null;
      return mixHex(0xa8622e, 0xdb9350, hash(x, y, z) * 0.35 + (x < 3 ? 0.6 : 0.15));
    },
  }, { voxel });
}

export interface PistolProp {
  root: THREE.Group;
  clip: THREE.Mesh;
  slide: THREE.Mesh;
  scope: THREE.Group;
  muzzle: THREE.Object3D;
}

/** Type 2010 service pistol, in figure pixels, barrel along +Z, grip at the origin. */
export function pistol(): PistolProp {
  const V = 0.5;
  const palette = { "#": 0x4b525d, "+": 0x6c7582, g: 0x34363c, o: 0x0c0d10, w: 0x99a2ae, r: 0xb3432e };
  const frameOut = [
    "....................",
    "....................",
    "....................",
    "..################..",
    ".gggggg#.......###..",
    ".ggggg.#..#.........",
    ".ggggg.####.........",
    "ggggg...............",
    "ggggg...............",
    "ggggg...............",
    "ggggg...............",
  ];
  const slideOut = [
    "....................",
    "...w...........w....",
    "..++++++++++++++++..",
    "..#+#+##########oo..",
  ];
  const root = new THREE.Group();
  const mat = voxel();
  const frame = new THREE.Mesh(voxelModel({ palette, layers: [frameOut, frameOut, frameOut, frameOut], voxel: V }), mat);
  frame.position.set(0, 0.6, 3.6);
  const slide = new THREE.Mesh(voxelModel({ palette, layers: [slideOut, slideOut, slideOut, slideOut].map((s) => s.slice(1)), voxel: V }), mat);
  slide.position.set(0, 2.4, 3.6);
  const clipRows = ["wwww", "ffff", "ffff", "ffff", "ffff", "ffff", "gggg"];
  const clip = new THREE.Mesh(voxelModel({ palette: { ...palette, f: 0x5a626e }, layers: [clipRows, clipRows, clipRows], voxel: V }), mat);
  clip.position.set(0, -0.6, 0);
  const scope = scopeProp();
  scope.position.set(0, 4.3, 3.6);
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 2.2, 8.8);
  root.add(frame, slide, clip, scope, muzzle);
  root.traverse((o) => { o.castShadow = true; });
  return { root, clip, slide, scope, muzzle };
}

/** Rifle sight on a magnetic foot, in figure pixels, looking along +Z. */
export function scopeProp(): THREE.Group {
  const g = new THREE.Group();
  const V = 0.5;
  const outer = [
    "..............",
    "kkk........kkk",
    "kkk........kkk",
    "..............",
  ];
  const inner = [
    "kkk........kkk",
    "lkkkkkbbkkkkkL",
    "lkkkkkbbkkkkkL",
    "kkk........kkk",
  ];
  const foot = ["......mm......"];
  const palette = { k: 0x3c424c, b: 0x5b6370, l: 0x2b3c55, L: 0x86b8e0, m: 0x9aa3b0 };
  const pad = (rows: string[]) => [...rows, ...foot];
  const empty = ["..............", "..............", "..............", ".............."];
  const layers = [outer, inner, inner, outer].map((l, i) => (i === 0 || i === 3 ? [...l, empty[0]!] : pad(l)));
  g.add(new THREE.Mesh(voxelModel({ palette, layers, voxel: V }), voxel()));
  return g;
}

export function spareClip(): THREE.Mesh {
  const rows = ["wwww", "ffff", "ffff", "ffff", "ffff", "ffff", "gggg"];
  return new THREE.Mesh(voxelModel({ palette: { w: 0x9aa3b0, f: 0x5a626e, g: 0x1c1d21 }, layers: [rows, rows, rows], voxel: 0.5 }), voxel());
}

/** Jet pack for `anchors.back`, in figure pixels. */
export function jetpack(shell: number, trim: number): THREE.Mesh {
  const a = [
    "ssssssss",
    "ssssssss",
    "sdssssds",
    "sdsttsds",
    "sdsttsds",
    "sdssssds",
    "ssssssss",
    "nn....nn",
  ];
  const b = a.map((r) => r.replace(/[dt]/g, "s"));
  return new THREE.Mesh(
    voxelModel({ palette: { s: shell, d: 0x3a414e, t: trim, n: 0x20242c }, layers: [a, b, b], axis: "z", voxel: 1 }).translate(0, 0, -1.4),
    voxel(),
  );
}

export function glove(): THREE.Mesh {
  const a = [".mmmm.", ".cccc.", ".gggg.", ".gggg.", "tgggg.", "tgdgd.", ".gdgd."];
  const b = [".mmmm.", ".cccc.", ".gggg.", ".gggg.", ".gggg.", ".gdgd.", ".gdgd."];
  return new THREE.Mesh(voxelModel({ palette: { m: 0xd9b46a, c: 0xb4bcc8, g: 0x7d8798, d: 0x646d7c, t: 0x7d8798 }, layers: [b, a, a, b], axis: "z", voxel: 1 }), voxel());
}

/** Tea bowl with a drawn blue rim. Origin at its centre. */
export function teacup(voxel: number): THREE.BufferGeometry {
  return buildVoxelGeometry({
    size: [10, 8, 10],
    at(x, y, z) {
      const d = Math.hypot(x - 4.5, z - 4.5);
      const outer = [2.6, 3.4, 4.0, 4.4, 4.7, 4.9, 4.9, 4.9][y]!;
      if (d > outer) return null;
      if (y >= 2 && d < outer - 1.05) return y < 6 ? 0x8a5a1e : null;
      return y === 7 || y === 2 ? 0x3d5f93 : 0xe9e4d8;
    },
  }, { voxel });
}

export function teapot(voxel: number): THREE.BufferGeometry {
  return buildVoxelGeometry({
    size: [22, 13, 12],
    at(x, y, z) {
      const dx = x - 10.5, dz = z - 5.5;
      const r = [4, 5, 5.7, 5.9, 5.9, 5.6, 5, 4.2, 3, 0, 0, 0, 0][y]!;
      const clay = mixHex(0x5c2f22, 0x7d4331, hash(x, y, z));
      if (y < 9 && Math.hypot(dx, dz) <= r) return clay;
      if (y >= 9 && y < 11 && Math.hypot(dx, dz) < 1.6) return clay;
      if (Math.abs(dz) < 1 && dx > 4 && x < 20 && Math.abs(y - (dx * 0.8 - 1)) < 1.3) return clay;
      if (Math.abs(dz) < 1 && dx < -5 && dx > -9.5 && y > 1 && y < 9 && (dx < -8 || y === 2 || y === 8)) return clay;
      return null;
    },
  }, { voxel });
}

export function radioSet(voxel: number): THREE.BufferGeometry {
  return buildVoxelGeometry({
    size: [26, 16, 9],
    at(x, y, z) {
      if (z < 8) return mixHex(0x5a3820, 0x74492a, hash(x, Math.floor(y / 3), 0) * 0.8);
      if (x > 1 && x < 15 && y > 2 && y < 14) return (x + y) % 2 ? 0x2d2118 : 0xa58a5a;
      if (x > 16 && x < 24 && y > 8 && y < 14) return 0xe9b45c;
      if ((x === 18 || x === 22) && y > 3 && y < 7) return 0xd8c79c;
      return x === 0 || x === 25 || y === 0 || y === 15 ? 0x3f2616 : 0x6a4326;
    },
  }, { voxel });
}

/** Loupe: a stepped brass ring and handle lying in the XY plane. */
export function loupe(voxel: number): THREE.BufferGeometry {
  return buildVoxelGeometry({
    size: [28, 48, 2],
    at(x, y) {
      const d = Math.hypot(x - 13.5, y - 33.5);
      if (d < 13.9 && d > 11.6) return x < 10 ? 0xd9b469 : 0xa67f3c;
      if (x > 11 && x < 16 && y < 20) return y > 16 ? 0xc79c50 : mixHex(0x3a2115, 0x55321f, hash(x, y));
      return null;
    },
  }, { voxel });
}

export function pliers(voxel: number): THREE.BufferGeometry {
  return buildVoxelGeometry({
    size: [20, 46, 5],
    at(x, y, z) {
      const cx = 9.5;
      const o = Math.abs(x - cx);
      if (y < 12) return o > 3.5 && o < 7 - y * 0.05 && z > 0 && z < 4 ? (hash(x, y) > 0.5 ? 0x8c949e : 0x6d757f) : null;
      if (y < 20) return o < 6.4 ? (Math.hypot(x - cx, y - 16) < 2 ? 0x3c4148 : 0x7b838d) : null;
      const spread = 2 + (y - 20) * 0.24;
      return o > spread && o < spread + 3.4 && z > 0 && z < 4 ? (y < 24 ? 0x7b838d : 0x8f2f24) : null;
    },
  }, { voxel });
}

export function camera(): THREE.Mesh {
  const a = ["........", "..kk....", "kkkkkkkk", "kkkllkkk", "kkllllkk", "kkllllkk", "kkkllkkk", "kkkkkkkk"];
  const b = ["........", "..kk....", "kkkkkkkk", "kkkkkkkk", "kkkkkkkk", "kkkkkkkk", "kkkkkkkk", "kkkkkkkk"];
  const c = ["........", "........", "........", "...ll...", "..lLLl..", "..lLLl..", "...ll...", "........"];
  return new THREE.Mesh(voxelModel({ palette: { k: 0x22252b, l: 0x3b414c, L: 0x7fa8cf }, layers: [b, b, a, c, c], axis: "z", voxel: 0.9 }), voxel());
}

/** Father's portrait: navy whites, painted in the same pixel grid as every face. */
export function portrait(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 20;
  c.height = 24;
  const g = c.getContext("2d")!;
  const r = (x: number, y: number, w: number, h: number, col: string) => {
    g.fillStyle = col;
    g.fillRect(x, y, w, h);
  };
  r(0, 0, 20, 24, "#8a7a5e");
  r(0, 0, 20, 9, "#9a8a6c");
  r(5, 5, 10, 11, "#c9a07c");
  r(4, 2, 12, 3, "#efe9da");
  r(3, 4, 14, 1, "#efe9da");
  r(5, 5, 10, 1, "#1c2230");
  r(9, 3, 2, 2, "#c8a045");
  r(4, 6, 1, 4, "#a5a29c");
  r(15, 6, 1, 4, "#a5a29c");
  r(6, 8, 3, 1, "#6e6a64");
  r(11, 8, 3, 1, "#6e6a64");
  r(6, 9, 1, 1, "#ece6da");
  r(7, 9, 1, 1, "#1d1612");
  r(12, 9, 1, 1, "#1d1612");
  r(13, 9, 1, 1, "#ece6da");
  r(9, 11, 2, 1, "#a67d5c");
  r(8, 13, 4, 1, "#8a5644");
  r(6, 12, 1, 2, "#b08664");
  r(13, 12, 1, 2, "#b08664");
  r(2, 17, 16, 7, "#ece6d8");
  r(7, 16, 6, 2, "#b98e6b");
  r(9, 17, 2, 7, "#1c2230");
  r(2, 17, 3, 1, "#1c2230");
  r(15, 17, 3, 1, "#1c2230");
  r(5, 20, 3, 1, "#b03a2c");
  r(5, 21, 3, 1, "#c8a045");
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

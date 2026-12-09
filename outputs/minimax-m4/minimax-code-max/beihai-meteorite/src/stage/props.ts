import * as THREE from "three";
import { voxelMaterial, voxelModel } from "@agentbench/voxel-kit";
import { B, PX, hash } from "./units";
import { VoxelGrid, glowMaterial, lambertMaterial, mix, shade, speckle, fbm3, type Colour } from "./voxel";

/**
 * Props, drawn as character grids and hung off the kit's anchors.
 * Hand anchors point +Z along the fist, so barrels run along +Z and grips along -Y.
 */

function mesh(geometry: THREE.BufferGeometry, material: THREE.Material = voxelMaterial()): THREE.Mesh {
  const m = new THREE.Mesh(geometry, material);
  m.castShadow = true;
  return m;
}

// --- 2010 制式手枪 -----------------------------------------------------------
const PISTOL = [
  "..sssssssss.",
  ".sssssssssss",
  ".sssssssssss",
  ".####.###...",
  ".ggg...#....",
  ".ggg........",
  ".ggg........",
  ".ggg........",
];
/** The slide: the three top rows, as its own piece so it can be pulled back. */
const SLIDE = [
  "..sssssssss.",
  ".sssssssssss",
  ".sssssssssss",
];
const MAG = ["##", "##", "##", "##"];
const SCOPE = [
  "...#####..",
  "..#######o",
  "..#######o",
  "...#####..",
  "....##....",
];

const GUNMETAL = 0x3d444d;
const BARREL = 0x2c3238;
const SLIDE_STEEL = 0x6c7682;
const GRIP = 0x54402f;
const MAG_STEEL = 0x8d97a3;

export interface Pistol {
  group: THREE.Group;
  scope: THREE.Mesh;
  /** The slide, at its rest position; move it along -Z to rack the pistol. */
  slide: THREE.Mesh;
  muzzle: THREE.Object3D;
}

/**
 * How far the pistol sits in front of the hand anchor. The arm box ends 2.5 px past
 * the anchor, so a gun built on the anchor itself would be buried in the fist: this
 * puts the grip at the end of the fist and the whole gun in front of it.
 */
export const PISTOL_REACH = 2.3 * PX;
/** Rest position of the slide's centre, in the pistol's own frame. */
export const SLIDE_AT: [number, number, number] = [0, 1.35 * PX, 1.35 * PX + PISTOL_REACH];

/** Pistol in a hand; the grip sits at the end of the fist and the barrel points along the arm. */
export function makePistol(): Pistol {
  const group = new THREE.Group();
  const v = 0.3 * PX;
  const steel = voxelMaterial({ roughness: 0.5, metalness: 0.12 });
  const body = mesh(
    voxelModel({ palette: { s: BARREL, "#": GUNMETAL, g: GRIP }, layers: [PISTOL, PISTOL], axis: "x", voxel: v }),
    steel,
  );
  body.position.set(0, 0.6 * PX, 1.2 * PX + PISTOL_REACH);
  group.add(body);
  // a shade larger than the rows it covers, so the two never share a face
  const slide = mesh(voxelModel({ palette: { s: SLIDE_STEEL }, layers: [SLIDE, SLIDE], axis: "x", voxel: v }), steel);
  slide.scale.set(1.14, 1.14, 1.02);
  slide.position.set(...SLIDE_AT);
  group.add(slide);
  const scope = mesh(
    voxelModel({ palette: { "#": 0x191c20, o: 0x5b86c4 }, layers: [SCOPE, SCOPE, SCOPE], axis: "x", voxel: v }),
    voxelMaterial({ roughness: 0.4, metalness: 0.3 }),
  );
  scope.position.set(0, 2.55 * PX, 1.3 * PX + PISTOL_REACH);
  group.add(scope);
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 1.4 * PX, 3.1 * PX + PISTOL_REACH);
  group.add(muzzle);
  return { group, scope, slide, muzzle };
}

export function makeMagazine(): THREE.Mesh {
  return mesh(voxelModel({ palette: { "#": MAG_STEEL }, layers: [MAG, MAG], axis: "x", voxel: 0.3 * PX }), voxelMaterial({ roughness: 0.5, metalness: 0.12 }));
}

/** Stand-alone scope for the left hand (before it is magnetically clipped to the pistol). */
export function makeScope(): THREE.Mesh {
  return mesh(
    voxelModel({ palette: { "#": 0x191c20, o: 0x5b86c4 }, layers: [SCOPE, SCOPE, SCOPE], axis: "x", voxel: 0.3 * PX }),
    voxelMaterial({ roughness: 0.4, metalness: 0.3 }),
  );
}

/** The glove that drifts away after he pulls it off. */
export function makeGlove(): THREE.Mesh {
  const grid = new VoxelGrid(4, 5, 4);
  grid.box(0, 1, 0, 3, 4, 3, 0xaab2ba);
  grid.box(1, 0, 1, 2, 0, 2, 0x6d7680);
  grid.box(0, 4, 0, 3, 4, 3, 0x8f98a1);
  return mesh(grid.geometry(0.9 * PX), voxelMaterial({ roughness: 0.9 }));
}

// --- 茶具 ---------------------------------------------------------------------
const CUP = ["####", "####", "####", "####"];
const CUP_TEA = ["####", "#tt#", "#tt#", "####"];
const CUP_RIM = ["####", "#..#", "#..#", "####"];
const POT = [
  "....#....",
  "..#####.#",
  ".#######.",
  "#########",
  ".#######.",
  "..#####..",
];

export function makeTeaCup(): THREE.Mesh {
  return mesh(
    voxelModel(
      { palette: { "#": 0xe9e4d8, t: 0x8a5a2b }, layers: [CUP, CUP_TEA, CUP_RIM], axis: "y", voxel: 0.36 * PX },
    ),
    voxelMaterial({ roughness: 0.35 }),
  );
}

export function makeTeapot(): THREE.Mesh {
  return mesh(
    voxelModel({ palette: { "#": 0xc9d6c8 }, layers: [POT, POT, POT], axis: "x", voxel: 0.46 * PX }),
    voxelMaterial({ roughness: 0.4 }),
  );
}

// --- 随身物件 -----------------------------------------------------------------
const PHONE = ["###", "###", "###", "###", "###", "###"];

export function makePhone(): THREE.Group {
  const group = new THREE.Group();
  const body = mesh(voxelModel({ palette: { "#": 0x15171a }, layers: [PHONE], axis: "z", voxel: 0.38 * PX }));
  group.add(body);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.86 * PX, 1.7 * PX, 0.06 * PX), glowMaterial(1.6));
  screen.geometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(new Array(24 * 3).fill(0).map((_, i) => [0.55, 0.8, 1][i % 3]!), 3),
  );
  screen.position.set(0, 0, 0.22 * PX);
  group.add(screen);
  return group;
}

const FAN = [
  "..###..",
  ".#####.",
  "#######",
  "#######",
  "#######",
  ".#####.",
  "..###..",
  "...h...",
  "...h...",
];

export function makeFan(): THREE.Mesh {
  const m = mesh(voxelModel({ palette: { "#": 0xcdb67c, h: 0x6b4a2a }, layers: [FAN], axis: "z", voxel: 0.42 * PX }));
  m.position.set(0, 2.4 * PX, 0);
  return m;
}

const CAN = [
  "......#..",
  ".####..#.",
  ".####.##.",
  "######...",
  ".####....",
  ".####....",
];

export function makeWateringCan(): THREE.Mesh {
  const m = mesh(voxelModel({ palette: { "#": 0x7c8a8f }, layers: [CAN, CAN, CAN], axis: "x", voxel: 0.5 * PX }));
  m.position.set(0, 0, 1.2 * PX);
  return m;
}

const CAMERA = [
  "..####.",
  ".######",
  "#######",
  "#######",
  ".#####.",
];

export function makeCameraProp(): THREE.Group {
  const group = new THREE.Group();
  const body = mesh(
    voxelModel(
      { palette: { "#": 0x1d2024, l: 0x3d5f8f, r: 0xc0392b }, layers: [CAMERA, CAMERA, CAMERA], axis: "x", voxel: 0.5 * PX },
    ),
  );
  group.add(body);
  const lens = mesh(
    voxelModel({ palette: { "#": 0x101214, l: 0x6fa0d8 }, layers: [["#l#", "#l#"], ["#l#", "#l#"]], axis: "x", voxel: 0.5 * PX }),
  );
  lens.position.set(0, 0, 2.5 * PX);
  group.add(lens);
  return group;
}

const PLIERS = ["##....#", ".######"];
const KNIFE = ["####....", ".######."];

export function makePliers(): THREE.Mesh {
  return mesh(voxelModel({ palette: { "#": 0x8a2f2a }, layers: [PLIERS, PLIERS], axis: "x", voxel: 0.3 * PX }));
}

export function makeKnife(): THREE.Mesh {
  return mesh(voxelModel({ palette: { "#": 0xc8ccd0, h: 0x2b211a }, layers: [["####....", ".hhhh##."]], axis: "x", voxel: 0.3 * PX }));
}

// --- 航天服背包 ---------------------------------------------------------------
const PACK_MAIN = [
  ".##.",
  "####",
  "####",
  "####",
  "####",
  "####",
  "####",
  "####",
  "####",
  ".nn.",
];
const PACK_SIDE = [
  ".oo.",
  "oooo",
  "oooo",
  "oooo",
  "oooo",
  "oooo",
  "oooo",
  "oooo",
  "oooo",
  ".nn.",
];

export function makeBackpack(band?: number): THREE.Mesh {
  const palette: Record<string, number> = { "#": 0xdfe3e7, o: 0x9aa3ab, n: 0x343a41 };
  if (band !== undefined) palette.b = band;
  const main = band === undefined ? PACK_MAIN : PACK_MAIN.map((row, i) => (i === 2 ? "bbbb" : row));
  const m = mesh(
    voxelModel({ palette, layers: [PACK_SIDE, main, main, main, main, main, main, PACK_SIDE], axis: "x", voxel: PX }),
    voxelMaterial({ roughness: 0.85 }),
  );
  m.position.set(0, 0, -2.35 * PX);
  return m;
}

// --- 陨石 ---------------------------------------------------------------------
export type MeteoriteKind = "iron" | "stone" | "mars" | "pallasite" | "lunar";

function meteoriteColour(kind: MeteoriteKind, x: number, y: number, z: number, depth: number, seed: number): Colour {
  const s = hash(x, y, z, seed);
  switch (kind) {
    case "iron": {
      // 铁陨石：暗色金属，交错条纹暗示维斯台登构造
      const base = 0x3b3e44;
      const stripe = (x + y * 2 + z * 3) % 5 === 0 || (x * 2 - y + z) % 7 === 0;
      return shade(stripe ? 0x7a8088 : base, 0.85 + s * 0.3 + (depth < 0.3 ? -0.12 : 0));
    }
    case "stone":
      return shade(0x5e554b, 0.8 + s * 0.4 - (depth < 0.25 ? 0.25 : 0));
    case "mars":
      return shade(0x8c4a2c, 0.8 + s * 0.4 - (depth < 0.25 ? 0.2 : 0));
    case "pallasite":
      return s > 0.55 ? shade(0x77803a, 0.85 + s * 0.3) : shade(0x55585e, 0.85 + s * 0.3);
    case "lunar":
      return shade(0x9a9a98, 0.82 + s * 0.36);
  }
}

/** An irregular voxel rock. `radius` and `voxel` are in the same unit (metres). */
export function makeMeteorite(radius: number, voxel: number, kind: MeteoriteKind, seed: number): THREE.Mesh {
  const r = Math.max(2, Math.round(radius / voxel));
  const span = r * 2 + 3;
  const grid = new VoxelGrid(span, span, span);
  const c = span / 2;
  for (let y = 0; y < span; y++) {
    for (let z = 0; z < span; z++) {
      for (let x = 0; x < span; x++) {
        const d = Math.hypot(x + 0.5 - c, (y + 0.5 - c) * 1.15, z + 0.5 - c) / r;
        const n = fbm3(x * 0.35 + seed * 3.1, y * 0.35, z * 0.35, 3, seed);
        if (d < 0.72 + n * 0.5) grid.set(x, y, z, meteoriteColour(kind, x, y, z, d, seed));
      }
    }
  }
  const material = kind === "iron" || kind === "pallasite"
    ? voxelMaterial({ roughness: 0.5, metalness: 0.45 })
    : voxelMaterial({ roughness: 0.95 });
  const m = mesh(grid.geometry(voxel, "center"), material);
  m.rotation.set(hash(seed, 1) * 0.8, hash(seed, 2) * 6.28, hash(seed, 3) * 0.8);
  return m;
}

/** A machined meteorite cylinder: octagonal prism, pencil thick. */
export function makeCylinder(voxel: number, length: number, seed = 0): THREE.Mesh {
  const grid = new VoxelGrid(5, 5, length);
  for (let z = 0; z < length; z++) {
    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 5; x++) {
        const corner = (x === 0 || x === 4) && (y === 0 || y === 4);
        if (corner) continue;
        const stripe = (x + y + z) % 4 === 0;
        grid.set(x, y, z, shade(stripe ? 0x7d838b : 0x41454c, 0.9 + hash(x, y, z, seed) * 0.2));
      }
    }
  }
  return mesh(grid.geometry(voxel, "center"), voxelMaterial({ roughness: 0.45, metalness: 0.45 }));
}

/** A caseless round: propellant block with a meteorite segment glued on top. */
export function makeRound(voxel: number, withTip = true, seed = 0): THREE.Mesh {
  const grid = new VoxelGrid(2, 2, 7);
  grid.box(0, 0, 0, 1, 1, 3, (x, y, z) => shade(z === 0 ? 0x8a8f6a : 0x3d4638, 0.9 + hash(x, y, z, seed) * 0.2));
  if (withTip) grid.box(0, 0, 4, 1, 1, 6, (x, y, z) => shade((x + y + z) % 3 === 0 ? 0x7d838b : 0x41454c, 0.9 + hash(x, y, z, seed + 5) * 0.2));
  return mesh(grid.geometry(voxel, "center"), voxelMaterial({ roughness: 0.6, metalness: 0.25 }));
}

/** Fragments left after the test shot: a small heap of grit with no machined faces left. */
export function makeFragments(voxel: number, seed: number, count = 14): THREE.Mesh {
  const grid = new VoxelGrid(11, 4, 11);
  for (let i = 0; i < count; i++) {
    const a = hash(i, seed) * Math.PI * 2;
    const r = Math.sqrt(hash(i, seed + 1)) * 4.3;
    const x = Math.round(5 + Math.cos(a) * r);
    const z = Math.round(5 + Math.sin(a) * r);
    // a mound: the pieces near the middle sit on top of the others
    const y = Math.min(3, Math.floor(hash(i, seed + 2) * (0.7 + (1 - r / 4.3) * 2.4)));
    const tone = hash(i, seed + 3);
    const colour = tone > 0.86 ? 0x6e2a22 : tone > 0.55 ? 0x8a9099 : tone > 0.25 ? 0x555a61 : 0x30343a;
    grid.set(x, y, z, shade(colour, 0.85 + hash(i, seed + 4) * 0.3));
    if (hash(i, seed + 5) > 0.55 && x < 10) grid.set(x + 1, y, z, shade(0x41454c, 0.9 + hash(i, seed + 6) * 0.2));
  }
  return mesh(grid.geometry(voxel, "center"), voxelMaterial({ roughness: 0.7, metalness: 0.2 }));
}

/** Raw voxel colours for a lit strip / lamp bar. */
export function glowBox(w: number, h: number, d: number, colour: Colour, strength = 1): THREE.Mesh {
  const grid = new VoxelGrid(1, 1, 1);
  grid.set(0, 0, 0, colour);
  const geometry = grid.geometry(1, "center");
  const m = new THREE.Mesh(geometry, glowMaterial(strength));
  m.scale.set(w, h, d);
  return m;
}

export { mix, speckle };

// --- 老宅里的东西 -------------------------------------------------------------

/** One leaf of the red gate / house door: thin along X, 0.79 m wide along Z, 2.7 m tall, hinged at its origin. */
export function makeDoorLeaf(): THREE.Mesh {
  const grid = new VoxelGrid(1, 24, 7);
  grid.box(0, 0, 0, 0, 23, 6, (_x, y, z) => {
    if (z === 0 || z === 6 || y === 0 || y === 23) return 0x74261c;
    if (z % 3 === 1 && y % 4 === 1 && y > 1 && y < 22) return 0xd8ac44;
    return shade(0xb0321f, 0.92 + hash(0, y, z, 21) * 0.16);
  });
  return mesh(grid.geometry(B / 2, "min"), lambertMaterial());
}

const MICROSCOPE = [
  "...#..",
  "..##..",
  "..##..",
  "..###.",
  "....#.",
  "######",
];

export function makeMicroscope(): THREE.Mesh {
  return mesh(voxelModel({ palette: { "#": 0x20242a }, layers: [MICROSCOPE, MICROSCOPE, MICROSCOPE], axis: "z", voxel: 0.032 }));
}

const MAGNIFIER = [
  ".###.",
  "#ggg#",
  "#ggg#",
  "#ggg#",
  ".###.",
  "..h..",
  "..h..",
  "..h..",
];

/** Reading glass: the ring stands up from the fist. */
export function makeMagnifier(): THREE.Mesh {
  const m = mesh(voxelModel({ palette: { "#": 0x9aa0a6, g: 0xbfd8e4, h: 0x3a2a1e }, layers: [MAGNIFIER], axis: "z", voxel: 0.022 }));
  m.position.set(0, 4.4 * 0.022, 0);
  return m;
}

/** Gooseneck desk lamp with a green shade; the bulb is a separate glowing box so it can feed the bloom. */
export function makeDeskLamp(): { group: THREE.Group; bulb: THREE.Mesh } {
  const grid = new VoxelGrid(4, 9, 4);
  grid.box(0, 0, 1, 3, 0, 2, 0x2a2e33);
  grid.box(1, 1, 1, 1, 8, 1, 0x8a8f95);
  grid.box(1, 8, 1, 3, 8, 1, 0x8a8f95);
  grid.box(2, 5, 0, 3, 7, 3, 0x1f4a3a);
  const group = new THREE.Group();
  group.add(mesh(grid.geometry(0.035, "min")));
  const bulb = glowBox(0.07, 0.03, 0.07, 0xffe2a8, 3.2);
  bulb.position.set(3 * 0.035, 5 * 0.035 - 0.01, 2 * 0.035);
  group.add(bulb);
  return { group, bulb };
}

import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { lerpPose, voxelMaterial, type Euler3, type Pose } from "@agentbench/voxel-kit";
import { applyState, breathe, markState, pulse, reachArm, reachBody, type Mark } from "../stage/acting";
import { sceneOf, setCam, shot, type CamSpec, type Ctx, type SetEntry } from "../stage/context";
import { Actor, LOOK_ZHANG, OUTFIT_ZHANG_COAT } from "../stage/figures";
import { Puffs, emitJet, type JetSpec } from "../stage/fx";
import { Held, POINT_DOWN } from "../stage/held";
import { glowBox, makeFragments, makeKnife, makeMagazine, makePistol, PISTOL_REACH, SLIDE_AT } from "../stage/props";
import { B, PX, clamp, hash, lerp, ramp, smooth, wobble, type V3 } from "../stage/units";
import { VoxelGrid, fbm3, glowMaterial, lambertMaterial, shade, speckle, type Colour } from "../stage/voxel";
import { SHOT } from "./timing";

/**
 * 地下室 —— the hidden cellar where the thirty-six rounds are made.
 *
 * A bare bulb over a small table, a second one in the corner where the test
 * bundle waits, concrete that has been damp for forty years, and a stair that
 * comes down from a door nobody looks at. The only cold light in the room falls
 * through that door.
 *
 * The room is 5.4 x 3.6 x 4.5 m. The stair runs down the right wall from a
 * landing in the back-right corner; the table stands in the middle; the bundle
 * sits on a crate in the back-left corner.
 */

const V = B / 2;
const RX = 48, RY = 32, RZ = 40;
const X0 = (-RX / 2) * V, Z0 = (-RZ / 2) * V;
const px = (i: number): number => X0 + i * V;
const pz = (i: number): number => Z0 + i * V;

/** Zhang Beihai's height in this film, and the reach of his arm. */
const H = 1.82;
const S = H / 32;
const L = 9.5 * S;

// ---------------------------------------------------------------------------
// The room
// ---------------------------------------------------------------------------

const CONCRETE = 0x77756c;
const concrete = (x: number, y: number, z: number): Colour => {
  const course = y >> 3;
  const seam = y % 8 === 0 || ((x + course * 5) % 12 === 0 && x > 0 && x < RX - 1) || ((z + course * 5) % 12 === 0 && z > 0 && z < RZ - 1);
  const hole = y % 8 === 4 && y > 4 && y < RY - 4 && ((x % 6 === 3 && (z === 0 || z === RZ - 1)) || (z % 6 === 3 && (x === 0 || x === RX - 1)));
  const stain = fbm3(x * 0.12, y * 0.045, z * 0.12, 3, 21);
  const streak = fbm3(x * 0.5, y * 0.03, z * 0.5, 2, 23);
  let k = 0.74 + stain * 0.36 - (streak > 0.62 ? (streak - 0.62) * 0.9 : 0);
  if (seam) k *= 0.82;
  if (hole) k *= 0.5;
  if (y < 3) k *= 0.8;
  return shade(speckle(CONCRETE, x, y, z, 0.035, 31), k);
};

/** Top voxel of the stair at depth z (the landing is the seventh tread). */
const treadTop = (z: number): number => (z <= 4 ? 11 : 2 * (5 - Math.floor((z - 5) / 2)));
const stairPaint = (x: number, y: number, z: number): Colour => {
  const top = y === treadTop(z);
  const nosing = top && (z === 4 || (z - 5) % 2 === 1);
  return shade(speckle(top ? 0x6f6d66 : 0x5d5b55, x, y, z, 0.05, 45), nosing ? 1.22 : top ? 1.0 : 0.86);
};

/** Height of the stair under a pair of feet at depth z. */
const stairY = (z: number): number => {
  if (z <= pz(5)) return 12 * V;
  if (z >= pz(15)) return 0;
  const u = (z - pz(5)) / (2 * V);
  const j = Math.floor(u), f = u - j;
  const h = (10 - 2 * j) * V + V * (1 - 2 * f);
  const top = lerp(12 * V, h, smooth((z - pz(5)) / 0.09));
  return lerp(top, 0, smooth((z - (pz(15) - 0.09)) / 0.09));
};

function buildShell(): THREE.Mesh {
  const g = new VoxelGrid(RX, RY, RZ);
  g.box(0, 0, 0, RX - 1, 0, RZ - 1, (x, _y, z) => {
    const drain = x >= 9 && x <= 12 && z >= 29 && z <= 32;
    if (drain) return x === 9 || x === 12 || z === 29 || z === 32 ? 0x2a2c2e : (x + z) % 2 === 0 ? 0x15171a : 0x3a3c3e;
    return shade(speckle(0x55544f, x, 0, z, 0.05, 41), 0.8 + fbm3(x * 0.1, 0, z * 0.1, 3, 42) * 0.4);
  });
  g.box(0, 1, 0, RX - 1, RY - 2, 0, concrete);
  g.box(0, 1, RZ - 1, RX - 1, RY - 2, RZ - 1, concrete);
  g.box(0, 1, 0, 0, RY - 2, RZ - 1, concrete);
  g.box(RX - 1, 1, 0, RX - 1, RY - 2, RZ - 1, concrete);
  g.box(0, RY - 1, 0, RX - 1, RY - 1, RZ - 1, (x, _y, z) => shade(speckle(0x4a4944, x, 0, z, 0.05, 43), 0.85 + fbm3(x * 0.1, 3, z * 0.1, 2, 44) * 0.3));
  for (const z of [8, 19, 30]) g.box(0, RY - 3, z, RX - 1, RY - 2, z + 1, () => 0x3c3b37);

  // the stair: a landing under the door, five treads, a rail on the room side
  g.box(35, 1, 1, 46, 11, 4, stairPaint);
  for (let k = 1; k <= 5; k++) {
    const z0 = 5 + 2 * (5 - k);
    g.box(35, 1, z0, 46, 2 * k, z0 + 1, stairPaint);
  }
  for (let z = 1; z <= 14; z++) {
    const top = treadTop(z);
    g.set(35, top + 8, z, 0x2f3336);
    if (z === 1 || z === 4 || z === 8 || z === 12) g.box(35, top + 1, z, 35, top + 7, z, 0x2f3336);
  }

  // the door at the top of the stair, in the back wall
  g.carve(38, 12, 0, 44, 29, 0);
  for (const x of [37, 45]) g.box(x, 12, 0, x, 30, 0, 0x2f3336);
  g.box(37, 30, 0, 45, 30, 0, 0x2f3336);

  // pipes, a fuse box, a calendar
  const PIPE = 0x6c7a80, LAGGED = 0x8a6f3e, STEEL = 0x2f3336;
  g.box(2, 23, 1, 33, 23, 1, PIPE);
  g.box(2, 25, 1, 26, 25, 1, LAGGED);
  g.box(7, 1, 1, 7, 25, 1, PIPE);
  for (const x of [4, 13, 22, 31]) g.box(x, 22, 1, x, 26, 1, STEEL);
  g.box(7, 13, 2, 8, 14, 2, 0x9a2f25);
  g.box(27, 13, 1, 31, 19, 2, (x, y, z) => {
    if (z === 2 && x === 29 && y === 16) return 0xc0392b;
    if (z === 2 && x >= 28 && x <= 30 && y === 18) return 0xd8d4c6;
    if (x === 27 || x === 31 || y === 13 || y === 19) return 0x3d4843;
    return shade(speckle(0x5d6b62, x, y, z, 0.04, 51), 1);
  });
  g.box(29, 20, 1, 29, RY - 2, 1, 0x3a3f44);
  g.box(15, 13, 0, 18, 19, 0, (x, y) => {
    if (y >= 18) return 0xa8322a;
    if (y === 13) return 0x8a8474;
    return (x + y) % 2 === 0 ? 0xd8d2c0 : 0xc6c0ae;
  });
  // a cable tray along the right wall, a pipe along the left
  g.box(46, 26, 1, 46, 26, RZ - 2, 0x3a3f44);
  g.box(1, 20, 1, 1, 20, RZ - 2, PIPE);

  const mesh = g.mesh(V, lambertMaterial(), "min");
  mesh.position.set(X0, 0, Z0);
  mesh.frustumCulled = false;
  return mesh;
}

/** The corridor behind the door: lit from end to end, seen only through the opening. */
function buildCorridor(): THREE.Group {
  const group = new THREE.Group();
  const g = new VoxelGrid(12, 20, 9);
  g.box(0, 1, 0, 11, 1, 8, (x, _y, z) => shade(speckle(0x5a5f5c, x, 0, z, 0.05, 61), 1));
  g.box(0, 18, 0, 11, 19, 8, () => 0xe9ede8);
  for (const x of [0, 11]) g.box(x, 2, 0, x, 17, 8, (_x, y) => (y < 9 ? 0x9fb5a6 : 0xdfe6e2));
  g.box(1, 2, 0, 10, 17, 0, (_x, y) => (y < 9 ? 0x9fb5a6 : 0xdfe6e2));
  const m = g.mesh(V, glowMaterial(1.05), "min");
  m.position.set(px(35), 11 * V, Z0 - 9 * V);
  m.castShadow = false;
  m.receiveShadow = false;
  group.add(m);
  const lamp = glowBox(0.6, 0.04, 0.3, 0xf4f8ff, 2.6);
  lamp.position.set(px(41), 29 * V - 0.03, Z0 - 4.5 * V);
  group.add(lamp);
  return group;
}

/** One leaf of the cellar door: steel, a wired window, hinged at x = 0. */
function buildDoorLeaf(): THREE.Mesh {
  const g = new VoxelGrid(14, 36, 1);
  g.box(0, 0, 0, 13, 35, 0, (x, y) => {
    if (x === 0 || x === 13 || y === 0 || y === 35) return 0x39434b;
    if (x >= 4 && x <= 9 && y >= 22 && y <= 28) return (x + y) % 2 === 0 ? 0x1b2a36 : 0x24343f;
    if (x >= 11 && x <= 12 && y >= 16 && y <= 18) return 0xc8ccd0;
    if (y === 9) return 0x39434b;
    return shade(speckle(0x4d5a63, x, y, 0, 0.04, 71), 1);
  });
  return g.mesh(V / 2, lambertMaterial(), "min");
}

/** A bare bulb on a cord; the group pivots where the cord meets the ceiling. */
function buildBulb(cord: number): { group: THREE.Group; glow: THREE.Mesh } {
  const group = new THREE.Group();
  const wire = new THREE.Mesh(new THREE.BoxGeometry(0.014, cord, 0.014), new THREE.MeshLambertMaterial({ color: 0x15171a }));
  wire.position.y = -cord / 2;
  const socket = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.05), new THREE.MeshLambertMaterial({ color: 0x2a2622 }));
  socket.position.y = -cord - 0.02;
  const glow = glowBox(0.085, 0.1, 0.085, 0xffd9a0, 4.5);
  glow.position.y = -cord - 0.1;
  group.add(wire, socket, glow);
  return { group, glow };
}

function buildShelf(): THREE.Mesh {
  const g = new VoxelGrid(5, 20, 13);
  for (const x of [0, 4]) for (const z of [0, 12]) g.box(x, 0, z, x, 19, z, 0x3a3f45);
  for (const y of [1, 6, 11, 16]) g.box(0, y, 0, 4, y, 12, 0x555b61);
  const items: Array<[number, number, number, number, number]> = [
    [1, 2, 1, 3, 0x9a7a4a], [2, 2, 7, 4, 0x4d6577], [1, 2, 10, 2, 0x7a4a34],
    [1, 7, 2, 4, 0x6b6f73], [2, 7, 8, 3, 0x8a6e48], [1, 12, 1, 3, 0x3d5a4a], [2, 12, 6, 5, 0x9a7a4a], [1, 17, 3, 4, 0x555b61],
  ];
  for (const [x, y, z, w, c] of items) g.box(x, y, z, x + 2, y + 1, z + w - 1, (a, b, cc) => shade(speckle(c, a, b, cc, 0.06, 75), 1));
  const m = g.mesh(V, lambertMaterial(), "min");
  m.position.set(px(1), 0, pz(22));
  return m;
}

function buildBoxes(): THREE.Mesh {
  const g = new VoxelGrid(10, 9, 12);
  const card = (x: number, y: number, z: number): Colour => shade(speckle(0x9a7a4a, x, y, z, 0.05, 77), 0.9 + hash(x, y, z, 78) * 0.2);
  g.box(3, 0, 0, 9, 3, 5, card);
  g.box(4, 4, 1, 8, 7, 4, card);
  g.box(0, 0, 7, 4, 3, 11, card);
  g.box(6, 1, 0, 6, 2, 5, 0xc8b88a);
  g.box(6, 5, 1, 6, 6, 4, 0xc8b88a);
  const m = g.mesh(V, lambertMaterial(), "min");
  m.position.set(px(37), 0, pz(24));
  return m;
}

function buildTable(): THREE.Mesh {
  const g = new VoxelGrid(32, 16, 20);
  g.box(0, 14, 0, 31, 15, 19, (x, y, z) => shade(speckle(0x6f5238, x, y, z, 0.06, 81), 0.85 + fbm3(x * 0.13, y, z * 0.13, 2, 82) * 0.35));
  g.box(1, 12, 1, 30, 13, 18, (x, y, z) => (x === 1 || x === 30 || z === 1 || z === 18 ? shade(speckle(0x55402c, x, y, z, 0.05, 83), 1) : null));
  for (const x of [1, 29]) for (const z of [1, 17]) g.box(x, 0, z, x + 1, 11, z + 1, 0x4a3726);
  g.box(2, 4, 9, 29, 4, 10, 0x4a3726);
  const m = g.mesh(V / 2, lambertMaterial(), "min");
  m.position.set(-1.4, 0, -0.75);
  return m;
}

// ---------------------------------------------------------------------------
// What is on the table
// ---------------------------------------------------------------------------

const AT_TABLE = { x: -0.5, y: 0, z: -0.88, yaw: 0 };
const BLOCK = { x: -0.5, y: 0.9, z: -0.27 };
const PITCH = 0.034;
const ROUND_BASE = BLOCK.y + 0.02;
/** Slot of round `i` in the block: six rows, filled in a serpentine from the far row back towards him. */
const slotOf = (i: number): [number, number] => {
  const row = Math.floor(i / 6);
  const r = 5 - row;
  const c = row % 2 === 0 ? i % 6 : 5 - (i % 6);
  return [BLOCK.x + (c - 2.5) * PITCH, BLOCK.z + (r - 2.5) * PITCH];
};
const TIN = { x: -0.2, y: 0.9, z: -0.45 };
const tinSlot = (j: number): [number, number] => [TIN.x + ((j % 8) - 3.5) * 0.022, TIN.z + (Math.floor(j / 8) - 1.5) * 0.022];
const DISH_T = { x: -0.08, y: 0.9, z: -0.12 };
const DISH_S = { x: -1.05, y: 0.9, z: -0.15 };
const PLIERS_AT: V3 = [-0.72, 0.917, -0.2];
const GLUE_AT: V3 = [-0.76, 0.912, -0.42];
const MAG = { x: -0.88, y: 0.9, z: -0.182 };
/** A seated round: its centre this far below the magazine's centre, so the tip stands proud of the lips. */
const MAG_SEAT = 0.004;
/** Where the left hand holds the pistol while it is loaded: the grip, up at eye level. */
const GRIP_AT: V3 = [-0.49, 1.46, -0.14];
/** Distance from the hand anchor down to the tip of a tool held in the fist. */
const TOOL_TIP = 0.22;

/** Film time at which round `i` loses its copper tip. */
export const T_PLUCK = (i: number): number => 177.5 + 0.11 * i + 0.06;
/** Film time at which round `i` gets its meteorite tip. */
export const T_GLUE = (i: number): number => 182.3 + 0.11 * i + 0.03;
/** Film time at which round `k` is pressed into the magazine. */
export const T_MAG = (k: number): number => 187.45 + 0.45 * k;

const COPPER = new THREE.Color(0xc27a3a);
const METEOR = new THREE.Color(0x8f959c);

function roundGeometry(layers: number, tip: boolean): THREE.BufferGeometry {
  const g = new VoxelGrid(2, 2, layers);
  g.box(0, 0, 0, 1, 1, layers - 1, (x, y, z) => {
    if (tip) return (x + y + z) % 3 === 0 ? 0xffffff : 0xc4c4c4;
    return z === 0 ? 0x8a8f6a : shade(0x3d4638, 0.9 + hash(x, y, z, 3) * 0.2);
  });
  return g.geometry(0.008, "center");
}

function buildStand(): THREE.Mesh {
  const g = new VoxelGrid(12, 1, 12);
  g.box(0, 0, 0, 11, 0, 11, (x, _y, z) => shade(speckle(0x33383d, x, 0, z, 0.05, 91), x === 0 || x === 11 || z === 0 || z === 11 ? 1.3 : 1));
  const m = g.mesh(0.02, lambertMaterial(), "center");
  m.position.set(BLOCK.x, BLOCK.y + 0.01, BLOCK.z);
  return m;
}

function buildDish(x: number, z: number): THREE.Mesh {
  const g = new VoxelGrid(7, 2, 7);
  g.box(0, 0, 0, 6, 0, 6, 0xd9d4c6);
  g.shell(0, 1, 0, 6, 1, 6, 0xc4bfae);
  const m = g.mesh(0.02, lambertMaterial(), "center");
  m.position.set(x, 0.92, z);
  return m;
}

function buildTin(): { tin: THREE.Group; lid: THREE.Group } {
  const metal = voxelMaterial({ roughness: 0.45, metalness: 0.5 });
  const g = new VoxelGrid(12, 4, 7);
  g.box(0, 0, 0, 11, 0, 6, 0x6a2a26);
  g.shell(0, 1, 0, 11, 3, 6, (x, y, z) => (y === 3 ? 0xc9a227 : shade(speckle(0x7a2f2a, x, y, z, 0.04, 93), 1)));
  const base = g.mesh(0.02, metal, "center");
  const lg = new VoxelGrid(12, 1, 7);
  lg.box(0, 0, 0, 11, 0, 6, (x, _y, z) => (x === 0 || x === 11 || z === 0 || z === 6 ? 0xc9a227 : shade(speckle(0x7a2f2a, x, 0, z, 0.04, 94), 1)));
  const lid = new THREE.Group();
  lid.add(lg.mesh(0.02, metal, "min"));
  lid.position.set(-0.12, 0.04, -0.07);
  const tin = new THREE.Group();
  tin.add(base, lid);
  return { tin, lid };
}

function buildPliers(): THREE.Mesh {
  const g = new VoxelGrid(2, 2, 14);
  g.box(0, 0, 0, 1, 1, 13, (_x, _y, z) => (z <= 3 ? (z === 0 ? 0xc8ccd0 : 0x8f959c) : z === 4 ? 0x2a2e33 : 0x8a2f2a));
  return g.mesh(0.3 * PX, voxelMaterial({ roughness: 0.5, metalness: 0.3 }), "center");
}

function buildGlue(): THREE.Mesh {
  const g = new VoxelGrid(2, 2, 10);
  g.box(0, 0, 0, 1, 1, 9, (_x, _y, z) => (z === 0 ? 0xf2f2ee : z === 1 ? 0x2a2e33 : z === 4 || z === 5 ? 0x2f5fa8 : 0xd8d2c0));
  return g.mesh(0.3 * PX, voxelMaterial({ roughness: 0.6 }), "center");
}

// ---------------------------------------------------------------------------
// The test bundle
// ---------------------------------------------------------------------------

const BUNDLE = { x: -1.95, y: 0.63, z: -1.6, yaw: 0.857 };
const BV = 0.025;
const HOLES: Array<[number, number]> = [[5, 6], [9, 4], [12, 7], [15, 5], [17, 8]];
/** A point given in the bundle's own frame, in metres from its centre. */
const bWorld = (lx: number, ly: number, lz: number): V3 => {
  const c = Math.cos(BUNDLE.yaw), s = Math.sin(BUNDLE.yaw);
  return [BUNDLE.x + lx * c + lz * s, BUNDLE.y + ly, BUNDLE.z - lx * s + lz * c];
};
/** The free edge of the bundle's lid at opening angle `a`, `lx` along it. */
const lidEdge = (a: number, lx: number): V3 => bWorld(lx, 0.075 + 0.475 * Math.sin(a), -0.2375 + 0.475 * Math.cos(a));

const cloth = (x: number, y: number, z: number, seed: number): Colour => {
  const fold = fbm3(x * 0.18, y * 0.3, z * 0.18, 3, seed);
  if (x === 10 || x === 11) return shade(0x6b6f73, 0.85 + fold * 0.3);
  return shade(speckle(0xb7b2a4, x, y, z, 0.04, seed + 1), 0.8 + fold * 0.34);
};

function bundleGrid(holes: boolean): VoxelGrid {
  const g = new VoxelGrid(22, 10, 19);
  g.box(0, 0, 0, 21, 9, 18, (x, y, z) => cloth(x, y, z, 101));
  g.carve(2, 3, 2, 19, 9, 16);
  g.box(2, 2, 2, 19, 2, 16, 0x8f8a7c);
  if (holes) {
    for (const [hx, hy] of HOLES) {
      g.set(hx, hy, 18, 0x0e0b0a);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as Array<[number, number]>) {
        if (g.get(hx + dx, hy + dy, 18) !== null) g.set(hx + dx, hy + dy, 18, shade(0xddd7c8, 0.9 + hash(hx + dx, hy + dy, 18, 111) * 0.2));
      }
    }
  }
  return g;
}

function beefGrid(cut: boolean): VoxelGrid {
  const g = new VoxelGrid(16, 5, 11);
  g.box(0, 0, 0, 15, 4, 10, (x, y, z) => {
    const fat = fbm3(x * 0.35, y * 0.5, z * 0.35, 2, 105) > 0.6;
    return fat ? shade(0xe2c6b4, 0.9 + hash(x, y, z, 106) * 0.15) : shade(0x8f2a22, 0.8 + hash(x, y, z, 107) * 0.35);
  });
  if (cut) g.carve(7, 2, 2, 8, 4, 8);
  return g;
}

function crateGrid(): VoxelGrid {
  const g = new VoxelGrid(22, 18, 19);
  g.shell(0, 0, 0, 21, 17, 18, (x, y, z) => (y % 4 === 3 ? 0x2e2418 : shade(speckle(0x7a5c3a, x, y, z, 0.07, 108), 0.85 + hash(x, y, z, 109) * 0.3)));
  g.box(0, 17, 0, 21, 17, 18, (x, _y, z) => shade(speckle(0x6b4f31, x, 0, z, 0.07, 110), 1));
  return g;
}

// ---------------------------------------------------------------------------
// Acting
// ---------------------------------------------------------------------------

interface At {
  x: number;
  y: number;
  z: number;
  yaw: number;
}
type Key = [number, V3];

const shoulder = (side: "R" | "L", at: At, lean: number): V3 => {
  const lx = (side === "R" ? -5 : 5) * S;
  const ly = (12 + 10 * Math.cos(lean)) * S;
  const lz = 10 * Math.sin(lean) * S;
  const c = Math.cos(at.yaw), s = Math.sin(at.yaw);
  return [at.x + lx * c + lz * s, at.y + ly, at.z - lx * s + lz * c];
};

const tmpDir = new THREE.Vector3();
/** The hand anchor on the sphere of reach, in the direction of `want`. */
const aim = (side: "R" | "L", at: At, lean: number, want: V3): { target: V3; arm: Euler3 } => {
  const sh = shoulder(side, at, lean);
  tmpDir.set(want[0] - sh[0], want[1] - sh[1], want[2] - sh[2]).normalize();
  const target: V3 = [sh[0] + tmpDir.x * L, sh[1] + tmpDir.y * L, sh[2] + tmpDir.z * L];
  return { target, arm: reachArm(side, at, lean, target, H) };
};

const track = (keys: Key[], t: number): V3 => {
  if (t <= keys[0]![0]) return keys[0]![1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, b] = keys[i]!;
    if (t <= t1) {
      const [t0, a] = keys[i - 1]!;
      const k = smooth((t - t0) / (t1 - t0));
      return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
    }
  }
  return keys[keys.length - 1]![1];
};

const REST: Pose = { hips: [0, 0, 0], neck: [0, 0, 0], armR: [0, 0, 0.04], armL: [0, 0, -0.04] };
const FIRE = { x: 0.85, y: 0, z: -0.1, yaw: -2.062 };
/** Film time of each of the four test shots. */
export const FIRE_T = [193.2, 194.0, 194.8, 195.6];
const AT_BUNDLE = { x: -1.9, y: 0, z: -0.9, yaw: Math.PI };

const PLIERS_ABOVE: V3 = [PLIERS_AT[0], PLIERS_AT[1] + TOOL_TIP, PLIERS_AT[2]];
const GLUE_ABOVE: V3 = [GLUE_AT[0], GLUE_AT[1] + TOOL_TIP, GLUE_AT[2]];
const MAG_ABOVE: V3 = [MAG.x, MAG.y + 0.068 + TOOL_TIP, MAG.z];
const roundAbove = (i: number, top: number): V3 => {
  const [x, z] = slotOf(i);
  return [x, ROUND_BASE + top + TOOL_TIP, z];
};

/** The hand travelling along the block, one round every 0.11 s, dipping as it works. */
const sweep = (t: number, t0: number, top: number): V3 => {
  const s = clamp((t - t0) / 0.11, 0, 35);
  const i = Math.min(34, Math.floor(s));
  const f = s - i;
  const a = slotOf(i), b = slotOf(i + 1);
  const dip = 0.035 * Math.max(0, 1 - Math.min(f, 1 - f) * 2.5);
  return [lerp(a[0], b[0], f), ROUND_BASE + top + TOOL_TIP - dip, lerp(a[1], b[1], f)];
};

const P0 = T_PLUCK(0), P1 = T_PLUCK(35), G0 = T_GLUE(0), G1 = T_GLUE(35);
const bulletsWant = (t: number): V3 => {
  if (t < 177.25) return track([[177.0, GLUE_ABOVE], [177.25, PLIERS_ABOVE]], t);
  if (t < P0) return track([[177.25, PLIERS_ABOVE], [P0, sweep(P0, P0, 0.056)]], t);
  if (t < P1) return sweep(t, P0, 0.056);
  if (t < 181.7) return track([[P1, sweep(P1, P0, 0.056)], [181.7, PLIERS_ABOVE]], t);
  if (t < 181.95) return track([[181.7, PLIERS_ABOVE], [181.95, GLUE_ABOVE]], t);
  if (t < G0) return track([[181.95, GLUE_ABOVE], [G0, sweep(G0, G0, 0.032)]], t);
  if (t < G1) return sweep(t, G0, 0.032);
  return track([[G1, sweep(G1, G0, 0.032)], [186.5, GLUE_ABOVE]], t);
};

// --- loading -----------------------------------------------------------------
// The fist is the last 2.5 px of a straight arm. Small things are pinched under
// it, or stood on its top-front edge; these are those points in the hand's frame.
const UNDER: V3 = [0, -0.114, 0.09];
const TOP_EDGE: V3 = [0, 0.114, 0.125];
const END: V3 = [0, 0, 0.142];
/** Centre of the pistol's grip in its own frame, and the well the magazine sits in. */
const GRIP_Z = PISTOL_REACH + 0.15 * PX;

// A throwaway rig that turns joint angles into world space, so a pose can ask where a point on a held prop is.
const rig = (() => {
  const root = new THREE.Group();
  const hips = new THREE.Group();
  const arm = new THREE.Group();
  const hand = new THREE.Group();
  root.add(hips);
  hips.add(arm);
  arm.add(hand);
  hand.rotation.x = Math.PI / 2;
  root.scale.setScalar(S);
  hand.scale.setScalar(1 / S);
  return { root, hips, arm, hand };
})();
const rigPoint = (side: "R" | "L", at: At, lean: number, arm: Euler3, local: V3): V3 => {
  rig.root.position.set(at.x, at.y, at.z);
  rig.root.rotation.set(0, at.yaw, 0);
  rig.hips.position.set(0, 12, 0);
  rig.hips.rotation.set(lean, 0, 0);
  rig.arm.position.set(side === "R" ? -5 : 5, 10, 0);
  rig.arm.rotation.set(arm[0], arm[1], arm[2]);
  rig.hand.position.set(side === "R" ? -1 : 1, -9.5, 0);
  rig.root.updateWorldMatrix(true, true);
  const v = rig.hand.localToWorld(new THREE.Vector3(local[0], local[1], local[2]));
  return [v.x, v.y, v.z];
};

/**
 * The left arm holding the pistol so that its grip sits at `grip`. The arm is
 * straight and the grip is one pistol-length past the fist, so the body leans in
 * until the shoulder is exactly that far away.
 */
const holdGrip = (at: At, grip: V3): { lean: number; arm: Euler3 } => {
  const want = L + GRIP_Z;
  let lo = 0, hi = 0.6;
  for (let i = 0; i < 20; i++) {
    const h = (lo + hi) / 2;
    const sh = shoulder("L", at, h);
    if (Math.hypot(grip[0] - sh[0], grip[1] - sh[1], grip[2] - sh[2]) > want) lo = h;
    else hi = h;
  }
  const sh = shoulder("L", at, hi);
  const k = L / Math.hypot(grip[0] - sh[0], grip[1] - sh[1], grip[2] - sh[2]);
  const anchor: V3 = [sh[0] + (grip[0] - sh[0]) * k, sh[1] + (grip[1] - sh[1]) * k, sh[2] + (grip[2] - sh[2]) * k];
  return { lean: hi, arm: reachArm("L", at, hi, anchor, H) };
};

/** The hand anchor that puts the fist point `local` on `want`, as far as a straight arm allows. */
const anchorFor = (at: At, lean: number, want: V3, local: V3): V3 => {
  const sh = shoulder("R", at, lean);
  const dx = want[0] - sh[0], dy = want[1] - sh[1], dz = want[2] - sh[2];
  const len = Math.hypot(dx, dy, dz);
  const flat = Math.hypot(dy, dz) || 1;
  // the fist's own "up": perpendicular to the arm, in the plane of the figure's forward and up
  return [want[0] - (local[2] * dx) / len, want[1] - (local[2] * dy) / len - (local[1] * dz) / flat, want[2] - (local[2] * dz) / len + (local[1] * dy) / flat];
};

const LOAD_LEAN = holdGrip(AT_TABLE, GRIP_AT).lean;
const loadKey = (t: number, want: V3, local: V3): Key => [t, anchorFor(AT_TABLE, LOAD_LEAN, want, local)];
const LOAD_KEYS: Key[] = (() => {
  const hold = holdGrip(AT_TABLE, GRIP_AT);
  const sh = shoulder("L", AT_TABLE, hold.lean);
  const len = Math.hypot(GRIP_AT[0] - sh[0], GRIP_AT[1] - sh[1], GRIP_AT[2] - sh[2]);
  const pull = (0.9 * PX) / len;
  const onPistol = (local: V3): V3 => rigPoint("L", AT_TABLE, hold.lean, hold.arm, local);
  // the magazine stands on the fist's top edge: its centre is 0.034 above that edge
  const underGrip = (y: number): V3 => {
    const m = onPistol([0, y - 0.034, GRIP_Z]);
    return [m[0], m[1] - 0.034, m[2]];
  };
  const slideRear = onPistol([0, 1.6 * PX, PISTOL_REACH - 0.31 * PX]);
  const slideBack: V3 = [slideRear[0] + (sh[0] - GRIP_AT[0]) * pull, slideRear[1] + (sh[1] - GRIP_AT[1]) * pull, slideRear[2] + (sh[2] - GRIP_AT[2]) * pull];
  const magTop: V3 = [MAG.x, MAG.y + 0.068, MAG.z];
  const slotTop = (i: number): V3 => {
    const [x, z] = slotOf(i);
    return [x, ROUND_BASE + 0.056, z];
  };
  const keys: Key[] = [loadKey(187.0, [-0.75, 0.98, -0.305], UNDER)];
  for (let k = 0; k < 4; k++) {
    keys.push(
      loadKey(T_MAG(k) - 0.22, slotTop(k), UNDER),
      loadKey(T_MAG(k) - 0.03, [magTop[0], magTop[1] + 0.056, magTop[2]], UNDER),
      loadKey(T_MAG(k) + 0.03, [magTop[0], magTop[1] + 0.006, magTop[2]], UNDER),
    );
  }
  keys.push(
    loadKey(189.2, magTop, UNDER),
    loadKey(189.45, magTop, UNDER),
    // the magazine, on the top edge of the fist, up to the well and in
    loadKey(190.05, underGrip(-0.6 * PX - 0.034), TOP_EDGE),
    loadKey(190.4, underGrip(-0.9 * PX), TOP_EDGE),
    // the slide: caught at its rear end and pulled back
    loadKey(190.8, slideRear, END),
    loadKey(190.98, slideBack, END),
    loadKey(191.15, slideRear, END),
    loadKey(191.6, slideRear, END),
  );
  return keys;
})();

const HIP_R: V3 = [-1.6, 1.0, -0.9];
const BEEF_TOP = 0.025;
const BEEF_R_KEYS: Key[] = [
  [199.0, bWorld(0.14, 0.375, 0.2375)],
  [200.4, bWorld(0.14, 0.375, 0.2375)],
  [201.3, lidEdge(1.25, 0.14)],
  [201.55, lidEdge(1.25, 0.14)],
  [201.9, HIP_R],
  [202.3, bWorld(0.02, BEEF_TOP + 0.27, 0)],
  [204.5, bWorld(0.02, BEEF_TOP + 0.27, 0)],
  [204.9, HIP_R],
  [205.6, HIP_R],
];
const BEEF_L_KEYS: Key[] = [
  [199.0, bWorld(-0.14, 0.375, 0.2375)],
  [200.4, bWorld(-0.14, 0.375, 0.2375)],
  [201.3, lidEdge(1.25, -0.14)],
  [201.5, lidEdge(1.25, -0.14)],
  [201.9, bWorld(-0.15, BEEF_TOP + 0.22, 0.05)],
  [204.9, bWorld(-0.15, BEEF_TOP + 0.22, 0.05)],
  [205.3, bWorld(0, BEEF_TOP + 0.2, 0)],
  [205.6, bWorld(0, BEEF_TOP + 0.3, 0)],
];

const TIN_EDGE = (a: number): V3 => [TIN.x, TIN.y + 0.08 + 0.14 * Math.sin(a) + 0.1, TIN.z - 0.07 + 0.14 * Math.cos(a)];
const TIN_SIDE: V3 = [-0.06, 1.08, -0.45];
const WRAP_R_KEYS: Key[] = [
  [212.0, TIN_EDGE(1.9)],
  [212.7, TIN_EDGE(1.9)],
  [214.1, TIN_EDGE(0)],
  [214.6, TIN_EDGE(0)],
  [215.1, TIN_EDGE(0)],
];

/** A cut on the action: two marks one frame apart, so the actor is simply elsewhere afterwards. */
const J = 0.002;

export const Z_MARKS: Mark[] = [
  { t: 170.0, x: 1.97, z: -1.95, yaw: 0 },
  { t: 170.9, x: 1.97, z: -1.95 },
  { t: 173.4, x: 1.9, z: -0.55 },
  { t: 174.3, x: 1.05, z: -0.5 },
  { t: 175.4, x: 0.5, z: -0.95 },
  { t: 176.4, x: -0.5, z: -0.88 },
  { t: 176.95, yaw: 0 },
  { t: 192.0 - J, x: -0.5, z: -0.88, yaw: 0 },
  { t: 192.0, x: FIRE.x, z: FIRE.z, yaw: FIRE.yaw },
  { t: 196.4, x: FIRE.x, z: FIRE.z, yaw: FIRE.yaw },
  { t: 197.3, x: 0.8, z: -1.0 },
  { t: 198.3, x: -1.0, z: -1.0 },
  { t: 198.75, x: -1.75, z: -0.82 },
  { t: 199.0, x: AT_BUNDLE.x, z: AT_BUNDLE.z, yaw: AT_BUNDLE.yaw },
  { t: 212.0 - J, x: AT_BUNDLE.x, z: AT_BUNDLE.z, yaw: AT_BUNDLE.yaw },
  { t: 212.0, x: -0.5, z: -0.88, yaw: 0 },
  { t: 215.3, x: -0.5, z: -0.88, yaw: 0 },
  { t: 216.2, x: 0.6, z: -0.6 },
  { t: 217.2, x: 1.2, z: 0.0 },
  { t: 218.2, x: 1.9, z: 0.0 },
  { t: 219.4, x: 1.95, z: -0.55 },
  { t: 220.5, x: 1.97, z: -1.9 },
  { t: 221.7, x: 1.97, z: -2.55 },
];

function armsBullets(t: number, at: At): Pose {
  const r = reachBody("R", at, bulletsWant(t), H, -0.3, 0.7);
  const l = aim("L", at, r.lean, [-0.14, 1.06, -0.22]);
  const w = ramp(t, 177.0, 177.2) * (1 - ramp(t, 186.6, 187.0));
  return lerpPose(REST, { hips: [r.lean, 0, 0], neck: [0.22, 0, 0], armR: r.arm, armL: l.arm }, w);
}

function armsLoad(t: number, at: At): Pose {
  const lower = ramp(t, 191.4, 191.95);
  const grip: V3 = [lerp(GRIP_AT[0], -0.44, lower), lerp(GRIP_AT[1], 1.1, lower), lerp(GRIP_AT[2], -0.42, lower)];
  const hold = holdGrip(at, grip);
  const r = aim("R", at, hold.lean, track(LOAD_KEYS, t));
  // eyes on the magazine, then up to the pistol
  const up = ramp(t, 189.3, 189.9);
  const w = 1 - ramp(t, 191.5, 192.0);
  return lerpPose(REST, { hips: [hold.lean, 0, 0], neck: [lerp(0.3, 0.04, up), lerp(-0.3, 0, up), 0], armL: hold.arm, armR: r.arm }, w);
}

const fireVec = new THREE.Vector3();
function armsFire(t: number, at: At): Pose {
  const sh = shoulder("R", at, 0.04);
  fireVec.set(BUNDLE.x - sh[0], BUNDLE.y - sh[1], BUNDLE.z - sh[2]);
  const flat = Math.hypot(fireVec.x, fireVec.z);
  const aimPitch = Math.atan2(fireVec.y, flat);
  const raise = smooth(ramp(t, 192.1, 192.9)) * (1 - 0.75 * ramp(t, 195.9, 196.4));
  let kick = 0;
  for (const ts of FIRE_T) if (t >= ts) kick += 0.34 * Math.exp(-(t - ts) * 11);
  const pitch = lerp(-0.85, aimPitch, raise) + kick;
  fireVec.set(fireVec.x / flat, Math.tan(pitch), fireVec.z / flat).normalize();
  const target: V3 = [sh[0] + fireVec.x * L, sh[1] + fireVec.y * L, sh[2] + fireVec.z * L];
  const l = aim("L", at, 0.04, [target[0], target[1] - 0.05, target[2]]);
  return { hips: [0.04 - kick * 0.12, 0, 0], neck: [0.06, 0, 0], armR: reachArm("R", at, 0.04, target, H), armL: l.arm };
}

function armsBeef(t: number, at: At): Pose {
  const want = track(BEEF_R_KEYS, t);
  const cut = pulse(t, 202.4, 204.5, 0.1);
  const stroke = pulse(t, 202.6, 203.2, 0.25) + pulse(t, 203.5, 204.1, 0.25);
  const saw = Math.sin((t - 202.4) * 9) * 0.03 * cut;
  const w: V3 = [want[0] + saw, want[1] - 0.08 * stroke, want[2] + saw * 0.5];
  const r = reachBody("R", at, w, H, 0, 0.9);
  const l = aim("L", at, r.lean, track(BEEF_L_KEYS, t));
  const k = ramp(t, 199.0, 199.5) * (1 - ramp(t, 205.0, 205.5));
  return lerpPose(REST, { hips: [r.lean, 0, 0], neck: [0.25, 0, 0], armR: r.arm, armL: l.arm }, k);
}

function armsPalm(t: number, at: At): Pose {
  const lean = 0.12;
  const sh = shoulder("L", at, lean);
  tmpDir.set(0.16 + 0.06 * Math.sin(t * 0.6), 0.42 + 0.03 * Math.sin(t * 0.43), -0.85).normalize();
  const target: V3 = [sh[0] + tmpDir.x * L, sh[1] + tmpDir.y * L, sh[2] + tmpDir.z * L];
  return { hips: [lean, 0, 0], neck: [0.3, 0.12, 0], armL: reachArm("L", at, lean, target, H), armR: [0.05, 0, 0.04] };
}

function armsWrap(t: number, at: At): Pose {
  const lean = 0.3;
  const r = aim("R", at, lean, track(WRAP_R_KEYS, t));
  const l = aim("L", at, lean, TIN_SIDE);
  const k = 1 - ramp(t, 214.6, 215.1);
  return lerpPose(REST, { hips: [lean, 0, 0], neck: [0.22, 0, 0], armR: r.arm, armL: l.arm }, k);
}

// ---------------------------------------------------------------------------
// Effects tied to the four shots
// ---------------------------------------------------------------------------

const MUZZLE = new THREE.Vector3();
const AIM_DIR = new THREE.Vector3();
const HIT = new THREE.Vector3(...bWorld(0.06, 0.02, 0.26));
const SMOKE_JETS: JetSpec[] = FIRE_T.map((ts, i) => ({
  origin: () => MUZZLE,
  dir: () => AIM_DIR,
  start: ts,
  duration: 0.06,
  count: 26,
  speed: 2.4,
  spread: 0.38,
  life: 1.9,
  size: 0.045,
  seed: 40 + i,
  colour: [0.62, 0.62, 0.64],
  drag: 2.4,
}));
const DUST_JETS: JetSpec[] = FIRE_T.map((ts, i) => ({
  origin: HIT,
  dir: new THREE.Vector3(AIM_DIR.x, AIM_DIR.y + 0.35, AIM_DIR.z).normalize(),
  start: ts + 0.01,
  duration: 0.05,
  count: 18,
  speed: 1.5,
  spread: 0.9,
  life: 1.1,
  size: 0.028,
  seed: 60 + i,
  colour: [0.74, 0.71, 0.65],
  gravity: 2,
}));

const flashAt = (t: number): number => {
  let f = 0;
  for (const ts of FIRE_T) if (t >= ts && t < ts + 0.07) f = Math.max(f, 1 - (t - ts) / 0.07);
  return f;
};
const shakeAt = (t: number): number => {
  let a = 0;
  for (const ts of FIRE_T) if (t >= ts) a += Math.exp(-(t - ts) * 9);
  return a;
};
const swayAt = (t: number): number => {
  let a = 0.006 * Math.sin(t * 0.9);
  for (const ts of FIRE_T) if (t > ts) a += 0.05 * Math.exp(-(t - ts) * 0.55) * Math.sin((t - ts) * 3.0);
  return a;
};
const doorOpen = (t: number): number => (t < 173.4 ? 1 : t < 220.3 ? 1 - ramp(t, 173.4, 174.2) : ramp(t, 220.3, 221.0));

const Q_UP = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
const Q_FLAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0));
const tmpM = new THREE.Matrix4();
const tmpV = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpV4 = new THREE.Vector3();
const tmpQ = new THREE.Quaternion();
const ONE = new THREE.Vector3(1, 1, 1);
const ZERO = new THREE.Vector3(0, 0, 0);

function setInstance(mesh: THREE.InstancedMesh, index: number, x: number, y: number, z: number, q: THREE.Quaternion, visible: boolean, colour?: THREE.Color): void {
  tmpM.compose(tmpV.set(x, y, z), q, visible ? ONE : ZERO);
  mesh.setMatrixAt(index, tmpM);
  if (colour) mesh.setColorAt(index, colour);
}

interface Tool {
  held: Held;
  rest: V3;
  offset: V3;
}

class CellarSet {
  readonly group = new THREE.Group();
  readonly zhang: Actor;
  readonly bulb = new THREE.Group();
  readonly spot: THREE.SpotLight;
  readonly spill: THREE.SpotLight;
  readonly spillFill = new THREE.PointLight(0xcfe0ff, 0, 7, 2);
  readonly flashLight = new THREE.PointLight(0xffd6a0, 0, 10, 2);
  /** A soft bounce from the camera side, only while the pistol is loaded: without it the fists and the gun are black slabs. */
  readonly fill = new THREE.PointLight(0xffdcb4, 0, 3.6, 2);
  readonly hemi = new THREE.HemisphereLight(0x5a6270, 0x2a2620, 0.35);
  readonly door = buildDoorLeaf();
  readonly bodies: THREE.InstancedMesh;
  readonly tips: THREE.InstancedMesh;
  readonly pliers: Tool;
  readonly glue: Tool;
  readonly knife: Tool;
  readonly magazine = makeMagazine();
  readonly pistol = makePistol();
  readonly slide: THREE.Mesh;
  readonly flash: THREE.Mesh;
  readonly tin: THREE.Group;
  readonly tinLid: THREE.Group;
  readonly lowerA: THREE.Mesh;
  readonly lowerB: THREE.Mesh;
  readonly lidPivot = new THREE.Group();
  readonly beefA: THREE.Mesh;
  readonly beefB: THREE.Mesh;
  readonly heap: THREE.Mesh;
  readonly smoke = new Puffs(200, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5, depthWrite: false }));
  readonly dust = new Puffs(120, new THREE.MeshBasicMaterial());

  constructor() {
    const g = this.group;
    g.name = "set:cellar";
    const bulb2 = buildBulb(1.4375);
    bulb2.group.position.set(-1.85, (RY - 1) * V, -1.3);
    const lamp2 = new THREE.PointLight(0xffc890, 2.4, 5.5, 2);
    lamp2.position.y = -1.4375 - 0.1;
    bulb2.group.add(lamp2);
    g.add(buildShell(), buildCorridor(), this.door, buildShelf(), buildBoxes(), buildTable(), buildStand(), buildDish(DISH_T.x, DISH_T.z), buildDish(DISH_S.x, DISH_S.z), bulb2.group);

    // the main bulb hangs from the middle beam, right over the table
    const cord = 29 * V - 2.22;
    this.bulb.position.set(-0.3, 29 * V, -0.1);
    const built = buildBulb(cord);
    this.bulb.add(built.group);
    this.spot = new THREE.SpotLight(0xffc27a, 8, 9, 1.1, 0.5, 2);
    this.spot.position.set(0, -cord - 0.1, 0);
    this.spot.target.position.set(0, -cord - 3, 0);
    this.spot.castShadow = true;
    this.spot.shadow.mapSize.set(1024, 1024);
    this.spot.shadow.bias = -0.0008;
    this.spot.shadow.normalBias = 0.03;
    this.spot.shadow.camera.near = 0.2;
    this.spot.shadow.camera.far = 9;
    const fill = new THREE.PointLight(0xffc27a, 1.2, 8, 2);
    fill.position.copy(this.spot.position);
    this.bulb.add(this.spot, this.spot.target, fill);
    g.add(this.bulb);

    // cold light through the door at the top of the stair
    this.spill = new THREE.SpotLight(0xcfe0ff, 0, 9, 0.4, 0.7, 2);
    this.spill.position.set(1.97, 2.7, -2.9);
    this.spill.target.position.set(1.9, 0, -0.5);
    this.spillFill.position.set(1.9, 1.6, -0.9);
    this.fill.position.set(-1.6, 1.3, 0.6);
    g.add(this.spill, this.spill.target, this.spillFill, this.flashLight, this.fill, this.hemi);

    this.door.position.set(px(38), 12 * V, Z0 + V - V / 2);

    // thirty-six rounds, each of which loses a copper tip and gains a meteorite one
    const roundMat = voxelMaterial({ roughness: 0.55, metalness: 0.3 });
    this.bodies = new THREE.InstancedMesh(roundGeometry(4, false), roundMat, 36);
    this.tips = new THREE.InstancedMesh(roundGeometry(3, true), roundMat, 108);
    for (const m of [this.bodies, this.tips]) {
      m.castShadow = true;
      m.receiveShadow = true;
      m.frustumCulled = false;
      g.add(m);
    }
    for (let i = 0; i < 108; i++) this.tips.setColorAt(i, COPPER);

    const { tin, lid } = buildTin();
    this.tin = tin;
    this.tinLid = lid;
    tin.position.set(TIN.x, TIN.y + 0.04, TIN.z);
    g.add(tin);

    const tool = (mesh: THREE.Mesh, length: number, rest: V3): Tool => {
      const offset: V3 = [0, 0, -(TOOL_TIP - length / 2)];
      return { held: new Held(mesh, offset), rest, offset };
    };
    this.pliers = tool(buildPliers(), 14 * 0.3 * PX, PLIERS_AT);
    this.glue = tool(buildGlue(), 10 * 0.3 * PX, GLUE_AT);
    const knife = makeKnife();
    knife.scale.setScalar(1.5);
    this.knife = tool(knife, 8 * 0.3 * PX * 1.5, HIP_R);
    g.add(this.pliers.held.pivot, this.glue.held.pivot, this.knife.held.pivot);
    g.add(this.magazine);

    this.pistol.scope.visible = false;
    this.slide = this.pistol.slide;
    this.flash = glowBox(0.07, 0.07, 0.14, 0xffd9a0, 3.5);
    this.flash.position.copy(this.pistol.muzzle.position).add(tmpV.set(0, 0, 0.06));
    this.flash.visible = false;
    this.pistol.group.add(this.flash);

    // the test bundle on its crate
    const bundle = new THREE.Group();
    bundle.position.set(BUNDLE.x, BUNDLE.y, BUNDLE.z);
    bundle.rotation.y = BUNDLE.yaw;
    const lower = (holes: boolean): THREE.Mesh => {
      const m = bundleGrid(holes).mesh(BV, lambertMaterial(), "min");
      m.position.set(-0.275, -0.175, -0.2375);
      bundle.add(m);
      return m;
    };
    this.lowerA = lower(false);
    this.lowerB = lower(true);
    this.lidPivot.position.set(0, 0.075, -0.2375);
    this.lidPivot.add(bundleLid().mesh(BV, lambertMaterial(), "min"));
    const beef = (cut: boolean): THREE.Mesh => {
      const m = beefGrid(cut).mesh(BV, voxelMaterial({ roughness: 0.55 }), "min");
      m.position.set(-0.2, -0.1, -0.1625);
      bundle.add(m);
      return m;
    };
    this.beefA = beef(false);
    this.beefB = beef(true);
    const crate = crateGrid().mesh(BV, lambertMaterial(), "min");
    crate.position.set(-0.275, -0.625, -0.2375);
    bundle.add(crate, this.lidPivot);
    g.add(bundle);

    this.zhang = new Actor({
      look: LOOK_ZHANG,
      faces: { focus: { browStyle: "stern", mouth: "firm" }, soft: { browStyle: "soft", mouth: "neutral" } },
      outfit: OUTFIT_ZHANG_COAT,
      heightM: H,
    });
    g.add(this.zhang.root);
    // the grit he lifts out of the beef, lying on the end of the fist
    this.heap = makeFragments(0.011, 7, 46);
    this.heap.rotation.x = Math.PI / 2;
    this.heap.position.set(0, 0, 0.05);
    this.zhang.figure.anchors.handL.add(this.heap);

    g.add(this.smoke.mesh, this.dust.mesh);
  }

  placeTool(tool: Tool, inHand: boolean): void {
    const pivot = tool.held.pivot;
    if (inHand) {
      const hand = this.zhang.figure.anchors.handR;
      if (pivot.parent !== hand) hand.add(pivot);
      pivot.position.set(0, 0, 0);
      tool.held.aim(hand, POINT_DOWN);
    } else {
      if (pivot.parent !== this.group) this.group.add(pivot);
      pivot.quaternion.identity();
      pivot.position.set(tool.rest[0] - tool.offset[0], tool.rest[1] - tool.offset[1], tool.rest[2] - tool.offset[2]);
    }
  }
}

function bundleLid(): VoxelGrid {
  const g = new VoxelGrid(22, 4, 19);
  g.box(0, 0, 0, 21, 3, 18, (x, y, z) => cloth(x, y + 10, z, 103));
  return g;
}

class CellarScene {
  constructor(readonly set: CellarSet) {}

  apply(t: number): void {
    const s = this.set;
    const st = markState(Z_MARKS, t);
    const onStairs = st.x > px(34) && st.z < pz(15);
    const y = onStairs ? stairY(st.z) : 0;
    const at: At = { x: st.x, y, z: st.z, yaw: st.yaw };
    let pose: Pose = st.pose;
    let face = "focus";
    if (t >= 177.0 && t < 187.0) pose = armsBullets(t, at);
    else if (t >= 187.0 && t < 192.0) pose = armsLoad(t, at);
    // the body settles from one task into the next across the cut between the two shots
    if (t >= 186.5 && t < 187.15) pose = lerpPose(armsBullets(t, at), armsLoad(t, at), smooth((t - 186.5) / 0.65));
    else if (t >= 192.0 && t < 196.4) pose = armsFire(t, at);
    else if (t >= 196.4 && t < 199.0) pose = { ...st.pose, armR: [-0.18, 0, 0.05] };
    else if (t >= 199.0 && t < 205.6) pose = armsBeef(t, at);
    else if (t >= 205.6 && t < 212.0) {
      pose = armsPalm(t, at);
      face = "soft";
    } else if (t >= 212.0 && t < 215.0) pose = armsWrap(t, at);
    else if (t >= 215.0) {
      // out with the tin in the left hand; the right hand pushes the door at the top
      const carry = ramp(t, 215.0, 215.6);
      pose = { ...st.pose, armL: [lerp(st.pose.armL?.[0] ?? 0, -0.4, carry), 0, -0.05] };
      const push = pulse(t, 219.9, 221.0, 0.3);
      if (push > 0) pose = { ...pose, armR: [-1.3 * push, 0, 0.08] };
    }
    applyState(s.zhang, { ...st, y }, breathe(pose, t, 0.35));
    s.zhang.face(face);
    s.zhang.root.updateWorldMatrix(true, true);
    const handR = s.zhang.figure.anchors.handR;
    const handL = s.zhang.figure.anchors.handL;

    // --- the magazine and the pistol --------------------------------------------
    const mag = s.magazine;
    mag.visible = t < 190.4;
    if (t < 189.45) {
      mag.position.set(MAG.x, MAG.y + 0.034, MAG.z);
      mag.quaternion.identity();
    } else if (t < 190.4) {
      // in the right fist: from under it, round the front, onto its top edge, then up into the grip
      const grab = ramp(t, 189.45, 189.62), k = ramp(t, 189.45, 189.95), k2 = ramp(t, 190.05, 190.4);
      const under = handR.localToWorld(tmpV.set(UNDER[0], UNDER[1] - 0.034, UNDER[2]));
      const top = handR.localToWorld(tmpV2.set(TOP_EDGE[0], TOP_EDGE[1] + 0.034, TOP_EDGE[2]));
      tmpV3.lerpVectors(under, top, k).addScaledVector(handR.getWorldDirection(tmpV4), 0.07 * Math.sin(Math.PI * k));
      s.pistol.group.localToWorld(tmpV4.set(0, -0.3 * PX, GRIP_Z));
      tmpV3.lerp(tmpV4, k2);
      mag.position.set(lerp(MAG.x, tmpV3.x, grab), lerp(MAG.y + 0.034, tmpV3.y, grab), lerp(MAG.z, tmpV3.z, grab));
      s.pistol.group.getWorldQuaternion(tmpQ);
      mag.quaternion.identity().slerp(tmpQ, k2);
    }
    const holder = t < 192.0 ? handL : handR;
    if (s.pistol.group.parent !== holder) holder.add(s.pistol.group);
    s.pistol.group.visible = t < 199.0;
    const rack = t > 190.8 && t < 191.15 ? Math.sin(((t - 190.8) / 0.35) * Math.PI) : 0;
    s.slide.position.z = SLIDE_AT[2] - 0.9 * PX * rack;

    // --- the thirty-six rounds -------------------------------------------------
    // the first four are carried to the magazine under the right fist, and stay seated
    // in it with their tips showing until the next one pushes them down
    const carry = handR.localToWorld(tmpV.set(UNDER[0], UNDER[1], UNDER[2]));
    mag.updateWorldMatrix(true, false);
    for (let i = 0; i < 36; i++) {
      const [sx, sz] = slotOf(i);
      let bx = sx, by = ROUND_BASE + 0.016, bz = sz;
      let bq: THREE.Quaternion = Q_UP;
      let show = true;
      const tm = i < 4 ? T_MAG(i) : Infinity;
      if (i < 4 && t >= tm - 0.22) {
        if (t < tm + 0.03) {
          const k = ramp(t, tm - 0.22, tm - 0.13);
          bx = lerp(sx, carry.x, k);
          by = lerp(by, carry.y - 0.04, k);
          bz = lerp(sz, carry.z, k);
        } else {
          mag.localToWorld(tmpV.set(0, MAG_SEAT, 0));
          bx = tmpV.x;
          by = tmpV.y;
          bz = tmpV.z;
          bq = tmpQ.copy(mag.quaternion).multiply(Q_UP);
          show = t < (i < 3 ? T_MAG(i + 1) + 0.03 : 190.4);
        }
      }
      if (i >= 4 && t >= 212) {
        [bx, bz] = tinSlot(i - 4);
        by = TIN.y + 0.036;
      }
      setInstance(s.bodies, i, bx, by, bz, bq, show);
      const tp = T_PLUCK(i), tg = T_GLUE(i);
      const copper = t < tp;
      tmpV2.set(0, 0.028, 0).applyQuaternion(bq);
      setInstance(s.tips, i, bx + tmpV2.x, by + tmpV2.y, bz + tmpV2.z, bq, show && (copper || t >= tg), copper ? COPPER : METEOR);
      setInstance(s.tips, 36 + i, DISH_T.x + ((i % 6) - 2.5) * 0.018, DISH_T.y + 0.012, DISH_T.z + (Math.floor(i / 6) - 2.5) * 0.018, Q_FLAT, t >= tp, COPPER);
      setInstance(s.tips, 72 + i, DISH_S.x + ((i % 6) - 2.5) * 0.018, DISH_S.y + 0.012, DISH_S.z + (Math.floor(i / 6) - 2.5) * 0.018, Q_FLAT, t < tg, METEOR);
    }
    s.bodies.instanceMatrix.needsUpdate = true;
    s.tips.instanceMatrix.needsUpdate = true;
    if (s.tips.instanceColor) s.tips.instanceColor.needsUpdate = true;

    // --- tools ------------------------------------------------------------------
    s.placeTool(s.pliers, t >= 177.25 && t < 181.7);
    s.placeTool(s.glue, t >= 181.95 && t < 186.5);
    s.placeTool(s.knife, t >= 201.9 && t < 205.0);
    s.knife.held.pivot.visible = t >= 201.9 && t < 205.0;

    // --- the tin ----------------------------------------------------------------
    s.tinLid.rotation.x = -(t < 212.7 ? 1.9 : 1.9 * (1 - ramp(t, 212.7, 214.1)));
    const lift = ramp(t, 215.0, 215.3);
    if (lift > 0) {
      handL.getWorldPosition(tmpV);
      const c = Math.cos(st.yaw), sn = Math.sin(st.yaw);
      const carry = ramp(t, 215.0, 215.5);
      const ox = lerp(-0.232, 0.1 * sn, carry), oy = lerp(-0.056, -0.07, carry), oz = lerp(-0.155, 0.1 * c, carry);
      s.tin.position.set(lerp(TIN.x, tmpV.x + ox, lift), lerp(TIN.y + 0.04, tmpV.y + oy, lift), lerp(TIN.z, tmpV.z + oz, lift));
    } else {
      s.tin.position.set(TIN.x, TIN.y + 0.04, TIN.z);
    }

    // --- the bundle -------------------------------------------------------------
    s.lowerA.visible = t < FIRE_T[0]!;
    s.lowerB.visible = t >= FIRE_T[0]!;
    s.lidPivot.rotation.x = -1.9 * ramp(t, 200.5, 201.5);
    s.beefA.visible = t < 204.3;
    s.beefB.visible = t >= 204.3;
    s.heap.visible = t >= 205.3 && t < 211.8;

    // --- light: the door, the bulb, the muzzle ----------------------------------
    const open = doorOpen(t);
    s.door.rotation.y = 1.9 * open;
    s.spill.intensity = 25 * open;
    s.spillFill.intensity = 1.2 * open;
    const sway = swayAt(t);
    s.bulb.rotation.set(sway * 0.8, 0, sway * 0.6);

    s.pistol.muzzle.getWorldPosition(MUZZLE);
    const sh = shoulder("R", FIRE, 0.04);
    AIM_DIR.set(BUNDLE.x - sh[0], BUNDLE.y - sh[1], BUNDLE.z - sh[2]).normalize();
    const f = flashAt(t);
    s.flash.visible = f > 0;
    s.flash.scale.set(0.07, 0.07, 0.14).multiplyScalar(0.6 + 0.9 * f);
    s.flash.rotation.z = t * 40;
    s.flashLight.position.copy(MUZZLE).addScaledVector(AIM_DIR, 0.5);
    s.flashLight.position.y += 0.2;
    s.flashLight.intensity = 6 * f;
    // one warm bounce for the loading, another over the bundle while he opens it
    const beefFill = ramp(t, 198.8, 199.4) * (1 - ramp(t, 205.3, 205.8));
    s.fill.intensity = (t < 189.45 ? 2.0 : 1.3) * ramp(t, 186.6, 187.3) * (1 - ramp(t, 191.6, 192.0)) + 3.0 * beefFill;
    if (t > 196) s.fill.position.set(-0.7, 1.3, -1.3);
    s.smoke.begin();
    s.dust.begin();
    for (let i = 0; i < FIRE_T.length; i++) {
      emitJet(s.smoke, SMOKE_JETS[i]!, t);
      emitJet(s.dust, DUST_JETS[i]!, t);
    }
    s.smoke.end();
    s.dust.end();
  }
}

export function buildCellar(): SetEntry {
  const set = new CellarSet();
  return { group: set.group, scene: new CellarScene(set) };
}

export function cellarShots(): Shot<Ctx>[] {
  const S = (id: string) => SHOT[id]!;
  const run = (f: { context: Ctx; time: number }, cam: CamSpec, exposure = 1.0): void => {
    const scene = sceneOf<CellarScene>(f.context, "cellar");
    scene.apply(f.time);
    setCam(f.context.camera, cam);
    f.context.post.bloom.strength = 0.8;
    f.context.post.uniforms.uVignette!.value = 0.7;
    f.context.post.uniforms.uGrain!.value = 0.05;
    f.context.post.exposure = exposure;
  };
  const L = (a: number, b: number, k: number): number => lerp(a, b, smooth(k));
  const heapAt = (f: { context: Ctx }): THREE.Vector3 => sceneOf<CellarScene>(f.context, "cellar").set.heap.getWorldPosition(new THREE.Vector3());

  return [
    // 他从亮着灯的门口下来，门在身后合上，冷光收成一条线。
    shot("stairs", S("stairs").start, S("stairs").end, "cellar", (f) => {
      const k = smooth(f.progress);
      run(f, { pos: [L(-1.9, -1.8, k), 1.35, L(1.7, 1.6, k)], look: [1.2, 1.4, -1.4], fov: 38, near: 0.1, far: 40 });
      f.context.post.uniforms.uFade!.value = 1 - ramp(f.time, 170.0, 171.0);
    }),
    // 子弹座：中景交代他俯身操作；切到桌面高度，只见工具落在弹上。
    shot("bullets", S("bullets").start, S("bullets").end, "cellar", (f) => {
      const t = f.time;
      if (t < 181.6) {
        const k = smooth((t - 177.0) / 4.6);
        run(f, { pos: [L(0.42, 0.36, k), L(1.47, 1.43, k), L(1.34, 1.2, k)], look: [-0.5, 1.15, -0.4], fov: 30, near: 0.05, far: 40 });
      } else {
        const k = smooth((t - 181.6) / 5.4);
        run(f, { pos: [L(-0.42, -0.38, k), L(1.035, 1.03, k), L(0.2, 0.16, k)], look: [-0.5, 0.96, -0.27], fov: 24, near: 0.03, far: 40 });
      }
    }),
    // 桌面上四发压进弹夹；手拿起弹夹，镜头随它一路上摇到眼前的枪：推入握把，拉套筒。
    shot("load", S("load").start, S("load").end, "cellar", (f) => {
      const t = f.time;
      if (t < 189.45) {
        // level with the lips of the magazine: the fist comes in over it with a round under its edge and presses it home
        const k = smooth((t - 187.0) / 2.45);
        run(f, { pos: [L(-1.5, -1.45, k), 1.0, L(-0.24, -0.2, k)], look: [-0.88, 0.985, -0.185], fov: 14, near: 0.05, far: 40 }, 1.4);
      } else {
        // in profile: the magazine up into the grip, then the slide back
        const k = smooth((t - 189.45) / 2.55);
        run(f, { pos: [L(-1.66, -1.58, k), 1.42, L(0.26, 0.2, k)], look: [-0.5, 1.41, -0.2], fov: 30, near: 0.05, far: 40 }, 1.15);
      }
    }),
    // 全景：四枪。枪口焰把整间屋子照亮一次；随后左摇，跟着他走到布包前。
    shot("fire", S("fire").start, S("fire").end, "cellar", (f) => {
      const t = f.time;
      const a = shakeAt(t);
      const pan = smooth(ramp(t, 196.4, 198.9));
      run(f, {
        pos: [-1.3 + wobble(t * 31, 1) * 0.02 * a, 1.35 + wobble(t * 37, 2) * 0.02 * a, 1.5 + wobble(t * 29, 3) * 0.02 * a],
        look: [L(-0.7, -1.7, pan), L(1.0, 0.85, pan), L(-0.8, -1.3, pan)],
        fov: 50,
        near: 0.1,
        far: 40,
      });
      f.context.post.uniforms.uFlash!.value = 0.1 * flashAt(t);
    }),
    // 布包正面的五个弹洞；打开，切开牛肉；越肩看掌心里的一小堆碎石。
    shot("beef", S("beef").start, S("beef").end, "cellar", (f) => {
      const t = f.time;
      if (t < 205.6) {
        const k = smooth((t - 199.0) / 6.6);
        run(f, { pos: [L(-0.72, -1.15, k), L(1.78, 1.72, k), L(-1.98, -2.06, k)], look: [-1.93, 0.64, -1.55], fov: 34, near: 0.05, far: 40 }, 1.35);
      } else {
        const h = heapAt(f);
        const k = smooth((t - 205.6) / 6.4);
        run(f, { pos: [L(-2.1, -2.02, k), L(1.6, 1.64, k), L(-2.1, -2.12, k)], look: [h.x - 0.08, h.y, h.z], fov: L(30, 32, k), near: 0.03, far: 40 }, 1.1);
      }
    }),
    // 铁盒合上；提着它上楼，门外是冷的光。
    shot("wrap", S("wrap").start, S("wrap").end, "cellar", (f) => {
      const t = f.time;
      if (t < 216.0) {
        const k = smooth((t - 212.0) / 4.0);
        run(f, { pos: [L(-0.47, -0.43, k), L(1.56, 1.53, k), L(0.32, 0.28, k)], look: [-0.22, 0.98, -0.42], fov: 26, near: 0.05, far: 40 });
      } else {
        const k = smooth((t - 216.0) / 6.0);
        run(f, { pos: [L(-1.9, -1.8, k), 1.35, L(1.7, 1.6, k)], look: [1.2, 1.4, -1.4], fov: 38, near: 0.1, far: 40 });
        f.context.post.uniforms.uFade!.value = ramp(t, 221.2, 222.0);
      }
    }),
  ];
}

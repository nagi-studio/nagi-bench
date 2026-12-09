import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { voxelMaterial, type Pose } from "@agentbench/voxel-kit";
import { applyState, breathe, markState, reachArm, type Mark } from "../stage/acting";
import { sceneOf, setCam, shot, type CamSpec, type Ctx, type SetEntry } from "../stage/context";
import { Actor, LOOK_ZHANG, OUTFIT_ZHANG_COAT } from "../stage/figures";
import { Puffs, emitJet, type JetSpec } from "../stage/fx";
import { glowBox, makeCylinder, makeDeskLamp, makeMeteorite } from "../stage/props";
import { B, hash, lerp, ramp, smooth } from "../stage/units";
import { VoxelGrid, fbm3, glowMaterial, lambertMaterial, shade, speckle, type Colour } from "../stage/voxel";
import { SHOT } from "./timing";

/**
 * 模型制作车间 —— the institute's model shop after hours. A CNC turning centre with
 * its work light still on, a cart with a tray of thirty-six pencil-thick rods, a
 * warm desk lamp on the bench of ship models, night in the windows. Cold light
 * pours out of the machine, warm light sits in the corner, and nothing else moves.
 *
 * The room is 10.8 x 3.375 x 7.2 m. The machine's opening faces +Z; the benches
 * are on the left wall (-X), the door on the right wall (+X).
 */

const V = B / 2;
const RX = 96, RY = 30, RZ = 64;
const X0 = (-RX / 2) * V, Z0 = (-RZ / 2) * V;
const px = (i: number): number => X0 + i * V;
const pz = (i: number): number => Z0 + i * V;

const DADO = 0x3d5a4a, WALL = 0xb4b1a6, FLOOR = 0x3b3e42, LINE = 0xc9a227, FRAME = 0x343a40;
const WINDOWS: Array<[number, number]> = [[8, 27], [34, 53], [60, 79]];

const wallPaint = (x: number, y: number, z: number): Colour => {
  if (y === 1) return 0x24282b;
  if (y <= 10) return shade(speckle(DADO, x, y, z, 0.05, 3), y === 10 ? 0.7 : 1);
  const stain = fbm3(x * 0.09, y * 0.09, z * 0.09, 3, 9);
  return shade(speckle(WALL, x, y, z, 0.03, 2), 0.82 + stain * 0.26);
};

function buildShell(): THREE.Mesh {
  const g = new VoxelGrid(RX, RY, RZ);
  g.box(0, 0, 0, RX - 1, 0, RZ - 1, (x, _y, z) => {
    const line = (z === 37 && x >= 25 && x <= 62) || ((x === 25 || x === 62) && z >= 12 && z <= 37);
    if (line && hash(x, 0, z, 5) > 0.14) return shade(LINE, 0.8 + hash(x, 0, z, 6) * 0.3);
    return shade(speckle(FLOOR, x, 0, z, 0.05, 11), 0.88 + fbm3(x * 0.08, 0, z * 0.08, 2, 4) * 0.24);
  });
  g.box(0, 1, 0, RX - 1, RY - 2, 0, wallPaint);
  g.box(0, 1, RZ - 1, RX - 1, RY - 2, RZ - 1, wallPaint);
  g.box(0, 1, 0, 0, RY - 2, RZ - 1, wallPaint);
  g.box(RX - 1, 1, 0, RX - 1, RY - 2, RZ - 1, wallPaint);
  g.box(0, RY - 1, 0, RX - 1, RY - 1, RZ - 1, (x, _y, z) => shade(speckle(0x2b2d30, x, 0, z, 0.05, 8), 1));
  for (const z of [15, 31, 47]) g.box(0, RY - 3, z, RX - 1, RY - 2, z + 1, () => 0x202225);

  // three windows on the back wall, night behind them
  for (const [a, b] of WINDOWS) {
    g.carve(a, 12, 0, b, 24, 0);
    for (let x = a + 5; x < b; x += 5) g.box(x, 12, 0, x, 24, 0, FRAME);
    g.box(a, 18, 0, b, 18, 0, FRAME);
    g.box(a - 1, 11, 0, b + 1, 11, 0, FRAME);
  }

  // the door he came in by, on the right wall
  g.box(RX - 1, 2, 44, RX - 1, 22, 53, (_x, y, z) => {
    if (z === 44 || z === 53 || y === 22) return 0x2a3138;
    if (y >= 14 && y <= 19 && z >= 47 && z <= 50) return 0x0e1418;
    if (y === 11 && z === 46) return 0xc8ccd0;
    return shade(speckle(0x4a5a66, 0, y, z, 0.04, 6), 1);
  });
  // a notice board and a skirting of cable tray
  g.box(RX - 1, 12, 28, RX - 1, 20, 38, (x, y, z) => {
    const paper = (y >= 14 && y <= 18 && z >= 30 && z <= 32) || (y >= 13 && y <= 16 && z >= 34 && z <= 36);
    if (paper) return shade(0xd8d4c6, 0.85 + hash(x, y, z, 3) * 0.15);
    return shade(speckle(0x8a6e48, x, y, z, 0.06, 4), 1);
  });

  const mesh = g.mesh(V, lambertMaterial(), "min");
  mesh.position.set(X0, 0, Z0);
  mesh.frustumCulled = false;
  return mesh;
}

/** The city at night, far beyond the glass: dark blocks with a few lit windows. */
function buildNight(): THREE.Mesh {
  const g = new VoxelGrid(RX, 20, 1);
  for (let x = 0; x < RX; x++) {
    const h = 2 + Math.floor(hash(Math.floor(x / 5), 7) * 10);
    for (let y = 0; y < 20; y++) {
      if (y >= h) g.set(x, y, 0, 0x0a1426);
      else g.set(x, y, 0, hash(x, y, 3) > 0.9 ? 0xffc878 : shade(0x0e1622, 0.8 + hash(x, y, 4) * 0.5));
    }
  }
  const m = g.mesh(V, glowMaterial(1.5), "min");
  m.position.set(X0, 11 * V, Z0 - 0.6);
  m.castShadow = false;
  m.receiveShadow = false;
  return m;
}

function buildBench(): THREE.Mesh {
  const g = new VoxelGrid(7, 8, 36);
  g.box(0, 7, 0, 6, 7, 35, (x, _y, z) => shade(speckle(0x6a4a34, x, 0, z, 0.07, 51), x === 6 ? 1.15 : 1));
  g.box(0, 2, 0, 6, 2, 35, (x, _y, z) => shade(speckle(0x4a4f55, x, 0, z, 0.05, 52), 1));
  for (const z of [0, 17, 35]) for (const x of [0, 6]) g.box(x, 0, z, x, 6, z, 0x3a3f45);
  g.box(0, 5, 0, 0, 6, 35, 0x3a3f45);
  const m = g.mesh(V, lambertMaterial(), "min");
  m.position.set(X0 + V, 0, pz(8));
  return m;
}

/** A pegboard of tools above the bench. */
function buildPegboard(): THREE.Mesh {
  const g = new VoxelGrid(1, 13, 30);
  g.box(0, 0, 0, 0, 12, 29, (x, y, z) => {
    const dark = 0x23272b;
    if (y >= 3 && y <= 10 && (z === 4 || z === 5)) return dark;
    if (y === 10 && z >= 4 && z <= 5) return dark;
    if (y >= 5 && y <= 10 && z === 9) return dark;
    if (y >= 9 && y <= 10 && z >= 8 && z <= 10) return dark;
    if (y >= 3 && y <= 9 && (z === 14 || z === 15)) return 0x6a4a34;
    if (y >= 9 && y <= 10 && z >= 13 && z <= 16) return 0x3a3f45;
    if (y >= 3 && y <= 8 && z >= 20 && z <= 27 && z - 20 <= (y - 3) * 1.5) return 0x8a9097;
    if (y === 3 && z >= 19 && z <= 27) return dark;
    return shade(speckle(0x8a7355, x, y, z, 0.06, 12), 1);
  });
  const m = g.mesh(V / 2, lambertMaterial(), "min");
  m.position.set(X0 + V, 1.2, pz(10));
  return m;
}

function buildShipModel(): THREE.Mesh {
  const g = new VoxelGrid(14, 7, 6);
  g.box(2, 3, 2, 12, 4, 3, 0xdfe3e6);
  g.box(13, 3, 2, 13, 3, 3, 0xdfe3e6);
  g.box(6, 5, 2, 8, 5, 3, 0x9aa3ab);
  g.box(3, 3, 0, 6, 3, 5, 0x8f98a1);
  g.box(0, 3, 2, 1, 4, 3, 0x343a41);
  g.box(4, 4, 2, 11, 4, 2, 0x2f5fa8);
  g.box(4, 4, 3, 11, 4, 3, 0x2f5fa8);
  g.box(7, 1, 2, 7, 2, 3, 0x23272b);
  g.box(6, 0, 1, 8, 0, 4, 0x23272b);
  return g.mesh(0.035, lambertMaterial(), "min");
}

function buildRocketModel(): THREE.Mesh {
  const g = new VoxelGrid(5, 14, 5);
  g.box(1, 1, 1, 3, 10, 3, 0xe6e8ea);
  g.box(2, 11, 2, 2, 11, 2, 0xe6e8ea);
  g.box(2, 12, 2, 2, 13, 2, 0xc23a2a);
  g.box(1, 8, 1, 3, 8, 3, 0x2f5fa8);
  g.box(0, 0, 2, 0, 2, 2, 0xc23a2a);
  g.box(4, 0, 2, 4, 2, 2, 0xc23a2a);
  g.box(2, 0, 0, 2, 2, 0, 0xc23a2a);
  g.box(2, 0, 4, 2, 2, 4, 0xc23a2a);
  g.box(1, 0, 1, 3, 0, 3, 0x343a41);
  return g.mesh(0.035, lambertMaterial(), "min");
}

function buildLockers(): THREE.Mesh {
  const g = new VoxelGrid(5, 20, 16);
  g.box(0, 0, 0, 4, 19, 15, (x, y, z) => {
    if (x === 0) return 0x2a3238;
    const k = z % 5;
    if (k === 4 || y === 19) return 0x2f3a44;
    if (x === 4 && y >= 15 && y <= 17 && k >= 1 && k <= 3) return 0x1c242a;
    if (x === 4 && y === 9 && k === 3) return 0xc8ccd0;
    return shade(speckle(0x4d6577, x, y, z, 0.04, 14), 1);
  });
  const m = g.mesh(V, lambertMaterial(), "min");
  m.position.set(px(RX - 6), 0, pz(8));
  return m;
}

// ---------------------------------------------------------------------------
// The machine
// ---------------------------------------------------------------------------

const MV = B / 4;
const MX = 46, MY = 36, MZ = 29;
const M0 = new THREE.Vector3(-1.9, 0, -1.95);
const mx = (i: number): number => M0.x + i * MV;
const my = (i: number): number => i * MV;
const mz = (i: number): number => M0.z + i * MV;
/** Index of the front wall in the machine grid. */
const MF = 27;
/** Spindle axis. */
const AXIS_Y = 1.35, AXIS_Z = mz(14);

function buildMachine(): THREE.Mesh {
  const g = new VoxelGrid(MX, MY, MZ);
  g.box(0, 0, 0, MX - 1, 13, MF, (x, y, z) => {
    if (y === 0) return 0x181c20;
    if (y === 13) return 0x46535e;
    const seam = (z === MF && x % 11 === 0) || (z % 9 === 0 && (x === 0 || x === MX - 1));
    return shade(speckle(0x2f3d4a, x, y, z, 0.04, 3), seam ? 0.72 : 1);
  });
  g.shell(0, 14, 0, MX - 1, MY - 1, MF, (x, y, z) => {
    const seam = (x % 12 === 0 && (z === MF || z === 0)) || (y === 22 && (x === 0 || x === MX - 1)) || (z % 9 === 0 && (x === 0 || x === MX - 1));
    return shade(speckle(0xc3c8cb, x, y, z, 0.03, 5), seam ? 0.76 : 1);
  });
  g.shell(1, 14, 1, MX - 2, MY - 2, MF - 1, (x, y, z) => shade(speckle(y === 14 ? 0x1e2124 : 0x2b2f34, x, y, z, 0.05, 6), 1));
  g.carve(2, 15, 2, MX - 3, MY - 3, MF - 2);

  // the opening in the front wall, with its trim
  g.carve(14, 17, MF - 1, 41, 33, MF);
  g.box(13, 16, MF, 42, 34, MF, 0x262b30);
  g.carve(14, 17, MF, 41, 33, MF);

  // spindle housing on the left, tool turret on the right
  g.box(2, 19, 9, 5, 29, 18, (x, y, z) => shade(speckle(0x2a2f35, x, y, z, 0.05, 7), 1));
  g.box(18, 15, 10, 26, 21, 18, (x, y, z) => {
    const edge = x === 18 || x === 26 || y === 15 || y === 21 || z === 10 || z === 18;
    return edge ? 0x2a2f35 : shade(speckle(0x4a5057, x, y, z, 0.05, 8), 1);
  });
  g.box(17, 20, 16, 17, 24, 17, 0x202428);

  // control panel on the left of the opening
  g.box(2, 17, MF + 1, 12, 31, MF + 1, (x, y) => {
    if (x >= 4 && x <= 10 && y >= 24 && y <= 29) return 0x0b2a1c;
    if (x === 5 && y === 20) return 0xc23a2a;
    if (x === 7 && y === 20) return 0x3fae5a;
    if (x === 9 && y === 20) return 0xd9a82a;
    if (y === 17 || y === 31 || x === 2 || x === 12) return 0x15181b;
    return 0x23272c;
  });
  // a rail for the sliding door
  g.box(14, 34, MF + 1, 44, 34, MF + 1, 0x8a9097);

  const mesh = g.mesh(MV, lambertMaterial(), "min");
  mesh.position.copy(M0);
  return mesh;
}

/** Three-jaw chuck with the meteorite held in it and a turned length of rod. Spins about X. */
function buildChuck(): THREE.Group {
  const group = new THREE.Group();
  const g = new VoxelGrid(6, 11, 11);
  for (let x = 0; x < 6; x++) {
    for (let y = 0; y < 11; y++) {
      for (let z = 0; z < 11; z++) {
        const r = Math.hypot(y - 5, z - 5);
        if (r > 5.4) continue;
        let c = x === 0 ? 0x5a6068 : r > 4.4 ? 0x6a7078 : 0x8f959c;
        if (x === 5) {
          const a = Math.atan2(y - 5, z - 5);
          const jaw = [Math.PI / 2, Math.PI / 2 + 2.094, Math.PI / 2 + 4.189].some((j) => Math.abs(Math.atan2(Math.sin(a - j), Math.cos(a - j))) < 0.4);
          if (jaw && r > 1.2) c = 0x2f3338;
        }
        if (x >= 1 && r < 1.3) c = 0x1c1f22;
        g.set(x, y, z, shade(c, 0.92 + hash(x, y, z, 9) * 0.16));
      }
    }
  }
  group.add(g.mesh(0.028, voxelMaterial({ roughness: 0.4, metalness: 0.55 }), "center"));
  const lump = makeMeteorite(0.085, 0.02, "iron", 80);
  lump.position.set(0.13, 0, 0);
  group.add(lump);
  const rod = makeCylinder(0.02, 15, 3);
  rod.position.set(0.34, 0, 0);
  group.add(rod);
  return group;
}

/** The special tool chosen for stone: a short bar, bright at the tip. Lies along Z, tip at z = 0. */
function buildTool(): THREE.Mesh {
  const g = new VoxelGrid(2, 2, 6);
  g.box(0, 0, 0, 1, 1, 5, (_x, _y, z) => (z === 0 ? 0xd8dde2 : z === 1 ? 0x8a9097 : 0x202428));
  return g.mesh(0.028, voxelMaterial({ roughness: 0.35, metalness: 0.6 }), "min");
}

function buildChipHeap(): THREE.Mesh {
  const g = new VoxelGrid(9, 3, 9);
  for (let i = 0; i < 46; i++) {
    const x = Math.floor(hash(i, 1) * 9), z = Math.floor(hash(i, 2) * 9);
    const d = Math.hypot(x - 4, z - 4);
    if (d > 4.2) continue;
    const y = d < 1.6 ? 1 + Math.floor(hash(i, 3) * 2) : Math.floor(hash(i, 3) * 2);
    g.set(x, y, z, shade(hash(i, 4) > 0.5 ? 0x8a9097 : 0x555b61, 0.85 + hash(i, 5) * 0.3));
  }
  return g.mesh(0.016, lambertMaterial(), "min");
}

function buildCart(): THREE.Mesh {
  const g = new VoxelGrid(16, 18, 10);
  for (const x of [0, 15]) for (const z of [0, 9]) {
    g.box(x, 1, z, x, 14, z, 0x8a9097);
    g.box(x, 0, z, x, 0, z, 0x15171a);
  }
  g.box(0, 14, 0, 15, 14, 9, (x, _y, z) => shade(speckle(0x6d7379, x, 0, z, 0.05, 21), x === 0 || x === 15 || z === 0 || z === 9 ? 1.2 : 1));
  g.box(0, 5, 0, 15, 5, 9, (x, _y, z) => shade(speckle(0x555b61, x, 0, z, 0.05, 22), 1));
  g.box(15, 15, 1, 15, 17, 1, 0x8a9097);
  g.box(15, 15, 8, 15, 17, 8, 0x8a9097);
  g.box(15, 17, 1, 15, 17, 8, 0x8a9097);
  const m = g.mesh(MV, lambertMaterial(), "min");
  m.position.set(CART.x - 8 * MV, 0, CART.z - 5 * MV);
  return m;
}

function buildTray(): THREE.Mesh {
  const g = new VoxelGrid(22, 2, 22);
  g.box(0, 0, 0, 21, 0, 21, 0x23272b);
  g.shell(0, 1, 0, 21, 1, 21, 0x3a3f45);
  const m = g.mesh(0.02, lambertMaterial(), "min");
  m.position.set(TRAY.x - 0.22, TRAY.y, TRAY.z - 0.22);
  return m;
}

/** The sample case the three stones travelled in. */
function buildCase(): THREE.Mesh {
  const g = new VoxelGrid(3, 3, 6);
  g.box(0, 0, 0, 2, 2, 5, (x, y, z) => {
    if (y === 1 && x === 2 && z >= 2 && z <= 3) return 0xd9b23a;
    if (y === 1) return 0x34483d;
    return shade(speckle(0x23332b, x, y, z, 0.06, 31), 1);
  });
  return g.mesh(0.03, lambertMaterial(), "center");
}

function buildBrush(): THREE.Mesh {
  const g = new VoxelGrid(2, 2, 9);
  g.box(0, 0, 0, 1, 1, 5, 0x8a6a44);
  g.box(0, 0, 6, 1, 1, 8, 0x2a2622);
  return g.mesh(0.012, lambertMaterial(), "min");
}

const CART = { x: 1.2, z: 0.15 };
const TRAY = { x: 1.08, y: 15 * MV, z: 0.15 };
const ROD_Y = TRAY.y + 0.02 + 0.027;
const PITCH = 0.06;
/** Slot of rod `i` in the tray: filled from the far end towards his hand. */
const slotOf = (i: number): [number, number] => [TRAY.x + (2.5 - (i % 6)) * PITCH, TRAY.z + (Math.floor(i / 6) - 2.5) * PITCH];

const CHIP_JET: JetSpec = {
  origin: new THREE.Vector3(-0.99, AXIS_Y + 0.01, AXIS_Z + 0.05),
  dir: new THREE.Vector3(0.3, 0.72, 0.62).normalize(),
  start: 147.8,
  duration: 10.4,
  count: 460,
  speed: 1.5,
  spread: 0.42,
  life: 0.7,
  size: 0.007,
  seed: 3,
  colour: [0.62, 0.66, 0.72],
  gravity: 5,
};

// ---------------------------------------------------------------------------
// Acting
// ---------------------------------------------------------------------------

const CARRY: Pose = { armL: [-0.25, 0, -0.06], armR: [0, 0, 0.04] };
const PANEL: Pose = { hips: [0.04, 0, 0], neck: [0.1, 0.3, 0], armL: [-0.8, 0, -0.1], armR: [-0.35, 0, 0.08] };
const WATCH: Pose = { hips: [0.1, 0, 0], neck: [0.14, -0.05, 0], armL: [-0.55, 0, -0.1], armR: [-0.9, 0, 0.12] };
/** Where he stands at the cart, and where the hand has to be to set the last rod down. */
const AT_CART = { x: 0.45, y: 0, z: 0.15, yaw: Math.PI / 2 };
const HOLD: Pose = { hips: [0.05, 0, 0], neck: [0.32, 0, 0], armR: reachArm("R", AT_CART, 0.05, [0.72, 1.2, 0.38], 1.82), armL: [-0.1, 0, -0.05] };
const REACH: Pose = { hips: [0.15, 0, 0], neck: [0.42, 0, 0], armR: reachArm("R", AT_CART, 0.15, [0.87, 1.1, 0.34], 1.82), armL: [-0.2, 0, -0.1] };
const BRUSH: Pose = { hips: [0.5, 0, 0], neck: [0.22, 0, 0], armR: [-1.54, 0, 0.45], armL: [-0.6, 0, -0.1] };
const GRAB: Pose = { hips: [0.5, 0, 0], neck: [0.15, 0, 0], armR: [-2.46, 0, 0.52], armL: [-0.6, 0, -0.1] };
const PRESS: Pose = { hips: [0.04, 0, 0], neck: [0.1, 0.35, 0], armL: [-0.8, 0, -0.1], armR: [-0.5, 0, 0.1] };
const LEAVE: Pose = { armR: [-0.3, 0, 0.06], armL: [0, 0, -0.04] };

/** A cut on the action: two marks one frame apart, so the actor is simply elsewhere afterwards. */
const J = 0.002;

export const Z_MARKS: Mark[] = [
  { t: 142.0, x: 3.3, z: 1.7, yaw: -1.946, pose: CARRY },
  { t: 147.6, x: -1.0, z: 0.05 },
  { t: 148.1, yaw: Math.PI, pose: PANEL },
  { t: 152.6 - J, pose: PANEL },
  { t: 152.6, pose: WATCH },
  { t: 158.0 - J, pose: WATCH },
  { t: 158.0, x: AT_CART.x, z: AT_CART.z, yaw: AT_CART.yaw, pose: HOLD },
  { t: 162.4, pose: HOLD },
  { t: 163.0, pose: REACH },
  { t: 163.9, pose: REACH },
  { t: 164.6, pose: {} },
  { t: 166.0 - J, pose: {} },
  { t: 166.0, x: -1.0, z: -0.28, yaw: Math.PI, pose: BRUSH },
  { t: 167.2, pose: BRUSH },
  { t: 167.7, pose: GRAB },
  { t: 167.95, pose: GRAB },
  { t: 168.3, z: 0.05, pose: PRESS },
  { t: 168.62, pose: PRESS },
  { t: 169.0, pose: LEAVE },
  { t: 172.0, x: 4.7, z: 1.9 },
];

const tmpV = new THREE.Vector3();
const tmpD = new THREE.Vector3();
const tmpQ = new THREE.Quaternion();
const tmpQ2 = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
const tmpM = new THREE.Matrix4();
const ONE = new THREE.Vector3(1, 1, 1);
const ZERO = new THREE.Vector3(0, 0, 0);

class ShopSet {
  readonly group = new THREE.Group();
  readonly work = new THREE.SpotLight(0xdbe8ff, 34, 10, 0.62, 0.5, 2);
  readonly inner = new THREE.PointLight(0xdbe8ff, 0.9, 3.2, 2);
  readonly fill = new THREE.PointLight(0x8fa6c8, 13, 12, 2);
  readonly lamp = new THREE.PointLight(0xffa858, 9, 6, 2);
  readonly trayFill = new THREE.PointLight(0xdbe8ff, 0, 4, 2);
  readonly hemi = new THREE.HemisphereLight(0x6f86b0, 0x2a2620, 2.2);
  readonly moon = new THREE.DirectionalLight(0x5a7aa8, 0.9);
  readonly zhang: Actor;
  readonly chuck = buildChuck();
  readonly toolOn = buildTool();
  readonly toolHand = buildTool();
  readonly brush = buildBrush();
  readonly rods: THREE.InstancedMesh;
  readonly rodFree: THREE.Mesh;
  readonly caseHand = buildCase();
  readonly caseCart = buildCase();
  readonly chips = new Puffs(420, new THREE.MeshBasicMaterial());
  readonly strips: THREE.Mesh[] = [];
  readonly amber: THREE.Mesh;
  readonly screen: THREE.Mesh;

  constructor() {
    const g = this.group;
    g.name = "set:shop";
    g.add(buildShell(), buildNight(), buildBench(), buildPegboard(), buildLockers(), buildMachine(), buildCart(), buildTray());

    const ship = buildShipModel();
    ship.position.set(-4.9, 0.9, -1.75);
    ship.rotation.y = Math.PI / 2;
    g.add(ship);
    const rocket = buildRocketModel();
    rocket.position.set(-5.0, 0.9, -0.75);
    g.add(rocket);
    const mat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.6), new THREE.MeshLambertMaterial({ color: 0x2f5a44 }));
    mat.position.set(-4.86, 0.906, -1.3);
    mat.receiveShadow = true;
    g.add(mat);
    const lamp = makeDeskLamp();
    lamp.group.position.set(-5.05, 0.9, 0.55);
    g.add(lamp.group);
    for (const [x, z, w, d, h, c] of [[-4.85, 0.0, 0.26, 0.34, 0.16, 0x8a6e48], [-4.9, -0.35, 0.2, 0.2, 0.1, 0x4a5057], [-4.8, 1.0, 0.3, 0.24, 0.2, 0x7a4a34]] as Array<[number, number, number, number, number, number]>) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: c }));
      box.position.set(x, 0.9 + h / 2, z);
      box.castShadow = true;
      box.receiveShadow = true;
      g.add(box);
    }

    // the machine's moving parts and its lamps
    this.chuck.position.set(-1.5, AXIS_Y, AXIS_Z);
    g.add(this.chuck);
    this.toolOn.position.set(-1.0125, AXIS_Y - 0.028, AXIS_Z + 0.0525);
    g.add(this.toolOn);
    const heap = buildChipHeap();
    heap.position.set(-1.05, my(15), AXIS_Z - 0.03);
    g.add(heap);
    for (const z of [-1.4, -0.95]) {
      const strip = glowBox(1.1, 0.02, 0.06, 0xdbe8ff, 2.2);
      strip.position.set(-0.75, my(34) - 0.012, z);
      g.add(strip);
      this.strips.push(strip);
    }
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.03), new THREE.MeshLambertMaterial({ color: 0x23272b }));
    post.position.set(mx(40), my(36) + 0.07, mz(24));
    g.add(post);
    const red = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), new THREE.MeshLambertMaterial({ color: 0x5a1a1a }));
    red.position.set(mx(40), my(36) + 0.17, mz(24));
    g.add(red);
    this.amber = glowBox(0.06, 0.06, 0.06, 0xffb030, 3);
    this.amber.position.set(mx(40), my(36) + 0.23, mz(24));
    g.add(this.amber);
    const green = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), new THREE.MeshLambertMaterial({ color: 0x1a4a2a }));
    green.position.set(mx(40), my(36) + 0.29, mz(24));
    g.add(green);
    this.screen = glowBox(6 * MV, 5 * MV, 0.01, 0x39ff9a, 0.7);
    this.screen.position.set(mx(7.5), my(27), mz(MF + 1) + MV + 0.006);
    g.add(this.screen);
    for (const y of [25, 27, 29]) {
      const line = glowBox((y === 27 ? 3 : 4.4) * MV, 0.014, 0.01, 0x8dffc0, 2.2);
      line.position.set(mx(y === 27 ? 6 : 6.6), my(y), mz(MF + 1) + MV + 0.012);
      g.add(line);
    }
    const exitSign = glowBox(0.04, 0.11, 0.32, 0x39ff9a, 1.6);
    exitSign.position.set(px(RX - 1) - 0.03, 2.62, pz(49));
    g.add(exitSign);

    // thirty-six rods: thirty-five wait in the tray, the last is still in his hand
    const proto = makeCylinder(0.006, 9, 3);
    this.rods = new THREE.InstancedMesh(proto.geometry, proto.material, 36);
    this.rods.castShadow = true;
    this.rods.receiveShadow = true;
    this.rods.frustumCulled = false;
    for (let i = 0; i < 36; i++) this.setRod(i, i < 35);
    g.add(this.rods);
    this.rodFree = new THREE.Mesh(proto.geometry, proto.material);
    this.rodFree.castShadow = true;
    g.add(this.rodFree);

    this.caseCart.position.set(1.5, TRAY.y + 0.045, CART.z);
    g.add(this.caseCart);
    (this.chips.mesh.material as THREE.MeshBasicMaterial).color.setScalar(1.3);
    g.add(this.chips.mesh);

    this.work.position.set(-1.25, 1.86, -1.75);
    this.work.target.position.set(-1.0, 1.45, 0.05);
    this.work.castShadow = true;
    this.work.shadow.mapSize.set(1024, 1024);
    this.work.shadow.bias = -0.0006;
    this.work.shadow.normalBias = 0.03;
    this.work.shadow.camera.near = 0.15;
    this.work.shadow.camera.far = 10;
    this.inner.position.set(-1.0, 2.0, -1.3);
    this.fill.position.set(2.4, 2.3, 2.3);
    this.lamp.position.set(-4.82, 1.12, 0.6);
    this.trayFill.position.set(1.25, 2.25, 0.6);
    this.moon.position.set(0, 6, -8);
    g.add(this.work, this.work.target, this.inner, this.fill, this.lamp, this.trayFill, this.hemi, this.moon, this.moon.target);

    this.zhang = new Actor({
      look: LOOK_ZHANG,
      faces: { focus: { browStyle: "stern", mouth: "firm" }, soft: { browStyle: "soft", mouth: "neutral" } },
      outfit: OUTFIT_ZHANG_COAT,
      heightM: 1.82,
    });
    g.add(this.zhang.root);

    const handR = this.zhang.figure.anchors.handR;
    handR.add(this.toolHand);
    this.toolHand.position.set(0, 0, -0.1);
    handR.add(this.brush);
    this.brush.position.set(0, 0, -0.02);
    this.caseHand.rotation.x = Math.PI / 2;
    this.caseHand.position.set(0, 0, 0.05);
    this.zhang.figure.anchors.handL.add(this.caseHand);
  }

  private setRod(i: number, visible: boolean): void {
    const [x, z] = slotOf(i);
    tmpM.compose(tmpV.set(x, ROD_Y, z), tmpQ2, visible ? ONE : ZERO);
    this.rods.setMatrixAt(i, tmpM);
    this.rods.instanceMatrix.needsUpdate = true;
  }

  /** True once the last rod has been left in the tray. */
  private placed = false;

  placeLast(t: number, hand: THREE.Object3D): void {
    const done = t >= 163.75;
    if (done !== this.placed) {
      this.placed = done;
      this.setRod(35, done);
    }
    this.rodFree.visible = t >= 158.0 && !done;
    if (!this.rodFree.visible) return;
    hand.updateWorldMatrix(true, false);
    hand.getWorldPosition(tmpV);
    hand.getWorldDirection(tmpD);
    tmpV.addScaledVector(tmpD, 0.14);
    hand.getWorldQuaternion(tmpQ);
    const [x, z] = slotOf(35);
    const k = ramp(t, 163.3, 163.75);
    this.rodFree.position.set(lerp(tmpV.x, x, k), lerp(tmpV.y, ROD_Y, k), lerp(tmpV.z, z, k));
    this.rodFree.quaternion.copy(tmpQ).slerp(tmpQ2, k);
  }
}

class ShopScene {
  constructor(readonly set: ShopSet) {}

  apply(t: number, _ctx: Ctx): void {
    const s = this.set;
    const z = markState(Z_MARKS, t);
    let pose = z.pose;
    if (t >= 166.0 && t < 167.25) {
      const w = Math.sin((t - 166.0) * Math.PI * 2 * 1.6);
      pose = { ...pose, armR: [-1.54 + 0.1 * w, 0, 0.45 + 0.3 * w] };
    }
    applyState(s.zhang, z, breathe(pose, t, 0.5));
    s.zhang.face(t < 166 ? "focus" : "base");

    // the spindle turns while it cuts
    const spin = Math.min(t, 158.4) - 147.8;
    s.chuck.rotation.x = spin > 0 ? spin * 15 : 0;
    s.chips.begin();
    emitJet(s.chips, CHIP_JET, t);
    s.chips.end();

    // work light: on until he switches it off at the panel
    const on = t < 168.5;
    s.work.intensity = on ? (t >= 152.6 && t < 158.0 ? 9 : 34) : 0;
    s.inner.intensity = on ? 0.9 : 0;
    s.amber.visible = on;
    for (const strip of s.strips) strip.visible = on;
    s.trayFill.intensity = t >= 158.0 && t < 166.0 ? 5.5 : 0;

    // things in hands
    s.caseHand.visible = t < 147.9;
    s.caseCart.visible = t >= 147.9;
    s.brush.visible = t >= 166.0 && t < 167.3;
    s.toolOn.visible = t < 167.9;
    s.toolHand.visible = t >= 167.9;
    s.placeLast(t, s.zhang.figure.anchors.handR);
  }
}

export function buildShop(): SetEntry {
  const set = new ShopSet();
  return { group: set.group, scene: new ShopScene(set) };
}

export function shopShots(): Shot<Ctx>[] {
  const S = (id: string) => SHOT[id]!;
  const run = (f: { context: Ctx; time: number }, cam: CamSpec, exposure = 1.15): void => {
    const scene = sceneOf<ShopScene>(f.context, "shop");
    scene.apply(f.time, f.context);
    setCam(f.context.camera, cam);
    f.context.post.bloom.strength = 0.7;
    f.context.post.uniforms.uVignette!.value = 0.62;
    f.context.post.exposure = exposure;
  };
  const L = (a: number, b: number, k: number): number => lerp(a, b, smooth(k));

  return [
    // 全景：下班后的车间，他提着样品盒走向机床。
    shot("shopWide", S("shopWide").start, S("shopWide").end, "shop", (f) => {
      const k = smooth(f.progress);
      run(f, { pos: [L(3.7, 3.4, k), L(1.45, 1.4, k), L(3.05, 2.8, k)], look: [-1.3, 1.25, -1.0], fov: 42, near: 0.1, far: 60 });
      f.context.post.uniforms.uFade!.value = 1 - ramp(f.time, 142.0, 143.2);
    }),
    // 机外侧面 → 机内透过窗口看他的脸。
    shot("lathe", S("lathe").start, S("lathe").end, "shop", (f) => {
      if (f.time < 152.6) {
        const k = smooth((f.time - 148.0) / 4.6);
        run(f, { pos: [L(1.5, 1.35, k), L(1.45, 1.42, k), L(1.9, 1.75, k)], look: [-0.9, 1.3, -0.6], fov: 32, near: 0.1, far: 60 });
      } else {
        const k = smooth((f.time - 152.6) / 5.4);
        run(f, { pos: [L(-0.7, -0.66, k), 1.52, L(-1.62, -1.56, k)], look: [-1.0, 1.47, 0.05], fov: 40, near: 0.05, far: 60 });
      }
    }),
    // 俯拍托盘：第三十六根落位。
    shot("tray", S("tray").start, S("tray").end, "shop", (f) => {
      const k = smooth(f.progress);
      run(f, { pos: [1.25, L(2.6, 2.48, k), L(0.52, 0.44, k)], look: [1.25, 0.9, 0.13], fov: 18, near: 0.05, far: 60 });
    }),
    // 刷净碎屑，拆下刀具，工作灯熄灭。
    shot("dust", S("dust").start, S("dust").end, "shop", (f) => {
      const k = smooth(f.progress);
      const dark = ramp(f.time, 168.5, 169.1);
      run(f, { pos: [L(1.7, 1.6, k), L(1.5, 1.48, k), L(2.5, 2.35, k)], look: [-0.6, 1.25, -0.6], fov: 36, near: 0.1, far: 60 }, lerp(1.15, 1.5, dark));
      f.context.post.uniforms.uFade!.value = ramp(f.time, 169.3, 170.0);
    }),
  ];
}

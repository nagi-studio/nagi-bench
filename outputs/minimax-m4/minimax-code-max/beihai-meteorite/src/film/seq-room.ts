import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import type { Pose } from "@agentbench/voxel-kit";
import { applyState, breathe, lookTowards, markState, pulse, type Mark } from "../stage/acting";
import { sceneOf, setCam, shot, type CamSpec, type Ctx, type SetEntry } from "../stage/context";
import { Actor, LOOK_COLLECTOR, LOOK_ZHANG, OUTFIT_COLLECTOR, OUTFIT_ZHANG_COAT } from "../stage/figures";
import {
  glowBox,
  makeDeskLamp,
  makeDoorLeaf,
  makeMagnifier,
  makeMeteorite,
  makeMicroscope,
  makePhone,
  makeTeaCup,
  makeTeapot,
  type MeteoriteKind,
} from "../stage/props";
import { B, hash, lerp, ramp, smooth, type V3 } from "../stage/units";
import { VoxelGrid, fbm3, glassMaterial, lambertMaterial, shade, speckle, type Colour } from "../stage/voxel";
import { SHOT } from "./timing";
import { talkOpen } from "./voice";

/**
 * 收藏者的家 —— a dim old house whose four walls are glass cases: a small geological
 * museum. The collector works at his bench under the window; the guest comes in, is
 * given tea, is shown the collection and the safe, and pays without haggling.
 *
 * The room is 8.1 x 7.2 x 3.6 m. Its centre is the origin, the floor is y = 0 and the
 * camera always looks from the +Z side towards the back wall of cabinets (-Z). The
 * workbench and the window are on the left wall (-X), the door on the right wall (+X).
 */

const V = B / 2;
const RX = 72, RY = 32, RZ = 64;
const X0 = (-RX / 2) * V, Z0 = (-RZ / 2) * V;
const px = (i: number): number => X0 + i * V;
const pz = (i: number): number => Z0 + i * V;

const WOOD = 0x4e3524, WOOD_L = 0x6a4a34, REDWOOD = 0x6a3a26, STEEL = 0x2f4a3c;
const TABLE_Y = 7 * V;
const TABLE_Z = 0.3;

const plaster = (x: number, y: number, z: number): Colour => {
  if (y <= 8) return shade(speckle(WOOD, x, y, z, 0.07, 3), y === 8 ? 1.3 : 1);
  const stain = fbm3(x * 0.11, y * 0.11, z * 0.11, 3, 5);
  return shade(speckle(0x9a9388, x, y, z, 0.04, 2), 0.8 + stain * 0.32);
};

function buildShell(): THREE.Mesh {
  const g = new VoxelGrid(RX, RY, RZ);
  g.box(0, 0, 0, RX - 1, 0, RZ - 1, (x, _y, z) => {
    const plank = Math.floor(x / 3);
    const seam = x % 3 === 0 || (z + plank * 7) % 16 === 0;
    return shade(speckle(0x5e4735, x, 0, z, 0.07, 11), (seam ? 0.78 : 1) * (0.88 + hash(plank, 0, 0, 12) * 0.24));
  });
  g.box(0, 1, 0, RX - 1, RY - 2, 0, plaster);
  g.box(0, 1, RZ - 1, RX - 1, RY - 2, RZ - 1, plaster);
  g.box(0, 1, 0, 0, RY - 2, RZ - 1, plaster);
  g.box(RX - 1, 1, 0, RX - 1, RY - 2, RZ - 1, plaster);
  g.box(0, RY - 1, 0, RX - 1, RY - 1, RZ - 1, (x, _y, z) => shade(speckle(z % 4 === 0 ? 0x33261b : 0x463628, x, 0, z, 0.05, 8), 1));
  for (let z = 5; z < RZ - 2; z += 12) g.box(0, RY - 3, z, RX - 1, RY - 2, z + 1, () => 0x2e2218);

  // the window over the workbench, with its lattice
  g.carve(0, 11, 14, 0, 23, 25);
  for (let z = 14; z <= 25; z += 2) g.box(0, 11, z, 0, 23, z, WOOD_L);
  for (const y of [15, 19]) g.box(0, y, 14, 0, y, 25, WOOD_L);
  g.box(0, 10, 13, 1, 10, 26, WOOD_L);

  // the door Zhang has just come through
  g.carve(RX - 1, 1, 46, RX - 1, 22, 55);
  g.box(RX - 1, 1, 45, RX - 1, 23, 45, WOOD);
  g.box(RX - 1, 1, 56, RX - 1, 23, 56, WOOD);
  g.box(RX - 1, 23, 45, RX - 1, 23, 56, WOOD);

  const mesh = g.mesh(V, lambertMaterial(), "min");
  mesh.position.set(X0, 0, Z0);
  mesh.frustumCulled = false;
  return mesh;
}

/** A glass case 1.24 m wide, 2.25 m tall, 0.45 m deep, origin at the middle of its base, front towards +Z. */
function buildCabinet(seed: number): THREE.Group {
  const group = new THREE.Group();
  const g = new VoxelGrid(11, 20, 4);
  for (let y = 0; y < 20; y++) {
    for (let z = 0; z < 4; z++) {
      for (let x = 0; x < 11; x++) {
        let c: Colour | null = null;
        if (z === 0) c = speckle(0x2c2622, x, y, z, 0.05, seed);
        else if (x === 0 || x === 10 || y === 19 || y <= 1) c = speckle(WOOD, x, y, z, 0.08, seed);
        else if (y === 6 || y === 12) c = WOOD_L;
        if (c !== null) g.set(x, y, z, c);
      }
    }
  }
  const body = g.mesh(V, lambertMaterial(), "min");
  body.position.set(-5.5 * V, 0, -2 * V);
  group.add(body);

  const glass = new THREE.Mesh(new THREE.BoxGeometry(9 * V, 17 * V, 0.012), glassMaterial(0xc8d8dc, 0.09));
  glass.position.set(0, 10.5 * V, 2 * V);
  glass.renderOrder = 2;
  group.add(glass);

  for (const y of [18.5, 11.5, 5.5]) {
    const strip = glowBox(9 * V, 0.016, 0.03, 0xffe8c0, 1.8);
    strip.position.set(0, y * V, 1.5 * V);
    group.add(strip);
  }

  const kinds: MeteoriteKind[] = ["iron", "stone", "stone", "pallasite", "lunar", "mars", "stone", "iron"];
  [2, 7, 13].forEach((shelf, si) => {
    const n = 1 + Math.floor(hash(seed, si, 1) * 2.3);
    for (let i = 0; i < n; i++) {
      const kind = kinds[Math.floor(hash(seed, si, 20 + i) * kinds.length)]!;
      const r = 0.065 + hash(seed, si, 10 + i) * 0.04;
      const stone = makeMeteorite(r, 0.024, kind, seed * 7 + si * 3 + i);
      stone.position.set(
        (i - (n - 1) / 2) * 0.34 + (hash(seed, si, 30 + i) - 0.5) * 0.08,
        shelf * V + r * 0.78,
        -0.02 + (hash(seed, si, 40 + i) - 0.5) * 0.1,
      );
      stone.castShadow = false;
      stone.receiveShadow = false;
      group.add(stone);
    }
  });
  return group;
}

function buildTable(): THREE.Mesh {
  const g = new VoxelGrid(10, 7, 10);
  g.box(0, 6, 0, 9, 6, 9, (x, _y, z) => shade(speckle(REDWOOD, x, 0, z, 0.06, 31), x === 0 || x === 9 || z === 0 || z === 9 ? 1.18 : 1));
  for (const [x, z] of [[0, 0], [9, 0], [0, 9], [9, 9]]) g.box(x, 0, z, x, 5, z, 0x4a281a);
  g.box(1, 4, 0, 8, 4, 0, 0x4a281a);
  g.box(1, 4, 9, 8, 4, 9, 0x4a281a);
  g.box(0, 4, 1, 0, 4, 8, 0x4a281a);
  g.box(9, 4, 1, 9, 4, 8, 0x4a281a);
  const m = g.mesh(V, lambertMaterial(), "min");
  m.position.set(-5 * V, 0, TABLE_Z - 5 * V);
  return m;
}

function buildStool(x: number, z: number): THREE.Mesh {
  const g = new VoxelGrid(4, 4, 4);
  g.box(0, 3, 0, 3, 3, 3, (i, _y, k) => shade(speckle(REDWOOD, i, 0, k, 0.06, 41), 1));
  for (const [i, k] of [[0, 0], [3, 0], [0, 3], [3, 3]]) g.box(i, 0, k, i, 2, k, 0x4a281a);
  const m = g.mesh(V, lambertMaterial(), "min");
  m.position.set(x - 2 * V, 0, z - 2 * V);
  return m;
}

function buildRug(): THREE.Mesh {
  const g = new VoxelGrid(26, 1, 22);
  g.box(0, 0, 0, 25, 0, 21, (x, _y, z) => {
    const edge = Math.min(x, 25 - x, z, 21 - z);
    if (edge === 0) return 0x4a2a1e;
    if (edge === 1) return 0xb08a50;
    const d = Math.abs(x - 12.5) + Math.abs(z - 10.5);
    return d < 4 ? 0xb08a50 : d < 5 ? 0x4a2a1e : (x + z) % 6 === 0 ? 0x7a3228 : 0x6a2a22;
  });
  const m = g.mesh(0.1, lambertMaterial(), "min");
  m.scale.y = 0.1;
  m.position.set(-1.3, 0, TABLE_Z - 1.1);
  m.castShadow = false;
  return m;
}

function buildBench(): THREE.Mesh {
  const g = new VoxelGrid(7, 7, 14);
  g.box(0, 6, 0, 6, 6, 13, (x, _y, z) => shade(speckle(WOOD_L, x, 0, z, 0.06, 51), x === 0 || x === 6 || z === 0 || z === 13 ? 1.15 : 1));
  g.box(0, 4, 0, 6, 5, 13, (x, y, z) => (x === 0 || x === 6 || z === 0 || z === 13 ? speckle(WOOD, x, y, z, 0.07, 52) : null));
  for (const [x, z] of [[0, 0], [6, 0], [0, 13], [6, 13]]) g.box(x, 0, z, x, 3, z, WOOD);
  const m = g.mesh(V, lambertMaterial(), "min");
  m.position.set(X0 + V, 0, pz(12));
  return m;
}

function buildSafe(): { body: THREE.Mesh; pivot: THREE.Group } {
  const g = new VoxelGrid(8, 10, 6);
  g.box(0, 0, 0, 7, 9, 5, (x, y, z) => {
    if (x >= 1 && x <= 6 && y >= 1 && y <= 8 && z === 0) return 0x5a5e64;
    return shade(speckle(STEEL, x, y, z, 0.06, 4), x === 0 || x === 7 || y === 0 || y === 9 ? 1.2 : 1);
  });
  g.carve(1, 1, 1, 6, 8, 5);
  g.box(1, 4, 1, 6, 4, 4, 0x3a3c40);
  const body = g.mesh(V, lambertMaterial(), "min");
  body.position.set(1.9, 0, pz(1));
  const pivot = new THREE.Group();
  pivot.position.set(1.9 + 7 * V, V, pz(1) + 6 * V + 0.01);
  const d = new VoxelGrid(6, 8, 1);
  d.box(0, 0, 0, 5, 7, 0, (x, y) => {
    if (x >= 1 && x <= 2 && y >= 4 && y <= 5) return 0xc8ccd0;
    if (x === 4 && y >= 2 && y <= 5) return 0xb09040;
    return shade(speckle(STEEL, x, y, 0, 0.06, 6), x === 0 || x === 5 || y === 0 || y === 7 ? 1.25 : 0.95);
  });
  const door = d.mesh(V, lambertMaterial(), "min");
  door.position.set(-6 * V, 0, 0);
  pivot.add(door);
  return { body, pivot };
}

function buildLampShade(): THREE.Mesh {
  const g = new VoxelGrid(7, 3, 7);
  g.box(0, 0, 0, 6, 0, 6, (x, _y, z) => (x === 0 || x === 6 || z === 0 || z === 6 ? 0x1f4a3a : null));
  g.box(1, 1, 1, 5, 1, 5, (x, _y, z) => (x === 1 || x === 5 || z === 1 || z === 5 ? 0x245a46 : null));
  g.box(2, 2, 2, 4, 2, 4, 0x1f4a3a);
  const m = g.mesh(0.06, lambertMaterial(), "min");
  m.position.set(-0.21, 2.8, TABLE_Z - 0.21);
  m.castShadow = false;
  return m;
}

function buildVase(): THREE.Group {
  const group = new THREE.Group();
  const stand = new VoxelGrid(5, 2, 5);
  stand.box(0, 0, 0, 4, 0, 4, WOOD);
  stand.box(1, 1, 1, 3, 1, 3, WOOD_L);
  group.add(stand.mesh(0.07, lambertMaterial(), "min"));
  const g = new VoxelGrid(5, 9, 5);
  const span = [1, 3, 3, 5, 5, 5, 3, 1, 3];
  span.forEach((w, y) => {
    const a = Math.floor((5 - w) / 2), b = a + w - 1;
    g.box(a, y, a, b, y, b, (x, _y, z) => ((y === 3 || y === 5) && (x === a || x === b || z === a || z === b) ? 0x2f4f9a : 0xe8e6de));
  });
  const vase = g.mesh(0.06, lambertMaterial(), "min");
  vase.position.y = 0.14;
  group.add(vase);
  group.position.set(3.3, 0, -3.2);
  return group;
}

// ---------------------------------------------------------------------------
// Acting
// ---------------------------------------------------------------------------

const BENCH: Pose = { hips: [0.14, 0, 0], neck: [0.3, 0, 0], armR: [-1.15, 0, 0.3], armL: [-0.8, 0, -0.25] };
const GREET: Pose = { armR: [-0.6, 0, -0.45], armL: [-0.6, 0, 0.45], neck: [-0.05, 0, 0] };
const POUR: Pose = { hips: [0.04, 0, 0], neck: [0.16, 0, 0], armR: [-0.95, 0, 0.35], armL: [-0.45, 0, -0.15] };
const TALK: Pose = { armR: [-0.6, 0, 0.25], armL: [-0.2, 0, -0.1] };
const LISTEN: Pose = { armR: [-0.15, 0, 0.08], armL: [-0.15, 0, -0.08], neck: [0.05, 0, 0] };
const LAUGH: Pose = { hips: [-0.06, 0, 0], neck: [-0.14, 0, 0], armR: [-1.15, 0, 0.2], armL: [-0.4, 0, -0.2] };
const POINT: Pose = { neck: [-0.05, 0, 0], armR: [-1.45, 0, 0.12], armL: [-0.2, 0, -0.1] };
const REACH: Pose = { hips: [0.1, 0, 0], armR: [-1.2, 0, 0.1], armL: [-0.3, 0, -0.1] };
const SHOW: Pose = { armR: [-1.05, 0, 0.3], armL: [-0.2, 0, -0.1] };
const NOD: Pose = { neck: [0.22, 0, 0], armR: [-0.7, 0, 0.2] };
const PLACE: Pose = { hips: [0.28, 0, 0], neck: [0.25, 0, 0], armR: [-0.9, 0, 0.45], armL: [-0.3, 0, -0.1] };
const SHOW_LOW: Pose = { neck: [0.2, 0, 0], armR: [-0.75, 0, 0.2], armL: [-0.2, 0, -0.1] };
// embarrassed: the far hand goes up behind the head, so the face stays open to the camera
const SCRATCH: Pose = { neck: [0.12, -0.15, 0], armR: [-0.1, 0, 0.05], armL: [-3.2, 0, -0.3] };
const BEHIND: Pose = { armR: [0.3, 0, 0.42], armL: [0.3, 0, -0.42] };
const CUP: Pose = { armR: [-0.7, 0, 0.3], armL: [0.3, 0, -0.42] };
const CUP_UP: Pose = { neck: [-0.04, 0, 0], armR: [-1.3, 0, 0.28], armL: [0.3, 0, -0.42] };
const COUNT: Pose = { armR: [-0.85, 0, 0.25], armL: [0.3, 0, -0.42] };
const PHONE: Pose = { neck: [0.28, 0, 0], armL: [-1.0, 0, -0.4], armR: [0.3, 0, 0.42] };
const PHONE_UP: Pose = { neck: [0.02, 0, 0], armL: [-1.0, 0, -0.4], armR: [0.3, 0, 0.42] };

/** A cut on the action: two marks one frame apart, so the actor is simply elsewhere afterwards. */
const J = 0.002;

export const C_MARKS: Mark[] = [
  { t: 55.0, x: -2.85, z: -1.45, yaw: -Math.PI / 2, pose: BENCH },
  { t: 55.7, pose: BENCH },
  { t: 56.5, yaw: 1.05, pose: GREET, face: "laugh" },
  { t: 57.6, pose: GREET },
  { t: 60.4, x: -0.95, z: TABLE_Z },
  { t: 61.0, yaw: Math.PI / 2, pose: POUR, face: "base" },
  { t: 64.4, pose: POUR },
  { t: 65.2, pose: TALK },
  { t: 73.5, pose: TALK },
  { t: 74.0, pose: LAUGH, face: "laugh" },
  { t: 77.0, pose: LAUGH },
  { t: 77.5, pose: {}, face: "base" },
  { t: 80.6, x: 1.3, z: -2.55 },
  { t: 81.2, yaw: 2.15, pose: REACH },
  { t: 82.6, pose: REACH },
  { t: 83.4, pose: SHOW, face: "laugh" },
  { t: 87.5 - J, pose: SHOW },
  { t: 87.5, x: -0.95, z: TABLE_Z, yaw: Math.PI / 2, pose: TALK, face: "base" },
  { t: 97.5, pose: TALK },
  { t: 98.0, pose: POINT, face: "laugh" },
  { t: 101.2, pose: POINT },
  { t: 101.6, pose: LISTEN, face: "base" },
  { t: 106.9, pose: LISTEN },
  { t: 107.3, pose: NOD },
  { t: 109.2, pose: PLACE },
  { t: 110.6, pose: PLACE },
  { t: 111.4, pose: SHOW_LOW },
  { t: 112.8, pose: SHOW_LOW },
  { t: 113.2, pose: TALK },
  { t: 115.0, pose: TALK },
  { t: 119.4, pose: SHOW_LOW },
  { t: 120.9, pose: SHOW_LOW },
  { t: 121.6, pose: LISTEN, face: "surprise" },
  { t: 123.9, pose: LISTEN },
  { t: 124.5, pose: SCRATCH, face: "awkward" },
  { t: 127.8, pose: SCRATCH },
  { t: 128.4, pose: LISTEN, face: "base" },
  { t: 133.0, pose: LISTEN },
];

export const Z_MARKS: Mark[] = [
  { t: 55.0, x: 2.6, z: 1.6, yaw: -Math.PI / 2, pose: BEHIND },
  { t: 60.2, x: 0.95, z: TABLE_Z },
  { t: 60.8, yaw: -Math.PI / 2, pose: BEHIND },
  { t: 77.2, pose: BEHIND },
  { t: 77.6, pose: {} },
  { t: 81.4, x: 3.35, z: -2.5 },
  { t: 82.0, yaw: -2.15, pose: BEHIND },
  { t: 87.5 - J, pose: BEHIND },
  { t: 87.5, x: 0.95, z: TABLE_Z, yaw: -Math.PI / 2, pose: CUP, face: "smile" },
  { t: 93.0, pose: CUP },
  { t: 94.0, pose: CUP_UP },
  { t: 96.8, pose: CUP_UP },
  { t: 97.5, pose: CUP },
  { t: 101.5 - J, pose: CUP },
  { t: 101.5, pose: BEHIND, face: "base" },
  { t: 102.0, pose: BEHIND },
  { t: 102.6, pose: COUNT },
  { t: 106.4, pose: COUNT },
  { t: 107.0, pose: BEHIND },
  { t: 110.0, pose: BEHIND },
  { t: 110.5, pose: COUNT },
  { t: 112.4, pose: COUNT },
  { t: 113.0, pose: BEHIND },
  { t: 120.9, pose: BEHIND },
  { t: 121.6, pose: PHONE },
  { t: 127.6, pose: PHONE },
  { t: 128.2, pose: PHONE_UP },
  { t: 133.0, pose: PHONE_UP },
];

const STONE_SPOTS: V3[] = [
  [0.03, TABLE_Y + 0.034, 0.08],
  [0.21, TABLE_Y + 0.034, 0.25],
  [-0.17, TABLE_Y + 0.034, 0.24],
];

class RoomSet {
  readonly group = new THREE.Group();
  readonly key = new THREE.SpotLight(0xffc890, 22, 8, 1.05, 0.7, 2);
  readonly back = new THREE.PointLight(0xffe6c0, 14, 8, 2);
  readonly left = new THREE.PointLight(0xffe6c0, 8, 7, 2);
  readonly right = new THREE.PointLight(0xffe6c0, 8, 7, 2);
  readonly window = new THREE.PointLight(0xffd49a, 12, 5, 2);
  readonly fill = new THREE.PointLight(0xffe8d0, 9, 8, 2);
  readonly hemi = new THREE.HemisphereLight(0x8f9ab8, 0x4a3a2a, 0.7);
  readonly collector: Actor;
  readonly zhang: Actor;
  readonly magnifier: THREE.Mesh;
  readonly potTable: THREE.Mesh;
  readonly potHand: THREE.Mesh;
  readonly stream: THREE.Mesh;
  readonly cupHand: THREE.Mesh;
  readonly cupC: THREE.Mesh;
  readonly cupZ: THREE.Mesh;
  readonly phone: THREE.Group;
  readonly stones: THREE.Mesh[] = [];
  readonly safeDoor: THREE.Group;

  constructor() {
    const g = this.group;
    g.name = "set:room";
    g.add(buildShell(), buildRug(), buildTable(), buildBench(), buildLampShade(), buildVase());
    g.add(buildStool(-0.72, -0.5), buildStool(0.72, -0.5));

    // glass cases on three walls
    [-3.2, -1.85, -0.5, 0.85].forEach((x, i) => {
      const cab = buildCabinet(11 + i);
      cab.position.set(x, 0, pz(1) + 2 * V);
      g.add(cab);
    });
    [0.3, 1.6, 2.9].forEach((z, i) => {
      const cab = buildCabinet(21 + i);
      cab.position.set(px(1) + 2 * V, 0, z);
      cab.rotation.y = Math.PI / 2;
      g.add(cab);
    });
    [-2.1, -0.75, 0.6].forEach((z, i) => {
      const cab = buildCabinet(31 + i);
      cab.position.set(px(RX - 2) - 2 * V, 0, z);
      cab.rotation.y = -Math.PI / 2;
      g.add(cab);
    });

    // the daylight outside the lattice, and the dark passage outside the door
    const pane = new THREE.Mesh(new THREE.BoxGeometry(0.04, 13 * V, 12 * V), new THREE.MeshBasicMaterial({ color: 0xffe2b0 }));
    pane.material.color.multiplyScalar(1.5);
    pane.position.set(X0 - 0.03, 17.5 * V, pz(20));
    g.add(pane);
    const dark = new THREE.Mesh(new THREE.BoxGeometry(0.1, 23 * V, 10 * V), new THREE.MeshBasicMaterial({ color: 0x08080a }));
    dark.position.set(px(RX) + 0.06, 12 * V, pz(51));
    g.add(dark);
    const leaf = makeDoorLeaf();
    leaf.position.set(px(RX - 1) - 0.02, V, pz(56));
    leaf.rotation.y = Math.PI + 1.45;
    g.add(leaf);

    // the collector's bench: microscope, lamp, a tray of samples
    const scope = makeMicroscope();
    scope.position.set(-3.55, 7 * V + 0.09, -2.0);
    scope.rotation.y = Math.PI / 2;
    g.add(scope);
    const lamp = makeDeskLamp();
    lamp.group.position.set(-3.8, 7 * V, -1.05);
    lamp.group.rotation.y = -Math.PI / 2;
    g.add(lamp.group);
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.44), new THREE.MeshLambertMaterial({ color: 0x2a1c14 }));
    tray.position.set(-3.45, 7 * V + 0.01, -1.45);
    g.add(tray);
    [[-3.42, -1.58, 0x5e554b], [-3.5, -1.36, 0x3b3e44], [-3.38, -1.3, 0x8c4a2c]].forEach(([x, z, colour], i) => {
      const s = makeMeteorite(0.035, 0.014, (["stone", "iron", "mars"] as MeteoriteKind[])[i]!, 60 + i);
      s.position.set(x as number, 7 * V + 0.04, z as number);
      s.castShadow = false;
      g.add(s);
      void colour;
    });

    // the safe and its treasure
    const safe = buildSafe();
    this.safeDoor = safe.pivot;
    g.add(safe.body, safe.pivot);
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.03, 0.2), new THREE.MeshLambertMaterial({ color: 0x5a1a1a }));
    cushion.position.set(2.35, 5 * V + 0.015, pz(1) + 3.2 * V);
    g.add(cushion);
    const mars = makeMeteorite(0.034, 0.012, "mars", 7);
    const marsMat = (mars.material as THREE.MeshStandardMaterial).clone();
    marsMat.emissive.setHex(0x8a2a10);
    marsMat.emissiveIntensity = 0.9;
    mars.material = marsMat;
    mars.position.set(2.35, 5 * V + 0.05, pz(1) + 3.2 * V);
    mars.castShadow = false;
    g.add(mars);
    const safeLamp = glowBox(5 * V, 0.014, 0.03, 0xfff0d0, 3);
    safeLamp.position.set(2.35, 8.7 * V, pz(1) + 3.4 * V);
    g.add(safeLamp);

    // tea
    const teaTray = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 0.3), new THREE.MeshLambertMaterial({ color: 0x2a1c14 }));
    teaTray.position.set(0.05, TABLE_Y + 0.015, 0.62);
    teaTray.castShadow = true;
    g.add(teaTray);
    this.potTable = makeTeapot();
    this.potTable.position.set(-0.06, TABLE_Y + 0.03 + 0.07, 0.62);
    this.potTable.rotation.y = Math.PI / 2;
    g.add(this.potTable);
    this.cupC = makeTeaCup();
    this.cupC.position.set(-0.17, TABLE_Y + 0.03, 0.44);
    g.add(this.cupC);
    this.cupZ = makeTeaCup();
    this.cupZ.position.set(0.36, TABLE_Y + 0.03, 0.42);
    g.add(this.cupZ);
    this.stream = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.11, 0.018), new THREE.MeshBasicMaterial({ color: 0xc98a3a }));
    this.stream.position.set(-0.15, TABLE_Y + 0.09, 0.44);
    g.add(this.stream);

    // the three iron meteorites
    STONE_SPOTS.forEach((spot, i) => {
      const stone = makeMeteorite(0.046, 0.014, "iron", 80 + i);
      stone.position.set(spot[0], spot[1], spot[2]);
      g.add(stone);
      this.stones.push(stone);
    });

    // the lamp over the table
    const cord = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.62, 0.015), new THREE.MeshBasicMaterial({ color: 0x15161a }));
    cord.position.set(0, 3.29, TABLE_Z);
    const bulb = glowBox(0.1, 0.1, 0.1, 0xffe6b0, 5);
    bulb.position.set(0, 2.76, TABLE_Z);
    g.add(cord, bulb);

    this.key.position.set(0, 2.7, TABLE_Z);
    this.key.target.position.set(0, 0.8, TABLE_Z);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(1024, 1024);
    this.key.shadow.bias = -0.0006;
    this.key.shadow.normalBias = 0.03;
    this.key.shadow.camera.near = 0.3;
    this.key.shadow.camera.far = 7;
    this.back.position.set(0, 2.0, -2.1);
    this.left.position.set(-2.5, 1.9, 1.4);
    this.right.position.set(2.5, 1.9, -0.6);
    this.window.position.set(-3.4, 1.95, -1.4);
    this.fill.position.set(0, 1.9, 2.6);
    g.add(this.key, this.key.target, this.back, this.left, this.right, this.window, this.fill, this.hemi);

    this.collector = new Actor({
      look: LOOK_COLLECTOR,
      faces: {
        talk: { mouth: "open" },
        laugh: { browStyle: "raised", mouth: "smile" },
        surprise: { browStyle: "raised", mouth: "neutral" },
        awkward: { browStyle: "sad", mouth: "pressed", blush: "#e08a7a" },
      },
      outfit: OUTFIT_COLLECTOR,
      heightM: 1.74,
    });
    this.zhang = new Actor({
      look: LOOK_ZHANG,
      faces: { talk: { mouth: "open" }, soft: { browStyle: "soft", mouth: "neutral" }, smile: { browStyle: "soft", mouth: "smile" } },
      outfit: OUTFIT_ZHANG_COAT,
      heightM: 1.82,
    });
    g.add(this.collector.root, this.zhang.root);

    // things that end up in a hand
    const cHand = this.collector.figure.anchors.handR;
    this.magnifier = makeMagnifier();
    cHand.add(this.magnifier);
    this.potHand = makeTeapot();
    this.potHand.position.set(0, 0.04, 0.12);
    this.potHand.rotation.y = Math.PI / 2;
    cHand.add(this.potHand);

    const zHand = this.zhang.figure.anchors.handR;
    this.cupHand = makeTeaCup();
    this.cupHand.position.set(0, 0.045, 0.03);
    zHand.add(this.cupHand);
    this.phone = makePhone();
    this.phone.position.set(0, 0.07, 0.02);
    this.phone.rotation.y = Math.PI;
    this.zhang.figure.anchors.handL.add(this.phone);
  }
}

const tmp = new THREE.Vector3();

class RoomScene {
  constructor(readonly set: RoomSet) {}

  apply(t: number, ctx: Ctx): void {
    const s = this.set;
    const c = markState(C_MARKS, t);
    const z = markState(Z_MARKS, t);
    let cPose = c.pose;
    let zPose = z.pose;

    // they keep an eye on each other across the table; at the safe the host looks round at his guest
    const atTable = (t >= 61 && t < 77.2) || (t >= 87.5 && t < 109.2) || (t >= 115 && t < 133);
    if (atTable) {
      cPose = { ...cPose, neck: lookTowards(c, z.x, z.z, 0.7).neck };
      zPose = { ...zPose, neck: lookTowards(z, c.x, c.z, 0.7).neck };
    }
    if (t >= 83.6 && t < 87.5) cPose = { ...cPose, neck: lookTowards(c, z.x, z.z, 0.8).neck };
    if (t >= 85 && t < 87.5) zPose = { ...zPose, neck: lookTowards(z, c.x, c.z, 0.8).neck };

    // nods: the guest confirms he is a soldier; the host sees the point
    const nodZ = pulse(t, 68.8, 69.9, 0.3);
    if (nodZ > 0) zPose = { ...zPose, neck: [(zPose.neck?.[0] ?? 0) + 0.26 * nodZ, zPose.neck?.[1] ?? 0, 0] };
    const nodC = pulse(t, 107.1, 108.3, 0.3);
    if (nodC > 0) cPose = { ...cPose, neck: [(cPose.neck?.[0] ?? 0) + 0.2 * nodC, cPose.neck?.[1] ?? 0, 0] };
    // the collector's hands never stop while he talks
    const chat = (t >= 65 && t < 77) || (t >= 87.5 && t < 101.5) || (t >= 113 && t < 121);
    if (chat && !talkOpen("章北海", t)) {
      const w = Math.sin(t * 2.6) * 0.12;
      cPose = { ...cPose, armR: [(cPose.armR?.[0] ?? 0) + w, 0, cPose.armR?.[2] ?? 0] };
    }

    applyState(s.collector, c, breathe(cPose, t, 0.6));
    applyState(s.zhang, z, breathe(zPose, t + 1.7, 0.5));
    s.collector.face(talkOpen("收藏者", t) ? "talk" : c.face);
    s.zhang.face(talkOpen("章北海", t) ? "talk" : z.face);

    // things in hands
    s.magnifier.visible = t < 56.2;
    const held = t >= 60.8 && t < 65.0;
    s.potHand.visible = held;
    s.potTable.visible = !held;
    const tilt = pulse(t, 61.8, 64.4, 0.5);
    s.potHand.rotation.x = -(cPose.armR?.[0] ?? 0) - Math.PI / 2 + 0.55 * tilt;
    s.stream.visible = tilt > 0.6;
    const cupHeld = t >= 87.5 && t < 101.5;
    s.cupHand.visible = cupHeld;
    s.cupZ.visible = !cupHeld;
    s.cupHand.rotation.x = -(zPose.armR?.[0] ?? 0) - Math.PI / 2;
    s.phone.visible = t >= 121.2;
    s.phone.rotation.x = -(zPose.armL?.[0] ?? 0) - Math.PI / 2 + 0.6;

    // the safe swings open on its hinge
    s.safeDoor.rotation.y = ramp(t, 82.0, 83.2) * 1.9;

    // the three stones are set down one after another
    s.collector.root.updateMatrixWorld(true);
    s.collector.figure.anchors.handR.getWorldPosition(tmp);
    const place = (i: number, t0: number, t1: number): void => {
      const stone = s.stones[i]!;
      const spot = STONE_SPOTS[i]!;
      const k = ramp(t, t1 - 0.45, t1);
      stone.visible = t >= t0;
      stone.position.set(lerp(tmp.x + 0.07, spot[0], k), lerp(tmp.y - 0.03, spot[1], k), lerp(tmp.z - 0.02, spot[2], k));
      stone.rotation.y = i * 1.3 + (1 - k) * 0.8;
    };
    place(0, 109.3, 109.8);
    place(1, 109.7, 110.2);
    place(2, 110.1, 110.6);
    void ctx;
  }
}

export function buildRoom(): SetEntry {
  const set = new RoomSet();
  return { group: set.group, scene: new RoomScene(set) };
}

export function roomShots(): Shot<Ctx>[] {
  const S = (id: string) => SHOT[id]!;
  const run = (f: { context: Ctx; time: number }, cam: CamSpec): void => {
    const scene = sceneOf<RoomScene>(f.context, "room");
    scene.apply(f.time, f.context);
    setCam(f.context.camera, cam);
    f.context.post.bloom.strength = 0.6;
    f.context.post.uniforms.uVignette!.value = 0.6;
    f.context.post.exposure = 1.05;
  };
  const L = (a: number, b: number, k: number): number => lerp(a, b, smooth(k));

  return [
    // 全景：客人进门，主人从工作台抬起头。
    shot("roomWide", S("roomWide").start, S("roomWide").end, "room", (f) => {
      const k = smooth(f.progress);
      run(f, { pos: [L(-2.9, -2.6, k), L(1.72, 1.64, k), L(3.2, 3.0, k)], look: [L(0.3, 0.5, k), 1.0, L(-1.6, -1.3, k)], fov: 46, near: 0.1, far: 60 });
      f.context.post.uniforms.uFade!.value = 1 - ramp(f.time, 55.0, 56.2);
    }),
    // 侧面双人：倒茶，"您是军人吧"。
    shot("tea", S("tea").start, S("tea").end, "room", (f) => {
      const k = smooth(f.progress);
      run(f, { pos: [L(0.1, 0.0, k), 1.62, L(3.5, 3.2, k)], look: [0, 1.17, TABLE_Z], fov: 30, near: 0.1, far: 60 });
    }),
    // 章北海近景 → 收藏者近景。
    shot("zhangClose", S("zhangClose").start, S("zhangClose").end, "room", (f) => {
      if (f.time < 73.6) {
        const k = smooth((f.time - 70.4) / 3.2);
        run(f, { pos: [L(-1.18, -1.08, k), 1.58, L(1.32, 1.24, k)], look: [0.95, 1.56, TABLE_Z], fov: 22, near: 0.1, far: 60 });
      } else {
        const k = smooth((f.time - 73.6) / 3.4);
        run(f, { pos: [L(1.18, 1.08, k), 1.55, L(1.32, 1.24, k)], look: [-0.95, 1.5, TABLE_Z], fov: 22, near: 0.1, far: 60 });
      }
    }),
    // 走向后墙的玻璃柜与保险柜，柜门打开。
    shot("cabinet", S("cabinet").start, S("cabinet").end, "room", (f) => {
      const k = smooth(f.progress);
      run(f, { pos: [L(2.2, 2.3, k), L(1.6, 1.32, k), L(3.0, -0.5, k)], look: [L(2.0, 2.35, k), L(1.1, 1.12, k), -3.2], fov: L(40, 38, k), near: 0.1, far: 60 });
    }),
    // 章北海举杯 → 收藏者指着他笑。
    shot("cup", S("cup").start, S("cup").end, "room", (f) => {
      if (f.time < 97.6) {
        const k = smooth((f.time - 87.5) / 10.1);
        run(f, { pos: [L(-1.25, -1.1, k), 1.5, L(1.6, 1.45, k)], look: [0.95, 1.42, TABLE_Z], fov: 26, near: 0.1, far: 60 });
      } else {
        const k = smooth((f.time - 97.6) / 3.9);
        run(f, { pos: [L(1.2, 1.1, k), 1.52, L(1.34, 1.26, k)], look: [-0.95, 1.46, TABLE_Z], fov: 24, near: 0.1, far: 60 });
      }
    }),
    // 俯拍双人 → 桌面特写：三块铁陨石。
    shot("stones", S("stones").start, S("stones").end, "room", (f) => {
      if (f.time < 109.8) {
        const k = smooth((f.time - 101.5) / 8.3);
        run(f, { pos: [L(0.25, 0.1, k), L(1.8, 1.72, k), L(2.9, 2.7, k)], look: [0, 1.2, TABLE_Z], fov: 32, near: 0.1, far: 60 });
      } else {
        const k = smooth((f.time - 109.8) / 5.2);
        run(f, { pos: [L(0.38, 0.3, k), L(1.3, 1.22, k), L(1.4, 1.3, k)], look: [0.0, 0.84, 0.2], fov: 26, near: 0.05, far: 60 });
      }
    }),
    // 双人报价 → 手机 → 收藏者尴尬 → 章北海。
    shot("price", S("price").start, S("price").end, "room", (f) => {
      if (f.time < 121.0) {
        const k = smooth((f.time - 115) / 6);
        run(f, { pos: [L(0.4, 0.3, k), 1.5, L(3.2, 3.0, k)], look: [0, 1.25, TABLE_Z], fov: 30, near: 0.1, far: 60 });
      } else if (f.time < 124.0) {
        const k = smooth((f.time - 121) / 3);
        run(f, { pos: [L(1.5, 1.42, k), L(1.92, 1.86, k), L(1.0, 0.95, k)], look: [-0.2, 1.1, 0.33], fov: 26, near: 0.05, far: 60 });
      } else if (f.time < 128.0) {
        const k = smooth((f.time - 124) / 4);
        run(f, { pos: [L(1.2, 1.1, k), 1.55, L(1.34, 1.26, k)], look: [-0.95, 1.5, TABLE_Z], fov: 23, near: 0.1, far: 60 });
      } else {
        const k = smooth((f.time - 128) / 5);
        run(f, { pos: [L(-1.2, -1.1, k), 1.58, L(1.34, 1.26, k)], look: [0.95, 1.56, TABLE_Z], fov: 22, near: 0.1, far: 60 });
      }
    }),
  ];
}

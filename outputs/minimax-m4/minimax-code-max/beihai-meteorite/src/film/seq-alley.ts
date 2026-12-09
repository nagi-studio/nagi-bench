import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { voxelModel } from "@agentbench/voxel-kit";
import { applyState, lookTowards, markState, pulse, type Mark, type MarkState } from "../stage/acting";
import { sceneOf, setCam, shot, type CamSpec, type Ctx, type SetEntry } from "../stage/context";
import { Actor, LOOK_GRANNY, LOOK_WORKER, LOOK_ZHANG, OUTFIT_GRANNY, OUTFIT_WORKER, OUTFIT_ZHANG_COAT } from "../stage/figures";
import { makeDoorLeaf, makeFan, makeWateringCan } from "../stage/props";
import { Sky } from "../stage/sky";
import { B, hash, lerp, ramp, smooth, type V3 } from "../stage/units";
import { VoxelGrid, fbm3, lambertMaterial, shade, speckle, type Colour } from "../stage/voxel";
import { SHOT } from "./timing";
import { talkOpen } from "./voice";

/**
 * 胡同 —— a lane deep in a hutong, late afternoon. Grey brick, tiled eaves, one tree,
 * two neighbours who could not care less about the space age. The same set comes back
 * at dusk for the theme sentence.
 *
 * Grid units are blocks of 0.225 m. The lane runs along Z, 18 blocks wide. Walking
 * towards +Z, the left-hand house (x < 0) has the old woman's doorway; the right-hand
 * house (x > 0) has the flower bench and, at the far end, the collector's gate.
 */

const NX = 44, NY = 26, NZ = 100;
const X0 = -21.5 * B, Z0 = -50 * B;
const wx = (block: number): number => X0 + block * B;
const wz = (block: number): number => Z0 + block * B;

const BRICK = 0xa8a298, BASE = 0x7f7a72, TILE = 0x606870, TILE_D = 0x4b525a;
const PAVE = 0xaaa59b, PAVE_L = 0xbbb6ab, STONE = 0xb4b1a8, WOOD = 0x6e4c36, RED = 0xb0321f, FRAME = 0x74261c;

const brick = (x: number, y: number, z: number): Colour => {
  const course = y % 2 === 0 ? 1 : 0.94;
  const joint = (z + (y % 2) * 2) % 4 === 0 ? 0.9 : 1;
  return shade(speckle(BRICK, x, y, z, 0.06, 3), course * joint);
};
const wall = (x: number, y: number, z: number): Colour => (y <= 2 ? speckle(BASE, x, y, z, 0.05, 4) : brick(x, y, z));
const tile = (x: number, y: number, z: number): Colour => shade(speckle(z % 2 === 0 ? TILE : TILE_D, x, y, z, 0.07, 6), 1);

/** [wall x block, first z block] of the three lattice windows. */
const WINDOWS: Array<[number, number]> = [[12, 20], [12, 60], [31, 44]];

function buildLane(): THREE.Mesh {
  const g = new VoxelGrid(NX, NY, NZ);
  g.box(0, 0, 0, NX - 1, 0, NZ - 1, (x, _y, z) => shade(speckle((Math.floor(x / 3) + Math.floor(z / 4)) % 2 === 0 ? PAVE : PAVE_L, x, 0, z, 0.05, 9), 1));

  // left-hand house
  const LH = 13;
  g.box(12, 1, 0, 12, LH, 95, wall);
  g.box(0, 1, 0, 0, LH, 95, wall);
  g.box(0, 1, 0, 12, LH, 0, wall);
  g.box(0, 1, 95, 12, LH, 95, wall);
  for (let x = 0; x <= 13; x++) g.box(x, LH + 1, 0, x, LH + 1 + Math.max(0, Math.round(3 - Math.abs(x - 6) * 0.5)), 95, tile);

  // right-hand house, with the gate tower at z 75..89
  const RH = 13;
  g.box(31, 1, 0, 31, RH, 95, wall);
  g.box(43, 1, 0, 43, RH, 95, wall);
  g.box(31, 1, 0, 43, RH, 0, wall);
  g.box(31, 1, 95, 43, RH, 95, wall);
  for (let x = 30; x <= 43; x++) g.box(x, RH + 1, 0, x, RH + 1 + Math.max(0, Math.round(3 - Math.abs(x - 37) * 0.5)), 95, tile);
  g.box(31, 1, 75, 43, 19, 89, wall);
  g.box(30, 20, 74, 44, 20, 90, tile);
  g.box(33, 21, 74, 38, 21, 90, tile);
  g.carve(31, 1, 79, 35, 12, 85); // the passage
  g.carve(36, 1, 76, 42, 17, 88); // a scrap of courtyard behind it
  g.box(36, 1, 76, 42, 1, 88, () => 0x55565a);
  g.box(31, 1, 79, 35, 1, 85, () => 0x4c4d50);
  g.box(43, 1, 76, 43, 17, 88, () => 0x2c2e33);
  g.box(36, 1, 75, 42, 17, 75, () => 0x2c2e33);
  g.box(36, 1, 89, 42, 17, 89, () => 0x2c2e33);
  g.box(36, 18, 76, 42, 18, 88, () => 0x24262a);
  g.box(31, 1, 78, 31, 13, 78, FRAME);
  g.box(31, 1, 86, 31, 13, 86, FRAME);
  g.box(31, 13, 78, 31, 13, 86, FRAME);
  g.box(31, 14, 80, 31, 15, 84, 0x1f2f4f);
  g.box(29, 1, 78, 30, 1, 86, () => speckle(STONE, 29, 1, 80, 0.04, 2));
  for (const z of [77, 86]) {
    g.box(29, 1, z, 30, 2, z + 1, () => speckle(STONE, 29, 2, z, 0.04, 5));
    g.box(29, 3, z, 30, 3, z + 1, () => 0x96938a);
  }

  // windows: a wooden lattice in the wall, the pane is a separate glowing mesh
  for (const [x, z] of WINDOWS) {
    g.carve(x, 6, z, x, 10, z + 5);
    g.box(x, 5, z - 1, x, 5, z + 6, WOOD);
    g.box(x, 11, z - 1, x, 11, z + 6, WOOD);
    g.box(x, 6, z - 1, x, 10, z - 1, WOOD);
    g.box(x, 6, z + 6, x, 10, z + 6, WOOD);
    g.box(x, 6, z + 2, x, 10, z + 2, WOOD);
    g.box(x, 8, z, x, 8, z + 5, WOOD);
  }

  // the old woman's doorway on the left
  g.carve(12, 1, 48, 12, 10, 52);
  g.box(12, 1, 47, 12, 11, 47, WOOD);
  g.box(12, 1, 53, 12, 11, 53, WOOD);
  g.box(12, 11, 47, 12, 11, 53, WOOD);
  g.box(13, 1, 47, 13, 1, 53, () => speckle(STONE, 13, 1, 50, 0.04, 7));

  // the worker's bench of flower pots on the right
  g.box(29, 1, 52, 30, 2, 58, () => speckle(WOOD, 29, 2, 55, 0.08, 8));
  const plants = [0x4f7a3a, 0x5f8a3a, 0x3f6a3a];
  [52, 54, 56].forEach((z, i) => {
    g.box(29, 3, z, 30, 4, z + 1, () => speckle(0x9a6240, 29, 3, z, 0.08, 10 + i));
    g.box(29, 5, z, 30, 6, z + 1, () => speckle(plants[i]!, 29, 5, z, 0.12, 20 + i));
    g.set(29 + (i % 2), 7, z + (i % 2), i === 1 ? 0xe8b840 : 0xd04a5a);
  });
  // one pot on the ground, the one he is watering
  g.box(28, 1, 50, 29, 2, 51, () => speckle(0x9a6240, 28, 1, 50, 0.08, 13));
  g.box(28, 3, 50, 29, 4, 51, () => speckle(0x4f7a3a, 28, 3, 50, 0.12, 23));
  g.set(28, 5, 51, 0xe8b840);

  // winter cabbage and a stack of briquettes by the left wall
  g.box(13, 1, 40, 14, 2, 43, (x, y, z) => (hash(x, y, z, 31) > 0.5 ? 0xa8cc82 : 0xeeeee0));
  g.box(13, 1, 28, 14, 4, 34, (x, y, z) => ((x + y + z) % 3 === 0 ? 0x18181b : 0x2c2c30));

  // a utility pole
  g.box(29, 1, 34, 29, 22, 34, () => speckle(0x7a7064, 29, 5, 34, 0.06, 12));
  g.box(28, 20, 34, 30, 20, 34, () => 0x6a6156);

  // the locust tree: it grows in the yard behind the left-hand wall, only its crown hangs over the lane
  for (let y = 12; y <= 24; y++) {
    for (let z = 54; z <= 72; z++) {
      for (let x = 8; x <= 25; x++) {
        const d = Math.hypot((x + 0.5 - 16.5) / 8, (y + 0.5 - 18) / 5.5, (z + 0.5 - 63) / 8);
        if (d > 0.72 + fbm3(x * 0.3, y * 0.3, z * 0.3, 2, 15) * 0.5) continue;
        const s = hash(x, y, z, 16);
        g.set(x, y, z, shade(s > 0.8 ? 0xb8ac40 : s > 0.4 ? 0x7c943a : 0x5c7a34, 0.85 + s * 0.3));
      }
    }
  }

  // the lane turns at the far end
  g.box(13, 1, 96, 30, 13, 99, wall);
  g.box(12, 14, 95, 31, 14, 99, tile);

  const mesh = g.mesh(B, lambertMaterial(), "min");
  mesh.position.set(X0, 0, Z0);
  mesh.frustumCulled = false;
  return mesh;
}

function buildClouds(): THREE.Mesh {
  const g = new VoxelGrid(60, 8, 40);
  const blob = (cx: number, cy: number, cz: number, rx: number, ry: number, rz: number): void => {
    for (let y = 0; y < 8; y++) {
      for (let z = 0; z < 40; z++) {
        for (let x = 0; x < 60; x++) {
          if (Math.hypot((x - cx) / rx, (y - cy) / ry, (z - cz) / rz) < 1) g.set(x, y, z, y === Math.round(cy) ? 0xffffff : 0xe6e9ee);
        }
      }
    }
  };
  blob(14, 3, 12, 11, 2.4, 6);
  blob(22, 4, 10, 7, 2.6, 5);
  blob(44, 3, 26, 12, 2.2, 7);
  blob(36, 2, 30, 8, 2.0, 5);
  const mesh = g.mesh(1.4, lambertMaterial(), "min");
  mesh.position.set(-42, 26, 30);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  return mesh;
}

const BICYCLE = [
  "..##....",
  "..##....",
  ".####...",
  "#####...",
  "##..##..",
  "#....#..",
  "##..##..",
  ".####...",
];

const SIT: Mark["pose"] = { legR: [-1.0, 0, 0.08], legL: [-1.0, 0, -0.08], lift: -5.2, armL: [-0.6, 0, -0.1], neck: [0.06, 0, 0] };
const WATER: Mark["pose"] = { armL: [-1.0, 0, -0.12], armR: [-0.12, 0, 0.05], neck: [0.32, 0, 0] };
const CARRY: Mark["pose"] = { armL: [-0.5, 0, 0.1], armR: [0, 0, 0.04] };

export const Z_MARKS: Mark[] = [
  { t: 24.6, x: 0.2, z: -8.2 },
  { t: 35.6, x: 0.2, z: -2.6 },
  { t: 46.0, x: 0.2, z: 3.8 },
  { t: 49.6, x: 0.45, z: 6.9 },
  { t: 50.3, x: 0.5, z: 7.2, yaw: Math.PI / 2 },
  { t: 53.0, x: 0.5, z: 7.2, yaw: Math.PI / 2 },
  { t: 53.6, x: 1.75, z: 7.2, y: B },
  { t: 54.0, x: 2.2, z: 7.2, y: 0 },
  { t: 54.8, x: 2.9, z: 7.2, y: 0 },
  { t: 132.2, x: 2.9, z: 7.2, yaw: -Math.PI / 2, pose: CARRY, face: "soft" },
  { t: 132.8, x: 2.2, z: 7.2, pose: CARRY },
  { t: 133.2, x: 1.75, z: 7.2, y: B, pose: CARRY },
  { t: 134.6, x: 0.4, z: 6.8, y: 0, pose: CARRY },
  { t: 142.0, x: 0.2, z: 0.9, pose: CARRY },
];

const GRANNY_MARKS: Mark[] = [
  { t: 24, x: -1.35, z: 0.3, yaw: 1.25, pose: SIT, look: "worker" },
  { t: 39.8, look: "zhang" },
  { t: 43.4, look: "worker" },
  { t: 132, look: "worker" },
  { t: 136.6, look: "zhang" },
];

const WORKER_MARKS: Mark[] = [
  { t: 24, x: 1.45, z: -0.45, yaw: 0, pose: WATER },
  { t: 36.2, look: "granny" },
  { t: 40.0 },
  { t: 132, pose: WATER, look: "granny" },
  { t: 136.6, yaw: -2.5, pose: {}, look: "zhang" },
];

/** The lamp that hangs over the lane on a wire: where the two neighbours sit at dusk. */
const LAMP = new THREE.Vector3(-0.15, 2.5, 1.4);

class AlleySet {
  readonly group = new THREE.Group();
  readonly sun = new THREE.DirectionalLight(0xffb46a, 5);
  readonly fill = new THREE.DirectionalLight(0x8fa8ff, 0);
  readonly hemi = new THREE.HemisphereLight(0xbfd4ff, 0xb08a60, 1.5);
  readonly lantern = new THREE.PointLight(0xffa050, 0, 12, 1.6);
  readonly lamp = new THREE.PointLight(0xffb870, 0, 13, 1.5);
  readonly fog = new THREE.Fog(0xf0c890, 12, 90);
  readonly sky = new Sky();
  readonly panes = new THREE.MeshBasicMaterial({ color: 0xffe2b0 });
  readonly lanternMat = new THREE.MeshBasicMaterial({ color: 0xff5a2a });
  readonly bulbMat = new THREE.MeshBasicMaterial({ color: 0xfff0c8 });
  readonly curtainMat = new THREE.MeshBasicMaterial({ color: 0xffc890 });
  readonly leafL: THREE.Mesh;
  readonly leafR: THREE.Mesh;
  readonly zhang: Actor;
  readonly granny: Actor;
  readonly worker: Actor;
  readonly parcel: THREE.Mesh;
  private readonly a = new THREE.Color();
  private readonly b = new THREE.Color();

  constructor() {
    const g = this.group;
    g.name = "set:alley";
    g.add(this.sky.mesh, buildLane(), buildClouds());

    for (const [x, z] of WINDOWS) {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.05, 5 * B, 6 * B), this.panes);
      pane.position.set(wx(x + 0.5), 8.5 * B, wz(z + 3));
      g.add(pane);
    }
    // a radio on the sill of the first window, and a cloth curtain in the old woman's doorway
    const radio = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.42), new THREE.MeshLambertMaterial({ color: 0x6a4630 }));
    radio.position.set(wx(13) + 0.1, 6 * B + 0.1, wz(22.5));
    g.add(radio);
    const dial = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.08, 0.2), this.panes);
    dial.position.set(wx(13) + 0.19, 6 * B + 0.12, wz(22.5));
    g.add(dial);
    const curtain = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.3, 5 * B), this.curtainMat);
    curtain.position.set(wx(12) + 0.14, 2.475 - 0.65, wz(50.5));
    g.add(curtain);
    const stool = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), new THREE.MeshLambertMaterial({ color: 0x6e4c36 }));
    stool.position.set(-1.4, 0.16, 0.28);
    stool.castShadow = true;
    g.add(stool);

    // the gate: two leaves hinged on the passage, a lantern under the eave
    this.leafL = makeDoorLeaf();
    this.leafL.position.set(wx(31) + 0.03, B, wz(79));
    this.leafR = makeDoorLeaf();
    this.leafR.position.set(wx(31) + 0.03, B, wz(86));
    g.add(this.leafL, this.leafR);
    const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.3), this.lanternMat);
    lantern.position.set(wx(30) + 0.1, 15.5 * B, wz(82.5));
    g.add(lantern);
    this.lantern.position.copy(lantern.position).add(new THREE.Vector3(-0.4, -0.2, 0));

    const bike = new THREE.Mesh(voxelModel({ palette: { "#": 0x2a2e34 }, layers: [BICYCLE, BICYCLE], axis: "x", voxel: 0.15 }), lambertMaterial());
    bike.position.set(wx(31) - 0.2, 0, wz(25));
    bike.rotation.set(0, Math.PI / 2, 0.12);
    bike.castShadow = true;
    g.add(bike);

    // wires from the pole: one across the lane to the left-hand eaves, two on down the lane
    const wire = new THREE.MeshBasicMaterial({ color: 0x1c1e22 });
    const across = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.025, 0.025), wire);
    across.position.set(wx(29) - 2.05, 20 * B + 0.3, wz(34));
    g.add(across);
    for (const dx of [-0.5, 0.5]) {
      const along = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 13.5), wire);
      along.position.set(wx(29) + dx, 20 * B + 0.2, wz(34) + 6.7);
      g.add(along);
    }

    // the hanging lamp
    const span = new THREE.Mesh(new THREE.BoxGeometry(4.28, 0.02, 0.02), wire);
    span.position.set(0, 3.05, LAMP.z);
    const cord = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.3, 0.02), wire);
    cord.position.set(LAMP.x, 2.9, LAMP.z);
    const shade = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.07, 0.36), new THREE.MeshLambertMaterial({ color: 0x2c3238 }));
    shade.position.set(LAMP.x, 2.74, LAMP.z);
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), this.bulbMat);
    bulb.position.set(LAMP.x, 2.63, LAMP.z);
    g.add(span, cord, shade, bulb);
    this.lamp.position.copy(LAMP);

    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.04;
    this.sun.target.position.set(0, 1.5, 0);
    this.sun.position.set(-5.5, 11, 19.8);
    const camera = this.sun.shadow.camera;
    camera.left = -13;
    camera.right = 13;
    camera.top = 13;
    camera.bottom = -13;
    camera.near = 1;
    camera.far = 60;
    camera.updateProjectionMatrix();
    this.fill.position.set(0.5, 6, -10);
    this.fill.target.position.set(0, 1, 0);
    g.add(this.sun, this.sun.target, this.fill, this.fill.target, this.hemi, this.lantern, this.lamp);

    this.zhang = new Actor({
      look: LOOK_ZHANG,
      faces: { soft: { browStyle: "soft", mouth: "neutral" }, talk: { mouth: "open" } },
      outfit: OUTFIT_ZHANG_COAT,
      heightM: 1.82,
    });
    this.granny = new Actor({
      look: LOOK_GRANNY,
      faces: { talk: { mouth: "open" } },
      outfit: OUTFIT_GRANNY,
      heightM: 1.56,
      arm: "slim",
    });
    this.worker = new Actor({
      look: LOOK_WORKER,
      faces: { talk: { mouth: "open" } },
      outfit: OUTFIT_WORKER,
      heightM: 1.72,
    });
    g.add(this.zhang.root, this.granny.root, this.worker.root);

    this.granny.figure.anchors.handR.add(makeFan());
    const can = makeWateringCan();
    can.rotation.x = 0.5;
    this.worker.figure.anchors.handL.add(can);
    const stream = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.34, 0.025), new THREE.MeshBasicMaterial({ color: 0xa8d4ff }));
    stream.position.set(1.74, 0.7, 0.3);
    g.add(stream);

    // the small box of meteorites he carries out
    this.parcel = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.2), new THREE.MeshLambertMaterial({ color: 0x7a563a }));
    this.parcel.position.set(0, 0.02, 0.02);
    this.parcel.castShadow = true;
    this.zhang.figure.anchors.handL.add(this.parcel);

    this.setTime(0);
  }

  /** 0 = golden hour, 1 = dusk. */
  setTime(k: number): void {
    const mix = (a: number, b: number): THREE.Color => this.a.setHex(a).lerp(this.b.setHex(b), k);
    this.sun.color.copy(mix(0xffb46a, 0xff6a3a));
    this.sun.intensity = lerp(5, 0.55, k);
    this.hemi.color.copy(mix(0xbfd4ff, 0x5a74cc));
    this.hemi.groundColor.copy(mix(0xb08a60, 0x4a3c34));
    this.hemi.intensity = lerp(1.5, 1.4, k);
    this.sky.set(mix(0x4f86d6, 0x16245a).getHex(), mix(0xffc27a, 0xe08060).getHex(), lerp(1.15, 1.0, k));
    this.fog.color.copy(mix(0xf0c890, 0x3c3a5c));
    this.panes.color.setHex(0xffdca8).multiplyScalar(lerp(0.6, 2.0, k));
    this.curtainMat.color.setHex(0xffc890).multiplyScalar(lerp(0.45, 1.25, k));
    this.lanternMat.color.setHex(0xff5a2a).multiplyScalar(lerp(0.8, 3.4, k));
    this.bulbMat.color.setHex(0xfff0c8).multiplyScalar(lerp(0.3, 4.2, k));
    this.lantern.intensity = lerp(0, 16, k);
    this.lamp.intensity = lerp(0, 12, k);
    this.fill.intensity = lerp(0, 0.9, k);
  }
}

class AlleyScene {
  constructor(readonly set: AlleySet) {}

  /** The gate stands open while the collector's visitor is on the threshold. */
  private gateOpen(t: number): number {
    return Math.max(ramp(t, 51.2, 53.0) - ramp(t, 54.2, 55.0), ramp(t, 132.0, 133.6) - ramp(t, 135.6, 136.8));
  }

  apply(t: number, ctx: Ctx): void {
    const s = this.set;
    const dusk = t > 100 ? 1 : 0;
    s.setTime(dusk);
    ctx.scene.fog = s.fog;

    const z = markState(Z_MARKS, t);
    const g = markState(GRANNY_MARKS, t);
    const w = markState(WORKER_MARKS, t);
    const who: Record<string, MarkState> = { zhang: z, granny: g, worker: w };

    // Zhang: a soldier's walk, a nod to the old woman as he passes
    let zPose = z.pose;
    const nod = pulse(t, 39.9, 41.6, 0.35);
    if (nod > 0) zPose = { ...zPose, neck: [(zPose.neck?.[0] ?? 0) + 0.22 * nod, (zPose.neck?.[1] ?? 0) + 0.35 * nod, 0] };
    applyState(s.zhang, z, zPose);
    s.parcel.visible = t > 100;

    // the old woman fans herself and talks with her hands
    const fan = Math.sin(t * 5.2) * 0.2;
    let gPose: typeof g.pose = { ...g.pose, armR: [-1.15 + fan * 0.25, 0, 0.14 + fan] };
    if (g.look) gPose = { ...lookTowards(g, who[g.look]!.x, who[g.look]!.z), armR: gPose.armR };
    applyState(s.granny, g, gPose);
    s.granny.face(talkOpen("邻居甲", t) ? "talk" : "base");
    applyState(s.worker, w, w.look ? lookTowards(w, who[w.look]!.x, who[w.look]!.z, 0.6) : w.pose);
    s.worker.face(talkOpen("邻居乙", t) ? "talk" : "base");

    const open = this.gateOpen(t);
    s.leafL.rotation.y = open * 1.45;
    s.leafR.rotation.y = Math.PI - open * 1.45;
  }
}

export function buildAlley(): SetEntry {
  const set = new AlleySet();
  return { group: set.group, scene: new AlleyScene(set) };
}

export function alleyShots(): Shot<Ctx>[] {
  const S = (id: string) => SHOT[id]!;
  const run = (f: { context: Ctx; time: number }, cam: CamSpec): void => {
    const scene = sceneOf<AlleyScene>(f.context, "alley");
    scene.apply(f.time, f.context);
    setCam(f.context.camera, cam);
    f.context.post.bloom.strength = 0.45;
    f.context.post.uniforms.uVignette!.value = 0.4;
  };

  return [
    // 升降：先俯看他的背影，再抬起，露出整条胡同尽头的光。
    shot("alley", S("alley").start, S("alley").end, "alley", (f) => {
      const k = smooth(f.progress);
      const pos: V3 = [lerp(-0.9, -0.45, k), lerp(3.4, 2.3, k), lerp(-10.9, -9.4, k)];
      const look: V3 = [lerp(0.2, 0.3, k), lerp(1.5, 0.95, k), lerp(-7.6, -1.5, k)];
      run(f, { pos, look, fov: 40, near: 0.2, far: 400 });
      f.context.post.exposure = 1.25;
      f.context.post.uniforms.uFade!.value = 1 - ramp(f.time, 24.6, 26.2);
    }),
    // 反打：邻居在门口闲聊，他从中走过。
    shot("neighbours", S("neighbours").start, S("neighbours").end, "alley", (f) => {
      const k = smooth(f.progress);
      run(f, { pos: [lerp(0.35, 0.2, k), 1.5, lerp(8.4, 7.9, k)], look: [-0.05, 1.2, 0.5], fov: 34, near: 0.2, far: 400 });
      f.context.post.exposure = 1.25;
    }),
    // 过肩：朱漆大门、门墩、灯笼。门开了，他走进去。
    shot("gate", S("gate").start, S("gate").end, "alley", (f) => {
      const k = smooth(f.progress);
      run(f, { pos: [lerp(-1.6, -1.45, k), lerp(1.05, 1.15, k), lerp(3.3, 3.6, k)], look: [2.2, lerp(1.75, 1.9, k), 7.35], fov: 44, near: 0.2, far: 400 });
      f.context.post.exposure = 1.25;
      f.context.post.uniforms.uFade!.value = ramp(f.time, 54.2, 55.0);
    }),
    // 黄昏：他带着陨石离开，邻居还在门口。
    shot("exit", S("exit").start, S("exit").end, "alley", (f) => {
      const k = smooth(f.progress);
      run(f, { pos: [lerp(-0.95, -0.8, k), lerp(1.5, 1.85, k), lerp(-4.8, -5.3, k)], look: [0.35, lerp(1.3, 1.45, k), lerp(3.6, 2.6, k)], fov: 36, near: 0.2, far: 400 });
      f.context.post.exposure = 1.45;
      f.context.post.uniforms.uFade!.value = 1 - ramp(f.time, 133.0, 134.4);
      f.context.post.bloom.strength = 0.7;
    }),
  ];
}

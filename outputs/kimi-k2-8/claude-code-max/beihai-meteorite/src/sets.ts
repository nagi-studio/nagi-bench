import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial } from "@agentbench/voxel-kit";
import { box, hash3 } from "./util";
import {
  makeBundle, makeCabinet, makeCartridgeTray, makeClothBundle, makeCnc, makeCoreTray,
  makeGlue, makeHangingBulb, makeLantern, makeMagnifier, makeMeteorite, makePliers,
  makeStool, makeTable, makeTeacup, makeTeapot, makeWorkbench,
} from "./props";

/** A wall slab of jittered-colour voxels: block texture without a texture. */
function slab(
  w: number, h: number, thick: number, voxel: number,
  base: [number, number, number], jitter = 0.12, seed = 1,
): THREE.Mesh {
  const nx = Math.max(1, Math.round(w / voxel));
  const ny = Math.max(1, Math.round(h / voxel));
  const nz = Math.max(1, Math.round(thick / voxel));
  const geo = buildVoxelGeometry(
    {
      size: [nx, ny, nz],
      at(x, y, z) {
        const k = 1 + (hash3(x + seed * 91, y, z) - 0.5) * 2 * jitter;
        const c = new THREE.Color(
          Math.min(1, base[0] * k), Math.min(1, base[1] * k), Math.min(1, base[2] * k),
        );
        return c.getHex();
      },
    },
    { voxel, anchor: "center" },
  );
  const mesh = new THREE.Mesh(geo, voxelMaterial());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export interface HutongSet {
  group: THREE.Group;
  doorL: THREE.Group;
  doorR: THREE.Group;
  lanternLight: THREE.PointLight;
  doorGlow: THREE.PointLight;
}

/** Dusk alley, grey brick, one red door with a lantern. */
export function buildHutong(): HutongSet {
  const group = new THREE.Group();

  const ground = slab(26, 0.3, 44, 0.55, [0.23, 0.24, 0.27], 0.18, 3);
  ground.position.set(0, -0.15, -4);
  group.add(ground);

  // Alley walls running toward the gate.
  const wallL = slab(0.5, 3.4, 30, 0.42, [0.42, 0.42, 0.44], 0.16, 11);
  wallL.position.set(-3.6, 1.7, 2);
  const wallR = slab(0.5, 3.4, 30, 0.42, [0.40, 0.40, 0.43], 0.16, 12);
  wallR.position.set(3.6, 1.7, 2);
  group.add(wallL, wallR);
  // Tile caps on the walls.
  const capL = slab(0.9, 0.22, 30, 0.3, [0.2, 0.21, 0.25], 0.1, 13);
  capL.position.set(-3.6, 3.5, 2);
  const capR = capL.clone();
  capR.position.x = 3.6;
  group.add(capL, capR);

  // Gate wall across the end of the alley.
  const gateWallL = slab(4.4, 3.6, 0.5, 0.42, [0.44, 0.43, 0.44], 0.14, 14);
  gateWallL.position.set(-3.3, 1.8, -13);
  const gateWallR = slab(4.4, 3.6, 0.5, 0.42, [0.44, 0.43, 0.44], 0.14, 15);
  gateWallR.position.set(3.3, 1.8, -13);
  const gateTop = slab(3.2, 0.9, 0.5, 0.42, [0.44, 0.43, 0.44], 0.14, 16);
  gateTop.position.set(0, 3.15, -13);
  group.add(gateWallL, gateWallR, gateTop);
  // Roof eave over the gate.
  const eave = slab(4.6, 0.3, 1.6, 0.32, [0.19, 0.2, 0.24], 0.12, 17);
  eave.position.set(0, 3.75, -13);
  group.add(eave);
  // Door frame.
  const frameL = box(0.22, 2.8, 0.6, 0x3a3129);
  frameL.position.set(-1.15, 1.4, -13);
  const frameR = box(0.22, 2.8, 0.6, 0x3a3129);
  frameR.position.set(1.15, 1.4, -13);
  const frameT = box(2.5, 0.22, 0.6, 0x3a3129);
  frameT.position.set(0, 2.85, -13);
  group.add(frameL, frameR, frameT);
  // Doorstep stones.
  const step = box(2.4, 0.18, 0.9, 0x5a5b60);
  step.position.set(0, 0.09, -12.5);
  group.add(step);

  // The red double door, hinged at the frame sides.
  const mkDoor = (side: -1 | 1): THREE.Group => {
    const hinge = new THREE.Group();
    hinge.position.set(side * 1.04, 0, -13);
    const panel = box(1.0, 2.66, 0.09, 0x7d2a22, { roughness: 0.75 });
    panel.position.set(-side * 0.5, 1.42, 0);
    const stud = box(0.09, 0.09, 0.03, 0xc8a04a, { metalness: 0.7, roughness: 0.35 });
    stud.position.set(-side * 0.85, 1.45, 0.06);
    hinge.add(panel, stud);
    return hinge;
  };
  const doorL = mkDoor(-1);
  const doorR = mkDoor(1);
  group.add(doorL, doorR);

  // Lantern by the door + warm spill when the door opens.
  const lantern = makeLantern();
  lantern.group.position.set(2.1, 0, -11.9);
  group.add(lantern.group);
  const doorGlow = new THREE.PointLight(0xffc888, 0, 7, 2);
  doorGlow.position.set(0, 1.6, -12.4);
  group.add(doorGlow);

  // Bare winter tree.
  const tree = new THREE.Group();
  const trunkMat = 0x241d18;
  const trunk = box(0.24, 2.6, 0.24, trunkMat);
  trunk.position.y = 1.3;
  tree.add(trunk);
  const branches: [number, number, number, number, number][] = [
    [0.5, 2.6, 0, 0.9, 0.5], [-0.45, 2.9, 0.1, -0.8, 0.6], [0.2, 3.3, -0.2, 0.4, 0.9],
    [-0.15, 3.5, 0.15, -0.3, 1.0], [0.65, 3.1, 0.2, 1.1, 0.4],
  ];
  for (const [x, y, z, rz, len] of branches) {
    const b = box(0.09, len, 0.09, trunkMat);
    b.position.set(x, y, z);
    b.rotation.z = rz;
    tree.add(b);
  }
  tree.position.set(-2.6, 0, -9);
  group.add(tree);

  // Cool dusk fill + a low sky glow.
  const dusk = new THREE.DirectionalLight(0x5a6d94, 0.55);
  dusk.position.set(6, 9, 6);
  group.add(dusk);
  const amb = new THREE.AmbientLight(0x323a4c, 0.85);
  group.add(amb);

  return { group, doorL, doorR, lanternLight: lantern.light, doorGlow };
}

export interface RoomSet {
  group: THREE.Group;
  keyLight: THREE.PointLight;
  benchLight: THREE.SpotLight;
  teacupA: THREE.Group;
  teacupB: THREE.Group;
  teapot: THREE.Group;
  stonesOnTable: THREE.Group;
  clothBundle: THREE.Group;
  benchStone: THREE.Mesh;
  dust: THREE.Points;
  dustBase: Float32Array;
}

/** The collector's dim museum of a living room. */
export function buildRoom(): RoomSet {
  const group = new THREE.Group();
  const W = 9.6, H = 3.3, D = 7.6;

  const floor = slab(W, 0.24, D, 0.48, [0.3, 0.21, 0.13], 0.2, 31);
  floor.position.y = -0.12;
  group.add(floor);
  const back = slab(W, H, 0.3, 0.48, [0.36, 0.34, 0.32], 0.12, 32);
  back.position.set(0, H / 2, -D / 2);
  const front = slab(W, H, 0.3, 0.48, [0.34, 0.32, 0.3], 0.12, 33);
  front.position.set(0, H / 2, D / 2);
  const left = slab(0.3, H, D, 0.48, [0.35, 0.33, 0.31], 0.12, 34);
  left.position.set(-W / 2, H / 2, 0);
  const right = slab(0.3, H, D, 0.48, [0.35, 0.33, 0.31], 0.12, 35);
  right.position.set(W / 2, H / 2, 0);
  const ceil = slab(W, 0.24, D, 0.6, [0.22, 0.19, 0.16], 0.12, 36);
  ceil.position.y = H + 0.12;
  group.add(back, front, left, right, ceil);
  // Timber beams.
  for (let i = -1; i <= 1; i++) {
    const beam = box(W, 0.2, 0.24, 0x2e2015);
    beam.position.set(0, H - 0.1, i * 2.2);
    group.add(beam);
  }

  // Window with lattice on the left wall, moon-cool.
  const winFrame = box(0.1, 1.5, 1.7, 0x2c2116);
  winFrame.position.set(-W / 2 + 0.16, 1.8, -1.4);
  group.add(winFrame);
  const winPaper = box(0.04, 1.3, 1.5, 0x39445c, { emissive: 0x2a3450, emissiveIntensity: 0.8 });
  winPaper.position.set(-W / 2 + 0.2, 1.8, -1.4);
  group.add(winPaper);
  for (let i = 0; i < 3; i++) {
    const bar = box(0.06, 1.4, 0.05, 0x1f170f);
    bar.position.set(-W / 2 + 0.2, 1.8, -1.4 + (i - 1) * 0.5);
    group.add(bar);
    const barH = box(0.06, 0.05, 1.5, 0x1f170f);
    barH.position.set(-W / 2 + 0.2, 1.8 + (i - 1) * 0.45, -1.4);
    group.add(barH);
  }

  // Voxel ink painting (mountains) on the back wall.
  const painting = buildVoxelGeometry(
    {
      size: [28, 16, 1],
      at(x, y, z) {
        void z;
        const ridge = 6 + Math.sin(x * 0.5) * 2.4 + Math.sin(x * 1.7) * 1.1;
        if (y > ridge + 4) return 0xd8d2c2; // paper
        if (y > ridge) return null;
        if (y > ridge - 2.5) return 0x4a4f58; // far ridge
        if (y > 3) return 0x2e3138;
        return 0x22242a; // near ink
      },
    },
    { voxel: 0.055, anchor: "center" },
  );
  const scroll = new THREE.Mesh(painting, voxelMaterial());
  scroll.position.set(-2.2, 1.9, -D / 2 + 0.18);
  group.add(scroll);

  // Display cabinets along the back wall.
  const cab1 = makeCabinet(1);
  cab1.position.set(0.6, 1.09, -D / 2 + 0.42);
  const cab2 = makeCabinet(2);
  cab2.position.set(2.1, 1.09, -D / 2 + 0.42);
  const cab3 = makeCabinet(3);
  cab3.position.set(3.6, 1.09, -D / 2 + 0.42);
  group.add(cab1, cab2, cab3);

  // Workbench on the right wall.
  const bench = makeWorkbench();
  bench.position.set(W / 2 - 0.65, 0, -1.2);
  bench.rotation.y = -Math.PI / 2;
  group.add(bench);
  const benchStone = makeMeteorite(2.4, 77, 0.02);
  benchStone.position.set(W / 2 - 0.62, 1.0, -1.15);
  group.add(benchStone);

  // Tea table + stools, centre-left, anchored by a dark red rug.
  const rug = box(3.1, 0.025, 2.3, 0x5c2320, { roughness: 1 });
  rug.position.set(-1.15, 0.013, 0.75);
  const rugBorder = box(3.3, 0.02, 2.5, 0x3c1715, { roughness: 1 });
  rugBorder.position.set(-1.15, 0.008, 0.75);
  group.add(rugBorder, rug);
  const table = makeTable(1.7, 0.78, 1.0, 0x5a4028);
  table.position.set(-1.1, 0, 0.6);
  group.add(table);
  const stool1 = makeStool();
  stool1.position.set(-1.1, 0, 1.55);
  const stool2 = makeStool();
  stool2.position.set(-2.2, 0, 0.5);
  group.add(stool1, stool2);

  // Low bookshelf against the left wall + a fourth cabinet near the bench.
  const shelf = box(0.4, 1.1, 1.9, 0x4a3423);
  shelf.position.set(-W / 2 + 0.36, 0.55, 1.6);
  group.add(shelf);
  const bookRng = [0x7a3a2e, 0x2e4a6a, 0x6a5a2e, 0x3e5a3a, 0x5a2e4a];
  for (let i = 0; i < 9; i++) {
    const b = box(0.24, 0.28 + (i % 3) * 0.04, 0.12, bookRng[i % bookRng.length]!);
    b.position.set(-W / 2 + 0.36, 0.72 + Math.floor(i / 5) * 0.42, 0.85 + (i % 5) * 0.33);
    group.add(b);
  }
  const cab4 = makeCabinet(4);
  cab4.position.set(W / 2 - 0.42, 1.09, 1.7);
  cab4.rotation.y = -Math.PI / 2;
  group.add(cab4);

  const teapot = makeTeapot();
  teapot.position.set(-1.35, 0.78, 0.45);
  group.add(teapot);
  const teacupA = makeTeacup();
  teacupA.position.set(-0.85, 0.78, 0.75);
  const teacupB = makeTeacup();
  teacupB.position.set(-1.3, 0.78, 0.85);
  group.add(teacupA, teacupB);

  // The three iron meteorites, set out on the table during the deal.
  const stonesOnTable = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const s = makeMeteorite(2.6, 50 + i * 7, 0.021);
    s.position.set(-0.85 + i * 0.28, 0.83, 0.35);
    s.rotation.y = i * 1.3;
    stonesOnTable.add(s);
  }
  stonesOnTable.visible = false;
  group.add(stonesOnTable);

  const clothBundle = makeClothBundle();
  clothBundle.position.set(-0.95, 0.78, 0.35);
  clothBundle.visible = false;
  group.add(clothBundle);

  // Lighting: one warm key over the tea table, a bench spot, dim ambience.
  const keyLight = new THREE.PointLight(0xffd9a0, 5.5, 12, 2);
  keyLight.position.set(-1.1, 2.6, 0.6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.bias = -0.004;
  group.add(keyLight);
  const shade = box(0.34, 0.14, 0.34, 0x8a3b2e);
  shade.position.set(-1.1, 2.72, 0.6);
  const bulb = box(0.09, 0.09, 0.09, 0xfff0cc, { emissive: 0xffdf9e, emissiveIntensity: 4 });
  bulb.position.set(-1.1, 2.6, 0.6);
  const cord = box(0.015, 0.5, 0.015, 0x1c1c1e);
  cord.position.set(-1.1, 3.0, 0.6);
  group.add(shade, bulb, cord);

  const benchLight = new THREE.SpotLight(0xffe2b0, 26, 6, 0.7, 0.5, 1.6);
  benchLight.position.set(W / 2 - 0.9, 1.9, -1.0);
  benchLight.target.position.set(W / 2 - 0.6, 0.95, -1.2);
  benchLight.castShadow = true;
  benchLight.shadow.bias = -0.004;
  group.add(benchLight, benchLight.target);

  const amb = new THREE.AmbientLight(0x352d24, 1.4);
  group.add(amb);
  const cabGlow = new THREE.PointLight(0xffd9a0, 5, 5, 2);
  cabGlow.position.set(2.1, 1.6, -D / 2 + 0.9);
  group.add(cabGlow);
  // Moonlight through the lattice window: a cool rim from the left wall.
  const moon = new THREE.DirectionalLight(0x6d80a8, 1.0);
  moon.position.set(-W / 2 + 0.3, 2.1, -1.4);
  moon.target.position.set(1.5, 0.8, 0.8);
  group.add(moon, moon.target);

  // Dust motes in the key light.
  const N = 90;
  const dustBase = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    dustBase[i * 3] = -1.1 + (hash3(i, 1, 7) - 0.5) * 1.6;
    dustBase[i * 3 + 1] = 0.6 + hash3(i, 2, 7) * 1.9;
    dustBase[i * 3 + 2] = 0.6 + (hash3(i, 3, 7) - 0.5) * 1.6;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustBase.slice(), 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    color: 0xffe8c0, size: 0.014, transparent: true, opacity: 0.5, sizeAttenuation: true,
    depthWrite: false,
  }));
  group.add(dust);

  return { group, keyLight, benchLight, teacupA, teacupB, teapot, stonesOnTable, clothBundle, benchStone, dust, dustBase };
}

export interface WorkshopSet {
  group: THREE.Group;
  cnc: ReturnType<typeof makeCnc>;
  coreTray: THREE.Group;
  sparks: THREE.Points;
  sparkSeed: Float32Array;
  workLight: THREE.SpotLight;
  cutGlow: THREE.Mesh;
}

/** The empty model-shop with one CNC machine, late at night. */
export function buildWorkshop(): WorkshopSet {
  const group = new THREE.Group();
  const W = 15, H = 4.6, D = 11;

  const floor = slab(W, 0.24, D, 0.6, [0.2, 0.21, 0.22], 0.14, 41);
  floor.position.y = -0.12;
  group.add(floor);
  const back = slab(W, H, 0.3, 0.6, [0.16, 0.17, 0.19], 0.14, 42);
  back.position.set(0, H / 2, -D / 2);
  const left = slab(0.3, H, D, 0.6, [0.15, 0.16, 0.18], 0.14, 43);
  left.position.set(-W / 2, H / 2, 0);
  const right = slab(0.3, H, D, 0.6, [0.15, 0.16, 0.18], 0.14, 44);
  right.position.set(W / 2, H / 2, 0);
  group.add(back, left, right);

  const cnc = makeCnc();
  cnc.group.position.set(0, 0, -1);
  group.add(cnc.group);

  const coreTray = makeCoreTray();
  coreTray.position.set(-1.3, 1.1, -0.55);
  coreTray.visible = false;
  group.add(coreTray);

  // Shelving silhouettes in the dark.
  for (let i = 0; i < 3; i++) {
    const shelf = box(0.5, 2.2, 2.6, 0x23282c);
    shelf.position.set(-W / 2 + 0.5, 1.1, -3 + i * 3);
    group.add(shelf);
  }
  const crates: [number, number, number, number][] = [[3.4, 0.4, 1.8, 0.8], [4.2, 0.3, 1.2, 0.6], [3.7, 1.1, 1.6, 0.5]];
  for (const [x, y, z, s] of crates) {
    const c = box(s, s * 0.8, s, 0x3a3325);
    c.position.set(x, y, z);
    c.rotation.y = x;
    group.add(c);
  }

  const workLight = new THREE.SpotLight(0xdfe8ff, 45, 14, 0.62, 0.45, 1.7);
  workLight.position.set(0.4, H - 0.4, 0.4);
  workLight.target.position.set(0.1, 1.1, -1);
  workLight.castShadow = true;
  workLight.shadow.bias = -0.004;
  group.add(workLight, workLight.target);
  const lampShade = box(0.5, 0.16, 0.5, 0x2c3136);
  lampShade.position.set(0.4, H - 0.35, 0.4);
  group.add(lampShade);
  const amb = new THREE.AmbientLight(0x232a38, 0.95);
  group.add(amb);

  // Sparks: a deterministic fountain driven from absolute time.
  const N = 120;
  const sparkSeed = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) {
    sparkSeed[i * 4] = hash3(i, 1, 51);      // phase
    sparkSeed[i * 4 + 1] = hash3(i, 2, 51);  // angle
    sparkSeed[i * 4 + 2] = hash3(i, 3, 51);  // speed
    sparkSeed[i * 4 + 3] = hash3(i, 4, 51);  // life offset
  }
  const cutGlow = box(0.09, 0.07, 0.09, 0xffd9a0, { emissive: 0xffb050, emissiveIntensity: 4 });
  cutGlow.position.copy(cnc.sparkOrigin).add(cnc.group.position);
  cutGlow.visible = false;
  group.add(cutGlow);
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({
    color: 0xffc060, size: 0.05, transparent: true, opacity: 0.95,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  sparks.position.copy(cnc.sparkOrigin).add(cnc.group.position);
  group.add(sparks);

  return { group, cnc, coreTray, sparks, sparkSeed, workLight, cutGlow };
}

export interface BasementSet {
  group: THREE.Group;
  tray: THREE.Group;
  rounds: THREE.Group[];
  pliers: THREE.Group;
  glue: THREE.Group;
  bundle: ReturnType<typeof makeBundle>;
  bulbLight: THREE.PointLight;
  muzzleLight: THREE.PointLight;
  grit: THREE.Group;
  smoke: THREE.Points;
  smokeSeed: Float32Array;
}

/** The hidden concrete cellar where the rounds are built and tested. */
export function buildBasement(): BasementSet {
  const group = new THREE.Group();
  const W = 5.6, H = 2.7, D = 4.6;

  const floor = slab(W, 0.24, D, 0.4, [0.2, 0.2, 0.22], 0.1, 61);
  floor.position.y = -0.12;
  const back = slab(W, H, 0.3, 0.4, [0.22, 0.225, 0.245], 0.12, 62);
  back.position.set(0, H / 2, -D / 2);
  const front = slab(W, H, 0.3, 0.4, [0.2, 0.205, 0.225], 0.12, 63);
  front.position.set(0, H / 2, D / 2);
  const left = slab(0.3, H, D, 0.4, [0.21, 0.215, 0.235], 0.12, 64);
  left.position.set(-W / 2, H / 2, 0);
  const right = slab(0.3, H, D, 0.4, [0.21, 0.215, 0.235], 0.12, 65);
  right.position.set(W / 2, H / 2, 0);
  const ceil = slab(W, 0.2, D, 0.4, [0.16, 0.16, 0.175], 0.1, 66);
  ceil.position.y = H + 0.1;
  group.add(floor, back, front, left, right, ceil);

  const table = makeTable(1.8, 0.82, 0.9, 0x4c4438);
  table.position.set(0.1, 0, 0.4);
  group.add(table);

  const tray = makeCartridgeTray();
  tray.position.set(0.1, 0.845, 0.4);
  group.add(tray);
  const rounds = tray.userData.rounds as THREE.Group[];

  const pliers = makePliers();
  pliers.position.set(0.75, 0.85, 0.25);
  pliers.rotation.y = 0.9;
  group.add(pliers);
  const glue = makeGlue();
  glue.position.set(0.62, 0.82, 0.62);
  group.add(glue);

  // Target bundle hanging on the back wall corner.
  const bundle = makeBundle();
  bundle.group.position.set(-1.7, 1.35, -D / 2 + 0.35);
  group.add(bundle.group);

  const bulb = makeHangingBulb(0.6);
  bulb.group.position.set(0.1, H, 0.4);
  group.add(bulb.group);
  const bulbLight = new THREE.PointLight(0xffd9a8, 4.5, 8, 2);
  bulbLight.position.set(0.1, H - 0.78, 0.4);
  bulbLight.castShadow = true;
  bulbLight.shadow.bias = -0.005;
  group.add(bulbLight);
  const amb = new THREE.AmbientLight(0x1e2026, 0.7);
  group.add(amb);

  const muzzleLight = new THREE.PointLight(0xffc060, 0, 7, 2);
  muzzleLight.position.set(-0.4, 1.5, 0.8);
  group.add(muzzleLight);

  const grit = new THREE.Group();
  grit.visible = false;
  group.add(grit);

  // Muzzle smoke drifting after the test shots.
  const N = 40;
  const smokeSeed = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) {
    smokeSeed[i * 4] = hash3(i, 1, 71);
    smokeSeed[i * 4 + 1] = hash3(i, 2, 71);
    smokeSeed[i * 4 + 2] = hash3(i, 3, 71);
    smokeSeed[i * 4 + 3] = hash3(i, 4, 71);
  }
  const smokeGeo = new THREE.BufferGeometry();
  smokeGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  const smoke = new THREE.Points(smokeGeo, new THREE.PointsMaterial({
    color: 0xbfc3c9, size: 0.09, transparent: true, opacity: 0.0, depthWrite: false,
  }));
  smoke.position.set(-1.3, 1.45, -1.5);
  group.add(smoke);

  return { group, tray, rounds, pliers, glue, bundle, bulbLight, muzzleLight, grit, smoke, smokeSeed };
}

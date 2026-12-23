import * as THREE from "three";
import { box } from "./common";
import {
  brickTexture,
  calligraphyTexture,
  concreteTexture,
  craterTexture,
  redDoorTexture,
  widmanstattenTexture,
  woodTexture,
  labelTexture,
} from "../textures";
import { buildMagnifier, buildTeacup, buildTeapot, makeMeteoriteMesh } from "../models";
import { VoxelParticles } from "../particles";
import { hash1 } from "../util";

export interface HouseSets {
  extRoot: THREE.Group;
  intRoot: THREE.Group;
  leftDoorPivot: THREE.Group;
  rightDoorPivot: THREE.Group;
  doorWarmLight: THREE.PointLight;
  safeDoorPivot: THREE.Group;
  safeLight: THREE.PointLight;
  safeStone: THREE.Mesh;
  cabDoorPivot: THREE.Group;
  cupA: THREE.Group;
  cupB: THREE.Group;
  magnifier: THREE.Group;
  walnut: THREE.Mesh;
  apple: THREE.Mesh;
  threeStones: THREE.Group;
  handStone: THREE.Mesh; // collector's palm stone for Antarctic story
  handStone2: THREE.Mesh; // iron meteorite for pitch
  widenSlice: THREE.Mesh;
  steam: VoxelParticles;
  dust: VoxelParticles;
  pendulum: THREE.Group;
  tableTopY: number;
  workbenchCenter: THREE.Vector3;
  scopeCamTarget: THREE.Vector3; // microscope specimen world position
  microBody: THREE.Group;
}

function meteorPalette(seed: number): { pal: number[]; metal: number } {
  const kind = seed % 4;
  if (kind === 0) return { pal: [0x2f3237, 0x3e424a, 0x585e68, 0x26282c], metal: 0.45 };
  if (kind === 1) return { pal: [0x4f3d30, 0x664d3b, 0x3d3027, 0x7a5c44], metal: 0.08 };
  if (kind === 2) return { pal: [0x3e4246, 0x4e5359, 0x62686f, 0x8b9094], metal: 0.2 };
  return { pal: [0x5a473a, 0x6e5746, 0x47474a, 0x8d8272], metal: 0.12 };
}

function buildCabinet(width: number, height: number, depth: number, seedBase: number): { group: THREE.Group; doorPivot: THREE.Group; light: THREE.PointLight } {
  const g = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3c2519, roughness: 0.72 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xcfe6f2, transparent: true, opacity: 0.11, roughness: 0.08, metalness: 0.2, depthWrite: false });
  const shelfMat = new THREE.MeshStandardMaterial({ color: 0xd6e6ee, transparent: true, opacity: 0.2, roughness: 0.12, depthWrite: false });

  box(g, width, 0.09, depth, woodMat, 0, 0.045, 0);
  box(g, width, 0.11, depth, woodMat, 0, height - 0.055, 0);
  box(g, width - 0.08, height - 0.2, 0.03, new THREE.MeshStandardMaterial({ color: 0x2d1e16, roughness: 0.85 }), 0, height / 2, -depth / 2 + 0.03);
  for (const sx of [-1, 1]) {
    box(g, 0.07, height - 0.2, 0.07, woodMat, sx * (width / 2 - 0.035), height / 2, depth / 2 - 0.035);
    box(g, 0.07, height - 0.2, 0.07, woodMat, sx * (width / 2 - 0.035), height / 2, -depth / 2 + 0.035);
    box(g, 0.03, height - 0.2, depth - 0.08, glassMat, sx * (width / 2 - 0.03), height / 2, 0);
  }
  const shelfY = [0.48, 1.02, 1.55];
  const woodPed = new THREE.MeshStandardMaterial({ color: 0x201610, roughness: 0.8 });
  shelfY.forEach((sy, si) => {
    box(g, width - 0.12, 0.025, depth - 0.1, shelfMat, 0, sy, 0);
    const count = 4 + ((si + seedBase) % 3);
    for (let i = 0; i < count; i++) {
      const seed = seedBase * 31 + si * 7 + i * 3;
      const u = (i + 0.5) / count - 0.5;
      const x = u * (width - 0.32);
      const z = ((hash1(seed) - 0.5) * (depth - 0.3));
      box(g, 0.2, 0.05, 0.2, woodPed, x, sy + 0.038, z);
      const { pal, metal } = meteorPalette(seed);
      const m = makeMeteoriteMesh(3, seed, 0.017 + (seed % 3) * 0.004, pal, metal);
      m.position.set(x, sy + 0.1, z);
      m.rotation.set(hash1(seed + 1) * 3, hash1(seed + 2) * 6, hash1(seed + 3) * 3);
      g.add(m);
    }
  });
  // Warm LED light strip inside cabinet top
  box(g, width - 0.24, 0.02, 0.06, new THREE.MeshBasicMaterial({ color: 0xffd59a }), 0, height - 0.13, depth / 2 - 0.12);
  const light = new THREE.PointLight(0xffc074, 2.6, 3.4, 1.7);
  light.position.set(0, height - 0.24, 0.1);
  g.add(light);

  // Glass door on front with hinge at right edge
  const doorPivot = new THREE.Group();
  doorPivot.position.set(width / 2 - 0.04, 0, depth / 2);
  const dGlass = box(doorPivot, width - 0.14, height - 0.24, 0.015, glassMat, -(width - 0.14) / 2, height / 2, 0);
  dGlass.castShadow = false;
  box(doorPivot, width - 0.12, 0.04, 0.03, woodMat, -(width - 0.12) / 2, height - 0.13, 0);
  box(doorPivot, width - 0.12, 0.04, 0.03, woodMat, -(width - 0.12) / 2, 0.13, 0);
  box(doorPivot, 0.03, height - 0.24, 0.03, woodMat, -0.02, height / 2, 0);
  g.add(doorPivot);

  return { group: g, doorPivot, light };
}

export function buildHouseSets(scene: THREE.Scene): HouseSets {
  // ---------------- EXTERIOR HUTONG ----------------
  const extRoot = new THREE.Group();
  extRoot.name = "hutongExt";
  scene.add(extRoot);

  const brickTex = brickTexture();
  brickTex.wrapS = brickTex.wrapT = THREE.RepeatWrapping;
  brickTex.repeat.set(10, 3);
  const brickMat = new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.92 });

  const groundTex = concreteTexture();
  groundTex.wrapS = groundTex.wrapT = THREE.RepeatWrapping;
  groundTex.repeat.set(4, 18);
  box(extRoot, 8, 0.1, 36, new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.95 }), 0, -0.05, -4);

  // Alley walls left & right
  box(extRoot, 0.45, 3.8, 34, brickMat, -3.2, 1.9, -4);
  box(extRoot, 0.45, 3.8, 34, brickMat, 3.2, 1.9, -4);
  // Grey tile eaves overhanging
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      box(extRoot, 0.85 - k * 0.18, 0.12, 34.2, 0x383d45, sx * (3.0 - k * 0.18), 3.85 + k * 0.12, -4, { roughness: 0.7 });
    }
  }
  // Background rooftops & courtyard walls
  for (let i = 0; i < 7; i++) {
    const z = -18 + i * 4.4;
    box(extRoot, 3.5, 1.4 + (i % 2) * 0.4, 3.8, 0x2f3339, -5.2, 3.6, z);
    box(extRoot, 3.5, 1.3 + ((i + 1) % 2) * 0.4, 3.8, 0x333840, 5.2, 3.5, z);
  }
  // Far end courtyard screen wall
  box(extRoot, 7, 3.8, 0.5, brickMat, 0, 1.9, -21);

  // Red gate on right wall facing -X into alley (at z = -2.5)
  const gate = new THREE.Group();
  gate.position.set(2.95, 0, -2.5);
  gate.rotation.y = -Math.PI / 2; // gate +Z now faces -X into alley? Check: R_y(-pi/2)*(0,0,1) = (-1,0,0) -> -X. Yes!
  extRoot.add(gate);
  // Gate surround brick pilasters & lintel (in gate local coords, +Z out toward alley)
  const darkBrick = new THREE.MeshStandardMaterial({ map: brickTexture(), roughness: 0.92 });
  box(gate, 0.42, 3.2, 0.5, darkBrick, -1.45, 1.6, 0);
  box(gate, 0.42, 3.2, 0.5, darkBrick, 1.45, 1.6, 0);
  box(gate, 3.32, 0.45, 0.55, darkBrick, 0, 3.05, 0);
  for (let k = 0; k < 4; k++) {
    box(gate, 3.7 - k * 0.35, 0.12, 1.0 - k * 0.16, 0x353a42, 0, 3.35 + k * 0.12, 0.05 + k * 0.05);
  }
  box(gate, 2.9, 0.12, 0.65, new THREE.MeshStandardMaterial({ color: 0x7a7d80, roughness: 0.9 }), 0, 0.06, 0.12); // threshold
  // Recess interior behind door so light can spill out
  box(gate, 2.5, 3.0, 0.2, new THREE.MeshBasicMaterial({ color: 0x7a421e }), 0, 1.5, -0.42);
  const doorTex = redDoorTexture();
  const doorMat = new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.72 });
  const leftDoorPivot = new THREE.Group();
  leftDoorPivot.position.set(-1.2, 0.12, -0.1);
  box(leftDoorPivot, 1.18, 2.7, 0.09, doorMat, 0.59, 1.35, 0);
  const knocker = new THREE.MeshStandardMaterial({ color: 0xc79d45, roughness: 0.35, metalness: 0.75 });
  box(leftDoorPivot, 0.12, 0.12, 0.06, knocker, 0.95, 1.45, 0.07);
  gate.add(leftDoorPivot);
  const rightDoorPivot = new THREE.Group();
  rightDoorPivot.position.set(1.2, 0.12, -0.1);
  box(rightDoorPivot, 1.18, 2.7, 0.09, doorMat, -0.59, 1.35, 0);
  box(rightDoorPivot, 0.12, 0.12, 0.06, knocker, -0.95, 1.45, 0.07);
  gate.add(rightDoorPivot);

  // Red lanterns flanking the gate (voxel blocky lanterns)
  for (const sx of [-1.85, 1.85]) {
    const lg = new THREE.Group();
    lg.position.set(sx, 2.55, 0.35);
    box(lg, 0.03, 0.35, 0.03, 0x2b211b, 0, 0.3, 0);
    box(lg, 0.32, 0.08, 0.32, 0xc99b3c, 0, 0.12, 0);
    box(lg, 0.46, 0.42, 0.46, new THREE.MeshStandardMaterial({ color: 0xd83428, emissive: 0xb32218, emissiveIntensity: 0.85, roughness: 0.6 }), 0, -0.12, 0);
    box(lg, 0.36, 0.08, 0.36, 0xc99b3c, 0, -0.36, 0);
    box(lg, 0.05, 0.24, 0.05, 0xc93628, 0, -0.5, 0);
    gate.add(lg);
  }

  // Bicycle leaning on left wall (blocky frame & voxel ring wheels)
  const bike = new THREE.Group();
  bike.position.set(-2.75, 0.05, -5.5);
  bike.rotation.z = 0.14;
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x24332d, roughness: 0.5, metalness: 0.4 });
  const wheelGeom = new THREE.BufferGeometry();
  void wheelGeom;
  for (const wz of [-0.62, 0.62]) {
    // blocky square-octagonal wheel from 8 small boxes in a ring
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      const segm = box(bike, 0.05, 0.12, 0.14, 0x1d2024, 0, 0.38 + Math.sin(a) * 0.36, wz + Math.cos(a) * 0.36);
      segm.rotation.x = -a;
    }
  }
  box(bike, 0.05, 0.05, 1.2, frameMat, 0, 0.42, 0);
  box(bike, 0.05, 0.5, 0.05, frameMat, 0, 0.65, 0.52).rotation.x = 0.25;
  box(bike, 0.05, 0.52, 0.05, frameMat, 0, 0.68, -0.5).rotation.x = -0.2;
  box(bike, 0.32, 0.06, 0.08, 0x1d2024, 0, 0.95, 0.56);
  box(bike, 0.18, 0.06, 0.26, 0x3a2b22, 0, 0.98, -0.38);
  extRoot.add(bike);

  // Overhead utility wires
  for (const wz of [-6, -11]) {
    box(extRoot, 6.8, 0.018, 0.018, 0x1a1c20, 0, 4.15, wz).rotation.z = 0.04;
  }

  const extHemi = new THREE.HemisphereLight(0x7d9cc8, 0x3d352d, 1.0);
  extRoot.add(extHemi);
  const extSun = new THREE.DirectionalLight(0xaec5e8, 1.4);
  extSun.position.set(-8, 12, 8);
  extSun.castShadow = true;
  extSun.shadow.mapSize.set(1024, 1024);
  extSun.shadow.camera.left = -8;
  extSun.shadow.camera.right = 8;
  extSun.shadow.camera.top = 8;
  extSun.shadow.camera.bottom = -8;
  extRoot.add(extSun);
  const doorWarmLight = new THREE.PointLight(0xff9d45, 0.5, 7, 1.6);
  doorWarmLight.position.set(2.4, 1.6, -2.5);
  extRoot.add(doorWarmLight);

  // ---------------- INTERIOR COURTYARD HOUSE ----------------
  const intRoot = new THREE.Group();
  intRoot.name = "houseInt";
  scene.add(intRoot);

  const wTex = woodTexture();
  wTex.wrapS = wTex.wrapT = THREE.RepeatWrapping;
  wTex.repeat.set(6, 6);
  box(intRoot, 10.4, 0.12, 9.4, new THREE.MeshStandardMaterial({ map: wTex, roughness: 0.8 }), 0, -0.06, 0);

  const plaster = new THREE.MeshStandardMaterial({ color: 0x4b4640, roughness: 0.95 });
  // North wall (z = -4.5), South wall (z = +4.5), East (x = +5), West (x = -5)
  box(intRoot, 10.4, 4.3, 0.25, plaster, 0, 2.15, -4.6);
  box(intRoot, 10.4, 4.3, 0.25, plaster, 0, 2.15, 4.6);
  box(intRoot, 0.25, 4.3, 9.2, plaster, -5.1, 2.15, 0);
  box(intRoot, 0.25, 4.3, 9.2, plaster, 5.1, 2.15, 0);
  box(intRoot, 10.4, 0.16, 9.4, 0x2b2622, 0, 4.32, 0); // ceiling
  // Dark dado skirting along walls
  box(intRoot, 10.2, 0.16, 0.06, 0x2f2017, 0, 0.08, -4.45);
  // South wall doorway dark opening with warm grey courtyard glimpse
  box(intRoot, 1.5, 2.5, 0.04, new THREE.MeshBasicMaterial({ color: 0x394654 }), 0, 1.25, 4.46);
  box(intRoot, 1.75, 0.12, 0.12, 0x3b2318, 0, 2.55, 4.42);

  // Timber columns & beams
  for (const x of [-4.35, 4.35]) {
    for (const z of [-3.9, 3.9]) box(intRoot, 0.34, 4.3, 0.34, 0x4a241b, x, 2.15, z);
  }
  for (const z of [-4.2, 0, 4.2]) box(intRoot, 10.2, 0.3, 0.32, 0x3a2117, 0, 4.05, z);
  box(intRoot, 0.3, 0.28, 9.2, 0x3a2117, -4.35, 3.85, 0);
  box(intRoot, 0.3, 0.28, 9.2, 0x3a2117, 4.35, 3.85, 0);

  // Lattice windows on west & east walls with cool daylight
  const paperGlow = new THREE.MeshBasicMaterial({ color: 0x9cb4cc });
  for (const sx of [-1, 1]) {
    for (const wz of [-0.4, 2.2]) {
      const win = new THREE.Group();
      win.position.set(sx * 4.96, 2.35, wz);
      win.rotation.y = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
      box(win, 1.9, 1.5, 0.05, paperGlow, 0, 0, 0);
      box(win, 2.04, 0.08, 0.1, 0x3d2619, 0, 0.77, 0.02);
      box(win, 2.04, 0.08, 0.1, 0x3d2619, 0, -0.77, 0.02);
      box(win, 0.08, 1.6, 0.1, 0x3d2619, -1.0, 0, 0.02);
      box(win, 0.08, 1.6, 0.1, 0x3d2619, 1.0, 0, 0.02);
      for (let gx = -0.8; gx <= 0.81; gx += 0.2) box(win, 0.03, 1.5, 0.07, 0x3d2619, gx, 0, 0.03);
      for (let gy = -0.6; gy <= 0.61; gy += 0.3) box(win, 1.9, 0.03, 0.07, 0x3d2619, 0, gy, 0.03);
      intRoot.add(win);
    }
  }
  // Soft volumetric-looking light shafts from west windows
  const shaftTex = makeShaftTexture();
  for (const wz of [-0.4, 2.2]) {
    const sm = new THREE.MeshBasicMaterial({ map: shaftTex, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const shaft = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 2.2), sm);
    shaft.position.set(-2.8, 1.55, wz + 0.2);
    shaft.rotation.z = -0.48;
    shaft.rotation.y = 0.25;
    intRoot.add(shaft);
  }

  // Six display cabinets along three walls
  const cabinets: Array<{ x: number; z: number; ry: number; seed: number }> = [
    { x: -3.45, z: -4.15, ry: 0, seed: 2 },
    { x: 2.95, z: -4.15, ry: 0, seed: 5 },
    { x: -4.62, z: -2.25, ry: Math.PI / 2, seed: 8 },
    { x: -4.62, z: 3.65, ry: Math.PI / 2, seed: 11 },
    { x: 4.62, z: -2.1, ry: -Math.PI / 2, seed: 14 },
    { x: 4.62, z: 2.4, ry: -Math.PI / 2, seed: 17 },
  ];
  let cabDoorPivot: THREE.Group = new THREE.Group();
  cabinets.forEach((c, i) => {
    const built = buildCabinet(2.1, 2.15, 0.64, c.seed);
    built.group.position.set(c.x, 0, c.z);
    built.group.rotation.y = c.ry;
    intRoot.add(built.group);
    if (i === 1) cabDoorPivot = built.doorPivot;
  });

  // Calligraphy scroll between north cabinets
  const scroll = box(intRoot, 0.62, 1.55, 0.02, new THREE.MeshStandardMaterial({ map: calligraphyTexture(), roughness: 0.9 }), -0.2, 2.45, -4.44);
  scroll.castShadow = false;
  box(intRoot, 0.7, 0.04, 0.04, 0x2b1b12, -0.2, 3.25, -4.43);
  box(intRoot, 0.7, 0.04, 0.04, 0x2b1b12, -0.2, 1.66, -4.43);

  // Old pendulum wall clock on east wall
  const clock = new THREE.Group();
  clock.position.set(4.95, 2.55, 0.4);
  clock.rotation.y = -Math.PI / 2;
  box(clock, 0.42, 0.85, 0.16, 0x3d2618, 0, 0, 0);
  box(clock, 0.34, 0.34, 0.02, new THREE.MeshBasicMaterial({ color: 0xe4d9bf }), 0, 0.2, 0.09);
  box(clock, 0.02, 0.12, 0.02, 0x1b1714, 0, 0.23, 0.105);
  box(clock, 0.09, 0.02, 0.02, 0x1b1714, 0.03, 0.2, 0.105);
  const pendulum = new THREE.Group();
  pendulum.position.set(0, 0, 0.09);
  box(pendulum, 0.02, 0.38, 0.02, 0xb99243, 0, -0.2, 0);
  box(pendulum, 0.09, 0.09, 0.03, 0xc8a44e, 0, -0.4, 0);
  clock.add(pendulum);
  intRoot.add(clock);

  // Central rug
  box(intRoot, 3.8, 0.018, 2.8, 0x592923, 0.2, 0.01, -0.9, { shadow: false });
  box(intRoot, 3.5, 0.02, 2.5, 0x6d332b, 0.2, 0.012, -0.9, { shadow: false });

  // Heavy workbench
  const tableTopY = 0.8;
  const workbenchCenter = new THREE.Vector3(0.2, tableTopY, -1.35);
  const benchMat = new THREE.MeshStandardMaterial({ map: woodTexture(), color: 0xb08d70, roughness: 0.62 });
  box(intRoot, 2.5, 0.08, 1.1, benchMat, 0.2, tableTopY - 0.04, -1.35);
  for (const lx of [-0.95, 1.35]) {
    for (const lz of [-1.82, -0.88]) box(intRoot, 0.1, tableTopY - 0.08, 0.1, 0x332016, lx, (tableTopY - 0.08) / 2, lz);
  }
  box(intRoot, 2.3, 0.12, 0.05, 0x332016, 0.2, tableTopY - 0.14, -1.82);

  // Workbench props
  const cupA = buildTeacup();
  cupA.scale.setScalar(0.05625);
  cupA.position.set(0.55, tableTopY + 0.052, -0.98);
  intRoot.add(cupA);
  const cupB = buildTeacup();
  cupB.scale.setScalar(0.05625);
  cupB.position.set(-0.15, tableTopY + 0.052, -1.75);
  intRoot.add(cupB);
  const teapot = buildTeapot();
  teapot.scale.setScalar(0.05625);
  teapot.position.set(0.2, tableTopY + 0.062, -1.5);
  intRoot.add(teapot);

  // Handheld stone for Antarctic story (palm-sized)
  const hs1 = meteorPalette(1);
  const handStone = makeMeteoriteMesh(4, 19, 0.014, hs1.pal, hs1.metal);
  intRoot.add(handStone);
  // Iron meteorite for pitch
  const hs2 = meteorPalette(0);
  const handStone2 = makeMeteoriteMesh(4, 27, 0.015, hs2.pal, 0.5);
  intRoot.add(handStone2);

  // Walnut / apple / three stones on table
  const walnut = makeMeteoriteMesh(4, 41, 0.012, meteorPalette(0).pal, 0.5);
  walnut.position.set(0.25, tableTopY + 0.045, -1.18);
  intRoot.add(walnut);
  const apple = makeMeteoriteMesh(5, 42, 0.014, meteorPalette(0).pal, 0.5);
  apple.position.set(0.22, tableTopY + 0.07, -1.2);
  intRoot.add(apple);
  const threeStones = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const m = makeMeteoriteMesh(5, 50 + i, 0.0135, meteorPalette(0).pal, 0.5);
    m.position.set((i - 1) * 0.17, 0.06, 0);
    m.rotation.set(0.2 * i, i * 1.3, 0);
    threeStones.add(m);
  }
  threeStones.position.set(0.2, tableTopY, -1.2);
  intRoot.add(threeStones);

  // Etched Widmanstätten slice with real cross-hatch texture on top face
  const widenTex = widmanstattenTexture();
  const crust = new THREE.MeshStandardMaterial({ color: 0x2f3238, roughness: 0.6, metalness: 0.35 });
  const widenMat = new THREE.MeshStandardMaterial({ map: widenTex, roughness: 0.3, metalness: 0.55 });
  const widenSlice = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.034, 0.14), [crust, crust, widenMat, crust, crust, crust]);
  widenSlice.position.set(0.2, tableTopY + 0.017, -1.04);
  widenSlice.rotation.y = 0.22;
  widenSlice.castShadow = true;
  intRoot.add(widenSlice);

  // Safe embedded in north wall between cabinets
  const safeGroup = new THREE.Group();
  safeGroup.position.set(-1.85, 1.35, -4.4);
  intRoot.add(safeGroup);
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x3a4048, roughness: 0.45, metalness: 0.6 });
  box(safeGroup, 0.84, 0.84, 0.5, steelMat, 0, 0, -0.05);
  box(safeGroup, 0.72, 0.72, 0.02, new THREE.MeshStandardMaterial({ color: 0x4c1622, roughness: 0.9 }), 0, 0, 0.18); // velvet back
  box(safeGroup, 0.68, 0.03, 0.42, new THREE.MeshStandardMaterial({ color: 0x3d111b, roughness: 0.9 }), 0, -0.24, -0.02); // velvet shelf
  // Velvet pad & tiny Martian stone inside
  box(safeGroup, 0.18, 0.04, 0.18, 0x5e1d2a, 0, -0.21, 0.05);
  const safeStone = makeMeteoriteMesh(3, 99, 0.011, [0x844632, 0x9c5a3f, 0x5f3224], 0.1);
  safeStone.position.set(0, -0.17, 0.05);
  safeGroup.add(safeStone);
  // Safe door with hinge on left
  const safeDoorPivot = new THREE.Group();
  safeDoorPivot.position.set(-0.41, 0, 0.22);
  box(safeDoorPivot, 0.82, 0.82, 0.09, steelMat, 0.41, 0, 0.04);
  box(safeDoorPivot, 0.12, 0.12, 0.03, 0x1f242a, 0.62, 0.14, 0.1);
  // Handle wheel block
  box(safeDoorPivot, 0.24, 0.05, 0.05, 0xb5bec8, 0.42, 0, 0.11);
  box(safeDoorPivot, 0.05, 0.24, 0.05, 0xb5bec8, 0.42, 0, 0.11);
  safeGroup.add(safeDoorPivot);
  const safeLight = new THREE.PointLight(0xffd8a0, 0.0, 1.6, 1.8);
  safeLight.position.set(0, 0.28, 0.12);
  safeGroup.add(safeLight);

  // Microscope on workbench left side + specimen slab with crater texture
  const micro = new THREE.Group();
  micro.position.set(-0.72, tableTopY, -1.52);
  micro.rotation.y = 0.35;
  const microBody = new THREE.Group();
  micro.add(microBody);
  const mBlack = new THREE.MeshStandardMaterial({ color: 0x1d2228, roughness: 0.35, metalness: 0.6 });
  box(microBody, 0.24, 0.035, 0.3, mBlack, 0, 0.018, 0);
  box(microBody, 0.05, 0.26, 0.06, mBlack, 0, 0.15, -0.11);
  box(microBody, 0.2, 0.02, 0.2, new THREE.MeshStandardMaterial({ color: 0x3c444e, roughness: 0.4, metalness: 0.5 }), 0, 0.15, 0.0);
  const mTube = box(microBody, 0.06, 0.28, 0.06, mBlack, 0, 0.31, -0.04);
  mTube.rotation.x = -0.32;
  box(microBody, 0.035, 0.07, 0.035, 0x6e7a86, 0, 0.44, -0.005); // eyepiece
  box(microBody, 0.05, 0.06, 0.05, 0x8d98a4, 0, 0.2, 0.03); // objective
  // Specimen stage slab with crater texture (kept outside microBody for optical POV)
  const craterSlab = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.012, 0.12),
    new THREE.MeshStandardMaterial({ map: craterTexture(), roughness: 0.85 }),
  );
  craterSlab.position.set(0, 0.166, 0.0);
  micro.add(craterSlab);
  intRoot.add(micro);
  micro.updateMatrixWorld(true);
  const scopeCamTarget = new THREE.Vector3();
  craterSlab.getWorldPosition(scopeCamTarget);

  // Traditional desk lamp with warm shade
  const lamp = new THREE.Group();
  lamp.position.set(0.88, tableTopY, -1.84);
  box(lamp, 0.2, 0.03, 0.2, 0x2d4738, 0, 0.015, 0);
  box(lamp, 0.025, 0.26, 0.025, 0xb08c46, 0.03, 0.14, 0).rotation.z = -0.2;
  box(lamp, 0.2, 0.08, 0.17, 0x335b45, 0.08, 0.28, 0.04).rotation.z = -0.35;
  box(lamp, 0.13, 0.02, 0.11, new THREE.MeshBasicMaterial({ color: 0xffe2b0 }), 0.09, 0.245, 0.04);
  intRoot.add(lamp);

  const magnifier = buildMagnifier();

  // Lights
  const hemi = new THREE.HemisphereLight(0x6f8094, 0x2a2018, 0.52);
  intRoot.add(hemi);
  const winDir = new THREE.DirectionalLight(0x9dbbe0, 1.1);
  winDir.position.set(-7, 5.5, -0.5);
  winDir.target.position.set(1.5, 0.5, -1.5);
  winDir.castShadow = true;
  winDir.shadow.mapSize.set(1024, 1024);
  winDir.shadow.camera.left = -6;
  winDir.shadow.camera.right = 6;
  winDir.shadow.camera.top = 6;
  winDir.shadow.camera.bottom = -6;
  winDir.shadow.camera.near = 0.5;
  winDir.shadow.camera.far = 20;
  winDir.shadow.bias = -0.0005;
  intRoot.add(winDir, winDir.target);

  const deskSpot = new THREE.SpotLight(0xffca7d, 16, 8, 0.68, 0.65, 1.6);
  deskSpot.position.set(0.85, tableTopY + 0.3, -1.74);
  deskSpot.target.position.set(0.22, tableTopY, -1.25);
  deskSpot.castShadow = true;
  deskSpot.shadow.mapSize.set(1024, 1024);
  deskSpot.shadow.bias = -0.0004;
  intRoot.add(deskSpot, deskSpot.target);

  const warmFill = new THREE.PointLight(0xffcf9a, 4.2, 12, 1.7);
  warmFill.position.set(0.8, 3.1, 0.8);
  intRoot.add(warmFill);
  const faceFill = new THREE.PointLight(0xffe2c4, 5.2, 9, 1.6);
  faceFill.position.set(1.4, 2.25, 1.25);
  intRoot.add(faceFill);
  const doorFill = new THREE.PointLight(0x8ea8c8, 1.6, 8, 1.6);
  doorFill.position.set(0, 2.2, 3.8);
  intRoot.add(doorFill);

  // Label on microscope / cabinet
  const smallSign = box(intRoot, 0.36, 0.12, 0.01, new THREE.MeshStandardMaterial({ map: labelTexture(["陨石收藏"], { fontPx: 30, w: 256, h: 80 }), roughness: 0.7 }), 0.2, tableTopY + 0.06, -1.9);
  smallSign.rotation.x = -0.35;

  const steam = new VoxelParticles(intRoot, 120, { additive: false, opacity: 0.32 });
  const dust = new VoxelParticles(intRoot, 140, { additive: true, opacity: 1 });

  return {
    extRoot,
    intRoot,
    leftDoorPivot,
    rightDoorPivot,
    doorWarmLight,
    safeDoorPivot,
    safeLight,
    safeStone,
    cabDoorPivot,
    cupA,
    cupB,
    magnifier,
    walnut,
    apple,
    threeStones,
    handStone,
    handStone2,
    widenSlice,
    steam,
    dust,
    pendulum,
    tableTopY,
    workbenchCenter,
    scopeCamTarget,
    microBody,
  };
}

function makeShaftTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  for (let x = 0; x < 64; x++) {
    const a = Math.pow(Math.sin((Math.PI * x) / 64), 1.6);
    for (let y = 0; y < 64; y += 4) {
      ctx.fillStyle = `rgba(170,205,245,${(a * 0.5).toFixed(3)})`;
      ctx.fillRect(x, y, 1, 4);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

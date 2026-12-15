import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { applyPose, float, type Figure, type Pose } from "@agentbench/voxel-kit";
import type { FilmContext } from "../context";
import {
  addEarthHalo,
  addGlow,
  addSun,
  box,
  clamp01,
  easeInOut,
  earthMesh,
  keyframes,
  keyframes3,
  lerp,
  lum,
  makeStreak,
  mat,
  metal,
  metalPanelTexture,
  plane,
  radialTexture,
  rng,
  smooth,
  starsMesh,
  streakTexture,
  texMat,
} from "../art";
import {
  makeFigure,
  makeSpaceFigure,
  suitTexture,
  type BodyKey,
  type SuitAccentName,
  type VisorMode,
} from "../characters";
import {
  createGauntletMesh,
  createMagazineMesh,
  createPistolProp,
  getSuitPackGeometry,
  suitPackMaterial,
  type PistolProp,
} from "../props";
import { addAmbient, addDirectional, addPoint, bezier3, enterStage, leaveStage, setCamera } from "./util";

/* ================================================================== */
/* modular wheel station                                               */
/* ================================================================== */

let solarMatCache: THREE.MeshStandardMaterial | null = null;
let stationBodyMat: THREE.MeshStandardMaterial | null = null;
let stationAltMat: THREE.MeshStandardMaterial | null = null;
let stationDarkMat: THREE.MeshStandardMaterial | null = null;
let stationGoldMat: THREE.MeshStandardMaterial | null = null;

function stationMaterials() {
  if (!stationBodyMat) {
    stationBodyMat = metal(0xb9c2c8, { roughness: 0.46, metalness: 0.52 });
    stationAltMat = metal(0x7e8993, { roughness: 0.54, metalness: 0.46 });
    stationDarkMat = metal(0x343e4a, { roughness: 0.56, metalness: 0.48 });
    stationGoldMat = metal(0xc49a52, { roughness: 0.38, metalness: 0.65 });
    const solarTex = metalPanelTexture("#143a68", "#0a2140", "#2f6cb0");
    solarMatCache = texMat(solarTex, [1.0, 2.4], { roughness: 0.36, metalness: 0.55, color: 0x7da9e2 });
  }
  return {
    body: stationBodyMat!,
    alt: stationAltMat!,
    dark: stationDarkMat!,
    gold: stationGoldMat!,
    solar: solarMatCache!,
  };
}

interface WheelOptions {
  position: [number, number, number];
  radius: number;
  rotation?: [number, number, number];
  segments?: number;
  thickness?: number;
  depth?: number;
  wings?: boolean;
  wingExt?: number;
  wingHeight?: number;
  airlockAngle?: number;
  mast?: boolean;
  seed?: number;
}

interface WheelResult {
  group: THREE.Group;
  windows: THREE.MeshStandardMaterial;
  beacons: THREE.Mesh[];
  doorMat?: THREE.MeshStandardMaterial;
  doorGlow?: THREE.Sprite;
  portalLocal?: THREE.Vector3;
}

function buildWheelStation(parent: THREE.Object3D, opts: WheelOptions): WheelResult {
  const { position, radius: R, segments = 36, thickness = 0.6, depth = 1.3, wings = true, wingExt = 3.2, wingHeight = 3.0, airlockAngle = 0.72, mast = true, seed = 1 } = opts;
  const m = stationMaterials();
  const g = new THREE.Group();
  g.position.set(...position);
  if (opts.rotation) g.rotation.set(...opts.rotation);
  parent.add(g);

  const windowMat = lum(0xffdba0, 2.1, 0x6b583d);
  const beacons: THREE.Mesh[] = [];
  const rr = rng(seed * 13 + 7);
  const arc = (2 * Math.PI * R) / segments;

  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const cx = Math.cos(a) * R;
    const cy = Math.sin(a) * R;
    box(g, arc * 1.02, thickness, depth, cx, cy, 0, i % 3 === 0 ? m.alt : m.body, { rz: a + Math.PI / 2 });
    // outer handrail / radiator rail
    if (i % 2 === 0) {
      const ro = R + thickness * 0.72;
      box(g, arc * 1.0, 0.12, depth * 0.55, Math.cos(a) * ro, Math.sin(a) * ro, 0, m.dark, { rz: a + Math.PI / 2 });
    }
    // inner structural rail
    if (i % 3 === 0) {
      const ri = R - thickness * 0.72;
      box(g, arc * 1.05, 0.13, depth * 0.45, Math.cos(a) * ri, Math.sin(a) * ri, 0, m.dark, { rz: a + Math.PI / 2 });
    }
    // window strips, irregularly lit
    if (i % 3 === 1 && rr() > 0.18) {
      box(g, arc * 0.5, thickness * 0.26, 0.05, cx, cy, depth / 2 + 0.03, windowMat, { rz: a + Math.PI / 2 });
      if (i % 6 === 1) {
        box(g, arc * 0.28, thickness * 0.26, 0.05, cx, cy, -depth / 2 - 0.03, windowMat, { rz: a + Math.PI / 2 });
      }
    }
    // tiny hull greebles on the outer rim
    if (i % 4 === 0) {
      const ro = R + thickness * 0.22;
      box(g, 0.26, 0.24, 0.34, Math.cos(a) * ro, Math.sin(a) * ro, depth / 2 + 0.1, m.alt, { rz: a + Math.PI / 2 });
    }
  }
  // spokes
  const spokes = 8;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2 + Math.PI / 8;
    const len = R - thickness * 0.75;
    box(g, len, 0.21, depth * 0.42, Math.cos(a) * (len / 2 + 0.55), Math.sin(a) * (len / 2 + 0.55), 0, i % 2 === 0 ? m.alt : m.body, { rz: a });
    // little cross-brace
    const bx = Math.cos(a) * len * 0.45;
    const by = Math.sin(a) * len * 0.45;
    box(g, 0.55, 0.1, depth * 0.3, bx, by, depth * 0.28, m.dark, { rz: a + Math.PI / 2 });
  }
  // hub: stacked blocky drums
  box(g, 1.95, 1.95, depth * 1.45, 0, 0, 0, m.dark);
  box(g, 1.45, 1.45, depth * 1.72, 0, 0, 0, m.body, { rz: Math.PI / 4 });
  box(g, 0.85, 0.85, depth * 1.98, 0, 0, 0, m.alt);
  box(g, 0.42, 0.42, depth * 2.2, 0, 0, 0, m.gold, { rz: Math.PI / 4 });
  // docking ring & gold band
  box(g, 2.2, 0.13, 0.13, 0, 0, depth / 2 + 0.2, m.gold);
  box(g, 0.13, 2.2, 0.13, 0, 0, depth / 2 + 0.2, m.gold);
  // hub windows
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    box(g, 0.22, 0.22, 0.05, Math.cos(a) * 0.8, Math.sin(a) * 0.8, depth * 0.86 + 0.02, windowMat);
  }

  // solar wings
  if (wings) {
    for (const sx of [-1, 1]) {
      box(g, wingExt, 0.15, 0.22, sx * (R + wingExt / 2 + 0.1), 0, -0.12, m.dark);
      const panelW = 1.0;
      const count = 3;
      for (let k = 0; k < count; k++) {
        const px = sx * (R + 0.55 + k * (panelW + 0.14) + panelW / 2);
        box(g, panelW, wingHeight, 0.07, px, 0, 0, m.solar);
        // gold frames
        box(g, 0.05, wingHeight + 0.1, 0.1, px - sx * (panelW / 2 + 0.02), 0, 0, m.gold);
        box(g, 0.05, wingHeight + 0.1, 0.1, px + sx * (panelW / 2 + 0.02), 0, 0, m.gold);
        box(g, panelW + 0.08, 0.05, 0.1, px, wingHeight / 2 + 0.02, 0, m.gold);
        box(g, panelW + 0.08, 0.05, 0.1, px, -wingHeight / 2 - 0.02, 0, m.gold);
      }
    }
  }

  // antenna mast and beacons
  if (mast) {
    box(g, 0.16, 2.2, 0.16, 0, R + 1.0, 0, m.alt);
    box(g, 0.5, 0.08, 0.08, 0.18, R + 1.55, 0, m.dark);
    box(g, 0.08, 0.08, 0.7, 0, R + 1.25, 0.22, m.dark);
    const b1 = box(g, 0.16, 0.16, 0.16, 0, R + 2.16, 0, lum(0xff5a44, 2.2, 0x7a2a20));
    const b2 = box(g, 0.14, 0.14, 0.14, -R * 0.7, R * 0.7, depth / 2 + 0.35, lum(0x7fe6a8, 2.0, 0x2c6a4a));
    beacons.push(b1, b2);
    addGlow(g, 0, R + 2.16, 0, 0xff5a44, 0.9, 0.55, { depthTest: true });
    addGlow(g, -R * 0.7, R * 0.7, depth / 2 + 0.35, 0x7fe6a8, 0.7, 0.45, { depthTest: true });
  }

  // airlock pod at the requested rim angle
  let doorMat: THREE.MeshStandardMaterial | undefined;
  let doorGlow: THREE.Sprite | undefined;
  let portalLocal: THREE.Vector3 | undefined;
  if (opts.airlockAngle !== undefined) {
    const a = opts.airlockAngle;
    const air = new THREE.Group();
    air.position.set(Math.cos(a) * (R + 0.52), Math.sin(a) * (R + 0.52), 0.15);
    air.rotation.z = a - Math.PI / 2;
    g.add(air);
    box(air, 1.55, 1.15, 1.9, 0, 0, 0, m.alt);
    box(air, 1.75, 0.22, 1.5, 0, 0.72, 0, m.dark);
    box(air, 1.75, 0.22, 1.5, 0, -0.72, 0, m.dark);
    box(air, 1.05, 0.88, 0.16, 0, 0, 0.98, m.dark);
    doorMat = new THREE.MeshStandardMaterial({ color: 0xff4a36, emissive: 0xff2a18, emissiveIntensity: 2.2, roughness: 0.5 });
    box(air, 0.8, 0.64, 0.07, 0, 0, 1.07, doorMat);
    // signal lamp
    box(air, 0.2, 0.12, 0.08, 0.62, 0.5, 1.04, doorMat);
    doorGlow = addGlow(air, 0, 0, 1.2, 0xff5a3c, 1.5, 0.5, { depthTest: true });
    // handrail
    box(air, 0.07, 1.4, 0.07, -1.0, 0, 1.05, m.gold);
    box(air, 0.07, 1.4, 0.07, 1.0, 0, 1.05, m.gold);
    portalLocal = new THREE.Vector3(air.position.x, air.position.y, 1.4);
  }

  return { group: g, windows: windowMat, beacons, doorMat, doorGlow, portalLocal };
}

/* ================================================================== */
/* small helpers                                                       */
/* ================================================================== */

function addStarsAndSpace(parent: THREE.Object3D, seed: number, count = 1500): void {
  parent.add(starsMesh(seed, count));
}

function addSpaceFigurePack(fig: Figure, packMat: THREE.Material): void {
  const pack = new THREE.Mesh(getSuitPackGeometry("crowd"), packMat);
  fig.anchors.back.add(pack);
}

interface SpaceZhang {
  figure: Figure;
  gauntlet: THREE.Mesh;
  pistol: PistolProp;
  floatingGauntlet: THREE.Mesh;
  looseScope: THREE.Group;
  looseMag: THREE.Mesh;
  flashGlow: THREE.Sprite;
  flashCore: THREE.Sprite;
  flashPlane: THREE.Mesh;
  flashPlane2: THREE.Mesh;
  flashLight: THREE.PointLight;
}

function createSpaceZhang(parent: THREE.Object3D, withPistol: boolean): SpaceZhang {
  const packMat = suitPackMaterial();
  const figure = makeSpaceFigure("zhang", "zhang", "clear", getSuitPackGeometry("zhang"), packMat, {
    heightM: 1.82,
    castShadow: false,
    seedClothes: 1,
  });
  parent.add(figure.root);

  const gauntlet = createGauntletMesh();
  gauntlet.scale.setScalar(1.18);
  figure.anchors.handR.add(gauntlet);

  const pistol = createPistolProp();
  pistol.group.visible = false;
  pistol.scope.visible = false;
  figure.anchors.handR.add(pistol.group);

  const floatingGauntlet = createGauntletMesh();
  floatingGauntlet.scale.setScalar(1.18);
  floatingGauntlet.visible = false;
  parent.add(floatingGauntlet);

  const looseScope = new THREE.Group();
  const looseScopeMesh = new THREE.Mesh(pistol.scopeMesh.geometry, pistol.scopeMesh.material);
  looseScope.add(looseScopeMesh);
  looseScope.position.set(0, 0.13, 0.2);
  looseScope.rotation.set(0.5, 0, 0.4);
  looseScope.visible = false;
  figure.anchors.handL.add(looseScope);

  const looseMag = createMagazineMesh();
  looseMag.position.set(0, 0.08, 0.16);
  looseMag.rotation.set(Math.PI / 2, 0, 0);
  looseMag.visible = false;
  figure.anchors.handL.add(looseMag);

  // muzzle flash FX (all zero-opacity until fired)
  const flashGlow = addGlow(pistol.muzzle, 0, 0, 0.02, 0xffdca4, 1.0, 0, { depthTest: false, order: 30 });
  const flashCore = addGlow(pistol.muzzle, 0, 0, 0.06, 0xfff6e2, 0.5, 0, { depthTest: false, order: 31 });
  const flashPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 0.85),
    new THREE.MeshBasicMaterial({ color: 0xffd9a2, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false, side: THREE.DoubleSide }),
  );
  flashPlane.position.set(0, 0, 0.6);
  flashPlane.renderOrder = 30;
  pistol.muzzle.add(flashPlane);
  const flashPlane2 = flashPlane.clone();
  flashPlane2.rotation.z = Math.PI / 2;
  flashPlane2.scale.set(0.92, 0.72, 1);
  pistol.muzzle.add(flashPlane2);
  const flashLight = new THREE.PointLight(0xffd19a, 0, 4.5, 2);
  flashLight.position.set(0, 0, 1.2);
  pistol.muzzle.add(flashLight);

  return { figure, gauntlet, pistol, floatingGauntlet, looseScope, looseMag, flashGlow, flashCore, flashPlane, flashPlane2, flashLight };
}

function poseForFloatingZhang(time: number, variant: "float" | "sunset" | "after" = "float"): Pose {
  const p = float(time);
  if (variant === "sunset") {
    p.hips = [-0.16 + Math.sin(time * 0.43) * 0.04, 0.16 + Math.sin(time * 0.31) * 0.06, 0.05];
    p.neck = [0.12, 0.28 + Math.sin(time * 0.38) * 0.05, 0];
    p.armR = [-0.6 + Math.sin(time * 0.65) * 0.08, 0, 0.26 + Math.cos(time * 0.5) * 0.05];
    p.armL = [-0.42 + Math.sin(time * 0.6 + 2) * 0.08, 0, -0.36];
  } else if (variant === "after") {
    p.hips = [-0.14 + Math.sin(time * 0.36) * 0.035, 0.08, 0.02];
    p.neck = [0.3 + Math.sin(time * 0.4) * 0.04, 0.12 + Math.sin(time * 0.3) * 0.05, 0];
    p.armR = [-0.55 + Math.sin(time * 0.6) * 0.08, 0, 0.34];
    p.armL = [-0.5 + Math.sin(time * 0.55 + 1.6) * 0.08, 0, -0.42];
  }
  return p;
}

/* ================================================================== */
/* world factories                                                     */
/* ================================================================== */

export function createOrbitShot(ctx: FilmContext): Shot<FilmContext>[] {
  const group = new THREE.Group();
  group.name = "world:orbit";
  group.visible = false;
  ctx.scene.add(group);

  addStarsAndSpace(group, 11, 1700);
  const earth = earthMesh(21.5, { emissive: 0x071429, emissiveIntensity: 0.72 });
  earth.position.set(1.6, -27, -14);
  earth.rotation.set(0.2, 0.55, 1.0);
  group.add(earth);
  addEarthHalo(group, 21.5, [1.6, -27, -14]);
  const sun = addSun(group, [19, 12, -25], 7.5);
  sun.scale.setScalar(1.35);
  addGlow(group, -26, 14, -40, 0x22407a, 55, 0.22, { depthTest: false, order: -4, sx: 1.5, sy: 0.8 });

  addAmbient(group, 0x263a5c, 1.12);
  addDirectional(group, 0xffd5a8, 2.35, [18, 11, 5], [0, 2, 0]);
  addDirectional(group, 0x4372d6, 0.85, [-12, 3, 11], [0, 2, 0]);

  // the great wheel
  const wheel = buildWheelStation(group, {
    position: [2.3, 5.7, 0.0],
    radius: 5.2,
    rotation: [0.16, -0.45, 0.08],
    segments: 40,
    thickness: 0.62,
    depth: 1.38,
    wings: true,
    wingExt: 3.3,
    wingHeight: 3.1,
    airlockAngle: 0.65,
    seed: 3,
  });

  // elevator ribbon dropping to the Earth
  const cableMat = metal(0x9b8a6a, { roughness: 0.4, metalness: 0.62 });
  box(group, 0.075, 13.5, 0.075, 2.3, -1.2, -0.9, cableMat);
  // little climber cars on the ribbon
  const climberMat = lum(0x7fe4ff, 1.8, 0x234956);
  const orbitClimbers: THREE.Mesh[] = [];
  for (const cy of [-3.5, 2.0]) {
    orbitClimbers.push(box(group, 0.24, 0.36, 0.24, 2.3, cy, -0.9, climberMat));
    addGlow(group, 2.3, cy, -0.8, 0x7fe4ff, 0.7, 0.5, { depthTest: true });
  }
  const hubGlow = addGlow(group, 2.3, 5.7, 0.9, 0xffd9a0, 2.6, 0.35, { depthTest: true });

  // shipyard skeleton in the distance: the bones of a leviathan
  const yard = new THREE.Group();
  yard.position.set(-14.5, 4.4, -16);
  yard.rotation.y = 0.28;
  group.add(yard);
  const yDark = metal(0x2f3c49, { roughness: 0.6, metalness: 0.45 });
  const yMid = metal(0x44566a, { roughness: 0.56, metalness: 0.42 });
  const yWarm = lum(0xffb56a, 1.4, 0x6f5232);
  const W = 13.5;
  const H = 15.0;
  const D = 7.4;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      box(yard, 0.5, H, 0.5, sx * W * 0.5, H * 0.5, sz * D * 0.5, yDark);
      for (let k = 1; k < 5; k++) {
        box(yard, 0.9, 0.26, 0.9, sx * W * 0.5, (H / 5) * k, sz * D * 0.5, yMid);
      }
    }
  }
  for (let k = 1; k <= 4; k++) {
    const y = (H / 5) * k + 0.3;
    for (const sz of [-1, 1]) box(yard, W + 0.8, 0.34, 0.36, 0, y, sz * D * 0.5, k % 2 === 0 ? yDark : yMid);
    for (const sx of [-1, 1]) box(yard, 0.36, 0.34, D + 0.8, sx * W * 0.5, y, 0, yDark);
    for (let j = 0; j < 4; j++) {
      box(yard, 0.3, 0.3, 0.3, -W * 0.5 + (j + 1) * (W / 5), y, 0, yMid);
    }
  }
  // partial hull plates and ribs
  box(yard, 5.8, 4.6, 0.5, -3.0, 2.4, 2.3, mat(0x1e2a36, { roughness: 0.6, metalness: 0.35 }));
  box(yard, 3.2, 2.6, 0.3, 2.8, 6.5, 2.5, mat(0x273747, { roughness: 0.62, metalness: 0.36 }));
  for (let i = 0; i < 5; i++) {
    box(yard, 0.34, 5.2, 0.42, -5.6 + i * 1.3, 2.8, 3.1, yMid);
  }
  // bracing diagonals
  box(yard, 7.4, 0.28, 0.28, -3.34, 3.3, -D * 0.5, yDark, { rz: 0.72 });
  box(yard, 7.4, 0.28, 0.28, 3.34, 3.3, -D * 0.5, yDark, { rz: -0.72 });
  box(yard, 7.2, 0.28, 0.28, -3.34, 9.1, D * 0.5, yMid, { rz: -0.66 });
  // crane arm
  box(yard, 12.8, 0.4, 0.42, 0.6, 14.2, 0.0, yMid, { rz: 0.07 });
  box(yard, 0.26, 4.4, 0.26, 6.4, 12.2, 0.0, yDark);
  box(yard, 0.5, 0.5, 0.5, 6.4, 10.0, 0.0, yWarm);
  // scattered welding lights
  const weldSpots: Array<[number, number, number]> = [
    [-4.6, 5.0, 3.4],
    [-0.4, 8.6, 3.2],
    [3.4, 4.2, 2.9],
    [6.3, 10.1, 0.5],
    [-6.4, 11.0, 0.6],
  ];
  const weldGlows: THREE.Sprite[] = [];
  weldSpots.forEach(([wx, wy, wz], i) => {
    const gl = addGlow(yard, wx, wy, wz, i % 2 === 0 ? 0xffb05e : 0x8fe0ff, 1.5, 0.6, { depthTest: true });
    weldGlows.push(gl);
  });

  // far facilities like little tents on a plain
  const fac = [
    { x: -22, y: 2.4, z: -7, s: 1.0, col: 0x51677d },
    { x: 15.5, y: 1.6, z: -9, s: 1.25, col: 0x5d6c7a },
    { x: 18.5, y: 8.4, z: -20, s: 1.6, col: 0x3d4c5c },
    { x: -9.0, y: -1.2, z: -4, s: 0.8, col: 0x4b5b6a },
    { x: 9.5, y: 10.8, z: -26, s: 1.4, col: 0x465769 },
  ];
  for (const f of fac) {
    const fg = new THREE.Group();
    fg.position.set(f.x, f.y, f.z);
    group.add(fg);
    const fm = metal(f.col, { roughness: 0.58, metalness: 0.4 });
    box(fg, 1.8 * f.s, 0.8 * f.s, 0.9 * f.s, 0, 0, 0, fm);
    box(fg, 0.55 * f.s, 0.55 * f.s, 1.5 * f.s, 1.3 * f.s, 0, 0, fm);
    for (const sx of [-1, 1]) {
      box(fg, 2.6 * f.s, 0.05, 1.2 * f.s, -0.3 * f.s, 0.15 * f.s, sx * 1.1 * f.s, stationMaterials().solar, { rx: 0.22 * sx });
      box(fg, 0.05, 0.5 * f.s, 0.05, -0.3 * f.s, 0, sx * 0.55 * f.s, stationMaterials().dark);
    }
    box(fg, 0.06, 1.6 * f.s, 0.06, -0.8 * f.s, 0.9 * f.s, 0, stationMaterials().dark);
    addGlow(fg, -0.8 * f.s, 1.75 * f.s, 0, 0xff6550, 0.55 * f.s, 0.7, { depthTest: true });
    addGlow(fg, 0.5 * f.s, 0.2 * f.s, 0.7 * f.s, 0xffd9a0, 0.5 * f.s, 0.45, { depthTest: true });
  }

  // people commuting in suits, each trailing a tiny thruster plume
  const plumeTex = streakTexture("#dff0ff");
  const packMat = suitPackMaterial();
  interface Drifter {
    fig: Figure;
    phase: number;
    from: [number, number, number];
    to: [number, number, number];
    plume: THREE.Mesh;
  }
  const drifters: Drifter[] = [];
  const drifterDefs: Array<{ from: [number, number, number]; to: [number, number, number]; body: BodyKey; accent: SuitAccentName; h: number }> = [
    { from: [-10.0, 7.6, 17.0], to: [-3.2, 6.2, 12.8], body: "crowdA", accent: "steel", h: 1.76 },
    { from: [8.8, 4.2, 15.5], to: [3.6, 5.6, 11.2], body: "crowdB", accent: "blue", h: 1.82 },
    { from: [12.5, 9.2, 5.0], to: [6.2, 7.4, -2.0], body: "crowdC", accent: "teal", h: 1.7 },
    { from: [-17.0, 1.8, 7.0], to: [-10.2, 3.8, 2.4], body: "crowdD", accent: "gold", h: 1.8 },
    { from: [-2.4, 11.2, 8.0], to: [2.6, 9.6, 1.6], body: "crowdA", accent: "blue", h: 1.78 },
  ];
  for (const d of drifterDefs) {
    const fig = makeSpaceFigure(d.body, d.accent, "opaque", getSuitPackGeometry("crowd"), packMat, {
      heightM: d.h,
      castShadow: false,
      seedClothes: 1,
    });
    group.add(fig.root);
    const plume = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 1.7),
      new THREE.MeshBasicMaterial({ map: plumeTex, color: 0xd7ebff, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }),
    );
    plume.position.set(0, 1.0, -0.42);
    plume.rotation.x = Math.PI / 2;
    fig.root.add(plume);
    drifters.push({ fig, phase: drifters.length * 1.37, from: d.from, to: d.to, plume });
  }

  return [
    {
      id: "space-orbit",
      start: 166,
      end: 181,
      enter: () => {
        enterStage(ctx, group, 0x02040b);
        setCamera(ctx, [2.2, 3.2, 38.5], [0.5, 3.1, 0], 43);
      },
      update: ({ localTime, time }) => {
        const u = smooth(clamp01(localTime / 15));
        const camPos = keyframes3(localTime, [
          [0, [2.4, 3.25, 38.8]],
          [8, [0.5, 2.75, 35.8]],
          [15, [-1.2, 2.45, 32.4]],
        ]);
        const camTgt = keyframes3(localTime, [
          [0, [0.5, 3.2, 0]],
          [15, [-0.4, 3.55, -3.0]],
        ]);
        setCamera(ctx, camPos, camTgt, 43 - u * 2.2, Math.sin(time * 0.22) * 0.012 - 0.012);
        earth.rotation.y = 0.55 + localTime * 0.016;
        wheel.group.rotation.y = -0.45 + Math.sin(time * 0.2) * 0.015;
        hubGlow.material.opacity = 0.3 + Math.sin(time * 2.1) * 0.06;
        // beacons breathe
        wheel.beacons.forEach((b, i) => {
          const pulseV = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(time * (i === 0 ? 2.3 : 3.1) + i * 2), 3);
          b.scale.setScalar(0.8 + pulseV * 0.5);
        });
        // welding flicker on the leviathan
        weldGlows.forEach((gl, i) => {
          const f = Math.pow(Math.max(0, Math.sin(time * (5.3 + i * 1.7) + i * 2.2)), 6);
          gl.material.opacity = 0.12 + f * 0.85;
          const s = 0.9 + f * 1.5;
          gl.scale.setScalar(s);
        });
        // drifting commuters
        for (const d of drifters) {
          const du = 0.15 + 0.7 * ((localTime / 15 + (d.phase % 1) * 0.15) % 1);
          const px = lerp(d.from[0], d.to[0], du);
          const py = lerp(d.from[1], d.to[1], du);
          const pz = lerp(d.from[2], d.to[2], du);
          d.fig.root.position.set(px, py - 0.9 + Math.sin(time * 0.7 + d.phase) * 0.06, pz);
          const dx = d.to[0] - d.from[0];
          const dz = d.to[2] - d.from[2];
          d.fig.root.rotation.y = Math.atan2(dx, dz);
          d.fig.root.rotation.z = Math.sin(time * 0.5 + d.phase) * 0.08;
          applyPose(d.fig, float(time * 0.9 + d.phase));
          (d.plume.material as THREE.MeshBasicMaterial).opacity = 0.55 + Math.sin(time * 11 + d.phase * 3) * 0.18;
        }
        // climbers on the elevator ribbon
        orbitClimbers.forEach((climber, ci) => {
          const yy = ((localTime * 0.82 + ci * 4.6) % 9.2) - 4.2;
          climber.position.y = yy;
        });
      },
      leave: () => leaveStage(group),
    },
  ];
}

/* ================================================================== */
/* floating alone                                                      */
/* ================================================================== */

export function createFloatShot(ctx: FilmContext): Shot<FilmContext>[] {
  const group = new THREE.Group();
  group.name = "world:float";
  group.visible = false;
  ctx.scene.add(group);

  addStarsAndSpace(group, 23, 1700);
  const earth = earthMesh(24, { emissive: 0x07142a, emissiveIntensity: 0.66 });
  earth.position.set(2.6, -25, -20);
  earth.rotation.set(0.2, 0.9, 1.1);
  group.add(earth);
  addEarthHalo(group, 24, [2.6, -25, -20]);
  const sun = addSun(group, [11.5, -2.4, -46], 6.9);
  sun.scale.setScalar(1.35);
  // warm horizon wash from the low sun
  addGlow(group, 10.5, -1.0, -44, 0xffb26a, 22, 0.35, { depthTest: true, sx: 1.6, sy: 0.55 });

  // a far-off wheel, small as a wristwatch
  const farWheel = buildWheelStation(group, {
    position: [8.6, 7.8, -28],
    radius: 1.75,
    rotation: [0.25, 0.42, -0.08],
    segments: 28,
    thickness: 0.28,
    depth: 0.55,
    wings: false,
    mast: true,
    seed: 5,
  });
  addGlow(group, 8.6, 7.8, -27.2, 0xffe0b0, 2.2, 0.3, { depthTest: true });

  addAmbient(group, 0x24395e, 1.15);
  addDirectional(group, 0xffd3a4, 2.5, [12, 4, 10], [-1.0, 1.9, 1.2]);
  addDirectional(group, 0x4b7fdc, 1.25, [-9, -5, 9], [-1.0, 1.9, 1.2]);

  const zhang = createSpaceZhang(group, false);
  zhang.figure.root.position.set(-1.35, 0.78, 1.9);
  zhang.figure.root.rotation.set(0.07, 0.32, 0.08);

  // locator unit: he releases it and lets it tumble away
  const locator = new THREE.Group();
  group.add(locator);
  box(locator, 0.17, 0.065, 0.13, 0, 0, 0, mat(0x2b3238, { roughness: 0.5, metalness: 0.45 }));
  box(locator, 0.13, 0.02, 0.09, 0, 0.04, 0, mat(0x8f9aa2, { roughness: 0.45, metalness: 0.5 }));
  const locatorLed = box(locator, 0.032, 0.032, 0.032, 0.045, 0.05, 0.02, lum(0x7fe6ff, 2.6, 0x245a6a));
  const locatorGlow = addGlow(locator, 0.045, 0.05, 0.03, 0x7fe6ff, 0.55, 0.55, { depthTest: true });
  box(locator, 0.06, 0.03, 0.04, -0.11, 0, 0, metal(0xb6924f, { roughness: 0.4, metalness: 0.6 }));

  // debris field around the station: nuts, foil, panels, a glove... the orbit is not pristine
  const debris: Array<{ mesh: THREE.Mesh; base: [number, number, number]; amp: [number, number, number]; phase: number; spin: [number, number, number] }> = [];
  const dr = rng(83);
  const debrisMats = [
    mat(0x8a9096, { roughness: 0.52, metalness: 0.5 }),
    mat(0xc8c4b6, { roughness: 0.6, metalness: 0.25 }),
    mat(0x3c4854, { roughness: 0.6, metalness: 0.35 }),
    metal(0xb18b4c, { roughness: 0.4, metalness: 0.62 }),
    mat(0xd9d6cb, { roughness: 0.72, metalness: 0.1 }),
  ];
  for (let i = 0; i < 26; i++) {
    const w = 0.05 + dr() * 0.16;
    const h = 0.02 + dr() * 0.08;
    const d = 0.05 + dr() * 0.18;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), debrisMats[i % debrisMats.length]!);
    const bx = (dr() - 0.5) * 9.0;
    const by = 0.7 + dr() * 4.2;
    const bz = -3.5 + dr() * 8.5;
    mesh.position.set(bx, by, bz);
    mesh.rotation.set(dr() * 3, dr() * 3, dr() * 3);
    group.add(mesh);
    debris.push({ mesh, base: [bx, by, bz], amp: [0.1 + dr() * 0.2, 0.08 + dr() * 0.16, 0.05 + dr() * 0.12], phase: dr() * 6.28, spin: [dr() * 0.16, dr() * 0.2, dr() * 0.12] });
  }
  // pieces very close to the lens, drifting through foreground
  const foregroundDebris: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.035, 0.16), debrisMats[(i + 1) % debrisMats.length]!);
    mesh.visible = false;
    group.add(mesh);
    foregroundDebris.push(mesh);
  }

  const tempV = new THREE.Vector3();

  return [
    {
      id: "space-float",
      start: 181,
      end: 201,
      enter: () => {
        enterStage(ctx, group, 0x02050d);
        zhang.figure.root.position.set(-1.35, 0.78, 1.9);
        zhang.figure.root.rotation.set(0.07, 0.32, 0.08);
        zhang.gauntlet.visible = true;
        zhang.pistol.group.visible = false;
        locator.visible = true;
        setCamera(ctx, [0.35, 2.24, 11.3], [-0.5, 2.15, -0.8], 40);
      },
      update: ({ localTime, time }) => {
        const camPos = keyframes3(localTime, [
          [0, [0.38, 2.25, 11.35]],
          [8, [0.12, 2.15, 10.15]],
          [15, [-0.15, 2.2, 8.95]],
          [20, [-0.28, 2.22, 8.35]],
        ]);
        const camTgt = keyframes3(localTime, [
          [0, [-0.48, 2.16, -0.8]],
          [10, [-0.65, 2.2, -0.8]],
          [20, [-0.86, 2.24, -0.8]],
        ]);
        setCamera(
          ctx,
          [camPos[0] + Math.sin(time * 0.33) * 0.02, camPos[1] + Math.sin(time * 0.47) * 0.015, camPos[2]],
          camTgt,
          40 - smooth(clamp01(localTime / 20)) * 2.4,
          Math.sin(time * 0.22) * 0.008 + 0.012,
        );

        // floating pose with a slow quarter-turn
        const p = poseForFloatingZhang(time * 0.92 + 0.6, "float");
        const releaseU = smooth(clamp01((localTime - 0.5) / 1.5));
        const fatherLook = smooth(clamp01((localTime - 10.2) / 2.0)) * (1 - smooth(clamp01((localTime - 15.6) / 2.0)));
        p.armR = [
          lerp(-1.02, -0.82, releaseU) + Math.sin(time * 0.6) * 0.07,
          0,
          lerp(0.48, 0.62, releaseU) + Math.sin(time * 0.42) * 0.05,
        ];
        p.armL = [
          -0.5 + Math.sin(time * 0.58 + 1.8) * 0.1,
          0,
          -0.44 - Math.sin(time * 0.4) * 0.08,
        ];
        p.neck = [
          0.12 + fatherLook * 0.12 + Math.sin(time * 0.5) * 0.04,
          0.1 - fatherLook * 0.26 + Math.sin(time * 0.36) * 0.08,
          fatherLook * 0.05,
        ];
        p.hips = [-0.2 + Math.sin(time * 0.45) * 0.05, Math.sin(time * 0.3) * 0.2, Math.cos(time * 0.4) * 0.05];
        applyPose(zhang.figure, p);
        zhang.figure.root.rotation.set(0.07 + Math.sin(time * 0.3) * 0.03, 0.32 + Math.sin(time * 0.22) * 0.1, 0.08);
        zhang.figure.root.position.set(-1.35 + Math.sin(time * 0.27) * 0.07, 0.78 + Math.sin(time * 0.45) * 0.08, 1.9);

        // locator: held, then released into the void
        zhang.figure.anchors.handR.getWorldPosition(tempV);
        if (localTime < 0.55) {
          locator.position.copy(tempV);
          locator.rotation.set(0.3, time * 0.4, 0.2);
        } else {
          const du = localTime - 0.55;
          const drift = smooth(clamp01(du / 12.0));
          locator.position.set(
            tempV.x + 0.1 + 0.95 * drift + Math.sin(du * 0.7) * 0.1,
            tempV.y - 0.05 - 0.75 * drift + Math.sin(du * 0.5) * 0.06,
            tempV.z + 1.4 * drift,
          );
          locator.rotation.set(0.3 + du * 0.35, time * 0.4 + du * 0.42, 0.2 + du * 0.22);
          locator.scale.setScalar(1 - smooth(clamp01((du - 12) / 4)) * 0.2);
        }
        const blink = Math.sin(time * 5.4) > 0.2 ? 1 : 0.25;
        locatorLed.scale.setScalar(0.7 + blink * 0.6);
        locatorGlow.material.opacity = 0.25 + blink * 0.45;

        // Earth and distant station turn almost imperceptibly
        earth.rotation.y = 0.9 + localTime * 0.01;
        farWheel.group.rotation.y = 0.42 + Math.sin(time * 0.18) * 0.02;

        // debris field drift + two pieces crossing the foreground
        for (const d of debris) {
          d.mesh.position.set(
            d.base[0] + Math.sin(time * 0.28 + d.phase) * d.amp[0],
            d.base[1] + Math.cos(time * 0.22 + d.phase * 1.3) * d.amp[1],
            d.base[2] + Math.sin(time * 0.19 + d.phase * 0.7) * d.amp[2],
          );
          d.mesh.rotation.x += 0; // rotation derived below so seeking is exact
          d.mesh.rotation.set(d.phase + localTime * d.spin[0], d.phase * 1.7 + localTime * d.spin[1], d.phase * 0.6 + localTime * d.spin[2]);
        }
        foregroundDebris.forEach((mesh, i) => {
          const u = localTime / 20;
          const side = i === 0 ? -1 : 1;
          const x = side * (3.2 - u * (1.8 + i * 0.5)) + Math.sin(time * 0.4 + i) * 0.15;
          const y = 1.0 + i * 1.0 + u * (0.7 - i * 0.5);
          mesh.position.set(x, y, 5.6 + i * 0.3);
          mesh.visible = i < 2;
          mesh.rotation.set(time * 0.4 + i, time * 0.3 + i * 2, time * 0.25 + i);
        });
        void releaseU;
      },
      leave: () => leaveStage(group),
    },
  ];
}

/* ================================================================== */
/* waiting for sunset                                                  */
/* ================================================================== */

export function createSunsetShot(ctx: FilmContext): Shot<FilmContext>[] {
  const group = new THREE.Group();
  group.name = "world:sunset";
  group.visible = false;
  ctx.scene.add(group);

  addStarsAndSpace(group, 31, 1700);
  const earth = earthMesh(24.5, { emissive: 0x08152b, emissiveIntensity: 0.66 });
  earth.position.set(0, -25.2, -22);
  earth.rotation.set(0.2, 1.25, 1.15);
  group.add(earth);
  addEarthHalo(group, 24.5, [0, -25.2, -22]);
  const sun = addSun(group, [8.6, 1.7, -48], 7.2);
  sun.scale.setScalar(1.35);
  const horizonGlow = addGlow(group, 8.2, -1.6, -45, 0xffae64, 21, 0.34, { depthTest: true, sx: 1.55, sy: 0.5 });

  // Yellow River station, small and bright against the limb
  const station = buildWheelStation(group, {
    position: [-9.2, 4.7, -28.5],
    radius: 3.05,
    rotation: [0.14, 0.42, -0.12],
    segments: 32,
    thickness: 0.42,
    depth: 0.9,
    wings: true,
    wingExt: 1.7,
    wingHeight: 2.0,
    airlockAngle: 0.62,
    seed: 9,
  });
  addGlow(group, -9.2, 4.7, -27.7, 0xffddb0, 3.4, 0.28, { depthTest: true });

  // a couple of tiny workers drifting far off
  const packMat = suitPackMaterial();
  const tinyDefs: Array<{ pos: [number, number, number]; ry: number; body: BodyKey; accent: SuitAccentName }> = [
    { pos: [-6.0, 7.2, -24.0], ry: 0.6, body: "crowdA", accent: "steel" },
    { pos: [-12.4, 2.4, -25.0], ry: -0.4, body: "crowdB", accent: "blue" },
    { pos: [-5.2, 2.2, -20.0], ry: 0.2, body: "crowdC", accent: "teal" },
  ];
  const tinyFigs: Figure[] = [];
  for (const td of tinyDefs) {
    const f = makeSpaceFigure(td.body, td.accent, "opaque", getSuitPackGeometry("crowd"), packMat, { heightM: 1.78, castShadow: false, seedClothes: 1 });
    group.add(f.root);
    f.root.position.set(td.pos[0], td.pos[1], td.pos[2]);
    f.root.rotation.y = td.ry;
    tinyFigs.push(f);
  }
  // thruster glints
  const plumes: THREE.Sprite[] = [];
  for (let i = 0; i < tinyDefs.length; i++) {
    const pl = addGlow(group, tinyDefs[i]!.pos[0], tinyDefs[i]!.pos[1] + 0.95, tinyDefs[i]!.pos[2] + 0.5, 0xcfe6ff, 1.0, 0.55, { depthTest: true, sx: 0.8, sy: 1.9 });
    plumes.push(pl);
  }

  addAmbient(group, 0x1e3154, 1.2);
  const warmKey = addDirectional(group, 0xffcc98, 2.7, [11, 4.5, 11], [1.6, 1.7, 1.6]);
  addDirectional(group, 0x4379dd, 1.15, [-7, -3, 7], [1.6, 1.7, 1.6]);

  const zhang = createSpaceZhang(group, false);
  zhang.figure.root.position.set(2.25, 0.42, 2.3);
  zhang.figure.root.rotation.set(0.03, -2.82, 0.04);

  return [
    {
      id: "space-sunset",
      start: 201,
      end: 219,
      enter: () => {
        enterStage(ctx, group, 0x02050d);
        zhang.figure.root.position.set(2.25, 0.42, 2.3);
        zhang.figure.root.rotation.set(0.03, -2.82, 0.04);
        zhang.gauntlet.visible = true;
        zhang.pistol.group.visible = false;
        setCamera(ctx, [0.2, 2.15, 10.3], [-0.9, 2.18, -3.0], 41);
      },
      update: ({ localTime, time }) => {
        const camPos = keyframes3(localTime, [
          [0, [0.22, 2.16, 10.35]],
          [9, [0.02, 2.08, 9.45]],
          [18, [-0.32, 2.05, 8.35]],
        ]);
        const camTgt = keyframes3(localTime, [
          [0, [-0.85, 2.2, -3.0]],
          [9, [-1.2, 2.3, -4.6]],
          [18, [-1.65, 2.45, -7.2]],
        ]);
        setCamera(
          ctx,
          [camPos[0] + Math.sin(time * 0.3) * 0.02, camPos[1] + Math.sin(time * 0.43) * 0.012, camPos[2]],
          camTgt,
          41 - smooth(clamp01(localTime / 18)) * 5.0,
          Math.sin(time * 0.21) * 0.007 + 0.018,
        );

        // sun slips behind the limb over eighteen seconds
        const sunU = smooth(clamp01(localTime / 18));
        const sunY = lerp(1.7, -3.25, sunU);
        sun.position.y = sunY;
        (sun.children[0] as THREE.Sprite).material.opacity = 1;
        warmKey.position.set(11, Math.max(1.0, 4.5 - sunU * 2.2), 11);
        warmKey.intensity = lerp(2.75, 1.75, sunU);
        warmKey.color.setHex(sunU < 0.6 ? 0xffcc98 : 0xffa478);
        horizonGlow.position.y = lerp(-0.4, -3.2, sunU);
        horizonGlow.material.opacity = lerp(0.38, 0.2, sunU);

        // Zhang: facing the wheel, weightless; checks his wrist, steadies his breath
        const p = poseForFloatingZhang(time * 0.9 + 2.0, "sunset");
        const checkU = smooth(clamp01((localTime - 10.4) / 1.2)) * (1 - smooth(clamp01((localTime - 14.2) / 1.4)));
        p.armR = [
          lerp(-0.6, -0.95, checkU) + Math.sin(time * 0.6) * 0.06,
          0,
          lerp(0.26, 0.44, checkU),
        ];
        p.neck = [0.13 + checkU * 0.16, 0.28 - checkU * 0.12 + Math.sin(time * 0.36) * 0.05, 0];
        applyPose(zhang.figure, p);
        zhang.figure.root.position.set(2.25 + Math.sin(time * 0.25) * 0.04, 0.42 + Math.sin(time * 0.4) * 0.06, 2.3);
        zhang.figure.root.rotation.set(0.03 + Math.sin(time * 0.27) * 0.02, -2.82 + Math.sin(time * 0.2) * 0.035, 0.04 + Math.sin(time * 0.34) * 0.03);

        earth.rotation.y = 1.25 + localTime * 0.009;
        station.group.rotation.y = 0.42 + Math.sin(time * 0.16) * 0.02;
        // tiny figures hover and turn their visors to the sun
        tinyFigs.forEach((f, i) => {
          f.root.position.y = tinyDefs[i]!.pos[1] + Math.sin(time * 0.43 + i * 1.7) * 0.12;
          f.root.position.x = tinyDefs[i]!.pos[0] + Math.sin(time * 0.27 + i) * 0.16;
          f.root.rotation.y = tinyDefs[i]!.ry + Math.sin(time * 0.3 + i) * 0.15;
          applyPose(f, float(time * 0.8 + i * 1.4));
          const pl = plumes[i]!;
          pl.position.set(f.root.position.x, f.root.position.y + 0.95, f.root.position.z + 0.45);
          pl.material.opacity = 0.36 + Math.sin(time * 8 + i * 2) * 0.12;
        });
      },
      leave: () => leaveStage(group),
    },
  ];
}

/* ================================================================== */
/* the shooting                                                        */
/* ================================================================== */

interface CrowdMember {
  fig: Figure;
  rootZ: number;
  x: number;
  centerY: number;
  accent: SuitAccentName;
  seedClothes: number;
  phase: number;
  exhaust: THREE.Sprite;
  exhaustMat: THREE.SpriteMaterial;
  hitTime?: number;
  hitKind?: "target" | "bystander";
  burst?: number;
  retreatStart: number;
  retreatDur: number;
  tumble: number;
}

interface Puff {
  sprite: THREE.Sprite;
  start: number;
  origin: THREE.Vector3;
  vel: THREE.Vector3;
  size0: number;
  grow: number;
  opacity: number;
  life: number;
}

const CROWD_ACCENTS: SuitAccentName[] = ["blue", "teal", "steel", "violet", "gold", "red", "steel", "blue", "teal", "blue"];
const TARGET_INFO: Record<number, { burst: number; hit: number; kind: "target" | "bystander" }> = {
  3: { burst: 0, hit: 262.0, kind: "target" },
  4: { burst: 1, hit: 264.6, kind: "target" },
  5: { burst: 2, hit: 267.2, kind: "target" },
  1: { burst: 0, hit: 262.39, kind: "bystander" },
  27: { burst: 1, hit: 265.12, kind: "bystander" },
};

const FIRE_TIMES: Array<{ start: number; count: number; step: number; reloadEnd: number }> = [
  { start: 252.0, count: 10, step: 0.128, reloadEnd: 254.55 },
  { start: 254.6, count: 10, step: 0.128, reloadEnd: 257.15 },
  { start: 257.2, count: 10, step: 0.128, reloadEnd: 262.0 },
];

export function createShootShots(ctx: FilmContext): Shot<FilmContext>[] {
  const group = new THREE.Group();
  group.name = "world:shoot";
  group.visible = false;
  ctx.scene.add(group);

  addStarsAndSpace(group, 47, 1800);

  /* ----- Earth, sun, lights shared across the five shots ----- */
  const earth = earthMesh(46, { emissive: 0x07152c, emissiveIntensity: 0.62 });
  earth.position.set(0, -42, -140);
  earth.rotation.set(0.24, 2.1, 1.1);
  group.add(earth);
  addEarthHalo(group, 46, [0, -42, -140]);
  const sun = addSun(group, [-11, 2.9, -170], 7.5);
  sun.scale.setScalar(1.4);
  addGlow(group, -9.5, 1.2, -158, 0xffb066, 26, 0.34, { depthTest: true, sx: 1.5, sy: 0.55 });

  addAmbient(group, 0x21385f, 1.32);
  const keyLight = addDirectional(group, 0xffd2a2, 2.8, [-14, 9, 12], [0, 1.2, -8]);
  addDirectional(group, 0x4f83e6, 0.92, [10, 5, 10], [0, 1.2, -8]);
  addPoint(group, 0x7fc8ff, 12, [1.2, 2.8, 4.2], 8, 2);
  addPoint(group, 0xffe0c2, 26, [4.6, 3.2, 8.2], 12, 2);

  /* ----- mode groups ----- */
  const scopeGroup = new THREE.Group();
  const nearGroup = new THREE.Group();
  group.add(scopeGroup, nearGroup);

  // far station for the scope
  const farStation = buildWheelStation(scopeGroup, {
    position: [-2, 4.4, -103],
    radius: 6.2,
    rotation: [0.1, 0.24, -0.06],
    segments: 40,
    thickness: 0.7,
    depth: 1.5,
    wings: false,
    airlockAngle: 0.72,
    seed: 17,
  });
  farStation.group.updateMatrixWorld(true);
  const portalWorld = new THREE.Vector3();
  if (farStation.portalLocal) {
    portalWorld.copy(farStation.portalLocal).applyMatrix4(farStation.group.matrixWorld);
  } else {
    portalWorld.set(2.6, 8.4, -102);
  }

  // near station for the actor shots
  const nearStation = buildWheelStation(nearGroup, {
    position: [-6.6, 6.7, -34],
    radius: 2.35,
    rotation: [0.18, 0.3, -0.1],
    segments: 32,
    thickness: 0.38,
    depth: 0.85,
    wings: true,
    wingExt: 1.3,
    wingHeight: 1.6,
    airlockAngle: 0.72,
    seed: 21,
  });
  if (nearStation.doorMat) {
    nearStation.doorMat.color.setHex(0x45f09a);
    nearStation.doorMat.emissive.setHex(0x2cf08a);
    nearStation.doorGlow?.material.color.setHex(0x54ff9a);
  }
  addGlow(nearGroup, -6.6, 6.7, -33.2, 0xffddb0, 2.7, 0.25, { depthTest: true });

  /* ----- crowd of thirty delegates ----- */
  const packMat = suitPackMaterial();
  const crowd: CrowdMember[] = [];
  const ROW_Z = [-84.0, -86.4, -88.8];
  const ROW_CY = [2.5, 3.15, 3.8];
  const crowdBodies: BodyKey[] = ["crowdA", "crowdB", "crowdC", "crowdD"];
  const crowdParent = new THREE.Group();
  scopeGroup.add(crowdParent);
  const exhaustTex = streakTexture("#e6f3ff");

  for (let i = 0; i < 30; i++) {
    const r = Math.floor(i / 10);
    const c = i % 10;
    let accent: SuitAccentName = CROWD_ACCENTS[c]!;
    const seedClothes = i % 3 === 0 ? 2 : 1;
    if (i === 3) accent = "violet";
    if (i === 4) accent = "gold";
    if (i === 5) accent = "red";
    if (i === 1) accent = "teal";
    if (i === 27) accent = "teal";
    const heightM = 1.68 + ((i * 13) % 7) * 0.027;
    const fig = makeSpaceFigure(crowdBodies[(i * 7 + 3) % 4]!, accent, "opaque", getSuitPackGeometry("crowd"), packMat, {
      heightM,
      castShadow: false,
      seedClothes,
    });
    crowdParent.add(fig.root);
    fig.root.visible = false;
    const exhaustMat = new THREE.SpriteMaterial({
      map: radialTexture("rgba(255,255,255,1)", "rgba(170,215,255,0.25)", 64),
      color: 0xd8ecff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const exhaust = new THREE.Sprite(exhaustMat);
    exhaust.position.set(0, 1.02, -0.62);
    exhaust.scale.set(0.42, 1.15, 1);
    exhaust.visible = false;
    fig.root.add(exhaust);
    const info = TARGET_INFO[i];
    crowd.push({
      fig,
      rootZ: ROW_Z[r]!,
      x: -2 + (c - 4.5) * 0.95,
      centerY: ROW_CY[r]!,
      accent,
      seedClothes,
      phase: i * 1.73 + 0.4,
      exhaust,
      exhaustMat,
      hitTime: info?.hit,
      hitKind: info?.kind,
      burst: info?.burst,
      retreatStart: info ? 268.5 + (info.kind === "target" ? 0 : 0.1) + ((i * 5) % 7) * 0.05 : 268.0 + ((i * 5) % 11) * 0.07 + c * 0.035,
      retreatDur: info ? 4.9 + ((i * 3) % 5) * 0.12 : 3.6 + ((i * 7) % 6) * 0.16,
      tumble: 0.55 + ((i * 11) % 10) * 0.06,
    });
  }
  const modes: Array<VisorMode | ""> = new Array(30).fill("");
  function setMode(i: number, mode: VisorMode): void {
    if (modes[i] === mode) return;
    modes[i] = mode;
    const m = crowd[i]!;
    m.fig.setClothes(suitTexture(m.accent, mode, m.seedClothes));
  }

  // white gas puffs
  const puffTex = radialTexture("rgba(255,255,255,0.95)", "rgba(210,232,245,0.25)", 128);
  const puffs: Puff[] = [];
  const puffParent = new THREE.Group();
  scopeGroup.add(puffParent);
  function addPuff(start: number, origin: [number, number, number], vel: [number, number, number], size0: number, grow: number, opacity: number, life: number, color = 0xeef6fb): void {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: puffTex, color, transparent: true, opacity: 0, depthWrite: false, depthTest: true, toneMapped: false, blending: THREE.NormalBlending }),
    );
    sprite.visible = false;
    puffParent.add(sprite);
    puffs.push({ sprite, start, origin: new THREE.Vector3(...origin), vel: new THREE.Vector3(...vel), size0, grow, opacity, life });
  }
  for (const idx of [3, 4, 5]) {
    const info = TARGET_INFO[idx]!;
    const m = crowd[idx]!;
    const base = new THREE.Vector3(m.x, m.centerY, m.rootZ);
    const pr = rng(500 + idx);
    for (let k = 0; k < 7; k++) {
      const t = info.hit + k * 0.26 + (k > 4 ? (k - 4) * 0.65 : 0);
      const ox = (pr() - 0.5) * 0.55;
      const oy = (pr() - 0.5) * 0.48;
      const oz = 0.22 + pr() * 0.25;
      addPuff(
        t,
        [base.x + ox, base.y + oy, base.z + oz],
        [(pr() - 0.5) * 0.9 + ox * 1.2, 0.2 + (pr() - 0.5) * 0.7, 0.55 + pr() * 0.5],
        k === 0 ? 0.72 : 0.46 + pr() * 0.26,
        1.55 + pr() * 1.05,
        0.86,
        3.0 + pr() * 0.9,
      );
    }
  }
  for (const idx of [1, 27]) {
    const info = TARGET_INFO[idx]!;
    const m = crowd[idx]!;
    const base = new THREE.Vector3(m.x, m.centerY, m.rootZ);
    const pr = rng(700 + idx);
    for (let k = 0; k < 6; k++) {
      const t = info.hit + k * 0.24 + (k > 3 ? (k - 3) * 0.7 : 0);
      addPuff(
        t,
        [base.x + (pr() - 0.5) * 0.5, base.y + (pr() - 0.5) * 0.42, base.z + 0.24 + pr() * 0.2],
        [(pr() - 0.5) * 0.8, 0.15 + (pr() - 0.5) * 0.6, 0.5 + pr() * 0.4],
        0.44 + pr() * 0.24,
        1.25 + pr() * 0.8,
        0.8,
        2.7 + pr() * 0.8,
      );
    }
  }
  // a larger burst between the first and second rows: bullet through a thruster pack
  addPuff(265.1, [-1.9, 2.45, -85.9], [0.25, 0.32, 0.85], 1.05, 4.0, 0.66, 3.8);
  addPuff(265.35, [-2.25, 2.7, -85.8], [-0.2, 0.4, 0.7], 0.85, 3.0, 0.58, 3.4);
  // frozen blood blooming from cracked visors (never external sound: only what the scope shows)
  const redRng = rng(777);
  for (const idx of [3, 4, 5]) {
    const info = TARGET_INFO[idx]!;
    const m = crowd[idx]!;
    addPuff(info.hit + 0.28, [m.x + 0.04, m.centerY + 0.42, m.rootZ + 0.3], [(redRng() - 0.5) * 0.35, 0.14 + redRng() * 0.15, 0.34], 0.3, 0.72, 0.88, 2.3, 0xc8363a);
    addPuff(info.hit + 0.52, [m.x - 0.08, m.centerY + 0.36, m.rootZ + 0.32], [-0.1, 0.1, 0.38], 0.22, 0.6, 0.78, 2.2, 0xa3262d);
  }
  for (const idx of [1, 27]) {
    const info = TARGET_INFO[idx]!;
    const m = crowd[idx]!;
    addPuff(info.hit + 0.26, [m.x + 0.02, m.centerY + 0.4, m.rootZ + 0.3], [0.08, 0.12, 0.32], 0.24, 0.52, 0.8, 2.0, 0xb83238);
  }

  /* ----- Zhang and his tools for the actor shots ----- */
  const zhang = createSpaceZhang(group, true);
  zhang.figure.root.position.set(1.55, 0.55, 2.2);
  zhang.figure.root.rotation.set(0.02, Math.PI, 0);

  // a few extra pieces of debris near the vantage point, for parallax
  const extraDebris: Array<{ mesh: THREE.Mesh; base: [number, number, number]; phase: number }> = [];
  const er = rng(97);
  const extraMats = [mat(0x8d949a, { roughness: 0.55, metalness: 0.5 }), mat(0xbfbcb0, { roughness: 0.68 }), metal(0xa8864e, { roughness: 0.42, metalness: 0.6 })];
  for (let i = 0; i < 14; i++) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.05 + er() * 0.12, 0.03 + er() * 0.07, 0.06 + er() * 0.14), extraMats[i % 3]!);
    const bx = -5.5 + er() * 9.5;
    const by = 0.7 + er() * 3.2;
    const bz = 4.5 + er() * 4.5;
    mesh.position.set(bx, by, bz);
    mesh.rotation.set(er() * 3, er() * 3, er() * 3);
    nearGroup.add(mesh);
    extraDebris.push({ mesh, base: [bx, by, bz], phase: er() * 6.28 });
  }

  const W = new THREE.Vector3();

  function updateSunAndSky(time: number): void {
    const y = keyframes(time, [
      [219, 5.6],
      [232, 3.8],
      [243, 1.9],
      [252, 0.9],
      [262, 0.35],
      [270, -0.6],
      [279, -1.8],
    ]);
    sun.position.y = y;
    (sun.children[0] as THREE.Sprite).scale.setScalar(7.5 * lerp(1.0, 1.06, clamp01((time - 219) / 60)));
    earth.rotation.y = 2.1 + (time - 219) * 0.0035;
    keyLight.intensity = 2.15 + Math.sin(time * 0.23) * 0.1;
  }

  function setDoorOpen(open: boolean, time: number): void {
    const mat = farStation.doorMat;
    if (!mat) return;
    if (open) {
      mat.color.setHex(0x3df58f);
      mat.emissive.setHex(0x2bf58a);
      mat.emissiveIntensity = 2.3 + Math.sin(time * 3.1) * 0.4;
      farStation.doorGlow?.material.color.setHex(0x66ffb0);
    } else {
      mat.color.setHex(0xff4a36);
      mat.emissive.setHex(0xff2a18);
      mat.emissiveIntensity = 1.4 + Math.pow(0.5 + 0.5 * Math.sin(time * 3.6), 3) * 1.8;
      farStation.doorGlow?.material.color.setHex(0xff5a3c);
    }
  }

  function updateCrowd(t: number, time: number): void {
    const doorOpen = t >= 223.15;
    setDoorOpen(doorOpen, time);

    const hitIdxs = [1, 3, 4, 5, 27];
    for (let i = 0; i < 30; i++) {
      const m = crowd[i]!;
      const root = m.fig.root;
      const cleared = t >= 227.55;
      if (m.hitTime !== undefined) {
        if (t >= m.hitTime + 0.24) setMode(i, "cracked");
        else setMode(i, cleared ? "clear" : "opaque");
      } else {
        setMode(i, cleared ? "clear" : "opaque");
      }

      const launch = 223.2 + i * 0.104;
      const dur = 3.15 + (i % 3) * 0.22;
      const arrive = launch + dur;
      const F: [number, number, number] = [m.x, m.centerY - 0.9, m.rootZ];
      const P: [number, number, number] = [portalWorld.x, portalWorld.y - 0.9, portalWorld.z];
      const mid: [number, number, number] = [(F[0] + P[0]) / 2, (F[1] + P[1]) / 2, (F[2] + P[2]) / 2];
      const ctrl: [number, number, number] = [mid[0] + (i % 2 === 0 ? 0.7 : -0.5), mid[1] + 1.45 + (i % 4) * 0.12, mid[2] + 4.2];

      // retreat timing
      const rStart = m.retreatStart;
      const rU = clamp01((t - rStart) / m.retreatDur);

      let visible = false;
      let px = F[0];
      let py = F[1];
      let pz = F[2];
      let ry = 0;
      let rx = 0;
      let rz = 0;
      let pose: Pose = float(time + m.phase);
      let exhaustOpacity = 0;

      if (t >= launch && t < arrive) {
        // flying out of the airlock in a loose ribbon toward the formation
        visible = true;
        const u = easeInOut(clamp01((t - launch) / dur));
        const [bx, by, bz] = bezier3(P, ctrl, F, u);
        px = bx + Math.sin(time * 0.9 + m.phase) * 0.08 * (1 - u);
        py = by + Math.sin(time * 0.7 + m.phase * 1.3) * 0.07 * (1 - u);
        pz = bz;
        ry = lerp(-0.7 + (i % 3) * 0.4, 0, u);
        rz = Math.sin(Math.PI * u) * 0.16 * (i % 2 === 0 ? 1 : -1);
        pose = float(time * 1.1 + m.phase);
        pose.armR = [-1.15 + Math.sin(time + m.phase) * 0.12, 0, 0.45];
        pose.armL = [-0.85 + Math.sin(time * 0.9 + m.phase + 1) * 0.12, 0, -0.5];
        exhaustOpacity = Math.sin(Math.PI * u) * 0.8;
      } else if (t >= arrive && t < rStart) {
        // in formation, with a tiny weightless drift
        visible = true;
        const drift = cleared ? 1 : 0.6;
        px = F[0] + Math.sin(time * 0.48 + m.phase) * 0.045 * drift;
        py = F[1] + Math.cos(time * 0.41 + m.phase * 1.2) * 0.035 * drift;
        pz = F[2] + Math.sin(time * 0.37 + m.phase * 0.8) * 0.05 * drift;
        if (m.hitTime !== undefined && t >= m.hitTime) {
          const dt = t - m.hitTime;
          const kick = 1 - Math.exp(-dt * 2.3);
          const sx = Math.sin(i * 2.7 + 1.3);
          px += sx * 0.42 * kick;
          py += (0.13 + 0.07 * Math.sin(i * 1.9)) * kick - Math.min(0.3, dt * 0.035);
          pz -= 0.82 * kick;
          rx = -0.32 * kick + Math.sin(dt * 2.2) * 0.06;
          rz = (0.55 + 0.2 * sx) * kick * Math.sin(dt * 1.6 + 0.4);
          ry = sx * 0.3 * kick;
          pose = {
            lift: Math.sin(time * 1.3 + m.phase) * 0.2,
            hips: [-0.28, 0.1, 0.16 * sx],
            neck: [0.25 + Math.sin(dt * 3) * 0.15, sx * 0.25, 0.1],
            armR: [-2.0 + Math.sin(dt * 2.6) * 0.3, 0, -0.55],
            armL: [-1.72 + Math.sin(dt * 2.2 + 1) * 0.3, 0, 0.72],
            legR: [-0.85 + Math.sin(dt * 2.0) * 0.2, 0, 0.25],
            legL: [-0.35, 0, -0.28],
          };
        } else if (i === 6 && t > 269.9 && t < 274.1) {
          // the man who screams "Meteor shower!"
          const shout = smooth(clamp01((t - 269.9) / 0.4)) * (1 - smooth(clamp01((t - 273.1) / 0.8)));
          pose = float(time * 1.25 + m.phase);
          pose.armR = [-2.35 + Math.sin(time * 9) * 0.35, 0, -0.7 * shout - 0.3];
          pose.armL = [-2.2 + Math.sin(time * 9 + 1.4) * 0.35, 0, 0.75 * shout + 0.3];
          pose.legR = [-0.95 + Math.sin(time * 7) * 0.25, 0, 0.22];
          pose.legL = [-0.45 + Math.cos(time * 6.5) * 0.25, 0, -0.2];
          pose.neck = [0.05 + Math.sin(time * 8) * 0.1, Math.sin(time * 5.2) * 0.35, 0];
          rz = Math.sin(time * 2.4) * 0.14 * shout;
          ry = Math.sin(time * 3.1) * 0.22 * shout;
        }
      } else if (t >= rStart && t < rStart + m.retreatDur) {
        // everyone fires thrusters and retreats to the airlock
        visible = true;
        const u = easeInOut(rU);
        const kick = m.hitTime !== undefined ? 1 - Math.exp(-(rStart - m.hitTime) * 2.3) : 0;
        const sx = Math.sin(i * 2.7 + 1.3);
        const start: [number, number, number] = [
          F[0] + Math.sin(time * 0.48 + m.phase) * 0.045 + (m.hitTime !== undefined ? sx * 0.42 * kick : 0),
          F[1] + (m.hitTime !== undefined ? (0.13 + 0.07 * Math.sin(i * 1.9)) * kick : 0),
          F[2] + (m.hitTime !== undefined ? -0.82 * kick : 0),
        ];
        const isHit = m.hitTime !== undefined;
        const ctrl2: [number, number, number] = [(start[0] + P[0]) / 2 + (i % 2 === 0 ? 0.4 : -0.4), (start[1] + P[1]) / 2 + (isHit ? 0.3 : 0.9), (start[2] + P[2]) / 2 + (isHit ? 1.6 : 3.2)];
        const [bx, by, bz] = bezier3(start, ctrl2, P, u);
        px = bx;
        py = by + Math.sin(u * Math.PI) * 0.1;
        pz = bz;
        if (isHit) {
          // limp, tumbling, pulled along by the pack
          ry = sx * 0.35 * kick;
          rx = -0.35 * kick + Math.sin(u * 7 + m.phase) * 0.18;
          rz = (0.5 + 0.25 * sx) * kick + Math.sin(u * 5.5 + m.phase) * 0.25;
          pose = {
            lift: Math.sin(time * 1.2 + m.phase) * 0.15,
            hips: [-0.25, 0.08, 0.12 * sx],
            neck: [0.3, sx * 0.2, 0.12],
            armR: [-1.85 + Math.sin(u * 5 + m.phase) * 0.2, 0, -0.6],
            armL: [-1.6 + Math.sin(u * 4 + m.phase + 1) * 0.2, 0, 0.72],
            legR: [-0.65, 0, 0.28],
            legL: [-0.35, 0, -0.25],
          };
        } else {
          ry = Math.PI * smooth(clamp01(u * 2.6));
          rz = Math.sin(u * 5 + m.phase) * 0.06;
          pose = float(time * 1.15 + m.phase);
          pose.armR = [-1.35, 0, 0.35];
          pose.armL = [-1.15, 0, -0.4];
          pose.hips = [-0.35 + Math.sin(time * 1.2 + m.phase) * 0.05, 0, 0];
          pose.neck = [0.25, 0, 0];
        }
        exhaustOpacity = (0.55 + 0.25 * Math.sin(time * 23 + m.phase * 2.1)) * Math.min(1, Math.sin(clamp01(rU) * Math.PI) * 2.2);
      }

      root.visible = visible;
      if (visible) {
        root.position.set(px, py, pz);
        root.rotation.set(rx, ry, rz);
        applyPose(m.fig, pose);
        m.exhaust.visible = exhaustOpacity > 0.02;
        m.exhaustMat.opacity = exhaustOpacity;
      } else {
        m.exhaust.visible = false;
      }
    }

    // gas clouds: only visible inside the observation window
    for (const p of puffs) {
      const age = t - p.start;
      if (age < 0 || age > p.life) {
        p.sprite.visible = false;
        continue;
      }
      p.sprite.visible = true;
      const u = age / p.life;
      const expand = 1 - Math.exp(-age * 1.4);
      const sz = p.size0 + p.grow * expand;
      p.sprite.position.set(
        p.origin.x + p.vel.x * age * (1 + age * 0.08) + Math.sin(age * 0.9 + p.start) * 0.08,
        p.origin.y + p.vel.y * age + Math.sin(age * 1.1 + p.origin.x) * 0.06,
        p.origin.z + p.vel.z * age * (1 + age * 0.22),
      );
      p.sprite.scale.set(sz * 1.1, sz, 1);
      const mat = p.sprite.material as THREE.SpriteMaterial;
      mat.opacity = Math.pow(1 - u, 1.15) * p.opacity * (0.72 + 0.28 * Math.sin(age * 7 + p.start * 3));
    }
  }

  function setActorMode(on: boolean): void {
    scopeGroup.visible = !on;
    nearGroup.visible = on;
    zhang.figure.root.visible = on;
    zhang.gauntlet.visible = on && zhang.gauntlet.visible;
    zhang.pistol.group.visible = on && zhang.pistol.group.visible;
    zhang.floatingGauntlet.visible = false;
    zhang.looseScope.visible = false;
    zhang.looseMag.visible = false;
    (zhang.flashGlow.material as THREE.SpriteMaterial).opacity = 0;
    (zhang.flashCore.material as THREE.SpriteMaterial).opacity = 0;
    (zhang.flashPlane.material as THREE.MeshBasicMaterial).opacity = 0;
    (zhang.flashPlane2.material as THREE.MeshBasicMaterial).opacity = 0;
    zhang.flashLight.intensity = 0;
  }

  function setScopeCamera(t: number, mode: "targets" | "aim" | "impact"): void {
    if (mode === "impact") {
      const u = smooth(clamp01((t - 262.0) / 17));
      const fov = 8.55 + u * 0.55;
      setCamera(
        ctx,
        [-2.0 + Math.sin(t * 0.9) * 0.035, 3.6 + Math.sin(t * 1.7) * 0.055, lerp(1.9, -1.6, u)],
        [-2.0 + Math.sin(t * 0.6) * 0.12, 3.95 + Math.sin(t * 1.1) * 0.08, -88],
        fov,
        Math.sin(t * 0.7) * 0.012,
      );
    } else {
      const aimBoost = mode === "aim" ? 1 : 0;
      setCamera(
        ctx,
        [-2.0 + Math.sin(t * 0.62) * (0.035 + aimBoost * 0.02), 3.6 + Math.sin(t * 0.95) * (0.025 + aimBoost * 0.02), 2.0],
        [-2.0 + Math.sin(t * 0.4) * 0.05, 3.95 + Math.sin(t * 0.75) * 0.035, -100],
        8.6,
        Math.sin(t * 0.37) * 0.006,
      );
    }
  }

  /* ---------- shared scope shot factory ---------- */
  function makeScopeShot(id: string, start: number, end: number, mode: "targets" | "aim" | "impact"): Shot<FilmContext> {
    return {
      id,
      start,
      end,
      enter: () => {
        enterStage(ctx, group, 0x02050d);
        setActorMode(false);
        zhang.gauntlet.visible = false;
        zhang.pistol.group.visible = false;
        setScopeCamera(start, mode);
      },
      update: ({ localTime, time }) => {
        void localTime;
        updateSunAndSky(time);
        setScopeCamera(time, mode);
        updateCrowd(time, time);
      },
      leave: () => leaveStage(group),
    };
  }

  /* ---------- prep: bare hand, pistol, scope, magazines ---------- */
  const prepShot: Shot<FilmContext> = {
    id: "shoot-prep",
    start: 232,
    end: 243,
    enter: () => {
      enterStage(ctx, group, 0x02050d);
      scopeGroup.visible = false;
      nearGroup.visible = true;
      zhang.figure.root.visible = true;
      zhang.gauntlet.visible = true;
      zhang.pistol.group.visible = false;
      zhang.pistol.scope.visible = false;
      zhang.floatingGauntlet.visible = false;
      zhang.looseScope.visible = false;
      zhang.looseMag.visible = false;
      zhang.figure.root.position.set(2.05, 2.2, 3.85);
      zhang.figure.root.rotation.set(0.02, Math.PI, 0);
      setCamera(ctx, [4.46, 2.95, 9.16], [-2.75, 3.85, -22], 34);
    },
    update: ({ localTime, time }) => {
      const camPos = keyframes3(localTime, [
        [0, [4.47, 2.96, 9.18]],
        [11, [3.74, 2.8, 8.26]],
      ]);
      const camTgt = keyframes3(localTime, [
        [0, [-2.75, 3.85, -22]],
        [11, [-2.68, 3.96, -24]],
      ]);
      setCamera(
        ctx,
        [camPos[0] + Math.sin(time * 0.35) * 0.015, camPos[1] + Math.sin(time * 0.5) * 0.012, camPos[2]],
        camTgt,
        34 - smooth(clamp01(localTime / 11)) * 3.2,
        Math.sin(time * 0.24) * 0.005,
      );
      updateSunAndSky(time);

      // gauntlet comes off; then pistol, scope, magazine
      const gloveOff = smooth(clamp01((localTime - 0.75) / 0.8));
      if (localTime >= 1.5) {
        if (zhang.floatingGauntlet.visible === false && localTime < 1.62) {
          zhang.figure.anchors.handR.getWorldPosition(W);
          zhang.floatingGauntlet.position.copy(W);
          zhang.floatingGauntlet.visible = true;
        }
        zhang.gauntlet.visible = localTime < 1.55;
      } else {
        zhang.gauntlet.visible = true;
        zhang.floatingGauntlet.visible = false;
      }
      if (zhang.floatingGauntlet.visible) {
        const dt = localTime - 1.5;
        zhang.floatingGauntlet.position.set(W.x + 0.3 * dt + 0.15 * Math.sin(dt), W.y + 0.12 * dt, W.z + 0.95 * dt);
        zhang.floatingGauntlet.rotation.set(dt * 0.6, dt * 0.9, 0.3 + dt * 1.1);
      }

      const drawU = smooth(clamp01((localTime - 2.55) / 1.15));
      const attachU = smooth(clamp01((localTime - 4.55) / 0.75));
      const magU = smooth(clamp01((localTime - 5.75) / 0.9));
      const raiseU = smooth(clamp01((localTime - 8.7) / 1.8));
      const pistolVisible = localTime >= 3.62;
      zhang.pistol.group.visible = pistolVisible;
      zhang.looseScope.visible = localTime >= 3.95 && localTime < 5.3;
      zhang.looseMag.visible = localTime >= 5.15 && localTime < 6.55;
      zhang.pistol.scope.visible = localTime >= 5.28;

      // pose: float, reach to hip, two-handed work, then raise to aim
      const p = float(time * 0.82 + 0.8);
      p.hips = [-0.14 + Math.sin(time * 0.4) * 0.04, Math.sin(time * 0.33) * 0.08, 0.03];
      // right hand: drift -> hip -> grip -> low ready -> aim
      const aimPitch = -0.02;
      const readyR: [number, number, number] = [-Math.PI / 2 + 0.14, 0.02, 0.14];
      const aimR: [number, number, number] = [-Math.PI / 2 + aimPitch, 0.02, 0.1];
      const holdR: [number, number, number] = [-1.28, 0.02, 0.28];
      const readyBlend = smooth(clamp01((localTime - 7.15) / 1.4));
      let armR: [number, number, number];
      if (localTime < 3.75) {
        const u = smooth(clamp01((localTime - 2.55) / 1.2));
        const hipW = smooth(clamp01((localTime - 0.2) / 2.2));
        if (u <= 0) {
          armR = [lerp(-0.9, 0.05, hipW), 0, lerp(0.3, -0.14, hipW)];
        } else {
          armR = [lerp(0.05, holdR[0], u), 0, lerp(-0.14, holdR[2], u)];
        }
      } else {
        const work = Math.sin(localTime * 2.4) * 0.012 * (1 - readyBlend);
        const baseR: [number, number, number] = [holdR[0] + work, 0, holdR[2]];
        const midR: [number, number, number] = [lerp(baseR[0], readyR[0], readyBlend), 0.02, lerp(baseR[2], readyR[2], readyBlend)];
        armR = [lerp(midR[0], aimR[0], raiseU), 0.02, lerp(midR[2], aimR[2], raiseU)];
      }
      // left hand assists with scope then magazine, then joins the grip
      let armL: [number, number, number];
      if (localTime < 3.9) {
        armL = [lerp(-0.55, -0.9, gloveOff), 0, lerp(-0.44, -0.1, gloveOff)];
      } else if (localTime < 7.15) {
        const w = Math.sin(clamp01((localTime - 3.9) / 3.25) * Math.PI);
        armL = [lerp(-0.9, -1.28, w), 0, lerp(-0.1, 0.36, w)];
      } else {
        const rl: [number, number, number] = [lerp(-0.9, readyR[0], readyBlend), 0.02, lerp(-0.1, -0.26, readyBlend)];
        armL = [lerp(rl[0], aimR[0], raiseU), 0.02, lerp(rl[2], -0.3, raiseU)];
      }
      p.armR = armR;
      p.armL = armL;
      p.neck = [0.26 - smooth(clamp01((localTime - 6.6) / 1.2)) * 0.2, Math.sin(time * 0.4) * 0.08 + 0.06, 0];
      applyPose(zhang.figure, p);
      zhang.figure.root.position.set(2.05 + Math.sin(time * 0.33) * 0.05, 2.2 + Math.sin(time * 0.5) * 0.05, 3.85);
      zhang.figure.root.rotation.set(0.02 + Math.sin(time * 0.3) * 0.015, Math.PI + Math.sin(time * 0.24) * 0.03, 0.02 + Math.sin(time * 0.36) * 0.03);

      // tiny breathing bob for the other two actors (debris)
      extraDebris.forEach((d) => {
        d.mesh.position.set(d.base[0] + Math.sin(time * 0.3 + d.phase) * 0.1, d.base[1] + Math.cos(time * 0.25 + d.phase) * 0.08, d.base[2]);
        d.mesh.rotation.set(d.phase + time * 0.11, d.phase * 1.4 + time * 0.08, d.phase * 0.7 + time * 0.09);
      });
      void attachU;
      void magU;
    },
    leave: () => leaveStage(group),
  };

  /* ---------- fire: three magazines, thirty flashes, silence ---------- */
  const fireShot: Shot<FilmContext> = {
    id: "shoot-fire",
    start: 252,
    end: 262,
    enter: () => {
      enterStage(ctx, group, 0x02050d);
      scopeGroup.visible = false;
      nearGroup.visible = true;
      zhang.figure.root.visible = true;
      zhang.gauntlet.visible = false;
      zhang.pistol.group.visible = true;
      zhang.pistol.scope.visible = true;
      zhang.floatingGauntlet.visible = false;
      zhang.looseScope.visible = false;
      zhang.looseMag.visible = false;
      zhang.figure.root.position.set(2.05, 2.2, 3.85);
      zhang.figure.root.rotation.set(0.02, Math.PI, 0);
      setCamera(ctx, [4.48, 2.96, 9.2], [-2.75, 3.9, -22], 34);
    },
    update: ({ localTime, time }) => {
      const t = 252 + localTime;
      const camPos = keyframes3(localTime, [
        [0, [4.49, 2.97, 9.22]],
        [10, [3.72, 2.8, 8.26]],
      ]);
      const camTgt = keyframes3(localTime, [
        [0, [-2.75, 3.9, -22]],
        [10, [-2.68, 4.02, -24]],
      ]);
      // firing envelope
      let flash = 0;
      let kick = 0;
      for (const b of FIRE_TIMES) {
        for (let k = 0; k < b.count; k++) {
          const st = b.start + k * b.step;
          const dt = t - st;
          if (dt >= 0 && dt < 0.07) flash = Math.max(flash, 1 - dt / 0.07);
          if (dt >= 0 && dt < 0.2) kick = Math.max(kick, Math.exp(-dt * 16));
        }
      }
      // magazine change lowers the left hand and tilts the pistol
      let reloading = 0;
      for (const b of [FIRE_TIMES[0]!, FIRE_TIMES[1]!]) {
        const rs = b.start + b.count * b.step + 0.06;
        const re = b.reloadEnd - 0.05;
        reloading = Math.max(reloading, Math.sin(clamp01((t - rs) / (re - rs)) * Math.PI));
      }
      const shake = 0.01 + kick * 0.035;
      setCamera(
        ctx,
        [camPos[0] + Math.sin(time * 53) * shake, camPos[1] + Math.sin(time * 47) * shake * 0.7, camPos[2] + kick * 0.05],
        [camTgt[0] + Math.sin(time * 61) * shake * 0.8, camTgt[1] + kick * 0.05, camTgt[2]],
        34 - smooth(clamp01(localTime / 10)) * 3.5,
        Math.sin(time * 0.4) * 0.004 + kick * 0.004,
      );
      updateSunAndSky(t);

      const p = float(time * 0.7 + 1.2);
      p.hips = [-0.16 + Math.sin(time * 0.4) * 0.03 + kick * 0.03, 0.03, 0];
      p.neck = [0.04 - kick * 0.02, 0.03, 0];
      p.armR = [-Math.PI / 2 - 0.02 - kick * 0.085, 0.02, 0.1 + reloading * 0.04];
      p.armL = [
        -Math.PI / 2 - 0.02 - kick * 0.06 - reloading * 0.5 + 0.08 * Math.sin(time * 0.8),
        0.02,
        -0.3 + reloading * 0.3,
      ];
      p.legR = [-0.5 + Math.sin(time * 0.5) * 0.08, 0, 0.14];
      p.legL = [-0.24 + Math.sin(time * 0.5 + 1.2) * 0.08, 0, -0.16];
      applyPose(zhang.figure, p);
      zhang.figure.root.position.set(2.05 + kick * 0.035, 2.2 + Math.sin(time * 0.5) * 0.035, 3.85 + kick * 0.085);
      zhang.figure.root.rotation.set(0.02 - kick * 0.045 + Math.sin(time * 0.33) * 0.012, Math.PI + Math.sin(time * 0.25) * 0.02, 0.02 + Math.sin(time * 0.36) * 0.03 - kick * 0.012);

      // muzzle flash (visible light, no sound)
      const fm = zhang.flashGlow.material as THREE.SpriteMaterial;
      const cm = zhang.flashCore.material as THREE.SpriteMaterial;
      const pm = zhang.flashPlane.material as THREE.MeshBasicMaterial;
      const pm2 = zhang.flashPlane2.material as THREE.MeshBasicMaterial;
      fm.opacity = flash * 0.95;
      cm.opacity = flash;
      pm.opacity = flash * 0.95;
      pm2.opacity = flash * 0.85;
      zhang.flashGlow.scale.setScalar(6.5 + flash * 10.0);
      zhang.flashCore.scale.setScalar(3.0 + flash * 4.4);
      zhang.flashPlane.scale.set(0.45 + flash * 0.85, 0.7 + flash * 0.6, 1);
      zhang.flashPlane2.scale.set((0.45 + flash * 0.85) * 0.92, (0.7 + flash * 0.6) * 0.72, 1);
      zhang.flashLight.intensity = flash * 20;

      extraDebris.forEach((d) => {
        d.mesh.position.set(d.base[0] + Math.sin(time * 0.3 + d.phase) * 0.1, d.base[1] + Math.cos(time * 0.25 + d.phase) * 0.08, d.base[2]);
        d.mesh.rotation.set(d.phase + time * 0.11, d.phase * 1.4 + time * 0.08, d.phase * 0.7 + time * 0.09);
      });
    },
    leave: () => leaveStage(group),
  };

  /* ---------- scope shots, in story order ---------- */
  const targetsShot = makeScopeShot("shoot-targets", 219, 232, "targets");
  const aimShot = makeScopeShot("shoot-aim", 243, 252, "aim");
  const impactShot = makeScopeShot("shoot-impact", 262, 279, "impact");

  return [targetsShot, prepShot, aimShot, fireShot, impactShot];
}

/* ================================================================== */
/* coda — drifting home under a meteor shower                          */
/* ================================================================== */

export function createAftermathShot(ctx: FilmContext): Shot<FilmContext>[] {
  const group = new THREE.Group();
  group.name = "world:aftermath";
  group.visible = false;
  ctx.scene.add(group);

  addStarsAndSpace(group, 61, 2000);
  const earth = earthMesh(28, { emissive: 0x0a223f, emissiveIntensity: 0.9 });
  earth.position.set(0, -30, -24);
  earth.rotation.set(0.32, 2.35, 0.62);
  group.add(earth);
  addEarthHalo(group, 28, [0, -30, -24]);
  // last ember of the sunset on the horizon
  addGlow(group, 13, -2.8, -46, 0xff9a58, 22, 0.36, { depthTest: true, sx: 1.6, sy: 0.5 });
  addGlow(group, -10, -3.5, -46, 0x3a6ad0, 26, 0.18, { depthTest: true, sx: 1.4, sy: 0.5 });
  // the far-off station, now just a bright speck
  const farStation = buildWheelStation(group, {
    position: [-12.5, 6.8, -38],
    radius: 2.2,
    rotation: [0.2, 0.35, -0.1],
    segments: 28,
    thickness: 0.3,
    depth: 0.6,
    wings: true,
    wingExt: 1.0,
    wingHeight: 1.2,
    airlockAngle: 0.68,
    seed: 31,
  });
  if (farStation.doorMat) {
    farStation.doorMat.color.setHex(0x3df58f);
    farStation.doorMat.emissive.setHex(0x2bf58a);
  }
  addGlow(group, -12.5, 6.8, -37.2, 0xffddb0, 2.2, 0.28, { depthTest: true });
  // afterglow behind the station
  addGlow(group, -11.5, 6.2, -44, 0xffa468, 15, 0.25, { depthTest: true, sx: 1.3, sy: 0.6 });

  addAmbient(group, 0x243b63, 1.25);
  addDirectional(group, 0xffc896, 1.35, [10, 5, 10], [0, 1.4, 0]);
  addDirectional(group, 0x5a8eea, 1.35, [-9, -3, 9], [0, 1.4, 0]);

  const zhang = createSpaceZhang(group, false);
  zhang.gauntlet.visible = true;
  zhang.pistol.group.visible = false;
  zhang.figure.root.position.set(2.0, 0.62, 1.45);
  zhang.figure.root.rotation.set(0.02, -2.35, 0.05);

  // thruster plume for the two gentle burns
  const thrusterMat = new THREE.MeshBasicMaterial({ map: streakTexture("#e6f3ff"), color: 0xd9ecff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const thrusterPlume = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 2.1), thrusterMat);
  thrusterPlume.position.set(0, 1.02, -1.2);
  thrusterPlume.rotation.x = Math.PI / 2;
  zhang.figure.root.add(thrusterPlume);
  const thrusterGlow = addGlow(zhang.figure.root, 0, 1.02, -0.42, 0xbfe0ff, 1.1, 0, { depthTest: true });

  // the meteor shower he named
  interface ShowerStreak {
    mesh: THREE.Mesh;
    start: number;
    dur: number;
    from: [number, number];
    dir: [number, number];
    len: number;
    angle: number;
    size: number;
  }
  const streaks: ShowerStreak[] = [];
  const sr = rng(113);
  const showerDefs: Array<[number, number, number, number, number]> = [
    [295.2, 0.95, 9.0, 10.5, -0.82],
    [295.9, 0.8, -6.0, 11.8, -0.72],
    [297.1, 1.0, 11.5, 8.6, -0.86],
    [298.4, 0.85, 2.0, 12.6, -0.78],
    [299.6, 1.0, -10.0, 9.2, -0.68],
    [300.8, 0.8, 7.0, 13.0, -0.8],
    [301.9, 1.0, -2.5, 11.2, -0.75],
    [303.1, 0.85, 13.0, 9.8, -0.88],
    [304.4, 0.95, -8.0, 12.2, -0.7],
    [305.8, 0.8, 4.5, 10.0, -0.8],
    [307.2, 1.0, 14.0, 12.0, -0.84],
    [308.4, 0.9, -4.0, 9.4, -0.74],
  ];
  for (const [st, dur, sx, sy, ang] of showerDefs) {
    const mesh = makeStreak(0xfff0d2);
    mesh.scale.set(1.7, 1.8 + sr() * 0.8, 1);
    mesh.visible = false;
    mesh.renderOrder = 2;
    group.add(mesh);
    streaks.push({
      mesh,
      start: st,
      dur,
      from: [sx, sy],
      dir: [ang, -Math.sqrt(1 - ang * ang)],
      len: 14 + sr() * 6,
      angle: Math.atan2(-Math.sqrt(1 - ang * ang), ang) - Math.PI / 2,
      size: 1,
    });
  }

  return [
    {
      id: "aftermath",
      start: 279,
      end: 318,
      enter: () => {
        enterStage(ctx, group, 0x02050d);
        zhang.figure.root.position.set(2.0, 0.62, 1.45);
        zhang.figure.root.rotation.set(0.02, -2.35, 0.05);
        setCamera(ctx, [-0.2, 2.45, 11.6], [0.4, 1.9, -2.0], 40);
      },
      update: ({ localTime, time }) => {
        const t = 279 + localTime;
        // camera pulls away as he becomes a speck
        const camPos = keyframes3(localTime, [
          [0, [-0.15, 2.45, 11.6]],
          [12, [0.0, 2.8, 17.0]],
          [26, [0.1, 3.6, 29.0]],
          [39, [0.15, 4.4, 38.5]],
        ]);
        const camTgt = keyframes3(localTime, [
          [0, [0.35, 1.95, -2.0]],
          [12, [0.2, 2.2, -8.0]],
          [26, [0.0, 2.9, -16.0]],
          [39, [0.0, 3.4, -22.0]],
        ]);
        setCamera(
          ctx,
          [camPos[0] + Math.sin(time * 0.2) * 0.04, camPos[1] + Math.sin(time * 0.31) * 0.025, camPos[2]],
          camTgt,
          40 - smooth(clamp01(localTime / 39)) * 2.0,
          Math.sin(time * 0.19) * 0.008 + 0.02,
        );
        earth.rotation.y = 2.7 + localTime * 0.0065;

        // Zhang drifts, looks at the Earth, then toward the unseen base
        const lookHome = smooth(clamp01((localTime - 0.6) / 2.2)) * (1 - smooth(clamp01((localTime - 13.8) / 3.0)));
        const lookAhead = smooth(clamp01((localTime - 15.5) / 3.2));
        const p = poseForFloatingZhang(time * 0.82 + 3.0, "after");
        p.neck = [
          0.3 - lookAhead * 0.22 + Math.sin(time * 0.37) * 0.04,
          0.1 - lookHome * 0.12 + lookAhead * 0.1 + Math.sin(time * 0.3) * 0.05,
          lookHome * 0.04,
        ];
        p.armR = [-0.52 + Math.sin(time * 0.55) * 0.07, 0, 0.36];
        p.armL = [-0.46 + Math.sin(time * 0.5 + 1.5) * 0.07, 0, -0.42];
        applyPose(zhang.figure, p);

        // two thruster burns push him toward the distant base
        const burn1 = clamp01((localTime - 8.2) / 1.2) * (1 - smooth(clamp01((localTime - 10.2) / 1.5)));
        const burn2 = smooth(clamp01((localTime - 21.0) / 1.2)) * (1 - smooth(clamp01((localTime - 25.0) / 2.4)));
        const burn = Math.max(burn1, burn2 * 0.8);
        const driftU = smooth(clamp01((localTime - 8.2) / 30));
        // path from near (2.0,0.62,1.45) toward the left/back of the frame
        const px = lerp(2.0, -2.6, driftU) + Math.sin(time * 0.3) * 0.05;
        const py = lerp(0.62, -0.1, driftU) + Math.sin(time * 0.45) * 0.06;
        const pz = lerp(1.45, -6.5, driftU);
        zhang.figure.root.position.set(px, py, pz);
        zhang.figure.root.rotation.set(0.02 + driftU * 0.05, -2.35 + driftU * 0.25 + Math.sin(time * 0.24) * 0.04, 0.05 + driftU * 0.06);
        thrusterMat.opacity = burn * (0.62 + Math.sin(time * 21) * 0.16);
        thrusterGlow.material.opacity = burn * (0.5 + Math.sin(time * 19) * 0.12);
        thrusterPlume.visible = burn > 0.01;
        thrusterGlow.visible = burn > 0.01;

        // distant station lights
        farStation.group.rotation.y = 0.35 + Math.sin(time * 0.15) * 0.02;

        // shooting stars — each one traced from its own absolute start time
        for (const s of streaks) {
          const age = t - s.start;
          if (age < 0 || age > s.dur) {
            s.mesh.visible = false;
            continue;
          }
          s.mesh.visible = true;
          const u = clamp01(age / s.dur);
          const travel = easeInOut(u);
          s.mesh.position.set(
            s.from[0] + s.dir[0] * s.len * (travel - 0.45),
            s.from[1] + s.dir[1] * s.len * (travel - 0.45),
            -34,
          );
          s.mesh.rotation.z = s.angle;
          const mat = s.mesh.material as THREE.MeshBasicMaterial;
          mat.opacity = Math.pow(Math.sin(Math.PI * u), 1.2) * 0.92;
          const sc = 0.55 + Math.sin(Math.PI * u) * 0.65;
          s.mesh.scale.set(s.size * sc, 2.0 + Math.sin(Math.PI * u) * 1.1, 1);
        }
      },
      leave: () => leaveStage(group),
    },
  ];
}

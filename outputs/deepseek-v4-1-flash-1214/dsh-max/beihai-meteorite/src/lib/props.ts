import * as THREE from "three";
import { voxelModel, type Figure } from "@agentbench/voxel-kit";
import { UNIT_BOX, addBox, mat, matEmissive, matBasic, lerp, clamp01 } from "./util";

/* ————————————————————————————————————————————————————————————————
   Figure-mounted props. All dimensions are in figure-space pixels
   (32 px = standing figure height), so they inherit the rig's scale.
   ———————————————————————————————————————————————————————————————— */

const PISTOL_PALETTE: Record<string, number> = {
  "#": 0x22262c,
  s: 0x56606a,
  g: 0x4a3728,
};

const PISTOL_LAYERS = [
  [
    ".....#.......",
    "..###########",
    "..##ssssss###",
    "..###########",
    "..###..####..",
    "..gg...##....",
    "..g##........",
    "..g##........",
    "..###........",
    "...##........",
  ],
  [
    ".....#.......",
    "..###########",
    "..##ssssss###",
    "..###########",
    "..###..####..",
    "..gg...##....",
    "..g##........",
    "..g##........",
    "..###........",
    "...##........",
  ],
  [
    ".....#.......",
    "..###########",
    "..##ssssss###",
    "..###########",
    "..###..####..",
    "..gg...##....",
    "..g##........",
    "..g##........",
    "..###........",
    "...##........",
  ],
];

export interface PistolRig {
  group: THREE.Group;
  scope: THREE.Group;
  flash: THREE.Group;
  flashLight: THREE.PointLight;
  /** muzzle position in the pistol group's local (figure-px) frame */
  muzzle: THREE.Vector3;
  /** scope installed position in group local frame */
  scopeHome: THREE.Vector3;
}

/** Voxel pistol (barrel along +Z, grip along -Y) with magnetic scope and muzzle flash. */
export function createPistolRig(): PistolRig {
  const group = new THREE.Group();
  group.name = "prop:pistol";

  const geo = voxelModel({
    palette: PISTOL_PALETTE,
    layers: PISTOL_LAYERS,
    axis: "x",
    voxel: 0.3,
  });
  const metal = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.42,
    metalness: 0.62,
  });
  const body = new THREE.Mesh(geo, metal);
  body.position.set(0, 0.55, 1.05);
  body.castShadow = true;
  group.add(body);

  // — scope —
  const scope = new THREE.Group();
  scope.name = "prop:scope";
  const scopeHome = new THREE.Vector3(0, 2.6, 0.55);
  scope.position.copy(scopeHome);
  group.add(scope);
  const gunMetal = mat(0x2b3037, { roughness: 0.35, metalness: 0.7 });
  const gunDark = mat(0x14171b, { roughness: 0.5, metalness: 0.45 });
  const lens = matEmissive(0x77d7e4, 1.4, { roughness: 0.25 });
  addBox(scope, gunDark, [0.46, 0.26, 1.0], [0, -0.42, 0.0]);
  addBox(scope, gunMetal, [0.58, 0.58, 1.9], [0, 0, 0]);
  addBox(scope, gunMetal, [0.72, 0.72, 0.22], [0, 0, -0.82]);
  addBox(scope, gunMetal, [0.74, 0.74, 0.22], [0, 0, 0.82]);
  addBox(scope, gunMetal, [0.34, 0.34, 0.3], [0, 0.32, 0.55]);
  addBox(scope, gunMetal, [0.34, 0.34, 0.3], [0, 0.32, -0.55]);
  addBox(scope, lens, [0.44, 0.44, 0.05], [0, 0, 0.94]);
  addBox(scope, matEmissive(0xaeedf2, 0.9, { roughness: 0.2 }), [0.4, 0.4, 0.05], [0, 0, -0.94]);

  // — muzzle flash (voxel star of emissive cubes) —
  const flash = new THREE.Group();
  flash.name = "prop:muzzle-flash";
  flash.position.set(0, 1.0, 3.1);
  group.add(flash);
  const flashMat = new THREE.MeshBasicMaterial({
    color: 0xffd590,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  addBox(flash, flashMat, [0.55, 0.55, 1.9], [0, 0, 0.85]);
  addBox(flash, flashMat, [1.9, 0.34, 0.8], [0, 0, 0.35]);
  addBox(flash, flashMat, [0.34, 1.7, 0.8], [0, 0, 0.35]);
  addBox(flash, flashMat, [0.9, 0.9, 0.35], [0, 0, 0.05]);
  const flashCore = matBasic(0xfff5d8, { transparent: true, opacity: 1 });
  addBox(flash, flashCore, [0.42, 0.42, 0.42], [0, 0, 0.08]);
  const flashLight = new THREE.PointLight(0xffb45c, 0, 6, 2);
  flashLight.position.set(0, 0, 0.8);
  flash.add(flashLight);
  flash.visible = false;

  return { group, scope, flash, flashLight, muzzle: new THREE.Vector3(0, 1.0, 3.25), scopeHome };
}

/** Set the muzzle flash brightness 0..1 and size; drives both star and light. */
export function setPistolFlash(rig: PistolRig, intensity: number, seed = 1): void {
  const v = clamp01(intensity);
  if (v <= 0.005) {
    rig.flash.visible = false;
    rig.flashLight.intensity = 0;
    return;
  }
  rig.flash.visible = true;
  // chunky random-ish star scale per shot
  const s = (0.72 + 0.4 * Math.abs(Math.sin(seed * 12.9898))) * 1.55;
  rig.flash.scale.set(s * (0.8 + 0.4 * v), s * (0.8 + 0.4 * v), 0.9 + v * 1.0);
  rig.flash.rotation.z = seed * 1.7;
  rig.flashLight.intensity = 28 * v;
}

/** Scope-tube state: 0 = hovering above the rail, 1 = snapped home. */
export function setScopeInstall(rig: PistolRig, progress: number, t = 0): void {
  const p = clamp01(progress);
  const home = rig.scopeHome;
  rig.scope.visible = p > 0.001 || t > 0;
  if (p <= 0.001) {
    rig.scope.position.set(home.x + Math.sin(t * 1.3) * 0.2, home.y + 1.9 + Math.sin(t * 1.7) * 0.14, home.z + 0.15);
    rig.scope.rotation.set(Math.sin(t * 0.9) * 0.25, 0.3, Math.sin(t * 1.1) * 0.2);
    return;
  }
  const e = p * p * (3 - 2 * p);
  rig.scope.position.set(home.x, lerp(home.y + 1.9, home.y, e), lerp(home.z + 0.15, home.z, e));
  rig.scope.rotation.set(lerp(0.25, 0, e), lerp(0.3, 0, e), lerp(0.2, 0, e));
}

/* ————————————————————— EVA backpack & thruster plumes ————————————————————— */

export interface BackpackRig {
  group: THREE.Group;
  jets: THREE.Group;
  jetPlumes: THREE.Mesh[];
  jetGlow: THREE.PointLight;
}

export function attachBackpack(figure: Figure): BackpackRig {
  const group = new THREE.Group();
  group.name = "prop:life-support-pack";
  // back anchor sits at torso back centre; -Z is behind the figure
  group.position.set(0, 0.4, -1.2);
  figure.anchors.back.add(group);

  const shell = mat(0xdde5e8, { roughness: 0.65, metalness: 0.08 });
  const shellShade = mat(0xa9b7be, { roughness: 0.7, metalness: 0.12 });
  const dark = mat(0x242b32, { roughness: 0.55, metalness: 0.35 });
  const blue = mat(0x3d86b2, { roughness: 0.55, metalness: 0.2 });
  const led = matEmissive(0x8fe8ef, 1.8, { roughness: 0.3 });

  // main housing
  addBox(group, shell, [6.6, 8.4, 2.4], [0, 0.2, -0.9]);
  addBox(group, shellShade, [6.8, 1.1, 2.6], [0, -3.3, -0.9]);
  addBox(group, shellShade, [6.8, 0.9, 2.6], [0, 3.8, -0.9]);
  addBox(group, blue, [6.7, 0.55, 2.5], [0, 1.9, -0.9]);
  addBox(group, dark, [4.4, 2.2, 0.5], [0, -1.2, -2.25]);
  addBox(group, led, [1.2, 0.5, 0.22], [-1.1, 0.3, -2.45]);
  addBox(group, matEmissive(0xe6b35e, 1.5), [0.5, 0.5, 0.22], [0.9, 0.3, -2.45]);
  addBox(group, matEmissive(0x7fe0c2, 1.2), [0.5, 0.5, 0.22], [1.6, 0.3, -2.45]);
  // antenna
  addBox(group, dark, [0.35, 2.2, 0.35], [-2.7, 5.2, -1.0]);
  addBox(group, dark, [0.9, 0.45, 0.45], [-2.7, 4.1, -1.0]);

  // thruster nozzles (two on lower pack)
  addBox(group, dark, [1.15, 1.15, 1.4], [-2.0, -4.6, -1.1]);
  addBox(group, dark, [1.15, 1.15, 1.4], [2.0, -4.6, -1.1]);
  addBox(group, mat(0x4c555d, { metalness: 0.5, roughness: 0.4 }), [0.8, 0.8, 0.5], [-2.0, -5.25, -1.1]);
  addBox(group, mat(0x4c555d, { metalness: 0.5, roughness: 0.4 }), [0.8, 0.8, 0.5], [2.0, -5.25, -1.1]);

  // thruster plume (voxel-styled stacked puffs pointing -Z behind the figure)
  const jets = new THREE.Group();
  jets.position.set(0, -4.6, -1.6);
  jets.visible = false;
  group.add(jets);
  const plumeMat = new THREE.MeshBasicMaterial({
    color: 0xe9f3f5,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
  });
  const plumeMat2 = new THREE.MeshBasicMaterial({
    color: 0xb9d8e2,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const plumeMat3 = new THREE.MeshBasicMaterial({
    color: 0x8ec8df,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const plumeMeshes: THREE.Mesh[] = [];
  for (const sx of [-2.0, 2.0]) {
    const p1 = addBox(jets, plumeMat, [0.85, 0.85, 1.5], [sx, 0, -0.8]);
    const p2 = addBox(jets, plumeMat2, [1.1, 1.1, 2.0], [sx, 0, -2.3]);
    const p3 = addBox(jets, plumeMat3, [1.5, 1.5, 2.6], [sx, 0, -4.2]);
    const p4 = addBox(jets, plumeMat3, [2.0, 2.0, 1.8], [sx, 0, -6.0]);
    plumeMeshes.push(p1, p2, p3, p4);
  }
  const jetGlow = new THREE.PointLight(0xaee6f5, 0, 5, 2);
  jetGlow.position.set(0, -4.6, -2.6);
  group.add(jetGlow);

  return { group, jets, jetPlumes: plumeMeshes, jetGlow };
}

/** 0..1 thruster plume intensity. Pure state setter. */
export function setThruster(rig: BackpackRig, value: number, t = 0): void {
  const v = clamp01(value);
  rig.jets.visible = v > 0.01;
  if (!rig.jets.visible) {
    rig.jetGlow.intensity = 0;
    return;
  }
  const flick = 0.86 + 0.14 * Math.sin(t * 43.0) * Math.sin(t * 17.0 + 1.3);
  rig.jets.scale.set(0.9 + 0.15 * v, 0.85 + 0.2 * v, (0.35 + 1.2 * v) * flick);
  rig.jetGlow.intensity = 5.5 * v;
  rig.jetPlumes[0].scale.y = 0.8 + 0.3 * Math.sin(t * 31);
  rig.jetPlumes[4].scale.y = 0.8 + 0.3 * Math.sin(t * 29 + 2);
}

/* ————————————————————— small character-hand props ————————————————————— */

export function makeHandCup(): THREE.Group {
  const g = new THREE.Group();
  const ceramic = mat(0x4d8f88, { roughness: 0.45, metalness: 0.08 });
  const tea = mat(0x4a2a16, { roughness: 0.35 });
  addBox(g, ceramic, [1.9, 0.45, 1.9], [0, 0.22, 0]);
  addBox(g, ceramic, [1.65, 0.95, 1.65], [0, 0.82, 0]);
  addBox(g, tea, [1.25, 0.1, 1.25], [0, 1.31, 0]);
  addBox(g, mat(0x6b7c8b, { roughness: 0.45 }), [0.34, 0.85, 0.34], [1.02, 0.82, 0]);
  addBox(g, mat(0x6b7c8b, { roughness: 0.45 }), [0.34, 0.34, 0.8], [1.1, 1.16, 0.28]);
  return g;
}

export function makeHandPhone(): THREE.Group {
  const g = new THREE.Group();
  addBox(g, mat(0x171b20, { roughness: 0.35, metalness: 0.4 }), [1.5, 0.26, 2.9], [0, 0, 0.55]);
  addBox(g, matEmissive(0x9adbe8, 1.2, { roughness: 0.3 }), [1.25, 0.06, 2.5], [0, 0.16, 0.55]);
  return g;
}

export function makeHandSpatula(): THREE.Group {
  const g = new THREE.Group();
  addBox(g, mat(0x4c535b, { roughness: 0.45, metalness: 0.55 }), [0.45, 0.28, 2.7], [0, 0, 1.0]);
  addBox(g, mat(0x8b959e, { roughness: 0.4, metalness: 0.6 }), [1.25, 0.14, 1.0], [0, -0.06, 2.6]);
  return g;
}

export function makeHandPliers(): THREE.Group {
  const g = new THREE.Group();
  const steel = mat(0x4f5861, { roughness: 0.4, metalness: 0.65 });
  const handle = mat(0x8d3d30, { roughness: 0.75 });
  addBox(g, steel, [0.55, 0.24, 1.9], [0.22, 0.1, 0.8], { rz: 0.16 });
  addBox(g, steel, [0.55, 0.24, 1.9], [-0.22, 0.1, 0.8], { rz: -0.16 });
  addBox(g, handle, [0.6, 0.3, 1.8], [0.46, 0.1, -0.7], { rz: 0.26 });
  addBox(g, handle, [0.6, 0.3, 1.8], [-0.46, 0.1, -0.7], { rz: -0.26 });
  addBox(g, mat(0x2b3036, { metalness: 0.5 }), [0.32, 0.34, 0.32], [0, 0.1, 0.15]);
  return g;
}

/** A detached EVA glove drifting in space. Built in figure px so it matches the rig scale. */
export function makeFloatingGlove(): THREE.Group {
  const g = new THREE.Group();
  const white = mat(0xe3e9eb, { roughness: 0.7 });
  const shade = mat(0xb8c5cc, { roughness: 0.75 });
  const ring = mat(0x255676, { roughness: 0.45, metalness: 0.45 });
  addBox(g, ring, [3.2, 0.9, 3.2], [0, 1.5, 0]);
  addBox(g, white, [2.8, 2.7, 2.7], [0, -0.1, 0]);
  addBox(g, shade, [0.72, 1.5, 1.8], [-0.95, -2.05, 0.1]);
  addBox(g, shade, [0.72, 1.7, 1.9], [0.0, -2.15, 0.1]);
  addBox(g, shade, [0.72, 1.45, 1.7], [0.95, -2.05, 0.1]);
  addBox(g, white, [0.7, 1.6, 1.4], [-1.35, 0.2, 0.3]);
  addBox(g, ring, [2.9, 0.36, 2.6], [0, 1.9, 0]);
  return g;
}

/** A spare magazine built in figure px (for reloading animation). */
export function makeFloatingMag(): THREE.Group {
  const g = new THREE.Group();
  const metal = mat(0x2a2f36, { roughness: 0.42, metalness: 0.65 });
  addBox(g, metal, [0.95, 2.6, 1.35], [0, 0, 0]);
  addBox(g, mat(0x121418, { roughness: 0.5, metalness: 0.4 }), [1.05, 0.35, 1.45], [0, -1.4, 0]);
  addBox(g, mat(0xb08a50, { roughness: 0.5, metalness: 0.5 }), [0.55, 0.3, 0.9], [0, 1.45, 0]);
  return g;
}

/** Simple watertight-ish dark pouch on the hip, built in figure px. */
export function attachHipPouch(figure: Figure): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0, 0, 0.2);
  figure.anchors.hipR.add(g);
  addBox(g, mat(0xd6dfe2, { roughness: 0.7 }), [1.9, 2.8, 2.9], [0, 0.3, 0]);
  addBox(g, mat(0x9eacb3, { roughness: 0.75 }), [2.0, 0.6, 3.0], [0, 1.5, 0]);
  addBox(g, mat(0x3d86b2, { roughness: 0.6 }), [0.25, 2.4, 2.2], [0.96, 0.4, 0]);
  return g;
}

/** World-space clone-ish material helper for quick voxel star boxes. */
export function voxelBox(parent: THREE.Object3D, color: number, size: [number, number, number], pos: [number, number, number], material?: THREE.Material): THREE.Mesh {
  return addBox(parent, material ?? mat(color, { roughness: 0.8 }), size, pos);
}

export { UNIT_BOX };

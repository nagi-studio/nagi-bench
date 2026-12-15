import * as THREE from "three";
import { buildVoxelGeometry, voxelModel } from "@agentbench/voxel-kit";
import { rodGeometry } from "./art";

/* ---------- small grid helper for character-grid props ---------- */

type Grid = string[][];

function grid(rows: number, cols: number, fill = "."): Grid {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => fill));
}

function paint(g: Grid, r: number, c: number, w: number, h: number, ch: string): Grid {
  for (let y = r; y < r + h; y++) {
    for (let x = c; x < c + w; x++) {
      if (y >= 0 && y < g.length && x >= 0 && x < g[0]!.length) g[y]![x] = ch;
    }
  }
  return g;
}

function lines(g: Grid): string[] {
  return g.map((row) => row.join(""));
}

/* ---------- pistol, scope, magazines ---------- */

let pistolGeo: THREE.BufferGeometry | null = null;
let scopeGeo: THREE.BufferGeometry | null = null;
let magazineGeo: THREE.BufferGeometry | null = null;
let gauntletGeo: THREE.BufferGeometry | null = null;
let packGeoZhang: THREE.BufferGeometry | null = null;
let packGeoCrowd: THREE.BufferGeometry | null = null;
let teacupGeo: THREE.BufferGeometry | null = null;
let teapotGeo: THREE.BufferGeometry | null = null;
let magnifierGeo: THREE.BufferGeometry | null = null;

export const gunMaterial = () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.68 });
export const propMaterial = () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.06 });

function buildPistolGeometry(): THREE.BufferGeometry {
  const g = grid(10, 16);
  // slide
  paint(g, 1, 2, 14, 3, "s");
  paint(g, 2, 3, 12, 1, "#");
  paint(g, 0, 4, 11, 1, "s");
  paint(g, 2, 14, 2, 1, "k");
  // trigger guard
  paint(g, 4, 6, 1, 1, "#");
  paint(g, 4, 11, 1, 1, "#");
  paint(g, 6, 7, 5, 1, "#");
  paint(g, 5, 11, 1, 1, "#");
  paint(g, 5, 8, 1, 1, "t");
  // grip, raked back
  paint(g, 4, 2, 4, 1, "g");
  paint(g, 5, 1, 4, 2, "g");
  paint(g, 7, 0, 4, 2, "g");
  paint(g, 9, 0, 3, 1, "g");
  paint(g, 5, 1, 1, 2, "G");
  paint(g, 7, 0, 1, 2, "G");
  paint(g, 4, 3, 2, 1, "G");
  const side = lines(g);
  const mid = grid(10, 16);
  paint(mid, 1, 2, 14, 3, "s");
  paint(mid, 2, 3, 12, 1, "#");
  paint(mid, 4, 2, 3, 1, "g");
  paint(mid, 5, 2, 2, 3, "g");
  paint(mid, 8, 1, 2, 2, "g");
  const middle = lines(mid);
  return voxelModel({
    palette: { s: 0x3e4651, "#": 0x242931, k: 0x101216, g: 0x4d3826, G: 0x6d4e32, t: 0x16181c },
    layers: [side, middle, side],
    axis: "x",
    voxel: 0.22,
  });
}

function buildScopeGeometry(): THREE.BufferGeometry {
  const g = grid(5, 11);
  paint(g, 0, 2, 7, 1, "d");
  paint(g, 1, 1, 9, 1, "d");
  paint(g, 1, 2, 7, 1, "c");
  paint(g, 2, 1, 9, 1, "d");
  paint(g, 2, 2, 7, 1, "c");
  paint(g, 3, 2, 7, 1, "d");
  paint(g, 4, 3, 2, 1, "d");
  paint(g, 4, 7, 2, 1, "d");
  // rings and lens glint
  paint(g, 0, 2, 1, 4, "m");
  paint(g, 0, 8, 1, 4, "m");
  paint(g, 1, 9, 1, 2, "l");
  paint(g, 1, 3, 2, 1, "L");
  const side = lines(g);
  return voxelModel({
    palette: { d: 0x262b32, c: 0x3f7fa6, L: 0xa9e2f2, l: 0x76c7e8, m: 0x6b573a },
    layers: [side, side, side],
    axis: "x",
    voxel: 0.25,
  });
}

function buildMagazineGeometry(): THREE.BufferGeometry {
  return voxelModel({
    palette: { m: 0x2a2f36, h: 0x525b66, b: 0xa58245 },
    layers: [
      ["m...", "m...", "m...", "m...", "m...", "m...", "m...", "b..."],
      ["m...", "m...", "m...", "m...", "m...", "m...", "m...", "b..."],
      ["m...", "m...", "m...", "m...", "m...", "m...", "m...", "b..."],
    ],
    axis: "x",
    voxel: 0.25,
  });
}

export interface PistolProp {
  group: THREE.Group;
  scope: THREE.Group;
  scopeMesh: THREE.Mesh;
  muzzle: THREE.Group;
  pistolMesh: THREE.Mesh;
}

/** 2010-pattern caseless pistol. Barrel points along +Z; attach to figure.anchors.handR. */
export function createPistolProp(): PistolProp {
  if (!pistolGeo) pistolGeo = buildPistolGeometry();
  if (!scopeGeo) scopeGeo = buildScopeGeometry();
  const group = new THREE.Group();
  group.name = "prop:pistol";
  const material = gunMaterial();
  const pistolMesh = new THREE.Mesh(pistolGeo, material);
  // grip sits inside the palm while the slide projects forward of the fist
  // figure-pixel units: the grip sits in the palm, the slide projects forward
  pistolMesh.position.set(0, 0.55, 1.35);
  pistolMesh.castShadow = true;
  group.add(pistolMesh);

  const scope = new THREE.Group();
  scope.position.set(0, 2.15, 1.9);
  const scopeMesh = new THREE.Mesh(scopeGeo, gunMaterial());
  scopeMesh.castShadow = false;
  scope.add(scopeMesh);
  // magnetic clamp under the scope
  const clampMat = new THREE.MeshStandardMaterial({ color: 0x2a2e34, roughness: 0.4, metalness: 0.7 });
  const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.9), clampMat);
  clamp.position.set(0, -0.55, 0);
  scope.add(clamp);
  group.add(scope);

  const muzzle = new THREE.Group();
  muzzle.position.set(0, 0.78, 3.12);
  group.add(muzzle);

  return { group, scope, scopeMesh, muzzle, pistolMesh };
}

export function createMagazineMesh(): THREE.Mesh {
  if (!magazineGeo) magazineGeo = buildMagazineGeometry();
  const m = new THREE.Mesh(magazineGeo, gunMaterial());
  m.scale.setScalar(1.1);
  return m;
}

/* ---------- spacesuit accessories ---------- */

function buildGauntletGeometry(): THREE.BufferGeometry {
  // outer glove / wrist cuff, worn over the suit's inner glove
  return voxelModel({
    palette: { w: 0xd9dad4, s: 0xaeb3b2, o: 0xe17a32, d: 0x5d656d },
    layers: [
      ["wwwwww", "wssssw", "wsoosw", "wsoosw", "wssssw", "wwwwww", "wddddw", "wwwwww"],
      ["wwwwww", "wssssw", "wsoosw", "wsoosw", "wssssw", "wwwwww", "wddddw", "wwwwww"],
      ["wwwwww", "wssssw", "wsoosw", "wsoosw", "wssssw", "wwwwww", "wddddw", "wwwwww"],
      ["wwwwww", "wssssw", "wsoosw", "wsoosw", "wssssw", "wwwwww", "wddddw", "wwwwww"],
      ["wwwwww", "wssssw", "wsoosw", "wsoosw", "wssssw", "wwwwww", "wddddw", "wwwwww"],
    ],
    axis: "z",
    voxel: 0.42,
  });
}

export function createGauntletMesh(): THREE.Mesh {
  if (!gauntletGeo) gauntletGeo = buildGauntletGeometry();
  const mesh = new THREE.Mesh(gauntletGeo, propMaterial());
  mesh.position.set(0, 0.05, 0.05);
  return mesh;
}

function buildSuitPack(accent: number): THREE.BufferGeometry {
  const g = grid(10, 8);
  paint(g, 0, 1, 6, 9, "w");
  paint(g, 1, 2, 4, 1, "s");
  paint(g, 1, 3, 2, 1, "o");
  paint(g, 2, 1, 1, 6, "s");
  paint(g, 6, 2, 4, 1, "s");
  paint(g, 7, 2, 1, 2, "d");
  paint(g, 7, 5, 1, 2, "d");
  paint(g, 3, 5, 1, 2, "b");
  paint(g, 4, 3, 2, 2, "s");
  paint(g, 8, 2, 4, 1, "s");
  paint(g, 9, 2, 4, 1, "d");
  const front = lines(g);
  const side = front;
  const accentHex = accent;
  return voxelModel({
    palette: { w: 0xd9dad4, s: 0xa9afaf, d: 0x5f676e, o: accentHex, b: 0x7fe0f2 },
    layers: [front, front, front, front],
    axis: "z",
    voxel: 0.68,
  });
}

export function getSuitPackGeometry(kind: "zhang" | "crowd" = "zhang"): THREE.BufferGeometry {
  if (kind === "zhang") {
    if (!packGeoZhang) packGeoZhang = buildSuitPack(0xe17a32);
    return packGeoZhang;
  }
  if (!packGeoCrowd) packGeoCrowd = buildSuitPack(0x88a9c2);
  return packGeoCrowd;
}

export const suitPackMaterial = () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0.05 });

/* ---------- collector props ---------- */

function buildTeacupGeometry(): THREE.BufferGeometry {
  const g = grid(6, 8);
  paint(g, 0, 1, 5, 1, "w");
  paint(g, 1, 1, 1, 3, "w");
  paint(g, 1, 5, 1, 3, "w");
  paint(g, 1, 2, 3, 1, "t");
  paint(g, 2, 2, 3, 2, "t");
  paint(g, 3, 2, 3, 1, "t");
  paint(g, 4, 1, 5, 1, "w");
  paint(g, 5, 2, 3, 1, "q");
  paint(g, 1, 6, 2, 1, "w");
  paint(g, 2, 7, 1, 1, "w");
  paint(g, 3, 6, 2, 1, "w");
  paint(g, 1, 2, 2, 1, "b");
  const side = lines(g);
  return voxelModel({
    palette: { w: 0xece6da, t: 0x9a5a2e, q: 0xc9c0ae, b: 0x3e6a9a },
    layers: [side, side, side, side],
    axis: "x",
    voxel: 0.3,
  });
}

function buildTeapotGeometry(): THREE.BufferGeometry {
  const g = grid(9, 13);
  paint(g, 0, 3, 5, 1, "l");
  paint(g, 1, 2, 7, 1, "p");
  paint(g, 1, 5, 1, 1, "k");
  paint(g, 2, 1, 8, 5, "p");
  paint(g, 3, 2, 2, 2, "P");
  paint(g, 4, 8, 2, 1, "p");
  paint(g, 3, 9, 1, 1, "p");
  paint(g, 2, 10, 1, 1, "p");
  paint(g, 2, 11, 1, 1, "p");
  paint(g, 2, 0, 1, 3, "p");
  paint(g, 5, 1, 8, 1, "d");
  paint(g, 6, 2, 6, 1, "d");
  const side = lines(g);
  return voxelModel({
    palette: { p: 0x70442d, P: 0x95603e, d: 0x4d2e1f, l: 0x8b5a3c, k: 0x2a1b14 },
    layers: [side, side, side, side, side],
    axis: "x",
    voxel: 0.3,
  });
}

function buildMagnifierGeometry(): THREE.BufferGeometry {
  const g = grid(9, 8);
  // ring around glass
  paint(g, 0, 2, 4, 1, "f");
  paint(g, 1, 1, 1, 5, "f");
  paint(g, 1, 6, 1, 5, "f");
  paint(g, 5, 2, 4, 1, "f");
  paint(g, 1, 2, 4, 4, "g");
  // handle
  paint(g, 6, 3, 1, 3, "h");
  paint(g, 8, 3, 1, 1, "d");
  const side = lines(g);
  return voxelModel({
    palette: { f: 0xb18a4d, g: 0x9fc9d4, h: 0x52351f, d: 0x2d2017 },
    layers: [side, side],
    axis: "x",
    voxel: 0.26,
  });
}

export function createTeacupMesh(): THREE.Mesh {
  if (!teacupGeo) teacupGeo = buildTeacupGeometry();
  const m = new THREE.Mesh(teacupGeo, propMaterial());
  return m;
}

export function createTeapotMesh(): THREE.Mesh {
  if (!teapotGeo) teapotGeo = buildTeapotGeometry();
  const m = new THREE.Mesh(teapotGeo, propMaterial());
  return m;
}

export function createMagnifierMesh(): THREE.Mesh {
  if (!magnifierGeo) magnifierGeo = buildMagnifierGeometry();
  const m = new THREE.Mesh(magnifierGeo, propMaterial());
  return m;
}

/* ---------- small hand props ---------- */

export function createPhoneMesh(): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x161a1f, roughness: 0.35, metalness: 0.5 });
  const screenMat = new THREE.MeshBasicMaterial({ color: 0x9fe0ff, toneMapped: false });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.15, 0.012), bodyMat);
  g.add(body);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.064, 0.12), screenMat);
  screen.position.z = 0.007;
  g.add(screen);
  return g;
}

export function createKnifeMesh(): THREE.Group {
  const g = new THREE.Group();
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.012, 0.17), new THREE.MeshStandardMaterial({ color: 0xb8c0c6, roughness: 0.25, metalness: 0.9 }));
  blade.position.z = 0.09;
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.03, 0.11), new THREE.MeshStandardMaterial({ color: 0x2b231d, roughness: 0.8 }));
  handle.position.z = -0.035;
  g.add(blade, handle);
  return g;
}

export function createJarMesh(level = 0.7): THREE.Group {
  const g = new THREE.Group();
  const glassGeo = rodGeometry(3, 6, (_x, y) => (y === 5 ? 0x8a7a55 : y === 0 ? 0x8a7a55 : 0xbfe0e6), 0.036);
  const glass = new THREE.Mesh(
    glassGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.36, roughness: 0.15, metalness: 0.1 }),
  );
  const fillGeo = rodGeometry(2, Math.max(1, Math.round(5 * level)), (x, y, z) => ((x + y + z) % 3 === 0 ? 0x8a6c42 : 0x5d4830), 0.033);
  const fill = new THREE.Mesh(fillGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0.35 }));
  fill.position.y = -0.1;
  g.add(glass, fill);
  return g;
}

/** Voxel bullet tip warhead (pulled from caseless rounds) and a tiny meteor insert. */
export function createBulletParts(): { tip: THREE.BufferGeometry; meteor: THREE.BufferGeometry; caseGeo: THREE.BufferGeometry } {
  const tip = voxelModel({
    palette: { t: 0xc69a52, T: 0xe6c27a, d: 0x8b6836 },
    layers: [
      ["...", ".t.", ".T.", ".t.", ".d.", "..."],
      ["...", ".t.", ".T.", ".t.", ".d.", "..."],
      ["...", ".t.", ".T.", ".t.", ".d.", "..."],
    ],
    axis: "x",
    voxel: 0.26,
  });
  const meteor = voxelModel({
    palette: { m: 0x4c4640, M: 0x6d6257, d: 0x2e2a27 },
    layers: [
      ["...", ".m.", ".M.", ".m.", ".d.", "..."],
      ["...", ".m.", ".M.", ".m.", ".d.", "..."],
      ["...", ".m.", ".M.", ".m.", ".d.", "..."],
    ],
    axis: "x",
    voxel: 0.26,
  });
  const caseGeo = voxelModel({
    palette: { b: 0xb68b48, B: 0xdab66b, d: 0x7f5f31 },
    layers: [
      ["...", "..b", ".b.", ".b.", ".B.", ".b.", ".d."],
      ["...", "..b", ".b.", ".b.", ".B.", ".b.", ".d."],
      ["...", "..b", ".b.", ".b.", ".B.", ".b.", ".d."],
    ],
    axis: "x",
    voxel: 0.3,
  });
  return { tip, meteor, caseGeo };
}

/** Flat display slate with a glowing screen. */
export function createSlate(): THREE.Group {
  const g = new THREE.Group();
  boxMesh(g, 0.34, 0.025, 0.24, 0, 0, 0, new THREE.MeshStandardMaterial({ color: 0x1a222c, roughness: 0.4, metalness: 0.5 }));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.2), new THREE.MeshBasicMaterial({ color: 0x4fd1ff, transparent: true, opacity: 0.58, toneMapped: false, side: THREE.DoubleSide }));
  scr.rotation.x = -Math.PI / 2;
  scr.position.y = 0.015;
  g.add(scr);
  return g;
}

function boxMesh(parent: THREE.Object3D, w: number, h: number, d: number, x: number, y: number, z: number, material: THREE.Material): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}


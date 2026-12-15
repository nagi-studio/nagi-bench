import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { WEAPONS } from './weapons';
import type { Actor, Team, WeaponId } from './types';

// ---------------------------------------------------------------------------
// Palette for world weapons. Geometries are merged into single vertex-coloured
// meshes, so each gun is ONE draw call both in first-person and on characters.
// ---------------------------------------------------------------------------
const COL = {
  metalDark: 0x1d1e21,
  metalMid: 0x3d4046,
  metalLight: 0x7b8087,
  wood: 0x7c4c25,
  woodDark: 0x4c2e17,
  olive: 0x4f5a3b,
  oliveDark: 0x333b28,
  polymer: 0x232428,
  bakelite: 0x8c4c29,
  silver: 0xb9bdc2,
  gold: 0xc7a24e,
  blade: 0xd0d7db,
  glass: 0x4a7d9d,
};

const tmpColor = new THREE.Color();

function applyColor(geo: THREE.BufferGeometry, r: number, g: number, b: number): THREE.BufferGeometry {
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = r;
    arr[i * 3 + 1] = g;
    arr[i * 3 + 2] = b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

function paintGeo(geo: THREE.BufferGeometry, color: number): THREE.BufferGeometry {
  tmpColor.setHex(color);
  return applyColor(geo, tmpColor.r, tmpColor.g, tmpColor.b);
}

function xf(geo: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): THREE.BufferGeometry {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(1, 1, 1),
  );
  geo.applyMatrix4(m);
  return geo;
}

function pBox(w: number, h: number, d: number, color: number, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): THREE.BufferGeometry {
  return paintGeo(xf(new THREE.BoxGeometry(w, h, d), x, y, z, rx, ry, rz), color);
}

function pCyl(radius: number, length: number, color: number, x = 0, y = 0, z = 0, axis: 'x' | 'y' | 'z' = 'z', rx = 0, ry = 0, rz = 0, segments = 10): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(radius, radius, length, segments);
  if (axis === 'z') geo.rotateX(Math.PI / 2);
  else if (axis === 'x') geo.rotateZ(Math.PI / 2);
  return paintGeo(xf(geo, x, y, z, rx, ry, rz), color);
}

function pBetween(a: THREE.Vector3, b: THREE.Vector3, thick: number, color: number): THREE.BufferGeometry {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.BoxGeometry(thick, thick * 0.95, len);
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.clone().normalize());
  geo.applyMatrix4(new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)));
  return paintGeo(geo, color);
}

function mergePainted(geos: THREE.BufferGeometry[], material: THREE.Material): THREE.Mesh {
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  const mesh = new THREE.Mesh(merged ?? new THREE.BufferGeometry(), material);
  return mesh;
}

/** Greedy merge of all direct child meshes of a temporary group, baking materials into vertex colours. */
function mergeGroupColored(group: THREE.Group, viewModel: boolean): THREE.Mesh {
  group.updateMatrixWorld(true);
  const geos: THREE.BufferGeometry[] = [];
  for (const child of group.children) {
    const m = child as THREE.Mesh;
    if (!m.isMesh) continue;
    m.updateMatrix();
    const g = m.geometry.clone();
    g.applyMatrix4(m.matrix);
    const mat = m.material as THREE.MeshStandardMaterial;
    tmpColor.copy(mat.color);
    // In first person the gun fills a lot of screen space; lift the dark metals
    // and wood tones so details read clearly under the warm key light.
    if (viewModel) tmpColor.addScalar(0.02);
    applyColor(g, tmpColor.r, tmpColor.g, tmpColor.b);
    geos.push(g);
    m.geometry.dispose();
  }
  const material = viewModel
    ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.16 })
    : new THREE.MeshLambertMaterial({ vertexColors: true });
  return mergePainted(geos, material);
}

// Helpers used to assemble world weapons before they are merged into one mesh.
function addBox(g: THREE.Group, w: number, h: number, d: number, color: number, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): void {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color }));
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  g.add(mesh);
}
function addCyl(g: THREE.Group, radius: number, length: number, color: number, x = 0, y = 0, z = 0, axis: 'x' | 'y' | 'z' = 'z', segments = 10): void {
  const geo = new THREE.CylinderGeometry(radius, radius, length, segments);
  if (axis === 'z') geo.rotateX(Math.PI / 2);
  else if (axis === 'x') geo.rotateZ(Math.PI / 2);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color }));
  mesh.position.set(x, y, z);
  g.add(mesh);
}

export const WORLD_MUZZLE: Record<WeaponId, [number, number, number]> = {
  ak47: [0, 0.045, -0.66],
  m4a4: [0, 0.032, -0.65],
  awp: [0, 0.045, -0.82],
  glock: [0, 0.02, -0.19],
  usp: [0, 0.02, -0.21],
  deagle: [0, 0.03, -0.23],
  knife: [0, 0, -0.28],
};

/** Builds a procedural weapon. First-person rendering asks for a shinier PBR material. */
export function buildWorldWeapon(id: WeaponId, viewModel = false): THREE.Group {
  const g = new THREE.Group();
  switch (id) {
    case 'ak47': {
      addBox(g, 0.07, 0.09, 0.36, COL.metalDark, 0, 0.035, -0.06);
      addBox(g, 0.062, 0.024, 0.28, COL.metalMid, 0, 0.092, -0.1);
      addBox(g, 0.052, 0.1, 0.28, COL.wood, 0, 0.005, 0.26, 0.09);
      addBox(g, 0.058, 0.12, 0.03, COL.woodDark, 0, -0.012, 0.405);
      addBox(g, 0.05, 0.15, 0.06, COL.woodDark, 0, -0.08, 0.075, -0.28);
      addBox(g, 0.048, 0.12, 0.078, COL.bakelite, 0, -0.065, -0.075, 0.2);
      addBox(g, 0.046, 0.12, 0.075, COL.bakelite, 0, -0.165, -0.105, 0.48);
      addBox(g, 0.062, 0.07, 0.24, COL.wood, 0, 0.03, -0.36);
      addBox(g, 0.046, 0.05, 0.2, COL.wood, 0, 0.09, -0.33);
      addCyl(g, 0.018, 0.36, COL.metalDark, 0, 0.048, -0.43);
      addCyl(g, 0.027, 0.075, COL.metalDark, 0, 0.048, -0.625);
      addBox(g, 0.012, 0.075, 0.03, COL.metalDark, 0, 0.115, -0.54);
      addBox(g, 0.05, 0.02, 0.05, COL.metalDark, 0, 0.025, -0.24);
      break;
    }
    case 'm4a4': {
      addBox(g, 0.066, 0.1, 0.34, COL.metalDark, 0, 0.03, -0.04);
      addBox(g, 0.05, 0.03, 0.24, COL.metalMid, 0, 0.095, -0.09);
      addBox(g, 0.028, 0.03, 0.05, COL.metalDark, 0, 0.122, -0.17);
      addCyl(g, 0.022, 0.2, COL.metalMid, 0, 0.035, 0.22);
      addBox(g, 0.06, 0.115, 0.22, COL.polymer, 0, -0.005, 0.3);
      addBox(g, 0.062, 0.14, 0.03, COL.polymer, 0, -0.018, 0.415);
      addBox(g, 0.048, 0.14, 0.06, COL.polymer, 0, -0.075, 0.075, -0.3);
      addBox(g, 0.05, 0.17, 0.075, COL.metalMid, 0, -0.1, -0.045, 0.12);
      addCyl(g, 0.043, 0.27, COL.metalMid, 0, 0.035, -0.325, 'z', 12);
      for (let i = 0; i < 4; i++) addBox(g, 0.075, 0.012, 0.025, COL.polymer, 0, 0.035, -0.22 - i * 0.065);
      addCyl(g, 0.017, 0.27, COL.metalDark, 0, 0.035, -0.5);
      addCyl(g, 0.026, 0.07, COL.metalDark, 0, 0.035, -0.63);
      addBox(g, 0.025, 0.085, 0.035, COL.metalDark, 0, 0.09, -0.4);
      break;
    }
    case 'awp': {
      addBox(g, 0.078, 0.11, 0.42, COL.olive, 0, 0.02, -0.08);
      addBox(g, 0.066, 0.145, 0.32, COL.oliveDark, 0, -0.005, 0.25, 0.04);
      addBox(g, 0.07, 0.05, 0.15, COL.olive, 0, 0.1, 0.22);
      addBox(g, 0.074, 0.16, 0.035, COL.polymer, 0, -0.02, 0.42);
      addBox(g, 0.052, 0.14, 0.065, COL.polymer, 0, -0.085, 0.08, -0.25);
      addBox(g, 0.055, 0.075, 0.1, COL.metalDark, 0, -0.07, 0.0);
      addCyl(g, 0.022, 0.56, COL.metalDark, 0, 0.05, -0.5, 'z', 12);
      addCyl(g, 0.013, 0.5, COL.metalMid, 0, 0.015, -0.48);
      addCyl(g, 0.03, 0.1, COL.metalDark, 0, 0.05, -0.8);
      addCyl(g, 0.045, 0.32, COL.metalDark, 0, 0.165, -0.09, 'z', 14);
      addCyl(g, 0.055, 0.06, COL.metalDark, 0, 0.165, -0.265, 'z', 14);
      addCyl(g, 0.048, 0.05, COL.metalDark, 0, 0.165, 0.085, 'z', 14);
      addCyl(g, 0.04, 0.012, COL.glass, 0, 0.165, -0.299, 'z', 14);
      addCyl(g, 0.034, 0.012, COL.glass, 0, 0.165, 0.113, 'z', 14);
      addBox(g, 0.035, 0.05, 0.035, COL.metalMid, 0, 0.115, -0.18);
      addBox(g, 0.035, 0.05, 0.035, COL.metalMid, 0, 0.115, 0.02);
      addCyl(g, 0.014, 0.09, COL.metalLight, 0.065, 0.05, 0.04, 'x');
      addBox(g, 0.035, 0.035, 0.035, COL.metalDark, 0.115, 0.05, 0.04);
      addBox(g, 0.02, 0.02, 0.26, COL.metalDark, 0, -0.015, -0.52);
      break;
    }
    case 'glock': {
      addBox(g, 0.036, 0.042, 0.16, COL.polymer, 0, -0.02, -0.05);
      addBox(g, 0.038, 0.042, 0.2, COL.metalDark, 0, 0.025, -0.065);
      addBox(g, 0.04, 0.125, 0.06, COL.polymer, 0, -0.088, 0.02, -0.2);
      addBox(g, 0.02, 0.025, 0.06, COL.metalDark, 0, -0.045, -0.045);
      addBox(g, 0.012, 0.02, 0.02, COL.metalDark, 0, 0.05, -0.15);
      break;
    }
    case 'usp': {
      addBox(g, 0.038, 0.042, 0.17, COL.polymer, 0, -0.02, -0.055);
      addBox(g, 0.04, 0.044, 0.23, COL.metalDark, 0, 0.026, -0.075);
      addBox(g, 0.042, 0.13, 0.062, COL.polymer, 0, -0.09, 0.02, -0.2);
      addBox(g, 0.02, 0.025, 0.06, COL.metalDark, 0, -0.045, -0.05);
      addCyl(g, 0.016, 0.045, COL.metalDark, 0, 0.026, -0.205);
      addBox(g, 0.012, 0.02, 0.02, COL.metalDark, 0, 0.052, -0.17);
      break;
    }
    case 'deagle': {
      addBox(g, 0.044, 0.048, 0.2, COL.silver, 0, -0.01, -0.06);
      addBox(g, 0.048, 0.056, 0.25, COL.silver, 0, 0.034, -0.075);
      addBox(g, 0.012, 0.012, 0.2, COL.gold, 0, 0.065, -0.075);
      addBox(g, 0.046, 0.135, 0.068, COL.polymer, 0, -0.092, 0.025, -0.22);
      addBox(g, 0.022, 0.028, 0.065, COL.silver, 0, -0.045, -0.05);
      addBox(g, 0.014, 0.024, 0.022, COL.metalDark, 0, 0.065, -0.19);
      addCyl(g, 0.021, 0.05, COL.metalDark, 0, 0.034, -0.215);
      break;
    }
    case 'knife': {
      addBox(g, 0.036, 0.05, 0.12, COL.polymer, 0, 0, 0.03, 0.08);
      addBox(g, 0.07, 0.022, 0.025, COL.metalMid, 0, -0.005, -0.038);
      addBox(g, 0.013, 0.042, 0.2, COL.blade, 0, 0.0, -0.15);
      addBox(g, 0.013, 0.03, 0.08, COL.blade, 0, 0.004, -0.26, -0.2);
      break;
    }
  }
  const merged = mergeGroupColored(g, viewModel);
  const out = new THREE.Group();
  out.add(merged);
  return out;
}

// ---------------------------------------------------------------------------
// Humanoid character — independent head, torso, left/right arm and leg meshes.
// Each part is a vertex-coloured merged mesh (cheap: ~8 draw calls per actor),
// but the parts remain separate objects for animation and hit feedback.
// ---------------------------------------------------------------------------
interface TeamStyle {
  accent: number;
  pants: number;
  shirt: number;
  vest: number;
  boots: number;
  sleeve: number;
  headgear: 'headband' | 'helmet';
  faceCover: number;
  pack: number;
}

const TEAM_STYLE: Record<Team, TeamStyle> = {
  T: {
    accent: 0xff8a2a, pants: 0x3b3527, shirt: 0xa98a5f, vest: 0x5c4630,
    boots: 0x2a2219, sleeve: 0x9b7f57, headgear: 'headband', faceCover: 0x26201b, pack: 0x7c6a4b,
  },
  CT: {
    accent: 0x4da3ff, pants: 0x1c2a3c, shirt: 0x355478, vest: 0x1d2b3b,
    boots: 0x15191f, sleeve: 0x2e4c6e, headgear: 'helmet', faceCover: 0x1a232e, pack: 0x1d2b3b,
  },
};

const ACTOR_MAT = new THREE.MeshLambertMaterial({ vertexColors: true });
const SKIN = 0xc69672;
const GLOVE_T = 0x2b2620;
const GLOVE_CT = 0x1c2027;
const DARK = 0x17130f;

function makeNameTag(name: string, team: Team): THREE.Sprite {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 96;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 384, 96);
  const accent = team === 'CT' ? '#58a6ff' : '#ffa23c';
  ctx.fillStyle = 'rgba(10,10,12,0.66)';
  ctx.beginPath();
  ctx.roundRect(42, 16, 300, 56, 14);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.moveTo(192, 84);
  ctx.lineTo(180, 72);
  ctx.lineTo(204, 72);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f4efe5';
  ctx.font = '700 34px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, 192, 45);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sprite.scale.set(1.7, 0.425, 1);
  return sprite;
}

export class ActorModel {
  readonly root: THREE.Group;
  readonly body: THREE.Group;
  readonly legL: THREE.Group;
  readonly legR: THREE.Group;
  readonly armL: THREE.Group;
  readonly armR: THREE.Group;
  readonly torso: THREE.Group;
  readonly head: THREE.Group;
  readonly shadow: THREE.Mesh;
  readonly nameTag: THREE.Sprite;
  readonly team: Team;
  private weaponHolder: THREE.Group | null = null;
  private weaponId: WeaponId = 'knife';
  private walkPhase = Math.random() * Math.PI * 2;
  private recoil = 0;
  private deathT = 0;
  private wasAlive = true;

  constructor(team: Team, name: string) {
    this.team = team;
    const st = TEAM_STYLE[team];
    const root = new THREE.Group();
    root.rotation.order = 'YXZ';
    this.root = root;

    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 0.82),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false }),
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.022;
    root.add(this.shadow);

    const body = new THREE.Group();
    this.body = body;
    root.add(body);

    // ---- legs (hip pivot, one merged mesh each) ---------------------------
    const makeLeg = (side: number): THREE.Group => {
      const leg = new THREE.Group();
      leg.position.set(side * 0.125, 0.92, 0);
      const parts = [
        pBox(0.18, 0.47, 0.2, st.pants, 0, -0.235, 0),
        pBox(0.155, 0.42, 0.175, st.pants, 0, -0.66, 0),
        pBox(0.165, 0.12, 0.06, st.vest, 0, -0.46, -0.105),
        pBox(0.18, 0.14, 0.3, st.boots, 0, -0.85, -0.045),
        pBox(0.185, 0.055, 0.12, st.boots, 0, -0.895, -0.15),
        pBox(0.187, 0.05, 0.18, st.pants, 0, -0.52, 0.01),
      ];
      leg.add(mergePainted(parts, ACTOR_MAT));
      return leg;
    };
    this.legL = makeLeg(-1);
    this.legR = makeLeg(1);
    body.add(this.legL, this.legR);

    // ---- torso (includes pelvis, vest, pouches, pack, neck) ---------------
    const torso = new THREE.Group();
    torso.position.y = 1.09;
    this.torso = torso;
    body.add(torso);
    const tp: THREE.BufferGeometry[] = [];
    // pelvis / belt / holster (torso-local: body y - 1.09)
    tp.push(pBox(0.4, 0.2, 0.25, st.pants, 0, -0.09, 0));
    tp.push(pBox(0.42, 0.065, 0.27, st.boots, 0, -0.01, 0));
    tp.push(pBox(0.075, 0.055, 0.025, st.accent, 0, -0.01, -0.143));
    tp.push(pBox(0.1, 0.17, 0.13, st.vest, team === 'T' ? 0.215 : -0.215, -0.23, 0));
    // chest core + carrier
    tp.push(pBox(0.46, 0.52, 0.27, st.shirt, 0, 0.26, 0));
    tp.push(pBox(0.5, 0.36, 0.31, st.vest, 0, 0.3, 0));
    tp.push(pBox(0.54, 0.085, 0.33, st.accent, 0, 0.475, 0));
    tp.push(pBox(0.16, 0.11, 0.28, st.vest, -0.3, 0.47, 0));
    tp.push(pBox(0.16, 0.11, 0.28, st.vest, 0.3, 0.47, 0));
    const pouchColor = team === 'CT' ? 0x263749 : 0x6b5338;
    for (const px of [-0.16, 0, 0.16]) {
      tp.push(pBox(0.12, 0.14, 0.07, pouchColor, px, 0.22, -0.185));
      tp.push(pBox(0.1, 0.03, 0.078, st.boots, px, 0.275, -0.19));
    }
    if (team === 'CT') {
      tp.push(pBox(0.32, 0.34, 0.13, st.vest, 0, 0.28, 0.2));
      tp.push(pBox(0.07, 0.16, 0.06, st.boots, 0.12, 0.4, 0.27));
    } else {
      tp.push(pBox(0.26, 0.28, 0.1, st.pack, 0, 0.27, 0.19));
      tp.push(pBox(0.36, 0.05, 0.13, st.boots, 0, 0.11, 0.2));
    }
    tp.push(pBox(0.14, 0.12, 0.14, st.faceCover, 0, 0.56, 0));
    torso.add(mergePainted(tp, ACTOR_MAT));

    // ---- head -------------------------------------------------------------
    const head = new THREE.Group();
    head.position.set(0, 0.63, 0);
    this.head = head;
    torso.add(head);
    const hp: THREE.BufferGeometry[] = [];
    hp.push(pBox(0.25, 0.27, 0.25, SKIN, 0, 0.01, 0));
    hp.push(pBox(0.17, 0.045, 0.02, DARK, 0, 0.035, -0.13));
    hp.push(pBox(0.028, 0.018, 0.012, 0xe6d7b8, -0.052, 0.036, -0.142));
    hp.push(pBox(0.028, 0.018, 0.012, 0xe6d7b8, 0.052, 0.036, -0.142));
    hp.push(pBox(0.262, 0.115, 0.262, st.faceCover, 0, -0.07, 0));
    if (st.headgear === 'helmet') {
      hp.push(pBox(0.3, 0.15, 0.31, st.vest, 0, 0.095, 0.005));
      hp.push(pBox(0.31, 0.035, 0.32, st.accent, 0, 0.168, 0.005));
      hp.push(pBox(0.27, 0.075, 0.05, 0x1a2a3a, 0, 0.045, -0.155));
      hp.push(pBox(0.05, 0.13, 0.09, st.boots, 0.155, 0.05, 0.03));
      hp.push(pBox(0.05, 0.13, 0.09, st.boots, -0.155, 0.05, 0.03));
    } else {
      hp.push(pBox(0.268, 0.062, 0.268, st.accent, 0, 0.095, 0));
      hp.push(pBox(0.05, 0.16, 0.02, st.accent, 0.115, 0.0, 0.14));
      hp.push(pBox(0.04, 0.14, 0.02, st.accent, 0.155, 0.02, 0.135));
      hp.push(pBox(0.27, 0.05, 0.27, 0x2b241d, 0, 0.145, 0));
    }
    hp.push(pBox(0.03, 0.1, 0.1, 0x222222, -0.155, 0.03, 0.02));
    hp.push(pCyl(0.01, 0.16, 0x222222, -0.1, -0.05, -0.12, 'x', 0, 0, 0, 6));
    head.add(mergePainted(hp, ACTOR_MAT));

    // ---- arms (rebuilt per weapon) ----------------------------------------
    this.armL = new THREE.Group();
    this.armR = new THREE.Group();
    torso.add(this.armL, this.armR);

    this.nameTag = makeNameTag(name, team);
    this.nameTag.position.set(0, 2.22, 0);
    root.add(this.nameTag);

    this.buildWeaponHold();
  }

  setWeapon(id: WeaponId, controlled = false): void {
    if (this.weaponId === id && this.weaponHolder) {
      this.root.visible = !controlled;
      return;
    }
    this.weaponId = id;
    this.buildWeaponHold();
    this.root.visible = !controlled;
  }

  private clearGroup(group: THREE.Group): void {
    for (const child of [...group.children]) {
      group.remove(child);
      child.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh) mesh.geometry.dispose();
      });
    }
  }

  private buildWeaponHold(): void {
    this.legL.updateMatrixWorld();
    // old weapon
    if (this.weaponHolder) {
      this.clearGroup(this.weaponHolder);
      this.weaponHolder.removeFromParent();
      this.weaponHolder = null;
    }
    this.clearGroup(this.armL);
    this.clearGroup(this.armR);

    const st = TEAM_STYLE[this.team];
    const gloveColor = this.team === 'CT' ? GLOVE_CT : GLOVE_T;
    const holder = new THREE.Group();
    this.weaponHolder = holder;
    this.torso.add(holder);

    const weapon = buildWorldWeapon(this.weaponId, false);
    const def = WEAPONS[this.weaponId];
    const isPistol = def.kind === 'pistol';
    const isKnife = def.kind === 'melee';
    const gx = 0.165;
    const gy = isPistol ? 0.17 : isKnife ? 0.19 : 0.245; // torso-local (torso origin at body y=1.09)
    const gz = isPistol ? -0.24 : isKnife ? -0.25 : -0.16;
    weapon.position.set(gx, gy, gz);
    holder.add(weapon);

    const shoulderR = new THREE.Vector3(0.285, 0.43, 0.0);
    const shoulderL = new THREE.Vector3(-0.285, 0.43, 0.0);
    let handR: THREE.Vector3;
    let handL: THREE.Vector3;
    if (isPistol) {
      handR = new THREE.Vector3(gx + 0.005, gy - 0.02, gz + 0.09);
      handL = new THREE.Vector3(gx - 0.045, gy - 0.04, gz + 0.075);
    } else if (isKnife) {
      handR = new THREE.Vector3(gx, gy - 0.02, gz + 0.06);
      handL = new THREE.Vector3(-0.2, 0.08, -0.12);
    } else if (this.weaponId === 'awp') {
      handR = new THREE.Vector3(gx, gy - 0.07, gz + 0.105);
      handL = new THREE.Vector3(gx - 0.005, gy - 0.015, gz - 0.33);
    } else {
      handR = new THREE.Vector3(gx, gy - 0.075, gz + 0.1);
      handL = new THREE.Vector3(gx - 0.005, gy - 0.045, gz - 0.24);
    }
    const elbowR = shoulderR.clone().lerp(handR, 0.48).add(new THREE.Vector3(0.11, -0.11, 0.07));
    const elbowL = shoulderL.clone().lerp(handL, 0.48).add(new THREE.Vector3(-0.14, -0.13, 0.06));

    const makeArm = (shoulder: THREE.Vector3, elbow: THREE.Vector3, hand: THREE.Vector3): THREE.BufferGeometry[] => {
      const list: THREE.BufferGeometry[] = [];
      list.push(pBetween(shoulder, elbow, 0.15, st.sleeve));
      list.push(pBetween(elbow, hand, 0.135, st.sleeve));
      // elbow pad
      const padDir = new THREE.Vector3().subVectors(elbow, shoulder).normalize();
      list.push(pBox(0.15, 0.15, 0.15, st.vest, elbow.x + padDir.x * 0.01, elbow.y + 0.01, elbow.z + 0.06));
      // glove / fist
      list.push(pBox(0.125, 0.125, 0.145, gloveColor, hand.x, hand.y, hand.z));
      // team arm band
      list.push(pBetween(shoulder.clone().lerp(elbow, 0.44), shoulder.clone().lerp(elbow, 0.7), 0.17, st.accent));
      // cuff
      list.push(pBetween(elbow.clone().lerp(hand, 0.78), hand.clone().lerp(elbow, 0.06), 0.145, 0x2c2a26));
      return list;
    };
    this.armL.add(mergePainted(makeArm(shoulderL, elbowL, handL), ACTOR_MAT));
    this.armR.add(mergePainted(makeArm(shoulderR, elbowR, handR), ACTOR_MAT));
  }

  setRecoil(amount = 1): void {
    this.recoil = Math.max(this.recoil, amount);
  }

  update(actor: Actor, dt: number, showName: boolean): void {
    this.root.position.set(actor.x, actor.y, actor.z);
    this.root.rotation.y = actor.yaw;

    if (!actor.alive) {
      if (this.wasAlive) {
        this.wasAlive = false;
        this.deathT = 0;
      }
      this.deathT = Math.min(1, this.deathT + dt * 2.4);
      const e = 1 - (1 - this.deathT) * (1 - this.deathT);
      this.body.rotation.x = (Math.PI / 2) * e;
      this.body.position.y = 0.22 * e;
      this.nameTag.visible = false;
      (this.shadow.material as THREE.MeshBasicMaterial).opacity = 0.34 * (1 - e * 0.45);
      return;
    }

    this.wasAlive = true;
    this.deathT = 0;
    this.body.rotation.x = 0;
    this.body.position.y = 0;

    const speed = actor.moveSpeed;
    const moveFactor = Math.min(1, speed / 4.2);
    this.walkPhase += dt * (2.8 + speed * 1.9);
    const swing = Math.sin(this.walkPhase) * 0.62 * moveFactor;
    this.legL.rotation.x = swing;
    this.legR.rotation.x = -swing;
    const bob = Math.abs(Math.sin(this.walkPhase)) * 0.038 * moveFactor;
    this.body.position.y = bob;
    this.torso.rotation.z = Math.sin(this.walkPhase) * 0.025 * moveFactor;

    if (actor.action !== 'none') {
      this.torso.rotation.x = 0.22;
    } else {
      this.torso.rotation.x = 0;
    }

    if (this.recoil > 0) {
      this.recoil = Math.max(0, this.recoil - dt * 7);
      this.torso.position.z = this.recoil * 0.045;
      this.torso.rotation.x = -this.recoil * 0.035;
    } else {
      this.torso.position.z = 0;
    }

    this.nameTag.visible = showName;
    (this.shadow.material as THREE.MeshBasicMaterial).opacity = 0.34;
  }
}

// ---------------------------------------------------------------------------
// C4 explosive device
// ---------------------------------------------------------------------------
export interface C4Model {
  group: THREE.Group;
  led: THREE.Mesh;
  ledMat: THREE.MeshBasicMaterial;
  beep: THREE.PointLight;
}

export function createC4Model(): C4Model {
  const group = new THREE.Group();
  const brickMat = new THREE.MeshLambertMaterial({ map: null, color: 0x9a8a62 });
  const tapeMat = new THREE.MeshLambertMaterial({ color: 0x2e2b27 });
  const screenMat = new THREE.MeshLambertMaterial({ color: 0x141618 });
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): THREE.Mesh => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    group.add(m);
    return m;
  };
  for (const x of [-0.14, 0, 0.14]) add(new THREE.BoxGeometry(0.13, 0.11, 0.34), brickMat, x, 0.06, 0);
  add(new THREE.BoxGeometry(0.46, 0.025, 0.37), tapeMat, 0, 0.09, 0);
  add(new THREE.BoxGeometry(0.19, 0.045, 0.25), screenMat, 0.02, 0.13, 0.0);
  add(new THREE.BoxGeometry(0.13, 0.013, 0.07), new THREE.MeshBasicMaterial({ color: 0x2f5a3f }), 0.0, 0.157, -0.06);
  for (let i = 0; i < 6; i++) {
    add(new THREE.BoxGeometry(0.025, 0.018, 0.025), new THREE.MeshBasicMaterial({ color: 0xb7b4a8 }), -0.065 + (i % 3) * 0.045, 0.16, 0.035 + Math.floor(i / 3) * 0.04);
  }
  add(new THREE.BoxGeometry(0.09, 0.02, 0.1), new THREE.MeshLambertMaterial({ color: 0x33363a }), 0.145, 0.145, 0.075);
  for (let i = 0; i < 9; i++) {
    add(new THREE.BoxGeometry(0.018, 0.008, 0.018), new THREE.MeshBasicMaterial({ color: 0xb8b1a0 }), 0.115 + (i % 3) * 0.028, 0.16, 0.045 + Math.floor(i / 3) * 0.028);
  }
  add(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 6), new THREE.MeshLambertMaterial({ color: 0x1d1e21 }), 0.19, 0.23, -0.12);
  add(new THREE.CylinderGeometry(0.006, 0.006, 0.18, 6), new THREE.MeshLambertMaterial({ color: 0xc34b33 }), -0.16, 0.13, 0.09, 0, 0, Math.PI / 2);
  add(new THREE.CylinderGeometry(0.006, 0.006, 0.17, 6), new THREE.MeshLambertMaterial({ color: 0xd6b23f }), -0.15, 0.11, -0.08, 0, 0, Math.PI / 2);
  const ledMat = new THREE.MeshBasicMaterial({ color: 0xff2a1a });
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), ledMat);
  led.position.set(-0.075, 0.17, -0.11);
  group.add(led);
  // Disabled real-time light (kept as a data node for the pulsing logic); a
  // visible PointLight would force a shader variant change for every world object.
  const beep = new THREE.PointLight(0xff3a22, 0, 5, 2);
  beep.position.set(-0.075, 0.3, -0.11);
  beep.visible = false;
  group.add(beep);
  return { group, led, ledMat, beep };
}

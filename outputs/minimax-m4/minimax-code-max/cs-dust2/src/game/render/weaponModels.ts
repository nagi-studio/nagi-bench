import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { WeaponId } from '../types';

/**
 * Procedural weapon models built from boxes and cylinders.
 *
 * Convention: the origin sits at the top of the pistol grip, the barrel points down -Z
 * and +Y is up. `muzzle` and `support` (where the off hand holds the weapon) are in the
 * same local space. The same models are used for the first-person view model and for
 * the weapon a character carries in third person.
 */
export interface WeaponModel {
  group: THREE.Group;
  muzzle: THREE.Vector3;
  support: THREE.Vector3;
}

const paints = new Map<number, THREE.Color>();

/** Colour of a part. Roughness / metalness arguments are kept for readability only. */
function mat(color: number, _roughness = 0.6, _metalness = 0.2, _emissive = 0): THREE.Color {
  let c = paints.get(color);
  if (!c) {
    c = new THREE.Color(color);
    paints.set(color, c);
  }
  return c;
}

let bodyMaterial: THREE.MeshStandardMaterial | null = null;

/**
 * Every weapon shares one material and is baked into a single mesh with vertex colours:
 * a rifle is ~20 boxes and cylinders, and ten characters carry one each, so drawing them
 * separately would cost hundreds of draw calls per frame.
 *
 * There is no environment map to reflect, so the metalness is low: a fully metallic
 * surface would have almost no diffuse term and would render black.
 */
function bake(group: THREE.Group): THREE.Mesh {
  bodyMaterial ??= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.2 });
  const parts: THREE.BufferGeometry[] = [];
  group.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const g = mesh.geometry.clone();
    mesh.updateMatrix();
    g.applyMatrix4(mesh.matrix);
    const c = mesh.userData.color as THREE.Color;
    const n = g.getAttribute('position').count;
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    parts.push(g);
  });
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  const mesh = new THREE.Mesh(merged, bodyMaterial);
  mesh.castShadow = true;
  return mesh;
}

const WOOD = 0x8a5a2b;
const WOOD_DARK = 0x6a4220;
const GUNMETAL = 0x4c515a;
const POLYMER = 0x35383e;
const STEEL = 0x9aa0a6;
const OLIVE = 0x4b5f3b;

function box(
  w: number,
  h: number,
  d: number,
  color: THREE.Color,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d));
  mesh.userData.color = color;
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  return mesh;
}

/** Cylinder whose axis runs along Z (barrels) unless another axis is given. */
function tube(r: number, len: number, color: THREE.Color, x: number, y: number, z: number, axis: 'x' | 'y' | 'z' = 'z', seg = 10): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg));
  mesh.userData.color = color;
  if (axis === 'z') mesh.rotation.x = Math.PI / 2;
  else if (axis === 'x') mesh.rotation.z = Math.PI / 2;
  mesh.position.set(x, y, z);
  return mesh;
}

function buildAk47(): WeaponModel {
  const g = new THREE.Group();
  const metal = mat(GUNMETAL, 0.45, 0.65);
  const wood = mat(WOOD, 0.7, 0.05);
  const woodDark = mat(WOOD_DARK, 0.75, 0.05);
  g.add(box(0.044, 0.06, 0.27, metal, 0, 0.022, -0.03)); // receiver
  g.add(box(0.04, 0.018, 0.25, mat(0x5a5f67, 0.4, 0.7), 0, 0.06, -0.03)); // dust cover
  g.add(box(0.02, 0.016, 0.03, metal, 0, 0.076, 0.07)); // rear sight
  g.add(box(0.046, 0.05, 0.2, wood, 0, 0.014, -0.265)); // handguard
  g.add(tube(0.011, 0.2, metal, 0, 0.052, -0.265)); // gas tube
  g.add(tube(0.0095, 0.44, metal, 0, 0.026, -0.42)); // barrel
  g.add(box(0.012, 0.05, 0.02, metal, 0, 0.058, -0.56)); // front sight
  g.add(tube(0.013, 0.045, metal, 0, 0.026, -0.655)); // muzzle brake
  g.add(box(0.04, 0.075, 0.25, wood, 0, -0.008, 0.22, -0.13)); // stock
  g.add(box(0.034, 0.1, 0.046, woodDark, 0, -0.062, 0.05, 0.3)); // grip
  // Curved magazine.
  g.add(box(0.03, 0.075, 0.06, metal, 0, -0.046, -0.078, -0.15));
  g.add(box(0.03, 0.075, 0.058, metal, 0, -0.108, -0.1, -0.38));
  g.add(box(0.03, 0.07, 0.055, metal, 0, -0.162, -0.134, -0.6));
  g.add(box(0.008, 0.008, 0.07, metal, 0, -0.03, -0.01)); // trigger guard
  g.add(tube(0.006, 0.03, metal, 0.03, 0.04, -0.02, 'x')); // charging handle
  return { group: g, muzzle: new THREE.Vector3(0, 0.026, -0.68), support: new THREE.Vector3(0, 0.0, -0.27) };
}

function buildM4a4(): WeaponModel {
  const g = new THREE.Group();
  const metal = mat(0x41454c, 0.5, 0.55);
  const poly = mat(POLYMER, 0.8, 0.1);
  g.add(box(0.042, 0.05, 0.2, metal, 0, 0.03, -0.02)); // upper receiver
  g.add(box(0.022, 0.012, 0.19, metal, 0, 0.061, -0.02)); // top rail
  g.add(box(0.04, 0.046, 0.16, poly, 0, -0.012, 0.0)); // lower receiver
  g.add(box(0.028, 0.13, 0.055, mat(0x5c6068, 0.5, 0.5), 0, -0.092, -0.046, -0.12)); // magazine
  g.add(box(0.032, 0.09, 0.04, poly, 0, -0.072, 0.062, 0.3)); // grip
  g.add(tube(0.014, 0.2, metal, 0, 0.03, 0.17)); // buffer tube
  g.add(box(0.04, 0.09, 0.13, poly, 0, 0.008, 0.25)); // stock
  g.add(box(0.046, 0.05, 0.24, mat(0x4b4f57, 0.6, 0.4), 0, 0.03, -0.24)); // handguard
  for (let i = 0; i < 5; i++) g.add(box(0.05, 0.006, 0.018, metal, 0, 0.058, -0.15 - i * 0.045)); // rail slots
  g.add(tube(0.009, 0.22, metal, 0, 0.03, -0.46)); // barrel
  g.add(tube(0.012, 0.045, metal, 0, 0.03, -0.575)); // flash hider
  g.add(box(0.012, 0.032, 0.02, metal, 0, 0.07, -0.33)); // front sight
  g.add(box(0.016, 0.022, 0.02, metal, 0, 0.076, 0.06)); // rear sight
  return { group: g, muzzle: new THREE.Vector3(0, 0.03, -0.6), support: new THREE.Vector3(0, 0.005, -0.25) };
}

function buildAwp(): WeaponModel {
  const g = new THREE.Group();
  const olive = mat(OLIVE, 0.7, 0.1);
  const metal = mat(0x3c3e44, 0.45, 0.7);
  g.add(box(0.05, 0.062, 0.44, olive, 0, 0.012, -0.08)); // chassis
  g.add(box(0.046, 0.1, 0.3, olive, 0, -0.008, 0.29)); // stock
  g.add(box(0.04, 0.03, 0.16, olive, 0, 0.055, 0.25)); // cheek piece
  g.add(box(0.05, 0.11, 0.025, mat(POLYMER, 0.9, 0), 0, -0.008, 0.45)); // butt pad
  g.add(tube(0.012, 0.64, metal, 0, 0.036, -0.61)); // barrel
  g.add(box(0.03, 0.026, 0.05, metal, 0, 0.036, -0.94)); // muzzle brake
  // Scope.
  g.add(tube(0.022, 0.3, metal, 0, 0.098, -0.06, 'z', 12));
  g.add(tube(0.029, 0.07, metal, 0, 0.098, -0.235, 'z', 12));
  g.add(tube(0.026, 0.05, metal, 0, 0.098, 0.105, 'z', 12));
  g.add(tube(0.025, 0.004, mat(0x2a5d8f, 0.2, 0.6, 0x0a1c30), 0, 0.098, -0.272, 'z', 12)); // objective lens
  g.add(tube(0.022, 0.004, mat(0x2a5d8f, 0.2, 0.6, 0x0a1c30), 0, 0.098, 0.132, 'z', 12)); // eyepiece lens
  g.add(box(0.03, 0.035, 0.02, metal, 0, 0.07, -0.15));
  g.add(box(0.03, 0.035, 0.02, metal, 0, 0.07, 0.03));
  g.add(tube(0.01, 0.02, metal, 0, 0.128, -0.06, 'y'));
  g.add(tube(0.01, 0.02, metal, 0.03, 0.098, -0.06, 'x'));
  g.add(tube(0.006, 0.045, metal, 0.042, 0.03, 0.05, 'x')); // bolt handle
  g.add(box(0.03, 0.05, 0.085, metal, 0, -0.045, -0.08)); // magazine
  g.add(box(0.035, 0.09, 0.045, mat(POLYMER, 0.85, 0.05), 0, -0.062, 0.1, 0.25)); // grip
  g.add(tube(0.006, 0.26, metal, 0.02, -0.01, -0.34)); // folded bipod
  g.add(tube(0.006, 0.26, metal, -0.02, -0.01, -0.34));
  return { group: g, muzzle: new THREE.Vector3(0, 0.036, -0.97), support: new THREE.Vector3(0, -0.01, -0.3) };
}

function buildGlock(): WeaponModel {
  const g = new THREE.Group();
  const slide = mat(0x4c5058, 0.4, 0.6);
  const frame = mat(POLYMER, 0.85, 0.05);
  g.add(box(0.028, 0.03, 0.185, slide, 0, 0.03, -0.06));
  g.add(box(0.027, 0.022, 0.15, frame, 0, 0.005, -0.045));
  g.add(box(0.028, 0.095, 0.045, frame, 0, -0.046, 0.03, 0.2));
  g.add(box(0.01, 0.008, 0.055, frame, 0, -0.022, -0.03));
  g.add(box(0.006, 0.008, 0.008, slide, 0, 0.049, -0.145));
  g.add(box(0.012, 0.008, 0.008, slide, 0, 0.049, 0.025));
  return { group: g, muzzle: new THREE.Vector3(0, 0.03, -0.155), support: new THREE.Vector3(-0.01, -0.04, 0.02) };
}

function buildUsp(): WeaponModel {
  const g = new THREE.Group();
  const slide = mat(0x7d838a, 0.35, 0.75);
  const frame = mat(POLYMER, 0.85, 0.05);
  g.add(box(0.028, 0.03, 0.165, slide, 0, 0.03, -0.045));
  g.add(box(0.027, 0.022, 0.14, frame, 0, 0.005, -0.035));
  g.add(box(0.028, 0.1, 0.045, frame, 0, -0.048, 0.03, 0.18));
  g.add(box(0.01, 0.008, 0.055, frame, 0, -0.022, -0.03));
  g.add(tube(0.0165, 0.17, mat(0x202225, 0.5, 0.6), 0, 0.03, -0.212, 'z', 12)); // suppressor
  g.add(box(0.006, 0.008, 0.008, slide, 0, 0.049, -0.12));
  g.add(box(0.012, 0.008, 0.008, slide, 0, 0.049, 0.03));
  return { group: g, muzzle: new THREE.Vector3(0, 0.03, -0.3), support: new THREE.Vector3(-0.01, -0.04, 0.02) };
}

function buildDeagle(): WeaponModel {
  const g = new THREE.Group();
  const chrome = mat(0xb9bec4, 0.25, 0.9);
  const grip = mat(0x2c2e33, 0.9, 0.05);
  g.add(box(0.032, 0.042, 0.2, chrome, 0, 0.035, -0.075));
  g.add(box(0.012, 0.008, 0.17, chrome, 0, 0.06, -0.085));
  g.add(box(0.03, 0.025, 0.17, chrome, 0, 0.004, -0.055));
  g.add(box(0.032, 0.105, 0.05, grip, 0, -0.052, 0.03, 0.2));
  g.add(box(0.01, 0.008, 0.06, chrome, 0, -0.024, -0.03));
  g.add(box(0.008, 0.02, 0.012, chrome, 0, 0.05, 0.035)); // hammer
  return { group: g, muzzle: new THREE.Vector3(0, 0.035, -0.178), support: new THREE.Vector3(-0.01, -0.045, 0.02) };
}

function buildKnife(): WeaponModel {
  const g = new THREE.Group();
  const blade = mat(0xc8cdd2, 0.25, 0.9);
  g.add(box(0.004, 0.032, 0.17, blade, 0, 0.01, -0.13));
  g.add(box(0.004, 0.022, 0.05, blade, 0, 0.004, -0.235, 0.35));
  g.add(box(0.012, 0.052, 0.012, mat(0x3a3d42, 0.4, 0.7), 0, 0.006, -0.04));
  g.add(box(0.022, 0.03, 0.11, mat(0x303237, 0.9, 0.05), 0, 0, 0.02));
  return { group: g, muzzle: new THREE.Vector3(0, 0.01, -0.26), support: new THREE.Vector3(0, 0, 0.02) };
}

const builders: Record<WeaponId, () => WeaponModel> = {
  ak47: buildAk47,
  m4a4: buildM4a4,
  awp: buildAwp,
  glock: buildGlock,
  usp: buildUsp,
  deagle: buildDeagle,
  knife: buildKnife,
};

export function buildWeaponModel(id: WeaponId): WeaponModel {
  const m = builders[id]();
  const group = new THREE.Group();
  group.add(bake(m.group));
  return { group, muzzle: m.muzzle, support: m.support };
}

/** The C4 charge. Origin at the centre of its base. */
export function buildC4Model(): { group: THREE.Group; led: THREE.Mesh } {
  const body = new THREE.Group();
  body.add(box(0.3, 0.07, 0.2, mat(0x4d5238, 0.8, 0.1), 0, 0.035, 0));
  body.add(box(0.31, 0.02, 0.21, mat(0x2b2d22, 0.9, 0), 0, 0.012, 0));
  body.add(box(0.11, 0.014, 0.09, mat(0x1b1c1f, 0.6, 0.3), 0.05, 0.077, 0.01)); // keypad
  body.add(box(0.07, 0.006, 0.025, mat(0x7a1f14, 0.4, 0.1, 0x3a0a05), 0.05, 0.086, -0.02)); // display
  body.add(box(0.012, 0.012, 0.16, mat(0xb02a1e, 0.7, 0), -0.09, 0.076, 0));
  body.add(box(0.012, 0.012, 0.16, mat(0x2a5fb0, 0.7, 0), -0.06, 0.076, 0));
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 6), new THREE.MeshStandardMaterial({ color: 0x300000, emissive: 0xff2200, emissiveIntensity: 0 }));
  led.position.set(-0.11, 0.082, 0.06);
  const g = new THREE.Group();
  g.add(bake(body), led);
  return { group: g, led };
}

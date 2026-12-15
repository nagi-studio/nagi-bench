import * as THREE from 'three';
import type { WeaponId } from '../types';

/**
 * Procedural weapon models built only from three.js primitives.
 * Local convention: origin near the grip, muzzle points toward -Z, +Y is up.
 */

function mat(color: number, metalness: number, roughness: number, extra: Partial<THREE.MeshStandardMaterialParameters> = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
}

interface Mats {
  dark: THREE.MeshStandardMaterial;
  mid: THREE.MeshStandardMaterial;
  light: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  polymer: THREE.MeshStandardMaterial;
  wood: THREE.MeshStandardMaterial;
  woodDark: THREE.MeshStandardMaterial;
  olive: THREE.MeshStandardMaterial;
  oliveDark: THREE.MeshStandardMaterial;
  chrome: THREE.MeshStandardMaterial;
  lens: THREE.MeshStandardMaterial;
  rubber: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  blade: THREE.MeshStandardMaterial;
}

let cachedMats: Mats | null = null;
function getMats(): Mats {
  if (cachedMats) return cachedMats;
  cachedMats = {
    // Lower metalness values keep the weapons readable under direct lights without an env map.
    dark: mat(0x474d56, 0.34, 0.46),
    mid: mat(0x636b78, 0.32, 0.48),
    light: mat(0x8f97a2, 0.34, 0.42),
    steel: mat(0xafb6bf, 0.5, 0.32),
    polymer: mat(0x383c43, 0.1, 0.68),
    wood: mat(0x9b5b2b, 0.05, 0.58),
    woodDark: mat(0x6e3f1e, 0.05, 0.64),
    olive: mat(0x717d53, 0.12, 0.68),
    oliveDark: mat(0x4d563a, 0.16, 0.66),
    chrome: mat(0xd3d9e0, 0.62, 0.22),
    lens: mat(0x3e8dbb, 0.5, 0.08, { emissive: 0x1b6f9e, emissiveIntensity: 0.85 }),
    rubber: mat(0x24262a, 0.05, 0.9),
    brass: mat(0xb28e4a, 0.6, 0.32),
    blade: mat(0xc4ccd4, 0.7, 0.24),
  };
  return cachedMats;
}

function addBox(
  parent: THREE.Object3D,
  material: THREE.Material,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = false;
  parent.add(mesh);
  return mesh;
}

function addCyl(
  parent: THREE.Object3D,
  material: THREE.Material,
  radiusTop: number,
  radiusBottom: number,
  length: number,
  x: number,
  y: number,
  z: number,
  axis: 'z' | 'x' | 'y' = 'z',
  segments = 12,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, length, segments), material);
  if (axis === 'z') mesh.rotation.x = Math.PI / 2;
  else if (axis === 'x') mesh.rotation.z = Math.PI / 2;
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function addMuzzle(group: THREE.Group, x: number, y: number, z: number): void {
  const m = new THREE.Object3D();
  m.name = 'muzzle';
  m.position.set(x, y, z);
  group.add(m);
}

function addTriggerGuard(g: THREE.Group, m: Mats, y: number, z: number, w = 0.02): void {
  addBox(g, m.dark, w, 0.012, 0.075, 0, y - 0.055, z);
  addBox(g, m.dark, w, 0.06, 0.012, 0, y - 0.025, z - 0.036, 0.35);
}

function buildAK(): THREE.Group {
  const m = getMats();
  const g = new THREE.Group();
  g.name = 'weapon-ak47';
  // receiver + dust cover
  addBox(g, m.dark, 0.068, 0.105, 0.34, 0, 0.02, -0.08);
  addBox(g, m.mid, 0.058, 0.036, 0.30, 0, 0.086, -0.09, -0.02);
  addBox(g, m.dark, 0.074, 0.02, 0.11, 0, 0.015, -0.26);
  // stock (wood, slightly dropped)
  addBox(g, m.wood, 0.064, 0.098, 0.30, 0, -0.012, 0.25, -0.13);
  addBox(g, m.woodDark, 0.07, 0.13, 0.035, 0, -0.05, 0.405, -0.13);
  addBox(g, m.wood, 0.045, 0.055, 0.07, 0, -0.04, 0.08, -0.13);
  // pistol grip
  addBox(g, m.woodDark, 0.05, 0.13, 0.06, 0, -0.095, 0.045, 0.28);
  addTriggerGuard(g, m, 0.0, -0.01);
  // handguard
  addBox(g, m.wood, 0.076, 0.068, 0.25, 0, 0.02, -0.36);
  addBox(g, m.wood, 0.06, 0.04, 0.20, 0, 0.08, -0.34);
  addBox(g, m.woodDark, 0.082, 0.012, 0.03, 0, 0.02, -0.25);
  // barrel, gas block, front sight, muzzle brake
  addCyl(g, m.dark, 0.017, 0.017, 0.42, 0, 0.045, -0.50);
  addCyl(g, m.dark, 0.012, 0.012, 0.24, 0, 0.082, -0.38);
  addBox(g, m.dark, 0.034, 0.075, 0.035, 0, 0.095, -0.585);
  addBox(g, m.dark, 0.026, 0.03, 0.05, 0, 0.06, -0.70);
  addCyl(g, m.mid, 0.027, 0.025, 0.085, 0, 0.045, -0.715);
  addBox(g, m.dark, 0.044, 0.025, 0.025, 0, 0.112, -0.585);
  // curved magazine (two angled blocks)
  addBox(g, m.mid, 0.048, 0.13, 0.095, 0, -0.125, -0.12, 0.24);
  addBox(g, m.dark, 0.046, 0.12, 0.09, 0, -0.235, -0.165, 0.52);
  addBox(g, m.mid, 0.054, 0.018, 0.098, 0, -0.175, -0.135, 0.38);
  // charging handle
  addBox(g, m.steel, 0.07, 0.016, 0.025, 0.02, 0.068, -0.17);
  addMuzzle(g, 0, 0.045, -0.765);
  return g;
}

function buildM4(): THREE.Group {
  const m = getMats();
  const g = new THREE.Group();
  g.name = 'weapon-m4a4';
  // receiver
  addBox(g, m.dark, 0.066, 0.10, 0.30, 0, 0.02, -0.07);
  addBox(g, m.mid, 0.06, 0.045, 0.26, 0, 0.078, -0.11);
  // top rail
  for (let i = 0; i < 9; i++) {
    addBox(g, m.dark, 0.036, 0.014, 0.022, 0, 0.108, -0.22 + i * 0.04);
  }
  // handguard + rails
  addBox(g, m.mid, 0.072, 0.078, 0.27, 0, 0.03, -0.375);
  for (let i = 0; i < 4; i++) {
    addBox(g, m.dark, 0.078, 0.014, 0.25, 0, 0.075, -0.375, 0, 0, 0);
    addBox(g, m.dark, 0.084, 0.018, 0.018, 0, 0.03, -0.28 - i * 0.065);
  }
  // barrel and muzzle
  addCyl(g, m.dark, 0.015, 0.015, 0.36, 0, 0.04, -0.52);
  addCyl(g, m.mid, 0.024, 0.022, 0.075, 0, 0.04, -0.705);
  addBox(g, m.dark, 0.02, 0.065, 0.028, 0, 0.085, -0.60);
  addBox(g, m.dark, 0.06, 0.02, 0.035, 0, 0.095, -0.60);
  // stock
  addCyl(g, m.dark, 0.02, 0.02, 0.18, 0, 0.025, 0.19);
  addBox(g, m.mid, 0.06, 0.10, 0.17, 0, -0.005, 0.30);
  addBox(g, m.polymer, 0.064, 0.125, 0.025, 0, -0.02, 0.392);
  addBox(g, m.dark, 0.05, 0.045, 0.09, 0, 0.07, 0.08);
  // pistol grip + magazine + trigger
  addBox(g, m.polymer, 0.046, 0.125, 0.058, 0, -0.095, 0.035, 0.3);
  addTriggerGuard(g, m, 0.0, -0.012);
  addBox(g, m.mid, 0.044, 0.15, 0.07, 0, -0.135, -0.075, 0.14);
  addBox(g, m.dark, 0.048, 0.02, 0.075, 0, -0.21, -0.085, 0.14);
  // rear charging handle / bolt
  addBox(g, m.steel, 0.028, 0.022, 0.04, 0.02, 0.085, 0.04);
  addMuzzle(g, 0, 0.04, -0.75);
  return g;
}

function buildAWP(): THREE.Group {
  const m = getMats();
  const g = new THREE.Group();
  g.name = 'weapon-awp';
  // olive stock / chassis
  addBox(g, m.olive, 0.072, 0.11, 0.34, 0, 0.025, -0.04);
  addBox(g, m.oliveDark, 0.078, 0.045, 0.12, 0, -0.015, -0.20);
  // thumbhole stock: upper + lower + butt
  addBox(g, m.olive, 0.068, 0.10, 0.32, 0, 0.015, 0.28, -0.06);
  addBox(g, m.olive, 0.062, 0.055, 0.22, 0, -0.085, 0.28, -0.06);
  addBox(g, m.oliveDark, 0.072, 0.035, 0.20, 0, 0.085, 0.26, -0.05);
  addBox(g, m.rubber, 0.078, 0.145, 0.035, 0, -0.015, 0.445, -0.06);
  // grip + trigger guard
  addBox(g, m.oliveDark, 0.052, 0.125, 0.06, 0, -0.085, 0.055, 0.3);
  addTriggerGuard(g, m, 0.0, -0.005, 0.022);
  // long heavy barrel + muzzle brake
  addCyl(g, m.oliveDark, 0.022, 0.024, 0.48, 0, 0.05, -0.43, 'z', 12);
  addCyl(g, m.dark, 0.026, 0.026, 0.55, 0, 0.05, -0.62, 'z', 12);
  addCyl(g, m.dark, 0.034, 0.03, 0.12, 0, 0.05, -0.935, 'z', 12);
  addBox(g, m.mid, 0.05, 0.022, 0.03, 0, 0.05, -0.88);
  addBox(g, m.mid, 0.05, 0.022, 0.03, 0, 0.05, -0.97);
  // folded bipod
  addBox(g, m.dark, 0.02, 0.02, 0.24, -0.045, -0.035, -0.45, 0.1);
  addBox(g, m.dark, 0.02, 0.02, 0.24, 0.045, -0.035, -0.45, 0.1);
  addBox(g, m.steel, 0.02, 0.05, 0.03, 0.04, 0.06, 0.015);
  // magazine
  addBox(g, m.dark, 0.052, 0.11, 0.10, 0, -0.09, -0.09);
  addBox(g, m.mid, 0.056, 0.022, 0.105, 0, -0.145, -0.09);
  // scope mounts
  for (const zz of [-0.26, 0.0]) {
    addBox(g, m.dark, 0.03, 0.045, 0.035, 0, 0.105, zz);
    addBox(g, m.dark, 0.035, 0.02, 0.05, 0, 0.135, zz);
  }
  // big scope tube
  addCyl(g, m.polymer, 0.038, 0.038, 0.30, 0, 0.19, -0.13, 'z', 16);
  addCyl(g, m.polymer, 0.032, 0.045, 0.08, 0, 0.19, -0.31, 'z', 16);
  addCyl(g, m.polymer, 0.052, 0.038, 0.085, 0, 0.19, -0.35, 'z', 16);
  addCyl(g, m.polymer, 0.04, 0.034, 0.07, 0, 0.19, 0.05, 'z', 16);
  addCyl(g, m.rubber, 0.049, 0.049, 0.035, 0, 0.19, 0.01, 'z', 16);
  // lenses
  addCyl(g, m.lens, 0.046, 0.046, 0.006, 0, 0.19, -0.394, 'z', 16);
  addCyl(g, m.lens, 0.031, 0.031, 0.006, 0, 0.19, 0.087, 'z', 16);
  // scope adjustment turrets
  addCyl(g, m.mid, 0.017, 0.017, 0.03, 0, 0.238, -0.13, 'y', 10);
  addCyl(g, m.mid, 0.017, 0.017, 0.03, 0.052, 0.19, -0.13, 'x', 10);
  // bolt handle
  addCyl(g, m.steel, 0.018, 0.018, 0.08, 0.055, 0.05, 0.02, 'x', 8);
  addBox(g, m.steel, 0.028, 0.028, 0.028, 0.095, 0.05, 0.02);
  addMuzzle(g, 0, 0.05, -1.0);
  return g;
}

function buildGlock(): THREE.Group {
  const m = getMats();
  const g = new THREE.Group();
  g.name = 'weapon-glock';
  // slide
  addBox(g, m.mid, 0.046, 0.056, 0.20, 0, 0.05, -0.075);
  addBox(g, m.light, 0.048, 0.014, 0.18, 0, 0.083, -0.07);
  addBox(g, m.dark, 0.02, 0.01, 0.05, 0.018, 0.09, -0.085);
  // frame
  addBox(g, m.polymer, 0.042, 0.036, 0.16, 0, 0.004, -0.045);
  // grip
  addBox(g, m.polymer, 0.043, 0.135, 0.068, 0, -0.078, 0.025, 0.24);
  addBox(g, m.dark, 0.046, 0.07, 0.072, 0, -0.085, 0.03, 0.24);
  addTriggerGuard(g, m, 0.008, -0.015, 0.018);
  // barrel peeking
  addCyl(g, m.steel, 0.013, 0.013, 0.03, 0, 0.052, -0.185);
  // sights
  addBox(g, m.dark, 0.01, 0.014, 0.02, 0, 0.093, -0.165);
  addBox(g, m.dark, 0.026, 0.014, 0.022, 0, 0.093, 0.02);
  // slide serrations
  for (let i = 0; i < 4; i++) addBox(g, m.mid, 0.049, 0.044, 0.008, 0, 0.05, -0.012 + i * 0.014);
  addMuzzle(g, 0, 0.052, -0.205);
  return g;
}

function buildUSP(): THREE.Group {
  const m = getMats();
  const g = new THREE.Group();
  g.name = 'weapon-usp';
  // slide
  addBox(g, m.dark, 0.044, 0.058, 0.21, 0, 0.052, -0.085);
  addBox(g, m.mid, 0.046, 0.012, 0.19, 0, 0.085, -0.085);
  // frame
  addBox(g, m.polymer, 0.041, 0.034, 0.17, 0, 0.006, -0.06);
  // grip
  addBox(g, m.polymer, 0.043, 0.14, 0.066, 0, -0.078, 0.022, 0.22);
  addBox(g, m.dark, 0.046, 0.075, 0.07, 0, -0.088, 0.028, 0.22);
  addTriggerGuard(g, m, 0.008, -0.025, 0.018);
  // threaded barrel + suppressor
  addCyl(g, m.mid, 0.016, 0.016, 0.04, 0, 0.054, -0.20);
  addCyl(g, m.polymer, 0.028, 0.028, 0.21, 0, 0.056, -0.32, 'z', 14);
  addCyl(g, m.dark, 0.03, 0.03, 0.02, 0, 0.056, -0.225, 'z', 14);
  addCyl(g, m.dark, 0.03, 0.03, 0.018, 0, 0.056, -0.415, 'z', 14);
  // sights
  addBox(g, m.dark, 0.01, 0.015, 0.02, 0, 0.096, -0.175);
  addBox(g, m.dark, 0.024, 0.014, 0.022, 0, 0.096, 0.01);
  addMuzzle(g, 0, 0.056, -0.435);
  return g;
}

function buildDeagle(): THREE.Group {
  const m = getMats();
  const g = new THREE.Group();
  g.name = 'weapon-deagle';
  // massive chrome slide + barrel
  addBox(g, m.chrome, 0.052, 0.075, 0.29, 0, 0.06, -0.11);
  addBox(g, m.steel, 0.05, 0.022, 0.25, 0, 0.105, -0.125);
  addBox(g, m.mid, 0.044, 0.026, 0.24, 0, 0.014, -0.095);
  // barrel top rib / gas ports
  for (let i = 0; i < 4; i++) addBox(g, m.dark, 0.036, 0.008, 0.014, 0, 0.118, -0.21 + i * 0.045);
  // muzzle
  addCyl(g, m.chrome, 0.024, 0.024, 0.035, 0, 0.06, -0.26, 'z', 12);
  addCyl(g, m.dark, 0.027, 0.027, 0.012, 0, 0.06, -0.272, 'z', 12);
  // frame + grip
  addBox(g, m.chrome, 0.046, 0.038, 0.17, 0, 0.008, -0.06);
  addBox(g, m.polymer, 0.046, 0.145, 0.078, 0, -0.08, 0.025, 0.25);
  addBox(g, m.rubber, 0.05, 0.075, 0.082, 0, -0.085, 0.03, 0.25);
  addTriggerGuard(g, m, 0.012, -0.015, 0.02);
  // hammer + rear sight
  addBox(g, m.chrome, 0.026, 0.03, 0.03, 0, 0.095, 0.04, -0.35);
  addBox(g, m.dark, 0.04, 0.018, 0.025, 0, 0.116, 0.025);
  addBox(g, m.dark, 0.01, 0.016, 0.02, 0, 0.12, -0.23);
  addMuzzle(g, 0, 0.06, -0.295);
  return g;
}

function buildBladeGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  // Coordinates: shape X -> world Z, shape Y -> world Y
  shape.moveTo(-0.02, -0.022);
  shape.lineTo(-0.25, -0.04);
  shape.quadraticCurveTo(-0.32, -0.03, -0.37, 0.012);
  shape.lineTo(-0.25, 0.036);
  shape.lineTo(-0.02, 0.036);
  shape.lineTo(-0.02, -0.022);
  const depth = 0.013;
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 6 });
  geo.translate(0, 0, -depth / 2);
  geo.rotateY(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function buildKnife(): THREE.Group {
  const m = getMats();
  const g = new THREE.Group();
  g.name = 'weapon-knife';
  // handle
  addBox(g, m.polymer, 0.036, 0.052, 0.155, 0, 0.005, 0.065, 0.04);
  for (let i = 0; i < 5; i++) addBox(g, m.dark, 0.04, 0.014, 0.016, 0, 0.008, 0.01 + i * 0.028);
  addBox(g, m.dark, 0.04, 0.06, 0.018, 0, 0.005, 0.148);
  // guard
  addBox(g, m.steel, 0.075, 0.022, 0.034, 0, 0.008, -0.02);
  // blade
  const blade = new THREE.Mesh(buildBladeGeometry(), m.blade);
  g.add(blade);
  // blade spine highlight
  addBox(g, m.steel, 0.015, 0.012, 0.2, 0, 0.036, -0.14);
  addMuzzle(g, 0, 0.01, -0.38);
  return g;
}

export function buildWeaponModel(id: WeaponId): THREE.Group {
  let g: THREE.Group;
  switch (id) {
    case 'ak47':
      g = buildAK();
      break;
    case 'm4a4':
      g = buildM4();
      break;
    case 'awp':
      g = buildAWP();
      break;
    case 'glock':
      g = buildGlock();
      break;
    case 'usp':
      g = buildUSP();
      break;
    case 'deagle':
      g = buildDeagle();
      break;
    case 'knife':
      g = buildKnife();
      break;
  }
  g.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      o.castShadow = false;
      o.receiveShadow = false;
    }
  });
  return g;
}

export function getWeaponMuzzlePosition(model: THREE.Object3D): THREE.Vector3 {
  const muzzle = model.getObjectByName('muzzle');
  if (muzzle) {
    model.updateWorldMatrix(true, false);
    return muzzle.getWorldPosition(new THREE.Vector3());
  }
  return model.getWorldPosition(new THREE.Vector3());
}

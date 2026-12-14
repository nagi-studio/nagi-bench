import * as THREE from 'three';
import type { Team, WeaponId } from './types';
import { mergeRigidMeshes } from './geometry';

export interface CharacterRig {
  group: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  torso: THREE.Group;
  weaponMount: THREE.Group;
  muzzle: THREE.Object3D;
  setWeapon: (id: WeaponId) => void;
  animate: (time: number, speed: number, firing: number, dead: boolean) => void;
}

const material = (color: number, roughness = 0.78, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

function mesh(geometry: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const object = new THREE.Mesh(geometry, mat);
  object.position.set(x, y, z);
  object.castShadow = true;
  object.receiveShadow = true;
  return object;
}

function box(w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  return mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
}

export function createWeaponModel(id: WeaponId, firstPerson = false): THREE.Group {
  const group = new THREE.Group();
  group.name = `weapon-${id}`;
  const dark = material(0x202523, 0.48, 0.65);
  const black = material(0x111513, 0.6, 0.3);
  const steel = material(0x858c89, 0.32, 0.85);
  const wood = material(0x794124, 0.76);
  const tan = material(0x9b8a61, 0.72);
  const accent = material(0x4d5c3c, 0.65);

  if (id === 'ak47') {
    group.add(box(0.12, 0.14, 0.46, dark, 0, 0, -0.08));
    group.add(box(0.1, 0.11, 0.34, wood, 0, -0.01, 0.31));
    group.add(box(0.09, 0.18, 0.1, wood, 0, -0.07, 0.5));
    const mag = box(0.09, 0.27, 0.14, dark, 0, -0.17, -0.08); mag.rotation.x = -0.28; group.add(mag);
    group.add(box(0.055, 0.055, 0.5, dark, 0, 0.025, -0.52));
    group.add(box(0.075, 0.075, 0.18, wood, 0, 0.01, -0.37));
    group.add(box(0.035, 0.06, 0.035, dark, 0, 0.105, -0.63));
    group.add(box(0.04, 0.045, 0.04, dark, 0, 0.09, 0.03));
  } else if (id === 'm4a4') {
    group.add(box(0.13, 0.15, 0.48, dark, 0, 0, -0.06));
    group.add(box(0.1, 0.12, 0.3, black, 0, 0, 0.32));
    group.add(box(0.07, 0.07, 0.24, black, 0, -0.08, 0.37));
    const mag = box(0.09, 0.26, 0.13, dark, 0, -0.18, -0.08); mag.rotation.x = 0.12; group.add(mag);
    group.add(box(0.06, 0.06, 0.46, dark, 0, 0.025, -0.5));
    group.add(box(0.08, 0.08, 0.22, black, 0, 0.02, -0.39));
    group.add(box(0.08, 0.05, 0.23, dark, 0, 0.125, -0.02));
    group.add(box(0.035, 0.07, 0.035, dark, 0, 0.12, -0.56));
  } else if (id === 'awp') {
    group.add(box(0.13, 0.15, 0.55, accent, 0, -0.01, -0.08));
    group.add(box(0.12, 0.18, 0.36, accent, 0, -0.035, 0.39));
    group.add(box(0.07, 0.07, 0.72, dark, 0, 0.025, -0.67));
    group.add(box(0.09, 0.1, 0.28, accent, 0, -0.005, -0.45));
    const mag = box(0.09, 0.16, 0.16, dark, 0, -0.13, -0.06); group.add(mag);
    const scope = mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.36, 12), black, 0, 0.17, -0.1);
    scope.rotation.x = Math.PI / 2; group.add(scope);
    for (const z of [-0.27, 0.08]) {
      const ring = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.045, 12), dark, 0, 0.17, z);
      ring.rotation.x = Math.PI / 2; group.add(ring);
    }
    group.add(box(0.04, 0.05, 0.04, dark, 0, 0.225, -0.27));
    const bolt = box(0.16, 0.035, 0.035, steel, 0.11, 0.02, 0.04); bolt.rotation.z = -0.4; group.add(bolt);
  } else if (id === 'glock' || id === 'usp' || id === 'deagle') {
    const heavy = id === 'deagle';
    const slide = heavy ? steel : dark;
    group.add(box(heavy ? 0.13 : 0.105, heavy ? 0.13 : 0.11, heavy ? 0.42 : 0.34, slide, 0, 0.055, -0.09));
    group.add(box(0.09, 0.23, 0.11, black, 0, -0.1, 0.04));
    group.add(box(0.07, 0.04, 0.22, black, 0, -0.02, -0.12));
    group.add(box(0.025, 0.035, 0.03, dark, 0, 0.135, -0.23));
    group.add(box(0.06, 0.03, 0.025, dark, 0, 0.135, 0.03));
    if (id === 'usp') {
      const suppressor = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.24, 10), dark, 0, 0.06, -0.36);
      suppressor.rotation.x = Math.PI / 2; group.add(suppressor);
    }
  } else {
    group.add(box(0.055, 0.05, 0.19, black, 0, -0.02, 0.04));
    const blade = box(0.025, 0.11, 0.38, steel, 0, 0.015, -0.24);
    blade.rotation.z = 0.08; group.add(blade);
    group.add(box(0.12, 0.035, 0.035, dark, 0, 0.01, -0.07));
  }

  mergeRigidMeshes(group);
  if (firstPerson) group.scale.setScalar(1.25);
  return group;
}

export function createCharacter(team: Team): CharacterRig {
  const group = new THREE.Group();
  const isCT = team === 'CT';
  const shirt = material(isCT ? 0x263c4b : 0xb49a6b);
  const shirtDark = material(isCT ? 0x182832 : 0x76603f);
  const pants = material(isCT ? 0x4b5148 : 0x62533b);
  const vest = material(isCT ? 0x1b252b : 0x5d4933);
  const skin = material(isCT ? 0xc7926c : 0xa87550);
  const boots = material(0x242521);
  const accent = material(isCT ? 0x5b7c91 : 0x9b3529);
  const torso = new THREE.Group();
  group.add(torso);

  torso.add(box(0.58, 0.6, 0.31, shirt, 0, 1.22, 0));
  torso.add(box(0.5, 0.42, 0.09, vest, 0, 1.23, -0.19));
  torso.add(box(0.54, 0.09, 0.34, shirtDark, 0, 0.93, 0));
  torso.add(box(0.12, 0.12, 0.12, skin, 0, 1.57, 0));
  const head = box(0.34, 0.36, 0.33, skin, 0, 1.76, 0);
  torso.add(head);
  torso.add(box(0.37, 0.11, 0.36, isCT ? vest : accent, 0, 1.91, 0));
  if (isCT) {
    torso.add(box(0.4, 0.07, 0.39, vest, 0, 1.98, 0));
    torso.add(box(0.29, 0.08, 0.04, material(0x111a20), 0, 1.77, -0.18));
  } else {
    torso.add(box(0.37, 0.1, 0.035, accent, 0, 1.83, -0.18));
    torso.add(box(0.07, 0.34, 0.05, accent, 0.2, 1.8, 0.13));
  }
  // Chest team patch.
  torso.add(box(0.13, 0.07, 0.025, accent, -0.16, 1.37, -0.245));
  mergeRigidMeshes(torso);

  const makeArm = (side: number) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.37, 1.46, 0);
    shoulder.add(box(0.18, 0.35, 0.19, shirt, 0, -0.16, 0));
    const elbow = new THREE.Group(); elbow.position.y = -0.33;
    elbow.add(box(0.15, 0.32, 0.16, shirtDark, 0, -0.14, 0));
    elbow.add(box(0.14, 0.13, 0.15, skin, 0, -0.33, 0));
    shoulder.add(elbow); torso.add(shoulder);
    shoulder.rotation.x = -1.05; shoulder.rotation.z = side * -0.18;
    elbow.rotation.x = -0.62;
    return shoulder;
  };
  const leftArm = makeArm(-1), rightArm = makeArm(1);

  const makeLeg = (side: number) => {
    const hip = new THREE.Group(); hip.position.set(side * 0.16, 0.88, 0);
    hip.add(box(0.22, 0.43, 0.24, pants, 0, -0.2, 0));
    const knee = new THREE.Group(); knee.position.y = -0.41;
    knee.add(box(0.19, 0.37, 0.21, pants, 0, -0.17, 0));
    knee.add(box(0.21, 0.14, 0.32, boots, 0, -0.38, -0.05));
    hip.add(knee); group.add(hip);
    return hip;
  };
  const leftLeg = makeLeg(-1), rightLeg = makeLeg(1);

  const weaponMount = new THREE.Group();
  weaponMount.position.set(0.25, 1.22, -0.35);
  torso.add(weaponMount);
  const muzzle = new THREE.Object3D(); muzzle.position.set(0, 0.03, -0.85); weaponMount.add(muzzle);
  let currentWeapon: THREE.Group | null = null;
  const setWeapon = (id: WeaponId) => {
    if (currentWeapon) weaponMount.remove(currentWeapon);
    currentWeapon = createWeaponModel(id);
    currentWeapon.scale.setScalar(0.82);
    weaponMount.add(currentWeapon);
  };
  setWeapon(isCT ? 'usp' : 'glock');

  let walkTime = 0;
  const animate = (time: number, speed: number, firing: number, dead: boolean) => {
    walkTime += time * Math.min(speed, 6) * 2.2;
    const swing = Math.sin(walkTime) * Math.min(speed / 5, 1) * 0.62;
    leftLeg.rotation.x = dead ? 1.25 : swing;
    rightLeg.rotation.x = dead ? -0.8 : -swing;
    leftArm.rotation.x = -1.05 - swing * 0.12;
    rightArm.rotation.x = -1.05 + swing * 0.12 + firing * 0.12;
    torso.position.y = dead ? -0.55 : Math.abs(Math.sin(walkTime)) * Math.min(speed / 6, 1) * 0.035;
    torso.rotation.x = dead ? 1.35 : 0;
    group.rotation.z = dead ? 1.45 : 0;
    weaponMount.rotation.x = firing * -0.08;
  };
  return { group, leftLeg, rightLeg, leftArm, rightArm, torso, weaponMount, muzzle, setWeapon, animate };
}

export interface WorldHitbox {
  zone: 'head' | 'chest' | 'abdomen' | 'arms' | 'legs';
  center: THREE.Vector3;
  half: THREE.Vector3;
}

export function getHitboxes(position: THREE.Vector3, yaw: number): WorldHitbox[] {
  const local: Array<[WorldHitbox['zone'], number, number, number, number, number, number]> = [
    ['head', 0, 1.76, 0, 0.18, 0.2, 0.18],
    ['chest', 0, 1.28, 0, 0.3, 0.25, 0.2],
    ['abdomen', 0, 1.0, 0, 0.27, 0.17, 0.18],
    ['arms', -0.39, 1.25, -0.08, 0.13, 0.34, 0.16],
    ['arms', 0.39, 1.25, -0.08, 0.13, 0.34, 0.16],
    ['legs', -0.16, 0.5, 0, 0.13, 0.43, 0.15],
    ['legs', 0.16, 0.5, 0, 0.13, 0.43, 0.15],
  ];
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return local.map(([zone, x, y, z, hx, hy, hz]) => ({
    zone,
    center: new THREE.Vector3(position.x + c * x + s * z, position.y + y, position.z - s * x + c * z),
    half: new THREE.Vector3(hx, hy, hz),
  }));
}

export function rayHitActor(
  origin: THREE.Vector3, direction: THREE.Vector3, position: THREE.Vector3, yaw: number, maxDistance: number,
): { zone: WorldHitbox['zone']; distance: number } | null {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const rel = origin.clone().sub(position);
  const localOrigin = new THREE.Vector3(c * rel.x - s * rel.z, rel.y, s * rel.x + c * rel.z);
  const localDir = new THREE.Vector3(c * direction.x - s * direction.z, direction.y, s * direction.x + c * direction.z).normalize();
  let best: { zone: WorldHitbox['zone']; distance: number } | null = null;
  const boxes: Array<[WorldHitbox['zone'], number, number, number, number, number, number]> = [
    ['head', 0, 1.76, 0, 0.19, 0.21, 0.19], ['chest', 0, 1.28, 0, 0.31, 0.26, 0.21],
    ['abdomen', 0, 1.0, 0, 0.28, 0.18, 0.19], ['arms', -0.39, 1.25, -0.08, 0.14, 0.35, 0.17],
    ['arms', 0.39, 1.25, -0.08, 0.14, 0.35, 0.17], ['legs', -0.16, 0.5, 0, 0.14, 0.44, 0.16],
    ['legs', 0.16, 0.5, 0, 0.14, 0.44, 0.16],
  ];
  for (const [zone, x, y, z, hx, hy, hz] of boxes) {
    let tMin = 0, tMax = maxDistance;
    for (const axis of ['x', 'y', 'z'] as const) {
      const center = axis === 'x' ? x : axis === 'y' ? y : z;
      const half = axis === 'x' ? hx : axis === 'y' ? hy : hz;
      const o = localOrigin[axis], d = localDir[axis];
      if (Math.abs(d) < 1e-7) {
        if (o < center - half || o > center + half) { tMin = Infinity; break; }
      } else {
        let t1 = (center - half - o) / d, t2 = (center + half - o) / d;
        if (t1 > t2) [t1, t2] = [t2, t1];
        tMin = Math.max(tMin, t1); tMax = Math.min(tMax, t2);
        if (tMin > tMax) break;
      }
    }
    if (tMin <= tMax && tMin >= 0 && tMin <= maxDistance && (!best || tMin < best.distance)) best = { zone, distance: tMin };
  }
  return best;
}

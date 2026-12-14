import * as THREE from 'three';
import type { Actor, HitZone, Team, WeaponId } from './types';
import { WEAPONS } from './weapons';

const geometryCache = new Map<string, THREE.BufferGeometry>();

function boxGeometry(width: number, height: number, depth: number): THREE.BoxGeometry {
  const key = `${width}:${height}:${depth}`;
  let geometry = geometryCache.get(key);
  if (!geometry) {
    geometry = new THREE.BoxGeometry(width, height, depth);
    geometryCache.set(key, geometry);
  }
  return geometry as THREE.BoxGeometry;
}

function material(color: number, roughness = 0.82, metalness = 0): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function mesh(
  geometry: THREE.BufferGeometry,
  meshMaterial: THREE.Material,
  position: [number, number, number],
): THREE.Mesh {
  const result = new THREE.Mesh(geometry, meshMaterial);
  result.position.set(...position);
  result.castShadow = true;
  result.receiveShadow = true;
  return result;
}

function cylinder(radius: number, length: number, meshMaterial: THREE.Material): THREE.Mesh {
  const result = mesh(new THREE.CylinderGeometry(radius, radius, length, 10), meshMaterial, [0, 0, 0]);
  result.rotation.x = Math.PI / 2;
  return result;
}

function gunPart(
  group: THREE.Group,
  size: [number, number, number],
  position: [number, number, number],
  meshMaterial: THREE.Material,
): THREE.Mesh {
  const part = mesh(boxGeometry(...size), meshMaterial, position);
  group.add(part);
  return part;
}

export interface ActorModel {
  root: THREE.Group;
  hitMeshes: THREE.Mesh[];
  hitZones: Partial<Record<HitZone, THREE.Object3D>>;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  weaponMount: THREE.Group;
}

export function createActorModel(team: Team, slot: number): ActorModel {
  const root = new THREE.Group();
  const isCT = team === 'CT';
  const uniform = material(isCT ? 0x365a70 : 0xa17b4e);
  const uniformDark = material(isCT ? 0x243e4e : 0x665039);
  const pants = material(isCT ? 0x59605a : 0x51483c);
  const vest = material(isCT ? 0x1e2c34 : 0x3c342b);
  const skin = material(slot % 3 === 0 ? 0xc48e68 : slot % 3 === 1 ? 0x9a684b : 0xd2a17b);
  const boots = material(0x252725);
  const accent = material(isCT ? 0x6ea3c4 : 0xb9553c);

  const abdomen = mesh(boxGeometry(0.5, 0.28, 0.3), uniformDark, [0, 0.98, 0]);
  const torso = mesh(boxGeometry(0.62, 0.58, 0.34), uniform, [0, 1.36, 0]);
  const chestRig = mesh(boxGeometry(0.54, 0.38, 0.08), vest, [0, 1.35, -0.2]);
  root.add(abdomen, torso, chestRig);

  const neck = mesh(boxGeometry(0.16, 0.13, 0.16), skin, [0, 1.71, 0]);
  const head = mesh(boxGeometry(0.34, 0.36, 0.33), skin, [0, 1.9, 0]);
  const face = mesh(boxGeometry(0.3, 0.1, 0.03), material(0x3a2c25), [0, 1.9, -0.18]);
  root.add(neck, head, face);

  if (isCT) {
    const helmet = mesh(boxGeometry(0.41, 0.17, 0.4), vest, [0, 2.08, 0]);
    const helmetStripe = mesh(boxGeometry(0.09, 0.18, 0.41), accent, [0, 2.09, 0]);
    const visor = mesh(boxGeometry(0.32, 0.07, 0.04), material(0x172329, 0.3), [0, 1.99, -0.19]);
    root.add(helmet, helmetStripe, visor);
  } else {
    const headwrap = mesh(boxGeometry(0.38, 0.14, 0.37), accent, [0, 2.07, 0]);
    const scarf = mesh(boxGeometry(0.42, 0.12, 0.34), accent, [0, 1.67, 0]);
    root.add(headwrap, scarf);
  }

  const makeLeg = (side: number): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.17, 0.9, 0);
    const thigh = mesh(boxGeometry(0.22, 0.44, 0.24), pants, [0, -0.22, 0]);
    const shin = mesh(boxGeometry(0.2, 0.4, 0.22), uniformDark, [0, -0.62, 0]);
    const boot = mesh(boxGeometry(0.23, 0.16, 0.35), boots, [0, -0.85, -0.05]);
    pivot.add(thigh, shin, boot);
    root.add(pivot);
    return pivot;
  };
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  const makeArm = (side: number): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.39, 1.56, 0);
    const sleeve = mesh(boxGeometry(0.19, 0.36, 0.21), uniform, [0, -0.17, 0]);
    const forearm = mesh(boxGeometry(0.17, 0.34, 0.18), skin, [0, -0.48, -0.01]);
    const hand = mesh(boxGeometry(0.18, 0.15, 0.19), material(0x2c2d29), [0, -0.69, -0.03]);
    const patch = mesh(boxGeometry(0.205, 0.12, 0.22), accent, [0, -0.2, 0]);
    pivot.add(sleeve, forearm, hand, patch);
    pivot.rotation.x = 1.18;
    pivot.rotation.z = side * -0.16;
    root.add(pivot);
    return pivot;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  leftArm.rotation.x = 1.3;
  leftArm.rotation.z = 0.58;
  rightArm.rotation.x = 1.48;
  rightArm.rotation.z = -0.2;

  const weaponMount = new THREE.Group();
  weaponMount.position.set(0.15, 1.34, -0.42);
  root.add(weaponMount);

  const hitMeshes: THREE.Mesh[] = [];
  const hitZones: Partial<Record<HitZone, THREE.Object3D>> = {};
  const register = (object: THREE.Mesh, zone: HitZone): void => {
    object.userData.hitZone = zone;
    hitMeshes.push(object);
    if (!hitZones[zone]) hitZones[zone] = object;
  };
  register(head, 'head');
  register(torso, 'chest');
  register(abdomen, 'abdomen');
  register(leftArm.children[0] as THREE.Mesh, 'arms');
  register(leftArm.children[1] as THREE.Mesh, 'arms');
  register(rightArm.children[0] as THREE.Mesh, 'arms');
  register(rightArm.children[1] as THREE.Mesh, 'arms');
  register(leftLeg.children[0] as THREE.Mesh, 'legs');
  register(leftLeg.children[1] as THREE.Mesh, 'legs');
  register(rightLeg.children[0] as THREE.Mesh, 'legs');
  register(rightLeg.children[1] as THREE.Mesh, 'legs');

  root.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  return { root, hitMeshes, hitZones, leftLeg, rightLeg, leftArm, rightArm, weaponMount };
}

export function createWeaponModel(weaponId: WeaponId, firstPerson = false): {
  group: THREE.Group;
  muzzle: THREE.Object3D;
} {
  const group = new THREE.Group();
  const definition = WEAPONS[weaponId];
  const bodyMaterial = material(definition.color, 0.55, 0.35);
  const darkMetal = material(0x242a2b, 0.48, 0.65);
  const wood = material(0x7c4328, 0.78, 0.02);
  const grip = material(0x252725, 0.9);
  const accent = material(0xb7c0bd, 0.35, 0.8);
  const muzzle = new THREE.Object3D();

  if (weaponId === 'ak47') {
    gunPart(group, [0.11, 0.13, 0.42], [0, 0, -0.08], bodyMaterial);
    gunPart(group, [0.1, 0.11, 0.3], [0, 0.015, 0.26], wood);
    gunPart(group, [0.09, 0.16, 0.1], [0, -0.03, 0.43], wood);
    const barrel = cylinder(0.022, 0.42, darkMetal);
    barrel.position.set(0, 0.025, -0.47);
    group.add(barrel);
    const frontSight = gunPart(group, [0.035, 0.09, 0.035], [0, 0.09, -0.61], darkMetal);
    frontSight.rotation.x = -0.1;
    gunPart(group, [0.075, 0.2, 0.11], [0, -0.14, 0.03], grip).rotation.x = -0.25;
    const magazine = new THREE.Group();
    magazine.position.set(0, -0.08, -0.14);
    for (let index = 0; index < 4; index += 1) {
      const segment = gunPart(
        magazine,
        [0.075, 0.09, 0.11],
        [0, -index * 0.065, -index * 0.025],
        darkMetal,
      );
      segment.rotation.x = -0.18 - index * 0.1;
    }
    group.add(magazine);
    gunPart(group, [0.035, 0.045, 0.16], [0, 0.095, -0.02], darkMetal);
    muzzle.position.set(0, 0.025, -0.7);
  } else if (weaponId === 'm4a4') {
    gunPart(group, [0.11, 0.14, 0.4], [0, 0, -0.06], bodyMaterial);
    gunPart(group, [0.1, 0.12, 0.28], [0, 0.015, 0.28], bodyMaterial);
    gunPart(group, [0.09, 0.17, 0.1], [0, -0.03, 0.45], grip);
    const barrel = cylinder(0.02, 0.38, darkMetal);
    barrel.position.set(0, 0.025, -0.44);
    group.add(barrel);
    gunPart(group, [0.06, 0.06, 0.2], [0, 0.025, -0.61], darkMetal);
    gunPart(group, [0.075, 0.24, 0.1], [0, -0.17, 0.02], darkMetal).rotation.x = 0.16;
    gunPart(group, [0.07, 0.18, 0.1], [0, -0.14, -0.16], grip).rotation.x = -0.12;
    gunPart(group, [0.075, 0.075, 0.15], [0, 0.11, -0.03], darkMetal);
    gunPart(group, [0.04, 0.065, 0.04], [0, 0.17, -0.08], accent);
    gunPart(group, [0.03, 0.08, 0.03], [0, 0.09, -0.55], darkMetal);
    muzzle.position.set(0, 0.025, -0.72);
  } else if (weaponId === 'awp') {
    gunPart(group, [0.12, 0.15, 0.52], [0, 0, -0.08], bodyMaterial);
    gunPart(group, [0.11, 0.18, 0.34], [0, -0.02, 0.34], bodyMaterial);
    gunPart(group, [0.1, 0.2, 0.08], [0, -0.04, 0.54], grip);
    const barrel = cylinder(0.026, 0.76, darkMetal);
    barrel.position.set(0, 0.035, -0.69);
    group.add(barrel);
    const scope = cylinder(0.055, 0.34, darkMetal);
    scope.position.set(0, 0.17, -0.08);
    group.add(scope);
    const lens = cylinder(0.047, 0.012, material(0x5fa7b5, 0.1, 0.55));
    lens.position.set(0, 0.17, -0.255);
    group.add(lens);
    gunPart(group, [0.04, 0.1, 0.05], [0, 0.1, -0.22], darkMetal);
    gunPart(group, [0.04, 0.1, 0.05], [0, 0.1, 0.08], darkMetal);
    gunPart(group, [0.08, 0.2, 0.12], [0, -0.16, 0.02], grip);
    gunPart(group, [0.085, 0.16, 0.12], [0, -0.13, -0.19], darkMetal);
    muzzle.position.set(0, 0.035, -1.08);
  } else if (weaponId === 'knife') {
    gunPart(group, [0.055, 0.06, 0.18], [0, 0, 0.02], grip);
    const blade = mesh(new THREE.BoxGeometry(0.018, 0.1, 0.34), accent, [0, 0.02, -0.23]);
    blade.rotation.z = 0.12;
    group.add(blade);
    gunPart(group, [0.075, 0.025, 0.05], [0, 0.01, -0.08], darkMetal);
    muzzle.position.set(0, 0, -0.4);
  } else {
    const heavy = weaponId === 'deagle';
    gunPart(group, [heavy ? 0.1 : 0.085, heavy ? 0.14 : 0.11, heavy ? 0.36 : 0.28], [0, 0.03, -0.08], bodyMaterial);
    gunPart(group, [0.075, 0.22, 0.1], [0, -0.14, 0.03], grip).rotation.x = -0.18;
    gunPart(group, [0.06, 0.045, 0.12], [0, -0.015, -0.24], darkMetal);
    gunPart(group, [0.025, 0.035, 0.035], [0, 0.1, -0.2], darkMetal);
    gunPart(group, [0.025, 0.035, 0.035], [0, 0.1, 0.04], darkMetal);
    if (weaponId === 'usp') {
      const suppressor = cylinder(0.032, 0.2, darkMetal);
      suppressor.position.set(0, 0.03, -0.37);
      group.add(suppressor);
      muzzle.position.set(0, 0.03, -0.48);
    } else {
      muzzle.position.set(0, 0.03, -0.31);
    }
  }

  group.add(muzzle);
  if (firstPerson) {
    group.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = false;
        object.receiveShadow = false;
        object.renderOrder = 10;
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        for (const objectMaterial of materials) {
          objectMaterial.depthTest = true;
        }
      }
    });
  }
  return { group, muzzle };
}

export function setActorWeaponModel(actor: Actor, weaponId: WeaponId): void {
  actor.weaponMount.clear();
  const model = createWeaponModel(weaponId);
  model.group.scale.setScalar(0.88);
  actor.weaponMount.add(model.group);
  actor.muzzle = model.muzzle;
}

export function createViewModel(weaponId: WeaponId): THREE.Group {
  const root = new THREE.Group();
  const { group } = createWeaponModel(weaponId, true);
  group.position.set(0.27, -0.25, -0.5);
  group.rotation.set(0.015, -0.035, 0);
  root.add(group);

  const sleeve = material(WEAPONS[weaponId].slot === 'melee' ? 0x51483c : 0x365a70);
  const glove = material(0x242825);
  const rightArm = mesh(boxGeometry(0.11, 0.11, 0.38), sleeve, [0.3, -0.34, -0.25]);
  rightArm.rotation.x = -0.22;
  const rightHand = mesh(boxGeometry(0.1, 0.11, 0.13), glove, [0.27, -0.27, -0.39]);
  const leftArm = mesh(boxGeometry(0.1, 0.1, 0.42), sleeve, [0.06, -0.36, -0.42]);
  leftArm.rotation.set(-0.35, 0.48, -0.15);
  const leftHand = mesh(boxGeometry(0.11, 0.1, 0.13), glove, [0.19, -0.27, -0.57]);
  root.add(rightArm, rightHand, leftArm, leftHand);
  root.userData.gun = group;
  return root;
}

export function createC4Model(): { group: THREE.Group; light: THREE.PointLight; led: THREE.Mesh } {
  const group = new THREE.Group();
  const bodyMaterial = material(0x3d4440, 0.72, 0.22);
  const body = mesh(boxGeometry(0.52, 0.18, 0.38), bodyMaterial, [0, 0.11, 0]);
  const keypad = mesh(boxGeometry(0.25, 0.025, 0.19), material(0x202725), [0, 0.215, -0.02]);
  group.add(body, keypad);
  for (let row = 0; row < 3; row += 1) {
    for (let column = 0; column < 3; column += 1) {
      group.add(
        mesh(
          boxGeometry(0.045, 0.012, 0.035),
          material(0x8b9187),
          [-0.075 + column * 0.075, 0.235, -0.075 + row * 0.055],
        ),
      );
    }
  }
  const antenna = cylinder(0.008, 0.32, material(0x1f2422, 0.4, 0.6));
  antenna.rotation.x = 0;
  antenna.position.set(0.18, 0.34, 0.1);
  group.add(antenna);
  const led = mesh(
    new THREE.SphereGeometry(0.027, 8, 6),
    new THREE.MeshStandardMaterial({ color: 0xff2e20, emissive: 0xff1608, emissiveIntensity: 2 }),
    [-0.17, 0.23, -0.12],
  );
  group.add(led);
  const light = new THREE.PointLight(0xff2a12, 0, 5, 2);
  light.position.set(0, 0.45, 0);
  group.add(light);
  return { group, light, led };
}

export function disposeObject(object: THREE.Object3D): void {
  object.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      for (const childMaterial of materials) {
        const map = (childMaterial as THREE.MeshStandardMaterial).map;
        map?.dispose();
        childMaterial.dispose();
      }
    }
  });
}

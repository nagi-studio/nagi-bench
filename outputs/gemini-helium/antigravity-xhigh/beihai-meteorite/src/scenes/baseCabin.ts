import * as THREE from "three";
import { voxelSphere } from "@agentbench/voxel-kit";
import { buildLocatorMesh } from "../characters/props";

export interface BaseCabinWorld {
  group: THREE.Group;
  locator: THREE.Group;
  ledMat: THREE.MeshStandardMaterial;
  dispose: () => void;
}

/**
 * Minimalist dark cabin inside Base One (`一号基地`) for S15 insert:
 * Zhang's detached suit locator blinks quietly on the empty shelf.
 */
export function createBaseCabinWorld(): BaseCabinWorld {
  const group = new THREE.Group();
  group.name = "world:base-cabin";

  const hullMat = new THREE.MeshStandardMaterial({ color: 0x1d252e, roughness: 0.72, metalness: 0.42 });
  const ribMat = new THREE.MeshStandardMaterial({ color: 0x2c3642, roughness: 0.58, metalness: 0.56 });

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.8, 0.2), hullMat);
  backWall.position.set(0, 1.4, -1.5);
  group.add(backWall);

  const floor = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.2, 3.2), ribMat);
  floor.position.set(0, 0, 0);
  group.add(floor);

  // Structural hull ribs
  for (const rx of [-1.4, 1.4]) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.8, 0.34), ribMat);
    rib.position.set(rx, 1.4, -1.36);
    group.add(rib);
  }

  // Metal bunk shelf holding the abandoned locator unit
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.62), ribMat);
  shelf.position.set(-0.22, 0.92, -1.08);
  shelf.receiveShadow = true;
  group.add(shelf);

  const { group: locator, ledMat } = buildLocatorMesh();
  locator.position.set(-0.18, 1.03, -0.96);
  locator.rotation.y = 0.28;
  group.add(locator);

  // Small rectangular armored viewport showing a crisp blue voxel Earth slice outside
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.64, 0.14), ribMat);
  frame.position.set(0.65, 1.56, -1.36);
  group.add(frame);

  const earthMini = new THREE.Mesh(
    voxelSphere(7, (_x, y) => (y > 4 ? 0xd9e8f5 : y > 2 ? 0x2462a3 : 0x103661), { voxel: 0.09 }),
    new THREE.MeshBasicMaterial({ vertexColors: true }),
  );
  earthMini.position.set(0.75, 1.32, -2.6);
  group.add(earthMini);

  const keyLight = new THREE.PointLight(0x4f7ca8, 3.6, 5.5, 1.5);
  keyLight.position.set(0.7, 1.6, -0.2);
  group.add(keyLight);

  const ledGlow = new THREE.PointLight(0x32ff92, 1.1, 1.8, 2);
  ledGlow.position.set(-0.12, 1.12, -0.88);
  group.add(ledGlow);

  return {
    group,
    locator,
    ledMat,
    dispose: () => {
      ledMat.dispose();
    },
  };
}

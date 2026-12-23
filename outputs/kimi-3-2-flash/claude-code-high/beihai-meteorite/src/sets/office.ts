import * as THREE from "three";
import { box } from "./common";
import { makeOfficeScreen, posterTexture, labelTexture } from "../textures";
import { buildVoxelGeometry } from "@agentbench/voxel-kit";

export interface OfficeSet {
  root: THREE.Group;
  holoGroup: THREE.Group;
  holoShipyard: THREE.Group;
  holoScanRing: THREE.Mesh;
  holoLight: THREE.PointLight;
  drawScreen: (t: number) => void;
  tableTopY: number;
}

export function buildOfficeSet(scene: THREE.Scene): OfficeSet {
  const root = new THREE.Group();
  root.name = "office";
  scene.add(root);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0x1c2b3a, roughness: 0.75, metalness: 0.2 });
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x25384b, roughness: 0.6, metalness: 0.3 });
  box(root, 9.6, 0.14, 9.6, 0x1a2430, 0, -0.07, 0); // dark floor
  // Subtle floor tile grid lines
  for (let i = -4; i <= 4; i += 2) {
    box(root, 0.015, 0.004, 9.2, 0x2a3a4d, i, 0.003, 0);
    box(root, 9.2, 0.004, 0.015, 0x2a3a4d, 0, 0.003, i);
  }
  box(root, 9.6, 3.8, 0.2, wallMat, 0, 1.9, -4.7);
  box(root, 9.6, 3.8, 0.2, wallMat, 0, 1.9, 4.7);
  box(root, 0.2, 3.8, 9.4, panelMat, -4.7, 1.9, 0);
  box(root, 0.2, 3.8, 9.4, panelMat, 4.7, 1.9, 0);
  box(root, 9.6, 0.16, 9.6, 0x15202c, 0, 3.8, 0);
  // Wall panel vertical trim & cyan light strips
  for (const x of [-3.4, -1.7, 1.7, 3.4]) box(root, 0.04, 3.4, 0.05, 0x3a556e, x, 1.7, -4.58);
  box(root, 9.2, 0.05, 0.06, new THREE.MeshBasicMaterial({ color: 0x4bb5e8 }), 0, 3.42, -4.57);

  // Wall tactical screen
  const screen = makeOfficeScreen();
  const screenMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.7, 1.85, 0.06),
    new THREE.MeshBasicMaterial({ map: screen.texture }),
  );
  screenMesh.position.set(0, 2.15, -4.56);
  root.add(screenMesh);
  box(root, 3.88, 2.02, 0.05, 0x0e1822, 0, 2.15, -4.59);

  // Military emblem above screen
  const emblem = new THREE.Group();
  emblem.position.set(0, 3.42, -4.5);
  box(emblem, 0.16, 0.16, 0.05, 0xd9b158, 0, 0, 0);
  box(emblem, 0.36, 0.06, 0.04, 0xd9b158, 0, 0, 0);
  box(emblem, 0.06, 0.36, 0.04, 0xd9b158, 0, 0, 0);
  root.add(emblem);

  // Poster on east wall
  const poster = box(root, 0.96, 1.28, 0.02, new THREE.MeshStandardMaterial({ map: posterTexture(), roughness: 0.85 }), 4.58, 2.0, -0.8);
  poster.rotation.y = -Math.PI / 2;

  // Conference table
  const tableTopY = 0.78;
  const tableMat = new THREE.MeshStandardMaterial({ color: 0x26313e, roughness: 0.35, metalness: 0.4 });
  box(root, 3.9, 0.08, 1.7, tableMat, 0, tableTopY - 0.04, 0);
  box(root, 3.4, 0.68, 1.2, 0x1d2732, 0, 0.34, 0);
  // Recessed glowing holo pad in middle of table
  box(root, 1.5, 0.02, 0.9, new THREE.MeshBasicMaterial({ color: 0x1c5b7a }), 0, tableTopY + 0.005, 0);
  // Documents & tablets on table
  box(root, 0.32, 0.012, 0.44, 0xd8e0e8, -1.1, tableTopY + 0.006, -0.4);
  box(root, 0.32, 0.012, 0.44, 0xd8e0e8, 1.05, tableTopY + 0.006, 0.42).rotation.y = 0.15;
  box(root, 0.42, 0.02, 0.28, 0x111922, 1.35, tableTopY + 0.01, -0.3);
  // Small brass nameplate
  box(root, 0.42, 0.09, 0.03, new THREE.MeshStandardMaterial({ map: labelTexture(["增援未来计划"], { fontPx: 22, w: 256, h: 56 }), roughness: 0.5 }), 0, tableTopY + 0.05, 0.82);

  // Chairs around table (unoccupied or occupied props)
  for (const x of [-1.3, 0, 1.3]) {
    for (const s of [-1, 1]) {
      const ch = new THREE.Group();
      ch.position.set(x, 0, s * 1.3);
      ch.rotation.y = s > 0 ? Math.PI : 0;
      box(ch, 0.52, 0.06, 0.5, 0x1b2633, 0, 0.46, 0);
      box(ch, 0.5, 0.56, 0.06, 0x1b2633, 0, 0.76, -0.23);
      box(ch, 0.08, 0.44, 0.08, 0x556270, 0, 0.22, 0);
      box(ch, 0.46, 0.04, 0.46, 0x556270, 0, 0.02, 0);
      root.add(ch);
    }
  }

  // 3D hologram above table: space elevator + ring + skeletal shipyard
  const holoGroup = new THREE.Group();
  holoGroup.position.set(-0.52, tableTopY + 0.06, -0.12);
  root.add(holoGroup);
  const holoMat = new THREE.MeshBasicMaterial({ color: 0x54d8ff, transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false });
  const holoBright = new THREE.MeshBasicMaterial({ color: 0xbdf3ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });

  // Tether rising from a small Earth disc
  const earthDisc = new THREE.Mesh(
    buildVoxelGeometry({
      size: [26, 3, 26],
      at(x, y, z) {
        const d = Math.hypot(x - 12.5, z - 12.5);
        return d <= 12.5 ? (d > 11.4 ? 0x9ef0ff : 0x3ec8ff) : null;
      },
    }, { voxel: 0.016 }),
    holoMat,
  );
  holoGroup.add(earthDisc);
  box(holoGroup, 0.014, 1.05, 0.014, holoBright, 0, 0.55, 0);
  // Wheel station block ring in hologram
  const holoRingGeom = buildVoxelGeometry({
    size: [40, 3, 40],
    at(x, y, z) {
      const d = Math.hypot(x - 19.5, z - 19.5);
      return d < 18.5 && d > 15.8 ? 0x7fe6ff : null;
    },
  }, { voxel: 0.012 });
  const holoWheel = new THREE.Mesh(holoRingGeom, holoBright);
  holoWheel.position.y = 0.92;
  holoGroup.add(holoWheel);
  box(holoGroup, 0.14, 0.08, 0.14, holoBright, 0, 0.92, 0);

  // Holographic shipyard skeleton floating above left side of holo pad
  const holoShipyard = new THREE.Group();
  holoShipyard.position.set(-0.42, 0.36, 0.16);
  holoGroup.add(holoShipyard);
  const spMat = new THREE.MeshBasicMaterial({ color: 0x67e2ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
  box(holoShipyard, 0.55, 0.01, 0.01, spMat, 0, 0, 0);
  for (let i = 0; i < 7; i++) {
    const x = -0.24 + i * 0.08;
    // rib arch made of small cubes
    for (let k = 0; k <= 8; k++) {
      const a = (k / 8) * Math.PI;
      box(holoShipyard, 0.014, 0.014, 0.014, spMat, x, Math.sin(a) * 0.1, Math.cos(a) * 0.08);
    }
  }

  // Hologram horizontal scan plane sweeping vertically
  const scanGeom = new THREE.BoxGeometry(1.3, 0.004, 1.3);
  const holoScanRing = new THREE.Mesh(scanGeom, new THREE.MeshBasicMaterial({ color: 0x7ee8ff, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }));
  holoScanRing.position.set(0, tableTopY + 0.2, 0);
  root.add(holoScanRing);

  // Lights
  root.add(new THREE.HemisphereLight(0x6f93b8, 0x1a2430, 0.85));
  const key = new THREE.DirectionalLight(0xdce8f5, 1.05);
  key.position.set(3.5, 6, 4.5);
  key.target.position.set(0, 1, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -5;
  key.shadow.camera.right = 5;
  key.shadow.camera.top = 5;
  key.shadow.camera.bottom = -5;
  root.add(key, key.target);
  const holoLight = new THREE.PointLight(0x48c8ff, 5.0, 6, 1.6);
  holoLight.position.set(0, tableTopY + 0.9, 0);
  root.add(holoLight);
  const ceilLight1 = new THREE.PointLight(0xd8ecff, 5.5, 12, 1.6);
  ceilLight1.position.set(-2.5, 3.4, 0.5);
  const ceilLight2 = new THREE.PointLight(0xd8ecff, 5.5, 12, 1.6);
  ceilLight2.position.set(2.5, 3.4, 0.5);
  root.add(ceilLight1, ceilLight2);

  // Ceiling light fixtures
  for (const x of [-2.5, 2.5]) box(root, 1.4, 0.04, 0.5, new THREE.MeshBasicMaterial({ color: 0xe4f4ff }), x, 3.68, 0.5);

  return { root, holoGroup, holoShipyard, holoScanRing, holoLight, drawScreen: screen.draw, tableTopY };
}

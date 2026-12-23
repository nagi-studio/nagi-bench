import * as THREE from "three";
import { box } from "./common";
import { makeCncScreen, labelTexture, shopFloorTexture } from "../textures";
import { buildVoxelGeometry } from "@agentbench/voxel-kit";
import { makeMeteoriteMesh, makeRod } from "../models";
import { VoxelParticles } from "../particles";
import { hash1 } from "../util";

export interface WorkshopSet {
  root: THREE.Group;
  chuck: THREE.Group;
  rodMesh: THREE.Mesh;
  carriage: THREE.Group;
  crossSlide: THREE.Group;
  toolInsert: THREE.Mesh;
  specialTool: THREE.Group;
  specialToolWorld: THREE.Group; // separate world copy? Use specialTool with matrixAutoUpdate false
  screenDraw: (t: number) => void;
  trayCylinders: THREE.Mesh[];
  roughStones: THREE.Mesh[];
  chips: VoxelParticles;
  spindleSpeedLight: THREE.PointLight;
  machineCenter: THREE.Vector3;
}

export function buildWorkshopSet(scene: THREE.Scene): WorkshopSet {
  const root = new THREE.Group();
  root.name = "workshop";
  scene.add(root);

  // Hall 18 x 16 m, ceiling 6.2 m
  const floorTex = shopFloorTexture();
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(8, 7);
  box(root, 18.4, 0.12, 16.4, new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.5, metalness: 0.1 }), 0, -0.06, 0);
  // Yellow safety lines around CNC cell
  const yellow = new THREE.MeshBasicMaterial({ color: 0xd4aa32 });
  for (const [x, z, w, d] of [[0, 1.6, 7.2, 0.08], [0, -4.4, 7.2, 0.08], [-3.6, -1.4, 0.08, 6.0], [3.6, -1.4, 0.08, 6.0]] as const) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.005, d), yellow);
    m.position.set(x, 0.004, z);
    root.add(m);
  }

  const wallMat = new THREE.MeshStandardMaterial({ color: 0x46525e, roughness: 0.85 });
  box(root, 18.4, 6.4, 0.3, wallMat, 0, 3.2, -8.1);
  box(root, 18.4, 6.4, 0.3, wallMat, 0, 3.2, 8.1);
  box(root, 0.3, 6.4, 16.4, wallMat, -9.1, 3.2, 0);
  box(root, 0.3, 6.4, 16.4, wallMat, 9.1, 3.2, 0);
  box(root, 18.4, 0.2, 16.4, 0x222a33, 0, 6.4, 0);

  // Tall factory windows on back wall (dark night outside with distant institute lights)
  const nightMat = new THREE.MeshBasicMaterial({ color: 0x0a1422 });
  for (let i = 0; i < 5; i++) {
    const x = -6.4 + i * 3.2;
    box(root, 2.4, 2.6, 0.04, nightMat, x, 3.9, -7.93);
    // Window mullions
    box(root, 2.48, 0.07, 0.08, 0x26303a, x, 5.2, -7.9);
    box(root, 2.48, 0.07, 0.08, 0x26303a, x, 2.6, -7.9);
    box(root, 0.07, 2.65, 0.08, 0x26303a, x, 3.9, -7.9);
    box(root, 0.07, 2.65, 0.08, 0x26303a, x - 1.2, 3.9, -7.9);
    box(root, 0.07, 2.65, 0.08, 0x26303a, x + 1.2, 3.9, -7.9);
    // Distant lit windows of research complex
    for (let w = 0; w < 5; w++) {
      if (hash1(i * 17 + w * 7) > 0.45) {
        box(root, 0.16, 0.12, 0.02, new THREE.MeshBasicMaterial({ color: 0xd9c88f }), x - 0.8 + w * 0.4, 3.3 + ((w * 3 + i) % 4) * 0.35, -7.9);
      }
    }
  }
  // Exterior building silhouette below windows
  box(root, 18, 2.6, 0.02, new THREE.MeshBasicMaterial({ color: 0x0d1826 }), 0, 1.3, -7.91);

  // Ceiling trusses & fluorescent fixtures
  for (let z = -6; z <= 6; z += 4) {
    box(root, 18, 0.24, 0.18, 0x2c3742, 0, 6.0, z);
    for (const x of [-5, 0, 5]) {
      box(root, 1.5, 0.05, 0.24, new THREE.MeshBasicMaterial({ color: 0xd8f1ff }), x, 5.75, z);
      box(root, 1.56, 0.04, 0.3, 0x5a6875, x, 5.8, z);
    }
  }

  // Other background machines to convey scale/emptiness of model shop
  for (let i = 0; i < 3; i++) {
    const bx = -6.8 + i * 6.6;
    box(root, 2.4, 1.2, 1.2, 0x354552, bx, 0.6, 5.8);
    box(root, 1.1, 0.8, 0.9, 0x415768, bx - 0.4, 1.6, 5.8);
    box(root, 0.6, 0.5, 0.06, new THREE.MeshBasicMaterial({ color: 0x224c43 }), bx + 0.7, 1.6, 5.2);
  }
  // Workbench beside CNC for 36 cylinders & chips
  box(root, 2.6, 0.08, 1.2, 0x5a6672, 2.5, 0.88, 2.55, { metalness: 0.5, roughness: 0.4 });
  for (const lx of [1.35, 3.65]) {
    for (const lz of [2.05, 3.05]) box(root, 0.08, 0.86, 0.08, 0x3c4752, lx, 0.43, lz);
  }
  // Steel tray for cylinders
  box(root, 0.98, 0.03, 0.56, new THREE.MeshStandardMaterial({ color: 0x2e363f, roughness: 0.45, metalness: 0.65 }), 2.15, 0.935, 2.5);
  const trayCylinders: THREE.Mesh[] = [];
  const cylGeom = makeRod(2, 24, 0.0016, [0xb0bac4, 0xd0d8e0, 0x8a949e]);
  // makeRod runs along Y -> rotate to lie along X in tray
  for (let i = 0; i < 36; i++) {
    const col = i % 12;
    const row = Math.floor(i / 12);
    const m = new THREE.Mesh(cylGeom, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.75 }));
    m.rotation.z = Math.PI / 2;
    m.position.set(1.76 + col * 0.07, 0.968, 2.34 + row * 0.15);
    m.castShadow = true;
    root.add(m);
    trayCylinders.push(m);
  }
  // Tray of raw rough meteorites
  box(root, 0.5, 0.03, 0.36, new THREE.MeshStandardMaterial({ color: 0x8d99a6, roughness: 0.35, metalness: 0.7 }), 3.25, 0.935, 2.5);
  const roughStones: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const m = makeMeteoriteMesh(4, 70 + i, 0.018, [0x2d3036, 0x3c4048, 0x545a64], 0.45);
    m.position.set(3.12 + (i - 1) * 0.13, 0.98, 2.5 + (i % 2) * 0.05);
    root.add(m);
    roughStones.push(m);
  }

  // Nameplate on wall
  box(root, 2.4, 0.5, 0.03, new THREE.MeshStandardMaterial({ map: labelTexture(["太空军研究所 · 模型制作车间"], { fontPx: 26, w: 512, h: 100, bg: "#d8e2ea", fg: "#18242e" }), roughness: 0.6 }), 0, 4.7, -7.9);

  // ---- Hero CNC lathe ----
  const machineCenter = new THREE.Vector3(0, 0, -1.2);
  const mc = new THREE.Group();
  mc.position.copy(machineCenter);
  root.add(mc);
  const castBlue = new THREE.MeshStandardMaterial({ color: 0x3a566e, roughness: 0.45, metalness: 0.45 });
  const castDark = new THREE.MeshStandardMaterial({ color: 0x27313c, roughness: 0.5, metalness: 0.5 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x9ba8b5, roughness: 0.28, metalness: 0.85 });
  const hazardYellow = new THREE.MeshStandardMaterial({ color: 0xd8ab34, roughness: 0.6 });

  // Machine bed & cabinet
  box(mc, 4.8, 0.9, 1.75, castBlue, 0, 0.45, 0);
  box(mc, 4.9, 0.08, 1.85, castDark, 0, 0.94, 0);
  box(mc, 4.7, 0.06, 0.04, hazardYellow, 0, 0.83, 0.89);
  // Chip pan
  box(mc, 4.7, 0.06, 1.5, new THREE.MeshStandardMaterial({ color: 0x39444f, roughness: 0.4, metalness: 0.6 }), 0, 0.98, 0);
  // Bed rails
  box(mc, 4.5, 0.12, 0.22, steel, 0, 1.06, 0.36);
  box(mc, 4.5, 0.12, 0.22, steel, 0, 1.06, -0.36);
  // Headstock left
  box(mc, 1.05, 1.25, 1.25, castBlue, -1.75, 1.56, 0);
  box(mc, 1.08, 0.08, 1.28, castDark, -1.75, 2.22, 0);
  // Rear splash guard + clear glass front
  box(mc, 4.8, 1.35, 0.05, castBlue, 0, 1.7, -0.85);
  box(mc, 4.8, 0.06, 0.06, castDark, 0, 2.38, 0.85);
  box(mc, 0.08, 1.35, 0.08, castDark, -2.4, 1.7, 0.85);
  box(mc, 0.08, 1.35, 0.08, castDark, 2.4, 1.7, 0.85);
  const guardGlass = new THREE.Mesh(
    new THREE.BoxGeometry(4.65, 1.25, 0.015),
    new THREE.MeshStandardMaterial({ color: 0xbfe2f5, transparent: true, opacity: 0.08, roughness: 0.1, depthWrite: false }),
  );
  guardGlass.position.set(0, 1.68, 0.85);
  mc.add(guardGlass);

  // Spinning chuck & workpiece rod
  const chuck = new THREE.Group();
  chuck.position.set(-1.05, 1.48, 0);
  mc.add(chuck);
  const discGeom = buildVoxelGeometry({
    size: [4, 14, 14],
    at(x, y, z) {
      const d = Math.hypot(y - 6.5, z - 6.5);
      return d <= 6.8 ? (d > 5.8 ? 0x7f8c99 : 0xa4b0bc) : null;
    },
  }, { voxel: 0.024 });
  const disc = new THREE.Mesh(discGeom, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.8 }));
  disc.position.x = -0.048;
  chuck.add(disc);
  // 3 chuck jaws
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI * 2;
    const jaw = box(chuck, 0.08, 0.06, 0.09, castDark, 0.05, Math.cos(a) * 0.075, Math.sin(a) * 0.075);
    jaw.rotation.x = -a;
  }
  // Workpiece: dark iron meteorite rough block clamped in chuck, extending along local +X
  const rodMesh = new THREE.Mesh(makeRod(2, 110, 0.0026, [0x353941, 0x474c56, 0x5b626d]), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.7 }));
  rodMesh.rotation.z = -Math.PI / 2; // Y axis -> +X axis
  rodMesh.position.set(0.145, 0, 0); // center of slender rod along +X
  chuck.add(rodMesh);

  // Tailstock right
  const tailstock = new THREE.Group();
  tailstock.position.set(1.35, 1.48, 0);
  box(tailstock, 0.62, 0.52, 0.7, castBlue, 0, -0.12, 0);
  box(tailstock, 0.75, 0.14, 0.16, steel, -0.42, 0, 0);
  mc.add(tailstock);

  // Carriage & cross slide with tool post
  const carriage = new THREE.Group();
  carriage.position.set(-0.3, 1.1, 0.36);
  mc.add(carriage);
  box(carriage, 0.56, 0.12, 0.78, castDark, 0, 0, 0);
  const crossSlide = new THREE.Group();
  crossSlide.position.set(0, 0.12, 0);
  carriage.add(crossSlide);
  box(crossSlide, 0.44, 0.1, 0.56, steel, 0, 0.05, 0);
  box(crossSlide, 0.22, 0.2, 0.22, castDark, 0, 0.2, 0); // tool post
  box(crossSlide, 0.08, 0.07, 0.34, castDark, 0, 0.26, -0.2); // tool holder pointing toward -Z (rod center)
  const insertMat = new THREE.MeshStandardMaterial({ color: 0xd8b45a, roughness: 0.3, metalness: 0.8 });
  const toolInsert = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.04, 0.06), insertMat);
  toolInsert.position.set(0, 0.26, -0.36);
  crossSlide.add(toolInsert);

  // Special stone-cutting tool prop (world-positioned, removed after machining)
  const specialToolWorld = new THREE.Group();
  const stHolder = box(specialToolWorld, 0.08, 0.08, 0.36, 0x2c333d, 0, 0, -0.14, { metalness: 0.5, roughness: 0.4 });
  void stHolder;
  box(specialToolWorld, 0.06, 0.05, 0.07, new THREE.MeshStandardMaterial({ color: 0xd4af5a, roughness: 0.25, metalness: 0.85 }), 0, 0, 0.05);

  // Control cabinet with screen
  const ctrl = new THREE.Group();
  ctrl.position.set(2.95, 0, -0.7);
  ctrl.rotation.y = -0.35;
  box(ctrl, 0.85, 1.5, 0.55, castBlue, 0, 0.75, 0);
  box(ctrl, 0.9, 0.55, 0.62, castBlue, 0, 1.55, 0);
  const cncScr = makeCncScreen();
  const scrMesh = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.39, 0.03), new THREE.MeshBasicMaterial({ map: cncScr.texture }));
  scrMesh.position.set(-0.08, 1.62, 0.32);
  ctrl.add(scrMesh);
  // Colored push buttons
  box(ctrl, 0.08, 0.04, 0.08, new THREE.MeshBasicMaterial({ color: 0x37d468 }), 0.2, 1.45, 0.32);
  box(ctrl, 0.08, 0.04, 0.08, new THREE.MeshBasicMaterial({ color: 0xe33d33 }), 0.3, 1.45, 0.32);
  root.add(ctrl);

  // Lights
  root.add(new THREE.HemisphereLight(0x8eb4d4, 0x273038, 0.85));
  const key = new THREE.DirectionalLight(0xd5ecff, 1.6);
  key.position.set(2.5, 9, 5);
  key.target.position.set(0, 1.2, -1);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.camera.far = 25;
  root.add(key, key.target);
  const p1 = new THREE.PointLight(0xcfe8ff, 22, 16, 1.6);
  p1.position.set(-3.5, 5.4, -1.5);
  const p2 = new THREE.PointLight(0xcfe8ff, 22, 16, 1.6);
  p2.position.set(3.5, 5.4, -1.5);
  const spindleSpeedLight = new THREE.PointLight(0xffc47d, 0, 3, 2);
  spindleSpeedLight.position.set(-0.3, 1.55, -0.95);
  root.add(p1, p2, spindleSpeedLight);

  const chips = new VoxelParticles(root, 360, { additive: false, opacity: 1 });

  return {
    root,
    chuck,
    rodMesh,
    carriage,
    crossSlide,
    toolInsert,
    specialTool: specialToolWorld,
    specialToolWorld,
    screenDraw: cncScr.draw,
    trayCylinders,
    roughStones,
    chips,
    spindleSpeedLight,
    machineCenter,
  };
}

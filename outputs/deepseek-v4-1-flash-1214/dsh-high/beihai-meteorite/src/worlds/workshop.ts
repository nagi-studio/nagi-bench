import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { applyPose, type Pose } from "@agentbench/voxel-kit";
import type { FilmContext } from "../context";
import {
  addGlow,
  box,
  canvasTexture,
  clamp01,
  displayTexture,
  easeInOut,
  keyframes3,
  lerp,
  lum,
  mat,
  metal,
  metalPanelTexture,
  plane,
  radialTexture,
  rng,
  rodGeometry,
  smooth,
  texMat,
  voxelMat,
} from "../art";
import { getClothesTexture, makeFigure } from "../characters";
import { createJarMesh } from "../props";
import { addAmbient, addDirectional, addPoint, addSpot, enterStage, leaveStage, setCamera } from "./util";

function checkerTexture(): THREE.CanvasTexture {
  return canvasTexture(
    64,
    64,
    (c, w, h) => {
      c.fillStyle = "#20272c";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#2a3339";
      c.fillRect(0, 0, w / 2, h / 2);
      c.fillRect(w / 2, h / 2, w / 2, h / 2);
      c.fillStyle = "rgba(0,0,0,0.35)";
      c.fillRect(0, 0, w, 2);
      c.fillRect(0, h / 2, w, 2);
      c.fillRect(0, 0, 2, h);
      c.fillRect(w / 2, 0, 2, h);
    },
    { nearest: true, repeat: [1, 1] },
  );
}

export function createWorkshopWorld(ctx: FilmContext): Shot<FilmContext>[] {
  const group = new THREE.Group();
  group.name = "world:workshop";
  group.visible = false;
  ctx.scene.add(group);

  /* ---------------- room ---------------- */
  const panelTex = metalPanelTexture("#28343a", "#182126", "#3d4d55");
  const floorTex = checkerTexture();
  const floor = plane(group, 12, 10, 0, 0, -0.2, texMat(floorTex, [6, 5], { roughness: 0.52, metalness: 0.32 }), { rx: -Math.PI / 2 });
  floor.receiveShadow = true;
  // walls
  const wallMat = texMat(panelTex, [3, 2], { roughness: 0.74, metalness: 0.25, color: 0x8f9aa0 });
  box(group, 0.26, 3.7, 9.6, -5.2, 1.85, -0.3, wallMat, { receive: true });
  box(group, 0.26, 3.7, 9.6, 5.2, 1.85, -0.3, wallMat, { receive: true });
  box(group, 10.5, 3.7, 0.26, 0, 1.85, -4.4, wallMat, { receive: true });
  box(group, 10.6, 0.25, 9.8, 0, 3.7, -0.3, mat(0x0d1318, { roughness: 0.88 }));
  // wall dado stripe
  box(group, 0.08, 0.22, 9.4, -5.04, 1.2, -0.3, mat(0x1f2b31, { roughness: 0.7 }));
  box(group, 0.08, 0.22, 9.4, 5.04, 1.2, -0.3, mat(0x1f2b31, { roughness: 0.7 }));
  // ceiling pipes and strip lights
  for (const z of [-2.9, -0.8, 2.1]) {
    box(group, 9.8, 0.11, 0.11, 0, 3.38, z, metal(0x4b565e, { roughness: 0.45, metalness: 0.6 }));
  }
  for (const x of [-2.6, 0.9, 3.8]) {
    box(group, 0.1, 0.1, 8.6, x, 3.42, -0.4, metal(0x3a444b, { roughness: 0.5, metalness: 0.55 }));
  }
  for (const x of [-2.4, 2.4]) {
    box(group, 1.7, 0.05, 0.24, x, 3.55, 0.9, lum(0xbfe2f2, 1.5, 0x70858f));
  }

  /* ---------------- background shelves & ship model ---------------- */
  const shelfMat = metal(0x2e3a40, { roughness: 0.6, metalness: 0.42 });
  const shelfX = -4.95;
  box(group, 0.7, 2.2, 3.6, shelfX, 1.1, -2.5, mat(0x202a2f, { roughness: 0.8 }));
  for (let i = 0; i < 4; i++) {
    box(group, 0.74, 0.07, 3.7, shelfX, 0.42 + i * 0.58, -2.5, shelfMat);
  }
  const crateCols = [0x39484f, 0x4d5c62, 0x2d3a40, 0x5d523d, 0x3a4a5e];
  const crng = rng(88);
  for (let i = 0; i < 12; i++) {
    const level = Math.floor(i / 3);
    const z = -3.9 + (i % 3) * 1.1 + (crng() - 0.5) * 0.2;
    const w = 0.45 + crng() * 0.2;
    const h = 0.25 + crng() * 0.2;
    box(group, 0.5, h, w, shelfX + 0.1, 0.46 + level * 0.58 + h / 2, z, mat(crateCols[i % crateCols.length]!, { roughness: 0.8 }), { cast: false });
  }
  // a half-built starship model on the top shelf: a quiet emblem of what he is really making
  const ship = new THREE.Group();
  ship.position.set(shelfX + 0.12, 2.32, -1.65);
  ship.rotation.y = 0.2;
  group.add(ship);
  const shipMat = metal(0xb7bdc2, { roughness: 0.45, metalness: 0.55 });
  const shipGold = metal(0xc8a051, { roughness: 0.35, metalness: 0.65 });
  box(ship, 0.26, 0.3, 1.15, 0, 0, 0, shipMat);
  box(ship, 0.16, 0.2, 0.5, 0, 0.06, 0.72, shipMat);
  box(ship, 0.1, 0.12, 0.22, 0, 0.06, 1.05, mat(0x24303a, { roughness: 0.4, metalness: 0.5 }));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      box(ship, 0.14, 0.14, 0.24, sx * 0.22, sy * 0.2, -0.55, shipGold);
    }
    box(ship, 0.08, 0.62, 0.72, sx * 0.4, 0, -0.22, mat(0x263746, { roughness: 0.45, metalness: 0.5 }));
    box(ship, 0.03, 0.5, 0.62, sx * 0.44, 0, -0.22, shipGold);
  }
  box(ship, 0.03, 0.46, 0.5, 0, 0.08, 0.12, lum(0x6fd4e8, 0.7, 0x1c3b4a));
  // stand
  box(group, 0.4, 0.05, 0.4, shelfX + 0.12, 2.07, -1.65, mat(0x1a2227, { roughness: 0.7 }));

  /* ---------------- CNC machine ---------------- */
  const machine = new THREE.Group();
  machine.position.set(-1.2, 0, -1.5);
  group.add(machine);

  const bodyMat = texMat(panelTex, [1.8, 1.2], { roughness: 0.55, metalness: 0.42, color: 0x9aa5a8 });
  const bodyDark = mat(0x1a2328, { roughness: 0.7, metalness: 0.28 });
  const bodyEdge = metal(0x4c5a62, { roughness: 0.45, metalness: 0.58 });
  const interiorMat = mat(0x172126, { roughness: 0.72, metalness: 0.25 });

  // base, side columns, roof
  box(machine, 3.7, 0.46, 1.95, 0, 0.23, 0, bodyDark, { cast: true, receive: true });
  box(machine, 0.85, 1.72, 1.85, -1.42, 1.3, 0, bodyMat, { cast: true, receive: true });
  box(machine, 0.85, 1.72, 1.85, 1.42, 1.3, 0, bodyMat, { cast: true, receive: true });
  box(machine, 3.7, 0.6, 1.95, 0, 2.14, 0, bodyMat, { cast: true, receive: true });
  box(machine, 3.0, 1.2, 0.22, 0, 1.25, -0.82, interiorMat, { receive: true });
  box(machine, 3.0, 0.3, 1.2, 0, 0.58, -0.25, mat(0x121a1e, { roughness: 0.8 }), { receive: true });
  // top vent blocks
  for (let i = 0; i < 5; i++) {
    box(machine, 0.36, 0.06, 0.9, -0.9 + i * 0.45, 2.47, -0.2, bodyEdge);
  }
  // interior back wall ribs
  for (let i = 0; i < 7; i++) {
    box(machine, 0.07, 1.2, 0.05, -0.9 + i * 0.3, 1.26, -0.68, mat(0x243238, { roughness: 0.62, metalness: 0.35 }));
  }
  // hazard stripes on base front
  for (let i = 0; i < 12; i++) {
    box(machine, 0.18, 0.07, 0.02, -1.55 + i * 0.28, 0.29, 0.99, mat(i % 2 === 0 ? 0xd3a335 : 0x1a1a18, { roughness: 0.7 }), { rz: 0.5 });
  }
  // brand plate
  const plateTex = displayTexture(
    512,
    96,
    [
      { text: "高精度数控车床", x: 30, y: 38, size: 40, color: "#dbe7ec", font: "cn", weight: 700, spacing: 3 },
      { text: "CNC—7  /  MODEL WORKSHOP", x: 32, y: 74, size: 21, color: "#7fc2d4", font: "mono", weight: 500, spacing: 2 },
    ],
    { bg: "#1c282e", border: "#50666f", accent: "#d3a335" },
  );
  plane(machine, 1.5, 0.28, -0.3, 2.14, 0.985, new THREE.MeshBasicMaterial({ map: plateTex, toneMapped: false }));

  // work light under the roof
  const workLightMat = lum(0xfff0d0, 2.8, 0x9c8d74);
  box(machine, 0.8, 0.06, 0.24, -0.05, 1.78, 0.22, workLightMat);
  addGlow(machine, -0.05, 1.72, 0.3, 0xffe8c0, 0.95, 0.5, { depthTest: true, sy: 0.7 });
  const workLight = addPoint(group, 0xffe2b6, 28, [-1.25, 1.45, -1.15], 4.5, 2);

  // spindle / chuck on the left, tailstock on the right
  const chuckMat = metal(0x5d686e, { roughness: 0.38, metalness: 0.7 });
  box(machine, 0.2, 0.46, 0.46, -0.56, 1.15, 0.05, metal(0x39444a, { roughness: 0.5, metalness: 0.55 }));
  box(machine, 0.14, 0.3, 0.3, -0.42, 1.15, 0.05, chuckMat);
  for (const [dy, dz] of [
    [0.18, 0],
    [-0.18, 0],
    [0, 0.18],
    [0, -0.18],
  ] as Array<[number, number]>) {
    box(machine, 0.12, 0.07, 0.07, -0.35, 1.15 + dy, 0.05 + dz, bodyEdge);
  }
  box(machine, 0.3, 0.34, 0.34, 0.64, 1.15, 0.05, metal(0x3e4a50, { roughness: 0.45, metalness: 0.55 }));
  box(machine, 0.2, 0.14, 0.14, 0.46, 1.15, 0.05, chuckMat);

  // the meteorite rod: voxel cylinder, axis along X, spins around X
  const ironColors = (x: number, y: number, z: number, dist: number): number => {
    if (dist > 3.25) return 0x1f1c19;
    if (y % 3 === 0) return 0x94856f;
    if (y % 3 === 1) return (x + z) % 2 === 0 ? 0x504942 : 0x3b3631;
    return (x + z) % 2 === 0 ? 0x2e2a26 : 0x464039;
  };
  const rodGeo = rodGeometry(4, 30, ironColors, 0.03);
  const rodParent = new THREE.Group();
  rodParent.position.set(-0.05, 1.15, 0.05);
  rodParent.rotation.z = Math.PI / 2;
  machine.add(rodParent);
  const rodMesh = new THREE.Mesh(rodGeo, voxelMat({ roughness: 0.46, metalness: 0.55 }));
  rodParent.add(rodMesh);

  // tool carriage and cutter (animated along X)
  const carriage = new THREE.Group();
  carriage.position.set(0.4, 0.86, 0.34);
  machine.add(carriage);
  box(carriage, 0.46, 0.14, 0.5, 0, 0, -0.05, metal(0x3f4b52, { roughness: 0.48, metalness: 0.55 }));
  box(carriage, 0.2, 0.28, 0.2, 0, 0.22, 0.16, metal(0x59666d, { roughness: 0.4, metalness: 0.62 }));
  box(carriage, 0.28, 0.07, 0.3, 0, 0.37, 0.22, metal(0x2b3338, { roughness: 0.45, metalness: 0.55 }));
  box(carriage, 0.14, 0.12, 0.26, 0, 0.43, 0.27, metal(0xb9a04c, { roughness: 0.35, metalness: 0.68 }));
  // cutting tip reaches the rod underside
  box(carriage, 0.08, 0.12, 0.1, 0, 0.53, 0.15, lum(0xffc76e, 0.6, 0x9b8653));
  const toolTip = new THREE.Object3D();
  toolTip.position.set(0, 0.56, 0.09);
  carriage.add(toolTip);
  // slide rails on the bed
  box(machine, 2.8, 0.09, 0.22, 0, 0.79, -0.2, metal(0x4a575e, { roughness: 0.4, metalness: 0.65 }));

  // coolant spout & mist
  box(machine, 0.08, 0.5, 0.08, -0.62, 1.5, 0.3, metal(0x4b5a62, { roughness: 0.5, metalness: 0.55 }), { rz: 0.25 });
  const coolantMistTex = radialTexture("rgba(200,236,255,0.5)", "rgba(140,200,240,0.05)", 64);
  const mistSprites: THREE.Sprite[] = [];
  for (let i = 0; i < 6; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: coolantMistTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    sp.position.set(-0.2 + i * 0.03, 1.2, 0.2);
    sp.scale.set(0.4, 0.3, 1);
    machine.add(sp);
    mistSprites.push(sp);
  }

  // sparks: additive sprites fired from the tool tip
  const sparkTex = radialTexture("rgba(255,255,236,1)", "rgba(255,150,50,0.4)", 64);
  const sparks: THREE.Sprite[] = [];
  for (let i = 0; i < 26; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkTex, color: i % 3 === 0 ? 0xffe7a8 : 0xffa14a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    sp.scale.set(0.045, 0.045, 1);
    machine.add(sp);
    sparks.push(sp);
  }
  const chipGeo = new THREE.BoxGeometry(0.018, 0.012, 0.034);
  const chipMat = lum(0xd59a4a, 0.55, 0x7e5a2c);
  const chips = new THREE.InstancedMesh(chipGeo, chipMat, 46);
  chips.frustumCulled = false;
  machine.add(chips);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 46; i++) {
    dummy.position.set(0.3, 1.1, 0.2);
    dummy.scale.setScalar(0.001);
    dummy.updateMatrix();
    chips.setMatrixAt(i, dummy.matrix);
  }
  chips.instanceMatrix.needsUpdate = true;
  const contactLight = new THREE.PointLight(0xffa04a, 0, 2.6, 2);
  contactLight.position.set(0.2, 1.2, 0.22);
  machine.add(contactLight);

  // three short segments that fall away into the machine bed during the cut
  const segGeo = rodGeometry(4, 3, ironColors, 0.03);
  const segMat = voxelMat({ roughness: 0.6, metalness: 0.32, color: 0x8f8477 });
  const fallingSegs: Array<{ mesh: THREE.Mesh; dropT: number; startX: number; startY: number }> = [
    { mesh: new THREE.Mesh(segGeo, segMat), dropT: 2.2, startX: 0.36, startY: 1.15 },
    { mesh: new THREE.Mesh(segGeo, segMat), dropT: 4.8, startX: 0.02, startY: 1.15 },
    { mesh: new THREE.Mesh(segGeo, segMat), dropT: 7.4, startX: -0.32, startY: 1.15 },
  ];
  for (const s of fallingSegs) {
    s.mesh.rotation.z = Math.PI / 2;
    s.mesh.visible = false;
    machine.add(s.mesh);
  }
  // catch bin inside the machine
  box(machine, 1.5, 0.16, 0.5, -0.02, 0.7, 0.22, mat(0x0e1518, { roughness: 0.82 }));
  box(machine, 1.6, 0.06, 0.06, -0.02, 0.79, 0.48, bodyEdge);

  // glass door pushed aside to the right
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x9fd8e8, transparent: true, opacity: 0.075, roughness: 0.1, metalness: 0.25, depthWrite: false });
  const glass = plane(machine, 1.86, 1.26, 0, 1.2, 0.87, glassMat);
  glass.renderOrder = 4;
  // rubber seals around the opening
  box(machine, 2.02, 0.06, 0.08, 0, 1.83, 0.9, bodyDark);
  box(machine, 2.02, 0.06, 0.08, 0, 0.57, 0.9, bodyDark);
  box(machine, 0.06, 1.32, 0.08, -1.0, 1.2, 0.9, bodyDark);
  box(machine, 0.06, 1.32, 0.08, 1.0, 1.2, 0.9, bodyDark);
  // open sliding door panel at the right
  box(machine, 1.0, 1.3, 0.07, 1.5, 1.2, 0.95, mat(0x3a474f, { roughness: 0.5, metalness: 0.4 }));
  box(machine, 0.86, 0.72, 0.02, 1.5, 1.25, 0.99, glassMat, { order: 4 });
  box(machine, 0.06, 0.34, 0.06, 1.13, 1.2, 1.0, bodyEdge);

  // control panel on the right front column
  const ctrl = new THREE.Group();
  ctrl.position.set(1.42, 1.42, 0.97);
  machine.add(ctrl);
  const ctrlScreenTex = displayTexture(
    360,
    240,
    [
      { text: "CNC—7", x: 20, y: 34, size: 30, color: "#bdf3ff", font: "mono", weight: 600, spacing: 2 },
      { text: "METEROIC IRON / 36 PCS", x: 20, y: 64, size: 16, color: "#6fbfd6", font: "mono", weight: 500 },
      { text: "S 2400 RPM", x: 20, y: 106, size: 22, color: "#e9f7ff", font: "mono", weight: 500 },
      { text: "F 0.08 MM/R", x: 20, y: 138, size: 22, color: "#e9f7ff", font: "mono", weight: 500 },
      { text: "TARGET  Ø 7.62", x: 20, y: 170, size: 22, color: "#ffd38a", font: "mono", weight: 500 },
      { text: "STATUS  RUN", x: 20, y: 208, size: 20, color: "#8bf0b8", font: "mono", weight: 600 },
    ],
    { bg: "#06151b", border: "#2e6573", grid: true, accent: "#4fd2ea" },
  );
  box(ctrl, 0.74, 0.58, 0.1, 0, 0.18, 0, mat(0x131b20, { roughness: 0.5, metalness: 0.4 }));
  plane(ctrl, 0.64, 0.44, 0, 0.2, 0.052, new THREE.MeshBasicMaterial({ map: ctrlScreenTex, toneMapped: false }));
  // buttons and handwheel
  const btnMats = {
    green: lum(0x6ff0a4, 1.4, 0x2d6a46),
    amber: lum(0xffbf62, 1.2, 0x7b5928),
    red: lum(0xff5c4a, 1.2, 0x6f291f),
    gray: mat(0x5c6a72, { roughness: 0.55, metalness: 0.3 }),
  };
  box(ctrl, 0.11, 0.08, 0.05, -0.22, -0.22, 0.055, btnMats.green);
  box(ctrl, 0.11, 0.08, 0.05, -0.08, -0.22, 0.055, btnMats.amber);
  box(ctrl, 0.11, 0.08, 0.05, 0.06, -0.22, 0.055, btnMats.red);
  const tmpGreen = btnMats.green;
  box(ctrl, 0.11, 0.08, 0.05, 0.2, -0.22, 0.055, btnMats.gray);
  box(ctrl, 0.16, 0.16, 0.08, 0.55, 0.06, 0.03, metal(0x4a555c, { roughness: 0.45, metalness: 0.55 }));
  box(ctrl, 0.07, 0.07, 0.11, 0.55, 0.06, 0.09, btnMats.amber);
  const panelLight = addPoint(group, 0x63d6f0, 10, [0.15, 1.45, -0.4], 3.5, 2);
  // jog lever on a stalk
  box(ctrl, 0.05, 0.04, 0.05, -0.24, -0.34, 0.06, btnMats.gray);

  /* ---------------- cart with the tray of 36 segments ---------------- */
  const cart = new THREE.Group();
  cart.position.set(1.5, 0, 0.26);
  group.add(cart);
  box(cart, 1.2, 0.06, 0.86, 0, 0.83, 0, metal(0x49545b, { roughness: 0.5, metalness: 0.5 }));
  for (const [cx, cz] of [
    [-0.52, -0.35],
    [0.52, -0.35],
    [-0.52, 0.35],
    [0.52, 0.35],
  ] as Array<[number, number]>) {
    box(cart, 0.05, 0.83, 0.05, cx, 0.415, cz, metal(0x333e44, { roughness: 0.55, metalness: 0.45 }));
  }
  box(cart, 1.12, 0.035, 0.78, 0, 0.32, 0, metal(0x3a454b, { roughness: 0.55, metalness: 0.45 }));
  // wheels
  for (const [cx, cz] of [
    [-0.48, -0.32],
    [0.48, -0.32],
    [-0.48, 0.32],
    [0.48, 0.32],
  ] as Array<[number, number]>) {
    box(cart, 0.12, 0.14, 0.08, cx, 0.075, cz, mat(0x14181b, { roughness: 0.82 }));
  }
  // tray
  box(cart, 1.02, 0.055, 0.76, 0, 0.89, 0, metal(0x2d373d, { roughness: 0.5, metalness: 0.5 }));
  box(cart, 0.96, 0.02, 0.7, 0, 0.92, 0, mat(0x182125, { roughness: 0.7 }));
  for (const [ex, ez, ew, ed] of [
    [0, 0.395, 1.04, 0.04],
    [0, -0.395, 1.04, 0.04],
    [0.52, 0, 0.04, 0.82],
    [-0.52, 0, 0.04, 0.82],
  ] as Array<[number, number, number, number]>) {
    box(cart, ew, 0.07, ed, ex, 0.925, ez, metal(0x4a565d, { roughness: 0.5, metalness: 0.5 }));
  }
  const seg36: THREE.Mesh[] = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const seg = new THREE.Mesh(segGeo, segMat);
      seg.scale.setScalar(0.55);
      seg.position.set((c - 2.5) * 0.15, 0.93 + 0.026, (r - 2.5) * 0.12);
      seg.rotation.y = ((r * 6 + c) * 1.7) % Math.PI;
      seg.castShadow = false;
      cart.add(seg);
      seg36.push(seg);
    }
  }
  // special stone cutter left on the cart edge
  const specialCutter = new THREE.Group();
  specialCutter.position.set(-0.53, 0.99, 0.2);
  cart.add(specialCutter);
  box(specialCutter, 0.14, 0.1, 0.09, 0, 0.05, 0, metal(0x3e4a50, { roughness: 0.45, metalness: 0.58 }));
  box(specialCutter, 0.2, 0.035, 0.07, 0.14, 0.065, 0, metal(0xd7c07a, { roughness: 0.28, metalness: 0.8 }), { rz: 0.12 });
  box(specialCutter, 0.08, 0.05, 0.06, 0.25, 0.082, 0, metal(0xfff0c0, { roughness: 0.2, metalness: 0.85 }));
  // small jar of collected swarf
  const jar = createJarMesh(0.8);
  jar.position.set(-0.68, 0.97, 0.16);
  jar.scale.setScalar(0.95);
  cart.add(jar);

  /* ---------------- hero lights ---------------- */
  const ambient = addAmbient(group, 0x475866, 0.82);
  const key = addDirectional(group, 0xa9c9e8, 1.25, [3.5, 6, 4.5], [-0.4, 1.1, -1.2], {
    mapSize: 1024,
    near: 1,
    far: 28,
    left: -7,
    right: 7,
    top: 8,
    bottom: -4,
  });
  key.castShadow = true;
  addPoint(group, 0x6f90b8, 12, [-3.3, 2.5, 1.8], 10, 2);
  addPoint(group, 0xffbf80, 14, [2.4, 2.7, -1.9], 9, 2);
  const traySpot = addSpot(group, 0xfff0d2, 0, [1.25, 3.25, 1.6], [1.48, 0.95, 0.25], 0.32, 0.7, 8, false);

  /* ---------------- Zhang in the workshop ---------------- */
  const zhang = makeFigure("zhangGoggles", getClothesTexture("zhangWork"), { heightM: 1.82, castShadow: true });
  group.add(zhang.root);

  const rodCenterWorld = new THREE.Vector3(-1.25, 1.15, -1.45);
  const tempVec = new THREE.Vector3();
  const sparkState = sparks.map((_, i) => ({ phase: i / sparks.length, speed: 0.75 + ((i * 37) % 100) / 100 * 1.1, ang: ((i * 73) % 360) / 360 * Math.PI * 2, up: 0.35 + ((i * 29) % 100) / 100 * 0.8, size: 0.032 + ((i * 13) % 100) / 100 * 0.04 }));
  const mistState = mistSprites.map((_, i) => ({ phase: i / mistSprites.length, drift: (i - 2.5) * 0.08 }));

  function updateCutScene(localTime: number, cutting: boolean, machineOn: boolean, carriageX: number): void {
    // rod spin
    rodMesh.rotation.y = machineOn ? localTime * 32 : 0;
    carriage.position.x = carriageX;
    // update screen glow and indicator lamps
    btnMats.green.emissiveIntensity = machineOn ? 2.4 : 0.35;
    btnMats.amber.emissiveIntensity = machineOn ? 1.8 + Math.sin(localTime * 6.1) * 0.5 : 0.35;
    (workLightMat as THREE.MeshStandardMaterial).emissiveIntensity = machineOn ? 2.9 : 1.9;

    // world position of the cutting contact
    tempVec.set(-1.2 + carriageX, 1.15, -1.5 + 0.2);
    const contact = tempVec;
    const contactLocalX = carriageX;
    const contactLocalY = 1.13;
    const contactLocalZ = 0.16;

    // sparks
    sparks.forEach((sp, i) => {
      const st = sparkState[i]!;
      const phase = ((localTime * st.speed + st.phase) % 1 + 1) % 1;
      const age = phase * 0.7;
      const vx = Math.cos(st.ang) * (0.5 + st.speed * 0.45) * (carriageX < 0 ? 1 : -1);
      const vz = 0.22 + Math.abs(Math.sin(st.ang)) * 0.4;
      const vy = st.up;
      sp.position.set(contactLocalX + vx * age, contactLocalY + vy * age - 2.6 * age * age, contactLocalZ + vz * age);
      const s = st.size * (1 - phase * 0.72);
      sp.scale.set(s, s, 1);
      (sp.material as THREE.SpriteMaterial).opacity = cutting ? Math.pow(1 - phase, 1.3) * 0.95 * (0.6 + 0.4 * Math.sin(i * 3.3 + localTime * 20)) : 0;
      sp.visible = cutting;
    });
    contactLight.intensity = cutting ? 6 + Math.sin(localTime * 34) * 3 + Math.sin(localTime * 57) * 2 : 0;

    // chips on the bed: deterministic ballistic arcs
    for (let i = 0; i < 46; i++) {
      const phase = ((localTime * 0.75 + i * 0.137) % 1 + 1) % 1;
      const ang = i * 2.399 + 0.4;
      const r = 0.12 + phase * (0.38 + (i % 5) * 0.05);
      const x = contactLocalX + Math.cos(ang) * r - (carriageX < 0 ? -1 : 1) * phase * 0.16;
      const y = contactLocalY - 0.05 + Math.sin(ang * 0.7) * 0.1 - phase * phase * 0.34 + 0.12 * phase;
      const z = contactLocalZ + 0.08 + Math.abs(Math.sin(ang)) * 0.26 * phase;
      dummy.position.set(x, Math.max(0.8, y), z);
      dummy.rotation.set(localTime * 7 + i, localTime * 5 + ang, i);
      dummy.scale.setScalar(cutting ? 0.8 + (i % 4) * 0.12 : 0.001);
      dummy.updateMatrix();
      chips.setMatrixAt(i, dummy.matrix);
    }
    chips.instanceMatrix.needsUpdate = true;

    // coolant mist
    mistSprites.forEach((sp, i) => {
      const st = mistState[i]!;
      const u = ((localTime * 0.34 + st.phase) % 1 + 1) % 1;
      sp.position.set(contactLocalX - 0.1 + st.drift * (0.4 + u), 1.26 + u * 0.4, 0.28 + u * 0.14);
      const s = 0.25 + u * 0.55;
      sp.scale.set(s * 1.2, s, 1);
      (sp.material as THREE.SpriteMaterial).opacity = cutting ? Math.sin(Math.PI * u) * 0.2 : 0;
      sp.visible = cutting;
    });

    // falling cut segments
    for (const s of fallingSegs) {
      const dt = localTime - s.dropT;
      if (dt < 0) {
        s.mesh.visible = false;
      } else {
        s.mesh.visible = true;
        const fall = Math.min(0.8, dt * 2.2);
        const bounce = dt > 0.36 ? Math.max(0, 1 - (dt - 0.36) * 3.5) * 0.08 : 0;
        s.mesh.position.set(s.startX, 1.15 - fall * 0.48 + bounce, 0.2);
        s.mesh.rotation.z = Math.PI / 2 + Math.min(0.5, dt * 1.2);
        s.mesh.rotation.x = Math.min(0.8, dt * 1.8);
      }
    }
    void contact;
    void rodCenterWorld;
  }

  /* ================================================================ */
  /* SHOT 1 — the lathe at night                                      */
  /* ================================================================ */
  const latheShot: Shot<FilmContext> = {
    id: "workshop-lathe",
    start: 103,
    end: 114,
    enter: () => {
      enterStage(ctx, group, 0x080e13, new THREE.Fog(0x0a1218, 10, 27));
      zhang.root.position.set(0.62, 0, -0.22);
      zhang.root.rotation.y = -1.98;
      zhang.showClothes(true);
      traySpot.intensity = 0;
      specialCutter.visible = true;
      ambient.intensity = 0.8;
      key.intensity = 1.2;
      workLight.intensity = 6.5;
      setCamera(ctx, [2.2, 1.72, 4.3], [-0.42, 1.32, -0.95], 36);
    },
    update: ({ localTime, time }) => {
      const camPos = keyframes3(localTime, [
        [0, [2.25, 1.74, 4.35]],
        [11, [1.58, 1.58, 3.3]],
      ]);
      const camTgt = keyframes3(localTime, [
        [0, [-0.35, 1.34, -0.95]],
        [11, [-0.58, 1.28, -1.05]],
      ]);
      const machineOn = localTime > 1.7;
      const active = smooth(clamp01((localTime - 1.7) / 1.4));
      const carriageX = lerp(0.62, -0.5, smooth(clamp01((localTime - 2.2) / 8.8)));
      const shake = active * 0.008;
      setCamera(
        ctx,
        [camPos[0] + Math.sin(time * 37) * shake, camPos[1] + Math.sin(time * 29) * shake, camPos[2]],
        camTgt,
        35.5 - active * 1.2,
        Math.sin(time * 0.32) * 0.002,
      );

      // Zhang: presses the start button, then rests a hand near the jog wheel and watches
      const pressU = Math.sin(clamp01((localTime - 0.5) / 1.25) * Math.PI);
      const zPose: Pose = {
        lift: Math.sin(localTime * 1.2) * 0.05,
        hips: [0.03, 0.05, 0],
        neck: [0.14 + Math.sin(localTime * 0.8) * 0.02, 0.16, 0],
        armR: [-0.72 - pressU * 0.46 + Math.sin(localTime * 1.2) * 0.035, 0.05, 0.2 - pressU * 0.08],
        armL: [0.18, 0, -0.1],
        legR: [0.03, 0, 0],
        legL: [-0.03, 0, 0],
      };
      applyPose(zhang, zPose);

      updateCutScene(localTime, machineOn, machineOn, carriageX);

      // machine light breathing
      workLight.intensity = machineOn ? 6.4 + Math.sin(time * 17) * 0.5 : 5.6;
      panelLight.intensity = 9 + active * 3 + Math.sin(time * 3.1) * 0.8;
      if (machineOn) {
        // gentle coolant mist can be seen even from the medium shot
      }
    },
    leave: () => leaveStage(group),
  };

  /* ================================================================ */
  /* SHOT 2 — the cut (macro)                                         */
  /* ================================================================ */
  const cutShot: Shot<FilmContext> = {
    id: "workshop-cut",
    start: 114,
    end: 124,
    enter: () => {
      enterStage(ctx, group, 0x080e13, new THREE.Fog(0x0a1218, 8, 22));
      zhang.root.position.set(0.62, 0, -0.22);
      zhang.root.rotation.y = -1.98;
      traySpot.intensity = 0;
      specialCutter.visible = true;
      ambient.intensity = 0.58;
      key.intensity = 0.62;
      workLight.intensity = 2.6;
      setCamera(ctx, [-0.02, 1.42, 0.38], [-1.32, 1.15, -1.44], 31);
    },
    update: ({ localTime, time }) => {
      const camPos = keyframes3(localTime, [
        [0, [-0.02, 1.43, 0.4]],
        [10, [-0.22, 1.3, 0.08]],
      ]);
      const carriageX = lerp(0.6, -0.56, clamp01((localTime - 0.15) / 9.6));
      setCamera(
        ctx,
        [camPos[0] + Math.sin(time * 41) * 0.005, camPos[1] + Math.sin(time * 33) * 0.004, camPos[2]],
        [-1.32 + Math.sin(time * 13) * 0.004, 1.15, -1.44],
        31 - smooth(clamp01(localTime / 10)) * 1.5,
        Math.sin(time * 0.5) * 0.0025,
      );
      // keep Zhang roughly in his position (out of frame)
      applyPose(zhang, {
        lift: Math.sin(localTime * 1.2) * 0.05,
        hips: [0.03, 0.05, 0],
        neck: [0.14, 0.16, 0],
        armR: [-0.9, 0.05, 0.16],
        armL: [0.18, 0, -0.1],
        legR: [0.03, 0, 0],
        legL: [-0.03, 0, 0],
      });
      updateCutScene(localTime + 1.6, true, true, carriageX);
      workLight.intensity = 2.5 + Math.sin(time * 19) * 0.35;
      panelLight.intensity = 5.5;
      void localTime;
    },
    leave: () => {
      fallingSegs.forEach((s) => (s.mesh.visible = false));
      leaveStage(group);
    },
  };

  /* ================================================================ */
  /* SHOT 3 — collecting the swarf, palming the special cutter        */
  /* ================================================================ */
  const collectShot: Shot<FilmContext> = {
    id: "workshop-collect",
    start: 124,
    end: 131,
    enter: () => {
      enterStage(ctx, group, 0x080e13, new THREE.Fog(0x0a1218, 9, 24));
      zhang.root.position.set(0.3, 0, 0.56);
      zhang.root.rotation.y = 1.76;
      traySpot.intensity = 30;
      specialCutter.visible = true;
      carriage.position.x = -0.56;
      fallingSegs.forEach((s) => (s.mesh.visible = false));
      ambient.intensity = 0.68;
      key.intensity = 0.8;
      workLight.intensity = 1.8;
      setCamera(ctx, [1.88, 1.72, 1.6], [1.25, 0.98, 0.3], 32);
    },
    update: ({ localTime, time }) => {
      const camPos = keyframes3(localTime, [
        [0, [1.9, 1.73, 1.62]],
        [7, [1.72, 1.5, 1.2]],
      ]);
      const camTgt = keyframes3(localTime, [
        [0, [1.25, 0.98, 0.3]],
        [7, [1.38, 0.98, 0.28]],
      ]);
      setCamera(
        ctx,
        [camPos[0], camPos[1] + Math.sin(time * 0.55) * 0.012, camPos[2]],
        camTgt,
        32 - smooth(clamp01(localTime / 7)) * 2.0,
        Math.sin(time * 0.3) * 0.002,
      );

      // machine has stopped; keep the rod still
      updateCutScene(9.8, false, false, -0.56);
      (chipMat as THREE.MeshStandardMaterial).emissiveIntensity = 0.1;
      workLight.intensity = 12;
      panelLight.intensity = 6;
      (tmpGreen as THREE.MeshStandardMaterial).emissiveIntensity = 0.5;

      // Zhang sweeps swarf toward the jar, then pockets the special cutter
      const pocketU = smooth(clamp01((localTime - 4.1) / 1.45));
      const sweep = localTime < 4.0 ? Math.sin(localTime * 4.8) : 0;
      const lean = smooth(clamp01((localTime - 0.25) / 1.2)) * (1 - pocketU * 0.55);
      const zPose: Pose = {
        lift: -0.12 + Math.sin(localTime * 1.2) * 0.025,
        hips: [0.05 + lean * 0.16, -0.05 + pocketU * 0.1, 0],
        neck: [0.12 + lean * 0.32 - pocketU * 0.1, 0.24 + pocketU * 0.08, 0],
        armR: [
          lerp(-1.06 - sweep * 0.06, 0.1, pocketU) + Math.sin(localTime * 1.2) * 0.02,
          0,
          lerp(0.2 + sweep * 0.16, 0.12, pocketU),
        ],
        armL: [
          lerp(-1.05 + Math.sin(localTime * 1.1) * 0.03, 0.05, pocketU),
          0,
          lerp(0.32, -0.08, pocketU),
        ],
        legR: [0.06, 0, 0.03],
        legL: [-0.04, 0, -0.03],
      };
      applyPose(zhang, zPose);
      if (localTime > 4.92) specialCutter.visible = false;
      else specialCutter.visible = true;
      // jar sways with his left hand a little (it is parented to the cart, so just a tiny wobble)
      void tmpGreen;
      traySpot.intensity = 30 + Math.sin(time * 5.2) * 1.5;
    },
    leave: () => leaveStage(group),
  };

  // Captured green button material for shot 3 (keeps the panel looking powered while idle)
  return [latheShot, cutShot, collectShot];
}

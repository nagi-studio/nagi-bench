import * as THREE from "three";
import {
  makeWoodTexture, makeLabelTexture, makeGreyBrickTexture, makeConcreteTexture, makePavingTexture,
} from "../art/materials";
import { VoxelBatch } from "./voxelBatch";
import { box, glowMat } from "./builders";
import { buildMeteorRock, buildTeacup, buildTeapot, worldProp, propMaterial } from "../art/props";
import { ParticleField, hash01 } from "../fx/particles";

function addRockCluster(batch: VoxelBatch, x: number, y: number, z: number, s: number, seed: number, palette?: number[]): void {
  const pal = palette ?? [0x3b3e45, 0x50555e, 0x676e79, 0x2c2f35];
  let st = seed * 1103 + 7;
  const rnd = () => { st = (st * 16807) % 2147483647; return (st - 1) / 2147483646; };
  for (let i = 0; i < 6; i++) {
    const ox = (rnd() - 0.5) * s * 0.8;
    const oy = rnd() * s * 0.35;
    const oz = (rnd() - 0.5) * s * 0.8;
    const w = s * (0.45 + rnd() * 0.45);
    const h = s * (0.35 + rnd() * 0.4);
    const d = s * (0.45 + rnd() * 0.45);
    batch.add(x + ox, y + oy + h * 0.4, z + oz, w, h, d, pal[Math.floor(rnd() * pal.length)], rnd() * 1.5, rnd() * 0.5, rnd() * 0.5);
  }
}

function makeCalligraphyScrollTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 768;
  const ctx = c.getContext("2d")!;
  // silk mounting border
  ctx.fillStyle = "#b59d72";
  ctx.fillRect(0, 0, 256, 768);
  ctx.fillStyle = "#8c744e";
  ctx.fillRect(12, 12, 232, 744);
  ctx.fillStyle = "#ece4d0";
  ctx.fillRect(32, 42, 192, 684);
  // ink wash mountains at bottom
  const peaks = [
    { pts: [[36, 660], [64, 520], [92, 580], [128, 460], [166, 560], [198, 500], [220, 660]], col: "rgba(72,76,72,0.16)" },
    { pts: [[36, 660], [80, 560], [112, 610], [150, 520], [192, 600], [220, 660]], col: "rgba(56,60,58,0.28)" },
    { pts: [[36, 660], [96, 615], [138, 640], [184, 600], [220, 660]], col: "rgba(40,44,42,0.38)" },
  ];
  for (const pk of peaks) {
    ctx.fillStyle = pk.col;
    ctx.beginPath();
    pk.pts.forEach(([px, py], idx) => idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py));
    ctx.closePath();
    ctx.fill();
  }
  // vertical calligraphy: 石不能言最可人 (7 chars)
  const chars = ["石", "不", "能", "言", "最", "可", "人"];
  ctx.fillStyle = "#26241f";
  ctx.font = 'bold 34px "Noto Serif CJK SC", "Songti SC", serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  chars.forEach((ch, i) => ctx.fillText(ch, 146, 110 + i * 56));
  // smaller signature column
  ctx.font = '17px "Noto Serif CJK SC", serif';
  const sub = ["放", "翁", "句"];
  sub.forEach((ch, i) => ctx.fillText(ch, 88, 150 + i * 26));
  // red seal
  ctx.fillStyle = "#b22a22";
  ctx.fillRect(76, 230, 22, 22);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface SiheyuanSet {
  root: THREE.Group;
  floorY: number;
  tableTopY: number;
  tableCenter: THREE.Vector3;
  safeGroup: THREE.Group;
  safeDoorPivot: THREE.Group;
  safeDial: THREE.Group;
  safeMeteor: THREE.Mesh;
  microscopeGroup: THREE.Group;
  heroRocks: Record<string, THREE.Object3D>;
  dust: ParticleField;
  lampLight: THREE.SpotLight;
  warmFill: THREE.PointLight;
  pendantLight: THREE.PointLight;
  microGroup: THREE.Group;
  teaSteamOrigin: THREE.Vector3;
}

export function createSiheyuanSet(): SiheyuanSet {
  const root = new THREE.Group();
  const floorY = 0.45;
  const woodTex = makeWoodTexture("#5b3b22", "#3a2514");
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.7 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3c2616, roughness: 0.75 });
  const plasterMat = new THREE.MeshStandardMaterial({ color: 0xb2a289, roughness: 0.95 });
  const dadoMat = new THREE.MeshStandardMaterial({ color: 0x462d1c, roughness: 0.7 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xd8ecff, transparent: true, opacity: 0.11, roughness: 0.08, metalness: 0.2, depthWrite: false,
  });

  // ---------------- Floor, walls, terrace ----------------
  const paveTex = makePavingTexture();
  paveTex.wrapS = paveTex.wrapT = THREE.RepeatWrapping;
  paveTex.repeat.set(6, 5);
  const floor = box(16.4, 0.45, 14.4, new THREE.MeshStandardMaterial({ map: paveTex, roughness: 0.85 }), 0, floorY / 2, -27, false, true);
  root.add(floor);
  // threshold step
  root.add(box(3.4, 0.22, 0.5, new THREE.MeshStandardMaterial({ color: 0x6d6b66, roughness: 0.9 }), 0, 0.11, -19.55, false, true));

  // North wall (z = -34.1)
  root.add(box(16.4, 5.2, 0.3, plasterMat, 0, floorY + 2.6, -34.1, true, true));
  root.add(box(16, 0.95, 0.08, dadoMat, 0, floorY + 0.48, -33.93));
  // West wall (x = -8.1)
  root.add(box(0.3, 5.2, 14.2, plasterMat, -8.1, floorY + 2.6, -27.05, true, true));
  root.add(box(0.08, 0.95, 14, dadoMat, -7.93, floorY + 0.48, -27.05));
  // East wall (x = +8.1)
  root.add(box(0.3, 5.2, 14.2, plasterMat, 8.1, floorY + 2.6, -27.05, true, true));
  root.add(box(0.08, 0.95, 14, dadoMat, 7.93, floorY + 0.48, -27.05));

  // South wall with central door opening & two lattice windows (at z = -20)
  root.add(box(3.4, 5.2, 0.3, plasterMat, -6.4, floorY + 2.6, -20, true, true));
  root.add(box(3.4, 5.2, 0.3, plasterMat, 6.4, floorY + 2.6, -20, true, true));
  // window lower & upper bands between x=-4.7..-1.7 and 1.7..4.7 (sill y=1.55, top y=3.85)
  for (const sx of [-1, 1]) {
    const cx = sx * 3.2;
    root.add(box(3.0, 1.1, 0.3, plasterMat, cx, floorY + 0.55, -20, true, true));
    root.add(box(3.0, 1.6, 0.3, plasterMat, cx, floorY + 4.35, -20, true, true));
    // lattice window muntins via batch
  }
  root.add(box(4.2, 1.4, 0.35, plasterMat, 0, floorY + 4.5, -20, true, true)); // lintel above door
  // Door panels opened inward (against side walls)
  const doorPanelMat = new THREE.MeshStandardMaterial({ color: 0x54221a, roughness: 0.7 });
  const dl = box(1.1, 3.4, 0.08, doorPanelMat, -1.7, floorY + 1.7, -20.65, true, true);
  dl.rotation.y = -1.25;
  const dr = box(1.1, 3.4, 0.08, doorPanelMat, 1.7, floorY + 1.7, -20.65, true, true);
  dr.rotation.y = 1.25;
  root.add(dl, dr);

  // Beamed ceiling & red columns
  root.add(box(16.4, 0.25, 14.4, new THREE.MeshStandardMaterial({ color: 0x4c3828, roughness: 0.9 }), 0, floorY + 4.8, -27));
  const bBatch = new VoxelBatch();
  for (const bz of [-21.2, -25.0, -28.8, -32.6]) {
    bBatch.add(0, floorY + 4.52, bz, 16.2, 0.34, 0.36, 0x3f2818);
    // rafter ends
    for (let rx = -7.5; rx <= 7.5; rx += 0.75) bBatch.add(rx, floorY + 4.66, bz, 0.12, 0.12, 3.4, 0x523620);
  }
  for (const cx of [-7.5, 7.5]) {
    for (const cz of [-20.6, -33.3]) {
      bBatch.add(cx, floorY + 2.2, cz, 0.44, 4.4, 0.44, 0x5c241b);
      bBatch.add(cx, floorY + 0.14, cz, 0.58, 0.28, 0.58, 0x7d7a74);
    }
  }

  // Lattice window muntins & glowing paper/blue dusk panes
  const paneMat = new THREE.MeshStandardMaterial({
    color: 0x9ab8d8, emissive: 0x345378, emissiveIntensity: 0.55, roughness: 0.8, transparent: true, opacity: 0.72,
  });
  for (const sx of [-1, 1]) {
    const cx = sx * 3.2;
    const wy = floorY + 2.0; // center of window band (sill 1.55..top 3.85 -> center ~2.7)
    const winCenterY = 2.7;
    root.add(box(2.9, 2.3, 0.04, paneMat, cx, winCenterY, -20.08));
    bBatch.add(cx, 1.55, -19.92, 3.05, 0.1, 0.16, 0x4e2e1c);
    bBatch.add(cx, 3.85, -19.92, 3.05, 0.1, 0.16, 0x4e2e1c);
    bBatch.add(cx - 1.5, 2.7, -19.92, 0.1, 2.3, 0.16, 0x4e2e1c);
    bBatch.add(cx + 1.5, 2.7, -19.92, 0.1, 2.3, 0.16, 0x4e2e1c);
    for (let gx = -1.2; gx <= 1.21; gx += 0.3) bBatch.add(cx + gx, 2.7, -19.95, 0.045, 2.2, 0.06, 0x5a3622);
    for (let gy = 1.8; gy <= 3.7; gy += 0.32) bBatch.add(cx, gy, -19.95, 2.9, 0.045, 0.06, 0x5a3622);
  }

  // ---------------- Glass display cabinets on three walls ----------------
  const rockBatch = new VoxelBatch();
  const emissiveBatch = new VoxelBatch();
  const labelMats = [
    "八面铁陨石", "球粒陨石", "沙漠铁陨石", "火星无球粒", "石铁陨石", "碳质球粒",
  ].map((t, i) => new THREE.MeshStandardMaterial({ map: makeLabelTexture(t, `No.${101 + i * 17}`), roughness: 0.8 }));

  function buildCabinet(parent: THREE.Object3D, lx: number, lz: number, rotY: number, seedBase: number): void {
    const g = new THREE.Group();
    g.position.set(lx, floorY, lz);
    g.rotation.y = rotY;
    // local: cabinet front faces +Z, width 2.55, depth 0.78, height 3.05 (base 0.5 + glass 2.55)
    const W = 2.55, D = 0.78, H = 2.55;
    const baseH = 0.5;
    // base cabinet (dark wood)
    g.add(box(W, baseH, D, darkWoodMat, 0, baseH / 2, 0, true, true));
    // cabinet top cornice & back panel
    g.add(box(W + 0.08, 0.1, D + 0.08, darkWoodMat, 0, baseH + H, 0));
    g.add(box(W, H, 0.06, new THREE.MeshStandardMaterial({ color: 0x5d4a34, roughness: 0.85 }), 0, baseH + H / 2, -D / 2 + 0.03));
    // wooden corner posts & top/bottom rails of glass case
    for (const sx of [-1, 1]) {
      g.add(box(0.07, H, 0.07, darkWoodMat, sx * (W / 2 - 0.035), baseH + H / 2, D / 2 - 0.035));
      g.add(box(0.07, H, D, darkWoodMat, sx * (W / 2 - 0.035), baseH + H / 2, 0));
    }
    // glass panels (front & sides)
    g.add(box(W - 0.1, H - 0.05, 0.012, glassMat, 0, baseH + H / 2, D / 2 - 0.005, false, false));
    for (const sx of [-1, 1]) {
      g.add(box(0.012, H - 0.05, D - 0.08, glassMat, sx * (W / 2 - 0.06), baseH + H / 2, 0, false, false));
    }
    // shelves (3 shelves) + stones (in world-ish local batch transformed via group->root coords)
    // compute world transform to put stones into root-level rockBatch (so they are 1 draw call)
    g.updateMatrixWorld(true);
    const m4 = new THREE.Matrix4();
    const pos = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const scl = new THREE.Vector3();
    for (let shelf = 0; shelf < 3; shelf++) {
      const sy = baseH + 0.22 + shelf * 0.78;
      g.add(box(W - 0.12, 0.045, D - 0.14, woodMat, 0, sy, -0.02));
      // warm LED strip under shelf above (or top cornice)
      emissiveBatch.add(0, 0, 0, 0.001, 0.001, 0.001, 0); // no-op keep batch alive
      const stripMesh = box(W - 0.3, 0.025, 0.06, glowMat(0xffd9a4, 1.8), 0, sy + 0.72, D / 2 - 0.18);
      g.add(stripMesh);
      // stones on shelf
      for (let k = 0; k < 4; k++) {
        const sxLocal = -W / 2 + 0.38 + k * 0.6 + ((seedBase + k) % 3) * 0.03;
        const r = 0.09 + ((seedBase * 7 + shelf * 3 + k * 5) % 7) * 0.014;
        // get world pos of stone in this cabinet
        pos.set(sxLocal, sy + 0.025, -0.02).applyMatrix4(g.matrixWorld);
        // parent chain: g added to root later; compute via local-to-room manual math
        const wx = lx + Math.cos(rotY) * sxLocal + Math.sin(rotY) * (-0.02);
        const wz = lz - Math.sin(rotY) * sxLocal + Math.cos(rotY) * (-0.02);
        addRockCluster(rockBatch, wx, floorY + sy + 0.02, wz, r * 1.9, seedBase * 31 + shelf * 7 + k);
        // museum spotlight glow block on ceiling corner / stand base card
        const cardX = wx, cardZ = wz;
        // small ivory card laid flat on shelf (in batch)
        const cwx = lx + Math.cos(rotY) * sxLocal + Math.sin(rotY) * 0.24;
        const cwz = lz - Math.sin(rotY) * sxLocal + Math.cos(rotY) * 0.24;
        bBatch.add(cwx, floorY + sy + 0.03, cwz, 0.14, 0.012, 0.09, 0xe5ddc8, rotY);
        void cardX; void cardZ;
      }
    }
    parent.add(g);
    void m4; void quat; void scl;
  }

  // North wall: 5 cabinets facing +Z
  for (let i = 0; i < 5; i++) buildCabinet(root, -5.8 + i * 2.9, -33.5, 0, 10 + i);
  // West wall: 4 cabinets facing +X (rotY = +PI/2 maps local +Z to world +X)
  for (let i = 0; i < 4; i++) buildCabinet(root, -7.48, -22.4 - i * 2.85, Math.PI / 2, 30 + i);
  // East wall: 3 cabinets facing -X (rotY = -PI/2)
  for (let i = 0; i < 3; i++) buildCabinet(root, 7.48, -22.4 - i * 2.85, -Math.PI / 2, 50 + i);

  root.add(rockBatch.build(propMaterial(0.5, 0.45)));
  // remove dummy 0-size emissive box effect by building emissive batch from explicit lights below
  const lightBarBatch = new VoxelBatch();
  // add warm shelf edge highlight bars into batch (approximate world positions)
  for (let i = 0; i < 5; i++) {
    const cx = -5.8 + i * 2.9;
    for (let s = 0; s < 3; s++) lightBarBatch.add(cx, floorY + 0.5 + 0.22 + s * 0.78 + 0.71, -33.5 + 0.22, 2.2, 0.025, 0.05, 0xffdca6);
  }
  for (let i = 0; i < 4; i++) {
    const cz = -22.4 - i * 2.85;
    for (let s = 0; s < 3; s++) lightBarBatch.add(-7.48 + 0.22, floorY + 0.5 + 0.22 + s * 0.78 + 0.71, cz, 0.05, 0.025, 2.2, 0xffdca6);
  }
  for (let i = 0; i < 3; i++) {
    const cz = -22.4 - i * 2.85;
    for (let s = 0; s < 3; s++) lightBarBatch.add(7.48 - 0.22, floorY + 0.5 + 0.22 + s * 0.78 + 0.71, cz, 0.05, 0.025, 2.2, 0xffdca6);
  }
  root.add(lightBarBatch.build(new THREE.MeshBasicMaterial({ vertexColors: true })));

  // ---------------- Hero worktable (茶台 / 工作台) ----------------
  const tx = 0.4, tz = -29.2;
  const tableTopY = 1.38;
  const tableCenter = new THREE.Vector3(tx, tableTopY, tz);
  root.add(box(3.1, 0.12, 1.2, woodMat, tx, tableTopY - 0.06, tz, true, true));
  // table apron & legs
  for (const sx of [-1.38, 1.38]) {
    for (const sz of [-0.48, 0.48]) {
      root.add(box(0.13, tableTopY - floorY, 0.13, darkWoodMat, tx + sx, (tableTopY + floorY) / 2 - 0.06, tz + sz, true, true));
    }
  }
  root.add(box(2.8, 0.18, 0.06, darkWoodMat, tx, tableTopY - 0.2, tz + 0.5));
  root.add(box(2.8, 0.18, 0.06, darkWoodMat, tx, tableTopY - 0.2, tz - 0.5));
  // dark green velvet felt mat on tabletop
  root.add(box(1.85, 0.018, 0.82, new THREE.MeshStandardMaterial({ color: 0x1d332b, roughness: 1 }), tx + 0.2, tableTopY + 0.01, tz + 0.05, false, true));

  // Banker's lamp at back-left of table
  const lampBaseX = tx - 1.05, lampBaseZ = tz - 0.38;
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xb89648, roughness: 0.35, metalness: 0.75 });
  root.add(box(0.32, 0.05, 0.24, brassMat, lampBaseX, tableTopY + 0.025, lampBaseZ));
  root.add(box(0.045, 0.48, 0.045, brassMat, lampBaseX, tableTopY + 0.27, lampBaseZ));
  root.add(box(0.5, 0.16, 0.28, new THREE.MeshStandardMaterial({ color: 0x286347, roughness: 0.22, metalness: 0.1, emissive: 0x143828, emissiveIntensity: 0.5 }), lampBaseX + 0.08, tableTopY + 0.52, lampBaseZ + 0.06));
  root.add(box(0.44, 0.02, 0.22, glowMat(0xffd280, 1.05), lampBaseX + 0.08, tableTopY + 0.435, lampBaseZ + 0.06));

  // Microscope (blocky classic lab microscope) on right side of table
  const microscopeGroup = new THREE.Group();
  const msX = tx + 0.98, msZ = tz - 0.34;
  microscopeGroup.position.set(msX, tableTopY, msZ);
  const msMat = new THREE.MeshStandardMaterial({ color: 0x20242b, roughness: 0.35, metalness: 0.6 });
  const msChrome = new THREE.MeshStandardMaterial({ color: 0xbac4ce, roughness: 0.25, metalness: 0.85 });
  microscopeGroup.add(box(0.26, 0.05, 0.32, msMat, 0, 0.025, 0));
  const arm = box(0.06, 0.34, 0.07, msMat, 0, 0.2, -0.1);
  arm.rotation.x = -0.22;
  microscopeGroup.add(arm);
  microscopeGroup.add(box(0.2, 0.025, 0.2, msMat, 0, 0.15, 0.02)); // stage
  // stage aperture light (illuminated specimen below!)
  microscopeGroup.add(box(0.08, 0.03, 0.08, glowMat(0xffe4b0, 1.1), 0, 0.135, 0.02));
  const tube = box(0.07, 0.24, 0.07, msChrome, 0, 0.32, 0.04);
  tube.rotation.x = 0.35;
  microscopeGroup.add(tube);
  const eyeTube = box(0.055, 0.1, 0.055, msMat, 0, 0.44, -0.005);
  eyeTube.rotation.x = 0.35;
  microscopeGroup.add(eyeTube);
  // objective lens pointing down to specimen
  microscopeGroup.add(box(0.045, 0.08, 0.045, msChrome, 0, 0.2, 0.055));
  // focus knob
  microscopeGroup.add(box(0.12, 0.06, 0.06, msMat, 0, 0.26, -0.11));
  root.add(microscopeGroup);

  // Small tea tray with teapot & two cups on table left-front
  const teaTrayX = tx - 0.95, teaTrayZ = tz + 0.28;
  root.add(box(0.56, 0.035, 0.36, darkWoodMat, teaTrayX, tableTopY + 0.02, teaTrayZ));
  const teapot = buildTeapot();
  worldProp(teapot, 0.85);
  teapot.position.set(teaTrayX - 0.12, tableTopY + 0.04, teaTrayZ);
  root.add(teapot);
  const cupA = buildTeacup(true);
  worldProp(cupA, 0.85);
  cupA.position.set(teaTrayX + 0.14, tableTopY + 0.04, teaTrayZ + 0.06);
  root.add(cupA);
  const cupB = buildTeacup(true);
  worldProp(cupB, 0.85);
  cupB.position.set(teaTrayX + 0.14, tableTopY + 0.04, teaTrayZ - 0.09);
  root.add(cupB);
  // bonsai scholar rock stand on right corner of worktable
  root.add(box(0.3, 0.08, 0.3, darkWoodMat, tx + 1.32, tableTopY + 0.04, tz + 0.34));
  const rockBatch2 = new VoxelBatch();
  addRockCluster(rockBatch2, tx + 1.32, tableTopY + 0.08, tz + 0.34, 0.24, 91, [0x3a3d3c, 0x565a58, 0x2a2c2b]);
  root.add(rockBatch2.build());

  // ---------------- Steel safe (保险柜) on northeast side ----------------
  const safeGroup = new THREE.Group();
  const safeX = 5.4, safeZ = -32.4;
  safeGroup.position.set(safeX, floorY, safeZ);
  const safeMat = new THREE.MeshStandardMaterial({ color: 0x3b424a, roughness: 0.42, metalness: 0.68 });
  const safeInnerMat = new THREE.MeshStandardMaterial({ color: 0x1f242b, roughness: 0.8 });
  // hollow box: floor, back, left, right, top walls (opening faces +Z toward +z / slightly -x)
  const SW = 1.25, SH = 1.45, SD = 0.95, T = 0.07;
  safeGroup.add(box(SW, T, SD, safeMat, 0, T / 2, 0, true, true)); // bottom
  safeGroup.add(box(SW, SH, T, safeMat, 0, SH / 2, -SD / 2 + T / 2, true, true)); // back
  safeGroup.add(box(T, SH, SD, safeMat, -SW / 2 + T / 2, SH / 2, 0, true, true));
  safeGroup.add(box(T, SH, SD, safeMat, SW / 2 - T / 2, SH / 2, 0, true, true));
  safeGroup.add(box(SW, T, SD, safeMat, 0, SH - T / 2, 0, true, true)); // top
  // velvet interior lining & shelf
  safeGroup.add(box(SW - 0.18, 0.03, SD - 0.18, new THREE.MeshStandardMaterial({ color: 0x4d1820, roughness: 1 }), 0, T + 0.015, 0));
  safeGroup.add(box(SW - 0.2, 0.6, 0.01, new THREE.MeshStandardMaterial({ color: 0x46141b, roughness: 1 }), 0, 0.45, -SD / 2 + T + 0.01));
  // inner warm light strip so treasure glows when opened
  safeGroup.add(box(0.6, 0.025, 0.05, glowMat(0xffe0a8, 2.4), 0, SH - 0.1, 0.15));
  // velvet cushion pedestal for the Mars meteorite
  safeGroup.add(box(0.28, 0.07, 0.28, new THREE.MeshStandardMaterial({ color: 0x6d1d24, roughness: 0.95 }), -0.1, T + 0.05, 0.12));
  const safeMeteor = buildMeteorRock(2.2, 404, true);
  worldProp(safeMeteor, 1.0); // ~12cm blocky showcase specimen scaled for visibility
  safeMeteor.scale.setScalar(0.016);
  safeMeteor.position.set(-0.1, T + 0.14, 0.12);
  safeGroup.add(safeMeteor);
  // hinged heavy door (hinge at left edge x=-SW/2)
  const safeDoorPivot = new THREE.Group();
  safeDoorPivot.position.set(-SW / 2, 0, SD / 2);
  const doorBody = box(SW, SH - 0.04, 0.11, safeMat, SW / 2, SH / 2, 0.055, true, true);
  safeDoorPivot.add(doorBody);
  const safeDial = new THREE.Group();
  safeDial.position.set(SW * 0.66, SH * 0.62, 0.13);
  const dialRim = box(0.18, 0.18, 0.05, new THREE.MeshStandardMaterial({ color: 0xb8c0c8, metalness: 0.85, roughness: 0.25 }), 0, 0, 0);
  safeDial.add(dialRim);
  safeDial.add(box(0.03, 0.13, 0.05, new THREE.MeshStandardMaterial({ color: 0x22262c }), 0, 0, 0.02));
  safeDoorPivot.add(safeDial);
  // handle bars
  safeDoorPivot.add(box(0.3, 0.035, 0.05, brassMat, SW * 0.68, SH * 0.42, 0.13));
  // heavy hinges on left
  safeDoorPivot.add(box(0.06, 0.16, 0.14, safeMat, 0.02, SH * 0.25, 0.05));
  safeDoorPivot.add(box(0.06, 0.16, 0.14, safeMat, 0.02, SH * 0.75, 0.05));
  safeGroup.add(safeDoorPivot);
  root.add(safeGroup);

  // ---------------- Wall scroll, radio, chairs, curios ----------------
  const scroll = new THREE.Mesh(
    new THREE.PlaneGeometry(0.78, 2.34),
    new THREE.MeshStandardMaterial({ map: makeCalligraphyScrollTexture(), roughness: 0.9 }),
  );
  scroll.position.set(7.92, 3.15, -31.2);
  scroll.rotation.y = -Math.PI / 2;
  root.add(scroll);
  bBatch.add(7.9, 4.34, -31.2, 0.06, 0.06, 0.86, 0x3b2414);
  bBatch.add(7.9, 1.96, -31.2, 0.06, 0.06, 0.86, 0x3b2414);

  // Vintage radio on side wooden cabinet near entrance
  root.add(box(1.1, 0.78, 0.55, darkWoodMat, -6.5, floorY + 0.39, -21.2, true, true));
  const radioBody = box(0.62, 0.38, 0.26, new THREE.MeshStandardMaterial({ color: 0x5e3a1e, roughness: 0.6 }), -6.5, floorY + 0.97, -21.2);
  root.add(radioBody);
  root.add(box(0.36, 0.24, 0.01, new THREE.MeshStandardMaterial({ color: 0x8b7650, roughness: 0.95 }), -6.56, floorY + 0.97, -21.065));
  root.add(box(0.1, 0.035, 0.01, glowMat(0xffb040, 2.2), -6.36, floorY + 1.04, -21.06)); // glowing tuning dial
  bBatch.add(-6.32, floorY + 0.92, -21.06, 0.05, 0.05, 0.04, 0xd0a850);
  bBatch.add(-6.38, floorY + 0.9, -21.06, 0.05, 0.05, 0.04, 0xd0a850);

  // Two Ming-style armchairs & tea stand on west side of room (away from worktable hero axis)
  const addChair = (x: number, z: number, yaw: number) => {
    const cg = new THREE.Group();
    cg.position.set(x, floorY, z);
    cg.rotation.y = yaw;
    cg.add(box(0.6, 0.06, 0.52, woodMat, 0, 0.5, 0, true, true));
    for (const sx of [-0.26, 0.26]) for (const sz of [-0.22, 0.22]) cg.add(box(0.055, 0.5, 0.055, darkWoodMat, sx, 0.25, sz));
    // tall backrest with splat
    cg.add(box(0.055, 0.62, 0.055, darkWoodMat, -0.26, 0.83, -0.22));
    cg.add(box(0.055, 0.62, 0.055, darkWoodMat, 0.26, 0.83, -0.22));
    cg.add(box(0.62, 0.07, 0.07, woodMat, 0, 1.14, -0.22));
    cg.add(box(0.22, 0.5, 0.035, woodMat, 0, 0.85, -0.22));
    // armrests
    for (const sx of [-0.29, 0.29]) {
      cg.add(box(0.05, 0.05, 0.5, woodMat, sx, 0.78, 0.0));
      cg.add(box(0.045, 0.26, 0.045, darkWoodMat, sx, 0.64, 0.2));
    }
    root.add(cg);
  };
  addChair(-4.6, -26.0, 0.9);
  addChair(-3.6, -27.9, 2.2);

  // Label cards on table-side stands for hero displays
  const topLabel = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.082), new THREE.MeshStandardMaterial({ map: makeLabelTexture("铁陨石", "Fe-Ni"), roughness: 1.0, color: 0x99948a }));
  topLabel.position.set(tx + 0.62, tableTopY + 0.022, tz + 0.22);
  topLabel.rotation.x = -Math.PI / 2;
  topLabel.rotation.z = 0.25;
  root.add(topLabel);

  // Dust particles floating in warm lamplight & window beams (pure function of t)
  const dust = new ParticleField(160, "add");
  root.add(dust.mesh);

  root.add(bBatch.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })));

  // ---------------- Lighting: warm museum glow + cool window dusk ----------------
  const hemi = new THREE.HemisphereLight(0xffdcb0, 0x3a2c20, 0.72);
  root.add(hemi);

  const pendantLight = new THREE.PointLight(0xffc98a, 20, 20, 1.5);
  pendantLight.position.set(0.4, 4.3, -28.4);
  root.add(pendantLight);
  // pendant lamp shade fixture (enamel workshop shade)
  root.add(box(0.65, 0.16, 0.65, new THREE.MeshStandardMaterial({ color: 0x3b4a42, roughness: 0.5 }), 0.4, 4.52, -28.4));
  root.add(box(0.9, 0.12, 0.9, new THREE.MeshStandardMaterial({ color: 0x2d3b34, roughness: 0.5 }), 0.4, 4.4, -28.4));
  root.add(box(0.18, 0.16, 0.18, glowMat(0xffd69a, 1.5), 0.4, 4.28, -28.4));

  // Banker's lamp hero spotlight casting warm shadows on worktable & hands
  const lampLight = new THREE.SpotLight(0xffb35c, 13.5, 11, 1.12, 0.8, 1.5);
  lampLight.position.set(lampBaseX + 0.1, tableTopY + 0.42, lampBaseZ + 0.08);
  lampLight.target.position.set(tx + 0.2, tableTopY, tz + 0.08);
  lampLight.castShadow = true;
  lampLight.shadow.mapSize.set(1024, 1024);
  lampLight.shadow.bias = -0.0006;
  lampLight.shadow.camera.near = 0.2;
  lampLight.shadow.camera.far = 12;
  root.add(lampLight, lampLight.target);

  // Cabinet warm case glow lights (no shadows) to bring stones & glass shelves alive
  const caseLight1 = new THREE.PointLight(0xffd49a, 14, 11, 1.7);
  caseLight1.position.set(0, 3.1, -32.4);
  const caseLight2 = new THREE.PointLight(0xffd49a, 11, 10, 1.7);
  caseLight2.position.set(-6.4, 2.8, -28.0);
  root.add(caseLight1, caseLight2);

  const warmFill = new THREE.PointLight(0xffc890, 8, 12, 1.6);
  warmFill.position.set(2.2, 2.6, -27.0);
  root.add(warmFill);

  // Cool dusk window fill from south windows into room
  const windowCool = new THREE.SpotLight(0x6ea0e0, 18, 16, 0.85, 0.8, 1.5);
  windowCool.position.set(-3.2, 3.3, -19.2);
  windowCool.target.position.set(0.5, 1.2, -28.5);
  root.add(windowCool, windowCool.target);

  // Safe interior point light so Mars meteorite sparkles when door opens (soft, small distance)
  const safeInnerLight = new THREE.PointLight(0xffcf8e, 1.5, 2.2, 1.6);
  safeInnerLight.position.set(0, SH - 0.2, 0.1);
  safeGroup.add(safeInnerLight);

  // ---------------- Microscope POV macro world (placed far away, toggled visible) ----------------
  const microGroup = new THREE.Group();
  microGroup.position.set(60, 40, 60);
  microGroup.visible = false;
  // Martian achondrite slice under transmitted/reflective scope light: blocky dark matrix with round craters & microfossil filaments
  const microBatch = new VoxelBatch();
  const gSize = 96;
  const cell = 0.03;
  // large circular craters (10-14 cells radius -> ~25 cells across -> clearly round!) with bright rims & dark bowls
  const craters: Array<[number, number, number]> = [
    [46, 48, 13.5], [18, 24, 9.0], [76, 22, 10.5], [24, 76, 9.5], [74, 74, 11.0], [62, 34, 6.5], [36, 62, 6.0],
  ];
  const surfH = new Float32Array(gSize * gSize);
  for (let x = 0; x < gSize; x++) {
    for (let z = 0; z < gSize; z++) {
      let h = 6.0 + (hash01(x * 71 + z * 13, 9) - 0.5) * 0.6;
      let rim = 0, bowl = 0;
      for (const [cx, cz, cr] of craters) {
        const d = Math.hypot(x - cx, z - cz) / cr;
        if (d < 0.68) {
          bowl = Math.max(bowl, 1 - d / 0.68);
          h -= 5.0 * (1 - d / 0.68);
        } else if (d < 1.06) {
          const r = Math.max(0, 1 - Math.abs(d - 0.86) / 0.2);
          rim = Math.max(rim, r);
          h += 2.2 * r;
        }
      }
      surfH[x * gSize + z] = h;
      const n = hash01(x * 31 + z * 97, 3);
      let col = n > 0.8 ? 0x8d7f68 : n > 0.5 ? 0x63584a : n > 0.2 ? 0x4b4238 : 0x3c342c;
      if (bowl > 0.05) col = lerpRgb(col, 0x1c1815, Math.min(0.88, bowl * 0.95));
      else if (rim > 0.1) col = lerpRgb(col, 0xcbb896, rim * 0.95);
      const hh = h * cell * 0.5;
      microBatch.add((x - gSize / 2) * cell, hh - 0.3, (z - gSize / 2) * cell, cell, hh + 0.15, cell, col);
    }
  }
  // pale segmented micro-fossil filaments coiled ON crater floors (bright ivory-gold)
  for (let f = 0; f < craters.length; f++) {
    const [cx, cz, cr] = craters[f];
    for (let s = 0; s < 22; s++) {
      const a = s * 0.38 + f * 1.3;
      const rr = 0.4 + s * 0.12;
      const gx = Math.round(cx + Math.cos(a) * rr * 0.65);
      const gz = Math.round(cz + Math.sin(a) * rr * 0.65);
      if (gx < 0 || gx >= gSize || gz < 0 || gz >= gSize) continue;
      const h = surfH[gx * gSize + gz];
      // column top Y = (h*cell*0.5 - 0.3) + (hh + 0.15)/2 where hh = h*cell*0.5 -> compute directly:
      const colH = h * cell * 0.5 + 0.15;
      const centerY = h * cell * 0.5 - 0.3;
      const topY = centerY + colH / 2;
      microBatch.add((gx - gSize / 2) * cell, topY + 0.01, (gz - gSize / 2) * cell, 0.022, 0.018, 0.022, s % 4 === 0 ? 0xfff0c0 : 0xecd8a0, a);
    }
  }
  microGroup.add(microBatch.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })));
  // dark surround mask plate (black around specimen so circular vignette feels optical)
  const microKey = new THREE.SpotLight(0xffe6bc, 14, 8, 0.75, 0.45, 1.2);
  microKey.position.set(2.2, 3.2, 1.4);
  microKey.target.position.set(0, 0, 0);
  microGroup.add(microKey, microKey.target);
  microGroup.add(new THREE.AmbientLight(0x303844, 0.7));
  root.add(microGroup);

  return {
    root,
    floorY,
    tableTopY,
    tableCenter,
    safeGroup,
    safeDoorPivot,
    safeDial,
    safeMeteor,
    microscopeGroup,
    heroRocks: {},
    dust,
    lampLight,
    warmFill,
    pendantLight,
    microGroup,
    teaSteamOrigin: new THREE.Vector3(teaTrayX + 0.14, tableTopY + 0.1, teaTrayZ + 0.06),
  };
}

/** Update floating dust motes in the room's warm light shafts (deterministic). */
export function updateSiheyuanDust(set: SiheyuanSet, t: number, intensity = 1): void {
  set.dust.begin();
  for (let i = 0; i < 110; i++) {
    const sx = (hash01(i, 1) - 0.5) * 10;
    const sz = -22 - hash01(i, 2) * 10;
    const speed = 0.06 + hash01(i, 3) * 0.08;
    const sy = 1.2 + ((hash01(i, 4) * 3.2 + t * speed) % 3.2);
    const x = sx + Math.sin(t * 0.3 + i) * 0.18;
    const z = sz + Math.cos(t * 0.25 + i * 2) * 0.18;
    const a = (0.12 + 0.12 * Math.sin(t * 0.8 + i)) * intensity;
    const s = 0.012 + hash01(i, 5) * 0.012;
    set.dust.push(x, sy, z, s, s, s, 1.0, 0.82, 0.5, Math.max(0, a));
  }
  set.dust.end();
}

function lerpRgb(a: number, b: number, t: number): number {
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
  const r = Math.round(ar + (br - ar) * t), g = Math.round(ag + (bg - ag) * t), bl = Math.round(ab + (bb - ab) * t);
  return (r << 16) | (g << 8) | bl;
}

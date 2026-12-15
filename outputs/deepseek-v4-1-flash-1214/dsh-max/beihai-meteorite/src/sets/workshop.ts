import * as THREE from "three";
import {
  addBox,
  addDirLight,
  addPointLight,
  mat,
  matBasic,
  matEmissive,
  makeCanvasTexture,
  FONT_SANS,
  FONT_MONO,
  mulberry32,
  VoxelParticles,
  particleMaterial,
  seg,
  clamp01,
  easeInOut,
} from "../lib/util";
import { metalPanelTexture, tileTexture, brickTexture } from "../lib/textures";
import { rodGeometry } from "../lib/voxel";
import { createFigure, type Figure } from "@agentbench/voxel-kit";
import { zhangWorkSkins } from "../lib/skins";

/** 太空军研究所 · 模型车间：深夜、数控机床与三十六根陨石圆柱。 */
export class WorkshopSet {
  readonly group = new THREE.Group();
  readonly rods: THREE.Mesh[] = [];
  readonly specialTool = new THREE.Group();
  readonly zhang: Figure;
  readonly trayGroup = new THREE.Group();
  private spindle = new THREE.Group();
  private finishedRod = new THREE.Group();
  private roughRod = new THREE.Group();
  private carriage = new THREE.Group();
  private dust: VoxelParticles;
  private washLight: THREE.PointLight;
  private spindleLight: THREE.PointLight;
  private keyLight: THREE.PointLight;
  private fluoroMat: THREE.MeshStandardMaterial;
  private uiMat: THREE.MeshBasicMaterial;
  private running = 0;

  constructor() {
    const g = this.group;
    g.name = "set:workshop";

    /* ————— room ————— */
    const floorTex = tileTexture("#2e3944", "#161d25", 17, [8, 6], 4, 64);
    addBox(g, mat(0xffffff, { map: floorTex, roughness: 0.46, metalness: 0.28 }), [12.4, 0.22, 9.8], [0, -0.11, 0], { receive: true });
    // painted walkway lines
    addBox(g, mat(0xb08a3c, { roughness: 0.7 }), [0.08, 0.016, 6.2], [-3.25, 0.01, 0.2]);
    addBox(g, mat(0xb08a3c, { roughness: 0.7 }), [0.08, 0.016, 6.2], [3.7, 0.01, 0.2]);

    const wallTex = metalPanelTexture("#3d4b58", "#1d2630", "#667c8d", 21, [4, 2], 2);
    const wallMat = mat(0xffffff, { map: wallTex, roughness: 0.72, metalness: 0.2 });
    addBox(g, wallMat, [12.4, 3.8, 0.25], [0, 1.9, -4.86], { receive: true });
    addBox(g, wallMat, [0.25, 3.8, 9.8], [-6.1, 1.9, 0], { receive: true });
    addBox(g, wallMat, [0.25, 3.8, 9.8], [6.1, 1.9, 0], { receive: true });
    addBox(g, mat(0x131a22, { roughness: 0.9 }), [12.4, 0.22, 9.8], [0, 3.76, 0], { receive: true });
    // lower wall band
    addBox(g, mat(0x24313d, { roughness: 0.78 }), [12.4, 0.95, 0.08], [0, 0.475, -4.72]);
    // ceiling beams & pipes
    for (const z of [-3.6, -1.6, 0.4, 2.4, 4.2]) addBox(g, mat(0x18212b, { roughness: 0.7, metalness: 0.25 }), [12.4, 0.22, 0.2], [0, 3.62, z]);
    for (const x of [-4.9, -2.1, 0.9, 3.9]) addBox(g, mat(0x18212b, { roughness: 0.7, metalness: 0.25 }), [0.2, 0.2, 9.8], [x, 3.6, 0]);
    addBox(g, mat(0x6d4a37, { roughness: 0.5, metalness: 0.3 }), [12.4, 0.11, 0.11], [0, 3.42, -4.55]);
    addBox(g, mat(0x395b73, { roughness: 0.5, metalness: 0.3 }), [12.4, 0.08, 0.08], [0, 3.3, -4.55]);

    /* ————— night window with distant city & space elevator thread ————— */
    const cityTex = makeCanvasTexture(512, 256, (ctx, w, h) => {
      const rng = mulberry32(551);
      ctx.fillStyle = "#040a15";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = `rgba(${190 + Math.floor(rng() * 50)},${210 + Math.floor(rng() * 35)},255,${0.25 + rng() * 0.55})`;
        ctx.fillRect(Math.floor(rng() * w), Math.floor(rng() * h * 0.56), rng() < 0.12 ? 2 : 1, rng() < 0.12 ? 2 : 1);
      }
      // horizon glow
      const grad = ctx.createLinearGradient(0, h * 0.48, 0, h);
      grad.addColorStop(0, "rgba(24,48,84,0)");
      grad.addColorStop(0.55, "rgba(26,48,78,0.85)");
      grad.addColorStop(1, "rgba(42,38,48,0.95)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, h * 0.42, w, h * 0.58);
      // blocky skyline
      for (let i = 0; i < 34; i++) {
        const bw = 8 + Math.floor(rng() * 22);
        const bh = 18 + Math.floor(rng() * 84);
        const bx = i * 16 - 6;
        const by = h - 34 - bh;
        ctx.fillStyle = rng() < 0.5 ? "#0a111c" : "#0c1421";
        ctx.fillRect(bx, by, bw, bh + 34);
        for (let k = 0; k < 14; k++) {
          if (rng() < 0.45) {
            ctx.fillStyle = rng() < 0.6 ? "rgba(255,197,120,0.75)" : "rgba(138,215,236,0.66)";
            ctx.fillRect(bx + 2 + Math.floor(rng() * (bw - 5)), by + 3 + Math.floor(rng() * (bh - 6)), 2, 2);
          }
        }
      }
      // the space elevator climbing into the sky
      ctx.fillStyle = "rgba(166,224,236,0.75)";
      ctx.fillRect(392, 14, 2, h - 60);
      ctx.fillStyle = "rgba(255,202,128,0.95)";
      ctx.fillRect(390, 76, 6, 8);
      ctx.fillRect(390, 128, 6, 8);
      // soft glass streaks
      ctx.fillStyle = "rgba(160,205,225,0.05)";
      ctx.fillRect(70, 0, 20, h);
      ctx.fillRect(420, 0, 12, h);
    });
    addBox(g, mat(0x18222c, { roughness: 0.5, metalness: 0.4 }), [4.0, 2.1, 0.14], [-3.35, 2.42, -4.76]);
    const windowMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 1.82), new THREE.MeshBasicMaterial({ map: cityTex }));
    windowMesh.position.set(-3.35, 2.42, -4.67);
    g.add(windowMesh);
    for (const x of [-5.25, -4.3, -3.35, -2.4, -1.45]) addBox(g, mat(0x111922, { roughness: 0.6, metalness: 0.35 }), [0.08, 1.9, 0.1], [x, 2.42, -4.63]);
    addBox(g, mat(0x111922, { roughness: 0.6, metalness: 0.35 }), [3.8, 0.08, 0.1], [-3.35, 2.42, -4.63]);
    addBox(g, mat(0x8a9ba8, { roughness: 0.5, metalness: 0.4 }), [4.0, 0.08, 0.22], [-3.35, 1.36, -4.6]);

    /* ————— model shelves along the left wall ————— */
    const wood = mat(0x4a3728, { roughness: 0.8 });
    const steel = mat(0x5e6c78, { roughness: 0.55, metalness: 0.4 });
    addBox(g, mat(0x2c3944, { roughness: 0.8 }), [0.85, 2.75, 4.9], [-5.6, 1.375, -1.2], { cast: true });
    for (const y of [0.42, 1.09, 1.76, 2.43]) addBox(g, wood, [0.95, 0.07, 4.95], [-5.52, y, -1.2]);
    // helper to build a little spaceship model
    const modelShip = (x: number, y: number, z: number, seed: number, accent: number): THREE.Group => {
      const m = new THREE.Group();
      m.position.set(x, y, z);
      m.rotation.y = Math.PI / 2 + (mulberry32(seed)() - 0.5) * 0.4;
      const body = mat(0xdfe6e8, { roughness: 0.55 });
      const dark = mat(0x28323b, { roughness: 0.5, metalness: 0.3 });
      const acc = mat(accent, { roughness: 0.5, metalness: 0.2 });
      addBox(m, body, [0.18, 0.16, 0.66], [0, 0.28, 0]);
      addBox(m, body, [0.1, 0.1, 0.3], [0, 0.28, 0.42]);
      addBox(m, dark, [0.22, 0.2, 0.2], [0, 0.28, -0.38]);
      addBox(m, acc, [0.56, 0.035, 0.26], [0, 0.28, -0.16]);
      addBox(m, acc, [0.035, 0.42, 0.24], [0, 0.28, -0.14]);
      addBox(m, matEmissive(0x8fe4ef, 1.8), [0.08, 0.05, 0.04], [0, 0.35, 0.42]);
      addBox(m, dark, [0.035, 0.22, 0.035], [-0.12, 0.13, 0.16]);
      addBox(m, dark, [0.035, 0.22, 0.035], [0.12, 0.13, 0.16]);
      addBox(m, mat(0x303b44, { roughness: 0.6 }), [0.42, 0.025, 0.5], [0, 0.012, 0]);
      return m;
    };
    g.add(modelShip(-5.35, 1.13, -2.8, 1, 0xc65a3d));
    g.add(modelShip(-5.35, 1.13, -1.35, 2, 0x3e7fa8));
    g.add(modelShip(-5.35, 1.8, -2.35, 3, 0xd0a04a));
    g.add(modelShip(-5.35, 1.8, -0.55, 4, 0x4c988c));
    g.add(modelShip(-5.35, 2.47, -2.8, 5, 0x3e7fa8));
    g.add(modelShip(-5.35, 0.46, -1.95, 6, 0x9a5a3f));
    // parts bins on the top & bottom shelf
    for (let i = 0; i < 8; i++) {
      const r = mulberry32(700 + i);
      addBox(g, mat([0x455568, 0x5e4a3c, 0x3f5660, 0x6a5a40][i % 4], { roughness: 0.8 }), [0.56, 0.26 + r() * 0.1, 0.44], [-5.42, 2.6 + 0.14, -3.1 + i * 0.52]);
    }

    /* ————— right wall: lockers, parts & a workbench ————— */
    const locker = mat(0x37495b, { roughness: 0.6, metalness: 0.25 });
    addBox(g, locker, [0.7, 2.35, 3.6], [5.7, 1.175, -2.35], { cast: true });
    for (let i = 0; i < 4; i++) {
      addBox(g, mat(0x41566a, { roughness: 0.55, metalness: 0.28 }), [0.06, 2.15, 0.8], [5.33, 1.18, -3.8 + i * 0.9]);
      addBox(g, mat(0xa7b4bc, { roughness: 0.4, metalness: 0.5 }), [0.05, 0.16, 0.05], [5.29, 1.25, -3.55 + i * 0.9]);
      for (let k = 0; k < 3; k++) addBox(g, mat(0x17222d, { roughness: 0.7 }), [0.02, 0.04, 0.5], [5.288, 2.05 - k * 0.07, -3.45 + i * 0.9]);
    }
    // pegboard & tools on back wall right
    addBox(g, mat(0x4a3729, { roughness: 0.85 }), [2.2, 1.25, 0.08], [3.25, 2.15, -4.69]);
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 9; c++) addBox(g, mat(0x1d1610, { roughness: 0.9 }), [0.035, 0.035, 0.04], [2.28 + c * 0.24, 1.68 + r * 0.23, -4.64]);
    }
    const toolSpots: Array<[number, number, number, number]> = [
      [2.42, 2.28, 0.08, 0.52],
      [2.72, 2.24, 0.12, 0.42],
      [3.08, 2.26, 0.06, 0.56],
      [3.48, 2.28, 0.14, 0.46],
      [3.88, 2.25, 0.08, 0.5],
      [4.14, 2.3, 0.06, 0.34],
    ];
    for (const [tx, ty, tw, th] of toolSpots) {
      addBox(g, mat(0x9aa7b0, { roughness: 0.4, metalness: 0.6 }), [tw, th, 0.045], [tx, ty, -4.61], { rz: (tx % 0.1) - 0.05 });
      addBox(g, mat(0x303b44, { roughness: 0.6 }), [tw * 0.55, 0.12, 0.06], [tx, ty + th * 0.42, -4.6]);
    }
    // back workbench right
    addBox(g, mat(0x4a3628, { roughness: 0.8 }), [2.8, 0.1, 0.8], [3.5, 0.92, -4.2], { cast: true });
    addBox(g, mat(0x2c3b48, { roughness: 0.75 }), [2.7, 0.85, 0.72], [3.5, 0.44, -4.22]);
    addBox(g, mat(0xcaa766, { roughness: 0.5 }), [0.5, 0.24, 0.34], [2.6, 1.09, -4.15], { ry: 0.2 });
    addBox(g, mat(0x6d4a33, { roughness: 0.8 }), [0.44, 0.3, 0.36], [4.4, 1.12, -4.24], { ry: -0.15 });
    addBox(g, mat(0x8d9ba5, { roughness: 0.4, metalness: 0.5 }), [0.08, 0.42, 0.08], [3.15, 1.18, -4.18]);
    addBox(g, mat(0x27313a, { roughness: 0.5, metalness: 0.4 }), [0.34, 0.16, 0.26], [3.15, 1.42, -4.18]);
    // cart with bins near the machine
    addBox(g, mat(0x354452, { roughness: 0.6, metalness: 0.3 }), [1.3, 0.08, 0.72], [-3.4, 0.74, 1.55]);
    addBox(g, mat(0x354452, { roughness: 0.6, metalness: 0.3 }), [1.3, 0.06, 0.72], [-3.4, 0.34, 1.55]);
    for (const sx of [-0.58, 0.58]) for (const sz of [-0.3, 0.3]) addBox(g, mat(0x232c34, { roughness: 0.6 }), [0.06, 0.7, 0.06], [-3.4 + sx, 0.4, 1.55 + sz]);
    for (let i = 0; i < 3; i++) addBox(g, mat([0x4e6375, 0x66513e, 0x3f5d62][i], { roughness: 0.8 }), [0.36, 0.28, 0.52], [-3.82 + i * 0.42, 0.55, 1.55]);

    /* ————— CNC lathe ————— */
    const machine = new THREE.Group();
    machine.position.set(0, 0, 0);
    g.add(machine);
    const machDark = mat(0x2a3642, { roughness: 0.55, metalness: 0.35 });
    const machMid = mat(0x3a4c5c, { roughness: 0.5, metalness: 0.38 });
    const machLight = mat(0x6d7f8d, { roughness: 0.42, metalness: 0.5 });
    const rail = mat(0x8b99a4, { roughness: 0.3, metalness: 0.7 });
    const black = mat(0x151c23, { roughness: 0.55, metalness: 0.35 });
    const orange = mat(0xc5883d, { roughness: 0.6 });
    // base cabinet
    addBox(machine, machDark, [3.85, 0.86, 1.25], [0, 0.55, -0.95], { cast: true, receive: true });
    addBox(machine, machMid, [3.95, 0.12, 1.38], [0, 1.0, -0.93], { cast: true });
    addBox(machine, black, [3.65, 0.18, 1.08], [0, 0.14, -0.95]);
    for (const x of [-1.55, 1.55]) {
      addBox(machine, machMid, [1.0, 0.72, 0.04], [x, 0.55, -0.31]);
      addBox(machine, mat(0x1c262f, { roughness: 0.7 }), [0.82, 0.56, 0.03], [x, 0.55, -0.285]);
      addBox(machine, mat(0x9aa7b0, { roughness: 0.4, metalness: 0.5 }), [0.34, 0.05, 0.05], [x, 0.72, -0.25]);
      addBox(machine, orange, [0.22, 0.1, 0.02], [x - 0.2, 0.42, -0.265]);
    }
    addBox(machine, mat(0x1d252d, { roughness: 0.7 }), [0.5, 0.7, 0.04], [0, 0.55, -0.31]);
    // warning label
    addBox(machine, matEmissive(0xffb24a, 0.7, { roughness: 0.6 }), [0.32, 0.16, 0.025], [0.95, 0.86, -0.3]);
    // chip guard & back splash
    addBox(machine, machMid, [3.9, 0.75, 0.08], [0, 1.55, -1.6], { cast: true });
    addBox(machine, machDark, [0.1, 1.1, 1.0], [-1.95, 1.47, -1.05]);
    addBox(machine, machDark, [0.1, 0.8, 1.0], [1.95, 1.35, -1.05]);
    // bed & rails
    addBox(machine, machMid, [3.4, 0.12, 1.0], [0, 1.08, -0.9]);
    addBox(machine, rail, [3.3, 0.07, 0.12], [0, 1.17, -0.56]);
    addBox(machine, rail, [3.3, 0.07, 0.12], [0, 1.17, -1.24]);
    // headstock
    addBox(machine, machMid, [0.9, 0.95, 1.05], [-1.36, 1.5, -0.9], { cast: true });
    addBox(machine, machDark, [0.92, 0.16, 1.08], [-1.36, 2.0, -0.9]);
    addBox(machine, matEmissive(0x8ee5ef, 1.5), [0.55, 0.1, 0.04], [-1.4, 1.82, -0.36]);
    addBox(machine, mat(0x21303c, { roughness: 0.5 }), [0.62, 0.42, 0.04], [-1.36, 1.5, -0.36]);
    for (let i = 0; i < 3; i++) addBox(machine, i === 0 ? matEmissive(0x8fe6ee, 1.8) : matEmissive(0xe6b05e, 1.2), [0.09, 0.09, 0.04], [-1.55 + i * 0.19, 1.54, -0.33]);
    // name plate
    addBox(machine, machLight, [0.52, 0.14, 0.03], [-1.36, 1.24, -0.35]);
    // chuck
    const chuck = new THREE.Group();
    chuck.position.set(-0.82, 1.45, -0.8);
    machine.add(chuck);
    addBox(chuck, mat(0x394550, { roughness: 0.4, metalness: 0.6 }), [0.24, 0.5, 0.5], [0, 0, 0]);
    addBox(chuck, rail, [0.18, 0.58, 0.58], [0.12, 0, 0]);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.3;
      const jaw = addBox(chuck, black, [0.24, 0.17, 0.15], [0.16, Math.cos(a) * 0.21, Math.sin(a) * 0.21]);
      jaw.rotation.x = a;
    }
    // spindle (rotating workpiece) starts at chuck face x = -0.62
    const spindleOrigin = new THREE.Vector3(-0.62, 1.45, -0.8);
    this.spindle.position.copy(spindleOrigin);
    machine.add(this.spindle);

    const finGeo = rodGeometry(14, 3, 31);
    const finMesh = new THREE.Mesh(finGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.55 }));
    finMesh.rotation.y = Math.PI / 2;
    this.finishedRod.add(finMesh);
    this.finishedRod.userData.mesh = finMesh;
    this.spindle.add(this.finishedRod);

    const roughGeo = rodGeometry(8, 5, 37);
    const roughMesh = new THREE.Mesh(roughGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.42 }));
    roughMesh.rotation.y = Math.PI / 2;
    this.roughRod.add(roughMesh);
    this.roughRod.userData.mesh = roughMesh;
    this.spindle.add(this.roughRod);

    // cutting tool carriage (rides the far rail, reaching forward to the workpiece)
    machine.add(this.carriage);
    addBox(this.carriage, machDark, [0.54, 0.2, 0.62], [0, 0.0, 0], { cast: true });
    addBox(this.carriage, machMid, [0.3, 0.3, 0.34], [0, 0.18, 0.1]);
    addBox(this.carriage, machDark, [0.24, 0.12, 0.28], [0, 0.33, 0.16]);
    addBox(this.carriage, black, [0.12, 0.12, 0.38], [0, 0.3, 0.36]);
    // cutting insert (glows faintly when cutting)
    const insertMat = matEmissive(0xffd48a, 0.4, { roughness: 0.35, metalness: 0.5 });
    addBox(this.carriage, insertMat, [0.08, 0.08, 0.1], [0, 0.3, 0.6]);
    addBox(this.carriage, mat(0xb08a4e, { roughness: 0.4, metalness: 0.55 }), [0.06, 0.06, 0.06], [0, 0.3, 0.52]);
    this.carriage.position.set(-0.3, 1.16, -1.16);
    this.carriage.userData.insertMat = insertMat;
    // tailstock-like rear support housing
    addBox(machine, machDark, [0.42, 0.52, 0.7], [1.02, 1.34, -1.04]);

    // status light tower on headstock
    addBox(machine, black, [0.06, 0.62, 0.06], [-1.72, 2.38, -1.38]);
    addBox(machine, matEmissive(0x64e6a2, 2.0), [0.14, 0.16, 0.14], [-1.72, 2.74, -1.38]);
    addBox(machine, matEmissive(0xe6b15e, 1.0), [0.14, 0.12, 0.14], [-1.72, 2.58, -1.38]);

    // operator console (right-front of the machine)
    const consoleG = new THREE.Group();
    consoleG.position.set(1.98, 0, 0.28);
    consoleG.rotation.y = 0.42;
    g.add(consoleG);
    addBox(consoleG, machDark, [0.62, 1.22, 0.46], [0, 0.61, 0], { cast: true });
    addBox(consoleG, machMid, [0.72, 0.1, 0.56], [0, 1.26, 0], { cast: true });
    const panel = addBox(consoleG, machLight, [0.68, 0.5, 0.12], [0, 1.44, 0.08], { rx: -0.48 });
    panel.position.set(0, 1.5, 0.06);
    const uiTex = makeCanvasTexture(256, 192, (ctx, w, h) => {
      ctx.fillStyle = "#061015";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#7fe0c8";
      ctx.font = `600 15px ${FONT_MONO}`;
      ctx.fillText("NC-07 / IRON METEORITE", 12, 22);
      ctx.fillStyle = "#d2b16e";
      ctx.fillText("PROGRAM  CUT-36", 12, 44);
      ctx.fillStyle = "#a8e6ed";
      ctx.font = `14px ${FONT_MONO}`;
      ctx.fillText("SPINDLE   2400 RPM", 12, 72);
      ctx.fillText("FEED      0.08 mm/r", 12, 94);
      ctx.fillText("SEGMENT   07 / 36", 12, 116);
      ctx.fillText("COOLANT   OFF", 12, 138);
      ctx.fillStyle = "#24323c";
      ctx.fillRect(12, 152, 232, 10);
      ctx.fillStyle = "#ffbe6e";
      ctx.fillRect(12, 152, 126, 10);
      ctx.fillStyle = "rgba(140,225,235,0.09)";
      for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
    });
    this.uiMat = new THREE.MeshBasicMaterial({ map: uiTex });
    const ui = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.4), this.uiMat);
    ui.position.set(0, 1.51, 0.125);
    ui.rotation.x = -0.48;
    consoleG.add(ui);
    // big physical buttons
    for (let i = 0; i < 5; i++) {
      addBox(consoleG, i === 0 ? matEmissive(0x6fe4a0, 1.8) : i === 1 ? matEmissive(0xe5b15c, 1.4) : mat(0x1d2730, { roughness: 0.5 }), [0.07, 0.035, 0.07], [-0.22 + i * 0.11, 1.325, 0.2]);
    }
    addBox(consoleG, mat(0xc44233, { roughness: 0.5 }), [0.12, 0.05, 0.12], [0.2, 1.33, 0.18]);

    /* ————— tray of 36 finished rods on a small cart at the right-front ————— */
    this.trayGroup.position.set(1.02, 0.94, 1.35);
    g.add(this.trayGroup);
    addBox(this.trayGroup, mat(0x26323c, { roughness: 0.5, metalness: 0.35 }), [0.98, 0.82, 0.72], [0, -0.41, 0], { cast: true });
    addBox(this.trayGroup, mat(0x3f5363, { roughness: 0.5, metalness: 0.3 }), [1.02, 0.05, 0.76], [0, 0.03, 0]);
    addBox(this.trayGroup, mat(0x151c23, { roughness: 0.8 }), [0.86, 0.03, 0.62], [0, 0.065, 0]);
    const rodMats = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.46, metalness: 0.55 });
    const rodGeos = [1, 2, 3, 4, 5, 6].map((s) => rodGeometry(8, 3, s + 40));
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        const rod = new THREE.Mesh(rodGeos[(r * 6 + c) % rodGeos.length], rodMats);
        rod.scale.setScalar(0.022);
        rod.position.set(-0.33 + c * 0.132, 0.112, -0.24 + r * 0.097);
        rod.rotation.y = (r + c) * 0.03;
        rod.visible = false;
        this.trayGroup.add(rod);
        this.rods.push(rod);
      }
    }
    // small metal tin of collected shavings
    addBox(this.trayGroup, mat(0x5e6c78, { roughness: 0.4, metalness: 0.55 }), [0.2, 0.09, 0.16], [0.36, 0.1, 0.24]);
    addBox(this.trayGroup, mat(0x4a3e33, { roughness: 0.9 }), [0.16, 0.03, 0.12], [0.36, 0.155, 0.24]);
    // the special cutting tool, detached and placed on the tray cart at the end
    this.specialTool.position.set(-0.46, 0.15, 0.25);
    this.specialTool.rotation.y = 0.55;
    this.specialTool.scale.setScalar(0.72);
    this.trayGroup.add(this.specialTool);
    addBox(this.specialTool, mat(0x9aa8b2, { roughness: 0.35, metalness: 0.65 }), [0.07, 0.06, 0.26], [0, 0, 0]);
    addBox(this.specialTool, mat(0xd1a75d, { roughness: 0.35, metalness: 0.65 }), [0.11, 0.08, 0.08], [0, 0, -0.14]);
    addBox(this.specialTool, mat(0x2d3842, { roughness: 0.5, metalness: 0.5 }), [0.05, 0.12, 0.14], [0, 0.06, 0.05]);
    this.specialTool.visible = false;

    /* ————— fluorescent fixtures ————— */
    this.fluoroMat = matEmissive(0xcfe4f2, 1.8, { roughness: 0.35 });
    for (const [x, z, len] of [
      [-3.2, -1.8, 3.2],
      [1.6, -1.8, 3.2],
      [-3.2, 1.7, 3.2],
      [2.2, 1.7, 2.6],
    ] as Array<[number, number, number]>) {
      addBox(g, mat(0x26323d, { roughness: 0.6, metalness: 0.3 }), [0.34, 0.12, len + 0.2], [x, 3.55, z]);
      addBox(g, this.fluoroMat, [0.2, 0.045, len], [x, 3.47, z]);
    }
    // emergency exit sign far right
    addBox(g, matEmissive(0x53d59a, 1.6), [0.5, 0.18, 0.04], [5.3, 3.05, -3.6], { ry: -0.2 });

    /* ————— Zhang at the lathe ————— */
    const zs = zhangWorkSkins();
    this.zhang = createFigure({ body: zs.body, clothes: zs.clothes, heightM: 1.86, castShadow: true });
    this.zhang.root.position.set(2.24, 0, 0.64);
    this.zhang.root.rotation.y = -2.25;
    g.add(this.zhang.root);

    /* ————— dust / stone chips ————— */
    this.dust = new VoxelParticles(
      g,
      90,
      particleMaterial(0xffe0b0, { opacity: 0.8, blending: THREE.AdditiveBlending }),
    );
    for (let i = 0; i < 90; i++) {
      const r = mulberry32(9000 + i * 17);
      this.dust.add({
        origin: [-0.52 + r() * 0.86, 1.46 + (r() - 0.5) * 0.08, -0.7 + (r() - 0.5) * 0.14],
        velocity: [(-0.3 + r() * 0.8) * 0.7, 0.18 + r() * 0.55, 0.2 + r() * 0.55],
        accel: [0, -3.2, 0],
        birth: r() * 0.9,
        life: 0.5 + r() * 0.55,
        size: 0.006 + r() * 0.011,
        color: r() < 0.4 ? 0xfff1c9 : r() < 0.75 ? 0xffc16d : 0x9a8c7c,
        loop: true,
        tail: 0.15,
        spin: [r() * 9, r() * 8, r() * 7],
      });
    }

    /* ————— lights ————— */
    this.keyLight = addPointLight(g, 0xcfe4ff, 26, 15, [0.6, 3.1, 1.4], { decay: 2, castShadow: true, shadowSize: 512, bias: -0.003 });
    this.washLight = addPointLight(g, 0xffd2a1, 9, 5.5, [-0.25, 2.05, -0.15], { decay: 2 });
    this.spindleLight = addPointLight(g, 0xffc985, 5, 3.5, [-0.15, 1.5, -0.35], { decay: 2 });
    addPointLight(g, 0x6fa3d8, 10, 8, [-2.9, 2.6, -3.5], { decay: 2 });
    addPointLight(g, 0xffbf88, 9, 7, [3.2, 2.8, -3.4], { decay: 2 });
    addDirLight(g, 0x44658f, 0.75, [-5, 4, 5], [0, 1.2, -1]);
    addPointLight(g, 0xffdcb4, 16, 6, [1.15, 2.15, 2.0], { decay: 2 });
  }

  /** Deterministic progress of the turning operation (0..1) with pauses between the three cuts. */
  private cutProgress(time: number): number {
    if (time <= 152.6) return 0.02;
    if (time < 160.2) return 0.02 + (0.36 - 0.02) * clamp01((time - 154.3) / (160.2 - 154.3));
    if (time < 161.0) return 0.36;
    if (time < 166.8) return 0.36 + (0.69 - 0.36) * clamp01((time - 161.0) / (166.8 - 161.0));
    if (time < 167.44) return 0.69;
    if (time < 172.9) return 0.69 + (0.97 - 0.69) * clamp01((time - 167.44) / (172.9 - 167.44));
    return 0.97;
  }

  private cuttingAt(time: number): number {
    if (time >= 154.8 && time <= 160.2) return 1;
    if (time >= 161.0 && time <= 166.8) return 1;
    if (time >= 167.44 && time <= 172.9) return 1;
    return 0;
  }

  update(time: number): void {
    const prog = this.cutProgress(time);
    const cut = 0.08 + 0.84 * prog; // world-x extent of finished rod from spindle origin
    const total = 0.96;
    const active = this.cuttingAt(time);
    this.running = clamp01(this.running + (active ? 0.08 : -0.03)); // only visual smoothing; deterministic enough when seek forces state?
    const spin = active ? 1 : time > 172.9 ? Math.max(0.08, 1 - seg(time, 172.9, 174.6) * 0.92) : Math.max(0.08, seg(time, 151.8, 153.6));
    this.spindle.rotation.x = time * 17.5 * spin;

    // finished thin rod grows from the chuck; rough thick rod shrinks ahead of the tool
    const finMesh = this.finishedRod.userData.mesh as THREE.Mesh;
    this.finishedRod.position.x = cut / 2;
    finMesh.scale.set(0.043, 0.043, 0.043 * (cut / 0.602));
    const roughMesh = this.roughRod.userData.mesh as THREE.Mesh;
    const roughLen = Math.max(0.02, total - cut);
    this.roughRod.position.x = cut + roughLen / 2;
    roughMesh.scale.set(0.05, 0.05, 0.05 * (roughLen / 0.4));
    this.roughRod.visible = roughLen > 0.03;

    // carriage rides the cut line (spindle origin x=-0.62)
    this.carriage.position.x = -0.62 + cut;
    const insertMat = this.carriage.userData.insertMat as THREE.MeshStandardMaterial;
    insertMat.emissiveIntensity = active ? 2.2 + Math.sin(time * 31) * 0.8 : 0.15;
    this.washLight.intensity = active ? 9 + Math.sin(time * 19.0) * 1.2 : 4;
    this.spindleLight.intensity = active ? 5 + Math.sin(time * 24.0) * 1.2 : 1.2;

    // dust only while cutting
    const dustVisible = active === 1;
    this.dust.mesh.visible = dustVisible;
    if (dustVisible) this.dust.update(time);

    // fluorescent flicker on the far right tube
    const flick = time > 168.2 && time < 176.5 ? (Math.sin(time * 41.0) > 0.55 ? 0.55 : 1.0) * (Math.sin(time * 13.0) > -0.8 ? 1 : 0.4) : 1.0;
    this.fluoroMat.emissiveIntensity = 1.8 * flick;
    this.keyLight.intensity = 26 * (0.95 + 0.05 * flick);
    this.uiMat.color.setScalar(0.9 + 0.1 * Math.sin(time * 7.0));
  }

  setRodCount(n: number): void {
    for (let i = 0; i < this.rods.length; i++) this.rods[i].visible = i < n;
  }

  showSpecialTool(visible: boolean): void {
    this.specialTool.visible = visible;
  }
}

import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { applyPose, idle, lerpPose, walk, type Figure, type Pose } from "@agentbench/voxel-kit";
import type { FilmContext } from "../context";
import {
  addGlow,
  box,
  canvasTexture,
  clamp01,
  displayTexture,
  easeInOut,
  keyframes,
  keyframes3,
  lerp,
  lum,
  mat,
  metal,
  meteoriteMesh,
  plane,
  radialTexture,
  rng,
  smooth,
  stoneTexture,
  texMat,
  woodTexture,
} from "../art";
import { getClothesTexture, makeFigure } from "../characters";
import {
  createMagnifierMesh,
  createPhoneMesh,
  createTeacupMesh,
  createTeapotMesh,
} from "../props";
import { addAmbient, addDirectional, addPoint, addSpot, enterStage, leaveStage, setCamera } from "./util";

const ROOM = { xMin: -6.2, xMax: 6.2, zMin: -5.2, zMax: 5.0, h: 4.0 };

function wallPaperTexture(): THREE.CanvasTexture {
  return canvasTexture(
    64,
    64,
    (c, w, h) => {
      const r = rng(97);
      c.fillStyle = "#6f5c4b";
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 160; i++) {
        c.fillStyle = r() > 0.5 ? "rgba(255,235,205,0.05)" : "rgba(20,12,8,0.08)";
        c.fillRect(Math.floor(r() * w), Math.floor(r() * h), 1 + Math.floor(r() * 3), 1 + Math.floor(r() * 2));
      }
      // faded damask-like diamonds
      c.strokeStyle = "rgba(50,36,26,0.18)";
      c.lineWidth = 1;
      for (let y = 0; y < h; y += 32) {
        for (let x = 0; x < w; x += 32) {
          c.beginPath();
          c.moveTo(x + 16, y + 4);
          c.lineTo(x + 28, y + 16);
          c.lineTo(x + 16, y + 28);
          c.lineTo(x + 4, y + 16);
          c.closePath();
          c.stroke();
        }
      }
    },
    { nearest: true, repeat: [1, 1] },
  );
}

interface CabinetOptions {
  width: number;
  height: number;
  depth: number;
  cols: number;
  rows: number;
  position: [number, number, number];
  rotY: number;
  seed: number;
  hero?: number[];
}

export function createCollectorWorld(ctx: FilmContext): Shot<FilmContext>[] {
  const group = new THREE.Group();
  group.name = "world:collector";
  group.visible = false;
  ctx.scene.add(group);

  /* ---------------- shell ---------------- */
  const paperTex = wallPaperTexture();
  const woodDark = woodTexture("#3a2617", "#27180e", "#553a24");
  const woodMid = woodTexture("#5e3d24", "#412815", "#7a5333");
  const woodLight = woodTexture("#7c5735", "#5c3d24", "#9b7248");
  const floorTex = woodTexture("#4a2f1d", "#2f1c10", "#68452c");

  const plasterMat = texMat(paperTex, [7, 2.2], { roughness: 0.96 });
  const floorMat = texMat(floorTex, [7, 6], { roughness: 0.7, metalness: 0.04 });
  const ceilingMat = mat(0x21160f, { roughness: 0.95 });

  const floor = plane(group, 12.8, 10.6, 0, 0, -0.1, floorMat, { rx: -Math.PI / 2 });
  floor.receiveShadow = true;
  box(group, 12.8, 0.16, 10.8, 0, 4.02, -0.1, ceilingMat);

  // walls
  const wallH = ROOM.h;
  box(group, 0.24, wallH, 10.8, -6.3, wallH / 2, -0.1, plasterMat, { receive: true });
  box(group, 0.24, wallH, 10.8, 6.3, wallH / 2, -0.1, plasterMat, { receive: true });
  box(group, 12.8, wallH, 0.24, 0, wallH / 2, -5.3, plasterMat, { receive: true });
  // front wall with a doorway slot (camera enters through it in the opening shot)
  box(group, 5.0, wallH, 0.24, -3.7, wallH / 2, 5.0, plasterMat, { receive: true });
  box(group, 5.0, wallH, 0.24, 3.7, wallH / 2, 5.0, plasterMat, { receive: true });
  box(group, 2.6, 1.35, 0.24, 0, 3.325, 5.0, plasterMat, { receive: true });
  // door frame
  const frameMat = mat(0x281a10, { roughness: 0.82 });
  box(group, 0.16, 2.7, 0.32, -1.25, 1.35, 4.98, frameMat);
  box(group, 0.16, 2.7, 0.32, 1.25, 1.35, 4.98, frameMat);
  box(group, 2.66, 0.16, 0.32, 0, 2.66, 4.98, frameMat);

  // wainscot panelling
  const wainMat = texMat(woodDark, [8, 0.8], { roughness: 0.78 });
  box(group, 0.12, 1.15, 10.4, -6.16, 0.575, -0.1, wainMat, { receive: true });
  box(group, 0.12, 1.15, 10.4, 6.16, 0.575, -0.1, wainMat, { receive: true });
  box(group, 12.4, 1.15, 0.12, 0, 0.575, -5.16, wainMat, { receive: true });
  // chair rail
  box(group, 0.18, 0.1, 10.5, -6.12, 1.18, -0.1, mat(0x3d2919, { roughness: 0.7 }));
  box(group, 0.18, 0.1, 10.5, 6.12, 1.18, -0.1, mat(0x3d2919, { roughness: 0.7 }));
  box(group, 12.6, 0.1, 0.18, 0, 1.18, -5.12, mat(0x3d2919, { roughness: 0.7 }));

  // ceiling beams
  for (let i = 0; i < 5; i++) {
    box(group, 0.24, 0.28, 10.7, -5.2 + i * 2.6, 3.82, -0.1, mat(0x2c1c11, { roughness: 0.92 }));
  }
  // a broad cream runner rug
  box(group, 4.2, 0.035, 3.0, 0.3, 0.018, -0.9, mat(0x5b2f25, { roughness: 0.96 }), { receive: true });
  box(group, 3.7, 0.038, 2.5, 0.3, 0.02, -0.9, mat(0x6f3d2d, { roughness: 0.96 }), { receive: true });
  box(group, 3.3, 0.04, 2.1, 0.3, 0.022, -0.9, mat(0x263233, { roughness: 0.96 }), { receive: true });
  box(group, 2.8, 0.042, 1.6, 0.3, 0.024, -0.9, mat(0x6a4632, { roughness: 0.96 }), { receive: true });

  /* ---------------- cabinets ---------------- */
  const frameWoodMat = texMat(woodDark, [1.5, 1.5], { roughness: 0.74 });
  const shelfGlowMat = lum(0xffc681, 1.75, 0x6f5840);
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xa8d0db,
    transparent: true,
    opacity: 0.075,
    roughness: 0.1,
    metalness: 0.25,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const mullionMat = mat(0x2d1d12, { roughness: 0.8 });

  function buildCabinet(opts: CabinetOptions): THREE.Group {
    const { width: W, height: H, depth: D, cols, rows, position, rotY, seed } = opts;
    const g = new THREE.Group();
    g.position.set(...position);
    g.rotation.y = rotY;
    group.add(g);
    const rr = rng(seed);
    const frameT = 0.1;
    // outer carcass
    box(g, W + 0.2, frameT, D + 0.04, 0, H / 2 + frameT / 2, 0, frameWoodMat, { cast: false });
    box(g, W + 0.2, frameT, D + 0.04, 0, -H / 2 - frameT / 2, 0, frameWoodMat, { cast: false });
    box(g, frameT, H + 0.1, D + 0.02, -W / 2 - frameT / 2, 0, 0, frameWoodMat);
    box(g, frameT, H + 0.1, D + 0.02, W / 2 + frameT / 2, 0, 0, frameWoodMat);
    // back panel
    box(g, W, H, 0.04, 0, 0, -D / 2 + 0.02, mat(0x1c130d, { roughness: 0.95 }));
    // top cornice
    box(g, W + 0.36, 0.12, D + 0.16, 0, H / 2 + 0.16, 0.02, mat(0x2b1b11, { roughness: 0.8 }));
    // cell dividers
    const cw = W / cols;
    const ch = H / rows;
    for (let c = 1; c < cols; c++) {
      box(g, 0.055, H, D - 0.08, -W / 2 + c * cw, 0, 0, frameWoodMat);
    }
    for (let r = 1; r < rows; r++) {
      box(g, W, 0.06, D - 0.06, 0, -H / 2 + r * ch, 0, frameWoodMat);
    }
    // contents
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = -W / 2 + (c + 0.5) * cw;
        const bottom = -H / 2 + r * ch;
        const top = bottom + ch;
        // professional little strip light under each shelf
        box(g, cw * 0.62, 0.035, 0.05, cx, top - 0.075, D / 2 - 0.13, shelfGlowMat);
        addGlow(g, cx, top - 0.14, D / 2 - 0.12, 0xffd29a, 0.42, 0.32, { depthTest: true, sy: 0.65 });
        // one or two stones per cubby
        const count = rr() > 0.72 ? 2 : 1;
        for (let k = 0; k < count; k++) {
          const variant = Math.floor(rr() * 6);
          const scale = count === 2 ? 0.26 + rr() * 0.16 : 0.36 + rr() * 0.3;
          const stone = meteoriteMesh(variant, scale, {
            rough: variant % 2 === 0 ? 0.56 : 0.84,
            metal: variant % 2 === 0 ? 0.42 : 0.12,
            color: variant === 5 ? 0xffffff : variant % 2 === 0 ? 0xe9e4dc : 0xf0ebe4,
          });
          const sx = cx + (count === 2 ? (k === 0 ? -cw * 0.2 : cw * 0.2) : (rr() - 0.5) * cw * 0.25);
          stone.position.set(sx, bottom + 0.055 + 0.352 * scale * 0.66, rr() * 0.1 - 0.02);
          stone.rotation.set(rr() * 3, rr() * 3, rr() * 3);
          g.add(stone);
          // tiny label plaque
          if (count === 1) {
            box(g, 0.18, 0.035, 0.025, cx, bottom + 0.045, D / 2 - 0.09, mat(0xb9a37a, { roughness: 0.7 }));
          }
        }
      }
    }
    // glass front and mullions
    const glass = plane(g, W, H, 0, 0, D / 2 + 0.01, glassMat);
    glass.renderOrder = 3;
    for (let c = 1; c < cols; c++) {
      box(g, 0.028, H, 0.03, -W / 2 + c * cw, 0, D / 2 + 0.035, mullionMat);
    }
    for (let r = 1; r < rows; r++) {
      box(g, W, 0.028, 0.03, 0, -H / 2 + r * ch, D / 2 + 0.035, mullionMat);
    }
    // little brass lock knobs on some doors
    for (let c = 0; c < cols; c++) {
      box(g, 0.04, 0.1, 0.04, -W / 2 + (c + 0.5) * cw + cw * 0.36, -0.06, D / 2 + 0.06, metal(0xb5914f, { roughness: 0.35 }));
    }
    return g;
  }

  // left wall, right wall and the long cabinet behind the curator
  buildCabinet({ width: 4.2, height: 2.72, depth: 0.58, cols: 4, rows: 4, position: [-5.86, 1.78, -1.3], rotY: Math.PI / 2, seed: 101 });
  buildCabinet({ width: 4.2, height: 2.72, depth: 0.58, cols: 4, rows: 4, position: [5.86, 1.78, -0.8], rotY: -Math.PI / 2, seed: 207 });
  buildCabinet({ width: 5.5, height: 2.8, depth: 0.56, cols: 5, rows: 4, position: [0.45, 1.95, -4.86], rotY: 0, seed: 311 });
  // a small cabinet on the right-front wall
  buildCabinet({ width: 2.1, height: 2.72, depth: 0.58, cols: 2, rows: 4, position: [5.86, 1.78, 3.1], rotY: -Math.PI / 2, seed: 409 });

  /* ---------------- framed memories on the walls ---------------- */
  const certTex = displayTexture(
    420,
    280,
    [
      { text: "中国人民解放军总参谋部测绘局", x: 210, y: 56, size: 26, color: "#3b2a18", align: "center", font: "cn", weight: 700 },
      { text: "南极科学考察 · 陨石搜寻", x: 210, y: 108, size: 30, color: "#6b2d20", align: "center", font: "cn", weight: 600 },
      { text: "一九八八年 — 一九九八年", x: 210, y: 160, size: 22, color: "#443423", align: "center", font: "cn", weight: 500 },
      { text: "纪念 · 冰雪大陆", x: 210, y: 212, size: 20, color: "#5f4a33", align: "center", font: "cn", weight: 500 },
    ],
    { bg: "#d8c8a8", border: "#6c5639" },
  );
  const cert = plane(group, 1.45, 0.95, 2.0, 2.62, -5.16, new THREE.MeshBasicMaterial({ map: certTex, toneMapped: false, color: 0xc8b79c }));
  void cert;
  box(group, 1.58, 0.08, 0.07, 2.0, 3.12, -5.14, mat(0x2c1b10, { roughness: 0.8 }));
  box(group, 1.58, 0.08, 0.07, 2.0, 2.12, -5.14, mat(0x2c1b10, { roughness: 0.8 }));
  box(group, 0.08, 1.0, 0.07, 1.25, 2.62, -5.14, mat(0x2c1b10, { roughness: 0.8 }));
  box(group, 0.08, 1.0, 0.07, 2.75, 2.62, -5.14, mat(0x2c1b10, { roughness: 0.8 }));

  // a framed group photo of the Antarctic survey team
  const photoTex = canvasTexture(256, 180, (c, w, h) => {
    c.fillStyle = "#b9ad97";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#d5d9d8";
    c.fillRect(0, 0, w, h * 0.55);
    c.fillStyle = "#8fa1a8";
    c.fillRect(0, h * 0.55, w, h * 0.45);
    c.fillStyle = "#4a4037";
    const r = rng(9);
    for (let i = 0; i < 7; i++) {
      const x = 28 + i * 32;
      c.fillRect(x, 88 + (r() - 0.5) * 4, 14, 26);
      c.fillStyle = i === 2 ? "#c46a2e" : "#2f3a44";
      c.fillRect(x + 1, 92, 12, 18);
      c.fillStyle = "#4a4037";
    }
    c.fillStyle = "rgba(30,20,10,0.35)";
    c.fillRect(0, 0, w, h);
  });
  plane(group, 0.9, 0.64, -6.14, 2.65, 3.05, new THREE.MeshBasicMaterial({ map: photoTex, toneMapped: false, color: 0xb9a88e }), { ry: Math.PI / 2 });
  box(group, 0.07, 0.78, 1.04, -6.13, 2.65, 3.05, mat(0x2c1b10, { roughness: 0.8 }));

  /* ---------------- the workbench ---------------- */
  const tableTopMat = texMat(woodMid, [2.4, 0.9], { roughness: 0.66, metalness: 0.03 });
  const tableLegMat = mat(0x2f1e12, { roughness: 0.82 });
  box(group, 3.2, 0.09, 1.22, 0.3, 0.94, -1.0, tableTopMat, { cast: true, receive: true });
  box(group, 3.0, 0.06, 1.04, 0.3, 0.875, -1.0, mat(0x3a2617, { roughness: 0.86 }));
  for (const [lx, lz] of [
    [-1.18, -1.5],
    [1.78, -1.5],
    [-1.18, -0.52],
    [1.78, -0.52],
  ] as Array<[number, number]>) {
    box(group, 0.12, 0.86, 0.12, lx, 0.43, lz, tableLegMat, { cast: true, receive: true });
  }
  // green baize mat
  box(group, 1.9, 0.022, 0.62, 0.15, 0.997, -0.98, mat(0x294035, { roughness: 0.96 }), { receive: true });
  // microscope
  const scopeGroup = new THREE.Group();
  scopeGroup.position.set(-0.55, 1.005, -1.2);
  scopeGroup.rotation.y = 0.35;
  group.add(scopeGroup);
  const ironDark = metal(0x242a30, { roughness: 0.45 });
  box(scopeGroup, 0.34, 0.055, 0.3, 0, 0.03, 0, ironDark);
  box(scopeGroup, 0.085, 0.5, 0.085, 0, 0.3, -0.11, ironDark);
  box(scopeGroup, 0.16, 0.035, 0.22, 0, 0.22, 0.02, metal(0x515960, { roughness: 0.4 }));
  box(scopeGroup, 0.11, 0.44, 0.11, 0, 0.48, -0.015, metal(0x9c7a3d, { roughness: 0.32 }), { rx: -0.5 });
  box(scopeGroup, 0.075, 0.1, 0.075, 0, 0.73, 0.095, ironDark, { rx: -0.5 });
  box(scopeGroup, 0.09, 0.09, 0.09, 0, 0.42, 0.05, metal(0x3c444b, { roughness: 0.35 }));
  // a tiny stone on the scope stage
  const stageStone = meteoriteMesh(2, 0.24, { rough: 0.6, metal: 0.35 });
  stageStone.position.set(0, 0.26, 0.06);
  scopeGroup.add(stageStone);

  // articulated desk lamp
  const lampGroup = new THREE.Group();
  lampGroup.position.set(1.38, 1.0, -1.3);
  lampGroup.rotation.y = -0.75;
  group.add(lampGroup);
  box(lampGroup, 0.24, 0.045, 0.22, 0, 0.025, 0, mat(0x1c2024, { roughness: 0.5, metalness: 0.4 }));
  box(lampGroup, 0.045, 0.52, 0.045, 0, 0.28, -0.05, mat(0x5c4b32, { roughness: 0.4, metalness: 0.5 }), { rx: 0.15 });
  box(lampGroup, 0.16, 0.2, 0.16, 0, 0.55, 0.17, mat(0x2d3a36, { roughness: 0.48, metalness: 0.4 }), { rx: -0.45 });
  const bulbPlane = plane(lampGroup, 0.13, 0.11, 0, 0.49, 0.22, lum(0xffd08a, 2.4, 0x8a6b42), { rx: Math.PI / 2 - 0.45 });
  void bulbPlane;
  const lampGlow = addGlow(lampGroup, 0, 0.47, 0.25, 0xffc078, 0.62, 0.42);
  const lampLight = addPoint(group, 0xffb56a, 13, [1.12, 1.42, -1.1], 5.2, 2);

  // trays, stones and tools on the desk
  box(group, 0.56, 0.035, 0.4, -0.78, 1.02, -0.82, mat(0x16181a, { roughness: 0.75 }));
  for (let i = 0; i < 4; i++) {
    const s = meteoriteMesh((i + 1) % 6, 0.25 + i * 0.03, { rough: 0.8, metal: i % 2 === 0 ? 0.2 : 0.05 });
    s.position.set(-0.93 + (i % 2) * 0.26, 1.075, -0.9 + Math.floor(i / 2) * 0.16);
    s.rotation.set(i * 1.1, i * 0.7, i * 0.3);
    group.add(s);
  }
  // tweezers / scraper / notebook
  box(group, 0.03, 0.015, 0.34, 0.62, 1.02, -0.85, metal(0x8f979d, { roughness: 0.35 }), { ry: 0.4 });
  box(group, 0.28, 0.035, 0.2, 0.95, 1.02, -0.72, mat(0x59412c, { roughness: 0.85 }), { ry: -0.2 });
  box(group, 0.2, 0.012, 0.14, 0.95, 1.043, -0.72, mat(0xd6c8a8, { roughness: 0.9 }), { ry: -0.2 });

  /* ---------------- static props on the table ---------------- */
  const tableTeapot = createTeapotMesh();
  tableTeapot.position.set(1.08, 1.15, -0.72);
  tableTeapot.rotation.y = -0.5;
  const PROP = 1.8 / 32;
  tableTeapot.scale.setScalar(1.18 * PROP);
  group.add(tableTeapot);
  const tableCup = createTeacupMesh();
  tableCup.position.set(0.72, 1.1, -0.66);
  tableCup.rotation.y = 0.3;
  tableCup.scale.setScalar(1.25 * PROP);
  group.add(tableCup);
  const tableMagnifier = createMagnifierMesh();
  tableMagnifier.position.set(-0.1, 1.04, -0.86);
  tableMagnifier.rotation.set(-Math.PI / 2, 0, 0);
  tableMagnifier.scale.setScalar(1.1 * PROP);
  group.add(tableMagnifier);

  // steam wisps (parented to the teapot in hand)
  const steamTex = radialTexture("rgba(255,247,232,0.7)", "rgba(255,247,232,0.05)", 64);
  const steamSprites: THREE.Sprite[] = [];

  /* ---------------- hero meteorites on a plinth ---------------- */
  const plinth = new THREE.Group();
  plinth.position.set(-0.1, 0, -2.08);
  group.add(plinth);
  box(plinth, 0.78, 1.02, 0.62, 0, 0.51, 0, mat(0x24170f, { roughness: 0.76 }));
  box(plinth, 0.94, 0.08, 0.76, 0, 1.04, 0, texMat(woodDark, [1, 0.3], { roughness: 0.65 }));
  box(plinth, 0.68, 0.25, 0.01, 0, 0.56, 0.325, mat(0x3d2a1a, { roughness: 0.8 }));
  const plinthLabel = plane(
    plinth,
    0.58,
    0.17,
    0,
    0.56,
    0.331,
    new THREE.MeshBasicMaterial({
      map: displayTexture(
        256,
        76,
        [
          { text: "铁陨石 · 三块", x: 128, y: 28, size: 27, color: "#e0bd7e", align: "center", font: "cn", weight: 600, spacing: 2 },
          { text: "Ni–Fe  ·  3.6 kg each", x: 128, y: 57, size: 16, color: "#a58a66", align: "center", font: "mono", weight: 400 },
        ],
        { bg: "#1b110b" },
      ),
      toneMapped: false,
    }),
  );
  void plinthLabel;
  const heroGroup = new THREE.Group();
  heroGroup.position.set(-0.1, 1.06, -2.08);
  group.add(heroGroup);
  const heroMats: THREE.MeshStandardMaterial[] = [];
  const heroSpecs: Array<[number, number, number]> = [
    [-0.27, 0.13, 0.02],
    [0.0, 0.15, 0.05],
    [0.28, 0.125, -0.01],
  ];
  heroSpecs.forEach(([x, y, z], i) => {
    const m = meteoriteMesh(i === 1 ? 0 : 2, i === 1 ? 0.44 : 0.4, { rough: 0.42, metal: 0.55, color: 0xffffff });
    m.position.set(x, y, z);
    m.rotation.set(i * 0.7 + 0.2, i * 1.3, i * 0.5);
    const mm = m.material as THREE.MeshStandardMaterial;
    mm.emissive = new THREE.Color(0x241a12);
    mm.emissiveIntensity = 0.5;
    heroMats.push(mm);
    heroGroup.add(m);
  });
  const plinthGlow = addGlow(group, -0.1, 1.28, -2.02, 0xffcf95, 1.1, 0.22, { depthTest: true, sy: 0.55 });

  /* ---------------- dust motes ---------------- */
  const dustGeo = new THREE.BufferGeometry();
  const dr = rng(55);
  const dustCount = 180;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (dr() - 0.5) * 10.5;
    dustPos[i * 3 + 1] = 0.5 + dr() * 3.0;
    dustPos[i * 3 + 2] = -4.6 + dr() * 8.8;
  }
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      color: 0xffd6a2,
      size: 0.032,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      map: radialTexture("rgba(255,255,255,0.8)", "rgba(255,255,255,0.02)", 64),
    }),
  );
  group.add(dust);

  /* ---------------- lights ---------------- */
  const ambient = addAmbient(group, 0x77675b, 0.92);
  addDirectional(group, 0x7c90b8, 0.42, [-3, 5, 7], [0, 1.2, -1.5]);
  const closeFill = addPoint(group, 0x8ea8d8, 10, [2.9, 2.15, 1.7], 9, 2);
  const keySpot = addSpot(group, 0xffc084, 165, [1.0, 3.55, -0.3], [0.45, 1.1, -1.7], 0.72, 0.75, 11, true);
  keySpot.castShadow = true;
  // wall-wash for the cabinets
  addPoint(group, 0xffd2a0, 15, [-4.1, 2.45, -1.2], 7.5, 2);
  addPoint(group, 0xffd2a0, 13, [4.2, 2.45, -0.9], 7.5, 2);
  addPoint(group, 0xffc890, 12, [0.4, 2.6, -3.6], 6.5, 2);
  addPoint(group, 0x6a86b8, 10, [0, 2.2, 5.8], 9, 2);
  const plinthSpot = addSpot(group, 0xffe4b8, 95, [0.25, 3.3, 0.1], [-0.1, 1.2, -2.05], 0.3, 0.65, 8, false);

  /* ---------------- figures and hand props ---------------- */
  const collector = makeFigure("collector", getClothesTexture("collectorClothes"), { heightM: 1.74, castShadow: true });
  group.add(collector.root);
  const zhang = makeFigure("zhang", getClothesTexture("zhangOvercoat"), { heightM: 1.82, castShadow: true });
  group.add(zhang.root);

  const handMagnifier = createMagnifierMesh();
  handMagnifier.position.set(0.0, 0.16, 0.13);
  handMagnifier.rotation.set(0.5, 0, 0.22);
  handMagnifier.scale.setScalar(1.1);
  collector.anchors.handR.add(handMagnifier);

  const handTeapot = createTeapotMesh();
  handTeapot.position.set(0.0, 0.17, 0.14);
  handTeapot.rotation.set(0.35, 0.15, 0.2);
  handTeapot.scale.setScalar(1.12);
  collector.anchors.handR.add(handTeapot);
  for (let i = 0; i < 4; i++) {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: steamTex, color: 0xfff2de, transparent: true, opacity: 0, depthWrite: false, depthTest: true, toneMapped: false }),
    );
    sp.position.set(0.38, 0.26, 0.38);
    handTeapot.add(sp);
    steamSprites.push(sp);
  }

  const handCup = createTeacupMesh();
  handCup.position.set(0.0, 0.2, 0.18);
  handCup.rotation.set(0.2, 0.2, 0.1);
  handCup.scale.setScalar(1.22);
  zhang.anchors.handL.add(handCup);

  const handPhone = createPhoneMesh();
  handPhone.position.set(0.0, 0.15, 0.18);
  handPhone.rotation.set(0.4, 0, 0.2);
  zhang.anchors.handL.add(handPhone);

  /* ---------------- helpers ---------------- */
  function place(fig: Figure, x: number, z: number, ry: number): void {
    fig.root.position.set(x, 0, z);
    fig.root.rotation.y = ry;
  }

  function setVisibility(opts: { handMag: boolean; handPot: boolean; tablePot: boolean; tableCup: boolean; handCup: boolean; phone: boolean; plinth: boolean }): void {
    handMagnifier.visible = opts.handMag;
    tableMagnifier.visible = !opts.handMag;
    handTeapot.visible = opts.handPot;
    tableTeapot.visible = opts.tablePot;
    tableCup.visible = opts.tableCup;
    handCup.visible = opts.handCup;
    handPhone.visible = opts.phone;
    plinth.visible = opts.plinth;
    heroGroup.visible = opts.plinth;
    plinthSpot.intensity = opts.plinth ? 95 : 0;
    plinthGlow.material.opacity = opts.plinth ? 0.22 : 0;
  }

  function updateSteam(localTime: number, strength: number): void {
    for (let i = 0; i < steamSprites.length; i++) {
      const sp = steamSprites[i]!;
      const u = ((localTime * 0.42 + i * 0.27) % 1 + 1) % 1;
      sp.position.set(0.36 + Math.sin(localTime * 0.9 + i * 2.1) * 0.05 * (0.4 + u), 0.28 + u * 0.42, 0.36 + Math.cos(localTime * 0.7 + i) * 0.04);
      const sc = 0.12 + u * 0.34;
      sp.scale.set(sc, sc * 1.25, 1);
      (sp.material as THREE.SpriteMaterial).opacity = strength * Math.sin(Math.PI * Math.min(1, u * 1.08)) * 0.55;
    }
  }

  /* ================================================================ */
  /* SHOT 1 — entering the little museum                              */
  /* ================================================================ */
  const introShot: Shot<FilmContext> = {
    id: "collector-intro",
    start: 23,
    end: 44,
    enter: () => {
      enterStage(ctx, group, 0x130e0a, new THREE.Fog(0x1b130e, 12, 30));
      place(collector, 0.46, -2.24, 0.04);
      place(zhang, -0.35, 4.55, 2.72);
      setVisibility({ handMag: true, handPot: false, tablePot: true, tableCup: true, handCup: false, phone: false, plinth: false });
      setCamera(ctx, [0.2, 1.72, 6.9], [0.3, 1.5, -2.0], 38);
    },
    update: ({ localTime, time }) => {
      // camera: through the doorway, along the left cabinets, then settling on host and guest
      const camPos = keyframes3(localTime, [
        [0, [0.15, 1.72, 6.3]],
        [1.9, [0.0, 1.67, 4.55]],
        [5.4, [-2.3, 1.64, 3.9]],
        [10.2, [-1.05, 1.58, 3.2]],
        [21, [0.72, 1.52, 2.62]],
      ]);
      const camTgt = keyframes3(localTime, [
        [0, [0.3, 1.55, -2.1]],
        [5.4, [-4.9, 1.9, -1.5]],
        [10.2, [0.15, 1.5, -2.15]],
        [21, [0.45, 1.4, -2.05]],
      ]);
      setCamera(
        ctx,
        [camPos[0] + Math.sin(time * 0.42) * 0.022, camPos[1] + Math.sin(time * 0.7) * 0.015, camPos[2]],
        camTgt,
        37,
        Math.sin(time * 0.31) * 0.003,
      );

      // Zhang walks in and stops, then turns to face the curator
      const walkU = easeInOut(clamp01((localTime - 0.15) / 6.2));
      const zx = lerp(-0.35, 1.36, walkU);
      const zz = lerp(4.55, 0.52, walkU);
      zhang.root.position.set(zx + Math.sin(localTime * 1.3) * 0.004, 0, zz);
      const targetYaw = 2.72 + smooth(clamp01((localTime - 6.2) / 1.6)) * 0.68; // settles facing collector
      zhang.root.rotation.y = targetYaw;
      const stopBlend = smooth(clamp01((localTime - 6.1) / 1.0));
      const zp = lerpPose(walk(localTime, 0.78), idle(localTime), stopBlend);
      zp.neck = [0.02, Math.sin(localTime * 0.42) * 0.16, 0];
      // hands loosely behind his back once he stops
      const behind = stopBlend * 0.75;
      zp.armR = [lerp(zp.armR?.[0] ?? 0, 0.28, behind), 0, lerp(zp.armR?.[2] ?? 0, 0.1, behind)];
      zp.armL = [lerp(zp.armL?.[0] ?? 0, 0.28, behind), 0, lerp(zp.armL?.[2] ?? 0, -0.1, behind)];
      applyPose(zhang, zp);

      // Collector: seated with magnifier -> rises warmly -> picks up teapot
      const standU = easeInOut(clamp01((localTime - 0.95) / 1.1));
      const seated: Pose = {
        lift: -4.2,
        legR: [-1.45, 0, 0.02],
        legL: [-1.45, 0, -0.02],
        hips: [0.12, 0, 0],
        neck: [0.3 + Math.sin(localTime * 1.1) * 0.03, 0.12, 0],
        armR: [-1.62, 0.18, 0.34 + Math.sin(localTime * 1.4) * 0.02],
        armL: [-0.98, 0, -0.2],
      };
      const standing: Pose = {
        lift: Math.sin(localTime * 1.3) * 0.07,
        hips: [0.015, 0, 0],
        neck: [0.03 + Math.sin(localTime * 0.8) * 0.025, 0.1 + Math.sin(localTime * 0.45) * 0.14, 0],
        armR: [0.05, 0, -0.06],
        armL: [-0.05, 0, 0.06],
        legR: [0, 0, 0],
        legL: [0, 0, 0],
      };
      let cp = lerpPose(seated, standing, standU);
      if (standU > 0.2) {
        // after standing: raise magnifier to the desk (hide it), then wave, then present the collection
        const putDown = smooth(clamp01((localTime - 1.35) / 0.75));
        if (putDown > 0.35) {
          handMagnifier.visible = localTime < 1.85;
          tableMagnifier.visible = localTime >= 1.85;
        }
        // wave between 1.9 and 4.8
        const waveU = Math.sin(clamp01((localTime - 1.75) / 3.1) * Math.PI);
        const wave: Pose["armR"] = [-0.35, 0, -1.72 + Math.sin(localTime * 8.2) * 0.34];
        cp.armR = [lerp(cp.armR?.[0] ?? 0, wave[0]!, waveU), 0, lerp(cp.armR?.[2] ?? 0, wave[2]!, waveU)];
        // present the cabinets / gesture while talking
        const presentA = Math.sin(clamp01((localTime - 4.5) / 3.0) * Math.PI);
        if (presentA > 0) {
          cp.armR = [lerp(cp.armR?.[0] ?? 0, -0.82, presentA), 0, lerp(cp.armR?.[2] ?? 0, -0.92 + Math.sin(localTime * 1.6) * 0.12, presentA)];
          cp.neck = [lerp(cp.neck?.[0] ?? 0, 0.06, presentA), 0.28 * presentA, 0];
        }
        const presentB = Math.sin(clamp01((localTime - 7.3) / 2.2) * Math.PI);
        if (presentB > 0) {
          cp.armR = [lerp(cp.armR?.[0] ?? 0, -0.7, presentB), 0, lerp(cp.armR?.[2] ?? 0, 0.35, presentB)];
          cp.armL = [lerp(cp.armL?.[0] ?? 0, -0.35, presentB), 0, -0.5 * presentB];
        }
        // pick up the teapot for tea
        const teaU = smooth(clamp01((localTime - 8.8) / 1.0));
        if (teaU > 0.5) {
          handTeapot.visible = true;
          tableTeapot.visible = false;
        } else {
          handTeapot.visible = false;
          tableTeapot.visible = true;
        }
        if (teaU > 0) {
          cp.armR = [lerp(cp.armR?.[0] ?? 0, -1.2 + Math.sin(localTime * 0.9) * 0.04, teaU), 0, lerp(cp.armR?.[2] ?? 0, 0.28, teaU)];
          cp.armL = [lerp(cp.armL?.[0] ?? 0, 0.08, teaU), 0, lerp(cp.armL?.[2] ?? 0, -0.1, teaU)];
        }
      }
      applyPose(collector, cp);

      // dust drift & lights
      dust.rotation.y = localTime * 0.006;
      dust.position.y = Math.sin(localTime * 0.14) * 0.12;
      lampLight.intensity = 11.5 + Math.sin(time * 9.7) * 0.6 + Math.sin(time * 3.1) * 0.4;
      updateSteam(localTime, localTime > 10.0 ? smooth(clamp01((localTime - 10.0) / 1.2)) : 0);
      heroMats.forEach((m, i) => {
        m.emissiveIntensity = 0.45 + Math.sin(time * 1.3 + i) * 0.08;
      });
    },
    leave: () => leaveStage(group),
  };

  /* ================================================================ */
  /* SHOT 2 — the tea and the meteorite philosophy                    */
  /* ================================================================ */
  const teaShot: Shot<FilmContext> = {
    id: "collector-tea",
    start: 44,
    end: 57,
    enter: () => {
      enterStage(ctx, group, 0x130e0a, new THREE.Fog(0x1b130e, 10, 26));
      place(collector, -0.66, -1.88, Math.PI / 2);
      place(zhang, 1.26, -1.88, -Math.PI / 2);
      setVisibility({ handMag: false, handPot: true, tablePot: false, tableCup: true, handCup: false, phone: false, plinth: false });
      ambient.intensity = 0.66;
      keySpot.intensity = 66;
      closeFill.intensity = 26;
      lampGlow.scale.setScalar(0.38);
      lampGlow.material.opacity = 0.26;
      setCamera(ctx, [0.32, 1.54, 3.02], [0.3, 1.37, -1.3], 34);
    },
    update: ({ localTime, time }) => {
      const camPos = keyframes3(localTime, [
        [0, [0.3, 1.55, 3.08]],
        [13, [0.42, 1.45, 2.06]],
      ]);
      const camTgt = keyframes3(localTime, [
        [0, [0.3, 1.38, -1.3]],
        [13, [0.3, 1.38, -1.34]],
      ]);
      setCamera(
        ctx,
        [camPos[0], camPos[1] + Math.sin(time * 0.6) * 0.012, camPos[2]],
        camTgt,
        32.5,
        Math.sin(time * 0.29) * 0.003,
      );

      // Zhang lifts the cup on "这杯茶，也是陨石"
      const liftU = Math.sin(clamp01((localTime - 4.2) / 4.4) * Math.PI * 0.72) * 0.75 + smooth(clamp01((localTime - 4.2) / 1.1)) * 0.25;
      const zPose: Pose = {
        lift: -0.25 + Math.sin(localTime * 1.2) * 0.03,
        hips: [-0.02, 0, 0],
        neck: [0.02 + liftU * 0.05, 0.08 + Math.sin(localTime * 0.5) * 0.05, 0],
        armL: [-0.56 - liftU * 0.18, 0.02, 0.06 + liftU * 0.06],
        armR: [0.15, 0, -0.1],
        legR: [0, 0, 0],
        legL: [0, 0, 0],
      };
      applyPose(zhang, zPose);

      // Collector laughs and gestures with the pot
      const laughU = Math.sin(clamp01((localTime - 8.2) / 4.6) * Math.PI);
      const offerU = smooth(clamp01((localTime - 0.2) / 1.2)) * (1 - smooth(clamp01((localTime - 8.2) / 1.0)));
      const cPose: Pose = {
        lift: Math.sin(localTime * 1.35) * 0.07,
        hips: [0.02, 0, Math.sin(localTime * 7.0) * 0.025 * laughU],
        neck: [0.06, -0.1 + Math.sin(localTime * 1.1) * 0.05, Math.sin(localTime * 8.0) * 0.035 * laughU],
        armR: [-0.84 - offerU * 0.12 - laughU * 0.16, 0, 0.12 + Math.sin(localTime * 1.2) * 0.04 - laughU * 0.05],
        armL: [0.04, 0, -0.06 - laughU * 0.08 + Math.sin(localTime * 2.2) * 0.04 * laughU],
        legR: [0, 0, 0],
        legL: [0, 0, 0],
      };
      applyPose(collector, cPose);

      lampLight.intensity = 5.2 + Math.sin(time * 8.9) * 0.3;
      dust.rotation.y = localTime * 0.006;
      updateSteam(localTime, 1.0);
    },
    leave: () => leaveStage(group),
  };

  /* ================================================================ */
  /* SHOT 3 — the three iron meteorites                               */
  /* ================================================================ */
  const dealShot: Shot<FilmContext> = {
    id: "collector-deal",
    start: 57,
    end: 67,
    enter: () => {
      enterStage(ctx, group, 0x130e0a, new THREE.Fog(0x1b130e, 10, 26));
      place(collector, -1.22, -0.72, 0.42);
      place(zhang, 1.02, -0.58, -1.52);
      setVisibility({ handMag: false, handPot: false, tablePot: true, tableCup: true, handCup: false, phone: false, plinth: true });
      ambient.intensity = 0.82;
      keySpot.intensity = 92;
      closeFill.intensity = 18;
      lampGlow.scale.setScalar(0.62);
      lampGlow.material.opacity = 0.42;
      setCamera(ctx, [0.05, 1.58, 2.85], [-0.12, 1.32, -1.2], 34);
    },
    update: ({ localTime, time }) => {
      const camPos = keyframes3(localTime, [
        [0, [0.0, 1.6, 2.9]],
        [10, [0.46, 1.46, 2.02]],
      ]);
      const camTgt = keyframes3(localTime, [
        [0, [-0.15, 1.35, -1.25]],
        [10, [-0.12, 1.3, -1.3]],
      ]);
      setCamera(
        ctx,
        [camPos[0], camPos[1] + Math.sin(time * 0.5) * 0.012, camPos[2]],
        camTgt,
        33.5,
        Math.sin(time * 0.27) * 0.003,
      );

      const talk = (Math.sin(localTime * 3.2) + 1) * 0.5;
      const offerA = Math.sin(clamp01((localTime - 0.4) / 2.2) * Math.PI);
      const offerB = Math.sin(clamp01((localTime - 4.6) / 2.4) * Math.PI);
      const cPose: Pose = {
        lift: Math.sin(localTime * 1.3) * 0.07,
        hips: [0.02, 0.08, 0],
        neck: [0.16, 0.3 + Math.sin(localTime * 1.3) * 0.06, 0],
        armR: [-0.5 - offerA * 0.55 - offerB * 0.35, 0, -0.34 - offerA * 0.5 - offerB * 0.15 + talk * 0.08],
        armL: [-0.35 - offerB * 0.7, 0, 0.25 + offerB * 0.22],
        legR: [0, 0, 0],
        legL: [0, 0, 0],
      };
      applyPose(collector, cPose);

      const zPose: Pose = {
        lift: Math.sin(localTime * 1.1 + 1) * 0.035,
        hips: [0.015, -0.06, 0],
        neck: [0.12 + smooth(clamp01((localTime - 1) / 2)) * 0.06, -0.2 + Math.sin(localTime * 0.45) * 0.05, 0],
        armR: [0.26, 0, 0.12],
        armL: [0.26, 0, -0.12],
        legR: [0.02, 0, 0],
        legL: [-0.02, 0, 0],
      };
      applyPose(zhang, zPose);

      heroMats.forEach((m, i) => {
        m.emissiveIntensity = 0.65 + Math.sin(time * 1.6 + i * 1.3) * 0.14;
      });
      heroGroup.rotation.y = Math.sin(localTime * 0.25) * 0.06;
      plinthGlow.material.opacity = 0.2 + Math.sin(time * 2.2) * 0.035;
      lampLight.intensity = 8.0 + Math.sin(time * 9.1) * 0.4;
      updateSteam(localTime, 0.55);
    },
    leave: () => leaveStage(group),
  };

  /* ================================================================ */
  /* SHOT 4 — "not a penny less"                                      */
  /* ================================================================ */
  const priceShot: Shot<FilmContext> = {
    id: "collector-price",
    start: 67,
    end: 75,
    enter: () => {
      enterStage(ctx, group, 0x130e0a, new THREE.Fog(0x1b130e, 10, 26));
      place(collector, -0.82, -0.58, 0.24);
      place(zhang, 0.96, -0.52, -1.5);
      setVisibility({ handMag: false, handPot: false, tablePot: true, tableCup: true, handCup: false, phone: true, plinth: true });
      ambient.intensity = 0.78;
      keySpot.intensity = 84;
      closeFill.intensity = 20;
      lampGlow.scale.setScalar(0.62);
      lampGlow.material.opacity = 0.42;
      setCamera(ctx, [0.58, 1.56, 2.58], [-0.06, 1.42, -0.92], 31);
    },
    update: ({ localTime, time }) => {
      const camPos = keyframes3(localTime, [
        [0, [0.58, 1.57, 2.6]],
        [8, [0.64, 1.5, 2.05]],
      ]);
      const camTgt = keyframes3(localTime, [
        [0, [-0.06, 1.42, -0.92]],
        [8, [0.0, 1.47, -0.82]],
      ]);
      setCamera(
        ctx,
        [camPos[0], camPos[1] + Math.sin(time * 0.5) * 0.01, camPos[2]],
        camTgt,
        31 - smooth(clamp01(localTime / 8)) * 2.0,
        Math.sin(time * 0.25) * 0.0025,
      );

      // Zhang: taps the phone, then lowers it and delivers the line with quiet finality
      const phoneUp = smooth(clamp01((localTime - 0.35) / 0.6)) * (1 - smooth(clamp01((localTime - 3.9) / 0.7)));
      const tap = Math.sin(clamp01((localTime - 1.1) / 0.5) * Math.PI) * 0.12 + Math.sin(clamp01((localTime - 2.2) / 0.45) * Math.PI) * 0.1;
      handPhone.visible = phoneUp > 0.12;
      const zPose: Pose = {
        lift: -0.2 + Math.sin(localTime * 1.1) * 0.025,
        hips: [0.01, 0, 0],
        neck: [0.08 - smooth(clamp01((localTime - 4.2) / 1.5)) * 0.05, -0.14 + phoneUp * 0.12, 0],
        armR: [0.18, 0, 0.1],
        armL: [lerp(0.1, -1.12 - tap, phoneUp), 0, lerp(-0.12, 0.28, phoneUp)],
        legR: [0, 0, 0],
        legL: [0, 0, 0],
      };
      applyPose(zhang, zPose);

      // Collector: caught off guard, then embarrassed, then quietly moved
      const fluster = Math.sin(clamp01((localTime - 1.7) / 2.4) * Math.PI);
      const moved = Math.sin(clamp01((localTime - 4.6) / 2.6) * Math.PI);
      const cHips: [number, number, number] = [0.02 + fluster * 0.05, 0.06, Math.sin(localTime * 1.4) * 0.02 * fluster];
      const cPose: Pose = {
        lift: Math.sin(localTime * 1.4) * 0.06,
        hips: cHips,
        neck: [0.04 + fluster * 0.12 - moved * 0.06, 0.28 + fluster * 0.12, fluster * 0.05],
        armR: [-0.2 - fluster * 0.62, 0, -0.12 - fluster * 0.5 + moved * 0.06],
        armL: [-0.18 - fluster * 0.5, 0, 0.14 + fluster * 0.42],
        legR: [0, 0, 0],
        legL: [0, 0, 0],
      };
      applyPose(collector, cPose);

      heroMats.forEach((m, i) => {
        m.emissiveIntensity = 0.65 + Math.sin(time * 1.6 + i * 1.3) * 0.14;
      });
      plinthGlow.material.opacity = 0.2 + Math.sin(time * 2.2) * 0.035;
      lampLight.intensity = 7.4 + Math.sin(time * 8.7) * 0.4;
      updateSteam(localTime, 0.5);
    },
    leave: () => leaveStage(group),
  };

  return [introShot, teaShot, dealShot, priceShot];
}

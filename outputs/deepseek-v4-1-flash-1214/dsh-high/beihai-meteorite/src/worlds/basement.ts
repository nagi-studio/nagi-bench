import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { applyPose, type Pose } from "@agentbench/voxel-kit";
import { voxelModel } from "@agentbench/voxel-kit";
import type { FilmContext } from "../context";
import {
  addGlow,
  box,
  brickTexture,
  clamp01,
  easeInOut,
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
  voxelMat,
  woodTexture,
} from "../art";
import { getClothesTexture, makeFigure } from "../characters";
import { createPistolProp, type PistolProp } from "../props";
import { addAmbient, addDirectional, addPoint, addSpot, enterStage, leaveStage, setCamera } from "./util";

interface Cycle {
  start: number;
  tipFly: number;
  insertStart: number;
  done: number;
  end: number;
}

export function createBasementWorld(ctx: FilmContext): Shot<FilmContext>[] {
  const group = new THREE.Group();
  group.name = "world:basement";
  group.visible = false;
  ctx.scene.add(group);

  /* ---------------- cellar shell ---------------- */
  const brickTex = brickTexture("#4c4038", "#5e5046", "#2a231e");
  const floorTex = stoneTexture("#302e2b", "#403c37", "#201e1c");
  const woodTex = woodTexture("#3a2a1a", "#251a0f", "#523c26");

  const floor = plane(group, 8.2, 7.4, 0, 0, 0.1, texMat(floorTex, [5, 5], { roughness: 0.92 }), { rx: -Math.PI / 2 });
  floor.receiveShadow = true;
  const wallMat = texMat(brickTex, [5, 4], { roughness: 0.94 });
  box(group, 0.24, 2.85, 7.2, -3.7, 1.425, 0.1, wallMat, { receive: true });
  box(group, 0.24, 2.85, 7.2, 3.7, 1.425, 0.1, wallMat, { receive: true });
  box(group, 7.6, 2.85, 0.24, 0, 1.425, -3.35, wallMat, { receive: true });
  box(group, 7.6, 2.85, 0.24, 0, 1.425, 3.75, wallMat, { receive: true });
  // low, heavy ceiling
  box(group, 7.6, 0.18, 7.2, 0, 2.82, 0.1, mat(0x171310, { roughness: 0.96 }));
  for (let i = 0; i < 6; i++) {
    box(group, 0.2, 0.24, 7.0, -3.2 + i * 1.28, 2.68, 0.1, mat(0x231c16, { roughness: 0.92 }));
  }
  // damp stains: darker brick strips low on the walls
  box(group, 0.05, 0.7, 7.0, -3.56, 0.35, 0.1, mat(0x2b2520, { roughness: 0.98, transparent: true, opacity: 0.55 }));
  box(group, 7.1, 0.7, 0.05, 0, 0.35, -3.2, mat(0x2b2520, { roughness: 0.98, transparent: true, opacity: 0.55 }));

  /* ---------------- pipes, valve, fuse box ---------------- */
  const pipeMat = metal(0x4a443c, { roughness: 0.55, metalness: 0.55 });
  for (const y of [2.36, 2.48]) {
    box(group, 7.0, 0.09, 0.09, 0, y, -3.12, pipeMat);
    box(group, 0.09, 0.09, 6.2, -3.5, y, 0.2, pipeMat);
  }
  for (const x of [-2.4, -0.8, 0.9, 2.5]) {
    box(group, 0.15, 0.28, 0.15, x, 2.42, -3.12, metal(0x5c554a, { roughness: 0.5, metalness: 0.55 }));
  }
  box(group, 0.18, 0.5, 0.18, -1.4, 2.14, -3.06, metal(0x594a3b, { roughness: 0.5, metalness: 0.5 }));
  box(group, 0.44, 0.06, 0.07, -1.4, 2.06, -2.96, metal(0x8f4a35, { roughness: 0.46, metalness: 0.45 }), { rz: 0.5 });
  // fuse box
  box(group, 0.46, 0.6, 0.16, 2.88, 1.82, -3.22, mat(0x3d4a44, { roughness: 0.62, metalness: 0.32 }));
  box(group, 0.34, 0.1, 0.03, 2.88, 2.0, -3.12, lum(0x9fe7a8, 1.0, 0x355a3a));
  box(group, 0.08, 0.15, 0.05, 2.88, 1.64, -3.11, mat(0x1b1c1b, { roughness: 0.7 }));
  // bare cable along the back wall
  box(group, 5.2, 0.025, 0.025, -0.6, 2.68, -3.22, mat(0x15120f, { roughness: 0.9 }));

  // boiler / pump on the left
  box(group, 1.0, 1.5, 0.7, -2.92, 0.75, -2.62, mat(0x3d4038, { roughness: 0.72, metalness: 0.25 }));
  box(group, 0.12, 1.1, 0.12, -2.92, 1.95, -2.9, pipeMat);
  box(group, 0.6, 0.09, 0.07, -2.92, 1.25, -2.24, metal(0x8a5d3a, { roughness: 0.5, metalness: 0.5 }));
  box(group, 0.24, 0.24, 0.08, -2.72, 0.95, -2.25, metal(0x5e686a, { roughness: 0.45, metalness: 0.55 }));
  // shelf with jars and cans on the back-right
  box(group, 1.6, 0.06, 0.34, 1.85, 1.72, -3.1, woodTexMat());
  box(group, 1.6, 0.06, 0.34, 1.85, 1.24, -3.1, woodTexMat());
  box(group, 0.06, 1.44, 0.3, 1.1, 1.48, -3.12, woodTexMat());
  box(group, 0.06, 1.44, 0.3, 2.6, 1.48, -3.12, woodTexMat());
  const jarCols = [0x4a574d, 0x6b5a3d, 0x3b4a52, 0x5c4636, 0x4b5242];
  for (let i = 0; i < 7; i++) {
    const x = 1.28 + (i % 4) * 0.34;
    const lvl = i < 4 ? 1.77 : 1.29;
    box(group, 0.18, 0.24 + (i % 2) * 0.06, 0.18, x, lvl + 0.12, -3.08, mat(jarCols[i % 5]!, { roughness: 0.5, metalness: 0.2 }));
    box(group, 0.2, 0.04, 0.2, x, lvl + 0.26 + (i % 2) * 0.03, -3.08, metal(0x6d6a5e, { roughness: 0.5, metalness: 0.5 }));
  }
  function woodTexMat(): THREE.Material {
    return texMat(woodTex, [1.2, 0.3], { roughness: 0.86 });
  }
  // old wooden stairs disappearing into darkness at the right
  for (let i = 0; i < 6; i++) {
    box(group, 0.95, 0.08, 0.36, 2.95, 0.28 + i * 0.38, -1.2 - i * 0.3, woodTexMat(), { receive: true });
  }
  box(group, 0.08, 2.4, 0.08, 3.42, 1.85, -1.1, woodTexMat(), { rz: -0.38 });
  box(group, 0.08, 2.4, 0.08, 3.42, 1.85, -2.62, woodTexMat(), { rz: -0.38 });
  box(group, 0.05, 0.05, 2.2, 3.5, 1.35, -1.85, woodTexMat(), { rx: 0.2 });
  // a dark doorway at the top of the stairs (suggested with a black card, cool light leaking down)
  plane(group, 1.0, 2.0, 3.05, 2.1, -3.12, new THREE.MeshBasicMaterial({ color: 0x070a0d, toneMapped: false }));
  addGlow(group, 3.2, 2.0, -2.8, 0x5e84ac, 2.0, 0.24, { depthTest: true });
  addPoint(group, 0x5a82b2, 9, [3.1, 2.1, -2.3], 5, 2);

  /* ---------------- table ---------------- */
  const table = new THREE.Group();
  group.add(table);
  const tableTopMat = texMat(woodTex, [2.2, 1.0], { roughness: 0.72 });
  box(table, 2.7, 0.09, 1.3, 0, 0.865, 0.06, tableTopMat, { cast: true, receive: true });
  box(table, 2.45, 0.09, 1.08, 0, 0.79, 0.06, mat(0x241a12, { roughness: 0.88 }));
  for (const [lx, lz] of [
    [-1.2, -0.48],
    [1.2, -0.48],
    [-1.2, 0.6],
    [1.2, 0.6],
  ] as Array<[number, number]>) {
    box(table, 0.11, 0.8, 0.11, lx, 0.4, lz, mat(0x2c1e14, { roughness: 0.86 }), { cast: true, receive: true });
  }
  box(table, 2.3, 0.06, 0.07, 0, 0.36, 0.06, mat(0x2c1e14, { roughness: 0.86 }));
  // cutting mat
  box(table, 2.05, 0.02, 0.86, 0.02, 0.921, 0.08, mat(0x223a30, { roughness: 0.96 }), { receive: true });

  /* ---------------- table props & bullet assembly ---------------- */
  const tableProps = new THREE.Group();
  group.add(tableProps);

  const brassPal = { b: 0xb88a45, B: 0xdfbb70, d: 0x87622f, k: 0x6e5127 };
  const leadPal = { t: 0xb99c66, T: 0xe0c384, d: 0x8b6e3f };
  const rockPal = { m: 0x4a443e, M: 0x6c6259, d: 0x2c2825 };

  const caseGeo = voxelModel({
    palette: brassPal,
    layers: [
      ["...", "b..", "b..", "b..", "b..", ".b.", ".b."],
      ["...", "b..", "b..", "b..", "b..", ".b.", ".b."],
      ["...", "b..", "b..", "b..", "b..", ".b.", ".b."],
    ],
    axis: "x",
    voxel: 0.39,
  });
  const tipGeo = voxelModel({
    palette: leadPal,
    layers: [
      ["...", ".t.", ".t.", ".T.", ".t.", ".d."],
      ["...", ".t.", ".t.", ".T.", ".t.", ".d."],
      ["...", ".t.", ".t.", ".T.", ".t.", ".d."],
    ],
    axis: "x",
    voxel: 0.39,
  });
  const rockGeo = voxelModel({
    palette: rockPal,
    layers: [
      ["...", ".m.", ".m.", ".M.", ".m.", ".d."],
      ["...", ".m.", ".m.", ".M.", ".m.", ".d."],
      ["...", ".m.", ".m.", ".M.", ".m.", ".d."],
    ],
    axis: "x",
    voxel: 0.39,
  });
  // voxelModel props are authored in figure pixels; 1 px = 1.8/32 m when not parented to a figure
  const PROP = 1.8 / 32;
  const bulletMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.72 });
  const bulletMatDull = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.55 });

  // tray of brass casings waiting on the left (6 x 6, some already converted)
  box(tableProps, 0.68, 0.025, 0.55, -0.72, 0.943, 0.1, mat(0x3d2a1c, { roughness: 0.9 }));
  box(tableProps, 0.62, 0.03, 0.5, -0.72, 0.95, 0.1, mat(0x221a14, { roughness: 0.92 }));
  const trayBullets: THREE.Mesh[] = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const m = new THREE.Mesh(caseGeo, bulletMatDull);
      m.scale.setScalar(0.6 * PROP);
      m.position.set(-0.94 + c * 0.086, 1.011, -0.06 + r * 0.068);
      m.rotation.y = (r * 6 + c) * 0.37;
      tableProps.add(m);
      trayBullets.push(m);
    }
  }
  // small brass dish of pulled warheads
  box(tableProps, 0.36, 0.03, 0.26, 0.4, 0.945, 0.3, metal(0x8f7440, { roughness: 0.4, metalness: 0.62 }));
  const dishTips: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(tipGeo, bulletMat);
    m.scale.setScalar(0.56 * PROP);
    m.position.set(0.29 + (i % 2) * 0.08, 0.985, 0.24 + Math.floor(i / 2) * 0.09);
    m.rotation.set(Math.PI / 2, i * 0.8, 0.2);
    m.visible = false;
    tableProps.add(m);
    dishTips.push(m);
  }
  // dish of meteorite segments
  box(tableProps, 0.4, 0.03, 0.28, 0.4, 0.945, 0.02, mat(0x1a1c1f, { roughness: 0.68, metalness: 0.32 }));
  const dishRock: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(rockGeo, bulletMat);
    m.scale.setScalar(0.56 * PROP);
    m.position.set(0.27 + (i % 4) * 0.078, 0.985 + (i > 3 ? 0.016 : 0), 0.0 + Math.floor(i / 4) * 0.062);
    m.rotation.set(Math.PI / 2, i * 0.9, 0.2);
    tableProps.add(m);
    dishRock.push(m);
  }
  // finished row (grows over the four cycles)
  const finishedRow: THREE.Object3D[] = [];
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group();
    const c = new THREE.Mesh(caseGeo, bulletMat);
    const r = new THREE.Mesh(rockGeo, bulletMat);
    c.scale.setScalar(0.7 * PROP);
    r.scale.setScalar(0.7 * PROP);
    c.position.y = 0.0538;
    r.position.y = 0.1535;
    g.add(c, r);
    g.position.set(0.1 + i * 0.085, 0.931, -0.26);
    g.visible = false;
    tableProps.add(g);
    finishedRow.push(g);
  }
  // assembly jig: a tall round directly in front of Zhang's hands
  const jig = new THREE.Group();
  jig.position.set(-0.08, 0.931, 0.22);
  tableProps.add(jig);
  box(jig, 0.11, 0.012, 0.19, 0, 0.006, 0, metal(0x3c464c, { roughness: 0.5, metalness: 0.5 }));
  const JIG_CASE_Y = 0.012 + 0.0691;
  const JIG_TOP_Y = 0.012 + 0.1382 + 0.0592;
  const jigCase = new THREE.Mesh(caseGeo, bulletMat);
  jigCase.position.y = JIG_CASE_Y;
  jigCase.scale.setScalar(0.9 * PROP);
  const jigTip = new THREE.Mesh(tipGeo, bulletMat);
  jigTip.position.y = JIG_TOP_Y;
  jigTip.scale.setScalar(0.9 * PROP);
  const jigRock = new THREE.Mesh(rockGeo, bulletMat);
  jigRock.position.y = JIG_TOP_Y;
  jigRock.scale.setScalar(0.9 * PROP);
  jig.add(jigCase, jigTip, jigRock);

  // pliers
  const pliers = new THREE.Group();
  pliers.position.set(0.52, 0.955, 0.22);
  tableProps.add(pliers);
  const steel = metal(0x737b7f, { roughness: 0.36, metalness: 0.72 });
  box(pliers, 0.035, 0.02, 0.32, -0.022, 0, 0, steel, { ry: 0.16 });
  box(pliers, 0.035, 0.02, 0.32, 0.022, 0.005, 0, steel, { ry: -0.16 });
  box(pliers, 0.03, 0.03, 0.11, -0.04, 0, 0.15, mat(0x6b3a2c, { roughness: 0.8 }));
  box(pliers, 0.03, 0.03, 0.11, 0.04, 0, 0.15, mat(0x6b3a2c, { roughness: 0.8 }));
  // glue tube
  const glue = new THREE.Group();
  glue.position.set(0.62, 0.985, 0.02);
  glue.rotation.set(0, 0.4, Math.PI / 2 - 0.15);
  tableProps.add(glue);
  box(glue, 0.07, 0.24, 0.055, 0, 0, 0, mat(0xdde0dc, { roughness: 0.5, metalness: 0.15 }));
  box(glue, 0.071, 0.1, 0.057, 0, 0.02, 0, mat(0x3d84b8, { roughness: 0.5 }));
  box(glue, 0.035, 0.07, 0.035, 0, 0.16, 0, mat(0x2d3e48, { roughness: 0.5 }));
  // small applicator stick
  box(tableProps, 0.016, 0.016, 0.22, 0.05, 0.955, 0.36, mat(0xd7cbb4, { roughness: 0.8 }), { ry: 0.5 });

  // pistol lying on the table (table copy)
  const tablePistol: PistolProp = createPistolProp();
  tablePistol.scope.visible = false;
  tablePistol.group.position.set(0.98, 0.952, -0.1);
  tablePistol.group.rotation.set(0, -0.65, Math.PI / 2);
  tablePistol.group.scale.setScalar(1.05 * PROP);
  tableProps.add(tablePistol.group);
  // magazines and scope beside it
  const magProps = new THREE.Group();
  magProps.position.set(0.86, 0.96, 0.24);
  tableProps.add(magProps);
  box(magProps, 0.05, 0.03, 0.24, 0, 0, 0, metal(0x2d343b, { roughness: 0.45, metalness: 0.6 }), { ry: 0.4 });
  box(magProps, 0.05, 0.03, 0.24, 0.1, 0.008, 0.03, metal(0x2d343b, { roughness: 0.45, metalness: 0.6 }), { ry: -0.25 });
  const scopeOnTable = new THREE.Mesh(tablePistol.scopeMesh.geometry, bulletMatDull);
  scopeOnTable.position.set(0.78, 0.962, 0.34);
  scopeOnTable.rotation.set(0, 0.5, 0);
  scopeOnTable.scale.setScalar(0.8 * PROP);
  tableProps.add(scopeOnTable);

  // cloth + beef test board (only for the final shot)
  const testBoard = new THREE.Group();
  testBoard.position.set(0.0, 0.935, 0.1);
  group.add(testBoard);
  const clothMat = new THREE.MeshStandardMaterial({ color: 0x9a8b6a, roughness: 0.96 });
  const clothMat2 = new THREE.MeshStandardMaterial({ color: 0x857755, roughness: 0.97 });
  // outer cloth opened flat, with the padded lining showing at the edges
  box(testBoard, 0.96, 0.035, 0.66, 0, 0.015, 0, clothMat2, { receive: true });
  box(testBoard, 0.98, 0.022, 0.08, 0, 0.04, 0.31, mat(0xb6b5aa, { roughness: 0.92 }));
  box(testBoard, 0.98, 0.022, 0.08, 0, 0.04, -0.31, mat(0xb6b5aa, { roughness: 0.92 }));
  // folded-back flaps
  box(testBoard, 0.26, 0.04, 0.56, -0.36, 0.055, 0, clothMat, { rz: 0.05 });
  box(testBoard, 0.26, 0.04, 0.56, 0.36, 0.055, 0, clothMat, { rz: -0.05 });
  // inner absorbent pad
  box(testBoard, 0.56, 0.02, 0.4, 0, 0.04, 0, mat(0xd6d2c4, { roughness: 0.95 }));
  // the beef
  const beef = new THREE.Group();
  beef.position.set(0.0, 0.05, 0.02);
  testBoard.add(beef);
  box(beef, 0.46, 0.15, 0.3, 0, 0.075, 0, mat(0x8f2f2e, { roughness: 0.72 }), { cast: true, receive: true });
  box(beef, 0.48, 0.035, 0.32, 0, 0.145, 0, mat(0xa63c38, { roughness: 0.66 }), { receive: true });
  box(beef, 0.36, 0.02, 0.07, 0.02, 0.167, 0.07, mat(0xd7a9a1, { roughness: 0.7 }), { ry: 0.12 });
  box(beef, 0.22, 0.02, 0.05, -0.08, 0.168, -0.07, mat(0xd0a199, { roughness: 0.7 }), { ry: -0.2 });
  box(beef, 0.08, 0.02, 0.24, 0.16, 0.166, 0.0, mat(0xdcb1a8, { roughness: 0.7 }), { ry: 0.15 });
  box(beef, 0.02, 0.1, 0.06, 0.235, 0.075, 0.06, mat(0xd5a59c, { roughness: 0.75 }));
  // five small dark entry holes
  const holeMat = mat(0x2b0f10, { roughness: 0.9 });
  const holes: Array<[number, number, number, number]> = [
    [-0.12, 0.186, 0.06, 0.042],
    [0.02, 0.186, -0.04, 0.036],
    [0.11, 0.186, 0.08, 0.034],
    [-0.04, 0.186, 0.1, 0.03],
    [0.15, 0.186, -0.08, 0.048],
  ];
  for (const [hx, hy, hz, hs] of holes) {
    box(beef, hs, 0.014, hs, hx, hy, hz, holeMat, { ry: 0.2 });
  }
  // a knife and extracted fragments
  const knife = new THREE.Group();
  knife.position.set(0.42, 0.03, -0.14);
  knife.rotation.y = -0.5;
  testBoard.add(knife);
  box(knife, 0.04, 0.018, 0.28, 0, 0, 0.08, metal(0xb6bec2, { roughness: 0.22, metalness: 0.88 }));
  box(knife, 0.05, 0.035, 0.12, 0, 0, -0.11, mat(0x2a211a, { roughness: 0.82 }));
  const fragGroup = new THREE.Group();
  fragGroup.position.set(0.26, 0.055, 0.16);
  testBoard.add(fragGroup);
  const frat = rng(123);
  for (let i = 0; i < 9; i++) {
    const f = meteoriteMesh(i % 4, 0.095 + frat() * 0.05, { rough: 0.42, metal: 0.55, color: 0xffffff });
    f.position.set((frat() - 0.5) * 0.16, 0.035 + frat() * 0.03, (frat() - 0.5) * 0.13);
    f.rotation.set(frat() * 3, frat() * 3, frat() * 3);
    fragGroup.add(f);
  }
  testBoard.visible = false;

  /* ---------------- cloth target on a stool for the firing shot ---------------- */
  const fireTarget = new THREE.Group();
  fireTarget.position.set(-0.05, 0, -2.25);
  group.add(fireTarget);
  box(fireTarget, 0.52, 0.74, 0.48, 0, 0.37, 0, woodTexMat(), { receive: true, cast: true });
  box(fireTarget, 0.6, 0.06, 0.55, 0, 0.76, 0, woodTexMat(), { cast: true });
  const bundle = new THREE.Group();
  bundle.position.set(0, 0.79, 0);
  fireTarget.add(bundle);
  // layered cloth, thermal foam and plastic tubes peeking out of the wrapping
  box(bundle, 0.62, 0.4, 0.42, 0, 0.2, 0, clothMat, { cast: true, receive: true });
  box(bundle, 0.64, 0.07, 0.44, 0, 0.06, 0, clothMat2, { cast: true });
  box(bundle, 0.64, 0.07, 0.44, 0, 0.35, 0, clothMat2, { cast: true });
  // flaps and seams
  box(bundle, 0.16, 0.42, 0.43, -0.24, 0.2, 0.0, mat(0x8e7f5f, { roughness: 0.96 }), { rz: 0.05 });
  box(bundle, 0.13, 0.42, 0.43, 0.27, 0.2, 0.0, mat(0x7f7255, { roughness: 0.96 }), { rz: -0.04 });
  // exposed lining / tubes at the front-right corner
  box(bundle, 0.16, 0.12, 0.05, 0.22, 0.24, 0.215, mat(0xd7d5c8, { roughness: 0.92 }));
  box(bundle, 0.12, 0.045, 0.045, 0.23, 0.28, 0.235, mat(0x9fc8d6, { roughness: 0.5, transparent: true, opacity: 0.8 }));
  box(bundle, 0.07, 0.07, 0.08, 0.27, 0.16, 0.235, mat(0xd0a37c, { roughness: 0.85 }));
  // dark straps
  box(bundle, 0.66, 0.045, 0.46, 0, 0.14, 0, mat(0x433a2c, { roughness: 0.9 }));
  box(bundle, 0.66, 0.045, 0.46, 0, 0.3, 0, mat(0x433a2c, { roughness: 0.9 }));
  // holes (revealed one by one)
  const targetHoles: THREE.Mesh[] = [];
  const thPos: Array<[number, number, number, number, number]> = [
    [-0.16, 0.27, 0.215, 0.055, 1],
    [0.02, 0.2, 0.215, 0.045, 2],
    [0.12, 0.31, 0.215, 0.05, 3],
    [-0.06, 0.33, 0.215, 0.04, 4],
    [0.1, 0.13, 0.235, 0.085, 4],
  ];
  for (const [hx, hy, hz, hs, shotIdx] of thPos) {
    const h = box(bundle, hs, hs, 0.016, hx, hy, hz, mat(0x1b1310, { roughness: 0.95 }), { ry: 0.1 });
    h.visible = false;
    h.userData.shotIdx = shotIdx;
    h.userData.big = hs > 0.07;
    targetHoles.push(h);
  }
  fireTarget.visible = false;

  /* ---------------- swinging bare bulb ---------------- */
  const bulbPivot = new THREE.Group();
  bulbPivot.position.set(0.0, 2.72, -0.12);
  group.add(bulbPivot);
  box(bulbPivot, 0.025, 0.42, 0.025, 0, -0.21, 0, mat(0x1a1612, { roughness: 0.9 }));
  box(bulbPivot, 0.1, 0.1, 0.1, 0, -0.44, 0, mat(0x2c2620, { roughness: 0.6, metalness: 0.4 }));
  box(bulbPivot, 0.1, 0.16, 0.1, 0, -0.56, 0, lum(0xffc77d, 3.0, 0xa07842));
  addGlow(bulbPivot, 0, -0.56, 0, 0xffb35c, 1.5, 0.72, { depthTest: true });
  const bulbSpot = addSpot(group, 0xffb565, 0, [0, 0, 0], [0, 0, 0], 1.0, 0.72, 9, true);
  bulbSpot.castShadow = true;
  bulbSpot.shadow.mapSize.set(1024, 1024);
  // reparent the spot into the bulb pivot so it swings
  bulbPivot.add(bulbSpot);
  bulbPivot.add(bulbSpot.target);
  bulbSpot.position.set(0, -0.58, 0);
  bulbSpot.target.position.set(0, -2.2, 0);
  const bulbFill = addPoint(group, 0xffa85a, 10, [0, 2.1, -0.12], 7, 2);

  /* ---------------- lights ---------------- */
  const ambient = addAmbient(group, 0x4f4337, 0.62);
  const coolRim = addDirectional(group, 0x536780, 0.35, [2.2, 4.2, 2.4], [0, 1.1, -1.0]);
  const fireFill = addPoint(group, 0x9db4d8, 0, [2.3, 2.15, 1.6], 8, 2);
  const workFill = addPoint(group, 0xffcf9f, 0, [0.9, 2.0, 1.85], 7, 2);

  /* ---------------- Zhang Beihai ---------------- */
  const zhang = makeFigure("zhangGoggles", getClothesTexture("zhangBasement"), { heightM: 1.82, castShadow: true });
  group.add(zhang.root);

  // pistol in hand for the firing shot
  const handPistol = createPistolProp();
  handPistol.scope.visible = true;
  handPistol.group.visible = false;
  zhang.anchors.handR.add(handPistol.group);
  const muzzleGlow = addGlow(handPistol.muzzle, 0, 0, 0.5, 0xffd08a, 8.5, 0, { depthTest: false, order: 30 });
  const muzzleCore = addGlow(handPistol.muzzle, 0, 0, 0.8, 0xfff2d0, 4.2, 0, { depthTest: false, order: 31 });
  const muzzleStar = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 1.25),
    new THREE.MeshBasicMaterial({ color: 0xffdca0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false, side: THREE.DoubleSide }),
  );
  muzzleStar.renderOrder = 30;
  muzzleStar.position.set(0, 0, 1.0);
  handPistol.muzzle.add(muzzleStar);
  const muzzleStar2 = muzzleStar.clone();
  muzzleStar2.rotation.z = Math.PI / 2;
  muzzleStar2.scale.set(0.9, 0.7, 1);
  handPistol.muzzle.add(muzzleStar2);
  const flashLight = new THREE.PointLight(0xffc27a, 0, 9, 2);
  flashLight.position.set(0, 0, 1.4);
  handPistol.muzzle.add(flashLight);

  // dust shaken loose by the shots
  const dustSprites: Array<{ sp: THREE.Sprite; x: number; y: number; z: number; delay: number; fall: number }> = [];
  const dustRng = rng(41);
  for (let i = 0; i < 16; i++) {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: radialTexture("rgba(206,190,160,0.6)", "rgba(206,190,160,0.02)", 64), transparent: true, opacity: 0, depthWrite: false, toneMapped: false }),
    );
    sp.scale.set(0.05, 0.05, 1);
    group.add(sp);
    dustSprites.push({
      sp,
      x: -1.6 + dustRng() * 3.0,
      y: 2.35 + dustRng() * 0.2,
      z: -2.0 + dustRng() * 2.6,
      delay: dustRng() * 0.5,
      fall: 0.16 + dustRng() * 0.2,
    });
  }

  const SHOT_TIMES = [1.5, 1.78, 2.06, 2.34];
  const CYCLES: Cycle[] = [0, 1, 2, 3].map((i) => {
    const start = 1.0 + i * 2.5;
    return { start, tipFly: start + 0.35, insertStart: start + 1.05, done: start + 1.65, end: start + 2.3 };
  });

  function setTableMode(mode: "make" | "test" | "fire"): void {
    tableProps.visible = mode !== "test";
    testBoard.visible = mode === "test";
    fireTarget.visible = mode === "fire";
    handPistol.group.visible = mode === "fire";
    tablePistol.group.visible = mode !== "fire";
  }

  function resetBulletProps(): void {
    jigTip.visible = true;
    jigRock.visible = false;
    jigRock.position.set(0, JIG_TOP_Y + 0.26, 0);
    dishTips.forEach((m) => (m.visible = false));
    finishedRow.forEach((m) => (m.visible = false));
    targetHoles.forEach((h) => (h.visible = false));
    dustSprites.forEach((d) => {
      (d.sp.material as THREE.SpriteMaterial).opacity = 0;
      d.sp.position.set(d.x, d.y, d.z);
    });
    tablePistol.group.visible = true;
    muzzleGlow.material.opacity = 0;
    muzzleCore.material.opacity = 0;
    (muzzleStar.material as THREE.MeshBasicMaterial).opacity = 0;
    (muzzleStar2.material as THREE.MeshBasicMaterial).opacity = 0;
    flashLight.intensity = 0;
  }

  /* ================================================================ */
  /* SHOT 1 — making the bullets                                      */
  /* ================================================================ */
  const makeShot: Shot<FilmContext> = {
    id: "basement-make",
    start: 131,
    end: 148,
    enter: () => {
      enterStage(ctx, group, 0x0a0806, new THREE.Fog(0x0d0a08, 6, 17));
      zhang.root.position.set(0.08, 0, -0.9);
      zhang.root.rotation.y = 0.0;
      setTableMode("make");
      resetBulletProps();
      ambient.intensity = 0.64;
      coolRim.intensity = 0.55;
      fireFill.intensity = 0;
      workFill.intensity = 9;
      bulbPivot.rotation.set(0.02, 0, 0.015);
      bulbSpot.intensity = 11;
      setCamera(ctx, [0.72, 1.94, 2.9], [0.05, 1.12, -0.1], 35);
    },
    update: ({ localTime, time }) => {
      const camPos = keyframes3(localTime, [
        [0, [0.74, 1.96, 2.94]],
        [6.5, [0.52, 1.76, 2.4]],
        [17, [0.26, 1.56, 1.98]],
      ]);
      const camTgt = keyframes3(localTime, [
        [0, [0.04, 1.14, -0.12]],
        [6.5, [0.0, 1.04, 0.02]],
        [17, [-0.02, 0.99, 0.12]],
      ]);
      setCamera(
        ctx,
        [camPos[0], camPos[1] + Math.sin(time * 0.5) * 0.012, camPos[2]],
        camTgt,
        35 - smooth(clamp01(localTime / 12)) * 4.0,
        Math.sin(time * 0.3) * 0.0025,
      );

      // seated, hunched over the work
      const work = Math.sin(localTime * 2.1) * 0.045;
      const work2 = Math.sin(localTime * 1.7 + 1.2) * 0.04;
      const zPose: Pose = {
        lift: -4.2 + Math.sin(localTime * 1.1) * 0.03,
        legR: [-1.45, 0, 0.02],
        legL: [-1.45, 0, -0.02],
        hips: [0.17, 0, 0],
        neck: [0.34 + Math.sin(localTime * 0.74) * 0.03, 0.04 + Math.sin(localTime * 0.5) * 0.06, 0],
        armR: [-1.14 + work, 0.06, 0.3 + Math.sin(localTime * 1.3) * 0.04],
        armL: [-1.1 + work2, -0.04, -0.08 + Math.cos(localTime * 1.2) * 0.04],
      };
      applyPose(zhang, zPose);

      // bulb still, warm shadows breathing
      bulbPivot.rotation.x = 0.02 + Math.sin(time * 0.8) * 0.01;
      bulbPivot.rotation.z = 0.015 + Math.cos(time * 0.7) * 0.008;
      bulbSpot.intensity = 11 + Math.sin(time * 6.3) * 0.4;

      // bullet cycles
      let activeIdx = -1;
      let activeU = 0;
      CYCLES.forEach((c, i) => {
        if (localTime >= c.start && localTime < c.end) {
          activeIdx = i;
          activeU = (localTime - c.start) / (c.end - c.start);
        }
        if (localTime >= c.done && finishedRow[i]) finishedRow[i]!.visible = true;
        if (localTime >= c.tipFly + 0.55 && dishTips[i]) dishTips[i]!.visible = true;
      });
      if (activeIdx < 0) {
        if (localTime < CYCLES[0]!.start) {
          // a lead-nosed round waits on the jig before the first swap
          jigTip.visible = true;
          jigTip.position.set(0, JIG_TOP_Y, 0);
          jigTip.rotation.set(0, 0, 0);
          jigRock.visible = false;
        } else {
          // between cycles or after the last: show a finished meteor round at the jig
          jigTip.visible = false;
          jigRock.visible = true;
          jigRock.position.set(0, JIG_TOP_Y, 0);
          jigRock.rotation.set(0, 0, 0);
        }
      } else {
        const c = CYCLES[activeIdx]!;
        jigTip.visible = localTime < c.tipFly + 0.35;
        const tm = clamp01((localTime - c.tipFly) / 0.35);
        if (jigTip.visible) {
          if (localTime < c.tipFly) {
            jigTip.position.set(0, JIG_TOP_Y, 0);
            jigTip.rotation.set(0, 0, 0);
          } else {
            // pulled straight up, then carried aside
            const arc = easeInOut(tm);
            jigTip.position.set(arc * 0.22, JIG_TOP_Y + Math.sin(tm * Math.PI) * 0.24 + tm * 0.015, 0.06 + tm * 0.07);
            jigTip.rotation.z = tm * 0.8;
          }
        }
        const ins = clamp01((localTime - c.insertStart) / (c.done - c.insertStart));
        jigRock.visible = ins > 0;
        jigRock.position.set(0, lerp(JIG_TOP_Y + 0.26, JIG_TOP_Y, easeInOut(ins)), 0);
        jigRock.rotation.y = (1 - ins) * 1.4;
        jigRock.rotation.z = (1 - ins) * 0.5;
      }
      // dish warheads pop in one at a time
      dishTips.forEach((m, i) => {
        if (m.visible) {
          const c = CYCLES[i]!;
          const u = clamp01((localTime - (c.tipFly + 0.55)) / 0.3);
          m.scale.setScalar(0.56 * PROP * (0.6 + 0.4 * smooth(u)));
        }
      });
      void activeU;
    },
    leave: () => leaveStage(group),
  };

  /* ================================================================ */
  /* SHOT 2 — four shots in a cellar                                  */
  /* ================================================================ */
  const fireShot: Shot<FilmContext> = {
    id: "basement-fire",
    start: 148,
    end: 158,
    enter: () => {
      enterStage(ctx, group, 0x090705, new THREE.Fog(0x0c0907, 6, 16));
      zhang.root.position.set(0.22, 0, 0.92);
      zhang.root.rotation.y = Math.PI;
      setTableMode("fire");
      resetBulletProps();
      ambient.intensity = 0.82;
      coolRim.intensity = 0.4;
      fireFill.intensity = 28;
      workFill.intensity = 0;
      bulbSpot.intensity = 92;
      bulbPivot.rotation.set(0.03, 0, 0.02);
      setCamera(ctx, [1.55, 1.68, 3.2], [-0.15, 1.28, -1.7], 46);
    },
    update: ({ localTime, time }) => {
      const camPos = keyframes3(localTime, [
        [0, [1.56, 1.69, 3.22]],
        [10, [1.22, 1.55, 2.7]],
      ]);
      const camTgt = keyframes3(localTime, [
        [0, [-0.15, 1.28, -1.7]],
        [10, [-0.1, 1.24, -1.9]],
      ]);
      setCamera(
        ctx,
        [camPos[0], camPos[1] + Math.sin(time * 0.6) * 0.008, camPos[2]],
        camTgt,
        46 - smooth(clamp01(localTime / 10)) * 3.0,
        Math.sin(time * 0.3) * 0.002,
      );

      // muzzle flash + recoil envelope
      let flash = 0;
      let kick = 0;
      for (const st of SHOT_TIMES) {
        const dt = localTime - st;
        if (dt >= 0 && dt < 0.1) flash = Math.max(flash, 1 - dt / 0.1);
        if (dt >= 0 && dt < 0.22) kick = Math.max(kick, Math.exp(-dt * 14));
      }
      const aimDown = 0.155 - kick * 0.072 + smooth(clamp01((localTime - 5.6) / 1.4)) * 0.34;
      const lowering = smooth(clamp01((localTime - 5.6) / 1.4));
      const zPose: Pose = {
        lift: -0.35 + Math.sin(localTime * 1.1) * 0.025 + kick * 0.1,
        hips: [-0.01 + kick * 0.018, 0.06, 0],
        neck: [0.03 + kick * 0.012, 0.03, 0],
        armR: [-Math.PI / 2 + aimDown - lowering * 0.55 + kick * 0.02, 0.03, 0.1],
        armL: [-Math.PI / 2 + aimDown - lowering * 0.5 + 0.02, 0.03, -0.26 + lowering * 0.12],
        legR: [0.1, 0, 0.06],
        legL: [-0.12, 0, -0.06],
      };
      applyPose(zhang, zPose);
      zhang.root.position.set(0.22 + kick * 0.028, 0, 0.92 + kick * 0.035);

      // muzzle flash
      const gunVisible = lowering < 0.6;
      muzzleGlow.material.opacity = flash * 0.95;
      muzzleCore.material.opacity = flash;
      (muzzleStar.material as THREE.MeshBasicMaterial).opacity = flash;
      (muzzleStar2.material as THREE.MeshBasicMaterial).opacity = flash * 0.8;
      muzzleGlow.scale.setScalar(5.0 + flash * 7.5);
      muzzleCore.scale.setScalar(2.2 + flash * 3.0);
      muzzleStar.scale.set(0.5 + flash * 0.85, 0.75 + flash * 0.6, 1);
      muzzleStar2.scale.set((0.5 + flash * 0.85) * 0.9, (0.75 + flash * 0.6) * 0.8, 1);
      const lightLevel = Math.max(0, flash);
      flashLight.intensity = lightLevel * 150;
      void gunVisible;

      // bulbs swing from the first blast; the light and shadows follow
      const since = localTime - SHOT_TIMES[0]!;
      if (since > 0) {
        const env = Math.exp(-since * 0.55) * smooth(clamp01(since / 0.08));
        const ang = 0.21 * env * Math.sin(since * 5.2 + 0.4);
        const ang2 = 0.11 * env * Math.cos(since * 4.3 + 0.2);
        bulbPivot.rotation.z = 0.02 + ang;
        bulbPivot.rotation.x = 0.03 + ang2;
      } else {
        bulbPivot.rotation.z = 0.02 + Math.sin(time * 0.8) * 0.008;
        bulbPivot.rotation.x = 0.03 + Math.cos(time * 0.7) * 0.006;
      }
      bulbSpot.intensity = 92 + flash * 26 + Math.sin(time * 6.3) * 2.4;
      bulbFill.intensity = 8 + flash * 24;

      // bullet holes appear one by one, a fifth ragged tear after the last round
      targetHoles.forEach((h) => {
        const idx = h.userData.shotIdx as number;
        h.visible = localTime >= SHOT_TIMES[idx - 1]! + 0.04;
      });

      // dust drifts down after the first shot
      dustSprites.forEach((d) => {
        const dt = localTime - (SHOT_TIMES[0]! + 0.08 + d.delay);
        if (dt <= 0) {
          (d.sp.material as THREE.SpriteMaterial).opacity = 0;
          return;
        }
        d.sp.position.set(d.x + Math.sin(dt * 1.3 + d.delay * 9) * 0.06, d.y - dt * d.fall, d.z + Math.cos(dt + d.delay) * 0.04);
        const sc = 0.045 + Math.min(0.07, dt * 0.03);
        d.sp.scale.set(sc, sc, 1);
        (d.sp.material as THREE.SpriteMaterial).opacity = clamp01(dt * 2.5) * clamp01(1 - dt / 6.0) * 0.7;
      });

      // bundle flinch: tiny hop on each hit
      let hop = 0;
      for (const st of SHOT_TIMES) {
        const dt = localTime - st;
        if (dt >= 0 && dt < 0.3) hop = Math.max(hop, Math.exp(-dt * 18) * 0.014);
      }
      bundle.position.y = 0.79 + hop;
      bundle.rotation.z = hop * 5;
    },
    leave: () => leaveStage(group),
  };

  /* ================================================================ */
  /* SHOT 3 — the beef, the fragments, and a quiet nod                */
  /* ================================================================ */
  const testShot: Shot<FilmContext> = {
    id: "basement-test",
    start: 158,
    end: 166,
    enter: () => {
      enterStage(ctx, group, 0x0a0806, new THREE.Fog(0x0d0a08, 6, 17));
      zhang.root.position.set(0.0, 0, -0.92);
      zhang.root.rotation.y = 0.0;
      setTableMode("test");
      resetBulletProps();
      ambient.intensity = 0.64;
      coolRim.intensity = 0.55;
      fireFill.intensity = 0;
      workFill.intensity = 8;
      bulbSpot.intensity = 13;
      bulbPivot.rotation.set(0.03, 0, 0.025);
      setCamera(ctx, [0.84, 1.44, 1.32], [0.0, 1.02, 0.1], 31);
    },
    update: ({ localTime, time }) => {
      const camPos = keyframes3(localTime, [
        [0, [0.84, 1.44, 1.32]],
        [3.4, [0.56, 1.32, 0.95]],
        [5.2, [0.76, 1.56, 1.55]],
        [8, [0.9, 1.6, 1.62]],
      ]);
      const camTgt = keyframes3(localTime, [
        [0, [0.0, 1.02, 0.08]],
        [3.4, [0.18, 1.04, 0.14]],
        [5.2, [0.14, 1.34, -0.9]],
        [8, [0.12, 1.35, -0.94]],
      ]);
      setCamera(
        ctx,
        [camPos[0], camPos[1] + Math.sin(time * 0.6) * 0.008, camPos[2]],
        camTgt,
        31 - smooth(clamp01((localTime - 3.6) / 1.4)) * 3.2,
        Math.sin(time * 0.3) * 0.002,
      );

      // bulb still
      bulbPivot.rotation.z = 0.025 + Math.sin(time * 0.8) * 0.008;
      bulbSpot.intensity = 13 + Math.sin(time * 6.3) * 0.5;

      // Zhang lifts his palm of fragments, looks at them, gives one small nod
      const liftU = smooth(clamp01((localTime - 3.3) / 1.1));
      const nod = Math.sin(clamp01((localTime - 5.2) / 1.5) * Math.PI);
      const zPose: Pose = {
        lift: -4.2 + Math.sin(localTime * 1.0) * 0.03,
        legR: [-1.45, 0, 0.02],
        legL: [-1.45, 0, -0.02],
        hips: [0.16 - liftU * 0.05, 0, 0],
        neck: [0.34 + liftU * 0.02 + nod * 0.08, 0.04 - liftU * 0.03, 0],
        armR: [-1.1 - liftU * 0.12, 0.06, 0.3 - liftU * 0.05],
        armL: [-1.05 - liftU * 0.1, -0.04, -0.08],
      };
      applyPose(zhang, zPose);

      // fragments rise from the beef to his palm
      const rise = smooth(clamp01((localTime - 2.9) / 1.3));
      fragGroup.position.set(lerp(0.26, 0.25, rise), lerp(0.055, 0.12, rise), lerp(0.16, 0.1, rise));
      fragGroup.rotation.y = rise * 0.25;
      fragGroup.scale.setScalar(1 - rise * 0.05);
    },
    leave: () => leaveStage(group),
  };

  return [makeShot, fireShot, testShot];
}

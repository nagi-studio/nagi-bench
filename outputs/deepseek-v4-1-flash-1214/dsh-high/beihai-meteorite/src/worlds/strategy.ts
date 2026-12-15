import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { voxelSphere } from "@agentbench/voxel-kit";
import { applyPose, type Figure, type Pose } from "@agentbench/voxel-kit";
import type { FilmContext } from "../context";
import {
  addEarthHalo,
  addGlow,
  addSun,
  box,
  clamp01,
  displayTexture,
  earthMesh,
  easeInOut,
  keyframes3,
  lerp,
  lum,
  mat,
  metal,
  metalPanelTexture,
  plane,
  radialTexture,
  smooth,
  starsMesh,
  texMat,
  voxelMat,
} from "../art";
import { getClothesTexture, makeFigure } from "../characters";
import { addAmbient, addDirectional, addPoint, addSpot, enterStage, leaveStage, setCamera } from "./util";

function holoEarthGeometry(): THREE.BufferGeometry {
  return voxelSphere(
    9,
    (x, y, z, d) => {
      if (d > 0.95 + 0.04 * Math.sin(x * 1.7 + y * 1.3)) return null;
      const n = Math.sin(x * 1.2 + z * 0.9) + Math.cos(y * 1.4 + x * 0.7);
      if (n > 0.85) return 0xb8f6ff;
      if (n > 0.25) return 0x51d8f2;
      if (n > -0.6) return 0x2288b8;
      return 0x0f4a70;
    },
    { voxel: 0.06 },
  );
}

export function createStrategyWorld(ctx: FilmContext): Shot<FilmContext>[] {
  const group = new THREE.Group();
  group.name = "world:strategy";
  group.visible = false;
  ctx.scene.add(group);

  const ROOM = { xMin: -8, xMax: 8, zMin: -5.5, zMax: 5.0, h: 4.6 };

  /* ---------------- architecture ---------------- */
  const panelTex = metalPanelTexture("#131c28", "#0b121b", "#2a3a4e");
  const floor = plane(group, 17, 12, 0, 0, -0.2, texMat(panelTex, [8, 6], { roughness: 0.34, metalness: 0.62, color: 0x9fb4c8 }), { rx: -Math.PI / 2 });
  floor.receiveShadow = true;
  // thin glowing seams set into the floor
  const seamMat = lum(0x46d8ff, 1.6, 0x12303a);
  for (const z of [1.2, 3.0]) box(group, 12.5, 0.012, 0.035, 0, 0.012, z, seamMat);
  box(group, 0.035, 0.012, 8.0, -5.5, 0.012, -1.2, seamMat);
  box(group, 0.035, 0.012, 8.0, 5.5, 0.012, -1.2, seamMat);

  // ceiling
  box(group, 17, 0.2, 12, 0, ROOM.h, -0.2, mat(0x090f17, { roughness: 0.85 }));
  for (let i = 0; i < 5; i++) {
    box(group, 0.28, 0.32, 11, -6.8 + i * 3.4, ROOM.h - 0.24, -0.2, mat(0x101822, { roughness: 0.8 }));
  }
  for (let i = 0; i < 4; i++) {
    box(group, 3.6, 0.045, 0.16, -5.2 + i * 3.5, ROOM.h - 0.42, -1.2 + (i % 2) * 0.1, lum(0xbfe6ff, 1.65, 0x6d8796));
  }

  // side walls (dark acoustic panels)
  const wallMat = mat(0x111a25, { roughness: 0.82, metalness: 0.1 });
  box(group, 0.3, ROOM.h, 12, ROOM.xMin - 0.15, ROOM.h / 2, -0.2, wallMat, { receive: true });
  box(group, 0.3, ROOM.h, 12, ROOM.xMax + 0.15, ROOM.h / 2, -0.2, wallMat, { receive: true });
  // wall ribs
  for (const x of [ROOM.xMin + 0.12, ROOM.xMax - 0.12]) {
    for (let z = -5; z <= 4.5; z += 1.6) {
      box(group, 0.22, ROOM.h, 0.16, x, ROOM.h / 2, z, metal(0x1c2938, { roughness: 0.55, metalness: 0.5 }));
    }
  }

  // back wall with a panoramic window
  const backWallMat = mat(0x0d151f, { roughness: 0.84, metalness: 0.06 });
  box(group, 2.6, ROOM.h, 0.3, -6.7, ROOM.h / 2, ROOM.zMin - 0.15, backWallMat);
  box(group, 2.6, ROOM.h, 0.3, 6.7, ROOM.h / 2, ROOM.zMin - 0.15, backWallMat);
  box(group, 12.4, 1.18, 0.3, 0, 0.59, ROOM.zMin - 0.15, backWallMat);
  box(group, 12.4, 0.36, 0.3, 0, ROOM.h - 0.18, ROOM.zMin - 0.15, backWallMat);
  // window frame and mullions
  const frameMetal = metal(0x263444, { roughness: 0.42, metalness: 0.65 });
  box(group, 11.0, 0.16, 0.34, 0, 1.2, ROOM.zMin + 0.02, frameMetal);
  box(group, 11.0, 0.16, 0.34, 0, 4.32, ROOM.zMin + 0.02, frameMetal);
  for (const x of [-5.4, -1.8, 1.8, 5.4]) {
    box(group, 0.16, 3.2, 0.34, x, 2.76, ROOM.zMin + 0.02, frameMetal);
  }
  // glass sheen
  plane(group, 10.8, 3.05, 0, 2.76, ROOM.zMin - 0.04, new THREE.MeshBasicMaterial({ color: 0x4b8fc0, transparent: true, opacity: 0.055, depthWrite: false, toneMapped: false }));

  /* ---------------- space beyond the window ---------------- */
  const space = new THREE.Group();
  group.add(space);
  space.add(starsMesh(17, 1400));
  const earth = earthMesh(13.2, { emissive: 0x0a1a2c, emissiveIntensity: 0.8 });
  earth.position.set(2.6, -9.8, -33);
  earth.rotation.set(0.15, 0.8, 0.95);
  space.add(earth);
  addEarthHalo(space, 13.2, [2.6, -9.8, -33.2]);
  const sun = addSun(space, [-9.5, 5.2, -31], 8.0);
  sun.scale.setScalar(1.25);
  addGlow(space, 2.6, -9.8, -33.5, 0x2d66c8, 37, 0.3, { depthTest: true, order: -2 });

  // cool sunlit face on Earth
  addDirectional(group, 0xffd5a6, 2.4, [-9.5, 5.2, -31], [2.6, -9.8, -33]);
  // cool spill from the window
  const windowLight = addDirectional(group, 0x6fa8ff, 0.95, [3, 4.2, -9], [0.2, 1.1, -0.8]);
  void windowLight;

  /* ---------------- wall displays ---------------- */
  const programTex = displayTexture(
    720,
    420,
    [
      { text: "增援未来计划", x: 44, y: 64, size: 52, color: "#e9f7ff", font: "cn", weight: 700, spacing: 6 },
      { text: "REINFORCEMENT PROGRAM", x: 46, y: 112, size: 19, color: "#58c8e6", font: "mono", weight: 500, spacing: 3 },
      { text: "第一特遣队", x: 46, y: 186, size: 30, color: "#ffd08a", font: "cn", weight: 600 },
      { text: "30 名军官 · 指挥官 章北海", x: 46, y: 232, size: 26, color: "#c5d8e4", font: "cn", weight: 400 },
      { text: "冬眠前 · 太空实习 12 个月", x: 46, y: 278, size: 26, color: "#c5d8e4", font: "cn", weight: 400 },
      { text: "目标：恒星际舰队指挥骨干", x: 46, y: 340, size: 22, color: "#7fa3b8", font: "cn", weight: 400 },
    ],
    { bg: "#06111c", border: "#2b5a72", grid: true, accent: "#4bd2f0" },
  );
  const progressTex = displayTexture(
    720,
    420,
    [
      { text: "太空舰队 · 建设进度", x: 44, y: 58, size: 40, color: "#e9f7ff", font: "cn", weight: 700, spacing: 3 },
      { text: "太空电梯", x: 46, y: 132, size: 27, color: "#bcd3df", font: "cn", weight: 500 },
      { text: "已建成", x: 640, y: 132, size: 25, color: "#7ee6b0", font: "cn", weight: 600, align: "right" },
      { text: "可控核聚变", x: 46, y: 188, size: 27, color: "#bcd3df", font: "cn", weight: 500 },
      { text: "已突破", x: 640, y: 188, size: 25, color: "#7ee6b0", font: "cn", weight: 600, align: "right" },
      { text: "太空船坞", x: 46, y: 244, size: 27, color: "#bcd3df", font: "cn", weight: 500 },
      { text: "3%", x: 640, y: 244, size: 25, color: "#ffc56e", font: "mono", weight: 600, align: "right" },
      { text: "循环生态系统", x: 46, y: 300, size: 27, color: "#bcd3df", font: "cn", weight: 500 },
      { text: "研发中", x: 640, y: 300, size: 25, color: "#ffc56e", font: "cn", weight: 600, align: "right" },
      { text: "恒星际飞船", x: 46, y: 356, size: 27, color: "#bcd3df", font: "cn", weight: 500 },
      { text: "0%", x: 640, y: 356, size: 25, color: "#ff8e6e", font: "mono", weight: 600, align: "right" },
    ],
    { bg: "#06111c", border: "#2b5a72", grid: true, accent: "#ffbe6a" },
  );
  const abyssTex = displayTexture(
    512,
    360,
    [
      { text: "技术深渊", x: 36, y: 58, size: 38, color: "#ffd28e", font: "cn", weight: 700, spacing: 4 },
      { text: "100", x: 250, y: 180, size: 150, color: "#ffb65e", font: "mono", weight: 700, align: "center" },
      { text: "年 · 仅技术准备", x: 256, y: 286, size: 25, color: "#a9c5d4", font: "cn", weight: 400, align: "center" },
      { text: "资源消耗 → 生活水平倒退一个世纪", x: 256, y: 330, size: 19, color: "#7696a8", font: "cn", weight: 400, align: "center" },
    ],
    { bg: "#0c1017", border: "#5b4a2e", grid: true, accent: "#ffb65e" },
  );

  const screenMatA = new THREE.MeshBasicMaterial({ map: programTex, toneMapped: false });
  const screenMatB = new THREE.MeshBasicMaterial({ map: progressTex, toneMapped: false });
  const screenMatC = new THREE.MeshBasicMaterial({ map: abyssTex, toneMapped: false });

  // right wall, facing into the room (-X)
  box(group, 0.12, 2.55, 4.5, 7.78, 2.56, -1.7, mat(0x05090f, { roughness: 0.6 }));
  plane(group, 4.2, 2.25, 7.7, 2.58, -1.7, screenMatA, { ry: -Math.PI / 2 });
  addGlow(group, 7.45, 2.5, -1.7, 0x3fb8e0, 3.8, 0.18, { depthTest: true, sx: 0.25, sy: 1.0 });

  // left wall, facing into the room (+X)
  box(group, 0.12, 2.55, 4.5, -7.78, 2.56, -1.7, mat(0x05090f, { roughness: 0.6 }));
  plane(group, 4.2, 2.25, -7.7, 2.58, -1.7, screenMatB, { ry: Math.PI / 2 });
  addGlow(group, -7.45, 2.5, -1.7, 0x3fb8e0, 3.8, 0.16, { depthTest: true, sx: 0.25, sy: 1.0 });

  // narrow screen beside the window on the left
  box(group, 2.9, 1.86, 0.1, -6.55, 2.78, ROOM.zMin + 0.12, mat(0x05090f, { roughness: 0.6 }));
  plane(group, 2.66, 1.62, -6.55, 2.78, ROOM.zMin + 0.18, screenMatC);

  /* ---------------- command table & hologram ---------------- */
  const table = new THREE.Group();
  table.position.set(0, 0, -1.15);
  group.add(table);
  const tableTopMat = metal(0x131c26, { roughness: 0.34, metalness: 0.72 });
  box(table, 5.2, 0.18, 2.0, 0, 1.04, 0, tableTopMat, { cast: true, receive: true });
  box(table, 5.0, 0.08, 1.8, 0, 1.15, 0, mat(0x0b1118, { roughness: 0.28, metalness: 0.5 }));
  // glowing inlays
  box(table, 4.6, 0.018, 0.035, 0, 1.2, 0.84, lum(0x5be2ff, 1.9, 0x164450));
  box(table, 4.6, 0.018, 0.035, 0, 1.2, -0.84, lum(0x5be2ff, 1.9, 0x164450));
  box(table, 0.035, 0.018, 1.7, -2.3, 1.2, 0, lum(0x5be2ff, 1.9, 0x164450));
  box(table, 0.035, 0.018, 1.7, 2.3, 1.2, 0, lum(0x5be2ff, 1.9, 0x164450));
  // pedestal
  box(table, 2.4, 0.95, 1.1, 0, 0.475, 0, mat(0x0d141d, { roughness: 0.6, metalness: 0.35 }));
  box(table, 3.3, 0.25, 0.5, 0, 0.14, 0, metal(0x1a2532, { roughness: 0.5, metalness: 0.6 }));
  // projector ring
  const ringMat = lum(0x57ddff, 2.2, 0x175368);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    box(table, 0.28, 0.035, 0.08, Math.cos(a) * 0.6, 1.19, 0.3 + Math.sin(a) * 0.6 * 0.55, ringMat, { ry: -a });
  }
  // data pads on the table
  const pads: Array<[number, number, string, string]> = [
    [-1.7, 0.45, "指挥链", "CHAIN"],
    [1.7, 0.45, "冬眠队列", "30 / 30"],
    [-1.7, -0.45, "资源", "−18.4%"],
    [1.7, -0.45, "优先级", "A-01"],
  ];
  pads.forEach(([px, pz, label, value], i) => {
    const tex = displayTexture(
      160,
      100,
      [
        { text: label, x: 12, y: 28, size: 20, color: "#7fd4e8", font: "cn", weight: 500 },
        { text: value, x: 12, y: 66, size: 23, color: "#f0d7a4", font: i === 2 ? "mono" : "cn", weight: 600 },
      ],
      { bg: "#07121a", border: "#1f4d60", accent: "#4bd2f0" },
    );
    const pad = plane(table, 0.62, 0.38, px, 1.204, pz, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), { rx: -Math.PI / 2, ry: 0 });
    pad.rotation.z = 0;
  });

  // hologram globe
  const holo = new THREE.Group();
  holo.position.set(0, 1.95, -1.15);
  group.add(holo);
  const holoGeo = holoEarthGeometry();
  const holoMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.92, toneMapped: false });
  const holoGlobe = new THREE.Mesh(holoGeo, holoMat);
  holo.add(holoGlobe);
  // thin orbital rings made of little bars
  const orbitMat = new THREE.MeshBasicMaterial({ color: 0x89ebff, transparent: true, opacity: 0.8, toneMapped: false });
  for (let ring = 0; ring < 2; ring++) {
    const orbit = new THREE.Group();
    orbit.rotation.set(ring === 0 ? 0.98 : 0.35, ring === 0 ? 0.2 : 1.0, ring === 0 ? 0.1 : 0.5);
    holo.add(orbit);
    for (let i = 0; i < 30; i++) {
      const a = (i / 30) * Math.PI * 2;
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.012, ring === 0 ? 0.12 : 0.07), orbitMat);
      b.position.set(Math.cos(a) * (0.64 + ring * 0.08), Math.sin(a) * (0.64 + ring * 0.08), 0);
      b.rotation.z = a + Math.PI / 2;
      orbit.add(b);
    }
  }
  // tiny station marker on the upper ring: space elevator as a bright vertical thread
  const marker = new THREE.Group();
  marker.position.set(0.44, 0.46, 0.12);
  orbitMat.clone();
  const stationRing = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.1), new THREE.MeshBasicMaterial({ color: 0xffd27f, toneMapped: false }));
  marker.add(stationRing);
  const elevatorThread = new THREE.Mesh(new THREE.BoxGeometry(0.012, 1.2, 0.012), new THREE.MeshBasicMaterial({ color: 0xffe2a8, transparent: true, opacity: 0.65, toneMapped: false }));
  elevatorThread.position.set(0, -0.5, 0);
  marker.add(elevatorThread);
  holo.add(marker);

  // projector beam: a few translucent fan planes plus a soft glow
  const beamMat = new THREE.MeshBasicMaterial({ color: 0x4bd6ff, transparent: true, opacity: 0.055, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  for (let i = 0; i < 4; i++) {
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.8), beamMat);
    beam.position.set(0, 1.55, -1.15);
    beam.rotation.y = (i / 4) * Math.PI;
    group.add(beam);
  }
  addGlow(group, 0, 1.88, -1.12, 0x41c8ff, 2.1, 0.35, { depthTest: true, sy: 0.9 });
  addGlow(group, 0, 1.24, -1.15, 0x5be2ff, 1.5, 0.4, { depthTest: true, sy: 0.3 });

  // floating data motes around the hologram
  const moteGeo = new THREE.BufferGeometry();
  const motePositions = new Float32Array(42 * 3);
  for (let i = 0; i < 42; i++) {
    const a = i * 2.39996;
    const rr = 0.35 + ((i * 37) % 100) / 100 * 0.55;
    motePositions[i * 3] = Math.cos(a) * rr;
    motePositions[i * 3 + 1] = -0.1 + (((i * 53) % 100) / 100) * 1.0;
    motePositions[i * 3 + 2] = Math.sin(a) * rr * 0.55;
  }
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      color: 0x8fe8ff,
      size: 0.05,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      map: radialTexture("rgba(255,255,255,0.9)", "rgba(255,255,255,0.05)", 64),
      toneMapped: false,
    }),
  );
  motes.position.set(0, 1.95, -1.15);
  group.add(motes);

  // holo side panels hovering above the table
  const sidePanelTex = (title: string, a: string, b: string) =>
    displayTexture(
      256,
      160,
      [
        { text: title, x: 18, y: 34, size: 27, color: "#bcefff", font: "cn", weight: 600, spacing: 2 },
        { text: a, x: 18, y: 82, size: 19, color: "#7fb9cf", font: "mono", weight: 500 },
        { text: b, x: 18, y: 116, size: 19, color: "#e8c68c", font: "mono", weight: 500 },
      ],
      { bg: "#081621", border: "#2b6a82", accent: "#4bd2f0" },
    );
  const panelMatA = new THREE.MeshBasicMaterial({ map: sidePanelTex("第一特遣队", "30 OFFICERS", "T-30 DAYS"), transparent: true, opacity: 0.88, toneMapped: false, side: THREE.DoubleSide });
  const panelMatB = new THREE.MeshBasicMaterial({ map: sidePanelTex("恒星际飞船", "FUSION DRIVE", "STATUS: 0%"), transparent: true, opacity: 0.88, toneMapped: false, side: THREE.DoubleSide });
  const holoPanelA = plane(group, 0.92, 0.58, -1.35, 2.42, -1.55, panelMatA, { ry: 0.25 });
  const holoPanelB = plane(group, 0.92, 0.58, 1.42, 2.32, -1.7, panelMatB, { ry: -0.3 });

  /* ---------------- lights ---------------- */
  addAmbient(group, 0x33465c, 0.88);
  const key = addSpot(group, 0xffd2a0, 190, [2.2, 4.35, 3.2], [0.3, 1.05, -1.2], 0.6, 0.8, 16, true);
  key.castShadow = true;
  const warmFill = addPoint(group, 0xffb66e, 20, [-3.4, 2.9, 1.2], 10, 2);
  void warmFill;
  const rim = addPoint(group, 0x6fb4ff, 26, [-2.0, 2.8, -4.6], 12, 2);
  void rim;
  addPoint(group, 0x54dcff, 18, [0, 1.95, -1.0], 7.5, 2);
  const holoLight = group.children[group.children.length - 1] as THREE.PointLight;

  /* ---------------- figures ---------------- */
  const zhang = makeFigure("zhang", getClothesTexture("zhangUniform"), { heightM: 1.83, castShadow: true });
  group.add(zhang.root);
  const chang = makeFigure("chang", getClothesTexture("changUniform"), { heightM: 1.79, castShadow: true });
  group.add(chang.root);

  zhang.root.position.set(1.38, 0, 0.12);
  zhang.root.rotation.y = -2.12;
  chang.root.position.set(-0.86, 0, -1.28);
  chang.root.rotation.y = 0.52;

  let updateEarthRot = 0;

  return [
    {
      id: "strategy",
      start: 75,
      end: 103,
      enter: () => {
        enterStage(ctx, group, 0x050a12, null);
        zhang.root.position.set(1.38, 0, 0.12);
        zhang.root.rotation.y = -2.12;
        chang.root.position.set(-0.86, 0, -1.28);
        chang.root.rotation.y = 0.52;
        setCamera(ctx, [-3.1, 1.96, 5.5], [-0.12, 1.68, -1.7], 37);
      },
      update: ({ localTime, time }) => {
        // camera arcs slowly around the table, settling between the two men
        const camPos = keyframes3(localTime, [
          [0, [-3.1, 1.96, 5.5]],
          [13, [-2.2, 1.82, 4.95]],
          [21, [-1.32, 1.72, 4.4]],
          [28, [-0.72, 1.68, 3.9]],
        ]);
        const camTgt = keyframes3(localTime, [
          [0, [-0.15, 1.72, -1.8]],
          [13, [-0.05, 1.62, -1.55]],
          [21, [0.2, 1.6, -1.35]],
          [28, [0.4, 1.68, -1.2]],
        ]);
        setCamera(
          ctx,
          [camPos[0], camPos[1] + Math.sin(time * 0.47) * 0.015, camPos[2]],
          camTgt,
          lerp(37, 34.2, smooth(clamp01(localTime / 28))),
          Math.sin(time * 0.28) * 0.0025,
        );

        // ---------- Chang Weisi ----------
        const orderU = smooth(clamp01((localTime - 14.3) / 0.7));
        const gesture = Math.sin(clamp01((localTime - 0.6) / 5.6) * Math.PI);
        const settle = smooth(clamp01((localTime - 19.2) / 1.2));
        const cNeckYaw = lerp(0.24 + Math.sin(localTime * 0.45) * 0.06, 0.1, orderU);
        const changPose: Pose = {
          lift: Math.sin(localTime * 1.2) * 0.055,
          hips: [0.02, 0.02 - settle * 0.08, 0],
          neck: [0.03 + settle * 0.03 + Math.sin(localTime * 0.7) * 0.018, cNeckYaw, 0],
          armR: [
            lerp(0.28, -0.92, Math.max(gesture * 0.9, orderU * 0.85)) + Math.sin(localTime * 0.9) * 0.025,
            0,
            lerp(0.12, -0.35, Math.max(gesture * 0.8, orderU * 0.5)),
          ],
          armL: [0.24, 0, -0.12],
          legR: [0, 0, 0],
          legL: [0, 0, 0],
        };
        applyPose(chang, changPose);

        // ---------- Zhang Beihai ----------
        const speakU = smooth(clamp01((localTime - 19.3) / 0.8));
        const stepU = easeInOut(clamp01((localTime - 19.2) / 1.4));
        zhang.root.position.set(1.38 - stepU * 0.12, 0, 0.12 - stepU * 0.24);
        zhang.root.rotation.y = -2.12 + stepU * 0.06;
        const lookOut = smooth(clamp01((localTime - 26.4) / 1.5));
        const zPose: Pose = {
          lift: -0.18 + Math.sin(localTime * 1.15) * 0.028,
          hips: [0.015 - speakU * 0.035, 0.06 - speakU * 0.06, 0],
          neck: [
            0.02 - lookOut * 0.05 + speakU * 0.02,
            lerp(0.04 + Math.sin(localTime * 0.36) * 0.035, 0.16 + Math.sin(localTime * 1.8) * 0.03, speakU) - lookOut * 0.1,
            0,
          ],
          armR: [lerp(0.24, 0.06, speakU), 0, lerp(0.12, 0.05, speakU)],
          armL: [lerp(0.24, 0.08, speakU), 0, lerp(-0.12, -0.05, speakU)],
          legR: [0, 0, 0],
          legL: [0, 0, 0],
        };
        applyPose(zhang, zPose);

        // ---------- hologram & environment ----------
        updateEarthRot += 0.016;
        holoGlobe.rotation.y = localTime * 0.24;
        holoGlobe.rotation.x = 0.18 + Math.sin(localTime * 0.3) * 0.04;
        holo.position.y = 1.95 + Math.sin(localTime * 0.9) * 0.035;
        marker.rotation.y = -localTime * 0.45;
        motes.rotation.y = localTime * 0.16;
        motes.position.y = 1.95 + Math.sin(localTime * 0.9 + 0.6) * 0.05;
        holoPanelA.position.y = 2.42 + Math.sin(localTime * 0.7) * 0.03;
        holoPanelB.position.y = 2.32 + Math.sin(localTime * 0.7 + 1.2) * 0.03;
        (holoMat as THREE.MeshBasicMaterial).opacity = 0.86 + Math.sin(localTime * 2.2) * 0.05;
        holoLight.intensity = 16 + Math.sin(localTime * 2.4) * 2.5 + gesture * 4;
        earth.rotation.y = 0.8 + localTime * 0.008;
        // projector beam shimmer
        beamMat.opacity = 0.05 + Math.sin(localTime * 3.1) * 0.012;
        void updateEarthRot;
      },
      leave: () => leaveStage(group),
    },
  ];
}

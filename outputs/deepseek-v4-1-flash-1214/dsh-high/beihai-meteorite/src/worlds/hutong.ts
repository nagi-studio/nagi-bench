import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { applyPose, idle, lerpPose, walk } from "@agentbench/voxel-kit";
import type { FilmContext } from "../context";
import {
  addGlow,
  box,
  brickTexture,
  canvasTexture,
  clamp01,
  displayTexture,
  easeInOut,
  gradientTexture,
  keyframes,
  keyframes3,
  lerp,
  mat,
  metal,
  plane,
  rng,
  smooth,
  stoneTexture,
  texMat,
  woodTexture,
} from "../art";
import { getClothesTexture, makeFigure } from "../characters";
import { addAmbient, addDirectional, addPoint, enterStage, leaveStage, setCamera } from "./util";

interface Leaf {
  mesh: THREE.Mesh;
  x: number;
  z: number;
  phase: number;
  speed: number;
  sway: number;
  spin: number;
}

export function createHutongWorld(ctx: FilmContext): Shot<FilmContext>[] {
  const group = new THREE.Group();
  group.name = "world:hutong";
  group.visible = false;
  ctx.scene.add(group);

  /* ---------------- textures ---------------- */
  const brickTex = brickTexture("#5c5f61", "#6f7273", "#3f4142");
  const brickDarkTex = brickTexture("#44474a", "#55585b", "#303234");
  const groundTex = stoneTexture("#4f5357", "#64686c", "#3a3d40");
  const redWoodTex = woodTexture("#7a2f22", "#562018", "#964231");
  const darkWoodTex = woodTexture("#3d2b1d", "#2a1d13", "#59402b");

  /* ---------------- ground and sky ---------------- */
  const groundMat = texMat(groundTex, [5, 10], { roughness: 0.88, metalness: 0.04 });
  const ground = plane(group, 8, 18, 0.1, 0, 3.3, groundMat, { rx: -Math.PI / 2 });
  ground.receiveShadow = true;

  // a strip of old stone paving in front of the gate
  for (let i = 0; i < 3; i++) {
    box(group, 2.6, 0.045, 0.5, 0.0, 0.024, -3.1 + i * 0.62, texMat(groundTex, [1.5, 0.4], { roughness: 0.86 }), { receive: true });
  }

  const skyTex = gradientTexture([
    [0, "#0a1730"],
    [0.42, "#223757"],
    [0.68, "#6c5560"],
    [0.86, "#b57a5e"],
    [1, "#dc9a63"],
  ]);
  const sky = plane(group, 70, 30, 0, 10.5, -18, new THREE.MeshBasicMaterial({ map: skyTex, depthWrite: false, toneMapped: false }));
  sky.renderOrder = -10;

  // soft violet clouds low over the roofs
  addGlow(group, -10, 9.5, -16.5, 0x8a6c8f, 20, 0.3, { depthTest: false, order: -9, sx: 2.4, sy: 0.45 });
  addGlow(group, 8, 8.4, -16.5, 0xd08e6e, 18, 0.28, { depthTest: false, order: -9, sx: 2.8, sy: 0.4 });

  /* ---------------- side walls ---------------- */
  const leftWallMat = texMat(brickDarkTex, [10, 2], { roughness: 0.94 });
  const rightWallMat = texMat(brickTex, [10, 2.2], { roughness: 0.94 });
  const leftWall = box(group, 0.5, 3.15, 17.5, -3.5, 1.575, 3.7, leftWallMat, { receive: true, cast: true });
  const rightWall = box(group, 0.5, 3.5, 17.5, 3.65, 1.75, 3.7, rightWallMat, { receive: true, cast: true });
  leftWall.name = "alley-wall-left";
  rightWall.name = "alley-wall-right";

  // wall feet and inner plinth course
  box(group, 0.14, 0.5, 17.5, -3.2, 0.25, 3.7, texMat(brickDarkTex, [11, 0.5], { roughness: 0.95 }), { receive: true });
  box(group, 0.14, 0.6, 17.5, 3.35, 0.3, 3.7, texMat(brickDarkTex, [11, 0.6], { roughness: 0.95 }), { receive: true });

  // grey tile caps on both walls
  const tileMat = mat(0x2d3136, { roughness: 0.72, metalness: 0.06 });
  const tileEdgeMat = mat(0x454b52, { roughness: 0.64, metalness: 0.1 });
  for (let i = 0; i < 34; i++) {
    const z = -4.3 + i * 0.5;
    box(group, 0.82, 0.11, 0.42, -3.42, 3.2 + (i % 2) * 0.015, z, i % 3 === 0 ? tileEdgeMat : tileMat, { rz: -0.24, cast: false, receive: false });
    box(group, 0.82, 0.11, 0.42, 3.57, 3.55 + (i % 2) * 0.015, z, i % 3 === 0 ? tileEdgeMat : tileMat, { rz: 0.24, cast: false });
  }
  // ridge lines
  box(group, 0.2, 0.14, 17.4, -3.18, 3.35, 3.7, tileEdgeMat);
  box(group, 0.2, 0.14, 17.4, 3.33, 3.7, 3.7, tileEdgeMat);

  /* ---------------- gate wall ---------------- */
  const backMat = texMat(brickTex, [2.6, 2.4], { roughness: 0.94 });
  const backWallZ = -4.35;
  // wall pieces around the doorway
  box(group, 3.5, 3.85, 0.5, -2.82, 1.925, backWallZ, backMat, { receive: true, cast: true });
  box(group, 3.5, 3.85, 0.5, 2.82, 1.925, backWallZ, backMat, { receive: true, cast: true });
  box(group, 2.35, 1.2, 0.5, 0, 3.25, backWallZ, backMat, { receive: true, cast: true });
  // stone plinth
  box(group, 9.4, 0.55, 0.16, 0, 0.275, backWallZ + 0.3, texMat(brickDarkTex, [5, 0.5], { roughness: 0.95 }), { receive: true });

  // roof over the gate
  const roofBase = box(group, 9.8, 0.26, 1.5, 0, 4.02, backWallZ + 0.08, mat(0x252a30, { roughness: 0.8 }), { cast: false });
  roofBase.receiveShadow = true;
  for (let i = 0; i < 20; i++) {
    const x = -4.65 + i * 0.49;
    box(group, 0.42, 0.14, 1.35, x, 4.16, backWallZ + 0.12, i % 3 === 0 ? tileEdgeMat : tileMat, { ry: 0.03 * (i % 2 === 0 ? 1 : -1), rx: 0.12 });
  }
  box(group, 10.1, 0.14, 0.22, 0, 4.38, backWallZ - 0.42, tileEdgeMat, { rx: -0.2 });
  box(group, 10.1, 0.14, 0.22, 0, 4.2, backWallZ + 0.66, tileEdgeMat, { rx: 0.25 });

  // red doorway frame
  const redMat = texMat(redWoodTex, [0.4, 2.2], { roughness: 0.66, metalness: 0.04 });
  const redPostMat = mat(0x581b15, { roughness: 0.62 });
  box(group, 0.18, 2.95, 0.26, -1.17, 1.5, backWallZ + 0.34, redPostMat, { cast: true });
  box(group, 0.18, 2.95, 0.26, 1.17, 1.5, backWallZ + 0.34, redPostMat, { cast: true });
  box(group, 2.7, 0.2, 0.3, 0, 2.94, backWallZ + 0.34, redPostMat, { cast: true });
  box(group, 2.5, 0.15, 0.34, 0, 2.72, backWallZ + 0.3, mat(0x35110d, { roughness: 0.7 }));
  // stone threshold
  box(group, 2.34, 0.1, 0.42, 0, 0.05, backWallZ + 0.36, mat(0x60646a, { roughness: 0.9 }), { receive: true });
  // door plaque
  const plaqueTex = displayTexture(
    256,
    96,
    [
      { text: "听雨巷 17", x: 128, y: 42, size: 40, color: "#e3bb78", align: "center", font: "cn", weight: 600, spacing: 3 },
      { text: "私家收藏 · 陨石", x: 128, y: 76, size: 19, color: "#b99a6f", align: "center", font: "cn", weight: 400, spacing: 2 },
    ],
    { bg: "#21150f", border: "#8c6a3c" },
  );
  const plaque = plane(group, 1.0, 0.38, 0, 3.42, backWallZ + 0.262, new THREE.MeshBasicMaterial({ map: plaqueTex, toneMapped: false }));
  void plaque;

  // warm interior card behind the door
  const interiorTex = canvasTexture(128, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#ffd08a");
    g.addColorStop(0.45, "#e59a4d");
    g.addColorStop(1, "#7d4522");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    const rg = c.createRadialGradient(w * 0.5, h * 0.38, 2, w * 0.5, h * 0.38, w * 0.65);
    rg.addColorStop(0, "rgba(255,244,214,0.95)");
    rg.addColorStop(1, "rgba(255,170,80,0)");
    c.fillStyle = rg;
    c.fillRect(0, 0, w, h);
  });
  const interiorCard = plane(group, 2.5, 3.1, 0, 1.55, backWallZ - 0.55, new THREE.MeshBasicMaterial({ map: interiorTex, toneMapped: false }));
  interiorCard.renderOrder = -1;

  // door leaves
  const doorMat = new THREE.MeshStandardMaterial({
    map: (() => {
      const t = redWoodTex.clone();
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(0.7, 2.4);
      t.needsUpdate = true;
      return t;
    })(),
    roughness: 0.62,
    metalness: 0.04,
  });
  const leafW = 1.08;
  const leafH = 2.66;
  const brassMat = metal(0xc8a05a, { roughness: 0.32 });
  function makeLeaf(side: 1 | -1): THREE.Group {
    const hinge = new THREE.Group();
    hinge.position.set(side * 1.08, 0.08, backWallZ + 0.3);
    const leaf = new THREE.Group();
    leaf.position.x = -side * leafW * 0.5;
    hinge.add(leaf);
    box(leaf, leafW, leafH, 0.1, 0, leafH / 2, 0, doorMat, { cast: true, receive: true });
    // panel borders
    box(leaf, leafW - 0.16, 0.06, 0.13, 0, leafH - 0.16, 0, mat(0x3f1511, { roughness: 0.6 }));
    box(leaf, leafW - 0.16, 0.06, 0.13, 0, 0.16, 0, mat(0x3f1511, { roughness: 0.6 }));
    box(leaf, 0.06, leafH - 0.32, 0.13, -leafW / 2 + 0.1, leafH / 2, 0, mat(0x3f1511, { roughness: 0.6 }));
    box(leaf, 0.06, leafH - 0.32, 0.13, leafW / 2 - 0.1, leafH / 2, 0, mat(0x3f1511, { roughness: 0.6 }));
    // brass studs in a 3x5 grid
    for (let cx = 0; cx < 3; cx++) {
      for (let ry = 0; ry < 5; ry++) {
        const px = -leafW / 2 + 0.24 + cx * 0.3;
        const py = 0.45 + ry * 0.46;
        box(leaf, 0.055, 0.055, 0.05, px, py, 0.07, brassMat, { rz: Math.PI / 4 });
      }
    }
    // ring handle
    const ring = new THREE.Group();
    ring.position.set(side * -leafW * 0.32, 1.25, 0.1);
    box(ring, 0.14, 0.04, 0.04, 0, 0.06, 0, brassMat);
    box(ring, 0.035, 0.16, 0.035, -0.06, 0, 0, brassMat);
    box(ring, 0.035, 0.16, 0.035, 0.06, 0, 0, brassMat);
    box(ring, 0.14, 0.035, 0.035, 0, -0.08, 0, brassMat);
    leaf.add(ring);
    group.add(hinge);
    return hinge;
  }
  const leftLeaf = makeLeaf(-1);
  const rightLeaf = makeLeaf(1);
  // start slightly ajar with warm light escaping
  leftLeaf.rotation.y = -0.05;
  rightLeaf.rotation.y = 0.05;

  /* ---------------- lantern ---------------- */
  box(group, 0.07, 0.07, 0.92, -3.15, 2.95, 2.25, mat(0x231a13, { roughness: 0.8 }));
  box(group, 0.04, 0.32, 0.04, -2.76, 2.76, 2.25, mat(0x1e1712, { roughness: 0.8 }));
  const lantern = new THREE.Group();
  lantern.position.set(-2.76, 2.34, 2.25);
  group.add(lantern);
  const lanternMat = new THREE.MeshStandardMaterial({ color: 0xd8451f, emissive: 0xff5a1f, emissiveIntensity: 2.0, roughness: 0.6 });
  box(lantern, 0.34, 0.44, 0.34, 0, 0, 0, lanternMat);
  box(lantern, 0.24, 0.06, 0.24, 0, 0.25, 0, mat(0x2b1d12, { roughness: 0.6 }));
  box(lantern, 0.24, 0.06, 0.24, 0, -0.25, 0, mat(0x2b1d12, { roughness: 0.6 }));
  box(lantern, 0.05, 0.24, 0.05, 0, -0.4, 0, mat(0xb98739, { roughness: 0.55, metalness: 0.3 }));
  // red paper ribs
  for (const x of [-0.12, 0, 0.12]) {
    box(lantern, 0.03, 0.4, 0.37, x, 0, 0, mat(0x8f2a15, { roughness: 0.7 }));
  }
  const lanternGlow = addGlow(group, -2.76, 2.34, 2.25, 0xff8b3a, 2.3, 0.55, { depthTest: true });
  const lanternLight = addPoint(group, 0xffa45c, 34, [-2.6, 2.35, 2.25], 13, 2);
  // second lantern near the gate, right side
  const lantern2 = lantern.clone();
  lantern2.position.set(2.72, 2.5, -2.6);
  group.add(lantern2);
  addGlow(group, 2.72, 2.5, -2.6, 0xff8b3a, 1.9, 0.5);
  addPoint(group, 0xffa45c, 20, [2.7, 2.5, -2.6], 9, 2);
  box(group, 0.07, 0.07, 0.9, 3.15, 3.05, -2.6, mat(0x1e1712, { roughness: 0.8 }));
  box(group, 0.04, 0.36, 0.04, 2.72, 2.84, -2.6, mat(0x1e1712, { roughness: 0.8 }));

  /* ---------------- lattice window on right wall ---------------- */
  const windowGroup = new THREE.Group();
  windowGroup.position.set(3.37, 2.05, 1.45);
  group.add(windowGroup);
  const glowPaneTex = canvasTexture(128, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#ffd392");
    g.addColorStop(1, "#c87936");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(60,30,15,0.25)";
    c.fillRect(0, 0, w, 12);
  });
  plane(windowGroup, 1.1, 1.25, 0, 0, 0, new THREE.MeshBasicMaterial({ map: glowPaneTex, toneMapped: false, side: THREE.DoubleSide }), { ry: -Math.PI / 2 });
  const latticeMat = mat(0x2f2118, { roughness: 0.75 });
  for (let i = 0; i < 4; i++) {
    box(windowGroup, 0.05, 1.35, 0.07, 0.03, 0, -0.56 + i * 0.37, latticeMat);
  }
  for (let i = 0; i < 4; i++) {
    box(windowGroup, 0.05, 0.07, 1.24, 0.035, -0.6 + i * 0.4, 0, latticeMat);
  }
  box(windowGroup, 0.08, 1.5, 1.36, 0.02, 0, 0, mat(0x241810, { roughness: 0.8 }));
  box(windowGroup, 0.12, 0.12, 1.5, 0.09, 0.72, 0, mat(0x3a2a1f, { roughness: 0.8 }));
  box(windowGroup, 0.12, 0.12, 1.5, 0.09, -0.72, 0, mat(0x3a2a1f, { roughness: 0.8 }));
  const windowLight = addPoint(group, 0xffb066, 15, [2.9, 2.0, 1.45], 8, 2);
  windowLight.castShadow = false;

  /* ---------------- old tree and drifting leaves ---------------- */
  const treeMat = mat(0x2c2119, { roughness: 0.92 });
  const trunk = new THREE.Group();
  trunk.position.set(-2.25, 0, 4.45);
  group.add(trunk);
  box(trunk, 0.32, 2.3, 0.3, 0, 1.15, 0, treeMat, { rz: 0.05, cast: true });
  box(trunk, 0.25, 1.8, 0.25, 0.16, 2.75, 0.04, treeMat, { rz: -0.16, cast: true });
  box(trunk, 0.2, 1.5, 0.2, -0.03, 3.25, -0.12, treeMat, { rz: 0.28, cast: true });
  box(trunk, 0.14, 1.2, 0.14, 0.43, 3.45, 0.1, treeMat, { rz: -0.72, cast: true });
  box(trunk, 0.11, 1.1, 0.11, -0.22, 3.7, -0.1, treeMat, { rz: 0.72, cast: true });
  box(trunk, 0.1, 0.8, 0.1, 0.15, 3.98, 0.18, treeMat, { rz: -0.3, cast: true });
  // a few stubborn golden leaves on the branches
  const leafMats = [
    new THREE.MeshStandardMaterial({ color: 0xd89b3c, roughness: 0.8, emissive: 0x6b3d10, emissiveIntensity: 0.25, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0xb96a2c, roughness: 0.85, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0xe3b659, roughness: 0.8, emissive: 0x6b4311, emissiveIntensity: 0.2, side: THREE.DoubleSide }),
  ];
  const leafGeo = new THREE.BoxGeometry(0.13, 0.012, 0.09);
  const rr = rng(71);
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(leafGeo, leafMats[i % 3]!);
    const a = rr() * Math.PI * 2;
    const rad = 0.25 + rr() * 0.75;
    m.position.set(0.1 + Math.cos(a) * rad, 3.0 + rr() * 1.3, Math.sin(a) * rad * 0.6);
    m.rotation.set(rr() * 1.2, rr() * 3, rr() * 1.2);
    m.scale.setScalar(0.8 + rr() * 0.7);
    trunk.add(m);
  }
  // fallen leaves scattered on the flagstones
  for (let i = 0; i < 42; i++) {
    const m = new THREE.Mesh(leafGeo, leafMats[i % 3]!);
    m.position.set(-3.0 + rr() * 6.0, 0.02 + rr() * 0.01, -3.3 + rr() * 12.2);
    m.rotation.y = rr() * Math.PI * 2;
    m.rotation.x = 0.02;
    m.scale.setScalar(0.8 + rr() * 0.8);
    group.add(m);
  }
  // drifting leaves
  const drifting: Leaf[] = [];
  for (let i = 0; i < 11; i++) {
    const m = new THREE.Mesh(leafGeo, leafMats[i % 3]!);
    m.scale.setScalar(0.9 + rr() * 0.6);
    group.add(m);
    drifting.push({
      mesh: m,
      x: -2.4 + rr() * 4.8,
      z: -1.8 + rr() * 9.5,
      phase: rr() * 4.5,
      speed: 0.28 + rr() * 0.25,
      sway: 0.25 + rr() * 0.35,
      spin: 0.8 + rr() * 1.8,
    });
  }

  /* ---------------- bicycle against the wall ---------------- */
  const bike = new THREE.Group();
  bike.position.set(2.72, 0, 3.3);
  bike.rotation.y = 0.08;
  group.add(bike);
  const bikeMetal = metal(0x20262b, { roughness: 0.52 });
  const wheelMat = mat(0x14171a, { roughness: 0.8 });
  const rimMat = metal(0x8a8f94, { roughness: 0.35 });
  for (const wz of [-0.6, 0.6]) {
    const wheel = new THREE.Group();
    wheel.position.set(0.0, 0.35, wz);
    bike.add(wheel);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      box(wheel, 0.06, 0.07, 0.23, Math.cos(a) * 0.33, Math.sin(a) * 0.33, 0, i % 2 === 0 ? wheelMat : rimMat, { rz: a + Math.PI / 2 });
    }
    box(wheel, 0.07, 0.07, 0.07, 0, 0, 0, rimMat);
  }
  const frameMat = mat(0x263b46, { roughness: 0.5, metalness: 0.4 });
  box(bike, 0.05, 0.05, 1.06, 0, 0.66, 0, frameMat, { rx: 0.14 });
  box(bike, 0.05, 0.05, 0.78, 0, 0.45, -0.12, frameMat, { rx: -0.55 });
  box(bike, 0.05, 0.44, 0.05, 0, 0.55, -0.34, frameMat, { rx: 0.2 });
  box(bike, 0.05, 0.6, 0.05, 0, 0.58, 0.6, frameMat, { rx: 0.24 });
  box(bike, 0.46, 0.045, 0.045, 0, 0.95, 0.57, bikeMetal);
  box(bike, 0.06, 0.28, 0.06, 0, 0.83, 0.58, bikeMetal);
  box(bike, 0.16, 0.06, 0.28, 0, 0.91, -0.32, mat(0x1c1712, { roughness: 0.8 }));
  // wicker basket on the front
  box(bike, 0.34, 0.24, 0.3, 0, 0.86, 0.8, texMat(woodTexture("#8a6a3d", "#5e4526", "#b08a52"), [1, 1], { roughness: 0.9 }));
  box(bike, 0.3, 0.06, 0.26, 0, 0.98, 0.8, mat(0x2c1f13, { roughness: 0.9 }));

  /* ---------------- a warm window on the left wall far down ---------------- */
  plane(group, 1.1, 1.25, -3.24, 2.18, -1.4, new THREE.MeshBasicMaterial({ map: glowPaneTex, toneMapped: false }), { ry: Math.PI / 2 });

  /* ---------------- lights ---------------- */
  addAmbient(group, 0x6d7896, 1.05);
  const moon = addDirectional(group, 0x9fb6e8, 1.35, [4.5, 9.5, 7], [0, 0.8, -1], {
    mapSize: 1024,
    near: 1,
    far: 32,
    left: -7,
    right: 7,
    top: 9,
    bottom: -6,
  });
  moon.castShadow = true;
  // warm interior spill
  const doorLight = addPoint(group, 0xffa352, 55, [0, 1.7, -5.0], 16, 2);
  addGlow(group, 0, 1.35, -3.92, 0xffb35c, 2.8, 0.24, { depthTest: true, sy: 1.15 });
  // cool fill from the camera side so the coat reads
  addPoint(group, 0x5d79b0, 10, [1.5, 2.6, 8.5], 14, 2);

  /* ---------------- Zhang Beihai ---------------- */
  const zhang = makeFigure("zhang", getClothesTexture("zhangOvercoat"), { heightM: 1.82, castShadow: true });
  group.add(zhang.root);
  zhang.root.position.set(0.12, 0, 6.5);
  zhang.root.rotation.y = Math.PI;

  /* ---------------- animation helpers ---------------- */
  const WALK_START = 0.35;
  const WALK_END = 7.0;
  const WALK_FROM = 6.5;
  const WALK_TO = 0.62;

  return [
    {
      id: "hutong",
      start: 13,
      end: 23,
      enter: () => {
        enterStage(ctx, group, 0x0b1424, new THREE.Fog(0x1a2236, 14, 34));
        setCamera(ctx, [0.15, 1.74, 9.4], [0, 1.75, -4.5], 38);
      },
      update: ({ localTime, time }) => {
        // ----- camera push in -----
        const camPos = keyframes3(localTime, [
          [0, [0.2, 1.76, 9.5]],
          [6.8, [0.08, 1.68, 6.9]],
          [10, [-0.05, 1.6, 5.55]],
        ]);
        const camTgt = keyframes3(localTime, [
          [0, [0.0, 1.85, -4.5]],
          [6.8, [0.0, 1.72, -4.2]],
          [10, [0.0, 1.58, -3.6]],
        ]);
        setCamera(
          ctx,
          [camPos[0] + Math.sin(time * 0.55) * 0.025, camPos[1] + Math.sin(time * 0.83) * 0.018, camPos[2]],
          camTgt,
          37.2,
          Math.sin(time * 0.37) * 0.0035,
        );

        // ----- courtyard door opens from within -----
        const open = easeInOut(clamp01((localTime - 6.35) / 1.15)) * 1.08 + smooth(clamp01((localTime - 7.4) / 2.2)) * 0.16;
        leftLeaf.rotation.y = -0.05 - open;
        rightLeaf.rotation.y = 0.05 + open;
        doorLight.intensity = 42 + open * 75;
        lanternLight.intensity = 31 + Math.sin(time * 7.1) * 2.2 + Math.sin(time * 13.7) * 1.1;
        lanternGlow.material.opacity = 0.5 + Math.sin(time * 7.1) * 0.035;
        windowLight.intensity = 14 + Math.sin(time * 2.3) * 0.7;

        // ----- drifting leaves -----
        for (const leaf of drifting) {
          const cycle = 4.6;
          const u = ((localTime * leaf.speed + leaf.phase) % cycle) / cycle;
          const y = 3.9 - u * 3.75;
          const x = leaf.x + Math.sin(localTime * 0.8 + leaf.phase * 3.0) * leaf.sway * (0.3 + u);
          leaf.mesh.position.set(x, Math.max(0.025, y), leaf.z + Math.cos(localTime * 0.6 + leaf.phase) * 0.18);
          leaf.mesh.rotation.set(localTime * leaf.spin, localTime * leaf.spin * 0.7 + leaf.phase, Math.sin(localTime * 1.3 + leaf.phase) * 0.8);
          const fade = smooth(clamp01(u / 0.08)) * (1 - smooth(clamp01((u - 0.93) / 0.07)));
          leaf.mesh.visible = u < 0.995;
          leaf.mesh.scale.setScalar((0.8 + (leaf.phase % 1) * 0.5) * (0.6 + fade * 0.4));
        }

        // ----- Zhang walks to the gate, waits for it to open, steps in -----
        const walkU = easeInOut(clamp01((localTime - WALK_START) / (WALK_END - WALK_START)));
        const enterU = easeInOut(clamp01((localTime - 8.55) / 1.45));
        const z = lerp(lerp(WALK_FROM, WALK_TO, walkU), -2.35, enterU);
        zhang.root.position.set(0.12 - enterU * 0.05 + Math.sin(localTime * 1.0) * 0.004, 0, z);
        const moving = localTime < WALK_END + 0.1 || (localTime > 8.55 && localTime < 9.95);
        if (localTime < WALK_END + 0.9) {
          const cadence = 0.86;
          const blend = localTime > WALK_END ? smooth(clamp01((localTime - WALK_END) / 0.9)) : 0;
          const p = lerpPose(walk(localTime, cadence), idle(localTime), blend);
          // as he notices the door opening, right hand rises slightly then settles
          const greet = Math.sin(clamp01((localTime - 7.05) / 1.25) * Math.PI);
          p.armR = [lerp(p.armR?.[0] ?? 0, -0.55, greet), 0, lerp(p.armR?.[2] ?? 0, -0.2, greet)];
          p.neck = [0.04 + greet * -0.08, Math.sin(localTime * 0.5) * 0.08, 0];
          applyPose(zhang, p);
        } else {
          // stepping through the doorway: coat tails vanish into the warm light
          const cadence = 0.95;
          const p = walk(localTime, cadence);
          p.hips = [0.06, 0, 0];
          applyPose(zhang, p);
        }
      },
      leave: () => leaveStage(group),
    },
  ];
}

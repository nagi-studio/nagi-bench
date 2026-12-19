import * as THREE from "three";
import { voxelMaterial, voxelModel } from "@agentbench/voxel-kit";
import {
  boxMesh,
  voxelMat,
  voxelDiscGeometry,
  voxelRingGeometry,
  makeConcreteTexture,
  makeWoodTexture,
  canvasTexture,
} from "../materials";
import { makeBeefSlab, makeGlueTube, makeGravelPile, makePistol, type PistolRig } from "../props";
import { T } from "../timeline";
import { dampOsc, impulse } from "../performance";
import type { LightRig } from "../lighting";

export interface BasementSet {
  group: THREE.Group;
  tableY: number;
  padCenter: THREE.Vector3;
  glueTube: THREE.Group;
  tablePistol: PistolRig;
  bundleGroup: THREE.Group;
  beef: THREE.Group;
  handGravel: THREE.Group;
  bundleFrontWorld: THREE.Vector3;
  update(t: number, l: LightRig): void;
  lights(l: LightRig, t: number): void;
}

function makeBundleFabricTexture(withHoles: boolean): THREE.CanvasTexture {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#cfc8b8";
    ctx.fillRect(0, 0, w, h);
    // woven fabric crosshatch & quilted suit channels
    ctx.fillStyle = "rgba(120,116,106,0.18)";
    for (let x = 0; x < w; x += 4) ctx.fillRect(x, 0, 1, h);
    for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
    ctx.fillStyle = "rgba(90,88,80,0.28)";
    for (let y = 32; y < h; y += 64) ctx.fillRect(0, y, w, 3);
    // grey webbing straps & stitches
    ctx.fillStyle = "#6f747c";
    ctx.fillRect(54, 0, 18, h);
    ctx.fillRect(w - 72, 0, 18, h);
    ctx.fillStyle = "#4d525a";
    ctx.fillRect(62, 0, 2, h);
    ctx.fillRect(w - 64, 0, 2, h);
    // seam showing insulation foam and plastic pipe hint near edge
    ctx.fillStyle = "#c8b56a";
    ctx.fillRect(0, h - 14, w, 5);
    ctx.fillStyle = "#3c4654";
    ctx.fillRect(0, h - 9, w, 4);
    if (withHoles) {
      const holes: Array<[number, number]> = [[104, 92], [150, 86], [118, 142], [162, 136]];
      for (const [hx, hy] of holes) {
        ctx.fillStyle = "rgba(68,52,38,0.42)";
        ctx.fillRect(hx - 9, hy - 9, 18, 18);
        ctx.fillStyle = "rgba(40,28,20,0.6)";
        ctx.fillRect(hx - 5, hy - 5, 10, 10);
        ctx.fillStyle = "#120e0b";
        ctx.fillRect(hx - 3, hy - 3, 6, 6);
      }
    }
  });
}

export function createBasementSet(): BasementSet {
  const group = new THREE.Group();
  const concreteMat = new THREE.MeshStandardMaterial({ map: makeConcreteTexture(), roughness: 0.96, color: 0xa8adb4 });
  const concreteFloor = new THREE.MeshStandardMaterial({ map: makeConcreteTexture(), roughness: 0.92, color: 0x7e848c });

  group.add(boxMesh(6.2, 0.2, 7.2, concreteFloor, 0, -0.1, 0, false));
  group.add(boxMesh(6.2, 0.25, 7.2, concreteMat, 0, 2.72, 0));
  group.add(boxMesh(6.2, 2.7, 0.25, concreteMat, 0, 1.35, -3.2));
  group.add(boxMesh(6.2, 2.7, 0.25, concreteMat, 0, 1.35, 3.4));
  group.add(boxMesh(0.25, 2.7, 6.6, concreteMat, -2.95, 1.35, 0.1));
  group.add(boxMesh(0.25, 2.7, 6.6, concreteMat, 2.95, 1.35, 0.1));
  // low ceiling beams
  for (const z of [-1.5, 0.8]) group.add(boxMesh(5.9, 0.24, 0.32, concreteMat, 0, 2.5, z));

  // steel blast door on left wall with wheel handle
  const doorSteel = voxelMat(0x3a434c, { metalness: 0.55, roughness: 0.5 });
  group.add(boxMesh(0.1, 2.05, 1.2, doorSteel, -2.8, 1.03, -1.4));
  group.add(boxMesh(0.14, 0.05, 0.34, voxelMat(0x8e98a4, { metalness: 0.8 }), -2.72, 1.05, -1.2));
  group.add(boxMesh(0.14, 0.34, 0.05, voxelMat(0x8e98a4, { metalness: 0.8 }), -2.72, 1.05, -1.2));

  // pipes & red valve wheel on right wall, vent grate with cold blue slit on back wall
  group.add(boxMesh(0.09, 2.6, 0.09, voxelMat(0x59636e, { metalness: 0.6 }), 2.74, 1.3, 1.6));
  group.add(boxMesh(0.09, 0.09, 4.8, voxelMat(0x59636e, { metalness: 0.6 }), 2.74, 2.28, 0.2));
  const valve = new THREE.Mesh(voxelRingGeometry(4, 2, 1, 0xa82c24, 0.025), voxelMaterial({ roughness: 0.5 }));
  valve.rotation.z = Math.PI / 2;
  valve.position.set(2.62, 1.42, 1.6);
  group.add(valve);

  const ventGlow = new THREE.MeshBasicMaterial({ color: 0x6f9bd6, toneMapped: false });
  group.add(boxMesh(0.85, 0.22, 0.05, ventGlow, 1.8, 2.32, -3.05, false));
  for (let i = 0; i < 6; i++) group.add(boxMesh(0.04, 0.24, 0.08, doorSteel, 1.42 + i * 0.15, 2.32, -3.02));

  // crates, tarp, barrel in shadow background for depth
  const crateWood = new THREE.MeshStandardMaterial({ map: makeWoodTexture("#5a3d24", "#382512", 5), roughness: 0.9 });
  group.add(boxMesh(0.7, 0.62, 0.7, crateWood, 1.55, 0.31, -2.25));
  group.add(boxMesh(0.6, 0.45, 0.6, crateWood, 2.2, 0.225, -2.55));
  group.add(boxMesh(0.5, 0.5, 0.5, voxelMat(0x3c4640), -2.1, 0.25, -2.6));

  // work table center
  const tableY = 0.86;
  group.add(boxMesh(1.9, 0.08, 0.98, crateWood, 0, tableY - 0.04, 0.2));
  for (const dx of [-0.86, 0.86]) {
    for (const dz of [-0.4, 0.4]) group.add(boxMesh(0.08, tableY - 0.08, 0.08, crateWood, dx, (tableY - 0.08) / 2, 0.2 + dz));
  }

  // hanging bulb on cord with wire cage bars
  const bulbPivot = new THREE.Group();
  bulbPivot.position.set(0.05, 2.6, 0.2);
  bulbPivot.add(boxMesh(0.016, 0.55, 0.016, voxelMat(0x161616), 0, -0.275, 0, false));
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe2a8, toneMapped: false });
  bulbPivot.add(boxMesh(0.09, 0.12, 0.09, bulbMat, 0, -0.6, 0, false));
  bulbPivot.add(boxMesh(0.06, 0.05, 0.06, voxelMat(0x3a3a3a, { metalness: 0.6 }), 0, -0.52, 0));
  // voxel cage bars
  for (const [cx, cz] of [[-0.08, -0.08], [0.08, -0.08], [-0.08, 0.08], [0.08, 0.08]]) {
    bulbPivot.add(boxMesh(0.01, 0.2, 0.01, voxelMat(0x3c3c3c, { metalness: 0.5 }), cx, -0.61, cz, false));
  }
  group.add(bulbPivot);

  // 36 caseless rounds: propellant bodies + removable heads + meteorite tips (instanced)
  const bodyCell = 0.0030;
  const bodyGeo = voxelDiscGeometry(2, 6, (x, y) => (y === 5 ? 0xd99248 : 0xc67c34), bodyCell);
  const bodyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.1, emissive: 0x2a1204, emissiveIntensity: 0.3 });
  const bodyIM = new THREE.InstancedMesh(bodyGeo, bodyMat, 36);
  bodyIM.frustumCulled = false;
  group.add(bodyIM);

  const headSlice5 = (half: number): string[] => {
    const rows: string[] = [];
    for (let z = -2; z <= 2; z++) {
      let row = "";
      for (let x = -2; x <= 2; x++) row += Math.max(Math.abs(x), Math.abs(z)) <= half ? "h" : ".";
      rows.push(row);
    }
    return rows;
  };
  const tipGeo = voxelModel({
    palette: { h: 0xc99658 },
    axis: "y",
    voxel: bodyCell * 1.15,
    anchor: "min",
    layers: [headSlice5(2), headSlice5(2), headSlice5(1.4), headSlice5(0.8), headSlice5(0.3)],
  });
  const headMat = voxelMaterial({ roughness: 0.38, metalness: 0.6 });
  const headIM = new THREE.InstancedMesh(tipGeo, headMat, 36);
  headIM.frustumCulled = false;
  group.add(headIM);

  const tipMeteorGeo = voxelDiscGeometry(2, 3, 0x7b8490, bodyCell * 1.1);
  const tipMeteorIM = new THREE.InstancedMesh(tipMeteorGeo, voxelMaterial({ roughness: 0.35, metalness: 0.8 }), 36);
  tipMeteorIM.frustumCulled = false;
  group.add(tipMeteorIM);

  // wooden loading block & steel dish for removed heads
  const padCenter = new THREE.Vector3(-0.32, tableY + 0.014, 0.2);
  group.add(boxMesh(0.38, 0.028, 0.38, voxelMat(0x5a3b22), padCenter.x, tableY + 0.014, padCenter.z));
  const dishCenter = new THREE.Vector3(-0.78, tableY + 0.008, 0.2);
  group.add(boxMesh(0.24, 0.012, 0.38, voxelMat(0x8a95a2, { metalness: 0.5, roughness: 0.4 }), dishCenter.x, tableY + 0.006, dishCenter.z));

  const glueTube = makeGlueTube(0.013);
  glueTube.visible = false;
  group.add(glueTube);

  // table pistol after test shots (placed down neatly)
  const tablePistol = makePistol(0.0175);
  tablePistol.root.position.set(0.55, tableY + 0.004, 0.38);
  tablePistol.root.rotation.y = -1.15;
  tablePistol.root.visible = false;
  group.add(tablePistol.root);

  // cloth bundle on crate in corner: hollow shell with hinged flaps & real beef inside
  const fabricIntact = makeBundleFabricTexture(false);
  const fabricHoles = makeBundleFabricTexture(true);
  const bundleIntactMat = new THREE.MeshStandardMaterial({ map: fabricIntact, roughness: 0.92 });
  const bundleHolesMat = new THREE.MeshStandardMaterial({ map: fabricHoles, roughness: 0.92 });
  const innerMat = voxelMat(0xc7bc8c, { roughness: 0.95 }); // insulation sponge foam visible inside

  const bundleGroup = new THREE.Group();
  bundleGroup.position.set(1.55, 0.62, -2.25);
  bundleGroup.rotation.y = -0.62; // front face angled toward table & camera
  const BW = 0.48, BH = 0.44, BD = 0.44;

  const bundlePanels: THREE.Mesh[] = [];
  const addPanel = (parent: THREE.Object3D, w: number, h: number, d: number, x: number, y: number, z: number): THREE.Mesh => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bundleIntactMat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    bundlePanels.push(m);
    return m;
  };
  // bottom, back, left, right fixed outer walls
  addPanel(bundleGroup, BW, 0.035, BD, 0, 0.018, 0);
  addPanel(bundleGroup, BW, BH, 0.03, 0, BH / 2, -BD / 2);
  addPanel(bundleGroup, 0.03, BH, BD, -BW / 2, BH / 2, 0);
  addPanel(bundleGroup, 0.03, BH, BD, BW / 2, BH / 2, 0);
  // inner foam liner visible on open
  bundleGroup.add(boxMesh(BW - 0.07, 0.02, BD - 0.07, innerMat, 0, 0.042, 0));

  // hinged top flap & front flap
  const topFlap = new THREE.Group();
  topFlap.position.set(0, BH, -BD / 2);
  addPanel(topFlap, BW, 0.03, BD, 0, 0, BD / 2);
  bundleGroup.add(topFlap);

  const frontFlap = new THREE.Group();
  frontFlap.position.set(0, 0, BD / 2);
  addPanel(frontFlap, BW - 0.02, BH - 0.03, 0.028, 0, (BH - 0.03) / 2, 0);
  bundleGroup.add(frontFlap);

  // outer straps hidden once opened
  const straps = new THREE.Group();
  straps.add(boxMesh(0.035, BH + 0.04, BD + 0.04, voxelMat(0x686f78), -0.12, BH / 2, 0));
  straps.add(boxMesh(0.035, BH + 0.04, BD + 0.04, voxelMat(0x686f78), 0.12, BH / 2, 0));
  bundleGroup.add(straps);

  // per-shot fabric & concrete dust bursts at the exact hole positions on bundle front face (seek-safe)
  const holePx: Array<[number, number]> = [[104, 92], [150, 86], [118, 142], [162, 136]];
  const burstMatA = new THREE.MeshBasicMaterial({ color: 0xe3dccb });
  const burstMatB = new THREE.MeshBasicMaterial({ color: 0x9a9384 });
  const burstGroups: THREE.Group[] = holePx.map(([hx, hy], si) => {
    const g = new THREE.Group();
    const lx = (hx / 256 - 0.5) * (BW - 0.02);
    const ly = (0.5 - hy / 256) * (BH - 0.03) + (BH - 0.03) / 2;
    g.position.set(lx, ly, BD / 2 + 0.02);
    for (let k = 0; k < 8; k++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.022), k % 2 === 0 ? burstMatA : burstMatB);
      m.userData = { a: (k / 8) * Math.PI * 2 + si, sp: 0.35 + ((k * 7 + si) % 5) * 0.14, v: 0.4 + ((k * 13) % 7) * 0.18 };
      g.add(m);
    }
    g.visible = false;
    bundleGroup.add(g);
    return g;
  });

  // beef & inner pipes inside bundle
  const beef = makeBeefSlab();
  beef.scale.setScalar(1.05);
  beef.position.set(0, 0.12, 0.01);
  bundleGroup.add(beef);
  // plastic pipes & sponge peeking inside bundle edges
  bundleGroup.add(boxMesh(0.03, 0.03, BD - 0.08, voxelMat(0x3b4b5e), -0.18, 0.06, 0));
  bundleGroup.add(boxMesh(0.03, 0.03, BD - 0.08, voxelMat(0x3b4b5e), 0.18, 0.06, 0));
  group.add(bundleGroup);

  const bundleFrontWorld = new THREE.Vector3(1.45, 0.94, -1.95);

  // hand gravel prop (attached to Zhang handR by caller during palm shot)
  const handGravel = new THREE.Group();
  const gravelMesh = makeGravelPile(0.05);
  gravelMesh.scale.setScalar(17.8); // convert meter geometry into figure-pixel units under root scale
  gravelMesh.position.set(0, 0, 0);
  handGravel.add(gravelMesh);
  handGravel.visible = false;

  // smoke puffs instanced (air physics: drag + buoyancy)
  const smokeCount = 44;
  const smokeIM = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0xd8d2c6, transparent: true, opacity: 0.2, roughness: 1, depthWrite: false }),
    smokeCount,
  );
  smokeIM.frustumCulled = false;
  group.add(smokeIM);

  // muzzle flash light position computed from Zhang pistol muzzle externally? Use approximate forward flash point:
  const flashWorld = new THREE.Vector3(0.4, 1.35, 0.4);

  const dummy = new THREE.Object3D();
  const bodyH = 6 * bodyCell;
  const padTopY = padCenter.y + 0.014;
  const headH = 5 * bodyCell * 1.15;
  const tipH = 3 * bodyCell * 1.1;
  const pullStarts = Array.from({ length: 36 }, (_, i) =>
    T.basementStart + 0.8 + (i / 35) * (T.basementPullEnd - T.basementStart - 1.35),
  );

  function setInst(mesh: THREE.InstancedMesh, i: number, x: number, y: number, z: number, s: number, ry = 0): void {
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, ry, 0);
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }

  function update(t: number, l: LightRig): void {
    // swing of hanging bulb: gentle ambient + impulses from gunshots
    const swingX = Math.sin(t * 1.7) * 0.018 + dampOsc(t, T.bsShots, 5.4, 1.4) * 0.11;
    const swingZ = Math.cos(t * 1.3) * 0.012 + dampOsc(t, T.bsShots, 6.1, 1.5) * 0.07;
    bulbPivot.rotation.x = swingX;
    bulbPivot.rotation.z = swingZ;

    // bullets assembly states
    for (let i = 0; i < 36; i++) {
      const col = i % 6, row = Math.floor(i / 6);
      const gx = padCenter.x - 0.13 + col * 0.052;
      const gz = padCenter.z - 0.13 + row * 0.052;
      const ps = pullStarts[i]!;
      const pullU = THREE.MathUtils.clamp((t - ps) / 0.5, 0, 1);
      const pe = pullU * pullU * (3 - 2 * pullU);

      setInst(bodyIM, i, gx, padTopY + bodyH * 0.5, gz, 1, 0);

      // removed head moves to steel dish in neat array (tipGeo anchor min -> y is bottom)
      const dCol = i % 9, dRow = Math.floor(i / 9);
      const hx = dishCenter.x - 0.08 + dCol * 0.02;
      const hz = dishCenter.z - 0.12 + dRow * 0.08;
      const hy = dishCenter.y + 0.004;
      const headStartY = padTopY + bodyH;
      const headY = THREE.MathUtils.lerp(headStartY, hy, pe) + Math.sin(Math.PI * pe) * 0.12;
      setInst(headIM, i, THREE.MathUtils.lerp(gx, hx, pe), headY, THREE.MathUtils.lerp(gz, hz, pe), 1);

      // meteorite tip attaches at row completion T.glueRows[row]
      const rowDone = T.glueRows[row]!;
      const tipScale = t >= rowDone ? THREE.MathUtils.clamp((t - rowDone) / 0.06, 0.01, 1) : 0.0001;
      setInst(tipMeteorIM, i, gx, padTopY + bodyH + 0.002 + tipH * 0.5, gz, tipScale);
    }
    bodyIM.instanceMatrix.needsUpdate = true;
    headIM.instanceMatrix.needsUpdate = true;
    tipMeteorIM.instanceMatrix.needsUpdate = true;

    // glue tube moves along rows just before each row completion
    const inGlue = t >= T.basementPullEnd + 0.2 && t <= T.basementGlueEnd + 0.1;
    glueTube.visible = inGlue;
    if (inGlue) {
      // find current row segment from T.glueRows
      let r = 0;
      for (let k = 0; k < T.glueRows.length; k++) if (t >= T.glueRows[k]! - 1.02) r = k;
      const rowTargetZ = padCenter.z - 0.13 + r * 0.052;
      const prevR = Math.max(0, r - 1);
      const prevZ = padCenter.z - 0.13 + prevR * 0.052;
      const segStart = r === 0 ? T.basementPullEnd + 0.2 : T.glueRows[prevR]! + 0.15;
      const segEnd = T.glueRows[r]!;
      const u = THREE.MathUtils.clamp((t - segStart) / Math.max(0.05, segEnd - segStart), 0, 1);
      glueTube.position.set(padCenter.x + Math.sin(u * Math.PI) * 0.05, padTopY + 0.12, THREE.MathUtils.lerp(prevZ, rowTargetZ, u));
      glueTube.rotation.set(0.55, 0.2, -0.25 + Math.sin(t * 22) * (u > 0.7 && u < 0.95 ? 0.06 : 0));
    }

    // bundle holes after 4th shot, opening flaps at beefOpen, straps off
    const holesNow = t >= T.bsShots[3]!;
    for (const p of bundlePanels) p.material = holesNow ? bundleHolesMat : bundleIntactMat;

    const openU = THREE.MathUtils.clamp((t - T.basementBeefOpen) / 0.85, 0, 1);
    const oe = openU * openU * (3 - 2 * openU);
    topFlap.rotation.x = oe * 2.2;
    frontFlap.rotation.x = oe * 1.85;
    straps.visible = openU < 0.05;

    // per-shot dust bursts synced to the 4 trigger pulls
    burstGroups.forEach((g, si) => {
      const age = t - T.bsShots[si]!;
      const on = age >= 0 && age < 0.85;
      g.visible = on;
      if (on) {
        const expand = (1 - Math.exp(-age * 7)) * 0.28;
        const s = Math.max(0.05, 1 - age / 0.85);
        for (const c of g.children) {
          const ud = c.userData as { a: number; sp: number; v: number };
          c.position.set(
            Math.cos(ud.a) * expand * 0.8,
            Math.sin(ud.a) * expand * 0.8 + age * 0.12,
            age * ud.v * 0.9 + 0.02,
          );
          c.scale.setScalar(s);
        }
      }
    });

    // bundle recoil impulse from bullets
    const rec = dampOsc(t, T.bsShots, 22, 9) * 0.06;
    bundleGroup.rotation.x = -rec;
    bundleGroup.position.z = -2.25 - impulse(t, T.bsShots, 14) * 0.025;

    // smoke from shots (mix of muzzle & bundle origins)
    for (let i = 0; i < smokeCount; i++) {
      const sIdx = i % 4;
      const puffIdx = Math.floor(i / 4);
      const tShot = T.bsShots[sIdx]!;
      const age = t - (tShot + puffIdx * 0.028);
      if (age < 0 || age > 6.5 || t < T.basementShotsStart) {
        dummy.position.set(0, -20, 0);
        dummy.scale.setScalar(0.0001);
      } else {
        const fromMuzzle = i % 3 !== 0;
        const ox = fromMuzzle ? 0.44 : bundleGroup.position.x;
        const oy = fromMuzzle ? 1.28 : 0.95;
        const oz = fromMuzzle ? 0.62 : bundleGroup.position.z + 0.25;
        const spreadA = (i * 2.399) % (Math.PI * 2);
        const dragDist = (1 - Math.exp(-age * 1.3)) * (0.55 + (puffIdx % 5) * 0.12);
        const px = ox + Math.cos(spreadA) * dragDist * 0.45;
        const pz = oz + (fromMuzzle ? -1 : 1) * dragDist * (fromMuzzle ? 0.8 : 0.4) + Math.sin(spreadA) * dragDist * 0.4;
        const py = oy + (1 - Math.exp(-age * 0.8)) * 0.55 + Math.sin(i) * age * 0.03;
        const s = (0.05 + age * 0.055) * Math.max(0, 1 - age / 6.5);
        dummy.position.set(px, py, pz);
        dummy.scale.setScalar(s);
      }
      dummy.rotation.set(ageAngle(t, i), i * 0.7, ageAngle(t, i + 3));
      dummy.updateMatrix();
      smokeIM.setMatrixAt(i, dummy.matrix);
    }
    smokeIM.instanceMatrix.needsUpdate = true;

    tablePistol.root.visible = t >= T.basementHolesStart - 0.2;
    tablePistol.slide.position.z = 0;

    lights(l, t);
  }

  function ageAngle(t: number, i: number): number {
    return t * 0.2 + i;
  }

  function lights(l: LightRig, t: number): void {
    l.reset();
    l.setShadowBox(4.5);
    l.hemi.color.setHex(0x7c7362);
    l.hemi.groundColor.setHex(0x1d1914);
    l.hemi.intensity = 0.22;

    l.dirB.color.setHex(0xffd8a8);
    l.dirB.intensity = 0.14;
    l.dirB.position.set(0.4, 1.8, 3.0);
    l.dirC.intensity = 0.05;

    // swinging bare bulb spot pointing down
    bulbPivot.updateMatrixWorld(true);
    const bulbWorld = new THREE.Vector3();
    bulbPivot.children[1]!.getWorldPosition(bulbWorld);
    l.spot.color.setHex(0xffcf86);
    l.spot.intensity = 9.5;
    l.spot.distance = 8;
    l.spot.angle = 1.2;
    l.spot.penumbra = 0.55;
    l.spot.decay = 1.6;
    l.spotAt([bulbWorld.x, bulbWorld.y - 0.02, bulbWorld.z], [bulbWorld.x + swingTargetX(t), 0, bulbWorld.z + swingTargetZ(t)]);
    l.dirA.color.setHex(0xffcf86);
    l.dirA.intensity = 0.62 + impulse(t, T.bsShots, 42) * 0.55;
    l.setShadowBox(4.5);
    l.dirAAt([bulbWorld.x + swingTargetX(t) * 0.5, bulbWorld.y, bulbWorld.z + swingTargetZ(t) * 0.5], [bulbWorld.x, 0.4, bulbWorld.z]);

    l.ptA.color.setHex(0xffb860);
    l.ptA.intensity = 1.6;
    l.ptA.distance = 7;
    l.ptA.position.set(0, 1.8, 0.2);

    // muzzle flash blasts concrete room orange-white on each shot
    const fl = impulse(t, T.bsShots, 42);
    l.ptB.color.setHex(0xffd9a0);
    l.ptB.intensity = fl * 110;
    l.ptB.distance = 8;
    l.ptB.decay = 1.7;
    l.ptB.position.set(flashWorld.x, flashWorld.y, flashWorld.z);

    l.ptC.color.setHex(0x5f8fe0);
    l.ptC.intensity = 2.6;
    l.ptC.distance = 4.5;
    l.ptC.position.set(1.8, 2.3, -2.8);
  }

  function swingTargetX(t: number): number {
    return Math.sin(t * 1.7) * 0.35 + dampOsc(t, T.bsShots, 5.4, 1.4) * 2.1;
  }
  function swingTargetZ(t: number): number {
    return Math.cos(t * 1.3) * 0.25 + dampOsc(t, T.bsShots, 6.1, 1.5) * 1.4;
  }

  return {
    group,
    tableY,
    padCenter,
    glueTube,
    tablePistol,
    bundleGroup,
    beef,
    handGravel,
    bundleFrontWorld,
    update,
    lights,
  };
}

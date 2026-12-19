import * as THREE from "three";
import { voxelMaterial } from "@agentbench/voxel-kit";
import {
  boxMesh,
  voxelMat,
  voxelDiscGeometry,
  makeConcreteTexture,
  makeCncScreenTexture,
  makeLabelTexture,
  mulberry32,
} from "../materials";
import { makeIronMeteorite } from "../props";
import { T } from "../timeline";
import type { LightRig } from "../lighting";

export interface WorkshopSet {
  group: THREE.Group;
  handBrush: THREE.Group;
  handCutter: THREE.Group;
  spindleTool: THREE.Group;
  chuckCenter: THREE.Vector3;
  cutPoint: THREE.Vector3;
  trayCenter: THREE.Vector3;
  lights(l: LightRig, t: number): void;
  update(t: number, l: LightRig): void;
}

export function createWorkshopSet(): WorkshopSet {
  const group = new THREE.Group();
  const hallFloor = new THREE.MeshStandardMaterial({ map: makeConcreteTexture(), roughness: 0.9, color: 0x8a929c });
  const machinePaint = voxelMat(0x3b4b44, { roughness: 0.6, metalness: 0.3 });
  const machinePaint2 = voxelMat(0x4c5a54, { roughness: 0.58, metalness: 0.3 });
  const steelDark = voxelMat(0x222932, { metalness: 0.6, roughness: 0.45 });
  const steelLight = voxelMat(0x9ca8b6, { metalness: 0.8, roughness: 0.25 });
  const yellowLine = voxelMat(0xc8a232, { roughness: 0.8 });

  // hall floor & yellow safety markings
  group.add(boxMesh(34, 0.2, 42, hallFloor, 0, -0.1, -6, false));
  for (const x of [-3.4, 3.4, -10, 10]) group.add(boxMesh(0.08, 0.005, 32, yellowLine, x, 0.004, -6, false));

  // hall back/side walls & high windows & roof trusses
  group.add(boxMesh(34, 11, 0.4, voxelMat(0x262e36, { roughness: 0.95 }), 0, 5.5, -24));
  group.add(boxMesh(0.4, 11, 42, voxelMat(0x252d35), -17, 5.5, -6));
  group.add(boxMesh(0.4, 11, 42, voxelMat(0x252d35), 17, 5.5, -6));
  group.add(boxMesh(34, 0.4, 42, voxelMat(0x1a2129), 0, 10.5, -6));
  for (let z = -22; z <= 12; z += 5.5) {
    group.add(boxMesh(33, 0.32, 0.3, steelDark, 0, 9.6, z, false));
    group.add(boxMesh(33, 0.14, 0.14, steelDark, 0, 10.3, z, false));
    // diagonal truss struts
    for (let x = -14; x <= 14; x += 4) {
      const strut = boxMesh(0.1, 1.1, 0.1, steelDark, x, 9.95, z, false);
      strut.rotation.z = x % 8 === 0 ? 0.6 : -0.6;
      group.add(strut);
    }
  }
  // high moonlit windows on left wall
  const winMat = new THREE.MeshBasicMaterial({ color: 0x4f6f99, toneMapped: false });
  for (let z = -18; z <= 6; z += 6) {
    group.add(boxMesh(0.08, 2.4, 3.2, winMat, -16.75, 7.8, z, false));
  }

  // rows of dormant lathes / milling machines receding into dark
  const dormantPositions: Array<[number, number, number]> = [];
  for (const x of [-7.5, 7.5]) {
    for (const z of [-16, -11, -6, -1, 4, 9]) dormantPositions.push([x, 0, z]);
  }
  for (const x of [-12.5, 12.5]) {
    for (const z of [-14, -6, 2]) dormantPositions.push([x, 0, z]);
  }
  for (const [x, , z] of dormantPositions) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.add(boxMesh(3.2, 0.85, 1.1, machinePaint, 0, 0.425, 0));
    g.add(boxMesh(1.0, 0.85, 1.15, machinePaint2, -1.1, 1.25, 0));
    g.add(boxMesh(0.8, 0.7, 1.1, steelDark, 1.1, 1.2, 0));
    g.add(boxMesh(2.6, 0.08, 0.3, steelLight, 0, 0.88, 0.15));
    g.add(boxMesh(0.5, 0.4, 0.6, steelDark, -0.2, 1.1, -0.2));
    group.add(g);
  }

  // red fire extinguisher & pillar details
  group.add(boxMesh(0.5, 5, 0.5, voxelMat(0x333d46), -3.2, 2.5, -4.5));
  group.add(boxMesh(0.24, 0.62, 0.24, voxelMat(0xb92c24, { roughness: 0.5 }), -2.85, 0.31, -4.3));

  // Hero CNC machining center at origin, open front facing +Z
  const cnc = new THREE.Group();
  cnc.position.set(0, 0, 0);
  const cncBody = voxelMat(0x5d6c78, { roughness: 0.48, metalness: 0.35 });
  const cncPanel = voxelMat(0x42505c, { roughness: 0.5, metalness: 0.4 });
  const cncInner = voxelMat(0x1f262e, { metalness: 0.55, roughness: 0.5 });

  cnc.add(boxMesh(3.1, 0.36, 2.1, cncPanel, 0, 0.18, 0)); // base
  cnc.add(boxMesh(0.58, 2.5, 2.0, cncBody, -1.26, 1.4, 0)); // left column
  cnc.add(boxMesh(0.58, 2.5, 2.0, cncBody, 1.26, 1.4, 0)); // right column
  cnc.add(boxMesh(2.0, 2.5, 0.18, cncInner, 0, 1.4, -0.92)); // back interior
  cnc.add(boxMesh(3.1, 0.42, 2.1, cncBody, 0, 2.68, 0)); // top bridge
  cnc.add(boxMesh(2.1, 0.12, 1.85, cncInner, 0, 0.41, 0)); // floor pan
  cnc.add(boxMesh(2.0, 0.5, 0.9, steelDark, 0, 0.62, -0.3)); // saddle bed

  // open sliding door pushed to left with dark window
  cnc.add(boxMesh(0.78, 2.15, 0.08, cncPanel, -1.22, 1.45, 1.04));
  cnc.add(boxMesh(0.52, 1.2, 0.04, voxelMat(0x16202a, { metalness: 0.4, roughness: 0.2 }), -1.22, 1.55, 1.08));

  // CNC name badge
  const cncBadge = makeLabelTexture("数控精密加工 · KX-900", "#2c3844", "#d6e2ec", 256, 36);
  cnc.add(boxMesh(1.2, 0.15, 0.03, new THREE.MeshStandardMaterial({ map: cncBadge }), 0.4, 2.68, 1.06));

  // control panel with glowing screen on right side front
  const panelGroup = new THREE.Group();
  panelGroup.position.set(1.58, 1.62, 1.05);
  panelGroup.rotation.y = 0.35;
  panelGroup.add(boxMesh(0.58, 0.78, 0.14, cncPanel, 0, 0, 0));
  const scrTex = makeCncScreenTexture();
  panelGroup.add(boxMesh(0.44, 0.34, 0.02, new THREE.MeshStandardMaterial({
    map: scrTex, emissive: 0xffffff, emissiveMap: scrTex, emissiveIntensity: 0.85, roughness: 0.3,
  }), 0, 0.13, 0.08, false));
  for (let bx = -2; bx <= 2; bx++) {
    for (let by = 0; by < 3; by++) {
      panelGroup.add(boxMesh(0.055, 0.04, 0.02, voxelMat((bx + by) % 3 === 0 ? 0x4da86c : 0x2b333c), bx * 0.085, -0.12 - by * 0.065, 0.08, false));
    }
  }
  cnc.add(panelGroup);

  // Spindle chuck along X (disc rotated onto X axis inside spin group)
  const chuckBasePos = new THREE.Vector3(-0.78, 1.38, -0.05);
  cnc.add(boxMesh(0.5, 0.62, 0.7, machinePaint2, -1.0, 1.38, -0.05)); // headstock nose
  const chuckSpin = new THREE.Group();
  chuckSpin.position.copy(chuckBasePos);
  const chuckDisc = new THREE.Mesh(
    voxelDiscGeometry(5, 2, (x, y) => (y === 1 ? 0xaab4c0 : 0x7c8794), 0.052),
    voxelMaterial({ metalness: 0.8, roughness: 0.28 }),
  );
  chuckDisc.rotation.z = Math.PI / 2; // axis along X
  chuckDisc.position.x = 0.04;
  chuckSpin.add(chuckDisc);
  for (let j = 0; j < 3; j++) {
    const a = (j / 3) * Math.PI * 2;
    const jaw = boxMesh(0.12, 0.11, 0.11, steelLight, 0.1, Math.cos(a) * 0.21, Math.sin(a) * 0.21);
    jaw.rotation.x = -a;
    chuckSpin.add(jaw);
  }
  cnc.add(chuckSpin);

  // rotating workpiece: raw meteorite -> machined cylinder
  const workRaw = makeIronMeteorite(0.13, 31, false);
  workRaw.position.set(-0.48, 1.38, -0.05);
  cnc.add(workRaw);
  const workMachined = new THREE.Mesh(
    voxelDiscGeometry(4, 8, 0xbcc8d6, 0.018),
    voxelMaterial({ metalness: 0.55, roughness: 0.3 }),
  );
  workMachined.rotation.z = Math.PI / 2;
  workMachined.position.set(-0.44, 1.38, -0.05);
  cnc.add(workMachined);

  // cross slide & tool post & special cutter
  const toolSlide = new THREE.Group();
  toolSlide.position.set(0.25, 0.9, 0.42);
  toolSlide.add(boxMesh(0.7, 0.12, 0.5, steelLight, 0, 0, 0));
  toolSlide.add(boxMesh(0.24, 0.42, 0.24, steelDark, 0, 0.26, 0));
  toolSlide.add(boxMesh(0.5, 0.08, 0.12, steelDark, -0.18, 0.44, -0.04)); // tool bar toward -X workpiece
  const cutterBlade = boxMesh(0.12, 0.05, 0.06, voxelMat(0xd8b66a, { metalness: 0.85, roughness: 0.2 }), -0.42, 0.42, -0.04);
  toolSlide.add(cutterBlade);
  // extra support above workpiece level for visual cutting contact
  cnc.add(toolSlide);

  group.add(cnc);

  // cutting tool raised to spindle height during cutting (toolPost positioned near workpiece axis)
  const spindleTool = new THREE.Group();
  spindleTool.position.set(0.05, 1.38, -0.05);
  spindleTool.add(boxMesh(0.34, 0.07, 0.08, steelDark, 0.2, 0, 0));
  const specialCutterOnMachine = boxMesh(0.09, 0.05, 0.065, voxelMat(0xe2c06a, { metalness: 0.85, roughness: 0.2 }), 0.0, 0.0, 0);
  spindleTool.add(specialCutterOnMachine);
  group.add(spindleTool);

  // hand-held duplicates for cleanup actions (attached to Zhang handR by caller)
  const handBrush = new THREE.Group();
  handBrush.add(boxMesh(1.1, 1.1, 13, voxelMat(0x7a4e2a), 0, 0, 5.5));
  handBrush.add(boxMesh(5.6, 1.6, 4.2, voxelMat(0x3e4650), 0, -0.6, 13.5));
  handBrush.scale.setScalar(0.34);
  handBrush.position.set(0, 1.8, -1.6);
  handBrush.visible = false;

  const handCutter = new THREE.Group();
  handCutter.add(boxMesh(2.0, 2.0, 9.0, steelDark, 0, 0, 4.5));
  handCutter.add(boxMesh(3.4, 2.4, 2.6, voxelMat(0xe2c06a, { metalness: 0.85, roughness: 0.2 }), 0, 0, 9.8));
  handCutter.scale.setScalar(0.42);
  handCutter.position.set(0, 2.2, -1.2);
  handCutter.visible = false;

  // Inspection table & steel tray beside CNC
  const tablePos = new THREE.Vector3(-0.75, 0, 2.65);
  const tableY = 0.88;
  group.add(boxMesh(1.9, 0.07, 1.05, steelLight, tablePos.x, tableY - 0.035, tablePos.z));
  for (const dx of [-0.86, 0.86]) {
    for (const dz of [-0.45, 0.45]) group.add(boxMesh(0.06, tableY - 0.07, 0.06, steelDark, tablePos.x + dx, (tableY - 0.07) / 2, tablePos.z + dz));
  }
  const trayPos = new THREE.Vector3(tablePos.x - 0.28, tableY, tablePos.z - 0.05);
  group.add(boxMesh(0.36, 0.012, 0.36, steelDark, trayPos.x, tableY + 0.006, trayPos.z));
  // tray rims
  group.add(boxMesh(0.36, 0.035, 0.015, steelLight, trayPos.x, tableY + 0.02, trayPos.z - 0.175));
  group.add(boxMesh(0.36, 0.035, 0.015, steelLight, trayPos.x, tableY + 0.02, trayPos.z + 0.175));
  group.add(boxMesh(0.015, 0.035, 0.36, steelLight, trayPos.x - 0.175, tableY + 0.02, trayPos.z));
  group.add(boxMesh(0.015, 0.035, 0.36, steelLight, trayPos.x + 0.175, tableY + 0.02, trayPos.z));

  const trayCylinders = new THREE.InstancedMesh(
    voxelDiscGeometry(4, 8, 0xc4d0dc, 0.0018),
    new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.88, roughness: 0.2 }),
    36,
  );
  trayCylinders.castShadow = true;
  trayCylinders.frustumCulled = false;
  group.add(trayCylinders);

  // waste tin can for swarf
  const binPos = new THREE.Vector3(tablePos.x + 0.42, tableY, tablePos.z + 0.1);
  group.add(boxMesh(0.18, 0.22, 0.18, steelDark, binPos.x, tableY + 0.11, binPos.z));
  group.add(boxMesh(0.14, 0.01, 0.14, voxelMat(0x14181d), binPos.x, tableY + 0.2, binPos.z));

  // swarf chips instanced
  const chipCount = 140;
  const chips = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.014, 0.007, 0.014),
    new THREE.MeshStandardMaterial({ color: 0xb8c4d0, metalness: 0.85, roughness: 0.25 }),
    chipCount,
  );
  chips.frustumCulled = false;
  group.add(chips);
  const rng = mulberry32(404);
  const chipData = Array.from({ length: chipCount }, (_, i) => {
    const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * 0.16;
    return {
      x: tablePos.x + 0.16 + Math.cos(a) * r * 0.9,
      y: tableY + 0.012 + rng() * 0.03 * (1 - r / 0.18),
      z: tablePos.z - 0.02 + Math.sin(a) * r * 0.75,
      rot: rng() * Math.PI,
      sweepT: T.workshopCleanStart + 0.25 + (i / chipCount) * 2.25,
    };
  });

  // 3 raw iron meteorites before machining on side of table
  const rawStones = [makeIronMeteorite(0.055, 61, false), makeIronMeteorite(0.06, 62, false), makeIronMeteorite(0.052, 63, false)];
  rawStones.forEach((s, i) => {
    s.position.set(tablePos.x + 0.45 + (i % 2) * 0.15, tableY + 0.055, tablePos.z - 0.34 + i * 0.12);
    group.add(s);
  });

  // sparks & chips flying from cutting point (deterministic ballistic arcs in air)
  const sparkCount = 90;
  const sparks = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.008, 0.008, 0.026),
    new THREE.MeshBasicMaterial({ color: 0xffb038, toneMapped: false }),
    sparkCount,
  );
  sparks.frustumCulled = false;
  group.add(sparks);
  const chipFly = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.018, 0.01, 0.012),
    new THREE.MeshStandardMaterial({ color: 0xd9e2ec, metalness: 0.9, roughness: 0.2 }),
    40,
  );
  chipFly.frustumCulled = false;
  group.add(chipFly);
  const sparkSeeds = Array.from({ length: sparkCount }, (_, i) => ({
    vx: -0.6 + rng() * 2.4,
    vy: 0.6 + rng() * 2.2,
    vz: 0.8 + rng() * 2.4,
    phase: rng(),
    life: 0.35 + rng() * 0.45,
    big: rng() > 0.7 ? 1.5 : 1,
  }));

  // moonlight volumetric block shafts from left high windows
  const shaftMat = new THREE.MeshBasicMaterial({
    color: 0x5f84b8, transparent: true, opacity: 0.04, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  for (let z = -16; z <= 4; z += 10) {
    const shaft = boxMesh(2.2, 11, 2.4, shaftMat, -13.5, 3.8, z, false);
    shaft.rotation.z = -0.68;
    group.add(shaft);
  }

  const chuckCenter = new THREE.Vector3(-0.48, 1.38, -0.05);
  const cutPoint = new THREE.Vector3(-0.3, 1.38, 0.02);
  const dummy = new THREE.Object3D();

  function update(t: number, l: LightRig): void {
    const cutting = t >= T.workshopWideEnd - 0.3 && t <= T.workshopTrayStart + 0.4;
    const spindleOn = t >= T.workshopStart + 1.2 && t < T.workshopCleanStart;
    const spinAngle = spindleOn ? (t - T.workshopStart) * 24 : 0;
    chuckSpin.rotation.x = spinAngle;

    // workpiece stages
    const cutP = THREE.MathUtils.clamp((t - T.workshopWideEnd) / (T.workshopTrayStart - T.workshopWideEnd), 0, 1);
    workRaw.visible = t >= T.workshopStart + 1.5 && t < T.workshopWideEnd + 1.2 && (!cutting || cutP < 0.45);
    workRaw.rotation.x = spinAngle * 1.05;
    const shrink = cutting ? Math.max(0.35, 1 - cutP * 1.1) : 1;
    workRaw.scale.set(shrink * 0.85, shrink, shrink);
    workMachined.visible = cutting && cutP >= 0.4 && cutP < 0.97;
    workMachined.rotation.x = spinAngle;

    // tool feed moves in toward workpiece during cutting; cross-slide draws tool forward for cleanup
    const feedWave = Math.sin(t * 5.2) * 0.02;
    const pullForward = THREE.MathUtils.clamp((t - (T.workshopCleanStart - 0.2)) / 1.2, 0, 1);
    const pfE = pullForward * pullForward * (3 - 2 * pullForward);
    const loosenU = THREE.MathUtils.clamp((t - (T.workshopCleanStart + 3.4)) / 0.95, 0, 1);
    spindleTool.position.x = cutting ? 0.24 - cutP * 0.34 + feedWave : 0.42 - pfE * 0.37 + loosenU * 0.04;
    spindleTool.position.y = 1.38 + pfE * 0.02;
    spindleTool.position.z = -0.05 + pfE * 1.2;
    spindleTool.rotation.y = loosenU * Math.PI * 1.5;
    spindleTool.visible = t < T.workshopCleanStart + 4.35;

    // sparks & flying chips during cut
    sparks.visible = cutting;
    chipFly.visible = cutting;
    if (cutting) {
      const origin = new THREE.Vector3(spindleTool.position.x - 0.12, 1.38, -0.05);
      for (let i = 0; i < sparkCount; i++) {
        const s = sparkSeeds[i]!;
        const cycle = 0.9;
        const localT = ((t * 1.4 + s.phase * cycle) % cycle);
        const age = localT;
        if (age < s.life) {
          dummy.position.set(
            origin.x + s.vx * age * 0.6 - 0.3 * age,
            Math.max(0.88, origin.y + s.vy * age - 4.9 * age * age),
            origin.z + s.vz * age * 0.8,
          );
          const sc = s.big * (1 - age / s.life * 0.6);
          dummy.scale.set(sc * 0.8, sc * 0.8, sc * 1.3);
        } else {
          dummy.position.set(0, -20, 0);
          dummy.scale.setScalar(0.0001);
        }
        dummy.rotation.set(t * 10 + i, i, t * 7);
        dummy.updateMatrix();
        sparks.setMatrixAt(i, dummy.matrix);
      }
      sparks.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < 40; i++) {
        const age = ((t * 1.9 + i * 0.31) % 0.65);
        dummy.position.set(
          origin.x + (i % 2 ? 0.8 : -0.7) * age,
          origin.y + 0.9 * age - 4.9 * age * age,
          origin.z + (0.4 + (i % 5) * 0.3) * age,
        );
        if (dummy.position.y < tableY) dummy.scale.setScalar(0.0001);
        else dummy.scale.setScalar(1);
        dummy.rotation.set(i + t * 8, t * 6, i);
        dummy.updateMatrix();
        chipFly.setMatrixAt(i, dummy.matrix);
      }
      chipFly.instanceMatrix.needsUpdate = true;
    }

    // 36 cylinders in 6x6 tray at exact T.trayDrops timestamps
    for (let i = 0; i < 36; i++) {
      const k = (i * 7) % 36; // stride permutation spreads drops across whole 6x6 tray from first tick
      const col = k % 6, row = Math.floor(k / 6);
      const tx = trayPos.x - 0.125 + col * 0.05;
      const tz = trayPos.z - 0.125 + row * 0.05;
      const appear = T.trayDrops[i]!;
      const dt = t - appear;
      if (dt < 0) {
        dummy.position.set(0, -20, 0);
        dummy.scale.setScalar(0.0001);
      } else {
        const fallU = Math.min(1, dt / 0.07);
        const bounce = dt > 0.07 ? Math.abs(Math.sin((dt - 0.07) * 32)) * Math.exp(-(dt - 0.07) * 20) * 0.008 : 0;
        dummy.position.set(tx, trayPos.y + 0.012 + 0.0072 + (1 - fallU) * (1 - fallU) * 0.1 + bounce, tz);
        dummy.scale.setScalar(1);
      }
      dummy.rotation.set(0, i * 0.7, 0);
      dummy.updateMatrix();
      trayCylinders.setMatrixAt(i, dummy.matrix);
    }
    trayCylinders.instanceMatrix.needsUpdate = true;

    // swarf chips swept into bin
    for (let i = 0; i < chipCount; i++) {
      const c = chipData[i]!;
      const u = THREE.MathUtils.clamp((t - c.sweepT) / 0.5, 0, 1);
      const e = u * u * (3 - 2 * u);
      if (e >= 0.999) {
        dummy.position.set(0, -20, 0);
        dummy.scale.setScalar(0.0001);
      } else {
        const px = THREE.MathUtils.lerp(c.x, binPos.x, e);
        const pz = THREE.MathUtils.lerp(c.z, binPos.z, e);
        const py = THREE.MathUtils.lerp(c.y, tableY + 0.12, e) + Math.sin(Math.PI * e) * 0.16;
        dummy.position.set(px, py, pz);
        dummy.scale.setScalar(1);
      }
      dummy.rotation.set(c.rot, c.rot * 1.3 + t * (u > 0 ? 4 : 0), 0);
      dummy.updateMatrix();
      chips.setMatrixAt(i, dummy.matrix);
    }
    chips.instanceMatrix.needsUpdate = true;

    rawStones.forEach((s) => { s.visible = t < T.workshopWideEnd + 0.5; });

    lights(l, t);
  }

  function lights(l: LightRig, t: number): void {
    l.reset();
    l.setShadowBox(7);
    l.hemi.color.setHex(0x6e8ab0);
    l.hemi.groundColor.setHex(0x161c22);
    l.hemi.intensity = 0.42;
    l.dirA.color.setHex(0x8fb4ea);
    l.dirA.intensity = 0.95;
    l.dirAAt([-12, 9, -4], [0, 0.5, 2]);

    // bright cool work lamp inside CNC cavity
    l.spot.color.setHex(0xdff2ff);
    l.spot.intensity = t >= T.workshopStart + 0.6 && t < T.workshopCleanEnd - 0.9 ? 11 : 2.2;
    l.spot.distance = 9;
    l.spot.angle = 1.15;
    l.spot.penumbra = 0.5;
    l.spotAt([0.1, 2.45, 0.55], [-0.3, 1.1, 0.1]);

    l.ptA.color.setHex(0x8fd8ff);
    l.ptA.intensity = 7;
    l.ptA.distance = 7;
    l.ptA.position.set(1.58, 1.7, 1.4); // screen cyan spill

    // cutting sparks warm flicker on machine
    const cutting = t >= T.workshopWideEnd && t <= T.workshopTrayStart;
    l.ptB.color.setHex(0xff8e2c);
    l.ptB.intensity = cutting ? 1.4 + Math.sin(t * 55) * 0.45 : 0;
    l.ptB.distance = 4;
    l.ptB.position.set(spindleTool.position.x - 0.2, 1.45, 0.2);

    // overhead cool inspection light on tray table during 36-count & cleanup
    l.ptC.color.setHex(0xc8e4ff);
    l.ptC.intensity = t >= T.workshopTrayStart - 0.4 ? 7.5 : 3;
    l.ptC.distance = 5.5;
    l.ptC.position.set(trayPos.x, 2.35, trayPos.z + 0.25);
  }

  return {
    group,
    handBrush,
    handCutter,
    spindleTool,
    chuckCenter,
    cutPoint,
    trayCenter: new THREE.Vector3(trayPos.x, trayPos.y + 0.02, trayPos.z),
    lights,
    update,
  };
}

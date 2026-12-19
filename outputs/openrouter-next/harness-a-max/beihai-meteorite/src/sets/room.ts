import * as THREE from "three";
import { voxelMaterial } from "@agentbench/voxel-kit";
import {
  boxMesh,
  voxelMat,
  voxelDiscGeometry,
  voxelRingGeometry,
  makeWoodTexture,
  makeBrickTexture,
  makePaperWindowTexture,
  makeWidmanstattenTexture,
  makeAntarcticPhotoTexture,
  makeLabelTexture,
  meteorRockGeometry,
  canvasTexture,
  mulberry32,
} from "../materials";
import { makeIronMeteorite, makeMarsMeteorite, makeTeacup, makeTeapot, makePhone, makeCap } from "../props";
import { T } from "../timeline";
import type { LightRig } from "../lighting";

export interface RoomSet {
  group: THREE.Group;
  update(t: number, l: LightRig): void;
  lights(l: LightRig, t: number): void;
  doorPivot: THREE.Group;
  safeDoorPivot: THREE.Group;
  safeDial: THREE.Object3D;
  workbenchTopY: number;
  cupA: THREE.Group;
  cupB: THREE.Group;
  teapotTable: THREE.Group;
  capTable: THREE.Group;
  deskStone: THREE.Group;
  deskMagnifier: THREE.Group;
  walnutStone: THREE.Mesh;
  appleStone: THREE.Mesh;
  threeStones: THREE.Mesh[];
  marsOnStage: THREE.Mesh;
  marsInSafe: THREE.Group;
  microscopeStageWorld: THREE.Vector3;
  safeBoxWorld: THREE.Vector3;
  velvetCenter: THREE.Vector3;
  steamCubes: THREE.InstancedMesh;
}

export function createRoomSet(): RoomSet {
  const group = new THREE.Group();

  const woodFloorMat = new THREE.MeshStandardMaterial({ map: makeWoodTexture("#3c2518", "#24140b", 10, [3, 3]), roughness: 0.75 });
  const woodDarkMat = new THREE.MeshStandardMaterial({ map: makeWoodTexture("#2e1b11", "#1a0e07", 6, [1, 1]), roughness: 0.65 });
  const rosewood = voxelMat(0x3b2115, { roughness: 0.58 });
  const brass = voxelMat(0xc8a24f, { metalness: 0.78, roughness: 0.3 });
  const brickMat = new THREE.MeshStandardMaterial({ map: makeBrickTexture(), roughness: 0.95, color: 0xb8aca0 });

  // room shell: x in [-5.2, 5.2], z in [-4.5, 6.5], height 4
  group.add(boxMesh(10.8, 0.2, 11.4, woodFloorMat, 0, -0.1, 1));
  group.add(boxMesh(10.8, 0.25, 11.4, voxelMat(0x1f160f), 0, 4.05, 1)); // ceiling
  // ceiling timber beams
  for (let z = -3.8; z <= 6; z += 1.8) group.add(boxMesh(10.6, 0.28, 0.26, woodDarkMat, 0, 3.85, z));

  // back wall (z=-4.5) with entry door opening at x=-1.8 (width 1.3)
  group.add(boxMesh(2.9, 4, 0.3, brickMat, -3.8, 2, -4.55));
  group.add(boxMesh(6.5, 4, 0.3, brickMat, 1.95, 2, -4.55));
  group.add(boxMesh(1.4, 1.15, 0.3, brickMat, -1.8, 3.42, -4.55));
  // wooden wall wainscot
  group.add(boxMesh(2.8, 1.1, 0.05, woodDarkMat, -3.8, 0.55, -4.38));
  group.add(boxMesh(6.4, 1.1, 0.05, woodDarkMat, 1.95, 0.55, -4.38));

  // left/right/far walls
  group.add(boxMesh(0.3, 4, 11.4, brickMat, -5.3, 2, 1));
  group.add(boxMesh(0.3, 4, 11.4, brickMat, 5.3, 2, 1));
  group.add(boxMesh(10.8, 4, 0.3, brickMat, 0, 2, 6.65));

  // interior entry door at (-1.8, z=-4.4)
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-2.42, 0, -4.4);
  const dPanel = boxMesh(1.26, 2.8, 0.1, woodDarkMat, 0.63, 1.4, 0);
  doorPivot.add(dPanel);
  // paper window insert on door upper half
  const doorPaper = new THREE.MeshStandardMaterial({ map: makePaperWindowTexture(), roughness: 0.9, color: 0x9c8b70 });
  doorPivot.add(boxMesh(0.82, 1.0, 0.12, doorPaper, 0.63, 1.95, 0));
  group.add(doorPivot);

  // glowing lattice paper windows on back wall & right wall
  const paperTex = makePaperWindowTexture();
  const winGlow = new THREE.MeshStandardMaterial({
    map: paperTex,
    emissive: 0x3a5378,
    emissiveIntensity: 0.5,
    roughness: 0.9,
  });
  group.add(boxMesh(1.5, 1.6, 0.08, winGlow, 3.55, 1.85, -4.36));
  group.add(boxMesh(0.08, 1.6, 1.5, winGlow, 5.12, 1.85, -3.2));

  // timber columns for siheyuan feel
  for (const x of [-4.8, -0.6, 4.8]) {
    group.add(new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.9, 0.28), rosewood).translateX(x).translateY(1.95).translateZ(-4.1));
  }

  // glass cabinets along all four walls
  const glassMat = new THREE.MeshBasicMaterial({
    color: 0xbfd9f2,
    transparent: true,
    opacity: 0.065,
    depthWrite: false,
  });
  const velvetMat = voxelMat(0x1f2a26, { roughness: 1 });
  const lampStripMat = new THREE.MeshBasicMaterial({ color: 0xffd79a, toneMapped: false });
  const shelfTopGlow = new THREE.MeshStandardMaterial({ color: 0x6b4c30, emissive: 0x5a3412, emissiveIntensity: 0.35, roughness: 0.9 });

  interface CabSpot {
    pos: THREE.Vector3;
    forward: THREE.Vector3; // direction cabinet faces into room
    width: number;
  }
  const cabSpots: CabSpot[] = [];
  const makeCabinet = (x: number, z: number, rotY: number): void => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    const W = 1.86, H = 3.05, D = 0.64;
    // back panel & side posts
    g.add(boxMesh(W, H, 0.06, woodDarkMat, 0, H / 2, -D / 2 + 0.03));
    g.add(boxMesh(0.08, H, D, rosewood, -W / 2 + 0.04, H / 2, 0));
    g.add(boxMesh(0.08, H, D, rosewood, W / 2 - 0.04, H / 2, 0));
    g.add(boxMesh(W + 0.08, 0.1, D + 0.06, rosewood, 0, H, 0));
    g.add(boxMesh(W, 0.32, D, rosewood, 0, 0.16, 0)); // bottom cabinet base
    const shelfYs = [0.34, 1.02, 1.7, 2.38];
    for (const sy of shelfYs) {
      const board = new THREE.Mesh(new THREE.BoxGeometry(W - 0.12, 0.04, D - 0.1), shelfTopGlow);
      board.position.set(0, sy, 0);
      board.receiveShadow = true;
      g.add(board);
      // warm mini spotlight strip under shelf above
      const strip = boxMesh(W - 0.28, 0.022, 0.05, lampStripMat, 0, sy + 0.62, D / 2 - 0.13, false);
      g.add(strip);
    }
    // glass front + brass frame trim + handle
    const pane = boxMesh(W - 0.14, H - 0.42, 0.015, glassMat, 0, 1.68, D / 2, false);
    pane.castShadow = false;
    pane.receiveShadow = false;
    g.add(pane);
    g.add(boxMesh(0.025, H - 0.42, 0.03, brass, -0.01, 1.68, D / 2 + 0.01));
    g.add(boxMesh(0.025, 0.16, 0.04, brass, 0.08, 1.6, D / 2 + 0.02));
    group.add(g);
    const f = new THREE.Vector3(Math.sin(rotY), 0, Math.cos(rotY));
    cabSpots.push({ pos: new THREE.Vector3(x, 0, z), forward: f, width: W });
  };

  // back wall cabinets (facing +Z into room)
  makeCabinet(-3.85, -4.05, 0);
  makeCabinet(0.15, -4.05, 0);
  makeCabinet(2.15, -4.05, 0);
  // left wall cabinets (facing +X -> rotY = +PI/2 since local +Z rotates to +X)
  for (const z of [-2.75, -0.75, 3.85]) makeCabinet(-4.82, z, Math.PI / 2);
  // right wall cabinets (facing -X -> rotY = -PI/2)
  for (const z of [-1.55, 0.45, 2.45, 4.45]) makeCabinet(4.82, z, -Math.PI / 2);
  // far wall cabinets (facing -Z -> rotY = PI)
  for (const x of [-3.7, -1.7, 0.3, 2.3, 4.0]) makeCabinet(x, 6.22, Math.PI);

  // instanced meteorites & stands in cabinets (merged into 5 draw calls)
  const rockPalettes: Array<{ pal: number[]; metal: number; rough: number }> = [
    { pal: [0x3d3f45, 0x555860, 0x2b2d32, 0x686b73], metal: 0.72, rough: 0.42 },
    { pal: [0x5e4b3a, 0x765e47, 0x47392d, 0x8c7357], metal: 0.15, rough: 0.88 },
    { pal: [0x4a3629, 0x6b4b33, 0x332822], metal: 0.25, rough: 0.8 },
    { pal: [0x7d7664, 0xa39576, 0x5d574b, 0xc2b27c], metal: 0.55, rough: 0.45 },
  ];
  const perMatMatrices: THREE.Matrix4[][] = rockPalettes.map(() => []);
  const standMatrices: THREE.Matrix4[] = [];
  const dummy = new THREE.Object3D();
  const shelfYs = [0.34, 1.02, 1.7, 2.38];
  let cabIndex = 0;
  for (const c of cabSpots) {
    for (let s = 0; s < shelfYs.length; s++) {
      const sy = shelfYs[s]!;
      for (let k = 0; k < 6; k++) {
        const localX = -0.68 + k * 0.27 + (((k * 17 + cabIndex * 7) % 5) - 2) * 0.01;
        const localZ = ((k * 13 + s * 7) % 3 - 1) * 0.08;
        // transform local cabinet coords to room
        const lx = c.forward.x * localZ + c.forward.z * localX; // since forward=(sin,0,cos), local +x axis is (cos,0,-sin)
        void lx;
        const rx = c.forward.z; // cos
        const rz = -c.forward.x; // -sin
        const wx = c.pos.x + rx * localX + c.forward.x * localZ;
        const wz = c.pos.z + rz * localX + c.forward.z * localZ;
        const mType = (k + s + cabIndex) % rockPalettes.length;
        const scale = 0.055 + ((k * 11 + s * 5 + cabIndex) % 7) * 0.011;
        dummy.position.set(wx, sy + 0.03 + 0.02, wz);
        dummy.rotation.set(k * 0.7, s * 1.3 + k, cabIndex * 0.4);
        dummy.scale.set(scale, scale * (0.7 + ((k + s) % 3) * 0.16), scale);
        dummy.updateMatrix();
        perMatMatrices[mType]!.push(dummy.matrix.clone());

        dummy.position.set(wx, sy + 0.03, wz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(0.13, 1, 0.13);
        dummy.updateMatrix();
        standMatrices.push(dummy.matrix.clone());
      }
    }
    cabIndex++;
  }
  // avoid cabinet interior doubling of rock count > cap (19 cabinets * 24 = 456 instances -> 4 draw calls, fine!)
  rockPalettes.forEach((rp, i) => {
    const geo = meteorRockGeometry(3, 0.29, 10 + i * 7, rp.pal, false);
    // normalize rock geometry so scale ~0.1 gives ~0.1m rocks: geometry radius ~4*0.22=0.88 -> scale 0.08 gives ~0.07m
    const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rp.rough, metalness: rp.metal }), perMatMatrices[i]!.length);
    perMatMatrices[i]!.forEach((m, j) => im.setMatrixAt(j, m));
    im.instanceMatrix.needsUpdate = true;
    im.receiveShadow = true;
    group.add(im);
  });
  const standIM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.05, 0.9), velvetMat, standMatrices.length);
  standMatrices.forEach((m, j) => standIM.setMatrixAt(j, m));
  standIM.instanceMatrix.needsUpdate = true;
  group.add(standIM);

  // workbench at (0.8, 0, 1.8), top y = 0.94
  const benchPos = new THREE.Vector3(0.8, 0, 1.8);
  const benchTopY = 0.94;
  group.add(boxMesh(2.7, 0.1, 1.15, woodDarkMat, benchPos.x, benchTopY - 0.05, benchPos.z));
  for (const dx of [-1.2, 1.2]) {
    for (const dz of [-0.46, 0.46]) group.add(boxMesh(0.11, 0.86, 0.11, rosewood, benchPos.x + dx, 0.43, benchPos.z + dz));
  }
  // felt mat & specimen trays
  group.add(boxMesh(1.05, 0.012, 0.56, velvetMat, benchPos.x - 0.25, benchTopY + 0.006, benchPos.z + 0.26));
  const velvetCenter = new THREE.Vector3(benchPos.x - 0.25, benchTopY + 0.012, benchPos.z + 0.26);

  // brass desk lamp with green shade at bench back-right corner (off dialogue sightlines)
  const lampBasePos = new THREE.Vector3(benchPos.x + 1.08, benchTopY, benchPos.z - 0.36);
  const lampBase = new THREE.Mesh(voxelDiscGeometry(5, 2, 0xc8a24f, 0.022), voxelMaterial({ metalness: 0.78, roughness: 0.3 }));
  lampBase.position.set(lampBasePos.x, benchTopY, lampBasePos.z);
  group.add(lampBase);
  const lampGroup = new THREE.Group();
  lampGroup.position.copy(lampBasePos);
  lampGroup.add(boxMesh(0.04, 0.58, 0.04, brass, 0, 0.3, 0));
  const lampArm = boxMesh(0.035, 0.42, 0.035, brass, -0.14, 0.56, 0.06);
  lampArm.rotation.z = 0.95;
  lampGroup.add(lampArm);
  const shadeMat = new THREE.MeshStandardMaterial({ color: 0x1d5a3c, emissive: 0x0d2e1d, emissiveIntensity: 0.4, roughness: 0.3 });
  lampGroup.add(boxMesh(0.26, 0.1, 0.22, shadeMat, -0.26, 0.64, 0.1));
  lampGroup.add(boxMesh(0.2, 0.025, 0.16, new THREE.MeshBasicMaterial({ color: 0xffe4ad, toneMapped: false }), -0.26, 0.585, 0.1, false));
  group.add(lampGroup);
  const lampWorldPos = new THREE.Vector3(benchPos.x + 1.08 - 0.26, benchTopY + 0.57, benchPos.z - 0.36 + 0.1);

  // prologue / hero desk stone on small velvet pad under lamp
  const deskStone = new THREE.Group();
  deskStone.position.set(velvetCenter.x - 0.18, benchTopY + 0.012, velvetCenter.z + 0.02);
  const heroRock = new THREE.Mesh(
    meteorRockGeometry(5, 0.022, 99, [0x48505b, 0x3a414b, 0x5e6774], false),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.42 }),
  );
  heroRock.position.y = 0.05;
  deskStone.add(heroRock);
  group.add(deskStone);

  // microscope (voxel blocky brass & black) at bench right end
  const microGroup = new THREE.Group();
  microGroup.position.set(benchPos.x - 0.08, benchTopY, benchPos.z - 0.38);
  microGroup.add(boxMesh(0.24, 0.03, 0.28, voxelMat(0x28303a, { metalness: 0.4, roughness: 0.5 }), 0, 0.015, 0));
  microGroup.add(boxMesh(0.045, 0.24, 0.06, brass, 0, 0.13, -0.1));
  microGroup.add(boxMesh(0.2, 0.022, 0.18, voxelMat(0x3a434f, { metalness: 0.4, roughness: 0.5 }), 0, 0.1, -0.01)); // stage
  const bodyTube = boxMesh(0.06, 0.13, 0.06, voxelMat(0x2e3641, { metalness: 0.4, roughness: 0.45 }), 0, 0.19, 0.0);
  bodyTube.rotation.x = -0.16;
  microGroup.add(bodyTube);
  microGroup.add(boxMesh(0.04, 0.06, 0.04, brass, 0, 0.27, 0.01));
  group.add(microGroup);
  const microscopeStageWorld = new THREE.Vector3(benchPos.x - 0.08, benchTopY + 0.111, benchPos.z - 0.39);

  // Mars hero meteorite on stage (visible after placed)
  const marsOnStage = makeMarsMeteorite(0.042);
  marsOnStage.position.set(velvetCenter.x + 0.1, velvetCenter.y + 0.038, velvetCenter.z - 0.03);
  marsOnStage.visible = false;
  group.add(marsOnStage);

  // magnifier resting on bench
  const deskMagnifier = new THREE.Group();
  const magRim = new THREE.Mesh(voxelRingGeometry(5, 4, 1, 0xc8a24f, 0.011), voxelMaterial({ metalness: 0.78, roughness: 0.3 }));
  deskMagnifier.add(magRim);
  deskMagnifier.rotation.x = Math.PI / 2;
  deskMagnifier.add(boxMesh(0.018, 0.11, 0.018, rosewood, 0, -0.1, 0));
  deskMagnifier.position.set(benchPos.x - 0.95, benchTopY + 0.02, benchPos.z + 0.28);
  group.add(deskMagnifier);

  // notebook, tea tray & two teacups, teapot on bench
  const paperMat = voxelMat(0xd8ceb6, { roughness: 0.95 });
  const nb1 = boxMesh(0.22, 0.015, 0.3, paperMat, benchPos.x - 0.78, benchTopY + 0.012, benchPos.z - 0.32);
  nb1.rotation.y = 0.12;
  const nb2 = boxMesh(0.22, 0.015, 0.3, paperMat, benchPos.x - 0.56, benchTopY + 0.012, benchPos.z - 0.29);
  nb2.rotation.y = -0.08;
  group.add(nb1, nb2);

  const teaTrayPos = new THREE.Vector3(benchPos.x - 0.62, benchTopY, benchPos.z - 0.05);
  group.add(boxMesh(0.46, 0.025, 0.28, rosewood, teaTrayPos.x, benchTopY + 0.012, teaTrayPos.z));
  const cupAObj = makeTeacup(0.0095);
  const cupBObj = makeTeacup(0.0095);
  const cupA = cupAObj.root;
  const cupB = cupBObj.root;
  cupA.position.set(teaTrayPos.x + 0.06, benchTopY + 0.025, teaTrayPos.z);
  cupB.position.set(teaTrayPos.x - 0.11, benchTopY + 0.025, teaTrayPos.z + 0.02);
  group.add(cupA, cupB);
  const teapotTable = makeTeapot(0.015).root;
  teapotTable.position.set(teaTrayPos.x - 0.02, benchTopY + 0.065, teaTrayPos.z - 0.07);
  group.add(teapotTable);

  // phone prop on table during no-bargain (also Zhang holds one)
  const tablePhone = makePhone(0.016);
  tablePhone.position.set(benchPos.x - 0.68, benchTopY + 0.014, benchPos.z + 0.34);
  tablePhone.rotation.y = 0.4;
  group.add(tablePhone);

  // iron stones for size selection
  const capTable = makeCap(0.013);
  capTable.position.set(benchPos.x - 1.12, benchTopY + 0.045, benchPos.z - 0.32);
  capTable.rotation.y = 0.5;
  group.add(capTable);

  const walnutStone = makeIronMeteorite(0.04, 41, true);
  const appleStone = makeIronMeteorite(0.055, 42, true);
  group.add(walnutStone, appleStone);
  const threeStones = [
    makeIronMeteorite(0.068, 51, true),
    makeIronMeteorite(0.066, 52, true),
    makeIronMeteorite(0.07, 53, true),
  ];
  const widSliceMat = new THREE.MeshStandardMaterial({
    map: makeWidmanstattenTexture(),
    roughness: 0.28,
    metalness: 0.72,
  });
  const sliceEdgeMat = voxelMat(0x7d8896, { metalness: 0.75, roughness: 0.3 });
  threeStones.forEach((st, si) => {
    const geo = st.geometry as THREE.BufferGeometry;
    geo.computeBoundingBox();
    const bb = geo.boundingBox!;
    const sz = bb.getSize(new THREE.Vector3());
    const winW = Math.min(sz.x, sz.z) * 0.62;
    const winH = 0.01;
    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(winW, winH, winW),
      [sliceEdgeMat, sliceEdgeMat, widSliceMat, sliceEdgeMat, sliceEdgeMat, sliceEdgeMat],
    );
    cap.position.set(0, bb.max.y - winH * 0.5 + 0.002, 0);
    cap.rotation.y = (si - 1) * 0.28;
    cap.castShadow = true;
    cap.receiveShadow = true;
    st.add(cap);
    st.rotation.y = si * 0.35;
    group.add(st);
  });

  // safe cabinet on left wall gap (z = 1.55, between cabinets at -0.75 and 3.85? gap between -0.75+0.93=0.18 and 3.85-0.93=2.92 -> safe at z=1.55 fits!)
  const safeCab = new THREE.Group();
  safeCab.position.set(-4.95, 0, 1.55);
  safeCab.rotation.y = Math.PI / 2; // local +Z faces +X into room
  const steelSafe = voxelMat(0x272d35, { metalness: 0.35, roughness: 0.5 });
  // hollow safe interior built from steel plates so the Mars meteorite sits in real open space
  safeCab.add(boxMesh(0.1, 2.1, 0.85, steelSafe, -0.55, 1.05, -0.08));
  safeCab.add(boxMesh(0.1, 2.1, 0.85, steelSafe, 0.55, 1.05, -0.08));
  safeCab.add(boxMesh(1.2, 0.1, 0.85, steelSafe, 0, 2.05, -0.08));
  safeCab.add(boxMesh(1.2, 0.1, 0.85, steelSafe, 0, 0.05, -0.08));
  safeCab.add(boxMesh(1.05, 2.0, 0.08, steelSafe, 0, 1.05, -0.48));
  safeCab.add(boxMesh(1.02, 0.04, 0.75, steelSafe, 0, 1.08, -0.08)); // shelf under door opening
  safeCab.add(boxMesh(0.92, 0.02, 0.58, velvetMat, 0, 1.11, -0.06)); // velvet tray inside
  safeCab.add(boxMesh(0.34, 0.025, 0.05, lampStripMat, 0, 1.67, 0.18, false)); // interior mini display lamp

  // safe door pivot on left edge
  const safeDoorPivot = new THREE.Group();
  safeDoorPivot.position.set(-0.52, 1.28, 0.47);
  const sdPanel = boxMesh(1.04, 0.88, 0.1, voxelMat(0x434c57, { metalness: 0.7, roughness: 0.36 }), 0.52, 0, 0.04);
  safeDoorPivot.add(sdPanel);
  const safeDial = new THREE.Group();
  safeDial.position.set(0.66, 0.02, 0.11);
  const dialHolder = new THREE.Group();
  dialHolder.rotation.x = Math.PI / 2;
  const dialDisc = new THREE.Mesh(voxelDiscGeometry(4, 1, 0xc8a24f, 0.015), voxelMaterial({ metalness: 0.78, roughness: 0.3 }));
  dialHolder.add(dialDisc);
  safeDial.add(dialHolder);
  safeDial.add(boxMesh(0.015, 0.11, 0.03, voxelMat(0x22272e), 0, 0, 0.03));
  safeDoorPivot.add(safeDial);
  // 3-spoke handle
  safeDoorPivot.add(boxMesh(0.24, 0.03, 0.04, brass, 0.32, -0.08, 0.12));
  safeDoorPivot.add(boxMesh(0.03, 0.24, 0.04, brass, 0.32, -0.08, 0.12));
  safeCab.add(safeDoorPivot);

  // Mars stone on velvet shelf inside real safe cavity
  const marsInSafe = new THREE.Group();
  marsInSafe.position.set(0, 1.14, 0.04);
  safeCab.add(boxMesh(0.24, 0.03, 0.24, voxelMat(0x54141d, { roughness: 0.95 }), 0, 1.125, 0.04)); // crimson cushion
  const marsSmall = makeMarsMeteorite(0.024);
  marsSmall.position.set(0, 0.024, 0);
  marsInSafe.add(marsSmall);
  safeCab.add(marsInSafe);
  group.add(safeCab);

  const safeBoxWorld = new THREE.Vector3(-4.35, 1.2, 1.55);

  // coal stove in corner with warm glowing embers
  const stovePos = new THREE.Vector3(-4.15, 0, -3.2);
  group.add(boxMesh(0.55, 0.78, 0.55, voxelMat(0x22252a, { metalness: 0.4, roughness: 0.7 }), stovePos.x, 0.39, stovePos.z));
  group.add(boxMesh(0.16, 2.9, 0.16, voxelMat(0x1c1e22), stovePos.x, 2.1, stovePos.z - 0.1));
  const emberMat = new THREE.MeshBasicMaterial({ color: 0xff5a1a, toneMapped: false });
  group.add(boxMesh(0.34, 0.12, 0.04, emberMat, stovePos.x, 0.22, stovePos.z + 0.28, false));

  // wall clock with swinging pendulum & dial
  const clockCanvas = canvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = "#e9dec4";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#2b2118";
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = "#2b2118";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.fillRect(64 + Math.sin(a) * 48 - 2, 64 - Math.cos(a) * 48 - 2, 4, 4);
    }
    ctx.strokeStyle = "#1e1812";
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(48, 42); ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(92, 50); ctx.stroke();
  }, { nearest: false });
  const clockGroup = new THREE.Group();
  clockGroup.position.set(0.15, 2.35, -4.28); // above front-facing cabinet? cabinet height 3.05 at x=0.15 -> put clock at y=3.35 or between cabinets: place on left wall above safe? Put clock on column/pier at x=-1.8? Door at x=-1.8 height 2.8 -> put clock on back wall at x=-1.8? Above door y=3.3 works!
  clockGroup.position.set(-1.8, 3.32, -4.32);
  clockGroup.add(boxMesh(0.52, 0.72, 0.14, rosewood, 0, 0, 0));
  const dial = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.02), new THREE.MeshStandardMaterial({ map: clockCanvas, roughness: 0.8 }));
  dial.position.set(0, 0.12, 0.08);
  clockGroup.add(dial);
  const pendulumPivot = new THREE.Group();
  pendulumPivot.position.set(0, -0.08, 0.08);
  pendulumPivot.add(boxMesh(0.015, 0.22, 0.015, brass, 0, -0.1, 0));
  pendulumPivot.add(boxMesh(0.06, 0.06, 0.02, brass, 0, -0.21, 0));
  clockGroup.add(pendulumPivot);
  group.add(clockGroup);

  // Antarctic expedition framed photo & map on walls (visible background)
  const photoTex = makeAntarcticPhotoTexture();
  const photoMat = new THREE.MeshStandardMaterial({ map: photoTex, roughness: 0.8 });
  const photoFrame = boxMesh(0.72, 0.56, 0.04, rosewood, -3.85, 2.05, -4.32);
  // cabinet at x=-3.85 covers that wall -> place Antarctic photo on right wall section between cabinets or on back wall door pier x=-0.55
  photoFrame.position.set(-0.55, 2.0, -4.34);
  group.add(photoFrame);
  const photoPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.48), photoMat);
  photoPlane.position.set(-0.55, 2.0, -4.315);
  group.add(photoPlane);
  // second larger Antarctic photo on inner partition board near workbench (standing easel frame on bench side cabinet)
  const antLabel = makeLabelTexture("南极冰原考察 · 总参测绘局", "#242e36", "#d8d2c2", 256, 36);
  group.add(boxMesh(0.7, 0.08, 0.02, new THREE.MeshStandardMaterial({ map: antLabel }), -0.55, 1.68, -4.32));

  // Widmanstatten display sample card on bench
  const widMat = new THREE.MeshStandardMaterial({ map: makeWidmanstattenTexture(), roughness: 0.4, metalness: 0.7 });
  group.add(boxMesh(0.12, 0.06, 0.1, widMat, benchPos.x + 0.35, benchTopY + 0.03, benchPos.z - 0.4));

  // tea steam voxel motes rising from cupA/cupB
  const steamCount = 16;
  const steamCubes = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.016, 0.016, 0.016),
    new THREE.MeshBasicMaterial({ color: 0xfff2dc, transparent: true, opacity: 0.22, depthWrite: false }),
    steamCount,
  );
  steamCubes.frustumCulled = false;
  group.add(steamCubes);

  const dummy2 = new THREE.Object3D();

  function update(t: number, l: LightRig): void {
    // interior door opens from t=14.35 to 16.6 (continues from hutong), closes quietly later (~32s)
    const openIn = THREE.MathUtils.clamp((t - 14.3) / 2.3, 0, 1);
    const closeLate = THREE.MathUtils.clamp((t - 31) / 2.5, 0, 1);
    const openAng = (1 - closeLate * closeLate) * (openIn * openIn * (3 - 2 * openIn)) * 1.45;
    doorPivot.rotation.y = -openAng;

    // safe dial spins during safeSpinStart..safeDoorOpen; safe door opens at safeDoorOpen
    const spinDur = T.safeDoorOpen - T.safeSpinStart;
    const spinU = THREE.MathUtils.clamp((t - T.safeSpinStart) / spinDur, 0, 1);
    safeDial.rotation.z = spinU * Math.PI * 8 + (spinU > 0 && spinU < 1 ? Math.sin(spinU * 60) * 0.12 : 0);
    const sOpen = THREE.MathUtils.clamp((t - T.safeDoorOpen) / 1.35, 0, 1);
    const closeSafe = THREE.MathUtils.clamp((t - (T.v["v16"]!.s + 1.3)) / 1.4, 0, 1);
    safeDoorPivot.rotation.y = -sOpen * sOpen * (3 - 2 * sOpen) * (1 - closeSafe * closeSafe) * 1.85;

    // pendulum swing 1 Hz half-period matching tick-tock
    pendulumPivot.rotation.z = Math.sin(t * Math.PI) * 0.28;

    // Mars stone locations: in safe -> collector hand case -> microscope stage
    const takeFromSafe = T.safeDoorOpen + 0.85;
    const placeOnStage = T.v["v14"]!.s - 1.25;
    const putAway = T.v["v16"]!.s + 0.4;
    marsInSafe.visible = t < takeFromSafe || t >= putAway;
    marsOnStage.visible = t >= placeOnStage && t < putAway;
    steamCubes.visible = t >= T.teaPourStart;
  marsOnStage.position.set(velvetCenter.x + 0.1, velvetCenter.y + 0.038, velvetCenter.z - 0.03);

    // iron stones placement on bench velvet:
    // walnut visible during R12/R13 (before three big stones), apple after walnut swap, 3 big stones laid from ~v19 end
    const v19s = T.v["v19"]!.s;
    const v20s = T.v["v20"]!.s;
    walnutStone.visible = t >= T.v["v18"]!.s + 1.6 && t < v19s + 0.15;
    walnutStone.position.set(velvetCenter.x - 0.06, velvetCenter.y + 0.04, velvetCenter.z);
    appleStone.visible = t >= v19s + 0.15 && t < v20s - 1.8;
    appleStone.position.set(velvetCenter.x - 0.06, velvetCenter.y + 0.055, velvetCenter.z);

    threeStones.forEach((st, i) => {
      const appear = v20s - 1.8 + i * 0.32;
      st.visible = t >= appear && t < T.roomEnd;
      const px = velvetCenter.x - 0.24 + i * 0.24;
      st.position.set(px, velvetCenter.y + 0.068, velvetCenter.z - 0.01 + (i % 2) * 0.025);
      st.rotation.set(0, Math.sin(t * 0.4 + i * 1.3) * 0.35 + i * 0.45, 0); // windows face up while gently yawing
    });

    capTable.visible = t >= 58 && t < T.roomEnd;
    // hero desk stone (prologue match cut object & stays on bench pad early)
    deskStone.visible = t < T.v["v16"]!.s;
    deskStone.rotation.y = t < T.prologueS2End ? 0.4 : Math.sin(t * 0.3) * 0.2;

    // phone on bench visible during payment / no bargain for clear screen read
    tablePhone.visible = t >= T.v["v22"]!.s - 0.5 && t < T.roomEnd;

    if (t < 23.4) {
      cupA.visible = false;
      cupB.visible = false;
      teapotTable.visible = false;
    }

    // tea steam above both cups (and slightly above hand cup area when lifted)
    for (let i = 0; i < steamCount; i++) {
      const src = i % 2 === 0 ? cupA.position : cupB.position;
      const age = (t * 0.42 + i * 0.173) % 1;
      dummy2.position.set(
        src.x + Math.sin(t * 1.8 + i * 2.1) * 0.015 * age,
        src.y + 0.055 + age * 0.22,
        src.z + Math.cos(t * 1.5 + i) * 0.012 * age,
      );
      const sc = (0.6 + age * 1.1) * (1 - age * 0.7);
      dummy2.scale.setScalar(sc);
      dummy2.rotation.set(age * 2, i, age);
      dummy2.updateMatrix();
      steamCubes.setMatrixAt(i, dummy2.matrix);
    }
    steamCubes.instanceMatrix.needsUpdate = true;

    lights(l, t);
  }

  function lights(l: LightRig, t: number): void {
    l.reset();
    l.setShadowBox(7);
    l.hemi.color.setHex(0xa89074);
    l.hemi.groundColor.setHex(0x3a2818);
    l.hemi.intensity = 0.56;

    l.dirA.color.setHex(0xffd6a0);
    l.dirA.intensity = 1.25;
    l.dirAAt([2.4, 4.8, 5.2], [0.3, 1.4, 1.7]);

    l.dirB.color.setHex(0x7ea4e0);
    l.dirB.intensity = 0.52;
    l.dirB.position.set(-3.5, 3.0, -3.5);

    l.dirC.color.setHex(0xffbe78);
    l.dirC.intensity = 0.5;
    l.dirC.position.set(-3.5, 2.2, 3.8);

    l.spot.color.setHex(0xffd28a);
    l.spot.intensity = 6.8;
    l.spot.distance = 7;
    l.spot.angle = 1.05;
    l.spot.penumbra = 0.6;
    l.spotAt([lampWorldPos.x, lampWorldPos.y, lampWorldPos.z], [velvetCenter.x, benchTopY, velvetCenter.z]);

    l.ptA.color.setHex(0xffb764);
    l.ptA.intensity = 4.5;
    l.ptA.distance = 8;
    l.ptA.position.set(-2.8, 2.1, -2.4);
    l.ptB.color.setHex(0xffc478);
    l.ptB.intensity = 4.5;
    l.ptB.distance = 8;
    l.ptB.position.set(3.2, 2.1, 3.2);
    if (t >= T.safeSpinStart - 1 && t < T.v["v16"]!.s) {
      l.ptB.intensity = 0.75;
      l.ptB.distance = 2.6;
      l.ptB.decay = 2;
      l.ptB.position.set(-4.05, 1.42, 1.55);
    }

    const placeOnStage = T.v["v14"]!.s - 1.25;
    if (t >= placeOnStage - 1.5 && t < T.v["v16"]!.s) {
      l.ptC.color.setHex(0xeef6ff);
      l.ptC.intensity = 0.18;
      l.ptC.distance = 1.4;
      l.ptC.decay = 2;
      l.ptC.position.set(marsOnStage.position.x + 0.06, marsOnStage.position.y + 0.2, marsOnStage.position.z + 0.12);
    } else {
      l.ptC.color.setHex(0xff8844);
      l.ptC.intensity = 1.8;
      l.ptC.distance = 4;
      l.ptC.position.set(stovePos.x, 0.4, stovePos.z + 0.4);
    }
  }

  return {
    group,
    update,
    lights,
    doorPivot,
    safeDoorPivot,
    safeDial,
    workbenchTopY: benchTopY,
    cupA,
    cupB,
    teapotTable,
    capTable,
    deskStone,
    deskMagnifier,
    walnutStone,
    appleStone,
    threeStones,
    marsOnStage,
    marsInSafe,
    microscopeStageWorld,
    safeBoxWorld,
    velvetCenter,
    steamCubes,
  };
}

import * as THREE from "three";
import { applyPose, createFigure, voxelMaterial, voxelModel, voxelTerrain, type Figure } from "@agentbench/voxel-kit";
import { hash3, makeRng } from "../config";
import {
  buildIronMeteorite,
  buildLoupeMesh,
  buildPhoneMesh,
  buildTeacupMesh,
} from "../characters/props";
import {
  createCollectorBody,
  createCollectorClothes,
  createZhangBody,
  createZhangUniform,
} from "../characters/skins";

export interface CourtyardWorld {
  group: THREE.Group;
  zhang: Figure;
  collector: Figure;
  zhangCup: THREE.Mesh;
  tableCup: THREE.Mesh;
  collectorLoupe: THREE.Mesh;
  zhangPhone: THREE.Mesh;
  marsRock: THREE.Mesh;
  safeDoorPivot: THREE.Group;
  cabinetSlideDoor: THREE.Mesh;
  ironChunks: THREE.Mesh[];
  dustMotes: THREE.InstancedMesh;
  dustBase: Float32Array;
  lampLight: THREE.PointLight;
  dispose: () => void;
}

export function createCourtyardWorld(): CourtyardWorld {
  const group = new THREE.Group();
  group.name = "world:courtyard";

  // Subtle grey Beijing brick floor using voxelTerrain (one draw call, authentic blocks!)
  const floorGeo = voxelTerrain(
    36,
    28,
    () => 1,
    (x, _y, z, top) => {
      if (!top) return 0x2c2926;
      const tile = (Math.floor(x / 2) + Math.floor(z / 2)) % 2 === 0;
      const n = hash3(x * 3, 1, z * 3);
      const base = tile ? 0x454341 : 0x3b3938;
      return n > 0.72 ? base + 0x050505 : base;
    },
    { voxel: 0.28 },
  );
  const floor = new THREE.Mesh(floorGeo, voxelMaterial({ roughness: 0.88, metalness: 0.05 }));
  floor.position.set(0, -0.14, 0);
  floor.receiveShadow = true;
  group.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0x342a22, roughness: 0.92, metalness: 0.02 });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0x462b1c, roughness: 0.8, metalness: 0.04 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x2c1b12, roughness: 0.74, metalness: 0.05 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xaed0e8,
    transparent: true,
    opacity: 0.19,
    roughness: 0.12,
    metalness: 0.2,
    depthWrite: false,
  });

  // Back, left, right walls & ceiling rafters (traditional dim siheyuan hall)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(10.2, 4.1, 0.3), wallMat);
  backWall.position.set(0, 2.05, -3.9);
  backWall.receiveShadow = true;
  group.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.1, 8.2), wallMat);
  leftWall.position.set(-5.0, 2.05, 0);
  leftWall.receiveShadow = true;
  group.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.1, 8.2), wallMat);
  rightWall.position.set(5.0, 2.05, 0);
  rightWall.receiveShadow = true;
  group.add(rightWall);

  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.25, 8.4), darkWoodMat);
  ceiling.position.set(0, 4.05, 0);
  group.add(ceiling);

  // Exposed mahogany roof beams & columns
  for (let i = -2; i <= 2; i++) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 7.8), timberMat);
    beam.position.set(i * 2.1, 3.82, 0);
    beam.castShadow = true;
    group.add(beam);
  }
  for (const [cx, cz] of [[-4.4, -3.4], [4.4, -3.4], [-4.4, 1.8], [4.4, 1.8]] as const) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.9, 0.28), timberMat);
    col.position.set(cx, 1.95, cz);
    col.castShadow = true;
    group.add(col);
  }

  // Traditional lattice paper window on right wall casting cool twilight blue
  const winGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 1.9, 2.8),
    new THREE.MeshStandardMaterial({
      color: 0x3b5878,
      emissive: 0x26415e,
      emissiveIntensity: 0.9,
      roughness: 0.7,
    }),
  );
  winGlow.position.set(4.82, 2.1, 0.6);
  group.add(winGlow);
  // Crisp voxel wooden muntins
  for (let iy = 0; iy < 5; iy++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 2.86), darkWoodMat);
    bar.position.set(4.79, 1.2 + iy * 0.45, 0.6);
    group.add(bar);
  }
  for (let iz = 0; iz < 6; iz++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.96, 0.06), darkWoodMat);
    bar.position.set(4.79, 2.1, -0.75 + iz * 0.54);
    group.add(bar);
  }

  // Illuminated glass meteorite museum cabinets lining the back & left walls
  let cabinetSlideDoor!: THREE.Mesh;
  const rng = makeRng(2026);
  const addCabinet = (x: number, z: number, rotY: number, isHeroCabinet = false): void => {
    const cab = new THREE.Group();
    cab.position.set(x, 0, z);
    cab.rotation.y = rotY;

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.85, 0.68), darkWoodMat);
    base.position.y = 0.425;
    base.castShadow = true;
    base.receiveShadow = true;
    cab.add(base);

    const topCap = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 0.72), timberMat);
    topCap.position.y = 2.68;
    cab.add(topCap);

    // Side/back wood backing
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.82, 1.8, 0.08), new THREE.MeshStandardMaterial({ color: 0x1d2324, roughness: 0.9 }));
    back.position.set(0, 1.75, -0.3);
    cab.add(back);

    for (const sx of [-0.88, 0.88]) {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.8, 0.64), darkWoodMat);
      side.position.set(sx, 1.75, 0);
      cab.add(side);
    }

    // Two internal display shelves with small voxel rocks
    for (let sh = 0; sh < 2; sh++) {
      const sy = 1.32 + sh * 0.68;
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.05, 0.56), new THREE.MeshStandardMaterial({ color: 0x2f251e, roughness: 0.8 }));
      shelf.position.set(0, sy, -0.02);
      cab.add(shelf);
      for (let k = -1; k <= 1; k++) {
        const rock = buildIronMeteorite(Math.floor(rng() * 100) + sh * 11 + k * 7, 0.018, 6);
        rock.position.set(k * 0.46, sy + 0.08, -0.02);
        rock.rotation.set(rng() * 2, rng() * 3, rng() * 2);
        cab.add(rock);
        // Tiny ivory specimen placard block
        const card = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.04, 0.06),
          new THREE.MeshStandardMaterial({ color: 0xd9cfb8, roughness: 0.7 }),
        );
        card.position.set(k * 0.46, sy + 0.045, 0.16);
        cab.add(card);
      }
    }

    // Internal warm museum LED bar
    const ledStrip = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.04, 0.1),
      new THREE.MeshStandardMaterial({ color: 0xffe6b3, emissive: 0xffc66d, emissiveIntensity: 2.0 }),
    );
    ledStrip.position.set(0, 2.58, 0.08);
    cab.add(ledStrip);

    const door = new THREE.Mesh(new THREE.BoxGeometry(1.68, 1.72, 0.04), glassMat);
    door.position.set(0, 1.74, 0.3);
    cab.add(door);
    if (isHeroCabinet) cabinetSlideDoor = door;

    group.add(cab);
  };

  addCabinet(-2.2, -3.45, 0, true);
  addCabinet(0.0, -3.45, 0, false);
  addCabinet(2.2, -3.45, 0, false);
  addCabinet(-4.48, -1.2, Math.PI / 2, false);
  addCabinet(-4.48, 1.0, Math.PI / 2, false);

  // One warm cabinet wash light illuminating the wall specimens
  const cabLightL = new THREE.PointLight(0xffcb80, 5.5, 6.2, 1.6);
  cabLightL.position.set(-2.1, 2.4, -2.6);
  group.add(cabLightL);
  const cabLightR = new THREE.PointLight(0xffbe6a, 4.8, 6.0, 1.6);
  cabLightR.position.set(1.9, 2.4, -2.6);
  group.add(cabLightR);

  // Heavy steel safe on right rear corner holding the prized Mars rock
  const safeGroup = new THREE.Group();
  safeGroup.position.set(3.65, 0, -2.4);
  safeGroup.rotation.y = -0.35;
  const safeMat = new THREE.MeshStandardMaterial({ color: 0x2a3136, roughness: 0.48, metalness: 0.68 });
  const safeBody = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.05, 0.78), safeMat);
  safeBody.position.y = 0.525;
  safeBody.castShadow = true;
  safeBody.receiveShadow = true;
  safeGroup.add(safeBody);

  const safeDoorPivot = new THREE.Group();
  safeDoorPivot.position.set(-0.42, 0.525, 0.39);
  const doorMesh = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.96, 0.08), new THREE.MeshStandardMaterial({ color: 0x384148, roughness: 0.42, metalness: 0.74 }));
  doorMesh.position.set(0.42, 0, 0.02);
  safeDoorPivot.add(doorMesh);
  const dial = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.08), new THREE.MeshStandardMaterial({ color: 0xc29e52, metalness: 0.85, roughness: 0.25 }));
  dial.position.set(0.62, 0.02, 0.09);
  safeDoorPivot.add(dial);
  safeGroup.add(safeDoorPivot);
  group.add(safeGroup);

  // Center antique wooden workbench with dark green felt mat
  const bench = new THREE.Group();
  bench.position.set(0, 0, -0.8);
  const tabletop = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.12, 1.15), timberMat);
  tabletop.position.y = 0.86;
  tabletop.castShadow = true;
  tabletop.receiveShadow = true;
  bench.add(tabletop);
  const felt = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.025, 0.72), new THREE.MeshStandardMaterial({ color: 0x203b31, roughness: 0.96 }));
  felt.position.set(0, 0.93, 0);
  felt.receiveShadow = true;
  bench.add(felt);
  for (const [lx, lz] of [[-1.12, -0.45], [1.12, -0.45], [-1.12, 0.45], [1.12, 0.45]] as const) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.84, 0.14), darkWoodMat);
    leg.position.set(lx, 0.42, lz);
    leg.castShadow = true;
    bench.add(leg);
  }
  group.add(bench);

  // Voxel brass desk lamp
  const lampGeo = voxelModel({
    palette: { b: 0x8f6b32, s: 0x28543d, l: 0xffe29a },
    layers: [
      ["..sss..", ".sllls.", "...b...", "...b...", "...b...", ".bbbbb."],
      [".sssss.", "sllllls", "...b...", "...b...", "...b...", "bbbbbbb"],
    ],
    axis: "z",
    voxel: 0.065,
  });
  const lamp = new THREE.Mesh(lampGeo, voxelMaterial({ roughness: 0.35, metalness: 0.65 }));
  lamp.position.set(-0.92, 1.12, -1.05);
  lamp.castShadow = true;
  group.add(lamp);

  const lampLight = new THREE.PointLight(0xffcb7a, 9.5, 8.5, 1.5);
  lampLight.position.set(-0.62, 1.55, -0.82);
  lampLight.castShadow = true;
  lampLight.shadow.mapSize.set(1024, 1024);
  lampLight.shadow.bias = -0.001;
  group.add(lampLight);

  // Warm key bounce + cool twilight rim from window
  const hemi = new THREE.HemisphereLight(0x6b84a3, 0x2c2017, 0.52);
  group.add(hemi);
  const windowFill = new THREE.DirectionalLight(0x5e82ad, 0.55);
  windowFill.position.set(5.5, 3.0, 2.0);
  group.add(windowFill);

  // Tiny prized Mars meteorite resting on velvet cushion on the bench
  const velvet = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.05, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x5d191b, roughness: 0.95 }),
  );
  velvet.position.set(0.32, 0.96, 0.16);
  bench.add(velvet);

  const marsRock = new THREE.Mesh(
    voxelModel({
      palette: { r: 0x8f4d3b, o: 0xb3694d, d: 0x542c22 },
      layers: [
        [".ro.", "rdor", ".dd."],
        ["or.", "rod", "dro"].map((s) => s + "."),
      ],
      axis: "y",
      voxel: 0.025,
    }),
    voxelMaterial({ roughness: 0.65, metalness: 0.12 }),
  );
  marsRock.position.set(0.32, 1.02, 0.16);
  marsRock.castShadow = true;
  group.add(marsRock);

  // Three hero apple-sized iron meteorites (placed onto the felt mat during S07!)
  const ironChunks = [
    buildIronMeteorite(11, 0.026, 8),
    buildIronMeteorite(29, 0.028, 9),
    buildIronMeteorite(47, 0.027, 8),
  ];
  ironChunks.forEach((m, i) => {
    m.position.set(-0.34 + i * 0.3, 1.04, -0.78 + (i === 1 ? -0.08 : 0.04));
    m.rotation.set(0.2 * i, 0.9 * i, 0.15);
    m.visible = false;
    group.add(m);
  });

  // Characters created via @agentbench/voxel-kit
  const zhang = createFigure({
    body: createZhangBody().texture,
    clothes: createZhangUniform().texture,
    heightM: 1.82,
    arm: "classic",
  });
  zhang.root.position.set(-0.9, 0, 1.05);
  zhang.root.rotation.y = Math.PI - 0.35;
  group.add(zhang.root);

  const collector = createFigure({
    body: createCollectorBody().texture,
    clothes: createCollectorClothes().texture,
    heightM: 1.72,
    arm: "classic",
  });
  collector.root.position.set(0.42, 0, -1.78);
  collector.root.rotation.y = 0.22;
  group.add(collector.root);

  // Held props mounted strictly onto voxel-kit anchors
  const zhangCup = buildTeacupMesh();
  zhangCup.position.set(0, 0.4, 0.8);
  zhang.anchors.handR.add(zhangCup);
  zhangCup.visible = false;

  const tableCup = buildTeacupMesh();
  tableCup.scale.setScalar(0.068);
  tableCup.position.set(-0.52, 1.0, -0.52);
  group.add(tableCup);

  const collectorCup = buildTeacupMesh();
  collectorCup.scale.setScalar(0.068);
  collectorCup.position.set(0.68, 1.0, -0.98);
  group.add(collectorCup);

  const zhangPhone = buildPhoneMesh();
  zhangPhone.position.set(0, 0.4, 1.0);
  zhang.anchors.handL.add(zhangPhone);
  zhangPhone.visible = false;

  const collectorLoupe = buildLoupeMesh();
  collectorLoupe.position.set(0, 0.2, 1.1);
  collector.anchors.handR.add(collectorLoupe);

  applyPose(zhang, {});
  applyPose(collector, {});

  // Floating warm amber dust motes (tiny voxel cubes!)
  const moteCount = 90;
  const moteGeo = new THREE.BoxGeometry(0.022, 0.022, 0.022);
  const moteMat = new THREE.MeshBasicMaterial({
    color: 0xffd796,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
  });
  const dustMotes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
  const dustBase = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    dustBase[i * 3 + 0] = (rng() - 0.5) * 7.2;
    dustBase[i * 3 + 1] = 0.6 + rng() * 2.8;
    dustBase[i * 3 + 2] = -3.0 + rng() * 5.0;
  }
  group.add(dustMotes);

  return {
    group,
    zhang,
    collector,
    zhangCup,
    tableCup,
    collectorLoupe,
    zhangPhone,
    marsRock,
    safeDoorPivot,
    cabinetSlideDoor,
    ironChunks,
    dustMotes,
    dustBase,
    lampLight,
    dispose: () => {
      zhang.dispose();
      collector.dispose();
      moteGeo.dispose();
      moteMat.dispose();
    },
  };
}

import * as THREE from "three";
import { box } from "./common";
import { concreteTexture, labelTexture } from "../textures";
import { buildCaselessRound, buildGlueBottle, makeMeteoriteMesh, makeRod } from "../models";
import { VoxelParticles } from "../particles";

export interface BasementSlot {
  group: THREE.Group;
  tip: THREE.Mesh;
  cap: THREE.Mesh;
}

export interface BasementSet {
  root: THREE.Group;
  bulbLight: THREE.SpotLight;
  bulbBounce: THREE.PointLight;
  cornerFill: THREE.PointLight;
  ventBlue: THREE.PointLight;
  bulbMesh: THREE.Mesh;
  cordGroup: THREE.Group;
  slots: BasementSlot[];
  pileTips: THREE.Mesh[];
  pliersProp: THREE.Group;
  glueBottle: THREE.Group;
  knifeProp: THREE.Group;
  bundleGroup: THREE.Group;
  flapL: THREE.Group;
  flapR: THREE.Group;
  holes: THREE.Mesh[];
  beefMarks: THREE.Mesh[];
  bundleWorldPos: THREE.Vector3;
  muzzleLight: THREE.PointLight;
  smoke: VoxelParticles;
  ventDust: VoxelParticles;
}

export function buildBasementSet(scene: THREE.Scene): BasementSet {
  const root = new THREE.Group();
  root.name = "basement";
  scene.add(root);

  const tex = concreteTexture();
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  const wallMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.96 });
  const floorTex = concreteTexture();
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(3, 3);
  box(root, 5.4, 0.12, 5.4, new THREE.MeshStandardMaterial({ map: floorTex, color: 0x8a8884, roughness: 0.95 }), 0, -0.06, 0);
  // Walls at x=+-2.6, z=+-2.6, ceiling 2.5
  box(root, 5.4, 2.6, 0.2, wallMat, 0, 1.3, -2.7);
  box(root, 5.4, 2.6, 0.2, wallMat, 0, 1.3, 2.7);
  box(root, 0.2, 2.6, 5.4, wallMat, -2.7, 1.3, 0);
  box(root, 0.2, 2.6, 5.4, wallMat, 2.7, 1.3, 0);
  box(root, 5.4, 0.18, 5.4, new THREE.MeshStandardMaterial({ map: tex, color: 0x777777, roughness: 0.98 }), 0, 2.55, 0);

  // Iron pipes along ceiling & electrical conduit
  box(root, 5.2, 0.08, 0.08, 0x25272a, 0, 2.38, -0.8);
  box(root, 5.2, 0.06, 0.06, 0x2d3034, 0, 2.38, 1.2);
  box(root, 0.04, 1.5, 0.04, 0x232528, -2.5, 1.8, 0.5);

  // Small barred vent window high on north wall
  box(root, 0.62, 0.38, 0.04, new THREE.MeshBasicMaterial({ color: 0x2b405e }), -0.9, 2.0, -2.58);
  for (const bx of [-1.12, -0.98, -0.82, -0.68]) box(root, 0.025, 0.38, 0.05, 0x15181c, bx, 2.0, -2.55);
  box(root, 0.68, 0.04, 0.08, 0x15181c, -0.9, 1.8, -2.55);
  box(root, 0.68, 0.04, 0.08, 0x15181c, -0.9, 2.2, -2.55);

  // Stairwell door silhouette on west wall (closed)
  box(root, 0.08, 1.95, 0.88, 0x2d2620, -2.56, 0.975, -0.8);
  box(root, 0.1, 0.05, 0.12, 0x7a6a48, -2.5, 1.0, -0.45);

  // Hanging bulb on cord
  const cordGroup = new THREE.Group();
  cordGroup.position.set(0, 2.48, 0.1);
  root.add(cordGroup);
  box(cordGroup, 0.012, 0.46, 0.012, 0x161616, 0, -0.23, 0);
  box(cordGroup, 0.22, 0.06, 0.22, 0x3a3d42, 0, -0.47, 0);
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe0a8 });
  const bulbMesh = box(cordGroup, 0.09, 0.11, 0.09, bulbMat, 0, -0.53, 0);

  const bulbLight = new THREE.SpotLight(0xffb868, 18, 8, 1.24, 0.52, 1.7);
  bulbLight.position.set(0, 1.92, 0.1);
  bulbLight.target.position.set(0, 0, 0.1);
  bulbLight.castShadow = true;
  bulbLight.shadow.mapSize.set(1024, 1024);
  bulbLight.shadow.bias = -0.0005;
  bulbLight.shadow.camera.near = 0.1;
  bulbLight.shadow.camera.far = 7;
  root.add(bulbLight, bulbLight.target);
  const bulbBounce = new THREE.PointLight(0xffa458, 2.8, 6.5, 1.6);
  bulbBounce.position.set(0, 1.75, 0.1);
  root.add(bulbBounce);

  // Small work table at center
  const tableY = 0.74;
  box(root, 1.3, 0.05, 0.8, 0x4d3926, 0, tableY - 0.025, 0.1);
  for (const lx of [-0.6, 0.6]) {
    for (const lz of [-0.24, 0.44]) box(root, 0.05, tableY - 0.05, 0.05, 0x3b2b1d, lx, (tableY - 0.05) / 2, lz);
  }

  // Steel tray of 36 caseless bullets
  box(root, 0.64, 0.015, 0.36, 0x363c44, -0.1, tableY + 0.008, 0.06, { metalness: 0.5, roughness: 0.4 });
  const slots: BasementSlot[] = [];
  const capGeom = makeRod(2, 11, 0.0018, [0x3a3e45, 0x555b64, 0x2c3036]);
  const capMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.65 });
  for (let i = 0; i < 36; i++) {
    const col = i % 12;
    const row = Math.floor(i / 12);
    const r = buildCaselessRound();
    const x = -0.38 + col * 0.05;
    const z = -0.04 + row * 0.1;
    r.group.position.set(x, tableY + 0.015, z);
    root.add(r.group);
    const cap = new THREE.Mesh(capGeom, capMat);
    cap.position.y = 0.078;
    cap.visible = false;
    r.group.add(cap);
    slots.push({ group: r.group, tip: r.tip, cap });
  }
  // Pile of removed copper tips on side of table
  const pileTips: THREE.Mesh[] = [];
  for (let i = 0; i < 36; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.022, 0.016), new THREE.MeshStandardMaterial({ color: 0xb67342, roughness: 0.35, metalness: 0.65 }));
    m.position.set(0.28 + (i % 6) * 0.022, tableY + 0.014, -0.18 + Math.floor(i / 6) * 0.024);
    root.add(m);
    pileTips.push(m);
  }

  const glueBottle = buildGlueBottle();
  // Label on glue bottle
  const lbl = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.85, 0.02),
    new THREE.MeshBasicMaterial({ map: labelTexture(["舱体修补胶"], { fontPx: 26, w: 192, h: 64 }) }),
  );
  lbl.position.set(0, 0, 0.71);
  glueBottle.add(lbl);
  glueBottle.position.set(0.47, tableY + 0.075, 0.3);
  glueBottle.scale.setScalar(0.055);
  // Above glueBottle built in ~3 units -> scale 0.055 makes it ~0.2m tall; label scaled with parent
  root.add(glueBottle);

  const pliersProp = new THREE.Group();
  const pl = makePliersLocal();
  pliersProp.add(pl);
  root.add(pliersProp);

  const knifeProp = new THREE.Group();
  knifeProp.add(makeKnifeLocal());
  root.add(knifeProp);

  // Corner target bundle on a wooden crate
  const crateX = 1.45;
  const crateZ = -1.75;
  box(root, 0.62, 0.52, 0.62, 0x4d3b28, crateX, 0.26, crateZ);
  box(root, 0.64, 0.03, 0.64, 0x36291d, crateX, 0.535, crateZ);

  const bundleGroup = new THREE.Group();
  bundleGroup.position.set(crateX, 0.55, crateZ);
  bundleGroup.rotation.y = -0.5;
  root.add(bundleGroup);
  const suitClothMat = new THREE.MeshStandardMaterial({ color: 0xe2e7ec, roughness: 0.95 });
  const suitSeamMat = new THREE.MeshStandardMaterial({ color: 0x9aa6b2, roughness: 0.85 });
  box(bundleGroup, 0.42, 0.1, 0.3, suitClothMat, 0, 0.05, 0);
  // Short cloth sides enclosing the bundle above base
  box(bundleGroup, 0.42, 0.15, 0.025, suitClothMat, 0, 0.165, -0.138);
  box(bundleGroup, 0.42, 0.15, 0.025, suitClothMat, 0, 0.165, 0.138);
  box(bundleGroup, 0.025, 0.15, 0.28, suitClothMat, -0.198, 0.165, 0);
  box(bundleGroup, 0.025, 0.15, 0.28, suitClothMat, 0.198, 0.165, 0);
  // Straps & seam tape
  box(bundleGroup, 0.03, 0.102, 0.304, suitSeamMat, -0.12, 0.05, 0);
  box(bundleGroup, 0.03, 0.102, 0.304, suitSeamMat, 0.12, 0.05, 0);
  // Insulation sponge & plastic tubes visible at edge of sandwich layer
  box(bundleGroup, 0.26, 0.026, 0.02, 0xd8cd92, 0, 0.102, 0.148);
  for (const tx of [-0.06, 0.04]) {
    box(bundleGroup, 0.018, 0.018, 0.05, 0x6f95b8, tx, 0.105, 0.16);
  }
  // Raw beef inside (revealed when flaps open)
  const beef = makeMeteoriteMesh(4, 131, 0.017, [0x8e1b20, 0xa62629, 0x681217, 0xc24a42], 0.0);
  beef.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.02 });
  beef.scale.set(1.75, 1.05, 1.45);
  beef.position.set(0, 0.165, 0);
  bundleGroup.add(beef);

  // Flap lids hinged on left and right edges of bundle
  const flapL = new THREE.Group();
  flapL.position.set(-0.21, 0.24, 0);
  box(flapL, 0.21, 0.03, 0.3, suitClothMat, 0.105, 0.015, 0);
  bundleGroup.add(flapL);
  const flapR = new THREE.Group();
  flapR.position.set(0.21, 0.24, 0);
  box(flapR, 0.21, 0.03, 0.3, suitClothMat, -0.105, 0.015, 0);
  bundleGroup.add(flapR);

  // Tiny neat bullet entry holes on cloth flaps (parented to flaps so they swing open with cloth)
  const holes: THREE.Mesh[] = [];
  const holeSpecs: Array<[number, number, boolean]> = [
    [-0.08, -0.05, true], [0.06, -0.03, false], [-0.04, 0.06, true], [0.1, 0.06, false],
  ];
  for (const [hx, hz, onLeft] of holeSpecs) {
    const parent = onLeft ? flapL : flapR;
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.004, 0.011), new THREE.MeshBasicMaterial({ color: 0x1a1214 }));
    const localX = onLeft ? hx + 0.21 : hx - 0.21;
    h.position.set(localX, 0.032, hz);
    parent.add(h);
    holes.push(h);
  }
  // Puncture marks inside beef (revealed when flaps open)
  const beefMarks: THREE.Mesh[] = [];
  for (const [hx, hz] of [[-0.08, -0.05], [0.06, -0.03], [-0.04, 0.06], [0.1, 0.06]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.006, 0.01), new THREE.MeshBasicMaterial({ color: 0x2b0508 }));
    m.position.set(hx, 0.232, hz);
    m.visible = false;
    bundleGroup.add(m);
    beefMarks.push(m);
  }

  const bundleWorldPos = new THREE.Vector3(crateX, 0.69, crateZ);

  const cornerFill = new THREE.PointLight(0xffc078, 2.4, 5.5, 1.5);
  cornerFill.position.set(1.05, 1.55, -1.05);
  root.add(cornerFill);
  const ventBlue = new THREE.PointLight(0x6a92cc, 1.1, 5.5, 1.6);
  ventBlue.position.set(-0.9, 1.95, -2.1);
  root.add(ventBlue);
  const muzzleLight = new THREE.PointLight(0xffb457, 0, 7, 1.5);
  root.add(muzzleLight);
  const smoke = new VoxelParticles(root, 420, { additive: false, opacity: 0.44 });
  const ventDust = new VoxelParticles(root, 160, { additive: false, opacity: 0.75 });

  return {
    root,
    bulbLight,
    bulbBounce,
    cornerFill,
    ventBlue,
    bulbMesh,
    cordGroup,
    slots,
    pileTips,
    pliersProp,
    glueBottle,
    knifeProp,
    bundleGroup,
    flapL,
    flapR,
    holes,
    beefMarks,
    bundleWorldPos,
    muzzleLight,
    smoke,
    ventDust,
  };
}

function makePliersLocal(): THREE.Group {
  const g = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: 0xa6afb8, roughness: 0.3, metalness: 0.75 });
  const red = new THREE.MeshStandardMaterial({ color: 0xa52e26, roughness: 0.7 });
  const j1 = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.018, 0.07), steel);
  j1.position.set(-0.007, 0, 0.035);
  const j2 = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.018, 0.07), steel);
  j2.position.set(0.007, 0, 0.035);
  const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.09), red);
  h1.position.set(-0.025, 0, -0.04);
  h1.rotation.y = 0.22;
  const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.09), red);
  h2.position.set(0.025, 0, -0.04);
  h2.rotation.y = -0.22;
  g.add(j1, j2, h1, h2);
  return g;
}

function makeKnifeLocal(): THREE.Group {
  const g = new THREE.Group();
  const h = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.024, 0.11), new THREE.MeshStandardMaterial({ color: 0x25211e, roughness: 0.8 }));
  h.position.z = -0.04;
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.038, 0.17), new THREE.MeshStandardMaterial({ color: 0xd0d8e0, roughness: 0.2, metalness: 0.85 }));
  b.position.set(0, 0.007, 0.09);
  g.add(h, b);
  return g;
}

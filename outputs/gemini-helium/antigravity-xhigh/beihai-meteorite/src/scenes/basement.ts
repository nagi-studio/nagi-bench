import * as THREE from "three";
import { createFigure, voxelMaterial, voxelTerrain, type Figure } from "@agentbench/voxel-kit";
import { hash3, makeRng } from "../config";
import { buildKnifeMesh, buildPistolMesh, buildPliersMesh } from "../characters/props";
import { createZhangBody, createZhangUniform } from "../characters/skins";

export interface BasementWorld {
  group: THREE.Group;
  zhang: Figure;
  pistol: THREE.Group;
  pliers: THREE.Mesh;
  knife: THREE.Mesh;
  bulbPivot: THREE.Group;
  bulbLight: THREE.PointLight;
  muzzleLight: THREE.PointLight;
  muzzleFlash: THREE.Mesh;
  rounds: Array<{ body: THREE.Mesh; tip: THREE.Mesh }>;
  targetGroup: THREE.Group;
  bundleClosed: THREE.Group;
  bundleOpened: THREE.Group;
  smoke: THREE.InstancedMesh;
  smokeSeeds: Float32Array;
  dispose: () => void;
}

export function createBasementWorld(): BasementWorld {
  const group = new THREE.Group();
  group.name = "world:basement";

  // Small cramped raw poured-concrete bunker (5.2m x 3.1m x 4.4m)
  const floorGeo = voxelTerrain(
    22,
    18,
    () => 1,
    (x, _y, z, top) => {
      if (!top) return 0x202224;
      const n = hash3(x * 7, 3, z * 7);
      return n > 0.7 ? 0x3b3d40 : n > 0.35 ? 0x333538 : 0x2c2e31;
    },
    { voxel: 0.28 },
  );
  const floor = new THREE.Mesh(floorGeo, voxelMaterial({ roughness: 0.94, metalness: 0.04 }));
  floor.position.set(0, -0.14, 0);
  floor.receiveShadow = true;
  group.add(floor);

  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x3f4246, roughness: 0.95, metalness: 0.02 });
  const darkConcMat = new THREE.MeshStandardMaterial({ color: 0x292b2e, roughness: 0.96, metalness: 0.03 });

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.0, 3.2, 0.28), concreteMat);
  backWall.position.set(0, 1.6, -2.4);
  backWall.receiveShadow = true;
  group.add(backWall);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.2, 5.2), concreteMat);
  leftWall.position.set(-2.9, 1.6, 0);
  leftWall.receiveShadow = true;
  group.add(leftWall);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.2, 5.2), concreteMat);
  rightWall.position.set(2.9, 1.6, 0);
  rightWall.receiveShadow = true;
  group.add(rightWall);
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.24, 5.2), darkConcMat);
  ceiling.position.set(0, 3.12, 0);
  group.add(ceiling);

  // Heavy ribbed ceiling joists
  for (let i = -2; i <= 2; i++) {
    const joist = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.22, 0.24), darkConcMat);
    joist.position.set(0, 2.94, i * 1.1);
    group.add(joist);
  }

  // Swinging single bare yellow bulb
  const bulbPivot = new THREE.Group();
  bulbPivot.position.set(-0.2, 3.0, -0.35);
  const cord = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.85, 0.03), new THREE.MeshStandardMaterial({ color: 0x151515 }));
  cord.position.y = -0.425;
  bulbPivot.add(cord);
  const bulbMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.14, 0.11),
    new THREE.MeshStandardMaterial({ color: 0xffe4a0, emissive: 0xffc660, emissiveIntensity: 3.0 }),
  );
  bulbMesh.position.y = -0.88;
  bulbPivot.add(bulbMesh);

  const bulbLight = new THREE.PointLight(0xffcb78, 12.5, 9.0, 1.5);
  bulbLight.position.y = -0.98;
  bulbLight.castShadow = true;
  bulbLight.shadow.mapSize.set(1024, 1024);
  bulbLight.shadow.bias = -0.001;
  bulbPivot.add(bulbLight);
  group.add(bulbPivot);

  // Very low steel-blue ambient fill so noir shadows stay legible
  group.add(new THREE.HemisphereLight(0x3a4a5e, 0x181715, 0.28));

  // Scarred wooden workbench
  const benchMat = new THREE.MeshStandardMaterial({ color: 0x5c422a, roughness: 0.88 });
  const benchTop = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.1, 0.95), benchMat);
  benchTop.position.set(-0.4, 0.84, -0.35);
  benchTop.castShadow = true;
  benchTop.receiveShadow = true;
  group.add(benchTop);
  for (const [lx, lz] of [[-1.3, -0.72], [0.5, -0.72], [-1.3, 0.02], [0.5, 0.02]] as const) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.82, 0.12), new THREE.MeshStandardMaterial({ color: 0x3b2a1b, roughness: 0.9 }));
    leg.position.set(lx, 0.41, lz);
    leg.castShadow = true;
    group.add(leg);
  }

  // 36 caseless 7.62mm rounds arranged neatly in 6×6 rows (tips swap color/shape from copper -> iron meteorite!)
  const rounds: Array<{ body: THREE.Mesh; tip: THREE.Mesh }> = [];
  const propGeo = new THREE.BoxGeometry(0.032, 0.068, 0.032);
  const propMat = new THREE.MeshStandardMaterial({ color: 0x6e553b, roughness: 0.72, metalness: 0.18 });
  const tipGeo = new THREE.BoxGeometry(0.026, 0.036, 0.026);
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const rx = -0.82 + c * 0.12;
      const rz = -0.58 + r * 0.088;
      const body = new THREE.Mesh(propGeo, propMat);
      body.position.set(rx, 0.924, rz);
      body.castShadow = true;
      group.add(body);

      const tipMat = new THREE.MeshStandardMaterial({ color: 0xb8763e, roughness: 0.3, metalness: 0.88 });
      const tip = new THREE.Mesh(tipGeo, tipMat);
      tip.position.set(rx, 0.974, rz);
      tip.castShadow = true;
      group.add(tip);
      rounds.push({ body, tip });
    }
  }

  // Glue tube resting beside rounds
  const glueTube = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.06, 0.07),
    new THREE.MeshStandardMaterial({ color: 0xd9a84c, roughness: 0.42, metalness: 0.35 }),
  );
  glueTube.position.set(0.28, 0.92, -0.45);
  glueTube.rotation.y = 0.4;
  group.add(glueTube);

  // Corner target bundle: white spacesuit fabric wrapped around foam, plastic tubes & raw beef!
  const targetGroup = new THREE.Group();
  targetGroup.position.set(1.85, 0, -1.55);
  targetGroup.rotation.y = -0.65;

  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.52, 0.62), new THREE.MeshStandardMaterial({ color: 0x453526, roughness: 0.9 }));
  crate.position.y = 0.26;
  crate.castShadow = true;
  crate.receiveShadow = true;
  targetGroup.add(crate);

  const bundleClosed = new THREE.Group();
  bundleClosed.position.y = 0.78;
  const fabricMat = new THREE.MeshStandardMaterial({ color: 0xd5dbe3, roughness: 0.86 });
  const outerBag = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.52, 0.46), fabricMat);
  outerBag.castShadow = true;
  outerBag.receiveShadow = true;
  bundleClosed.add(outerBag);
  // Subtle dark straps holding the layered bundle tight
  for (const sx of [-0.19, 0.19]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.54, 0.48), new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.7 }));
    strap.position.x = sx;
    bundleClosed.add(strap);
  }
  targetGroup.add(bundleClosed);

  const bundleOpened = new THREE.Group();
  bundleOpened.position.y = 0.78;
  bundleOpened.visible = false;
  // Flaps peeled open showing insulation foam, tube, raw deep-red beef, and grey crushed stone crumbs!
  const flapL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.48, 0.14), fabricMat);
  flapL.position.set(-0.34, 0, 0.16);
  flapL.rotation.y = -0.55;
  bundleOpened.add(flapL);
  const flapR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.48, 0.14), fabricMat);
  flapR.position.set(0.34, 0, 0.16);
  flapR.rotation.y = 0.55;
  bundleOpened.add(flapR);
  const foam = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.24), new THREE.MeshStandardMaterial({ color: 0xd8b878, roughness: 0.96 }));
  foam.position.z = -0.08;
  bundleOpened.add(foam);
  const beef = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.18), new THREE.MeshStandardMaterial({ color: 0x7a1e21, roughness: 0.58 }));
  beef.position.set(0, 0, 0.08);
  bundleOpened.add(beef);
  // Crushed featureless meteorite crumb voxels embedded inside!
  const crumbMat = new THREE.MeshStandardMaterial({ color: 0x808892, roughness: 0.5, metalness: 0.78 });
  for (let i = 0; i < 8; i++) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.028, 0.032), crumbMat);
    c.position.set((i % 4 - 1.5) * 0.055, (Math.floor(i / 4) - 0.5) * 0.055, 0.185);
    c.rotation.set(i * 0.5, i * 0.9, i * 0.3);
    bundleOpened.add(c);
  }
  targetGroup.add(bundleOpened);
  group.add(targetGroup);

  // Zhang Beihai in uniform
  const zhang = createFigure({
    body: createZhangBody().texture,
    clothes: createZhangUniform().texture,
    heightM: 1.82,
    arm: "classic",
  });
  zhang.root.position.set(-0.55, 0, 0.52);
  zhang.root.rotation.y = Math.PI - 0.1;
  group.add(zhang.root);

  // Props mounted on anchors
  const pistol = buildPistolMesh(false);
  pistol.position.set(0, 0.2, 0.5);
  zhang.anchors.handR.add(pistol);
  pistol.visible = false;

  const pliers = buildPliersMesh();
  pliers.position.set(0, 0.2, 0.9);
  zhang.anchors.handR.add(pliers);

  const knife = buildKnifeMesh();
  knife.position.set(0, 0.2, 0.9);
  zhang.anchors.handR.add(knife);
  knife.visible = false;

  // Muzzle flash strobe + glowing orange-white voxel starburst
  const muzzleLight = new THREE.PointLight(0xffbe5e, 0, 9.5, 1.4);
  muzzleLight.position.set(0.3, 1.38, 0.1);
  group.add(muzzleLight);

  const muzzleFlash = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.24, 0.34),
    new THREE.MeshBasicMaterial({ color: 0xffe8b0 }),
  );
  muzzleFlash.visible = false;
  group.add(muzzleFlash);

  // Cordite gunsmoke voxel puff particles
  const smokeCount = 52;
  const smokeGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
  const smokeMat = new THREE.MeshStandardMaterial({
    color: 0xaab0b8,
    roughness: 0.98,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const smoke = new THREE.InstancedMesh(smokeGeo, smokeMat, smokeCount);
  const smokeSeeds = new Float32Array(smokeCount * 4);
  const rng = makeRng(2010);
  for (let i = 0; i < smokeCount; i++) {
    smokeSeeds[i * 4 + 0] = rng();
    smokeSeeds[i * 4 + 1] = (rng() - 0.5) * 0.9;
    smokeSeeds[i * 4 + 2] = rng() * 0.8;
    smokeSeeds[i * 4 + 3] = 0.35 + rng() * 0.9;
  }
  group.add(smoke);

  return {
    group,
    zhang,
    pistol,
    pliers,
    knife,
    bulbPivot,
    bulbLight,
    muzzleLight,
    muzzleFlash,
    rounds,
    targetGroup,
    bundleClosed,
    bundleOpened,
    smoke,
    smokeSeeds,
    dispose: () => {
      zhang.dispose();
      propGeo.dispose();
      propMat.dispose();
      tipGeo.dispose();
      smokeGeo.dispose();
      smokeMat.dispose();
    },
  };
}

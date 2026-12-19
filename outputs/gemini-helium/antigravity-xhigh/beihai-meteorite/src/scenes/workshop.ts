import * as THREE from "three";
import { createFigure, voxelMaterial, voxelTerrain, type Figure } from "@agentbench/voxel-kit";
import { hash3, makeRng } from "../config";
import { buildIronMeteorite } from "../characters/props";
import { createZhangBody, createZhangUniform } from "../characters/skins";

export interface WorkshopWorld {
  group: THREE.Group;
  zhang: Figure;
  chuckPivot: THREE.Group;
  rawMeteorite: THREE.Mesh;
  turnedRod: THREE.Mesh;
  carriage: THREE.Group;
  slugs: THREE.Mesh[];
  sparks: THREE.InstancedMesh;
  sparkSeeds: Float32Array;
  fluoroLights: THREE.Mesh[];
  overheadLightA: THREE.PointLight;
  overheadLightB: THREE.PointLight;
  dispose: () => void;
}

export function createWorkshopWorld(): WorkshopWorld {
  const group = new THREE.Group();
  group.name = "world:workshop";

  // Cold concrete shop floor
  const floorGeo = voxelTerrain(
    36,
    26,
    () => 1,
    (x, _y, z, top) => {
      if (!top) return 0x1b2026;
      const line = x % 6 === 0 || z % 6 === 0;
      const n = hash3(x * 5, 2, z * 5);
      if (line) return 0x323b45;
      return n > 0.65 ? 0x2b333c : 0x252c34;
    },
    { voxel: 0.32 },
  );
  const floor = new THREE.Mesh(floorGeo, voxelMaterial({ roughness: 0.72, metalness: 0.16 }));
  floor.position.set(0, -0.16, 0);
  floor.receiveShadow = true;
  group.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0x1e262f, roughness: 0.88, metalness: 0.18 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x4b5663, roughness: 0.42, metalness: 0.72 });
  const machineBodyMat = new THREE.MeshStandardMaterial({ color: 0x2a3642, roughness: 0.48, metalness: 0.56 });
  const accentBlueMat = new THREE.MeshStandardMaterial({ color: 0x245675, roughness: 0.45, metalness: 0.5 });

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(11.6, 4.8, 0.3), wallMat);
  backWall.position.set(0, 2.4, -3.9);
  backWall.receiveShadow = true;
  group.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.8, 8.6), wallMat);
  leftWall.position.set(-5.6, 2.4, 0);
  group.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.8, 8.6), wallMat);
  rightWall.position.set(5.6, 2.4, 0);
  group.add(rightWall);

  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.2, 8.6), new THREE.MeshStandardMaterial({ color: 0x14191f, roughness: 0.9 }));
  ceiling.position.set(0, 4.7, 0);
  group.add(ceiling);

  // Overhead cyan-white fluorescent tube fixtures (switch off progressively at end of S10!)
  const fluoroLights: THREE.Mesh[] = [];
  for (const fx of [-2.4, 0.0, 2.4]) {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.09, 0.26),
      new THREE.MeshStandardMaterial({
        color: 0xdff2ff,
        emissive: 0xaad8ff,
        emissiveIntensity: 2.3,
        roughness: 0.25,
      }),
    );
    bar.position.set(fx, 4.25, -0.8);
    group.add(bar);
    fluoroLights.push(bar);
  }

  const overheadLightA = new THREE.PointLight(0xbadfff, 13.0, 12.0, 1.4);
  overheadLightA.position.set(-0.6, 3.85, -0.5);
  overheadLightA.castShadow = true;
  overheadLightA.shadow.mapSize.set(1024, 1024);
  overheadLightA.shadow.bias = -0.001;
  group.add(overheadLightA);

  const overheadLightB = new THREE.PointLight(0x74b5d9, 6.2, 10.0, 1.5);
  overheadLightB.position.set(2.4, 3.5, 0.8);
  group.add(overheadLightB);

  group.add(new THREE.HemisphereLight(0x3a5b75, 0x121820, 0.45));

  // Hero CNC Lathe center stage
  const lathe = new THREE.Group();
  lathe.position.set(0, 0, -1.15);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.88, 1.45), machineBodyMat);
  plinth.position.y = 0.44;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  lathe.add(plinth);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.24, 0.12, 1.49), accentBlueMat);
  stripe.position.y = 0.68;
  lathe.add(stripe);

  // Headstock housing (left)
  const headstock = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.12, 1.18), machineBodyMat);
  headstock.position.set(-1.12, 1.42, 0);
  headstock.castShadow = true;
  lathe.add(headstock);

  // Tailstock (right)
  const tailstock = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.72, 0.76), steelMat);
  tailstock.position.set(1.18, 1.24, 0);
  tailstock.castShadow = true;
  lathe.add(tailstock);

  // Guide rails
  for (const rz of [-0.26, 0.26]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.1, 0.1), steelMat);
    rail.position.set(0.18, 0.96, rz);
    lathe.add(rail);
  }

  // Spinning chuck holding the iron meteorite transforming into a clean cylinder
  const chuckPivot = new THREE.Group();
  chuckPivot.position.set(-0.62, 1.38, 0);
  const chuck = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.42), steelMat);
  chuck.castShadow = true;
  chuckPivot.add(chuck);

  const rawMeteorite = buildIronMeteorite(71, 0.036, 9);
  rawMeteorite.position.set(0.32, 0, 0);
  chuckPivot.add(rawMeteorite);

  const turnedRod = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.11, 0.11),
    new THREE.MeshStandardMaterial({ color: 0xa4b0bf, roughness: 0.24, metalness: 0.92 }),
  );
  turnedRod.position.set(0.48, 0, 0);
  chuckPivot.add(turnedRod);
  lathe.add(chuckPivot);

  // Moving cutting carriage
  const carriage = new THREE.Group();
  carriage.position.set(0.18, 1.05, 0.28);
  const baseBlock = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.44), steelMat);
  carriage.add(baseBlock);
  const toolBit = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.08, 0.36),
    new THREE.MeshStandardMaterial({ color: 0xd99b44, roughness: 0.3, metalness: 0.85 }),
  );
  toolBit.position.set(0, 0.28, -0.22);
  carriage.add(toolBit);
  lathe.add(carriage);

  // CNC Control Console on right with crisp glowing cyan display
  const consoleStand = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.65, 0.42), machineBodyMat);
  consoleStand.position.set(1.92, 0.825, 0.35);
  consoleStand.rotation.y = -0.35;
  lathe.add(consoleStand);
  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.34, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x3eb0d4, emissive: 0x2088b5, emissiveIntensity: 1.5, roughness: 0.2 }),
  );
  screen.position.set(1.84, 1.38, 0.56);
  screen.rotation.y = -0.35;
  lathe.add(screen);

  // Side sorting tray holding 36 machined iron meteorite slugs (6×6 neat grid!)
  const trayGroup = new THREE.Group();
  trayGroup.position.set(1.45, 0.9, 1.05);
  const trayTable = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.86, 0.68), steelMat);
  trayTable.position.y = -0.43;
  trayTable.castShadow = true;
  trayGroup.add(trayTable);
  const trayRim = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, 0.52), new THREE.MeshStandardMaterial({ color: 0x1e242b, roughness: 0.55, metalness: 0.7 }));
  trayRim.position.y = 0.025;
  trayGroup.add(trayRim);

  const slugs: THREE.Mesh[] = [];
  const slugGeo = new THREE.BoxGeometry(0.036, 0.072, 0.036);
  const slugMat = new THREE.MeshStandardMaterial({ color: 0x9aa6b5, roughness: 0.26, metalness: 0.9 });
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const s = new THREE.Mesh(slugGeo, slugMat);
      s.position.set(-0.22 + c * 0.088, 0.082, -0.16 + r * 0.064);
      s.castShadow = true;
      trayGroup.add(s);
      slugs.push(s);
    }
  }
  group.add(trayGroup);
  group.add(lathe);

  // Orange-white voxel spark particles bursting from lathe tool contact
  const sparkCount = 48;
  const sparkGeo = new THREE.BoxGeometry(0.032, 0.032, 0.032);
  const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffba5c });
  const sparks = new THREE.InstancedMesh(sparkGeo, sparkMat, sparkCount);
  const sparkSeeds = new Float32Array(sparkCount * 4);
  const rng = makeRng(4411);
  for (let i = 0; i < sparkCount; i++) {
    sparkSeeds[i * 4 + 0] = rng();
    sparkSeeds[i * 4 + 1] = 0.8 + rng() * 1.4;
    sparkSeeds[i * 4 + 2] = (rng() - 0.5) * 1.8;
    sparkSeeds[i * 4 + 3] = 0.4 + rng() * 1.2;
  }
  group.add(sparks);

  // Zhang Beihai in uniform standing calmly operating the console
  const zhang = createFigure({
    body: createZhangBody().texture,
    clothes: createZhangUniform().texture,
    heightM: 1.82,
    arm: "classic",
  });
  zhang.root.position.set(1.22, 0, 0.35);
  zhang.root.rotation.y = Math.PI - 0.55;
  group.add(zhang.root);

  return {
    group,
    zhang,
    chuckPivot,
    rawMeteorite,
    turnedRod,
    carriage,
    slugs,
    sparks,
    sparkSeeds,
    fluoroLights,
    overheadLightA,
    overheadLightB,
    dispose: () => {
      zhang.dispose();
      slugGeo.dispose();
      slugMat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
    },
  };
}

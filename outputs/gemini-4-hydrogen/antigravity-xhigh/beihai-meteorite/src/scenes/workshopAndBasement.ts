import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelTerrain } from "@agentbench/voxel-kit";
import { createCaselessRoundMesh } from "../cast/props";
import { BASEMENT_SHOT_TIMES } from "../data/timeline";

export interface WorkshopSet {
  root: THREE.Group;
  chuckGroup: THREE.Group;
  sparks: THREE.Mesh[];
  slugTrayGroup: THREE.Group;
  specialBlade: THREE.Mesh;
  update(time: number, cuttingActive: boolean, cleaned: boolean): void;
}

export interface BasementSet {
  root: THREE.Group;
  hangingBulbGroup: THREE.Group;
  muzzleFlashLight: THREE.PointLight;
  muzzleFlashMesh: THREE.Mesh;
  tableRounds: THREE.Mesh[];
  meatBundle: THREE.Group;
  bulletHoles: THREE.Mesh[];
  smokePuffs: THREE.Mesh[];
  gravelPalmTray: THREE.Group;
  update(time: number, muzzlePos?: THREE.Vector3): void;
}

export function createWorkshopSet(): WorkshopSet {
  const root = new THREE.Group();
  root.name = "set:workshop";

  // Industrial tiled floor
  const floorGeo = voxelTerrain(
    18,
    14,
    () => 1,
    (x, _y, z) => ((x + z) % 2 === 0 ? 0x2a3138 : 0x232930),
    { voxel: 0.5, anchor: "center" },
  );
  const floor = new THREE.Mesh(floorGeo, voxelMaterial({ roughness: 0.75 }));
  floor.position.set(0, -0.25, 0);
  floor.receiveShadow = true;
  root.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0x232b33, roughness: 0.85 });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(9, 3.6, 0.3), wallMat);
  backWall.position.set(0, 1.8, -3.2);
  backWall.receiveShadow = true;
  root.add(backWall);

  // Overhead cold cyan-white fluorescent light bars
  for (const lx of [-1.8, 1.4]) {
    const fixture = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.08, 0.22),
      new THREE.MeshBasicMaterial({ color: 0xbef5ee }),
    );
    fixture.position.set(lx, 3.3, -0.5);
    root.add(fixture);
  }

  // CNC Lathe housing built from voxel blocks
  const latheGeo = buildVoxelGeometry(
    {
      size: [18, 10, 8],
      at(x, y, z) {
        // Base cabinet (y 0..4)
        if (y <= 4) return (x + y) % 4 === 0 ? 0x3b4754 : 0x455260;
        // Left headstock & right tailstock
        if (y >= 5 && y <= 8 && x <= 4 && z >= 1 && z <= 6) return 0x303a45;
        if (y >= 5 && y <= 7 && x >= 14 && z >= 2 && z <= 5) return 0x394450;
        // Bed rails
        if (y === 5 && z >= 2 && z <= 5) return 0x626f7d;
        // Control console wing on left front
        if (y >= 5 && y <= 9 && x <= 2 && z >= 6) return 0x27303a;
        return null;
      },
    },
    { voxel: 0.14, anchor: "min" },
  );
  const latheMesh = new THREE.Mesh(latheGeo, voxelMaterial({ roughness: 0.5, metalness: 0.55 }));
  latheMesh.position.set(-1.35, 0, -0.9);
  latheMesh.castShadow = true;
  latheMesh.receiveShadow = true;
  root.add(latheMesh);

  // Glowing green CNC monitor screen
  const cncScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.24, 0.04),
    new THREE.MeshBasicMaterial({ color: 0x3fe08a }),
  );
  cncScreen.position.set(-1.14, 1.16, 0.24);
  root.add(cncScreen);

  // Spinning lathe chuck + dark iron meteorite billet
  const chuckGroup = new THREE.Group();
  chuckGroup.position.set(-0.62, 1.02, -0.35);
  const chuckBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.24, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x828e9c, metalness: 0.85, roughness: 0.28 }),
  );
  const ironRod = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.08, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x454d59, metalness: 0.88, roughness: 0.25 }),
  );
  ironRod.position.set(0.35, 0, 0);
  chuckGroup.add(chuckBody, ironRod);
  root.add(chuckGroup);

  // Special stone-cutting blade mounted at carriage (later detached!)
  const specialBlade = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.16, 0.18),
    new THREE.MeshStandardMaterial({ color: 0xc2ccd6, metalness: 0.9, roughness: 0.2 }),
  );
  specialBlade.position.set(-0.18, 0.98, -0.22);
  root.add(specialBlade);

  // Orange-gold voxel cutting sparks
  const sparks: THREE.Mesh[] = [];
  const sparkGeo = new THREE.BoxGeometry(0.025, 0.025, 0.025);
  const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffa83b });
  for (let i = 0; i < 22; i++) {
    const spark = new THREE.Mesh(sparkGeo, sparkMat);
    spark.visible = false;
    root.add(spark);
    sparks.push(spark);
  }

  // Tray holding 36 cylindrical meteorite slugs
  const slugTrayGroup = new THREE.Group();
  slugTrayGroup.position.set(0.85, 0.72, 0.08);
  const tray = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.04, 0.34),
    new THREE.MeshStandardMaterial({ color: 0x7a8594, metalness: 0.7, roughness: 0.35 }),
  );
  slugTrayGroup.add(tray);
  const slugGeo = new THREE.BoxGeometry(0.026, 0.026, 0.055);
  const slugMat = new THREE.MeshStandardMaterial({
    color: 0x525a68,
    metalness: 0.85,
    roughness: 0.25,
  });
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 9; c++) {
      const slug = new THREE.Mesh(slugGeo, slugMat);
      slug.position.set(-0.18 + c * 0.045, 0.032, -0.09 + r * 0.06);
      slugTrayGroup.add(slug);
    }
  }
  root.add(slugTrayGroup);

  // Lighting
  const ambient = new THREE.AmbientLight(0x2d434a, 0.9);
  const fluorescentKey = new THREE.PointLight(0xaef2ec, 3.6, 10, 1.3);
  fluorescentKey.position.set(-0.6, 2.9, 0.3);
  fluorescentKey.castShadow = true;

  const sparkLight = new THREE.PointLight(0xff9b38, 0, 4.5, 1.8);
  sparkLight.position.set(-0.18, 1.05, -0.2);

  root.add(ambient, fluorescentKey, sparkLight);

  return {
    root,
    chuckGroup,
    sparks,
    slugTrayGroup,
    specialBlade,
    update(time: number, cuttingActive: boolean, cleaned: boolean) {
      chuckGroup.rotation.x = cuttingActive ? time * 26.0 : 0;
      specialBlade.visible = !cleaned;
      sparkLight.intensity = cuttingActive ? 2.4 + Math.sin(time * 43) * 0.8 : 0;

      for (let i = 0; i < sparks.length; i++) {
        const spark = sparks[i]!;
        if (!cuttingActive) {
          spark.visible = false;
          continue;
        }
        spark.visible = true;
        const life = ((time * 2.8 + i * 0.13) % 1);
        const angle = (i % 7) * 0.28 - 0.8;
        const speed = 0.8 + (i % 5) * 0.22;
        spark.position.set(
          -0.18 + Math.sin(angle) * life * speed * 0.45,
          1.02 + life * 0.22 - life * life * 0.72,
          -0.25 + Math.cos(angle) * life * speed * 0.55,
        );
        spark.scale.setScalar(1 - life * 0.6);
      }
    },
  };
}

export function createBasementSet(): BasementSet {
  const root = new THREE.Group();
  root.name = "set:basement";

  // Damp poured-concrete floor & tight walls
  const floorGeo = voxelTerrain(
    14,
    16,
    () => 1,
    (x, _y, z) => ((x * 7 + z * 13) % 5 === 0 ? 0x24282e : 0x2c3037),
    { voxel: 0.45, anchor: "center" },
  );
  const floor = new THREE.Mesh(floorGeo, voxelMaterial({ roughness: 0.96 }));
  floor.position.set(0, -0.22, 0);
  floor.receiveShadow = true;
  root.add(floor);

  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x30353d, roughness: 0.95 });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.3, 3.0, 0.3), concreteMat);
  backWall.position.set(0, 1.5, -3.4);
  backWall.receiveShadow = true;
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.0, 7.2), concreteMat);
  leftWall.position.set(-3.0, 1.5, 0);
  leftWall.receiveShadow = true;
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.0, 7.2), concreteMat);
  rightWall.position.set(3.0, 1.5, 0);
  rightWall.receiveShadow = true;
  root.add(backWall, leftWall, rightWall);

  // Overhead swinging bare tungsten bulb
  const hangingBulbGroup = new THREE.Group();
  hangingBulbGroup.position.set(-0.2, 2.95, 0.1);
  const cord = new THREE.Mesh(
    new THREE.BoxGeometry(0.025, 0.75, 0.025),
    new THREE.MeshBasicMaterial({ color: 0x16181c }),
  );
  cord.position.set(0, -0.375, 0);
  const bulb = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.11, 0.09),
    new THREE.MeshBasicMaterial({ color: 0xffe5a3 }),
  );
  bulb.position.set(0, -0.78, 0);
  const bulbLight = new THREE.PointLight(0xffdca0, 4.2, 9.0, 1.45);
  bulbLight.position.set(0, -0.82, 0);
  bulbLight.castShadow = true;
  hangingBulbGroup.add(cord, bulb, bulbLight);
  root.add(hangingBulbGroup);

  // Small wooden prep table
  const tableTop = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.08, 0.8),
    new THREE.MeshStandardMaterial({ color: 0x453528, roughness: 0.88 }),
  );
  tableTop.position.set(0, 0.82, 0.4);
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  root.add(tableTop);
  for (const [lx, lz] of [
    [-0.62, 0.06],
    [0.62, 0.06],
    [-0.62, 0.74],
    [0.62, 0.74],
  ]) {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.8, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x36291e, roughness: 0.9 }),
    );
    leg.position.set(lx, 0.4, lz);
    root.add(leg);
  }

  // 36 caseless rounds lined up on prep table
  const tableRounds: THREE.Mesh[] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 12; col++) {
      const round = createCaselessRoundMesh(row < 2 || col < 6);
      round.position.set(-0.48 + col * 0.078, 0.88, 0.16 + row * 0.14);
      round.rotation.y = Math.PI * 0.5;
      root.add(round);
      tableRounds.push(round);
    }
  }

  // EVA-fabric-wrapped raw beef bundle in back corner on crate
  const crate = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.55, 0.75),
    new THREE.MeshStandardMaterial({ color: 0x54402b, roughness: 0.9 }),
  );
  crate.position.set(1.5, 0.275, -2.55);
  crate.castShadow = true;
  crate.receiveShadow = true;
  root.add(crate);

  const meatBundle = new THREE.Group();
  meatBundle.position.set(1.5, 0.84, -2.55);
  const fabricOuter = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.56, 0.46),
    new THREE.MeshStandardMaterial({ color: 0xd4dde6, roughness: 0.82 }),
  );
  fabricOuter.castShadow = true;
  const strap1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.05, 0.49),
    new THREE.MeshStandardMaterial({ color: 0x262b33, roughness: 0.7 }),
  );
  strap1.position.y = 0.12;
  const strap2 = strap1.clone();
  strap2.position.y = -0.14;
  // Red meat core edge peeking slightly at top cut
  const meatPeek = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.04, 0.26),
    new THREE.MeshStandardMaterial({ color: 0x7d1c1e, roughness: 0.6 }),
  );
  meatPeek.position.set(0, 0.27, 0);
  meatBundle.add(fabricOuter, strap1, strap2, meatPeek);

  // 4 bullet puncture holes on front (+Z) of bundle
  const holeMat = new THREE.MeshBasicMaterial({ color: 0x0a090a });
  const bulletHoles: THREE.Mesh[] = [];
  const holeOffsets: Array<[number, number]> = [
    [-0.08, 0.08],
    [0.06, 0.04],
    [-0.03, -0.05],
    [0.09, -0.08],
  ];
  holeOffsets.forEach(([hx, hy]) => {
    const hole = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.02), holeMat);
    hole.position.set(hx, hy, 0.235);
    hole.visible = false;
    meatBundle.add(hole);
    bulletHoles.push(hole);
  });
  root.add(meatBundle);

  // Crushed unidentifiable meteorite gravel tray (for close-up after cutting bundle)
  const gravelPalmTray = new THREE.Group();
  gravelPalmTray.position.set(1.2, 0.96, -2.25);
  const clothUnder = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.02, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.9 }),
  );
  gravelPalmTray.add(clothUnder);
  const gravelMat = new THREE.MeshStandardMaterial({
    color: 0x4b525e,
    metalness: 0.72,
    roughness: 0.4,
  });
  for (let i = 0; i < 18; i++) {
    const shard = new THREE.Mesh(
      new THREE.BoxGeometry(0.022 + (i % 3) * 0.008, 0.016, 0.02),
      gravelMat,
    );
    const a = i * 2.4;
    const r = ((i % 5) / 5) * 0.075;
    shard.position.set(Math.cos(a) * r, 0.018, Math.sin(a) * r);
    shard.rotation.set(i * 0.5, i * 1.1, i * 0.3);
    gravelPalmTray.add(shard);
  }
  gravelPalmTray.visible = false;
  root.add(gravelPalmTray);

  // Muzzle flash light & lingering voxel gunsmoke puffs
  const muzzleFlashLight = new THREE.PointLight(0xffb554, 0, 12, 1.5);
  muzzleFlashLight.position.set(0.3, 1.45, 0.1);
  const muzzleFlashMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.18, 0.28),
    new THREE.MeshBasicMaterial({ color: 0xffd07a }),
  );
  muzzleFlashMesh.visible = false;
  root.add(muzzleFlashLight, muzzleFlashMesh);

  const smokePuffs: THREE.Mesh[] = [];
  const smokeGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
  for (let i = 0; i < 14; i++) {
    const puff = new THREE.Mesh(
      smokeGeo,
      new THREE.MeshStandardMaterial({
        color: 0x8e96a0,
        transparent: true,
        opacity: 0,
        roughness: 1,
      }),
    );
    puff.visible = false;
    root.add(puff);
    smokePuffs.push(puff);
  }

  const ambient = new THREE.AmbientLight(0x161a20, 0.6);
  root.add(ambient);

  return {
    root,
    hangingBulbGroup,
    muzzleFlashLight,
    muzzleFlashMesh,
    tableRounds,
    meatBundle,
    bulletHoles,
    smokePuffs,
    gravelPalmTray,
    update(time: number, muzzlePos?: THREE.Vector3) {
      hangingBulbGroup.rotation.z = Math.sin(time * 1.35) * 0.045;
      hangingBulbGroup.rotation.x = Math.cos(time * 0.95) * 0.025;

      // Bullet holes appear deterministically at exact test fire times
      for (let i = 0; i < bulletHoles.length; i++) {
        bulletHoles[i]!.visible = time >= BASEMENT_SHOT_TIMES[i]!;
      }

      // Muzzle flash burst (80ms visible) & gunsmoke rise after shots
      let maxFlash = 0;
      let lastShot = -999;
      for (const shotTime of BASEMENT_SHOT_TIMES) {
        const dt = time - shotTime;
        if (dt >= 0 && dt < 0.09) {
          maxFlash = Math.max(maxFlash, 1 - dt / 0.09);
        }
        if (dt >= 0) lastShot = shotTime;
      }

      const mx = muzzlePos?.x ?? 0.72;
      const my = muzzlePos?.y ?? 1.38;
      const mz = muzzlePos?.z ?? -0.78;
      muzzleFlashLight.intensity = maxFlash * 14.0;
      muzzleFlashLight.position.set(mx, my, mz);
      muzzleFlashMesh.visible = maxFlash > 0.05;
      muzzleFlashMesh.position.set(mx, my, mz);
      muzzleFlashMesh.scale.setScalar(0.7 + maxFlash * 0.8);

      const smokeAge = time - BASEMENT_SHOT_TIMES[0]!;
      const showSmoke = smokeAge >= 0 && lastShot > 0 && time < 120.5;
      for (let i = 0; i < smokePuffs.length; i++) {
        const puff = smokePuffs[i]!;
        if (!showSmoke) {
          puff.visible = false;
          continue;
        }
        const age = Math.max(0, time - BASEMENT_SHOT_TIMES[i % 4]!);
        const fade = Math.max(0, 1 - age / 7.5);
        if (fade <= 0.01) {
          puff.visible = false;
          continue;
        }
        puff.visible = true;
        const fromTarget = i >= 7;
        const baseX = fromTarget ? 1.45 : mx;
        const baseY = fromTarget ? 0.92 : my;
        const baseZ = fromTarget ? -2.3 : mz;
        puff.position.set(
          baseX + Math.sin(i * 1.9 + age * 0.7) * 0.22,
          baseY + age * 0.22,
          baseZ + Math.cos(i * 1.3 + age * 0.5) * 0.18,
        );
        puff.scale.setScalar(0.6 + age * 0.45);
        (puff.material as THREE.MeshStandardMaterial).opacity = fade * 0.26;
      }
    },
  };
}

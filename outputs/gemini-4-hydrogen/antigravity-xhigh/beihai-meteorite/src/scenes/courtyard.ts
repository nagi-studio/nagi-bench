import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelTerrain } from "@agentbench/voxel-kit";
import {
  createMarsStoneMesh,
  createMeteoriteChunkMesh,
  createTeacupMesh,
} from "../cast/props";

export interface CourtyardSet {
  root: THREE.Group;
  tableTeacupZhang: THREE.Mesh;
  tableTeacupCollector: THREE.Mesh;
  marsStone: THREE.Mesh;
  safeDoor: THREE.Mesh;
  ironChunks: THREE.Mesh[];
  dustMotes: THREE.Mesh[];
  update(time: number): void;
}

function hash2(x: number, z: number): number {
  const n = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function createCourtyardSet(): CourtyardSet {
  const root = new THREE.Group();
  root.name = "set:courtyard";

  // 1. Slate-brick voxel floor (16x14 blocks at 0.5m voxel)
  const floorGeo = voxelTerrain(
    18,
    16,
    () => 1,
    (x, _y, z) => {
      const checker = (x + z) % 2 === 0;
      const jitter = hash2(x, z);
      if (checker) return jitter > 0.5 ? 0x2a2725 : 0x252220;
      return jitter > 0.5 ? 0x211e1d : 0x1d1a19;
    },
    { voxel: 0.5, anchor: "center" },
  );
  const floor = new THREE.Mesh(floorGeo, voxelMaterial({ roughness: 0.92 }));
  floor.position.set(0, -0.25, 0);
  floor.receiveShadow = true;
  root.add(floor);

  // 2. Old courtyard dark plaster & wood walls
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x211b18, roughness: 0.95 });
  const beamMat = new THREE.MeshStandardMaterial({ color: 0x3b261b, roughness: 0.85 });

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(9.0, 3.6, 0.3), wallMat);
  backWall.position.set(0, 1.8, -3.6);
  backWall.receiveShadow = true;
  root.add(backWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.6, 7.6), wallMat);
  rightWall.position.set(4.3, 1.8, 0);
  rightWall.receiveShadow = true;
  root.add(rightWall);

  // Left wall with traditional wooden lattice window (窗棂) letting twilight blue light in
  const leftWallBottom = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.0, 7.6), wallMat);
  leftWallBottom.position.set(-4.3, 0.5, 0);
  const leftWallTop = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.9, 7.6), wallMat);
  leftWallTop.position.set(-4.3, 3.15, 0);
  const leftWallFront = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.7, 2.2), wallMat);
  leftWallFront.position.set(-4.3, 1.85, 2.7);
  const leftWallBack = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.7, 2.2), wallMat);
  leftWallBack.position.set(-4.3, 1.85, -2.7);
  root.add(leftWallBottom, leftWallTop, leftWallFront, leftWallBack);

  // Wooden lattice bars in window opening
  const latticeGroup = new THREE.Group();
  latticeGroup.position.set(-4.3, 1.85, 0);
  for (let i = -3; i <= 3; i++) {
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.7, 0.07), beamMat);
    vBar.position.set(0, 0, i * 0.42);
    vBar.castShadow = true;
    latticeGroup.add(vBar);
  }
  for (let j = -1; j <= 1; j++) {
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 3.2), beamMat);
    hBar.position.set(0, j * 0.52, 0);
    hBar.castShadow = true;
    latticeGroup.add(hBar);
  }
  // Twilight blue window glow panel behind lattice
  const skyPanel = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 1.7, 3.2),
    new THREE.MeshBasicMaterial({ color: 0x264166 }),
  );
  skyPanel.position.set(-4.52, 1.85, 0);
  root.add(latticeGroup, skyPanel);

  // Ceiling & dark mahogany pillars
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.25, 7.8), beamMat);
  ceiling.position.set(0, 3.65, 0);
  root.add(ceiling);

  for (const [px, pz] of [
    [-3.9, -3.2],
    [3.9, -3.2],
    [-3.9, 3.2],
    [3.9, 3.2],
  ]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.6, 0.28), beamMat);
    pillar.position.set(px, 1.8, pz);
    pillar.castShadow = true;
    root.add(pillar);
  }

  // 3. Glass Display Cabinets along back and right walls
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x8cb8c8,
    roughness: 0.12,
    metalness: 0.1,
    transparent: true,
    opacity: 0.26,
  });
  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x3b1518, roughness: 0.95 });

  const cabinetPositions: Array<[number, number, number]> = [
    [-2.4, -3.05, 0],
    [-0.2, -3.05, 0],
    [2.0, -3.05, 0],
    [3.75, -1.2, Math.PI / 2],
    [3.75, 1.1, Math.PI / 2],
  ];

  cabinetPositions.forEach(([cx, cz, rotY], idx) => {
    const cab = new THREE.Group();
    cab.position.set(cx, 0, cz);
    cab.rotation.y = rotY;

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.85, 0.65), beamMat);
    base.position.set(0, 0.425, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    cab.add(base);

    const topCap = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.14, 0.69), beamMat);
    topCap.position.set(0, 2.35, 0);
    cab.add(topCap);

    // 4 thin corner posts + glass case
    for (const sx of [-0.71, 0.71]) {
      for (const sz of [-0.29, 0.29]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.45, 0.06), beamMat);
        post.position.set(sx, 1.57, sz);
        cab.add(post);
      }
    }
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 0.56), glassMat);
    glass.position.set(0, 1.57, 0);
    cab.add(glass);

    // Shelf + velvet + specimen meteorites inside
    for (const sy of [0.92, 1.58]) {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.05, 0.48), beamMat);
      shelf.position.set(0, sy, 0);
      const pad = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.03, 0.36), velvetMat);
      pad.position.set(0, sy + 0.04, 0);
      cab.add(shelf, pad);

      for (const mx of [-0.32, 0.28]) {
        const specimen = createMeteoriteChunkMesh(((idx + Math.round(sy)) % 3) as 0 | 1 | 2, 0.045);
        specimen.position.set(mx, sy + 0.15, 0);
        specimen.rotation.set(idx * 0.6, mx * 2, 0.2);
        cab.add(specimen);
      }
    }

    // Warm museum light strip inside top cap
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.03, 0.12),
      new THREE.MeshBasicMaterial({ color: 0xffd28a }),
    );
    strip.position.set(0, 2.26, 0);
    cab.add(strip);

    root.add(cab);
  });

  // 4. Center Collector's Workbench & Props
  const tableGeo = buildVoxelGeometry(
    {
      size: [14, 7, 8],
      at(x, y, z) {
        const isTop = y === 6;
        const isApron = y === 5 && (x === 0 || x === 13 || z === 0 || z === 7);
        const isLeg = y < 6 && (x <= 1 || x >= 12) && (z <= 1 || z >= 6);
        if (isTop || isApron || isLeg) {
          return (x + z) % 3 === 0 ? 0x4b2f20 : 0x3e261a;
        }
        return null;
      },
    },
    { voxel: 0.13, anchor: "min" },
  );
  const workbench = new THREE.Mesh(tableGeo, voxelMaterial({ roughness: 0.78 }));
  workbench.position.set(-0.91, 0, -0.52);
  workbench.castShadow = true;
  workbench.receiveShadow = true;
  root.add(workbench);

  // Brass desk lamp on workbench
  const lampGroup = new THREE.Group();
  lampGroup.position.set(-0.62, 0.91, -0.25);
  const lampBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.04, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x8a6d38, metalness: 0.6, roughness: 0.4 }),
  );
  const lampStem = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.42, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x8a6d38, metalness: 0.6, roughness: 0.4 }),
  );
  lampStem.position.set(0, 0.22, 0);
  const lampShade = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.14, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x264f3a, roughness: 0.5 }),
  );
  lampShade.position.set(0.08, 0.44, 0);
  const bulbGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.06, 0.1),
    new THREE.MeshBasicMaterial({ color: 0xffe29e }),
  );
  bulbGlow.position.set(0.08, 0.37, 0);
  lampGroup.add(lampBase, lampStem, lampShade, bulbGlow);
  root.add(lampGroup);

  // Porcelain teaset on workbench
  const tableTeacupZhang = createTeacupMesh();
  tableTeacupZhang.scale.setScalar(0.075);
  tableTeacupZhang.position.set(-0.18, 0.94, 0.26);

  const tableTeacupCollector = createTeacupMesh();
  tableTeacupCollector.scale.setScalar(0.075);
  tableTeacupCollector.position.set(0.32, 0.94, -0.14);

  const teapot = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.14, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x733e2b, roughness: 0.45 }),
  );
  teapot.position.set(0.08, 0.98, 0.02);
  root.add(tableTeacupZhang, tableTeacupCollector, teapot);

  // Small steel safe on side stand + Martian achondrite inside
  const safeStand = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.85, 0.65), beamMat);
  safeStand.position.set(1.85, 0.425, -1.85);
  const safeBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.44, 0.44),
    new THREE.MeshStandardMaterial({ color: 0x252a30, metalness: 0.7, roughness: 0.45 }),
  );
  safeBody.position.set(1.85, 1.07, -1.85);
  const safeDoor = new THREE.Mesh(
    new THREE.BoxGeometry(0.44, 0.38, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x353c45, metalness: 0.75, roughness: 0.35 }),
  );
  safeDoor.position.set(1.63, 1.07, -1.61);
  safeDoor.rotation.y = -0.9;

  const velvetBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.04, 0.16),
    velvetMat,
  );
  velvetBox.position.set(0.02, 0.93, -0.12);
  const marsStone = createMarsStoneMesh();
  marsStone.position.set(0.02, 0.97, -0.12);
  root.add(safeStand, safeBody, safeDoor, velvetBox, marsStone);

  // 3 heavy dark iron meteorites (revealed on table during Shot 07)
  const ironChunks = [
    createMeteoriteChunkMesh(0, 0.045),
    createMeteoriteChunkMesh(1, 0.048),
    createMeteoriteChunkMesh(2, 0.046),
  ];
  ironChunks[0]!.position.set(-0.26, 0.98, -0.16);
  ironChunks[1]!.position.set(-0.02, 0.99, -0.22);
  ironChunks[2]!.position.set(0.22, 0.98, -0.15);
  ironChunks.forEach((c) => root.add(c));

  // 5. Lighting: Warm museum spotlight + desk tungsten + cool blue courtyard window fill
  const ambient = new THREE.AmbientLight(0x28211c, 0.8);
  const deskSpot = new THREE.PointLight(0xffb866, 3.8, 7.5, 1.4);
  deskSpot.position.set(-0.4, 1.75, 0.1);
  deskSpot.castShadow = true;

  const cabinetFill = new THREE.PointLight(0xffcf88, 2.2, 8.0, 1.5);
  cabinetFill.position.set(0.5, 2.4, -2.1);

  const windowLight = new THREE.DirectionalLight(0x5b82b8, 1.15);
  windowLight.position.set(-6.0, 2.8, 0.4);
  windowLight.target.position.set(0.5, 0.6, 0);
  root.add(ambient, deskSpot, cabinetFill, windowLight, windowLight.target);

  // 6. Floating voxel dust motes in the warm lamp cone
  const dustMotes: THREE.Mesh[] = [];
  const dustGeo = new THREE.BoxGeometry(0.014, 0.014, 0.014);
  const dustMat = new THREE.MeshBasicMaterial({
    color: 0xffe2ad,
    transparent: true,
    opacity: 0.45,
  });
  for (let i = 0; i < 28; i++) {
    const mote = new THREE.Mesh(dustGeo, dustMat);
    mote.userData.baseX = (hash2(i, 1) - 0.5) * 3.4;
    mote.userData.baseY = 0.7 + hash2(i, 2) * 1.9;
    mote.userData.baseZ = (hash2(i, 3) - 0.5) * 3.0;
    mote.userData.phase = hash2(i, 4) * Math.PI * 2;
    mote.position.set(mote.userData.baseX, mote.userData.baseY, mote.userData.baseZ);
    root.add(mote);
    dustMotes.push(mote);
  }

  return {
    root,
    tableTeacupZhang,
    tableTeacupCollector,
    marsStone,
    safeDoor,
    ironChunks,
    dustMotes,
    update(time: number) {
      for (const mote of dustMotes) {
        const p = mote.userData.phase as number;
        mote.position.set(
          (mote.userData.baseX as number) + Math.sin(time * 0.4 + p) * 0.12,
          (mote.userData.baseY as number) + Math.cos(time * 0.35 + p * 1.3) * 0.09,
          (mote.userData.baseZ as number) + Math.sin(time * 0.28 + p * 0.7) * 0.1,
        );
      }
      // Subtle tungsten filament breath
      deskSpot.intensity = 3.7 + Math.sin(time * 4.2) * 0.08;
    },
  };
}

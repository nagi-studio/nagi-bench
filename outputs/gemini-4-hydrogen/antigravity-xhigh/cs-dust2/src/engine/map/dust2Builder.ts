import * as THREE from 'three';
import type { MapBox, MapMaterialType, MapRamp } from '../../types/game';
import type { Dust2MapData } from './dust2Data';

function createMaterialPalette(): Record<MapMaterialType, THREE.MeshStandardMaterial> {
  return {
    sandstone: new THREE.MeshStandardMaterial({
      color: 0xd4b88c,
      roughness: 0.9,
      metalness: 0.02,
    }),
    sand_floor: new THREE.MeshStandardMaterial({
      color: 0xcab082,
      roughness: 0.95,
      metalness: 0.0,
    }),
    brick_trim: new THREE.MeshStandardMaterial({
      color: 0xa67c52,
      roughness: 0.88,
      metalness: 0.05,
    }),
    dark_stone: new THREE.MeshStandardMaterial({
      color: 0x5c574f,
      roughness: 0.92,
      metalness: 0.05,
    }),
    crate_wood: new THREE.MeshStandardMaterial({
      color: 0x9c6c3b,
      roughness: 0.82,
      metalness: 0.04,
    }),
    crate_metal: new THREE.MeshStandardMaterial({
      color: 0x2d5b75,
      roughness: 0.45,
      metalness: 0.55,
    }),
    door_wood: new THREE.MeshStandardMaterial({
      color: 0x6b4728,
      roughness: 0.72,
      metalness: 0.2,
    }),
    door_metal: new THREE.MeshStandardMaterial({
      color: 0x3b4248,
      roughness: 0.4,
      metalness: 0.7,
    }),
    plant_zone_a: new THREE.MeshStandardMaterial({
      color: 0xb88b58,
      roughness: 0.9,
      metalness: 0.05,
    }),
    plant_zone_b: new THREE.MeshStandardMaterial({
      color: 0xb88b58,
      roughness: 0.9,
      metalness: 0.05,
    }),
    pit_floor: new THREE.MeshStandardMaterial({
      color: 0xa58e67,
      roughness: 0.95,
      metalness: 0.0,
    }),
    concrete: new THREE.MeshStandardMaterial({
      color: 0x8f887d,
      roughness: 0.9,
      metalness: 0.05,
    }),
  };
}

function buildRampGeometry(r: MapRamp): THREE.BufferGeometry {
  const x0 = r.minX;
  const x1 = r.maxX;
  const z0 = r.minZ;
  const z1 = r.maxZ;
  const base = Math.min(r.yMin, r.yMax) - 0.5;

  const yX0Z0 = r.axis === 'x' ? (r.highAtMax ? r.yMin : r.yMax) : r.highAtMax ? r.yMin : r.yMax;
  const yX1Z0 = r.axis === 'x' ? (r.highAtMax ? r.yMax : r.yMin) : r.highAtMax ? r.yMin : r.yMax;
  const yX0Z1 = r.axis === 'x' ? (r.highAtMax ? r.yMin : r.yMax) : r.highAtMax ? r.yMax : r.yMin;
  const yX1Z1 = r.axis === 'x' ? (r.highAtMax ? r.yMax : r.yMin) : r.highAtMax ? r.yMax : r.yMin;

  // 8 vertices of deformed prism:
  // 0..3 bottom, 4..7 top
  const positions = new Float32Array([
    x0, base, z0,   // 0
    x1, base, z0,   // 1
    x1, base, z1,   // 2
    x0, base, z1,   // 3
    x0, yX0Z0, z0,  // 4
    x1, yX1Z0, z0,  // 5
    x1, yX1Z1, z1,  // 6
    x0, yX0Z1, z1,  // 7
  ]);

  const indices = [
    // Top face (CCW looking from +Y)
    4, 7, 6, 4, 6, 5,
    // Bottom face
    0, 1, 2, 0, 2, 3,
    // North (-Z)
    0, 4, 5, 0, 5, 1,
    // South (+Z)
    3, 2, 6, 3, 6, 7,
    // West (-X)
    0, 3, 7, 0, 7, 4,
    // East (+X)
    1, 5, 6, 1, 6, 2,
  ];

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function addCrateDetails(
  parent: THREE.Group,
  b: MapBox,
  trimMat: THREE.Material
): void {
  const w = b.maxX - b.minX;
  const h = b.maxY - b.minY;
  const d = b.maxZ - b.minZ;
  const cx = (b.minX + b.maxX) * 0.5;
  const cy = (b.minY + b.maxY) * 0.5;
  const cz = (b.minZ + b.maxZ) * 0.5;

  // Frame strips on vertical corners & horizontal rims
  const t = 0.08;
  const topRim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.03, t, d + 0.03), trimMat);
  topRim.position.set(cx, b.maxY - t * 0.5, cz);
  parent.add(topRim);

  const botRim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.03, t, d + 0.03), trimMat);
  botRim.position.set(cx, b.minY + t * 0.5, cz);
  parent.add(botRim);

  const diagLen = Math.hypot(w, h) * 0.88;
  const diag = new THREE.Mesh(new THREE.BoxGeometry(diagLen, 0.07, d + 0.04), trimMat);
  diag.position.set(cx, cy, cz);
  diag.rotation.z = Math.atan2(h, w);
  parent.add(diag);
}

function addPlantZoneMarkings(
  parent: THREE.Group,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  site: 'A' | 'B'
): void {
  const redMat = new THREE.MeshStandardMaterial({
    color: 0xb83525,
    roughness: 0.75,
    metalness: 0.1,
  });
  const yellowMat = new THREE.MeshStandardMaterial({
    color: 0xe2a832,
    roughness: 0.75,
    metalness: 0.1,
  });
  const markY = y + 0.025;
  const borderT = 0.18;

  // Perimeter hazard border strips
  const borders: Array<[number, number, number, number]> = [
    [x, z - d * 0.5, w, borderT],
    [x, z + d * 0.5, w, borderT],
    [x - w * 0.5, z, borderT, d],
    [x + w * 0.5, z, borderT, d],
  ];
  for (const [bx, bz, bw, bd] of borders) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.02, bd), redMat);
    strip.position.set(bx, markY, bz);
    strip.receiveShadow = true;
    parent.add(strip);
  }

  // Procedural giant geometric 'A' or 'B' emblem in center
  const addBar = (dx: number, dz: number, bw: number, bd: number, rotY = 0) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.022, bd), yellowMat);
    bar.position.set(x + dx, markY + 0.005, z + dz);
    bar.rotation.y = rotY;
    bar.receiveShadow = true;
    parent.add(bar);
  };

  if (site === 'A') {
    addBar(-0.65, 0, 0.34, 2.8, -0.22);
    addBar(0.65, 0, 0.34, 2.8, 0.22);
    addBar(0, 0.25, 1.35, 0.34, 0);
  } else {
    addBar(-0.75, 0, 0.35, 2.7, 0);
    addBar(0, -1.2, 1.5, 0.32, 0);
    addBar(0, 0, 1.45, 0.3, 0);
    addBar(0, 1.2, 1.5, 0.32, 0);
    addBar(0.68, -0.6, 0.32, 1.25, 0);
    addBar(0.68, 0.6, 0.32, 1.25, 0);
  }
}

function addWallCrestTrim(parent: THREE.Group, b: MapBox, mat: THREE.Material): void {
  const h = b.maxY - b.minY;
  if (h < 3.5 || b.yaw) return;
  const w = b.maxX - b.minX;
  const d = b.maxZ - b.minZ;
  if (w > 35 && d > 35) return; // skip bedrock
  const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.22, d + 0.08), mat);
  trim.position.set((b.minX + b.maxX) * 0.5, b.maxY - 0.11, (b.minZ + b.maxZ) * 0.5);
  trim.receiveShadow = true;
  parent.add(trim);
}

function addPalmTree(parent: THREE.Group, x: number, y: number, z: number): void {
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4c35, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x4f7837, roughness: 0.8 });
  const group = new THREE.Group();
  group.position.set(x, y, z);

  for (let i = 0; i < 5; i++) {
    const seg = new THREE.Mesh(new THREE.BoxGeometry(0.42 - i * 0.04, 1.15, 0.42 - i * 0.04), trunkMat);
    seg.position.set(i * 0.06, 0.55 + i * 1.05, 0);
    seg.rotation.z = -0.05 * i;
    seg.castShadow = true;
    group.add(seg);
  }

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const frond = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.1, 0.55), leafMat);
    frond.position.set(0.25 + Math.cos(angle) * 0.95, 5.4, Math.sin(angle) * 0.95);
    frond.rotation.y = -angle;
    frond.rotation.z = -0.32;
    frond.castShadow = true;
    group.add(frond);
  }

  parent.add(group);
}

export function buildDust2Scene(scene: THREE.Scene, mapData: Dust2MapData): THREE.Group {
  const mapGroup = new THREE.Group();
  mapGroup.name = 'Dust2Map';

  // Warm sunlit desert sky & atmospheric haze
  scene.background = new THREE.Color(0xc8dcf0);
  scene.fog = new THREE.FogExp2(0xd8cbb8, 0.0068);

  // Lighting
  const hemi = new THREE.HemisphereLight(0xf6efe4, 0x8d7252, 0.82);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff1d6, 1.45);
  sun.position.set(38, 62, 24);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 2048;
  sun.shadow.mapSize.height = 2048;
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 160;
  sun.shadow.camera.left = -55;
  sun.shadow.camera.right = 55;
  sun.shadow.camera.top = 55;
  sun.shadow.camera.bottom = -55;
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  // Soft interior fill lights for B Tunnels & Long Doors
  const tunLight1 = new THREE.PointLight(0xffcc88, 1.6, 22);
  tunLight1.position.set(-31, 4.1, 6);
  scene.add(tunLight1);

  const tunLight2 = new THREE.PointLight(0xffcc88, 1.5, 22);
  tunLight2.position.set(-31, 4.1, -6);
  scene.add(tunLight2);

  const lowerTunLight = new THREE.PointLight(0xffcc88, 1.4, 18);
  lowerTunLight.position.set(-16, 3.6, 1);
  scene.add(lowerTunLight);

  const longDoorsLight = new THREE.PointLight(0xffd699, 1.5, 18);
  longDoorsLight.position.set(30, 4.1, 9);
  scene.add(longDoorsLight);

  const mats = createMaterialPalette();
  const crateTrimMat = new THREE.MeshStandardMaterial({
    color: 0x6f4b26,
    roughness: 0.85,
    metalness: 0.1,
  });
  const doorBraceMat = new THREE.MeshStandardMaterial({
    color: 0x2f353a,
    roughness: 0.5,
    metalness: 0.75,
  });
  const crestMat = new THREE.MeshStandardMaterial({
    color: 0xc29f6d,
    roughness: 0.9,
  });

  // Render boxes
  for (const b of mapData.boxes) {
    const w = b.maxX - b.minX;
    const h = b.maxY - b.minY;
    const d = b.maxZ - b.minZ;
    const geom = new THREE.BoxGeometry(w, h, d);
    const mat = mats[b.material];
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(
      (b.minX + b.maxX) * 0.5,
      (b.minY + b.maxY) * 0.5,
      (b.minZ + b.maxZ) * 0.5
    );
    if (b.yaw) {
      mesh.rotation.y = b.yaw;
    }
    mesh.castShadow = b.maxY - b.minY > 0.25 && b.id !== 'bedrock';
    mesh.receiveShadow = true;
    mapGroup.add(mesh);

    if (b.material === 'crate_wood') {
      addCrateDetails(mapGroup, b, crateTrimMat);
    } else if (b.material === 'door_wood') {
      // Iron horizontal straps on Mid & B doors
      for (const yOff of [0.8, 2.0, 3.1]) {
        if (b.minY + yOff < b.maxY) {
          const strap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.12, d + 0.05), doorBraceMat);
          strap.position.set(mesh.position.x, b.minY + yOff, mesh.position.z);
          if (b.yaw) strap.rotation.y = b.yaw;
          mapGroup.add(strap);
        }
      }
    } else if (b.material === 'sandstone') {
      addWallCrestTrim(mapGroup, b, crestMat);
    }
  }

  // Render ramps
  for (const r of mapData.ramps) {
    const geom = buildRampGeometry(r);
    const mesh = new THREE.Mesh(geom, mats[r.material]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mapGroup.add(mesh);
  }

  // Plant site floor markings (A & B)
  for (const pz of mapData.plantZones) {
    addPlantZoneMarkings(
      mapGroup,
      pz.center.x,
      pz.y,
      pz.center.z,
      pz.maxX - pz.minX - 0.6,
      pz.maxZ - pz.minZ - 0.6,
      pz.site
    );
  }

  // Procedural A Site "Goose" geometric wall plaque & arrow signposts
  const gooseSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.9, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xc8432b, roughness: 0.7 })
  );
  gooseSign.position.set(32.8, 4.1, -38.35);
  mapGroup.add(gooseSign);

  // Decorative desert palm outside T Spawn & Top Mid overlook
  addPalmTree(mapGroup, -15.5, 2.0, 26.5);
  addPalmTree(mapGroup, 15.5, 2.0, 26.5);
  addPalmTree(mapGroup, -6.5, 0.0, 10.5);

  scene.add(mapGroup);
  return mapGroup;
}

import * as THREE from 'three';
import type { Dust2Map } from '../map/Dust2Map';
import {
  DOOR_DEFS,
  MAP_LABELS,
  PLANT_ZONES,
  PROP_DEFS,
  type DoorDef,
  type FloorMat,
  type PropDef,
} from '../map/dust2Data';
import {
  createBombsiteDecal,
  createCobbleTexture,
  createContainerTexture,
  createCrateTexture,
  createDirtTexture,
  createMuzzleFlashTexture,
  createSiteTexture,
  createSignTexture,
  createWallBaseTexture,
  createWallBodyTexture,
  createWoodTexture,
} from './textures';

interface GeoBuilder {
  positions: number[];
  normals: number[];
  uvs: number[];
  indices: number[];
}

function newBuilder(): GeoBuilder {
  return { positions: [], normals: [], uvs: [], indices: [] };
}

function pushQuad(
  b: GeoBuilder,
  p: [number, number, number][],
  n: [number, number, number],
  uv: [number, number][],
): void {
  const base = b.positions.length / 3;
  for (let i = 0; i < 4; i++) {
    b.positions.push(p[i][0], p[i][1], p[i][2]);
    b.normals.push(n[0], n[1], n[2]);
    b.uvs.push(uv[i][0], uv[i][1]);
  }
  b.indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
}

function buildGeometry(b: GeoBuilder): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(b.positions, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(b.normals, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uvs, 2));
  g.setIndex(b.indices);
  g.computeBoundingSphere();
  return g;
}

function addCellBoxFaces(
  b: GeoBuilder,
  x0: number,
  x1: number,
  z0: number,
  z1: number,
  y0: number,
  y1: number,
  tile: number,
  includeTop: boolean,
): void {
  // +X
  pushQuad(
    b,
    [
      [x1, y0, z1],
      [x1, y0, z0],
      [x1, y1, z0],
      [x1, y1, z1],
    ],
    [1, 0, 0],
    [
      [z1 / tile, y0 / tile],
      [z0 / tile, y0 / tile],
      [z0 / tile, y1 / tile],
      [z1 / tile, y1 / tile],
    ],
  );
  // -X
  pushQuad(
    b,
    [
      [x0, y0, z0],
      [x0, y0, z1],
      [x0, y1, z1],
      [x0, y1, z0],
    ],
    [-1, 0, 0],
    [
      [z0 / tile, y0 / tile],
      [z1 / tile, y0 / tile],
      [z1 / tile, y1 / tile],
      [z0 / tile, y1 / tile],
    ],
  );
  // +Z
  pushQuad(
    b,
    [
      [x0, y0, z1],
      [x1, y0, z1],
      [x1, y1, z1],
      [x0, y1, z1],
    ],
    [0, 0, 1],
    [
      [x0 / tile, y0 / tile],
      [x1 / tile, y0 / tile],
      [x1 / tile, y1 / tile],
      [x0 / tile, y1 / tile],
    ],
  );
  // -Z
  pushQuad(
    b,
    [
      [x1, y0, z0],
      [x0, y0, z0],
      [x0, y1, z0],
      [x1, y1, z0],
    ],
    [0, 0, -1],
    [
      [x1 / tile, y0 / tile],
      [x0 / tile, y0 / tile],
      [x0 / tile, y1 / tile],
      [x1 / tile, y1 / tile],
    ],
  );
  if (includeTop) {
    pushQuad(
      b,
      [
        [x0, y1, z0],
        [x0, y1, z1],
        [x1, y1, z1],
        [x1, y1, z0],
      ],
      [0, 1, 0],
      [
        [x0 / tile, z0 / tile],
        [x0 / tile, z1 / tile],
        [x1 / tile, z1 / tile],
        [x1 / tile, z0 / tile],
      ],
    );
  }
}

function createSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.0, '#2d629f');
  g.addColorStop(0.22, '#4b86c2');
  g.addColorStop(0.42, '#8eb7d9');
  g.addColorStop(0.54, '#d6d5c7');
  g.addColorStop(0.63, '#edd4a6');
  g.addColorStop(0.78, '#d9b681');
  g.addColorStop(1.0, '#a98659');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function buildWorld(scene: THREE.Scene, map: Dust2Map, lowFx = false): void {
  // --- Atmosphere -----------------------------------------------------------
  scene.fog = new THREE.Fog(0xd9c5a2, 58, 175);

  const skyMat = new THREE.MeshBasicMaterial({
    map: createSkyTexture(),
    side: THREE.BackSide,
    fog: false,
    depthWrite: false,
    toneMapped: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(255, 32, 18), skyMat);
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);

  // Soft sun glow in the sky (purely decorative, additive)
  const sunTex = createMuzzleFlashTexture();
  const sunSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: sunTex,
      color: 0xfff1c9,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      fog: false,
      toneMapped: false,
    }),
  );
  sunSprite.position.set(-85, 120, -135);
  sunSprite.scale.set(70, 70, 1);
  scene.add(sunSprite);

  // --- Lighting -------------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0xd6e6ff, 0xa78154, 1.55);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff0d2, 2.65);
  sun.position.set(-46, 74, -42);
  sun.target.position.set(0, 0, -4);
  sun.castShadow = !lowFx;
  sun.shadow.mapSize.set(lowFx ? 1024 : 2048, lowFx ? 1024 : 2048);
  sun.shadow.camera.left = -66;
  sun.shadow.camera.right = 66;
  sun.shadow.camera.top = 66;
  sun.shadow.camera.bottom = -66;
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 190;
  sun.shadow.bias = -0.00045;
  sun.shadow.normalBias = 0.035;
  sun.shadow.radius = 2.2;
  scene.add(sun);
  scene.add(sun.target);

  const fill = new THREE.DirectionalLight(0xb7d1ff, 0.42);
  fill.position.set(50, 30, 45);
  scene.add(fill);

  // --- Materials ------------------------------------------------------------
  const wallBodyMat = new THREE.MeshStandardMaterial({
    map: createWallBodyTexture(),
    roughness: 0.94,
    metalness: 0.0,
  });
  const wallBaseMat = new THREE.MeshStandardMaterial({
    map: createWallBaseTexture(),
    roughness: 0.96,
    metalness: 0.0,
  });
  const floorMats: Record<FloorMat, THREE.MeshStandardMaterial> = {
    dirt: new THREE.MeshStandardMaterial({ map: createDirtTexture(), roughness: 0.97, metalness: 0 }),
    cobble: new THREE.MeshStandardMaterial({ map: createCobbleTexture(), roughness: 0.95, metalness: 0 }),
    site: new THREE.MeshStandardMaterial({ map: createSiteTexture(), roughness: 0.94, metalness: 0 }),
  };

  // --- Floors (merged quads, world-space UVs, 4m texture tile) ---------------
  const floorBuilders: Record<FloorMat, GeoBuilder> = {
    dirt: newBuilder(),
    cobble: newBuilder(),
    site: newBuilder(),
  };
  for (let iz = 0; iz < map.H; iz++) {
    for (let ix = 0; ix < map.W; ix++) {
      const id = ix + iz * map.W;
      const mat = map.floorMatGrid[id];
      if (!mat) continue;
      const b = floorBuilders[mat];
      const x0 = map.minX + ix;
      const x1 = x0 + 1;
      const z0 = map.minZ + iz;
      const z1 = z0 + 1;
      const s = 4;
      pushQuad(
        b,
        [
          [x0, 0, z0],
          [x0, 0, z1],
          [x1, 0, z1],
          [x1, 0, z0],
        ],
        [0, 1, 0],
        [
          [x0 / s, z0 / s],
          [x0 / s, z1 / s],
          [x1 / s, z1 / s],
          [x1 / s, z0 / s],
        ],
      );
    }
  }
  (Object.keys(floorBuilders) as FloorMat[]).forEach((mat) => {
    const mesh = new THREE.Mesh(buildGeometry(floorBuilders[mat]), floorMats[mat]);
    mesh.receiveShadow = true;
    mesh.name = `floor-${mat}`;
    scene.add(mesh);
  });

  // --- Walls (auto-generated from grid boundary, merged with world UVs) -----
  const BASE_H = 0.46;
  const bodyB = newBuilder();
  const baseB = newBuilder();
  for (const wc of map.wallCells) {
    const x0 = wc.x - 0.5;
    const x1 = wc.x + 0.5;
    const z0 = wc.z - 0.5;
    const z1 = wc.z + 0.5;
    addCellBoxFaces(baseB, x0, x1, z0, z1, 0, BASE_H, 1.6, false);
    addCellBoxFaces(bodyB, x0, x1, z0, z1, BASE_H, wc.height, 3.2, true);
  }
  const bodyMesh = new THREE.Mesh(buildGeometry(bodyB), wallBodyMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  bodyMesh.name = 'walls-body';
  scene.add(bodyMesh);
  const baseMesh = new THREE.Mesh(buildGeometry(baseB), wallBaseMat);
  baseMesh.castShadow = false;
  baseMesh.receiveShadow = true;
  baseMesh.name = 'walls-base';
  scene.add(baseMesh);

  // --- Bombsite floor decals -------------------------------------------------
  (['A', 'B'] as const).forEach((site) => {
    const z = PLANT_ZONES[site];
    const tex = createBombsiteDecal(site);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      toneMapped: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(z.decalSize, z.decalSize), mat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(z.decalX, 0.025, z.decalZ);
    plane.renderOrder = 2;
    scene.add(plane);
  });

  // Subtle painted route lines in the two sites (thin dark strips along borders)
  // (kept minimal: the decals already mark the plant zones)

  // --- Door structures -------------------------------------------------------
  const woodMat = new THREE.MeshStandardMaterial({ map: createWoodTexture(), roughness: 0.84, metalness: 0.02 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x553925, roughness: 0.88 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x2b2a29, roughness: 0.55, metalness: 0.65 });
  const facadeMat = new THREE.MeshStandardMaterial({ color: 0xc4a170, roughness: 0.95 });
  for (const def of DOOR_DEFS) {
    scene.add(buildDoor(def, woodMat, darkWoodMat, ironMat, facadeMat));
  }

  // --- Crates & props --------------------------------------------------------
  const crateMat = new THREE.MeshStandardMaterial({ map: createCrateTexture(), roughness: 0.86, metalness: 0.02 });
  const crateMatDark = new THREE.MeshStandardMaterial({ map: createCrateTexture(), color: 0xd2b58f, roughness: 0.9, metalness: 0.02 });
  const containerMat = new THREE.MeshStandardMaterial({
    map: createContainerTexture('#2e5a74', '#23485e'),
    roughness: 0.7,
    metalness: 0.28,
  });
  for (const prop of PROP_DEFS) {
    scene.add(buildProp(prop, crateMat, crateMatDark, containerMat));
  }

  // --- A few decorative hanging lanterns / beams on walls for visual richness
  // (omitted intentionally to keep geometry readable and fast)
}

function buildDoor(
  def: DoorDef,
  woodMat: THREE.Material,
  darkWoodMat: THREE.Material,
  ironMat: THREE.Material,
  facadeMat: THREE.Material,
): THREE.Group {
  const g = new THREE.Group();
  g.name = `door-${def.id}`;
  g.position.set(def.x, 0, def.z);
  const frameD = def.wallDepth + 0.16;
  const postW = 0.26;
  const H = def.height;

  // Posts
  for (const sx of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(postW, H, frameD), darkWoodMat);
    post.position.set(sx * (def.width / 2 + postW / 2), H / 2, 0);
    post.castShadow = true;
    post.receiveShadow = true;
    g.add(post);
    // inner trim
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.08, H, frameD + 0.06), ironMat);
    trim.position.set(sx * (def.width / 2 - 0.04), H / 2, 0);
    trim.castShadow = true;
    g.add(trim);
  }

  // Lintel
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(def.width + postW * 2 + 0.2, 0.34, frameD + 0.12), darkWoodMat);
  lintel.position.set(0, H + 0.17, 0);
  lintel.castShadow = true;
  g.add(lintel);

  // Upper facade (fills the gate up toward wall height)
  const facade = new THREE.Mesh(new THREE.BoxGeometry(def.width + postW * 2 + 0.4, 1.35, def.wallDepth), facadeMat);
  facade.position.set(0, H + 0.34 + 0.675, 0);
  facade.castShadow = true;
  facade.receiveShadow = true;
  g.add(facade);

  // Sign plates on both faces
  const signTex = createSignTexture(def.sign);
  const signMat = new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false });
  for (const dir of [1, -1]) {
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 0.64), signMat);
    sign.position.set(0, H + 0.34 + 0.675, dir * (def.wallDepth / 2 + 0.025));
    if (dir < 0) sign.rotation.y = Math.PI;
    g.add(sign);
  }

  // Open door leaves (no collision, the passage stays fully walkable)
  const leafW = Math.min(1.95, def.width / 2 - 0.12);
  const leafH = H - 0.38;
  const openAngle = def.id === 'b' ? 1.32 : 1.18;
  for (const side of [-1, 1]) {
    const hinge = new THREE.Group();
    hinge.position.set(side * (def.width / 2 - 0.07), 0.02, 0);
    hinge.rotation.y = side * openAngle;
    const leaf = new THREE.Group();
    leaf.position.x = -side * (leafW / 2);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.12), woodMat);
    slab.position.y = leafH / 2;
    slab.castShadow = true;
    slab.receiveShadow = true;
    leaf.add(slab);
    // braces
    for (const yy of [leafH * 0.16, leafH * 0.82]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(leafW + 0.04, 0.16, 0.17), darkWoodMat);
      beam.position.y = yy;
      beam.castShadow = true;
      leaf.add(beam);
    }
    const cross = new THREE.Mesh(new THREE.BoxGeometry(0.14, leafH * 0.9, 0.17), darkWoodMat);
    cross.position.y = leafH / 2;
    leaf.add(cross);
    // ring handle
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 6, 12), ironMat);
    handle.position.set(-side * (leafW * 0.35), leafH * 0.48, 0.1);
    leaf.add(handle);
    hinge.add(leaf);
    g.add(hinge);
  }
  return g;
}

function buildProp(
  prop: PropDef,
  crateMat: THREE.Material,
  crateMatDark: THREE.Material,
  containerMat: THREE.Material,
): THREE.Group {
  const g = new THREE.Group();
  g.name = prop.id;
  g.position.set(prop.x, 0, prop.z);
  if (prop.kind === 'crate') {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(prop.w, prop.h, prop.d), crateMat);
    mesh.position.y = prop.h / 2;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    g.add(mesh);
    // thin base pallet
    const pallet = new THREE.Mesh(new THREE.BoxGeometry(prop.w + 0.08, 0.1, prop.d + 0.08), crateMatDark);
    pallet.position.y = 0.05;
    pallet.castShadow = true;
    pallet.receiveShadow = true;
    g.add(pallet);
  } else if (prop.kind === 'stack') {
    const hBottom = prop.h * 0.58;
    const hTop = prop.h * 0.52;
    const bottom = new THREE.Mesh(new THREE.BoxGeometry(prop.w, hBottom, prop.d), crateMat);
    bottom.position.y = hBottom / 2;
    bottom.castShadow = true;
    bottom.receiveShadow = true;
    g.add(bottom);
    const top = new THREE.Mesh(new THREE.BoxGeometry(prop.w * 0.72, hTop, prop.d * 0.72), crateMatDark);
    top.position.set((prop.x > 0 ? -1 : 1) * 0.05, hBottom + hTop / 2 - 0.02, 0.04);
    top.rotation.y = 0.24;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(top);
  } else if (prop.kind === 'container') {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(prop.w, prop.h, prop.d), containerMat);
    mesh.position.y = prop.h / 2;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    g.add(mesh);
    // dark corner castings
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0x1c2d3a, roughness: 0.7, metalness: 0.4 });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, prop.h + 0.04, 0.14), edgeMat);
        post.position.set(sx * (prop.w / 2), prop.h / 2, sz * (prop.d / 2));
        post.castShadow = true;
        g.add(post);
      }
    }
    // roof ridges
    for (let i = -2; i <= 2; i++) {
      const ridge = new THREE.Mesh(new THREE.BoxGeometry(prop.w + 0.02, 0.05, 0.1), edgeMat);
      ridge.position.set(0, prop.h + 0.02, i * (prop.d / 5.5));
      g.add(ridge);
    }
  } else {
    // Pickup / technical car parked on A site
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x8f7b5d, roughness: 0.72, metalness: 0.25 });
    const bodyDark = new THREE.MeshStandardMaterial({ color: 0x665947, roughness: 0.8, metalness: 0.2 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x1b2b34, roughness: 0.18, metalness: 0.55 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x17181a, roughness: 0.95 });
    const hubMat = new THREE.MeshStandardMaterial({ color: 0x8b8c8f, roughness: 0.45, metalness: 0.7 });
    // chassis
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(prop.w, 0.62, prop.d), bodyMat);
    chassis.position.y = 0.72;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    g.add(chassis);
    // hood (front toward +X)
    const hood = new THREE.Mesh(new THREE.BoxGeometry(prop.w * 0.3, 0.16, prop.d * 0.9), bodyDark);
    hood.position.set(prop.w * 0.34, 1.06, 0);
    hood.castShadow = true;
    g.add(hood);
    // cabin
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(prop.w * 0.5, 0.64, prop.d * 0.86), bodyMat);
    cabin.position.set(-prop.w * 0.08, 1.33, 0);
    cabin.castShadow = true;
    cabin.receiveShadow = true;
    g.add(cabin);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(prop.w * 0.44, 0.36, prop.d * 0.88), glassMat);
    glass.position.set(-prop.w * 0.08, 1.42, 0);
    glass.castShadow = false;
    g.add(glass);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(prop.w * 0.48, 0.1, prop.d * 0.9), bodyDark);
    roof.position.set(-prop.w * 0.08, 1.68, 0);
    roof.castShadow = true;
    g.add(roof);
    // wheels
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.26, 14), tireMat);
        tire.rotation.x = Math.PI / 2;
        tire.position.set(sx * prop.w * 0.31, 0.37, sz * (prop.d / 2 - 0.02));
        tire.castShadow = true;
        g.add(tire);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.28, 10), hubMat);
        hub.rotation.x = Math.PI / 2;
        hub.position.copy(tire.position);
        g.add(hub);
      }
    }
    // bumpers
    for (const sx of [-1, 1]) {
      const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, prop.d * 0.96), bodyDark);
      bumper.position.set(sx * (prop.w / 2 + 0.03), 0.56, 0);
      g.add(bumper);
    }
    // spare tire on rear
    const spare = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.2, 12), tireMat);
    spare.rotation.x = Math.PI / 2;
    spare.position.set(-prop.w / 2 - 0.08, 1.15, 0);
    spare.castShadow = true;
    g.add(spare);
  }
  return g;
}

/** Used for small 3D labels if needed. */
export function makeLabelPair(text: string, color = '#e2c28b'): THREE.MeshBasicMaterial {
  const tex = createSignTexture(text, color);
  return new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
}

export { MAP_LABELS };

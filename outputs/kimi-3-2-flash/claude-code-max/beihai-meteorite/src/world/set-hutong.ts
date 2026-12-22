import * as THREE from "three";
import {
  createNewsScreen, makeGreyBrickTexture, makePavingTexture, makeRedDoorTexture,
  makePlaqueTexture, makeWoodTexture,
} from "../art/materials";
import { VoxelBatch } from "./voxelBatch";
import { box, glowMat } from "./builders";

export interface HutongSet {
  root: THREE.Group;
  leftDoor: THREE.Group;
  rightDoor: THREE.Group;
  newsScreen: ReturnType<typeof createNewsScreen>;
  screenLight: THREE.PointLight;
  lanternLight: THREE.PointLight;
}

/** Build stepped grey-tile pitched roof (Chinese hard-hill roof) into batch. */
export function addTileRoof(
  batch: VoxelBatch,
  cx: number, cy: number, cz: number,
  width: number, depth: number,
  tileColor = 0x3d434a,
): void {
  const steps = 8;
  const halfD = depth / 2;
  const stepH = (depth * 0.22) / steps;
  const stepD = halfD / steps;
  for (let s = 0; s < steps; s++) {
    const h = (s + 1) * stepH;
    const off = halfD - (s + 0.5) * stepD;
    // tile ridges (raised thin strips along slope) via main tile slab + ridge ribs
    const shade = s % 2 === 0 ? tileColor : tileColor - 0x050608;
    batch.add(cx, cy + h / 2, cz + off, width + 0.6, h, stepD + 0.06, shade);
    batch.add(cx, cy + h / 2, cz - off, width + 0.6, h, stepD + 0.06, shade);
    // eave tile edge row detail
    for (let rx = -width / 2; rx <= width / 2; rx += 0.32) {
      batch.add(cx + rx, cy + h + 0.04, cz + off, 0.12, 0.08, stepD, shade - 0x060709);
      batch.add(cx + rx, cy + h + 0.04, cz - off, 0.12, 0.08, stepD, shade - 0x060709);
    }
  }
  // main ridge (正脊) with end ornaments (吻兽)
  const topY = cy + steps * stepH;
  batch.add(cx, topY + 0.14, cz, width + 0.9, 0.3, 0.36, 0x2f353c);
  batch.add(cx - width / 2 - 0.35, topY + 0.34, cz, 0.32, 0.48, 0.38, 0x2a3037);
  batch.add(cx + width / 2 + 0.35, topY + 0.34, cz, 0.32, 0.48, 0.38, 0x2a3037);
}

function buildTree(batch: VoxelBatch, x: number, z: number, scale = 1, seed = 1): void {
  const bark = 0x3b332b;
  const trunkH = 3.8 * scale;
  // voxel trunk with slight lean segments
  for (let y = 0; y < trunkH; y += 0.4) {
    const w = (0.52 - (y / trunkH) * 0.18) * scale;
    batch.add(x + Math.sin(y * 1.3) * 0.05, y + 0.2, z, w, 0.42, w, bark);
  }
  // branches
  const branches = [
    [-0.9, 3.2, 0.3, -0.55], [1.1, 3.5, -0.2, 0.5], [0.3, 4.0, 0.9, 0.3], [-0.4, 4.1, -0.8, -0.3],
  ];
  for (const [dx, dy, dz, rot] of branches) {
    batch.add(x + dx * 0.5 * scale, dy * scale, z + dz * 0.5 * scale, 1.8 * scale, 0.2 * scale, 0.2 * scale, bark, rot);
  }
  // canopy leaf clusters (blocky ellipsoids)
  const greens = [0x2b3e26, 0x364c2e, 0x23331f, 0x425938];
  const blobs = [
    [0, 4.8, 0, 2.6], [-1.8, 4.3, 0.4, 2.0], [1.9, 4.5, -0.3, 2.1], [0.4, 4.4, 1.7, 1.9], [-0.3, 4.3, -1.7, 1.9], [0, 5.8, 0, 1.8],
  ];
  let s = seed * 97;
  const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  for (const [bx, by, bz, br] of blobs) {
    for (let i = 0; i < 26; i++) {
      const a = rnd() * Math.PI * 2;
      const b = (rnd() - 0.5) * Math.PI;
      const rr = br * scale * (0.4 + rnd() * 0.6);
      const px = x + (bx + Math.cos(a) * Math.cos(b) * rr) * 1.0;
      const py = by * scale + Math.sin(b) * rr * 0.65;
      const pz = z + (bz + Math.sin(a) * Math.cos(b) * rr);
      const sz = (0.55 + rnd() * 0.6) * scale;
      batch.add(px, py, pz, sz, sz * 0.8, sz, greens[Math.floor(rnd() * greens.length)]);
    }
  }
}

export function createHutongSet(): HutongSet {
  const root = new THREE.Group();
  const brickTex = makeGreyBrickTexture();
  const brickMat = new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.95 });
  const paveTex = makePavingTexture();
  paveTex.wrapS = paveTex.wrapT = THREE.RepeatWrapping;
  paveTex.repeat.set(20, 4);
  const paveMat = new THREE.MeshStandardMaterial({ map: paveTex, roughness: 0.92 });

  // Street paving & passage
  const ground = box(70, 0.2, 12, paveMat, 0, -0.1, 0, false, true);
  root.add(ground);
  root.add(box(4, 0.2, 12, paveMat, 4, -0.1, -8, false, true));

  // Walls with north gate opening at x in [2.8, 5.2]
  const northLeft = box(32.8, 3.3, 0.5, brickMat, 2.8 - 32.8 / 2, 1.65, -4.2, true, true);
  const northRight = box(22.8, 3.3, 0.5, brickMat, 5.2 + 22.8 / 2, 1.65, -4.2, true, true);
  const southWall = box(70, 3.0, 0.5, brickMat, 0, 1.5, 4.6, true, true);
  root.add(northLeft, northRight, southWall);

  const batch = new VoxelBatch();
  // Tile copings along walls
  for (let x = -35; x < 35; x += 0.36) {
    const inGate = x > 2.6 && x < 5.4;
    if (!inGate) {
      batch.add(x, 3.38, -4.2, 0.32, 0.18, 0.78, 0x363c44);
      batch.add(x, 3.54, -4.2, 0.26, 0.14, 0.36, 0x2b3138);
    }
    batch.add(x, 3.08, 4.6, 0.32, 0.18, 0.78, 0x363c44);
    batch.add(x, 3.24, 4.6, 0.26, 0.14, 0.36, 0x2b3138);
  }
  // Gate frame & porch: grey brick piers, timber lintel, tile roof over gate
  batch.add(2.55, 1.75, -4.2, 0.5, 3.5, 0.85, 0x4a4f55);
  batch.add(5.45, 1.75, -4.2, 0.5, 3.5, 0.85, 0x4a4f55);
  batch.add(4.0, 3.15, -4.2, 3.4, 0.45, 0.9, 0x5a241c); // painted timber lintel
  batch.add(4.0, 3.55, -4.2, 3.8, 0.3, 0.95, 0x3d4248);
  addTileRoof(batch, 4.0, 3.65, -4.2, 4.4, 2.2, 0x3a4047);
  // passage side walls (from z=-4.2 to -9.0)
  batch.add(2.3, 1.6, -6.6, 0.5, 3.2, 5.0, 0x565b61);
  batch.add(5.7, 1.6, -6.6, 0.5, 3.2, 5.0, 0x565b61);
  addTileRoof(batch, 2.3, 3.2, -6.6, 0.9, 5.2, 0x363b42);
  addTileRoof(batch, 5.7, 3.2, -6.6, 0.9, 5.2, 0x363b42);
  // passageway floor & ceiling rafters
  for (let z = -4.6; z > -9; z -= 0.8) batch.add(4.0, 3.3, z, 3.4, 0.2, 0.2, 0x3e2d20);

  // Stone door drums (门墩) & threshold
  batch.add(2.62, 0.32, -3.6, 0.42, 0.64, 0.7, 0x8c8e8c);
  batch.add(2.62, 0.72, -3.6, 0.36, 0.24, 0.52, 0x9a9c9a);
  batch.add(5.38, 0.32, -3.6, 0.42, 0.64, 0.7, 0x8c8e8c);
  batch.add(5.38, 0.72, -3.6, 0.36, 0.24, 0.52, 0x9a9c9a);
  batch.add(4.0, 0.06, -4.0, 2.4, 0.12, 0.4, 0x6a6c6e); // threshold step

  // Trees: scholar tree inside side of gate & one outside
  buildTree(batch, 8.6, -3.2, 1.05, 3);
  buildTree(batch, -10.5, 3.2, 1.15, 7);
  buildTree(batch, -16.0, -3.3, 1.1, 11);

  // Background hutong rooftops & walls beyond street
  const roofBatch = new VoxelBatch();
  for (let i = 0; i < 16; i++) {
    const x = -42 + i * 6;
    const h = 2.8 + (i % 3) * 0.3;
    roofBatch.add(x, h / 2, -10.5, 5.6, h, 5.5, 0x4e5359);
    addTileRoof(roofBatch, x, h, -10.5, 5.8, 6.2, 0x363c43);
    roofBatch.add(x, h / 2, 10.5, 5.6, h, 5.5, 0x4e5359);
    addTileRoof(roofBatch, x, h, 10.5, 5.8, 6.2, 0x363c43);
  }
  root.add(roofBatch.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })));

  // Distant futuristic skyline (glass high-rises with lit windows — the big world outside)
  const cityBatch = new VoxelBatch();
  const winBatch = new VoxelBatch();
  const towers = [
    [-58, -95, 14, 68], [-34, -110, 12, 88], [-12, -105, 16, 54], [22, -118, 15, 96],
    [48, -100, 12, 64], [72, -125, 18, 82], [95, -110, 12, 58],
  ];
  for (const [tx, tz, w, h] of towers) {
    cityBatch.add(tx, h / 2, tz, w, h, w, 0x1e2735);
    cityBatch.add(tx, h + 3, tz, w * 0.6, 6, w * 0.6, 0x263244);
    for (let wy = 6; wy < h - 4; wy += 4) {
      for (let wx = -w / 2 + 2; wx < w / 2 - 1; wx += 3) {
        if (((wx * 13 + wy * 7 + tx) | 0) % 5 === 0) winBatch.add(tx + wx, wy, tz + w / 2 + 0.2, 1.2, 1.4, 0.2, 0x6fa8d8);
      }
    }
  }
  root.add(cityBatch.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.4 })));
  root.add(winBatch.build(glowMat(0x8ec2f2, 0.8)));

  // Bicycle leaning on south wall (blocky spokes, frame, saddle)
  const bike = new VoxelBatch();
  const bx = -6.8, bz = 4.05;
  const tire = 0x1c1d20, chrome = 0x9aa4ae, frameC = 0x2c4c3a;
  for (const wx of [bx - 0.65, bx + 0.65]) {
    // square/octagon voxel wheel
    for (let a = 0; a < 16; a++) {
      const ang = (a / 16) * Math.PI * 2;
      bike.add(wx + Math.cos(ang) * 0.36, 0.38 + Math.sin(ang) * 0.36, bz, 0.13, 0.13, 0.08, tire);
    }
    bike.add(wx, 0.38, bz, 0.62, 0.03, 0.03, chrome);
    bike.add(wx, 0.38, bz, 0.03, 0.62, 0.03, chrome);
  }
  bike.add(bx, 0.55, bz, 1.0, 0.07, 0.07, frameC, 0, 0.35);
  bike.add(bx - 0.1, 0.68, bz, 0.07, 0.55, 0.07, frameC, 0, -0.3);
  bike.add(bx + 0.55, 0.7, bz, 0.07, 0.65, 0.07, chrome, 0, 0.1);
  bike.add(bx - 0.28, 0.95, bz, 0.32, 0.09, 0.16, 0x2a2420);
  bike.add(bx + 0.6, 1.0, bz, 0.08, 0.06, 0.52, chrome);
  root.add(bike.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.4 })));

  root.add(batch.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })));

  // Double red courtyard doors (hinged at x=2.8 and x=5.2)
  const doorTex = makeRedDoorTexture();
  const doorMat = new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.75 });
  const leftDoor = new THREE.Group();
  leftDoor.position.set(2.8, 0, -4.0);
  const leftLeaf = box(1.2, 2.7, 0.12, doorMat, 0.6, 1.38, 0, true, true);
  leftDoor.add(leftLeaf);
  const rightDoor = new THREE.Group();
  rightDoor.position.set(5.2, 0, -4.0);
  const rightLeaf = box(1.2, 2.7, 0.12, doorMat, -0.6, 1.38, 0, true, true);
  rightDoor.add(rightLeaf);
  root.add(leftDoor, rightDoor);

  // Blue hutong street-number plate beside gate
  const plateTex = makePlaqueTexture("向阳胡同", "14 号 · 地质收藏");
  const plate = box(0.72, 0.3, 0.03, new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.5 }), 2.5, 2.0, -3.72);
  // use wider aspect properly:
  plate.scale.set(1.4, 0.85, 1);
  root.add(plate);

  // Red paper lantern hanging beside gate
  const lanternBatch = new VoxelBatch();
  lanternBatch.add(6.0, 3.1, -3.75, 0.05, 0.5, 0.05, 0x1a1a1a); // wire
  lanternBatch.add(6.0, 2.95, -3.75, 0.46, 0.08, 0.46, 0x2a1d12); // top cap
  lanternBatch.add(6.0, 2.62, -3.75, 0.62, 0.56, 0.62, 0xb8281c); // lantern body (voxel octagon approx)
  lanternBatch.add(6.0, 2.62, -3.75, 0.7, 0.36, 0.7, 0xc62d20);
  lanternBatch.add(6.0, 2.3, -3.75, 0.44, 0.08, 0.44, 0x2a1d12); // bottom cap
  lanternBatch.add(6.0, 2.05, -3.75, 0.08, 0.42, 0.08, 0xd4a038); // gold tassel
  root.add(lanternBatch.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, emissive: 0x3a0d05, emissiveIntensity: 0.5 })));

  // Public news LED screen on south wall
  const newsScreen = createNewsScreen();
  const screenGroup = new THREE.Group();
  screenGroup.position.set(-2.8, 2.25, -3.84);
  screenGroup.rotation.y = 0; // face south (+Z) into the hutong street
  const housing = box(3.7, 2.2, 0.22, new THREE.MeshStandardMaterial({ color: 0x1c2028, roughness: 0.4, metalness: 0.6 }), 0, 0, -0.06);
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 1.75), new THREE.MeshBasicMaterial({ map: newsScreen.tex, color: new THREE.Color(1.4, 1.4, 1.4) }));
  panel.position.z = 0.06;
  screenGroup.add(housing, panel);
  root.add(screenGroup);

  // Lights
  const hemi = new THREE.HemisphereLight(0x8ea8d0, 0x3a3630, 1.25);
  root.add(hemi);
  const moonSky = new THREE.DirectionalLight(0xa2bce8, 1.6);
  moonSky.position.set(-14, 20, 8);
  moonSky.castShadow = true;
  moonSky.shadow.mapSize.set(1024, 1024);
  moonSky.shadow.camera.left = -18; moonSky.shadow.camera.right = 18;
  moonSky.shadow.camera.top = 14; moonSky.shadow.camera.bottom = -14;
  moonSky.shadow.camera.near = 1; moonSky.shadow.camera.far = 60;
  moonSky.shadow.bias = -0.001;
  root.add(moonSky);

  const screenLight = new THREE.PointLight(0x4aa4ff, 22, 15, 1.5);
  screenLight.position.set(-2.8, 2.1, -2.2);
  root.add(screenLight);

  const passageLight = new THREE.PointLight(0xffb35c, 7.5, 10, 1.5);
  passageLight.position.set(4.0, 2.4, -7.2);
  root.add(passageLight);

  const lanternLight = new THREE.PointLight(0xff6a2c, 9, 11, 1.6);
  lanternLight.position.set(6.0, 2.5, -3.0);
  root.add(lanternLight);

  return { root, leftDoor, rightDoor, newsScreen, screenLight, lanternLight };
}

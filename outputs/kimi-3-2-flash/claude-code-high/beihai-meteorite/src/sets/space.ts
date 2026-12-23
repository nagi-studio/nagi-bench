import * as THREE from "three";
import { box } from "./common";
import { buildVoxelGeometry, voxelSphere } from "@agentbench/voxel-kit";
import { glowTexture, labelTexture, ringGlowTexture } from "../textures";
import { VoxelParticles } from "../particles";
import { hash1 } from "../util";

export const EARTH_CENTER = new THREE.Vector3(-12600, -9800, -6800);
export const R_EARTH = 5800;
const C_DIR = EARTH_CENTER.clone().normalize();
const C_DIST = EARTH_CENTER.length();
const ALPHA = Math.asin(R_EARTH / C_DIST); // Earth angular radius from origin
const UP_PERP = new THREE.Vector3(0, 1, 0)
  .sub(C_DIR.clone().multiplyScalar(new THREE.Vector3(0, 1, 0).dot(C_DIR)))
  .normalize();

/** Direction from ZBH/origin to the sun at time t, sinking into Earth's limb. */
export function getSunDir(t: number, out = new THREE.Vector3()): THREE.Vector3 {
  // δ is angular offset of sun center above Earth's limb
  let deltaDeg: number;
  if (t < 189) deltaDeg = 8.5;
  else if (t < 226) deltaDeg = 8.5 - ((t - 189) / (226 - 189)) * 4.5; // slowly sinking to 4 deg
  else if (t < 241.5) {
    const k = (t - 226) / (241.5 - 226);
    deltaDeg = 4.0 - k * 3.2; // sun approaches Earth's edge by 241.5 (0.8 deg)
  } else if (t < 248) {
    const k = (t - 241.5) / (248 - 241.5);
    deltaDeg = 0.8 - k * 0.95; // crosses limb center ~244.5 (half-sunk ring)
  } else if (t < 259) {
    const k = (t - 248) / (259 - 248);
    deltaDeg = -0.15 - k * 3.0; // 2/3+ sunk by group photo visor transparency
  } else {
    deltaDeg = -3.15 - Math.min(2.5, (t - 259) * 0.04);
  }
  const ang = ALPHA + (deltaDeg * Math.PI) / 180;
  out.copy(C_DIR).multiplyScalar(Math.cos(ang)).addScaledVector(UP_PERP, Math.sin(ang)).normalize();
  return out;
}

export const HATCH_POS = new THREE.Vector3(60, 68, -985);
export const HATCH_ROT_Y = -0.85;
/** Direction toward Base No.1 deep in the dark void (away from sun & Yellow River). */
export const DIR_BASE1 = new THREE.Vector3(0.58, 0.36, -0.73).normalize();

export interface SpaceSet {
  root: THREE.Group;
  sunLight: THREE.DirectionalLight;
  hullSunSpot: THREE.SpotLight;
  earthGroup: THREE.Group;
  sunDisc: THREE.Mesh;
  sunCorona: THREE.Sprite;
  ringSprite: THREE.Sprite;
  ringRotor: THREE.Group;
  climberPods: THREE.Mesh[];
  shipyardGroup: THREE.Group;
  weldSprite: THREE.Sprite;
  hatchGroup: THREE.Group;
  hatchDoor: THREE.Group;
  hatchLampMat: THREE.MeshStandardMaterial;
  hatchGlowLight: THREE.PointLight;
  beacons: THREE.Mesh[];
  debris: THREE.InstancedMesh;
  fxGlow: import("../particles").VoxelParticles;
  fxSolid: import("../particles").VoxelParticles;
  base1Beacon: THREE.Sprite;
  fireflySprite: THREE.Sprite;
}

export function buildSpaceSet(scene: THREE.Scene): SpaceSet {
  const root = new THREE.Group();
  root.name = "space";
  scene.add(root);

  // ---- Starfield & Milky Way dust band ----
  const makeStars = (count: number, size: number, band: boolean, seedBase: number): THREE.Points => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const bandAxis = new THREE.Vector3(0.45, 0.72, 0.53).normalize();
    for (let i = 0; i < count; i++) {
      let v: THREE.Vector3;
      if (band) {
        // Concentrate near great circle perpendicular to bandAxis
        const a = hash1(i * 3 + seedBase) * Math.PI * 2;
        const spread = (hash1(i * 7 + seedBase) + hash1(i * 13 + seedBase) - 1) * 0.22;
        const t1 = new THREE.Vector3(1, 0, -bandAxis.x / bandAxis.z).normalize();
        const t2 = new THREE.Vector3().crossVectors(bandAxis, t1).normalize();
        v = t1.multiplyScalar(Math.cos(a)).addScaledVector(t2, Math.sin(a)).addScaledVector(bandAxis, spread).normalize();
      } else {
        const z = hash1(i * 5 + seedBase) * 2 - 1;
        const a = hash1(i * 11 + seedBase) * Math.PI * 2;
        const r = Math.sqrt(1 - z * z);
        v = new THREE.Vector3(r * Math.cos(a), z, r * Math.sin(a));
      }
      v.multiplyScalar(34000);
      pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z;
      const warm = hash1(i * 17 + seedBase);
      const b = band ? 0.16 + hash1(i * 23) * 0.25 : 0.35 + Math.pow(hash1(i * 23 + 1), 2) * 0.65;
      col[i * 3] = b * (warm > 0.75 ? 1.0 : 0.85);
      col[i * 3 + 1] = b * (warm > 0.75 ? 0.85 : 0.92);
      col[i * 3 + 2] = b * (warm > 0.75 ? 0.68 : 1.0);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const m = new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true, depthWrite: false, transparent: true, opacity: band ? 0.7 : 1 });
    const pts = new THREE.Points(g, m);
    pts.frustumCulled = false;
    root.add(pts);
    return pts;
  };
  makeStars(5200, 1.5, false, 11);
  makeStars(380, 2.8, false, 77);
  makeStars(9500, 1.3, true, 131);

  // ---- Voxel Earth & clouds ----
  const earthGroup = new THREE.Group();
  earthGroup.position.copy(EARTH_CENTER);
  root.add(earthGroup);

  const earthMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.08 });
  const voxSize = 100;
  const rVox = 57;
  const earthGeo = voxelSphere(rVox, (x, y, z, dist) => {
    if (dist < 0.9) return 0x163f70; // interior only emits boundary faces anyway
    const nx = x - (Math.ceil(rVox) * 2) / 2;
    void nx;
    // Compute normal coords relative to grid center
    const span = Math.ceil(rVox) * 2;
    const cx = x + 0.5 - span / 2;
    const cy = y + 0.5 - span / 2;
    const cz = z + 0.5 - span / 2;
    const lat = cy / rVox;
    const n =
      Math.sin(cx * 0.14 + cz * 0.08) * Math.cos(cy * 0.17 - cx * 0.05) +
      0.5 * Math.sin(cx * 0.31 - cz * 0.27 + 2.1) +
      0.25 * Math.cos(cy * 0.5 + cz * 0.4);
    if (Math.abs(lat) > 0.84) return 0xe9f2f8; // polar ice
    if (n > 0.28) {
      if (n > 1.15) return 0xd7e2ea; // snowy mountains
      if (n > 0.72) return hashTint(x, z, 0x6f8b48, 0x8e8b52);
      return hashTint(x, z, 0x3e7a49, 0x578d4f);
    }
    return hashTint(x, z, 0x174d92, 0x2262ad);
  }, { voxel: voxSize });
  const earthMesh = new THREE.Mesh(earthGeo, earthMat);
  earthGroup.add(earthMesh);

  // Sparse voxel cloud shell above surface
  const span = Math.ceil(rVox) * 2 + 6;
  const cloudGeo = buildVoxelGeometry({
    size: [span, span, span],
    at(x, y, z) {
      const c = span / 2;
      const dx = x + 0.5 - c;
      const dy = y + 0.5 - c;
      const dz = z + 0.5 - c;
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (d < rVox + 1.0 || d > rVox + 2.3) return null;
      const cl =
        Math.sin(dx * 0.23 + dz * 0.19) * Math.cos(dy * 0.27) +
        0.55 * Math.sin(dx * 0.51 - dz * 0.41 + dy * 0.3) +
        0.3 * Math.cos(dz * 0.7 + dx * 0.6);
      return cl > 0.78 ? (cl > 1.05 ? 0xffffff : 0xe8eff7) : null;
    },
  }, { voxel: voxSize });
  const cloudMesh = new THREE.Mesh(cloudGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }));
  earthGroup.add(cloudMesh);

  // ---- Lights ----
  const sunLight = new THREE.DirectionalLight(0xffd9b4, 4.2);
  sunLight.position.set(-8000, -500, -8000);
  root.add(sunLight, sunLight.target);
  const earthshine = new THREE.HemisphereLight(0x4b7ec2, 0x141b2e, 0.42);
  root.add(earthshine);
  const rimFill = new THREE.DirectionalLight(0x6a93d8, 0.32);
  rimFill.position.set(6000, 4000, 5000);
  root.add(rimFill);

  // ---- Sun disc, corona and sunset ring ----
  const sunDisc = new THREE.Mesh(
    voxelSphere(5, 0xfff1c4, { voxel: 105 }),
    new THREE.MeshBasicMaterial({ color: 0xffe8b0 }),
  );
  root.add(sunDisc);
  const sunCorona = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture("#ffd48a"),
    color: 0xffbe6e,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    opacity: 0.85,
  }));
  sunCorona.scale.setScalar(10600);
  root.add(sunCorona);
  const ringSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: ringGlowTexture(),
    color: 0xffd898,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    opacity: 0,
  }));
  root.add(ringSprite);

  // ---- Space elevator tether & Yellow River Station wheel ----
  const stationCenter = new THREE.Vector3(0, 120, -1250);
  const tetherMat = new THREE.MeshStandardMaterial({ color: 0x2b3440, roughness: 0.5, metalness: 0.6 });
  box(root, 9, 44000, 9, tetherMat, stationCenter.x, 120, stationCenter.z);
  // Guide lights along tether
  const tetherLights: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i++) {
    const m = box(root, 11, 2.5, 11, new THREE.MeshBasicMaterial({ color: 0x6ec8ff }), stationCenter.x, -6000 + i * 2200, stationCenter.z);
    tetherLights.push(m);
  }
  // Climber pods moving along the tether
  const climberPods: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const pod = box(root, 18, 34, 18, new THREE.MeshStandardMaterial({ color: 0xd8e2ec, roughness: 0.4, metalness: 0.5 }), stationCenter.x + (i % 2 ? 11 : -11), 0, stationCenter.z);
    climberPods.push(pod);
  }

  const stationGroup = new THREE.Group();
  stationGroup.position.copy(stationCenter);
  stationGroup.rotation.set(0.32, 0.2, -0.16);
  root.add(stationGroup);

  // Central hub
  const hubGeom = buildVoxelGeometry({
    size: [14, 7, 14],
    at(x, y, z) {
      const d = Math.hypot(x - 6.5, z - 6.5);
      return d <= 6.8 ? (y === 0 || y === 6 ? 0x7e8c9a : 0xbcc7d2) : null;
    },
  }, { voxel: 7 });
  const hub = new THREE.Mesh(hubGeom, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.4 }));
  stationGroup.add(hub);

  // Rotating wheel ring + spokes
  const ringRotor = new THREE.Group();
  stationGroup.add(ringRotor);
  const ringGeo = buildVoxelGeometry({
    size: [78, 6, 78],
    at(x, y, z) {
      const d = Math.hypot(x - 38.5, z - 38.5);
      if (d > 38 || d < 32.2) return null;
      if (y === 2 && d > 34.5 && d < 35.5) return 0x3f6f9c;
      if (Math.round(Math.atan2(z - 38.5, x - 38.5) * 9) % 3 === 0 && (y === 1 || y === 4)) return 0x9aa7b4;
      return (y === 0 || y === 5) ? 0xaebbc7 : 0xd2dbe3;
    },
  }, { voxel: 7.4 });
  const ringMesh = new THREE.Mesh(ringGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.52, metalness: 0.42 }));
  ringRotor.add(ringMesh);

  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    const spoke = box(ringRotor, 236, 12, 14, 0x9eabb8, Math.cos(a) * 118, 0, Math.sin(a) * 118);
    spoke.rotation.y = -a;
  }
  // Glowing windows on wheel outer rim (instanced emissive cubes)
  const winCount = 96;
  const winMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(5.5, 3.5, 3),
    new THREE.MeshBasicMaterial({ color: 0xffd992 }),
    winCount,
  );
  const dummy = new THREE.Object3D();
  for (let i = 0; i < winCount; i++) {
    const a = (i / winCount) * Math.PI * 2;
    const r = 38.3 * 7.4;
    dummy.position.set(Math.cos(a) * r, (i % 3 - 1) * 9, Math.sin(a) * r);
    dummy.rotation.set(0, -a + Math.PI / 2, 0);
    dummy.updateMatrix();
    winMesh.setMatrixAt(i, dummy.matrix);
  }
  ringRotor.add(winMesh);

  // ---- Detailed curved hull & sliding circular airlock ----
  const hatchGroup = new THREE.Group();
  hatchGroup.position.copy(HATCH_POS);
  hatchGroup.rotation.y = HATCH_ROT_Y;
  root.add(hatchGroup);

  const hullVox = 1.0;
  const holeR = 5.6; // metres radius of circular airlock opening
  const hullGeo = buildVoxelGeometry({
    size: [72, 48, 4],
    at(x, y, z) {
      const dx = x - 35.5;
      const dy = y - 23.5;
      if (Math.hypot(dx, dy) < holeR) return null;
      // Curved outer hull bulge (stepped convex shape)
      const seam = (x % 12 === 0 || y % 10 === 0);
      const band = (y === 5 || y === 42);
      if (band) return 0xb59a48; // yellow hazard band on hull
      return seam ? 0x9aa6b3 : (x + y) % 7 === 0 ? 0xbcc6d0 : 0xcbd4dd;
    },
  }, { voxel: hullVox });
  const hullWall = new THREE.Mesh(hullGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.45 }));
  hullWall.castShadow = true;
  hullWall.receiveShadow = true;
  hullGroupAddLocal(hatchGroup, hullWall);

  // Dark airlock tunnel behind the hole (5-sided box)
  const tunnelMat = new THREE.MeshStandardMaterial({ color: 0x2d3846, roughness: 0.7, metalness: 0.3 });
  const tw = 11.6;
  box(hatchGroup, tw, 0.3, 14, tunnelMat, 0, holeR + 0.15, -7);
  box(hatchGroup, tw, 0.3, 14, tunnelMat, 0, -holeR - 0.15, -7);
  box(hatchGroup, 0.3, tw, 14, tunnelMat, -holeR - 0.15, 0, -7);
  box(hatchGroup, 0.3, tw, 14, tunnelMat, holeR + 0.15, 0, -7);
  box(hatchGroup, tw, tw, 0.3, tunnelMat, 0, 0, -13.5);
  // Interior light strip inside airlock
  box(hatchGroup, 6, 0.15, 0.4, new THREE.MeshBasicMaterial({ color: 0xd8ecff }), 0, holeR - 0.2, -6);
  const hatchGlowLight = new THREE.PointLight(0xd0e8ff, 0, 24, 1.4);
  hatchGlowLight.position.set(0, 3, -5);
  hatchGroup.add(hatchGlowLight);

  // Circular voxel sliding hatch door (front of hull at local z = +2.0..+3.2)
  const hatchDoor = new THREE.Group();
  hatchDoor.position.set(0, 0, 2.75);
  hatchGroup.add(hatchDoor);
  const doorGeo = buildVoxelGeometry({
    size: [24, 24, 3],
    at(x, y, z) {
      const d = Math.hypot(x - 11.5, y - 11.5);
      if (d > 11.6) return null;
      if (d > 10.3) return 0xd8ab34; // hazard yellow rim
      if (d < 3.2) return 0x56636f;
      return z === 2 ? 0x8f9ca9 : 0x76838f;
    },
  }, { voxel: 0.85 });
  const doorMesh = new THREE.Mesh(doorGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.55 }));
  doorMesh.castShadow = true;
  doorMesh.receiveShadow = true;
  hatchDoor.add(doorMesh);
  // Hatch handle bar
  box(hatchDoor, 5.2, 0.8, 0.8, 0x3e4854, 0, 0, 1.5, { metalness: 0.6, roughness: 0.35 });
  box(hatchDoor, 0.8, 5.2, 0.8, 0x3e4854, 0, 0, 1.5, { metalness: 0.6, roughness: 0.35 });

  // Hatch frame rails above & below door
  box(hatchGroup, 46, 0.7, 1.2, 0x5d6b78, 7, 11.8, 2.5, { metalness: 0.6 });
  box(hatchGroup, 46, 0.7, 1.2, 0x5d6b78, 7, -11.8, 2.5, { metalness: 0.6 });

  // Indicator lamp box on right side of hatch
  box(hatchGroup, 1.8, 3.2, 1.4, 0x2e3742, 9.4, 4.6, 2.5);
  const hatchLampMat = new THREE.MeshStandardMaterial({ color: 0xff3b2e, emissive: 0xff2a1e, emissiveIntensity: 2.6, roughness: 0.3 });
  box(hatchGroup, 1.2, 1.5, 0.6, hatchLampMat, 9.4, 5.0, 3.4);
  // Small status label & big station nameplate
  box(hatchGroup, 16, 2.4, 0.2, new THREE.MeshBasicMaterial({ map: labelTexture(["黄河空间站 · A-04 气闸舱"], { bg: "#1b2836", fg: "#d8ecf8", border: "#4f89ad", fontPx: 28, w: 512, h: 80 }) }), -8, 15.6, 2.15);

  // Floodlights flanking hatch (visible fixtures + point light)
  box(hatchGroup, 2.0, 1.0, 1.2, new THREE.MeshBasicMaterial({ color: 0xeaf6ff }), -12, 12.2, 3.0);
  box(hatchGroup, 2.0, 1.0, 1.2, new THREE.MeshBasicMaterial({ color: 0xeaf6ff }), 12, 12.2, 3.0);
  const hatchFlood = new THREE.PointLight(0xdcefff, 240, 90, 1.7);
  hatchFlood.position.set(0, 13, 12);
  hatchGroup.add(hatchFlood);

  // Dedicated oblique sunlight spotlight so delegates cast crisp shadows on hull
  const hullSunSpot = new THREE.SpotLight(0xffb06a, 2.4, 0, 0.36, 0.45, 0);
  hullSunSpot.position.set(-55, 26, 62); // local position in hatchGroup space (sun side)
  hullSunSpot.target.position.set(2, -4, 6);
  hullSunSpot.castShadow = true;
  hullSunSpot.shadow.mapSize.set(2048, 2048);
  hullSunSpot.shadow.camera.near = 10;
  hullSunSpot.shadow.camera.far = 180;
  hullSunSpot.shadow.bias = -0.0004;
  hatchGroup.add(hullSunSpot, hullSunSpot.target);

  // ---- Skeletal shipyard: "像一架巨兽的骨骼" ----
  const shipyardGroup = new THREE.Group();
  shipyardGroup.position.set(-820, 290, -2250);
  shipyardGroup.rotation.set(0.12, 0.45, -0.08);
  root.add(shipyardGroup);
  const syGeo = buildVoxelGeometry({
    size: [110, 64, 52],
    at(x, y, z) {
      const cy = 30.5;
      const cz = 25.5;
      const dy = y - cy;
      const dz = z - cz;
      const isKeel = Math.abs(dy + 20) <= 1.6 && Math.abs(dz) <= 2.0;
      const isStringer = (Math.abs(dy - 18) <= 1.1 && Math.abs(Math.abs(dz) - 14) <= 1.2);
      // Thick curving ribs spaced along spine (leviathan skeleton)
      const ribStation = (x % 10 === 0 && x >= 5 && x <= 105);
      if (ribStation) {
        const ell = (dy * dy) / (27 * 27) + (dz * dz) / (21 * 21);
        if (ell <= 1.1 && ell >= 0.78) {
          if (dy < -23) return null; // open rib arches curving around keel
          return (x % 20 === 0) ? 0xc4b184 : 0x95a2ae;
        }
      }
      if (isKeel || isStringer) return 0xaeb9c4;
      if (Math.abs(x - 55) < 3 && Math.abs(dy + 12) < 2.2 && Math.abs(dz) < 14) return 0x6e7b88;
      return null;
    },
  }, { voxel: 12 });
  const syMesh = new THREE.Mesh(syGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.45 }));
  shipyardGroup.add(syMesh);

  const weldSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture("#9fe8ff"),
    color: 0x7cd8ff,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    opacity: 0.9,
  }));
  weldSprite.scale.setScalar(95);
  weldSprite.position.set(120, 120, 80);
  shipyardGroup.add(weldSprite);

  // ---- Nomad tent smaller stations scattered around elevator ----
  const stationsPos: Array<[number, number, number, number]> = [
    [520, 190, -1620, 0.5], [890, -60, -1980, -0.3], [-1240, -40, -1720, 0.9],
    [360, -250, -1840, 0.2], [1420, 260, -2650, 1.1], [-180, 420, -2080, -0.6],
  ];
  const solarMat = new THREE.MeshStandardMaterial({ color: 0x1c3f7d, roughness: 0.35, metalness: 0.45 });
  for (const [x, y, z, ry] of stationsPos) {
    const st = new THREE.Group();
    st.position.set(x, y, z);
    st.rotation.y = ry;
    box(st, 42, 24, 24, 0xc2ccd6, 0, 0, 0);
    box(st, 24, 22, 42, 0xaebac6, 8, 0, 0);
    box(st, 10, 10, 10, 0x6d7a88, -24, 0, 0);
    for (const sx of [-1, 1]) {
      box(st, 58, 1.2, 30, solarMat, sx * 52, 0, 0);
      box(st, 30, 2.0, 2, 0x8c98a4, sx * 34, 0, 0);
    }
    root.add(st);
  }

  // ---- Base No.1 (一号基地): small modular base + beacon in direction DIR_BASE1 ----
  const base1Group = new THREE.Group();
  base1Group.position.copy(DIR_BASE1).multiplyScalar(2600);
  base1Group.lookAt(0, 0, 0);
  root.add(base1Group);
  box(base1Group, 55, 22, 22, 0xaebbc8, 0, 0, 0);
  box(base1Group, 22, 52, 22, 0xc4cfd9, 0, 0, 0);
  box(base1Group, 22, 22, 50, 0x9eabb8, 0, 0, 0);
  box(base1Group, 72, 1.5, 20, solarMat, 0, 0, 0);
  const base1Beacon = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture("#bfe6ff"),
    color: 0x8fd4ff,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    opacity: 0.9,
  }));
  base1Beacon.scale.setScalar(46);
  base1Group.add(base1Beacon);

  // ---- Beacons on Yellow River wheel ----
  const beacons: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.BoxGeometry(9, 9, 9), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xff4433 : 0x44ff88 }));
    b.position.set(Math.cos(a) * 290, 120 + 120 * Math.sin(a * 0.5), -1250 + Math.sin(a) * 280);
    root.add(b);
    beacons.push(b);
  }

  // ---- Floating construction debris & body-sized junk ----
  const debrisCount = 210;
  const debris = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0x8b97a4, roughness: 0.65, metalness: 0.35 }),
    debrisCount,
  );
  debris.frustumCulled = false;
  root.add(debris);

  const { fxGlow, fxSolid } = makeSpaceParticlesInit(root);

  const fireflySprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture("#ffbe5a"),
    color: 0xffb84d,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    opacity: 0,
  }));
  fireflySprite.scale.setScalar(8);
  root.add(fireflySprite);

  return {
    root,
    sunLight,
    hullSunSpot,
    earthGroup,
    sunDisc,
    sunCorona,
    ringSprite,
    ringRotor,
    climberPods,
    shipyardGroup,
    weldSprite,
    hatchGroup,
    hatchDoor,
    hatchLampMat,
    hatchGlowLight,
    beacons,
    debris,
    fxGlow,
    fxSolid,
    base1Beacon,
    fireflySprite,
  };
}

function hullGroupAddLocal(g: THREE.Group, m: THREE.Mesh): void {
  g.add(m);
}

function makeSpaceParticlesInit(root: THREE.Group) {
  const fxGlow = new VoxelParticles(root, 2600, { additive: true, opacity: 1 });
  const fxSolid = new VoxelParticles(root, 900, { additive: false, opacity: 0.95 });
  return { fxGlow, fxSolid };
}

function hashTint(x: number, z: number, a: number, b: number): number {
  return hash1(x * 17 + z * 31) > 0.5 ? a : b;
}

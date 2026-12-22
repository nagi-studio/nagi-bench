import * as THREE from "three";
import { buildVoxelGeometry, voxelSphere, voxelMaterial, lerpPose, applyPose } from "@agentbench/voxel-kit";
import {
  boxMesh,
  voxelMat,
  voxelDiscGeometry,
  voxelRingGeometry,
  makeGlowTexture,
  makeLabelTexture,
  makeLabelTexture as labelTex,
  noise3,
  fbm3,
  mulberry32,
} from "../materials";
import { makeGloveProp, makeScope } from "../props";
import { T } from "../timeline";
import { clamp01, smoothstep } from "@agentbench/cinematic-player";
import type { V3 } from "../performance";
import { makePose, P } from "../performance";
import { dressFigure, type Cast } from "../characters";
import type { LightRig } from "../lighting";

void labelTex;

export const HATCH_POS = new THREE.Vector3(0, 0, 18.55);
export const HATCH_DOOR_Z = 18.55;
export const GROUP_CENTER = new THREE.Vector3(0, 2, 92);
export const ZHANG_ANCHOR = new THREE.Vector3(34, -7, 365);
export const BASE1_POS = new THREE.Vector3(1750, 560, -3700);
export const EARTH_CENTER = new THREE.Vector3(-520, -1750, -1450);
export const EARTH_R = 1183;
export const R_TANGENT = 1368; // tangent clears cloud shell & atmosphere voxel blocks

const HIT_ASTRO = [10, 12, 11, 13, 14];
const PHOTOGRAPHER_IDX = 29;

function smoothCurve(t: number, keys: Array<[number, number]>): number {
  if (t <= keys[0]![0]) return keys[0]![1];
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1]!, b = keys[i]!;
    if (t <= b[0]) {
      const u = smoothstep((t - a[0]) / Math.max(0.0001, b[0] - a[0]));
      return a[1] + (b[1] - a[1]) * u;
    }
  }
  return keys[keys.length - 1]![1];
}

export function sunAngleAt(t: number): number {
  const v38e = T.v["v38"]!.e;
  return smoothCurve(t, [
    [0, 0.055],
    [T.spaceSolitudeStart, 0.045],
    [T.spaceFatherStart, 0.032],
    [v38e, 0.014],
    [T.spaceRingStart, 0.004],
    [T.spaceRingStart + 2.1, 0],
    [T.spaceHatchGreen + 0.5, -0.008],
    [T.spaceFormStart, -0.011],
    [T.spaceScopeStart, -0.01],
    [T.spaceGloveStart + 3.2, -0.006],
    [T.spaceBurst1Start, -0.016],
    [T.spaceImpactStart, -0.028],
    [T.filmDuration, -0.034],
  ]);
}

const _u = new THREE.Vector3();
const _p = new THREE.Vector3();
const UP_REF = new THREE.Vector3(0.42, 0.86, 0.28).normalize();

export function sunDirectionFromEye(angle: number, out = new THREE.Vector3()): THREE.Vector3 {
  _u.subVectors(EARTH_CENTER, ZHANG_ANCHOR).normalize();
  _p.copy(UP_REF).addScaledVector(_u, -UP_REF.dot(_u)).normalize();
  const alpha = Math.asin(Math.min(0.98, R_TANGENT / EARTH_CENTER.distanceTo(ZHANG_ANCHOR)));
  const a = alpha + angle;
  return out.copy(_u).multiplyScalar(Math.cos(a)).addScaledVector(_p, Math.sin(a)).normalize();
}

export const LIMB_POINT = (() => {
  const u = EARTH_CENTER.clone().sub(ZHANG_ANCHOR).normalize();
  const d = EARTH_CENTER.distanceTo(ZHANG_ANCHOR);
  const p = UP_REF.clone().addScaledVector(u, -UP_REF.dot(u)).normalize();
  const alpha = Math.asin(Math.min(0.98, R_TANGENT / d));
  const dir = u.clone().multiplyScalar(Math.cos(alpha)).addScaledVector(p, Math.sin(alpha)).normalize();
  const tParam = EARTH_CENTER.clone().sub(ZHANG_ANCHOR).dot(dir);
  return ZHANG_ANCHOR.clone().addScaledVector(dir, tParam);
})();

export function distForWidth(widthMeters: number, fovDeg: number, aspect: number): number {
  const hMeters = widthMeters / aspect;
  return hMeters / (2 * Math.tan((fovDeg * Math.PI) / 360));
}

interface SlotInfo {
  x: number;
  y: number;
  z: number;
  row: number;
  col: number;
}

function buildSlots(): SlotInfo[] {
  const slots: SlotInfo[] = Array.from({ length: 30 }, () => ({ x: 0, y: 0, z: 0, row: 0, col: 0 }));
  const front = [0, 1, 13, 10, 11, 12, 14, 7, 8];
  front.forEach((idx, col) => {
    slots[idx] = { x: (col - 4) * 2.3, y: 0, z: 0, row: 0, col };
  });
  const mid = [2, 3, 4, 5, 6, 9, 15, 16];
  mid.forEach((idx, col) => {
    slots[idx] = { x: (col - 3.5) * 2.4, y: 1.3, z: -3.4, row: 1, col };
  });
  const b1 = [17, 18, 19, 20, 21, 22, 23];
  b1.forEach((idx, col) => {
    slots[idx] = { x: (col - 3) * 2.5, y: 2.6, z: -6.8, row: 2, col };
  });
  const b2 = [24, 25, 26, 27, 28];
  b2.forEach((idx, col) => {
    slots[idx] = { x: (col - 2) * 2.6, y: 3.9, z: -10.2, row: 3, col };
  });
  return slots;
}

export interface SpaceSet {
  group: THREE.Group;
  sunDir: THREE.Vector3;
  floatScope: THREE.Group;
  floatGlove: THREE.Group;
  muzzleWorld: THREE.Vector3;
  firefly: THREE.Sprite;
  limPoints: { tangent: THREE.Vector3 };
  bulletPosition(k: number, t: number, out?: THREE.Vector3): THREE.Vector3;
  update(t: number, l: LightRig, castActive?: boolean): void;
  lights(l: LightRig, t: number): void;
}

function buildVoxelRingHazard(): THREE.BufferGeometry {
  return buildVoxelGeometry(
    {
      size: [17, 17, 1],
      at(x, y, z) {
        const dx = x - 8, dy = y - 8;
        const r2 = dx * dx + dy * dy;
        if (r2 > 8.5 * 8.5 || r2 < 5.8 * 5.8) return null;
        void z;
        const sector = Math.floor((Math.atan2(dy, dx) + Math.PI) / (Math.PI / 8));
        return sector % 2 === 0 ? 0x9c7d32 : 0x262c35;
      },
    },
    { voxel: 1 },
  );
}

export function createSpaceSet(cast: Cast): SpaceSet {
  const group = new THREE.Group();
  const dummy = new THREE.Object3D();

  // ---------- STARS (square points = voxel pixels) ----------
  {
    const starCount = 3600;
    const pos = new Float32Array(starCount * 3);
    const col = new Float32Array(starCount * 3);
    const rng = mulberry32(2029);
    const c = new THREE.Color();
    for (let i = 0; i < starCount; i++) {
      const u = rng() * 2 - 1;
      const th = rng() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      const R = 17000;
      pos[i * 3] = Math.cos(th) * r * R;
      pos[i * 3 + 1] = u * R;
      pos[i * 3 + 2] = Math.sin(th) * r * R;
      const b = 0.25 + Math.pow(rng(), 2.5) * 0.75;
      c.setRGB(b * (rng() > 0.85 ? 1 : 0.88), b * 0.93, b);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    sg.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({
      size: 2.2, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false, fog: false,
    }));
    group.add(stars);
  }

  // ---------- VOXEL EARTH, CLOUDS, ATMOSPHERE ----------
  const earthGroup = new THREE.Group();
  earthGroup.position.copy(EARTH_CENTER);
  const earthGeo = voxelSphere(36, (x, y, z) => {
    const dx = (x - 36) / 36, dy = (y - 36) / 36, dz = (z - 36) / 36;
    const lat = Math.asin(Math.max(-1, Math.min(1, dy)));
    if (Math.abs(lat) > 1.28 + (noise3(x * 0.2, y * 0.2, z * 0.2) - 0.5) * 0.12) return 0xeaf4ff;
    const n = fbm3(x * 0.11, y * 0.11, z * 0.11, 3);
    const n2 = noise3(x * 0.42, y * 0.42, z * 0.42);
    if (n < 0.51) return n < 0.44 ? 0x14529c : 0x2472c2;
    if (n > 0.63 && lat < 0.6 && lat > -0.3) return n2 > 0.55 ? 0xc8a262 : 0xb08d4c;
    return n2 > 0.6 ? 0x55944c : 0x3f7f40;
  }, { voxel: 32.9 });
  const earthMesh = new THREE.Mesh(earthGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.04 }));
  earthGroup.add(earthMesh);

  const cloudGeo = voxelSphere(38, (x, y, z) => {
    const n = fbm3(x * 0.14 + 13.1, y * 0.16 - 4.2, z * 0.14 + 7.7, 3);
    if (n < 0.61) return null;
    return n > 0.69 ? 0xffffff : 0xe8f0fa;
  }, { voxel: 32.9 });
  const cloudMesh = new THREE.Mesh(cloudGeo, new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 1, transparent: true, opacity: 0.94,
  }));
  earthGroup.add(cloudMesh);

  const atmosUniforms = {
    uColor: { value: new THREE.Color(0x2a8cff) },
    uStrength: { value: 0.75 },
    uCenter: { value: EARTH_CENTER.clone() },
  };
  const atmosMat = new THREE.ShaderMaterial({
    uniforms: atmosUniforms,
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform vec3 uColor;
      uniform float uStrength;
      uniform vec3 uCenter;
      varying vec3 vWorld;
      void main() {
        vec3 n = normalize(vWorld - uCenter);
        vec3 v = normalize(cameraPosition - vWorld);
        float d = abs(dot(n, v));
        float rim = pow(1.0 - d, 4.6);
        gl_FragColor = vec4(uColor, rim * uStrength);
        #include <logdepthbuf_fragment>
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });
  const atmosMesh = new THREE.Mesh(voxelSphere(40, 0xffffff, { voxel: 32.9 }), atmosMat);
  earthGroup.add(atmosMesh);
  group.add(earthGroup);

  // ---------- SUN ----------
  const sunGroup = new THREE.Group();
  const sunDiscCells = 9;
  const sunDiscSpan = sunDiscCells * 2 + 1;
  const sunDiscGeo = buildVoxelGeometry(
    {
      size: [sunDiscSpan, sunDiscSpan, 1],
      at(x, y) {
        const dx = x - sunDiscCells, dy = y - sunDiscCells;
        return dx * dx + dy * dy <= sunDiscCells * sunDiscCells + 0.4 ? 0xffffff : null;
      },
    },
    { voxel: 8.5 },
  );
  const sunDiscMat = new THREE.MeshBasicMaterial({ vertexColors: false, color: 0xfff3d2, toneMapped: false });
  void sunDiscMat.vertexColors;
  const sunDisc = new THREE.Mesh(sunDiscGeo, sunDiscMat);
  group.add(sunGroup);
  sunGroup.add(sunDisc);

  const glowTexWarm = makeGlowTexture("#fff6d8", "#ffb44c");
  const glowTexFire = makeGlowTexture("#ffdca0", "#ff4d1c");
  const coronaSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexWarm, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: 0xffffff, toneMapped: false,
  }));
  coronaSprite.scale.set(680, 680, 1);
  sunGroup.add(coronaSprite);
  const haloSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexFire, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55, toneMapped: false,
  }));
  haloSprite.scale.set(1250, 1250, 1);
  sunGroup.add(haloSprite);
  const streakSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexWarm, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.7, toneMapped: false,
  }));
  streakSprite.scale.set(1700, 120, 1);
  sunGroup.add(streakSprite);

  // ---------- YELLOW RIVER WHEEL STATION ----------
  const station = new THREE.Group();
  station.position.set(0, 0, 0);
  const R_OUT = 56, R_IN = 40;
  const ringSpan = R_OUT * 2 + 2;
  const ringGeo = buildVoxelGeometry(
    {
      size: [ringSpan, ringSpan, 16],
      at(x, y, z) {
        const dx = x - ringSpan / 2, dy = y - ringSpan / 2;
        const r = Math.sqrt(dx * dx + dy * dy);
        if (r > R_OUT || r < R_IN) return null;
        if (z === 0 || z === 15) {
          if (r > R_OUT - 1.6 || r < R_IN + 1.6) return 0x8e9aa8;
          if (Math.abs(r - 48) < 1.2) return 0x8a9aab; // deck stripe on ring face
          return 0xeef2f7;
        }
        if (y % 5 === 0 || x % 7 === 0) return 0xbac4d0;
        return 0xe4eaf1;
      },
    },
    { voxel: 1 },
  );
  const ringMeshObj = new THREE.Mesh(ringGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.52, metalness: 0.12 }));
  station.add(ringMeshObj);

  // spokes & hub
  const hullWhite = voxelMat(0xe8edf3, { roughness: 0.5, metalness: 0.12 });
  const hullGrey = voxelMat(0x9aa6b4, { roughness: 0.52, metalness: 0.2 });
  for (let s = 0; s < 6; s++) {
    const a = (s / 6) * Math.PI * 2 + Math.PI / 6;
    const spoke = boxMesh(3.6, R_IN - 10, 4.2, hullGrey, Math.cos(a) * 25, Math.sin(a) * 25, 0);
    spoke.rotation.z = a - Math.PI / 2;
    station.add(spoke);
  }
  const hubDisc = new THREE.Mesh(
    voxelDiscGeometry(11, 22, (x, y) => (y % 5 === 0 ? 0x8e9aa8 : 0xe6ecf2), 1),
    voxelMaterial({ roughness: 0.48, metalness: 0.12 }),
  );
  hubDisc.rotation.x = Math.PI / 2;
  station.add(hubDisc);

  // glowing windows around ring & hub
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffe0a8, toneMapped: false });
  const winCount = 96;
  const winIM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.55, 0.3), winMat, winCount);
  for (let i = 0; i < winCount; i++) {
    const a = (i / winCount) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 48, Math.sin(a) * 48, 8.05);
    dummy.rotation.set(0, 0, a + Math.PI / 2);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    winIM.setMatrixAt(i, dummy.matrix);
  }
  winIM.instanceMatrix.needsUpdate = true;
  station.add(winIM);

  // solar panel wings on hub outriggers
  const solarMat = new THREE.MeshStandardMaterial({ color: 0x1b4178, emissive: 0x0a1d3c, emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.5 });
  for (const side of [-1, 1]) {
    station.add(boxMesh(36, 1.4, 1.4, hullGrey, side * 28, 0, -10));
    for (let p = 0; p < 3; p++) {
      const px = side * (40 + p * 24);
      station.add(boxMesh(21, 9, 0.35, solarMat, px, 0, -10));
      // grid strips
      for (let gx = -2; gx <= 2; gx++) station.add(boxMesh(0.25, 9.1, 0.4, hullGrey, px + gx * 4, 0, -10));
    }
  }
  // radiator panels & antennas
  station.add(boxMesh(1.2, 18, 0.4, voxelMat(0xd8dee8), 0, 62, -4));
  station.add(boxMesh(0.5, 16, 0.5, hullGrey, -12, 10, 8));
  station.add(boxMesh(3.2, 3.2, 0.5, hullWhite, -12, 17, 8));

  // Chinese flag + name plaque on ring front at radius 48
  const flagPlaque = labelTex("★ 黄河空间站", "#f4f6f9", "#b52520", 512, 96);
  const pa = -0.72;
  const plaqueMesh = boxMesh(15, 2.6, 0.25, new THREE.MeshStandardMaterial({ map: flagPlaque, roughness: 0.6 }), Math.cos(pa) * 48, Math.sin(pa) * 48, 8.12);
  plaqueMesh.rotation.z = pa + Math.PI / 2;
  station.add(plaqueMesh);

  // protruding airlock tunnel collar on hub front (z 11 -> 18): real hollow doorway with lit interior
  const collarMat = new THREE.MeshStandardMaterial({ color: 0xdde4ec, roughness: 0.5, metalness: 0.15 });
  const collarOuter = new THREE.Mesh(voxelRingGeometry(8, 6, 7, 0xdde4ec, 1), collarMat);
  collarOuter.rotation.x = Math.PI / 2;
  collarOuter.position.set(0, 0, 14.5);
  station.add(collarOuter);

  // inner tunnel ribs & warm lit interior back wall at z = 11.5
  for (const rz of [12.2, 14.5, 16.8]) {
    const rib = new THREE.Mesh(voxelRingGeometry(7, 6, 1, 0x7f8b99, 1), voxelMaterial());
    rib.rotation.x = Math.PI / 2;
    rib.position.set(0, 0, rz);
    station.add(rib);
  }
  const backWall = new THREE.Mesh(voxelDiscGeometry(6, 1, 0xffffff, 1), voxelMat(0x4a3627, { roughness: 0.92 }));
  backWall.rotation.x = Math.PI / 2;
  backWall.position.set(0, 0, 11.4);
  station.add(backWall);
  // dark inner doorway panel on back wall for depth reading
  station.add(boxMesh(7.2, 7.2, 0.2, voxelMat(0x2e2118, { roughness: 0.9 }), 0, 0, 11.65, false));
  station.add(boxMesh(4.6, 5.2, 0.2, voxelMat(0x19120d, { roughness: 0.9 }), 0, -0.2, 11.85, false));

  // hazard striped collar front rim (yellow/dark voxel blocks)
  const hazRing = new THREE.Mesh(
    buildVoxelRingHazard(),
    voxelMaterial({ roughness: 0.55, metalness: 0.1 }),
  );
  hazRing.rotation.x = 0;
  hazRing.position.set(0, 0, 18.15);
  station.add(hazRing);

  // sliding circular outer hatch door at HATCH_DOOR_Z
  const hatchDoor = new THREE.Group();
  const hatchDoorMesh = new THREE.Mesh(
    voxelDiscGeometry(6, 1, (x, y) => ((x + y) % 4 === 0 ? 0xb5c0cd : 0xd5dde7), 1),
    voxelMaterial({ metalness: 0.25, roughness: 0.45 }),
  );
  hatchDoorMesh.rotation.x = Math.PI / 2;
  hatchDoor.add(hatchDoorMesh);
  hatchDoor.add(boxMesh(7, 1.3, 0.4, hullGrey, 0, 0, 0.85));
  hatchDoor.position.set(0, 0, HATCH_DOOR_Z);
  station.add(hatchDoor);

  // beacon mounted on collar outer shoulder
  const beaconMat = new THREE.MeshStandardMaterial({ color: 0xff2c22, emissive: 0xff2218, emissiveIntensity: 1.8, roughness: 0.4 });
  station.add(boxMesh(0.6, 0.6, 2.2, hullGrey, 8.2, 5.2, 16.8));
  const beaconCube = boxMesh(1.0, 1.0, 1.0, beaconMat, 8.4, 5.2, 18.1);
  station.add(beaconCube);
  const beaconGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture("#ffffff", "#ff3828"), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false,
  }));
  beaconGlow.position.set(8.4, 5.2, 18.6);
  beaconGlow.scale.set(3.0, 3.0, 1);
  station.add(beaconGlow);

  group.add(station);

  // ---------- SPACE ELEVATOR TETHER & CLIMBERS ----------
  const tetherTop = new THREE.Vector3(0, -8, -8);
  const tetherBot = new THREE.Vector3(-280, -860, -760);
  const tetherDir = new THREE.Vector3().subVectors(tetherBot, tetherTop);
  const tetherLen = tetherDir.length();
  const tetherMesh = boxMesh(1.5, tetherLen, 3.2, new THREE.MeshStandardMaterial({ color: 0xa8b8cc, metalness: 0.3, roughness: 0.45, emissive: 0x223044, emissiveIntensity: 0.5 }), 0, 0, 0, false);
  tetherMesh.position.copy(tetherTop).addScaledVector(tetherDir, 0.5);
  tetherMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tetherDir.clone().normalize().negate());
  group.add(tetherMesh);
  const climberMat = new THREE.MeshBasicMaterial({ color: 0xffd78a, toneMapped: false });
  const climbers = Array.from({ length: 7 }, () => {
    const m = boxMesh(5, 9, 5, climberMat, 0, 0, 0, false);
    group.add(m);
    return m;
  });

  // ---------- SKELETAL SPACE SHIPYARD ("beast bones") ----------
  const shipyard = new THREE.Group();
  shipyard.position.set(-380, 145, -560);
  shipyard.rotation.set(0.12, -0.32, 0.18);
  {
    const beamTransforms: THREE.Matrix4[] = [];
    const pushBeam = (x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, thick: number): void => {
      const a = new THREE.Vector3(x1, y1, z1), b = new THREE.Vector3(x2, y2, z2);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const len = a.distanceTo(b);
      dummy.position.copy(mid);
      dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      dummy.scale.set(thick, len, thick);
      dummy.updateMatrix();
      beamTransforms.push(dummy.matrix.clone());
    };
    const ribs = 17;
    const L = 760;
    for (let r = 0; r < ribs; r++) {
      const z = -L / 2 + (r / (ribs - 1)) * L;
      const w = 95 + Math.sin((r / ribs) * Math.PI) * 40;
      const h = 110 + Math.sin((r / ribs) * Math.PI) * 35;
      // octagonal rib ring made of 8 straight chords (open skeleton!)
      const pts: Array<[number, number]> = [];
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        pts.push([Math.cos(a) * w, Math.sin(a) * h]);
      }
      for (let k = 0; k < 8; k++) {
        const p1 = pts[k]!, p2 = pts[(k + 1) % 8]!;
        pushBeam(p1[0], p1[1], z, p2[0], p2[1], z, 5.4);
      }
      // keel spine struts to next rib
      if (r < ribs - 1) {
        const zNext = -L / 2 + ((r + 1) / (ribs - 1)) * L;
        for (const [px, py] of [[0, -h], [0, h], [-w, 0], [w, 0], [-w * 0.7, -h * 0.7], [w * 0.7, h * 0.7]]) {
          pushBeam(px, py, z, px, py, zNext, 4.2);
        }
        if (r % 2 === 0) pushBeam(-w, 0, z, w, 0, zNext, 2.2);
      }
      // partial hull plates on only 2 ribs (nascent construction)
      if (r === 4 || r === 5) {
        const plate = boxMesh(w * 1.2, 2.5, 34, hullGrey, 0, h * 0.78, z);
        shipyard.add(plate);
      }
    }
    const beamIM = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), voxelMat(0xaab5c3, { metalness: 0.22, roughness: 0.5 }), beamTransforms.length);
    beamTransforms.forEach((m, i) => beamIM.setMatrixAt(i, m));
    beamIM.instanceMatrix.needsUpdate = true;
    shipyard.add(beamIM);
  }
  // welding flashes inside shipyard
  const weldTex = makeGlowTexture("#ffffff", "#7fd8ff");
  const weldSprites = Array.from({ length: 10 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: weldTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }));
    sp.position.set(((i * 53) % 140) - 70, ((i * 31) % 120) - 60, ((i * 97) % 680) - 340);
    sp.scale.set(18, 18, 1);
    shipyard.add(sp);
    return sp;
  });
  group.add(shipyard);

  // ---------- SMALLER FACILITIES ("nomad tents") & DEBRIS & BASE 1 ----------
  const modulePositions: V3[] = [
    [-170, -40, 40], [190, 70, -60], [-110, 150, -120], [250, -80, 80],
    [-260, 40, 180], [140, 210, 40], [-60, -110, -140], [320, 30, -220],
  ];
  for (const [x, y, z] of modulePositions) {
    const m = new THREE.Group();
    m.position.set(x, y, z);
    m.add(boxMesh(14, 8, 26, hullWhite, 0, 0, 0));
    m.add(boxMesh(6, 6, 12, hullGrey, 9, 0, 0));
    m.add(boxMesh(18, 3, 0.4, solarMat, 0, 7, 0));
    const l = boxMesh(1.2, 1.2, 1.2, winMat, 0, 4.4, 13, false);
    m.add(l);
    group.add(m);
  }

  // Base 1 distant module cluster + beacon pinpoint (80 km away)
  const base1 = new THREE.Group();
  base1.position.copy(BASE1_POS);
  base1.add(boxMesh(24, 18, 60, hullWhite, 0, 0, 0));
  base1.add(boxMesh(60, 12, 12, hullGrey, 0, 14, 0));
  group.add(base1);
  const base1Glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture("#ffffff", "#7fc4ff"), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false,
  }));
  base1Glow.position.copy(BASE1_POS);
  base1Glow.scale.set(90, 90, 1);
  group.add(base1Glow);

  // Debris field (instanced blocks & foil blankets tumbling deterministically)
  const debrisCount = 80;
  const debrisIM = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0x8e99a8, metalness: 0.7, roughness: 0.35 }),
    debrisCount,
  );
  debrisIM.frustumCulled = false;
  group.add(debrisIM);
  const foilIM = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0xc49a3c, metalness: 0.85, roughness: 0.28 }),
    28,
  );
  foilIM.frustumCulled = false;
  group.add(foilIM);
  const rngD = mulberry32(717);
  const debrisSeeds = Array.from({ length: debrisCount }, (_, i) => ({
    x: ZHANG_ANCHOR.x + (rngD() - 0.5) * 220,
    y: ZHANG_ANCHOR.y + (rngD() - 0.5) * 150,
    z: ZHANG_ANCHOR.z - 30 - rngD() * 210,
    s: 0.6 + rngD() * 2.8,
    sy: 0.2 + rngD() * 0.8,
    vx: (rngD() - 0.5) * 0.6,
    phase: rngD() * 10,
  }));
  const foilSeeds = Array.from({ length: 28 }, () => ({
    x: ZHANG_ANCHOR.x + (rngD() - 0.5) * 180,
    y: ZHANG_ANCHOR.y + (rngD() - 0.5) * 130,
    z: ZHANG_ANCHOR.z - 20 - rngD() * 190,
    s: 1 + rngD() * 2.2,
    phase: rngD() * 9,
  }));

  // ---------- COMMUTERS ("space bicycles") ----------
  const commPaths = cast.commuters.map((_, i) => ({
    a: new THREE.Vector3(-320 + i * 90, -60 + (i % 3) * 65, -60 + i * 30),
    b: new THREE.Vector3(-40 + i * 40, 40 - (i % 2) * 80, -120 + i * 50),
    period: 26 + i * 5,
  }));
  const commJets = cast.commuters.map((f) => {
    const j = boxMesh(1.4, 1.4, 12, new THREE.MeshBasicMaterial({ color: 0xdff4ff, transparent: true, opacity: 0.7, toneMapped: false }), 0, 3, -9, false);
    f.joints.hips.add(j);
    return j;
  });

  // ---------- 30 GROUP FIGURES: JETS, GAS ORIGINS, FORMATION DATA ----------
  const slots = buildSlots();
  const exitOrder = Array.from({ length: 30 }, (_, i) => i).sort((a, b) => Math.abs(slots[a]!.x) - Math.abs(slots[b]!.x));
  const exitRank = new Array<number>(30);
  exitOrder.forEach((idx, rank) => { exitRank[idx] = rank; });
  const baseScales = cast.astronauts.map((a) => a.fig.root.scale.x);

  const hatchOpenT = T.spaceHatchGreen + 0.85;
  const exitStart = Array.from({ length: 30 }, (_, i) => hatchOpenT + 0.3 + exitRank[i]! * 0.125);
  const arriveAtFormation = Array.from({ length: 30 }, (_, i) => {
    const sl = slots[i]!;
    if (i === PHOTOGRAPHER_IDX) return T.spaceFormStart + 0.5;
    return sl.row === 0 ? T.spaceFormStart + 1.3 + sl.col * 0.06 : T.spaceFormStart + 2.6 + (i % 5) * 0.35;
  });

  // per-astronaut thruster jet meshes parented to hips (figure pixel units)
  const jetCoreMat = new THREE.MeshBasicMaterial({ color: 0xf2fbff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const jetTrailMat = new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const astroJets = cast.astronauts.map((a) => {
    const g = new THREE.Group();
    g.position.set(0, 3.2, -4.8);
    const core = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 12), jetCoreMat);
    core.position.z = -6;
    const trail = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.4, 38), jetTrailMat);
    trail.position.z = -24;
    g.add(core, trail);
    g.visible = false;
    a.fig.joints.hips.add(g);
    return g;
  });

  // Gas & ice emitters for hit figures
  const gasEmitters: Array<{ obj: THREE.Object3D; dirLocal: THREE.Vector3; hitSlot: number }> = [];
  HIT_ASTRO.forEach((astroIdx, hitSlot) => {
    const fig = cast.astronauts[astroIdx]!.fig;
    const sideSign = slots[astroIdx]!.x >= 0 ? 1 : -1;
    const off = [sideSign * 3.4, 5.6, 2.0];
    const em = new THREE.Object3D();
    em.position.set(off[0]!, off[1]!, off[2]!);
    fig.joints.hips.add(em);
    const dir = new THREE.Vector3(sideSign * 1.65, 0.45, -0.25).normalize();
    gasEmitters.push({ obj: em, dirLocal: dir, hitSlot });
  });

  const gasCountPer = 34;
  const gasIM = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0xf6f9ff, transparent: true, opacity: 0.38, depthWrite: false, toneMapped: false }),
    5 * gasCountPer + 90,
  );
  gasIM.frustumCulled = false;
  group.add(gasIM);

  const iceCount = 190;
  const iceIM = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.11, 0.11, 0.11),
    new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
    iceCount,
  );
  const iceColor = new THREE.Color();
  for (let i = 0; i < iceCount; i++) {
    iceColor.setHex(i % 4 === 0 ? 0xff9aa2 : i % 3 === 0 ? 0xff5c6a : 0xffffff);
    iceIM.setColorAt(i, iceColor);
  }
  if (iceIM.instanceColor) iceIM.instanceColor.needsUpdate = true;
  iceIM.frustumCulled = false;
  group.add(iceIM);
  const iceSeeds = Array.from({ length: iceCount }, (_, i) => {
    const r1 = ((i * 73) % 101) / 101, r2 = ((i * 37) % 97) / 97, r3 = ((i * 53) % 89) / 89;
    const th = r1 * Math.PI * 2, ph = Math.acos(r2 * 2 - 1);
    return {
      vx: Math.sin(ph) * Math.cos(th) * (1.4 + r3 * 3.2),
      vy: Math.cos(ph) * (1.2 + r1 * 2.5) + 0.6,
      vz: Math.sin(ph) * Math.sin(th) * (1.4 + r2 * 3.2) + 1.2,
      slot: i % 5,
      delay: r3 * 1.4,
    };
  });

  // Big plume between rows 1 & 2 (thruster pack pierced by through-and-through bullet)
  const bigPlumeOrigin = new THREE.Vector3(GROUP_CENTER.x + 0.2, GROUP_CENTER.y + 1.9, GROUP_CENTER.z - 2.8);
  const bigPlumeSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture("#ffffff", "#dceeff"), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, toneMapped: false,
  }));
  bigPlumeSprite.position.copy(bigPlumeOrigin);
  group.add(bigPlumeSprite);

  // ---------- ZHANG FLOATING PROPS IN SPACE ----------
  const floatScope = makeScope(0.0071);
  floatScope.visible = false;
  group.add(floatScope);

  const floatGlove = makeGloveProp(0.024);
  floatGlove.visible = false;
  group.add(floatGlove);

  // firefly muzzle glow sprite (visual "萤火虫" flash on black)
  const firefly = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture("#ffffff", "#ff9d3c"), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false,
  }));
  firefly.scale.set(2.4, 2.4, 1);
  firefly.visible = false;
  group.add(firefly);

  // ---------- BULLETS IN FLIGHT (30 tiny glinting iron slivers) ----------
  const bulletIM = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.045, 0.045, 0.1),
    new THREE.MeshStandardMaterial({ color: 0xeef4fc, metalness: 0.6, roughness: 0.25, emissive: 0x9aa8bc, emissiveIntensity: 0.85 }),
    30,
  );
  bulletIM.frustumCulled = false;
  group.add(bulletIM);

  // rescue pair assignment per casualty hitSlot
  const rescuePairs: Array<[number, number]> = [[17, 18], [19, 20], [21, 22], [23, 24], [25, 26]];

  // helper closed-form base formation pos (before panic retreat)
  const tempV = new THREE.Vector3();
  const tempQ = new THREE.Quaternion();

  function formationSlotWorld(i: number, out = new THREE.Vector3()): THREE.Vector3 {
    const s = slots[i]!;
    return out.set(GROUP_CENTER.x + s.x, GROUP_CENTER.y + s.y, GROUP_CENTER.z + s.z);
  }

  function baseFormationPos(i: number, t: number, out = new THREE.Vector3()): THREE.Vector3 {
    if (i === PHOTOGRAPHER_IDX) {
      const photoSpot = new THREE.Vector3(GROUP_CENTER.x - 15, GROUP_CENTER.y + 2, GROUP_CENTER.z + 11);
      out.copy(photoSpot);
      const es = exitStart[i]!;
      if (t < es) return out.set(0.5, 0.5, 15.2);
      const u = clamp01((t - es) / 2.6);
      const e = smoothstep(u);
      return out.set(0.5, 0.5, 15.6).lerp(photoSpot, e);
    }
    const sl = slots[i]!;
    const A = new THREE.Vector3(sl.x * 0.05, sl.y * 0.04 + 1.5, 15.6);
    const B = new THREE.Vector3(GROUP_CENTER.x + sl.x * 1.05, GROUP_CENTER.y + sl.y + sl.row * 0.3, GROUP_CENTER.z + 24);
    const C = formationSlotWorld(i);
    const es = exitStart[i]!;
    const ready = arriveAtFormation[i]!;
    const seg1Dur = Math.min(2.5, (ready - es) * 0.62);
    const u1 = clamp01((t - es) / Math.max(0.5, seg1Dur));
    const u2 = clamp01((t - (es + seg1Dur)) / Math.max(0.5, ready - (es + seg1Dur)));
    if (t < es + seg1Dur) {
      out.copy(A).lerp(B, u1 * u1 * (3 - 2 * u1));
    } else {
      const e2 = 1 - (1 - u2) * (1 - u2);
      out.copy(B).lerp(C, e2);
    }
    const shuffleAmp = sl.row >= 1 ? (1 - smoothstep(clamp01((t - T.spaceScopeStart) / (T.spaceLastShot - T.spaceScopeStart))) * 0.85) * 0.65 : 0.12;
    out.x += Math.sin(t * (0.55 + (i % 3) * 0.12) + i * 1.7) * shuffleAmp;
    out.y += Math.cos(t * 0.62 + i * 2.1) * (sl.row >= 1 ? 0.2 : 0.1);
    out.z += Math.sin(t * 0.45 + i) * shuffleAmp * 0.45;
    return out;
  }

  function postHitDriftPos(k: number, t: number, out: THREE.Vector3): THREE.Vector3 {
    const hitT = T.spaceImpactTimes[k]!;
    const astroIdx = HIT_ASTRO[k]!;
    baseFormationPos(astroIdx, hitT, out);
    const dt = Math.max(0, t - hitT);
    const dirSign = k % 2 === 0 ? 1 : -1;
    out.x += dirSign * 0.32 * dt;
    out.y += (k % 3 === 0 ? -0.28 : 0.22) * dt;
    out.z -= 1.25 * dt; // pushed along bullet travel (-Z)
    return out;
  }

  // cluster trajectory for casualty k after rescue start
  function clusterTiming(k: number): { tStart: number; arrive: number; grabT: number } {
    const arrive = T.spaceHatchClose - 1.5 - (4 - k) * 0.72; // spread arrivals before hatch close
    const tStart = T.spacePanicStart + 1.35 + k * 0.18;
    const grabT = tStart - 1.1;
    return { tStart, arrive, grabT };
  }

  function clusterPos(k: number, t: number, out: THREE.Vector3): THREE.Vector3 {
    const { tStart, arrive } = clusterTiming(k);
    if (t <= tStart) return postHitDriftPos(k, t, out);
    const u = clamp01((t - tStart) / Math.max(0.5, arrive - tStart));
    postHitDriftPos(k, tStart, out);
    const hx = (k - 2) * 0.9, hy = (k % 2 - 0.5) * 0.8;
    const target = new THREE.Vector3(HATCH_POS.x + hx * 0.8, HATCH_POS.y + hy, 15.2);
    return out.lerp(target, u * u); // constant thrust acceleration
  }

  // per-astronaut non-cluster retreat path (for rescuers before grab & non-hit non-rescuers)
  const rescuerSet = new Map<number, number>(); // astroIdx -> hitSlot
  rescuePairs.forEach(([a, b], k) => {
    rescuerSet.set(a, k);
    rescuerSet.set(b, k);
  });

  function directRetreatArrive(i: number): { tStart: number; arrive: number; inside: V3 } {
    const tStart = T.spacePanicStart + 0.15 + (i % 7) * 0.11;
    const arrive = T.spaceHatchClose - 1.35 - ((i * 7) % 11) * 0.34;
    const inside: V3 = [(i % 5 - 2) * 0.9, ((i * 3) % 5 - 2) * 0.7, 15.2];
    return { tStart, arrive, inside };
  }

  function directRetreatPos(i: number, t: number, out: THREE.Vector3): THREE.Vector3 {
    const { tStart, arrive, inside } = directRetreatArrive(i);
    const startPos = baseFormationPos(i, tStart, new THREE.Vector3());
    const u = clamp01((t - tStart) / Math.max(0.5, arrive - tStart));
    out.set(startPos.x, startPos.y, startPos.z).lerp(new THREE.Vector3(inside[0], inside[1], inside[2]), u * u);
    return out;
  }

  const sunDir = new THREE.Vector3();
  const muzzleWorld = new THREE.Vector3();
  const tmpOrigin = new THREE.Vector3();
  const tmpDir = new THREE.Vector3();
  const tmpP1 = new THREE.Vector3();
  const tmpP2 = new THREE.Vector3();

  function bulletPosition(k: number, t: number, out = new THREE.Vector3()): THREE.Vector3 {
    const toHitSlot = k % 3 === 0 ? (k % 5) : (k % 5 < 3 ? k % 5 : -1);
    const targetActor = toHitSlot >= 0 ? HIT_ASTRO[toHitSlot]! : [10, 12, 11][Math.floor(k / 10)]!;
    const destBase = formationSlotWorld(targetActor, new THREE.Vector3());
    const hitOffset: [number, number] = toHitSlot >= 0
      ? [((k * 17) % 5 - 2) * 0.12, ((k * 11) % 5 - 2) * 0.12]
      : [(k % 2 ? 1 : -1) * (5 + (k % 7)), ((k * 3) % 7) - 3];
    const dest = new THREE.Vector3(destBase.x + hitOffset[0], destBase.y + hitOffset[1], destBase.z);
    const start = new THREE.Vector3(ZHANG_ANCHOR.x + (k % 6 - 2.5) * 0.85, ZHANG_ANCHOR.y + 1.2 + (k % 4 - 1.5) * 0.55, ZHANG_ANCHOR.z - 2.0 - (k % 5) * 0.45);
    const baseU = (t - T.spaceFlightStart) / Math.max(0.5, T.spaceImpactStart - T.spaceFlightStart);
    const u = clamp01(baseU * (0.94 + (k % 4) * 0.02));
    return out.set(start.x + (dest.x - start.x) * u, start.y + (dest.y - start.y) * u, start.z + (dest.z - start.z) * u);
  }

  function update(t: number, l: LightRig, castActive = true): void {
    // ----- SUN & SKY -----
    const angle = sunAngleAt(t);
    sunDirectionFromEye(angle, sunDir);
    sunGroup.position.copy(ZHANG_ANCHOR).addScaledVector(sunDir, 4200);
    sunGroup.lookAt(ZHANG_ANCHOR);
    sunGroup.rotateX(Math.PI / 2); // orient XY disc perpendicular to view (disc built in XY with thickness Z -> no extra rotate needed)
    sunGroup.rotation.set(0, 0, 0);
    sunGroup.lookAt(ZHANG_ANCHOR);

    const cCore = new THREE.Color();
    const cMid = new THREE.Color();
    const atmosCol = new THREE.Color();
    if (angle > 0.012) {
      cCore.setHex(0xfff4d8);
      cMid.setHex(0xffb84e);
      atmosCol.setHex(0x2a8cff);
    } else if (angle > -0.004) {
      const u = (0.012 - angle) / 0.016;
      cCore.setHex(0xfff4d8).lerp(new THREE.Color(0xffb347), u);
      cMid.setHex(0xff8c2e);
      atmosCol.setHex(0x2a8cff).lerp(new THREE.Color(0xff8a1e), Math.min(1, u * 1.35));
    } else {
      const u = clamp01((-0.004 - angle) / 0.022);
      cCore.setHex(0xff9a36).lerp(new THREE.Color(0xff471c), u);
      cMid.setHex(0xff4a1c);
      atmosCol.setHex(0xff741c).lerp(new THREE.Color(0xe85820), u * 0.45);
    }
    sunDiscMat.color.copy(cCore);
    coronaSprite.material.map = angle > 0.008 ? glowTexWarm : glowTexFire;
    coronaSprite.material.opacity = angle > -0.02 ? 0.95 : 0.45;
    coronaSprite.scale.setScalar(angle > -0.005 ? 680 : 880);
    haloSprite.material.opacity = angle < 0.02 && angle > -0.03 ? 0.85 : 0.3;
    streakSprite.material.opacity = angle < 0.02 && angle > -0.03 ? 0.65 : 0.25;
    streakSprite.material.rotation = 0.04;
    atmosUniforms.uColor.value.copy(atmosCol);
    atmosUniforms.uStrength.value = angle > -0.025 ? 0.8 : 0.45;

    // cloud tint warms at sunset: material color multiplier on vertex colors
    (cloudMesh.material as THREE.MeshStandardMaterial).color.setHex(
      angle > 0.01 ? 0xffffff : angle > -0.006 ? 0xffe2d2 : 0xffc4b0, // pink feather clouds at sunset
    );

    // ----- STATION HATCH, BEACON -----
    const open1 = clamp01((t - (T.spaceHatchGreen + 0.85)) / 1.05);
    const close1 = clamp01((t - (T.spaceHatchClose - 1.05)) / 1.05);
    const openAmt = smoothstep(open1) * (1 - smoothstep(close1));
    hatchDoor.position.x = openAmt * 14.5;

    const green = t >= T.spaceHatchGreen && t < T.spaceHatchClose + 0.25;
    beaconMat.color.setHex(green ? 0x2aff6a : 0xff2c22);
    beaconMat.emissive.setHex(green ? 0x20ff5c : 0xff2218);
    beaconGlow.material.color.setHex(green ? 0x44ff88 : 0xff5544);
    beaconGlow.material.opacity = 0.85;

    // elevator climbers moving along tether deterministically
    climbers.forEach((c, i) => {
      const u = ((t * 0.018 + i / climbers.length) % 1);
      c.position.copy(tetherBot).lerp(tetherTop, u);
    });

    // shipyard welding sparks
    for (let i = 0; i < weldSprites.length; i++) {
      const pulse = Math.sin(t * (3.7 + i * 0.43) + i * 2.1);
      weldSprites[i]!.material.opacity = pulse > 0.75 ? (pulse - 0.75) * 4 : 0.04;
    }

    // Base 1 beacon gentle blink
    base1Glow.material.opacity = 0.55 + 0.35 * Math.sin(t * 2.2);

    // debris slow tumbling & drifting
    for (let i = 0; i < debrisCount; i++) {
      const s = debrisSeeds[i]!;
      dummy.position.set(s.x + t * s.vx, s.y + Math.sin(t * 0.2 + s.phase) * 2, s.z + t * 0.25);
      dummy.rotation.set(t * 0.08 + s.phase, t * 0.11 + i, t * 0.06);
      dummy.scale.set(s.s, s.s * s.sy, s.s * 0.8);
      dummy.updateMatrix();
      debrisIM.setMatrixAt(i, dummy.matrix);
    }
    debrisIM.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < foilSeeds.length; i++) {
      const s = foilSeeds[i]!;
      dummy.position.set(s.x - t * 0.35, s.y + Math.sin(t * 0.17 + i) * 1.5, s.z + t * 0.2);
      dummy.rotation.set(t * 0.14 + s.phase, t * 0.09, i);
      dummy.scale.set(s.s * 1.4, s.s * 1.1, 0.15);
      dummy.updateMatrix();
      foilIM.setMatrixAt(i, dummy.matrix);
    }
    foilIM.instanceMatrix.needsUpdate = true;

    // commuters moving between modules with white thruster trails
    cast.commuters.forEach((cf, i) => {
      if (!castActive) { cf.root.visible = false; commJets[i]!.visible = false; return; }
      const cp = commPaths[i]!;
      const ph = ((t / cp.period + i * 0.17) % 1 + 1) % 1;
      cf.root.visible = true;
      cf.root.position.copy(cp.a).lerp(cp.b, ph);
      const dir = tempV.subVectors(cp.b, cp.a).normalize();
      cf.root.rotation.set(0, Math.atan2(dir.x, dir.z), Math.sin(t * 0.5 + i) * 0.2);
      applyPose(cf, P.float(t + i));
      commJets[i]!.visible = true;
    });

    // ----- 30 GROUP ASTRONAUTS -----
    const clearWindowStart = T.spaceFormStart + 1.2;
    const clearSpan = Math.max(1, (T.spaceScopeStart - 0.4) - clearWindowStart);

    for (let i = 0; i < 30; i++) {
      const actor = cast.astronauts[i]!;
      const fig = actor.fig;
      if (!castActive) {
        fig.root.visible = false;
        astroJets[i]!.visible = false;
        continue;
      }
      const hitSlot = HIT_ASTRO.indexOf(i);
      const isRescuer = rescuerSet.has(i);
      const myRescueSlot = isRescuer ? rescuerSet.get(i)! : -1;
      const hitTime = hitSlot >= 0 ? T.spaceImpactTimes[hitSlot]! : Infinity;

      // visibility & root transform defaults
      let vis = t >= exitStart[i]!;
      let jetAmt = 0;

      if (i === PHOTOGRAPHER_IDX) {
        baseFormationPos(i, t, tempV);
        if (t < T.spacePanicStart) {
          fig.root.position.copy(tempV);
          // face group (-Z from photographer position -> look toward GROUP_CENTER)
          fig.root.rotation.set(0.04 * Math.sin(t * 0.7), Math.atan2(GROUP_CENTER.x - tempV.x, GROUP_CENTER.z - tempV.z), 0);
          jetAmt = t < arriveAtFormation[i]! ? 0.7 : 0.06;
        } else {
          const d = directRetreatArrive(i);
          if (t >= d.arrive) vis = false;
          directRetreatPos(i, t, fig.root.position);
          fig.root.rotation.set(0.25, Math.PI + (fig.root.position.x * 0.02), 0);
          jetAmt = t >= d.tStart && t < d.arrive ? 1.5 : 0;
        }
      } else if (hitSlot >= 0) {
        // hit casualty
        if (t < hitTime) {
          baseFormationPos(i, t, fig.root.position);
          fig.root.rotation.set(Math.sin(t * 0.5 + i) * 0.06, Math.sin(t * 0.3 + i) * 0.14, Math.cos(t * 0.4 + i) * 0.04);
          jetAmt = t < arriveAtFormation[i]! ? 0.55 : 0;
        } else {
          const { tStart, arrive, grabT } = clusterTiming(hitSlot);
          clusterPos(hitSlot, t, fig.root.position);
          if (t >= arrive) vis = false;
          const sinceHit = t - hitTime;
          const grabBlend = smoothstep(clamp01((t - grabT) / 1.2));
          const leanBack = -0.12 - Math.min(0.35, sinceHit * 0.04) - grabBlend * 1.1;
          fig.root.rotation.set(leanBack, Math.sin(i + t * 0.3) * 0.14 * (1 - grabBlend), Math.sin(sinceHit * 0.8 + hitSlot) * 0.12);
          jetAmt = 0;
          void tStart;
        }
      } else if (isRescuer) {
        // rescuer: formation -> dodge/grab -> flanking casualty -> drag to hatch
        const k = myRescueSlot;
        const { tStart, arrive, grabT } = clusterTiming(k);
        const side = rescuePairs[k]![0] === i ? -1 : 1;
        if (t < grabT) {
          if (t < T.spacePanicStart + 0.5) {
            baseFormationPos(i, t, fig.root.position);
          } else {
            // small dodge then hover toward casualty
            baseFormationPos(i, T.spacePanicStart + 0.5, fig.root.position);
            const preGrab = clamp01((t - (T.spacePanicStart + 0.5)) / Math.max(0.5, grabT - (T.spacePanicStart + 0.5)));
            clusterPos(k, t, tempV);
            tempV.x += side * 2.2;
            fig.root.position.lerp(tempV, smoothstep(preGrab) * 0.85);
          }
          fig.root.rotation.set(0.08, Math.PI * smoothstep(clamp01((t - T.spacePanicStart) / 1.5)), 0);
          jetAmt = t >= grabT - 1.4 ? 0.8 : 0.25;
        } else if (t < arrive) {
          clusterPos(k, t, tempV);
          fig.root.position.set(tempV.x + side * 0.85, tempV.y + 0.18, tempV.z - 1.35);
          fig.root.rotation.set(0.28, Math.PI, side * 0.08);
          jetAmt = 1.35;
        } else {
          vis = false;
        }
      } else {
        // ordinary non-hit non-rescuer participant
        if (t < T.spacePanicStart) {
          baseFormationPos(i, t, fig.root.position);
          fig.root.rotation.set(Math.sin(t * 0.45 + i) * 0.06, Math.sin(t * 0.32 + i) * 0.18, Math.cos(t * 0.38 + i) * 0.05);
          jetAmt = t < arriveAtFormation[i]! ? 0.65 : 0;
        } else {
          const d = directRetreatArrive(i);
          if (t >= d.arrive) vis = false;
          directRetreatPos(i, t, fig.root.position);
          fig.root.rotation.set(0.22, Math.PI + Math.sin(i) * 0.25, 0);
          jetAmt = t >= d.tStart ? 1.45 : 0;
        }
      }

      // Lip-read close-up hold: target 3 (index 11) hovers steady facing Zhang's scope, clear of gas & rescue pull
      if (i === 11 && t >= T.spaceImpactEnd - 0.25 && t <= T.spaceLipEnd) {
        const wHold = smoothstep(clamp01((t - (T.spaceImpactEnd - 0.25)) / 0.35));
        const lipPos = formationSlotWorld(11, new THREE.Vector3());
        lipPos.y += Math.sin(t * 1.2) * 0.02;
        fig.root.position.lerp(lipPos, wHold);
        const qLip = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.05, 0, 0));
        fig.root.quaternion.slerp(qLip, wHold);
        vis = true;
      }

      fig.root.visible = vis;
      let shrink = 1;
      if (vis && t >= T.spacePanicStart) {
        let uProg = 0;
        if (hitSlot >= 0) uProg = (t - clusterTiming(hitSlot).tStart) / Math.max(0.1, clusterTiming(hitSlot).arrive - clusterTiming(hitSlot).tStart);
        else if (isRescuer) uProg = (t - clusterTiming(myRescueSlot).tStart) / Math.max(0.1, clusterTiming(myRescueSlot).arrive - clusterTiming(myRescueSlot).tStart);
        else uProg = (t - directRetreatArrive(i).tStart) / Math.max(0.1, directRetreatArrive(i).arrive - directRetreatArrive(i).tStart);
        if (uProg > 0.9) shrink = Math.max(0.05, 1 - (uProg - 0.9) / 0.1);
      }
      fig.root.scale.setScalar(baseScales[i]! * shrink);

      // costumes, visor states, poses
      const clearT = clearWindowStart + ((i * 13) % 30) / 30 * clearSpan;
      let clothesTex = t >= clearT ? actor.suitClear : actor.suitGold;
      let bodyTex = t >= clearT ? (i % 3 === 0 ? actor.bodySmile : actor.bodyNormal) : actor.bodyNormal;

      if (hitSlot >= 0 && t >= hitTime) {
        bodyTex = actor.bodyShocked;
        if (hitSlot === 0 || hitSlot === 3) clothesTex = actor.suitCracked;
        else if (hitSlot === 1 || hitSlot === 4) clothesTex = actor.suitBlood;
        else clothesTex = actor.suitHairline; // target 3 visor cracked web but face/mouth readable for lip-read
      } else if (t >= T.spacePanicStart + 0.25) {
        bodyTex = actor.bodyShocked;
      }

      dressFigure(fig, clothesTex, bodyTex);

      // pose acting
      let pose;
      if (hitSlot >= 0 && t >= hitTime) {
        pose = lerpPose(P.float(t * 0.4 + i), makePose({
          neck: [0.3, 0, 0.2],
          armR: [-0.3, 0, 0.7],
          armL: [-0.2, 0, -0.6],
          legR: [-0.25, 0, 0.15],
          legL: [-0.1, 0, -0.1],
        }), 0.75);
      } else if (i === PHOTOGRAPHER_IDX && t < T.spacePanicStart && t >= exitStart[i]!) {
        // photographer directing group with arm gestures during radio cues
        const gesture = Math.sin(t * 2.1);
        pose = makePose({
          neck: [0, Math.sin(t * 0.8) * 0.2, 0],
          armR: t > T.v["v39"]!.s - 0.5 && t < T.v["v39"]!.e ? [-1.55 + gesture * 0.25, 0.25, 0] : [-0.4, 0, 0.1],
          armL: t > T.v["v40"]!.s - 0.5 && t < T.v["v40"]!.e ? [-1.4 - gesture * 0.2, -0.3, 0] : [-0.4, 0, -0.1],
          legR: [-0.2, 0, 0.08],
          legL: [-0.15, 0, -0.08],
        });
      } else if (t >= T.spacePanicStart && hitSlot < 0 && !(isRescuer && t >= clusterTiming(myRescueSlot).grabT)) {
        // panic thruster flight pose
        pose = makePose({
          neck: [0.15, 0, 0],
          armR: [-0.85, -0.15, 0.25],
          armL: [-0.85, 0.15, -0.25],
          legR: [-0.4, 0, 0.1],
          legL: [-0.35, 0, -0.1],
        });
      } else if (isRescuer && t >= clusterTiming(myRescueSlot).grabT && t < clusterTiming(myRescueSlot).arrive) {
        // dragging pose: arms reaching inward toward casualty
        const side = rescuePairs[myRescueSlot]![0] === i ? -1 : 1;
        pose = makePose({
          hips: [0.32, 0, 0],
          neck: [0.1, side * 0.35, 0],
          armR: [0.35, -0.15, 0.25],
          armL: [0.35, 0.15, -0.25],
          legR: [-0.35, 0, 0.1],
          legL: [-0.3, 0, -0.1],
        });
      } else {
        // dignified weightless pose; subtle chatting gestures before impact
        pose = lerpPose(P.float(t * 0.55 + i * 1.3), makePose({
          armR: [-0.28, 0, 0.18],
          armL: [-0.28, 0, -0.18],
          legR: [-0.18, 0, 0.06],
          legL: [-0.14, 0, -0.06],
          neck: [0.04, Math.sin(t * 0.45 + i) * 0.22, 0],
        }), 0.62);
        // target leader 11 turns slightly toward neighbor chatting during flight
        if (i === 11 && t >= T.spaceFlightCut2 - 1.0 && t < T.spaceImpactStart) {
          pose.neck = [0.05, -0.32 + Math.sin(t * 1.8) * 0.08, 0];
        }
      }
      if (i === 11 && t >= T.spaceImpactEnd - 0.25 && t <= T.spaceLipEnd) {
        const wHold = smoothstep(clamp01((t - (T.spaceImpactEnd - 0.25)) / 0.35));
        const lipPose = makePose({
          neck: [0.03, 0, 0],
          armR: [-0.46, 0, 0.42],
          armL: [-0.4, 0, -0.46],
          legR: [-0.16, 0, 0.08],
          legL: [-0.1, 0, -0.08],
        });
        pose = lerpPose(pose, lipPose, wHold);
      }
      applyPose(fig, pose);

      // thruster jet visual
      const jet = astroJets[i]!;
      jet.visible = vis && jetAmt > 0.03;
      if (jet.visible) {
        const flicker = 0.88 + 0.12 * Math.sin(t * 47 + i * 5);
        jet.scale.set(jetAmt * 0.75, jetAmt * 0.75, jetAmt * 1.6 * flicker);
      }
    }

    // ----- PARTICLES: PUNCTURE GAS, BIG PLUME, ICE CRYSTALS -----
    cast.zhang.root.updateMatrixWorld(true);
    let gasIdx = 0;
    const emissionActiveWindow = 9.5;
    gasEmitters.forEach((em) => {
      const hitT = T.spaceImpactTimes[em.hitSlot]!;
      if (t < hitT || t > hitT + emissionActiveWindow) {
        for (let j = 0; j < gasCountPer; j++) {
          dummy.position.set(0, -30, 0);
          dummy.scale.setScalar(0.0001);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          gasIM.setMatrixAt(gasIdx++, dummy.matrix);
        }
        return;
      }
      if (em.hitSlot === 2 && t >= T.spaceImpactEnd - 0.2 && t <= T.spaceLipEnd + 1.5) {
        for (let j = 0; j < gasCountPer; j++) {
          dummy.position.set(0, -30, 0);
          dummy.scale.setScalar(0.0001);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          gasIM.setMatrixAt(gasIdx++, dummy.matrix);
        }
        return;
      }
      em.obj.getWorldPosition(tmpOrigin);
      em.obj.getWorldQuaternion(tempQ);
      tmpDir.copy(em.dirLocal).applyQuaternion(tempQ).normalize();
      tmpP1.set(1, 0, 0).cross(tmpDir);
      if (tmpP1.lengthSq() < 0.01) tmpP1.set(0, 1, 0).cross(tmpDir);
      tmpP1.normalize();
      tmpP2.crossVectors(tmpDir, tmpP1).normalize();

      for (let j = 0; j < gasCountPer; j++) {
        const life = 2.3;
        const age = ((t - hitT) * 1.25 + j * (life / gasCountPer)) % life;
        const a = (j * 2.4) % 6.28;
        const spreadR = 0.04 + ((j * 17) % 10) * 0.018;
        const vOut = 1.9;
        const px = tmpOrigin.x + (tmpDir.x * vOut + tmpP1.x * Math.cos(a) * spreadR + tmpP2.x * Math.sin(a) * spreadR) * age;
        const py = tmpOrigin.y + (tmpDir.y * vOut + tmpP1.y * Math.cos(a) * spreadR + tmpP2.y * Math.sin(a) * spreadR) * age;
        const pz = tmpOrigin.z + (tmpDir.z * vOut + tmpP1.z * Math.cos(a) * spreadR + tmpP2.z * Math.sin(a) * spreadR) * age;
        const s = (0.12 + age * 0.15) * Math.max(0.06, 1 - age / life);
        dummy.position.set(px, py, pz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        gasIM.setMatrixAt(gasIdx++, dummy.matrix);
      }
    });

    // big white vapor burst between rows 1 & 2 at T.spaceBigPlume
    const bigAge = t - T.spaceBigPlume;
    const extraBase = 5 * gasCountPer;
    for (let j = 0; j < 90; j++) {
      if (bigAge < 0 || bigAge > 4.2) {
        dummy.position.set(0, -30, 0);
        dummy.scale.setScalar(0.0001);
      } else {
        const a = ((j * 137) % 360) * (Math.PI / 180);
        const b = (((j * 71) % 100) / 100 - 0.5) * Math.PI;
        const speed = 1.2 + ((j * 29) % 10) * 0.24;
        const r = speed * bigAge * 0.6;
        dummy.position.set(
          bigPlumeOrigin.x + Math.cos(a) * Math.cos(b) * r,
          bigPlumeOrigin.y + Math.sin(b) * r,
          bigPlumeOrigin.z + Math.sin(a) * Math.cos(b) * r + bigAge * 0.35,
        );
        dummy.scale.setScalar((0.42 + bigAge * 0.26) * Math.max(0.06, 1 - bigAge / 4.2));
      }
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      gasIM.setMatrixAt(extraBase + j, dummy.matrix);
    }
    gasIM.visible = castActive;
    gasIM.instanceMatrix.needsUpdate = true;

    bigPlumeSprite.material.opacity = bigAge > 0 && bigAge < 5 ? Math.max(0, 0.5 * (1 - bigAge / 5)) : 0;
    bigPlumeSprite.scale.setScalar(6 + Math.max(0, bigAge) * 7);

    for (let i = 0; i < iceCount; i++) {
      const s = iceSeeds[i]!;
      const hitT = T.spaceImpactTimes[s.slot]!;
      const tEmit = hitT + s.delay;
      const age = t - tEmit;
      if (age < 0 || age > 18) {
        dummy.position.set(0, -30, 0);
        dummy.scale.setScalar(0.0001);
      } else {
        const origin = postHitDriftPos(s.slot, tEmit, new THREE.Vector3());
        dummy.position.set(origin.x + (s.slot % 2 ? 0.2 : -0.2) + s.vx * age, origin.y + 1.45 + s.vy * age, origin.z + s.vz * age);
        dummy.rotation.set(age * 2 + i, age * 3, i);
        dummy.scale.setScalar(0.6 + (i % 5) * 0.25);
      }
      dummy.updateMatrix();
      iceIM.setMatrixAt(i, dummy.matrix);
    }
    iceIM.visible = castActive;
    iceIM.instanceMatrix.needsUpdate = true;

    // ----- BULLETS IN FLIGHT -----
    // 30 straight constant-velocity trajectories converging on photo group, timed across the 10s window
    const inFlightWindow = t >= T.spaceLastShot && t <= T.spaceImpactStart + 0.25;
    bulletIM.visible = castActive && inFlightWindow;
    if (inFlightWindow) {
      for (let k = 0; k < 30; k++) {
        const toHitSlot = k % 3 === 0 ? (k % 5) : (k % 5 < 3 ? k % 5 : -1);
        bulletPosition(k, t, dummy.position);
        const targetActor = toHitSlot >= 0 ? HIT_ASTRO[toHitSlot]! : [10, 12, 11][Math.floor(k / 10)]!;
        const destBase = formationSlotWorld(targetActor);
        dummy.lookAt(destBase);
        const streak = t >= T.spaceFlightStart ? 1 : 0;
        dummy.scale.set(streak * 1.1, streak * 1.1, streak * 2.4);
        dummy.updateMatrix();
        bulletIM.setMatrixAt(k, dummy.matrix);
      }
      bulletIM.instanceMatrix.needsUpdate = true;
    }

    // floating scope & removed glove drift in vacuum before scope is mounted
    floatScope.visible = t >= T.spaceScopeStart - 0.6 && t < T.scopeMountTime;
    if (floatScope.visible) {
      const bob = Math.sin(t * 1.1) * 0.04;
      floatScope.position.set(ZHANG_ANCHOR.x - 0.32 + bob, ZHANG_ANCHOR.y + 1.35, ZHANG_ANCHOR.z + 0.95);
      floatScope.rotation.set(0.12, Math.PI + Math.sin(t * 0.5) * 0.18, 0.2 + Math.sin(t * 0.7) * 0.06);
    }
    floatGlove.visible = t >= T.gloveOffTime && t < T.spaceMountStart;
    if (floatGlove.visible) {
      const age = t - T.gloveOffTime;
      floatGlove.position.set(ZHANG_ANCHOR.x + 0.85 + age * 0.06, ZHANG_ANCHOR.y + 1.1 + age * 0.03, ZHANG_ANCHOR.z + 1.3 + age * 0.05);
      floatGlove.rotation.set(age * 0.4, age * 0.25, age * 0.3);
    }

    // ----- ZHANG PROPS & MUZZLE FIREFLY -----
    cast.zhang.root.updateMatrixWorld(true);
    cast.mounts.zPistol.muzzle.getWorldPosition(muzzleWorld);
    let flashAmt = 0;
    for (const st of T.allSpaceShots) {
      const dt = t - st;
      if (dt >= 0 && dt < 0.09) {
        const strength = 1 - dt / 0.09;
        flashAmt = Math.max(flashAmt, strength);
      }
    }
    firefly.visible = flashAmt > 0.05 && cast.mounts.zPistol.root.visible;
    if (firefly.visible) {
      firefly.position.copy(muzzleWorld);
      firefly.scale.setScalar(2.2 + flashAmt * 2.4);
      firefly.material.opacity = flashAmt;
    }

    lights(l, t);
  }


  function lights(l: LightRig, t: number): void {
    const angle = sunAngleAt(t);
    const sDir = sunDirectionFromEye(angle, new THREE.Vector3());
    l.reset();
    l.hemi.color.setHex(0x2a3d5e);
    l.hemi.groundColor.setHex(0x0a101c);
    l.hemi.intensity = 0.42;

    const sunCol = new THREE.Color();
    if (angle > 0.012) sunCol.setHex(0xfff0d4);
    else if (angle > -0.003) sunCol.setHex(0xffc274);
    else sunCol.setHex(0xff9a44).lerp(new THREE.Color(0xd86834), clamp01((-0.003 - angle) / 0.03));
    l.dirA.color.copy(sunCol);
    l.dirA.intensity = angle > 0.02 ? 2.6 : angle > -0.005 ? 2.3 : 1.85;
    // place key light on camera/front side motivated by sun azimuth & warm tint so faces & white hull read
    const keyPos = new THREE.Vector3(110, 55, 210);
    keyPos.x = sDir.x * 260 + 60;
    l.dirAAt([keyPos.x, keyPos.y, keyPos.z], [0, 0, 0]);

    // Earthshine cool blue fill from front-left
    l.dirB.color.setHex(0x6ea8ff);
    l.dirB.intensity = 0.85;
    l.dirB.position.set(-140, -35, 200);

    // warm rim kicker from back-right separating white suits from void
    l.dirC.color.setHex(0xffb068);
    l.dirC.intensity = 0.65;
    l.dirC.position.set(160, 90, -90);

    const open1 = clamp01((t - (T.spaceHatchGreen + 0.85)) / 1.05);
    const close1 = clamp01((t - (T.spaceHatchClose - 1.05)) / 1.05);
    const openAmt = smoothstep(open1) * (1 - smoothstep(close1));
    l.ptB.color.setHex(0xffdca0);
    l.ptB.intensity = 6 + openAmt * 20;
    l.ptB.distance = 36;
    l.ptB.position.set(HATCH_POS.x, HATCH_POS.y, 13.5);

    let flashAmt = 0;
    for (const st of T.allSpaceShots) {
      const dt = t - st;
      if (dt >= 0 && dt < 0.07) flashAmt = Math.max(flashAmt, 1 - dt / 0.07);
    }
    l.ptA.color.setHex(0xffb868);
    l.ptA.intensity = flashAmt * 14;
    l.ptA.distance = 3.5;
    l.ptA.decay = 2;
    l.ptA.position.copy(muzzleWorld);

    // soft group face illumination (helmet interior / station bounce feel) in front of photo group
    l.ptC.color.setHex(0xfff0dc);
    l.ptC.intensity = 14;
    l.ptC.distance = 48;
    l.ptC.decay = 1.6;
    l.ptC.position.set(GROUP_CENTER.x, GROUP_CENTER.y + 4, GROUP_CENTER.z + 16);
  }

  return { group, sunDir, floatScope, floatGlove, muzzleWorld, firefly, limPoints: { tangent: LIMB_POINT }, bulletPosition, update, lights };
}


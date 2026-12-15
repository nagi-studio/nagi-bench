import * as THREE from "three";
import {
  createFigure,
  voxelSphere,
  voxelMaterial,
  applyPose,
  lerpPose,
  float,
  type Figure,
  type Pose,
} from "@agentbench/voxel-kit";
import {
  addBeam,
  addBox,
  addDirLight,
  addPointLight,
  clamp,
  clamp01,
  easeInOut,
  easeOutCubic,
  fbm3,
  hash3,
  jitterHex,
  keyframes,
  lerp,
  makeGlowPlane,
  mat,
  matBasic,
  matEmissive,
  mulberry32,
  particleMaterial,
  seg,
  smooth,
  smoother,
  VoxelParticles,
  UNIT_BOX,
  TAU,
} from "../lib/util";
import {
  FACES,
  crackedEvaBody,
  officerEvaClearSkins,
  officerEvaSkins,
  targetEvaSkins,
  zhangEvaSkins,
  type FaceCfg,
} from "../lib/skins";
import {
  attachBackpack,
  attachHipPouch,
  createPistolRig,
  makeFloatingGlove,
  makeFloatingMag,
  setScopeInstall,
  setThruster,
  type BackpackRig,
  type PistolRig,
} from "../lib/props";
import {
  EMERGE_FLIGHT,
  EMERGE_STAGGER,
  EMERGE_START,
  FIRE_SCHEDULE,
  HATCH_GREEN_TIME,
  HATCH_OPEN_START,
  IMPACT_EVENTS,
  IMPACT_TIME,
  RETREAT_START,
  VISOR_CLEAR_STAGGER,
  VISOR_CLEAR_START,
} from "../timeline";

export type OrbitMode = "none" | "title" | "elevator" | "shipyard" | "orbit" | "coda" | "credits";

export const EARTH_RADIUS = 42 * 0.358; // ≈ 15.036 world units
export const ORBIT_EARTH_CENTER = new THREE.Vector3(0, -13.5, -10);
export const ELEVATOR_EARTH_CENTER = new THREE.Vector3(0, -16.5, -12);
export const SHIPYARD_EARTH_CENTER = new THREE.Vector3(0, -22.5, -30);
export const HUANGHE_POS = new THREE.Vector3(-11.5, 9.2, -30);
export const HATCH_EXIT = new THREE.Vector3(-7.82, 7.55, -27.65);

const EARTH_VOX = 0.358;
const EARTH_RV = 42;
const EARTH_SPAN = EARTH_RV * 2;

/** Planet-scale continent / ocean / cloud field. Pure function of voxel coordinates. */
function earthVoxelColor(x: number, y: number, z: number): number {
  const px = (x + 0.5 - EARTH_SPAN / 2) / EARTH_RV;
  const py = (y + 0.5 - EARTH_SPAN / 2) / EARTH_RV;
  const pz = (z + 0.5 - EARTH_SPAN / 2) / EARTH_RV;
  const n = fbm3(px * 2.45 + 3.1, py * 2.45 + 1.3, pz * 2.45 + 5.7, 4, 13);
  let h = n + 0.085 * Math.sin(px * 4.6 + 1.2) * Math.cos(pz * 4.0 - 0.6) + 0.045 * Math.cos(py * 5.0 + pz * 3.0);
  h += 0.06 * (hash3(x + 3, y, z + 7) - 0.5);
  const cloud = fbm3(px * 4.4 + 7.7, py * 4.4 + 2.2, pz * 4.4 + 1.1, 3, 41);
  const r = hash3(x + 11, y + 5, z + 2);

  // polar ice
  if (Math.abs(py) > 0.815 + (h - 0.5) * 0.16) {
    return r < 0.25 ? 0xc7d8e2 : r < 0.6 ? 0xe7f0f4 : 0xd8e6ec;
  }
  let col: number;
  if (h > 0.535) {
    // land: coast → forest → highland → desert belts
    const lat = Math.abs(py);
    if (lat < 0.22 && h > 0.57) col = r < 0.4 ? 0x6e7d46 : r < 0.75 ? 0x8f8356 : 0x5e7442;
    else if (h > 0.615) col = r < 0.45 ? 0x7e7d6f : r < 0.8 ? 0x8e8a7c : 0x6b6b5c;
    else col = r < 0.3 ? 0x2f6f53 : r < 0.62 ? 0x3f7f58 : r < 0.86 ? 0x4d8654 : 0x6a8a4f;
    if (py > 0.6 && h < 0.61) col = r < 0.5 ? 0x6d7f5a : 0x7a8b63;
  } else {
    const shallow = h > 0.5;
    col = shallow
      ? r < 0.45 ? 0x1e6d92 : r < 0.8 ? 0x1a6088 : 0x237a9a
      : r < 0.35 ? 0x0c3563 : r < 0.7 ? 0x10467b : r < 0.9 ? 0x15538b : 0x0c3a6d;
  }
  // cloud cover — chunky white bands
  if (cloud > 0.625 && py > -0.72) {
    const c = r < 0.5 ? 0xd3e0e7 : r < 0.85 ? 0xb8cedb : 0xe4edf1;
    if (r > 0.12) col = c;
  }
  return jitterHex(col, 0.06, () => r);
}

interface Member {
  fig: Figure;
  rig: BackpackRig;
  home: THREE.Vector3;
  row: number;
  col: number;
  index: number;
  phase: number;
  target?: 0 | 1 | 2;
  hitEvent?: number;
  hitTime?: number;
  helperFor?: number;
  pairDepart?: number;
  pairArrive?: number;
  helperStage?: THREE.Vector3;
  helperSide?: number;
  partnerHelper?: Member;
  exitStart: number;
  arrive: number;
  clearTime: number;
  opaqueBody: THREE.Texture;
  clearBody: THREE.Texture;
  crackedBody?: THREE.Texture;
  clothes: THREE.Texture;
  state: "hidden" | "opaque" | "clear" | "cracked";
  lastVisible: boolean;
}

interface Row {
  count: number;
  y: number;
  z: number;
  x0: number;
  step: number;
}

const FORMATION_ROWS: Row[] = [
  { count: 9, y: 4.82, z: -8.85, x0: -2.0, step: 0.5 },
  { count: 11, y: 5.78, z: -9.75, x0: -2.5, step: 0.5 },
  { count: 10, y: 6.72, z: -10.65, x0: -2.25, step: 0.5 },
];

export const TARGET_INDICES = [3, 4, 5]; // front row, dead centre
export const BYSTANDER_INDICES = [11 + 2, 20 + 7]; // row 2 col 2, row 3 col 7

function photoPose(t: number, phase: number, still = 1): Pose {
  const a = Math.sin(t * 0.54 + phase);
  const b = Math.sin(t * 0.37 + phase * 1.6);
  const c = Math.cos(t * 0.44 + phase * 0.7);
  return {
    hips: [-0.04 + a * 0.025 * still, b * 0.07 * still, c * 0.02 * still],
    neck: [0.02 + a * 0.03 * still, b * 0.1 * still, 0],
    armR: [-0.18 + a * 0.06 * still, 0.02, 0.22 + b * 0.05 * still],
    armL: [-0.18 + a * 0.06 * still, -0.02, -0.22 - b * 0.05 * still],
    legR: [-0.1 + b * 0.04 * still, 0, 0.07],
    legL: [-0.07 + c * 0.04 * still, 0, -0.07],
    lift: a * 0.22 * still,
  };
}

function travelPose(t: number, phase: number): Pose {
  const a = Math.sin(t * 1.1 + phase);
  return {
    hips: [-0.32, a * 0.06, 0],
    neck: [0.14, 0, 0],
    armR: [0.28 + a * 0.06, 0, 0.34],
    armL: [0.24 + a * 0.06, 0, -0.3],
    legR: [0.18 + a * 0.05, 0, 0.04],
    legL: [0.1 - a * 0.05, 0, -0.04],
    lift: 0,
  };
}

function hitRecoilPose(t: number, phase: number): Pose {
  const k = Math.exp(-Math.max(0, t) * 0.8);
  const s1 = Math.sin(t * 8.5 + phase);
  const s2 = Math.sin(t * 6.3 + phase * 1.7);
  return {
    hips: [-0.28 - 0.2 * k, 0.16 * s2, 0.14 + 0.1 * s1],
    neck: [-0.28 - 0.12 * k, 0.22 * s2, 0.12 * s1],
    armR: [-2.15 + 0.25 * s1, 0.1, 0.72 + 0.1 * s2],
    armL: [-1.85 + 0.28 * s2, -0.1, -0.88 - 0.1 * s1],
    legR: [-0.46 + 0.18 * s1, 0, 0.2],
    legL: [-0.2 + 0.2 * s2, 0, -0.18],
    lift: 0.2 * s1,
  };
}

function limpPose(t: number, phase: number): Pose {
  const a = Math.sin(t * 0.9 + phase);
  return {
    hips: [-0.22 + a * 0.05, 0.1 * a, 0.16],
    neck: [-0.3 + 0.08 * a, 0.3, 0.15],
    armR: [-1.9 + 0.15 * a, 0.2, 0.62],
    armL: [-1.35 + 0.15 * a, -0.25, -0.55],
    legR: [-0.34 + 0.1 * a, 0, 0.16],
    legL: [-0.12 - 0.1 * a, 0, -0.18],
    lift: 0.1 * a,
  };
}

function bezier(a: THREE.Vector3, ctrl: THREE.Vector3, b: THREE.Vector3, s: number, out: THREE.Vector3): THREE.Vector3 {
  const u = 1 - s;
  out.set(
    u * u * a.x + 2 * u * s * ctrl.x + s * s * b.x,
    u * u * a.y + 2 * u * s * ctrl.y + s * s * b.y,
    u * u * a.z + 2 * u * s * ctrl.z + s * s * b.z,
  );
  return out;
}

export class OrbitSet {
  readonly group = new THREE.Group();
  /** everything in space: earth, sun, stars, station, formation, Zhang */
  readonly spaceRoot = new THREE.Group();
  mode: OrbitMode = "none";

  /* backdrop */
  readonly earthGroup = new THREE.Group();
  readonly earthMesh: THREE.Mesh;
  readonly earthAtmo: THREE.Mesh;
  readonly sunGroup = new THREE.Group();
  readonly rimGroup = new THREE.Group();
  readonly stars: THREE.Points;
  readonly starsBright: THREE.Points;
  private sunLight: THREE.DirectionalLight;
  private fillLight: THREE.DirectionalLight;
  private hemi: THREE.HemisphereLight;
  private sunGlow1: THREE.Mesh;
  private sunGlow2: THREE.Mesh;

  /* act II sets */
  readonly elevatorGroup = new THREE.Group();
  readonly climber = new THREE.Group();
  readonly shipyardGroup = new THREE.Group();
  private weldLights: THREE.PointLight[] = [];
  private weldGlows: THREE.Mesh[] = [];
  private sparkParticles: VoxelParticles;
  private weldTimes = [112.8, 114.75, 116.95, 119.25];

  /* Huanghe station */
  readonly huangheGroup = new THREE.Group();
  readonly tetherOrbit = new THREE.Group();
  private doorL!: THREE.Mesh;
  private doorR!: THREE.Mesh;
  private beaconMat!: THREE.MeshBasicMaterial;
  private hatchLight!: THREE.PointLight;
  private hatchCenterLocal = new THREE.Vector3(3.606, -1.615, 1.76);

  /* formation */
  readonly members: Member[] = [];
  readonly targetPoints: THREE.Vector3[] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  private targetMembers: Member[] = [];
  private gasParticles: VoxelParticles;
  private crystalParticles: VoxelParticles;
  private exitPuffs: VoxelParticles;

  /* Zhang in EVA */
  zhangFig!: Figure;
  zhangRig!: BackpackRig;
  pistol!: PistolRig;
  gloveProp!: THREE.Group;
  handScope!: THREE.Group;
  readonly spareMags: THREE.Group[] = [];
  private zhangRemovedClothes!: THREE.Texture;
  private zhangNormalClothes!: THREE.Texture;
  private zhangGloveOn = true;

  /* bullets + distant base + title meteor */
  readonly bullets: THREE.Mesh[] = [];
  readonly firstBase = new THREE.Group();
  readonly titleMeteor = new THREE.Group();
  readonly marks = {
    zhangHome: new THREE.Vector3(5.9, 5.08, 4.8),
  };

  constructor() {
    this.group.name = "set:orbit";
    this.group.add(this.spaceRoot);
    this.spaceRoot.add(this.earthGroup, this.sunGroup, this.rimGroup);

    /* ————— stars ————— */
    const starGeo = new THREE.BufferGeometry();
    const starCount = 1700;
    const pos = new Float32Array(starCount * 3);
    const col = new Float32Array(starCount * 3);
    const rng = mulberry32(12345);
    const c = new THREE.Color();
    for (let i = 0; i < starCount; i++) {
      const u = rng() * 2 - 1;
      const a = rng() * TAU;
      const r = Math.sqrt(1 - u * u);
      const dist = 260 + rng() * 90;
      pos[i * 3] = Math.cos(a) * r * dist;
      pos[i * 3 + 1] = u * dist;
      pos[i * 3 + 2] = Math.sin(a) * r * dist;
      const t = rng();
      c.setHex(t < 0.55 ? 0xdfe8ff : t < 0.8 ? 0xffffff : t < 0.93 ? 0xffd9b0 : 0x9ec4ff);
      c.multiplyScalar(0.45 + rng() * 0.55);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const starMat = new THREE.PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false });
    this.stars = new THREE.Points(starGeo, starMat);
    this.stars.frustumCulled = false;
    this.stars.renderOrder = -10;
    this.spaceRoot.add(this.stars);

    // a second layer of brighter, larger square stars
    const brightGeo = new THREE.BufferGeometry();
    const bn = 150;
    const bp = new Float32Array(bn * 3);
    const bc = new Float32Array(bn * 3);
    for (let i = 0; i < bn; i++) {
      const u = rng() * 2 - 1;
      const a = rng() * TAU;
      const r = Math.sqrt(1 - u * u);
      const dist = 270 + rng() * 70;
      bp[i * 3] = Math.cos(a) * r * dist;
      bp[i * 3 + 1] = u * dist;
      bp[i * 3 + 2] = Math.sin(a) * r * dist;
      c.setHex(rng() < 0.6 ? 0xffffff : rng() < 0.5 ? 0xbcd7ff : 0xffe1bc);
      c.multiplyScalar(0.6 + rng() * 0.4);
      bc[i * 3] = c.r;
      bc[i * 3 + 1] = c.g;
      bc[i * 3 + 2] = c.b;
    }
    brightGeo.setAttribute("position", new THREE.BufferAttribute(bp, 3));
    brightGeo.setAttribute("color", new THREE.BufferAttribute(bc, 3));
    const brightMat = new THREE.PointsMaterial({ size: 3.2, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.92, depthWrite: false });
    this.starsBright = new THREE.Points(brightGeo, brightMat);
    this.starsBright.frustumCulled = false;
    this.starsBright.renderOrder = -9;
    this.spaceRoot.add(this.starsBright);

    /* ————— Earth ————— */
    const earthGeo = voxelSphere(EARTH_RV, (x, y, z) => earthVoxelColor(x, y, z), { voxel: EARTH_VOX });
    this.earthMesh = new THREE.Mesh(earthGeo, voxelMaterial({ roughness: 0.9, metalness: 0.02 }));
    this.earthGroup.add(this.earthMesh);
    // thin blocky atmospheric haze: back hemisphere only, so it halos the limb without washing out the disk
    const atmoRV = 46;
    const atmoGeo = voxelSphere(
      atmoRV,
      (x, y, z) => {
        const px = (x + 0.5 - atmoRV) / atmoRV;
        const py = (y + 0.5 - atmoRV) / atmoRV;
        const pz = (z + 0.5 - atmoRV) / atmoRV;
        const dVox = Math.sqrt(px * px + py * py + pz * pz) * atmoRV;
        if (dVox < 43.0 || dVox > 45.7) return null;
        if (z + 0.5 - atmoRV > 0.5) return null; // back side only
        const h = hash3(x + 9, y + 1, z + 5);
        if (h < 0.22) return null;
        return h < 0.5 ? 0x3468c8 : h < 0.82 ? 0x4f8be2 : 0x7cb0f0;
      },
      { voxel: EARTH_VOX },
    );
    this.earthAtmo = new THREE.Mesh(
      atmoGeo,
      new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    this.earthGroup.add(this.earthAtmo);
    this.earthGroup.position.copy(ORBIT_EARTH_CENTER);

    /* ————— Sun (a blocky star with layered pixel glow) ————— */
    const sunGeo = voxelSphere(5, (x, y, z) => (x + y + z > 8 ? 0xfff3cf : 0xffd38a), { voxel: 0.5 });
    const sunMesh = new THREE.Mesh(sunGeo, new THREE.MeshBasicMaterial({ vertexColors: true }));
    this.sunGroup.add(sunMesh);
    this.sunGlow1 = makeGlowPlane(13, 0xffc470, 0.72);
    this.sunGlow1.position.z = -0.6;
    this.sunGlow2 = makeGlowPlane(27, 0xff9a4a, 0.2);
    this.sunGlow2.position.z = -1.2;
    this.sunGroup.add(this.sunGlow2, this.sunGlow1);
    this.sunGroup.position.set(9.5, 0.2, -62);

    // a thin ring of embers around Earth for the coda ("a ring on Earth")
    {
      const n = 46;
      const ringMatBase = new THREE.MeshBasicMaterial({ color: 0xffc47a, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU;
        const facing = Math.max(0, Math.cos(a + 0.36));
        const m = new THREE.Mesh(UNIT_BOX, ringMatBase.clone());
        (m.material as THREE.MeshBasicMaterial).opacity = 0.1 + 0.9 * facing * facing;
        (m.material as THREE.MeshBasicMaterial).color.setHex(facing > 0.55 ? 0xffe3ac : 0xffa25c);
        m.scale.set(0.4, 0.07, 0.09);
        m.position.set(Math.cos(a), Math.sin(a), 0);
        m.rotation.z = a + Math.PI / 2;
        this.rimGroup.add(m);
      }
      this.rimGroup.visible = false;
    }

    /* ————— lights ————— */
    this.sunLight = addDirLight(this.spaceRoot, 0xffcc9e, 2.55, [20, 10, 25]);
    this.fillLight = addDirLight(this.spaceRoot, 0x9fc2ff, 1.25, [-18, 8, 20]);
    this.hemi = new THREE.HemisphereLight(0x7a95c8, 0x0c111c, 0.58);
    this.spaceRoot.add(this.hemi);

    /* ————— particles used across orbit scenes ————— */
    this.sparkParticles = new VoxelParticles(
      this.shipyardGroup,
      180,
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    this.buildShipyard();

    this.exitPuffs = new VoxelParticles(
      this.spaceRoot,
      170,
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.34, depthWrite: false }),
    );
    this.gasParticles = new VoxelParticles(
      this.spaceRoot,
      300,
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false }),
    );
    this.crystalParticles = new VoxelParticles(
      this.spaceRoot,
      220,
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false }),
    );

    this.buildElevator();
    this.buildHuanghe();
    this.buildZhang();
    this.buildBullets();
    this.buildFirstBase();
    this.buildTitleMeteor();
    this.buildFormation();

    this.setAllVisible(false);
  }

  /* ————————————————————————————— construction: elevator ————————————————————————————— */

  private buildElevator(): void {
    const g = this.elevatorGroup;
    g.name = "space:elevator";
    // tether
    addBeam(g, mat(0x8093a6, { roughness: 0.5, metalness: 0.55 }), [0, -1.46, -12], [0, 58, -12], 0.2, 0.2);
    const lightWarm = matEmissive(0xffcf8c, 2.2);
    const lightCool = matEmissive(0x9fe8f3, 2.1);
    for (let i = 0; i < 15; i++) {
      addBox(g, i % 3 === 0 ? lightWarm : lightCool, [0.26, 0.14, 0.26], [0, 3.5 + i * 3.7, -12]);
      addBox(g, mat(0x3e4a57, { roughness: 0.5, metalness: 0.4 }), [0.46, 0.3, 0.46], [0, 3.5 + i * 3.7, -12]);
    }
    // a far tinier shipyard skeleton in the distance, to suggest scale
    const far = new THREE.Group();
    far.position.set(17, 15, -46);
    far.rotation.y = -0.3;
    g.add(far);
    const farMat = mat(0x3a4654, { roughness: 0.7, metalness: 0.3 });
    for (const [sx, sy, sz, x, y, z] of [
      [8, 0.2, 0.2, 0, 1.6, 1.2],
      [8, 0.2, 0.2, 0, -1.6, 1.2],
      [8, 0.2, 0.2, 0, 1.6, -1.2],
      [8, 0.2, 0.2, 0, -1.6, -1.2],
      [0.22, 4, 0.22, -4, 0, 1.2],
      [0.22, 4, 0.22, -4, 0, -1.2],
      [0.22, 4, 0.22, 0, 0, 1.2],
      [0.22, 4, 0.22, 0, 0, -1.2],
      [0.22, 4, 0.22, 4, 0, 1.2],
      [0.22, 4, 0.22, 4, 0, -1.2],
      [0.18, 0.18, 2.8, -4, 1.6, 0],
      [0.18, 0.18, 2.8, 0, 1.6, 0],
      [0.18, 0.18, 2.8, 4, 1.6, 0],
    ] as Array<[number, number, number, number, number, number]>) {
      addBox(far, farMat, [sx, sy, sz], [x, y, z]);
    }
    addBox(far, matEmissive(0xffd18b, 2.0), [0.35, 0.35, 0.35], [1.5, 2.1, 1.35]);

    // mini Huanghe wheel far above on the tether (counterweight / station)
    const mini = new THREE.Group();
    mini.position.set(0, 26.6, -12);
    mini.scale.setScalar(0.62);
    g.add(mini);
    const hullA = mat(0x4a5764, { roughness: 0.55, metalness: 0.45 });
    const hullB = mat(0x62707c, { roughness: 0.55, metalness: 0.4 });
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * TAU;
      addBox(mini, i % 2 ? hullA : hullB, [1.04, 0.86, 0.9], [Math.cos(a) * 4, Math.sin(a) * 4, 0], { rz: a + Math.PI / 2 });
      if (i % 2 === 0) addBox(mini, i % 4 === 0 ? lightWarm : lightCool, [0.36, 0.1, 0.1], [Math.cos(a) * 4.3, Math.sin(a) * 4.3, 0.38], { rz: a + Math.PI / 2 });
      if (i % 3 === 0) addBox(mini, matEmissive(0xffce8c, 1.8), [0.34, 0.12, 0.04], [Math.cos(a) * 4, Math.sin(a) * 4, 0.38], { rz: a + Math.PI / 2 });
    }
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU + 0.3;
      addBeam(mini, hullB, [Math.cos(a) * 0.7, Math.sin(a) * 0.7, 0], [Math.cos(a) * 4, Math.sin(a) * 4, 0], 0.2, 0.24);
    }
    addBox(mini, hullA, [1.7, 1.7, 1.9], [0, 0, 0]);
    addBox(mini, matEmissive(0xbfeaf2, 1.6), [0.7, 0.16, 0.1], [0, 0.3, 0.99]);
    addBox(mini, matEmissive(0xffd28c, 1.9), [0.16, 0.7, 0.1], [0.3, 0, 0.99]);

    // climber car
    g.add(this.climber);
    const white = mat(0xe1e8ec, { roughness: 0.55, metalness: 0.15 });
    const blue = mat(0x3a7fa8, { roughness: 0.5, metalness: 0.25 });
    const dark = mat(0x252c33, { roughness: 0.5, metalness: 0.4 });
    addBox(this.climber, white, [2.0, 3.2, 1.8], [0.85, 0, 0.15], { cast: false });
    addBox(this.climber, white, [2.2, 0.5, 2.0], [0.85, 1.5, 0.15]);
    addBox(this.climber, blue, [2.04, 0.42, 1.84], [0.85, -0.55, 0.15]);
    addBox(this.climber, dark, [2.6, 0.8, 0.8], [0.15, 0, 0]);
    addBox(this.climber, dark, [0.5, 0.7, 1.3], [1.85, 1.0, 0.15]);
    addBox(this.climber, dark, [0.5, 0.7, 1.3], [1.85, -1.0, 0.15]);
    // warm windows
    for (let r = 0; r < 2; r++) {
      for (let cc = 0; cc < 3; cc++) {
        addBox(this.climber, matEmissive(0xffd18b, 2.0), [0.42, 0.42, 0.04], [0.24 + cc * 0.6, 0.48 - r * 0.78, 1.06]);
      }
    }
    addBox(this.climber, matEmissive(0x8fe6f0, 2.2), [1.3, 0.12, 0.05], [0.85, 1.7, 1.02]);
    addPointLight(this.climber, 0xffd9a6, 22, 8, [0.85, 0.2, 1.6], { decay: 2 });
    this.climber.scale.setScalar(1.28);
    this.climber.position.set(0, 8.5, -12);

    this.group.add(this.elevatorGroup);
  }

  /* ————————————————————————————— construction: shipyard ————————————————————————————— */

  private buildShipyard(): void {
    const g = this.shipyardGroup;
    g.name = "space:shipyard";
    g.position.set(0, 7.2, -22);
    g.rotation.y = -0.24;

    const dark = mat(0x37434f, { roughness: 0.6, metalness: 0.45 });
    const mid = mat(0x53616d, { roughness: 0.58, metalness: 0.42 });
    const light = mat(0x7a8892, { roughness: 0.56, metalness: 0.4 });
    const plate = mat(0x2c3945, { roughness: 0.6, metalness: 0.42 });
    const rust = mat(0x6a4937, { roughness: 0.8, metalness: 0.25 });
    const warmLight = matEmissive(0xffcc86, 2.0);
    const coolLight = matEmissive(0xa8e5f0, 1.9);
    const redLight = matEmissive(0xff5a45, 2.4);

    const X0 = -10.5;
    const X1 = 10.5;
    const CORNERS: Array<[number, number]> = [
      [3.5, 3.1],
      [3.5, -3.1],
      [-3.5, 3.1],
      [-3.5, -3.1],
    ];
    // longitudinal keel beams
    for (const [y, z] of CORNERS) {
      addBeam(g, mid, [X0, y, z], [X1, y, z], 0.34, 0.34);
    }
    addBeam(g, dark, [X0, -2.3, 0], [X1, -2.3, 0], 0.46, 0.56);

    // ribs (the "skeleton of a behemoth")
    const ribXs = [-9.2, -6.4, -3.6, -0.8, 2.0, 4.8, 7.6, 9.8];
    for (const x of ribXs) {
      // side columns
      addBeam(g, mid, [x, -3.5, 3.1], [x, 3.5, 3.1], 0.26, 0.28);
      addBeam(g, mid, [x, -3.5, -3.1], [x, 3.5, -3.1], 0.26, 0.28);
      // top arch corners
      addBeam(g, light, [x, 3.5, 3.1], [x, 4.7, 1.5], 0.24, 0.26);
      addBeam(g, light, [x, 3.5, -3.1], [x, 4.7, -1.5], 0.24, 0.26);
      addBeam(g, light, [x, 4.7, 1.5], [x, 4.7, -1.5], 0.24, 0.26);
      // bottom cross members
      addBeam(g, mid, [x, -3.5, 3.1], [x, -3.5, -3.1], 0.22, 0.24);
      addBeam(g, dark, [x, 3.5, 3.1], [x, 3.5, -3.1], 0.18, 0.2);
      // little hazard / work lamps
      if (ribXs.indexOf(x) % 2 === 0) addBox(g, warmLight, [0.18, 0.18, 0.18], [x, 4.95, 1.5]);
      else addBox(g, coolLight, [0.18, 0.18, 0.18], [x, 4.95, -1.5]);
    }
    // diagonal cross-bracing
    const rng = mulberry32(303);
    const sideZ = [3.12, -3.12];
    for (let i = 0; i < ribXs.length - 1; i++) {
      const xa = ribXs[i];
      const xb = ribXs[i + 1];
      for (const z of sideZ) {
        addBeam(g, light, [xa, -3.4, z], [xb, 3.4, z], 0.12, 0.14);
        addBeam(g, mid, [xa, 3.4, z], [xb, -3.4, z], 0.12, 0.14);
      }
      addBeam(g, light, [xa, 4.68, 1.45], [xb, 4.68, -1.45], 0.11, 0.12);
      addBeam(g, mid, [xa, 4.68, -1.45], [xb, 4.68, 1.45], 0.11, 0.12);
    }
    // partial hull plating on the left third
    for (let i = 0; i < 7; i++) {
      const px = -9.9 + i * 1.1;
      const sidePlate = addBox(g, i === 2 ? rust : plate, [1.02, 3.4, 0.1], [px, 0.1, 3.26], {});
      sidePlate.rotation.x = 0.01;
      addBox(g, i === 4 ? rust : plate, [1.02, 2.6, 0.1], [px, -0.1, -3.26], {});
      if (i < 5) {
        addBox(g, plate, [1.04, 0.1, 4.8], [px, -3.62, 0], {});
        addBox(g, i % 2 ? rust : plate, [1.02, 0.1, 2.9], [px, 4.8, 0], {});
      }
    }
    // bow panels (blocky nose cap under construction)
    addBox(g, plate, [1.7, 3.0, 3.6], [-11.2, 2.0, 0]);
    addBox(g, rust, [1.1, 2.2, 2.6], [-11.9, 0.5, 0]);
    addBox(g, plate, [2.2, 1.4, 2.2], [-10.6, -2.6, 0]);

    // engine bells (right, unfinished)
    addBox(g, dark, [1.0, 1.6, 1.6], [10.9, 1.9, 0]);
    addBox(g, dark, [1.0, 1.6, 1.6], [10.9, -0.4, 0]);
    addBox(g, light, [0.4, 0.4, 0.4], [11.55, 1.9, 0]);
    addBox(g, light, [0.4, 0.4, 0.4], [11.55, -0.4, 0]);
    addBox(g, rust, [0.9, 2.6, 2.2], [10.5, 2.7, 0]);
    // stacked loose panels
    addBox(g, plate, [2.4, 0.12, 2.2], [-2.4, 5.0, -0.2], { rz: 0.2 });
    addBox(g, rust, [1.8, 0.1, 1.6], [0.4, 5.3, -0.5], { rz: -0.15 });

    // scaffold towers
    for (const tx of [-2.0, 4.6]) {
      addBeam(g, dark, [tx, 4.8, 2.2], [tx, 8.4, 2.2], 0.14, 0.14);
      addBeam(g, dark, [tx + 1.0, 4.8, 2.2], [tx + 1.0, 8.4, 2.2], 0.14, 0.14);
      for (let yy = 5.4; yy < 8.4; yy += 0.9) addBeam(g, light, [tx, yy, 2.2], [tx + 1.0, yy, 2.2], 0.09, 0.09);
      addBeam(g, mid, [tx, 5.4, 2.2], [tx + 1.0, 6.3, 2.2], 0.07, 0.07);
      addBox(g, redLight, [0.16, 0.16, 0.16], [tx + 0.5, 8.55, 2.2]);
    }

    // tiny EVA construction workers
    const workerWhite = mat(0xe6edf0, { roughness: 0.7 });
    const workerSpots: Array<[number, number, number, number]> = [
      [-2.6, 5.4, 1.9, 0.4],
      [1.2, 5.6, 2.0, 0.2],
      [5.4, 4.3, 3.5, -0.4],
      [-6.0, 4.9, 2.0, 0.1],
      [7.8, 3.8, 3.3, 0.5],
    ];
    for (const [wx, wy, wz, ry] of workerSpots) {
      const w = new THREE.Group();
      w.position.set(wx, wy, wz);
      w.rotation.y = ry;
      addBox(w, workerWhite, [0.34, 0.5, 0.24], [0, 0, 0]);
      addBox(w, workerWhite, [0.28, 0.28, 0.28], [0, 0.42, 0]);
      addBox(w, workerWhite, [0.14, 0.5, 0.18], [-0.11, -0.48, 0]);
      addBox(w, workerWhite, [0.14, 0.5, 0.18], [0.11, -0.48, 0]);
      addBox(w, workerWhite, [0.12, 0.42, 0.16], [-0.25, 0.02, 0.1], { rx: -0.8 });
      addBox(w, workerWhite, [0.12, 0.42, 0.16], [0.25, 0.02, 0.1], { rx: -0.8 });
      addBox(w, matEmissive(0xffd08c, 2.4), [0.14, 0.14, 0.14], [0.2, -0.4, 0.18]);
      if (rng() < 0.8) addBox(w, matEmissive(0xffe2b5, 2.0), [0.12, 0.06, 0.06], [0, 0.44, 0.15]);
      g.add(w);
    }

    // welding sites & light rigs
    const weldSites: Array<[number, number, number]> = [
      [-2.0, 5.15, 2.0],
      [4.2, 4.6, 1.9],
      [-6.3, 4.9, 2.05],
      [7.4, 3.9, 3.35],
    ];
    for (let i = 0; i < weldSites.length; i++) {
      const [wx, wy, wz] = weldSites[i];
      const pl = new THREE.PointLight(0xcfe8ff, 0, 12, 2);
      pl.position.set(wx, wy, wz + 0.3);
      g.add(pl);
      this.weldLights.push(pl);
      const glow = makeGlowPlane(2.4, 0xcfe8ff, 0);
      glow.position.set(wx, wy, wz + 0.25);
      g.add(glow);
      this.weldGlows.push(glow);
    }
    // sparks scheduled at the four welding cues
    for (let k = 0; k < this.weldTimes.length; k++) {
      const siteA = weldSites[k % 2 === 0 ? 0 : 1];
      const siteB = weldSites[k % 2 === 0 ? 2 : 3];
      for (const site of [siteA, siteB]) {
        for (let j = 0; j < 15; j++) {
          const r = mulberry32(k * 100 + j * 7 + Math.floor(site[0] * 10));
          const a = r() * TAU;
          const sp = 0.8 + r() * 1.8;
          this.sparkParticles.add({
            origin: [site[0] + (r() - 0.5) * 0.2, site[1] + (r() - 0.5) * 0.15, site[2] + 0.15],
            velocity: [Math.cos(a) * sp, Math.sin(a) * sp + 0.3, 0.3 + r() * 0.8],
            birth: this.weldTimes[k] + r() * 0.3,
            life: 0.5 + r() * 0.9,
            size: 0.04 + r() * 0.055,
            color: r() < 0.35 ? 0xfff4cf : r() < 0.75 ? 0xffc273 : 0xb9e6ff,
            spin: [r() * 5, r() * 5, r() * 5],
            tail: 0.35,
          });
        }
      }
    }
    // extra slow embers seeded before 112 so seeking into the shot still shows some drift
    for (let j = 0; j < 26; j++) {
      const r = mulberry32(880 + j * 3);
      const site = weldSites[j % weldSites.length];
      this.sparkParticles.add({
        origin: [site[0], site[1], site[2] + 0.2],
        velocity: [(r() - 0.5) * 0.8, (r() - 0.5) * 0.8 + 0.1, 0.2 + r() * 0.4],
        birth: 111.2 + r() * 0.9,
        life: 1.2 + r() * 1.2,
        size: 0.035 + r() * 0.035,
        color: 0xffd08a,
        tail: 0.3,
      });
    }

    this.group.add(g);
  }

  /* ————————————————————————————— construction: Huanghe wheel ————————————————————————————— */

  private buildHuanghe(): void {
    const g = this.huangheGroup;
    g.name = "space:huanghe";
    g.position.copy(HUANGHE_POS);
    const hullA = mat(0x4a5764, { roughness: 0.56, metalness: 0.45 });
    const hullB = mat(0x5f6d79, { roughness: 0.54, metalness: 0.42 });
    const hullC = mat(0x3a4652, { roughness: 0.6, metalness: 0.45 });
    const trim = mat(0x8a97a1, { roughness: 0.5, metalness: 0.45 });
    const dark = mat(0x222a32, { roughness: 0.6, metalness: 0.4 });
    const warm = matEmissive(0xffd18c, 2.1);
    const cool = matEmissive(0xa7e4ee, 1.8);

    const R = 4.0;
    const N = 26;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU;
      const cx = Math.cos(a) * R;
      const cy = Math.sin(a) * R;
      const rz = a + Math.PI / 2;
      addBox(g, i % 3 === 0 ? hullC : i % 2 === 0 ? hullA : hullB, [0.99, 0.74, 0.98], [cx, cy, 0], { rz });
      // outer rim bumper
      addBox(g, trim, [0.56, 0.1, 0.8], [Math.cos(a) * (R + 0.38), Math.sin(a) * (R + 0.38), 0], { rz });
      // rim beacons
      if (i % 2 === 0) {
        addBox(g, i % 4 === 0 ? warm : cool, [0.28, 0.07, 0.16], [Math.cos(a) * (R + 0.46), Math.sin(a) * (R + 0.46), 0.36], { rz });
      }
      // lit window strips
      addBox(g, i % 3 === 0 ? cool : warm, [0.52, 0.11, 0.04], [cx, cy, 0.5], { rz });
      if (i % 4 === 1) addBox(g, i % 8 === 1 ? cool : warm, [0.16, 0.35, 0.04], [cx, cy, -0.5], { rz });
    }
    // inner ring
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU;
      addBox(g, hullC, [0.82, 0.16, 0.5], [Math.cos(a) * 3.0, Math.sin(a) * 3.0, 0], { rz: a + Math.PI / 2 });
    }
    // spokes
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU + 0.2;
      addBeam(g, trim, [Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0], [Math.cos(a) * 3.05, Math.sin(a) * 3.05, 0], 0.22, 0.34);
      const a2 = a + 0.19;
      addBeam(g, hullC, [Math.cos(a2) * 1.15, Math.sin(a2) * 1.15, 0.1], [Math.cos(a2) * 2.85, Math.sin(a2) * 2.85, 0.1], 0.08, 0.12);
    }
    // hub
    addBox(g, hullA, [2.2, 2.2, 2.2], [0, 0, 0]);
    addBox(g, hullB, [1.5, 1.5, 2.6], [0, 0, 0.1]);
    addBox(g, dark, [1.38, 1.38, 0.25], [0, 0, 1.35]);
    addBox(g, warm, [0.6, 0.1, 0.05], [0, 0.25, 1.5]);
    addBox(g, cool, [0.1, 0.48, 0.05], [-0.3, 0, 1.5]);
    addBox(g, warm, [0.1, 0.48, 0.05], [0.3, 0, 1.5]);
    for (const sx of [-1, 1]) addBox(g, trim, [0.38, 0.38, 2.8], [sx * 0.95, sx * 0.95, 0]);
    // antenna mast + dish blocks
    addBox(g, trim, [0.08, 1.8, 0.08], [0.35, 1.8, -0.2]);
    addBox(g, dark, [0.5, 0.22, 0.5], [0.35, 2.5, -0.2]);
    addBox(g, matEmissive(0xff5a45, 2.4), [0.12, 0.12, 0.12], [0.35, 2.74, -0.2]);
    // small radiator fins tucked behind the hub
    for (const sy of [-1, 1]) {
      addBox(g, dark, [1.9, 0.1, 1.4], [1.9, sy * 1.5, -1.2], { rz: sy * 0.25 });
      addBox(g, trim, [2.0, 0.05, 0.12], [1.9, sy * 1.5 + sy * 0.05, -0.5], { rz: sy * 0.25 });
    }

    // airlock module on the lower-right rim
    const hx = 3.606;
    const hy = -1.615;
    addBox(g, hullB, [1.16, 1.14, 1.35], [hx, hy, 0.88], { cast: false });
    addBox(g, trim, [1.24, 0.16, 1.2], [hx, hy + 0.56, 0.85]);
    addBox(g, trim, [1.24, 0.16, 1.2], [hx, hy - 0.56, 0.85]);
    addBox(g, dark, [0.98, 0.98, 0.3], [hx, hy, 1.56]);
    // hatch recess glow behind the doors
    addBox(g, matEmissive(0xffe3b5, 2.6, { roughness: 0.5 }), [0.8, 0.76, 0.06], [hx, hy, 1.64]);
    const doorFrame = addBox(g, mat(0x1b2127, { roughness: 0.55, metalness: 0.45 }), [0.94, 0.9, 0.08], [hx, hy, 1.69]);
    doorFrame.visible = false;
    // sliding doors
    const panelMat = mat(0xc8d2d8, { roughness: 0.5, metalness: 0.3 });
    const stripeMat = matEmissive(0xffb85c, 1.6);
    this.doorL = addBox(g, panelMat, [0.42, 0.74, 0.07], [hx - 0.215, hy, 1.75]);
    this.doorR = addBox(g, panelMat, [0.42, 0.74, 0.07], [hx + 0.215, hy, 1.75]);
    addBox(g, stripeMat, [0.42, 0.06, 0.02], [hx - 0.215, hy - 0.26, 1.795]).visible = true;
    addBox(g, stripeMat, [0.42, 0.06, 0.02], [hx + 0.215, hy - 0.26, 1.795]).visible = true;
    addBox(g, mat(0x22282f, { roughness: 0.5, metalness: 0.4 }), [0.86, 0.08, 0.1], [hx, hy + 0.5, 1.72]);
    // beacon housing + emissive lamp (dedicated material so we can switch red → green)
    addBox(g, dark, [0.3, 0.24, 0.18], [hx, hy + 0.72, 1.73]);
    this.beaconMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 });
    const lamp = new THREE.Mesh(UNIT_BOX, this.beaconMat);
    lamp.scale.set(0.2, 0.14, 0.08);
    lamp.position.set(hx, hy + 0.72, 1.84);
    g.add(lamp);
    // camera mast beside the hatch (tiny dark box) + handrail details
    addBox(g, trim, [0.06, 0.5, 0.06], [hx + 0.68, hy + 0.35, 1.3]);
    addBox(g, dark, [0.18, 0.14, 0.18], [hx + 0.68, hy + 0.64, 1.36]);
    addBox(g, matEmissive(0xff5a45, 2.0), [0.06, 0.06, 0.06], [hx + 0.68, hy + 0.64, 1.47]);
    addBox(g, warm, [0.24, 0.1, 0.04], [hx - 0.56, hy + 0.2, 1.42]);
    addBox(g, warm, [0.24, 0.1, 0.04], [hx + 0.56, hy - 0.12, 1.42]);
    this.hatchLight = addPointLight(g, 0xffe0ba, 9, 8, [hx, hy, 2.7], { decay: 2 });

    this.spaceRoot.add(g);

    // the elevator tether running from the hub down to Earth
    const dir = ORBIT_EARTH_CENTER.clone().sub(HUANGHE_POS);
    const dist = dir.length();
    dir.normalize();
    const surface = ORBIT_EARTH_CENTER.clone().addScaledVector(dir, -EARTH_RADIUS);
    addBeam(this.tetherOrbit, mat(0x7c8c9c, { roughness: 0.5, metalness: 0.5 }), [HUANGHE_POS.x, HUANGHE_POS.y - 1.1, HUANGHE_POS.z], [surface.x, surface.y, surface.z], 0.16, 0.16);
    for (let i = 1; i <= 9; i++) {
      const p = HUANGHE_POS.clone().lerp(surface, i / 10.5);
      addBox(this.tetherOrbit, i % 2 ? warm : cool, [0.26, 0.26, 0.26], [p.x, p.y, p.z]);
    }
    this.spaceRoot.add(this.tetherOrbit);
  }

  /* ————————————————————————————— construction: Zhang EVA ————————————————————————————— */

  private buildZhang(): void {
    const normal = zhangEvaSkins(false);
    const removed = zhangEvaSkins(true);
    this.zhangNormalClothes = normal.clothes;
    this.zhangRemovedClothes = removed.clothes;
    this.zhangFig = createFigure({ body: normal.body, clothes: normal.clothes, heightM: 1.88, arm: "classic" });
    this.zhangFig.root.position.copy(this.marks.zhangHome);
    this.zhangFig.root.rotation.y = -0.15;
    this.spaceRoot.add(this.zhangFig.root);
    this.zhangRig = attachBackpack(this.zhangFig);
    attachHipPouch(this.zhangFig);

    this.handScope = new THREE.Group();
    {
      const sm = mat(0x2b3037, { roughness: 0.35, metalness: 0.7 });
      const sl = matEmissive(0x77d7e4, 1.2, { roughness: 0.25 });
      addBox(this.handScope, sm, [0.62, 0.62, 2.0], [0, 0, 0]);
      addBox(this.handScope, sm, [0.76, 0.76, 0.24], [0, 0, 0.86]);
      addBox(this.handScope, sm, [0.76, 0.76, 0.24], [0, 0, -0.86]);
      addBox(this.handScope, sl, [0.46, 0.46, 0.05], [0, 0, 1.0]);
      addBox(this.handScope, mat(0x14171b, { roughness: 0.5, metalness: 0.45 }), [0.5, 0.3, 0.9], [0, -0.46, 0]);
      this.handScope.position.set(0, -0.45, 0.95);
      this.handScope.rotation.x = -0.15;
      this.handScope.visible = false;
      this.zhangFig.anchors.handR.add(this.handScope);
    }

    this.pistol = createPistolRig();
    this.pistol.group.visible = false;
    this.zhangFig.anchors.handR.add(this.pistol.group);
    setScopeInstall(this.pistol, 0, 0);
    this.pistol.scope.visible = false;

    this.gloveProp = makeFloatingGlove();
    this.gloveProp.visible = false;
    this.gloveProp.scale.setScalar(this.zhangFig.root.scale.x);
    this.spaceRoot.add(this.gloveProp);

    for (let i = 0; i < 2; i++) {
      const mag = makeFloatingMag();
      mag.scale.setScalar(this.zhangFig.root.scale.x);
      mag.visible = false;
      this.spaceRoot.add(mag);
      this.spareMags.push(mag);
    }
    applyPose(this.zhangFig, { ...float(0), armR: [-0.5, 0, 0.3], armL: [-0.4, 0, -0.38] });
  }

  private buildBullets(): void {
    const matBullet = new THREE.MeshBasicMaterial({ color: 0xffe3b0, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    for (let i = 0; i < 30; i++) {
      const m = new THREE.Mesh(UNIT_BOX, matBullet);
      m.visible = false;
      m.frustumCulled = false;
      this.spaceRoot.add(m);
      this.bullets.push(m);
    }
  }

  private buildFirstBase(): void {
    this.firstBase.position.set(28, 5.5, -140);
    this.firstBase.visible = false;
    addBox(this.firstBase, matEmissive(0xb8e8ef, 2.4), [0.7, 0.7, 0.7], [0, 0, 0]);
    addBox(this.firstBase, matEmissive(0xffd08c, 2.2), [0.3, 0.3, 0.3], [1.3, 0.4, 0]);
    addBox(this.firstBase, matEmissive(0xb8e8ef, 1.6), [0.25, 0.25, 0.25], [-1.1, -0.3, 0]);
    const glow = makeGlowPlane(9, 0xcfe8ff, 0.6);
    this.firstBase.add(glow);
    this.spaceRoot.add(this.firstBase);
  }

  private buildTitleMeteor(): void {
    const g = this.titleMeteor;
    g.visible = false;
    const core = matEmissive(0xffc777, 2.8, { roughness: 0.4 });
    const hot = matEmissive(0xfff2ce, 3.2);
    addBox(g, core, [0.34, 0.3, 0.34], [0, 0, 0]);
    addBox(g, hot, [0.2, 0.2, 0.2], [0.14, 0.1, 0.12]);
    addBox(g, core, [0.18, 0.16, 0.2], [-0.2, -0.08, 0.06]);
    for (let i = 1; i <= 16; i++) {
      const f = 1 - i / 18;
      const m = addBox(g, matEmissive(0xffb35c, 1.6, { transparent: true, opacity: 0.5 * f, depthWrite: false, blending: THREE.AdditiveBlending }), [0.22 * f + 0.04, 0.22 * f + 0.04, 0.22 * f + 0.04], [-i * 0.26, i * 0.1, -i * 0.06]);
      m.castShadow = false;
    }
    this.spaceRoot.add(g);
  }

  /* ————————————————————————————— construction: 30-person photo formation ————————————————————————————— */

  private buildFormation(): void {
    const rng = mulberry32(2610);
    let index = 0;
    const homes: THREE.Vector3[] = [];
    // rows
    for (let row = 0; row < FORMATION_ROWS.length; row++) {
      const spec = FORMATION_ROWS[row];
      for (let col = 0; col < spec.count; col++) {
        homes.push(new THREE.Vector3(spec.x0 + col * spec.step, spec.y, spec.z));
      }
    }
    // index map: front row 0..8, second 9..19, third 20..29
    const targetMap = new Map<number, 0 | 1 | 2>();
    targetMap.set(TARGET_INDICES[0], 0);
    targetMap.set(TARGET_INDICES[1], 1);
    targetMap.set(TARGET_INDICES[2], 2);

    const hitMap = new Map<number, number>();
    hitMap.set(TARGET_INDICES[0], 0);
    hitMap.set(TARGET_INDICES[1], 1);
    hitMap.set(TARGET_INDICES[2], 2);
    hitMap.set(BYSTANDER_INDICES[0], 3);
    hitMap.set(BYSTANDER_INDICES[1], 4);
    const hitIndices = [...hitMap.keys()];
    const helperFor = new Map<number, number>();
    const helperCandidates = new Map<number, number>([
      [TARGET_INDICES[0], 2], // front-left neighbour helps the left target
      [TARGET_INDICES[1], 6], // front-right neighbour helps the centre target
      [TARGET_INDICES[2], 8], // far right of front row
      [BYSTANDER_INDICES[0], 14], // row 2 colleague
      [BYSTANDER_INDICES[1], 26], // row 3 colleague
    ]);
    for (const [hitIdx, helperIdx] of helperCandidates) helperFor.set(helperIdx, hitIdx);

    for (let i = 0; i < 30; i++) {
      const row = i < 9 ? 0 : i < 20 ? 1 : 2;
      const col = row === 0 ? i : row === 1 ? i - 9 : i - 20;
      const home = homes[i];
      let fig: Figure;
      let opaqueBody: THREE.Texture;
      let clearBody: THREE.Texture;
      let clothes: THREE.Texture;
      let crackedBody: THREE.Texture | undefined;
      const target = targetMap.get(i);
      const hitEvent = hitMap.get(i);

      if (target !== undefined) {
        const which = target as 0 | 1 | 2;
        const faceKey = which === 0 ? "targetA" : which === 1 ? "targetB" : "targetC";
        const opaque = targetEvaSkins(which, "opaque");
        const clear = targetEvaSkins(which, { face: FACES[faceKey] as FaceCfg });
        const height = which === 0 ? 1.78 : which === 1 ? 1.86 : 1.82;
        fig = createFigure({ body: opaque.body, clothes: opaque.clothes, heightM: height, arm: "classic" });
        opaqueBody = opaque.body;
        clearBody = clear.body;
        clothes = opaque.clothes;
        crackedBody = crackedEvaBody(which, 3 + which * 2).texture;
      } else {
        const variant = (i * 3 + 1) % 5;
        const opaque = officerEvaSkins(variant, "opaque", i % 5);
        const clear = officerEvaClearSkins(variant);
        const heights = [1.72, 1.76, 1.8, 1.83, 1.78, 1.71, 1.85, 1.74, 1.79, 1.81];
        fig = createFigure({ body: opaque.body, clothes: opaque.clothes, heightM: heights[i % heights.length], arm: "classic" });
        opaqueBody = opaque.body;
        clearBody = clear.body;
        clothes = opaque.clothes;
        if (hitEvent !== undefined) crackedBody = crackedEvaBody(i, 20 + i).texture;
      }

      const rig = attachBackpack(fig);
      fig.root.position.copy(home);
      fig.root.visible = false;
      this.spaceRoot.add(fig.root);

      const order = (i * 7 + 3) % 30; // interleave rows so they stream out organically
      const exitStart = EMERGE_START + order * EMERGE_STAGGER;
      const arrive = exitStart + EMERGE_FLIGHT;
      const clearTime = VISOR_CLEAR_START + order * VISOR_CLEAR_STAGGER;

      const member: Member = {
        fig,
        rig,
        home,
        row,
        col,
        index: i,
        phase: rng() * TAU,
        target,
        hitEvent,
        hitTime: hitEvent !== undefined ? IMPACT_EVENTS[hitEvent] : undefined,
        helperFor: helperFor.get(i),
        exitStart,
        arrive,
        clearTime,
        opaqueBody,
        clearBody,
        crackedBody,
        clothes,
        state: "hidden",
        lastVisible: false,
      };
      this.members.push(member);
      if (target !== undefined) this.targetMembers[target] = member;
      if (member.helperFor !== undefined) {
        const hitMember = this.members.find((m) => m.index === member.helperFor);
        // hit member might not exist yet if helper index < hit index; resolve after loop
        void hitMember;
      }
    }

    // resolve helper pairing & pair departure times
    for (const m of this.members) {
      if (m.helperFor !== undefined) {
        const hit = this.members[m.helperFor];
        if (hit) hit.partnerHelper = m;
        if (hit) {
          const depart = (hit.hitTime ?? IMPACT_EVENTS[0]) + 1.35;
          m.pairDepart = depart;
          m.pairArrive = depart + 3.9;
          hit.pairDepart = depart;
          hit.pairArrive = depart + 3.9;
          // side: prefer the side away from center so the pair doesn't collide with others
          const side = hit.col < 5 ? 1 : -1;
          m.helperSide = side;
          hit.helperSide = side;
          m.helperStage = hit.home.clone().add(new THREE.Vector3(side * 0.42, -0.06, -0.12));
        }
      }
    }

    // target points for aiming (chest centre)
    for (let t = 0; t < 3; t++) {
      const m = this.targetMembers[t];
      this.targetPoints[t].set(m.home.x, m.home.y + 0.95, m.home.z + 0.1);
    }

    /* ————— particles for emergence puffs & impacts, all scheduled on absolute time ————— */
    for (const m of this.members) {
      const r = mulberry32(4000 + m.index * 31);
      for (let j = 0; j < 4; j++) {
        this.exitPuffs.add({
          origin: [HATCH_EXIT.x + (r() - 0.5) * 0.5, HATCH_EXIT.y + (r() - 0.5) * 0.5, HATCH_EXIT.z + 0.1],
          velocity: [0.8 + r() * 1.6, (r() - 0.5) * 0.5, 1.8 + r() * 2.4],
          birth: m.exitStart + 0.15 + j * 0.1,
          life: 1.2 + r() * 1.0,
          size: 0.09 + r() * 0.11,
          grow: 2.4,
          color: r() < 0.3 ? 0xcfe6f2 : 0xf2f8fa,
          tail: 0.35,
        });
      }
    }

    const hitMembers = this.members.filter((m) => m.hitEvent !== undefined).sort((a, b) => (a.hitEvent ?? 0) - (b.hitEvent ?? 0));
    for (const m of hitMembers) {
      const r = mulberry32(7000 + m.index * 71);
      const t0 = m.hitTime ?? IMPACT_EVENTS[0];
      const chestY = m.home.y + 0.98;
      // sharp white gas jets from chest puncture / neck ring
      for (let j = 0; j < 16; j++) {
        const ang = r() * TAU;
        const sp = 0.5 + r() * 1.8;
        this.gasParticles.add({
          origin: [m.home.x + (r() - 0.5) * 0.34, chestY + (r() - 0.5) * 0.28, m.home.z + 0.32],
          velocity: [Math.cos(ang) * sp * 0.6 + 0.3, Math.sin(ang) * sp * 0.5 + 0.15, 0.5 + r() * 1.4],
          accel: [0.12, 0.04, 0.05],
          birth: t0 + r() * 0.25,
          life: 1.5 + r() * 2.8,
          size: 0.06 + r() * 0.11,
          grow: 3.4,
          color: r() < 0.25 ? 0xbfd9e6 : r() < 0.7 ? 0xeaf3f6 : 0xffffff,
          tail: 0.45,
        });
      }
      // blood bursting inside the visor, flash-freezing into icy crystals
      for (let j = 0; j < 9; j++) {
        const ang = r() * TAU;
        const sp = 0.25 + r() * 0.8;
        this.crystalParticles.add({
          origin: [m.home.x + (r() - 0.5) * 0.16, m.home.y + 1.58 + (r() - 0.5) * 0.12, m.home.z + 0.26],
          velocity: [Math.cos(ang) * sp, Math.sin(ang) * sp * 0.8 - 0.12, 0.35 + r() * 0.8],
          birth: t0 + 0.02 + r() * 0.18,
          life: 0.55 + r() * 0.75,
          size: 0.035 + r() * 0.055,
          color: r() < 0.5 ? 0xc92f2a : r() < 0.8 ? 0x9c1d1d : 0xff6a55,
          tail: 0.2,
          spin: [r() * 4, r() * 4, r() * 4],
        });
      }
      for (let j = 0; j < 20; j++) {
        const ang = r() * TAU;
        const sp = 0.25 + r() * 1.1;
        this.crystalParticles.add({
          origin: [m.home.x + (r() - 0.5) * 0.44, m.home.y + 1.45 + (r() - 0.5) * 0.45, m.home.z + 0.2 + r() * 0.25],
          velocity: [Math.cos(ang) * sp + 0.12, Math.sin(ang) * sp * 0.7 + 0.08, 0.25 + r() * 0.75],
          birth: t0 + 0.28 + r() * 0.9,
          life: 6.5 + r() * 8.5,
          size: 0.03 + r() * 0.055,
          color: r() < 0.6 ? 0xeaf7ff : r() < 0.85 ? 0xb7e3f2 : 0xffd4cf,
          tail: 0.12,
          spin: [r() * 2.2, r() * 2.4, r() * 1.8],
        });
      }
    }
    // thruster-pack explosion between the rows (centre target's pack is punctured)
    {
      const m = this.targetMembers[1];
      const t0 = (m.hitTime ?? IMPACT_EVENTS[1]) + 0.3;
      const r = mulberry32(7717);
      for (let j = 0; j < 46; j++) {
        const ang = r() * TAU;
        const sp = 0.8 + r() * 2.6;
        this.gasParticles.add({
          origin: [m.home.x + 0.35 + (r() - 0.5) * 0.5, m.home.y + 1.02 + (r() - 0.5) * 0.4, m.home.z - 0.42],
          velocity: [Math.cos(ang) * sp, Math.sin(ang) * sp * 0.75 + 0.25, 0.9 + r() * 2.2],
          accel: [0.16, 0.1, 0.06],
          birth: t0 + r() * 0.25,
          life: 2.2 + r() * 3.2,
          size: 0.1 + r() * 0.2,
          grow: 3.2,
          color: r() < 0.5 ? 0xf4fafc : 0xd5e8f0,
          tail: 0.5,
        });
      }
      // lingering cold crystals for the coda
      for (let j = 0; j < 26; j++) {
        const ang = r() * TAU;
        const sp = 0.08 + r() * 0.35;
        this.crystalParticles.add({
          origin: [m.home.x + (r() - 0.5) * 3.8, m.home.y + 0.7 + (r() - 0.5) * 2.4, m.home.z + 0.4 + (r() - 0.5) * 1.2],
          velocity: [Math.cos(ang) * sp + 0.05, Math.sin(ang) * sp * 0.8 + 0.02, sp * 0.4],
          birth: 315.5 + r() * 4.5,
          life: 12 + r() * 8,
          size: 0.022 + r() * 0.036,
          color: r() < 0.55 ? 0xe8f6ff : r() < 0.82 ? 0xaee0f0 : 0xffd9d1,
          tail: 0.1,
          spin: [r() * 1.4, r() * 1.8, r() * 1.2],
        });
      }
    }
  }

  /* ————————————————————————————— mode / configuration ————————————————————————————— */

  setAllVisible(visible: boolean): void {
    this.spaceRoot.visible = visible;
    this.group.visible = visible;
  }

  /**
   * Configure the shared space backdrop.
   * Earth position is in the orbit root's units; orbit root sits at world origin.
   */
  configureBackdrop(opts: {
    earthPos: THREE.Vector3;
    earthScale?: number;
    earthRotY?: number;
    earthRotZ?: number;
    sunPos: THREE.Vector3;
    sunScale?: number;
    sunLightPos?: [number, number, number];
    sunColor?: number;
    sunIntensity?: number;
    fillIntensity?: number;
    hemiIntensity?: number;
    sunGlow?: boolean;
    rim?: "off" | "coda";
    rimScale?: number;
  }): void {
    this.earthGroup.position.copy(opts.earthPos);
    const s = opts.earthScale ?? 1;
    this.earthGroup.scale.setScalar(s);
    this.earthMesh.rotation.y = opts.earthRotY ?? 0.6;
    this.earthMesh.rotation.z = opts.earthRotZ ?? 0.2;
    this.earthMesh.rotation.x = (opts as { earthTiltX?: number }).earthTiltX ?? 0.55;
    this.sunGroup.position.copy(opts.sunPos);
    this.sunGroup.scale.setScalar(opts.sunScale ?? 1);
    this.sunGroup.visible = true;
    this.sunGlow1.visible = opts.sunGlow ?? true;
    this.sunGlow2.visible = opts.sunGlow ?? true;
    const lp = opts.sunLightPos ?? [22, 10, 26];
    this.sunLight.position.set(...lp);
    this.sunLight.color.setHex(opts.sunColor ?? 0xffcc9e);
    this.sunLight.intensity = opts.sunIntensity ?? 2.55;
    this.fillLight.intensity = opts.fillIntensity ?? 1.25;
    this.hemi.intensity = opts.hemiIntensity ?? 0.58;
    if (opts.rim === "coda") {
      this.rimGroup.visible = true;
      this.rimGroup.position.copy(this.earthGroup.position);
      this.rimGroup.scale.setScalar(EARTH_RADIUS * s * 1.035);
    } else {
      this.rimGroup.visible = false;
    }
    if (opts.earthRotY !== undefined) this.earthMesh.rotation.y = opts.earthRotY;
  }

  /** Toggle sub-scenes for the current mode. */
  setMode(mode: OrbitMode): void {
    this.mode = mode;
    const space = mode !== "none";
    this.spaceRoot.visible = space;
    this.group.visible = space;
    this.elevatorGroup.visible = mode === "elevator";
    this.shipyardGroup.visible = mode === "shipyard";
    this.huangheGroup.visible = mode === "orbit" || mode === "coda";
    this.tetherOrbit.visible = mode === "orbit" || mode === "coda";
    this.spaceRoot.visible = true;
    this.sunGroup.visible = mode !== "credits";
    this.stars.visible = true;
    this.starsBright.visible = true;
    this.earthGroup.visible = mode !== "credits";
    this.rimGroup.visible = false;
    this.titleMeteor.visible = false;
    this.firstBase.visible = false;
    this.gloveProp.visible = false;
    this.handScope.visible = false;
    this.zhangFig.root.visible = mode === "orbit" || mode === "coda";
    this.pistol.group.visible = false;
    this.pistol.scope.visible = false;
    for (const m of this.spareMags) m.visible = false;
    for (const b of this.bullets) b.visible = false;
    if (mode !== "orbit" && mode !== "coda") {
      for (const m of this.members) {
        m.fig.root.visible = false;
        m.lastVisible = false;
      }
    }
    if (mode !== "orbit") {
      this.exitPuffs.mesh.visible = false;
      this.gasParticles.mesh.visible = false;
      this.crystalParticles.mesh.visible = false;
    } else {
      this.exitPuffs.mesh.visible = true;
      this.gasParticles.mesh.visible = true;
      this.crystalParticles.mesh.visible = true;
    }
    if (mode === "coda") {
      this.exitPuffs.mesh.visible = true;
      this.gasParticles.mesh.visible = true;
      this.crystalParticles.mesh.visible = true;
    }
    // reset hatch doors visually
    this.updateHatch(0);
  }

  /* ————————————————————————————— per-frame environment updates ————————————————————————————— */

  /** Updates elevator climber, shipyard welding, hatch doors, sparks, puffs. Call every space frame. */
  updateEnvironment(time: number): void {
    this.sparkParticles.update(time);
    this.exitPuffs.update(time);
    this.gasParticles.update(time);
    this.crystalParticles.update(time);

    if (this.mode === "elevator") {
      const k = easeInOut(seg(time, 98.0, 111.5));
      this.climber.position.y = lerp(7.6, 20.2, k);
      // gentle docking sway
      this.climber.position.x = Math.sin(time * 0.8) * 0.04;
    }
    if (this.mode === "shipyard") {
      for (let i = 0; i < this.weldLights.length; i++) {
        const wt = this.weldTimes[i % this.weldTimes.length];
        // two welding cycles per site: primary cue and a shorter echo
        const p1 = this.weldPulse(time, wt, 0.55);
        const p2 = this.weldPulse(time, wt + 2.4, 0.4);
        const p = Math.max(p1, p2);
        this.weldLights[i].intensity = p * 55;
        (this.weldGlows[i].material as THREE.MeshBasicMaterial).opacity = p * 0.8;
        this.weldGlows[i].visible = p > 0.02;
      }
    }
    if (this.mode === "orbit" || this.mode === "coda") {
      this.updateHatch(time);
      this.updateFormation(time, this.mode === "coda");
    }
  }

  private weldPulse(t: number, at: number, width: number): number {
    if (t < at - 0.1 || t > at + width + 0.35) return 0;
    const p = seg(t, at, at + width);
    const off = seg(t, at + width, at + width + 0.35);
    const flicker = 0.78 + 0.22 * Math.abs(Math.sin(t * 57.0 + at * 13.0)) * Math.abs(Math.sin(t * 23.0));
    return smooth(p) * (1 - smooth(off)) * flicker;
  }

  updateHatch(time: number): void {
    const open = easeInOut(seg(time, HATCH_OPEN_START, HATCH_OPEN_START + 0.95)) * (1 - easeInOut(seg(time, 322.85, 323.85)));
    const hx = this.hatchCenterLocal.x;
    const hy = this.hatchCenterLocal.y;
    this.doorL.position.x = hx - 0.215 - open * 0.44;
    this.doorR.position.x = hx + 0.215 + open * 0.44;
    const green = time >= HATCH_GREEN_TIME;
    const blink = 0.72 + 0.28 * Math.sin(time * 6.2);
    this.beaconMat.color.setHex(green ? 0x4dff9c : 0xff3d30);
    this.beaconMat.color.multiplyScalar(green ? 0.95 + 0.25 * blink : 0.72 + 0.35 * blink);
    this.hatchLight.intensity = 8 + open * 5;
  }

  /** Current open fraction of the hatch for camera/scope staging. */
  hatchOpenAmount(time: number): number {
    return easeInOut(seg(time, HATCH_OPEN_START, HATCH_OPEN_START + 0.95)) * (1 - easeInOut(seg(time, 322.85, 323.85)));
  }

  /* ————————————————————————————— formation choreography ————————————————————————————— */

  private setMemberBody(m: Member, state: "hidden" | "opaque" | "clear" | "cracked"): void {
    if (m.state === state) return;
    m.state = state;
    if (state === "opaque") m.fig.setBody(m.opaqueBody);
    else if (state === "clear") m.fig.setBody(m.clearBody);
    else if (state === "cracked" && m.crackedBody) m.fig.setBody(m.crackedBody);
  }

  updateFormation(time: number, hideAll = false): void {
    const temp = new THREE.Vector3();
    const ctrl = new THREE.Vector3();
    for (const m of this.members) {
      if (hideAll) {
        m.fig.root.visible = false;
        m.lastVisible = false;
        continue;
      }
      const isHit = m.hitEvent !== undefined;
      const hitT = m.hitTime ?? Infinity;
      const helperHit = m.helperFor !== undefined ? this.members[m.helperFor] : undefined;
      const helperHitTime = helperHit?.hitTime;
      let visible = true;
      let jet = 0;
      let posSet = false;
      const pos = temp;

      /* 1 — emergence from the airlock */
      if (time < m.exitStart) {
        visible = false;
      } else if (time < m.arrive) {
        const s = (time - m.exitStart) / (m.arrive - m.exitStart);
        const e = easeInOut(s);
        const home = m.home;
        const lateral = (m.col - 4) * 0.35;
        ctrl.set(
          lerp(HATCH_EXIT.x, home.x, 0.45) + lateral * 0.4,
          lerp(HATCH_EXIT.y, home.y, 0.45) + 1.3 + m.row * 0.35,
          lerp(HATCH_EXIT.z, home.z, 0.45) + 2.6,
        );
        bezier(HATCH_EXIT, ctrl, home, e, pos);
        m.fig.root.position.copy(pos);
        m.fig.root.rotation.set(0, lerp(-1.0, 0, e), 0);
        applyPose(m.fig, travelPose(time, m.phase));
        jet = 0.45 + 0.25 * Math.sin(time * 30 + m.phase);
        this.setMemberBody(m, time >= m.clearTime ? "clear" : "opaque");
        posSet = true;
      }

      if (visible && !posSet) {
        /* 2 — at home or beyond (lineup, hit, retreat) */
        const driftX = Math.sin(time * 0.43 + m.phase) * 0.03;
        const driftY = Math.sin(time * 0.37 + m.phase * 1.7) * 0.045;
        const driftZ = Math.sin(time * 0.31 + m.phase * 0.7) * 0.025;
        const home = new THREE.Vector3(m.home.x + driftX, m.home.y + driftY, m.home.z + driftZ);
        const clearT = m.clearTime;

        if (isHit && time >= hitT) {
          this.setMemberBody(m, "cracked");
        } else if (time >= clearT) {
          this.setMemberBody(m, "clear");
        } else {
          this.setMemberBody(m, "opaque");
        }

        /* helper rushing over to grab a hit colleague */
        if (m.helperFor !== undefined && helperHitTime !== undefined && helperHit) {
          const grabStart = helperHitTime + 0.55;
          if (time >= grabStart && time < (m.pairDepart ?? Infinity)) {
            const s = easeInOut(seg(time, grabStart, m.pairDepart ?? grabStart + 0.8));
            const target = m.helperStage ?? helperHit.home;
            pos.copy(home).lerp(target, s);
            // face the victim
            m.fig.root.rotation.set(0, s * (m.helperSide ?? 1) * 0.6, 0);
            applyPose(m.fig, travelPose(time * 0.7, m.phase));
            jet = 0.55 * Math.sin(Math.PI * s);
            posSet = true;
          }
        }

        /* paired retreat: helper + hit figure dragged to the airlock */
        if (!posSet && m.pairDepart !== undefined && m.pairArrive !== undefined && time >= m.pairDepart) {
          const s = seg(time, m.pairDepart, m.pairArrive);
          const e = easeInOut(s);
          let start: THREE.Vector3;
          const side = m.helperSide ?? 1;
          if (m.helperFor !== undefined) {
            // helper starts at stage position
            start = (m.helperStage ?? m.home).clone();
          } else if (m.partnerHelper) {
            // hit figure is next to its helper
            start = (m.partnerHelper.helperStage ?? m.partnerHelper.home).clone().add(new THREE.Vector3(-side * 0.46, 0.02, 0.1));
          } else {
            start = m.home.clone();
          }
          // both end just in front of the hatch mouth, then slip inside
          const end = HATCH_EXIT.clone().add(new THREE.Vector3(m.helperFor !== undefined ? 0.18 : -0.3, m.helperFor !== undefined ? -0.1 : -0.24, 0.25));
          const mid = start.clone().lerp(end, 0.5).add(new THREE.Vector3(side * 0.9, 0.5, 2.2));
          bezier(start, mid, end, e, pos);
          if (s >= 0.985) visible = false;
          m.fig.root.position.copy(pos);
          m.fig.root.rotation.set(0, lerp(0, Math.PI, smooth(seg(time, m.pairDepart, m.pairDepart + 0.5))), 0);
          if (m.helperFor !== undefined) applyPose(m.fig, travelPose(time, m.phase));
          else applyPose(m.fig, limpPose(time, m.phase));
          jet = m.helperFor !== undefined ? clamp01(seg(time, m.pairDepart, m.pairDepart + 0.35)) * (1 - smooth(seg(s, 0.88, 0.99))) : 0;
          posSet = true;
        }

        /* unassisted retreat */
        if (!posSet && !(m.helperFor !== undefined && helperHitTime !== undefined && time >= helperHitTime + 0.55)) {
          const isHelper = m.helperFor !== undefined;
          const depart = (RETREAT_START + (m.index % 10) * 0.065 + Math.floor(m.index / 10) * 0.08) + (m.row === 2 ? 0.25 : 0) + (m.index % 3) * 0.03;
          if (!isHelper && time >= depart) {
            const duration = 3.6 + (m.index % 5) * 0.14;
            const s = seg(time, depart, depart + duration);
            const e = easeInOut(s);
            const start = home.clone();
            const end = HATCH_EXIT.clone().add(new THREE.Vector3((m.col - 4) * 0.06, (m.row - 1) * 0.12, 0.35));
            const mid = start.clone().lerp(end, 0.48).add(new THREE.Vector3((m.col - 4) * 0.32, 0.5 + m.row * 0.25, 2.4));
            bezier(start, mid, end, e, pos);
            if (s >= 0.985) visible = false;
            m.fig.root.position.copy(pos);
            m.fig.root.rotation.set(0, lerp(0, Math.PI, smooth(seg(time, depart, depart + 0.55))), 0);
            applyPose(m.fig, travelPose(time, m.phase));
            jet = clamp01(seg(time, depart, depart + 0.3)) * (1 - smooth(seg(s, 0.86, 0.985)));
            posSet = true;
          }
        }

        /* still floating before retreat / while stunned */
        if (!posSet) {
          m.fig.root.position.copy(home);
          if (isHit && time >= hitT) {
            const ht = time - hitT;
            const kick = 0.16 * Math.exp(-ht * 0.9) * (1 - Math.exp(-ht * 9));
            pos.x += m.home.x < 0 ? -kick * 0.2 : kick * 0.2;
            pos.z += kick * 0.5;
            pos.y += Math.sin(ht * 7.0 + m.phase) * 0.025 * Math.exp(-ht * 0.45);
            if (m.partnerHelper && m.pairDepart !== undefined && time > m.pairDepart - 0.5) {
              const side = m.helperSide ?? 1;
              const stageEnd = (m.partnerHelper.helperStage ?? m.home).clone().add(new THREE.Vector3(-side * 0.46, 0.02, 0.1));
              pos.lerp(stageEnd, smooth(seg(time, m.pairDepart - 0.5, m.pairDepart)));
            }
            m.fig.root.position.copy(pos);
            m.fig.root.rotation.set(0, 0, 0);
            applyPose(m.fig, hitRecoilPose(ht, m.phase));
            jet = 0;
          } else {
            m.fig.root.rotation.set(0, 0, 0);
            applyPose(m.fig, photoPose(time, m.phase, m.target !== undefined ? 0.7 : 1));
            jet = 0;
          }
        }
      }

      if (m.fig.root.visible !== visible) {
        m.fig.root.visible = visible;
      }
      m.lastVisible = visible;
      if (visible) {
        setThruster(m.rig, jet, time + m.phase);
      } else {
        setThruster(m.rig, 0, time);
      }
    }
  }

  /* ————————————————————————————— Zhang EVA state helpers ————————————————————————————— */

  /** Switch between outer glove on/off; swaps clothes texture deterministically. */
  setZhangGlove(removed: boolean): void {
    if (this.zhangGloveOn === !removed) return;
    this.zhangGloveOn = !removed;
    this.zhangFig.setClothes(removed ? this.zhangRemovedClothes : this.zhangNormalClothes);
  }

  /** Reset Zhang to a clean floating state; shots then add their own performance on top. */
  resetZhang(rootPos: THREE.Vector3, yaw: number): void {
    this.zhangFig.root.position.copy(rootPos);
    this.zhangFig.root.rotation.set(0, yaw, 0);
    this.zhangRig.jets.visible = false;
    this.zhangRig.jetGlow.intensity = 0;
    this.pistol.group.visible = false;
    this.pistol.scope.visible = false;
    this.pistol.flash.visible = false;
    this.pistol.flashLight.intensity = 0;
    this.gloveProp.visible = false;
    this.handScope.visible = false;
    for (const m of this.spareMags) m.visible = false;
    this.setZhangGlove(false);
    this.setAllBulletsVisible(false);
  }

  setAllBulletsVisible(visible: boolean): void {
    for (const b of this.bullets) b.visible = visible;
  }

  /** Point bullets along their straight vacuum trajectories (used by fire & flight shots). */
  updateBullets(time: number, origin: THREE.Vector3, visibleUntil = 400): void {
    for (const ev of FIRE_SCHEDULE) {
      const b = this.bullets[ev.round];
      if (time < ev.time || time >= visibleUntil) {
        b.visible = false;
        continue;
      }
      const target = this.targetPoints[ev.target];
      const p = clamp01((time - ev.time) / (IMPACT_TIME - ev.time));
      // slight deterministic aim wobble for the rounds meant to stray
      const stray = ev.index === 6 || ev.index === 7 || ev.index === 8 ? (ev.round % 3 - 1) * 0.09 : 0;
      const x = lerp(origin.x, target.x + stray, p);
      const y = lerp(origin.y, target.y + (ev.round % 5 - 2) * 0.04, p);
      const z = lerp(origin.z, target.z + (ev.round % 3 - 1) * 0.05, p);
      b.position.set(x, y, z);
      const s = (0.075 + 0.05 * Math.sin(p * Math.PI)) * (1 + ev.round % 2 * 0.25);
      b.scale.setScalar(s);
      b.rotation.set(p * 4 + ev.round, p * 3, 0);
      b.visible = true;
    }
  }

  getZhangMuzzleWorld(out = new THREE.Vector3()): THREE.Vector3 {
    this.spaceRoot.updateMatrixWorld(true);
    return this.pistol.group.localToWorld(out.copy(this.pistol.muzzle));
  }

  /** Seconds-into-flight convenience for HUD. */
  flightRemaining(time: number): number {
    return Math.max(0, IMPACT_TIME - time);
  }
}

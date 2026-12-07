import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelSphere, createFigure, type Figure } from "@agentbench/voxel-kit";
import { attendeeBodies, attendeeBodiesOpen, suitClothes, suitClothesCracked } from "./assets";
import { Burst } from "./env-earth";

/* deterministic 2D value noise for planetary colouring */
function hash(x: number, y: number): number {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function vnoise(x: number, y: number): number {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export interface Attendee {
  fig: Figure;
  grid: THREE.Vector3;
  jitter: number;
  variant: keyof typeof attendeeBodies;
  isTarget: boolean;
  hitTime: number | null;
  exitTime: number;
}

export interface Space {
  group: THREE.Group;
  sun: THREE.Mesh;
  sunLight: THREE.DirectionalLight;
  signal: THREE.Mesh;
  airlockDoor: THREE.Mesh;
  airlock: THREE.Vector3;
  attendees: Attendee[];
  photographer: Attendee;
  bursts: Burst[];
  bloodIce: Burst[];
  trails: THREE.Points[];
  earth: THREE.Mesh;
  base1: THREE.Group;
  elevatorPod: THREE.Mesh;
}

/** Group-photo layout shared by every space shot. */
export const PHOTO_CENTER = new THREE.Vector3(-6, 0, -130);
const AIRLOCK_POS = new THREE.Vector3(8, 6, -283);

const BODY_CYCLE: Array<keyof typeof attendeeBodies> = ["a", "b", "c", "b", "a", "c"];

function gridPositions(): THREE.Vector3[] {
  const out: THREE.Vector3[] = [];
  const frontX = [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5];
  for (const x of frontX) out.push(new THREE.Vector3(PHOTO_CENTER.x + x, -0.4, -132));
  const row2 = [-8.75, -6.25, -3.75, -1.25, 1.25, 3.75, 6.25, 8.75];
  for (const x of row2) out.push(new THREE.Vector3(PHOTO_CENTER.x + x, 0.7, -135));
  const row3 = [-11.25, -8.75, -6.25, -3.75, -1.25, 1.25, 3.75, 6.25, 8.75, 11.25];
  for (const x of row3) out.push(new THREE.Vector3(PHOTO_CENTER.x + x, 1.8, -138));
  return out;
}

/** Front-row indices of the three targets (grey glasses, bald, mustache). */
export const TARGET_INDICES = [1, 2, 3];
export const TARGET_VARIANTS: Array<keyof typeof attendeeBodies> = ["t1", "t2", "t3"];
export const HIT_TIMES = new Map<number, number>([
  [1, 282], [2, 283.5], [3, 285],   // the three targets
  [7, 287], [12, 288.5],            // two bystanders, hit by drifted rounds
]);
export const SHOUT_WINDOW = { start: 289, end: 294 };
export const RETREAT_START = 302;
export const RETREAT_END = 316;
export const CRACK_TIME = 289.5;
export const BURST_ROW_TIME = 286;

export function buildSpace(): Space {
  const group = new THREE.Group();

  /* ---- Earth: voxel sphere, noise continents, frozen clouds ---- */
  const earthGeo = voxelSphere(26, (x, y, z, d) => {
    const nx = x + 13.5, ny = y + 13.5;
    const n = vnoise(nx * 0.5, ny * 0.5);
    const cloud = vnoise(nx * 1.7 + 40, ny * 1.7);
    const lat = Math.abs(y - 26) / 26;           // poles brighter
    if (cloud > 0.82 && n > 0.42) return 0xe8f0f4;
    if (lat > 0.86) return 0xd8e4e8;
    if (n > 0.62) return 0x4a6a42;
    if (n > 0.55) return 0x6a6244;
    return n > 0.45 ? 0x1c4266 : 0x142f4e;
  }, { voxel: 9 });
  const earth = new THREE.Mesh(earthGeo, voxelMaterial({ roughness: 1 }));
  earth.position.set(0, -260, -700);
  group.add(earth);

  /* ---- Sun, low beside Earth's limb: the photo-session sunset ---- */
  const sun = new THREE.Mesh(
    voxelSphere(13, () => 0xffd890, { voxel: 9 }),
    new THREE.MeshStandardMaterial({ color: 0xffc060, emissive: 0xffb050, emissiveIntensity: 3 }),
  );
  sun.position.set(-520, -8, -1100);
  group.add(sun);
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 128;
  const gc = glowCanvas.getContext("2d")!;
  const grad = gc.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,210,140,0.9)");
  grad.addColorStop(0.35, "rgba(255,170,80,0.35)");
  grad.addColorStop(1, "rgba(255,150,60,0)");
  gc.fillStyle = grad;
  gc.fillRect(0, 0, 128, 128);
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.scale.setScalar(560);
  sun.add(glow);

  const sunLight = new THREE.DirectionalLight(0xffc890, 2.6);
  sunLight.position.set(-520, -8, -1100);
  group.add(sunLight, sunLight.target);
  group.add(new THREE.AmbientLight(0x202832, 0.5));

  /* ---- Starfield ---- */
  const starCount = 1500;
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(starCount * 3);
  let seed = 12345;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed & 0xffff) / 0xffff; };
  for (let i = 0; i < starCount; i++) {
    const r = 2600;
    const th = rnd() * Math.PI * 2, ph = Math.acos(rnd() * 2 - 1);
    starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    starPos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
    starPos[i * 3 + 2] = r * Math.cos(ph);
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xd8dce8, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0.85 }));
  group.add(stars);

  /* ---- Yellow River station: a voxel wheel, hub, spokes, elevator cable ---- */
  const station = new THREE.Group();
  const hullMat = voxelMaterial({ roughness: 0.7, metalness: 0.3 });
  const ringSegs = 26;
  const ringR = 26;
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    const seg = new THREE.Mesh(buildVoxelGeometry({ size: [4, 3, 3], at: (x, y) => (y === 2 ? 0xe8ecee : 0xc8ced2) }, { voxel: 1 }), hullMat);
    seg.position.set(Math.cos(a) * ringR, Math.sin(a) * ringR, 0);
    seg.rotation.z = a;
    station.add(seg);
  }
  const hub = new THREE.Mesh(
    buildVoxelGeometry({ size: [8, 8, 6], at: () => 0xd8dee2 }, { voxel: 1 }),
    hullMat,
  );
  station.add(hub);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const spoke = new THREE.Mesh(buildVoxelGeometry({ size: [20, 2, 2], at: () => 0xb8c0c4 }, { voxel: 1 }), hullMat);
    spoke.position.set(Math.cos(a) * 13, Math.sin(a) * 13, 0);
    spoke.rotation.z = a;
    station.add(spoke);
  }
  // modules and antenna clutter
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(buildVoxelGeometry({ size: [2, 1, 1], at: () => 0xb0b8bc }, { voxel: 1 }), hullMat);
    const a = (i / 7) * Math.PI * 2 + 0.3;
    m.position.set(Math.cos(a) * (ringR + 2), Math.sin(a) * (ringR + 2), 0);
    station.add(m);
  }
  // airlock: a circular-ish door in the hub facing the camera
  const airlockDoor = new THREE.Mesh(buildVoxelGeometry({ size: [3, 3, 1], at: () => 0x8a929a }, { voxel: 0.8 }), hullMat);
  airlockDoor.position.set(0, 0, 3.6);
  station.add(airlockDoor);
  const signal = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.8, 0.8),
    new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xd03028, emissiveIntensity: 3 }),
  );
  signal.position.set(3.2, 2.4, 3.8);
  station.add(signal);
  station.position.set(8, 6, -300);
  group.add(station);

  // the elevator cable: from Earth, through the hub, past the counterweight
  const cable = new THREE.Mesh(
    buildVoxelGeometry({ size: [1, 240, 1], at: () => 0x9aa4aa }, { voxel: 1 }),
    hullMat,
  );
  cable.position.set(8, 6 - 120, -300);
  group.add(cable);
  const elevatorPod = new THREE.Mesh(
    buildVoxelGeometry({ size: [2, 3, 2], at: () => 0xe8ecee }, { voxel: 1 }),
    hullMat,
  );
  elevatorPod.position.set(8, -60, -300);
  group.add(elevatorPod);

  /* ---- Shipyard skeleton far off: the bare bones of a leviathan ---- */
  const yard = new THREE.Group();
  const beam = 0x6a7278;
  for (let i = 0; i < 6; i++) {
    const v = new THREE.Mesh(buildVoxelGeometry({ size: [2, 26, 2], at: () => beam }, { voxel: 1 }), hullMat);
    v.position.set(-24 + i * 10, 0, (i % 2) * 14 - 7);
    yard.add(v);
  }
  for (let j = 0; j < 3; j++) {
    const h = new THREE.Mesh(buildVoxelGeometry({ size: [60, 2, 2], at: () => beam }, { voxel: 1 }), hullMat);
    h.position.set(0, -10 + j * 10, (j % 2) * 14 - 7);
    yard.add(h);
  }
  for (let k = 0; k < 2; k++) {
    const d = new THREE.Mesh(buildVoxelGeometry({ size: [2, 2, 30], at: () => beam }, { voxel: 1 }), hullMat);
    d.position.set(-24 + k * 50, 0, 0);
    yard.add(d);
  }
  const crane = new THREE.Mesh(buildVoxelGeometry({ size: [4, 34, 4], at: () => 0x7a8288 }, { voxel: 1 }), hullMat);
  crane.position.set(34, 0, 10);
  yard.add(crane);
  yard.position.set(-180, 70, -560);
  group.add(yard);

  /* ---- Base One: an almost shapeless point in the abyss ---- */
  const base1 = new THREE.Group();
  const b1core = new THREE.Mesh(buildVoxelGeometry({ size: [3, 3, 6], at: () => 0xd8dee2 }, { voxel: 1 }), hullMat);
  base1.add(b1core);
  const b1light = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.6, 0.6),
    new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0x54e88a, emissiveIntensity: 4 }),
  );
  b1light.position.set(0, 2.4, 0);
  base1.add(b1light);
  base1.position.set(260, 60, -980);
  group.add(base1);

  /* ---- The cast of the photo session ---- */
  const attendees: Attendee[] = [];
  const grids = gridPositions();
  grids.forEach((grid, i) => {
    const targetIdx = TARGET_INDICES.indexOf(i);
    const variant = targetIdx >= 0 ? TARGET_VARIANTS[targetIdx]! : BODY_CYCLE[i % BODY_CYCLE.length]!;
    const fig = createFigure({
      body: attendeeBodies[variant],
      clothes: suitClothes,
      heightM: 1.75 + (i % 4) * 0.04,
    });
    fig.root.rotation.y = 0;             // face the photographer (camera side)
    group.add(fig.root);
    attendees.push({
      fig, grid, jitter: (i * 0.618) % 1,
      variant, isTarget: targetIdx >= 0,
      hitTime: HIT_TIMES.get(i) ?? null,
      exitTime: 168 + i * 0.55,
    });
  });

  const photographerFig = createFigure({ body: attendeeBodies.b, clothes: suitClothes, heightM: 1.78 });
  photographerFig.root.rotation.y = Math.PI;   // faces the group
  group.add(photographerFig.root);
  const photographer: Attendee = {
    fig: photographerFig,
    grid: new THREE.Vector3(PHOTO_CENTER.x - 8, 2.5, -124),
    jitter: 0.37, variant: "b", isTarget: false, hitTime: null, exitTime: 165,
  };

  /* ---- Effects pools ---- */
  const bursts = new Array<Burst>();
  const burstCenters = [
    [1, new THREE.Vector3(PHOTO_CENTER.x - 4.5, -0.4, -132)],
    [2, new THREE.Vector3(PHOTO_CENTER.x - 1.5, -0.4, -132)],
    [3, new THREE.Vector3(PHOTO_CENTER.x + 1.5, -0.4, -132)],
    [7, new THREE.Vector3(PHOTO_CENTER.x - 6.25, 0.7, -135)],
    [12, new THREE.Vector3(PHOTO_CENTER.x + 6.25, 0.7, -135)],
  ] as Array<[number, THREE.Vector3]>;
  for (const [idx, center] of burstCenters) {
    const b = new Burst(50, center, 5, 2.8, 0xf0f4f8, 0.5, idx * 13 + 5);
    group.add(b.points);
    bursts.push(b);
  }
  // the big burst: a punctured thruster between rows one and two
  const rowBurst = new Burst(90, new THREE.Vector3(PHOTO_CENTER.x + 0.5, 0.2, -133.5), 7, 4, 0xffffff, 0.7, 77);
  group.add(rowBurst.points);
  bursts.push(rowBurst);

  const bloodIce = new Array<Burst>();
  const ice = new Burst(40, new THREE.Vector3(PHOTO_CENTER.x - 1.5, 0.3, -132), 1.2, 7, 0xa02820, 0.4, 99);
  group.add(ice.points);
  bloodIce.push(ice);

  /* ---- Thruster trails for the retreat ---- */
  const trails: THREE.Points[] = [];
  const trailCount = attendees.length + 1;
  for (let i = 0; i < trailCount; i++) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(18 * 3), 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xe8f0f8, size: 0.4, transparent: true, opacity: 0 }));
    group.add(pts);
    trails.push(pts);
  }

  return {
    group, sun, sunLight, signal, airlockDoor, airlock: AIRLOCK_POS,
    attendees, photographer, bursts, bloodIce, trails, earth, base1, elevatorPod,
  };
}

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();

/** Sun sinking into Earth's limb across the whole space act (absolute t). */
export function sunElevation(t: number): number {
  // t=132 → -6°, t=205 → fully set below the limb
  return -8 - (t - 132) * 0.62;
}

/** Everything time-driven in the space world, in one deterministic place. */
export function updateSpace(space: Space, t: number): void {
  const sunEl = sunElevation(t);
  space.sun.position.set(-520, sunEl * 9 - 20, -1100);
  space.sunLight.position.copy(space.sun.position);
  const daylight = Math.max(0.9, Math.min(2.6, 2.6 + sunEl * 0.28));
  space.sunLight.intensity = daylight;

  // elevator pod slowly climbing
  space.elevatorPod.position.y = -60 + ((t * 0.35) % 140);

  // signal lamp: red, green while the airlock is pumped out, red once the
  // survivors are dragged back inside
  const sigMat = space.signal.material as THREE.MeshStandardMaterial;
  sigMat.emissive.setHex(t >= 168 && t < RETREAT_END ? 0x30d060 : 0xd03028);

  // airlock door slides open 168–170.5, closes again as they return
  const open = t < 168 ? 0 : Math.min(1, (t - 168) / 2.5);
  const closing = t >= RETREAT_END - 3 ? Math.min(1, (t - (RETREAT_END - 3)) / 2.5) : 0;
  space.airlockDoor.position.x = (open - closing) * 3.2;

  const all = [...space.attendees, space.photographer];
  all.forEach((a, idx) => {
    const fig = a.fig;
    // Phase 1: still inside the station
    if (t < a.exitTime) {
      fig.root.position.copy(space.airlock);
      fig.root.visible = false;
      return;
    }
    fig.root.visible = true;
    // Phase 2: drifting out to the mark
    const arrive = a.exitTime + 9;
    const retreating = t >= RETREAT_START;
    let pos: THREE.Vector3;
    if (!retreating) {
      const k = Math.min(1, (t - a.exitTime) / 9);
      const e = k * k * (3 - 2 * k);
      pos = _v1.copy(space.airlock).lerp(a.grid, e);
      // gentle zero-g drift after arrival
      if (k >= 1) {
        const sway = t - arrive;
        pos.x += Math.sin(sway * 0.5 + a.jitter * 9) * 0.25;
        pos.y += Math.sin(sway * 0.42 + a.jitter * 17) * 0.3;
        pos.z += Math.cos(sway * 0.36 + a.jitter * 13) * 0.2;
      }
      // hit reaction: a silent shove, a slow tumble
      if (a.hitTime !== null && t >= a.hitTime) {
        const k2 = (t - a.hitTime) / 8;
        pos.x += k2 * 1.2;
        pos.y += k2 * 0.8;
        fig.root.rotation.z = Math.min(1.4, (t - a.hitTime) * 0.35);
        fig.root.rotation.x = Math.min(0.9, (t - a.hitTime) * 0.2);
      } else {
        fig.root.rotation.z = 0;
        fig.root.rotation.x = 0;
      }
    } else {
      // Phase 3: full-throttle retreat, the wounded towed back
      const k = Math.min(1, (t - RETREAT_START) / (RETREAT_END - RETREAT_START - 2));
      const e = 1 - Math.pow(1 - k, 2.2);
      const start = _v2.copy(a.grid);
      if (a.hitTime !== null) {
        start.x += 1.2; start.y += 0.8;
        fig.root.rotation.z = 1.4;
        fig.root.rotation.x = 0.9;
      } else {
        fig.root.rotation.z = 0;
        fig.root.rotation.x = 0;
      }
      pos = start.lerp(space.airlock, e);
    }
    fig.root.position.copy(pos);

    // photo poses: arms slightly out while lined up, tucked when retreating
    const swayT = t * 0.5 + a.jitter * 6;
    if (retreating) {
      fig.joints.armR.rotation.set(-0.6, 0, 0.3);
      fig.joints.armL.rotation.set(-0.6, 0, -0.3);
      fig.joints.legR.rotation.set(-0.5, 0, 0.1);
      fig.joints.legL.rotation.set(-0.3, 0, -0.1);
    } else {
      fig.joints.armR.rotation.set(-0.35 + Math.sin(swayT) * 0.04, 0, 0.5);
      fig.joints.armL.rotation.set(-0.3 + Math.cos(swayT * 1.1) * 0.04, 0, -0.5);
      fig.joints.legR.rotation.set(-0.2, 0, 0.12);
      fig.joints.legL.rotation.set(-0.14, 0, -0.12);
      fig.joints.neck.rotation.set(0, Math.sin(swayT * 0.7) * 0.06, 0);
    }

    // shouting faces during the panic window
    const shout = t >= SHOUT_WINDOW.start && t < SHOUT_WINDOW.end;
    fig.setBody(shout ? attendeeBodiesOpen[a.variant] : attendeeBodies[a.variant]);

    // thruster trail particles behind retreating suits
    const trail = space.trails[idx]!;
    const tm = trail.material as THREE.PointsMaterial;
    if (retreating && t < RETREAT_END) {
      tm.opacity = 0.8;
      const tp = trail.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let p = 0; p < 18; p++) {
        const back = 0.3 + p * 0.35;
        tp.setXYZ(
          p,
          pos.x + (pos.x - space.airlock.x) * -0.001 * back + Math.sin(p * 3.7 + idx) * 0.3,
          pos.y + Math.sin(p * 1.9) * 0.25,
          pos.z + back * 0.9 + Math.cos(p * 2.3) * 0.2,
        );
      }
      tp.needsUpdate = true;
    } else {
      tm.opacity = 0;
    }
  });

  // visor of the bald target frosts over with cracks and freezing blood
  const t2 = space.attendees[2]!;
  t2.fig.setClothes(t >= CRACK_TIME ? suitClothesCracked : suitClothes);

  // white gas jets at each strike, then the big thruster burst
  space.bursts.forEach((b, i) => {
    const starts = [282, 283.5, 285, 287, 288.5, BURST_ROW_TIME];
    b.update(t, starts[i]!);
  });
  space.bloodIce.forEach((b) => b.update(t, CRACK_TIME + 0.6));

  // everyone has re-entered the station: hide after the door closes
  if (t >= RETREAT_END) {
    for (const a of all) a.fig.root.visible = false;
  }
}

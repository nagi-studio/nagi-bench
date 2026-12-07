import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial, voxelSphere } from "@agentbench/voxel-kit";
import { box, fbm3, hash3, makeGlowTexture, mulberry32 } from "./util";
import { FIRE_TIMES, IMPACT_TIMES, VISOR_CLEAR_T } from "./cues";

/**
 * The space act. World scale is metres. 黄河站 hub sits at the origin, the
 * elevator ribbon drops to a voxel Earth 11 km below, Zhang Beihai floats
 * 5 km out along +X, and the photo formation gathers 60 m off the airlock.
 */

export const ZHANG_POS = new THREE.Vector3(5000, 30, 0);
export const AIRLOCK_POS = new THREE.Vector3(10.2, 0, 0);
export const EARTH_CENTER = new THREE.Vector3(0, -11000, 0);
export const EARTH_R = 3000;

/** Sun depression (degrees below horizontal, toward -X) over the act. */
export function sunDepressionDeg(t: number): number {
  return 51.6 + 0.02 * (t - 185);
}
const SUN_AZIMUTH = Math.PI; // toward -X
export function sunDirection(t: number): THREE.Vector3 {
  const dep = (sunDepressionDeg(t) * Math.PI) / 180;
  return new THREE.Vector3(
    Math.cos(SUN_AZIMUTH) * Math.cos(dep),
    -Math.sin(dep),
    Math.sin(SUN_AZIMUTH) * Math.cos(dep),
  ).normalize();
}
/** Fraction of the solar disc still above the Earth's edge. */
export function sunVisibility(t: number): number {
  const dep = sunDepressionDeg(t);
  return Math.min(1, Math.max(0, (53.4 - dep) / 1.8));
}

export interface CrowdSlot {
  pos: THREE.Vector3;
  row: number;
  index: number;
}

/** Photo formation: 7 + 8 + 9 + 6, front row centred on the three targets.
 *  Held at x≈70-78, well outside the ring's 62 m outer radius. */
export function crowdSlots(): CrowdSlot[] {
  const slots: CrowdSlot[] = [];
  const rows = [7, 8, 9, 6];
  rows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      const z = (i - (count - 1) / 2) * 2.2;
      slots.push({
        pos: new THREE.Vector3(78 - row * 2.6, 2 + hash3(row, i, 5) * 0.8, z),
        row,
        index: i,
      });
    }
  });
  return slots;
}
/** Flat indices into crowdSlots(): the five who are hit, ordered by first impact. */
export const VICTIM_SLOTS = [2, 1, 3, 11, 4]; // targets are front-row centre (2,3,4)
export const CRACKED_VICTIMS = [2, 4]; // victim-order indexes whose visors crack

export interface VaporJet {
  points: THREE.Points;
  origin: THREE.Vector3;
  t0: number;
  dir: THREE.Vector3;
  seeds: Float32Array;
  blood: boolean;
}

export function makeVaporJet(origin: THREE.Vector3, t0: number, dir: THREE.Vector3, blood: boolean, seedBase: number): VaporJet {
  const N = 90;
  const seeds = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) {
    seeds[i * 4] = hash3(i, seedBase, 3);
    seeds[i * 4 + 1] = hash3(i, seedBase, 5);
    seeds[i * 4 + 2] = hash3(i, seedBase, 7);
    seeds[i * 4 + 3] = hash3(i, seedBase, 11);
  }
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(N * 3);
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const colors = new Float32Array(N * 3);
  const c = new THREE.Color();
  for (let i = 0; i < N; i++) {
    if (blood && i < 22) c.setHex(0x9c2a24);
    else c.setHex(0xeef3fa);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.1, vertexColors: true, transparent: true, opacity: 0.9,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
  });
  const points = new THREE.Points(geo, mat);
  points.visible = false;
  points.frustumCulled = false;
  return { points, origin: origin.clone(), t0, dir: dir.clone().normalize(), seeds, blood };
}

export function updateVaporJet(jet: VaporJet, t: number): void {
  const age = t - jet.t0;
  if (age < 0 || age > 26) {
    jet.points.visible = false;
    return;
  }
  jet.points.visible = true;
  const attr = jet.points.geometry.getAttribute("position") as THREE.BufferAttribute;
  const arr = attr.array as Float32Array;
  const n = arr.length / 3;
  const side = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  side.crossVectors(jet.dir, up).normalize();
  const up2 = new THREE.Vector3().crossVectors(side, jet.dir).normalize();
  for (let i = 0; i < n; i++) {
    const s0 = jet.seeds[i * 4]!, s1 = jet.seeds[i * 4 + 1]!, s2 = jet.seeds[i * 4 + 2]!, s3 = jet.seeds[i * 4 + 3]!;
    const delay = s3 * 2.2;
    const a = Math.min(Math.max(0, age - delay), 4 + s3 * 2);
    const speed = 0.15 + s0 * 0.55;
    const spreadA = (s1 - 0.5) * 0.8;
    const spreadB = (s2 - 0.5) * 0.8;
    const drift = a * (0.02 + s2 * 0.04);
    arr[i * 3] = jet.origin.x + jet.dir.x * speed * a + side.x * spreadA * a * 0.5 + up2.x * spreadB * a * 0.5 + drift * (s0 - 0.5);
    arr[i * 3 + 1] = jet.origin.y + jet.dir.y * speed * a + side.y * spreadA * a * 0.5 + up2.y * spreadB * a * 0.5 + a * 0.05 * (s1 - 0.3);
    arr[i * 3 + 2] = jet.origin.z + jet.dir.z * speed * a + side.z * spreadA * a * 0.5 + up2.z * spreadB * a * 0.5;
  }
  attr.needsUpdate = true;
  const fade = age < 1 ? age : Math.max(0, 1 - (age - 8) / 10);
  (jet.points.material as THREE.PointsMaterial).opacity = 0.9 * Math.min(1, fade);
}

export interface SpaceSet {
  group: THREE.Group;
  earth: THREE.Mesh;
  ring: THREE.Group;
  airlockDoor: THREE.Mesh;
  airlockLamp: THREE.Mesh;
  airlockFlood: THREE.PointLight;
  sunMesh: THREE.Mesh;
  sunGlow: THREE.Sprite;
  sunLight: THREE.DirectionalLight;
  photoLight: THREE.PointLight;
  earthFill: THREE.HemisphereLight;
  stars: THREE.Points;
  debris: THREE.Group;
  baseSpeck: THREE.Group;
  baseBlink: THREE.Mesh;
  climber: THREE.Mesh;
  muzzleFlash: THREE.Mesh;
  muzzleLight: THREE.PointLight;
  fireflyGlow: THREE.Sprite;
  bullets: THREE.Mesh[];
  bulletStarts: THREE.Vector3[];
  bulletDirs: THREE.Vector3[];
  vaporJets: VaporJet[];
  iceClouds: VaporJet[];
  dropCam: THREE.Group;
  thrusterJet: THREE.Points;
  thrusterSeeds: Float32Array;
}

export function sunColorAt(t: number): THREE.Color {
  const k = 1 - sunVisibility(t);
  return new THREE.Color(0xfff2dc).lerp(new THREE.Color(0xff8a3c), Math.min(1, k * 1.2));
}

export function buildSpace(): SpaceSet {
  const group = new THREE.Group();

  // ---- Earth ----------------------------------------------------------
  const earthGeo = buildVoxelGeometry(
    {
      size: [90, 90, 90],
      at(x, y, z) {
        const cx = x - 45, cy = y - 45, cz = z - 45;
        const d = Math.sqrt(cx * cx + cy * cy + cz * cz);
        const R = 40;
        if (d > R + 2.6) return null;
        if (d > R) {
          // Cloud shell.
          const n = fbm3(cx * 0.16 + 9, cy * 0.16, cz * 0.16, 3);
          if (n > 0.62 && d < R + 2.4) return 0xf4f7fb;
          return null;
        }
        const lat = cy / R;
        if (Math.abs(lat) > 0.82) return 0xe8eef4; // ice caps
        const n = fbm3(cx * 0.09, cy * 0.09, cz * 0.09, 4);
        if (n > 0.56) {
          const g = fbm3(cx * 0.3 + 5, cy * 0.3, cz * 0.3, 2);
          return g > 0.5 ? 0x4d7a42 : 0x8a7a4d; // land
        }
        const depth = fbm3(cx * 0.2 + 3, cy * 0.2, cz * 0.2, 2);
        return depth > 0.5 ? 0x1d4e80 : 0x163a61; // ocean
      },
    },
    { voxel: EARTH_R / 40, anchor: "center" },
  );
  const earth = new THREE.Mesh(earthGeo, voxelMaterial({ roughness: 0.9, metalness: 0 }));
  earth.position.copy(EARTH_CENTER);
  group.add(earth);

  // ---- Stars ----------------------------------------------------------
  const starN = 2600;
  const starPos = new Float32Array(starN * 3);
  const starCol = new Float32Array(starN * 3);
  const rng = mulberry32(4242);
  const c = new THREE.Color();
  for (let i = 0; i < starN; i++) {
    const u = rng() * 2 - 1;
    const th = rng() * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    const R = 42000;
    starPos[i * 3] = r * Math.cos(th) * R;
    starPos[i * 3 + 1] = u * R;
    starPos[i * 3 + 2] = r * Math.sin(th) * R;
    const k = rng();
    if (k > 0.9) c.setHex(0xaac4ff); else if (k > 0.8) c.setHex(0xffe0b8); else c.setHex(0xffffff);
    const b = 0.35 + rng() * 0.65;
    starCol[i * 3] = c.r * b; starCol[i * 3 + 1] = c.g * b; starCol[i * 3 + 2] = c.b * b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(starCol, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
    size: 1.7, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.95,
    depthWrite: false,
  }));
  group.add(stars);

  // ---- Sun ------------------------------------------------------------
  const sunMesh = new THREE.Mesh(
    voxelSphere(5, 0xfff6e0, { voxel: 68 }),
    new THREE.MeshBasicMaterial({ color: 0xfff2d0 }),
  );
  group.add(sunMesh);
  const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture("rgba(255,236,200,0.9)", "rgba(255,150,60,0)"),
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  sunGlow.scale.setScalar(5200);
  group.add(sunGlow);
  const sunLight = new THREE.DirectionalLight(0xfff2dc, 3.0);
  sunLight.position.set(1000, -800, 0);
  sunLight.target.position.set(0, 0, 0);
  group.add(sunLight, sunLight.target);
  const earthFill = new THREE.HemisphereLight(0x0a0d18, 0x3a5f92, 1.0);
  group.add(earthFill);
  const amb = new THREE.AmbientLight(0x181d28, 0.5);
  group.add(amb);

  // ---- 黄河站 ----------------------------------------------------------
  const station = new THREE.Group();
  const hullC = 0x788089, hullD = 0x596069, accent = 0xa84e28;
  // Hub: voxel cylinder.
  const hubGeo = buildVoxelGeometry(
    {
      size: [22, 16, 22],
      at(x, y, z) {
        const dx = x - 11, dz = z - 11;
        const d = Math.sqrt(dx * dx + dz * dz);
        if (d > 9.5) return null;
        if (d > 8 && (y === 3 || y === 12)) return accent;
        if (d > 8.4) return hullC;
        return hullD;
      },
    },
    { voxel: 1, anchor: "center" },
  );
  const hub = new THREE.Mesh(hubGeo, voxelMaterial({ roughness: 0.6, metalness: 0.35 }));
  station.add(hub);
  // Rotating ring.
  const ring = new THREE.Group();
  const ringShades = [0x6e767f, 0x646c75, 0x777f89, 0x5c646d];
  const ringGeo = buildVoxelGeometry(
    {
      size: [64, 8, 64],
      at(x, y, z) {
        const dx = x - 32, dz = z - 32;
        const d = Math.sqrt(dx * dx + dz * dz);
        const dy = y - 4;
        const ringDist = Math.sqrt((d - 27.5) * (d - 27.5) + dy * dy * 1.8);
        if (ringDist > 3.4) return null;
        const h = hash3(x, y, z);
        if (d > 29.5) return h > 0.75 ? 0x8b939d : ringShades[(x + z) % 4]!;
        if (h > 0.975) return accent;
        return ringShades[Math.floor(h * 31) % 4]!;
      },
    },
    { voxel: 2, anchor: "center" },
  );
  const ringMesh = new THREE.Mesh(ringGeo, voxelMaterial({ roughness: 0.6, metalness: 0.35 }));
  ring.add(ringMesh);
  // Spokes.
  for (let i = 0; i < 4; i++) {
    const spoke = box(46, 1.6, 1.6, 0x8a929c, { metalness: 0.4, roughness: 0.5 });
    spoke.position.set(0, 0, 0);
    spoke.rotation.y = (i * Math.PI) / 4;
    spoke.scale.x = 1;
    const len = 46;
    spoke.position.set(Math.cos((i * Math.PI) / 2) * (len / 2 + 6), 0, Math.sin((i * Math.PI) / 2) * (len / 2 + 6));
    spoke.rotation.y = -(i * Math.PI) / 2;
    ring.add(spoke);
  }
  // Rim window lights.
  const winGeo = new THREE.BoxGeometry(0.9, 0.5, 0.3);
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffe2a8 });
  const windows = new THREE.InstancedMesh(winGeo, winMat, 48);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const r = 62;
    m4.makeRotationY(-a);
    m4.setPosition(Math.cos(a) * r, (i % 2 ? 1.4 : -1.4), Math.sin(a) * r);
    windows.setMatrixAt(i, m4);
  }
  windows.instanceMatrix.needsUpdate = true;
  ring.add(windows);
  station.add(ring);
  // Elevator ribbon down + counterweight mast up.
  const cable = box(2.2, 8100, 0.5, 0x555c66, { metalness: 0.5, roughness: 0.5 });
  cable.position.set(0, -4058, 0);
  station.add(cable);
  const mast = box(1.4, 46, 1.4, 0x7a828c, { metalness: 0.5, roughness: 0.5 });
  mast.position.set(0, 30, 0);
  station.add(mast);
  // Docking arm and airlock on the +X face.
  const dock = box(6, 5, 5, hullD, { metalness: 0.4, roughness: 0.5 });
  dock.position.set(11, 0, 0);
  station.add(dock);
  const lockFrame = box(1.2, 5.4, 5.4, 0x4a515a, { metalness: 0.5, roughness: 0.4 });
  lockFrame.position.set(14.2, 0, 0);
  station.add(lockFrame);
  const airlockDoor = box(0.7, 4.2, 4.2, 0xb8c0ca, { metalness: 0.6, roughness: 0.35 });
  airlockDoor.position.set(14.6, 0, 0);
  station.add(airlockDoor);
  const airlockLamp = box(0.5, 0.5, 0.5, 0xff3020, { emissive: 0xff2010, emissiveIntensity: 3 });
  airlockLamp.position.set(14.8, 3.2, 0);
  station.add(airlockLamp);
  const airlockFlood = new THREE.PointLight(0xdfe8ff, 0, 160, 1.8);
  airlockFlood.position.set(18, 6, 0);
  station.add(airlockFlood);
  // Hull work-lights: the station reads as inhabited even on its night side.
  const hullFloodA = new THREE.PointLight(0xcfe0ff, 55, 110, 1.9);
  hullFloodA.position.set(16, 10, 6);
  station.add(hullFloodA);
  const hullFloodB = new THREE.PointLight(0xffe2b8, 40, 100, 1.9);
  hullFloodB.position.set(-12, -8, -8);
  station.add(hullFloodB);
  // The photographer's fill light, on during the group photo.
  const photoLight = new THREE.PointLight(0xf2f6ff, 60, 60, 1.8);
  photoLight.position.set(90, 4.5, 0);
  group.add(photoLight);
  // Beacons.
  const beaconTop = box(0.6, 0.6, 0.6, 0xff3020, { emissive: 0xff2010, emissiveIntensity: 3 });
  beaconTop.position.set(0, 53.5, 0);
  beaconTop.name = "beacon";
  station.add(beaconTop);
  group.add(station);

  // Climber car on the ribbon.
  const climber = box(3.4, 5, 3.4, 0xc8b46a, { metalness: 0.4, roughness: 0.5 });
  climber.position.set(0, -3000, 2.6);
  group.add(climber);

  // ---- Debris field ----------------------------------------------------
  const debris = new THREE.Group();
  const drng = mulberry32(808);
  for (let i = 0; i < 46; i++) {
    const kind = drng();
    let chunk: THREE.Mesh;
    if (kind > 0.75) {
      chunk = box(1.4 + drng() * 2, 0.3, 0.3, 0x8a6a3a, { metalness: 0.6, roughness: 0.4 });
    } else if (kind > 0.5) {
      chunk = box(0.5 + drng(), 0.5 + drng(), 0.5 + drng(), 0xb8b0a0, { roughness: 0.8 });
    } else {
      chunk = box(0.4 + drng() * 1.6, 0.4 + drng() * 1.2, 0.4 + drng() * 1.4, 0x6a7078, { metalness: 0.5, roughness: 0.5 });
    }
    const a = drng() * Math.PI * 2;
    const r = 130 + drng() * 700;
    chunk.position.set(Math.cos(a) * r, (drng() - 0.5) * 120, Math.sin(a) * r);
    chunk.rotation.set(drng() * 3, drng() * 3, drng() * 3);
    chunk.userData.spin = [(drng() - 0.5) * 0.1, (drng() - 0.5) * 0.1, (drng() - 0.5) * 0.1];
    chunk.userData.baseRot = [chunk.rotation.x, chunk.rotation.y, chunk.rotation.z];
    debris.add(chunk);
  }
  group.add(debris);

  // ---- 一号基地 speck ---------------------------------------------------
  const baseSpeck = new THREE.Group();
  const b1 = box(30, 12, 12, 0x8a929c, { metalness: 0.4 });
  const b2 = box(10, 26, 10, 0x7a828c, { metalness: 0.4 });
  const b3 = box(46, 3, 3, 0x9aa2ac, { metalness: 0.4 });
  baseSpeck.add(b1, b2, b3);
  const baseBlink = box(2.5, 2.5, 2.5, 0xff4030, { emissive: 0xff2010, emissiveIntensity: 4 });
  baseBlink.position.set(0, 16, 0);
  baseSpeck.add(baseBlink);
  baseSpeck.position.set(30000, 2400, -26000);
  group.add(baseSpeck);

  // ---- Zhang's shooting rig -------------------------------------------
  const muzzleFlash = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.16, 0.34),
    new THREE.MeshBasicMaterial({
      color: 0xffd890, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }),
  );
  muzzleFlash.visible = false;
  group.add(muzzleFlash);
  const muzzleLight = new THREE.PointLight(0xffc866, 0, 26, 2);
  group.add(muzzleLight);
  // The "firefly" — how the flashes read from 5 km away.
  const fireflyGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture("rgba(255,220,150,1)", "rgba(255,150,50,0)"),
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  fireflyGlow.scale.setScalar(6);
  fireflyGlow.visible = false;
  group.add(fireflyGlow);

  // ---- Bullets ----------------------------------------------------------
  const bulletGeo = new THREE.BoxGeometry(0.2, 0.2, 0.62);
  const bulletMat = new THREE.MeshStandardMaterial({ color: 0x7a6f60, metalness: 0.6, roughness: 0.35, emissive: 0x3d3226, emissiveIntensity: 1.1 });
  const bullets: THREE.Mesh[] = [];
  const bulletStarts: THREE.Vector3[] = [];
  const bulletDirs: THREE.Vector3[] = [];
  const slots = crowdSlots();
  const muzzle = ZHANG_POS.clone().add(new THREE.Vector3(-1.2, 0.62, 0));
  FIRE_TIMES.forEach((fire, i) => {
    const volley = Math.floor(i / 10);
    const inVolley = i % 10;
    // Volley v aims at its target slot; rounds 8-9 of volleys 0/1 stray wide.
    let slotIdx = VICTIM_SLOTS[volley === 0 ? 0 : volley === 1 ? 2 : 4]!;
    if (volley === 0 && inVolley >= 8) slotIdx = VICTIM_SLOTS[1]!;
    if (volley === 1 && inVolley >= 8) slotIdx = VICTIM_SLOTS[3]!;
    const target = slots[slotIdx]!.pos.clone().add(new THREE.Vector3(0, 0.6, 0));
    const dir = target.sub(muzzle).normalize();
    const mesh = new THREE.Mesh(bulletGeo, bulletMat);
    mesh.visible = false;
    bullets.push(mesh);
    bulletStarts.push(muzzle.clone());
    bulletDirs.push(dir);
    group.add(mesh);
  });

  // ---- Vapor jets + ice clouds -----------------------------------------
  const vaporJets: VaporJet[] = [];
  const iceClouds: VaporJet[] = [];
  const jetDir = new THREE.Vector3(1, 0.12, 0);
  IMPACT_TIMES.forEach((t0, vi) => {
    const slot = slots[VICTIM_SLOTS[vi]!]!;
    const origin = slot.pos.clone().add(new THREE.Vector3(0.25, 0.6, 0));
    const blood = CRACKED_VICTIMS.includes(vi);
    const jet = makeVaporJet(origin, t0, jetDir, blood, 100 + vi * 7);
    vaporJets.push(jet);
    group.add(jet.points);
    if (blood) {
      const ice = makeVaporJet(origin, t0 + 1.2, new THREE.Vector3(0.6, 0.5, 0.2), false, 300 + vi * 11);
      (ice.points.material as THREE.PointsMaterial).size = 0.06;
      iceClouds.push(ice);
      group.add(ice.points);
    }
  });

  // ---- The photographer's dropped camera --------------------------------
  const dropCam = new THREE.Group();
  const camBody = box(0.16, 0.1, 0.1, 0x1c1f24, { roughness: 0.4 });
  const camLens = box(0.06, 0.06, 0.08, 0x0e1013, { roughness: 0.2 });
  camLens.position.z = 0.08;
  dropCam.add(camBody, camLens);
  dropCam.visible = false;
  group.add(dropCam);

  // ---- Zhang's thruster plume -------------------------------------------
  const TN = 70;
  const thrusterSeeds = new Float32Array(TN * 4);
  for (let i = 0; i < TN; i++) {
    thrusterSeeds[i * 4] = hash3(i, 21, 3);
    thrusterSeeds[i * 4 + 1] = hash3(i, 22, 5);
    thrusterSeeds[i * 4 + 2] = hash3(i, 23, 7);
    thrusterSeeds[i * 4 + 3] = hash3(i, 24, 11);
  }
  const thrusterGeo = new THREE.BufferGeometry();
  thrusterGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(TN * 3), 3));
  const thrusterJet = new THREE.Points(thrusterGeo, new THREE.PointsMaterial({
    color: 0xdfe8ff, size: 0.35, transparent: true, opacity: 0.0,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  thrusterJet.frustumCulled = false;
  group.add(thrusterJet);

  return {
    group, earth, ring, airlockDoor, airlockLamp, airlockFlood,
    sunMesh, sunGlow, sunLight, photoLight, earthFill, stars, debris, baseSpeck, baseBlink,
    climber, muzzleFlash, muzzleLight, fireflyGlow,
    bullets, bulletStarts, bulletDirs, vaporJets, iceClouds, dropCam,
    thrusterJet, thrusterSeeds,
  };
}

/** Muzzle world position while aiming (Zhang at ZHANG_POS facing -X). */
export function muzzleWorld(): THREE.Vector3 {
  return ZHANG_POS.clone().add(new THREE.Vector3(-0.72, 0.62, 0));
}

/** Deterministic muzzle pulse: sum of decaying flashes at each fire time. */
export function muzzlePulse(t: number): number {
  let p = 0;
  for (const ft of FIRE_TIMES) {
    const d = t - ft;
    if (d >= 0 && d < 0.2) p = Math.max(p, Math.exp(-d * 26));
  }
  return p;
}

export function bulletPosition(i: number, t: number, out: THREE.Vector3, starts: THREE.Vector3[], dirs: THREE.Vector3[]): boolean {
  const fire = FIRE_TIMES[i]!;
  const age = t - fire;
  if (age < 0 || age > 9.9) return false;
  out.copy(starts[i]!).addScaledVector(dirs[i]!, age * 500);
  return true;
}

/** Faceplate state for a wearer at time t. */
export function visorAt(t: number, cracked: boolean, impactT: number): "gold" | "clear" | "cracked" {
  if (cracked && t >= impactT + 0.25) return "cracked";
  if (t >= VISOR_CLEAR_T) return "clear";
  return "gold";
}

import * as THREE from "three";
import {
  applyPose,
  buildVoxelGeometry,
  createFigure,
  float as floatPose,
  lerpPose,
  voxelMaterial,
  voxelSphere,
  type Figure,
} from "@agentbench/voxel-kit";
import type { CharacterSkins } from "../cast/skins";
import { createTransponderMesh } from "../cast/props";
import { IMPACT_BURST_TIMES, VACUUM_FIRE_TIMES } from "../data/timeline";

export interface OrbitSet {
  root: THREE.Group;
  earthGroup: THREE.Group;
  sunGroup: THREE.Group;
  sunLight: THREE.DirectionalLight;
  earthshineLight: THREE.DirectionalLight;
  stationGroup: THREE.Group;
  hatchDoorLeft: THREE.Mesh;
  hatchDoorRight: THREE.Mesh;
  airlockBeaconMesh: THREE.Mesh;
  airlockBeaconMat: THREE.MeshBasicMaterial;
  baseOneLockerGroup: THREE.Group;
  transponder: THREE.Group;
  delegates: Figure[];
  delegateBaseOffsets: Array<[number, number, number]>;
  muzzleFlashLight: THREE.PointLight;
  muzzleFlashMesh: THREE.Mesh;
  bullets: THREE.Mesh[];
  impactVapors: THREE.Mesh[];
  bloodCrystals: THREE.Mesh[];
  zhangThrusterPuffs: THREE.Mesh[];
  retreatThrusterPuffs: THREE.Mesh[];
  update(time: number, opts: {
    sunsetProgress: number;
    hatchOpen: number;
    beaconGreen: boolean;
    visorsClear: boolean;
    delegatesEgressProgress: number;
    retreatProgress: number;
    zhangPosition: THREE.Vector3;
    muzzlePosition: THREE.Vector3;
    thrusterPosition: THREE.Vector3;
    thrusterDir: THREE.Vector3;
    zhangThrusterActive: boolean;
  }): void;
}

function hash3(x: number, y: number, z: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return n - Math.floor(n);
}

function createStarfield(): THREE.Points {
  const count = 1400;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const c = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const theta = hash3(i, 1, 2) * Math.PI * 2;
    const phi = Math.acos(2 * hash3(i, 3, 4) - 1);
    const r = 650 + hash3(i, 5, 6) * 180;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const tint = hash3(i, 7, 8);
    if (tint < 0.2) c.setHex(0xb8d4ff);
    else if (tint < 0.4) c.setHex(0xffe7c2);
    else c.setHex(0xf2f5fa);
    const dim = 0.55 + hash3(i, 9, 10) * 0.45;
    colors[i * 3] = c.r * dim;
    colors[i * 3 + 1] = c.g * dim;
    colors[i * 3 + 2] = c.b * dim;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  // Crisp square pixel star texture (no soft round circles)
  const canvas = document.createElement("canvas");
  canvas.width = 4;
  canvas.height = 4;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 4, 4);
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;

  const mat = new THREE.PointsMaterial({
    size: 2.8,
    map: tex,
    vertexColors: true,
    sizeAttenuation: true,
    transparent: false,
  });
  return new THREE.Points(geo, mat);
}

function buildYellowRiverStation(): {
  group: THREE.Group;
  hatchDoorLeft: THREE.Mesh;
  hatchDoorRight: THREE.Mesh;
  airlockBeaconMesh: THREE.Mesh;
  airlockBeaconMat: THREE.MeshBasicMaterial;
} {
  const group = new THREE.Group();
  group.name = "station:yellow-river";

  // Massive wheel counterweight (radius ~26 voxels * 2.2 = 57m) + radial spokes + central hub
  const wheelGeo = buildVoxelGeometry(
    {
      size: [56, 56, 12],
      at(x, y, z) {
        const dx = x - 27.5;
        const dy = y - 27.5;
        const r = Math.sqrt(dx * dx + dy * dy);
        // Outer torus rim
        if (r >= 22.5 && r <= 26.8 && z >= 2 && z <= 9) {
          if (z === 2 || z === 9) return 0x8693a2;
          if (Math.abs(dx) < 2 || Math.abs(dy) < 2) return 0xd48e3d; // docking sector stripe
          return (x + y) % 5 === 0 ? 0xaab6c4 : 0xc8d2dc;
        }
        // 4 structural spokes
        const onCross = (Math.abs(dx) <= 1.6 || Math.abs(dy) <= 1.6) && r < 23;
        if (onCross && z >= 4 && z <= 7) {
          return 0x73808f;
        }
        // Central hub core
        if (r <= 6.2 && z >= 1 && z <= 10) {
          return z === 1 || z === 10 ? 0x5c6775 : 0x9aa6b4;
        }
        return null;
      },
    },
    { voxel: 2.1, anchor: "center" },
  );
  const wheelMesh = new THREE.Mesh(
    wheelGeo,
    voxelMaterial({ roughness: 0.48, metalness: 0.62 }),
  );
  wheelMesh.castShadow = true;
  wheelMesh.receiveShadow = true;
  group.add(wheelMesh);

  // Foreground airlock docking bay facing Zhang (+Z side of hub)
  const bayHull = new THREE.Mesh(
    new THREE.BoxGeometry(22, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xb0bcc9, roughness: 0.45, metalness: 0.65 }),
  );
  bayHull.position.set(0, 0, 14);
  group.add(bayHull);

  // Dark airlock recess behind sliding hatch doors
  const bayRecess = new THREE.Mesh(
    new THREE.BoxGeometry(11, 10, 4),
    new THREE.MeshBasicMaterial({ color: 0x090d14 }),
  );
  bayRecess.position.set(0, 0, 18.6);
  group.add(bayRecess);

  // Sliding split hatch doors
  const doorMat = new THREE.MeshStandardMaterial({
    color: 0x5b6776,
    roughness: 0.4,
    metalness: 0.72,
  });
  const hatchDoorLeft = new THREE.Mesh(new THREE.BoxGeometry(5.6, 10.2, 1.4), doorMat);
  hatchDoorLeft.position.set(-2.8, 0, 20.3);
  const hatchDoorRight = new THREE.Mesh(new THREE.BoxGeometry(5.6, 10.2, 1.4), doorMat);
  hatchDoorRight.position.set(2.8, 0, 20.3);
  group.add(hatchDoorLeft, hatchDoorRight);

  // Airlock status light (RED -> GREEN)
  const airlockBeaconMat = new THREE.MeshBasicMaterial({ color: 0xe6352b });
  const airlockBeaconMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 1.4, 1.4),
    airlockBeaconMat,
  );
  airlockBeaconMesh.position.set(7.4, 4.6, 20.5);
  group.add(airlockBeaconMesh);

  // Window strip glints along rim
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffe49e });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const win = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.1, 1.2), winMat);
    win.position.set(Math.cos(a) * 52, Math.sin(a) * 52, 8.2);
    win.rotation.z = a;
    group.add(win);
  }

  // Space Elevator Tether descending straight downward toward Earth
  const tetherMat = new THREE.MeshStandardMaterial({
    color: 0x6f7e8f,
    metalness: 0.75,
    roughness: 0.4,
  });
  const tetherMain = new THREE.Mesh(new THREE.BoxGeometry(1.6, 220, 1.6), tetherMat);
  tetherMain.position.set(0, -162, -4);
  group.add(tetherMain);
  for (let ty = -60; ty >= -250; ty -= 28) {
    const marker = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.2, 2.6),
      new THREE.MeshBasicMaterial({ color: 0x66b8ff }),
    );
    marker.position.set(0, ty, -4);
    group.add(marker);
  }

  return { group, hatchDoorLeft, hatchDoorRight, airlockBeaconMesh, airlockBeaconMat };
}

function buildSpaceShipyardSkeleton(): THREE.Group {
  const group = new THREE.Group();
  const frameGeo = buildVoxelGeometry(
    {
      size: [32, 14, 14],
      at(x, y, z) {
        const edgeX = x === 0 || x === 31 || x % 6 === 0;
        const edgeY = y === 0 || y === 13;
        const edgeZ = z === 0 || z === 13;
        const count = (edgeX ? 1 : 0) + (edgeY ? 1 : 0) + (edgeZ ? 1 : 0);
        if (count >= 2) return (x + y + z) % 7 === 0 ? 0xc47f35 : 0x566270;
        return null;
      },
    },
    { voxel: 4.5, anchor: "center" },
  );
  const frame = new THREE.Mesh(
    frameGeo,
    voxelMaterial({ roughness: 0.6, metalness: 0.6 }),
  );
  group.add(frame);

  for (const bx of [-62, 0, 62]) {
    const beacon = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 2.4, 2.4),
      new THREE.MeshBasicMaterial({ color: 0xff8c38 }),
    );
    beacon.position.set(bx, 32, 32);
    group.add(beacon);
  }
  return group;
}

function buildBaseOneLocker(transponder: THREE.Group): THREE.Group {
  const group = new THREE.Group();
  group.name = "set:base1-locker";
  const hullMat = new THREE.MeshStandardMaterial({
    color: 0x262f3b,
    roughness: 0.72,
    metalness: 0.45,
  });
  const wall = new THREE.Mesh(new THREE.BoxGeometry(5.5, 3.2, 0.3), hullMat);
  wall.position.set(0, 1.6, -1.8);
  const leftBulkhead = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.2, 4.5), hullMat);
  leftBulkhead.position.set(-2.6, 1.6, 0);
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.25, 4.5), hullMat);
  ceiling.position.set(0, 3.2, 0);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.25, 4.5), hullMat);
  floor.position.set(0, -0.125, 0);
  const lockerBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 1.85, 0.7),
    new THREE.MeshStandardMaterial({ color: 0x384554, roughness: 0.6, metalness: 0.5 }),
  );
  lockerBox.position.set(-1.15, 0.95, -1.35);
  const shelf = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.05, 0.65),
    new THREE.MeshStandardMaterial({ color: 0x5c6b7c, metalness: 0.6, roughness: 0.4 }),
  );
  shelf.position.set(-1.15, 1.38, -1.25);

  transponder.position.set(-1.15, 1.47, -1.16);
  group.add(wall, leftBulkhead, ceiling, floor, lockerBox, shelf, transponder);

  const bayLight = new THREE.PointLight(0x7caee0, 2.8, 8, 1.3);
  bayLight.position.set(0.3, 2.5, 0.3);
  const lockerWarm = new THREE.PointLight(0xff8444, 1.6, 2.8, 1.8);
  lockerWarm.position.set(-1.0, 1.6, -0.9);
  group.add(bayLight, lockerWarm);
  return group;
}

export function createOrbitSet(skins: CharacterSkins): OrbitSet {
  const root = new THREE.Group();
  root.name = "set:orbit";

  // 1. Starfield
  root.add(createStarfield());

  // 2. Voxel Earth & Cloud Shell (pure voxelSphere, zero smooth primitives)
  const earthGroup = new THREE.Group();
  earthGroup.position.set(0, -238, -155);

  const earthGeo = voxelSphere(
    28,
    (x, y, z, distNorm) => {
      if (distNorm < 0.88) return null; // hollow inner core for faster build while keeping solid surface
      const n1 = Math.sin(x * 0.24 + z * 0.19) * Math.cos(y * 0.22 - x * 0.13);
      const n2 = Math.sin(x * 0.52 - y * 0.44 + z * 0.37);
      const land = n1 * 0.65 + n2 * 0.35;
      const lat = Math.abs(y - 28) / 28;
      if (lat > 0.84) return 0xdce7f2; // polar ice
      if (land > 0.22) return land > 0.45 ? 0x8a7954 : 0x3f6b48; // desert & green land
      if (land > 0.12) return 0x265d85; // coastal shelf
      return (x + y + z) % 2 === 0 ? 0x0e2a4f : 0x133561; // deep ocean
    },
    { voxel: 7.4 },
  );
  const earthMesh = new THREE.Mesh(
    earthGeo,
    voxelMaterial({ roughness: 0.58, metalness: 0.12 }),
  );
  earthGroup.add(earthMesh);

  // Voxel cloud canopy shell (blushes pink/amber at sunset)
  const cloudGeo = voxelSphere(
    30,
    (x, y, z, distNorm) => {
      if (distNorm < 0.945) return null;
      const swirl = Math.sin(x * 0.28 + z * 0.34) + Math.cos(y * 0.45 - x * 0.21);
      if (swirl < 0.88) return null;
      return 0xf4ecec;
    },
    { voxel: 7.4 },
  );
  const cloudMat = voxelMaterial({
    roughness: 0.95,
    metalness: 0,
    transparent: true,
    opacity: 0.72,
  });
  const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
  earthGroup.add(cloudMesh);
  root.add(earthGroup);

  // 3. Voxel Sun & Sunset Halo
  const sunGroup = new THREE.Group();
  const sunCore = new THREE.Mesh(
    new THREE.BoxGeometry(28, 28, 28),
    new THREE.MeshBasicMaterial({ color: 0xfff3d4 }),
  );
  const sunHalo1 = new THREE.Mesh(
    new THREE.BoxGeometry(46, 46, 12),
    new THREE.MeshBasicMaterial({ color: 0xffa64d, transparent: true, opacity: 0.42 }),
  );
  const sunHalo2 = new THREE.Mesh(
    new THREE.BoxGeometry(74, 74, 8),
    new THREE.MeshBasicMaterial({ color: 0xff5a2b, transparent: true, opacity: 0.18 }),
  );
  sunGroup.add(sunCore, sunHalo1, sunHalo2);
  root.add(sunGroup);

  // Directional Sun + Earthshine Fill
  const sunLight = new THREE.DirectionalLight(0xfff0d4, 3.2);
  sunLight.castShadow = true;
  const earthshineLight = new THREE.DirectionalLight(0x3a6da8, 0.85);
  earthshineLight.position.set(0, -1, 0.3);
  const ambient = new THREE.AmbientLight(0x111824, 0.42);
  root.add(sunLight, earthshineLight, ambient);

  // 4. Yellow River Station + Space Shipyard + Base One dot
  const station = buildYellowRiverStation();
  station.group.position.set(0, 8, -245);
  root.add(station.group);

  const shipyard = buildSpaceShipyardSkeleton();
  shipyard.position.set(-155, 28, -380);
  shipyard.rotation.set(0.14, 0.42, -0.08);
  root.add(shipyard);

  const baseOneDistant = new THREE.Group();
  baseOneDistant.position.set(220, 42, 260);
  const b1Body = new THREE.Mesh(
    new THREE.BoxGeometry(10, 4, 4),
    new THREE.MeshStandardMaterial({ color: 0x9aa6b4, roughness: 0.5, metalness: 0.6 }),
  );
  const b1Beacon = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 1.8, 1.8),
    new THREE.MeshBasicMaterial({ color: 0x7ac7ff }),
  );
  b1Beacon.position.set(0, 3.5, 0);
  baseOneDistant.add(b1Body, b1Beacon);
  root.add(baseOneDistant);

  // 5. Base One Locker Set (for Shot 11)
  const transponder = createTransponderMesh();
  const baseOneLockerGroup = buildBaseOneLocker(transponder);
  baseOneLockerGroup.position.set(0, 0, 0);
  baseOneLockerGroup.visible = false;
  root.add(baseOneLockerGroup);

  // 6. Yellow River Station Photo Delegates (18 canonical voxel-kit figures in 3 rows!)
  const delegates: Figure[] = [];
  const delegateBaseOffsets: Array<[number, number, number]> = [];
  // Row 0 (front row): index 0, 1, 2 are the 3 key Targets! Index 3 is photographer facing them!
  const slots: Array<[number, number, number]> = [
    [-2.4, 0.2, 4.0], // Target 1 (front center-left)
    [0.0, 0.1, 4.1],  // Target 2 (front dead center)
    [2.4, 0.3, 4.0],  // Target 3 (front center-right)
    [-5.0, -0.2, 3.8],
    [5.0, 0.0, 3.9],
    // Row 1 (middle row)
    [-3.8, 2.2, 1.2],
    [-1.2, 2.1, 1.0],
    [1.3, 2.3, 1.1],
    [3.8, 2.0, 1.3],
    [-6.1, 1.8, 1.6],
    [6.1, 1.9, 1.5],
    // Row 2 (back row)
    [-2.8, 4.1, -1.6],
    [-0.2, 4.2, -1.8],
    [2.6, 4.0, -1.7],
    [-5.2, 3.7, -1.3],
    [5.1, 3.8, -1.4],
    [0.0, -0.4, 9.6], // Photographer hovering in front facing the crowd
  ];

  slots.forEach((slot, i) => {
    const bodySkin = skins.delegateBodies[i % skins.delegateBodies.length]!;
    const fig = createFigure({
      body: bodySkin.texture,
      clothes: skins.delegateSuitGold.texture,
      heightM: 1.78 + ((i % 3) - 1) * 0.04,
      arm: i % 4 === 3 ? "slim" : "classic",
    });
    fig.root.rotation.y = i === slots.length - 1 ? Math.PI : 0; // Photo group faces +Z toward Zhang & camera!
    station.group.add(fig.root);
    delegates.push(fig);
    delegateBaseOffsets.push(slot);
  });

  // 7. Muzzle flash in vacuum
  const muzzleFlashLight = new THREE.PointLight(0xffb44c, 0, 10, 1.6);
  const muzzleFlashMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.14, 0.24),
    new THREE.MeshBasicMaterial({ color: 0xffd788 }),
  );
  muzzleFlashMesh.visible = false;
  root.add(muzzleFlashLight, muzzleFlashMesh);

  // 8. 30 Projectile Meteorite Slugs flying from Zhang -> Targets
  const bullets: THREE.Mesh[] = [];
  const bulletGeo = new THREE.BoxGeometry(0.06, 0.06, 0.28);
  const bulletMat = new THREE.MeshBasicMaterial({ color: 0xffd99e });
  for (let i = 0; i < VACUUM_FIRE_TIMES.length; i++) {
    const b = new THREE.Mesh(bulletGeo, bulletMat);
    b.visible = false;
    root.add(b);
    bullets.push(b);
  }

  // 9. Impact White Vapor Plumes & Frozen Blood-Ice Crystals
  const impactVapors: THREE.Mesh[] = [];
  const vaporGeo = new THREE.BoxGeometry(0.65, 0.65, 0.65);
  for (let i = 0; i < 36; i++) {
    const v = new THREE.Mesh(
      vaporGeo,
      new THREE.MeshStandardMaterial({
        color: 0xeaf3fa,
        transparent: true,
        opacity: 0.72,
        roughness: 0.9,
      }),
    );
    v.visible = false;
    station.group.add(v);
    impactVapors.push(v);
  }

  const bloodCrystals: THREE.Mesh[] = [];
  const bloodGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
  for (let i = 0; i < 20; i++) {
    const bc = new THREE.Mesh(
      bloodGeo,
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xb51822 : 0xe33b44 }),
    );
    bc.visible = false;
    station.group.add(bc);
    bloodCrystals.push(bc);
  }

  // 10. Thruster Plume Voxel Cubes (Zhang & retreating delegates)
  const zhangThrusterPuffs: THREE.Mesh[] = [];
  const retreatThrusterPuffs: THREE.Mesh[] = [];
  const puffGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
  const puffMat = new THREE.MeshBasicMaterial({
    color: 0xdbeeff,
    transparent: true,
    opacity: 0.6,
  });
  for (let i = 0; i < 16; i++) {
    const p = new THREE.Mesh(puffGeo, puffMat);
    p.visible = false;
    root.add(p);
    zhangThrusterPuffs.push(p);
  }
  for (let i = 0; i < 30; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), puffMat);
    p.visible = false;
    station.group.add(p);
    retreatThrusterPuffs.push(p);
  }

  return {
    root,
    earthGroup,
    sunGroup,
    sunLight,
    earthshineLight,
    stationGroup: station.group,
    hatchDoorLeft: station.hatchDoorLeft,
    hatchDoorRight: station.hatchDoorRight,
    airlockBeaconMesh: station.airlockBeaconMesh,
    airlockBeaconMat: station.airlockBeaconMat,
    baseOneLockerGroup,
    transponder,
    delegates,
    delegateBaseOffsets,
    muzzleFlashLight,
    muzzleFlashMesh,
    bullets,
    impactVapors,
    bloodCrystals,
    zhangThrusterPuffs,
    retreatThrusterPuffs,
    update(time, opts) {
      // Gentle planetary & station rotation
      earthGroup.rotation.y = time * 0.004;
      station.group.children[0]!.rotation.z = time * 0.035; // wheel spin

      // Sunset progression: Sun sinks behind Earth's voxel horizon!
      const s = Math.min(1, Math.max(0, opts.sunsetProgress));
      const sunY = THREE.MathUtils.lerp(45, -135, s);
      const sunZ = -480;
      const sunX = -110;
      sunGroup.position.set(sunX, sunY, sunZ);
      sunLight.position.set(sunX, sunY + 35, sunZ + 120);

      // Sun color shifts: white-gold -> fiery tangerine -> deep dusk red -> orbital night
      const col = new THREE.Color();
      if (s < 0.45) {
        col.setHex(0xfff1d4).lerp(new THREE.Color(0xff9448), s / 0.45);
        sunLight.intensity = 3.2;
      } else if (s < 0.85) {
        col.setHex(0xff9448).lerp(new THREE.Color(0xd93c26), (s - 0.45) / 0.4);
        sunLight.intensity = THREE.MathUtils.lerp(3.2, 1.5, (s - 0.45) / 0.4);
      } else {
        col.setHex(0xd93c26).lerp(new THREE.Color(0x162238), (s - 0.85) / 0.15);
        sunLight.intensity = THREE.MathUtils.lerp(1.5, 0.25, (s - 0.85) / 0.15);
      }
      sunLight.color.copy(col);

      // Cloud pink/amber tint at sunset
      if (s > 0.2 && s < 0.88) {
        cloudMat.emissive.setHex(0x82303c);
        cloudMat.emissiveIntensity = Math.sin(((s - 0.2) / 0.68) * Math.PI) * 0.45;
      } else {
        cloudMat.emissiveIntensity = 0;
      }

      // Base One distant strobe & transponder blink
      b1Beacon.visible = Math.sin(time * 3.5) > 0;
      const led = transponder.userData.led as THREE.Mesh | undefined;
      if (led) led.visible = Math.sin(time * 5.2) > -0.2;

      // Yellow River Station airlock hatch & red/green status lamp
      const openAmt = opts.hatchOpen * 4.8;
      station.hatchDoorLeft.position.x = -2.8 - openAmt;
      station.hatchDoorRight.position.x = 2.8 + openAmt;
      station.airlockBeaconMat.color.setHex(opts.beaconGreen ? 0x35e87a : 0xe6352b);

      // Delegates egress & retreat choreography
      const egress = opts.delegatesEgressProgress;
      const retreat = opts.retreatProgress;
      const hit1 = time >= IMPACT_BURST_TIMES.target1Vapor;
      const hit2 = time >= IMPACT_BURST_TIMES.thrusterBlowout;
      const hit3 = time >= IMPACT_BURST_TIMES.visorCrackBlood;

      delegates.forEach((fig, i) => {
        const [bx, by, bz] = delegateBaseOffsets[i]!;
        const stagger = Math.max(0, Math.min(1, egress * 1.4 - (i % 6) * 0.08));
        const activeZ = THREE.MathUtils.lerp(16.0, bz + 26.0, stagger);
        const finalZ = THREE.MathUtils.lerp(activeZ, 16.0, retreat);
        const activeX = bx * stagger * (1 - retreat * 0.72);
        const activeY = by * stagger * (1 - retreat * 0.72);

        fig.root.visible = egress > 0.02 && retreat < 0.98;
        fig.root.position.set(activeX, activeY, finalZ);

        // Swap visor texture deterministically
        if (i === 0 && hit3) {
          fig.setClothes(skins.delegateSuitCrackedBlood.texture);
        } else if (opts.visorsClear) {
          fig.setClothes(skins.delegateSuitClear.texture);
        } else {
          fig.setClothes(skins.delegateSuitGold.texture);
        }

        // Hit casualties go limp (tilted tumble); survivors flail/thruster-dash back
        const isCasualty = (i === 0 && hit3) || (i === 1 && hit1) || (i === 2 && hit2) || ((i === 3 || i === 6) && hit2);
        if (isCasualty) {
          const limpPose = lerpPose(floatPose(time + i), {
            hips: [0.45, 0.3, -0.35],
            armR: [-0.4, 0, 0.85],
            armL: [-0.2, 0, -0.9],
            legR: [-0.3, 0, 0.25],
            legL: [0.1, 0, -0.2],
          }, 0.75);
          applyPose(fig, limpPose);
        } else {
          applyPose(fig, floatPose(time * 0.85 + i * 0.7));
        }
      });

      // Muzzle flash in vacuum (Cold Open shot at 9.2s + 30 shots in Shot 16)
      let flashPeak = 0;
      for (const ft of [9.2, ...VACUUM_FIRE_TIMES]) {
        const dt = time - ft;
        if (dt >= 0 && dt < 0.065) {
          flashPeak = Math.max(flashPeak, 1 - dt / 0.065);
        }
      }
      muzzleFlashLight.intensity = flashPeak * 9.0;
      muzzleFlashMesh.visible = flashPeak > 0.05;
      muzzleFlashLight.position.copy(opts.muzzlePosition);
      muzzleFlashMesh.position.copy(opts.muzzlePosition);
      muzzleFlashMesh.scale.setScalar(0.65 + flashPeak * 0.8);

      // 30 Projectiles traveling across the 5km void (from t_fire -> t_impact)
      bullets.forEach((b, i) => {
        const tFire = VACUUM_FIRE_TIMES[i]!;
        const burstIdx = Math.floor(i / 10);
        const tImpact =
          burstIdx === 0
            ? IMPACT_BURST_TIMES.target1Vapor + (i % 10) * 0.09
            : burstIdx === 1
              ? IMPACT_BURST_TIMES.thrusterBlowout + (i % 10) * 0.09
              : IMPACT_BURST_TIMES.visorCrackBlood + (i % 10) * 0.09;

        if (time < tFire || time > tImpact) {
          b.visible = false;
          return;
        }
        b.visible = true;
        const p = (time - tFire) / (tImpact - tFire);
        const targetOffset = delegateBaseOffsets[burstIdx]!;
        const sx = opts.muzzlePosition.x;
        const sy = opts.muzzlePosition.y;
        const sz = opts.muzzlePosition.z;
        // Slight deliberate collateral scatter on final few rounds
        const scatterX = i >= 25 ? ((i % 3) - 1) * 1.4 : 0;
        const tx = station.group.position.x + targetOffset[0] + scatterX;
        const ty = station.group.position.y + targetOffset[1] + 1.1;
        const tz = station.group.position.z + targetOffset[2] + 26.0;
        b.position.set(
          THREE.MathUtils.lerp(sx, tx, p),
          THREE.MathUtils.lerp(sy, ty, p),
          THREE.MathUtils.lerp(sz, tz, p),
        );
      });

      // Impact white oxygen/thruster vapor bursts
      impactVapors.forEach((v, i) => {
        const burstGroup = Math.floor(i / 12);
        const t0 =
          burstGroup === 0
            ? IMPACT_BURST_TIMES.target1Vapor
            : burstGroup === 1
              ? IMPACT_BURST_TIMES.thrusterBlowout
              : IMPACT_BURST_TIMES.visorCrackBlood;
        const age = time - t0;
        if (age < 0 || age > 9.0) {
          v.visible = false;
          return;
        }
        v.visible = true;
        const origin = delegateBaseOffsets[burstGroup]!;
        const dirX = Math.sin(i * 2.1 + burstGroup);
        const dirY = Math.cos(i * 1.7 + burstGroup);
        const dirZ = Math.sin(i * 3.3) * 0.5 + 0.5;
        const speed = burstGroup === 1 ? 2.4 : 1.35;
        v.position.set(
          origin[0] + dirX * age * speed,
          origin[1] + 1.1 + dirY * age * speed,
          origin[2] + 26.0 + dirZ * age * speed,
        );
        v.scale.setScalar(0.5 + age * 0.65);
        (v.material as THREE.MeshStandardMaterial).opacity = Math.max(0, 0.72 * (1 - age / 9.0));
      });

      // Frozen crimson blood-ice crystals jetting from Target 1's cracked visor
      bloodCrystals.forEach((bc, i) => {
        const age = time - IMPACT_BURST_TIMES.visorCrackBlood;
        if (age < 0 || age > 11.0) {
          bc.visible = false;
          return;
        }
        bc.visible = true;
        const origin = delegateBaseOffsets[0]!;
        bc.position.set(
          origin[0] + Math.sin(i * 2.7) * age * 0.55,
          origin[1] + 1.55 + Math.cos(i * 1.9) * age * 0.42,
          origin[2] + 26.3 + (0.4 + (i % 4) * 0.22) * age,
        );
        bc.rotation.set(age * 1.8 + i, age * 1.2, 0);
      });

      // Retreat thruster plumes for escaping delegates
      retreatThrusterPuffs.forEach((p, i) => {
        if (retreat <= 0.01 || retreat >= 0.96) {
          p.visible = false;
          return;
        }
        p.visible = true;
        const owner = delegates[i % 10]!;
        const phase = ((time * 2.8 + i * 0.21) % 1);
        p.position.set(
          owner.root.position.x + Math.sin(i) * 0.4,
          owner.root.position.y + 1.1 + Math.cos(i) * 0.3,
          owner.root.position.z + phase * 6.5,
        );
        p.scale.setScalar(0.6 + phase * 1.1);
      });

      // Zhang backpack thruster puffs during Epilogue
      zhangThrusterPuffs.forEach((p, i) => {
        if (!opts.zhangThrusterActive) {
          p.visible = false;
          return;
        }
        p.visible = true;
        const phase = ((time * 3.4 + i * 0.17) % 1);
        const dist = phase * 2.8;
        p.position.set(
          opts.thrusterPosition.x + opts.thrusterDir.x * dist + Math.sin(i * 2.3) * 0.14,
          opts.thrusterPosition.y + opts.thrusterDir.y * dist + Math.cos(i * 1.7) * 0.12,
          opts.thrusterPosition.z + opts.thrusterDir.z * dist,
        );
        p.scale.setScalar(0.4 + phase * 0.8);
      });
    },
  };
}

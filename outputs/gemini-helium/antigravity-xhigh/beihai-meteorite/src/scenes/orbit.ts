import * as THREE from "three";
import {
  buildVoxelGeometry,
  createFigure,
  voxelMaterial,
  voxelModel,
  voxelSphere,
  type Figure,
  type Skin,
} from "@agentbench/voxel-kit";
import { fbm3, makeRng } from "../config";
import {
  buildMagazineMesh,
  buildPistolMesh,
  buildScopeMesh,
  buildThrusterPackMesh,
} from "../characters/props";
import {
  createCrewBody,
  createEvaSuit,
  createZhangBody,
  type VisorMode,
} from "../characters/skins";

export interface CrewMember {
  index: number;
  figure: Figure;
  bodyNormal: Skin;
  bodyPanic: Skin;
  suitTinted: Skin;
  suitClear: Skin;
  suitCracked: Skin;
  row: number;
  slot: number;
  homePos: THREE.Vector3;
  isVip: boolean;
  isHit: boolean;
  isCenterVip: boolean;
  currentVisor: VisorMode;
  currentPanic: boolean;
  thrusterPlume: THREE.Mesh;
}

export interface OrbitWorld {
  group: THREE.Group;
  earthGroup: THREE.Group;
  cloudLayer: THREE.Mesh;
  sunGroup: THREE.Group;
  sunLight: THREE.DirectionalLight;
  earthBounce: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
  ambientLight: THREE.AmbientLight;
  stationGroup: THREE.Group;
  stationWheel: THREE.Group;
  airlockDoorL: THREE.Mesh;
  airlockDoorR: THREE.Mesh;
  airlockBeaconMat: THREE.MeshStandardMaterial;
  airlockMist: THREE.InstancedMesh;
  dockGroup: THREE.Group;
  baseOneGroup: THREE.Group;
  elevatorTether: THREE.Group;
  zhang: Figure;
  zhangBody: Skin;
  zhangSuitTinted: Skin;
  zhangSuitNoGlove: Skin;
  zhangPistolBare: THREE.Group;
  zhangPistolScoped: THREE.Group;
  zhangFloatingScope: THREE.Group;
  zhangSpareMag: THREE.Mesh;
  zhangPlume: THREE.Mesh;
  muzzleFlash: THREE.Mesh;
  muzzleGlow: THREE.PointLight;
  crew: CrewMember[];
  bullets: THREE.InstancedMesh;
  bulletTargets: THREE.Vector3[];
  vaporCloud: THREE.InstancedMesh;
  vaporSeeds: Float32Array;
  bloodIce: THREE.InstancedMesh;
  bloodSeeds: Float32Array;
  setCrewVisor: (member: CrewMember, mode: VisorMode) => void;
  setCrewPanic: (member: CrewMember, panic: boolean) => void;
  dispose: () => void;
}

function buildYellowRiverWheel(): { stationGroup: THREE.Group; wheel: THREE.Group; doorL: THREE.Mesh; doorR: THREE.Mesh; beaconMat: THREE.MeshStandardMaterial } {
  const stationGroup = new THREE.Group();
  stationGroup.name = "prop:yellow-river-station";

  const wheel = new THREE.Group();
  // Build a crisp voxel spoked wheel directly on an integer voxel grid!
  const span = 37;
  const half = span / 2;
  const outerR = 16.5;
  const innerR = 12.2;
  const geo = buildVoxelGeometry(
    {
      size: [span, span, 5],
      at(x, y, z) {
        const dx = x + 0.5 - half;
        const dy = y + 0.5 - half;
        const dz = z - 2;
        const r = Math.sqrt(dx * dx + dy * dy);
        // Outer pressurized torus ring
        if (r >= innerR && r <= outerR && Math.abs(dz) <= (r > 13.0 && r < 15.7 ? 2 : 1)) {
          // Warm amber recessed port windows along the station face!
          if (Math.abs(dz) >= 1 && r > 13.8 && r < 14.9) {
            const ang = Math.atan2(dy, dx);
            if (Math.abs(Math.sin(ang * 14)) > 0.72) return 0xffcf78;
          }
          return r > 15.6 || r < 12.9 ? 0x9aa4b2 : 0xd5dce6;
        }
        // Central hub
        if (r <= 4.2 && Math.abs(dz) <= 2) {
          if (r < 2.2) return 0x45505e;
          return 0xc6cfd9;
        }
        // Four heavy structural radial truss spokes
        if ((Math.abs(dx) <= 1.2 || Math.abs(dy) <= 1.2) && r < innerR + 0.5 && Math.abs(dz) <= 1) {
          if (Math.floor(r) % 3 === 0) return 0x677280;
          return 0xbec7d1;
        }
        return null;
      },
    },
    { voxel: 0.96 },
  );
  const wheelMat = voxelMaterial({ roughness: 0.56, metalness: 0.34 });
  const wheelMesh = new THREE.Mesh(geo, wheelMat);
  wheelMesh.castShadow = true;
  wheelMesh.receiveShadow = true;
  wheel.add(wheelMesh);

  // Subtle amber window glow fill right in front of the wheel
  const glowRingMat = new THREE.MeshBasicMaterial({ color: 0xffc873 });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.38, 0.25), glowRingMat);
    win.position.set(Math.cos(a) * 13.8, Math.sin(a) * 13.8, -2.55);
    win.rotation.z = a;
    wheel.add(win);
  }
  stationGroup.add(wheel);

  // Non-rotating Hero Airlock Bay protruding toward -Z (facing Zhang!)
  const bay = new THREE.Group();
  bay.position.set(0, 0.2, -5.2);
  const hullMat = new THREE.MeshStandardMaterial({ color: 0xbfc8d4, roughness: 0.52, metalness: 0.38 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x38414e, roughness: 0.58, metalness: 0.58 });

  // Outer docking collar framing a crisp square/circular voxel doorway
  const topFrame = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.0, 4.4), hullMat);
  topFrame.position.set(0, 2.5, 0);
  bay.add(topFrame);
  const botFrame = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.0, 4.4), hullMat);
  botFrame.position.set(0, -2.5, 0);
  bay.add(botFrame);
  const leftFrame = new THREE.Mesh(new THREE.BoxGeometry(1.0, 4.2, 4.4), hullMat);
  leftFrame.position.set(-2.3, 0, 0);
  bay.add(leftFrame);
  const rightFrame = new THREE.Mesh(new THREE.BoxGeometry(1.0, 4.2, 4.4), hullMat);
  rightFrame.position.set(2.3, 0, 0);
  bay.add(rightFrame);
  const innerBack = new THREE.Mesh(
    new THREE.BoxGeometry(4.0, 4.0, 0.4),
    new THREE.MeshStandardMaterial({ color: 0x16222c, emissive: 0x2a4559, emissiveIntensity: 0.8 }),
  );
  innerBack.position.set(0, 0, 1.6);
  bay.add(innerBack);

  // Sliding voxel hatch doors
  const doorL = new THREE.Mesh(new THREE.BoxGeometry(1.88, 3.85, 0.38), darkMat);
  doorL.position.set(-0.92, 0, -1.65);
  bay.add(doorL);
  const doorR = new THREE.Mesh(new THREE.BoxGeometry(1.88, 3.85, 0.38), darkMat);
  doorR.position.set(0.92, 0, -1.65);
  bay.add(doorR);

  // Warning beacon beside the airlock (switches RED -> GREEN when depressurized!)
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xff3b30,
    emissive: 0xff2b20,
    emissiveIntensity: 2.8,
    roughness: 0.25,
  });
  const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), beaconMat);
  beacon.position.set(2.35, 1.5, -2.35);
  bay.add(beacon);

  stationGroup.add(bay);
  return { stationGroup, wheel, doorL, doorR, beaconMat };
}

function buildSpaceDockSkeleton(): THREE.Group {
  const g = new THREE.Group();
  g.name = "prop:space-dock-skeleton";
  const trussMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.68, metalness: 0.72 });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff6b35 });

  // Colossal unfinished rib-cage arches (suggests 10× Yellow River Station scale!)
  const archCount = 9;
  for (let i = 0; i < archCount; i++) {
    const z = (i - (archCount - 1) / 2) * 8.5;
    const arch = new THREE.Group();
    arch.position.z = z;
    // Left, right, top & bottom angular voxel ribs
    const left = new THREE.Mesh(new THREE.BoxGeometry(1.2, 22, 1.2), trussMat);
    left.position.x = -14;
    arch.add(left);
    const right = new THREE.Mesh(new THREE.BoxGeometry(1.2, 22, 1.2), trussMat);
    right.position.x = 14;
    arch.add(right);
    const top = new THREE.Mesh(new THREE.BoxGeometry(28, 1.2, 1.2), trussMat);
    top.position.y = 11;
    arch.add(top);
    const bot = new THREE.Mesh(new THREE.BoxGeometry(28, 1.2, 1.2), trussMat);
    bot.position.y = -11;
    arch.add(bot);
    if (i % 2 === 0) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), beaconMat);
      b.position.set(14, 11.8, 0);
      arch.add(b);
    }
    g.add(arch);
  }
  // Longitudinal spine girders
  for (const [gx, gy] of [[-14, 11], [14, 11], [-14, -11], [14, -11], [-14, 0], [14, 0]] as const) {
    const spine = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 72), trussMat);
    spine.position.set(gx, gy, 0);
    g.add(spine);
  }
  return g;
}

function buildElevatorTether(): THREE.Group {
  const g = new THREE.Group();
  const segMat = new THREE.MeshStandardMaterial({ color: 0x627080, roughness: 0.55, metalness: 0.65 });
  const lightMat = new THREE.MeshBasicMaterial({ color: 0x99d0ff });
  for (let y = -130; y <= 95; y += 6) {
    const seg = new THREE.Mesh(new THREE.BoxGeometry(0.55, 5.6, 0.55), segMat);
    seg.position.y = y;
    g.add(seg);
    if (Math.abs(y) % 18 === 0) {
      const node = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.45, 1.2), lightMat);
      node.position.y = y;
      g.add(node);
    }
  }
  return g;
}

function buildBaseOneMini(): THREE.Group {
  const g = new THREE.Group();
  const ring = buildVoxelGeometry(
    {
      size: [15, 15, 3],
      at(x, y, z) {
        const dx = x + 0.5 - 7.5;
        const dy = y + 0.5 - 7.5;
        const r = Math.sqrt(dx * dx + dy * dy);
        if (r >= 5.0 && r <= 6.8 && z === 1) return 0xc5d0dc;
        if (r <= 1.8 && z === 1) return 0x4b7499;
        if ((Math.abs(dx) <= 0.6 || Math.abs(dy) <= 0.6) && r < 5.2 && z === 1) return 0x7e8a99;
        return null;
      },
    },
    { voxel: 0.9 },
  );
  const mesh = new THREE.Mesh(ring, voxelMaterial({ roughness: 0.5, metalness: 0.45 }));
  g.add(mesh);
  const beacon = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), new THREE.MeshBasicMaterial({ color: 0x62d9ff }));
  beacon.position.z = -1.6;
  g.add(beacon);
  return g;
}

export function createOrbitWorld(): OrbitWorld {
  const group = new THREE.Group();
  group.name = "world:orbit";

  // Crisp directional orbital sunlight + subtle sapphire Earthshine bounce!
  const sunLight = new THREE.DirectionalLight(0xfff4df, 3.1);
  sunLight.position.set(-48, 28, 95);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 1;
  sunLight.shadow.camera.far = 220;
  sunLight.shadow.camera.left = -28;
  sunLight.shadow.camera.right = 28;
  sunLight.shadow.camera.top = 28;
  sunLight.shadow.camera.bottom = -28;
  sunLight.shadow.bias = -0.0005;
  group.add(sunLight);

  const earthBounce = new THREE.DirectionalLight(0x285e9c, 0.78);
  earthBounce.position.set(-10, -45, 20);
  group.add(earthBounce);

  // Subtle front bounce off Earth's ocean sheen so clear visors & painted faces read sharply
  const faceFill = new THREE.DirectionalLight(0xd9b18c, 0.92);
  faceFill.position.set(-6, 4, -22);
  group.add(faceFill);

  const rimLight = new THREE.DirectionalLight(0xffb16b, 0.85);
  rimLight.position.set(18, 12, 80);
  group.add(rimLight);

  const ambientLight = new THREE.AmbientLight(0x162235, 0.24);
  group.add(ambientLight);

  // Starfield: 1,400 tiny crisp cube voxels (zero smooth spheres!)
  const starCount = 1400;
  const starGeo = new THREE.BoxGeometry(0.42, 0.42, 0.42);
  const starMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const stars = new THREE.InstancedMesh(starGeo, starMat, starCount);
  const rng = makeRng(35786);
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  for (let i = 0; i < starCount; i++) {
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(2 * rng() - 1);
    const rad = 220 + rng() * 90;
    dummy.position.set(
      rad * Math.sin(phi) * Math.cos(theta),
      rad * Math.cos(phi),
      rad * Math.sin(phi) * Math.sin(theta),
    );
    const s = 0.45 + rng() * 1.4;
    dummy.scale.setScalar(s);
    dummy.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    dummy.updateMatrix();
    stars.setMatrixAt(i, dummy.matrix);
    const tint = rng();
    if (tint < 0.22) col.setHex(0xb8d8ff);
    else if (tint < 0.4) col.setHex(0xffe1b8);
    else col.setHex(0xeef3fa);
    stars.setColorAt(i, col);
  }
  stars.instanceMatrix.needsUpdate = true;
  if (stars.instanceColor) stars.instanceColor.needsUpdate = true;
  group.add(stars);

  // Giant Voxel Earth below & ahead (filling lower horizon!)
  const earthGroup = new THREE.Group();
  earthGroup.position.set(-28, -142, 138);
  const earthGeo = voxelSphere(
    26,
    (x, y, z) => {
      const lat = Math.abs(y - 26) / 26;
      const n = fbm3(x * 0.14, y * 0.14, z * 0.14, 3);
      if (lat > 0.86) return 0xdfe9f5; // Polar ice cap
      if (n > 0.56) {
        if (lat > 0.52 && n > 0.63) return 0x9aa497;
        return n > 0.68 ? 0x9e8b5c : 0x3f6e49; // Ochre highland / green continent
      }
      // Deep cobalt ocean fading to luminous turquoise coastal shelves
      return n > 0.51 ? 0x246d9c : n > 0.42 ? 0x164a7e : 0x0c2e59;
    },
    { voxel: 4.5 },
  );
  const earthMesh = new THREE.Mesh(
    earthGeo,
    voxelMaterial({ roughness: 0.78, metalness: 0.06 }),
  );
  earthMesh.receiveShadow = true;
  earthGroup.add(earthMesh);

  // Sparse elevated voxel cloud layer!
  const cloudGeo = voxelSphere(
    27,
    (x, y, z, dist) => {
      if (dist < 0.96) return null;
      const n = fbm3(x * 0.22 + 9, y * 0.22, z * 0.22 - 4, 2);
      if (n > 0.62) return 0xedf4fc;
      return null;
    },
    { voxel: 4.55 },
  );
  const cloudLayer = new THREE.Mesh(
    cloudGeo,
    voxelMaterial({ roughness: 0.95, metalness: 0.0, transparent: true, opacity: 0.82 }),
  );
  earthGroup.add(cloudLayer);
  group.add(earthGroup);

  // Voxel Sun (blocky golden-white solar disc + stepped corona!)
  const sunGroup = new THREE.Group();
  sunGroup.position.set(-14, 4, 220);
  const sunCore = new THREE.Mesh(
    voxelModel({
      palette: { w: 0xfffdf2, g: 0xffd27a, o: 0xff9248 },
      layers: [
        [
          "..ooo..",
          ".ogggo.",
          "ogwwwgo",
          "ogwwwgo",
          "ogwwwgo",
          ".ogggo.",
          "..ooo..",
        ],
      ],
      axis: "z",
      voxel: 3.1,
    }),
    new THREE.MeshBasicMaterial({ vertexColors: true }),
  );
  sunGroup.add(sunCore);
  // Subtle voxel corona square halo + sunset limb glow bar
  const halo = new THREE.Mesh(
    new THREE.BoxGeometry(34, 34, 0.5),
    new THREE.MeshBasicMaterial({
      color: 0xffb35c,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  halo.position.z = -1.2;
  sunGroup.add(halo);
  const limbGlow = new THREE.Mesh(
    new THREE.BoxGeometry(118, 16, 0.5),
    new THREE.MeshBasicMaterial({
      color: 0xff8a3d,
      transparent: true,
      opacity: 0.11,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  limbGlow.position.set(0, -10, -3.5);
  sunGroup.add(limbGlow);
  group.add(sunGroup);

  // Space Elevator vertical tether behind Yellow River Station
  const elevatorTether = buildElevatorTether();
  elevatorTether.position.set(0, -10, 62);
  group.add(elevatorTether);

  // Yellow River Station (`黄河空间站`)
  const { stationGroup, wheel: stationWheel, doorL: airlockDoorL, doorR: airlockDoorR, beaconMat: airlockBeaconMat } =
    buildYellowRiverWheel();
  stationGroup.position.set(0, -1.2, 48);
  group.add(stationGroup);

  // Airlock depressurization voxel mist burst
  const mistCount = 36;
  const mistGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
  const mistMat = new THREE.MeshBasicMaterial({ color: 0xe6f2ff, transparent: true, opacity: 0.45, depthWrite: false });
  const airlockMist = new THREE.InstancedMesh(mistGeo, mistMat, mistCount);
  group.add(airlockMist);

  // Colossal unfinished Space Dock skeleton beyond/right
  const dockGroup = buildSpaceDockSkeleton();
  dockGroup.position.set(54, 18, 128);
  dockGroup.rotation.set(0.22, -0.58, 0.18);
  group.add(dockGroup);

  // Base One (`一号基地`) tiny distant station behind/left
  const baseOneGroup = buildBaseOneMini();
  baseOneGroup.position.set(-82, 12, -55);
  baseOneGroup.rotation.y = 0.65;
  group.add(baseOneGroup);

  // === HERO: Zhang Beihai in orbital EVA suit ===
  const zhangBody = createZhangBody();
  const zhangSuitTinted = createEvaSuit({ stripeColour: "#3f7cb8", visor: "tinted", seed: 511 });
  const zhangSuitNoGlove = createEvaSuit({ stripeColour: "#3f7cb8", visor: "tinted", rightGloveOff: true, seed: 511 });
  const zhang = createFigure({
    body: zhangBody.texture,
    clothes: zhangSuitTinted.texture,
    heightM: 1.82,
    arm: "classic",
  });
  zhang.root.position.set(0, 0, 0);
  group.add(zhang.root);

  const zhangPack = buildThrusterPackMesh();
  zhang.anchors.back.add(zhangPack);

  const zhangPlume = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 4.2, 12.0),
    new THREE.MeshBasicMaterial({ color: 0x9de4ff, transparent: true, opacity: 0.72, depthWrite: false }),
  );
  zhangPlume.position.set(0, -1.6, -9.0);
  zhangPlume.visible = false;
  zhang.anchors.back.add(zhangPlume);

  const zhangPistolBare = buildPistolMesh(false);
  zhangPistolBare.position.set(0, 0.25, 0.5);
  zhang.anchors.handR.add(zhangPistolBare);
  zhangPistolBare.visible = false;

  const zhangPistolScoped = buildPistolMesh(true);
  zhangPistolScoped.position.set(0, 0.25, 0.5);
  zhang.anchors.handR.add(zhangPistolScoped);
  zhangPistolScoped.visible = false;

  const zhangFloatingScope = buildScopeMesh();
  zhangFloatingScope.scale.setScalar(0.068);
  zhangFloatingScope.position.set(0.05, 1.38, 0.62);
  zhangFloatingScope.visible = false;
  group.add(zhangFloatingScope);

  const zhangSpareMag = buildMagazineMesh();
  zhangSpareMag.scale.setScalar(0.056);
  zhangSpareMag.visible = false;
  group.add(zhangSpareMag);

  const muzzleFlash = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.18, 0.26),
    new THREE.MeshBasicMaterial({ color: 0xfff0c2 }),
  );
  muzzleFlash.visible = false;
  group.add(muzzleFlash);

  const muzzleGlow = new THREE.PointLight(0xffcb72, 0, 7.5, 1.5);
  group.add(muzzleGlow);

  // === 18 WHITE-SUITED CONFERENCE ATTENDEES (3 rows × 6) ===
  const crew: CrewMember[] = [];
  const rowY = [-0.35, 1.45, -2.05];
  const rowZ = [32.4, 33.8, 34.4];
  const hitIndices = new Set([1, 2, 3, 4, 7]); // 3 VIPs + 2 collateral hits = 5 struck!
  const vipIndices = new Set([1, 2, 3]);

  for (let i = 0; i < 18; i++) {
    const row = Math.floor(i / 6);
    const slot = i % 6;
    const isVip = row === 0 && vipIndices.has(slot);
    const isCenterVip = row === 0 && slot === 2;
    const isHit = (row === 0 && hitIndices.has(slot)) || (row === 1 && slot === 1);
    const stripe = isVip ? "#d49a3a" : row === 1 ? "#4b83b3" : "#7d8b99";
    const accent = isVip ? "#d93d32" : "#3eb5e6";

    const bodyNormal = createCrewBody(i, false);
    const bodyPanic = createCrewBody(i, true);
    const suitTinted = createEvaSuit({ stripeColour: stripe, accentColour: accent, visor: "tinted", seed: 600 + i * 7 });
    const suitClear = createEvaSuit({ stripeColour: stripe, accentColour: accent, visor: "clear", seed: 600 + i * 7 });
    const suitCracked = createEvaSuit({
      stripeColour: stripe,
      accentColour: accent,
      visor: isCenterVip ? "crackedBlood" : "clear",
      bloodChest: isHit,
      seed: 600 + i * 7,
    });

    const fig = createFigure({
      body: bodyNormal.texture,
      clothes: suitTinted.texture,
      heightM: 1.72 + ((i * 13) % 7) * 0.02,
      arm: i % 4 === 0 ? "slim" : "classic",
    });
    const pack = buildThrusterPackMesh();
    fig.anchors.back.add(pack);

    const plume = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 3.8, 10.5),
      new THREE.MeshBasicMaterial({ color: 0xaee8ff, transparent: true, opacity: 0.72, depthWrite: false }),
    );
    plume.position.set(0, -1.6, -8.5);
    plume.visible = false;
    fig.anchors.back.add(plume);

    const xSpread = (slot - 2.5) * 1.32 + (row === 1 ? 0.25 : 0);
    const homePos = new THREE.Vector3(xSpread, rowY[row]!, rowZ[row]!);
    fig.root.position.copy(homePos);
    fig.root.rotation.y = Math.PI; // Facing back toward Zhang & Earth sunset!
    group.add(fig.root);

    crew.push({
      index: i,
      figure: fig,
      bodyNormal,
      bodyPanic,
      suitTinted,
      suitClear,
      suitCracked,
      row,
      slot,
      homePos,
      isVip,
      isHit,
      isCenterVip,
      currentVisor: "tinted",
      currentPanic: false,
      thrusterPlume: plume,
    });
  }

  // Bullet streaks (30 tiny iron-nickel voxel slugs flying straight!)
  const bulletGeo = new THREE.BoxGeometry(0.044, 0.044, 0.58);
  const bulletMat = new THREE.MeshBasicMaterial({ color: 0xf2f7ff });
  const bullets = new THREE.InstancedMesh(bulletGeo, bulletMat, 30);
  const bulletTargets: THREE.Vector3[] = [];
  for (let i = 0; i < 30; i++) {
    const grp = Math.floor(i / 10);
    const offRng = makeRng(9000 + i * 19);
    let targetCrew: CrewMember;
    if (i === 9) targetCrew = crew[4]!; // collateral front-right
    else if (i === 28) targetCrew = crew[7]!; // collateral row-2 backpack thruster!
    else targetCrew = crew[grp + 1]!; // VIP 1, 2, or 3
    bulletTargets.push(
      new THREE.Vector3(
        targetCrew.homePos.x + (offRng() - 0.5) * 0.22,
        targetCrew.homePos.y + 1.15 + (offRng() - 0.5) * 0.26,
        targetCrew.homePos.z,
      ),
    );
  }
  group.add(bullets);

  // Silent oxygen vapor & exploded backpack ice cloud voxels
  const vaporCount = 96;
  const vaporGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
  const vaporMat = new THREE.MeshBasicMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.72, depthWrite: false });
  const vaporCloud = new THREE.InstancedMesh(vaporGeo, vaporMat, vaporCount);
  const vaporSeeds = new Float32Array(vaporCount * 4);
  for (let i = 0; i < vaporCount; i++) {
    vaporSeeds[i * 4 + 0] = rng() - 0.5;
    vaporSeeds[i * 4 + 1] = rng() - 0.5;
    vaporSeeds[i * 4 + 2] = rng() - 0.5;
    vaporSeeds[i * 4 + 3] = 0.4 + rng() * 1.1;
  }
  group.add(vaporCloud);

  // Frozen crimson-pink blood snowflake crystals radiating from center VIP cracked helmet
  const bloodCount = 46;
  const bloodGeo = new THREE.BoxGeometry(0.036, 0.036, 0.036);
  const bloodMat = new THREE.MeshBasicMaterial({ color: 0xe89ca6, transparent: true, opacity: 0.88, depthWrite: false });
  const bloodIce = new THREE.InstancedMesh(bloodGeo, bloodMat, bloodCount);
  const bloodSeeds = new Float32Array(bloodCount * 4);
  for (let i = 0; i < bloodCount; i++) {
    bloodSeeds[i * 4 + 0] = (rng() - 0.5) * 1.2;
    bloodSeeds[i * 4 + 1] = (rng() - 0.5) * 1.0;
    bloodSeeds[i * 4 + 2] = -0.35 - rng() * 0.9;
    bloodSeeds[i * 4 + 3] = 0.3 + rng() * 0.9;
  }
  group.add(bloodIce);

  const setCrewVisor = (member: CrewMember, mode: VisorMode): void => {
    if (member.currentVisor === mode) return;
    member.currentVisor = mode;
    if (mode === "tinted") member.figure.setClothes(member.suitTinted.texture);
    else if (mode === "clear") member.figure.setClothes(member.suitClear.texture);
    else member.figure.setClothes(member.suitCracked.texture);
  };

  const setCrewPanic = (member: CrewMember, panic: boolean): void => {
    if (member.currentPanic === panic) return;
    member.currentPanic = panic;
    member.figure.setBody(panic ? member.bodyPanic.texture : member.bodyNormal.texture);
  };

  return {
    group,
    earthGroup,
    cloudLayer,
    sunGroup,
    sunLight,
    earthBounce,
    rimLight,
    ambientLight,
    stationGroup,
    stationWheel,
    airlockDoorL,
    airlockDoorR,
    airlockBeaconMat,
    airlockMist,
    dockGroup,
    baseOneGroup,
    elevatorTether,
    zhang,
    zhangBody,
    zhangSuitTinted,
    zhangSuitNoGlove,
    zhangPistolBare,
    zhangPistolScoped,
    zhangFloatingScope,
    zhangSpareMag,
    zhangPlume,
    muzzleFlash,
    muzzleGlow,
    crew,
    bullets,
    bulletTargets,
    vaporCloud,
    vaporSeeds,
    bloodIce,
    bloodSeeds,
    setCrewVisor,
    setCrewPanic,
    dispose: () => {
      zhang.dispose();
      for (const m of crew) m.figure.dispose();
      starGeo.dispose();
      starMat.dispose();
      mistGeo.dispose();
      mistMat.dispose();
      bulletGeo.dispose();
      bulletMat.dispose();
      vaporGeo.dispose();
      vaporMat.dispose();
      bloodGeo.dispose();
      bloodMat.dispose();
    },
  };
}

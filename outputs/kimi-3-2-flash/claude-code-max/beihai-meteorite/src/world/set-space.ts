import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial } from "@agentbench/voxel-kit";
import { VoxelBatch } from "./voxelBatch";
import {
  buildAirlockFacade, buildEarth, buildShipyard, buildSmallModule, buildSun, box, glowMat, makeGlowSprite,
  type AirlockRig, type EarthRig, type ShipyardRig, type SunRig,
} from "./builders";
import { ParticleField, hash01 } from "../fx/particles";
import { Actor, makeAstronautActor, makeZhangActor } from "./cast";
import {
  buildBackpack, buildMagazine, buildPistol, buildScope, buildTrackerUnit, propMaterial,
} from "../art/props";

export interface SpaceSet {
  root: THREE.Group;
  earth: EarthRig;
  sun: SunRig;
  station: THREE.Group;
  airlock: AirlockRig;
  shipyard: ShipyardRig;
  baseOne: THREE.Group;
  debris: THREE.Group[];
  stars: THREE.Points;

  zhang: Actor;
  zhangPack: THREE.Group;
  scopeFloat: THREE.Group;
  crew: Actor[]; // 30 attendees
  photographer: Actor;
  commuters: Actor[];
  commutersHome: Array<{ pos: THREE.Vector3; dir: THREE.Vector3; speed: number }>;

  // FX
  plume: ParticleField;       // white thruster vapor (translucent)
  flash: ParticleField;       // pistol muzzle flashes (additive HDR)
  crystals: ParticleField;    // blood droplets & ice crystals (lit bright)
  jetGas: ParticleField;      // puncture gas jets (translucent)
  muzzleLight: THREE.PointLight;
  zhangLight: THREE.PointLight;

  // Lighting
  sunLight: THREE.DirectionalLight;
  hullShadowLight: THREE.SpotLight;
  earthBounce: THREE.HemisphereLight;
  rimFill: THREE.DirectionalLight;

  // Base 1 cabin insert set (inside space.root, placed far away & toggled)
  cabinGroup: THREE.Group;
  trackerLed: THREE.Mesh;
}

function buildStars(): THREE.Points {
  const n = 2400;
  const pos = new Float32Array(n * 3);
  const cols = new Float32Array(n * 3);
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    // uniform sphere directions
    const u = hash01(i, 11) * 2 - 1;
    const th = hash01(i, 12) * Math.PI * 2;
    const r = 7000 + hash01(i, 13) * 1000;
    const s = Math.sqrt(1 - u * u);
    pos[i * 3] = Math.cos(th) * s * r;
    pos[i * 3 + 1] = u * r;
    pos[i * 3 + 2] = Math.sin(th) * s * r;
    const b = 0.35 + Math.pow(hash01(i, 14), 3) * 1.8;
    c.setHSL(0.58 + (hash01(i, 15) - 0.5) * 0.18, 0.25, 0.85).multiplyScalar(b);
    cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  const mat = new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false });
  const p = new THREE.Points(geo, mat);
  p.frustumCulled = false;
  return p;
}

export function createSpaceSet(): SpaceSet {
  const root = new THREE.Group();

  // ---------------- Sky, Earth, Sun ----------------
  const stars = buildStars();
  root.add(stars);

  const earth = buildEarth(340);
  // Place Earth so its full blue sphere hangs below-left/behind the station geometry
  earth.group.scale.setScalar(1.85);
  earth.group.position.set(-620, -980, -2050);
  root.add(earth.group);

  const sun = buildSun(86);
  // Sun will be placed dynamically during sunset in update (position near Earth's limb)
  sun.group.position.set(160, -360, -1900);
  root.add(sun.group);

  // ---------------- 黄河空间站: colossal voxel wheel ----------------
  const station = new THREE.Group();
  root.add(station);

  const R = 150;
  const ringGeo = buildVoxelGeometry(
    {
      size: [90, 90, 10],
      at(x, y, z) {
        const dx = x + 0.5 - 45, dy = y + 0.5 - 45, dz = z + 0.5 - 5;
        const r = Math.sqrt(dx * dx + dy * dy);
        const rr = 39.2; // ring centre radius in cells -> 39.2/90*300 = 130.6m
        const tube = 5.0;
        if (Math.sqrt((r - rr) * (r - rr) + (dz * 1.05) * (dz * 1.05)) > tube) return null;
        const angle = Math.atan2(dy, dx);
        const seg = Math.floor(((angle + Math.PI) / (Math.PI * 2)) * 48);
        // narrow clean module seam lines (1 cell every 8 cells of angle)
        if (seg !== Math.floor(((angle + Math.PI + 0.006) / (Math.PI * 2)) * 48)) return 0x6b7785;
        // sparse warm portholes on inner edge
        if (z >= 7 && Math.abs(r - (rr - 2)) < 1.2 && seg % 3 === 1) return 0xffe2b0;
        if (r > rr + 3.2) return 0xbcc7d4;
        if (r < rr - 3.0) return 0x8b97a5;
        return 0xd0dae4;
      },
    },
    { voxel: 300 / 90, anchor: "center" },
  );
  const ringMesh = new THREE.Mesh(ringGeo, voxelMaterial({ roughness: 0.55, metalness: 0.35 }));
  station.add(ringMesh);

  // Hub & spokes & trusses
  const stBatch = new VoxelBatch();
  stBatch.add(0, 0, 0, 30, 30, 36, 0x9aa6b4);
  stBatch.add(0, 0, 20, 22, 22, 8, 0x76828f);
  stBatch.add(0, 0, -20, 22, 22, 8, 0x76828f);
  // 6 spokes
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + 0.26;
    const len = R - 18;
    const cx = Math.cos(a) * len * 0.5, cy = Math.sin(a) * len * 0.5;
    stBatch.add(cx, cy, 0, len, 5.5, 5.5, 0x8b97a5, 0, 0, a);
    stBatch.add(cx, cy, 4.5, len, 1.4, 1.4, 0x6f7b88, 0, 0, a);
    stBatch.add(cx, cy, -4.5, len, 1.4, 1.4, 0x6f7b88, 0, 0, a);
  }
  // hub docking module cluster
  stBatch.add(0, 0, 24, 40, 40, 6, 0x9aa6b4); // clean hub nose plate ending at z=27
  station.add(stBatch.build(propMaterial(0.55, 0.35)));

  // solar panel wings extending along +-X
  const solarMat = new THREE.MeshStandardMaterial({ color: 0x163662, roughness: 0.32, metalness: 0.65 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x8e9aa8, roughness: 0.5, metalness: 0.5 });
  for (const s of [-1, 1]) {
    for (let seg = 0; seg < 5; seg++) {
      const x = s * (185 + seg * 34);
      station.add(box(30, 0.8, 46, solarMat, x, 0, 0));
      station.add(box(31, 1.0, 1.2, frameMat, x, 0, 0));
    }
    station.add(box(170, 1.4, 1.4, frameMat, s * 215, 0, 0));
  }

  // Space elevator tether ribbon going down toward Earth and up beyond wheel
  const earthDir = earth.group.position.clone().sub(new THREE.Vector3(0, 0, 0)).normalize();
  const tetherLen = 3200;
  const tether = box(0.8, tetherLen, 0.9, new THREE.MeshStandardMaterial({ color: 0xb8c8dc, roughness: 0.35, metalness: 0.6 }), 0, 0, 0);
  tether.position.copy(earthDir.clone().multiplyScalar(tetherLen * 0.32));
  tether.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), earthDir);
  station.add(tether);
  // climber pods on tether
  for (let i = 0; i < 3; i++) {
    const pod = box(5, 12, 5, glowMat(0xffe2b0, 1.2), 0, 0, 0);
    pod.userData.dir = earthDir.clone();
    pod.userData.tFrac = 0.12 + i * 0.09;
    station.add(pod);
  }

  // Airlock facade mounted on outer rim facing +Z (at y=+136 top-front)
  const airlock = buildAirlockFacade();
  // attach on top of wheel rim, slightly toward viewer (+Z)
  airlock.group.position.set(0, 0, 30);
  airlock.group.rotation.y = 0; // mounted on central hub front docking bay, facing +Z
  station.add(airlock.group);
  // connecting truss collar between airlock hull and wheel ring
  // (hub nose plate built in stBatch ends at z=27; airlock hull sits flush at z=30)

  // ---------------- 太空船坞: colossal beast skeleton ----------------
  const shipyard = buildShipyard();
  shipyard.group.position.set(-1950, 420, -1550);
  shipyard.group.rotation.set(0.12, 0.65, -0.08);
  root.add(shipyard.group);

  // ---------------- 一号基地 & small stations ("nomad tents") ----------------
  const baseOne = new THREE.Group();
  baseOne.position.set(1532, 690, 1206);
  const b1Ring = new THREE.Mesh(
    buildVoxelGeometry(
      {
        size: [24, 24, 5],
        at(x, y, z) {
          const dx = x - 11.5, dy = y - 11.5;
          const r = Math.hypot(dx, dy);
          if (r < 7.5 || r > 11.2) return null;
          return 0xb8c4d0;
        },
      },
      { voxel: 3, anchor: "center" },
    ),
    voxelMaterial({ roughness: 0.5, metalness: 0.4 }),
  );
  baseOne.add(b1Ring);
  baseOne.add(box(18, 18, 24, new THREE.MeshStandardMaterial({ color: 0xc4cfd8 }), 0, 0, 0));
  baseOne.add(box(95, 1.2, 16, new THREE.MeshStandardMaterial({ color: 0x1c4678 }), 0, 0, 0));
  baseOne.add(box(18, 1.2, 95, new THREE.MeshStandardMaterial({ color: 0x1c4678 }), 0, 0, 0));
  const baseGlow = makeGlowSprite(0x64c8ff, 90, 0.85, 2.6);
  baseOne.add(baseGlow);
  root.add(baseOne);

  for (let i = 0; i < 14; i++) {
    const mod = buildSmallModule(i + 3);
    const a = (i / 14) * Math.PI * 2 + 0.3;
    const dist = 650 + hash01(i, 21) * 1500;
    mod.position.set(Math.cos(a) * dist, (hash01(i, 22) - 0.3) * 900 - 200, -1200 + Math.sin(a) * dist);
    mod.rotation.set(hash01(i, 23) * 0.4, hash01(i, 24) * Math.PI * 2, hash01(i, 25) * 0.3);
    root.add(mod);
  }

  // Floating construction materials & scrap near Zhang's position
  const debris: THREE.Group[] = [];
  for (let i = 0; i < 36; i++) {
    const g = new THREE.Group();
    const kind = i % 3;
    if (kind === 0) {
      g.add(box(2.4 + (i % 5), 0.18, 1.6 + (i % 4), new THREE.MeshStandardMaterial({ color: 0x9aa6b4, metalness: 0.5, roughness: 0.45 })));
    } else if (kind === 1) {
      g.add(box(0.4, 4.5 + (i % 4), 0.4, new THREE.MeshStandardMaterial({ color: 0x7c8896, metalness: 0.5 })));
    } else {
      g.add(box(1.6, 1.6, 2.8, new THREE.MeshStandardMaterial({ color: 0xb8a868, roughness: 0.6 })));
    }
    root.add(g);
    debris.push(g);
  }

  // ---------------- Cast: Zhang in EVA suit & lineup crew ----------------
  const zhang = makeZhangActor();
  // Attach EVA backpack to back anchor
  root.add(zhang.figure.root);
  const zhangPack = buildBackpack(0x9e2f2f);
  zhang.figure.anchors.back.add(zhangPack);
  zhangPack.position.set(0, 0, 0);
  zhangPack.visible = true;

  // Hand props for space
  const scopeL = buildScope();
  zhang.addProp("scopeL", scopeL, "handL", [0, 0.4, 0.3]);
  const pistolR = buildPistol();
  zhang.addProp("pistolR", pistolR.group, "handR", [0, -0.2, 0.05]);
  (zhang as unknown as { pistolSlide: THREE.Mesh }).pistolSlide = pistolR.slide;
  const magL = buildMagazine();
  zhang.addProp("magL", magL, "handL", [0, 0.3, 0.3], [Math.PI / 2, 0, 0]);

  // Free-floating scope (when released by Zhang to hover in front of him)
  const scopeFloat = buildScope();
  root.add(scopeFloat);

  const crew: Actor[] = [];
  for (let i = 0; i < 30; i++) {
    const a = makeAstronautActor(i + 1);
    const pack = buildBackpack(i % 4 === 0 ? 0x2d5480 : 0x5c6d80);
    a.figure.anchors.back.add(pack);
    root.add(a.figure.root);
    crew.push(a);
  }

  const photographer = makeAstronautActor(77);
  photographer.figure.anchors.back.add(buildBackpack(0x2d5480));
  const camProp = buildScope(); // reuse sleek optical body as telephoto camera? build dedicated camera below
  void camProp;
  root.add(photographer.figure.root);
  // camera in photographer's right hand
  const pCam = new THREE.Group();
  pCam.add(box(0.9, 0.7, 0.8, new THREE.MeshStandardMaterial({ color: 0x20242b }), 0, 0, 0));
  pCam.add(box(0.45, 0.45, 0.7, new THREE.MeshStandardMaterial({ color: 0x38404c }), 0, 0, 0.6));
  photographer.addProp("cam", pCam, "handR", [0, 0, 0.5], [Math.PI / 2, 0, 0]);

  // "Space bicycle" commuters flying between stations
  const commuters: Actor[] = [];
  const commutersHome: Array<{ pos: THREE.Vector3; dir: THREE.Vector3; speed: number }> = [];
  for (let i = 0; i < 6; i++) {
    const c = makeAstronautActor(120 + i);
    c.figure.anchors.back.add(buildBackpack(0x2d5480));
    root.add(c.figure.root);
    commuters.push(c);
    commutersHome.push({
      pos: new THREE.Vector3(-600 + i * 240, 120 + i * 35, 420 - i * 130),
      dir: new THREE.Vector3(Math.sin(i * 2.1), 0.12 * (i % 2 ? 1 : -1), Math.cos(i * 1.7)).normalize(),
      speed: 38 + i * 6,
    });
  }

  // FX particle pools
  const plume = new ParticleField(1400, "alpha");
  const flash = new ParticleField(300, "add");
  const crystals = new ParticleField(600, "lit");
  const jetGas = new ParticleField(900, "alpha");
  root.add(plume.mesh, flash.mesh, crystals.mesh, jetGas.mesh);

  const muzzleLight = new THREE.PointLight(0xffb450, 0, 8, 1.5);
  root.add(muzzleLight);
  const zhangLight = new THREE.PointLight(0xcfe2ff, 5.5, 16, 1.5);
  root.add(zhangLight);

  // ---------------- Space lighting: harsh sun + blue Earthshine ----------------
  const sunLight = new THREE.DirectionalLight(0xffe0b0, 4.5);
  sunLight.position.set(900, 600, 1200);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.left = -48;
  sunLight.shadow.camera.right = 48;
  sunLight.shadow.camera.top = 42;
  sunLight.shadow.camera.bottom = -42;
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 2400;
  sunLight.shadow.bias = -0.0004;
  // target the lineup area (0, 145, 110) — update target matrix
  sunLight.target.position.set(0, 145, 90);
  root.add(sunLight, sunLight.target);

  // Focused near-point-source warm light that casts diverging human shadows onto the hull wall
  const hullShadowLight = new THREE.SpotLight(0xffc078, 0, 1100, 0.5, 0.35, 1.0);
  hullShadowLight.position.set(80, 195, 460);
  hullShadowLight.target.position.set(0, 136, 24);
  hullShadowLight.castShadow = true;
  hullShadowLight.shadow.mapSize.set(2048, 2048);
  hullShadowLight.shadow.camera.near = 100;
  hullShadowLight.shadow.camera.far = 650;
  hullShadowLight.shadow.bias = -0.0004;
  root.add(hullShadowLight, hullShadowLight.target);

  const earthBounce = new THREE.HemisphereLight(0x4d8cd8, 0x06090f, 0.55);
  root.add(earthBounce);
  const rimFill = new THREE.DirectionalLight(0x4c78b8, 0.35);
  rimFill.position.set(-400, 300, -500);
  root.add(rimFill);
  // Soft photographer-side fill so faces inside clear visors read clearly at all times
  const faceFill = new THREE.DirectionalLight(0xdbe8ff, 0.95);
  faceFill.position.set(120, 160, 1200);
  faceFill.target.position.set(0, 0, 130);
  root.add(faceFill, faceFill.target);

  // ---------------- 一号基地舱室插入镜头 (for tracker insert at 232-236.8s) ----------------
  const cabinGroup = new THREE.Group();
  cabinGroup.position.set(9000, 9000, 9000); // isolated from main space vista, toggled visible
  const cabWall = new THREE.MeshStandardMaterial({ color: 0xc8d0d8, roughness: 0.8 });
  const cabDark = new THREE.MeshStandardMaterial({ color: 0x768492, roughness: 0.6 });
  cabinGroup.add(box(5, 0.15, 5, cabWall, 0, -0.075, 0));
  cabinGroup.add(box(5, 0.15, 5, cabWall, 0, 2.6, 0));
  cabinGroup.add(box(5, 2.6, 0.15, cabWall, 0, 1.3, -2.5));
  cabinGroup.add(box(0.15, 2.6, 5, cabWall, -2.5, 1.3, 0));
  cabinGroup.add(box(0.15, 2.6, 5, cabWall, 2.5, 1.3, 0));
  // panel seams
  const cabBatch = new VoxelBatch();
  for (let x = -2.2; x <= 2.2; x += 0.55) cabBatch.add(x, 1.3, -2.41, 0.03, 2.4, 0.02, 0x9aa6b2);
  for (let y = 0.4; y <= 2.2; y += 0.6) cabBatch.add(0, y, -2.41, 4.6, 0.03, 0.02, 0x9aa6b2);
  // handrails (yellow-ish)
  cabBatch.add(0, 0.9, -2.32, 3.6, 0.04, 0.04, 0xc8a848);
  cabinGroup.add(cabBatch.build());
  // berth bunk with blue blanket & pillow
  cabinGroup.add(box(1.1, 0.12, 2.1, cabDark, -1.7, 0.5, -1.2));
  cabinGroup.add(box(1.02, 0.1, 2.0, new THREE.MeshStandardMaterial({ color: 0x2d4f7c, roughness: 0.9 }), -1.7, 0.6, -1.2));
  cabinGroup.add(box(0.6, 0.12, 0.38, new THREE.MeshStandardMaterial({ color: 0xdde3ea }), -1.7, 0.68, -2.0));
  // wall monitor with vitals text
  const mCanvas = document.createElement("canvas");
  mCanvas.width = 256; mCanvas.height = 160;
  const mc = mCanvas.getContext("2d")!;
  mc.fillStyle = "#0a1e14"; mc.fillRect(0, 0, 256, 160);
  mc.fillStyle = "#3dff88"; mc.font = "bold 28px monospace";
  mc.fillText("BIO-TRACK OK", 18, 44);
  mc.fillText("CREW: ZHANG B.", 18, 86);
  mc.font = "22px monospace";
  mc.fillText("STATUS: REST", 18, 126);
  mc.strokeStyle = "#3dff88"; mc.lineWidth = 2;
  mc.beginPath(); mc.moveTo(18, 110); for (let x = 0; x < 80; x += 4) mc.lineTo(18 + x, 110 - (x % 16 === 0 ? 12 : 0)); mc.stroke();
  const mTex = new THREE.CanvasTexture(mCanvas);
  mTex.colorSpace = THREE.SRGBColorSpace;
  cabinGroup.add(box(0.75, 0.48, 0.05, new THREE.MeshBasicMaterial({ map: mTex }), 0.4, 1.65, -2.4));
  // small square porthole with stars
  cabinGroup.add(box(0.9, 0.9, 0.08, cabDark, 1.5, 1.6, -2.4));
  cabinGroup.add(box(0.62, 0.62, 0.04, new THREE.MeshBasicMaterial({ color: 0x050810 }), 1.5, 1.6, -2.36));
  // the left-behind tracker unit on pillow/blanket
  const tracker = buildTrackerUnit();
  tracker.group.scale.setScalar(0.12);
  tracker.group.position.set(-1.7, 0.68, -1.0);
  cabinGroup.add(tracker.group);
  const cabLight = new THREE.PointLight(0xfff0dc, 5.5, 8, 1.5);
  const cabAmbient = new THREE.AmbientLight(0x2a3c58, 0.6);
  cabinGroup.add(cabAmbient);
  cabLight.position.set(0.5, 2.2, 0.6);
  cabinGroup.add(cabLight);
  cabinGroup.visible = false;
  root.add(cabinGroup);

  return {
    root, earth, sun, station, airlock, shipyard, baseOne, debris, stars,
    zhang, zhangPack, scopeFloat, crew, photographer, commuters, commutersHome,
    plume, flash, crystals, jetGas, muzzleLight, zhangLight,
    sunLight, hullShadowLight, earthBounce, rimFill,
    cabinGroup, trackerLed: tracker.led,
  };
}

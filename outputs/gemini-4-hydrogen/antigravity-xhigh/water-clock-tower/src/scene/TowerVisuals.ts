import * as THREE from "three";
import { ClockTowerPhysics, PhysicsEvents, PhysicsSnapshot, BodyPose } from "../physics/ClockTowerPhysics";
import { createPalette, createShichenPlaqueTexture, MaterialPalette } from "./ProceduralMaterials";

export type CausalStage = "overview" | "water" | "escapement" | "gears" | "timekeeping" | "astronomy";

const SHICHEN = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

function applyPose(obj: THREE.Object3D, p: BodyPose): void {
  obj.position.set(p.x, p.y, p.z);
  obj.quaternion.set(p.qx, p.qy, p.qz, p.qw);
}

interface SplashRipple {
  mesh: THREE.Mesh;
  age: number;
  maxAge: number;
  active: boolean;
}

export class TowerVisuals {
  public readonly root = new THREE.Group();
  private readonly palette: MaterialPalette;

  // Dynamic rigid-body visual groups
  private wheelGroup = new THREE.Group();
  private bucketGroups: THREE.Group[] = [];
  private tianquanGroup = new THREE.Group();
  private tianguanGroup = new THREE.Group();
  private overheadGroup = new THREE.Group();
  private rod1Group = new THREE.Group();
  private rod2Group = new THREE.Group();
  private gechaGroup = new THREE.Group();
  private dumpArmGroup = new THREE.Group();
  private interGearGroup = new THREE.Group();
  private tianzhuGroup = new THREE.Group();
  private bellHammerGroup = new THREE.Group();
  private bellGroup = new THREE.Group();
  private drumHammerGroup = new THREE.Group();
  private drumGroup = new THREE.Group();
  private subShaftGroup = new THREE.Group();
  private globeGroup = new THREE.Group();
  private armillaryGroup = new THREE.Group();

  // Instanced water droplets
  private dropletMesh!: THREE.InstancedMesh;
  private readonly dummy = new THREE.Object3D();
  private readonly MAX_DROPLETS = 220;

  // Ambient water stream ribbons & ripples (visual complement to physical droplets)
  private feedStreamMesh!: THREE.Mesh;
  private overflowStreamMesh!: THREE.Mesh;
  private spoutStreamMesh!: THREE.Mesh;
  private basinWaterMesh!: THREE.Mesh;
  private ripples: SplashRipple[] = [];
  private starFieldPoints!: THREE.Points;

  // Highlightable material groups
  private stageMaterials: Record<Exclude<CausalStage, "overview">, THREE.MeshStandardMaterial[]> = {
    water: [],
    escapement: [],
    gears: [],
    timekeeping: [],
    astronomy: [],
  };

  private activeStage: CausalStage = "overview";
  private bellGlowPulse = 0;
  private drumGlowPulse = 0;

  constructor(scene: THREE.Scene) {
    this.palette = createPalette();
    this.buildEnvironment(scene);
    this.buildStaticArchitecture();
    this.buildHydraulics();
    this.buildDynamicMechanisms();
    this.buildWaterEffects();
    scene.add(this.root);
  }

  private makeHighlightMat(base: THREE.MeshStandardMaterial, stage: Exclude<CausalStage, "overview">): THREE.MeshStandardMaterial {
    const cloned = base.clone();
    this.stageMaterials[stage].push(cloned);
    return cloned;
  }

  private buildEnvironment(scene: THREE.Scene): void {
    // Deep Northern Song dusk twilight sky dome + subtle starfield
    scene.background = new THREE.Color(0x0f1521);
    scene.fog = new THREE.FogExp2(0x0f1521, 0.022);

    const starCount = 320;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = ((i * 137.5) % 360) * (Math.PI / 180);
      const phi = Math.acos(0.15 + ((i * 73) % 85) / 100);
      const r = 34 + (i % 10);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi) + 4;
      starPos[i * 3 + 2] = -Math.abs(r * Math.sin(phi) * Math.sin(theta)) - 2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xf6e6be, size: 0.16, transparent: true, opacity: 0.72 });
    this.starFieldPoints = new THREE.Points(starGeo, starMat);
    scene.add(this.starFieldPoints);

    // Three-point + warm lantern lighting (fast single shadow map for smooth SwiftShader & desktop rendering)
    const hemi = new THREE.HemisphereLight(0x88a8d8, 0x2b1d14, 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff0d6, 2.15);
    keyLight.position.set(8.5, 13.5, 10.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 32;
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 11;
    keyLight.shadow.camera.bottom = -2;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6bbbe8, 0.95);
    rimLight.position.set(-8, 7, -6);
    scene.add(rimLight);

    // Warm interior museum/lantern fill lights
    const escapementLight = new THREE.PointLight(0xffbe6b, 3.6, 8.5, 1.5);
    escapementLight.position.set(2.4, 3.6, 2.1);
    scene.add(escapementLight);

    const pavilionLight = new THREE.PointLight(0xffad58, 3.2, 7.5, 1.5);
    pavilionLight.position.set(0.0, 4.9, 1.8);
    scene.add(pavilionLight);

    const globeLight = new THREE.PointLight(0xa3c9ff, 2.2, 6.5, 1.6);
    globeLight.position.set(0.4, 6.8, 1.9);
    scene.add(globeLight);
  }

  private buildStaticArchitecture(): void {
    const arch = new THREE.Group();
    this.root.add(arch);

    // Courtyard ground floor
    const courtyard = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 16, 0.2, 48),
      new THREE.MeshStandardMaterial({ color: 0x1a202c, roughness: 0.92, metalness: 0.05 })
    );
    courtyard.position.set(0.8, -0.55, 0);
    courtyard.receiveShadow = true;
    arch.add(courtyard);

    // 3-tier Song Stone Plinth (须弥座)
    const plinthTiers = [
      { w: 7.4, h: 0.18, d: 4.4, y: -0.36 },
      { w: 6.9, h: 0.16, d: 4.0, y: -0.19 },
      { w: 6.5, h: 0.14, d: 3.6, y: -0.04 },
    ];
    for (const t of plinthTiers) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), this.palette.stone);
      m.position.set(0.95, t.y, 0.0);
      m.receiveShadow = true;
      m.castShadow = true;
      arch.add(m);
    }

    // Lower Catch Basin (退水槽) under the right waterwheel bay
    const basinFrame = new THREE.Group();
    basinFrame.position.set(2.15, 0.28, 0.0);
    const wallMat = this.palette.stone;
    const makeWall = (w: number, h: number, d: number, x: number, y: number, z: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      m.position.set(x, y, z);
      m.receiveShadow = true;
      m.castShadow = true;
      basinFrame.add(m);
    };
    makeWall(2.9, 0.1, 1.5, 0, -0.2, 0); // floor
    makeWall(2.9, 0.45, 0.14, 0, 0.02, 0.72); // front low curb
    makeWall(2.9, 0.5, 0.14, 0, 0.05, -0.72); // rear curb
    makeWall(0.14, 0.5, 1.58, -1.42, 0.05, 0); // left curb
    makeWall(0.14, 0.5, 1.58, 1.42, 0.05, 0); // right curb
    arch.add(basinFrame);

    // Glistening water inside catch basin
    this.basinWaterMesh = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.22, 1.3), this.palette.waterTank);
    this.basinWaterMesh.position.set(2.15, 0.36, 0.0);
    arch.add(this.basinWaterMesh);

    // Timber Structural Pillars (Cutaway open front & right side!)
    const addPillar = (x: number, z: number, y0: number, y1: number, r = 0.095) => {
      const h = y1 - y0;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.94, r, h, 14), this.palette.lacquerRed);
      p.position.set(x, y0 + h / 2, z);
      p.castShadow = true;
      p.receiveShadow = true;
      arch.add(p);

      // Stone pillar drum base (柱础)
      const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.45, r * 1.65, 0.12, 14), this.palette.stone);
      base.position.set(x, y0 + 0.06, z);
      arch.add(base);
    };

    // Main central tower back pillars & left pillars (full height to roof y=7.75)
    addPillar(-1.65, -1.25, 0.03, 7.75);
    addPillar(0.0, -1.25, 0.03, 7.75);
    addPillar(1.35, -1.25, 0.03, 7.75);
    addPillar(-1.65, 1.15, 0.03, 7.75);
    // Front-right pillar of central tower stops below waterwheel hub or sits behind wheel at z=-1.25,
    // while front-right middle tier pillar starts cleanly from upper deck beam at x=+1.35, y=3.95..7.75!
    addPillar(1.35, 1.15, 3.95, 7.75, 0.085);

    // Waterwheel right-bay rear structural pillars (open on front +Z so wheel & escapement are 100% clear)
    addPillar(3.65, -1.25, 0.03, 5.55, 0.085);

    // Bearing pedestals supporting main wheel & intermediate gear axles
    const wheelMountRear = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.7, 0.24), this.palette.darkWood);
    wheelMountRear.position.set(1.6, 1.35, -1.05);
    arch.add(wheelMountRear);

    const wheelBeamRear = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.2), this.palette.darkWood);
    wheelBeamRear.position.set(2.5, 2.6, -1.05);
    arch.add(wheelBeamRear);

    // Escapement support frame posts (slim bronze/darkwood rear brackets so front stays open)
    const escFrameBar = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 0.12), this.palette.darkWood);
    escFrameBar.position.set(1.75, 4.35, -0.35);
    arch.add(escFrameBar);

    const pivotPostTG = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.72, 10), this.palette.bronze);
    pivotPostTG.position.set(0.85, 4.04, 0.48);
    arch.add(pivotPostTG);

    const pivotPostTQ = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.08, 10), this.palette.bronze);
    pivotPostTQ.position.set(2.05, 3.12, 0.21);
    arch.add(pivotPostTQ);

    // Crossbeams & Floor Decks (with central cutouts for 天柱 & 副天柱)
    const addDeck = (y: number, xMin: number, xMax: number, zMin: number, zMax: number, h = 0.14) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(xMax - xMin, h, zMax - zMin), this.palette.darkWood);
      m.position.set((xMin + xMax) / 2, y, (zMin + zMax) / 2);
      m.receiveShadow = true;
      m.castShadow = true;
      arch.add(m);

      // Vermilion fascia trim along front & sides
      const trim = new THREE.Mesh(new THREE.BoxGeometry(xMax - xMin + 0.08, h * 0.55, 0.06), this.palette.lacquerRed);
      trim.position.set((xMin + xMax) / 2, y, zMax + 0.02);
      arch.add(trim);
    };

    // Deck 1 (y=3.92): covers left/center tower ONLY (leaves right waterwheel bay completely open!)
    addDeck(3.92, -1.78, 1.45, -1.32, 1.22);
    // Deck 2 (y=5.62): between 木阁 & 浑象室
    addDeck(5.62, -1.78, 1.45, -1.32, 1.22);
    // Deck 3 (y=7.70): Roof observatory terrace
    addDeck(7.7, -1.85, 1.52, -1.38, 1.28);

    // Middle Pavilion (木阁报时层) Open Archway Portal Framing (left & right carved screens leaving center open!)
    const portalMat = this.palette.lacquerRed;
    const screenLeft = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.55, 0.08), portalMat);
    screenLeft.position.set(-1.26, 4.76, 1.12);
    arch.add(screenLeft);
    const screenRight = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.55, 0.08), portalMat);
    screenRight.position.set(0.98, 4.76, 1.12);
    arch.add(screenRight);

    // Central arched doorway header (报时门楣)
    const archHeader = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.2, 0.14), portalMat);
    archHeader.position.set(-0.14, 5.46, 1.12);
    arch.add(archHeader);

    // Gilded plaque above doorway ("木阁报时")
    const portalTrim = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.14, 0.16), this.palette.brightGold);
    portalTrim.position.set(-0.14, 5.46, 1.13);
    arch.add(portalTrim);

    // Swept Song Eaves around middle & upper decks (left & rear/right-corner eaves so camera never occluded)
    const addEave = (y: number, width: number, depth: number, cx: number, cz: number) => {
      const eaveGroup = new THREE.Group();
      eaveGroup.position.set(cx, y, cz);
      // Sloped rear roof skirt
      const rearRoof = new THREE.Mesh(new THREE.BoxGeometry(width, 0.1, depth), this.palette.roofTile);
      rearRoof.position.set(0, 0.15, -depth * 0.45);
      rearRoof.rotation.x = 0.34;
      rearRoof.castShadow = true;
      eaveGroup.add(rearRoof);

      // Left side skirt
      const leftRoof = new THREE.Mesh(new THREE.BoxGeometry(depth * 0.65, 0.1, width * 0.72), this.palette.roofTile);
      leftRoof.position.set(-width * 0.46, 0.12, 0);
      leftRoof.rotation.z = 0.34;
      eaveGroup.add(leftRoof);

      // Upturned ridge finials
      const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, width + 0.18, 8), this.palette.brightGold);
      ridge.rotation.z = Math.PI / 2;
      ridge.position.set(0, 0.32, -depth * 0.85);
      eaveGroup.add(ridge);

      arch.add(eaveGroup);
    };

    addEave(5.65, 3.85, 1.1, -0.16, -0.65);
    addEave(7.72, 4.05, 1.25, -0.16, -0.68);

    // Rooftop Balustrade (望柱栏杆) around Deck 3 (open front view of Armillary Sphere)
    const railMat = this.palette.lacquerRed;
    const addRail = (x1: number, z1: number, x2: number, z2: number) => {
      const len = Math.hypot(x2 - x1, z2 - z1);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.05), railMat);
      bar.position.set((x1 + x2) / 2, 8.05, (z1 + z2) / 2);
      bar.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
      arch.add(bar);
    };
    addRail(-1.75, -1.25, 1.42, -1.25);
    addRail(-1.75, -1.25, -1.75, 1.15);
    addRail(1.42, -1.25, 1.42, 1.15);

    for (const [px, pz] of [
      [-1.75, -1.25],
      [-1.75, 1.15],
      [1.42, -1.25],
      [1.42, 1.15],
    ]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.44, 10), railMat);
      post.position.set(px, 7.95, pz);
      arch.add(post);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), this.palette.brightGold);
      cap.position.set(px, 8.18, pz);
      arch.add(cap);
    }

    // Rear open pavilion canopy behind 浑仪 (keeps 浑仪 completely silhouetted & unobstructed)
    const rearPostL = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 1.65, 12), this.palette.lacquerRed);
    rearPostL.position.set(-1.35, 8.55, -1.12);
    arch.add(rearPostL);
    const rearPostR = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 1.65, 12), this.palette.lacquerRed);
    rearPostR.position.set(1.15, 8.55, -1.12);
    arch.add(rearPostR);
    const topCanopy = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 1.15), this.palette.roofTile);
    topCanopy.position.set(-0.1, 9.42, -0.82);
    topCanopy.rotation.x = 0.22;
    arch.add(topCanopy);
    const ridgeBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.4, 10), this.palette.brightGold);
    ridgeBeam.rotation.z = Math.PI / 2;
    ridgeBeam.position.set(-0.1, 9.56, -1.32);
    arch.add(ridgeBeam);

    // 4 Warm Palace Lanterns (宫灯)
    const lanternPositions: Array<[number, number, number]> = [
      [-1.78, 5.25, 1.24],
      [1.46, 5.25, 1.24],
      [-1.78, 7.35, 1.24],
      [1.46, 7.35, 1.24],
    ];
    for (const [lx, ly, lz] of lanternPositions) {
      const lGrp = new THREE.Group();
      lGrp.position.set(lx, ly, lz);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.35, 6), this.palette.brightGold);
      cord.position.y = 0.18;
      lGrp.add(cord);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.08, 6), this.palette.lacquerRed);
      cap.position.y = 0.05;
      lGrp.add(cap);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.2, 6), this.palette.lanternGlow);
      body.position.y = -0.08;
      lGrp.add(body);
      const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 6), this.palette.lacquerRed);
      tassel.position.y = -0.22;
      lGrp.add(tassel);
      arch.add(lGrp);
    }
  }

  private buildHydraulics(): void {
    const waterCedar = this.makeHighlightMat(this.palette.cedar, "water");
    const waterBronze = this.makeHighlightMat(this.palette.bronze, "water");

    // 1. Upper Supply Reservoir 天池 (Tianchi) at (3.35, 5.18, 0.0)
    const tianchi = new THREE.Group();
    tianchi.position.set(3.42, 5.28, 0.0);
    const tcWall = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.48, 0.72), waterCedar);
    tianchi.add(tcWall);
    const tcWater = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.38, 0.62), this.palette.waterTank);
    tcWater.position.y = 0.08;
    tianchi.add(tcWater);
    // Bronze feed pipe pouring into 平水壶
    const tcSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.42, 10), waterBronze);
    tcSpout.rotation.z = Math.PI / 2;
    tcSpout.position.set(-0.55, -0.1, 0.0);
    tianchi.add(tcSpout);
    this.root.add(tianchi);

    // 2. Constant-Level Tank 平水壶 (Pingshuihu) at (2.82, 4.52, 0.0)
    // Cutaway glass front window so you clearly see steady water surface + side overflow!
    const psh = new THREE.Group();
    psh.position.set(2.82, 4.54, 0.0);
    const pshBack = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.46, 0.06), waterBronze);
    pshBack.position.z = -0.26;
    psh.add(pshBack);
    const pshBot = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, 0.56), waterBronze);
    pshBot.position.y = -0.22;
    psh.add(pshBot);
    const pshL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.46, 0.56), waterBronze);
    pshL.position.x = -0.36;
    psh.add(pshL);
    const pshR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 0.56), waterBronze); // slightly lower right wall = overflow weir!
    pshR.position.set(0.36, -0.05, 0);
    psh.add(pshR);

    // Shimmering constant-level water inside 平水壶
    const pshWater = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.3, 0.46), this.palette.waterTank);
    pshWater.position.y = -0.05;
    psh.add(pshWater);

    // Curved bronze spout extending to SPOUT_POS (2.415, 4.22, 0)
    const spoutHoriz = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.38, 12), waterBronze);
    spoutHoriz.rotation.z = Math.PI / 2;
    spoutHoriz.position.set(-0.42, -0.18, 0.0);
    psh.add(spoutHoriz);
    const spoutTip = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.036, 0.16, 12), waterBronze);
    spoutTip.position.set(-0.405, -0.26, 0.0);
    psh.add(spoutTip);

    // Support shelf under 平水壶 & 天池
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.52), this.palette.darkWood);
    shelf.position.set(3.25, 4.28, -0.45);
    this.root.add(shelf);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 4.3, 10), this.palette.darkWood);
    post.position.set(3.75, 2.15, -0.5);
    this.root.add(post);

    this.root.add(psh);

    // Overflow drain trough on the right of 平水壶
    const overflowTrough = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 3.85, 8), waterBronze);
    overflowTrough.position.set(3.28, 2.42, 0.08);
    this.root.add(overflowTrough);
  }

  private buildDynamicMechanisms(): void {
    const wheelCedar = this.makeHighlightMat(this.palette.cedar, "escapement");
    const escBronze = this.makeHighlightMat(this.palette.bronze, "escapement");
    const escGold = this.makeHighlightMat(this.palette.brightGold, "escapement");
    const gearWood = this.makeHighlightMat(this.palette.cedar, "gears");
    const gearBronze = this.makeHighlightMat(this.palette.bronze, "gears");
    const timeRed = this.makeHighlightMat(this.palette.lacquerRed, "timekeeping");
    const timeGold = this.makeHighlightMat(this.palette.brightGold, "timekeeping");
    const astroGlobe = this.makeHighlightMat(this.palette.globe, "astronomy");
    const astroGold = this.makeHighlightMat(this.palette.brightGold, "astronomy");

    // 1. 枢轮 (Great Waterwheel)
    const rimGeo = new THREE.TorusGeometry(ClockTowerPhysics.WHEEL_R, 0.055, 10, 48);
    for (const zOff of [-0.17, 0.17]) {
      const rim = new THREE.Mesh(rimGeo, wheelCedar);
      rim.position.z = zOff;
      rim.castShadow = true;
      this.wheelGroup.add(rim);
    }
    const innerRimGeo = new THREE.TorusGeometry(ClockTowerPhysics.PIN_R, 0.035, 8, 36);
    const innerRim = new THREE.Mesh(innerRimGeo, gearWood);
    innerRim.position.z = 0.21;
    this.wheelGroup.add(innerRim);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.35, 16), gearBronze);
    hub.rotation.x = Math.PI / 2;
    hub.position.z = -0.15;
    hub.castShadow = true;
    this.wheelGroup.add(hub);

    // 12 radial spokes & escapement pins
    for (let i = 0; i < ClockTowerPhysics.N_BUCKETS; i++) {
      const theta = (i * 2 * Math.PI) / ClockTowerPhysics.N_BUCKETS;
      const sx = Math.sin(theta);
      const sy = Math.cos(theta);

      for (const zOff of [-0.16, 0.16]) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.05, ClockTowerPhysics.WHEEL_R, 0.04), wheelCedar);
        spoke.position.set(sx * ClockTowerPhysics.WHEEL_R * 0.5, sy * ClockTowerPhysics.WHEEL_R * 0.5, zOff);
        spoke.rotation.z = -theta;
        spoke.castShadow = true;
        this.wheelGroup.add(spoke);
      }

      // Cross axle between rims for bucket pivot
      const crossPin = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.38, 8), escBronze);
      crossPin.rotation.x = Math.PI / 2;
      crossPin.position.set(sx * ClockTowerPhysics.WHEEL_R, sy * ClockTowerPhysics.WHEEL_R, 0);
      this.wheelGroup.add(crossPin);

      // Escapement Catch Pin at R=1.12, z=+0.34
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.2, 12), escGold);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(sx * ClockTowerPhysics.PIN_R, sy * ClockTowerPhysics.PIN_R, 0.32);
      this.wheelGroup.add(pin);
    }

    // Rear 16-pin Spur Gear on 枢轮 (z=-0.55, R=0.80)
    const spurRing = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.045, 10, 32), gearWood);
    spurRing.position.z = -0.55;
    this.wheelGroup.add(spurRing);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.56, 0.05), gearWood);
      sp.position.z = -0.55;
      sp.rotation.z = a;
      this.wheelGroup.add(sp);
    }
    for (let i = 0; i < 16; i++) {
      const a = (i * 2 * Math.PI) / 16;
      const tooth = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.18, 12), gearBronze);
      tooth.rotation.x = Math.PI / 2;
      tooth.position.set(0.8 * Math.sin(a), 0.8 * Math.cos(a), -0.55);
      this.wheelGroup.add(tooth);
    }
    this.root.add(this.wheelGroup);

    // 2. 12 Pivoted Scoop Buckets (受水壶)
    for (let i = 0; i < ClockTowerPhysics.N_BUCKETS; i++) {
      const bGrp = new THREE.Group();
      const floor = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.035, 0.27), wheelCedar);
      floor.position.set(0.1, -0.2, 0);
      floor.castShadow = true;
      bGrp.add(floor);

      const rearWall = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.15, 0.27), wheelCedar);
      rearWall.position.set(-0.07, -0.14, 0);
      rearWall.rotation.z = 0.45;
      bGrp.add(rearWall);

      const frontWall = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.26, 0.27), wheelCedar);
      frontWall.position.set(0.25, -0.09, 0);
      bGrp.add(frontWall);

      for (const zSign of [-1, 1]) {
        const side = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.03), wheelCedar);
        side.position.set(0.1, -0.1, zSign * 0.135);
        bGrp.add(side);

        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.025), escBronze);
        strap.position.set(0.0, -0.11, zSign * 0.155);
        bGrp.add(strap);
      }

      // Bronze ballast keel
      const keel = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.075, 0.14), escBronze);
      keel.position.set(-0.02, -0.3, 0);
      bGrp.add(keel);

      // Front trigger pin (+Z)
      const trig = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.14, 10), escGold);
      trig.rotation.x = Math.PI / 2;
      trig.position.set(0.18, -0.15, 0.2);
      bGrp.add(trig);

      // Rear dump lug (-Z)
      const dumpLug = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.05), escBronze);
      dumpLug.position.set(0.22, 0.03, -0.2);
      bGrp.add(dumpLug);

      this.bucketGroups.push(bGrp);
      this.root.add(bGrp);
    }

    // 3. Escapement Levers (天权 + 权 + 天关 + 天衡梁 + 天条 + 格叉 + 倾水杆)
    // 天权
    const tqPad = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.04, 0.1), escBronze);
    tqPad.position.set(0.24, 0, 0);
    this.tianquanGroup.add(tqPad);
    const tqArmL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.04, 0.05), escBronze);
    tqArmL.position.set(-0.2, 0, 0);
    this.tianquanGroup.add(tqArmL);
    const poise = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.13, 14), escGold);
    poise.position.set(-0.36, -0.02, 0);
    this.tianquanGroup.add(poise);
    const tqBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.09, 12), escGold);
    tqBoss.rotation.x = Math.PI / 2;
    this.tianquanGroup.add(tqBoss);
    this.root.add(this.tianquanGroup);

    // 天关
    const tgArm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.045, 0.05), escBronze);
    tgArm.position.set(0.44, 0, 0);
    this.tianguanGroup.add(tgArm);
    const tgJaw = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.11, 0.17), escGold);
    tgJaw.position.set(0.83, 0.02, -0.11);
    this.tianguanGroup.add(tgJaw);
    const tgBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 12), escGold);
    tgBoss.rotation.x = Math.PI / 2;
    this.tianguanGroup.add(tgBoss);
    this.root.add(this.tianguanGroup);

    // 天衡梁
    const ohBeam = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.045, 0.055), escBronze);
    ohBeam.position.set(-0.14, 0, 0);
    this.overheadGroup.add(ohBeam);
    const ohBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 12), escGold);
    ohBoss.rotation.x = Math.PI / 2;
    this.overheadGroup.add(ohBoss);
    this.root.add(this.overheadGroup);

    // 天条 (rod1 + rod2)
    const r1Mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.68, 8), escGold);
    this.rod1Group.add(r1Mesh);
    this.root.add(this.rod1Group);

    const r2Mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.62, 8), escGold);
    this.rod2Group.add(r2Mesh);
    this.root.add(this.rod2Group);

    // 格叉
    const gcArm = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.042, 0.06), escBronze);
    gcArm.position.set(0.2, -0.09, 0);
    gcArm.rotation.z = -0.42;
    this.gechaGroup.add(gcArm);
    const gcBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.08, 10), escGold);
    gcBoss.rotation.x = Math.PI / 2;
    this.gechaGroup.add(gcBoss);
    this.root.add(this.gechaGroup);

    // 倾水杆
    const dumpBar = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.045, 0.06), escBronze);
    dumpBar.position.set(-0.24, 0, 0);
    this.dumpArmGroup.add(dumpBar);
    const dumpWt = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.07), escGold);
    dumpWt.position.set(0.16, 0, 0);
    this.dumpArmGroup.add(dumpWt);
    this.root.add(this.dumpArmGroup);

    // 4. 过渡轮 (Intermediate Spur + Crown Pin Gear)
    const igRing = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.045, 10, 32), gearWood);
    this.interGearGroup.add(igRing);
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.56, 0.045), gearWood);
      sp.rotation.z = (i * Math.PI) / 3;
      this.interGearGroup.add(sp);
    }
    for (let i = 0; i < 16; i++) {
      const a = ((i + 0.5) * 2 * Math.PI) / 16;
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.18, 12), gearBronze);
      t.rotation.x = Math.PI / 2;
      t.position.set(0.8 * Math.sin(a), 0.8 * Math.cos(a), 0.0);
      this.interGearGroup.add(t);
    }
    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.032, 8, 28), gearWood);
    crownRing.position.z = 0.04;
    this.interGearGroup.add(crownRing);
    for (let i = 0; i < 16; i++) {
      const a = (i * 2 * Math.PI) / 16;
      const ct = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.14, 10), gearBronze);
      ct.rotation.x = Math.PI / 2;
      ct.position.set(0.55 * Math.sin(a), 0.55 * Math.cos(a), 0.09);
      this.interGearGroup.add(ct);
    }
    this.root.add(this.interGearGroup);

    // 5. 天柱 (Main Vertical Shaft + Lower Gear + 昼夜机轮 + 12 司辰木偶 + Upper Gears)
    const shaftPole = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 4.15, 16), gearWood);
    shaftPole.position.y = 2.02;
    shaftPole.castShadow = true;
    this.tianzhuGroup.add(shaftPole);

    // Lower horizontal pin wheel (y=0 in tianzhu local -> world y=2.05)
    const tzLowerDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.05, 24), gearWood);
    this.tianzhuGroup.add(tzLowerDisc);
    for (let i = 0; i < 16; i++) {
      const a = ((i + 0.5) * 2 * Math.PI) / 16;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.16, 10), gearBronze);
      p.position.set(0.48 * Math.sin(a), 0.0, 0.48 * Math.cos(a));
      this.tianzhuGroup.add(p);
    }

    // Middle Timekeeping Carousel (昼夜机轮) at y_local = 2.40 (world y = 4.45)
    const carouselDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.78, 0.06, 32), timeRed);
    carouselDisc.position.y = 2.4;
    carouselDisc.castShadow = true;
    this.tianzhuGroup.add(carouselDisc);
    const carouselRim = new THREE.Mesh(new THREE.TorusGeometry(0.77, 0.025, 8, 36), timeGold);
    carouselRim.rotation.x = Math.PI / 2;
    carouselRim.position.y = 2.42;
    this.tianzhuGroup.add(carouselRim);

    // 12 Timekeeper Puppets (司辰木偶) around the carousel holding 时辰 plaques!
    for (let i = 0; i < 12; i++) {
      const a = (i * 2 * Math.PI) / 12;
      const puppet = new THREE.Group();
      puppet.position.set(0.54 * Math.sin(a), 2.44, 0.54 * Math.cos(a));
      puppet.rotation.y = a;

      // Robe body
      const robeMat = i % 2 === 0 ? this.palette.lacquerRed : this.palette.puppetRobe;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.078, 0.34, 10), robeMat);
      body.position.y = 0.17;
      puppet.add(body);

      // Head + Song Futou hat (幞头)
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 10), this.palette.puppetHead);
      head.position.y = 0.39;
      puppet.add(head);
      const hat = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 0.07), this.palette.darkWood);
      hat.position.y = 0.44;
      puppet.add(hat);
      const hatWings = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.018), this.palette.darkWood);
      hatWings.position.set(0, 0.44, -0.02);
      puppet.add(hatWings);

      // Gilded plaque held outward facing portal (+Z in puppet local)
      const plaqueTex = createShichenPlaqueTexture(SHICHEN[i]);
      const plaqueMat = new THREE.MeshStandardMaterial({
        map: plaqueTex,
        emissive: 0x3b1208,
        emissiveIntensity: 0.4,
        roughness: 0.45,
      });
      const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.21, 0.022), plaqueMat);
      plaque.position.set(0, 0.24, 0.09);
      puppet.add(plaque);

      this.tianzhuGroup.add(puppet);
    }

    // 6 Bell Cam Pins (y_local = 2.63) & 6 Drum Cam Pins (y_local = 2.81)
    for (let i = 0; i < 6; i++) {
      const ab = ((i + 0.5) * 2 * Math.PI) / 6;
      const bCam = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 0.12, 8), timeGold);
      bCam.rotation.x = Math.PI / 2;
      bCam.rotation.z = -ab;
      bCam.position.set(0.64 * Math.sin(ab), 2.63, 0.64 * Math.cos(ab));
      this.tianzhuGroup.add(bCam);

      const ad = (i * 2 * Math.PI) / 6;
      const dCam = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 0.12, 8), timeGold);
      dCam.rotation.x = Math.PI / 2;
      dCam.rotation.z = -ad;
      dCam.position.set(0.64 * Math.sin(ad), 2.81, 0.64 * Math.cos(ad));
      this.tianzhuGroup.add(dCam);
    }

    // Upper Spur Gear (y_local = 3.75 -> world 5.80)
    const upperDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.47, 0.04, 24), gearWood);
    upperDisc.position.y = 3.75;
    this.tianzhuGroup.add(upperDisc);
    for (let i = 0; i < 16; i++) {
      const a = (i * 2 * Math.PI) / 16;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.14, 10), gearBronze);
      p.position.set(0.45 * Math.sin(a), 3.75, 0.45 * Math.cos(a));
      this.tianzhuGroup.add(p);
    }

    // Top Crown Gear (y_local = 4.00 -> world 6.05) driving 浑象
    const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.04, 24), gearWood);
    topDisc.position.y = 3.96;
    this.tianzhuGroup.add(topDisc);
    for (let i = 0; i < 16; i++) {
      const a = (i * 2 * Math.PI) / 16;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.13, 10), astroGold);
      p.position.set(0.42 * Math.sin(a), 4.0, 0.42 * Math.cos(a));
      this.tianzhuGroup.add(p);
    }
    this.root.add(this.tianzhuGroup);

    // 6. Bell & Hammer + Drum & Hammer
    const buildHammer = (grpTarget: THREE.Group) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.24, 8), this.palette.cedar);
      arm.position.y = -0.11;
      grpTarget.add(arm);
      const mallet = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), timeGold);
      mallet.position.y = -0.22;
      grpTarget.add(mallet);
      this.root.add(grpTarget);
    };
    buildHammer(this.bellHammerGroup);
    buildHammer(this.drumHammerGroup);

    // Bronze Bell (编钟)
    const bellCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.08, 0.06, 14), timeGold);
    bellCrown.position.y = -0.09;
    this.bellGroup.add(bellCrown);
    const bellFlared = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.135, 0.24, 20), timeGold);
    bellFlared.position.y = -0.22;
    bellFlared.castShadow = true;
    this.bellGroup.add(bellFlared);
    const bellRim = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 8, 24), timeGold);
    bellRim.rotation.x = Math.PI / 2;
    bellRim.position.y = -0.34;
    this.bellGroup.add(bellRim);
    this.root.add(this.bellGroup);

    // Vermilion Ceremonial Drum (报刻鼓)
    const drumShell = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 20), timeRed);
    drumShell.rotation.x = Math.PI / 2;
    drumShell.position.y = -0.22;
    drumShell.castShadow = true;
    this.drumGroup.add(drumShell);
    const drumFace = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.23, 20), this.palette.drumSkin);
    drumFace.rotation.x = Math.PI / 2;
    drumFace.position.y = -0.22;
    this.drumGroup.add(drumFace);
    this.root.add(this.drumGroup);

    // 7. 浑象 (Celestial Globe)
    const globeSphere = new THREE.Mesh(new THREE.SphereGeometry(0.45, 32, 24), astroGlobe);
    globeSphere.castShadow = true;
    this.globeGroup.add(globeSphere);
    // Meridian & Equator golden rings on globe
    const eqRing = new THREE.Mesh(new THREE.TorusGeometry(0.465, 0.016, 8, 36), astroGold);
    eqRing.rotation.x = Math.PI / 2;
    this.globeGroup.add(eqRing);
    const eclRing = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.014, 8, 36), astroGold);
    eclRing.rotation.x = Math.PI / 2 + 0.41;
    this.globeGroup.add(eclRing);
    // Rear drive axle + 16-pin crown gear at z=-0.42
    const gAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.56, 10), astroGold);
    gAxle.rotation.x = Math.PI / 2;
    gAxle.position.z = -0.28;
    this.globeGroup.add(gAxle);
    const gWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.04, 24), gearWood);
    gWheel.rotation.x = Math.PI / 2;
    gWheel.position.z = -0.42;
    this.globeGroup.add(gWheel);
    for (let i = 0; i < 16; i++) {
      const a = ((i + 0.5) * 2 * Math.PI) / 16;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.13, 10), astroGold);
      p.rotation.x = Math.PI / 2;
      p.position.set(0.43 * Math.sin(a), 0.43 * Math.cos(a), -0.42);
      this.globeGroup.add(p);
    }
    this.root.add(this.globeGroup);

    // 8. 副天柱 (Offset Upper Column)
    const subCol = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 2.08, 12), gearWood);
    subCol.position.y = 1.0;
    this.subShaftGroup.add(subCol);
    for (const yOff of [0.0, 1.98]) {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.04, 24), gearWood);
      disc.position.y = yOff;
      this.subShaftGroup.add(disc);
      for (let i = 0; i < 16; i++) {
        const a = ((i + 0.5) * 2 * Math.PI) / 16;
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.14, 10), gearBronze);
        p.position.set(0.45 * Math.sin(a), yOff, 0.45 * Math.cos(a));
        this.subShaftGroup.add(p);
      }
    }
    this.root.add(this.subShaftGroup);

    // 9. 浑仪 (Rooftop Armillary Sphere)
    const armDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.04, 24), gearWood);
    this.armillaryGroup.add(armDisc);
    for (let i = 0; i < 16; i++) {
      const a = (i * 2 * Math.PI) / 16;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.14, 10), astroGold);
      p.position.set(0.45 * Math.sin(a), 0, 0.45 * Math.cos(a));
      this.armillaryGroup.add(p);
    }
    const armPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.34, 12), astroGold);
    armPedestal.position.y = 0.18;
    this.armillaryGroup.add(armPedestal);

    const armSphereGroup = new THREE.Group();
    armSphereGroup.position.y = 0.62;
    for (const [rx, ry, rz, r] of [
      [0, 0, 0, 0.46],
      [Math.PI / 2, 0, 0, 0.44],
      [0, Math.PI / 2, 0.35, 0.41],
      [0.6, 0.4, 0, 0.37],
    ]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 10, 40), astroGold);
      ring.rotation.set(rx, ry, rz);
      ring.castShadow = true;
      armSphereGroup.add(ring);
    }
    // Sighting tube (窥管)
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.88, 10), astroGold);
    tube.rotation.z = 0.55;
    armSphereGroup.add(tube);
    const coreEarth = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), astroGlobe);
    armSphereGroup.add(coreEarth);
    this.armillaryGroup.add(armSphereGroup);
    this.root.add(this.armillaryGroup);
  }

  private buildWaterEffects(): void {
    // Instanced water droplets
    const dropGeo = new THREE.SphereGeometry(0.048, 12, 10);
    this.dropletMesh = new THREE.InstancedMesh(dropGeo, this.palette.water, this.MAX_DROPLETS);
    this.dropletMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.dropletMesh.count = 0;
    this.root.add(this.dropletMesh);

    // Thin glistening continuous streams between tanks and spout
    const streamMat = new THREE.MeshPhysicalMaterial({
      color: 0x6ce0ff,
      emissive: 0x1a6a88,
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.72,
      roughness: 0.08,
    });
    this.feedStreamMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.02, 0.62, 10), streamMat);
    this.feedStreamMesh.position.set(2.86, 4.92, 0.0);
    this.root.add(this.feedStreamMesh);

    this.overflowStreamMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.012, 0.45, 8), streamMat);
    this.overflowStreamMesh.position.set(3.28, 4.28, 0.06);
    this.root.add(this.overflowStreamMesh);

    this.spoutStreamMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.012, 0.16, 10), streamMat);
    this.spoutStreamMesh.position.set(2.415, 4.26, 0.0);
    this.root.add(this.spoutStreamMesh);

    // Splash ripple pool
    const rippleGeo = new THREE.RingGeometry(0.04, 0.075, 18);
    rippleGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 18; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x9cf0ff,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(rippleGeo, mat);
      mesh.visible = false;
      this.root.add(mesh);
      this.ripples.push({ mesh, age: 0, maxAge: 0.45, active: false });
    }
  }

  public setActiveStage(stage: CausalStage): void {
    this.activeStage = stage;
  }

  public update(snapshot: PhysicsSnapshot, events: PhysicsEvents, dt: number): void {
    applyPose(this.wheelGroup, snapshot.wheelPose);
    for (let i = 0; i < snapshot.bucketPoses.length; i++) {
      applyPose(this.bucketGroups[i], snapshot.bucketPoses[i]);
    }

    applyPose(this.tianquanGroup, snapshot.tianquanPose);
    applyPose(this.tianguanGroup, snapshot.tianguanPose);
    applyPose(this.overheadGroup, snapshot.overheadPose);
    applyPose(this.rod1Group, snapshot.rod1Pose);
    applyPose(this.rod2Group, snapshot.rod2Pose);
    applyPose(this.gechaGroup, snapshot.gechaPose);
    applyPose(this.dumpArmGroup, snapshot.dumpArmPose);

    applyPose(this.interGearGroup, snapshot.interGearPose);
    applyPose(this.tianzhuGroup, snapshot.tianzhuPose);
    applyPose(this.bellHammerGroup, snapshot.bellHammerPose);
    applyPose(this.bellGroup, snapshot.bellPose);
    applyPose(this.drumHammerGroup, snapshot.drumHammerPose);
    applyPose(this.drumGroup, snapshot.drumPose);
    applyPose(this.subShaftGroup, snapshot.subShaftPose);
    applyPose(this.globeGroup, snapshot.globePose);
    applyPose(this.armillaryGroup, snapshot.armillaryPose);

    // Update Instanced Water Droplets
    const drops = snapshot.droplets;
    const count = Math.min(drops.length, this.MAX_DROPLETS);
    this.dropletMesh.count = count;
    for (let i = 0; i < count; i++) {
      const d = drops[i];
      this.dummy.position.set(d.x, d.y, d.z);
      this.dummy.scale.set(1, 1.18, 1);
      this.dummy.updateMatrix();
      this.dropletMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.dropletMesh.instanceMatrix.needsUpdate = true;

    // Subtle shimmer on water feed & basin surface (visual sheen, non-mechanical)
    const t = snapshot.simTime;
    const pulse = 0.92 + Math.sin(t * 14) * 0.08;
    this.feedStreamMesh.scale.set(pulse, 1, pulse);
    this.spoutStreamMesh.scale.set(pulse, 1, pulse);
    this.basinWaterMesh.position.y = 0.36 + Math.sin(t * 3.1) * 0.008;

    // Trigger basin splash ripples from real Rapier droplets landing in the trough
    for (const sp of events.waterBasinSplashes) {
      const slot = this.ripples.find((r) => !r.active);
      if (slot) {
        slot.active = true;
        slot.age = 0;
        slot.mesh.visible = true;
        slot.mesh.position.set(sp.x, 0.48, sp.z);
        slot.mesh.scale.setScalar(0.6);
      }
    }
    for (const r of this.ripples) {
      if (!r.active) continue;
      r.age += dt;
      if (r.age >= r.maxAge) {
        r.active = false;
        r.mesh.visible = false;
      } else {
        const k = r.age / r.maxAge;
        r.mesh.scale.setScalar(0.7 + k * 2.8);
        (r.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - k) * 0.65;
      }
    }

    // Visual strike glow pulses on Bell & Drum when physics collisions fire
    if (events.bellStrikes > 0) this.bellGlowPulse = 1.0;
    if (events.drumStrikes > 0) this.drumGlowPulse = 1.0;
    this.bellGlowPulse = Math.max(0, this.bellGlowPulse - dt * 1.8);
    this.drumGlowPulse = Math.max(0, this.drumGlowPulse - dt * 1.8);

    // Causal stage highlight pulses
    const highlightWave = 0.22 + 0.12 * Math.sin(t * 4.5);
    (Object.keys(this.stageMaterials) as Array<Exclude<CausalStage, "overview">>).forEach((st) => {
      const targetIntensity =
        this.activeStage === st
          ? highlightWave
          : st === "timekeeping"
          ? Math.max(this.bellGlowPulse, this.drumGlowPulse) * 0.28
          : 0.0;
      for (const mat of this.stageMaterials[st]) {
        mat.emissive.setHex(st === "water" ? 0x1a7290 : st === "astronomy" ? 0x5c6bc0 : 0xa36418);
        mat.emissiveIntensity = mat === this.palette.globe ? 0.32 + targetIntensity : targetIntensity;
      }
    });
  }
}

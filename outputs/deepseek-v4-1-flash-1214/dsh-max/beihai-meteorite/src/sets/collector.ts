import * as THREE from "three";
import { createFigure, voxelSphere, type Figure } from "@agentbench/voxel-kit";
import {
  addBox,
  addDirLight,
  addPointLight,
  mat,
  matBasic,
  matEmissive,
  makeCanvasTexture,
  mulberry32,
  noise2,
  VoxelParticles,
  particleMaterial,
  FONT_SERIF,
  FONT_MONO,
  UNIT_BOX,
} from "../lib/util";
import { brickTexture, clothTexture, plankTexture, plasterTexture } from "../lib/textures";
import { meteorGeometry, meteorMaterial } from "../lib/voxel";
import { collectorSkins, zhangSurfaceSkins } from "../lib/skins";
import { makeHandCup, makeHandPhone } from "../lib/props";

/** 陨石收藏者之家：四壁玻璃柜、工作台与旧宅的暖光。 */
export class CollectorSet {
  readonly group = new THREE.Group();
  readonly zhang: Figure;
  readonly collector: Figure;
  readonly zhangCup: THREE.Group;
  readonly zhangPhone: THREE.Group;
  readonly collectorLoupe: THREE.Group;
  readonly collectorPot: THREE.Group;
  readonly ironStones: THREE.Mesh[] = [];
  readonly stoneTargets: THREE.Vector3[] = [];
  readonly chair: THREE.Group;
  private dust: VoxelParticles;
  private steam: VoxelParticles;
  private lampLight!: THREE.PointLight;
  private ceilingLight!: THREE.PointLight;
  private cabinetLights: THREE.PointLight[] = [];
  private meteors: THREE.BufferGeometry[] = [];
  private meteorMat: THREE.MeshStandardMaterial;
  private clockHands: THREE.Group[] = [];
  private cabinetDoors: THREE.Mesh[] = [];
  private rng = mulberry32(4242);

  constructor() {
    const g = this.group;
    g.name = "set:collector";

    this.meteors = [1, 2, 3, 4, 5, 6].map((s) => meteorGeometry(s + 10, 3, 1));
    this.meteorMat = meteorMaterial({ roughness: 0.62, metalness: 0.4 });

    this.buildRoom();
    this.buildCabinets();
    this.buildWorkbench();
    this.buildDressing();

    /* ————— characters ————— */
    const zs = zhangSurfaceSkins();
    this.zhang = createFigure({ body: zs.body, clothes: zs.clothes, heightM: 1.86, arm: "classic" });
    this.zhang.root.position.set(-2.7, 0, 2.8);
    this.zhang.root.rotation.y = 2.5;
    g.add(this.zhang.root);

    const cs = collectorSkins();
    this.collector = createFigure({ body: cs.body, clothes: cs.clothes, heightM: 1.72, arm: "classic" });
    this.collector.root.position.set(2.3, 0, -3.14);
    g.add(this.collector.root);

    // hand props
    this.zhangCup = makeHandCup();
    this.zhangCup.position.set(0, 0.45, 0.66);
    this.zhangCup.rotation.x = -0.55;
    this.zhangCup.scale.setScalar(1.9);
    this.zhangCup.visible = false;
    this.zhang.anchors.handR.add(this.zhangCup);

    this.zhangPhone = makeHandPhone();
    this.zhangPhone.position.set(0, -0.5, 0.9);
    this.zhangPhone.rotation.x = -0.5;
    this.zhangPhone.visible = false;
    this.zhang.anchors.handR.add(this.zhangPhone);

    this.collectorLoupe = new THREE.Group();
    const loupeRing = mat(0x2a2622, { roughness: 0.4, metalness: 0.5 });
    const loupeGlass = matEmissive(0x9bd6d8, 1.2, { roughness: 0.2 });
    addBox(this.collectorLoupe, loupeRing, [2.4, 0.7, 0.5], [0, 0, 0.5]);
    addBox(this.collectorLoupe, loupeGlass, [1.9, 0.34, 0.3], [0, 0, 0.55]);
    addBox(this.collectorLoupe, loupeRing, [0.5, 0.5, 1.7], [0, -0.2, -0.5]);
    this.collectorLoupe.position.set(0, -0.7, 1.0);
    this.collectorLoupe.rotation.x = 1.1;
    this.collector.anchors.handR.add(this.collectorLoupe);

    // small clay teapot held during the tea shot
    this.collectorPot = new THREE.Group();
    {
      const clay = mat(0x6d4732, { roughness: 0.62 });
      const clayDark = mat(0x3d271c, { roughness: 0.7 });
      addBox(this.collectorPot, clay, [2.8, 2.1, 2.8], [0, 0, 0]);
      addBox(this.collectorPot, clay, [2.2, 0.6, 2.2], [0, 1.25, 0]);
      addBox(this.collectorPot, clayDark, [0.8, 0.65, 0.8], [0, 1.75, 0]);
      addBox(this.collectorPot, clay, [2.4, 0.6, 0.8], [0, 0.6, 2.0], { rx: 0.3 });
      addBox(this.collectorPot, clay, [0.7, 1.7, 1.2], [-1.9, 0.2, 0]);
      addBox(this.collectorPot, clay, [0.7, 0.6, 1.4], [-2.35, 0.65, 0]);
      this.collectorPot.position.set(0.2, -0.8, 1.15);
      this.collectorPot.rotation.x = 0.15;
      this.collectorPot.visible = false;
      this.collector.anchors.handR.add(this.collectorPot);
    }

    // chair
    this.chair = new THREE.Group();
    const wood = mat(0x3a2618, { roughness: 0.8 });
    const cushion = mat(0x5b2b22, { roughness: 0.9 });
    addBox(this.chair, wood, [0.52, 0.07, 0.52], [0, 0.45, 0], { cast: true });
    addBox(this.chair, cushion, [0.46, 0.07, 0.46], [0, 0.5, 0]);
    addBox(this.chair, wood, [0.52, 0.62, 0.07], [0, 0.82, -0.24], { cast: true });
    addBox(this.chair, wood, [0.44, 0.3, 0.06], [0, 0.9, -0.22]);
    addBox(this.chair, wood, [0.08, 0.45, 0.08], [-0.21, 0.225, -0.2]);
    addBox(this.chair, wood, [0.08, 0.45, 0.08], [0.21, 0.225, -0.2]);
    addBox(this.chair, wood, [0.08, 0.45, 0.08], [-0.21, 0.225, 0.2]);
    addBox(this.chair, wood, [0.08, 0.45, 0.08], [0.21, 0.225, 0.2]);
    this.chair.position.set(2.3, 0, -3.52);
    g.add(this.chair);

    /* ————— air: dust motes & steam ————— */
    this.dust = new VoxelParticles(g, 50, particleMaterial(0xffd8a2, { opacity: 0.42, blending: THREE.AdditiveBlending }));
    for (let i = 0; i < 50; i++) {
      const r = mulberry32(777 + i * 13);
      this.dust.add({
        origin: [1.2 + r() * 2.6, 1.0 + r() * 1.6, -3.0 + r() * 2.2],
        velocity: [(r() - 0.5) * 0.05, 0.012 + r() * 0.025, (r() - 0.5) * 0.05],
        birth: r() * 10,
        life: 9 + r() * 6,
        size: 0.009 + r() * 0.014,
        color: r() < 0.5 ? 0xffd49c : 0xffe7c2,
        loop: true,
        tail: 0.15,
        spin: [r(), r(), r()],
      });
    }
    this.steam = new VoxelParticles(g, 16, particleMaterial(0xe9e2d4, { opacity: 0.2 }));
    for (let i = 0; i < 16; i++) {
      const r = mulberry32(1880 + i * 5);
      this.steam.add({
        origin: [2.12 + (r() - 0.5) * 0.12, 1.18, -2.38 + (r() - 0.5) * 0.12],
        velocity: [0.02 + (r() - 0.5) * 0.04, 0.12 + r() * 0.08, (r() - 0.5) * 0.03],
        birth: r() * 3.5,
        life: 3.2 + r() * 1.6,
        size: 0.028 + r() * 0.035,
        grow: 2.2,
        color: 0xe6e0d4,
        loop: true,
        tail: 0.35,
        spin: [r() * 0.5, r() * 0.5, r() * 0.5],
      });
    }
  }

  private buildRoom(): void {
    const g = this.group;
    const W = 10.4;
    const H = 3.35;
    const backZ = -4.2;
    const frontZ = 4.4;
    const depth = frontZ - backZ;
    const midZ = (frontZ + backZ) / 2;

    // floor
    const floorTex = plankTexture("#553823", "#2a1a11", 12, [5, 4], 6);
    addBox(g, mat(0xffffff, { map: floorTex, roughness: 0.82 }), [W, 0.2, depth], [0, -0.1, midZ], { receive: true });
    // a worn carpet under the workbench
    const rugTex = clothTexture("#5d2d25", "#391711", 4, [2, 2]);
    addBox(g, mat(0xffffff, { map: rugTex, roughness: 0.96 }), [4.6, 0.025, 2.8], [1.4, 0.015, -1.65], { receive: true });

    const plaster = plasterTexture("#6f6554", "#44372b", 5, [4, 1.4]);
    const plasterMat = mat(0xffffff, { map: plaster, roughness: 0.96 });
    // back wall
    addBox(g, plasterMat, [W, H, 0.24], [0, H / 2, backZ - 0.12], { receive: true });
    // left wall
    addBox(g, plasterMat, [0.24, H, depth], [-W / 2 - 0.12, H / 2, midZ], { receive: true });
    // right wall
    addBox(g, plasterMat, [0.24, H, depth], [W / 2 + 0.12, H / 2, midZ], { receive: true });
    // ceiling
    const ceilTex = plankTexture("#3b2a1e", "#1d130d", 14, [5, 4], 5);
    addBox(g, mat(0xffffff, { map: ceilTex, roughness: 0.95 }), [W, 0.2, depth], [0, H + 0.1, midZ], { receive: true });

    // wainscot
    const wainscot = mat(0x3c291b, { roughness: 0.86 });
    addBox(g, wainscot, [W, 0.92, 0.08], [0, 0.46, backZ + 0.04]);
    addBox(g, wainscot, [0.08, 0.92, depth], [-W / 2 + 0.04, 0.46, midZ]);
    addBox(g, wainscot, [0.08, 0.92, depth], [W / 2 - 0.04, 0.46, midZ]);
    addBox(g, mat(0x25170e, { roughness: 0.85 }), [W, 0.08, 0.12], [0, 0.95, backZ + 0.08]);
    addBox(g, mat(0x25170e, { roughness: 0.85 }), [0.12, 0.08, depth], [-W / 2 + 0.08, 0.95, midZ]);
    addBox(g, mat(0x25170e, { roughness: 0.85 }), [0.12, 0.08, depth], [W / 2 - 0.08, 0.95, midZ]);

    // ceiling beams
    const beamMat = mat(0x2c1d13, { roughness: 0.9 });
    for (const z of [-3.4, -1.7, 0.0, 1.7, 3.4]) {
      addBox(g, beamMat, [W, 0.26, 0.22], [0, H - 0.14, z], { cast: true });
    }
    addBox(g, beamMat, [0.24, 0.24, depth], [-1.8, H - 0.2, midZ]);
    addBox(g, beamMat, [0.24, 0.24, depth], [1.8, H - 0.2, midZ]);

    // dark baseboard
    addBox(g, mat(0x261910, { roughness: 0.85 }), [W, 0.14, 0.05], [0, 0.07, backZ + 0.025]);
  }

  private buildCabinets(): void {
    const g = this.group;
    // back wall: two cabinets
    this.buildCabinet(g, -3.62, -4.02 + 0.32, 0, 2.02, 1);
    this.buildCabinet(g, -1.40, -4.02 + 0.32, 0, 2.02, 2);
    // left wall: two cabinets facing +X
    this.buildCabinet(g, -5.02 + 0.32, -2.35, Math.PI / 2, 1.95, 3);
    this.buildCabinet(g, -5.02 + 0.32, -0.12, Math.PI / 2, 1.95, 4);
    // right wall single cabinet
    this.buildCabinet(g, 5.02 - 0.32, -2.7, -Math.PI / 2, 1.9, 5);
  }

  private buildCabinet(parent: THREE.Group, x: number, z: number, rotY: number, width: number, seed: number): void {
    const cab = new THREE.Group();
    cab.position.set(x, 0, z);
    cab.rotation.y = rotY;
    parent.add(cab);
    const rng = mulberry32(seed * 173 + 9);
    const H = 2.68;
    const depth = 0.56;
    const innerW = width - 0.16;
    const wood = mat(0x3a2718, { roughness: 0.74 });
    const woodDark = mat(0x23160e, { roughness: 0.8 });
    const backMat = mat(0x1a130e, { roughness: 0.9 });
    const brass = mat(0xb08a4e, { roughness: 0.35, metalness: 0.7 });
    const glass = mat(0xa9c9d2, { roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.08, depthWrite: false });
    const stripMat = matEmissive(0xffe1b0, 2.0, { roughness: 0.4 });

    // plinth
    addBox(cab, woodDark, [width + 0.08, 0.22, depth + 0.06], [0, 0.11, 0]);
    // hollow carcass: side panels, top, bottom, back (nothing blocks the lit interior)
    addBox(cab, wood, [0.085, H - 0.22, depth], [-width / 2 + 0.043, 0.22 + (H - 0.22) / 2, 0], { cast: true });
    addBox(cab, wood, [0.085, H - 0.22, depth], [width / 2 - 0.043, 0.22 + (H - 0.22) / 2, 0], { cast: true });
    addBox(cab, wood, [width, 0.1, depth], [0, H - 0.08, 0], { cast: true });
    addBox(cab, wood, [width, 0.09, depth], [0, 0.27, 0]);
    addBox(cab, backMat, [innerW, H - 0.5, 0.035], [0, 0.22 + (H - 0.22) / 2, -depth / 2 + 0.085]);
    // front frame stiles
    addBox(cab, wood, [0.085, H - 0.22, 0.08], [-width / 2 + 0.04, 0.22 + (H - 0.22) / 2, depth / 2], { cast: true });
    addBox(cab, wood, [0.085, H - 0.22, 0.08], [width / 2 - 0.04, 0.22 + (H - 0.22) / 2, depth / 2], { cast: true });
    addBox(cab, wood, [width, 0.11, 0.09], [0, H - 0.08, depth / 2], { cast: true });
    addBox(cab, wood, [width, 0.1, 0.09], [0, 0.27, depth / 2]);
    // crown
    addBox(cab, woodDark, [width + 0.16, 0.13, depth + 0.12], [0, H + 0.05, 0.02], { cast: true });
    addBox(cab, wood, [width + 0.06, 0.06, depth + 0.04], [0, H - 0.06, 0.02]);

    const shelfYs = [0.72, 1.3, 1.86, 2.38];
    // warm back-lining gradient plates inside each bay (fake lit velvet)
    for (let s = 0; s < shelfYs.length; s++) {
      const baseY = s === 0 ? 0.33 : shelfYs[s] + 0.02;
      addBox(cab, matBasic(0x8a5a2e, { transparent: true, opacity: 0.11, depthWrite: false, blending: THREE.AdditiveBlending }), [innerW - 0.08, 0.52, 0.02], [0, baseY + 0.25, -depth / 2 + 0.115]);
    }
    for (let s = 0; s < shelfYs.length; s++) {
      const sy = shelfYs[s];
      if (s > 0) addBox(cab, mat(0x5e412b, { roughness: 0.7, transparent: true, opacity: 0.92 }), [innerW, 0.045, depth - 0.18], [0, sy - 0.02, -0.03]);
      // LED strip under the shelf above / top
      const stripY = s === 0 ? 2.58 : shelfYs[s] - 0.06;
      addBox(cab, stripMat, [innerW - 0.2, 0.026, 0.04], [0, stripY, depth / 2 - 0.1]);
      // soft glow plate behind the shelf to suggest pooled light
      addBox(cab, matBasic(0xffd9a2, { transparent: true, opacity: 0.035, depthWrite: false, blending: THREE.AdditiveBlending }), [innerW - 0.3, 0.36, 0.01], [0, sy + 0.2, -depth / 2 + 0.155]);

      const baseY = s === 0 ? 0.34 : sy + 0.02;
      const nStones = 3 + (rng() < 0.35 ? 1 : 0);
      for (let i = 0; i < nStones; i++) {
        const sx = -innerW / 2 + 0.22 + (i + 0.5) * ((innerW - 0.4) / nStones) + (rng() - 0.5) * 0.08;
        const geo = this.meteors[Math.floor(rng() * this.meteors.length)];
        const stone = new THREE.Mesh(geo, this.meteorMat);
        const sc = 0.014 + rng() * 0.019;
        stone.scale.setScalar(sc);
        stone.position.set(sx, baseY + sc * 2.2, 0.03 + (rng() - 0.5) * 0.12);
        stone.rotation.set(rng() * 3, rng() * 3, rng() * 3);
        stone.castShadow = false;
        cab.add(stone);
        // little plinth + brass label
        const plinth = addBox(cab, mat(0x2b1d13, { roughness: 0.6 }), [0.2 + rng() * 0.06, 0.03, 0.2], [sx, baseY + 0.012, 0.03]);
        addBox(cab, mat(0x70552e, { roughness: 0.5 }), [0.16 + rng() * 0.04, 0.024, 0.022], [sx, baseY + 0.016, 0.14]);
        plinth.rotation.y = 0;
      }
    }
    // glass door + brass handle
    const glassPane = addBox(cab, glass, [innerW, H - 0.5, 0.025], [0, 0.22 + (H - 0.22) / 2, depth / 2 - 0.01]);
    this.cabinetDoors.push(glassPane);
    // subtle diagonal reflections
    addBox(cab, matBasic(0xcfebf2, { transparent: true, opacity: 0.04, depthWrite: false, blending: THREE.AdditiveBlending }), [0.1, H - 0.9, 0.015], [-innerW * 0.22, 1.5, depth / 2 + 0.008], { rz: -0.22 });
    addBox(cab, matBasic(0xcfebf2, { transparent: true, opacity: 0.03, depthWrite: false, blending: THREE.AdditiveBlending }), [0.045, H - 0.9, 0.015], [-innerW * 0.16, 1.5, depth / 2 + 0.008], { rz: -0.22 });
    addBox(cab, brass, [0.035, 0.22, 0.05], [width / 2 - 0.1, 1.32, depth / 2 + 0.055]);
    addBox(cab, brass, [0.1, 0.035, 0.03], [width / 2 - 0.11, 1.38, depth / 2 + 0.08]);
    addBox(cab, woodDark, [width - 0.1, 0.055, 0.07], [0, 0.06, depth / 2 + 0.01]);
  }

  private buildWorkbench(): void {
    const g = this.group;
    const bench = new THREE.Group();
    bench.position.set(2.4, 0, -2.45);
    g.add(bench);
    const topMat = mat(0x4a3220, { roughness: 0.76 });
    const bodyMat = mat(0x35251a, { roughness: 0.82 });
    const darkMat = mat(0x21150e, { roughness: 0.86 });
    const brass = mat(0xb18b4d, { roughness: 0.35, metalness: 0.7 });
    // top
    addBox(bench, topMat, [3.3, 0.13, 1.02], [0, 0.9, 0], { cast: true, receive: true });
    addBox(bench, darkMat, [3.4, 0.05, 1.1], [0, 0.82, 0]);
    // cabinet base with drawers
    addBox(bench, bodyMat, [1.3, 0.8, 0.84], [-0.92, 0.4, -0.02], { cast: true });
    addBox(bench, bodyMat, [1.3, 0.8, 0.84], [0.92, 0.4, -0.02], { cast: true });
    addBox(bench, darkMat, [0.26, 0.8, 0.8], [0, 0.4, -0.02]);
    for (const sx of [-0.92, 0.92]) {
      for (let r = 0; r < 3; r++) {
        addBox(bench, mat(0x422d1e, { roughness: 0.78 }), [1.08, 0.2, 0.035], [sx, 0.16 + r * 0.26, 0.425]);
        addBox(bench, brass, [0.26, 0.03, 0.04], [sx, 0.16 + r * 0.26, 0.46]);
      }
    }
    // felt work mat
    const feltTex = clothTexture("#1f3d33", "#0f211b", 6, [2, 2]);
    addBox(bench, mat(0xffffff, { map: feltTex, roughness: 0.98 }), [1.7, 0.012, 0.62], [-0.25, 0.972, 0.06], { receive: true });

    // green banker lamp (right side)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(1.22, 0.965, -0.16);
    bench.add(lampGroup);
    addBox(lampGroup, brass, [0.34, 0.06, 0.26], [0, 0.03, 0], { cast: true });
    addBox(lampGroup, brass, [0.045, 0.58, 0.045], [0, 0.33, -0.02]);
    addBox(lampGroup, brass, [0.16, 0.06, 0.3], [0, 0.59, 0.1]);
    const shadeMat = matEmissive(0x1f6a50, 0.6, { roughness: 0.4, metalness: 0.15 });
    addBox(lampGroup, shadeMat, [0.52, 0.05, 0.36], [-0.16, 0.56, 0.27], { rz: 0.1, rx: -0.12 });
    addBox(lampGroup, shadeMat, [0.52, 0.16, 0.05], [-0.16, 0.49, 0.08], { rx: 0.3 });
    addBox(lampGroup, shadeMat, [0.52, 0.05, 0.3], [-0.16, 0.47, 0.25]);
    addBox(lampGroup, matEmissive(0xffe2a9, 3.0, { roughness: 0.3 }), [0.36, 0.035, 0.2], [-0.16, 0.43, 0.25], { rx: -0.15 });
    this.lampLight = addPointLight(g, 0xffc27d, 34, 9, [3.62 - 0.2, 1.42, -2.6 + 0.28], { castShadow: true, shadowSize: 512, decay: 2, bias: -0.004 });
    this.lampLight.shadow.radius = 2.5;

    // brass microscope (left-center of bench)
    const scope = new THREE.Group();
    scope.position.set(-0.72, 0.97, -0.12);
    scope.rotation.y = 0.32;
    bench.add(scope);
    addBox(scope, mat(0x2c2c2c, { roughness: 0.45, metalness: 0.5 }), [0.34, 0.06, 0.42], [0, 0.03, 0], { cast: true });
    addBox(scope, brass, [0.07, 0.42, 0.07], [0, 0.27, -0.15]);
    addBox(scope, brass, [0.22, 0.05, 0.24], [0, 0.22, 0.04]);
    addBox(scope, mat(0x3a3a3a, { roughness: 0.4, metalness: 0.55 }), [0.22, 0.03, 0.22], [0, 0.3, 0.05]);
    const tube = addBox(scope, brass, [0.1, 0.4, 0.1], [0, 0.56, -0.11], { cast: true });
    tube.rotation.x = 0.12;
    addBox(scope, mat(0x1e1e1e, { roughness: 0.35, metalness: 0.6 }), [0.085, 0.16, 0.085], [0, 0.79, -0.15], { rx: 0.12 });
    addBox(scope, mat(0x1c1c1c, { roughness: 0.3, metalness: 0.6 }), [0.07, 0.12, 0.07], [0, 0.39, -0.06], { rx: 0.12 });
    addBox(scope, mat(0x221d1a, { roughness: 0.5, metalness: 0.4 }), [0.18, 0.035, 0.18], [0, 0.31, 0.09]);
    addBox(scope, mat(0x3a3129, { roughness: 0.8 }), [0.2, 0.008, 0.2], [0, 0.332, 0.09]);
    // tiny Mars stone on a little black display square on the stage
    const mars = new THREE.Mesh(this.meteors[2], meteorMaterial({ roughness: 0.6, metalness: 0.2, emissive: 0x521b0d, emissiveIntensity: 0.45 }));
    mars.scale.setScalar(0.016);
    mars.position.set(0, 0.395, 0.11);
    scope.add(mars);
    this.marsStone = mars;
    // a little brass magnifying glass / tweezers beside it
    addBox(bench, brass, [0.024, 0.022, 0.34], [-0.3, 0.99, 0.1], { ry: 0.5 });
    addBox(bench, brass, [0.16, 0.02, 0.02], [-0.32, 0.99, 0.2], { ry: 0.5 });

    // tea tray, pot and cups (mid-left)
    const tea = new THREE.Group();
    tea.position.set(-1.12, 0.97, 0.24);
    bench.add(tea);
    const clay = mat(0x6d4732, { roughness: 0.62 });
    const clayDark = mat(0x3d271c, { roughness: 0.7 });
    addBox(tea, mat(0x2b1d15, { roughness: 0.8 }), [0.5, 0.035, 0.38], [0, 0.018, 0]);
    addBox(tea, clay, [0.22, 0.16, 0.22], [0.08, 0.12, -0.02], { cast: true });
    addBox(tea, clay, [0.17, 0.045, 0.17], [0.08, 0.22, -0.02]);
    addBox(tea, clayDark, [0.06, 0.055, 0.06], [0.08, 0.25, -0.02]);
    addBox(tea, clay, [0.16, 0.045, 0.06], [0.08, 0.16, 0.135], { rx: 0.2 });
    addBox(tea, clay, [0.055, 0.13, 0.1], [0.2, 0.14, -0.02]);
    addBox(tea, clay, [0.06, 0.04, 0.1], [0.245, 0.1, -0.02]);
    // two small cups
    for (const [cx, cz] of [
      [-0.14, 0.08],
      [0.16, 0.11],
    ] as Array<[number, number]>) {
      addBox(tea, mat(0xcfc6b2, { roughness: 0.5 }), [0.075, 0.025, 0.075], [cx, 0.055, cz]);
      addBox(tea, mat(0xd8cfbb, { roughness: 0.5 }), [0.062, 0.06, 0.062], [cx, 0.095, cz]);
      addBox(tea, mat(0x4a2a16, { roughness: 0.3 }), [0.048, 0.012, 0.048], [cx, 0.131, cz]);
    }

    // wooden tray with a card of tiny reference stones
    addBox(bench, mat(0x352318, { roughness: 0.85 }), [0.56, 0.035, 0.38], [0.16, 0.99, 0.2], { ry: -0.16 });
    for (let i = 0; i < 5; i++) {
      const r = mulberry32(31 + i);
      const m = new THREE.Mesh(this.meteors[i % this.meteors.length], this.meteorMat);
      m.scale.setScalar(0.011 + r() * 0.008);
      m.position.set(0.0 + (i % 3) * 0.16, 1.025, 0.12 + Math.floor(i / 3) * 0.15);
      m.rotation.set(r() * 3, r() * 3, r() * 3);
      bench.add(m);
    }

    // three iron meteorites he will set down (positions are local to bench → world)
    const localPos: Array<[number, number, number]> = [
      [-0.78, 1.035, 0.26],
      [-0.36, 1.055, 0.18],
      [0.06, 1.04, 0.28],
    ];
    for (let i = 0; i < 3; i++) {
      const geo = meteorGeometry(51 + i, 4, 1);
      const st = new THREE.Mesh(geo, meteorMaterial({ roughness: 0.5, metalness: 0.55 }));
      st.scale.setScalar(i === 1 ? 0.027 : 0.024);
      st.position.set(localPos[i][0], localPos[i][1] + 0.025, localPos[i][2]);
      st.rotation.set(0.4 + i * 0.7, 0.3 + i * 1.2, 0.2);
      st.visible = false;
      st.castShadow = true;
      bench.add(st);
      this.ironStones.push(st);
      const wp = new THREE.Vector3(localPos[i][0], localPos[i][1], localPos[i][2]).add(new THREE.Vector3(2.4, 0, -2.45));
      this.stoneTargets.push(wp);
    }

    // the small bag/cloth pouch that will receive them
    addBox(bench, mat(0x6b5a44, { roughness: 0.95 }), [0.34, 0.04, 0.24], [-0.1, 0.975, 0.36], { ry: 0.25 }).visible = false; // reserved

    // brass balance / weights at far left edge of bench
    const bal = new THREE.Group();
    bal.position.set(-1.44, 0.97, -0.2);
    bench.add(bal);
    addBox(bal, brass, [0.2, 0.04, 0.2], [0, 0.02, 0]);
    addBox(bal, brass, [0.035, 0.42, 0.035], [0, 0.23, 0]);
    addBox(bal, brass, [0.56, 0.03, 0.035], [0, 0.43, 0]);
    for (const sx of [-0.26, 0.26]) {
      addBox(bal, brass, [0.1, 0.02, 0.1], [sx, 0.26, 0]);
      addBox(bal, mat(0x2a2118, { roughness: 0.8 }), [0.09, 0.08, 0.04], [sx, 0.3, 0]);
    }
  }

  private marsStone!: THREE.Mesh;

  private buildDressing(): void {
    const g = this.group;

    // old wall clock on back wall, right
    const clock = new THREE.Group();
    clock.position.set(4.05, 2.55, -4.05);
    g.add(clock);
    const wood = mat(0x382518, { roughness: 0.75 });
    addBox(clock, wood, [0.62, 0.9, 0.12], [0, 0.2, 0]);
    addBox(clock, wood, [0.74, 0.12, 0.16], [0, 0.68, 0]);
    addBox(clock, mat(0xd6c8a9, { roughness: 0.7 }), [0.44, 0.44, 0.04], [0, 0.38, 0.055]);
    const handMat = mat(0x1e1712, { roughness: 0.6 });
    const h1 = new THREE.Group();
    h1.position.set(0, 0.38, 0.09);
    addBox(h1, handMat, [0.03, 0.18, 0.02], [0, 0.08, 0]);
    clock.add(h1);
    const h2 = new THREE.Group();
    h2.position.set(0, 0.38, 0.1);
    addBox(h2, handMat, [0.022, 0.26, 0.02], [0, 0.12, 0]);
    clock.add(h2);
    this.clockHands.push(h1, h2);
    // pendulum window
    addBox(clock, mat(0x1b130e, { roughness: 0.5 }), [0.36, 0.32, 0.04], [0, -0.12, 0.055]);
    addBox(clock, mat(0xb08a4e, { roughness: 0.35, metalness: 0.7 }), [0.035, 0.24, 0.025], [0, -0.12, 0.08]);
    addBox(clock, mat(0xc39a4e, { roughness: 0.3, metalness: 0.75 }), [0.13, 0.13, 0.025], [0, -0.24, 0.085]);

    // wall shelf above safe with labelled boxes, books and a framed map
    addBox(g, mat(0x3a2719, { roughness: 0.8 }), [1.55, 0.07, 0.3], [3.05, 2.98, -4.03]);
    const rng = mulberry32(909);
    for (let i = 0; i < 7; i++) {
      const bw = 0.09 + rng() * 0.08;
      addBox(g, mat([0x4f2d24, 0x2e3f4c, 0x3f4a2c, 0x5a4730, 0x35424c][i % 5], { roughness: 0.85 }), [bw, 0.26 + rng() * 0.06, 0.2], [2.45 + i * 0.17, 3.15, -4.04]);
    }
    // framed parchment map on back wall (left of clock)
    const mapTex = makeCanvasTexture(256, 160, (ctx, w, h) => {
      ctx.fillStyle = "#c9b995";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#a8926a";
      for (let i = 0; i < 18; i++) ctx.fillRect(10 + (i * 37) % 220, 12 + (i * 53) % 130, 30, 15);
      ctx.strokeStyle = "#5f4c33";
      ctx.lineWidth = 3;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.beginPath();
      ctx.arc(128, 80, 42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(40, 110);
      ctx.bezierCurveTo(90, 40, 160, 130, 220, 50);
      ctx.stroke();
      ctx.fillStyle = "#47392a";
      ctx.font = `20px ${FONT_MONO}`;
      ctx.fillText("N 62°", 178, 34);
      ctx.font = `18px ${FONT_SERIF}`;
      ctx.fillText("南极考察", 28, 36);
    });
    addBox(g, mat(0x302015, { roughness: 0.75 }), [1.62, 1.04, 0.08], [1.5, 2.3, -4.06]);
    const map = new THREE.Mesh(
      new THREE.PlaneGeometry(1.46, 0.88),
      new THREE.MeshStandardMaterial({ map: mapTex, roughness: 0.86 }),
    );
    map.position.set(1.5, 2.3, -4.01);
    g.add(map);

    // safe in the back-right corner
    const safe = new THREE.Group();
    safe.position.set(4.5, 0, -3.72);
    safe.rotation.y = -0.12;
    g.add(safe);
    const steel = mat(0x2d343a, { roughness: 0.45, metalness: 0.55 });
    const steelDark = mat(0x1d2226, { roughness: 0.5, metalness: 0.5 });
    addBox(safe, steelDark, [0.96, 1.45, 0.72], [0, 0.94, 0], { cast: true });
    addBox(safe, steel, [0.86, 1.3, 0.08], [0, 0.95, 0.38]);
    addBox(safe, mat(0xb18b4d, { roughness: 0.3, metalness: 0.75 }), [0.16, 0.16, 0.06], [0.16, 1.1, 0.44]);
    addBox(safe, mat(0x111417, { roughness: 0.5 }), [0.1, 0.1, 0.04], [0.16, 1.1, 0.47]);
    addBox(safe, mat(0xb18b4d, { roughness: 0.3, metalness: 0.75 }), [0.06, 0.34, 0.06], [-0.2, 0.95, 0.45]);
    addBox(safe, mat(0xb18b4d, { roughness: 0.3, metalness: 0.75 }), [0.26, 0.05, 0.05], [-0.14, 1.08, 0.46]);
    addBox(safe, mat(0xb18b4d, { roughness: 0.3, metalness: 0.75 }), [0.26, 0.05, 0.05], [-0.14, 0.82, 0.46]);
    addBox(safe, steelDark, [1.06, 0.1, 0.8], [0, 0.17, 0]);
    addBox(safe, mat(0x22272c, { roughness: 0.8 }), [0.9, 0.14, 0.66], [0, 1.74, 0]);

    // antique globe on a stand, front-left corner
    const globeX = -4.32;
    const globeZ = 2.35;
    addBox(g, mat(0x3d2a1b, { roughness: 0.8 }), [0.46, 0.06, 0.46], [globeX, 0.84, globeZ], { cast: true });
    addBox(g, mat(0x3d2a1b, { roughness: 0.8 }), [0.1, 0.8, 0.1], [globeX, 0.42, globeZ]);
    addBox(g, mat(0x3d2a1b, { roughness: 0.8 }), [0.44, 0.06, 0.44], [globeX, 0.04, globeZ]);
    const globeGeo = voxelSphere(7, (x, y, z) => {
      const n = noise2(x * 0.42 + y * 0.2, z * 0.42, 5);
      return n > 0.56 ? 0x6c7a4d : n > 0.5 ? 0x3f7a5a : 0x285d86;
    }, { voxel: 0.026 });
    const globe = new THREE.Mesh(globeGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.1 }));
    globe.position.set(globeX, 1.08, globeZ);
    globe.rotation.z = 0.35;
    globe.castShadow = true;
    g.add(globe);
    const arcMat = mat(0xb08a4e, { roughness: 0.35, metalness: 0.7 });
    addBox(g, arcMat, [0.04, 0.47, 0.04], [globeX - 0.16, 1.08, globeZ + 0.13], { rx: 0.2, rz: 0.15 });
    addBox(g, arcMat, [0.04, 0.47, 0.04], [globeX - 0.1, 1.08, globeZ - 0.19], { rx: -0.3, rz: 0.1 });

    // left wall coat rack / umbrella & a small side table near front
    addBox(g, mat(0x3a2618, { roughness: 0.8 }), [1.3, 0.08, 0.56], [-4.42, 0.86, 0.85], { cast: true });
    addBox(g, mat(0x2b1c12, { roughness: 0.85 }), [0.1, 0.84, 0.1], [-4.85, 0.43, 0.7]);
    addBox(g, mat(0x2b1c12, { roughness: 0.85 }), [0.1, 0.84, 0.1], [-4.85, 0.43, 1.05]);
    addBox(g, mat(0x4a3524, { roughness: 0.8 }), [0.46, 0.07, 0.42], [-4.48, 0.94, 0.85], { cast: true });
    addBox(g, mat(0x3e2a1c, { roughness: 0.8 }), [0.24, 0.08, 0.2], [-4.48, 1.0, 0.85]);
    // old radio on left cabinet
    addBox(g, mat(0x413022, { roughness: 0.65 }), [0.42, 0.3, 0.24], [-4.5, 1.08, 0.86], { ry: 0.2 });
    addBox(g, mat(0x1d1915, { roughness: 0.4 }), [0.32, 0.16, 0.04], [-4.39, 1.08, 0.95], { ry: 0.2 });

    // ceiling pendant over the middle of the room
    addBox(g, mat(0x1d1611, { roughness: 0.7 }), [0.03, 0.72, 0.03], [0.3, 2.98, -0.8]);
    addBox(g, matEmissive(0xffd9a2, 2.4, { roughness: 0.4 }), [0.42, 0.14, 0.42], [0.3, 2.56, -0.8]);
    addBox(g, mat(0x3a2a1a, { roughness: 0.7 }), [0.56, 0.07, 0.56], [0.3, 2.67, -0.8]);
    this.ceilingLight = addPointLight(g, 0xffc492, 52, 12, [0.25, 2.35, -0.6], { decay: 2 });
    addPointLight(g, 0xffd8b6, 30, 10, [0.1, 2.55, 2.3], { decay: 2 });
    addDirLight(g, 0x8fa8d2, 1.15, [-5, 4.5, 8], [0, 1.4, -2]);
    // dedicated case lighting so the collection reads as a lit geology museum
    addPointLight(g, 0xffe0b6, 10, 4.6, [-2.5, 1.6, -3.1], { decay: 2 });
    addPointLight(g, 0xffe0b6, 9, 4.4, [-3.95, 1.65, -1.25], { decay: 2 });
    addPointLight(g, 0xffe0b6, 9, 4.4, [-3.95, 1.65, 0.95], { decay: 2 });
    addPointLight(g, 0xffe0b6, 8, 4.2, [4.08, 1.55, -2.5], { decay: 2 });
  }

  setIronStones(count: number): void {
    for (let i = 0; i < this.ironStones.length; i++) {
      this.ironStones[i].visible = i < count;
    }
  }

  get marsStoneMesh(): THREE.Mesh {
    return this.marsStone;
  }

  update(time: number): void {
    this.dust.update(time);
    this.steam.update(time);
    // lamp breathing + clock hands + gentle dust-driven flicker
    this.lampLight.intensity = 34 + Math.sin(time * 3.1) * 0.7 + Math.sin(time * 7.7) * 0.35;
    this.ceilingLight.intensity = 52 + Math.sin(time * 1.7) * 2.2;
    if (this.clockHands.length === 2) {
      this.clockHands[0].rotation.z = -time * 0.02;
      this.clockHands[1].rotation.z = -time * 0.24;
    }
  }
}

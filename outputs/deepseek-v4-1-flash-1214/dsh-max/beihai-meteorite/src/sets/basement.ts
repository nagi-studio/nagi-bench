import * as THREE from "three";
import { createFigure, type Figure } from "@agentbench/voxel-kit";
import {
  addBox,
  addDirLight,
  addPointLight,
  mat,
  matBasic,
  matEmissive,
  makeCanvasTexture,
  FONT_SERIF,
  FONT_MONO,
  mulberry32,
  VoxelParticles,
  particleMaterial,
  seg,
  clamp01,
  easeInOut,
} from "../lib/util";
import { brickTexture, tileTexture, plankTexture, beefTexture, clothTexture } from "../lib/textures";
import { zhangWorkSkins } from "../lib/skins";
import { createPistolRig, makeHandPliers, type PistolRig } from "../lib/props";
import { rodGeometry } from "../lib/voxel";

interface RoundEntry {
  group: THREE.Group;
  head: THREE.Object3D;
  meteor: THREE.Mesh;
  convertAt: number;
  index: number;
}

/** 隐蔽的地下室：一只裸灯泡、三十六发无壳弹、五发试射。 */
export class BasementSet {
  readonly group = new THREE.Group();
  readonly zhang: Figure;
  readonly pistol: PistolRig;
  readonly rounds: RoundEntry[] = [];
  readonly clothL: THREE.Group;
  readonly clothR: THREE.Group;
  readonly beefGroup = new THREE.Group();
  readonly embeddedRods: THREE.Mesh[] = [];
  readonly fragmentsGroup = new THREE.Group();
  readonly knifeAnim = new THREE.Group();
  readonly spareMag = new THREE.Group();
  private holeMeshes: THREE.Mesh[] = [];
  private tray: THREE.Group;
  private lampLight: THREE.PointLight;
  readonly flashLight!: THREE.PointLight;
  private lampGroup = new THREE.Group();
  private stairLight: THREE.PointLight;
  private stairGlow: THREE.Mesh;
  private dust: VoxelParticles;
  private smoke: VoxelParticles;
  private bulbMat: THREE.MeshBasicMaterial;
  private beefMat: THREE.MeshStandardMaterial;
  private clothOpen = 0;
  private bulletHolePositions: Array<[number, number, number]> = [];

  constructor() {
    const g = this.group;
    g.name = "set:basement";

    /* ————— room ————— */
    const floorTex = tileTexture("#34322f", "#171615", 27, [4, 4], 4, 64);
    addBox(g, mat(0xffffff, { map: floorTex, roughness: 0.86 }), [5.2, 0.22, 4.8], [0, -0.11, 0.15], { receive: true });
    const brick = brickTexture("#59483d", "#2a211b", 39, [4, 2], 6, 2);
    const brickMat = mat(0xffffff, { map: brick, roughness: 0.95 });
    addBox(g, brickMat, [5.2, 2.7, 0.25], [0, 1.35, -2.28], { receive: true });
    addBox(g, brickMat, [0.25, 2.7, 4.8], [-2.6, 1.35, 0.15], { receive: true });
    addBox(g, brickMat, [0.25, 2.7, 4.8], [2.6, 1.35, 0.15], { receive: true });
    // damp stains / old plaster patches
    const stain = mat(0x2b221c, { roughness: 0.98 });
    addBox(g, stain, [1.05, 0.6, 0.02], [1.9, 1.72, -2.145]);
    addBox(g, stain, [0.6, 0.9, 0.02], [-2.25, 1.05, -2.145]);
    // ceiling
    const ceilTex = plankTexture("#2f2924", "#16120f", 13, [4, 4], 6);
    addBox(g, mat(0xffffff, { map: ceilTex, roughness: 0.95 }), [5.2, 0.22, 4.8], [0, 2.62, 0.15], { receive: true });
    const joist = mat(0x201811, { roughness: 0.9 });
    for (const z of [-1.75, -0.55, 0.65, 1.85]) addBox(g, joist, [5.2, 0.2, 0.17], [0, 2.46, z]);
    addBox(g, joist, [0.18, 0.2, 4.8], [0.95, 2.42, 0.15]);
    // pipes
    const pipe = mat(0x4a4038, { roughness: 0.5, metalness: 0.4 });
    addBox(g, pipe, [5.1, 0.1, 0.1], [0, 2.3, -2.06]);
    addBox(g, pipe, [5.1, 0.07, 0.07], [0, 2.22, -1.96]);
    addBox(g, pipe, [0.09, 1.9, 0.09], [2.3, 1.35, -2.06]);
    addBox(g, pipe, [0.09, 0.09, 2.6], [2.3, 2.28, -0.8]);
    for (const x of [-1.9, -0.3, 1.25]) addBox(g, mat(0x3b3936, { roughness: 0.55, metalness: 0.45 }), [0.16, 0.24, 0.16], [x, 2.3, -2.06]);

    /* ————— right-back corner kept clear for the cloth bundle ————— */
    // old rusted radiator panel low against the right wall
    addBox(g, mat(0x4a3f39, { roughness: 0.75, metalness: 0.25 }), [0.34, 0.72, 1.3], [-0.0 + 2.42, 0.55, -0.9], { cast: true });
    for (let i = 0; i < 6; i++) addBox(g, mat(0x2a2421, { roughness: 0.8 }), [0.05, 0.05, 1.1], [2.24, 0.28 + i * 0.11, -0.9]);
    addBox(g, pipe, [0.11, 1.5, 0.11], [2.42, 1.75, -1.55]);
    addBox(g, pipe, [0.09, 0.09, 1.7], [2.42, 2.42, -1.9]);

    /* ————— left wall: fuse box, stair door, crates ————— */
    addBox(g, mat(0x3d4a4f, { roughness: 0.55, metalness: 0.35 }), [0.18, 0.65, 0.5], [-2.42, 1.75, 0.6], { cast: true });
    addBox(g, mat(0x222c30, { roughness: 0.6 }), [0.06, 0.52, 0.38], [-2.31, 1.75, 0.6]);
    addBox(g, matEmissive(0xffb24a, 1.6), [0.04, 0.08, 0.08], [-2.27, 1.88, 0.72]);
    addBox(g, matEmissive(0x7ee0c8, 1.2), [0.04, 0.08, 0.08], [-2.27, 1.88, 0.6]);
    // stair doorway (dark opening with warm line at top)
    addBox(g, mat(0x050607, { roughness: 0.95 }), [0.13, 1.88, 0.92], [-2.47, 0.95, -0.75]);
    const frame = mat(0x382a20, { roughness: 0.8 });
    addBox(g, frame, [0.2, 2.02, 0.12], [-2.42, 1.0, -1.25], { cast: true });
    addBox(g, frame, [0.2, 2.02, 0.12], [-2.42, 1.0, -0.25], { cast: true });
    addBox(g, frame, [0.2, 0.14, 1.08], [-2.42, 1.99, -0.75]);
    this.stairGlow = addBox(g, matBasic(0xffc17a, { transparent: true, opacity: 0.85 }), [0.05, 1.7, 0.02], [-2.4, 0.94, -1.23]);
    this.stairLight = addPointLight(g, 0xffa45a, 4.5, 3.6, [-1.95, 1.55, -0.85], { decay: 2 });
    // steps inside the doorway
    for (let i = 0; i < 3; i++) addBox(g, mat(0x343536, { roughness: 0.9 }), [0.42, 0.18, 0.86 - i * 0.12], [-2.28 + i * 0.02, 0.1 + i * 0.18, -0.75]);
    // crates
    addBox(g, mat(0x4b3a2a, { roughness: 0.85 }), [0.66, 0.62, 0.7], [-2.05, 0.31, 0.72], { cast: true });
    addBox(g, mat(0x3f3124, { roughness: 0.85 }), [0.55, 0.46, 0.55], [-2.02, 0.85, 0.7], { cast: true });
    addBox(g, mat(0x4b3a2a, { roughness: 0.85 }), [0.58, 0.52, 0.62], [-2.08, 0.26, 1.45], { cast: true });

    /* ————— workbench along the back wall, left side ————— */
    const benchX = -0.92;
    const benchZ = -1.62;
    addBox(g, mat(0x372a20, { roughness: 0.82 }), [2.95, 0.12, 1.06], [benchX, 0.92, benchZ], { cast: true, receive: true });
    addBox(g, mat(0x1d252a, { roughness: 0.6, metalness: 0.3 }), [2.8, 0.05, 0.96], [benchX, 0.835, benchZ]);
    for (const x of [-2.22, 0.3]) {
      for (const z of [-2.02, -1.2]) addBox(g, mat(0x2a2019, { roughness: 0.85 }), [0.12, 0.82, 0.12], [x, 0.42, z]);
    }
    addBox(g, mat(0x30261e, { roughness: 0.85 }), [1.0, 0.34, 0.84], [-1.72, 0.66, -1.64]);
    for (let i = 0; i < 2; i++) {
      addBox(g, mat(0x3c2e23, { roughness: 0.8 }), [0.9, 0.13, 0.03], [-1.72, 0.6 + i * 0.19, -1.21]);
      addBox(g, mat(0xb18b4d, { roughness: 0.4, metalness: 0.6 }), [0.18, 0.025, 0.035], [-1.72, 0.6 + i * 0.19, -1.19]);
    }
    // worn rug under bench
    addBox(g, mat(0xffffff, { map: clothTexture("#36332c", "#1d1b17", 5, [2, 2]), roughness: 0.98 }), [2.2, 0.02, 1.45], [-0.6, 0.012, -1.25], { receive: true });

    /* ————— props on the bench ————— */
    const ironMat = mat(0x42403c, { roughness: 0.65, metalness: 0.35 });
    // three left-over meteorite chunks
    const chunkPos: Array<[number, number, number, number]> = [
      [-2.08, 0.99, -1.76, 0.1],
      [-1.92, 0.98, -1.6, 0.07],
      [-2.16, 0.985, -1.55, 0.06],
    ];
    for (const [x, y, z, s] of chunkPos) {
      const c = new THREE.Mesh(rodGeometry(5, 4, Math.floor(x * 100)), mat(0xffffff, { roughness: 0.8 }));
      void c;
      addBox(g, ironMat, [s * 1.7, s, s * 1.3], [x, y, z], { ry: x, rx: z });
      addBox(g, mat(0x2f2c29, { roughness: 0.7, metalness: 0.3 }), [s, s * 0.8, s], [x + 0.05, y + 0.035, z + 0.04], { ry: z * 2 });
    }
    // loose tiny tools and a glue tube
    addBox(g, mat(0x9aa7b2, { roughness: 0.4, metalness: 0.55 }), [0.03, 0.03, 0.3], [-0.24, 0.96, -1.76], { ry: 0.4 });
    addBox(g, mat(0x8d3d30, { roughness: 0.75 }), [0.04, 0.04, 0.14], [-0.18, 0.96, -1.6], { ry: 0.4 });
    addBox(g, mat(0xd9d3c3, { roughness: 0.55 }), [0.06, 0.06, 0.22], [-0.42, 0.975, -1.82], { ry: -0.3 });
    addBox(g, mat(0x3d6e8f, { roughness: 0.55 }), [0.065, 0.02, 0.12], [-0.4, 1.01, -1.8], { ry: -0.3 });
    // small pile of original bullet heads
    for (let i = 0; i < 7; i++) {
      const r = mulberry32(70 + i);
      addBox(g, mat(0xb07c4d, { roughness: 0.4, metalness: 0.55 }), [0.055, 0.055, 0.075], [-0.32 + r() * 0.22, 0.955 + r() * 0.04, -1.82 + r() * 0.16], { ry: r() * 3 });
    }
    // empty tray outline & cleaning rag
    addBox(g, mat(0x2b2b2c, { roughness: 0.7 }), [0.52, 0.03, 0.36], [-0.9, 0.955, -1.93]);
    addBox(g, mat(0x6b2b22, { roughness: 0.95 }), [0.26, 0.03, 0.2], [-0.56, 0.966, -1.92], { ry: 0.2 });
    // two spare magazines & a small box of tools
    addBox(g, mat(0x272d34, { roughness: 0.45, metalness: 0.55 }), [0.055, 0.04, 0.2], [-0.58, 0.97, -1.5], { ry: 0.25 });
    addBox(g, mat(0x272d34, { roughness: 0.45, metalness: 0.55 }), [0.055, 0.04, 0.2], [-0.49, 0.97, -1.44], { ry: 0.4 });
    // a dusty little radio on the shelf above
    addBox(g, mat(0x353b3e, { roughness: 0.65 }), [0.5, 0.3, 0.26], [-1.55, 1.46, -2.1], { cast: true });
    addBox(g, mat(0x191c1e, { roughness: 0.5 }), [0.34, 0.16, 0.03], [-1.62, 1.48, -1.96]);
    addBox(g, mat(0x707a80, { roughness: 0.4, metalness: 0.5 }), [0.09, 0.09, 0.05], [-1.36, 1.44, -1.95]);

    /* ————— tray with 36 caseless rounds ————— */
    this.tray = new THREE.Group();
    this.tray.position.set(-0.9, 0.935, -1.58);
    g.add(this.tray);
    addBox(this.tray, mat(0x1b1e21, { roughness: 0.6, metalness: 0.25 }), [0.98, 0.035, 0.7], [0, 0.017, 0]);
    addBox(this.tray, mat(0x3a3029, { roughness: 0.92 }), [0.9, 0.012, 0.62], [0, 0.045, 0]);
    const propellant = mat(0x6b614c, { roughness: 0.6, metalness: 0.15 });
    const copper = mat(0xb17c4d, { roughness: 0.36, metalness: 0.62 });
    const meteorTipMat = mat(0x3f3832, { roughness: 0.6, metalness: 0.4 });
    const tipGeo = rodGeometry(5, 3, 77);
    for (let i = 0; i < 36; i++) {
      const row = Math.floor(i / 6);
      const col = i % 6;
      const round = new THREE.Group();
      round.position.set(-0.36 + col * 0.145, 0.072, -0.255 + row * 0.102);
      round.rotation.y = (mulberry32(300 + i)() - 0.5) * 0.12;
      this.tray.add(round);
      // caseless propellant block
      addBox(round, propellant, [0.075, 0.07, 0.105], [0, 0, -0.02]);
      addBox(round, mat(0x4a4235, { roughness: 0.7 }), [0.076, 0.072, 0.02], [0, 0, 0.032]);
      // original bullet head
      const head = new THREE.Group();
      addBox(head, copper, [0.058, 0.058, 0.07], [0, 0, 0.075]);
      addBox(head, mat(0xd29a60, { roughness: 0.3, metalness: 0.6 }), [0.042, 0.042, 0.03], [0, 0, 0.118]);
      round.add(head);
      // meteorite tip (appears after conversion)
      const meteor = new THREE.Mesh(tipGeo, meteorTipMat);
      meteor.scale.set(0.021, 0.021, 0.021);
      meteor.rotation.y = Math.PI / 2;
      meteor.position.set(0, 0, 0.09);
      meteor.visible = false;
      round.add(meteor);
      const convertAt = 181.15 + Math.pow(i / 35, 0.92) * 16.55;
      this.rounds.push({ group: round, head, meteor, convertAt, index: i });
    }
    // empty spots for 4 rounds once loaded
    // spare magazine we can show on the table
    this.spareMag.position.set(-0.45, 0.985, -1.2);
    this.spareMag.rotation.y = 0.3;
    g.add(this.spareMag);
    addBox(this.spareMag, mat(0x272d34, { roughness: 0.45, metalness: 0.55 }), [0.055, 0.04, 0.2], [0, 0, 0]);
    addBox(this.spareMag, mat(0xbf9258, { roughness: 0.4, metalness: 0.55 }), [0.045, 0.045, 0.035], [0, 0.01, 0.085]);

    /* ————— cloth bundle with raw beef, standing on a crate to the right ————— */
    const standX = 1.25;
    const standZ = -1.78;
    addBox(g, mat(0x3a2c21, { roughness: 0.85 }), [0.78, 0.86, 0.62], [standX, 0.43, standZ], { cast: true });
    addBox(g, mat(0x2c343a, { roughness: 0.65, metalness: 0.2 }), [0.84, 0.06, 0.68], [standX, 0.89, standZ]);
    const bundleCenterY = 1.16;
    // backing cloth / padding behind the beef
    addBox(g, mat(0x3d4446, { roughness: 0.96 }), [0.5, 0.5, 0.09], [standX, bundleCenterY, standZ - 0.06]);
    // beef block
    const beefTex = beefTexture(5);
    this.beefMat = new THREE.MeshStandardMaterial({ map: beefTex, roughness: 0.52, metalness: 0.02 });
    const beef = addBox(this.beefGroup, this.beefMat, [0.4, 0.37, 0.2], [0, 0, 0], { cast: true });
    beef.position.set(0, 0, 0);
    // fat cap
    addBox(this.beefGroup, mat(0xe3c7b6, { roughness: 0.6 }), [0.41, 0.055, 0.21], [0, 0.165, 0]);
    addBox(this.beefGroup, mat(0xd8b8a6, { roughness: 0.62 }), [0.05, 0.28, 0.19], [0.185, -0.02, 0]);
    addBox(this.beefGroup, mat(0xc99583, { roughness: 0.65 }), [0.24, 0.035, 0.02], [-0.03, -0.06, 0.102], { rz: 0.3 });
    addBox(this.beefGroup, mat(0xc99583, { roughness: 0.65 }), [0.18, 0.03, 0.02], [0.04, 0.06, 0.102], { rz: -0.2 });
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + 0.4;
      const rod = new THREE.Mesh(rodGeometry(5, 3, 50 + i), meteorTipMat);
      rod.scale.set(0.028, 0.028, 0.028);
      // rods are embedded horizontally (pointing into the beef: along -Z)
      rod.rotation.x = -Math.PI / 2;
      rod.position.set(-0.115 + (i % 2) * 0.2 + Math.cos(ang) * 0.03, -0.09 + Math.floor(i / 2) * 0.17 + Math.sin(ang) * 0.02, 0.08);
      this.embeddedRods.push(rod);
      this.beefGroup.add(rod);
    }
    this.fragmentsGroup.position.set(standX, 0.9, standZ + 0.28);
    g.add(this.fragmentsGroup);
    // four little shattered piles of rock + dust on the opened cloth
    for (let p = 0; p < 4; p++) {
      const px = -0.24 + (p % 2) * 0.19;
      const pz = -0.08 + Math.floor(p / 2) * 0.17;
      addBox(this.fragmentsGroup, mat(0x5a4c42, { roughness: 0.95 }), [0.12, 0.012, 0.11], [px, 0.006, pz]);
      const r = mulberry32(200 + p);
      for (let k = 0; k < 15; k++) {
        const sz = 0.014 + r() * 0.03;
        addBox(
          this.fragmentsGroup,
          mat(r() < 0.25 ? 0x8d8378 : r() < 0.6 ? 0x3a322c : 0x51443a, { roughness: 0.85 }),
          [sz * (0.8 + r()), sz * (0.6 + r() * 0.6), sz * (0.7 + r() * 0.7)],
          [px + (r() - 0.5) * 0.12, 0.02 + r() * 0.035, pz + (r() - 0.5) * 0.11],
          { ry: r() * 3, rx: r() * 1.5, rz: r() * 1.5 },
        );
      }
    }
    this.fragmentsGroup.visible = false;
    g.add(this.beefGroup);
    this.beefGroup.position.set(standX, bundleCenterY, standZ + 0.01);

    // cloth wrap (two front flaps, revealing the beef when opened)
    const wrapTex = clothTexture("#465055", "#262d31", 15, [2, 2]);
    const wrapMat = mat(0xffffff, { map: wrapTex, roughness: 0.97 });
    const trimMat = mat(0x232a2e, { roughness: 0.9 });
    const flapL = new THREE.Group();
    const flapR = new THREE.Group();
    flapL.position.set(standX - 0.1075, bundleCenterY, standZ + 0.115);
    flapR.position.set(standX + 0.1075, bundleCenterY, standZ + 0.115);
    g.add(flapL, flapR);
    this.clothL = flapL;
    this.clothR = flapR;
    addBox(flapL, wrapMat, [0.215, 0.45, 0.055], [0, 0, 0], { cast: true });
    addBox(flapR, wrapMat, [0.215, 0.45, 0.055], [0, 0, 0], { cast: true });
    // layered padding & plastic tubes peeking out of the hems
    addBox(flapL, trimMat, [0.2, 0.055, 0.062], [-0.005, 0.19, 0]);
    addBox(flapR, trimMat, [0.2, 0.055, 0.062], [0.005, 0.19, 0]);
    addBox(flapL, trimMat, [0.04, 0.45, 0.064], [-0.09, 0, 0]);
    addBox(flapR, trimMat, [0.04, 0.45, 0.064], [0.09, 0, 0]);
    addBox(flapL, mat(0x7d8b93, { roughness: 0.7 }), [0.035, 0.36, 0.065], [0.02, -0.02, 0.0]);
    addBox(flapR, mat(0x7d8b93, { roughness: 0.7 }), [0.035, 0.36, 0.065], [-0.02, -0.02, 0.0]);
    // mesh window hint on the fabric
    addBox(flapL, mat(0x6f7b80, { roughness: 0.9 }), [0.15, 0.09, 0.062], [-0.005, -0.13, 0]);
    addBox(flapR, mat(0x6f7b80, { roughness: 0.9 }), [0.15, 0.09, 0.062], [0.005, -0.13, 0]);
    // bullet holes (five) on the closed cloth front
    const holeMat = mat(0x080808, { roughness: 0.95 });
    const holes: Array<[number, number]> = [
      [-0.13, -0.1],
      [-0.05, 0.12],
      [0.13, -0.04],
      [0.07, -0.13],
      [0.155, 0.105],
    ];
    holes.forEach(([hx, hy], i) => {
      const hole = addBox(g, holeMat, [0.052, 0.052, 0.012], [standX + hx, bundleCenterY + hy, standZ + 0.15]);
      hole.rotation.z = i * 0.7;
      hole.visible = false;
      this.holeMeshes.push(hole);
      // ragged cloth lip around the hole
      const lip = addBox(g, mat(0x6d6a63, { roughness: 0.95 }), [0.08, 0.08, 0.008], [standX + hx, bundleCenterY + hy, standZ + 0.144]);
      lip.rotation.z = 0.3 + i * 0.5;
      lip.visible = false;
      this.holeMeshes.push(lip);
    });

    // knife for the extraction, animated by shots
    g.add(this.knifeAnim);
    addBox(this.knifeAnim, mat(0x8e9aa4, { roughness: 0.32, metalness: 0.7 }), [0.03, 0.24, 0.012], [0, 0.12, 0], {});
    addBox(this.knifeAnim, mat(0x4a2f22, { roughness: 0.8 }), [0.04, 0.12, 0.03], [0, -0.05, 0]);
    addBox(this.knifeAnim, mat(0xba9258, { roughness: 0.4, metalness: 0.6 }), [0.09, 0.02, 0.03], [0, 0.01, 0]);
    this.knifeAnim.visible = false;
    this.knifeAnim.position.set(standX - 0.1, bundleCenterY + 0.1, standZ + 0.26);

    /* ————— bare hanging bulb ————— */
    this.lampGroup.position.set(-0.25, 2.44, 0.12);
    g.add(this.lampGroup);
    addBox(this.lampGroup, mat(0x131212, { roughness: 0.7 }), [0.025, 0.46, 0.025], [0, -0.23, 0]);
    addBox(this.lampGroup, mat(0x2d2723, { roughness: 0.6, metalness: 0.3 }), [0.11, 0.1, 0.11], [0, -0.48, 0]);
    this.bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe0ad });
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.15, 0.11), this.bulbMat);
    bulb.position.set(0, -0.585, 0);
    this.lampGroup.add(bulb);
    this.lampLight = addPointLight(g, 0xffb46c, 25, 10, [0.0, -0.62, 0.0], { castShadow: true, shadowSize: 512, bias: -0.003, decay: 2 });
    this.lampGroup.add(this.lampLight);
    // cone-shaped warm fake shaft using additive planes
    addBox(g, matBasic(0xffc07a, { transparent: true, opacity: 0.028, depthWrite: false, blending: THREE.AdditiveBlending }), [0.2, 1.6, 0.2], [-0.25, 1.5, 0.12], { rz: 0.2, rx: 0.16 });

    addDirLight(g, 0x3e5478, 0.5, [1.5, 3.2, 4], [0, 1.1, -1]);
    addPointLight(g, 0xffc790, 8.5, 5.5, [0.55, 2.05, 0.1], { decay: 2 });
    this.flashLight = addPointLight(g, 0xffc27a, 0, 9, [0.2, 1.55, -0.55], { decay: 2 });

    /* ————— dust motes in the bulb light ————— */
    this.dust = new VoxelParticles(g, 40, particleMaterial(0xffd49c, { opacity: 0.36, blending: THREE.AdditiveBlending }));
    for (let i = 0; i < 40; i++) {
      const r = mulberry32(600 + i * 13);
      this.dust.add({
        origin: [-1.4 + r() * 2.8, 0.9 + r() * 1.5, -2.0 + r() * 2.2],
        velocity: [(r() - 0.5) * 0.05, 0.01 + r() * 0.03, (r() - 0.5) * 0.05],
        birth: r() * 8,
        life: 8 + r() * 5,
        size: 0.008 + r() * 0.013,
        color: r() < 0.5 ? 0xffd08c : 0xffe4bc,
        loop: true,
        tail: 0.15,
        spin: [r(), r(), r()],
      });
    }
    // gun smoke puff particles after test firing
    this.smoke = new VoxelParticles(g, 60, new THREE.MeshBasicMaterial({ color: 0xd9d5cb, transparent: true, opacity: 0.16, depthWrite: false }));
    for (let i = 0; i < 60; i++) {
      const r = mulberry32(850 + i * 7);
      this.smoke.add({
        origin: [0.3 + (r() - 0.5) * 1.3, 1.42 + (r() - 0.5) * 0.3, -0.6 + (r() - 0.5) * 0.9],
        velocity: [(r() - 0.5) * 0.18, 0.06 + r() * 0.12, (r() - 0.5) * 0.15],
        birth: 210.62 + Math.floor(i / 15) * 1.9 + r() * 0.25,
        life: 2.6 + r() * 2.4,
        size: 0.05 + r() * 0.1,
        grow: 3.2,
        color: r() < 0.5 ? 0xd3d0c8 : 0xb9b7b0,
        tail: 0.45,
      });
    }

    /* ————— Zhang in work coveralls ————— */
    const zs = zhangWorkSkins();
    this.zhang = createFigure({ body: zs.body, clothes: zs.clothes, heightM: 1.86, castShadow: true });
    this.zhang.root.position.set(-0.35, 0, 0.55);
    this.zhang.root.rotation.y = Math.PI;
    g.add(this.zhang.root);

    this.pistol = createPistolRig();
    this.pistol.group.visible = false;
    this.zhang.anchors.handR.add(this.pistol.group);
    this.zhang.anchors.handL.add(makeHandPliers());
    this.zhang.anchors.handL.children[0].visible = false;
  }

  /** State of cloth flaps, bullet holes, embedded rods, and shattered debris. */
  setBundle(state: { open: number; holes: number; embedded: boolean; fragments: boolean }): void {
    const k = clamp01(state.open);
    this.clothOpen = k;
    // flaps swing outward and away like a heavy padded jacket being opened
    const ang = easeInOut(k) * 1.85;
    this.clothL.position.x = 1.25 - 0.1075 - k * 0.3;
    this.clothR.position.x = 1.25 + 0.1075 + k * 0.3;
    this.clothL.rotation.y = ang;
    this.clothR.rotation.y = -ang;
    this.clothL.position.z = -1.78 + 0.115 - k * 0.02;
    this.clothR.position.z = -1.78 + 0.115 - k * 0.02;
    this.clothL.position.y = 1.16 + k * 0.04;
    this.clothR.position.y = 1.16 + k * 0.04;
    // fade the front cloth by pulling it aside; keep holes attached only while closed-ish
    const holesVisible = 1 - clamp01(k * 2.2);
    for (let i = 0; i < this.holeMeshes.length; i++) {
      const holeIndex = Math.floor(i / 2);
      this.holeMeshes[i].visible = state.holes > holeIndex && holesVisible > 0.05;
      (this.holeMeshes[i].material as THREE.Material).transparent = false;
    }
    this.clothL.visible = k < 0.985;
    this.clothR.visible = k < 0.985;
    this.embeddedRods.forEach((r) => (r.visible = state.embedded));
    this.beefGroup.visible = true;
    this.fragmentsGroup.visible = state.fragments;
    // lay opened cloth on the crate for the debris
  }

  updateRounds(time: number): void {
    for (const r of this.rounds) {
      const converted = time >= r.convertAt - 0.06;
      r.head.visible = !converted;
      r.meteor.visible = converted;
      // rounds 32..35 are loaded into the first magazine at ~199.6 s
      const loaded = r.index >= 32 && time >= 199.6;
      r.group.visible = !loaded;
    }
  }

  update(time: number): void {
    // lamp sways in a barely-there draught
    const sway = Math.sin(time * 0.85) * 0.045;
    this.lampGroup.rotation.z = sway;
    this.lampGroup.rotation.x = Math.cos(time * 0.67) * 0.025;
    this.lampLight.intensity = 25 + Math.sin(time * 5.3) * 0.9 + Math.sin(time * 11.7) * 0.5;
    this.dust.update(time);
    this.smoke.update(time);
    this.updateRounds(time);
    const powerOn = time < 231.05;
    this.lampLight.intensity = powerOn ? this.lampLight.intensity : 0.0;
    this.bulbMat.color.setHex(powerOn ? 0xffe0ad : 0x2a2520);
    this.stairLight.intensity = powerOn ? 4.5 : 0.4;
    this.stairGlow.visible = false;
    if (this.zhang.anchors.handL.children[0]) {
      // pliers visible only during assembly, before test firing
      this.zhang.anchors.handL.children[0].visible = time < 202.0;
    }
  }
}

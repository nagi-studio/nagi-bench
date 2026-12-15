import * as THREE from "three";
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
  type BoxOpts,
} from "../lib/util";
import { brickTexture, roofTexture, tileTexture, plankTexture } from "../lib/textures";

/** 旧城胡同 · 雪夜里的陨石收藏者之家（外景） */
export class HutongSet {
  readonly group = new THREE.Group();
  private snow: VoxelParticles;
  private smoke: VoxelParticles;
  private gateLight: THREE.PointLight;
  private doorGlow: THREE.Mesh;

  constructor() {
    this.group.name = "set:hutong";
    const g = this.group;

    /* ————— ground ————— */
    const groundTex = tileTexture("#3f444b", "#1f2329", 7, [7, 18], 4, 64);
    addBox(g, mat(0xffffff, { map: groundTex, roughness: 0.95 }), [15, 0.3, 36], [0, -0.15, 3.0], { receive: true });
    // trodden snow along the walls & threshold
    const snowMat = mat(0xdbe5eb, { roughness: 0.96 });
    const rng = mulberry32(101);
    for (let i = 0; i < 34; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (2.25 + rng() * 1.1);
      const z = -8 + rng() * 25;
      const w = 0.7 + rng() * 1.3;
      const d = 0.8 + rng() * 1.8;
      addBox(g, snowMat, [w, 0.06 + rng() * 0.05, d], [x, 0.03, z], { receive: true });
    }
    // swept central path
    addBox(g, mat(0x2e3238, { roughness: 0.9 }), [2.2, 0.03, 20], [0, 0.006, 3.2], { receive: true });
    // snow drift before the gate
    for (let i = 0; i < 12; i++) {
      addBox(g, snowMat, [0.6 + rng() * 0.8, 0.08 + rng() * 0.08, 0.4 + rng() * 0.6], [-2.4 + rng() * 4.8, 0.05, -7.8 + rng() * 1.2]);
    }

    /* ————— side buildings ————— */
    this.buildSideBuilding(g, -1, -2.85, 4.4, 25, 5);
    this.buildSideBuilding(g, 1, 3.0, 3.9, 25, 9);

    /* ————— warm windows ————— */
    this.addWindow(g, -2.82, 2.25, 6.3, 1.05, 1.15, true, "x", 1);
    this.addWindow(g, -2.82, 2.25, -1.6, 0.95, 1.05, true, "x", 1);
    this.addWindow(g, 2.98, 2.25, 8.4, 1.0, 1.1, false, "x", -1);
    this.addWindow(g, 2.98, 2.25, 1.2, 1.0, 1.0, true, "x", -1);
    this.addWindow(g, 2.98, 2.25, -4.4, 0.9, 1.0, false, "x", -1);

    /* ————— gatehouse at the end of the lane ————— */
    this.buildGatehouse(g);

    /* ————— bare trees, pots, crates ————— */
    this.buildTree(g, -2.55, 0, 8.6, 3.4, 21);
    this.buildTree(g, 2.65, 0, 4.0, 2.9, 33);
    this.buildTree(g, 2.7, 0, -5.6, 3.1, 41);
    // large earthen jars by the wall
    const jarMat = mat(0x36322d, { roughness: 0.8 });
    addBox(g, jarMat, [0.62, 0.8, 0.62], [-2.75, 0.4, 3.4], { cast: true });
    addBox(g, jarMat, [0.74, 0.18, 0.74], [-2.75, 0.86, 3.4]);
    addBox(g, snowMat, [0.64, 0.08, 0.64], [-2.75, 0.98, 3.4]);
    addBox(g, jarMat, [0.56, 0.72, 0.56], [-2.78, 0.36, 2.55], { cast: true });
    addBox(g, snowMat, [0.58, 0.07, 0.58], [-2.78, 0.74, 2.55]);
    // stacked crates
    const crateMat = mat(0x4a3a2b, { roughness: 0.9 });
    addBox(g, crateMat, [0.8, 0.7, 0.8], [2.7, 0.35, 9.6], { cast: true });
    addBox(g, crateMat, [0.6, 0.5, 0.6], [2.72, 0.95, 9.55], { cast: true });
    addBox(g, snowMat, [0.62, 0.06, 0.62], [2.72, 1.23, 9.55]);

    /* ————— lights ————— */
    addDirLight(g, 0x6f93c9, 1.55, [-9, 13, 7], [0, 1.4, 0]);
    const hemi = new THREE.HemisphereLight(0x3a506f, 0x0d0d14, 0.82);
    g.add(hemi);
    this.gateLight = addPointLight(g, 0xffa653, 75, 22, [0, 2.7, -6.7], { decay: 2 });
    addPointLight(g, 0xff8b3f, 22, 8, [-1.75, 2.55, -8.35], { decay: 2 });
    addPointLight(g, 0xff8b3f, 22, 8, [1.75, 2.55, -8.35], { decay: 2 });
    addPointLight(g, 0xffb15e, 15, 8, [-2.25, 2.25, 6.3], { decay: 2 });
    addPointLight(g, 0xffb15e, 14, 8, [2.4, 2.25, 1.2], { decay: 2 });

    /* ————— snow & chimney smoke ————— */
    this.snow = new VoxelParticles(g, 150, particleMaterial(0xe6eef5, { opacity: 0.82 }));
    for (let i = 0; i < 150; i++) {
      const r = mulberry32(9000 + i * 7);
      this.snow.add({
        origin: [-5.5 + r() * 11, 0.4 + r() * 8.5, -9 + r() * 24],
        velocity: [-0.18 + r() * 0.36, -0.42 - r() * 0.36, -0.1 + r() * 0.2],
        birth: r() * 9,
        life: 7 + r() * 5,
        size: 0.02 + r() * 0.03,
        color: r() < 0.2 ? 0xcbd8e4 : 0xeef3f7,
        loop: true,
        tail: 0.08,
        spin: [r() * 2, r() * 2, r() * 2],
      });
    }
    this.smoke = new VoxelParticles(g, 26, particleMaterial(0x8b96a3, { opacity: 0.2 }));
    for (let i = 0; i < 26; i++) {
      const r = mulberry32(5200 + i * 11);
      this.smoke.add({
        origin: [3.85 + (r() - 0.5) * 0.25, 5.15 + r() * 1.2, -2.4 + (r() - 0.5) * 0.3],
        velocity: [-0.34 - r() * 0.2, 0.32 + r() * 0.24, 0.08 * (r() - 0.5)],
        accel: [-0.04, 0.02, 0],
        birth: r() * 8,
        life: 7.5 + r() * 2.5,
        size: 0.28 + r() * 0.4,
        grow: 2.4,
        color: r() < 0.5 ? 0x8b96a3 : 0x707c8b,
        loop: true,
        tail: 0.4,
        spin: [r() * 0.3, r() * 0.4, r() * 0.2],
      });
    }

    // chimney & roof vent
    addBox(g, mat(0x4b4a49, { roughness: 0.9 }), [0.55, 1.0, 0.55], [3.85, 4.65, -2.4]);
    addBox(g, snowMat, [0.65, 0.08, 0.65], [3.85, 5.18, -2.4]);

    this.doorGlow = addBox(g, matEmissive(0xffa64f, 2.3), [2.15, 0.035, 0.05], [0, 0.04, -9.1]);
    this.gateLight.intensity = 75;
  }

  private buildSideBuilding(g: THREE.Group, side: -1 | 1, faceX: number, height: number, length: number, seed: number): void {
    const zCenter = 2.0;
    const depth = 2.4;
    const cx = faceX + side * (depth / 2);
    const brick = brickTexture("#5a5b5d", "#33363a", seed, [5, 2.1], 6, 2);
    addBox(g, mat(0xffffff, { map: brick, roughness: 0.95 }), [depth, height, length], [cx, height / 2, zCenter], { cast: true, receive: true });
    // darker base plinth
    addBox(g, mat(0x3b3e43, { roughness: 0.95 }), [0.14, 0.65, length], [faceX + side * 0.02, 0.325, zCenter], { receive: true });
    // eaves / sloped tile roof
    const roofMat = mat(0xffffff, { map: roofTexture("#3b4048", "#1d2025", seed + 4, [4, 16]), roughness: 0.9 });
    const roof = addBox(g, roofMat, [depth + 1.0, 0.26, length + 0.6], [cx - side * 0.2, height + 0.28, zCenter], { cast: true });
    roof.rotation.z = side * 0.2;
    const roofUpper = addBox(g, roofMat, [1.9, 0.24, length + 0.4], [cx + side * 0.35, height + 0.9, zCenter], { cast: true });
    roofUpper.rotation.z = -side * 0.26;
    // ridge
    addBox(g, mat(0x2b2f35, { roughness: 0.9 }), [0.26, 0.22, length + 0.5], [cx + side * 0.78, height + 1.28, zCenter]);
    // snow caps
    const snowMat = mat(0xdde7ee, { roughness: 0.96 });
    const rng = mulberry32(seed * 3 + 1);
    for (let i = 0; i < 15; i++) {
      const z = -10 + i * 1.7 + rng() * 0.4;
      addBox(g, snowMat, [0.55 + rng() * 0.35, 0.07, 1.1 + rng() * 0.7], [cx - side * 0.45, height + 0.47, z]);
      if (i % 2 === 0) addBox(g, snowMat, [0.42 + rng() * 0.25, 0.06, 0.8 + rng() * 0.6], [cx + side * 0.52, height + 1.0, z + 0.4]);
    }
    addBox(g, snowMat, [0.32, 0.09, length - 1.2], [cx + side * 0.78, height + 1.42, zCenter]);
    // wooden eave beam
    addBox(g, mat(0x3a2a1f, { roughness: 0.9 }), [0.16, 0.2, length + 0.2], [faceX + side * 0.04, height - 0.08, zCenter], { cast: true });
    // rain pipes & cables
    addBox(g, mat(0x262a2e, { roughness: 0.7, metalness: 0.3 }), [0.09, height - 0.3, 0.09], [faceX + side * 0.1, (height - 0.3) / 2 + 0.1, -5.2]);
    addBox(g, mat(0x262a2e, { roughness: 0.7, metalness: 0.3 }), [0.09, height - 0.3, 0.09], [faceX + side * 0.1, (height - 0.3) / 2 + 0.1, 5.0]);
  }

  private addWindow(
    g: THREE.Group,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    lit: boolean,
    axis: "x" | "z",
    side: 1 | -1,
  ): void {
    const frame = mat(0x2f2319, { roughness: 0.85 });
    const dims: [number, number, number] = axis === "x" ? [0.1, h + 0.18, w + 0.18] : [w + 0.18, h + 0.18, 0.1];
    addBox(g, frame, dims, [x, y, z]);
    const glassMat = lit ? matEmissive(0xffb35c, 1.55, { roughness: 0.5 }) : mat(0x1a2431, { roughness: 0.25, metalness: 0.4 });
    if (axis === "x") {
      addBox(g, glassMat, [0.04, h, w], [x + side * 0.07, y, z]);
      // muntins
      addBox(g, frame, [0.05, h, 0.045], [x + side * 0.095, y, z]);
      addBox(g, frame, [0.05, 0.045, w], [x + side * 0.095, y, z]);
      addBox(g, frame, [0.08, h + 0.08, 0.06], [x + side * 0.06, y, z - w / 2 + 0.03]);
      addBox(g, frame, [0.08, h + 0.08, 0.06], [x + side * 0.06, y, z + w / 2 - 0.03]);
      // snow on sill
      addBox(g, mat(0xdbe5eb, { roughness: 0.96 }), [0.2, 0.05, w + 0.24], [x + side * 0.12, y - h / 2 - 0.08, z]);
    } else {
      addBox(g, glassMat, [w, h, 0.04], [x, y, z + side * 0.07]);
      addBox(g, frame, [0.045, h, 0.05], [x, y, z + side * 0.095]);
      addBox(g, frame, [w, 0.045, 0.05], [x, y, z + side * 0.095]);
    }
    // paper silhouette in one window
    if (lit && axis === "x" && seedFor(z) % 2 === 0) {
      addBox(g, mat(0x7a2f22, { roughness: 0.9 }), [0.02, 0.34, 0.42], [x + side * 0.11, y - 0.2, z + 0.1]);
    }
  }

  private buildGatehouse(g: THREE.Group): void {
    const z = -9.8;
    const brick = brickTexture("#56575a", "#303338", 71, [3, 2], 6, 2);
    const wallMat = mat(0xffffff, { map: brick, roughness: 0.95 });
    // wall segments around the gate
    addBox(g, wallMat, [3.7, 4.3, 1.1], [-3.1, 2.15, z], { cast: true, receive: true });
    addBox(g, wallMat, [3.7, 4.3, 1.1], [3.1, 2.15, z], { cast: true, receive: true });
    addBox(g, wallMat, [2.5, 1.3, 1.1], [0, 3.65, z], { cast: true, receive: true });
    // stone base
    addBox(g, mat(0x3d4045, { roughness: 0.95 }), [10.2, 0.45, 1.25], [0, 0.225, z], { receive: true });
    // red doors
    const redMat = mat(0x7d2019, { roughness: 0.72 });
    const redDark = mat(0x53140f, { roughness: 0.8 });
    addBox(g, redMat, [1.12, 2.86, 0.15], [-0.58, 1.43, z + 0.42], { cast: true });
    addBox(g, redMat, [1.12, 2.86, 0.15], [0.58, 1.43, z + 0.42], { cast: true });
    addBox(g, redDark, [2.38, 0.14, 0.22], [0, 2.92, z + 0.42]);
    addBox(g, redDark, [0.12, 2.92, 0.22], [0, 1.46, z + 0.42]);
    // door studs (bronze)
    const studMat = mat(0xc39a4e, { roughness: 0.35, metalness: 0.7 });
    for (const sx of [-1, 1]) {
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 3; c++) {
          addBox(g, studMat, [0.075, 0.075, 0.05], [sx * (0.3 + c * 0.27), 0.52 + r * 0.5, z + 0.51]);
        }
      }
      addBox(g, studMat, [0.18, 0.18, 0.06], [sx * 0.17, 1.38, z + 0.51]);
    }
    // threshold & stone steps
    addBox(g, mat(0x5e5f60, { roughness: 0.9 }), [2.7, 0.18, 0.85], [0, 0.09, z + 1.25], { receive: true });
    addBox(g, mat(0x4d4f52, { roughness: 0.9 }), [3.3, 0.12, 0.65], [0, 0.06, z + 1.95], { receive: true });
    // door frame
    const frameMat = mat(0x37251a, { roughness: 0.8 });
    addBox(g, frameMat, [0.2, 3.0, 0.34], [-1.25, 1.5, z + 0.44], { cast: true });
    addBox(g, frameMat, [0.2, 3.0, 0.34], [1.25, 1.5, z + 0.44], { cast: true });
    addBox(g, frameMat, [2.7, 0.22, 0.34], [0, 3.03, z + 0.44], { cast: true });
    // stone drums / blocks beside the gate
    addBox(g, mat(0x55585d, { roughness: 0.9 }), [0.5, 0.55, 0.5], [-1.62, 0.28, z + 1.2], { cast: true });
    addBox(g, mat(0x55585d, { roughness: 0.9 }), [0.5, 0.55, 0.5], [1.62, 0.28, z + 1.2], { cast: true });

    // roof
    const roofMat = mat(0xffffff, { map: roofTexture("#333840", "#181b20", 73, [5, 2]), roughness: 0.88 });
    const lower = addBox(g, roofMat, [11.2, 0.28, 2.5], [0, 4.72, z + 0.28], { cast: true });
    lower.rotation.x = 0.16;
    const ridge = addBox(g, roofMat, [10.6, 0.3, 1.7], [0, 5.25, z - 0.15], { cast: true });
    ridge.rotation.x = -0.2;
    addBox(g, mat(0x252b32, { roughness: 0.85 }), [10.9, 0.22, 0.3], [0, 5.63, z - 0.35]);
    // upturned eave ends (blocky)
    addBox(g, mat(0x252b32, { roughness: 0.85 }), [0.55, 0.32, 1.5], [-5.3, 5.02, z + 0.25], { rz: -0.3 });
    addBox(g, mat(0x252b32, { roughness: 0.85 }), [0.55, 0.32, 1.5], [5.3, 5.02, z + 0.25], { rz: 0.3 });
    // snow on the gate roof
    const snowMat = mat(0xdde7ee, { roughness: 0.96 });
    for (let i = 0; i < 9; i++) {
      addBox(g, snowMat, [0.95 + (i % 3) * 0.12, 0.09, 0.85], [-4.3 + i * 1.08, 5.42, z - 0.05]);
      if (i % 2 === 0) addBox(g, snowMat, [0.8, 0.07, 0.6], [-4.0 + i * 1.1, 4.96, z + 0.72]);
    }
    addBox(g, snowMat, [10.3, 0.1, 0.36], [0, 5.78, z - 0.35]);

    // plaque with gold lettering
    const plaqueTex = makeCanvasTexture(256, 96, (ctx, w, h) => {
      ctx.fillStyle = "#16110d";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#8a6731";
      ctx.lineWidth = 5;
      ctx.strokeRect(5, 5, w - 10, h - 10);
      ctx.fillStyle = "#e3bc72";
      ctx.font = `700 54px ${FONT_SERIF}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("听 石 斋", w / 2, h / 2 + 3);
    });
    addBox(g, mat(0x2a1a10, { roughness: 0.85 }), [1.95, 0.76, 0.1], [0, 3.72, z + 0.6], { cast: true });
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(1.8, 0.66),
      new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.65, metalness: 0.1, emissive: 0xffffff, emissiveMap: plaqueTex, emissiveIntensity: 0.22 }),
    );
    plaque.position.set(0, 3.72, z + 0.66);
    g.add(plaque);

    // two red lanterns
    const lanternMat = matEmissive(0xff6a2a, 2.6, { roughness: 0.55 });
    const lanternCap = mat(0x2e1c12, { roughness: 0.7 });
    for (const sx of [-1.7, 1.7]) {
      addBox(g, lanternCap, [0.04, 0.5, 0.04], [sx, 3.5, z + 1.26]);
      addBox(g, lanternMat, [0.34, 0.42, 0.34], [sx, 3.12, z + 1.26], { cast: false });
      addBox(g, lanternCap, [0.4, 0.07, 0.4], [sx, 3.36, z + 1.26]);
      addBox(g, lanternCap, [0.4, 0.07, 0.4], [sx, 2.88, z + 1.26]);
      addBox(g, mat(0xc24a24, { roughness: 0.8 }), [0.06, 0.32, 0.06], [sx, 2.7, z + 1.26]);
    }
    // a warm strip of light under the door
    addBox(g, matEmissive(0xffb35c, 2.2), [2.25, 0.035, 0.04], [0, 0.045, z + 0.51]);
  }

  private buildTree(g: THREE.Group, x: number, y: number, z: number, height: number, seed: number): void {
    const rng = mulberry32(seed * 19 + 3);
    const bark = mat(0x2c221b, { roughness: 0.95 });
    const snow = mat(0xd8e3ea, { roughness: 0.96 });
    // trunk
    let ty = y;
    let tx = x;
    let tz = z;
    let w = 0.28;
    for (let i = 0; i < 4; i++) {
      const segH = height / 4;
      addBox(g, bark, [w, segH, w], [tx, ty + segH / 2, tz], { cast: true });
      tx += (rng() - 0.5) * 0.16;
      tz += (rng() - 0.5) * 0.12;
      ty += segH;
      w *= 0.82;
    }
    // branches
    for (let i = 0; i < 7; i++) {
      const a = rng() * Math.PI * 2;
      const len = 0.7 + rng() * 1.0;
      const by = y + height * (0.48 + i * 0.06);
      const bx = x + (rng() - 0.5) * 0.25;
      const bz = z + (rng() - 0.5) * 0.2;
      const ex = bx + Math.cos(a) * len;
      const ez = bz + Math.sin(a) * len * 0.7;
      const ey = by + 0.35 + rng() * 0.55;
      const beam = addBox(g, bark, [0.12, len, 0.12], [(bx + ex) / 2, (by + ey) / 2, (bz + ez) / 2], { cast: true });
      beam.rotation.z = Math.atan2(ex - bx, ey - by) * -1;
      beam.rotation.x = Math.atan2(ez - bz, ey - by);
      // snow resting on branch
      if (rng() < 0.72) {
        addBox(g, snow, [0.24 + rng() * 0.2, 0.06, 0.16 + rng() * 0.1], [bx + (ex - bx) * 0.55, by + (ey - by) * 0.55 + 0.12, bz + (ez - bz) * 0.55], {
          rz: beam.rotation.z,
          rx: beam.rotation.x,
        });
      }
    }
  }

  /** Animate snow and chimney smoke. `time` is absolute timeline time. */
  update(time: number): void {
    this.snow.update(time);
    this.smoke.update(time);
    // faint breathing of the gate lamp
    this.gateLight.intensity = 72 + Math.sin(time * 2.1) * 3 + Math.sin(time * 5.3) * 1.5;
  }
}

function seedFor(z: number): number {
  return Math.round(Math.abs(z) * 7 + 3);
}

import * as THREE from "three";
import { createFigure, applyPose, walk, type Figure, type Pose } from "@agentbench/voxel-kit";
import {
  addBox,
  addDirLight,
  addPointLight,
  mat,
  matEmissive,
  makeCanvasTexture,
  FONT_SERIF,
  FONT_SANS,
  FONT_MONO,
  mulberry32,
  clamp01,
  smooth,
  seg,
} from "../lib/util";
import { earthWindowTexture, metalPanelTexture, tileTexture } from "../lib/textures";
import { officerUniformSkins, zhangSurfaceSkins } from "../lib/skins";

function attentionPose(idleT: number, phase: number): Pose {
  const breath = Math.sin(idleT * 1.35 + phase);
  const shift = Math.sin(idleT * 0.45 + phase * 1.7);
  return {
    hips: [0.0, shift * 0.02, 0],
    neck: [breath * 0.015, Math.sin(idleT * 0.3 + phase) * 0.07, 0],
    armR: [0.28 + breath * 0.015, 0, 0.13],
    armL: [0.28 + breath * 0.015, 0, -0.13],
    legR: [0, 0, 0.03],
    legL: [0, 0, -0.03],
    lift: breath * 0.04,
  };
}

/** 第一特遣队启程前：三十名军官与走过队列的章北海。 */
export class HallSet {
  readonly group = new THREE.Group();
  readonly zhang: Figure;
  readonly officers: Figure[] = [];
  private startX = -4.55;
  private endX = 1.15;
  private walkZ = 0.95;

  constructor() {
    const g = this.group;
    g.name = "set:hall";

    // floor
    const floorTex = tileTexture("#495868", "#26323f", 9, [8, 7], 4, 64);
    addBox(g, mat(0xffffff, { map: floorTex, roughness: 0.28, metalness: 0.42 }), [17, 0.24, 14], [0, -0.12, 0.6], { receive: true });
    // inlaid guide line
    addBox(g, matEmissive(0x77c6dc, 1.0, { roughness: 0.4 }), [12.5, 0.02, 0.06], [0, 0.012, 0.6]);
    addBox(g, matEmissive(0x77c6dc, 0.8, { roughness: 0.4 }), [0.06, 0.02, 8.6], [-5.9, 0.012, -0.8]);
    addBox(g, matEmissive(0x77c6dc, 0.8, { roughness: 0.4 }), [0.06, 0.02, 8.6], [5.9, 0.012, -0.8]);

    // giant window with Earth
    const view = new THREE.Mesh(
      new THREE.PlaneGeometry(13.2, 6.2),
      new THREE.MeshBasicMaterial({ map: earthWindowTexture(8) }),
    );
    view.position.set(0, 3.15, -6.42);
    g.add(view);
    // window frame & mullions
    const frame = mat(0x1a2735, { roughness: 0.5, metalness: 0.45 });
    for (const x of [-6.75, -2.3, 2.3, 6.75]) addBox(g, frame, [0.3, 6.5, 0.34], [x, 3.2, -6.32], { cast: false });
    for (const y of [0.12, 3.2, 6.3]) addBox(g, frame, [13.7, 0.28, 0.34], [0, y, -6.32]);
    addBox(g, frame, [14.1, 0.5, 0.5], [0, 6.42, -6.28]);

    // side walls and ceiling
    const wallTex = metalPanelTexture("#314355", "#182330", "#6b8aa0", 12, [3, 2], 2);
    const wallMat = mat(0xffffff, { map: wallTex, roughness: 0.62, metalness: 0.22 });
    addBox(g, wallMat, [0.35, 6.4, 14], [-7.5, 3.2, 0.6], { receive: true });
    addBox(g, wallMat, [0.35, 6.4, 14], [7.5, 3.2, 0.6], { receive: true });
    addBox(g, mat(0x15202b, { roughness: 0.8 }), [17, 0.3, 14], [0, 6.3, 0.6], { receive: true });

    // ceiling light strips
    const stripMat = matEmissive(0xd5edf6, 2.0, { roughness: 0.35 });
    for (const x of [-4.6, -1.55, 1.55, 4.6]) {
      addBox(g, mat(0x223140, { roughness: 0.6, metalness: 0.3 }), [0.42, 0.22, 11.4], [x, 6.08, 0.2]);
      addBox(g, stripMat, [0.26, 0.05, 10.4], [x, 5.95, 0.2]);
    }
    // structural columns
    for (const [x, z] of [
      [-5.95, -4.5],
      [5.95, -4.5],
      [-5.95, 2.9],
      [5.95, 2.9],
    ] as Array<[number, number]>) {
      addBox(g, mat(0x1c2a39, { roughness: 0.55, metalness: 0.35 }), [0.62, 6.2, 0.62], [x, 3.1, z]);
      addBox(g, matEmissive(0x7fd2e6, 1.6), [0.64, 0.1, 0.64], [x, 2.4, z]);
    }

    // vertical banner with gold characters
    const bannerTex = makeCanvasTexture(160, 512, (ctx, w, h) => {
      ctx.fillStyle = "#152c44";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#c9a35e";
      ctx.lineWidth = 6;
      ctx.strokeRect(9, 9, w - 18, h - 18);
      ctx.fillStyle = "#d7b36a";
      ctx.font = `700 46px ${FONT_SERIF}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const chars = ["增", "援", "未", "来"];
      chars.forEach((c, i) => ctx.fillText(c, w / 2, 86 + i * 86));
      ctx.fillStyle = "rgba(230,218,190,0.75)";
      ctx.font = `18px ${FONT_MONO}`;
      ctx.fillText("PHASE-01", w / 2, 452);
    });
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 4.5), new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.8 }));
    banner.position.set(-5.05, 3.25, -5.9);
    banner.rotation.y = 0.32;
    g.add(banner);
    addBox(g, mat(0x7a5a2e, { roughness: 0.4, metalness: 0.6 }), [1.6, 0.09, 0.09], [-5.05, 5.53, -5.9], { ry: 0.32 });
    addBox(g, mat(0x7a5a2e, { roughness: 0.4, metalness: 0.6 }), [1.6, 0.09, 0.09], [-5.05, 0.97, -5.9], { ry: 0.32 });

    // roster pillar / holo panel at right -> "30/30"
    const panelTex = makeCanvasTexture(384, 256, (ctx, w, h) => {
      ctx.fillStyle = "#06121b";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(126,214,231,0.55)";
      ctx.lineWidth = 3;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = "#addfe9";
      ctx.font = `600 24px ${FONT_SANS}`;
      ctx.fillText("第一特遣队 · 花名册", 26, 46);
      ctx.fillStyle = "#ffc982";
      ctx.font = `700 72px ${FONT_SERIF}`;
      ctx.fillText("30", 28, 138);
      ctx.fillStyle = "rgba(170,220,230,0.8)";
      ctx.font = `20px ${FONT_MONO}`;
      ctx.fillText("/ 30  就绪", 118, 134);
      ctx.font = `16px ${FONT_SANS}`;
      ctx.fillText("太空实习 12 个月 · 冬眠前完成", 28, 186);
      ctx.fillStyle = "rgba(130,215,230,0.7)";
      for (let i = 0; i < 10; i++) ctx.fillRect(28 + i * 33, 208, 26, 8);
      for (let i = 0; i < 10; i++) ctx.fillRect(28 + i * 33, 222, 26, 8);
    });
    addBox(g, mat(0x101b26, { roughness: 0.5, metalness: 0.35 }), [2.4, 1.7, 0.14], [5.25, 2.95, -5.95], { ry: -0.35 });
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(2.16, 1.44), new THREE.MeshBasicMaterial({ map: panelTex }));
    panel.position.set(5.12, 2.95, -5.87);
    panel.rotation.y = -0.35;
    g.add(panel);

    /* ————— 30 officers in 3 ranks of 10 ————— */
    const rng = mulberry32(3030);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 10; col++) {
        const i = row * 10 + col;
        const os = officerUniformSkins((i * 2 + row) % 5, true);
        const heights = [1.76, 1.81, 1.73, 1.84, 1.78, 1.79, 1.72, 1.82, 1.77, 1.8];
        const f = createFigure({ body: os.body, clothes: os.clothes, heightM: heights[(i + row * 3) % heights.length], castShadow: false });
        f.root.position.set(-3.6 + col * 0.8, 0, -0.55 - row * 1.28);
        f.root.rotation.y = (rng() - 0.5) * 0.025;
        g.add(f.root);
        this.officers.push(f);
      }
    }

    /* ————— Zhang—in dress uniform, pacing the front of the formation ————— */
    const zs = zhangSurfaceSkins();
    this.zhang = createFigure({ body: zs.body, clothes: zs.clothes, heightM: 1.86, castShadow: true });
    this.zhang.root.position.set(this.startX, 0, this.walkZ);
    this.zhang.root.rotation.y = Math.PI / 2;
    g.add(this.zhang.root);

    /* ————— lights ————— */
    addDirLight(g, 0xd9ecff, 1.35, [2, 6.2, 5], [0, 1.1, -2.2]);
    addDirLight(g, 0x8bc2ea, 1.1, [-3, 4.2, -8], [0, 1.4, -2]);
    addPointLight(g, 0xffe2be, 22, 9, [0, 5.2, 2.4], { decay: 2 });
    addPointLight(g, 0xa8dff2, 14, 9, [0, 2.8, -4.8], { decay: 2 });
    addPointLight(g, 0xffc98c, 10, 7, [-4.5, 3.2, -2.5], { decay: 2 });
  }

  update(time: number, walkOverride?: number, faceCamera = true): void {
    // officers breathe & sway very slightly
    this.officers.forEach((f, i) => {
      applyPose(f, attentionPose(time, i * 0.73));
    });
    // Zhang paces from left to right, then stops and faces forward
    const total = this.endX - this.startX;
    let x = this.startX;
    let moving = 0;
    if (walkOverride !== undefined) {
      x = walkOverride;
      moving = 0;
    } else {
      const t0 = 140.15;
      const t1 = 148.3;
      const p = clamp01((time - t0) / (t1 - t0));
      x = this.startX + total * smooth(p);
      moving = p > 0.01 && p < 0.99 ? 1 : 0;
    }
    this.zhang.root.position.x = x;
    if (moving > 0.5) {
      this.zhang.root.rotation.y = Math.PI / 2;
      applyPose(this.zhang, walk(time, 1.25));
    } else {
      const k = faceCamera ? 1 : 0;
      // turn to face the formation / camera once he stops
      const stopT = 148.3;
      const turn = time >= stopT ? smooth(seg(time, stopT, stopT + 1.1)) : 0;
      this.zhang.root.rotation.y = Math.PI / 2 - turn * (Math.PI / 2) * k;
      const pose = attentionPose(time * 0.85, 2.2);
      pose.armR = [0.3, 0, 0.14];
      pose.armL = [0.3, 0, -0.14];
      applyPose(this.zhang, pose);
    }
  }
}

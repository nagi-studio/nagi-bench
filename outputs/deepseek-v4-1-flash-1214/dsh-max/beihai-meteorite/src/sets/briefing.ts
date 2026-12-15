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
  FONT_SANS,
  FONT_SERIF,
  FONT_MONO,
  mulberry32,
} from "../lib/util";
import { metalPanelTexture, tileTexture, clothTexture } from "../lib/textures";
import { changSkins, officerUniformSkins, zhangSurfaceSkins } from "../lib/skins";

/** 太空军作战会议室：全息地球、巨幅计划屏与站在桌前的两个人。 */
export class BriefingSet {
  readonly group = new THREE.Group();
  readonly zhang: Figure;
  readonly chang: Figure;
  readonly holo: THREE.Group;
  readonly officers: Figure[] = [];
  private holoGlow: THREE.Mesh;
  private screenLightA: THREE.PointLight;
  private screenLightB: THREE.PointLight;
  private scanBar: THREE.Mesh;
  private screenMat: THREE.MeshBasicMaterial;

  constructor() {
    const g = this.group;
    g.name = "set:briefing";

    /* ————— room shell ————— */
    const floorTex = tileTexture("#1b2632", "#0a1017", 4, [7, 5], 4, 64);
    addBox(g, mat(0xffffff, { map: floorTex, roughness: 0.42, metalness: 0.32 }), [15, 0.2, 11.5], [0, -0.1, 1.2], { receive: true });
    const wallTex = metalPanelTexture("#202c38", "#0e151d", "#3c5266", 7, [4, 2], 2);
    const wallMat = mat(0xffffff, { map: wallTex, roughness: 0.72, metalness: 0.2 });
    addBox(g, wallMat, [15, 4.2, 0.25], [0, 2.1, -4.4], { receive: true });
    addBox(g, wallMat, [0.25, 4.2, 11.5], [-7.4, 2.1, 1.2], { receive: true });
    addBox(g, wallMat, [0.25, 4.2, 11.5], [7.4, 2.1, 1.2], { receive: true });
    addBox(g, mat(0x0b1118, { roughness: 0.9 }), [15, 0.22, 11.5], [0, 4.15, 1.2], { receive: true });

    // wall battens & ceiling light strips
    const batten = mat(0x111a23, { roughness: 0.65, metalness: 0.3 });
    for (const x of [-6.2, -3.6, 3.6, 6.2]) addBox(g, batten, [0.22, 4.1, 0.32], [x, 2.05, -4.22]);
    for (const x of [-4.6, -1.5, 1.6, 4.7]) {
      addBox(g, batten, [0.2, 0.14, 11.2], [x, 4.0, 1.2]);
      addBox(g, matEmissive(0xa9d9e8, 1.7, { roughness: 0.4 }), [0.34, 0.045, 5.4], [x, 3.95, 0.4]);
    }
    // side consoles with LEDs
    const consoleMat = mat(0x1a2530, { roughness: 0.55, metalness: 0.35 });
    for (const sx of [-1, 1]) {
      addBox(g, consoleMat, [1.4, 0.9, 4.8], [sx * 6.5, 0.45, 1.2]);
      addBox(g, consoleMat, [1.2, 1.1, 0.2], [sx * 6.5, 1.2, -1.1], { rx: -0.3 });
      const rng = mulberry32(90 + sx);
      for (let i = 0; i < 16; i++) {
        addBox(g, matEmissive(rng() < 0.3 ? 0xffb15e : rng() < 0.5 ? 0x8de3ef : 0x5c8fd6, 1.8), [0.12, 0.045, 0.04], [sx * 6.5 + (rng() - 0.5) * 0.9, 0.92 + rng() * 0.06, -1.6 + i * 0.22]);
      }
    }

    /* ————— giant wall screen ————— */
    const screenTex = makeCanvasTexture(1024, 448, (ctx, w, h) => {
      ctx.fillStyle = "#041018";
      ctx.fillRect(0, 0, w, h);
      // grid
      ctx.strokeStyle = "rgba(105,200,220,0.12)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      // top banner
      ctx.fillStyle = "rgba(42,132,152,0.24)";
      ctx.fillRect(24, 22, w - 48, 54);
      ctx.fillStyle = "#b8edf5";
      ctx.font = `600 28px ${FONT_SANS}`;
      ctx.textBaseline = "middle";
      ctx.fillText("太空军 · 增援未来计划", 44, 50);
      ctx.fillStyle = "rgba(159,222,234,0.7)";
      ctx.font = `17px ${FONT_MONO}`;
      ctx.textAlign = "right";
      ctx.fillText("REINFORCE THE FUTURE / PHASE-01", w - 44, 52);
      ctx.textAlign = "left";

      // left: blocky Earth + orbit tracks
      const cx = 170;
      const cy = 250;
      ctx.fillStyle = "#14527a";
      ctx.beginPath();
      ctx.arc(cx, cy, 86, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#2e8a75";
      ctx.fillRect(cx - 62, cy - 40, 46, 24);
      ctx.fillRect(cx - 10, cy - 62, 52, 30);
      ctx.fillRect(cx + 12, cy - 2, 44, 46);
      ctx.fillRect(cx - 48, cy + 26, 34, 30);
      ctx.fillStyle = "rgba(230,242,246,0.55)";
      ctx.fillRect(cx - 70, cy - 16, 88, 10);
      ctx.fillRect(cx + 4, cy + 34, 70, 8);
      ctx.strokeStyle = "rgba(120,220,235,0.5)";
      ctx.lineWidth = 2;
      for (const r of [118, 142]) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * 0.36, -0.35, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = "#ffbe73";
      ctx.fillRect(cx + 96, cy - 52, 10, 10);
      ctx.fillStyle = "#8de3ef";
      ctx.fillRect(cx - 112, cy + 18, 8, 8);

      // center: big 30
      ctx.fillStyle = "#e8f7fa";
      ctx.font = `700 132px ${FONT_SERIF}`;
      ctx.fillText("30", 370, 250);
      ctx.fillStyle = "#9ed8e2";
      ctx.font = `600 27px ${FONT_SANS}`;
      ctx.fillText("名特遣队军官", 568, 206);
      ctx.fillStyle = "rgba(190,232,240,0.85)";
      ctx.font = `22px ${FONT_SANS}`;
      ctx.fillText("太空实习 ≥ 12 个月", 568, 250);
      ctx.fillText("冬眠前完成 · 即刻启程", 568, 288);
      ctx.fillStyle = "rgba(255,184,102,0.92)";
      ctx.font = `20px ${FONT_SANS}`;
      ctx.fillText("第一批 · 指挥官：章北海", 568, 336);

      // right: fleet silhouette + bars
      ctx.strokeStyle = "rgba(140,220,235,0.55)";
      ctx.lineWidth = 2;
      ctx.strokeRect(832, 118, 150, 40);
      ctx.strokeRect(880, 168, 54, 28);
      ctx.fillStyle = "rgba(140,220,235,0.35)";
      ctx.fillRect(838, 126, 34, 24);
      ctx.fillRect(884, 126, 44, 24);
      ctx.fillRect(940, 126, 34, 24);
      for (let i = 0; i < 5; i++) {
        const bh = 14 + i * 13;
        ctx.fillStyle = i === 4 ? "#ffb96e" : "rgba(125,210,226,0.65)";
        ctx.fillRect(836 + i * 30, 350 - bh, 16, bh);
      }
      ctx.fillStyle = "rgba(150,210,222,0.55)";
      ctx.font = `14px ${FONT_MONO}`;
      ctx.fillText("研发储备 / TECH ABYSS", 832, 380);
      // subtle scanlines
      ctx.fillStyle = "rgba(170,235,245,0.045)";
      for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
    });
    addBox(g, mat(0x0a0f14, { roughness: 0.5, metalness: 0.4 }), [8.1, 3.45, 0.2], [0.2, 2.12, -4.26]);
    this.screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 3.15), this.screenMat);
    screen.position.set(0.2, 2.12, -4.14);
    g.add(screen);
    // moving scan bar
    this.scanBar = addBox(g, matBasic(0xbff4ff, { transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }), [7.75, 0.08, 0.02], [0.2, 2.1, -4.11]);

    /* ————— conference table ————— */
    const tableTop = mat(0x142330, { roughness: 0.16, metalness: 0.55 });
    addBox(g, tableTop, [7.8, 0.13, 1.9], [0, 0.8, -1.15], { receive: true, cast: true });
    addBox(g, mat(0x0e1922, { roughness: 0.45, metalness: 0.35 }), [7.5, 0.62, 1.5], [0, 0.45, -1.15]);
    addBox(g, mat(0x1b3342, { roughness: 0.3, metalness: 0.45 }), [7.7, 0.035, 1.8], [0, 0.88, -1.15], { receive: true });
    // glowing table edge
    addBox(g, matEmissive(0x5abdd2, 1.4), [7.6, 0.025, 0.035], [0, 0.86, -0.205]);
    // folders & data tablets
    for (const [x, z, ry] of [
      [-2.2, -1.0, 0.15],
      [1.9, -1.2, -0.2],
      [2.8, -0.75, 0.1],
    ] as Array<[number, number, number]>) {
      addBox(g, mat(0x2d3f4d, { roughness: 0.8 }), [0.5, 0.035, 0.36], [x, 0.915, z], { ry });
      addBox(g, mat(0xd4ccb9, { roughness: 0.9 }), [0.42, 0.02, 0.28], [x, 0.94, z], { ry });
    }
    addBox(g, mat(0x0c1319, { roughness: 0.35, metalness: 0.4 }), [0.42, 0.025, 0.3], [0.2, 0.915, -0.7], { ry: 0.12 });
    addBox(g, matEmissive(0x86dbe8, 1.8), [0.34, 0.015, 0.22], [0.2, 0.932, -0.7], { ry: 0.12 });

    /* ————— holographic globe ————— */
    this.holo = new THREE.Group();
    this.holo.position.set(-0.05, 1.42, -1.15);
    g.add(this.holo);
    const holoGeo = voxelSphere(
      8,
      (x, y, z) => {
        const n = Math.sin(x * 0.9 + z * 0.5) + Math.cos(y * 0.8 - z * 0.4);
        if (n > 0.78) return 0xffb45e;
        if (n > 0.25) return 0x5fd6dc;
        return 0x1f6f8f;
      },
      { voxel: 0.036 },
    );
    const holoMesh = new THREE.Mesh(holoGeo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.74, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.holo.add(holoMesh);
    const holoWire = new THREE.Mesh(holoGeo, new THREE.MeshBasicMaterial({ color: 0x9be7f0, wireframe: true, transparent: true, opacity: 0.18 }));
    holoWire.scale.setScalar(1.015);
    this.holo.add(holoWire);
    // orbit rings (blocky segments)
    for (let ring = 0; ring < 2; ring++) {
      const rg = new THREE.Group();
      rg.rotation.set(0.9 + ring * 0.7, ring * 0.6, ring * 0.4);
      const rm = new THREE.MeshBasicMaterial({ color: ring ? 0xffb45e : 0x75dce6, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false });
      for (let i = 0; i < 22; i++) {
        const a = (i / 22) * Math.PI * 2;
        const seg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.03), rm);
        seg.position.set(Math.cos(a) * (0.36 + ring * 0.08), 0, Math.sin(a) * (0.36 + ring * 0.08));
        seg.rotation.y = -a;
        rg.add(seg);
      }
      rg.rotation.x = 1.1 + ring * 0.5;
      rg.rotation.z = ring * 0.7;
      this.holo.add(rg);
    }
    // projector base & light fan
    const ped = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.03, 0.64),
      mat(0x111a22, { roughness: 0.4, metalness: 0.5 }),
    );
    ped.position.set(0, 0.905, -1.15);
    g.add(ped);
    this.holoGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.4, 1.1),
      new THREE.MeshBasicMaterial({ color: 0x67d7e5, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
    );
    this.holoGlow.position.set(-0.05, 1.32, -1.15);
    g.add(this.holoGlow);

    /* ————— characters ————— */
    const zs = zhangSurfaceSkins();
    this.zhang = createFigure({ body: zs.body, clothes: zs.clothes, heightM: 1.86 });
    this.zhang.root.position.set(1.45, 0, -2.65);
    this.zhang.root.rotation.y = -0.12;
    g.add(this.zhang.root);
    const cs = changSkins();
    this.chang = createFigure({ body: cs.body, clothes: cs.clothes, heightM: 1.8 });
    this.chang.root.position.set(-2.2, 0, -2.72);
    this.chang.root.rotation.y = 0.16;
    g.add(this.chang.root);

    // background officers standing along the back wall
    const bgSpots: Array<[number, number, number, number]> = [
      [-5.05, -3.55, 0.26, 1.8],
      [-4.1, -3.6, 0.1, 1.76],
      [4.3, -3.6, -0.12, 1.82],
      [5.2, -3.55, -0.28, 1.78],
    ];
    bgSpots.forEach(([x, z, ry, hm], i) => {
      const os = officerUniformSkins(i, false);
      const f = createFigure({ body: os.body, clothes: os.clothes, heightM: hm, castShadow: false });
      f.root.position.set(x, 0, z);
      f.root.rotation.y = ry;
      g.add(f.root);
      this.officers.push(f);
    });

    /* ————— lights ————— */
    this.screenLightA = addPointLight(g, 0x63cfe3, 23, 10, [-1.9, 2.2, -3.4], { decay: 2 });
    this.screenLightB = addPointLight(g, 0x63cfe3, 20, 10, [2.1, 2.0, -3.4], { decay: 2 });
    addPointLight(g, 0x5ac8dc, 8, 5, [0, 1.6, -1.2], { decay: 2 });
    addDirLight(g, 0xffd8b4, 1.65, [2.5, 5.2, 6.5], [0, 1.25, -2.4]);
    addDirLight(g, 0x4d77b0, 0.55, [-6, 3, 4], [0, 1.3, -2.2]);
    addPointLight(g, 0xffbe86, 14, 9, [-0.8, 3.1, 0.2], { decay: 2 });
  }

  update(time: number): void {
    this.holo.rotation.y = time * 0.28;
    // scan bar sweeps the wall display
    const p = (time * 0.17) % 1;
    this.scanBar.position.y = 3.65 - p * 3.1;
    const flick = 0.94 + 0.06 * Math.sin(time * 8.7) * Math.sin(time * 2.3);
    this.screenMat.color.setScalar(flick);
    this.screenLightA.intensity = 23 * flick;
    this.screenLightB.intensity = 20 * flick;
    (this.holoGlow.material as THREE.MeshBasicMaterial).opacity = 0.055 + 0.02 * Math.sin(time * 3.2);
    this.holoGlow.lookAt(this.holoGlow.position.x, this.holoGlow.position.y + 1.2, 8);
  }
}

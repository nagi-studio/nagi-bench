// 仪象台机构的画面：每个可动部件的网格只读取对应刚体的位姿，自身没有任何动画。
import * as THREE from 'three';
import * as S from './spec.js';
import { surface } from './quality.js';
import { bevelTeeth } from './sim.js';
import { Kit, M, K, canvasTex, rand } from './kit.js';
const { WHEEL, SCOOP, FORK, BEAM, HOOK, TANK, CROWN, SHAFT, JACK, ARM, BEVEL } = S;
const TAU = Math.PI * 2, V = (a) => new THREE.Vector3(...a);

const waterMat = surface({ color: 0x3fb0cf, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.82, emissive: 0x0d5a78, emissiveIntensity: 0.45, clearcoat: 1, side: THREE.DoubleSide }, true);
const dropMat = surface({ color: 0x8fdcf0, roughness: 0.05, transparent: true, opacity: 0.88, emissive: 0x1f86a8, emissiveIntensity: 0.5, clearcoat: 1 }, true);
const glassMat = surface({ color: 0xf6e2bd, roughness: 0.2, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false });

/* 书法题牌：运行时用系统字体绘制 */
function plaque(text, { w = 128, h = 192, bg = '#f3e6c6', fg = '#7c1f16', size = 92 } = {}) {
  return surface({ roughness: 0.8, map: canvasTex(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(7, 7, w - 14, h - 14);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `700 ${size}px "Kaiti SC","STKaiti","KaiTi","AR PL UKai CN","Noto Serif CJK SC","Songti SC",serif`;
    [...text].forEach((ch, i) => g.fillText(ch, w / 2, h * ((i + 0.5) / text.length) + 4));
  }, false) });
}

/* 木人：站在原点，脚底 y=0，肩高约 1.05，面向 +z；right=false 时不画右臂（右臂属于物理刚体） */
function figure(kit, robe, x, y, z, s = 1, { left = true } = {}) {
  const P = (a) => [x + a[0] * s, y + a[1] * s, z + a[2] * s];
  kit.lathe([[0, 0], [0.24, 0], [0.215, 0.12], [0.165, 0.45], [0.135, 0.66], [0.17, 0.86], [0.175, 1.0], [0.11, 1.1], [0.05, 1.13], [0, 1.13]].map((q) => [q[0] * s, q[1] * s]), x, y, z, robe);
  kit.ring(0.13 * s, 0.158 * s, 0.05 * s, P([0, 0.66, 0]), 'y', M.black, 24);
  kit.ball(0.125 * s, ...P([0, 1.25, 0.01]), M.skin, 0.92, 1.06, 0.95);
  // 幞头：方顶软帽 + 两侧展脚
  kit.box(0.2 * s, 0.11 * s, 0.19 * s, ...P([0, 1.375, -0.012]), M.black).box(0.15 * s, 0.1 * s, 0.1 * s, ...P([0, 1.46, -0.045]), M.black);
  kit.box(0.5 * s, 0.022 * s, 0.035 * s, ...P([0, 1.4, -0.09]), M.black);
  for (const e of [-1, 1]) kit.ball(0.014 * s, ...P([e * 0.045, 1.265, 0.122]), M.black);
  kit.box(0.045 * s, 0.01 * s, 0.01 * s, ...P([0, 1.195, 0.121]), M.robeRed);
  kit.box(0.08 * s, 0.86 * s, 0.012 * s, ...P([0, 0.5, 0.185]), M.white, -0.09);
  if (left) kit.rod(P([-0.15, 1.0, 0.02]), P([-0.1, 0.72, 0.2]), 0.062 * s, robe, 0.05 * s).ball(0.045 * s, ...P([-0.08, 0.7, 0.225]), M.skin);
}

export class Machine {
  constructor(scene, sim) {
    this.sim = sim;
    this.root = new THREE.Group();
    scene.add(this.root);
    this.follow = []; // [Object3D, 刚体记录]
    this.buildWheel(); this.buildScoops(); this.buildEscapement(); this.buildTrain(); this.buildJacks(); this.buildSky(); this.buildWater(); this.buildFrame();
  }
  part(name) { // 与刚体同名的组
    const g = new THREE.Group(), e = this.sim.bodies.find((b) => b.name === name);
    this.root.add(g);
    this.follow.push([g, e.name]);
    return g;
  }

  buildWheel() {
    const k = new Kit(), g = this.part('wheel');
    for (const z of [-0.285, 0.285]) k.ring(1.455, 1.575, 0.06, [0, 0, z], 'z', K.wheel, 108).ring(0.8, 0.86, 0.045, [0, 0, z], 'z', K.wheel);
    for (let i = 0; i < 36; i++) {
      const a = Math.PI / 2 + i * WHEEL.pitch, c = Math.cos(a), s = Math.sin(a);
      k.rod([c * 0.2, s * 0.2, WHEEL.tipZ], [c * (WHEEL.tipOut - 0.02), s * (WHEEL.tipOut - 0.02), WHEEL.tipZ], WHEEL.tipRad, K.tips, WHEEL.tipRad, 8);
      k.ball(WHEEL.tipRad * 1.25, c * (WHEEL.tipOut - 0.022), s * (WHEEL.tipOut - 0.022), WHEEL.tipZ, K.hook);
      k.rod([c * 0.2, s * 0.2, 0.32], [c * 1.5, s * 1.5, 0.32], 0.02, K.wheel, 0.02, 6);
      k.rod([c * 1.55, s * 1.55, -0.3], [c * 1.55, s * 1.55, 0.3], 0.014, M.iron, 0.014, 6); // 壶轴
    }
    k.rod([0, 0, -0.42], [0, 0, 0.42], 0.24, K.wheel, 0.24, 28).rod([0, 0, -0.78], [0, 0, 1.13], 0.085, M.iron, 0.085, 20);
    k.ring(0.24, 0.27, 0.06, [0, 0, -0.36], 'z', M.bronze, 28).ring(0.24, 0.27, 0.06, [0, 0, 0.36], 'z', M.bronze, 28);
    // 地毂
    k.ring(0.5, 0.67, 0.1, [0, 0, 1.08], 'z', K.gear).ring(0.08, 0.17, 0.12, [0, 0, 1.08], 'z', K.gear, 24);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; k.bar([Math.cos(a) * 0.12, Math.sin(a) * 0.12, 1.08], [Math.cos(a) * 0.55, Math.sin(a) * 0.55, 1.08], 0.07, 0.07, K.gear); }
    for (let i = 0; i < CROWN.n; i++) {
      const a = ((i + 0.5) / CROWN.n) * TAU + Math.PI / 2, x = Math.cos(a) * CROWN.r, y = Math.sin(a) * CROWN.r;
      k.rod([x, y, CROWN.z0 - 0.05], [x, y, CROWN.z1 - 0.02], CROWN.rad, K.peg, CROWN.rad * 0.9, 12);
    }
    k.build(g);
  }

  buildScoops() {
    const P = SCOOP.poly, zh = SCOOP.halfZ, k = new Kit(), t = 0.012;
    const wall = (a, b, ext = 0) => { // 沿截面边的薄板
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = dy / L, ny = -dx / L;
      k.box(L + t + ext, t, zh * 2 + 0.02, (a[0] + b[0]) / 2 + (nx * t) / 2, (a[1] + b[1]) / 2 + (ny * t) / 2, 0, K.scoop, 0, 0, Math.atan2(dy, dx));
    };
    wall(P[0], P[1]); wall(P[1], P[2]); wall(P[2], P[3]); wall(P[4], P[0]);
    // 南侧实板；北侧（观众一侧）为透明剖面，只留边框
    const shape = new THREE.Shape(P.map((q) => new THREE.Vector2(...q)));
    k.add(new THREE.ExtrudeGeometry(shape, { depth: 0.014, bevelEnabled: false }), K.scoop, new THREE.Matrix4().makeTranslation(0, 0, zh));
    for (let i = 0; i < P.length - 1; i++) k.rod([...P[i], -zh], [...P[i + 1], -zh], 0.009, K.scoop, 0.009, 6);
    k.rod([...P[4], -zh], [...P[0], -zh], 0.009, K.scoop, 0.009, 6);
    for (const s of [-1, 1]) { // 壶耳与拨销
      k.bar([0, 0, s * (zh + 0.035)], [SCOOP.armX, 0, s * (zh + 0.035)], 0.022, 0.014, K.scoop);
      k.rod([SCOOP.armX, 0, s * (SCOOP.pinZ - SCOOP.pinHalf)], [SCOOP.armX, 0, s * (SCOOP.pinZ + SCOOP.pinHalf)], SCOOP.pinRad, K.scoop, SCOOP.pinRad, 10);
    }
    this.scoopMesh = new THREE.InstancedMesh(k.single(), K.scoop, 36);
    this.scoopGlass = new THREE.InstancedMesh(new THREE.ShapeGeometry(shape).translate(0, 0, -zh), glassMat, 36);
    for (const m of [this.scoopMesh, this.scoopGlass]) { m.frustumCulled = false; m.receiveShadow = true; this.root.add(m); }
    this.scoopMesh.castShadow = true;
    // 壶中水：每帧由物理里的液面多边形挤出
    this.waterGeo = new THREE.BufferGeometry();
    this.waterPos = new Float32Array(16 * 9 * 3 * 3 * 6);
    this.waterGeo.setAttribute('position', new THREE.BufferAttribute(this.waterPos, 3).setUsage(THREE.DynamicDrawUsage));
    this.waterMesh = new THREE.Mesh(this.waterGeo, waterMat.clone());
    this.waterMesh.material.flatShading = true;
    this.waterMesh.frustumCulled = false;
    this.root.add(this.waterMesh);
  }

  buildEscapement() {
    const sim = this.sim;
    { // 枢衡：格叉 + 枢权
      const k = new Kit(), L = FORK.len, h = FORK.halfT;
      for (const s of [-1, 1]) k.box(L - 0.02, h * 2, 0.044, -L / 2 - 0.01, 0, s * FORK.prongZ, K.fork);
      k.box(0.07, 0.05, 0.48, -0.05, 0, 0, K.fork).box(0.4, 0.05, 0.07, 0.14, 0.01, 0, K.fork);
      k.rod([0, 0, -0.36], [0, 0, 0.36], 0.02, M.iron);
      k.box(0.17, 0.2, 0.24, FORK.cwX + 0.02, FORK.cwY, 0, M.iron).box(0.19, 0.03, 0.26, FORK.cwX + 0.02, FORK.cwY + 0.06, 0, K.fork);
      k.rod([FORK.chainX, 0, -FORK.prongZ], [FORK.chainX, 0, FORK.chainZ - 0.03], 0.013, K.fork);
      k.build(this.part('fork'));
    }
    { // 天衡
      const k = new Kit();
      k.box(BEAM.left + BEAM.right, 0.085, 0.07, (BEAM.right - BEAM.left) / 2, 0, 0, K.beam);
      for (const x of [-BEAM.left, BEAM.right]) k.box(0.07, 0.11, 0.09, x, 0, 0, K.fork);
      k.box(0.12, 0.15, 0.12, 0.5, 0, 0, M.iron).rod([0, 0, -0.14], [0, 0, 0.14], 0.028, M.iron).ring(0.03, 0.07, 0.09, [0, 0, 0], 'z', K.fork, 20);
      k.rod([-BEAM.left, 0, 0], [-BEAM.left, 0, HOOK.z - BEAM.z], 0.012, M.iron);
      k.build(this.part('beam'));
    }
    { // 天关：鹅颈状挡杆，末端是圆柱挡销
      const k = new Kit(), [x, y] = sim.hookC;
      const pts = [[0, 0], [-0.06, 0.085], [-0.2, 0.105], [x, y + 0.075], [x, y]];
      for (let i = 0; i < pts.length - 1; i++) k.bar([...pts[i], 0], [...pts[i + 1], 0], 0.036, 0.05, K.hook).ball(0.022, ...pts[i + 1], 0, K.hook);
      k.rod([x, y, -0.07], [x, y, 0.07], HOOK.r, K.hook, HOOK.r, 14).rod([0, 0, -0.09], [0, 0, 0.12], 0.018, M.iron).ring(0.018, 0.045, 0.07, [0, 0, 0], 'z', K.hook, 18);
      k.rod([x, y + 0.05, 0], [x, y + 0.13, 0], 0.012, M.iron);
      k.build(this.part('hook'));
    }
    { // 天锁
      const k = new Kit(), t = sim.pawlTip;
      k.rod([0, 0, 0], t, 0.024, M.bronze, 0.017).ring(0.018, 0.045, 0.06, [0, 0, 0], 'z', M.bronze, 18).rod([0, 0, -0.08], [0, 0, 0.12], 0.018, M.iron);
      k.build(this.part('pawl'));
    }
    // 天条：链环沿两端连线排布
    const link = new THREE.TorusGeometry(0.02, 0.0062, 6, 12).scale(0.72, 1.35, 1);
    link.setAttribute('color', new THREE.BufferAttribute(new Float32Array(link.attributes.position.count * 3).fill(1), 3));
    this.links = new THREE.InstancedMesh(link, K.chain, 90);
    this.links.castShadow = true; this.links.frustumCulled = false;
    this.root.add(this.links);
  }

  buildTrain() {
    const k = new Kit(), sh = K.shaft;
    k.rod([0, 0.2, 0], [0, S.ARMIL.apex[1] + 0.78, 0], 0.062, sh, 0.062, 18);
    for (const [y0, y1, r, mat] of [[SHAFT.y0, SHAFT.y1, SHAFT.barRad, K.gear], [SHAFT.py0, SHAFT.py1, SHAFT.pinRad, K.gear]]) {
      for (const y of [y0 - 0.02, y1 + 0.02]) k.ring(0.06, SHAFT.r + 0.075, 0.05, [0, y, 0], 'y', mat, 40);
      const f = r === SHAFT.barRad ? -1 : 1;
      for (let i = 0; i < SHAFT.lanternN; i++) { const a = (i / SHAFT.lanternN) * TAU; k.rod([Math.sin(a) * SHAFT.r * f, y0, Math.cos(a) * SHAFT.r * f], [Math.sin(a) * SHAFT.r * f, y1, Math.cos(a) * SHAFT.r * f], r, K.peg, r, 12); }
    }
    for (const D of [S.GLOBE, S.ARMIL]) {
      const up = [0, D.shaftDir, 0], y = D.apex[1], h = D.shaftDir;
      for (const [p, q] of bevelTeeth(up, D.dir, BEVEL.a1, BEVEL.n1, 0)) k.rod([p[0], p[1] + y, p[2]], [q[0], q[1] + y, q[2]], BEVEL.rad, K.peg, BEVEL.rad, 8);
      k.rod([0, y + h * 0.42, 0], [0, y + h * 0.7, 0], 0.115, K.gear, 0.185, 20);
    }
    for (const y of [1, 5.6, 7.6]) k.ring(0.06, 0.1, 0.09, [0, y, 0], 'y', M.bronze, 24);
    k.build(this.part('shaft'));

    /* 昼夜机轮：齿圈 + 拨牙圈 + 上层报时牌木人 */
    const j = new Kit(), g = this.part('jack'), y = JACK.y;
    j.rod([0, 3.3, 0], [0, 7.5, 0], 0.075, sh, 0.075, 18);
    j.ring(0.88, 1.03, 0.09, [0, y, 0], 'y', K.jack, 90).ring(0.07, 0.17, 0.13, [0, y, 0], 'y', K.jack, 28);
    j.ring(1.03, 1.345, 0.035, [0, JACK.pegY0 - 0.025, 0], 'y', K.jack, 90).ring(0.07, 0.15, 0.1, [0, JACK.pegY0 - 0.02, 0], 'y', K.jack, 28);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU, s = Math.sin(a), c = Math.cos(a);
      j.bar([s * 0.12, y, c * 0.12], [s * 0.92, y, c * 0.92], 0.07, 0.06, K.jack).bar([s * 0.1, JACK.pegY0 - 0.025, c * 0.1], [s * 1.06, JACK.pegY0 - 0.025, c * 1.06], 0.06, 0.03, K.jack);
      j.rod([s * 0.96, y, c * 0.96], [s * 1.08, JACK.pegY0 - 0.03, c * 1.08], 0.02, K.jack);
    }
    for (let i = 0; i < JACK.n; i++) { const a = ((i + 0.5) / JACK.n) * TAU, x = Math.sin(a), z = -Math.cos(a); j.rod([x * 0.96, y, z * 0.96], [x * JACK.out, y, z * JACK.out], JACK.rad, K.gear, JACK.rad * 0.92, 10); }
    const pegs = (n, r, ph, mat) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU + ph, x = Math.sin(a) * r, z = Math.cos(a) * r; j.rod([x, JACK.pegY0 - 0.03, z], [x, JACK.pegY1, z], JACK.pegRad, mat, JACK.pegRad, 10).ball(JACK.pegRad * 1.02, x, JACK.pegY1 - 0.004, z, mat); } };
    pegs(JACK.drumN, JACK.drumR, 0, K.peg);
    pegs(JACK.hourN, JACK.hourR, JACK.hourPhase, K.peg);
    // 二层：十二时辰牌；三层：刻牌；四、五层：夜漏更筹
    const HOURS = '子丑寅卯辰巳午未申酉戌亥', KE = '初一二三四五六七';
    const ring = (y0, r, n, scale, robe, texts, off, w, h) => {
      j.ring(r - 0.12, r + 0.1, 0.03, [0, y0, 0], 'y', K.jack, 72);
      for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.3; j.bar([Math.sin(a) * 0.05, y0, Math.cos(a) * 0.05], [Math.sin(a) * r, y0, Math.cos(a) * r], 0.05, 0.03, K.jack); }
      const mats = texts.map((t) => plaque(t, w > 0.2 ? {} : { w: 96, h: 128, size: 64 }));
      for (let i = 0; i < n; i++) {
        const a = off - (i / n) * TAU, f = new THREE.Group(), fk = new Kit();
        figure(fk, robe, 0, 0, 0, scale, { left: false });
        fk.build(f);
        const card = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mats[i % mats.length]);
        card.position.set(0, scale * 0.66, scale * 0.27);
        f.add(card);
        f.position.set(Math.sin(a) * r, y0 + 0.015, Math.cos(a) * r);
        f.rotation.y = a;
        g.add(f);
      }
    };
    ring(4.98, 1.18, 12, 0.46, M.robeRed, [...HOURS], JACK.plaquePhase, 0.23, 0.33);
    ring(5.78, 1.1, 16, 0.4, M.robeGreen, [...KE], JACK.plaquePhase, 0.17, 0.24);
    ring(6.52, 1.0, 12, 0.36, M.robePurple, [...'一二三四五更'], JACK.plaquePhase, 0.15, 0.2);
    j.build(g);
  }

  buildJacks() {
    const sim = this.sim, stat = new Kit(), floor = 3.5, F = ARM.frontZ;
    const robes = { ring: M.robeRed, drum: M.robeGreen, bell: M.robePurple };
    for (const key in sim.arms) {
      const A = sim.arms[key], k = new Kit(), robe = robes[key];
      // 木人身体（静止），右臂在肩部与横轴相接
      figure(stat, robe, A.x - 0.13, floor, F - 0.02, 1.0);
      // 物理刚体：前端手臂 + 贯穿墙体的横轴 + 后端拨杆与摆锤
      const sx = 0, ux = Math.cos(A.rest), uy = Math.sin(A.rest);
      k.rod([sx, 0, F], [ux * 0.27, uy * 0.27, F], 0.068, robe, 0.06, 14).ball(0.07, 0, 0, F, robe).ball(0.047, ux * 0.3, uy * 0.3, F, M.skin);
      if (key === 'ring') k.rod([ux * 0.24, uy * 0.24, F], [A.hx, A.hy, F + 0.03], 0.018, M.woodLight).ball(0.028, A.hx, A.hy, F + 0.02, M.gold);
      else k.rod([ux * 0.2, uy * 0.2, F], [A.hx, A.hy, F], 0.017, M.woodLight).ball(0.06, A.hx, A.hy, F, key === 'drum' ? M.red : M.woodDark);
      k.rod([0, 0, A.z - 0.18], [0, 0, F], 0.02, K.tail, 0.02, 12);
      k.box(0.02, A.tail - 0.17, 0.05, 0, -(A.tail - 0.17) / 2, A.z, K.tail).box(0.024, 0.2, A.hz * 2, 0, -A.tail + 0.1, A.z, K.tail);
      const bx = (-A.hx * (ARM.head + (key === 'ring' ? 0.35 : 0))) / ARM.bob;
      k.rod([0, 0, A.z + 0.2], [bx, ARM.bobY, A.z + 0.2], 0.012, M.iron).ball(0.07, bx, ARM.bobY, A.z + 0.2, M.iron);
      k.build(this.part('arm_' + key));
    }
    { // 鼓与鼓架
      const [x, y, z] = sim.drumPos;
      stat.lathe([[0.17, -0.125], [0.205, -0.05], [0.21, 0], [0.205, 0.05], [0.17, 0.125]], x, y, z, M.red, 36);
      stat.rod([x, y + 0.118, z], [x, y + 0.13, z], 0.178, M.drumSkin, 0.178, 36).rod([x, y - 0.12, z], [x, y - 0.128, z], 0.178, M.drumSkin, 0.178, 36);
      for (let i = 0; i < 18; i++) for (const e of [-1, 1]) { const a = (i / 18) * TAU; stat.ball(0.011, x + Math.sin(a) * 0.182, y + e * 0.108, z + Math.cos(a) * 0.182, M.gold); }
      for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.78; stat.rod([x + Math.sin(a) * 0.17, y - 0.1, z + Math.cos(a) * 0.17], [x + Math.sin(a) * 0.2, floor, z + Math.cos(a) * 0.2], 0.016, M.woodDark); }
    }
    { // 钟：可摆动刚体；钟架静止
      const [x, y, z] = sim.bellPivot, k = new Kit(), R = sim.bellR;
      k.lathe([[0, -0.07], [0.06, -0.072], [0.115, -0.1], [0.145, -0.16], [0.155, -0.3], [0.165, -0.4], [R + 0.012, -0.46], [R - 0.012, -0.46], [0.13, -0.35]], 0, 0, 0, M.bronze, 40);
      for (const h of [-0.17, -0.27, -0.4]) k.ring(0.148, 0.175 - (h > -0.2 ? 0.02 : 0), 0.014, [0, h, 0], 'y', M.gold, 40);
      for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; k.ball(0.014, Math.sin(a) * 0.152, -0.22, Math.cos(a) * 0.152, M.gold); }
      k.rod([0, 0.02, 0], [0, -0.08, 0], 0.016, M.iron);
      k.build(this.part('bell'));
      stat.rod([x - 0.02, y + 0.03, z - 0.3], [x - 0.02, y + 0.03, z + 0.24], 0.028, M.red).rod([x, floor, z - 0.27], [x, y + 0.12, z - 0.27], 0.032, M.red).rod([x, floor, z + 0.24], [x, y + 0.12, z + 0.24], 0.026, M.red);
      const h = new Kit();
      h.lathe([[0, -0.03], [0.03, -0.035], [0.05, -0.075], [0.058, -0.14], [0.078, -0.18], [0.066, -0.18], [0.04, -0.1]], 0, 0, 0, M.gold, 24).ball(0.018, 0, -0.185, 0, M.iron).rod([0, 0, 0], [0, -0.04, 0], 0.01, M.iron);
      h.build(this.part('handbell'));
    }
    // 木人脚下的平台
    stat.box(3.1, 0.1, 0.86, 0.02, floor - 0.05, F + 0.02, M.woodLight).box(3.16, 0.05, 0.05, 0.02, floor - 0.06, F + 0.46, M.red);
    stat.build(this.root);
  }

  buildSky() {
    const u = new THREE.Vector3(1, 0, 0);
    const basis = (dir) => { const d = V(dir), w = new THREE.Vector3().crossVectors(d, u); return new THREE.Matrix4().makeBasis(u, d, w); };
    { // 浑象：星空球
      const D = S.GLOBE, g = this.part('globe'), k = new Kit(), up = [0, D.shaftDir, 0], d = D.dir;
      for (const [p, q] of bevelTeeth(d, up, BEVEL.a2, BEVEL.n2, 0.5)) k.rod(p, q, BEVEL.rad, K.peg, BEVEL.rad, 8);
      const at = (t) => d.map((q) => q * t);
      k.rod(at(0.34), at(0.56), 0.27, K.gear, 0.4, 32).rod(at(0.3), at(2.45), 0.035, M.iron);
      k.build(g);
      const tex = canvasTex(1024, 512, (c, w, h) => {
        const l = c.createLinearGradient(0, 0, 0, h);
        l.addColorStop(0, '#16324f'); l.addColorStop(0.5, '#1d4a6b'); l.addColorStop(1, '#122a44');
        c.fillStyle = l; c.fillRect(0, 0, w, h);
        c.fillStyle = 'rgba(190,220,240,.10)';
        for (let i = 0; i < 260; i++) { const x = rand() * w; c.beginPath(); c.ellipse(x, h / 2 + Math.sin((x / w) * TAU) * 110 + (rand() - 0.5) * 60, 26, 9, 0, 0, TAU); c.fill(); }
        c.strokeStyle = 'rgba(231,190,96,.75)'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke();
        c.beginPath(); for (let x = 0; x <= w; x += 8) c.lineTo(x, h / 2 + Math.sin((x / w) * TAU) * 66); c.stroke();
        c.lineWidth = 1; c.strokeStyle = 'rgba(231,190,96,.35)';
        for (let i = 0; i < 28; i++) { c.beginPath(); c.moveTo((i / 28) * w, 40); c.lineTo((i / 28) * w, h - 40); c.stroke(); }
        for (let n = 0; n < 60; n++) { // 星官连线
          let x = rand() * w, y = 60 + rand() * (h - 120);
          c.beginPath(); c.moveTo(x, y);
          const pts = [[x, y]];
          for (let i = 0; i < 2 + rand() * 4; i++) { x += (rand() - 0.5) * 70; y += (rand() - 0.5) * 50; c.lineTo(x, y); pts.push([x, y]); }
          c.strokeStyle = 'rgba(240,225,180,.55)'; c.lineWidth = 1.4; c.stroke();
          for (const p of pts) { c.fillStyle = rand() > 0.3 ? '#fff3cf' : '#ff9d7a'; c.beginPath(); c.arc(p[0], p[1], 2 + rand() * 2.6, 0, TAU); c.fill(); }
        }
      });
      const ball = new THREE.Mesh(new THREE.SphereGeometry(D.r, 48, 32), surface({ map: tex, roughness: 0.35, metalness: 0.25, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18 }));
      ball.applyMatrix4(basis(d)); ball.position.copy(V(at(D.dist)));
      ball.castShadow = true;
      g.add(ball);
      // 静止的地平圈与支座
      const s = new Kit(), c = V(D.apex).add(V(at(D.dist)));
      s.ring(D.r + 0.05, D.r + 0.17, 0.05, [c.x, c.y, c.z], 'y', M.red, 64).ring(D.r + 0.05, D.r + 0.08, 0.07, [c.x, c.y, c.z], 'y', M.gold, 64);
      for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.785; s.rod([c.x + Math.sin(a) * 0.84, c.y, c.z + Math.cos(a) * 0.84], [c.x + Math.sin(a) * 0.9, 7.62, c.z + Math.cos(a) * 0.9], 0.04, M.red); }
      s.build(this.root);
      this.globeC = c;
    }
    { // 浑仪：转动的三辰仪环 + 静止的六合仪环
      const D = S.ARMIL, g = this.part('armil'), k = new Kit(), up = [0, D.shaftDir, 0], d = D.dir, at = (t) => d.map((q) => q * t);
      for (const [p, q] of bevelTeeth(d, up, BEVEL.a2, BEVEL.n2, 0.5)) k.rod(p, q, BEVEL.rad, K.peg, BEVEL.rad, 8);
      k.rod(at(0.34), at(0.56), 0.27, K.gear, 0.4, 32).rod(at(0.3), at(D.dist - D.r + 0.06), 0.032, M.iron);
      k.build(g);
      const rings = new THREE.Group(), R = D.r - 0.09, tor = (r, w = 0.026) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, w, 10, 80), K.sky); m.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(m.geometry.attributes.position.count * 3).fill(1), 3)); m.castShadow = true; return m; };
      const a = tor(R), b = tor(R), eq = tor(R), ec = tor(R - 0.04, 0.02), v1 = tor(R - 0.14, 0.02);
      b.rotation.y = Math.PI / 2; eq.rotation.x = Math.PI / 2; ec.rotation.x = Math.PI / 2 - 0.41; v1.rotation.y = 0.8;
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, (R - 0.14) * 2, 12), M.gold); // 窥管
      tube.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(tube.geometry.attributes.position.count * 3).fill(1), 3));
      tube.rotation.set(0.75, 0, 0);
      const inner = new THREE.Group(); inner.rotation.y = 0.8 - Math.PI / 2; inner.add(tube);
      rings.add(a, b, eq, ec, v1, inner);
      rings.applyMatrix4(basis(d)); rings.position.copy(V(at(D.dist)));
      g.add(rings);
      const c = V(D.apex).add(V(at(D.dist))), s = new Kit();
      s.ring(D.r, D.r + 0.09, 0.05, [c.x, c.y, c.z], 'y', M.bronze, 80);
      s.add(new THREE.TorusGeometry(D.r + 0.05, 0.035, 10, 80), M.bronze, new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(c));
      for (let i = 0; i < 4; i++) { const t = (i / 4) * TAU + 0.785, sx = Math.sin(t), cz = Math.cos(t); s.rod([c.x + sx * 1.0, c.y, c.z + cz * 1.0], [c.x + sx * 1.02, 10.45, c.z + cz * 1.02], 0.05, M.bronze, 0.04).ball(0.075, c.x + sx * 1.0, c.y + 0.02, c.z + cz * 1.0, M.gold); }
      s.build(this.root);
      this.armilC = c;
    }
  }

  buildWater() {
    const N = this.sim.drops.length;
    this.dropMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), dropMat, N);
    this.dropMesh.frustumCulled = false;
    this.root.add(this.dropMesh);
    // 天池、平水壶、退水池：静止容器，朝北一侧透明可见水面
    const k = new Kit(), g = new Kit();
    const tank = (x, y, z, w, h, d, level) => {
      const t = 0.05;
      k.box(w, t, d, x, y - h / 2, z, M.woodDark).box(t, h, d, x - w / 2, y, z, M.wood).box(t, h, d, x + w / 2, y, z, M.wood).box(w, h, t, x, y, z + d / 2, M.wood);
      for (const s of [-1, 1]) for (const e of [-1, 1]) k.box(0.07, h + 0.08, 0.07, x + (s * w) / 2, y, z + (e * d) / 2, M.woodDark);
      k.box(w + 0.08, 0.05, 0.07, x, y + h / 2, z - d / 2, M.bronze).box(w + 0.08, 0.05, 0.07, x, y - h / 2, z - d / 2, M.bronze).box(0.06, 0.05, d, x - w / 2, y + h / 2, z, M.bronze).box(0.06, 0.05, d, x + w / 2, y + h / 2, z, M.bronze);
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.05, h - 0.04).rotateY(Math.PI).translate(x, y, z - d / 2), glassMat);
      this.root.add(pane);
      const lh = h * level, body = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, lh, d - 0.06).translate(x, y - h / 2 + 0.03 + lh / 2, z), waterMat);
      this.root.add(body);
    };
    this.tankA = [3.35, 3.34, 0.02];
    tank(3.35, 3.34, 0.02, 0.86, 0.6, 0.8, 0.72); // 平水壶
    tank(3.4, 4.7, 0.25, 1.0, 0.72, 1.0, 0.6); // 天池
    tank(0.35, 0.33, 0, 4.7, 0.42, 1.3, 0.72); // 退水池
    // 渴乌（出水曲管）
    const n = TANK.nozzle, curve = new THREE.CatmullRomCurve3([[2.95, 3.12, 0], [2.78, 3.08, 0], [2.62, 2.84, 0], [2.44, 2.64, 0], [2.24, 2.55, 0], [n[0] + 0.01, n[1], 0]].map(V));
    k.add(new THREE.TubeGeometry(curve, 30, 0.036, 12), M.bronze, null, 0.1, null).ring(0.034, 0.05, 0.05, [2.92, 3.115, 0], 'y', M.bronze, 20);
    // 天池 → 平水壶 补水；平水壶溢流管（使水面恒定）
    k.rod([3.22, 4.36, -0.02], [3.22, 4.12, -0.02], 0.045, M.bronze).rod([3.76, 3.5, 0.3], [3.86, 3.5, 0.3], 0.035, M.bronze).rod([3.86, 3.52, 0.3], [3.86, 0.4, 0.3], 0.035, M.bronze);
    this.fall = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.02, 0.66, 12, 1, true).translate(3.22, 3.8, -0.02), dropMat);
    this.root.add(this.fall);
    // 支架
    for (const [x, z] of [[2.98, -0.42], [3.84, -0.42], [2.98, 0.72], [3.84, 0.72]]) k.box(0.1, 5.2, 0.1, x, 2.6, z, M.woodDark);
    k.box(0.95, 0.08, 1.24, 3.41, 2.99, 0.15, M.woodDark).box(1.05, 0.08, 1.24, 3.41, 4.29, 0.15, M.woodDark);
    k.build(this.root);
    // 池面涟漪
    this.ripples = [];
    const rg = new THREE.RingGeometry(0.8, 1, 28).rotateX(-Math.PI / 2);
    for (let i = 0; i < 26; i++) {
      const m = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ color: 0xe8fbff, transparent: true, opacity: 0, depthWrite: false }));
      m.visible = false; m.userData.age = 9; this.root.add(m); this.ripples.push(m);
    }
    this.rip = 0;
  }

  buildFrame() { // 承重木架与轴承座（始终可见，保持稀疏，不遮挡机构）
    const k = new Kit(), D = M.woodDark;
    for (const z of [-0.62, 0.72]) { // 枢轮轴承：人字架
      const s = z < 0 ? 0.075 : 0.09;
      k.bar([-0.62, 0.1, z], [-0.05, WHEEL.y - 0.05, z], s, s, D).bar([0.62, 0.1, z], [0.05, WHEEL.y - 0.05, z], s, s, D).box(0.3, 0.2, 0.13, 0, WHEEL.y - 0.05, z, D).ring(0.085, 0.15, 0.15, [0, WHEEL.y, z], 'z', M.bronze, 28);
    }
    // 顶梁与吊架（天衡、天关、天锁的支点）
    const top = 5.62, zb = BEAM.z, by = BEAM.py;
    k.box(5.9, 0.15, 0.13, 0.1, top, zb + 0.12, D).box(0.17, 5.6, 0.17, -2.75, 2.8, zb + 0.12, D);
    for (const e of [-0.1, 0.1]) k.box(0.05, top - by + 0.06, 0.03, BEAM.px, (top + by) / 2, zb + e, D);
    k.box(0.09, 0.08, 0.26, BEAM.px, top - 0.02, zb, D);
    k.box(0.055, top - HOOK.py, 0.03, HOOK.px, (top + HOOK.py) / 2 - 0.02, HOOK.z + 0.1, D);
    const [px, py, pz] = this.sim.pawlPos;
    k.box(0.055, top - py, 0.03, px, (top + py) / 2 - 0.02, pz + 0.1, D);
    k.box(0.05, 0.035, 0.12, HOOK.px - 0.13, HOOK.py + 0.018, HOOK.z + 0.05, M.iron).box(0.17, 0.03, 0.03, HOOK.px - 0.06, HOOK.py + 0.018, HOOK.z + 0.1, M.iron);
    // 枢衡支座
    for (const z of [-0.32, 0.32]) k.box(0.09, FORK.py, 0.05, FORK.px, FORK.py / 2, z, D);
    k.box(0.1, 0.07, 0.7, FORK.px, 1.2, 0, D);
    // 天柱、机轮轴承
    k.lathe([[0, 0], [0.22, 0], [0.2, 0.12], [0.1, 0.2], [0, 0.2]], 0, 0.02, SHAFT.z, M.iron);
    k.box(1.7, 0.14, 0.2, 0, 3.24, JACK.z, D).lathe([[0, 0], [0.15, 0], [0.12, 0.07], [0, 0.07]], 0, 3.31, JACK.z, M.bronze);
    for (const x of [-0.8, 0.8]) k.box(0.13, 3.2, 0.13, x, 1.6, JACK.z, D);
    // 四角通柱
    for (const x of [-3.55, 4.2]) for (const z of [4.1]) k.box(0.2, 7.5, 0.2, x, 3.75, z, D);
    k.build(this.root);
  }

  /* ---------- 每帧：刚体位姿 → 网格 ---------- */
  setSim(sim) { this.sim = sim; }
  update(alpha, dt) {
    const sim = this.sim, m = new THREE.Matrix4(), q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    this.pose ||= {};
    for (const e of sim.bodies) {
      const o = (this.pose[e.name] ||= { p: new THREE.Vector3(), q: new THREE.Quaternion() });
      o.p.set(e.p0.x + (e.p1.x - e.p0.x) * alpha, e.p0.y + (e.p1.y - e.p0.y) * alpha, e.p0.z + (e.p1.z - e.p0.z) * alpha);
      o.q.copy(q0.copy(e.q0).slerp(q1.copy(e.q1), alpha));
    }
    for (const [g, n] of this.follow) { g.position.copy(this.pose[n].p); g.quaternion.copy(this.pose[n].q); }

    // 受水壶与壶中水
    const W = this.waterPos, Z = new THREE.Vector3(0, 0, 1);
    let w = 0;
    const put = (x, y, z) => { W[w++] = x; W[w++] = y; W[w++] = z; };
    for (const s of sim.scoops) {
      const o = this.pose['scoop' + s.i];
      q1.setFromAxisAngle(Z, s.a0);
      m.compose(o.p, q0.copy(o.q).multiply(q1), one);
      this.scoopMesh.setMatrixAt(s.i, m); this.scoopGlass.setMatrixAt(s.i, m);
      if (s.poly && s.poly.length > 2 && s.water > 0.05 && w < W.length - 9 * 40) {
        const c = Math.cos(s.ang), sn = Math.sin(s.ang), zh = SCOOP.halfZ - 0.006;
        const P = s.poly.map(([x, y]) => [o.p.x + x * c - y * sn, o.p.y + x * sn + y * c]);
        for (let i = 0; i < P.length; i++) {
          const a = P[i], b = P[(i + 1) % P.length];
          put(...a, -zh); put(...b, -zh); put(...b, zh); put(...a, -zh); put(...b, zh); put(...a, zh);
          if (i > 0 && i < P.length - 1) { put(...P[0], -zh); put(...b, -zh); put(...a, -zh); }
        }
      }
    }
    this.scoopMesh.instanceMatrix.needsUpdate = this.scoopGlass.instanceMatrix.needsUpdate = true;
    this.waterGeo.setDrawRange(0, w / 3);
    this.waterGeo.attributes.position.needsUpdate = true;

    // 水滴（刚体）：沿速度方向拉长
    const vel = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), sc = new THREE.Vector3();
    sim.drops.forEach((d, i) => {
      if (!d.on) { m.makeScale(0, 0, 0); this.dropMesh.setMatrixAt(i, m); return; }
      p.set(d.p0.x + (d.p1.x - d.p0.x) * alpha, d.p0.y + (d.p1.y - d.p0.y) * alpha, d.p0.z + (d.p1.z - d.p0.z) * alpha);
      vel.set(d.vel.x, d.vel.y, d.vel.z);
      const v = vel.length(), r = (d.kind ? 0.021 : 0.03) * Math.cbrt(d.m / 0.1);
      q0.setFromUnitVectors(up, v > 0.01 ? vel.divideScalar(v) : up);
      m.compose(p, q0, sc.set(r, r * (1 + v * (d.kind ? 0.55 : 0.4)), r));
      this.dropMesh.setMatrixAt(i, m);
      if (d.on && p.y < 0.52 && !d.rip) { d.rip = true; this.ripple(p.x, p.z); }
      if (p.y > 0.6) d.rip = false;
    });
    this.dropMesh.instanceMatrix.needsUpdate = true;
    for (const r of this.ripples) {
      r.userData.age += dt * 1.6; const a = r.userData.age;
      r.visible = a < 1;
      if (a < 1) { r.scale.setScalar(0.03 + a * 0.24); r.material.opacity = 0.65 * (1 - a) ** 1.5; }
    }

    // 铁链
    let n = 0;
    const A = new THREE.Vector3(), Bv = new THREE.Vector3(), dir = new THREE.Vector3(), world = (c, w, out) => out.set(...(w ? c.a2 : c.a1)).applyQuaternion(this.pose[c[w ? 'n2' : 'n1']].q).add(this.pose[c[w ? 'n2' : 'n1']].p);
    for (const [c, n1, n2] of [[sim.chainA, 'fork', 'beam'], [sim.chainB, 'beam', 'hook']]) {
      c.n1 = n1; c.n2 = n2;
      world(c, 0, A); world(c, 1, Bv);
      dir.subVectors(Bv, A); const L = dir.length(); dir.normalize();
      const cnt = Math.max(2, Math.round(c.len / 0.043)), bow = Math.sqrt(Math.max(0, c.len * c.len - L * L)) * 0.32;
      q0.setFromUnitVectors(up, dir);
      for (let i = 0; i < cnt && n < 90; i++) {
        const t = (i + 0.5) / cnt;
        p.copy(A).addScaledVector(dir, t * L); p.x += Math.sin(t * Math.PI) * bow;
        q1.setFromAxisAngle(up, (i % 2) * Math.PI / 2);
        m.compose(p, q1.premultiply(q0), one);
        this.links.setMatrixAt(n++, m);
      }
    }
    this.links.count = n;
    this.links.instanceMatrix.needsUpdate = true;
  }
  ripple(x, z) {
    const r = this.ripples[this.rip++ % this.ripples.length];
    r.position.set(x, 0.432 + (this.rip % 5) * 0.001, z); r.userData.age = 0;
  }
}

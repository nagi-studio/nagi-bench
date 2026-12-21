// 机械造型。每个刚体对应一个 Group，位姿每帧从物理引擎读取；此文件不含任何运动代码。
import * as THREE from 'three';
import { L, bevel } from '../layout.js';
import { Kit, Glow, MAT, TAU, box, cyl, ring, torus, sphere, lathe, figure, plaque, tex, rnd } from './kit.js';
import { quatFromY } from '../sim.js';

const RX = [Math.PI / 2, 0, 0];

export function buildMachine(scene, sim) {
  const parts = {};      // 刚体名 -> Object3D
  const glow = {};
  const G = (n) => (glow[n] ??= new Glow());
  const put = (name, kit, extra) => {
    const g = kit.build();
    if (extra) for (const e of [].concat(extra)) g.add(e);
    parts[name] = g; scene.add(g);
    return g;
  };
  const [wx, wy, wz] = L.WHEEL, zA = L.ZA, zB = L.ZB;

  // ================= 枢轮 =================
  {
    const k = new Kit(G('wheel')), g1 = new Kit(G('gear'));
    for (const z of [-0.215, 0.215]) {
      k.add('wood', ring(1.455, 1.55, 0.05, 108), [0, 0, z]);
      k.add('woodDark', ring(0.84, 0.90, 0.045, 72), [0, 0, z]);
      for (let i = 0; i < 18; i++) {
        const a = ((i + 0.5) * TAU) / 18, c = Math.cos(a), s = Math.sin(a);
        k.beam('woodLight', [0.16 * c, 0.16 * s, z], [1.47 * c, 1.47 * s, z], 0.045, 0.035);
      }
      k.add('woodDark', cyl(0.25, 0.25, 0.09, 28), [0, 0, z], RX);
      k.add('bronze', ring(0.25, 0.275, 0.095, 36), [0, 0, z]);
    }
    for (let i = 0; i < L.N; i++) {
      const a = Math.PI / 2 + (i * TAU) / L.N, c = Math.cos(a), s = Math.sin(a);
      // 止动铁销与托座
      k.add('iron', box(0.115, 0.03, 0.022), [1.59 * c, 1.59 * s, -0.245], [0, 0, a]);
      k.bar('iron', [L.PEG_R * c, L.PEG_R * s, -0.24], [L.PEG_R * c, L.PEG_R * s, zB - 0.10], L.PEG_r, 10);
      // 斗轴
      k.bar('iron', [L.HINGE_R * c, L.HINGE_R * s, -0.25], [L.HINGE_R * c, L.HINGE_R * s, 0.25], 0.012, 8);
    }
    k.bar('iron', [0, 0, -0.62], [0, 0, 1.52], 0.075, 24);
    k.add('bronze', cyl(0.10, 0.10, 0.05, 24), [0, 0, -0.60], RX);
    // 端面齿轮
    const gz = L.G1.z - wz - 0.17;
    g1.add('wood', ring(0.49, 0.71, 0.07, 72), [0, 0, gz]);
    g1.add('bronze', ring(0.705, 0.725, 0.075, 72), [0, 0, gz]);
    g1.add('woodDark', cyl(0.17, 0.17, 0.10, 24), [0, 0, gz], RX);
    for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; g1.beam('woodLight', [0.12 * Math.cos(a), 0.12 * Math.sin(a), gz], [0.52 * Math.cos(a), 0.52 * Math.sin(a), gz], 0.07, 0.05); }
    for (let i = 0; i < L.G1.n; i++) {
      const a = -Math.PI / 2 + (i * TAU) / L.G1.n, x = L.G1.r * Math.cos(a), y = L.G1.r * Math.sin(a);
      g1.bar('gold', [x, y, gz], [x, y, L.G1.z - wz + 0.06], L.G1.pr, 12);
      g1.add('gold', sphere(L.G1.pr, 12, 8), [x, y, L.G1.z - wz + 0.06]);
    }
    put('wheel', k, g1.build());
  }

  // ================= 36 只水斗（实例化） =================
  {
    const S = L.SCOOP, geo = {};
    const k = new Kit();
    const mx = (S.x0 + S.x1) / 2, w = S.x1 - S.x0, my = (S.y0 + S.y1) / 2, h = S.y1 - S.y0, t = 0.016;
    k.add('woodLight', box(w + 0.02, 0.02, S.hz * 2), [mx, S.y0 - 0.01, 0]);
    k.add('woodLight', box(t, h, S.hz * 2), [S.x0 - 0.004, my, 0]);
    k.add('horn', box(0.006, h, S.hz * 2), [S.x1, my, 0]);
    k.add('woodLight', box(w, h, t), [mx, my, S.hz]);
    // 朝镜头一侧用明角片，好看清斗里的水位
    k.add('horn', box(w, h, 0.006), [mx, my, -S.hz]);
    for (const y of [S.y0, S.y1]) k.add('bronze', box(w + 0.03, 0.014, 0.014), [mx, y, -S.hz]);
    for (const x of [S.x0, S.x1]) for (const e of [-1, 1]) k.add('bronze', box(0.014, h, 0.014), [x, my, e * S.hz]);
    k.add('bronze', box(0.014, 0.014, S.hz * 2), [S.x1, S.y0, 0]);
    k.add('bronze', box(0.014, 0.014, S.hz * 2), [S.x1, S.y1, 0]);
    k.add('bronze', box(0.014, 0.014, S.hz * 2), [S.x0, S.y1, 0]);
    // 内侧小配重
    k.add('iron', box(0.14, 0.03, 0.16), [-0.06, -0.015, 0]);
    k.add('iron', box(0.07, 0.07, 0.24), [-0.155, -0.01, 0]);
    // 铁拨牙
    k.bar('iron', [L.SPIN_X, 0, -S.hz], [L.SPIN_X, 0, zA - 0.075], 0.014, 10);
    const src = k.build();
    const g = new THREE.Group(), list = [];
    for (const m of src.children) {
      const im = new THREE.InstancedMesh(m.geometry, m.material, L.N);
      im.castShadow = !m.material.transparent; im.receiveShadow = !m.material.transparent; im.frustumCulled = false;
      if (!m.material.transparent) { im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(L.N * 3).fill(1), 3); }
      g.add(im); list.push(im);
    }
    scene.add(g); parts.scoops = list;
  }

  // ================= 格叉 · 枢衡 · 枢权 =================
  {
    const [fx, fy] = L.FORK_PIVOT, k = new Kit(G('fork'));
    const tip = L.FORK_TIP_X - fx, top = L.FORK_TOP_Y - fy;
    k.add('bronze', box(0.27, 0.036, 0.30), [tip + 0.135, top - 0.02, zA - 0.05]);
    k.beam('woodDark', [tip + 0.14, top - 0.035, zB], [0.62, 0.02, zB], 0.075, 0.07);
    k.add('bronze', cyl(0.055, 0.055, 0.12, 20), [0, 0, zB], RX);
    k.add('bronze', cyl(0.035, 0.035, 0.12, 16), [L.ROD_X - fx, 3.03 - fy, zB], RX);
    // 枢权
    k.bar('iron', [0.5, 0.02, zB], [0.5, -0.12, zB], 0.016, 8);
    k.add('iron', lathe([[0, 0], [0.12, 0], [0.135, 0.03], [0.12, 0.14], [0.05, 0.19], [0, 0.19]], 24), [0.5, -0.27, zB]);
    put('fork', k);
  }
  // ================= 天条 =================
  {
    const h = (L.BEAM_PIVOT[1] - 3.03) / 2, k = new Kit(G('rod'));
    k.bar('iron', [0, -h, 0], [0, h, 0], 0.017, 12);
    for (const s of [-1, 1]) k.add('bronze', torus(0.038, 0.015, 20, 8), [0, s * h, 0]);
    for (const y of [-0.45, 0, 0.45]) k.add('bronze', cyl(0.026, 0.026, 0.05, 12), [0, y, 0]);
    put('rod', k);
  }
  // ================= 天衡 · 天关 =================
  {
    const [bx, by] = L.BEAM_PIVOT, k = new Kit(G('beam')), gt = new Kit(G('gate')), ga = sim.gate;
    k.beam('red', [-1.28, 0.03, zB], [L.ROD_X - bx + 0.10, 0.0, zB], 0.10, 0.075);
    for (const x of [-1.1, -0.5, 0.5]) k.add('bronze', box(0.05, 0.112, 0.088), [x, 0.025 - x * 0.008, zB]);
    k.add('bronze', cyl(0.07, 0.07, 0.13, 24), [0, 0, zB], RX);
    // 天关：闸板
    const c = [ga.x - bx, ga.y - by];
    gt.add('bronze', box(ga.hw * 2, ga.hh * 2 + 0.02, 0.20), [c[0], c[1] + 0.01, zB], [0, 0, ga.ang]);
    gt.add('bronze', box(0.15, 0.05, 0.15), [c[0] + 0.02, c[1] + ga.hh + 0.02, zB], [0, 0, ga.ang]);
    put('beam', k, gt.build());
  }
  // ================= 右天锁 =================
  {
    const p = sim.pawl, k = new Kit(G('pawl'));
    k.add('iron', box(p.len, 0.034, 0.10), [Math.cos(p.ang) * p.len / 2, Math.sin(p.ang) * p.len / 2, zB], [0, 0, p.ang]);
    k.add('bronze', cyl(0.045, 0.045, 0.13, 18), [0, 0, zB], RX);
    put('pawl', k);
  }

  // ================= 天柱 =================
  const lanternWheel = (k, g, y, half, cap = 0.05) => {
    for (const s of [-1, 1]) {
      k.add('wood', ring(g.r - 0.10, g.r + 0.075, cap, 48), [0, y + s * (half + cap / 2 + 0.03), 0], RX);
      for (let i = 0; i < 4; i++) { const a = (i * TAU) / 4 + 0.4; k.beam('woodDark', [0.05 * Math.sin(a), y + s * (half + 0.05), 0.05 * Math.cos(a)], [(g.r - 0.06) * Math.sin(a), y + s * (half + 0.05), (g.r - 0.06) * Math.cos(a)], 0.05, 0.04); }
    }
  };
  {
    const k = new Kit(G('shaft')), y0 = L.SHAFT_Y;
    k.bar('red', [0, 1.45 - y0, 0], [0, 9.95 - y0, 0], 0.075, 24);
    for (const y of [1.5, 3.2, 4.4, 5.55, 6.2, 8.2, 9.05]) k.add('bronze', cyl(0.092, 0.092, 0.09, 24), [0, y - y0, 0]);
    const g2 = new Kit(G('lantern'));
    lanternWheel(g2, L.G2, L.G2.y - y0, 0.10);
    for (let i = 0; i < L.G2.n; i++) { const a = Math.PI + Math.PI / L.G2.n + (i * TAU) / L.G2.n; g2.bar('gold', [L.G2.r * Math.sin(a), L.G2.y - y0 - 0.15, L.G2.r * Math.cos(a)], [L.G2.r * Math.sin(a), L.G2.y - y0 + 0.15, L.G2.r * Math.cos(a)], L.G2.pr, 12); }
    const g3 = new Kit(G('pinion'));
    lanternWheel(g3, L.PIN, L.PIN.y - y0, 0.075);
    for (let i = 0; i < L.PIN.n; i++) { const a = (i * TAU) / L.PIN.n; g3.bar('gold', [L.PIN.r * Math.sin(a), L.PIN.y - y0 - 0.12, L.PIN.r * Math.cos(a)], [L.PIN.r * Math.sin(a), L.PIN.y - y0 + 0.12, L.PIN.r * Math.cos(a)], L.PIN.pr, 12); }
    const g4 = new Kit(G('bevel'));
    for (const c of [L.GLOBE, L.ARM]) {
      const g = bevel(c), y = g.apexY + g.h1 - y0;
      g4.add('wood', cyl(g.r1 - 0.05, g.r1 - 0.02, 0.07, 32), [0, y + 0.02, 0]);
      for (let i = 0; i < L.BEV.n1; i++) {
        const a = Math.PI + (i * TAU) / L.BEV.n1, d = [Math.sin(g.d1) * Math.sin(a), Math.cos(g.d1), Math.sin(g.d1) * Math.cos(a)];
        g4.add('gold', new THREE.CapsuleGeometry(L.BEV.pr, 0.10, 4, 10), [d[0] * g.M, g.apexY - y0 + d[1] * g.M, d[2] * g.M], quatFromY(d));
      }
    }
    put('shaft', k, [g2.build(), g3.build(), g4.build()]);
  }

  // ================= 浑象 / 浑仪 的从动锥轮 =================
  const drivenBevel = (k, center) => {
    const g = bevel(center), u = new THREE.Vector3(...g.axis), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), u);
    const off = (t) => [0, g.apexY + u.y * t - center[1], u.z * t - center[2]];
    k.add('wood', cyl(g.r2 - 0.03, g.r2 - 0.05, 0.06, 40), off(g.h2 + 0.02), q);
    for (let i = 0; i < L.BEV.n2; i++) {
      const a = ((i + 0.5) * TAU) / L.BEV.n2, c = Math.cos(a), s = Math.sin(a), sd = Math.sin(g.d2), cd = Math.cos(g.d2);
      const d = [sd * s, cd * g.axis[1] + sd * c * g.e1[1], cd * g.axis[2] + sd * c * g.e1[2]];
      k.add('gold', new THREE.CapsuleGeometry(L.BEV.pr, 0.10, 4, 10), [d[0] * g.M, g.apexY + d[1] * g.M - center[1], d[2] * g.M - center[2]], quatFromY(d));
    }
    return { g, u, q, off };
  };
  {
    const k = new Kit(G('globe')), { u, q } = drivenBevel(k, L.GLOBE), R = L.GLOBE_R;
    k.bar('iron', [0, -0.93 * u.y, -0.93 * u.z], [0, 0.95 * u.y, 0.95 * u.z], 0.03, 14);
    const m = new THREE.MeshStandardMaterial({ map: starMap(), roughness: 0.42, metalness: 0.15, envMapIntensity: 0.9, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.28 });
    m.emissiveMap = m.map;
    const ball = new THREE.Mesh(sphere(R, 64, 40), m);
    ball.quaternion.copy(q); ball.castShadow = ball.receiveShadow = true;
    k.add('gold', torus(R + 0.004, 0.010, 96, 6), [0, 0, 0], new THREE.Quaternion().copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0))));
    put('globe', k, ball);
  }
  {
    const k = new Kit(G('arm')), { u, q } = drivenBevel(k, L.ARM);
    const rot = (x, y, z) => new THREE.Quaternion().copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z)));
    k.bar('bronze', [0, -0.90 * u.y, -0.90 * u.z], [0, -0.70 * u.y, -0.70 * u.z], 0.03, 14);
    k.bar('bronze', [0, 0.70 * u.y, 0.70 * u.z], [0, 0.88 * u.y, 0.88 * u.z], 0.03, 14);
    const rr = (r, w, t) => ring(r - w / 2, r + w / 2, t, 96);
    k.add('gold', rr(0.70, 0.045, 0.05), [0, 0, 0], rot(0, 0, 0));
    k.add('gold', rr(0.70, 0.045, 0.05), [0, 0, 0], rot(0, Math.PI / 2, 0));
    k.add('bronze', rr(0.70, 0.04, 0.045), [0, 0, 0], rot(Math.PI / 2, 0, 0));            // 赤道
    k.add('gold', rr(0.665, 0.035, 0.06), [0, 0, 0], rot(Math.PI / 2 + 0.41, 0, 0));       // 黄道
    k.add('bronze', rr(0.55, 0.04, 0.05), [0, 0, 0], rot(0, 0.7, 0));                      // 四游环
    const v = new THREE.Vector3(0.35, 0.75, 0.55).normalize().multiplyScalar(0.55);
    k.bar('gold', [-v.x, -v.y, -v.z], [v.x, v.y, v.z], 0.026, 14);                          // 望筒
    k.bar('bronze', [0, -0.55 * u.y, -0.55 * u.z], [0, 0.55 * u.y, 0.55 * u.z], 0.012, 8);
    put('arm', k);
  }

  // ================= 昼夜机轮 =================
  {
    const k = new Kit(G('day')), y0 = L.PIN.y;
    const disc = (y, r0, r1, h = 0.05, mat = 'wood') => k.add(mat, ring(r0, r1, h, 84), [0, y - y0, 0], RX);
    const spokes = (y, r, n = 8, mat = 'woodLight') => { for (let i = 0; i < n; i++) { const a = (i * TAU) / n + 0.2; k.beam(mat, [0.06 * Math.sin(a), y - y0, 0.06 * Math.cos(a)], [r * Math.sin(a), y - y0, r * Math.cos(a)], 0.06, 0.045); } };
    k.bar('red', [0, 0.45 - y0, 0], [0, 5.55 - y0, 0], 0.07, 20);
    // 齿圈（与天柱拨轮啮合）
    const rg = new Kit(G('pinion'));
    rg.add('wood', ring(0.58, 0.72, 0.11, 72), [0, 0, 0], RX);
    for (let i = 0; i < L.RING.n; i++) {
      const a = Math.PI + ((i + 0.5) * TAU) / L.RING.n, d = [Math.sin(a), 0, Math.cos(a)];
      rg.bar('gold', [d[0] * 0.68, 0, d[2] * 0.68], [d[0] * (L.RING.r + 0.03), 0, d[2] * (L.RING.r + 0.03)], L.RING.pr, 12);
      rg.add('gold', sphere(L.RING.pr, 10, 8), [d[0] * (L.RING.r + 0.03), 0, d[2] * (L.RING.r + 0.03)]);
    }
    spokes(L.PIN.y, 0.62, 6);
    // 昼时钟鼓轮：拨牙分三层
    k.add('wood', ring(1.16, 1.27, 0.55, 96), [0, 0.94 - y0, 0], RX);
    disc(0.665, 1.05, 1.36, 0.04, 'woodDark'); disc(1.205, 1.05, 1.30, 0.03, 'woodDark');
    spokes(0.75, 1.2); spokes(1.12, 1.2);
    // 司辰轮
    const robes = ['robeRed', 'robeGreen', 'robePurple'];
    const floors = [[2.70, 12, 0.62, 1.06], [3.62, 16, 0.50, 1.06], [4.42, 16, 0.44, 1.06], [5.14, 12, 0.42, 1.06]];
    for (const [y, n, s, r] of floors) {
      disc(y - 0.03, 0.80, 1.2, 0.05); spokes(y - 0.03, 1.0);
      for (let i = 0; i < n; i++) { const a = ((i + 0.35) * TAU) / n; figure(k, [r * Math.sin(a), y - y0, r * Math.cos(a)], s, robes[(i + (n === 16 ? 1 : 0)) % 3], a); }
    }
    const pins = new Kit(G('pins'));
    const sets = { bell: sim.params.pinsBell, drum: sim.params.pinsDrum, chime: sim.params.pinsChime };
    for (const s of L.STRIKERS) for (const deg of sets[s.name]) {
      const a = (deg * Math.PI) / 180, d = [Math.sin(a), 0, Math.cos(a)], y = s.row - y0;
      pins.bar('gold', [d[0] * 1.2, y, d[2] * 1.2], [d[0] * s.R, y, d[2] * s.R], 0.018, 12);
      pins.add('gold', sphere(0.024, 10, 8), [d[0] * s.R, y, d[2] * s.R]);
    }
    const extra = [rg.build(), pins.build()];
    // 时辰牌
    const HOURS = '子丑寅卯辰巳午未申酉戌亥';
    const mk = (y, n, s, r, label, size, w, h) => {
      for (let i = 0; i < n; i++) {
        const a = ((i + 0.35) * TAU) / n;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: plaque(label(i), { w: 128, h: 208, size, dir: 'v' }), roughness: 0.8, envMapIntensity: 0.4 }));
        const rr = r + 0.21 * s + 0.02;
        m.position.set(rr * Math.sin(a), y - y0 + 0.40 * s, rr * Math.cos(a)); m.rotation.y = a; m.castShadow = true;
        extra.push(m);
      }
    };
    mk(2.70, 12, 0.62, 1.06, (i) => HOURS[(12 - i + 9) % 12] + (i % 2 ? '正' : '初'), 84, 0.17, 0.27);
    mk(3.62, 16, 0.50, 1.06, (i) => '一二三四五六七八'[(16 - i) % 8] + '刻', 84, 0.14, 0.22);
    put('day', k, extra);
  }

  // ================= 报时木人（手臂是刚体，身子固定在台上） =================
  const still = new Kit();
  for (const s of L.STRIKERS) {
    const A = L.ARM_LEN, mz = L.MALLET_Z, k = new Kit(G('arms')), t = new Kit(G('tails'));
    const li = ((s.lift ?? 0) * Math.PI) / 180, ax = -A * Math.cos(li), ay = A * Math.sin(li), tl = L.HINGE_Y - s.tip;
    const dx = Math.cos(li), dy = Math.sin(li);
    const robe = { bell: 'robeGreen', drum: 'robeRed', chime: 'robePurple' }[s.name];
    // 袖、手、槌
    k.bar(robe, [0.02, 0, mz], [-0.15 * dx, 0.15 * dy, mz], 0.040, 14, 0.052);
    k.bar('skin', [-0.14 * dx, 0.14 * dy, mz], [-0.20 * dx, 0.20 * dy, mz], 0.024, 10);
    k.add('skin', sphere(0.032, 12, 8), [-0.205 * dx, 0.205 * dy, mz]);
    k.bar('iron', [0, 0, -0.02], [0, 0, mz], 0.016, 10);
    if (s.name === 'chime') {
      k.bar('wood', [-0.17, 0, mz], [ax - 0.01, 0, mz], 0.014, 10);
    } else {
      k.bar('wood', [-0.17 * dx, 0.17 * dy, mz], [ax, ay, mz], 0.013, 10);
      k.add('redDark', cyl(0.044, 0.044, 0.09, 18), [ax, ay, mz], [0, 0, s.name === 'bell' ? Math.PI / 2 - li * 0 : 0]);
    }
    // 拨尾：被机轮拨牙推动的那一头
    t.bar('gold', [0, 0, 0], [0, -tl + 0.10, 0], 0.012, 10);
    t.add('gold', box(0.024, 0.26, 0.06), [0, -tl + 0.13, 0]);
    put('arm_' + s.name, k, t.build());
    // 固定的身子
    const z = L.DAY_Z + s.zr;
    figure(still, [s.x + 0.035, 1.34, z + 0.085], 0.60, robe, 0);
  }
  {
    // 鼓
    const s = L.STRIKERS[1], x = s.x - L.ARM_LEN, z = L.DAY_Z + s.zr + L.MALLET_Z, top = L.HINGE_Y - 0.045;
    still.add('red', lathe([[0.135, -0.12], [0.16, -0.06], [0.17, 0], [0.16, 0.06], [0.135, 0.12]], 32), [x, top - 0.12, z]);
    still.add('hide', cyl(0.137, 0.137, 0.004, 32), [x, top - 0.001, z]);
    for (let i = 0; i < 18; i++) { const a = (i * TAU) / 18; still.add('gold', sphere(0.011, 8, 6), [x + 0.143 * Math.cos(a), top - 0.018, z + 0.143 * Math.sin(a)]); still.add('gold', sphere(0.011, 8, 6), [x + 0.143 * Math.cos(a), top - 0.222, z + 0.143 * Math.sin(a)]); }
    for (let i = 0; i < 4; i++) { const a = (i * TAU) / 4 + 0.78; still.bar('woodDark', [x + 0.16 * Math.cos(a), 1.34, z + 0.16 * Math.sin(a)], [x + 0.12 * Math.cos(a), top - 0.2, z + 0.12 * Math.sin(a)], 0.014, 8); }
    // 铃臂托
    const c = L.STRIKERS[2], cx = c.x - L.ARM_LEN + 0.1, cz = L.DAY_Z + c.zr + L.MALLET_Z;
    still.bar('woodDark', [cx, 1.34, cz], [cx, L.HINGE_Y - 0.05, cz], 0.014, 10);
    still.add('woodDark', box(0.07, 0.025, 0.09), [cx, L.HINGE_Y - 0.035, cz]);
    // 钟架
    const b = sim.B.bell.translation();
    for (const e of [-1, 1]) still.bar('redDark', [b.x + 0.0, 1.34, b.z + e * 0.15], [b.x, b.y + 0.03, b.z + e * 0.15], 0.018, 10);
    still.add('redDark', box(0.05, 0.045, 0.42), [b.x, b.y + 0.03, b.z]);
    const bell = new Kit(G('bells'));
    bell.bar('iron', [0, 0, 0], [0, -0.09, 0], 0.012, 8);
    bell.add('bronze', lathe([[0, -0.075], [0.03, -0.078], [0.07, -0.10], [0.082, -0.16], [0.088, -0.25], [0.105, -0.32], [0.098, -0.325], [0.08, -0.25], [0, -0.12]], 32));
    for (const y of [-0.15, -0.22, -0.28]) bell.add('gold', torus(0.086 + (y < -0.25 ? 0.007 : 0), 0.005, 32, 6), [0, y, 0], RX);
    put('bell', bell);
    const hb = new Kit(G('bells'));
    hb.bar('wood', [0, 0.01, 0], [0, -0.05, 0], 0.012, 8);
    hb.add('gold', lathe([[0, -0.045], [0.022, -0.05], [0.04, -0.08], [0.046, -0.13], [0.062, -0.165], [0.055, -0.168], [0.04, -0.13], [0, -0.07]], 24));
    hb.add('iron', sphere(0.016, 10, 8), [0, -0.165, 0]);
    put('handbell', hb);
  }
  scene.add(still.build());

  // ================= 位姿同步：只读物理结果，在相邻两步之间插值 =================
  const qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), m4 = new THREE.Matrix4(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  const baseQ = Array.from({ length: L.N }, (_, i) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), (i * TAU) / L.N));
  const col = new THREE.Color(), white = new THREE.Color(1, 1, 1), hot = new THREE.Color(3.2, 1.35, 0.35);
  function pose(T, a) {
    const { p, c } = T;
    v.set(p[0] + (c[0] - p[0]) * a, p[1] + (c[1] - p[1]) * a, p[2] + (c[2] - p[2]) * a);
    qa.set(p[3], p[4], p[5], p[6]); qb.set(c[3], c[4], c[5], c[6]);
    qa.slerp(qb, a);
  }
  const names = Object.keys(parts).filter((n) => n !== 'scoops');
  function sync(s, alpha, scoopGlow = 0) {
    for (const n of names) { pose(s.T[n], alpha); parts[n].position.copy(v); parts[n].quaternion.copy(qa); }
    const cur = ((Math.round(-s.st.wheelAngle / (TAU / L.N)) % L.N) + L.N) % L.N;
    for (let i = 0; i < L.N; i++) {
      pose(s.T['scoop' + i], alpha);
      qa.multiply(baseQ[i]);
      m4.compose(v, qa, one);
      const k = i === cur ? scoopGlow : 0;
      col.copy(white).lerp(hot, k * 0.6);
      for (const im of parts.scoops) { im.setMatrixAt(i, m4); if (im.instanceColor) im.setColorAt(i, col); }
    }
    for (const im of parts.scoops) { im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }
    parts.currentScoop = cur;
  }
  return { parts, glow, sync };
}

// 浑象星图：赤经—赤纬展开，运行时绘制
function starMap() {
  const c = document.createElement('canvas'); c.width = 1536; c.height = 768;
  const g = c.getContext('2d'), W = c.width, H = c.height;
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1a3a5c'); gr.addColorStop(0.5, '#122a49'); gr.addColorStop(1, '#0c1d36');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(214,170,84,0.35)'; g.lineWidth = 1.5;
  for (let i = 0; i < 28; i++) { const x = (i / 28) * W; g.beginPath(); g.moveTo(x, H * 0.14); g.lineTo(x, H * 0.92); g.stroke(); }
  g.strokeStyle = 'rgba(235,195,110,0.85)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
  g.strokeStyle = 'rgba(224,110,70,0.9)'; g.beginPath();
  for (let x = 0; x <= W; x += 8) g.lineTo(x, H / 2 - Math.sin((x / W) * TAU) * H * 0.13); g.stroke();
  // 银河
  for (let i = 0; i < 2600; i++) { const x = rnd() * W, y = H / 2 + Math.sin((x / W) * TAU + 1.2) * H * 0.30 + (rnd() + rnd() + rnd() - 1.5) * 90; g.fillStyle = `rgba(200,215,235,${rnd() * 0.22})`; g.fillRect(x, y, 2, 2); }
  const star = (x, y, r) => { g.fillStyle = 'rgba(255,232,170,0.25)'; g.beginPath(); g.arc(x, y, r * 2.1, 0, TAU); g.fill(); g.fillStyle = '#ffe9b0'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  // 连线成“星官”
  for (let k = 0; k < 66; k++) {
    let x = rnd() * W, y = H * (0.14 + rnd() * 0.72); const n = 3 + Math.floor(rnd() * 5);
    g.strokeStyle = 'rgba(255,226,160,0.6)'; g.lineWidth = 2; const pts = [];
    for (let i = 0; i < n; i++) { pts.push([x, y]); const a = rnd() * TAU; x += Math.cos(a) * (22 + rnd() * 30); y += Math.sin(a) * (18 + rnd() * 22); }
    g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.stroke();
    pts.forEach(([a, b]) => star(a, b, 3 + rnd() * 2.6));
  }
  return tex(c, { repeat: true });
}

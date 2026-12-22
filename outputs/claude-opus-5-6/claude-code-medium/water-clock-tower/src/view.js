// 画面:每一帧只"读取"物理刚体的位姿来摆放模型,从不反向改写机件
import * as THREE from 'three';
import * as L from './layout.js';
import { solveWater } from './water.js';
import { LITE } from './env.js';
import { Part, box, cyl, ball, hoop, torus, slab, at, rod, mat, textPlane, starTexture, mountainTexture, COL, INK } from './kit.js';

const PI = Math.PI, TAU = PI * 2;
const yz = (phi, r, x) => [x, r * Math.sin(phi), r * Math.cos(phi)];

export class View {
  constructor(machine) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xdccba6);
    this.scene.fog = new THREE.Fog(COL.silk, 26, 62);
    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.links = [];
    this.glow = {};
    this.dummy = new THREE.Object3D();
    this.light();
    this.landscape();
    this.building();
    this.wheel();
    this.escapement();
    this.train();
    this.globe();
    this.pagoda();
    this.waterMeshes();
    this.bind(machine);
  }

  // 可高亮的材质:讲到哪一件,就让哪一件泛起朱砂色的光
  gm(name, kind, color, opt) {
    const m = mat(kind, color, opt);
    m.emissive = new THREE.Color(name === 'globe' ? 0x8a6420 : 0xff5a1e); m.emissiveIntensity = 0;
    (this.glow[name] ??= { v: 0, target: 0, mats: [] }).mats.push(m);
    return m;
  }

  light() {
    this.scene.add(new THREE.HemisphereLight(0xfff4de, 0xa58a68, 1.75));
    const s = (this.sun = new THREE.DirectionalLight(0xfff0d2, 2.5));
    s.position.set(-9, 12, 13); s.target.position.set(-0.4, 3.6, 0.4);
    s.castShadow = true; s.shadow.mapSize.set(LITE ? 1024 : 2048, LITE ? 1024 : 2048);
    const c = s.shadow.camera;
    c.left = -8; c.right = 8; c.top = 8.5; c.bottom = -7; c.near = 4; c.far = 36;
    s.shadow.bias = -0.0006; s.shadow.normalBias = 0.02; s.shadow.radius = 4;
    this.scene.add(s, s.target);
    const f = new THREE.DirectionalLight(0xcfe3e8, 0.5);
    f.position.set(8, 5, 6); this.scene.add(f);
  }

  landscape() {
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(55, 55, 34, 48, 1, true),
      new THREE.MeshBasicMaterial({ map: mountainTexture(), side: THREE.BackSide, fog: false }));
    sky.material.map.repeat.set(2, 1); sky.position.y = 11.5;
    this.scene.add(sky);
    const g = new THREE.Mesh(new THREE.CircleGeometry(56, 48), mat('plain', 0xe6d8bb));
    g.rotation.x = -PI / 2; g.position.y = -0.62; g.receiveShadow = true;
    this.scene.add(g);
    // 台基
    const p = new Part({ ink: 0.4 }), st = mat('stone', COL.stone), st2 = mat('stone', 0xcfc6b0);
    p.add(st, at(box(9.6, 0.4, 8.2), -0.3, -0.42, 0.6)).add(st2, at(box(9.0, 0.24, 7.6), -0.3, -0.12, 0.6));
    for (let i = 0; i < 3; i++) p.add(st, at(box(1.8, 0.14, 0.32), 1.9, -0.55 + i * 0.16, 5.15 - i * 0.24));
    p.build(this.root);
    // 两位士人,提示台的高度
    this.person(4.75, 3.4, -2.4, 0x35605f, 1.72);
    this.person(5.45, 3.0, -2.0, 0x8d4a35, 1.66);
  }
  person(x, z, ry, color, h) {
    const p = new Part({ ink: 0.35 });
    this.figureInto(p, mat('plain', color), h / 0.78);
    const g = p.build(this.root); g.position.set(x, -0.62, z); g.rotation.y = ry;
  }
  // 宋人衣冠:袍、腰带、头、幞头。总高 0.78(肩 0.56)
  figureInto(p, robe, s = 1, x = 0, y = 0, z = 0, ry = 0, n = 12) {
    const T = (g, dx, dy, dz) => { g.scale(s, s, s); return at(at(g, dx * s, dy * s, dz * s), x, y, z, 0, ry, 0); };
    const skin = (this.skin ??= mat('plain', 0xe9c29a)), blk = (this.blk ??= mat('plain', 0x2a2628)), belt = (this.belt ??= mat('plain', 0xd9b25a));
    p.add(robe, T(cyl(0.075, 0.15, 0.34, n), 0, 0.17, 0), 0);
    p.add(robe, T(cyl(0.085, 0.08, 0.22, n), 0, 0.45, 0), 0);
    p.add(robe, T(ball(0.088, n), 0, 0.545, 0), 0);
    p.add(belt, T(cyl(0.084, 0.084, 0.03, n), 0, 0.345, 0), 0);
    p.add(skin, T(ball(0.07, n + 2), 0, 0.665, 0.008), 0);
    p.add(blk, T(cyl(0.062, 0.074, 0.06, n), 0, 0.725, -0.004), 0);
    p.add(blk, T(box(0.075, 0.06, 0.055), 0, 0.765, -0.03), 0);
    p.add(blk, T(box(0.26, 0.016, 0.02), 0, 0.715, -0.065), 0);
  }

  building() {
    const lac = mat('wood', COL.lacquer), tim = mat('wood', COL.timber), dark = mat('wood', 0x8d5c38), wall = mat('wood', COL.wall);
    const X0 = -3.95, X1 = 3.35, Z0 = -2.5, Z1 = 3.75, ZC = 1.35, CX = (X0 + X1) / 2;
    // 剖开后保留的骨架
    const k = new Part({ ink: 0.45 });
    for (const x of [X0, -0.3 - 1.2, 0.95, X1]) {
      k.add(lac, at(cyl(0.13, 0.15, 8.4, 14), x, 4.2, Z0));
      k.add(mat('stone', COL.stone), at(cyl(0.2, 0.24, 0.14, 14), x, 0.07, Z0));
    }
    for (const y of [0.12, 2.9, 5.3, 8.3]) k.add(lac, at(box(X1 - X0 + 0.3, 0.2, 0.16), CX, y, Z0 + 0.02));
    for (const x of [X0, X1]) for (const y of [5.3, 8.3]) k.add(lac, at(box(0.16, 0.2, ZC - Z0), x, y, (ZC + Z0) / 2));
    // 后墙竖板
    const n = 26;
    for (let i = 0; i < n; i++) {
      const w = (X1 - X0) / n;
      k.add(wall, at(box(w - 0.015, 8.1, 0.05), X0 + (i + 0.5) * w, 4.2, Z0 - 0.1), 60);
    }
    // 楼板
    for (let i = 0; i < 9; i++) {
      const w = (ZC - Z0) / 9, z = Z0 + (i + 0.5) * w;
      k.add(tim, at(box(X1 - X0, 0.09, w - 0.01), CX, 5.45, z), 60);
      k.add(tim, at(box(X1 - X0 + 0.5, 0.1, w - 0.01), CX, 8.46, z), 60);
    }
    for (const x of [X0, X1]) k.add(lac, at(cyl(0.13, 0.13, 3.1, 14), x, 6.9, ZC - 0.1));
    k.add(lac, at(cyl(0.13, 0.15, 5.4, 14), X1, 2.7, ZC - 0.1)); // 左前柱剖去,免得挡住枢轮
    this.railing(k, lac, X0 - 0.2, X1 + 0.2, Z0 - 0.15, ZC, 8.5, true);
    k.build(this.root);

    // 外壳:开场是完整的楼,随后淡去,露出内部
    const sh = new Part({ ink: 0.5, cast: false });
    const swall = mat('wood', COL.wall), slac = mat('wood', COL.lacquer), sdark = mat('wood', 0x7b4a2c), stim = mat('wood', COL.timber), stile = mat('plain', COL.tile);
    for (let i = 0; i < 30; i++) {
      const w = (X1 - X0) / 30, x = X0 + (i + 0.5) * w;
      const door = Math.abs(x - 1.9) < 0.75;
      sh.add(swall, at(box(w - 0.012, door ? 5.7 : 8.1, 0.07), x, door ? 5.55 : 4.35, Z1), 60);
    }
    for (let i = 0; i < 26; i++) {
      const w = (Z1 - Z0) / 26, z = Z0 + (i + 0.5) * w;
      for (const x of [X0, X1]) sh.add(swall, at(box(0.07, 8.1, w - 0.012), x, 4.35, z), 60);
    }
    for (const x of [X0, -1.55, 0.95, X1]) sh.add(slac, at(cyl(0.14, 0.17, 8.5, 14), x, 4.25, Z1 + 0.06));
    for (const y of [0.3, 2.9, 5.45, 8.3]) {
      if (y > 0.5) sh.add(slac, at(box(X1 - X0 + 0.4, 0.2, 0.16), CX, y, Z1 + 0.1));
      sh.add(slac, at(box(0.16, 0.2, Z1 - Z0), X0 - 0.07, y, (Z1 + Z0) / 2)).add(slac, at(box(0.16, 0.2, Z1 - Z0), X1 + 0.07, y, (Z1 + Z0) / 2));
    }
    for (const s of [0, 1]) sh.add(sdark, at(box(0.09, 0.36, Z1 - Z0), s ? X1 : X0, 0.18, (Z0 + Z1) / 2));
    sh.add(sdark, at(box(4.9, 0.36, 0.09), -1.45, 0.18, Z1)).add(sdark, at(box(0.75, 0.36, 0.09), 3.02, 0.18, Z1));
    // 门与格窗
    sh.add(sdark, at(box(0.7, 2.5, 0.06), 1.53, 1.35, Z1 + 0.01)).add(sdark, at(box(0.7, 2.5, 0.06), 2.27, 1.35, Z1 + 0.01));
    for (const x of [-2.75, -0.3, 2.15]) {
      sh.add(sdark, at(box(1.3, 1.5, 0.05), x, 6.9, Z1 + 0.05));
      for (let i = 0; i < 7; i++) sh.add(slac, at(box(0.05, 1.5, 0.05), x - 0.6 + i * 0.2, 6.9, Z1 + 0.1));
      for (let i = 0; i < 4; i++) sh.add(slac, at(box(1.3, 0.05, 0.05), x, 6.2 + i * 0.47, Z1 + 0.1));
    }
    // 腰檐
    for (const [y, o] of [[5.62, 0.75], [2.98, 0.0]]) if (o) {
      const roof = (len, x, z, ry) => { const g = box(len, 0.07, o * 1.2); sh.add(stile, at(at(g, 0, 0, o * 0.5, 0.5, 0, 0), x, y, z, 0, ry, 0)); };
      roof(X1 - X0 + 1.4, CX, Z1 + 0.05, 0); roof(Z1 - Z0 + 1.3, X0 - 0.05, (Z0 + Z1) / 2, -PI / 2); roof(Z1 - Z0 + 1.3, X1 + 0.05, (Z0 + Z1) / 2, PI / 2);
    }
    sh.add(stim, at(box(X1 - X0 + 0.5, 0.1, Z1 - ZC + 0.2), CX, 8.46, (Z1 + ZC) / 2 + 0.1));
    this.railing(sh, slac, X0 - 0.2, X1 + 0.2, ZC, Z1 + 0.15, 8.5, false);
    this.shell = sh.build(this.root);
    this.shellMats = [...sh.mats, sh.lineMat];
    for (const m of this.shellMats) { m.userData.o = m.opacity; m.transparent = true; }
    this.pavilion();
  }
  railing(p, m, x0, x1, z0, z1, y, back) {
    const post = (x, z) => p.add(m, at(box(0.07, 0.55, 0.07), x, y + 0.27, z));
    const bar = (x, z, lx, lz) => { for (const h of [0.2, 0.5]) p.add(m, at(box(lx || 0.05, 0.05, lz || 0.05), x, y + h, z)); };
    const nx = 7, nz = 4;
    for (let i = 0; i <= nx; i++) post(x0 + ((x1 - x0) * i) / nx, back ? z0 : z1);
    for (let i = back ? 1 : 0; i <= nz; i++) { const z = z0 + ((z1 - z0) * i) / nz; post(x0, z); post(x1, z); }
    bar((x0 + x1) / 2, back ? z0 : z1, x1 - x0, 0); bar(x0, (z0 + z1) / 2, 0, z1 - z0); bar(x1, (z0 + z1) / 2, 0, z1 - z0);
  }
  pavilion() {
    // 台顶:浑仪与遮盖它的屋顶
    const lac = mat('wood', COL.lacquer), tile = mat('plain', COL.tile), bz = mat('metal', COL.bronze);
    const cx = -0.3, cz = -0.5, y = 8.5, p = new Part({ ink: 0.5 });
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p.add(lac, at(cyl(0.09, 0.1, 2.35, 12), cx + a * 1.45, y + 1.17, cz + b * 1.45));
    for (const s of [-1, 1]) { p.add(lac, at(box(3.2, 0.16, 0.12), cx, y + 2.2, cz + s * 1.45)); p.add(lac, at(box(0.12, 0.16, 3.2), cx + s * 1.45, y + 2.2, cz)); }
    const prof = [[3.05, 0], [2.6, 0.16], [2.0, 0.42], [1.3, 0.8], [0.7, 1.22], [0.12, 1.75]];
    for (let i = 0; i < prof.length - 1; i++) {
      const h = prof[i + 1][1] - prof[i][1];
      p.add(tile, at(cyl(prof[i + 1][0], prof[i][0], h, 4, i > 0), cx, y + 2.32 + prof[i][1] + h / 2, cz, 0, PI / 4, 0), 20);
    }
    p.add(bz, at(ball(0.17, 12), cx, y + 4.2, cz), 0).add(bz, at(cyl(0.02, 0.09, 0.3, 8), cx, y + 4.45, cz), 0);
    // 浑仪:三重环与窥管
    const oy = y + 1.2;
    const ring = (R, r, rx, ry, rz) => p.add(bz, at(torus(R, r, 72), cx, oy, cz, rx, ry, rz), 0);
    ring(0.82, 0.035, 0, 0, 0); ring(0.82, 0.035, PI / 2, 0, 0); ring(0.78, 0.03, 0, PI / 2, 0);
    ring(0.7, 0.026, PI / 2 - 0.6, 0, 0); ring(0.62, 0.022, 0.4, 0.9, 0); ring(0.66, 0.022, PI / 2 - 0.2, 0.3, 0);
    p.add(bz, at(cyl(0.028, 0.028, 1.2, 10), cx, oy, cz, 0.9, 0.4, 0.5), 0);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p.add(bz, rod([cx + a * 0.62, y + 0.05, cz + b * 0.62], [cx + a * 0.5, oy, cz + b * 0.5], (l) => cyl(0.035, 0.06, l, 10)), 0);
    p.add(bz, at(box(1.6, 0.1, 0.16), cx, y + 0.1, cz)).add(bz, at(box(0.16, 0.1, 1.6), cx, y + 0.1, cz));
    p.build(this.root);
  }

  wheel() {
    const oak = this.gm('wheel', 'wood', 0xa9683a), oak2 = this.gm('wheel', 'wood', 0x7d4a2a), iron = this.gm('pins', 'metal', COL.iron);
    const p = new Part({ ink: 0.6 });
    const X = (g, x) => at(g, x, 0, 0, 0, 0, PI / 2); // 轴 y → x
    for (const x of [-0.17, 0.17]) {
      p.add(oak, X(hoop(1.42, 1.56, 0.07, 72), x));
      p.add(oak, X(hoop(0.78, 0.86, 0.05, 48), x));
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * TAU + 0.05, r0 = 0.12, r1 = 1.46;
        p.add(oak, at(box(0.05, 0.06, r1 - r0), ...yz(a, (r0 + r1) / 2, x), -a, 0, 0));
      }
    }
    for (let i = 0; i < 36; i++) { // 轮辋横档 + 止销
      const a = L.PHI_FILL + (i + 0.5) * L.STEP;
      p.add(oak2, at(box(0.36, 0.045, 0.07), ...yz(a, 1.49, 0), -a, 0, 0));
      const b = 89 * L.D2R + i * L.STEP;
      p.add(iron, at(cyl(L.PIN_R, L.PIN_R, 0.24, 8), ...yz(b, L.R_PIN, -0.27), 0, 0, PI / 2), 0);
      p.add(oak2, at(box(0.05, 0.05, 0.2), ...yz(b, 1.54, -0.17), -b, 0, 0));
    }
    p.add(oak2, X(cyl(0.2, 0.2, 0.62, 20), 0));
    // 枢轴一直通到地毂
    const len = L.XG - L.XW + 0.75;
    p.add(iron, X(cyl(0.07, 0.07, len, 16), len / 2 - 0.72));
    // 地毂
    const gw = this.gm('g1', 'wood', 0xb97a3e), gp = this.gm('g1', 'metal', COL.gold);
    const gx = L.XG - L.XW;
    p.add(gw, X(hoop(0.34, 0.53, 0.07, 40), gx - 0.03));
    for (let i = 0; i < 4; i++) p.add(gw, at(box(0.06, 0.07, 0.8), gx - 0.03, 0, 0, (i * PI) / 4, 0, 0));
    for (let i = 0; i < L.G1.n; i++) p.add(gp, at(cyl(L.G1.pin, L.G1.pin, 0.24, 10), ...yz(-PI / 2 + (i * TAU) / L.G1.n, L.G1.r, gx + 0.11), 0, 0, PI / 2), 0);
    this.wheelO = p.build(this.root);
    // 轴架
    const f = new Part({ ink: 0.5 }), tim = mat('wood', COL.timber);
    for (const x of [-2.98, -1.72]) {
      for (const s of [-1, 1]) f.add(tim, rod([x, 0, s * 0.55], [x, L.YW - 0.05, s * 0.07], (l) => box(0.1, l, 0.12)));
      f.add(tim, at(box(0.14, 0.2, 0.34), x, L.YW - 0.02, 0)).add(tim, at(box(0.1, 0.1, 1.3), x, 0.06, 0));
      f.add(tim, at(box(0.08, 0.08, 0.6), x, 1.1, 0));
    }
    f.build(this.root);

    // 受水壶(靠观众一侧的壁做成半透明,看得见水位)
    const sw = this.gm('scoop', 'wood', 0xc98a4f), P = L.SCOOP_POLY, w = L.SCOOP_HALF_W;
    const thick = (a, b, t) => { // 沿一条边的薄板
      const dz = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dz, dy), n = [dy / l, -dz / l];
      return [a, b, [b[0] + n[0] * t, b[1] + n[1] * t], [a[0] + n[0] * t, a[1] + n[1] * t]];
    };
    const sg = new Part({ ink: 0.75 });
    sg.add(sw, slab(thick(P[0], P[1], 0.016), -w, w)).add(sw, slab(thick(P[1], P[2], 0.016), -w, w)).add(sw, slab(thick(P[3], P[0], 0.016), -w, w));
    sg.add(sw, slab(P, w - 0.012, w));
    sg.add(sw, at(box(2 * w, 0.016, 0.075), 0, L.LIP.y, L.LIP.z));
    const tmpl = sg.build(null), glass = mat('plain', 0xf5d9a8, { transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
    tmpl.add(new THREE.Mesh(slab(P, -w, -w + 0.004), glass));
    this.scoopO = [];
    for (let i = 0; i < L.N_SCOOP; i++) {
      const g = new THREE.Group(), c = tmpl.clone();
      c.rotation.x = L.PHI_LEVEL - (L.PHI_FILL + i * L.STEP);
      g.add(c); this.root.add(g); this.scoopO.push(g);
    }
  }

  escapement() {
    const xe = 0;
    // 格叉(原点 = 支点)
    const fm = this.gm('fork', 'wood', 0xd8a24e), fi = this.gm('fork', 'metal', 0x555762), wt = this.gm('fork', 'stone', 0x8b8578);
    const tz = L.FORK_TIP[0] - L.FORK_P[0], ty = L.FORK_TIP[1] - L.FORK_P[1], dx = L.XW - L.XE;
    const p = new Part({ ink: 0.7 });
    p.add(fm, rod([xe, 0, 0], [xe, ty, tz], (l) => box(0.07, l, 0.075)));
    p.add(fm, rod([xe, 0, -0.03], [xe, 0, L.FORK_W[0] + 0.12], (l) => box(0.075, l, 0.075)));
    p.add(fi, at(cyl(0.024, 0.024, 0.46, 10), dx - 0.03, ty, tz, 0, 0, PI / 2), 0);
    p.add(fi, at(cyl(0.05, 0.05, 0.2, 14), 0, 0, 0, 0, 0, PI / 2));
    p.add(fi, rod([xe, 0, 0], [xe, L.FORK_ROPE[1], L.FORK_ROPE[0]], (l) => box(0.03, l, 0.04)));
    p.add(wt, at(cyl(0.12, 0.15, 0.26, 16), 0, -0.2, L.FORK_W[0]), 30).add(fi, at(cyl(0.012, 0.012, 0.2, 6), 0, -0.02, L.FORK_W[0]), 0);
    this.forkO = p.build(this.root);
    // 天衡 + 天关
    const bm = this.gm('beam', 'wood', 0xd8a24e), st = this.gm('stop', 'metal', 0x9c2f22), ir = this.gm('beam', 'metal', 0x555762);
    const b = new Part({ ink: 0.7 });
    b.add(bm, at(box(0.09, 0.1, 2.3), 0, 0.02, -0.03));
    b.add(ir, at(cyl(0.055, 0.055, 0.22, 14), 0, 0, 0, 0, 0, PI / 2));
    this.pendingBeam = (m) => {
      const t = m.stopTooth;
      b.add(st, at(box(0.1, t.hy * 2, t.hz * 2), 0, t.y, t.z, -t.ang, 0, 0));
      b.add(st, rod([0, 0.0, -1.04], [0, t.y + 0.05, t.z], (l) => box(0.07, l, 0.06)));
      this.beamO = b.build(this.root);
    };
    // 支架
    const f = new Part({ ink: 0.5 }), tim = mat('wood', COL.timber), lac = mat('wood', COL.lacquer);
    const [pz, py] = L.FORK_P, Y = L.YW;
    f.add(tim, at(box(0.09, Y + py + 0.08, 0.12), L.XE - 0.14, (Y + py + 0.08) / 2, pz));
    f.add(tim, at(box(0.09, 0.09, 0.5), L.XE - 0.14, 0.05, pz));
    f.add(tim, at(box(0.1, 0.9, 0.12), L.XE - 0.12, Y + L.BEAM_Q[1] + 0.38, L.BEAM_Q[0]));
    f.add(lac, at(box(0.16, 0.16, 6.0), L.XE - 0.12, 5.3, 0.6));
    // 天池与平水壶
    const tk = this.gm('tank', 'wood', 0xb77742), hp = this.gm('tank', 'metal', COL.bronze);
    const tank = (cx, cy, cz, w, h, d) => {
      const t = 0.05;
      f.add(tk, at(box(w, t, d), cx, cy - h / 2, cz));
      for (const s of [-1, 1]) f.add(tk, at(box(w, h, t), cx, cy, cz + s * (d / 2)));
      f.add(tk, at(box(t, h, d), cx + w / 2, cy, cz));
      // 靠观众一侧做成透明壁,看得见水位
      const gl = new THREE.Mesh(new THREE.BoxGeometry(0.012, h, d), mat('plain', 0xf5d9a8, { transparent: true, opacity: 0.2, depthWrite: false }));
      gl.position.set(cx - w / 2, cy, cz); this.root.add(gl);
      f.add(tk, at(box(t, 0.05, d), cx - w / 2, cy + h / 2 - 0.025, cz)).add(tk, at(box(t, 0.05, d), cx - w / 2, cy - h / 2 + 0.025, cz));
      for (const y of [-0.3, 0.3]) {
        for (const s of [-1, 1]) f.add(hp, at(box(w + 0.09, 0.045, 0.03), cx, cy + y * h, cz + s * (d / 2 + 0.03)));
        f.add(hp, at(box(0.03, 0.045, d + 0.09), cx + w / 2 + 0.03, cy + y * h, cz));
      }
    };
    this.tankA = { x: L.XW + 0.1, y: 4.02, z: 2.78, w: 0.72, h: 0.52, d: 1.0 };
    this.tankB = { x: L.XW + 0.1, y: 4.98, z: 3.12, w: 1.0, h: 0.66, d: 1.15 };
    const A = this.tankA, T = this.tankB;
    tank(A.x, A.y, A.z, A.w, A.h, A.d); tank(T.x, T.y, T.z, T.w, T.h, T.d);
    // 出水管(渴乌)
    const sy = Y + L.STREAM_Y, sz = L.STREAM_Z;
    f.add(hp, rod([L.XW, A.y - 0.12, A.z - A.d / 2 + 0.05], [L.XW, sy + 0.1, sz + 0.03], (l) => cyl(0.045, 0.055, l, 12)), 0);
    f.add(hp, at(cyl(0.05, 0.045, 0.16, 12), L.XW, sy + 0.06, sz), 30);
    f.add(hp, rod([L.XW + 0.1, T.y - T.h / 2 + 0.1, T.z - T.d / 2 + 0.05], [L.XW + 0.1, T.y - T.h / 2 + 0.02, 2.44], (l) => cyl(0.04, 0.04, l, 12)), 0);
    for (const x of [-1, 1]) for (const [z, top] of [[2.36, 3.76], [3.62, 4.66]]) f.add(tim, at(box(0.1, top, 0.1), A.x + x * (z > 3 ? 0.44 : 0.3), top / 2, z));
    for (const x of [-1, 1]) f.add(tim, at(box(0.09, 0.1, 1.4), A.x + x * 0.4, 3.72, 3.0));
    for (const x of [-1, 1]) f.add(tim, at(box(0.08, 0.9, 0.08), A.x + x * 0.46, 4.2, 2.62));
    for (const x of [-1, 1]) f.add(tim, at(box(0.08, 0.1, 1.2), A.x + x * 0.46, 4.63, 3.1));
    // 退水壶:接住用过的水
    const bz = 0.65;
    f.add(tk, at(box(1.1, 0.06, 3.3), L.XW, 0.05, bz));
    for (const s of [-1, 1]) { f.add(tk, at(box(0.06, 0.34, 3.3), L.XW + s * 0.55, 0.2, bz)); f.add(tk, at(box(1.1, 0.34, 0.06), L.XW, 0.2, bz + s * 1.65)); }
    f.build(this.root);
    const wm = (this.poolMat = mat('water', 0, { transparent: true, opacity: 0.88 }));
    const pool = (x, y, z, w, d) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d, 8, 12), wm); m.rotation.x = -PI / 2; m.position.set(x, y, z); m.receiveShadow = true; this.root.add(m); return m; };
    const vol = (T_, lv) => { const h = T_.h / 2 + lv - 0.03, m = new THREE.Mesh(new THREE.BoxGeometry(T_.w - 0.06, h, T_.d - 0.06), wm); m.position.set(T_.x, T_.y + lv - h / 2 - 0.012, T_.z); this.root.add(m); };
    vol(A, 0.14); vol(T, 0.17);
    this.pools = [pool(A.x, A.y + 0.14, A.z, A.w - 0.05, A.d - 0.05), pool(T.x, T.y + 0.17, T.z, T.w - 0.05, T.d - 0.05), pool(L.XW, 0.3, bz, 1.05, 3.24)];
    // 天条(链)
    this.chainN = 22;
    this.chain = new THREE.InstancedMesh(new THREE.TorusGeometry(0.026, 0.0085, 6, 10), this.gm('chain', 'metal', 0x77747a), this.chainN);
    this.chain.castShadow = true; this.root.add(this.chain); this.chain.frustumCulled = false;
  }

  train() {
    const wd = this.gm('shaft', 'wood', 0xb0432c), gw = this.gm('shaft', 'wood', 0xb97a3e), gp = this.gm('shaft', 'metal', COL.gold);
    const p = new Part({ ink: 0.6 });
    p.add(wd, at(cyl(0.075, 0.075, 6.3, 16), 0, 3.2, 0));
    for (const s of [-1, 1]) {
      p.add(gw, at(cyl(L.G1.r + 0.07, L.G1.r + 0.07, 0.05, 32), 0, L.Y_G1 + s * 0.15, 0));
      p.add(gw, at(cyl(L.G2.r + 0.06, L.G2.r + 0.06, 0.05, 28), 0, L.Y_G2 + s * 0.13, 0));
    }
    for (let i = 0; i < L.G1.n; i++) { const a = PI + PI / L.G1.n + (i * TAU) / L.G1.n; p.add(gp, at(cyl(L.G1.pin, L.G1.pin, 0.28, 10), L.G1.r * Math.cos(a), L.Y_G1, L.G1.r * Math.sin(a)), 0); }
    for (let i = 0; i < L.G2.n; i++) { const a = L.MESH_A + (i * TAU) / L.G2.n; p.add(gp, at(cyl(L.G2.bar, L.G2.bar, 0.24, 10), L.G2.r * Math.cos(a), L.Y_G2, L.G2.r * Math.sin(a)), 0); }
    p.add(gw, at(cyl(L.GP.r - 0.03, L.GP.r - 0.03, 0.06, 24), 0, L.Y_GP, 0));
    for (let i = 0; i < L.GP.n; i++) { const a = -PI / 2 + (i * TAU) / L.GP.n, r = L.GP.r - 0.01; p.add(gp, at(cyl(0.018, 0.018, 0.12, 8), r * Math.cos(a), L.Y_GP, r * Math.sin(a), 0, -a, PI / 2, 'YXZ'), 0); }
    // 转动标记:天柱上的金箍与立牌,让旋转看得出来
    for (const y of [2.7, 3.3, 3.9]) p.add(gp, at(box(0.05, 0.36, 0.05), 0.075, y, 0));
    for (const y of [2.5, 3.0, 3.6, 4.2]) p.add(gp, at(cyl(0.084, 0.084, 0.04, 16), 0, y, 0));
    this.shaftO = p.build(this.root);
    const f = new Part({ ink: 0.5 }), st = mat('stone', COL.stone);
    f.add(st, at(cyl(0.16, 0.22, 0.12, 14), L.X2, 0.06, 0)).add(st, at(cyl(0.16, 0.22, 0.12, 14), L.XJ, 0.06, L.ZJ));
    f.build(this.root);
  }

  globe() {
    const g = L.GLOBE, bz = this.gm('globe', 'metal', COL.bronze), gd = this.gm('globe', 'metal', COL.gold);
    const p = new Part({ ink: 0.45 });
    const bx = new THREE.Vector3(0, Math.cos(g.tilt), Math.sin(g.tilt)), ax = new THREE.Vector3(0, Math.sin(g.tilt), -Math.cos(g.tilt));
    const basis = new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), ax, new THREE.Vector3().crossVectors(new THREE.Vector3(1, 0, 0), ax));
    const h = hoop(0.76, g.ring - 0.03, 0.05, 56); h.applyMatrix4(basis); p.add(bz, h);
    const axis = cyl(0.03, 0.03, 2.0, 10); axis.applyMatrix4(basis); p.add(bz, axis, 0);
    for (let i = 0; i < g.n; i++) {
      const a = ((i + 0.5) * TAU) / g.n, d = new THREE.Vector3(Math.sin(a), -Math.cos(a) * bx.y, -Math.cos(a) * bx.z);
      p.add(gd, rod(d.clone().multiplyScalar(g.ring - 0.06).toArray(), d.clone().multiplyScalar(g.ring + 0.05).toArray(), (l) => cyl(0.019, 0.019, l, 8)), 0);
    }
    this.globeO = p.build(this.root);
    const sm = this.gm('globe', 'plain', 0xffffff, { map: starTexture() });
    const s = new THREE.Mesh(new THREE.SphereGeometry(g.r, 48, 32), sm);
    s.quaternion.setFromRotationMatrix(basis); s.castShadow = s.receiveShadow = true; this.globeO.add(s);
    this.pendingGlobe = (m) => {
      const c = m.globePos, f = new Part({ ink: 0.5 }), w = mat('wood', 0x8d5c38), a = ax;
      for (const k of [-1, 1]) {
        const e = [c.x + a.x * k * 0.98, c.y + a.y * k * 0.98, c.z + a.z * k * 0.98];
        f.add(w, at(box(0.14, 0.14, 0.14), ...e));
        f.add(w, rod([e[0], 5.5, e[2]], e, (l) => box(0.1, l, 0.1)));
      }
      f.add(w, at(box(0.7, 0.08, 0.14), c.x, 5.54, c.z - 0.8)).add(w, at(box(0.7, 0.08, 0.14), c.x, 5.54, c.z + 0.8));
      f.build(this.root);
    };
  }

  // 五层木阁(围着机轮轴)。面向观众的三面开敞,背后留空给天柱
  pagoda() {
    const D = L.D2R, X = L.XJ, Z = L.ZJ, grp = new THREE.Group();
    grp.position.set(X, 0, Z); this.root.add(grp);
    const lac = mat('wood', COL.lacquer), deck = mat('wood', COL.timber), tile = mat('plain', COL.tile, { side: THREE.DoubleSide }), pan = mat('wood', 0xe0c08c), jade = mat('plain', 0x5f8f7c);
    const f = new Part({ ink: 0.55 });
    const T0 = -63 * D, SEG = 42 * D, N = 5, TL = SEG * N;
    const cols = (r, y0, y1, rad, list = [0, 1, 2, 3, 4, 5]) => { for (const i of list) { const a = T0 + i * SEG; f.add(lac, at(cyl(rad, rad, y1 - y0, 10), r * Math.sin(a), (y0 + y1) / 2, r * Math.cos(a))); } };
    const plate = (r, y, h, m) => f.add(m, at(hoop(0.001, r, h, N, T0, TL), 0, y, 0));
    const eave = (r0, r1, y, h) => { const g = new THREE.CylinderGeometry(r0, r1, h, N, 1, true, T0, TL).toNonIndexed(); f.add(tile, at(g, 0, y, 0), 10); };
    // 第一层台座与檐
    f.add(mat('stone', 0xcfc6b0), at(hoop(0.001, 1.62, 0.3, N, T0, TL), 0, 0.15, 0));
    plate(1.56, L.Y_DECK - 0.17, 0.3, deck); plate(1.52, L.Y_DECK - 0.01, 0.02, mat('wood', 0xe0b57e));
    cols(1.46, L.Y_DECK, 1.86, 0.04, [0, 3, 4, 5]);
    f.add(lac, at(hoop(1.4, 1.5, 0.09, N, T0, TL), 0, 1.86, 0));
    eave(1.28, 1.86, 1.98, 0.2);
    // 上四层
    const lv = (this.levels = [[2.1, 2.88], [3.0, 3.52], [3.62, 4.1], [4.18, 4.62]]);
    lv.forEach(([y0, y1], k) => {
      const r = 1.3;
      f.add(deck, at(hoop(1.06, r + 0.06, 0.06, N, T0, TL), 0, y0, 0));
      cols(r, y0, y1, 0.032);
      f.add(lac, at(hoop(r - 0.05, r + 0.03, 0.06, N, T0, TL), 0, y1 - 0.02, 0));
      if (k < 3) eave(r - 0.02, r + 0.33, y1 + 0.07, 0.14);
      // 墙板:正中开门,门里转出木人
      const door = [9, 12, 12, 12][k] * D, rw = r * Math.cos(SEG / 2);
      const panel = (a0, a1, base) => {
        const x0 = Math.tan(a0) * rw, x1 = Math.tan(a1) * rw, w = x1 - x0, h = y1 - y0 - 0.08;
        const g = at(box(w, h, 0.03), (x0 + x1) / 2, (y0 + y1) / 2, rw); f.add(pan, at(g, 0, 0, 0, 0, base, 0));
        const n = Math.max(2, Math.round(w / 0.1));
        for (let i = 1; i < n; i++) f.add(jade, at(at(box(0.018, h * 0.66, 0.02), x0 + (w * i) / n, (y0 + y1) / 2 + h * 0.08, rw + 0.02), 0, 0, 0, 0, base, 0), 0);
      };
      panel(-SEG / 2, -door, 0); panel(door, SEG / 2, 0);
      panel(-SEG / 2, SEG / 2, SEG);
      panel(-SEG / 2, SEG / 2, -SEG);
      f.add(mat('plain', COL.gold), at(box(Math.tan(door) * rw * 2 + 0.05, 0.035, 0.04), 0, y1 - 0.09, rw + 0.01));
    });
    f.build(grp);

    // 机轮:立轴 + 天轮(大齿轮)+ 各层转盘,全部随同一个刚体
    const gw = this.gm('jack', 'wood', 0xb97a3e), gp = this.gm('jack', 'metal', COL.gold), wd = this.gm('jack', 'wood', 0xb0432c);
    const j = new Part({ ink: 0.55 });
    j.add(wd, at(cyl(0.075, 0.075, 5.1, 16), 0, 2.6, 0));
    j.add(gw, at(hoop(1.08, 1.24, 0.09, 64), 0, L.Y_G2, 0)).add(gw, at(hoop(0.1, 0.2, 0.12, 24), 0, L.Y_G2, 0));
    for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8; j.add(gw, at(box(0.09, 0.07, 0.95), Math.sin(a) * 0.62, L.Y_G2, Math.cos(a) * 0.62, 0, a, 0)); }
    for (let i = 0; i < L.G3.n; i++) {
      const a = PI + L.MESH_A + ((i + 0.5) * TAU) / L.G3.n, r = 1.27;
      j.add(gp, at(cyl(L.G3.peg, L.G3.peg, 0.16, 10), r * Math.cos(a), L.Y_G2, r * Math.sin(a), 0, -a, PI / 2, 'YXZ'), 0);
    }
    const disc = (y, r) => {
      j.add(gw, at(hoop(r - 0.34, r, 0.045, 56), 0, y, 0));
      for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8 + 0.2; j.add(gw, at(box(0.06, 0.04, r - 0.3), Math.sin(a) * (r - 0.3) * 0.5, y, Math.cos(a) * (r - 0.3) * 0.5, 0, a, 0)); }
    };
    this.discY = L.Y_SH - 0.13;
    disc(this.discY, 1.01);
    lv.forEach(([y0]) => disc(y0 + 0.02, 1.03));
    // 上层木人:二层持时牌,其余持牌/击钲
    const robes = [0xa8382a, 0x5b3f78, 0x3c7a68, 0x35607f].map((c) => mat('plain', c));
    const cards = [];
    lv.forEach(([y0], k) => {
      const n = [24, 24, 20, 16][k], s = [0.72, 0.55, 0.5, 0.45][k];
      for (let i = 0; i < n; i++) {
        const a = -(i * TAU) / n - (k === 0 ? (L.PEG_PHASE + 2.8) * L.D2R : 0);
        this.figureInto(j, robes[k === 0 ? i % 2 : k], s, 0.9 * Math.sin(a), y0 + 0.04, 0.9 * Math.cos(a), a, k === 0 ? 8 : 6);
        if (k === 0) cards.push([i, a, y0]);
      }
    });
    this.jackO = j.build(this.root);
    const Zs = '子丑寅卯辰巳午未申酉戌亥';
    this.cards = cards.map(([i, a, y0]) => {
      // 第 i 块牌随机轮每 15° 一换;初牌绯、正牌紫
      const t = Zs[(6 + (i >> 1)) % 12] + (i % 2 ? '正' : '初');
      const m = textPlane(t, 0.17, 0.32, { fg: i % 2 ? '#4a2a68' : '#9c2417' });
      m.position.set(1.0 * Math.sin(a), y0 + 0.27, 1.0 * Math.cos(a)); m.rotation.y = a;
      this.jackO.add(m); return m;
    });
    this.pendingPegs = (m) => {
      const pg = new Part({ ink: 0 }), cs = [0xc23a24, 0x2f8a5c, 0x7a4aa6].map((c) => this.gm('pegs', 'metal', c));
      m.pegs.forEach((arr, k) => arr.forEach((q) => {
        pg.add(cs[k], at(cyl(0.007, 0.012, 0.09, 8), q.x, q.y - 0.045, q.z), 0);
        pg.add(cs[k], at(ball(0.0085, 8), q.x, q.y - 0.006, q.z), 0);
      }));
      this.jackO.add(pg.build(null));
    };

    // 一层三木人:身体不动,手臂是铰接的刚体
    const rc = [0xb83a28, 0x3b7d5c, 0x674a8c], bz = mat('metal', COL.bronze), red = this.gm('drum', 'plain', 0xb23222), skinD = mat('plain', 0xf0dfba);
    this.arms = L.JACKS.map((jk, k) => {
      const base = new THREE.Group();
      base.position.set(X + L.R_JACK * Math.sin(jk.psi), L.Y_SH, Z + L.R_JACK * Math.cos(jk.psi)); base.rotation.y = jk.psi;
      this.root.add(base);
      const robe = mat('plain', rc[k]), b = new Part({ ink: 0.4 }), dk = -(L.Y_SH - L.Y_DECK);
      this.figureInto(b, robe, 1, -0.105, dk, 0.05); // 身体让到一侧,露出背后被拨动的小杠杆
      b.add(robe, rod([-0.185, -0.03, 0.06], [-0.215, -0.2, 0.13], (l) => cyl(0.03, 0.04, l, 8)), 0);
      if (k === 1) {
        b.add(red, at(cyl(0.17, 0.17, 0.05, 28), 0.36, -0.14, 0.12)).add(red, at(cyl(0.2, 0.18, 0.2, 28), 0.36, -0.26, 0.12)).add(red, at(cyl(0.17, 0.17, 0.03, 28), 0.36, -0.37, 0.12));
        b.add(skinD, at(cyl(0.172, 0.172, 0.012, 28), 0.36, -0.112, 0.12));
        for (let i = 0; i < 4; i++) b.add(lac, rod([0.36 + 0.13 * Math.cos(i * 1.57 + 0.78), -0.36, 0.12 + 0.13 * Math.sin(i * 1.57 + 0.78)], [0.36 + 0.17 * Math.cos(i * 1.57 + 0.78), dk, 0.12 + 0.17 * Math.sin(i * 1.57 + 0.78)], (l) => box(0.025, l, 0.025)), 0);
      } else if (k === 2) {
        for (const s of [-1, 1]) b.add(lac, at(box(0.03, 0.56, 0.03), 0.36 + s * 0.2, dk + 0.28, 0.12));
        b.add(lac, at(box(0.13, 0.03, 0.03), 0.36 - 0.14, -0.075, 0.12)).add(lac, at(box(0.13, 0.03, 0.03), 0.36 + 0.14, -0.075, 0.12));
      } else {
        b.add(lac, at(box(0.1, 0.022, 0.09), 0.2, -0.066, 0.02)).add(lac, at(box(0.025, 0.5, 0.025), 0.2, dk + 0.25, 0.02));
      }
      b.build(base);
      // 手臂(刚体)
      const a = new Part({ ink: 0.5 }), sl = this.gm('arm', 'plain', rc[k]), tz = jk.track - L.R_JACK, pt = this.gm('pegs', 'metal', COL.gold);
      a.add(sl, at(ball(0.047, 12), -0.005, 0, 0.1), 0);
      a.add(sl, rod([0, 0, 0.1], [k === 0 ? 0.2 : 0.19, -0.005, 0.12], (l) => cyl(0.03, 0.045, l, 10)), 0);
      a.add(this.skin, at(ball(0.03, 10), 0.215, -0.005, 0.12), 0);
      a.add(pt, rod([0, 0, 0.1], [0, 0, tz - 0.02], (l) => cyl(0.012, 0.012, l, 8)), 0);
      a.add(pt, at(box(0.014, jk.tail - 0.004, 0.03), 0, -jk.tail / 2, tz)).add(pt, at(cyl(0.006, 0.006, 0.05, 8), 0, 0.004 - jk.tail, tz, PI / 2, 0, 0), 0);
      if (k === 1) { a.add(gw.clone(), rod([0.2, 0, 0.12], [0.33, -0.028, 0.12], (l) => cyl(0.01, 0.01, l, 8)), 0); a.add(mat('plain', 0xf2e2c0), at(ball(0.045, 14), 0.33, -0.03, 0.12), 0); }
      if (k === 2) { a.add(gw.clone(), rod([0.2, 0, 0.12], [0.3, -0.018, 0.12], (l) => cyl(0.01, 0.01, l, 8)), 0); a.add(mat('wood', 0x7d4a2a), at(ball(0.04, 14), 0.3, -0.02, 0.12), 0); }
      if (k === 0) a.add(this.skin, rod([0.2, 0, 0.12], [0.32, 0, 0.12], (l) => cyl(0.012, 0.012, l, 8)), 0);
      const o = { arm: a.build(this.root) };
      const bellGeo = (R, H) => new THREE.LatheGeometry([[0, 0], [0.45, -0.02], [0.72, -0.16], [0.8, -0.5], [0.88, -0.85], [1, -1], [0.92, -1], [0.8, -0.85]].map(([r, y]) => new THREE.Vector2(r * R, y * H)), 24).toNonIndexed();
      if (k === 2) { const c = new Part({ ink: 0 }); c.add(bz, at(cyl(0.1, 0.1, 0.028, 20), 0, 0, 0), 0); c.add(this.gm('bell', 'metal', COL.bronze, { side: THREE.DoubleSide }), at(bellGeo(0.155, 0.34), 0, -0.01, 0), 0); o.bell = c.build(this.root); }
      if (k === 0) { const c = new Part({ ink: 0 }); c.add(this.gm('ling', 'metal', COL.gold, { side: THREE.DoubleSide }), at(bellGeo(0.055, 0.1), 0, -0.05, 0), 0); c.add(bz, at(cyl(0.008, 0.008, 0.06, 6), 0, -0.025, 0), 0); c.add(bz, at(ball(0.014, 8), 0, -0.15, 0), 0); o.hand = c.build(this.root); }
      return o;
    });
  }

  waterMeshes() {
    this.wmat = mat('water', 0, { emissive: 0x0d4a70, emissiveIntensity: 0.55, transparent: true, opacity: 0.9, side: THREE.DoubleSide });
    this.fills = [];
    for (let i = 0; i < 14; i++) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(72 * 3), 3));
      g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(72 * 3), 3));
      const m = new THREE.Mesh(g, this.wmat); m.frustumCulled = false; m.visible = false;
      this.root.add(m); this.fills.push(m);
    }
    this.drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), mat('water', 0, { color: 0x2f92c6, emissive: 0x0d4a70, emissiveIntensity: 0.5 }), 460);
    this.drops.frustumCulled = false; this.root.add(this.drops);
  }
  fillMesh(mesh, s) {
    const poly = s.sol?.poly;
    if (!poly || poly.length < 3) { mesh.visible = false; return; }
    const a = mesh.geometry.attributes.position, nn = mesh.geometry.attributes.normal, w = L.SCOOP_HALF_W - 0.014, n = poly.length;
    let k = 0;
    const put = (i, x, nx, ny, nz) => { const q = poly[i % n]; a.setXYZ(k, x, q[1], q[0]); nn.setXYZ(k, nx, ny, nz); k++; };
    for (let i = 1; i < n - 1; i++) {
      put(0, -w, -1, 0, 0); put(i, -w, -1, 0, 0); put(i + 1, -w, -1, 0, 0);
      put(0, w, 1, 0, 0); put(i, w, 1, 0, 0); put(i + 1, w, 1, 0, 0);
    }
    for (let i = 0; i < n; i++) {
      const p = poly[i], q = poly[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ny = -(q[0] - p[0]) / l, nz = (q[1] - p[1]) / l;
      put(i, -w, 0, ny, nz); put(i, w, 0, ny, nz); put(i + 1, w, 0, ny, nz); put(i, -w, 0, ny, nz); put(i + 1, w, 0, ny, nz); put(i + 1, -w, 0, ny, nz);
    }
    mesh.geometry.setDrawRange(0, k); a.needsUpdate = nn.needsUpdate = true;
    mesh.position.set(L.XW, s.y, s.z); mesh.visible = true;
  }

  bind(m) {
    this.m = m;
    this.pendingBeam?.(m); this.pendingGlobe?.(m); this.pendingPegs?.(m);
    this.pendingBeam = this.pendingGlobe = this.pendingPegs = null;
    const L_ = (this.links = []);
    const add = (o, b) => L_.push({ o, b, p0: new THREE.Vector3(), q0: new THREE.Quaternion(), p1: new THREE.Vector3(), q1: new THREE.Quaternion() });
    add(this.wheelO, m.wheel); add(this.forkO, m.fork); add(this.beamO, m.beam); add(this.shaftO, m.shaft); add(this.jackO, m.jack); add(this.globeO, m.globe);
    m.scoops.forEach((s, i) => add(this.scoopO[i], s.body));
    m.arms.forEach((a, i) => { add(this.arms[i].arm, a.body); if (a.bell) add(this.arms[i].bell, a.bell); if (a.hand) add(this.arms[i].hand, a.hand); });
    this.capture(); this.capture();
  }
  /** 物理步之后读取位姿;保留前后两步用于慢镜头插值 */
  capture() {
    for (const l of this.links) {
      l.p0.copy(l.p1); l.q0.copy(l.q1);
      const p = l.b.translation(), q = l.b.rotation();
      l.p1.set(p.x, p.y, p.z); l.q1.set(q.x, q.y, q.z, q.w);
    }
  }
  sync(alpha, time) {
    for (const l of this.links) { l.o.position.lerpVectors(l.p0, l.p1, alpha); l.o.quaternion.slerpQuaternions(l.q0, l.q1, alpha); }
    let k = 0;
    for (const s of this.m.scoops) if (s.water > 0.05 && k < this.fills.length) { if (!s.sol) s.sol = solveWater(s.th, s.water); this.fillMesh(this.fills[k++], s); }
    while (k < this.fills.length) this.fills[k++].visible = false;
    // 水团
    const d = this.dummy, ps = this.m.water.parcels;
    for (let i = 0; i < ps.length; i++) {
      const p = ps[i], v = Math.hypot(p.vy, p.vz), r = p.kind === 2 ? 0.008 : p.kind === 1 ? 0.022 : p.kind === 3 ? 0.028 : 0.031;
      d.position.set(p.x, p.y, p.z); d.rotation.set(Math.atan2(p.vz, p.vy), 0, 0);
      const st = p.kind === 2 ? 1 : p.kind === 1 ? 1.7 : 1.5 + v * 0.7;
      d.scale.set(r, r * st, r); d.updateMatrix(); this.drops.setMatrixAt(i, d.matrix);
    }
    this.drops.count = ps.length; this.drops.instanceMatrix.needsUpdate = true;
    // 天条
    const a = this.forkO.localToWorld(new THREE.Vector3(0, L.FORK_ROPE[1], L.FORK_ROPE[0])), b = this.beamO.localToWorld(new THREE.Vector3(0, L.BEAM_ROPE[1], L.BEAM_ROPE[0]));
    this.chainMid = a.clone().lerp(b, 0.42);
    const dir = b.clone().sub(a).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir), tw = new THREE.Quaternion();
    for (let i = 0; i < this.chainN; i++) {
      d.position.lerpVectors(a, b, (i + 0.5) / this.chainN);
      d.quaternion.copy(q).multiply(tw.setFromAxisAngle(new THREE.Vector3(0, 1, 0), i % 2 ? PI / 2 : 0));
      d.scale.set(0.8, 1.45, 0.8); d.updateMatrix(); this.chain.setMatrixAt(i, d.matrix);
    }
    this.chain.instanceMatrix.needsUpdate = true;
    // 池面微波
    for (const p of this.pools) {
      const at_ = p.geometry.attributes.position;
      for (let i = 0; i < at_.count; i++) at_.setZ(i, 0.007 * Math.sin(at_.getX(i) * 15 + time * 5) * Math.cos(at_.getY(i) * 11 - time * 4));
      at_.needsUpdate = true; p.geometry.computeVertexNormals();
    }
  }
  setGlow(names, dt, time) {
    for (const [n, g] of Object.entries(this.glow)) {
      g.target = names[n] ?? 0; g.v += (g.target - g.v) * Math.min(1, dt * 7);
      const e = g.v * (0.3 + 0.07 * Math.sin(time * 5));
      for (const m of g.mats) m.emissiveIntensity = e;
    }
  }
  /** 讲擒纵时,在枢轮背后垂下一幅素绢,隔开背景 */
  setScreen(o) {
    if (!this.screen) {
      this.screen = new THREE.Mesh(new THREE.PlaneGeometry(26, 16), new THREE.MeshBasicMaterial({ color: 0xeee2c8, transparent: true, side: THREE.DoubleSide, fog: false }));
      this.screen.rotation.y = -PI / 2; this.screen.position.set(-1.6, 6, 0);
      this.scene.add(this.screen);
    }
    this.screen.visible = o > 0.01; this.screen.material.opacity = o * 0.93;
  }
  /** 敲响时荡开的声纹 */
  flash(kind) {
    const k = { ling: 0, gu: 1, zhong: 2 }[kind];
    if (k === undefined) return;
    if (!this.waves) {
      this.waves = [];
      for (let i = 0; i < 9; i++) {
        const w = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 48), new THREE.MeshBasicMaterial({ color: 0xc23a1c, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
        w.visible = false; w.userData.t = 9; w.renderOrder = 5; this.scene.add(w); this.waves.push(w);
      }
    }
    const jk = L.JACKS[k], c = Math.cos(jk.psi), s = Math.sin(jk.psi), lx = [0.32, 0.36, 0.36][k], ly = [-0.1, -0.1, -0.22][k];
    const x = L.XJ + L.R_JACK * s + lx * c + 0.12 * s, z = L.ZJ + L.R_JACK * c - lx * s + 0.12 * c;
    this.waves.filter((w) => w.userData.t > 1).slice(0, 3).forEach((w, i) => { w.position.set(x, L.Y_SH + ly, z); w.userData.t = -0.16 * i; });
  }
  updateWaves(dt, cam) {
    for (const w of this.waves ?? []) {
      const t = (w.userData.t += dt / 0.8);
      w.visible = t > 0 && t < 1;
      if (!w.visible) continue;
      w.quaternion.copy(cam.quaternion); w.scale.setScalar(0.14 + 0.36 * t); w.material.opacity = (1 - t) * 0.85;
    }
  }
  setShell(o) {
    this.shell.visible = o > 0.004;
    for (const m of this.shellMats) { m.opacity = m.userData.o * o; m.depthWrite = o > 0.95; }
  }
}

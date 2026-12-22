// 楼阁外壳（可剖切）与青绿山水环境
import * as THREE from 'three';
import { Kit, M, SHELL as H, rand } from './kit.js';
import { surface, LITE } from './quality.js';

export const cut = new THREE.Plane(new THREE.Vector3(0, -1, 0), 17.5);
for (const k in H) { H[k].clippingPlanes = [cut]; H[k].clipShadows = true; }

// 四坡屋面：屋脊内收、檐角起翘
function roof(kit, cx, cz, w, d, y, h, tw, td, lift = 0.42) {
  const sides = [[0, 1], [1, 0], [0, -1], [-1, 0]], nu = 22, nv = 9;
  for (const [sx, sz] of sides) {
    const pos = [], uv = [], idx = [], len = sx ? d : w;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = (i / nu) * 2 - 1, v = j / nv, W = w + (tw - w) * v, D = d + (td - d) * v;
      const x = sx ? (sx * W) / 2 : (u * W * sz) / 2, z = sz ? (sz * D) / 2 : (-u * D * sx) / 2;
      const corner = Math.abs(u) ** 5 * (1 - v) ** 2.2, out = 1 + corner * 0.05;
      pos.push(cx + x * out, y + h * (0.55 * v + 0.45 * v * v) + corner * lift, cz + z * out);
      uv.push((u * len * (1 - v * 0.35)) / 2 / 0.19, v * 7);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; idx.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    kit.add(g, H.roof, null, 0, null);
    // 檐口线
    for (let i = 0; i < nu; i++) kit.rod(pos.slice(i * 3, i * 3 + 3), pos.slice(i * 3 + 3, i * 3 + 6), 0.055, H.ridge, 0.055, 6);
    // 戗脊
    for (let j = 0; j < nv; j++) { const a = (j * (nu + 1) + nu) * 3, b = ((j + 1) * (nu + 1) + nu) * 3; kit.rod(pos.slice(a, a + 3), pos.slice(b, b + 3), 0.07, H.ridge, 0.07, 6); }
  }
  // 檐下斗拱（简化为成排小木块）与封檐
  kit.box(w * 0.86, 0.1, d * 0.86, cx, y + 0.02, cz, H.dark);
  const n = Math.round(w / 0.62), m = Math.round(d / 0.62);
  for (let i = 0; i <= n; i++) for (const s of [-1, 1]) kit.box(0.13, 0.22, 0.34, cx + (i / n - 0.5) * w * 0.8, y - 0.1, cz + s * d * 0.42, H.red).box(0.09, 0.09, 0.36, cx + (i / n - 0.5) * w * 0.8, y - 0.25, cz + s * d * 0.41, H.gold);
  for (let i = 0; i <= m; i++) for (const s of [-1, 1]) kit.box(0.34, 0.22, 0.13, cx + s * w * 0.42, y - 0.1, cz + (i / m - 0.5) * d * 0.8, H.red);
}
function railing(kit, x0, x1, z0, z1, y) {
  for (const [a, b] of [[[x0, z0], [x1, z0]], [[x1, z0], [x1, z1]], [[x1, z1], [x0, z1]], [[x0, z1], [x0, z0]]]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 0.62);
    for (const h of [0.16, 0.42, 0.6]) kit.bar([a[0], y + h, a[1]], [b[0], y + h, b[1]], h > 0.5 ? 0.075 : 0.04, h > 0.5 ? 0.075 : 0.04, H.red);
    for (let i = 0; i < n; i++) { const t = i / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; kit.box(0.08, 0.72, 0.08, x, y + 0.36, z, H.red).ball(0.055, x, y + 0.76, z, H.gold); }
  }
}
const lattice = (kit, x, y, z, w, h, side) => { // 直棂窗；side: 'x' 表示窗面朝 ±x
  const n = Math.round(w / 0.13), f = (o, a, b, c) => (side === 'x' ? kit.box(b, a, o.w, x, y + o.y, z + o.u, c) : kit.box(o.w, a, b, x + o.u, y + o.y, z, c));
  f({ w, y: 0, u: 0 }, h, 0.02, H.plaster);
  for (let i = 0; i <= n; i++) f({ w: 0.04, y: 0, u: (i / n - 0.5) * w }, h, 0.08, H.red);
  for (const e of [-0.5, 0, 0.5]) f({ w: w + 0.12, y: e * h, u: 0 }, 0.07, 0.11, H.red);
};

export function buildTower(scene) {
  const g = new THREE.Group(), k = new Kit(); scene.add(g);
  const X0 = -3.75, X1 = 4.4, Z0 = -2.0, Z1 = 4.35, cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2, W = X1 - X0, D = Z1 - Z0;
  // 主体墙：砖台 + 木板壁 + 红柱
  for (const z of [Z0, Z1]) k.box(W, 1.5, 0.22, cx, 0.75, z, H.brick);
  for (const x of [X0, X1]) k.box(0.22, 1.5, D, x, 0.75, cz, H.brick);
  k.box(W + 0.1, 0.12, 0.34, cx, 1.55, Z0, H.dark).box(W + 0.1, 0.12, 0.34, cx, 1.55, Z1, H.dark).box(0.34, 0.12, D, X0, 1.55, cz, H.dark).box(0.34, 0.12, D, X1, 1.55, cz, H.dark);
  k.box(W, 5.9, 0.12, cx, 4.5, Z0, H.wood);
  for (const x of [X0, X1]) k.box(0.12, 5.9, D, x, 4.5, cz, H.wood);
  for (const [a, b] of [[X0, -1.72], [1.76, X1]]) k.box(b - a, 5.9, 0.12, (a + b) / 2, 4.5, Z1, H.wood);
  for (const y of [3.1, 5.0, 6.9]) {
    for (const z of [Z0, Z1]) k.box(W, 0.17, 0.24, cx, y, z, H.red);
    for (const x of [X0, X1]) k.box(0.24, 0.17, D, x, y, cz, H.red);
  }
  const post = (x, z) => k.rod([x, 1.55, z], [x, 7.35, z], 0.145, H.red, 0.125, 16).ring(0.13, 0.2, 0.14, [x, 1.66, z], 'y', H.gold, 20);
  for (let i = 0; i <= 4; i++) { const x = X0 + (W * i) / 4; post(x, Z0 - 0.08); if (i !== 2) post(x, Z1 + 0.08); }
  for (let i = 1; i <= 3; i++) for (const x of [X0 - 0.06, X1 + 0.06]) post(x, Z0 + (D * i) / 4);
  for (const y of [4.05, 5.95]) {
    for (let i = 0; i < 4; i++) for (const x of [X0 - 0.07, X1 + 0.07]) lattice(k, x, y, Z0 + (D * (i + 0.5)) / 4, 1.0, 1.2, 'x');
    for (const x of [-2.75, 3.1]) lattice(k, x, y, Z1 + 0.08, 1.0, 1.2, 'z');
    for (let i = 0; i < 4; i++) lattice(k, X0 + (W * (i + 0.5)) / 4, y, Z0 - 0.07, 1.2, 1.2, 'z');
  }
  roof(k, cx, cz, W + 2.3, D + 2.3, 7.35, 1.0, W - 1.6, D - 1.2, 0.5);

  /* 木阁：正面五层报时小阁 */
  const F = 4.62, floors = [[3.5, 1.42], [4.92, 0.8], [5.72, 0.74], [6.46, 0.7]], px = 0.02;
  k.box(3.5, 3.4, 0.5, px, 1.7, F + 0.12, H.brick).box(3.66, 0.16, 1.0, px, 3.36, F + 0.24, H.red);
  k.box(0.9, 1.6, 0.06, px, 1.0, F + 0.39, H.red);
  for (let i = -1; i <= 1; i += 2) for (let r = 0; r < 4; r++) k.ball(0.04, px + i * 0.18, 0.55 + r * 0.3, F + 0.43, H.gold);
  floors.forEach(([y, h], n) => {
    const w = 3.3 - n * 0.32, open = n === 0 ? [[-0.98, 0.72], [-0.02, 0.72], [0.9, 0.86]] : [[0, 0.62]];
    // 横枋与门洞两侧的壁板
    k.box(w, 0.12, 0.14, px, y + h - 0.06, F, H.red);
    let x = -w / 2; const top = n === 0 ? 1.26 : h - 0.12;
    for (const [c, ow] of open) { const a = c - ow / 2; if (a > x) k.box(a - x, top, 0.07, px + (x + a) / 2, y + top / 2, F, n % 2 ? H.wood : H.plaster); for (const e of [-1, 1]) k.box(0.07, top, 0.12, px + c + (e * ow) / 2, y + top / 2, F, H.red); x = c + ow / 2; }
    if (x < w / 2) k.box(w / 2 - x, top, 0.07, px + (x + w / 2) / 2, y + top / 2, F, n % 2 ? H.wood : H.plaster);
    for (const e of [-1, 1]) { k.rod([px + (e * w) / 2, y, F + 0.02], [px + (e * w) / 2, y + h, F + 0.02], 0.075, H.red, 0.075, 14); k.box(0.1, h, 0.6, px + (e * w) / 2, y + h / 2, F - 0.3, H.wood); }
    // 出檐
    const g0 = new THREE.BufferGeometry(), pos = [], uv = [], idx = [], nu = 24, depth = n === 0 ? 0.92 : 0.6;
    for (let j = 0; j <= 4; j++) for (let i = 0; i <= nu; i++) { const u = (i / nu) * 2 - 1, v = j / 4, c = Math.abs(u) ** 5 * (1 - v) ** 2; pos.push(px + u * (w / 2 + 0.42 - v * 0.34), y + h + 0.26 * (0.5 * v + 0.5 * v * v) + c * 0.2, F + depth * (1 - v)); uv.push((u * w) / 2 / 0.15, v * 3); }
    for (let j = 0; j < 4; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; idx.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); }
    g0.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g0.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g0.setIndex(idx); g0.computeVertexNormals();
    k.add(g0, H.roof, null, 0, null);
    for (let i = 0; i < nu; i++) k.rod(pos.slice(i * 3, i * 3 + 3), pos.slice(i * 3 + 3, i * 3 + 6), 0.034, H.ridge, 0.034, 6);
  });

  /* 二层：浑象室 */
  const a0 = -2.35, a1 = 2.35, b0 = -0.7, b1 = 3.95;
  k.box(6.2, 0.16, 5.3, 0, 7.66, 1.6, H.wood);
  for (const x of [a0, 0, a1]) for (const z of [b0, b1]) if (x || z < 0) k.rod([x, 7.7, z], [x, 10.2, z], 0.11, H.red, 0.1, 14);
  for (const x of [a0, a1]) k.rod([x, 7.7, 1.6], [x, 10.2, 1.6], 0.11, H.red, 0.1, 14);
  k.box(a1 - a0, 2.4, 0.08, 0, 8.9, b0, H.plaster);
  for (const x of [a0, a1]) for (const z of [b0 + 0.6, b1 - 0.6]) lattice(k, x, 8.9, z, 1.0, 1.7, 'x');
  for (const x of [a0 + 0.55, a1 - 0.55]) lattice(k, x, 8.9, b1, 0.8, 1.7, 'z');
  k.box(a1 - a0 + 0.2, 0.18, 0.2, 0, 10.1, b1, H.red).box(a1 - a0 + 0.2, 0.18, 0.2, 0, 10.1, b0, H.red);
  roof(k, 0, 1.6, 6.5, 6.4, 10.05, 0.42, 5.2, 5.1, 0.4);

  /* 顶层：露台与浑仪板屋 */
  k.box(5.3, 0.14, 5.2, 0, 10.44, 1.55, H.woodTop || H.wood);
  railing(k, -2.55, 2.55, -0.98, 4.08, 10.5);
  for (const x of [-1.75, 1.75]) for (const z of [-1.0, 2.35]) k.rod([x, 10.5, z], [x, 13.75, z], 0.1, H.red, 0.09, 14);
  for (const z of [-1.0, 2.35]) k.box(3.7, 0.16, 0.16, 0, 13.6, z, H.red);
  for (const x of [-1.75, 1.75]) k.box(0.16, 0.16, 3.5, x, 13.6, 0.67, H.red);
  roof(k, 0, 0.67, 4.9, 4.8, 13.75, 1.35, 0.5, 0.4, 0.45);
  k.ball(0.17, 0, 15.25, 0.67, H.gold).ball(0.1, 0, 15.5, 0.67, H.gold).rod([0, 15.5, 0.67], [0, 15.95, 0.67], 0.035, H.gold, 0.005);
  k.build(g);

  /* 台基与踏步（不剖切） */
  const s = new Kit();
  s.box(13.4, 0.5, 12.2, 0.3, -0.28, 1.2, M.stone).box(15.0, 0.5, 13.8, 0.3, -0.62, 1.2, M.stone);
  for (let i = 0; i < 4; i++) s.box(3.4, 0.2, 0.42, 0.02, -0.12 - i * 0.2, 7.5 + i * 0.4, M.stone);
  for (let i = -6; i <= 6; i++) for (const z of [-4.75, 7.15]) if (z < 0 || Math.abs(i) > 1) s.box(0.17, 0.75, 0.17, 0.3 + i * 1.05, 0.3, z, M.stone).ball(0.11, 0.3 + i * 1.05, 0.74, z, M.stone);
  for (let j = 0; j <= 11; j++) for (const x of [-6.25, 6.85]) s.box(0.17, 0.75, 0.17, x, 0.3, -4.75 + j * 1.082, M.stone).ball(0.11, x, 0.74, -4.75 + j * 1.082, M.stone);
  s.box(13.1, 0.11, 0.11, 0.3, 0.42, -4.75, M.stone).box(0.11, 0.11, 11.9, -6.25, 0.42, 1.2, M.stone).box(0.11, 0.11, 11.9, 6.85, 0.42, 1.2, M.stone);
  for (const e of [-1, 1]) s.box(4.9, 0.11, 0.11, 0.3 + e * 4.1, 0.42, 7.15, M.stone);
  s.build(scene);
  return g;
}

/* ---------- 环境 ---------- */
export function buildEnvironment(scene) {
  const FOG = new THREE.Color(0xe9dcc0);
  scene.fog = new THREE.Fog(FOG, 45, 165);
  // 绢本底色的天空
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 20), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec3 p;
      float h(vec2 q){ return fract(sin(dot(q, vec2(12.9898,78.233)))*43758.5453); }
      float n(vec2 q){ vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec3 d = normalize(p); float y = d.y;
        vec3 c = mix(vec3(.80,.70,.50), vec3(.70,.66,.52), smoothstep(-.02,.22,y));
        c = mix(c, vec3(.30,.44,.45), smoothstep(.12,.75,y));
        vec2 q = vec2(atan(d.z,d.x)*5., y*22.);
        float cl = smoothstep(.52,.86, n(q)*.6+n(q*2.3+7.)*.4) * smoothstep(.02,.12,y) * (1.-smoothstep(.3,.55,y));
        c = mix(c, vec3(.93,.86,.70), cl*.5);
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  }));
  sky.renderOrder = 10; // 不透明物之后再画，省去被遮挡像素
  scene.add(sky);
  // 地面
  const ground = new THREE.Mesh(new THREE.CircleGeometry(220, 64).rotateX(-Math.PI / 2), surface({ color: 0x9c9a68, roughness: 1 }));
  ground.position.y = -0.86; ground.receiveShadow = true; scene.add(ground);
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(19, 64).rotateX(-Math.PI / 2), surface({ color: 0xc2b594, roughness: 1 }));
  plaza.position.y = -0.85; plaza.receiveShadow = true; scene.add(plaza);
  // 青绿远山：多层环带，山顶石青、山脚赭色没入雾中
  const deep = [new THREE.Color(0x1f6d74), new THREE.Color(0x3b8f7c), new THREE.Color(0x6aa58a)], foot = new THREE.Color(0xc9a869), c = new THREE.Color();
  for (let L = 0; L < 3; L++) {
    const R = 62 + L * 30, n = 260, rows = 7, pos = [], col = [], idx = [];
    const ph = rand() * 10, f = (a) => { // 群峰轮廓
      let y = 0; for (const [q, w, s] of [[3, 1, 0], [7, 0.55, 1.7], [13, 0.32, 4], [29, 0.13, 2], [61, 0.05, 3]]) y += w * Math.abs(Math.sin((a * q) / 2 + ph * s + L));
      return (3.5 + y * 6.4) * (1 + L * 0.42);
    };
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2, top = f((i % n) / n * Math.PI * 2);
      for (let j = 0; j <= rows; j++) {
        const v = j / rows, r = R - (1 - v) * (9 + 3 * Math.sin(a * 23 + j)), y = -2 + top * v ** 1.25;
        pos.push(Math.sin(a) * r, y, Math.cos(a) * r);
        c.copy(foot).lerp(deep[L], Math.min(1, v * 1.35)).multiplyScalar(0.86 + 0.18 * Math.sin(a * 41 + j * 1.3)); col.push(c.r, c.g, c.b);
      }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) { const a = i * (rows + 1) + j; idx.push(a, a + 1, a + rows + 1, a + 1, a + rows + 2, a + rows + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, surface({ vertexColors: true, roughness: 1, side: THREE.DoubleSide, flatShading: true })));
  }
  // 松树：层叠伞盖
  const k = new Kit(), tr = surface({ color: 0x5a4632, roughness: 1, vertexColors: true }), lf = surface({ color: 0x3f7a58, roughness: 1, vertexColors: true });
  for (let i = 0; i < 46; i++) {
    const a = rand() * Math.PI * 2, r = 21 + rand() * 24, x = Math.sin(a) * r, z = Math.cos(a) * r, h = 3 + rand() * 3.4;
    if (Math.cos(a) > 0.55 && r < 38) continue; // 正面留出画面
    k.rod([x, -0.9, z], [x + 0.3, h * 0.8, z], 0.17, tr, 0.07, 7);
    for (let j = 0; j < 4; j++) k.ball(1, x + (rand() - 0.3) * 1.5, h * (0.5 + j * 0.17), z + (rand() - 0.5) * 1.5, lf, 1.35 - j * 0.22, 0.36, 1.25 - j * 0.2);
  }
  k.build(scene, { receive: false, cast: !LITE });
  return { sky };
}

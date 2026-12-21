// 台体：木构框架、可“化开”的外墙、木阁、台基与周遭山水。全部静止，不参与机械运动。
import * as THREE from 'three';
import { L } from '../layout.js';
import { Kit, MAT, TAU, box, cyl, sphere, lathe, ring, roof, railing, plaque, torus } from './kit.js';

const RX = [Math.PI / 2, 0, 0];

// 外壳材质：按高度 + 噪声像墨迹一样化开
export const shellU = { uCut: { value: 0 } }, pavU = { uCut: { value: 0 } };
function shellMat(m, U) {
  const c = m.clone();
  c.side = THREE.DoubleSide;
  c.onBeforeCompile = (s) => {
    s.uniforms.uCut = U.uCut;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vWp; uniform float uCut;
      float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
        return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      float dz = 1.; if (uCut > 0.) dz = (vWp.y/13.) + n3(vWp*1.6)*.22 + n3(vWp*6.)*.07 - uCut*1.36;
      if (dz < 0.) discard;`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
      float ed = 1.-smoothstep(0.,.05,dz); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0,.52,.16)*1.3, ed*step(.001,uCut));`);
  };
  return c;
}

export function buildTower(scene) {
  const shellMats = {}, pavMats = {};
  for (const k in MAT) { shellMats[k] = shellMat(MAT[k], shellU); pavMats[k] = shellMat(MAT[k], pavU); }
  const base = new Kit(), frame = new Kit(), shell = new Kit(), pav = new Kit();
  const [wx, wy, wz] = L.WHEEL;

  // ---------- 台基 ----------
  base.add('stone', box(10.4, 0.22, 9.4), [0, 0.11, -0.1]);
  base.add('stone', box(9.4, 0.20, 8.5), [0, 0.32, -0.1]);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) base.add('stone', box(2.6, 0.14, 0.32), [0, 0.07 + i * 0.14, 4.95 - i * 0.3 + (s > 0 ? 0 : 0)]);

  // ---------- 主体框架（留着不化开） ----------
  const X0 = 3.75, Z0 = -3.45, Z1 = 2.62, Y1 = 5.78, lean = 0.22;
  const post = (k, x, z, y0, y1, w, dx = 0, dz = 0, m = 'red') => k.beam(m, [x, y0, z], [x + dx, y1, z + dz], w, w);
  for (const sx of [-1, 1]) for (const [z, dz] of [[Z0, lean], [Z1, -lean * 0.4]]) {
    // 背面两根角柱会挡住机坑，随屋顶一起化开、片尾再回来
    post(z === Z0 ? pav : frame, sx * X0, z, 0.42, Y1, 0.20, -sx * lean, dz);
    frame.add('stone', cyl(0.20, 0.17, 0.12, 20), [sx * X0, 0.47, z]);
  }
  for (const sx of [-1, 1]) {
    frame.beam('woodDark', [sx * (X0 - 0.02), 0.5, Z0], [sx * (X0 - 0.02), 0.5, Z1], 0.16, 0.14);
    frame.beam('woodDark', [sx * (X0 - lean), Y1 - 0.08, Z0 + lean], [sx * (X0 - lean), Y1 - 0.08, Z1], 0.18, 0.22);
  }
  frame.beam('woodDark', [-X0, 0.5, Z0], [X0, 0.5, Z0], 0.14, 0.16);
  frame.beam('woodDark', [-X0 + lean, Y1 - 0.08, Z0 + lean], [X0 - lean, Y1 - 0.08, Z0 + lean], 0.22, 0.18);
  frame.beam('woodDark', [-X0 + lean, Y1 - 0.08, Z1], [X0 - lean, Y1 - 0.08, Z1], 0.22, 0.18);
  // 楼板下的龙骨（中间留空，光能照进机坑）
  for (const z of [-0.85, 0.42]) frame.beam('woodDark', [-X0 + lean, Y1 - 0.08, z], [X0 - lean, Y1 - 0.08, z], 0.14, 0.14);

  // ---------- 机坑：退水壶 ----------
  const bz = 0.66;
  for (const s of [-1, 1]) {
    frame.add('wood', box(4.96, 0.62, 0.07), [0, 0.72, wz + s * bz]);
    frame.add('wood', box(0.07, 0.62, bz * 2), [s * 2.48, 0.72, wz]);
    frame.add('bronze', box(5.02, 0.04, 0.09), [0, 1.04, wz + s * bz]);
    frame.add('bronze', box(0.09, 0.04, bz * 2 + 0.07), [s * 2.48, 1.04, wz]);
    for (const x of [-1.6, 0, 1.6]) frame.add('bronze', box(0.05, 0.62, 0.085), [x, 0.72, wz + s * bz]);
  }
  frame.add('woodDark', box(4.96, 0.04, bz * 2), [0, 0.44, wz]);

  // ---------- 枢轴承 ----------
  const zr = wz - 0.72;
  frame.beam('wood', [0, 0.42, zr], [0, wy - 0.02, zr], 0.13, 0.11);
  for (const s of [-1, 1]) frame.beam('wood', [s * 0.62, 0.42, zr], [s * 0.05, wy - 0.5, zr], 0.08, 0.08);
  frame.add('bronze', ring(0.078, 0.14, 0.12, 28), [0, wy, zr]);
  const zf = -0.98;
  frame.beam('wood', [0, 0.42, zf], [0, wy - 0.12, zf], 0.14, 0.12);
  frame.add('bronze', ring(0.078, 0.14, 0.12, 28), [0, wy, zf]);
  frame.beam('wood', [-0.7, 0.42, zf], [-0.05, wy - 0.7, zf], 0.08, 0.08);
  frame.beam('wood', [0.7, 0.42, zf], [0.05, wy - 0.7, zf], 0.08, 0.08);

  // ---------- 天衡支架、格叉支架、天锁支架 ----------
  const [bx, by] = L.BEAM_PIVOT, [fx, fy] = L.FORK_PIVOT, zB = wz + L.ZB;
  frame.beam('woodDark', [-X0 + 0.3, 5.42, zB + 0.13], [X0 - 0.3, 5.42, zB + 0.13], 0.14, 0.10);
  for (const s of [-1, 1]) (s < 0 ? pav : frame).beam('woodDark', [s * (X0 - 0.34), 0.42, zB + 0.13], [s * (X0 - 0.40), 5.42, zB + 0.13], 0.12, 0.10);
  frame.beam('wood', [bx, 5.42, zB + 0.10], [bx, by - 0.08, zB + 0.10], 0.10, 0.045);
  frame.add('iron', cyl(0.028, 0.028, 0.26, 14), [bx, by, zB + 0.03], RX);
  frame.beam('wood', [fx, 0.42, zB + 0.12], [fx, fy + 0.07, zB + 0.12], 0.12, 0.06);
  frame.beam('wood', [fx, 0.42, zB - 0.12], [fx, fy + 0.07, zB - 0.12], 0.10, 0.04);
  frame.add('iron', cyl(0.026, 0.026, 0.32, 14), [fx, fy, zB], RX);

  // ---------- 天池与平水壶 ----------
  const tank = (x0, x1, y0, y1, z0, z1, wy2) => {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, h = y1 - y0, d = z1 - z0, t = 0.05;
    frame.add('wood', box(w, t, d), [cx, y0, cz]);
    for (const s of [-1, 1]) { frame.add('wood', box(w, h, t), [cx, y0 + h / 2, cz + s * d / 2]); frame.add('wood', box(t, h, d), [cx + s * w / 2, y0 + h / 2, cz]); }
    for (const y of [y0 + 0.06, y1 - 0.05]) { for (const s of [-1, 1]) { frame.add('bronze', box(w + 0.09, 0.05, 0.02), [cx, y, cz + s * (d / 2 + 0.03)]); frame.add('bronze', box(0.02, 0.05, d + 0.09), [cx + s * (w / 2 + 0.03), y, cz]); } }
    return { cx, cz, w: w - t, d: d - t, y: wy2 };
  };
  const waters = [];
  waters.push(tank(2.50, 3.42, 3.42, 3.92, wz - 0.42, wz + 0.42, 3.80));   // 平水壶
  waters.push(tank(2.62, 3.42, 4.30, 4.95, wz - 0.42, wz + 0.60, 4.80));   // 天池
  for (const x of [2.6, 3.36]) for (const z of [wz - 0.30, wz + 0.5]) frame.beam('woodDark', [x, 3.94, z], [x, 4.28, z], 0.06, 0.06);
  for (const z of [wz + 0.36, wz - 0.12]) frame.beam('woodDark', [3.36, 0.42, z], [3.36, 3.40, z], 0.10, 0.10);
  frame.beam('woodDark', [2.58, 0.42, wz + 0.36], [2.58, 3.40, wz + 0.36], 0.10, 0.10);
  waters.push({ cx: 0, cz: wz, w: 4.9, d: bz * 2 - 0.05, y: L.SUMP_Y });
  // 渴乌（虹吸嘴）：平水壶 -> 水斗；天池 -> 平水壶
  const pipe = (pts, r) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))); frame.add('bronze', new THREE.TubeGeometry(c, 24, r, 14, false)); const e = pts[pts.length - 1], b = pts[pts.length - 2]; frame.bar('bronze', [e[0] + (b[0] - e[0]) * 0.15, e[1] + (b[1] - e[1]) * 0.15, e[2]], e, r + 0.012, 16); };
  pipe([[2.52, 3.55, wz], [2.36, 3.53, wz], [2.16, 3.40, wz], [2.00, 3.30, wz]], 0.052);
  pipe([[2.64, 4.42, wz - 0.12], [2.52, 4.42, wz - 0.12], [2.46, 4.36, wz - 0.12], [2.46, 4.30, wz - 0.12]], 0.03);

  // ---------- 天柱的托座 ----------
  frame.beam('woodDark', [-1.9, 1.42, 0], [1.9, 1.42, 0], 0.12, 0.14);
  for (const s of [-1, 1]) frame.beam('woodDark', [s * 1.9, 0.42, 0], [s * 1.9, 1.5, 0], 0.12, 0.12);
  frame.add('bronze', cyl(0.12, 0.10, 0.06, 24), [0, 1.49, 0]);
  frame.add('woodDark', box(0.4, 0.10, 0.4), [0, 0.46, L.DAY_Z]);

  // ================= 木阁（五层，正面） =================
  const kg = new Kit(), zF = 2.62, W = 1.62;
  const levels = [[1.34, 2.44], [2.66, 3.42], [3.58, 4.20], [4.38, 4.94], [5.10, 5.62]];
  // 首层台面（中间留槽，拨尾从槽里垂下）与台下敞口
  kg.add('woodLight', box(3.7, 0.05, 0.26), [0, 1.315, 3.30]);
  kg.add('woodLight', box(3.7, 0.05, 0.12), [0, 1.315, 2.49]);
  kg.add('red', box(3.74, 0.10, 0.06), [0, 1.30, 3.45]);
  for (const x of [-1.84, 1.84]) { kg.beam('red', [x, 0.42, 3.38], [x, 2.42, 3.38], 0.11, 0.11); kg.beam('red', [x, 0.42, 2.5], [x, 2.42, 2.5], 0.11, 0.11); kg.add('stone', cyl(0.12, 0.10, 0.08, 16), [x, 0.45, 3.38]); }
  kg.add('red', box(3.74, 0.12, 0.10), [0, 0.50, 3.40]);
  for (const s of [-1, 1]) for (const z of [3.38]) kg.add('redDark', box(0.32, 0.72, 0.05), [s * 1.66, 0.92, z]);
  // 首层背板与三门
  kg.add('redDark', box(3.7, 1.10, 0.04), [0, 1.89, 2.42]);
  for (const x of [0.52, -0.2, -0.92]) {
    kg.add('woodDark', box(0.60, 0.92, 0.03), [x, 1.80, 2.445]);
    kg.add('gold', box(0.64, 0.025, 0.035), [x, 2.27, 2.45]);
    for (const e of [-1, 1]) kg.add('gold', box(0.02, 0.92, 0.035), [x + e * 0.31, 1.80, 2.45]);
  }
  kg.add('red', box(3.9, 0.12, 0.12), [0, 2.42, 3.38]);
  roof(kg, { c: [0, 2.47, 2.90], a: 2.15, b: 0.80, a1: 1.75, b1: 0.36, h: 0.20, up: 0.12, tile: 0.09 });
  // 二至五层：敞廊，司辰木人随机轮转过
  for (let i = 1; i < 5; i++) {
    const [y0, y1] = levels[i], w = W - (i - 1) * 0.03, zf2 = 2.72 - i * 0.012;
    kg.add('woodLight', box(w * 2 + 0.2, 0.05, 0.34), [0, y0 - 0.04, zf2 - 0.10]);
    for (const x of [-w, -0.62, 0.62, w]) kg.beam('red', [x, y0 - 0.02, zf2], [x, y1, zf2], 0.075, 0.075);
    for (const s of [-1, 1]) { kg.add('plaster', box(w - 0.66, y1 - y0 - 0.02, 0.03), [s * (w + 0.62) / 2, (y0 + y1) / 2, zf2 - 0.02]); kg.add('green', box(w - 0.80, 0.03, 0.045), [s * (w + 0.62) / 2, y0 + (y1 - y0) * 0.5, zf2 - 0.015]); for (const e of [-0.25, 0, 0.25]) kg.add('green', box(0.03, y1 - y0 - 0.04, 0.045), [s * (w + 0.62) / 2 + e, (y0 + y1) / 2, zf2 - 0.015]); }
    kg.add('red', box(w * 2 + 0.16, 0.08, 0.09), [0, y1, zf2]);
    kg.add('green', box(1.2, 0.045, 0.05), [0, y1 - 0.06, zf2]);
    for (const y of [0.05, 0.14]) kg.add('red', box(1.22, 0.022, 0.022), [0, y0 + y, zf2 + 0.03]);
    roof(kg, { c: [0, y1 + 0.04, zf2 - 0.22], a: w + 0.34, b: 0.50, a1: w + 0.02, b1: 0.20, h: 0.14, up: 0.10, tile: 0.085 });
  }
  scene.add(kg.build());

  // ================= 外墙（可化开） =================
  const wall = (x0, z0, x1, z1, y0, y1, lx0, lz0, lx1, lz1, n, m = 'wood') => {
    for (let i = 0; i < n; i++) {
      const a = i / n, b = (i + 1) / n, g = 0.012;
      const P = (t, y) => { const f = (y - y0) / (y1 - y0); return new THREE.Vector3(x0 + (x1 - x0) * t + (lx0 + (lx1 - lx0) * t) * f, y, z0 + (z1 - z0) * t + (lz0 + (lz1 - lz0) * t) * f); };
      const p = [P(a + g / 2, y0), P(b - g / 2, y0), P(b - g / 2, y1), P(a + g / 2, y1)];
      const geo = new THREE.BufferGeometry();
      const ps = [p[0], p[1], p[2], p[0], p[2], p[3]].flatMap((q) => q.toArray());
      geo.setAttribute('position', new THREE.Float32BufferAttribute(ps, 3));
      const o = i * 0.37;
      geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, o, 0, o + 0.5, 4.5, o + 0.5, 0, o, 4.5, o + 0.5, 4.5, o], 2));
      geo.computeVertexNormals();
      shell.add(m, geo);
    }
  };
  const back = (w, h, p, r) => shell.add('woodDark', box(w, h, 0.03), p, r);
  const tilt = Math.atan2(lean, Y1 - 0.5), my = (0.5 + Y1) / 2;
  back(2 * X0 - 0.3, Y1 - 0.5, [0, my, Z0 - 0.02 + lean / 2], [tilt, 0, 0]);
  for (const s of [-1, 1]) {
    back(Z1 - Z0 - 0.1, Y1 - 0.5, [s * (X0 + 0.02 - lean / 2), my, (Z0 + Z1) / 2 + 0.08], new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, s * tilt)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0))));
    back(X0 - 2.0, Y1 - 0.5, [s * (1.92 + X0 - lean) / 2, my, Z1 + 0.02]);
  }
  const e = 0.06;
  wall(-X0 - e, Z0 - e, X0 + e, Z0 - e, 0.5, Y1, lean, lean, -lean, lean, 26);
  for (const s of [-1, 1]) wall(s * (X0 + e), Z0 - e, s * (X0 + e), Z1 + e, 0.5, Y1, -s * lean, lean, -s * lean, 0, 22);
  for (const s of [-1, 1]) wall(s * 1.92, Z1 + e, s * (X0 + e), Z1 + e, 0.5, Y1, 0, 0, -s * lean, 0, 7);
  // 腰枋
  for (const y of [2.2, 3.95]) {
    const f = ((y - 0.5) / (Y1 - 0.5)) * lean, xx = X0 + 0.09 - f;
    shell.beam('red', [-xx, y, Z0 - 0.09 + f], [xx, y, Z0 - 0.09 + f], 0.12, 0.07);
    for (const s of [-1, 1]) { shell.beam('red', [s * xx, y, Z0 - 0.09 + f], [s * xx, y, Z1 + 0.09], 0.12, 0.07); shell.beam('red', [s * 1.92, y, Z1 + 0.10], [s * xx, y, Z1 + 0.10], 0.12, 0.07); }
  }
  // 侧面登台木梯
  for (const s of [1]) {
    const xs = s * (X0 + 0.55), n = 22;
    for (let i = 0; i < n; i++) shell.add('woodLight', box(0.78, 0.05, 0.28), [xs, 0.5 + (i + 1) * (5.3 / n), 2.6 - i * 0.262]);
    for (const e2 of [-0.42, 0.42]) { shell.beam('woodDark', [xs + e2, 0.45, 2.8], [xs + e2, 5.85, -3.1], 0.14, 0.06); }
    for (let i = 0; i <= 8; i++) { const t = i / 8; shell.beam('red', [xs + 0.42, 0.45 + 5.4 * t, 2.8 - 5.9 * t], [xs + 0.42, 1.2 + 5.4 * t, 2.8 - 5.9 * t], 0.05, 0.05); if (i % 2 === 0 && t > 0.1) shell.beam('woodDark', [xs, 0.42, 2.8 - 5.9 * t], [xs, 0.42 + 5.3 * t, 2.8 - 5.9 * t], 0.10, 0.10); }
    shell.beam('red', [xs + 0.42, 1.2, 2.8], [xs + 0.42, 6.6, -3.1], 0.055, 0.055);
  }
  // 二层披檐
  roof(shell, { c: [0, Y1 + 0.05, -0.42], a: X0 + 0.45, b: 3.62, a1: 2.95, b1: 2.50, h: 0.62, up: 0.28, tile: 0.15 });

  // ================= 二层：浑象室 =================
  const y2 = 6.42, y3 = 8.45, hx = 2.55, hzc = -0.62, hz = 2.05;
  frame.beam('woodDark', [-1.7, 6.02, L.GLOBE[2] - 0.9], [1.7, 6.02, L.GLOBE[2] - 0.9], 0.12, 0.12);
  frame.beam('woodDark', [-1.7, 6.02, L.GLOBE[2] + 0.72], [1.7, 6.02, L.GLOBE[2] + 0.72], 0.12, 0.12);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) post(frame, sx * hx, hzc + sz * hz, Y1 - 0.02, y3, 0.15);
  for (const sz of [-1, 1]) frame.beam('woodDark', [-hx, y3, hzc + sz * hz], [hx, y3, hzc + sz * hz], 0.18, 0.15);
  for (const sx of [-1, 1]) frame.beam('woodDark', [sx * hx, y3, hzc - hz], [sx * hx, y3, hzc + hz], 0.15, 0.18);
  for (const s of [-1, 1]) {
    wall(-hx, hzc + s * (hz + 0.03), hx, hzc + s * (hz + 0.03), y2 - 0.3, y3, 0, 0, 0, 0, 14, 'plaster');
    wall(s * (hx + 0.03), hzc - hz, s * (hx + 0.03), hzc + hz, y2 - 0.3, y3, 0, 0, 0, 0, 12, 'plaster');
    for (let i = 0; i < 9; i++) shell.add('green', box(0.06, 1.7, 0.06), [-hx * 0.62 + (i / 8) * hx * 1.24, 7.45, hzc + s * (hz + 0.06)]);
    for (const y of [6.6, 8.3]) shell.add('green', box(hx * 1.3, 0.06, 0.06), [0, y, hzc + s * (hz + 0.07)]);
  }
  for (const s of [-1, 1]) { shell.add('plaster', box(hx * 2, 2.3, 0.03), [0, 7.28, hzc + s * hz]); shell.add('plaster', box(0.03, 2.3, hz * 2), [s * hx, 7.28, hzc]); }
  // 地柜：地浑圈与子午圈
  const [gx, gy, gz] = L.GLOBE, R = L.GLOBE_R;
  frame.add('woodDark', ring(R + 0.06, R + 0.24, 0.07, 72), [gx, gy, gz], RX);
  frame.add('gold', ring(R + 0.045, R + 0.065, 0.08, 72), [gx, gy, gz], RX);
  frame.add('bronze', ring(R + 0.035, R + 0.085, 0.03, 96), [gx, gy, gz], [0, Math.PI / 2, 0]);
  for (let i = 0; i < 4; i++) { const a = (i * TAU) / 4 + Math.PI / 4; const p = [gx + (R + 0.15) * Math.cos(a), gz + (R + 0.15) * Math.sin(a)]; frame.beam('red', [p[0], 6.02, p[1]], [p[0], gy, p[1]], 0.09, 0.09); }
  frame.add('woodDark', box(2.5, 0.08, 1.9), [gx, 6.08, gz - 0.35]);

  // ================= 顶层：浑仪平台与板屋 =================
  const y4 = 8.62, px = 3.0, pz = 2.45;
  frame.add('woodLight', box(px * 2, 0.08, 1.35), [0, y4 - 0.05, hzc - pz + 0.675]);
  frame.add('woodLight', box(px * 2, 0.08, 1.95), [0, y4 - 0.05, hzc + pz - 0.975]);
  frame.add('woodLight', box(px * 2, 0.08, 1.62), [0, y4 - 0.05, hzc - 0.30]);
  for (const s of [-1, 1]) { frame.beam('red', [-px, y4 - 0.10, hzc + s * pz], [px, y4 - 0.10, hzc + s * pz], 0.12, 0.10); frame.beam('red', [s * px, y4 - 0.10, hzc - pz], [s * px, y4 - 0.10, hzc + pz], 0.10, 0.12); }
  const rl = 0.08;
  railing(frame, [[-px + rl, y4, hzc - pz + rl], [px - rl, y4, hzc - pz + rl], [px - rl, y4, hzc + pz - rl], [-px + rl, y4, hzc + pz - rl], [-px + rl, y4, hzc - pz + rl]], 0.46);
  // 浑仪的固定环与龙柱
  const [ax, ay, az] = L.ARM, ra = 0.86, u = new THREE.Vector3(0, Math.sin(L.LAT), -Math.cos(L.LAT));
  const qEq = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), u);
  frame.add('patina', ring(ra - 0.03, ra + 0.05, 0.05, 96), [ax, ay, az], RX);                    // 地平
  frame.add('patina', ring(ra - 0.03, ra + 0.03, 0.05, 96), [ax, ay, az], [0, Math.PI / 2, 0]);   // 子午
  frame.add('patina', ring(ra - 0.05, ra - 0.01, 0.045, 96), [ax, ay, az], qEq);                  // 赤道
  for (let i = 0; i < 4; i++) {
    const a = (i * TAU) / 4 + Math.PI / 4, c = Math.cos(a), s = Math.sin(a), pts = [];
    for (let j = 0; j <= 10; j++) { const t = j / 10, r = ra + 0.03 + 0.17 * Math.sin(t * Math.PI) * (1 - t * 0.4) + 0.10 * (1 - t); const tw = 0.13 * Math.sin(t * 7); pts.push(new THREE.Vector3(ax + (r) * Math.cos(a + tw), y4 - 0.02 + t * (ay - y4), az + (r) * Math.sin(a + tw))); }
    frame.add('patina', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.052, 10, false));
    frame.add('patina', sphere(0.085, 14, 10), [ax + (ra + 0.05) * c, ay - 0.06, az + (ra + 0.05) * s]);
    frame.add('patina', cyl(0.13, 0.09, 0.08, 20), [ax + (ra + 0.13) * c, y4 + 0.02, az + (ra + 0.13) * s]);
  }
  frame.add('patina', cyl(0.10, 0.07, 0.5, 20), [ax, ay - ra - 0.27, az]);
  // 板屋（可脱摘）
  const cxz = [[-1.85, -1.95], [1.85, -1.95], [1.85, 1.35], [-1.85, 1.35]];
  for (const [x, z] of cxz) { pav.beam('red', [x, y4, hzc + z + 0.1], [x, 11.35, hzc + z + 0.1], 0.13, 0.13); pav.add('stone', cyl(0.14, 0.12, 0.08, 16), [x, y4 + 0.03, hzc + z + 0.1]); }
  for (const z of [-1.85, 1.45]) { pav.beam('green', [-1.95, 11.2, hzc + z], [1.95, 11.2, hzc + z], 0.16, 0.09); pav.beam('red', [-1.95, 11.38, hzc + z], [1.95, 11.38, hzc + z], 0.10, 0.14); }
  for (const x of [-1.85, 1.85]) { pav.beam('green', [x, 11.2, hzc - 1.95], [x, 11.2, hzc + 1.55], 0.09, 0.16); pav.beam('red', [x, 11.38, hzc - 1.95], [x, 11.38, hzc + 1.55], 0.14, 0.10); }
  roof(pav, { c: [0, 11.42, hzc - 0.2], a: 2.75, b: 2.55, a1: 0.95, b1: 0.05, h: 1.25, up: 0.42, tile: 0.14 });
  pav.beam('ridge', [-1.02, 12.70, hzc - 0.2], [1.02, 12.70, hzc - 0.2], 0.16, 0.14);
  for (const s of [-1, 1]) { pav.add('ridge', lathe([[0, 0], [0.09, 0], [0.06, 0.16], [0.10, 0.26], [0, 0.40]], 12), [s * 0.98, 12.68, hzc - 0.2]); }
  for (const [s, k] of [[1, 'a'], [-1, 'b']]) pav.bar('ridge', [s * 0.95, 12.68, hzc - 0.2], [s * 0.95, 12.68, hzc - 0.2 + 0.01], 0.04);

  scene.add(base.build({ cast: false }));
  const frameG = frame.build(); scene.add(frameG);
  const shellG = shell.build({ mats: shellMats }); scene.add(shellG);
  const pavG = pav.build({ mats: pavMats }); scene.add(pavG);

  // 匾额
  const sign = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.42, 0.05), [0, 1, 2, 3, 4, 5].map((i) => i === 4
    ? new THREE.MeshStandardMaterial({ map: plaque('水运仪象台', { w: 768, h: 216, size: 118, bg: '#1d2b38', fg: '#e9c06a', border: '#c89a44' }), roughness: 0.5 }) : MAT.ink));
  sign.position.set(0, 6.08, 3.02); sign.rotation.x = 0.12; sign.castShadow = true;
  scene.add(sign);

  // ---------- 静水面 ----------
  const waterMat = new THREE.MeshStandardMaterial({ color: '#2f86a6', roughness: 0.08, metalness: 0.0, transparent: true, opacity: 0.86, envMapIntensity: 1.6 });
  const wu = { uT: { value: 0 }, uSp: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, -99, 0)) } };
  waterMat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, wu);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform float uT; uniform vec4 uSp[6];')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec2 gg = vec2(0.);
        vec2 q = vWp.xz;
        gg += .05*vec2(cos(q.x*9.+uT*2.1+q.y*4.), cos(q.y*11.-uT*1.7+q.x*3.));
        gg += .035*vec2(cos(q.x*23.-uT*3.3), sin(q.y*21.+uT*2.9));
        for(int i=0;i<6;i++){ vec2 d=q-uSp[i].xy; float a=uT-uSp[i].z, r=length(d)+1e-3; float w=exp(-pow((r-a*.55)*9.,2.))*exp(-a*2.2)*step(0.,a); gg += d/r*sin((r-a*.55)*46.)*w*.55; }
        normal = normalize((viewMatrix*vec4(normalize(vec3(-gg.x,1.,-gg.y)),0.)).xyz);`);
  };
  for (const w of waters) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w.w, w.d).rotateX(-Math.PI / 2), waterMat);
    m.position.set(w.cx, w.y, w.cz); m.receiveShadow = true; scene.add(m);
  }
  let si = 0, lastS = 0;
  const water = {
    update(t, st) {
      wu.uT.value = t;
      if (st.splash !== lastS && t - (wu.uSp.value[(si + 5) % 6].z) > 0.12) { lastS = st.splash; wu.uSp.value[si].set(st.splashX, st.splashZ, t, 0); si = (si + 1) % 6; }
    },
    reset() { for (const v of wu.uSp.value) v.z = -99; lastS = 0; },
  };

  for (const g of [shellG, pavG]) g.traverse((o) => { o.userData.noPre = true; });
  function setCut(v, vp) {
    shellU.uCut.value = v; pavU.uCut.value = vp;
    shellG.visible = v < 0.999; pavG.visible = vp < 0.999;
    shellG.traverse((o) => { if (o.isMesh) o.castShadow = v < 0.35; });
    pavG.traverse((o) => { if (o.isMesh) o.castShadow = vp < 0.7; });
  }
  setCut(0, 0);
  return { setCut, water };
}

// 绢本底色 + 远山淡墨 + 地面
export function buildScenery(scene, renderer) {
  // 远山先烘焙成一张全景图（仰角 -40°..90°），之后每帧只需查表
  const paint = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `varying vec2 vUv;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
      void main(){ float az=(vUv.x-.5)*6.2831853, el=mix(-.698,1.5708,vUv.y*vUv.y);
        vec3 c=mix(vec3(.86,.78,.62),vec3(.93,.875,.74),smoothstep(-.05,.35,el));
        c=mix(c,vec3(.78,.76,.66),smoothstep(.5,1.4,el)*.6);
        vec2 q=vec2(cos(az),sin(az))*2.;
        for(int k=0;k<3;k++){ float f=float(k);
          float r=fb(q*(1.6+f*.8)+f*9.3)*(.34-f*.05)+fb(q*7.+f*3.)*.045-.03+(2.-f)*.035-.02;
          float m=smoothstep(r+.006,r-.004,el);
          float mist=smoothstep(r-.16,r,el);
          vec3 ink=mix(vec3(.44,.56,.54),vec3(.30,.44,.44),f*.5);
          c=mix(c,ink,m*mist*(.30+.13*f)); }
        c*= .985+.03*n(vec2(az*160.,el*160.));
        gl_FragColor=vec4(c,1.); }`,
  });
  const rt = new THREE.WebGLRenderTarget(4096, 768, { type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.RepeatWrapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), paint); quad.frustumCulled = false;
  const s1 = new THREE.Scene(); s1.add(quad);
  renderer.setRenderTarget(rt); renderer.render(s1, new THREE.Camera()); renderer.setRenderTarget(null); paint.dispose();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(60, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { t: { value: rt.texture } },
    vertexShader: 'varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vD; uniform sampler2D t;
      void main(){ vec3 d=normalize(vD); float el=asin(d.y);
        gl_FragColor=vec4(textureLod(t,vec2(atan(d.x,d.z)/6.2831853+.5,sqrt(clamp((el+.698)/2.2688,0.,1.))),0.).rgb,1.); }`,
  }));
  sky.renderOrder = 10; sky.frustumCulled = false;
  scene.add(sky);
  const gm = new THREE.MeshStandardMaterial({ color: '#d9c69c', roughness: 1, envMapIntensity: 0.4, transparent: true });
  gm.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec2 t=abs(fract(vWp.xz*.5)-.5); float ln=smoothstep(.488,.497,max(t.x,t.y)); diffuseColor.rgb*=1.-ln*.16;
        diffuseColor.a=1.-smoothstep(9.,26.,length(vWp.xz));`);
  };
  const ground = new THREE.Mesh(new THREE.CircleGeometry(30, 64).rotateX(-Math.PI / 2), gm);
  ground.receiveShadow = true; scene.add(ground);
  return { sky };
}

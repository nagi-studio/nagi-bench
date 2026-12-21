// 造型工具箱：程序化贴图、材质、基础几何与按材质合并。
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const TAU = Math.PI * 2;
let seed = 7;
export const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };

function canvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  return c;
}
export function tex(c, { srgb = true, repeat = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  return t;
}

// 木纹：沿 u 方向的细长条纹
const grain = canvas(512, 512, (g, w, h) => {
  g.fillStyle = '#dcdcdc'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) {
    const y = rnd() * h, len = 80 + rnd() * 432, x = rnd() * w, d = rnd();
    g.strokeStyle = d < 0.6 ? `rgba(90,80,70,${0.05 + rnd() * 0.16})` : `rgba(255,255,255,${0.05 + rnd() * 0.18})`;
    g.lineWidth = 0.5 + rnd() * 2.2;
    g.beginPath(); g.moveTo(x, y);
    g.bezierCurveTo(x + len * 0.3, y + rnd() * 6 - 3, x + len * 0.6, y + rnd() * 6 - 3, x + len, y + rnd() * 5 - 2.5);
    g.stroke();
    if (x + len > w) { g.beginPath(); g.moveTo(x - w, y); g.lineTo(x + len - w, y); g.stroke(); }
  }
  for (let i = 0; i < 5; i++) {
    const x = rnd() * w, y = rnd() * h;
    for (let k = 6; k > 0; k--) { g.strokeStyle = `rgba(80,65,50,${0.10})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(x, y, k * 5, k * 2, 0, 0, TAU); g.stroke(); }
  }
});
const grainTex = tex(grain);

const lacquer = canvas(256, 256, (g, w, h) => {
  g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '120,100,90' : '255,255,255'},${rnd() * 0.10})`; g.fillRect(rnd() * w, rnd() * h, 20 + rnd() * 90, 1 + rnd() * 2); }
});
const lacquerTex = tex(lacquer);

const stone = canvas(512, 512, (g, w, h) => {
  g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { const v = 150 + rnd() * 105; g.fillStyle = `rgba(${v},${v},${v},0.25)`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); }
  g.strokeStyle = 'rgba(70,64,56,0.55)'; g.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    g.beginPath(); g.moveTo(0, i * 128 + 1); g.lineTo(w, i * 128 + 1); g.stroke();
    for (let j = 0; j < 2; j++) { const x = j * 256 + (i % 2) * 128 + 1; g.beginPath(); g.moveTo(x, i * 128); g.lineTo(x, i * 128 + 128); g.stroke(); }
  }
});
const stoneTex = tex(stone);

// ---------- 材质 ----------
const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0, envMapIntensity: 0.55, ...o });
const wood = (color, o = {}) => std(color, { map: grainTex, bumpMap: grainTex, bumpScale: 0.6, ...o });
export const MAT = {
  wood: wood('#a8713f'),
  woodDark: wood('#6b4327'),
  woodLight: wood('#cf9f62'),
  red: std('#98301f', { map: lacquerTex, roughness: 0.5 }),
  redDark: std('#7a2418', { map: lacquerTex, roughness: 0.55 }),
  green: std('#3f7a68', { map: lacquerTex, roughness: 0.55 }),
  tile: std('#40645f', { roughness: 0.62 }),
  ridge: std('#2f4a4a', { roughness: 0.6 }),
  plaster: std('#efe3c8', { map: lacquerTex, roughness: 0.9 }),
  stone: std('#cdbf9f', { map: stoneTex, bumpMap: stoneTex, bumpScale: 0.8, roughness: 0.95 }),
  bronze: std('#c08d3e', { metalness: 0.85, roughness: 0.34, envMapIntensity: 1.1 }),
  patina: std('#5c8f7c', { metalness: 0.45, roughness: 0.5, envMapIntensity: 0.9 }),
  iron: std('#4a4c52', { metalness: 0.75, roughness: 0.45, envMapIntensity: 0.9 }),
  gold: std('#e2b04a', { metalness: 0.8, roughness: 0.28, envMapIntensity: 1.2 }),
  skin: std('#eac39c', { roughness: 0.7 }),
  ink: std('#23201e', { roughness: 0.6 }),
  robeRed: std('#b8392a', { roughness: 0.85 }),
  robeGreen: std('#3e7f63', { roughness: 0.85 }),
  robePurple: std('#5f3f78', { roughness: 0.85 }),
  hide: std('#ead7b2', { roughness: 0.8 }),
  horn: std('#f6ead0', { transparent: true, opacity: 0.16, roughness: 0.25, depthWrite: false, side: THREE.DoubleSide }),
};

// 软件渲染档：非金属改用 Lambert，省掉环境反射与凹凸的逐像素开销
export function useLiteMaterials() {
  for (const k in MAT) {
    const m = MAT[k];
    if (m.metalness > 0.4) { m.bumpMap = null; continue; }
    MAT[k] = new THREE.MeshLambertMaterial({ color: m.color, map: m.map, transparent: m.transparent, opacity: m.opacity, depthWrite: m.depthWrite, side: m.side });
  }
}

// ---------- 高亮：正在“传力”的零件泛出暖光（只改自发光，不动位置） ----------
export const HILITE = new THREE.Color('#ff7a1c');
export class Glow {
  constructor() { this.mats = {}; this.value = 0; }
  mat(key) {
    if (!this.mats[key]) {
      const m = MAT[key].clone();
      m.emissive = HILITE.clone(); m.emissiveIntensity = 0;
      this.mats[key] = m;
    }
    return this.mats[key];
  }
  set(v) {
    if (v === this.value) return;
    this.value = v;
    for (const k in this.mats) this.mats[k].emissiveIntensity = v * 0.55;
  }
}

// ---------- 几何 ----------
// 盒子，uv 以米为单位、u 沿最长边（木纹顺着料走）
export function box(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv, p = g.attributes.position, n = g.attributes.normal;
  const s = [w, h, d], ou = rnd(), ov = rnd();
  for (let i = 0; i < uv.count; i++) {
    const c = [p.getX(i), p.getY(i), p.getZ(i)];
    const nn = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))];
    const ax = [0, 1, 2].filter((k) => nn[k] < 0.5).sort((a, b) => s[b] - s[a]);
    uv.setXY(i, c[ax[0]] * 0.9 + ou, c[ax[1]] * 1.6 + ov);
  }
  return g;
}
export function cyl(r0, r1, h, seg = 20, open = false) {
  const g = new THREE.CylinderGeometry(r1, r0, h, seg, 1, open);
  const uv = g.attributes.uv, p = g.attributes.position, o = rnd();
  for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getY(i) * 0.9 + o, uv.getX(i) * Math.max(r0, r1) * 6);
  return g;
}
export const lathe = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
export const sphere = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);
export const torus = (R, r, seg = 72, rs = 8) => new THREE.TorusGeometry(R, r, rs, seg);
// 矩形截面圆环，轴为 z
export function ring(r0, r1, h, seg = 72) {
  const g = new THREE.LatheGeometry([[r0, -h / 2], [r1, -h / 2], [r1, h / 2], [r0, h / 2], [r0, -h / 2]].map(([x, y]) => new THREE.Vector2(x, y)), seg).toNonIndexed();
  g.computeVertexNormals();
  g.rotateX(Math.PI / 2);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * r1 * 5.6, uv.getY(i) * 0.6);
  return g;
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);
// 收集器：add(材质名, 几何, 位置, 欧拉角 | 四元数, 缩放)；build() 时按材质合并
export class Kit {
  constructor(glow = null) { this.parts = new Map(); this.glow = glow; }
  add(mat, geom, p = [0, 0, 0], r = null, s = null) {
    const g = geom.clone();
    if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
    if (r && r.w !== undefined) _q.set(r.x, r.y, r.z, r.w);
    else if (r) _q.setFromEuler(_e.set(r[0], r[1], r[2])); else _q.identity();
    _p.set(...p);
    if (s) _s.set(...(Array.isArray(s) ? s : [s, s, s])); else _s.set(1, 1, 1);
    g.applyMatrix4(_m.compose(_p, _q, _s));
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!this.parts.has(mat)) this.parts.set(mat, []);
    this.parts.get(mat).push(g);
    return this;
  }
  // 两点之间的圆杆 / 方杆
  bar(mat, a, b, r, seg = 10, r2 = r) {
    const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), d = Bv.clone().sub(A), l = d.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    return this.add(mat, cyl(r, r2, l, seg), A.add(Bv).multiplyScalar(0.5).toArray(), q);
  }
  beam(mat, a, b, w, d) {
    const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), v = Bv.clone().sub(A), l = v.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize());
    return this.add(mat, box(w, l, d), A.add(Bv).multiplyScalar(0.5).toArray(), q);
  }
  build({ cast = true, receive = true, mats = MAT } = {}) {
    const grp = new THREE.Group();
    for (const [k, list] of this.parts) {
      const mesh = new THREE.Mesh(mergeGeometries(list, false), this.glow ? this.glow.mat(k) : mats[k]);
      const tr = mesh.material.transparent;
      mesh.castShadow = cast && !tr; mesh.receiveShadow = receive && !tr;
      grp.add(mesh);
    }
    return grp;
  }
}

// 曲面坡屋顶：檐口矩形 (a,b) -> 顶部矩形 (a1,b1)，带瓦垄与翼角起翘
export function roof(kit, { c, a, b, a1, b1, h, up = 0.25, n = 1, mat = 'tile', tile = 0.11, thick = 0.05 }) {
  const [cx, cy, cz] = c;
  const surf = (side, s, t, lift) => {
    const sw = side % 2 === 0; // 0:+z 1:+x 2:-z 3:-x
    const sg = side < 2 ? 1 : -1;
    const ea = a + (a1 - a) * t, eb = b + (b1 - b) * t;
    const k = Math.pow(Math.abs(s), 3.2) * Math.pow(1 - t, 2);
    const ext = 1 + 0.055 * k;
    const y = cy + h * (0.38 * t + 0.62 * t * t) + up * k + lift;
    return sw ? [cx + s * ea * ext * sg, y, cz + sg * eb * ext] : [cx + sg * ea * ext, y, cz - s * eb * ext * sg];
  };
  for (let side = 0; side < 4; side++) {
    const L = 2 * (side % 2 === 0 ? a : b), rolls = Math.round(L / tile), nu = rolls * 4, nv = 9;
    const pos = [], idx = [], uv = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const s = (i / nu) * 2 - 1, t = j / nv;
      const width = side % 2 === 0 ? a + (a1 - a) * t : b + (b1 - b) * t;
      const ph = (s * width) / tile;
      pos.push(...surf(side, s, t, 0.032 * Math.pow(Math.abs(Math.cos(ph * Math.PI)), 1.5)));
      uv.push(s, t);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const p = j * (nu + 1) + i, q = p + nu + 1;
      idx.push(p, p + 1, q + 1, p, q + 1, q);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    kit.add(mat, g);
    // 檐板（底面）
    const sp = [], si = [], su = [];
    for (let j = 0; j <= 4; j++) for (let i = 0; i <= 24; i++) { sp.push(...surf(side, (i / 24) * 2 - 1, j / 4, -thick)); su.push(i / 4, j / 4); }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 24; i++) { const p = j * 25 + i, q = p + 25; si.push(p, q + 1, p + 1, p, q, q + 1); }
    const g2 = new THREE.BufferGeometry();
    g2.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    g2.setAttribute('uv', new THREE.Float32BufferAttribute(su, 2));
    g2.setIndex(si); g2.computeVertexNormals();
    kit.add('woodDark', g2);
    // 檐口瓦当线
    let prev = surf(side, -1, 0, -0.02);
    for (let i = 1; i <= 20; i++) { const q = surf(side, (i / 20) * 2 - 1, 0, -0.02); kit.bar('redDark', prev, q, 0.03, 6); prev = q; }
    // 戗脊
    prev = surf(side, 1, 0, 0.06);
    for (let j = 1; j <= 8; j++) { const q = surf(side, 1, j / 8, 0.05); kit.bar('ridge', prev, q, 0.045, 8); prev = q; }
  }
}

// 栏杆：沿折线
export function railing(kit, pts, h = 0.42, mat = 'red') {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = [pts[i], pts[i + 1]], l = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.max(1, Math.round(l / 0.62));
    for (let k = 0; k <= n; k++) {
      const t = k / n, p = [a[0] + (b[0] - a[0]) * t, a[1], a[2] + (b[2] - a[2]) * t];
      kit.add(mat, box(0.05, h + 0.06, 0.05), [p[0], p[1] + h / 2, p[2]]);
      kit.add('gold', sphere(0.028, 8, 6), [p[0], p[1] + h + 0.05, p[2]]);
    }
    for (const y of [h, h * 0.62, h * 0.18]) kit.beam(mat, [a[0], a[1] + y, a[2]], [b[0], b[1] + y, b[2]], 0.035, 0.035);
  }
}

// 宋人木偶：圆领袍、展脚幞头
export function figure(kit, p, s, robe, ry = 0) {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0));
  const at = (x, y, z) => { const v = new THREE.Vector3(x, y, z).multiplyScalar(s).applyQuaternion(q); return [p[0] + v.x, p[1] + v.y, p[2] + v.z]; };
  kit.add(robe, lathe([[0, 0], [0.20, 0], [0.205, 0.03], [0.165, 0.28], [0.125, 0.5], [0.15, 0.62], [0.12, 0.70], [0.05, 0.745], [0, 0.745]], 18), at(0, 0, 0), q, s);
  kit.add('ink', torus(0.132, 0.018, 20, 6), at(0, 0.47, 0), new THREE.Quaternion().copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0))), s);
  kit.add('skin', sphere(0.105, 16, 12), at(0, 0.835, 0.005), q, [s * 0.95, s * 1.08, s]);
  kit.add('ink', lathe([[0, 0.12], [0.075, 0.115], [0.10, 0.05], [0.112, 0], [0, 0]], 16), at(0, 0.88, -0.008), q, s);
  kit.add('ink', box(0.12, 0.10, 0.08), at(0, 0.995, -0.05), q, s);
  for (const e of [-1, 1]) {
    kit.add('ink', box(0.24, 0.022, 0.012), at(e * 0.20, 0.915, -0.07), q, s);
    kit.add('ink', sphere(0.013, 6, 5), at(e * 0.036, 0.845, 0.1), null, s);
  }
}

// 文字牌（系统字体，运行时画到画布）
export function plaque(lines, { w = 256, h = 256, bg = '#f1e3c2', fg = '#7a1d10', size = 96, border = '#8a5a2a', font = 'bold', dir = 'h' } = {}) {
  return tex(canvas(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = border; g.lineWidth = Math.max(4, w * 0.03); g.strokeRect(g.lineWidth, g.lineWidth, w - 2 * g.lineWidth, h - 2 * g.lineWidth);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `${font} ${size}px "Noto Serif CJK SC","Source Han Serif SC","Songti SC","STSong","SimSun","Noto Serif SC",serif`;
    const chars = dir === 'v' ? [...lines] : [lines];
    chars.forEach((c, i) => g.fillText(c, w / 2, dir === 'v' ? (h / chars.length) * (i + 0.5) + size * 0.03 : h / 2 + size * 0.04));
  }), { repeat: false });
}

// 造型工具:运行时生成的木纹/绢本纹理、"界画"式墨线、按材质合并的几何体
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

import { LITE } from './env.js';

let seed = 11;
export const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export const INK = 0x2b1c12;
export const COL = {
  silk: 0xe9dcc1, timber: 0xc79c6c, oak: 0x9c6238, lacquer: 0xb0432c, iron: 0x3d3f47,
  bronze: 0xc08a3e, stone: 0xb9b09c, tile: 0x4d6f70, water: 0x1f7fb4, gold: 0xe2ab3c, wall: 0xd8bd93,
};

function canvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  return c;
}
function tex(c, repeat = true) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
let woodTex, stoneTex, whiteTex;
const white = () => (whiteTex ??= tex(canvas(4, 4, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 4, 4); })));
function wood() {
  return (woodTex ??= tex(canvas(512, 256, (g, w, h) => {
    g.fillStyle = '#f4ece0'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 170; i++) {
      const y = rnd() * h, a = 0.03 + rnd() * 0.13;
      g.strokeStyle = `rgba(70,35,12,${a})`; g.lineWidth = 0.5 + rnd() * 2.2;
      g.beginPath();
      const ph = rnd() * 6, am = rnd() * 3;
      for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin((x / w) * Math.PI * 2 + ph) * am);
      g.stroke();
    }
    for (let i = 0; i < 5; i++) {
      const x = rnd() * w, y = rnd() * h;
      for (let r = 9; r > 1; r -= 2) { g.strokeStyle = 'rgba(70,35,12,.2)'; g.beginPath(); g.ellipse(x, y, r * 2, r * 0.7, 0, 0, 7); g.stroke(); }
    }
  })));
}
function stone() {
  return (stoneTex ??= tex(canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#f3eee4'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(60,50,40,${rnd() * 0.09})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 4, 1 + rnd() * 3); }
  })));
}

export function mat(kind, color, opt = {}) {
  if (kind === 'metal') return LITE ? new THREE.MeshLambertMaterial({ color, map: white(), ...opt }) : new THREE.MeshPhongMaterial({ color, specular: 0xffe2b0, shininess: 46, ...opt });
  if (kind === 'stone') return new THREE.MeshLambertMaterial({ color, map: stone(), ...opt });
  if (kind === 'plain') return new THREE.MeshLambertMaterial({ color, map: white(), ...opt });
  if (kind === 'water') return LITE ? new THREE.MeshLambertMaterial({ color: COL.water, map: white(), ...opt }) : new THREE.MeshPhongMaterial({ color: COL.water, specular: 0xcfeeff, shininess: 85, ...opt });
  return new THREE.MeshLambertMaterial({ color, map: wood(), ...opt });
}

// —— 几何体(木纹沿长边)——
export function box(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
  const dim = [w, h, d], p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  const ou = rnd(), ov = rnd();
  for (let i = 0; i < p.count; i++) {
    const nn = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))];
    const ax = [0, 1, 2].filter((k) => nn[k] < 0.5).sort((a, b) => dim[b] - dim[a]);
    const q = [p.getX(i), p.getY(i), p.getZ(i)];
    uv.setXY(i, q[ax[0]] * 0.45 + ou, q[ax[1]] * 1.1 + ov);
  }
  return g;
}
export function cyl(rt, rb, h, seg = 20, open = false, t0 = 0, tl = Math.PI * 2) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, open, t0, tl).toNonIndexed();
  const uv = g.attributes.uv, k = Math.max(rt, rb) * tl;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i) * h * 0.45, uv.getX(i) * k);
  return g;
}
export const ball = (r, s = 16) => new THREE.SphereGeometry(r, s, Math.ceil(s * 0.7)).toNonIndexed();
/** 圆环木圈:轴沿 y */
export function hoop(r0, r1, h, seg = 48, t0 = 0, tl = Math.PI * 2) {
  const pts = [[r0, -h / 2], [r1, -h / 2], [r1, h / 2], [r0, h / 2]];
  const pos = [], uv = [];
  const V = (k, t) => [pts[k][0] * Math.sin(t), pts[k][1], pts[k][0] * Math.cos(t)];
  for (let i = 0; i < seg; i++) {
    const a = t0 + (tl * i) / seg, b = t0 + (tl * (i + 1)) / seg;
    for (let k = 0; k < 4; k++) {
      const m = (k + 1) % 4;
      pos.push(...V(k, a), ...V(k, b), ...V(m, b), ...V(k, a), ...V(m, b), ...V(m, a));
      const u0 = a * r1 * 0.45, u1 = b * r1 * 0.45;
      uv.push(u0, k * 0.1, u1, k * 0.1, u1, k * 0.1 + 0.1, u0, k * 0.1, u1, k * 0.1 + 0.1, u0, k * 0.1 + 0.1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}
export function torus(R, r, seg = 64) { return new THREE.TorusGeometry(R, r, 8, seg).toNonIndexed(); }
/** z-y 平面内的凸多边形,沿 x 拉伸厚度 */
export function slab(poly, x0, x1) {
  const pos = [], n = poly.length;
  const P = (i, x) => [x, poly[i % n][1], poly[i % n][0]];
  for (let i = 1; i < n - 1; i++) {
    pos.push(...P(0, x1), ...P(i + 1, x1), ...P(i, x1));
    pos.push(...P(0, x0), ...P(i, x0), ...P(i + 1, x0));
  }
  for (let i = 0; i < n; i++) pos.push(...P(i, x0), ...P(i, x1), ...P(i + 1, x1), ...P(i, x0), ...P(i + 1, x1), ...P(i + 1, x0));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const uv = [];
  for (let i = 0; i < pos.length; i += 3) uv.push(pos[i + 2] * 0.6 + pos[i] * 0.4, pos[i + 1]);
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

const M = new THREE.Matrix4(), E = new THREE.Euler(), Q = new THREE.Quaternion();
export function at(g, x, y, z, rx = 0, ry = 0, rz = 0, order = 'XYZ') {
  M.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, order)), new THREE.Vector3(1, 1, 1));
  return g.applyMatrix4(M);
}
export const UP = new THREE.Vector3(0, 1, 0);
/** 两点之间的杆件(几何体原本沿 y) */
export function rod(a, b, make) {
  const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), l = D.length();
  const g = make(l);
  M.compose(A.addScaledVector(D, 0.5), Q.setFromUnitVectors(UP, D.normalize()), new THREE.Vector3(1, 1, 1));
  return g.applyMatrix4(M);
}

/** 按材质收集几何体,合并成少量网格,并勾墨线 */
export class Part {
  constructor(opt = {}) { this.map = new Map(); this.edges = []; this.opt = opt; this.mats = []; }
  add(m, g, edge = 32) {
    if (g.index) g = g.toNonIndexed();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!this.map.has(m)) this.map.set(m, []);
    this.map.get(m).push(g);
    if (edge) this.edges.push(new THREE.EdgesGeometry(g, edge));
    return this;
  }
  build(parent) {
    const o = new THREE.Group();
    for (const [m, gs] of this.map) {
      const mesh = new THREE.Mesh(mergeGeometries(gs), m);
      mesh.castShadow = this.opt.cast ?? true;
      mesh.receiveShadow = this.opt.receive ?? true;
      o.add(mesh); this.mats.push(m);
    }
    if (this.edges.length) {
      this.lineMat = new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: this.opt.ink ?? 0.55 });
      o.add(new THREE.LineSegments(mergeGeometries(this.edges), this.lineMat));
    }
    parent?.add(o);
    return o;
  }
}

// —— 文字与图案 ——
export function textPlane(str, w, h, { bg = '#f3e6c6', fg = '#3a1d10', px = 96, border = '#8c2f1d' } = {}) {
  const cw = Math.round(px * (w / h) * str.length * 0.95), ch = px * str.length;
  const c = canvas(Math.max(cw, 48), ch, (g, W, H) => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.strokeStyle = border; g.lineWidth = 7; g.strokeRect(4, 4, W - 8, H - 8);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `bold ${Math.min(W * 0.8, px * 0.86)}px "STKaiti","KaiTi","AR PL UKai CN","Noto Serif CJK SC",serif`;
    [...str].forEach((s, i) => g.fillText(s, W / 2, (i + 0.54) * (H / str.length)));
  });
  const m = new THREE.MeshBasicMaterial({ map: tex(c, false) });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
}
export function starTexture() {
  return tex(canvas(1024, 512, (g, w, h) => {
    g.fillStyle = '#17405c'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(235,196,110,.55)'; g.lineWidth = 2;
    for (let i = 0; i < 28; i++) { const x = (i / 28) * w; g.beginPath(); g.moveTo(x, 40); g.lineTo(x, h - 40); g.stroke(); }
    g.lineWidth = 4; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
    g.beginPath(); for (let x = 0; x <= w; x += 8) g.lineTo(x, h / 2 + Math.sin((x / w) * Math.PI * 2) * 66); g.stroke();
    for (let k = 0; k < 52; k++) {
      let x = rnd() * w, y = 50 + rnd() * (h - 100);
      const n = 3 + Math.floor(rnd() * 5);
      g.strokeStyle = 'rgba(255,232,180,.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y);
      const st = [[x, y]];
      for (let i = 0; i < n; i++) { x += (rnd() - 0.4) * 46; y += (rnd() - 0.5) * 40; st.push([x, y]); g.lineTo(x, y); }
      g.stroke(); g.fillStyle = '#ffe9b8';
      for (const s of st) { g.beginPath(); g.arc(s[0], s[1], 4 + rnd() * 2.5, 0, 7); g.fill(); }
    }
  }));
}
export function mountainTexture() {
  return tex(canvas(2048, 512, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#dccba6'); sky.addColorStop(0.55, '#ebdfc6'); sky.addColorStop(1, '#e9dcc1');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    const ridge = (base, amp, col, k) => {
      const f = [1, 2, 3, 5, 8, 13, 21].map((q) => [q * k, rnd() * 7, 1 / Math.pow(q, 0.85)]);
      const top = (x) => base - amp * Math.abs(f.reduce((s, [q, p, a]) => s + a * Math.sin((x / w) * Math.PI * 2 * q + p), 0));
      const gr = g.createLinearGradient(0, base - amp * 1.8, 0, base + 40);
      gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(233,220,193,0)');
      g.fillStyle = gr; g.beginPath(); g.moveTo(0, base + 60);
      for (let x = 0; x <= w; x += 2) g.lineTo(x, top(x));
      g.lineTo(w, base + 60); g.fill();
    };
    ridge(330, 90, 'rgba(120,140,130,.42)', 1);
    ridge(370, 80, 'rgba(84,118,112,.5)', 2);
    ridge(410, 52, 'rgba(66,92,84,.5)', 3);
  }));
}

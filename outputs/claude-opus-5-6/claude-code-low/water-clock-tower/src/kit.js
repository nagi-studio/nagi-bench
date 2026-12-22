// 造型工具：材质、程序化纹理、按材质合批的几何收集器
import * as THREE from 'three';
import { surface, LITE } from './quality.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const rand = (() => { let s = 42; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; })();
export { rand };

function canvasTex(w, h, draw, repeat = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = LITE ? 1 : 8;
  return t;
}
const grain = canvasTex(256, 512, (g, w, h) => {
  g.fillStyle = '#e4e4e4'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 520; i++) {
    const x = rand() * w, v = rand() > 0.5 ? 255 : 60;
    g.strokeStyle = `rgba(${v},${v},${v},${0.04 + rand() * 0.13})`;
    g.lineWidth = 0.5 + rand() * 2.5;
    g.beginPath(); g.moveTo(x, 0);
    const k = rand() * 10 - 5;
    g.bezierCurveTo(x + k, h * 0.33, x - k, h * 0.66, x, h);
    g.stroke();
  }
});
const tile = canvasTex(64, 64, (g) => {
  const l = g.createLinearGradient(0, 0, 64, 0);
  l.addColorStop(0, '#6f6f6f'); l.addColorStop(0.35, '#ffffff'); l.addColorStop(0.7, '#b5b5b5'); l.addColorStop(1, '#5a5a5a');
  g.fillStyle = l; g.fillRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, 0, 64, 5);
});
const stone = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#dcdcdc'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${rand() > 0.5 ? '255,255,255' : '90,90,90'},${rand() * 0.12})`; g.fillRect(rand() * w, rand() * h, 1 + rand() * 5, 1 + rand() * 5); }
  g.strokeStyle = 'rgba(70,70,70,.4)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h);
});

const std = (color, o = {}) => surface({ color, roughness: 0.72, metalness: 0, vertexColors: true, ...o });
export const M = {
  wood: std(0x9a6438, { map: grain }),
  woodDark: std(0x63402a, { map: grain }),
  woodLight: std(0xc99a5e, { map: grain }),
  red: std(0xa5352a, { map: grain, roughness: 0.55 }),
  bronze: std(0xc08d4a, { metalness: 0.75, roughness: 0.36 }),
  gold: std(0xe0b050, { metalness: 0.8, roughness: 0.3 }),
  iron: std(0x565d66, { metalness: 0.7, roughness: 0.45 }),
  stone: std(0xb9b2a0, { map: stone, roughness: 0.95 }),
  plaster: std(0xe8dcc3, { roughness: 0.95 }),
  skin: std(0xe9bd94, { roughness: 0.7 }),
  black: std(0x23211f, { roughness: 0.6 }),
  white: std(0xf4ecd8, { roughness: 0.8 }),
  robeRed: std(0xc23a2c), robeGreen: std(0x3c8a5a), robePurple: std(0x74479a),
  drumSkin: std(0xf0dfb8, { roughness: 0.8 }),
};
// 参与“点亮”提示的机构材质（各自独立，便于随讲解高亮）
export const K = {
  scoop: std(0xc08a4c, { map: grain, roughness: 0.55 }),
  fork: std(0xd08a35, { metalness: 0.45, roughness: 0.42 }),
  chain: std(0x70757c, { metalness: 0.75, roughness: 0.35 }),
  beam: std(0xb4502e, { map: grain, roughness: 0.55 }),
  hook: std(0xd8a03c, { metalness: 0.55, roughness: 0.35 }),
  wheel: std(0x9a6438, { map: grain }),
  tips: std(0xb0783f, { map: grain }),
  gear: std(0xc99350, { map: grain, roughness: 0.6 }),
  shaft: std(0xa8402d, { map: grain, roughness: 0.55 }),
  jack: std(0xb87f45, { map: grain }),
  peg: std(0xe0a93e, { metalness: 0.5, roughness: 0.35 }),
  tail: std(0xd9d0b8, { metalness: 0.3, roughness: 0.4 }),
  sky: std(0xcb9a4e, { metalness: 0.8, roughness: 0.3 }),
};
for (const k in K) { K[k].emissive = new THREE.Color(0xff9a2e); K[k].emissiveIntensity = 0; }
export const SHELL = { // 会被剖切的外壳
  wood: std(0x8a5633, { map: grain }), dark: std(0x5a3a28, { map: grain }), red: std(0xa8362a, { map: grain, roughness: 0.6 }),
  plaster: std(0xeadfc8, { roughness: 0.95 }), roof: std(0x3d7f78, { map: tile, roughness: 0.5 }), ridge: std(0x2c5b58, { roughness: 0.5 }), gold: std(0xe0b050, { metalness: 0.7, roughness: 0.35 }), brick: std(0xa9a08e, { map: stone, roughness: 0.95 }),
};
for (const k in SHELL) SHELL[k].side = THREE.DoubleSide;

const c = new THREE.Color();
function finish(g, mat, tint = 0.12, uvScale = 0) {
  const n = g.attributes.position.count, col = new Float32Array(n * 3), v = 1 - rand() * tint;
  for (let i = 0; i < n * 3; i++) col[i] = v;
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (uvScale !== null) {
    g.computeBoundingBox();
    const s = g.boundingBox.getSize(new THREE.Vector3()), p = g.attributes.position, nn = g.attributes.normal, uv = g.attributes.uv, o = rand() * 7;
    const L = s.x >= s.y && s.x >= s.z ? 0 : s.y >= s.z ? 1 : 2;
    const isStone = mat === M.stone || mat === SHELL.brick, k = isStone ? 0.7 : 1.6, kl = isStone ? 0.7 : 0.35;
    for (let i = 0; i < n; i++) {
      const q = [p.getX(i), p.getY(i), p.getZ(i)], m = [Math.abs(nn.getX(i)), Math.abs(nn.getY(i)), Math.abs(nn.getZ(i))];
      const N = m[0] >= m[1] && m[0] >= m[2] ? 0 : m[1] >= m[2] ? 1 : 2;
      const a = N === L ? (L + 1) % 3 : L, b = 3 - N - a;
      uv.setXY(i, q[b] * k + o, q[a] * kl + o);
    }
  }
  return g.index ? g : mergeVertices(g); // 全部保持索引化，减少顶点运算
}

const tmp = new THREE.Matrix4(), Y = new THREE.Vector3(0, 1, 0);
export class Kit { // 收集几何 → 按材质合并成少量网格
  constructor() { this.map = new Map(); }
  add(geo, mat, matrix, tint, uv) {
    const g = finish(geo, mat, tint, uv);
    if (matrix) g.applyMatrix4(matrix);
    if (!this.map.has(mat)) this.map.set(mat, []);
    this.map.get(mat).push(g);
    return this;
  }
  box(w, h, d, x, y, z, mat, rx = 0, ry = 0, rz = 0) {
    tmp.makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);
    return this.add(new THREE.BoxGeometry(w, h, d), mat, tmp);
  }
  rod(a, b, r, mat, r2 = r, seg = 10) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
    tmp.compose(A.add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(Y, d.normalize()), new THREE.Vector3(1, 1, 1));
    return this.add(new THREE.CylinderGeometry(r2, r, L, seg), mat, tmp);
  }
  // 矩形截面的方木，两端点
  bar(a, b, w, h, mat) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
    tmp.compose(A.add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(Y, d.normalize()), new THREE.Vector3(1, 1, 1));
    return this.add(new THREE.BoxGeometry(w, L, h), mat, tmp);
  }
  // 圆环（矩形截面）：axis 为 'y' 或 'z'
  ring(r0, r1, h, pos, axis, mat, seg = 72) {
    const g = new THREE.LatheGeometry([[r0, -h / 2], [r1, -h / 2], [r1, h / 2], [r0, h / 2], [r0, -h / 2]].map((q) => new THREE.Vector2(...q)), seg).toNonIndexed();
    g.computeVertexNormals();
    tmp.makeRotationX(axis === 'z' ? Math.PI / 2 : 0).setPosition(...pos);
    return this.add(g, mat, tmp);
  }
  ball(r, x, y, z, mat, sx = 1, sy = 1, sz = 1) { const n = r < 0.05 ? 8 : r < 0.1 ? 14 : r < 0.5 ? 20 : 12; return this.add(new THREE.SphereGeometry(r, n, Math.round(n * 0.65)), mat, tmp.makeScale(sx, sy, sz).setPosition(x, y, z)); }
  lathe(pts, x, y, z, mat, seg = 28) { return this.add(new THREE.LatheGeometry(pts.map((q) => new THREE.Vector2(...q)), seg), mat, tmp.makeTranslation(x, y, z)); }
  build(parent, { cast = true, receive = true } = {}) {
    for (const [mat, gs] of this.map) {
      const m = new THREE.Mesh(mergeGeometries(gs), mat);
      m.castShadow = cast; m.receiveShadow = receive;
      parent.add(m);
    }
    return parent;
  }
  // 合成单个几何（供实例化），单一材质
  single() { return mergeGeometries([...this.map.values()].flat()); }
}
export { canvasTex, c as tmpColor };

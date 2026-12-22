import * as THREE from 'three';
import { Box, MAP_D, MAP_W, boxes, floorAt, wallHeight, zoneAt } from '../sim/layout';
import { hash2, v3 } from '../sim/math';
import { Geo, bodyMat, meshOf } from './geo';
import * as tex from './textures';

type P = [number, number, number];
/** 带 UV + 顶点色的四边形批处理器 */
class Quads {
  pos: number[] = []; uv: number[] = []; col: number[] = [];
  /** a,b,c,d 逆时针；ca/cc 分别为 ab 边与 cd 边亮度 */
  quad(p: [P, P, P, P], uv: [number, number][], c: THREE.Color, lo = 1, hi = 1) {
    for (const i of [0, 1, 2, 0, 2, 3]) {
      this.pos.push(...p[i]); this.uv.push(...uv[i]);
      const k = i < 2 ? lo : hi;
      this.col.push(c.r * k, c.g * k, c.b * k);
    }
  }
  mesh(mat: THREE.Material) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
}
/** 箱体四个侧面的顶点（底边在前） */
function sides(b: { x0: number; x1: number; z0: number; z1: number }, y0: number, y1: number): { p: [P, P, P, P]; u0: number; u1: number }[] {
  const { x0, x1, z0, z1 } = b;
  return [
    { p: [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], u0: -z1, u1: -z0 },
    { p: [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], u0: z0, u1: z1 },
    { p: [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], u0: x0, u1: x1 },
    { p: [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], u0: -x1, u1: -x0 },
  ];
}
const top = (b: Box, y: number): [P, P, P, P] => [[b.x0, y, b.z1], [b.x1, y, b.z1], [b.x1, y, b.z0], [b.x0, y, b.z0]];
const topUV = (b: Box, s: number): [number, number][] => [[b.x0 / s, -b.z1 / s], [b.x1 / s, -b.z1 / s], [b.x1 / s, -b.z0 / s], [b.x0 / s, -b.z0 / s]];

const WALLS = [0xfff4e4, 0xf3d3c4, 0xd8e4e6, 0xf6e3bd].map(h => new THREE.Color(h));
const col = (h: number) => new THREE.Color(h);
/** 分区色：地面与墙裙各自偏色，方便认路 */
const TINT: Record<string, { floor: THREE.Color; dado: THREE.Color }> = {
  tspawn: { floor: col(0xe9cfae), dado: col(0xe88a62) }, ctspawn: { floor: col(0xc9dbd8), dado: col(0x62c4b6) },
  asite: { floor: col(0xf0d0c4), dado: col(0xe67f9b) }, bsite: { floor: col(0xe2ecf2), dado: col(0x7fb2e0) },
  cat: { floor: col(0xe6dcc0), dado: col(0xf0c06a) }, tunnel: { floor: col(0xb9c3c4), dado: col(0x74aeb8) },
  long: { floor: col(0xecd9ba), dado: col(0xeba063) }, mid: { floor: col(0xe8dfd6), dado: col(0x8698d4) },
};
const tintAt = (x: number, z: number) => TINT[zoneAt(v3(x, 0, z))?.id ?? 'mid'] ?? TINT.mid;

export function buildWorld(scene: THREE.Scene) {
  const std = (map: THREE.Texture) => new THREE.MeshLambertMaterial({ map, vertexColors: true });
  const wall = new Quads(), ground = new Quads(), dado = new Quads(), wood = new Quads();
  const deco = new Geo(), stone = col(0xcabfb4);

  for (const b of boxes) {
    if (b.kind === 'wall') {
      const c = WALLS[Math.floor(hash2(Math.floor(b.x0 / 9) + 3, Math.floor(b.z0 / 8)) * WALLS.length)];
      for (const s of sides(b, -1, b.y1)) wall.quad(s.p, [[s.u0 / 4, -0.25], [s.u1 / 4, -0.25], [s.u1 / 4, b.y1 / 4], [s.u0 / 4, b.y1 / 4]], c, 0.72, 1.02);
      wall.quad(top(b, b.y1), topUV(b, 4), c, 0.9, 0.9);
    } else if (b.kind === 'floor') {
      // 大块地面按分区切开上色
      for (let z = b.z0; z < b.z1; z += 4) for (let x = b.x0; x < b.x1; x += 4) {
        const q = { ...b, x0: x, z0: z, x1: Math.min(b.x1, x + 4), z1: Math.min(b.z1, z + 4) };
        ground.quad(top(q, b.y1), topUV(q, 3), tintAt((q.x0 + q.x1) / 2, (q.z0 + q.z1) / 2).floor, 0.94, 0.94);
      }
      for (const s of sides(b, b.y1 - 2.9, b.y1)) wall.quad(s.p, [[s.u0 / 4, (b.y1 - 2.9) / 4], [s.u1 / 4, (b.y1 - 2.9) / 4], [s.u1 / 4, b.y1 / 4], [s.u0 / 4, b.y1 / 4]], stone, 0.6, 0.95);
    } else if (b.kind === 'crate') {
      const h = hash2(b.x0, b.z0 + b.y0), c = col(h < 0.4 ? 0x8fd0c6 : h < 0.75 ? 0xffdfa8 : 0xeba888), uv: [number, number][] = [[0, 0], [1, 0], [1, 1], [0, 1]];
      for (const s of sides(b, b.y0, b.y1)) wood.quad(s.p, uv, c, 0.78, 1.02);
      wood.quad(top(b, b.y1), uv, c);
    } else if (b.kind === 'sack') sacks(deco, b);
    else if (b.kind === 'vat') vat(deco, b);
    else if (b.kind === 'gate') gate(deco, b);
    else {
      const c = b.kind === 'roof' ? col(0x9a8f88) : WALLS[0];
      for (const s of sides(b, b.y0, b.y1)) wall.quad(s.p, [[s.u0 / 4, b.y0 / 4], [s.u1 / 4, b.y0 / 4], [s.u1 / 4, b.y1 / 4], [s.u0 / 4, b.y1 / 4]], c, 0.9, 1);
      wall.quad(top(b, b.y1), topUV(b, 4), c);
      const u = top(b, b.y0);
      wall.quad([u[3], u[2], u[1], u[0]], topUV(b, 4), c, 0.75, 0.75);
      if (b.kind === 'lintel') for (const s of [b.x0 - 0.04, b.x1 + 0.04]) deco.color(0xd9a441).at(s, b.y0 + 0.12, (b.z0 + b.z1) / 2).box(0.08, 0.24, b.z1 - b.z0);
    }
  }
  edges(dado, deco);
  tunnelRibs(deco);

  const mWood = wood.mesh(std(tex.wood()));
  scene.add(wall.mesh(std(tex.plaster())), ground.mesh(std(tex.paving())), dado.mesh(std(tex.tiles())), mWood, meshOf(deco, bodyMat));
  awnings(scene); lanterns(scene); siteMarks(scene); horizon(scene);
}

/** 扫描墙脚边界，合并为连续段：贴釉砖墙裙、挂窗 */
function edges(dado: Quads, deco: Geo) {
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (const [dx, dz] of dirs) {
    const alongX = dz !== 0, A = alongX ? MAP_D : MAP_W, B = alongX ? MAP_W : MAP_D;
    const cell = (a: number, b: number) => (alongX ? [b, a] : [a, b]);
    for (let a = 0; a < A; a++) {
      let start = -1, h = 0;
      for (let b = 0; b <= B; b++) {
        const [x, z] = cell(a, b), f = b < B ? floorAt(x, z) : NaN;
        const edge = !Number.isNaN(f) && Number.isNaN(floorAt(x + dx, z + dz));
        if (start >= 0 && (!edge || f !== h || b - start >= 6)) { segment(start, b, h); start = -1; }
        if (edge && start < 0) { start = b; h = f; }
      }
      function segment(s: number, e: number, y: number) {
        // 墙面坐标（向房间内偏 1.2cm）
        const w = alongX ? a + (dz > 0 ? 1 : 0) - dz * 0.012 : a + (dx > 0 ? 1 : 0) - dx * 0.012;
        const p = (b: number, yy: number): P => (alongX ? [b, yy, w] : [w, yy, b]);
        const flip = alongX ? dz < 0 : dx > 0;
        const [l, r] = flip ? [s, e] : [e, s], H = 1.05;
        const [mx, mz] = cell(a, (s + e) >> 1);
        dado.quad([p(l, y), p(r, y), p(r, y + H), p(l, y + H)], [[0, 0], [(e - s) / H, 0], [(e - s) / H, 1], [0, 1]], tintAt(mx, mz).dado, 0.72, 1);
        const roofed = boxes.some(q => q.kind === 'roof' && mx >= q.x0 && mx < q.x1 && mz >= q.z0 && mz < q.z1);
        if (e - s >= 4 && !roofed && hash2(mx, mz) > 0.35) window_(deco, (s + e) / 2, w, y + 3.35, alongX, alongX ? dz : dx, hash2(mz, mx));
      }
    }
  }
}
function window_(g: Geo, b: number, w: number, y: number, alongX: boolean, dir: number, h: number) {
  const ry = alongX ? 0 : Math.PI / 2, off = (d: number) => w - dir * d;
  const put = (along: number, yy: number, depth: number) => (alongX ? g.at(b + along, yy, off(depth), 0, ry, 0) : g.at(off(depth), yy, b + along, 0, ry, 0));
  const shutter = [0x2f8f86, 0x3f63b0, 0xb9522f][Math.floor(h * 3)];
  g.color(0x2a2430); put(0, y, 0.01).box(0.85, 1.25, 0.04);
  g.color(0xe9dcc4); put(0, y - 0.7, 0.08).box(1.15, 0.1, 0.22); put(0, y + 0.7, 0.05).box(1.1, 0.14, 0.14);
  g.color(shutter); put(-0.62, y, 0.05).box(0.4, 1.25, 0.06); put(0.62, y, 0.05).box(0.4, 1.25, 0.06);
  g.color(0xd9a441); for (const k of [-0.25, 0, 0.25]) put(k, y, 0.05).box(0.025, 1.2, 0.025);
}
function sacks(g: Geo, b: Box) {
  const salt = b.tint === 1, w = b.x1 - b.x0, d = b.z1 - b.z0, long = w >= d, n = Math.max(w, d) * 1.5, rows = 3, h = (b.y1 - b.y0) / rows;
  for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) {
    const t = ((i + 0.5) / n) * Math.max(w, d), k = hash2(i + b.x0, r + b.z0) * 0.12;
    g.color(salt ? [0xf4f6f8, 0xdfe7ee][(i + r) % 2] : [0xd6b27a, 0xc0905a, 0xb86a3c][(i + r) % 3]);
    const W = long ? 0.68 : 0.98, D = long ? 0.98 : 0.68;
    g.at(long ? b.x0 + t : (b.x0 + b.x1) / 2, b.y0 + r * h, long ? (b.z0 + b.z1) / 2 : b.z0 + t, 0, (k - 0.06) * 0.6)
      .loft([{ y: 0, w: W * 0.88, d: D * 0.92 }, { y: h * 0.45, w: W, d: D }, { y: h * 1.02, w: W * 0.82, d: D * 0.86 }], 0.24);
  }
}
function vat(g: Geo, b: Box) {
  const x = (b.x0 + b.x1) / 2, z = (b.z0 + b.z1) / 2, w = b.x1 - b.x0, h = b.y1 - b.y0, dye = [0xd22f6b, 0xf2a41f, 0x2c55c9][b.tint ?? 0];
  g.color(0xb7a08c).at(x, b.y0, z).loft([{ y: 0, w: w * 0.96, d: w * 0.96 }, { y: h * 0.2, w, d: w }, { y: h, w, d: w }], 0.2);
  g.color(0xd9a441).at(x, b.y0 + h * 0.55, z).box(w + 0.03, 0.09, w + 0.03, 0.2);
  g.color(dye).at(x, b.y0 + h, z).box(w * 0.8, 0.012, w * 0.8, 0.2);
  g.color(0x6d5a48).at(x + 0.3, b.y0 + h + 0.28, z, 0.2, 0, 0.35).box(0.05, 0.8, 0.05);
}
/** 铜门：斜格浮雕 + 铆钉 + 门环 */
function gate(g: Geo, b: Box) {
  const x = (b.x0 + b.x1) / 2, z = (b.z0 + b.z1) / 2, h = b.y1 - b.y0, y = b.y0 + h / 2, t = b.x1 - b.x0;
  g.color(0x2e7f72).at(x, y, z).box(t, h, b.z1 - b.z0);
  for (let i = 0; i < 6; i++) { g.color(0xc98a3c).at(x, b.y0 + 0.3 + i * 0.6, z).box(t + 0.05, 0.07, 1); for (const k of [-0.35, 0, 0.35]) g.color(0xf0c060).at(x, b.y0 + 0.6 + i * 0.58, z + k, 0.78).box(t + 0.07, 0.1, 0.1); }
  g.color(0xf0c060).at(x, y - 0.5, z).box(t + 0.16, 0.2, 0.08);
}
function tunnelRibs(g: Geo) {
  const rib = (x: number, z: number, w: number, d: number) => { g.color(0xb08a5c).at(x, 3.2, z).box(w, 0.2, d); };
  for (let x = 14; x < 33; x += 4) rib(x, 11, 0.3, 6);
  for (let x = 36; x < 55; x += 4) rib(x, 17.5, 0.3, 5);
  for (let z = 22; z < 32; z += 4) rib(36, z, 4, 0.3);
}
/** 下垂布篷，横跨街道并投下条纹阴影 */
function awnings(scene: THREE.Scene) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const pos: number[] = [], cs: number[] = [];
  const add = (x0: number, x1: number, z0: number, z1: number, y: number, a: number, b: number) => {
    const n = 12, m = 8, A = col(a), B = col(b);
    const at = (i: number, k: number): P => {
      const u = i / n, v = k / m;
      return [x0 + (x1 - x0) * v, y - Math.sin(u * Math.PI) * 0.75 + Math.sin(v * Math.PI * 2 + u * 5) * 0.06 + (k === 0 || k === m ? -0.05 : 0), z0 + (z1 - z0) * u];
    };
    for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) {
      const c = k % 2 ? A : B, q = [at(i, k), at(i + 1, k), at(i + 1, k + 1), at(i, k + 1)];
      for (const j of [0, 1, 2, 0, 2, 3]) { pos.push(...q[j]); cs.push(c.r, c.g, c.b); }
    }
  };
  add(25, 28.5, 33, 43, 5.4, 0xf0a42c, 0xfbe6b4); add(36, 39, 33, 43, 5.6, 0xd2542e, 0xf6dcc0); add(47, 50.5, 33, 43, 5.4, 0xf0a42c, 0xfbe6b4);
  add(14.5, 18.5, 57.9, 67, 5.3, 0x2f9388, 0xe9e4d2); add(40, 44, 57.9, 67, 5.4, 0xd2542e, 0xf6dcc0); add(54.5, 58, 57.9, 67, 5.5, 0xf0a42c, 0xfbe6b4);
  add(80, 86, 28, 34, 4.8, 0x2f9388, 0xe9e4d2); add(4, 9, 28, 35, 5.6, 0xd2542e, 0xf6dcc0); add(4, 9, 38, 46.9, 5.6, 0xf0a42c, 0xfbe6b4);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; scene.add(m);
}
function lanterns(scene: THREE.Scene) {
  const glow = new THREE.MeshBasicMaterial({ color: 0xffd48a }), frame = new Geo(), box = new THREE.BoxGeometry(0.2, 0.28, 0.2);
  const all: [number, number, boolean][] = [[16, 11, true], [24, 11, false], [30.5, 13, true], [30.5, 18.5, false], [40, 17.5, true], [50, 17.5, true], [36, 26, true]];
  for (const [x, z, lit] of all) {
    const m = new THREE.Mesh(box, glow); m.position.set(x, 2.75, z); scene.add(m);
    frame.color(0x5a4326).at(x, 2.92, z).box(0.28, 0.06, 0.28, 0.2); frame.at(x, 2.58, z).box(0.28, 0.06, 0.28, 0.2); frame.at(x, 3.12, z).box(0.03, 0.4, 0.03);
    if (lit) { const l = new THREE.PointLight(0xffb866, 22, 15, 1.7); l.position.set(x, 2.4, z); scene.add(l); }
  }
  scene.add(meshOf(frame));
}
function siteMarks(scene: THREE.Scene) {
  const add = (ch: string, color: string, s: number, x: number, y: number, z: number, rx: number, ry = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshLambertMaterial({ map: tex.glyph(ch, color), transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }));
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; scene.add(m);
  };
  add('A', '#a5274f', 5, 78, 1.615, 57, -Math.PI / 2); add('B', '#1f5fa8', 5, 66.5, 0.015, 18, -Math.PI / 2);
  add('A', '#a5274f', 2, 65, 3.3, 57.98, 0, Math.PI); add('A', '#a5274f', 1.8, 86.98, 4.2, 60, 0, -Math.PI / 2);
  add('B', '#1f5fa8', 2, 76.98, 3.6, 15, 0, -Math.PI / 2); add('B', '#1f5fa8', 1.6, 11.98, 2.6, 21, 0, -Math.PI / 2);
}
/** 天空穹顶 + 远景沙丘与风塔剪影 */
function horizon(scene: THREE.Scene) {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { sun: { value: new THREE.Vector3(-0.45, 0.62, 0.5).normalize() } },
    vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec3 d; uniform vec3 sun;
      void main(){ vec3 n = normalize(d); float h = clamp(n.y,0.0,1.0);
        vec3 c = mix(vec3(0.98,0.80,0.62), vec3(0.45,0.72,0.78), smoothstep(0.0,0.35,h));
        c = mix(c, vec3(0.13,0.38,0.52), smoothstep(0.25,1.0,h));
        float s = max(dot(n,sun),0.0); c += vec3(1.0,0.78,0.45)*(pow(s,900.0)*3.0 + pow(s,12.0)*0.22);
        float b = sin(n.x*9.0+n.y*42.0+sin(n.z*7.0)*2.0)*0.5+0.5; c = mix(c, vec3(1.0,0.93,0.84), b*b*0.16*smoothstep(0.03,0.2,h)*(1.0-smoothstep(0.3,0.6,h)));
        gl_FragColor = vec4(pow(c, vec3(1.0)),1.0);
        #include <colorspace_fragment>
      }`,
  }));
  sky.position.set(48, 0, 38); sky.renderOrder = -1; scene.add(sky);
  const g = new Geo();
  g.color(0xd9b48c).at(48, -4.2, 38).box(700, 0.2, 700);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2, r = 150 + hash2(i, 1) * 70, h = 8 + hash2(i, 2) * 16;
    g.color(i % 2 ? 0xd8a878 : 0xcf9a70).at(48 + Math.cos(a) * r, -5, 38 + Math.sin(a) * r, 0, -a, 0).loft([{ y: 0, w: 50, d: 90 }, { y: h * 0.6, w: 26, d: 60, x: 5 }, { y: h, w: 5, d: 26, x: 9 }], 0.25);
  }
  // 捕风塔：立在实墙块上
  for (const [x, z, h] of [[21, 23, 13], [47, 27, 11], [48, 52, 12], [28, 52, 14], [84, 20, 12], [92.5, 56, 13], [20, 71, 11]]) {
    const y = wallHeight(x, z);
    g.color(0xf3dcc4).at(x, 0, z).loft([{ y: 0, w: 3.4, d: 3.4 }, { y: h - 1.8, w: 3, d: 3 }], 0.12);
    g.color(0x3a3440).at(x, h - 1.1, z).box(2.5, 1.4, 2.5); g.color(0xf3dcc4);
    for (const s of [-1, 0, 1]) { g.at(x + s * 1.2, h - 1.1, z).box(0.3, 1.5, 3); g.at(x, h - 1.1, z + s * 1.2).box(3, 1.5, 0.3); }
    g.color(0x2f9388).at(x, h - 0.4, z).loft([{ y: 0, w: 3.3, d: 3.3 }, { y: 0.35, w: 3.3, d: 3.3 }, { y: 1.7, w: 0.2, d: 0.2 }], 0.29);
    void y;
  }
  const m = meshOf(g); m.castShadow = false; scene.add(m);
}

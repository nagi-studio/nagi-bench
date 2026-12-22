import * as THREE from 'three';
import { MAP_D, MAP_W, PLANT } from '../sim/map';
import type { Box, Mat } from '../sim/physics';
import { GeoBuilder, vertexMat } from './geo';
import { labelTexture, makeTextures, type MatTex } from './textures';

interface Buf { pos: number[]; nor: number[]; uv: number[]; idx: number[] }

/** 写入盒子的可见面；UV 按世界坐标铺贴，保证相邻墙体纹理连续 */
function pushBox(b: Buf, x: Box, t: MatTex) {
  const { x0, x1, y1, z0, z1 } = x;
  const y0 = Math.max(x.y0, x.mat === 'ground' ? -1 : 0);
  const faces: [number[], number[][]][] = [
    [[1, 0, 0], [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]]],
    [[-1, 0, 0], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]],
    [[0, 1, 0], [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]]],
    [[0, -1, 0], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]],
    [[0, 0, 1], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]],
    [[0, 0, -1], [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]]],
  ];
  const corner = [[0, 0], [1, 0], [1, 1], [0, 1]];
  for (const [n, vs] of faces) {
    if (n[1] === -1 && y0 <= 0) continue;
    const base = b.pos.length / 3;
    vs.forEach((v, i) => {
      b.pos.push(...v); b.nor.push(...n);
      if (t.perFace) b.uv.push(corner[i][0], corner[i][1]);
      else {
        const u = n[0] ? v[2] : v[0];
        const w = n[1] ? v[2] : v[1];
        b.uv.push(u / t.w, w / t.h);
      }
    });
    b.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
}

/** 自定义外形的道具（碰撞仍由 Box 负责） */
function pushProp(g: GeoBuilder, b: Box) {
  const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, w = b.x1 - b.x0, d = b.z1 - b.z0, h = b.y1 - b.y0;
  switch (b.custom) {
    case 'barrel': {
      const c = (Math.floor(b.x0 * 3) & 1) ? 0x3f7f86 : 0xc26a35;
      g.cyl(0.38, 0.38, h, cx, b.y0 + h / 2, cz, c, undefined, 14);
      for (const k of [0.08, 0.36, 0.66, 0.95]) g.cyl(0.405, 0.405, 0.05, cx, b.y0 + h * k, cz, 0x2f3638, undefined, 14);
      break;
    }
    case 'heap':
      g.taper(w, d, w * 0.62, d * 0.6, h * 0.55, cx, h * 0.275, cz, 0xf4f1ea);
      g.taper(w * 0.7, d * 0.7, w * 0.2, d * 0.24, h * 0.5, cx + 0.1, h * 0.76, cz - 0.1, 0xffffff, [0, 0.3, 0]);
      g.box(0.08, 1.8, 0.08, cx + 1.2, 1.3, cz + 0.6, 0x7a5230, [0.25, 0, -0.3]);
      break;
    case 'boiler':
      g.box(w, 0.35, d, cx, 0.175, cz, 0x454d50);
      g.cyl(w * 0.46, w * 0.46, h - 0.9, cx, 0.35 + (h - 0.9) / 2, cz, 0x8c4a38, undefined, 20);
      g.ball(w * 0.46, 0.55, w * 0.46, cx, h - 0.55, cz, 0x9c5a44);
      for (const y of [0.9, 2, 3.1]) g.cyl(w * 0.48, w * 0.48, 0.12, cx, y, cz, 0x33393b, undefined, 20);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.78;
        g.cyl(0.14, 0.14, h, cx + Math.cos(a) * w * 0.55, h / 2, cz + Math.sin(a) * w * 0.55, 0xb8893c);
      }
      g.cyl(0.4, 0.4, 5, cx, h + 2, cz, 0x59605f, undefined, 14);
      break;
    case 'pump':
      g.box(w, 0.4, d, cx, 0.2, cz, 0x3b4446);
      g.box(w * 0.55, 1.7, d * 0.7, cx - w * 0.15, 1.25, cz, 0x3f7f86);
      g.cyl(0.8, 0.8, d * 0.8, cx + w * 0.28, 1.3, cz, 0x5a686a, [Math.PI / 2, 0, 0], 18);
      g.cyl(1, 1, 0.2, cx - w * 0.15, 1.5, cz + d * 0.42, 0xc26a35, [Math.PI / 2, 0, 0], 18);
      g.cyl(0.25, 0.25, 1.6, cx, 2.6, cz - 0.8, 0xb8893c);
      g.box(w * 0.96, 0.12, 0.12, cx, 2.9, cz, 0x2f3638);
      break;
    case 'boat':
      g.taper(w * 0.4, d * 0.8, w, d, 1.5, cx, 1.35, cz, 0x3b6f78);
      g.box(w * 1.0, 0.14, d, cx, 2.13, cz, 0xe8dfcc);
      g.box(w * 0.6, 0.35, d * 0.3, cx, 2.3, cz + 1.5, 0xc26a35);
      for (const k of [-0.32, 0, 0.32]) g.box(w * 0.9, 0.6, 0.3, cx, 0.3, cz + d * k, 0x6d5136);
      break;
  }
}

export interface MapView { group: THREE.Group; updateLamps: (x: number, z: number) => void }

export function buildMapView(boxes: Box[]): MapView {
  const group = new THREE.Group();
  const tex = makeTextures();
  const bufs = new Map<Mat, Buf>();
  const props = new GeoBuilder();
  for (const b of boxes) {
    if (b.custom) { pushProp(props, b); continue; }
    let q = bufs.get(b.mat);
    if (!q) { q = { pos: [], nor: [], uv: [], idx: [] }; bufs.set(b.mat, q); }
    pushBox(q, b, tex[b.mat]);
  }
  for (const [mat, q] of bufs) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(q.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(q.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(q.uv, 2));
    g.setIndex(q.idx);
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex[mat].map }));
    m.castShadow = mat !== 'ground';
    m.receiveShadow = true;
    group.add(m);
  }

  // ---------- 场外天际线与屋顶细节 ----------
  const r = props;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2, R = 95 + (i % 3) * 18, s = 9 + (i % 4) * 4;
    r.cyl(0.3, s * 1.5, s, MAP_W / 2 + Math.cos(a) * R, s / 2 - 3, MAP_D / 2 + Math.sin(a) * R, i % 2 ? 0xf3efe7 : 0xe4dfd8, undefined, 7);
  }
  const crane = (x: number, z: number, ry: number) => {
    r.box(1.2, 26, 1.2, x, 13, z, 0xb85c32);
    r.box(ry ? 1 : 24, 1, ry ? 24 : 1, x + (ry ? 0 : 5), 25, z + (ry ? 5 : 0), 0xb85c32);
    r.box(2.4, 2.2, 2.4, x, 23, z, 0xe8dfcc);
  };
  crane(-6, 20, 0); crane(24, 90, 1); crane(112, 62, 1);
  // 屋顶水塔、烟囱、管线
  for (const [x, z] of [[25, 25], [82, 33], [55, 55], [52, 80]] as const) {
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) r.box(0.18, 4, 0.18, x + dx, 8, z + dz, 0x4b5557);
    r.cyl(1.7, 1.7, 2.6, x, 11.2, z, 0x3f7f86, undefined, 14);
    r.cyl(0.1, 1.9, 0.9, x, 12.9, z, 0xc26a35, undefined, 14);
  }
  for (const [x, z] of [[33, 22], [101, 33], [3, 60]] as const) r.cyl(0.6, 0.85, 9, x, 9, z, 0x9a5f52, undefined, 12);
  for (const y of [2.9, 3.35]) r.cyl(0.13, 0.13, 36, 44, y, 74.8, y > 3 ? 0xb8893c : 0x3f7f86, [0, 0, Math.PI / 2]);
  // 栈桥边护栏灯柱
  for (const x of [38, 46, 54.5, 61, 69]) r.box(0.12, 2.2, 0.12, x, 3.5, 28.12, 0x33393b);
  const pm = new THREE.Mesh(props.build(), vertexMat);
  pm.castShadow = pm.receiveShadow = true;
  group.add(pm);

  // ---------- 标识 ----------
  const decal = (t: THREE.Texture, w: number, h: number, p: [number, number, number], ry: number, flat = false, op = 0.85) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshLambertMaterial({ map: t, transparent: true, opacity: op, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false }));
    m.position.set(...p);
    m.rotation.set(flat ? -Math.PI / 2 : 0, ry, 0, 'YXZ');
    m.receiveShadow = true;
    group.add(m);
  };
  const A = labelTexture('A', '#c2502c', '#efe9dc'), B = labelTexture('B', '#1f6d78', '#efe9dc');
  decal(A, 3, 3, [88, 4.2, 6.02], 0);
  decal(A, 2.4, 2.4, [74.02, 4, 18], Math.PI / 2, false, 0.9);
  decal(A, 4, 4, [89, 1.012, 14.5], 0, true, 0.75);
  decal(B, 3, 3, [82, 4.2, 58.02], 0);
  decal(B, 2.4, 2.4, [95.98, 4, 73], -Math.PI / 2, false, 0.9);
  decal(B, 4, 4, [79, 0.012, 71], 0, true, 0.75);
  const sign = (s: string, p: [number, number, number], ry: number) => decal(labelTexture(s, '#2c3336', '#e2b95a', 512, 160, 84), 2.6, 0.8, p, ry);
  // 全部贴在通道口旁的实墙上
  sign('← A 长堤', [18, 3.4, 32.02], 0);
  sign('中闸 →', [19.98, 3.4, 36], -Math.PI / 2);
  sign('B 管廊 →', [18, 3.4, 55.98], Math.PI);
  sign('← 栈桥 A', [45.6, 3.6, 36.02], 0);
  sign('A 仓 →', [86.4, 3.4, 36.02], 0);
  sign('← B 锅炉', [84.4, 3.4, 53.98], Math.PI);
  // 安放区边框
  for (const k of ['A', 'B'] as const) {
    const z = PLANT[k], y = k === 'A' ? 1.015 : 0.015;
    const pts = [[z.x0, z.z0], [z.x1, z.z0], [z.x1, z.z1], [z.x0, z.z1], [z.x0, z.z0]];
    const mat = new THREE.MeshBasicMaterial({ color: k === 'A' ? 0xc2502c : 0x1f6d78, transparent: true, opacity: 0.55 });
    for (let i = 0; i < 4; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      const l = new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(x1 - x0) || 0.14, Math.abs(z1 - z0) || 0.14), mat);
      l.rotation.x = -Math.PI / 2;
      l.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
      group.add(l);
    }
  }

  // ---------- 管廊灯 ----------
  // 只用 2 盏真实光源跟随最近的灯具，灯具数量不影响着色开销
  const bulbs = [[31, 71.5], [47, 70], [58, 71.5], [54, 62], [37, 62]] as const;
  const lamps = [0, 1].map(() => {
    const l = new THREE.PointLight(0xffc987, 30, 16, 1.7);
    group.add(l);
    return l;
  });
  const updateLamps = (x: number, z: number) => {
    const near = [...bulbs].sort((p, q) => Math.hypot(p[0] - x, p[1] - z) - Math.hypot(q[0] - x, q[1] - z));
    lamps.forEach((l, i) => l.position.set(near[i][0], 3.3, near[i][1]));
  };
  updateLamps(47, 70);
  const bulb = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
  for (const [x, z] of bulbs) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 0.22), bulb);
    m.position.set(x, 3.74, z);
    group.add(m);
  }

  // ---------- 天空与海面 ----------
  const sky = new THREE.Mesh(new THREE.SphereGeometry(320, 24, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec3 p;
      void main(){
        float h = clamp(p.y, 0.0, 1.0);
        vec3 c = mix(vec3(0.95,0.80,0.68), vec3(0.62,0.76,0.80), smoothstep(0.0,0.28,h));
        c = mix(c, vec3(0.28,0.46,0.58), smoothstep(0.25,0.95,h));
        float s = max(dot(normalize(p), normalize(vec3(-0.55,0.62,0.45))), 0.0);
        c += vec3(1.0,0.82,0.58) * (pow(s, 500.0) * 1.6 + pow(s, 12.0) * 0.22);
        float b = sin(p.x*9.0 + sin(p.z*7.0)*1.6) * sin(p.z*6.0 + p.y*24.0);
        c = mix(c, vec3(1.0,0.94,0.88), smoothstep(0.25,1.0,b) * smoothstep(0.05,0.2,h) * smoothstep(0.7,0.3,h) * 0.35);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  sky.position.set(MAP_W / 2, 0, MAP_D / 2);
  group.add(sky);
  const sea = new THREE.Mesh(new THREE.CircleGeometry(310, 40), new THREE.MeshLambertMaterial({ color: 0x5d8d95 }));
  sea.rotation.x = -Math.PI / 2;
  sea.position.set(MAP_W / 2, -3, MAP_D / 2);
  group.add(sea);
  return { group, updateLamps };
}

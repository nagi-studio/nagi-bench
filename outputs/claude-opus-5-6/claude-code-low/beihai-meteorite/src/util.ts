import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial } from "@agentbench/voxel-kit";

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const seg = (t: number, a: number, b: number) => cl((t - a) / (b - a));
export const ease = (v: number) => { const x = cl(v); return x * x * (3 - 2 * x); };
export const seas = (t: number, a: number, b: number) => ease(seg(t, a, b));
export const rnd = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const wob = (t: number, s: number) => Math.sin(t * 1.1 + s) * 0.6 + Math.sin(t * 2.3 + s * 2.1) * 0.3 + Math.sin(t * 5.1 + s * 3.7) * 0.1;

/** 平滑三维值噪声，行星与污渍共用。 */
export function noise3(x: number, y: number, z: number) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
  const f = ease(x - X), g = ease(y - Y), h = ease(z - Z);
  const n = (i: number, j: number, k: number) => rnd((X + i) * 1.7 + (Y + j) * 57.3 + (Z + k) * 113.9);
  const layer = (k: number) => mix(mix(n(0, 0, k), n(1, 0, k), f), mix(n(0, 1, k), n(1, 1, k), f), g);
  return mix(layer(0), layer(1), h);
}

export const std = (color: number, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...o });
export const glow = (color: number, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) });
export const unit = new THREE.BoxGeometry(1, 1, 1);

export function box(parent: THREE.Object3D, size: number[], pos: number[], m: THREE.Material, shadow = true) {
  const b = new THREE.Mesh(unit, m);
  b.scale.set(size[0], size[1], size[2]);
  b.position.set(pos[0], pos[1], pos[2]);
  b.castShadow = b.receiveShadow = shadow;
  parent.add(b);
  return b;
}

type ColorAt = number | ((x: number, y: number, z: number) => number | null);
/** 把若干长方体合并成一个顶点着色几何：大量实例化的小道具用它控制面数。每项为 [sx,sy,sz,x,y,z,color]。 */
export function boxesGeometry(list: number[][]) {
  const pos: number[] = [], nor: number[] = [], col: number[] = [], idx: number[] = [], c = new THREE.Color();
  const p = unit.attributes.position, n = unit.attributes.normal, ix = unit.index!;
  for (const [sx, sy, sz, x, y, z, hex] of list) {
    const base = pos.length / 3;
    c.setHex(hex);
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i) * sx + x, p.getY(i) * sy + y, p.getZ(i) * sz + z);
      nor.push(n.getX(i), n.getY(i), n.getZ(i));
      col.push(c.r, c.g, c.b);
    }
    for (let i = 0; i < ix.count; i++) idx.push(base + ix.getX(i));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

/** 带深浅抖动的体素块。at 返回 null 即掏空。 */
export function vox(parent: THREE.Object3D, size: [number, number, number], voxel: number, pos: number[], color: ColorAt, jitter = 0.1, o: THREE.MeshStandardMaterialParameters = {}) {
  const c = new THREE.Color();
  const at = (x: number, y: number, z: number) => {
    const v = typeof color === "function" ? color(x, y, z) : color;
    if (v === null) return null;
    return c.setHex(v).multiplyScalar(1 + (rnd(x * 3.1 + y * 17.7 + z * 71.3) - 0.5) * 2 * jitter).getHex();
  };
  const m = new THREE.Mesh(buildVoxelGeometry({ size, at }, { voxel }), voxelMaterial({ roughness: 0.9, ...o }));
  m.position.set(pos[0], pos[1], pos[2]);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function canvasTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, nearest = true) {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const ctx = cv.getContext("2d")!;
  draw(ctx);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = false;
  t.minFilter = THREE.LinearFilter;
  t.magFilter = nearest ? THREE.NearestFilter : THREE.LinearFilter;
  return Object.assign(t, { ctx });
}

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = V(), S = V();
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0), UP = V(0, 1, 0);

export interface BurstOpts { n: number; size: number; life: number; speed: number; spread: number; drag?: number; g?: number; emit?: number; grow?: number; stretch?: number; seed?: number }

/** 确定性粒子：一切由 age 推导，可任意跳转。emit>0 时在该时长内持续发射。 */
export class Burst {
  mesh: THREE.InstancedMesh;
  constructor(parent: THREE.Object3D, material: THREE.Material, readonly o: BurstOpts) {
    this.mesh = new THREE.InstancedMesh(unit, material, o.n);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    parent.add(this.mesh);
  }
  hide() { this.mesh.visible = false; }
  at(age: number, from: THREE.Vector3 | ((bornAge: number) => THREE.Vector3), dir: THREE.Vector3) {
    const { n, size, life, speed, spread, drag = 0, g = 0, emit = 0, grow = 0, stretch = 0, seed = 1 } = this.o;
    this.mesh.visible = age >= 0 && age < life + emit;
    if (!this.mesh.visible) return;
    for (let i = 0; i < n; i++) {
      const born = emit ? (i / n) * emit : 0, a = age - born, L = life * (0.45 + 0.55 * rnd(i + seed * 9.1));
      if (a < 0 || a > L) { this.mesh.setMatrixAt(i, ZERO); continue; }
      const o = typeof from === "function" ? from(born) : from;
      const sp = speed * (0.35 + 0.65 * rnd(i * 2.3 + seed)), d = drag ? (1 - Math.exp(-a * drag)) / drag : a;
      P.set(dir.x + (rnd(i * 3.7 + seed) - 0.5) * 2 * spread, dir.y + (rnd(i * 5.3 + seed) - 0.5) * 2 * spread, dir.z + (rnd(i * 7.9 + seed) - 0.5) * 2 * spread);
      if (stretch) Q.setFromUnitVectors(UP, S.copy(P).normalize());
      else Q.setFromEuler(E.set(a * 3 * rnd(i), a * 2 * rnd(i + 9), 0));
      P.multiplyScalar(sp * d).add(o);
      P.y -= 0.5 * g * a * a;
      const s = size * (0.5 + rnd(i + 41)) * (1 + grow * a) * cl((1 - a / L) * 2);
      this.mesh.setMatrixAt(i, M.compose(P, Q, S.set(s, s * (1 + stretch), s)));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

export function setInst(m: THREE.InstancedMesh, i: number, x: number, y: number, z: number, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) {
  m.setMatrixAt(i, M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.set(sx, sy, sz)));
}

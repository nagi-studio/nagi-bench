import * as THREE from 'three';

export interface PartOpts {
  x?: number; y?: number; z?: number;
  rx?: number; ry?: number; rz?: number;
  /** 倒角半径 */
  bevel?: number;
  /** 顶面 (+y) 相对底面的缩放 */
  taper?: number | [number, number];
}

const tmpC = new THREE.Color();
const tmpV = new THREE.Vector3();
const tmpN = new THREE.Vector3();
const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();
const e = new THREE.Euler();
const q = new THREE.Quaternion();
const one = new THREE.Vector3(1, 1, 1);

/** 把一堆倒角盒 / 圆柱累加成一个带顶点色的 BufferGeometry（一次 draw call） */
export class Geo {
  private p: number[] = [];
  private n: number[] = [];
  private c: number[] = [];
  private m = new THREE.Matrix4();

  private place(o: PartOpts) {
    e.set(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0);
    q.setFromEuler(e);
    this.m.compose(tmpV.set(o.x ?? 0, o.y ?? 0, o.z ?? 0), q, one);
  }

  /** 凸多边形（扇形剖分），自动朝向远离 center 的一侧 */
  private poly(pts: THREE.Vector3[], center: THREE.Vector3, col: THREE.Color, normals?: THREE.Vector3[]) {
    tmpN.crossVectors(tmpA.subVectors(pts[1], pts[0]), tmpB.subVectors(pts[2], pts[0]));
    if (tmpN.lengthSq() < 1e-14) return;
    tmpN.normalize();
    const flip = tmpN.dot(tmpA.subVectors(pts[0], center)) < 0;
    if (flip) tmpN.negate();
    for (let i = 1; i < pts.length - 1; i++) {
      const tri = flip ? [0, i + 1, i] : [0, i, i + 1];
      for (const k of tri) {
        const v = pts[k];
        const nn = normals ? normals[k] : tmpN;
        this.p.push(v.x, v.y, v.z);
        this.n.push(nn.x, nn.y, nn.z);
        this.c.push(col.r, col.g, col.b);
      }
    }
  }

  box(w: number, h: number, d: number, color: number, o: PartOpts = {}): this {
    this.place(o);
    const hx = w / 2;
    const hy = h / 2;
    const hz = d / 2;
    const b = Math.min(o.bevel ?? Math.min(w, h, d) * 0.12, hx * 0.98, hy * 0.98, hz * 0.98);
    const [tx, tz] = Array.isArray(o.taper) ? o.taper : [o.taper ?? 1, o.taper ?? 1];
    const v = (x: number, y: number, z: number) => {
      const t = (y + hy) / (2 * hy);
      return new THREE.Vector3(x * (1 + (tx - 1) * t), y, z * (1 + (tz - 1) * t)).applyMatrix4(this.m);
    };
    const X = (sx: number, sy: number, sz: number) => v(sx * hx, sy * (hy - b), sz * (hz - b));
    const Y = (sx: number, sy: number, sz: number) => v(sx * (hx - b), sy * hy, sz * (hz - b));
    const Z = (sx: number, sy: number, sz: number) => v(sx * (hx - b), sy * (hy - b), sz * hz);
    const cen = new THREE.Vector3().applyMatrix4(this.m);
    const col = tmpC.setHex(color).clone();
    const S = [-1, 1];
    for (const s of S) {
      this.poly([X(s, -1, -1), X(s, 1, -1), X(s, 1, 1), X(s, -1, 1)], cen, col);
      this.poly([Y(-1, s, -1), Y(1, s, -1), Y(1, s, 1), Y(-1, s, 1)], cen, col);
      this.poly([Z(-1, -1, s), Z(1, -1, s), Z(1, 1, s), Z(-1, 1, s)], cen, col);
    }
    if (b > 1e-4) {
      for (const s of S)
        for (const t of S) {
          this.poly([X(s, t, -1), X(s, t, 1), Y(s, t, 1), Y(s, t, -1)], cen, col);
          this.poly([X(s, -1, t), X(s, 1, t), Z(s, 1, t), Z(s, -1, t)], cen, col);
          this.poly([Y(-1, s, t), Y(1, s, t), Z(1, s, t), Z(-1, s, t)], cen, col);
          for (const u of S) this.poly([X(s, t, u), Y(s, t, u), Z(s, t, u)], cen, col);
        }
    }
    return this;
  }

  /** 圆台，轴向 y；用 rx=π/2 放平。侧面平滑着色 */
  cyl(r0: number, r1: number, h: number, seg: number, color: number, o: PartOpts = {}): this {
    this.place(o);
    const cen = new THREE.Vector3().applyMatrix4(this.m);
    const col = tmpC.setHex(color).clone();
    const slope = (r0 - r1) / h;
    const ring = (i: number, y: number, r: number) => {
      const a = (i / seg) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).applyMatrix4(this.m);
    };
    const nor = (i: number) => {
      const a = (i / seg) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a), slope, Math.sin(a)).normalize().transformDirection(this.m);
    };
    const top: THREE.Vector3[] = [];
    const bot: THREE.Vector3[] = [];
    for (let i = 0; i < seg; i++) {
      const a0 = ring(i, -h / 2, r0);
      const a1 = ring(i + 1, -h / 2, r0);
      const b0 = ring(i, h / 2, r1);
      const b1 = ring(i + 1, h / 2, r1);
      const n0 = nor(i);
      const n1 = nor(i + 1);
      if (r1 < 1e-4) this.poly([a0, a1, b0], cen, col, [n0, n1, n0]);
      else if (r0 < 1e-4) this.poly([a0, b1, b0], cen, col, [n0, n1, n0]);
      else this.poly([a0, a1, b1, b0], cen, col, [n0, n1, n1, n0]);
      top.push(b0);
      bot.push(a0);
    }
    if (r1 > 1e-4) this.poly(top, cen, col);
    if (r0 > 1e-4) this.poly(bot, cen, col);
    return this;
  }

  ball(rx: number, ry: number, rz: number, color: number, o: PartOpts = {}, seg = 12): this {
    this.place(o);
    const cen = new THREE.Vector3().applyMatrix4(this.m);
    const col = tmpC.setHex(color).clone();
    const rows = Math.max(4, Math.floor(seg * 0.6));
    const pt = (i: number, j: number) => {
      const a = (i / seg) * Math.PI * 2;
      const b = (j / rows) * Math.PI;
      return new THREE.Vector3(Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b));
    };
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < seg; i++) {
        const raw = j === 0 ? [pt(i, 0), pt(i, 1), pt(i + 1, 1)] : j === rows - 1 ? [pt(i, j), pt(i, rows), pt(i + 1, j)] : [pt(i, j), pt(i, j + 1), pt(i + 1, j + 1), pt(i + 1, j)];
        const nn = raw.map((r) => new THREE.Vector3(r.x / rx, r.y / ry, r.z / rz).normalize().transformDirection(this.m));
        this.poly(raw.map((r) => new THREE.Vector3(r.x * rx, r.y * ry, r.z * rz).applyMatrix4(this.m)), cen, col, nn);
      }
    return this;
  }

  /** 侧面轮廓 (z,y) 沿 x 挤出，用于刀刃、枪托等凸形 */
  slab(profile: [number, number][], thick: number, color: number, o: PartOpts = {}): this {
    this.place(o);
    const col = tmpC.setHex(color).clone();
    const mz = profile.reduce((s, a) => s + a[0], 0) / profile.length;
    const my = profile.reduce((s, a) => s + a[1], 0) / profile.length;
    const cen = new THREE.Vector3(0, my, mz).applyMatrix4(this.m);
    const side = (x: number) => profile.map(([z, y]) => new THREE.Vector3(x, y, z).applyMatrix4(this.m));
    const a = side(-thick / 2);
    const b = side(thick / 2);
    this.poly(a, cen, col);
    this.poly(b, cen, col);
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      this.poly([a[i], a[j], b[j], b[i]], cen, col);
    }
    return this;
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeBoundingSphere();
    return g;
  }
}

/** 双骨 IK：返回关节位置（写入 out），c 会被夹到可达范围 */
const ab = new THREE.Vector3();
const perp = new THREE.Vector3();
export function solveJoint(
  a: THREE.Vector3, c: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3, out: THREE.Vector3,
): THREE.Vector3 {
  ab.subVectors(c, a);
  let d = ab.length();
  if (d < 1e-5) {
    ab.set(0, -1, 0);
    d = 1e-5;
  } else ab.divideScalar(d);
  const max = (l1 + l2) * 0.998;
  if (d > max) {
    d = max;
    c.copy(a).addScaledVector(ab, d);
  }
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  perp.copy(pole).addScaledVector(ab, -pole.dot(ab));
  if (perp.lengthSq() < 1e-6) perp.set(1, 0, 0);
  perp.normalize();
  return out.copy(a).addScaledVector(ab, x).addScaledVector(perp, h);
}

const lm = new THREE.Matrix4();
/** 把沿 -z 建模的肢体从 a 指向 b */
export function aimLimb(o: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, up: THREE.Vector3) {
  o.position.copy(a);
  lm.lookAt(a, b, up);
  o.quaternion.setFromRotationMatrix(lm);
}

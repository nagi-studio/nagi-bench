import * as THREE from 'three';

export interface Ring { y: number; w: number; d: number; x?: number; z?: number }
type P = [number, number, number];

/**
 * 顶点色几何构建器：把大量切角放样体/方块合并为单个 BufferGeometry，
 * 每个骨骼或武器只产生一次 draw call。
 */
export class Geo {
  private pos: number[] = [];
  private col: number[] = [];
  private c = new THREE.Color();
  private m = new THREE.Matrix4();
  private v = new THREE.Vector3();

  color(hex: number) { this.c.setHex(hex); return this; }
  /** 设置后续图元的局部变换 */
  at(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    this.m.makeRotationFromEuler(new THREE.Euler(rx, ry, rz));
    this.m.setPosition(x, y, z);
    return this;
  }
  private tri(a: P, b: P, c: P) {
    for (const p of [a, b, c]) {
      this.v.set(p[0], p[1], p[2]).applyMatrix4(this.m);
      this.pos.push(this.v.x, this.v.y, this.v.z);
      this.col.push(this.c.r, this.c.g, this.c.b);
    }
  }
  /** 沿 Y 放样：cut 为切角比例（0=方, 0.29≈正八边形）；sides>0 时为椭圆截面 */
  loft(rings: Ring[], cut = 0.25, sides = 0) {
    const pts = rings.map(r => {
      const w = r.w / 2, d = r.d / 2, ox = r.x ?? 0, oz = r.z ?? 0, out: P[] = [];
      if (sides) {
        for (let i = 0; i < sides; i++) { const a = (i / sides) * Math.PI * 2; out.push([ox + Math.cos(a) * w, r.y, oz + Math.sin(a) * d]); }
      } else if (cut === 0) out.push([ox + w, r.y, oz - d], [ox + w, r.y, oz + d], [ox - w, r.y, oz + d], [ox - w, r.y, oz - d]);
      else {
        const cw = r.w * cut, cd = r.d * cut;
        out.push([ox + w, r.y, oz - d + cd], [ox + w, r.y, oz + d - cd], [ox + w - cw, r.y, oz + d], [ox - w + cw, r.y, oz + d],
          [ox - w, r.y, oz + d - cd], [ox - w, r.y, oz - d + cd], [ox - w + cw, r.y, oz - d], [ox + w - cw, r.y, oz - d]);
      }
      return out;
    });
    const n = pts[0].length;
    for (let k = 0; k < pts.length - 1; k++) for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = pts[k][i], b = pts[k][j], c = pts[k + 1][j], d = pts[k + 1][i];
      this.tri(a, c, b); this.tri(a, d, c);
    }
    const bot = pts[0], top = pts[pts.length - 1];
    for (let i = 1; i < n - 1; i++) { this.tri(bot[0], bot[i], bot[i + 1]); this.tri(top[0], top[i + 1], top[i]); }
    return this;
  }
  /** 以当前变换为中心的方块 */
  box(w: number, h: number, d: number, cut = 0) { return this.loft([{ y: -h / 2, w, d }, { y: h / 2, w, d }], cut); }
  /** 沿 -Z 的管子（枪管类），从 z0 到 z1 */
  tube(x: number, y: number, z0: number, z1: number, r0: number, r1 = r0, sides = 8) {
    this.at(x, y, z0, -Math.PI / 2, 0, 0);
    return this.loft([{ y: 0, w: r0 * 2, d: r0 * 2 }, { y: z0 - z1, w: r1 * 2, d: r1 * 2 }], 0, sides);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.computeVertexNormals();
    return g;
  }
}
export const bodyMat = new THREE.MeshLambertMaterial({ vertexColors: true });
export const gunMat = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 28, specular: 0x333a40 });
export const meshOf = (g: Geo, mat: THREE.Material = bodyMat) => {
  const m = new THREE.Mesh(g.build(), mat);
  m.castShadow = true; m.receiveShadow = true;
  return m;
};

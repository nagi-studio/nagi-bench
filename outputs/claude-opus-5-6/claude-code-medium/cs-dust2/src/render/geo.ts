import * as THREE from 'three';

const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const E = new THREE.Euler();
const C = new THREE.Color();

export type Rot = [number, number, number];

/** 把多个基础体合并为一个带顶点色的几何体：一个刚性部件 = 一次 draw call */
export class GeoBuilder {
  private pos: number[] = [];
  private nor: number[] = [];
  private col: number[] = [];

  add(g: THREE.BufferGeometry, x: number, y: number, z: number, color: number, rot: Rot = [0, 0, 0]): this {
    const n = g.index ? g.toNonIndexed() : g;
    M.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(...rot)), new THREE.Vector3(1, 1, 1));
    n.applyMatrix4(M);
    C.setHex(color);
    const p = n.getAttribute('position'), nn = n.getAttribute('normal');
    for (let i = 0; i < p.count; i++) {
      this.pos.push(p.getX(i), p.getY(i), p.getZ(i));
      this.nor.push(nn.getX(i), nn.getY(i), nn.getZ(i));
      this.col.push(C.r, C.g, C.b);
    }
    return this;
  }

  box(w: number, h: number, d: number, x: number, y: number, z: number, color: number, rot?: Rot) {
    return this.add(new THREE.BoxGeometry(w, h, d), x, y, z, color, rot);
  }

  /** 梯形体：上下截面不同，用于躯干、四肢等有机轮廓 */
  taper(wb: number, db: number, wt: number, dt: number, h: number, x: number, y: number, z: number, color: number, rot?: Rot) {
    const g = new THREE.BoxGeometry(1, h, 1).toNonIndexed();
    const p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      const top = p.getY(i) > 0;
      p.setX(i, p.getX(i) * (top ? wt : wb));
      p.setZ(i, p.getZ(i) * (top ? dt : db));
    }
    g.computeVertexNormals();
    return this.add(g, x, y, z, color, rot);
  }

  /** 沿 Y 轴的圆台 */
  cyl(rt: number, rb: number, h: number, x: number, y: number, z: number, color: number, rot?: Rot, seg = 10) {
    return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), x, y, z, color, rot);
  }

  /** 沿 Z 轴的圆管 */
  tube(r: number, len: number, x: number, y: number, z: number, color: number, seg = 10) {
    return this.cyl(r, r, len, x, y, z, color, [Math.PI / 2, 0, 0], seg);
  }

  ball(rx: number, ry: number, rz: number, x: number, y: number, z: number, color: number) {
    const g = new THREE.SphereGeometry(1, 12, 9);
    g.scale(rx, ry, rz);
    return this.add(g, x, y, z, color);
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.computeBoundingSphere();
    return g;
  }
}

export const vertexMat = new THREE.MeshLambertMaterial({ vertexColors: true });

const DOWN = new THREE.Vector3(0, -1, 0);
const a = new THREE.Vector3(), b = new THREE.Vector3(), dir = new THREE.Vector3(), elbow = new THREE.Vector3();

/** 两段式 IK：上臂与前臂几何体均沿 -Y 伸展 */
export function solveArm(
  upper: THREE.Object3D, lower: THREE.Object3D,
  shoulder: THREE.Vector3, target: THREE.Vector3, pole: THREE.Vector3, l1: number, l2: number,
) {
  dir.subVectors(target, shoulder);
  const d = Math.min(dir.length(), (l1 + l2) * 0.999);
  dir.normalize();
  const cos = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d);
  const along = l1 * Math.min(1, Math.max(-1, cos));
  const h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  a.copy(pole).addScaledVector(dir, -pole.dot(dir)).normalize();
  elbow.copy(shoulder).addScaledVector(dir, along).addScaledVector(a, h);
  upper.position.copy(shoulder);
  upper.quaternion.setFromUnitVectors(DOWN, b.subVectors(elbow, shoulder).normalize());
  lower.position.copy(elbow);
  lower.quaternion.setFromUnitVectors(DOWN, b.copy(shoulder).addScaledVector(dir, d).sub(elbow).normalize());
}

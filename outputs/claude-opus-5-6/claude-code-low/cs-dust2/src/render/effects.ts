import * as THREE from 'three';
import { V3, rand } from '../sim/math';
import * as tex from './textures';

const MAX_P = 500, MAX_D = 160, MAX_T = 28;
interface Part { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; max: number; size: number; grav: number }

/** 粒子 / 弹孔 / 曳光 / 枪焰 / 爆炸，全部对象池化，运行期零分配几何 */
export class Effects {
  private parts: Part[] = [];
  private pMesh: THREE.InstancedMesh;
  private pCur = 0;
  private dMesh: THREE.InstancedMesh;
  private dCur = 0;
  private tracers: { m: THREE.Mesh; life: number }[] = [];
  private tCur = 0;
  private flashes: { m: THREE.Mesh; life: number }[] = [];
  private fCur = 0;
  private light = new THREE.PointLight(0xffb45a, 0, 14, 1.6);
  private blast: THREE.Mesh;
  private blastT = 9;
  private o = new THREE.Object3D();
  private c = new THREE.Color();
  shake = 0;

  constructor(scene: THREE.Scene) {
    this.pMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial(), MAX_P);
    this.pMesh.frustumCulled = false;
    this.o.scale.setScalar(0); this.o.updateMatrix();
    for (let i = 0; i < MAX_P; i++) {
      this.parts.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 0, grav: 1 });
      this.pMesh.setMatrixAt(i, this.o.matrix); this.pMesh.setColorAt(i, this.c);
    }
    this.dMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.17, 0.17), new THREE.MeshBasicMaterial({ map: tex.hole(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), MAX_D);
    this.dMesh.frustumCulled = false;
    for (let i = 0; i < MAX_D; i++) this.dMesh.setMatrixAt(i, this.o.matrix);
    const tg = new THREE.BoxGeometry(0.016, 0.016, 1), fg = new THREE.PlaneGeometry(0.55, 0.55), ft = tex.flash();
    for (let i = 0; i < MAX_T; i++) {
      const m = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      m.visible = false; scene.add(m); this.tracers.push({ m, life: 0 });
    }
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ map: ft, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      m.visible = false; scene.add(m); this.flashes.push({ m, life: 0 });
    }
    this.blast = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    this.blast.visible = false;
    scene.add(this.pMesh, this.dMesh, this.light, this.blast);
  }
  private spawn(p: V3, v: V3, size: number, life: number, color: number, grav = 1) {
    const i = this.pCur; this.pCur = (i + 1) % MAX_P;
    Object.assign(this.parts[i], { x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, life, max: life, size, grav });
    this.pMesh.setColorAt(i, this.c.setHex(color));
    if (this.pMesh.instanceColor) this.pMesh.instanceColor.needsUpdate = true;
  }
  impact(p: V3, n: V3, color = 0xe8d8c4) {
    for (let i = 0; i < 6; i++) this.spawn(p, { x: n.x * rand(1, 3) + rand(-1, 1), y: n.y * rand(1, 3) + rand(0, 1.8), z: n.z * rand(1, 3) + rand(-1, 1) }, rand(0.02, 0.05), rand(0.25, 0.55), color);
    this.o.position.set(p.x + n.x * 0.006, p.y + n.y * 0.006, p.z + n.z * 0.006);
    this.o.lookAt(p.x + n.x, p.y + n.y, p.z + n.z); this.o.rotateZ(rand(0, 6)); this.o.scale.setScalar(rand(0.7, 1.15)); this.o.updateMatrix();
    this.dMesh.setMatrixAt(this.dCur, this.o.matrix); this.dMesh.instanceMatrix.needsUpdate = true;
    this.dCur = (this.dCur + 1) % MAX_D;
  }
  /** 命中角色：彩色布屑/火花，不做血腥表现 */
  hit(p: V3, armored: boolean, head: boolean) {
    for (let i = 0; i < (head ? 12 : 7); i++) this.spawn(p, { x: rand(-1.8, 1.8), y: rand(0, 2.4), z: rand(-1.8, 1.8) }, rand(0.02, 0.045), rand(0.25, 0.5), head ? 0xffd76a : armored ? 0xcfe8ff : 0xd9583f);
  }
  tracer(a: THREE.Vector3, b: V3, width = 1) {
    const t = this.tracers[this.tCur]; this.tCur = (this.tCur + 1) % MAX_T;
    const l = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
    if (l < 1.5) return;
    t.m.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    t.m.lookAt(b.x, b.y, b.z); t.m.scale.set(width, width, l); t.m.visible = true; t.life = 0.07 * width;
  }
  muzzle(p: THREE.Vector3, cam: THREE.Camera, size: number, silent: boolean) {
    if (!silent) { this.light.position.copy(p); this.light.intensity = 30; }
    const f = this.flashes[this.fCur]; this.fCur = (this.fCur + 1) % this.flashes.length;
    f.m.position.copy(p); f.m.quaternion.copy(cam.quaternion); f.m.rotateZ(rand(0, 6)); f.m.scale.setScalar(size * (silent ? 0.3 : 1)); f.m.visible = true; f.life = 0.045;
  }
  explode(p: V3) {
    this.blast.position.set(p.x, p.y + 1, p.z); this.blast.visible = true; this.blastT = 0; this.shake = 1;
    for (let i = 0; i < 220; i++) {
      const a = rand(0, 6.28), s = rand(2, 17), hot = Math.random() < 0.5;
      this.spawn({ x: p.x, y: p.y + 0.4, z: p.z }, { x: Math.cos(a) * s, y: rand(2, 14), z: Math.sin(a) * s }, rand(0.07, 0.34), rand(0.8, 2.4), hot ? 0xffa63c : 0x5a4a44, 0.7);
    }
  }
  clear() {
    this.o.scale.setScalar(0); this.o.updateMatrix();
    for (let i = 0; i < MAX_D; i++) this.dMesh.setMatrixAt(i, this.o.matrix);
    this.dMesh.instanceMatrix.needsUpdate = true;
  }
  update(dt: number) {
    let any = false;
    for (let i = 0; i < MAX_P; i++) {
      const p = this.parts[i];
      if (p.life <= 0) continue;
      any = true;
      p.life -= dt; p.vy -= 12 * p.grav * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      p.vx *= 1 - dt * 1.4; p.vz *= 1 - dt * 1.4;
      this.o.position.set(p.x, p.y, p.z); this.o.rotation.set(p.life * 9, p.life * 7, 0);
      this.o.scale.setScalar(p.life > 0 ? p.size * Math.min(1, (p.life / p.max) * 2) : 0); this.o.updateMatrix();
      this.pMesh.setMatrixAt(i, this.o.matrix);
    }
    if (any) this.pMesh.instanceMatrix.needsUpdate = true;
    for (const t of this.tracers) if (t.m.visible) { t.life -= dt; (t.m.material as THREE.MeshBasicMaterial).opacity = Math.max(0, t.life / 0.07) * 0.8; if (t.life <= 0) t.m.visible = false; }
    for (const f of this.flashes) if (f.m.visible) { f.life -= dt; if (f.life <= 0) f.m.visible = false; }
    this.light.intensity *= Math.exp(-dt * 30);
    this.shake *= Math.exp(-dt * 1.7);
    if (this.blast.visible) {
      this.blastT += dt;
      this.blast.scale.setScalar(1 + 15 * (1 - Math.exp(-this.blastT * 5)));
      (this.blast.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.9 - this.blastT * 1.3);
      this.light.position.copy(this.blast.position); this.light.intensity = Math.max(0, 260 * (1 - this.blastT * 1.5));
      if (this.blastT > 0.8) this.blast.visible = false;
    }
  }
}

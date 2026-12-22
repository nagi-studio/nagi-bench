import * as THREE from 'three';
import type { Vec3 } from '../sim/math';
import { bombGeometry } from './weaponModels';
import { glowTexture } from './textures';
import { vertexMat } from './geo';

const MAXP = 700;
const DECALS = 160;
const Z = new THREE.Vector3(0, 0, 1);

/** 弹道、枪焰、弹孔、碎屑、爆炸——全部对象池化，运行期无分配 */
export class Effects {
  readonly group = new THREE.Group();
  readonly flashTex = glowTexture('rgba(255,250,220,1)', 'rgba(255,170,70,0.75)');
  private tracers: { mesh: THREE.Mesh; life: number }[] = [];
  private flashes: { s: THREE.Sprite; life: number }[] = [];
  private smoke: { s: THREE.Sprite; life: number; max: number; v: THREE.Vector3; grow: number }[] = [];
  private decals: THREE.InstancedMesh;
  private decalIdx = 0;
  private points: THREE.Points;
  private pos = new Float32Array(MAXP * 3);
  private col = new Float32Array(MAXP * 3);
  private vel = new Float32Array(MAXP * 3);
  private life = new Float32Array(MAXP);
  private pIdx = 0;
  private light = new THREE.PointLight(0xffb060, 0, 16, 1.6);
  private boomLight = new THREE.PointLight(0xff9a4a, 0, 80, 1.2);
  private ball: THREE.Mesh;
  private ballLife = 0;
  readonly bomb: THREE.Mesh;
  private led: THREE.Sprite;
  private ledLife = 0;
  shake = 0;

  constructor() {
    const tm = new THREE.MeshBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false });
    const tg = new THREE.BoxGeometry(0.018, 0.018, 1);
    for (let i = 0; i < 24; i++) {
      const mesh = new THREE.Mesh(tg, tm);
      mesh.visible = false; mesh.frustumCulled = false;
      this.group.add(mesh); this.tracers.push({ mesh, life: 0 });
    }
    for (let i = 0; i < 10; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.flashTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
      s.visible = false; this.group.add(s); this.flashes.push({ s, life: 0 });
    }
    const st = glowTexture('rgba(90,84,80,0.85)', 'rgba(70,66,64,0.5)');
    for (let i = 0; i < 26; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, transparent: true, depthWrite: false }));
      s.visible = false; this.group.add(s);
      this.smoke.push({ s, life: 0, max: 1, v: new THREE.Vector3(), grow: 1 });
    }
    this.decals = new THREE.InstancedMesh(new THREE.CircleGeometry(0.045, 7),
      new THREE.MeshBasicMaterial({ color: 0x241f1d, transparent: true, opacity: 0.8, polygonOffset: true, polygonOffsetFactor: -3, depthWrite: false }), DECALS);
    this.decals.count = 0; this.decals.frustumCulled = false;
    this.group.add(this.decals);

    const g = new THREE.BufferGeometry();
    this.pos.fill(-999);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.points = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.055, vertexColors: true }));
    this.points.frustumCulled = false;
    this.group.add(this.points, this.light, this.boomLight);

    this.ball = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3),
      new THREE.MeshBasicMaterial({ color: 0xffb35a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.ball.visible = false;
    this.bomb = new THREE.Mesh(bombGeometry(), vertexMat);
    this.bomb.castShadow = true;
    this.led = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(255,240,230,1)', 'rgba(255,60,40,0.8)'), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
    this.led.scale.setScalar(0.7);
    this.led.position.y = 0.3;
    this.bomb.add(this.led);
    this.group.add(this.ball, this.bomb);
  }

  tracer(from: THREE.Vector3, to: Vec3) {
    const t = this.tracers.find((x) => x.life <= 0) ?? this.tracers[0];
    const d = new THREE.Vector3(to.x, to.y, to.z).sub(from);
    const len = d.length();
    if (len < 1.5) return;
    t.life = 0.07;
    t.mesh.visible = true;
    t.mesh.position.copy(from).addScaledVector(d, 0.5);
    t.mesh.scale.set(1, 1, len);
    t.mesh.quaternion.setFromUnitVectors(Z, d.normalize());
  }

  muzzle(p: THREE.Vector3, size: number, sprite: boolean) {
    this.light.position.copy(p);
    this.light.intensity = 26 * size;
    if (!sprite) return;
    const f = this.flashes.find((x) => x.life <= 0) ?? this.flashes[0];
    f.life = 0.05; f.s.visible = true;
    f.s.position.copy(p);
    f.s.scale.setScalar(size * (0.8 + Math.random() * 0.4));
    f.s.material.rotation = Math.random() * 6;
  }

  private particle(p: Vec3, vx: number, vy: number, vz: number, r: number, g: number, b: number, life: number) {
    const i = this.pIdx = (this.pIdx + 1) % MAXP;
    this.pos.set([p.x, p.y, p.z], i * 3);
    this.vel.set([vx, vy, vz], i * 3);
    this.col.set([r, g, b], i * 3);
    this.life[i] = life;
  }

  impact(p: Vec3, n: Vec3) {
    for (let i = 0; i < 8; i++) {
      const s = 1.2 + Math.random() * 2.2, c = 0.55 + Math.random() * 0.4;
      this.particle(p, n.x * s + (Math.random() - 0.5) * 2, n.y * s + Math.random() * 1.6, n.z * s + (Math.random() - 0.5) * 2, c, c * 0.94, c * 0.85, 0.3 + Math.random() * 0.4);
    }
    const m = new THREE.Matrix4(), q = new THREE.Quaternion().setFromUnitVectors(Z, new THREE.Vector3(n.x, n.y, n.z));
    m.compose(new THREE.Vector3(p.x + n.x * 0.006, p.y + n.y * 0.006, p.z + n.z * 0.006), q, new THREE.Vector3(1, 1, 1).multiplyScalar(0.7 + Math.random() * 0.6));
    this.decals.setMatrixAt(this.decalIdx, m);
    this.decalIdx = (this.decalIdx + 1) % DECALS;
    this.decals.count = Math.min(DECALS, Math.max(this.decals.count, this.decalIdx || DECALS));
    this.decals.instanceMatrix.needsUpdate = true;
  }

  /** 命中角色：护甲火花或尘屑，不表现血腥 */
  hit(p: Vec3, armor: boolean, head: boolean) {
    const n = head ? 16 : 9;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.28, s = Math.random() * 2.4;
      const c: [number, number, number] = armor ? [1, 0.85, 0.45] : [0.72, 0.2, 0.16];
      this.particle(p, Math.cos(a) * s, Math.random() * 2.4, Math.sin(a) * s, ...c, 0.25 + Math.random() * 0.3);
    }
  }

  explode(p: Vec3) {
    this.ball.position.set(p.x, p.y + 1, p.z);
    this.ball.visible = true; this.ballLife = 0.7;
    this.boomLight.position.set(p.x, p.y + 3, p.z);
    this.boomLight.intensity = 900;
    this.shake = 1.4;
    for (let i = 0; i < 260; i++) {
      const a = Math.random() * 6.28, s = 4 + Math.random() * 16, h = Math.random();
      this.particle({ x: p.x, y: p.y + 0.5, z: p.z }, Math.cos(a) * s * (1 - h * 0.5), 3 + h * 14, Math.sin(a) * s * (1 - h * 0.5), 1, 0.45 + Math.random() * 0.4, 0.2, 0.8 + Math.random() * 1.2);
    }
    for (const q of this.smoke) {
      const a = Math.random() * 6.28, s = 1 + Math.random() * 5;
      q.life = q.max = 1.8 + Math.random() * 2;
      q.v.set(Math.cos(a) * s, 1 + Math.random() * 3, Math.sin(a) * s);
      q.grow = 3 + Math.random() * 3;
      q.s.visible = true; q.s.scale.setScalar(1.5);
      q.s.position.set(p.x, p.y + 1, p.z);
    }
  }

  blink() { this.ledLife = 0.09; }

  clear() {
    this.decals.count = 0; this.decalIdx = 0;
    this.life.fill(0); this.pos.fill(-999);
    for (const q of this.smoke) { q.life = 0; q.s.visible = false; }
  }

  update(dt: number) {
    for (const t of this.tracers) if (t.life > 0 && (t.life -= dt) <= 0) t.mesh.visible = false;
    for (const f of this.flashes) if (f.life > 0 && (f.life -= dt) <= 0) f.s.visible = false;
    this.light.intensity *= Math.exp(-dt * 38);
    this.boomLight.intensity *= Math.exp(-dt * 3.4);
    this.shake *= Math.exp(-dt * 2.6);
    this.ledLife -= dt;
    this.led.visible = this.ledLife > 0;
    if (this.ballLife > 0) {
      this.ballLife -= dt;
      const k = 1 - this.ballLife / 0.7;
      this.ball.scale.setScalar(1 + Math.sqrt(Math.max(0, k)) * 9);
      (this.ball.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - k);
      if (this.ballLife <= 0) this.ball.visible = false;
    }
    for (const q of this.smoke) {
      if (q.life <= 0) continue;
      q.life -= dt;
      q.s.position.addScaledVector(q.v, dt);
      q.v.multiplyScalar(Math.exp(-dt * 1.4));
      q.s.scale.addScalar(q.grow * dt);
      q.s.material.opacity = Math.max(0, q.life / q.max) * 0.75;
      if (q.life <= 0) q.s.visible = false;
    }
    let any = false;
    for (let i = 0; i < MAXP; i++) {
      if (this.life[i] <= 0) continue;
      any = true;
      this.life[i] -= dt;
      const j = i * 3;
      if (this.life[i] <= 0) { this.pos[j + 1] = -999; continue; }
      this.vel[j + 1] -= 11 * dt;
      this.pos[j] += this.vel[j] * dt;
      this.pos[j + 1] = Math.max(0.02, this.pos[j + 1] + this.vel[j + 1] * dt);
      this.pos[j + 2] += this.vel[j + 2] * dt;
    }
    if (any) {
      this.points.geometry.getAttribute('position').needsUpdate = true;
      this.points.geometry.getAttribute('color').needsUpdate = true;
    }
  }
}

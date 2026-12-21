import * as THREE from 'three';
import type { V3 } from '../core/math';
import type { MatId } from '../map/level';
import { flashTexture, holeTexture, softDot } from './textures';

const CHIPS = 420;
const PUFFS = 90;
const TRACERS = 28;
const HOLES = 160;

interface Chip {
  life: number;
  max: number;
  p: THREE.Vector3;
  v: THREE.Vector3;
  s: number;
  floor: number;
  g: number;
}
interface Puff {
  sp: THREE.Sprite;
  life: number;
  max: number;
  v: THREE.Vector3;
  s0: number;
  s1: number;
  a: number;
}
const DUST: Record<MatId, number> = {
  plaster: 0xf3efe8, brick: 0xd8b9a8, paver: 0xb9b4b0, salt: 0xffffff, concrete: 0xc2c4c4, wood: 0xc99a62, metal: 0xffd089, roof: 0xcccccc,
};

/** 所有瞬态特效使用固定大小对象池，运行时零分配 mesh。 */
export class Effects {
  readonly group = new THREE.Group();
  readonly flashTex = flashTexture();
  private chips: Chip[] = [];
  private chipMesh: THREE.InstancedMesh;
  private chipI = 0;
  private puffs: Puff[] = [];
  private puffI = 0;
  private tracers: { m: THREE.Mesh; life: number; from: THREE.Vector3; to: THREE.Vector3; t: number }[] = [];
  private tracerI = 0;
  private holes: THREE.InstancedMesh;
  private holeI = 0;
  private flashes: { sp: THREE.Sprite; life: number }[] = [];
  private flashI = 0;
  private light: THREE.PointLight;
  private lightLife = 0;
  private boom: THREE.PointLight;
  private boomLife = 0;
  /** 镜头震动强度，由 renderer 读取 */
  shake = 0;
  private smokeTex = softDot('rgba(255,255,255,0.85)', 'rgba(255,255,255,0)', [0.5, 'rgba(255,255,255,0.35)']);
  private fireTex = softDot('rgba(255,236,170,1)', 'rgba(190,40,10,0)', [0.4, 'rgba(255,128,32,0.9)']);
  private fires: Puff[] = [];
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private s = new THREE.Vector3();
  private c = new THREE.Color();
  private z = new THREE.Vector3(0, 0, 1);

  constructor() {
    this.chipMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial(), CHIPS);
    this.chipMesh.frustumCulled = false;
    this.m.makeScale(0, 0, 0);
    for (let i = 0; i < CHIPS; i++) {
      this.chips.push({ life: 0, max: 1, p: new THREE.Vector3(), v: new THREE.Vector3(), s: 0, floor: 0, g: 12 });
      this.chipMesh.setMatrixAt(i, this.m);
      this.chipMesh.setColorAt(i, this.c.setHex(0xffffff));
    }
    const mkPuff = (tex: THREE.Texture, add: boolean): Puff => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }));
      sp.visible = false;
      this.group.add(sp);
      return { sp, life: 0, max: 1, v: new THREE.Vector3(), s0: 1, s1: 2, a: 1 };
    };
    for (let i = 0; i < PUFFS; i++) this.puffs.push(mkPuff(this.smokeTex, false));
    for (let i = 0; i < 26; i++) this.fires.push(mkPuff(this.fireTex, false));
    const tg = new THREE.BoxGeometry(0.018, 0.018, 1);
    const tm = new THREE.MeshBasicMaterial({ color: 0xffdf9e, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false });
    for (let i = 0; i < TRACERS; i++) {
      const m = new THREE.Mesh(tg, tm);
      m.visible = false;
      this.group.add(m);
      this.tracers.push({ m, life: 0, from: new THREE.Vector3(), to: new THREE.Vector3(), t: 0 });
    }
    this.holes = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.17, 0.17),
      new THREE.MeshBasicMaterial({ map: holeTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
      HOLES,
    );
    this.holes.frustumCulled = false;
    for (let i = 0; i < HOLES; i++) this.holes.setMatrixAt(i, this.m);
    for (let i = 0; i < 10; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.flashTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
      sp.visible = false;
      this.group.add(sp);
      this.flashes.push({ sp, life: 0 });
    }
    this.light = new THREE.PointLight(0xffc070, 0, 9, 1.6);
    this.boom = new THREE.PointLight(0xffa050, 0, 60, 1.2);
    this.group.add(this.chipMesh, this.holes, this.light, this.boom);
  }

  private chip(p: V3, vx: number, vy: number, vz: number, size: number, life: number, color: number, floor: number, g = 12) {
    const i = this.chipI++ % CHIPS;
    const c = this.chips[i];
    c.p.set(p.x, p.y, p.z);
    c.v.set(vx, vy, vz);
    c.life = c.max = life;
    c.s = size;
    c.floor = floor;
    c.g = g;
    this.chipMesh.setColorAt(i, this.c.setHex(color));
    this.chipMesh.instanceColor!.needsUpdate = true;
  }
  private puff(pool: Puff[], i: number, p: V3, v: [number, number, number], s0: number, s1: number, life: number, color: number, alpha: number) {
    const f = pool[i % pool.length];
    f.sp.position.set(p.x, p.y, p.z);
    f.v.set(...v);
    f.s0 = s0;
    f.s1 = s1;
    f.life = f.max = life;
    f.a = alpha;
    f.sp.material.color.setHex(color);
    f.sp.material.rotation = Math.random() * 6.28;
    f.sp.visible = true;
  }

  muzzleFlash(p: V3, size: number, own: boolean, silenced: boolean) {
    if (!own && !silenced) {
      const f = this.flashes[this.flashI++ % this.flashes.length];
      f.sp.position.set(p.x, p.y, p.z);
      f.sp.scale.setScalar(size);
      f.sp.material.rotation = Math.random() * 6.28;
      f.sp.visible = true;
      f.life = 0.05;
    }
    if (!silenced) {
      this.light.position.set(p.x, p.y, p.z);
      this.lightLife = 0.06;
    }
  }

  tracer(from: V3, to: V3) {
    const t = this.tracers[this.tracerI++ % TRACERS];
    t.from.set(from.x, from.y, from.z);
    t.to.set(to.x, to.y, to.z);
    const d = t.from.distanceTo(t.to);
    if (d < 3) return;
    t.life = Math.min(0.2, d / 260);
    t.t = 0;
    t.m.visible = true;
  }

  impact(p: V3, n: V3, mat: MatId) {
    const col = DUST[mat];
    const metal = mat === 'metal';
    for (let i = 0; i < (metal ? 9 : 7); i++) {
      const k = metal ? 4.5 : 2.4;
      this.chip(
        p, n.x * k * Math.random() + (Math.random() - 0.5) * k, n.y * k * Math.random() + Math.random() * k * 0.8, n.z * k * Math.random() + (Math.random() - 0.5) * k,
        metal ? 0.014 : 0.02 + Math.random() * 0.03, metal ? 0.3 : 0.7, col, p.y - 2,
      );
    }
    if (!metal) this.puff(this.puffs, this.puffI++, { x: p.x + n.x * 0.1, y: p.y + n.y * 0.1, z: p.z + n.z * 0.1 }, [n.x * 0.8, 0.35 + n.y * 0.5, n.z * 0.8], 0.12, 0.75, 0.6, col, 0.5);
    this.q.setFromUnitVectors(this.z, new THREE.Vector3(n.x, n.y, n.z));
    this.m.compose(new THREE.Vector3(p.x + n.x * 0.012, p.y + n.y * 0.012, p.z + n.z * 0.012), this.q, this.s.setScalar(0.8 + Math.random() * 0.4));
    this.holes.setMatrixAt(this.holeI++ % HOLES, this.m);
    this.holes.instanceMatrix.needsUpdate = true;
  }

  blood(p: V3, dir: V3, head: boolean) {
    for (let i = 0; i < (head ? 14 : 8); i++)
      this.chip(p, dir.x * 1.8 + (Math.random() - 0.5) * 2.2, Math.random() * 2.2, dir.z * 1.8 + (Math.random() - 0.5) * 2.2, 0.018 + Math.random() * 0.026, 0.6, 0xa3231f, p.y - 1.5);
    this.puff(this.puffs, this.puffI++, p, [dir.x * 0.5, 0.2, dir.z * 0.5], 0.12, head ? 0.6 : 0.4, 0.35, 0xb02a24, 0.55);
  }

  shell(p: V3, right: V3) {
    this.chip(p, right.x * 2.2, 1.3 + Math.random() * 0.7, right.z * 2.2, 0.009, 0.7, 0xe0b050, p.y - 1.5);
  }

  explosion(p: V3) {
    this.shake = 1;
    this.boom.position.set(p.x, p.y + 2, p.z);
    this.boomLife = 0.9;
    this.fires.forEach((_, i) => {
      const a = Math.random() * 6.28;
      const r = Math.random() * 3.6;
      this.puff(this.fires, i, { x: p.x + Math.cos(a) * r, y: p.y + Math.random() * 3, z: p.z + Math.sin(a) * r }, [Math.cos(a) * 4, 3 + Math.random() * 6, Math.sin(a) * 4], 2, 6 + Math.random() * 4, 0.5 + Math.random() * 0.6, 0xffffff, 1);
    });
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * 6.28;
      this.puff(this.puffs, this.puffI++, { x: p.x + Math.cos(a) * 2, y: p.y + 1 + Math.random() * 3, z: p.z + Math.sin(a) * 2 }, [Math.cos(a) * (2 + Math.random() * 5), 1.5 + Math.random() * 3.5, Math.sin(a) * (2 + Math.random() * 5)], 2.5, 8 + Math.random() * 5, 2.4 + Math.random() * 2, i % 3 ? 0x4a4541 : 0x8a7f76, 0.75);
    }
    for (let i = 0; i < 160; i++) {
      const a = Math.random() * 6.28;
      const k = 4 + Math.random() * 13;
      this.chip({ x: p.x, y: p.y + 0.5, z: p.z }, Math.cos(a) * k, 4 + Math.random() * 11, Math.sin(a) * k, 0.05 + Math.random() * 0.14, 1.8 + Math.random(), i % 2 ? 0x5b5148 : 0xf0c36a, p.y);
    }
  }

  reset() {
    this.m.makeScale(0, 0, 0);
    for (let i = 0; i < HOLES; i++) this.holes.setMatrixAt(i, this.m);
    this.holes.instanceMatrix.needsUpdate = true;
    for (const c of this.chips) c.life = Math.min(c.life, 0.01);
  }

  update(dt: number) {
    for (let i = 0; i < CHIPS; i++) {
      const c = this.chips[i];
      if (c.life <= 0) continue;
      c.life -= dt;
      c.v.y -= c.g * dt;
      c.p.addScaledVector(c.v, dt);
      if (c.p.y < c.floor) {
        c.p.y = c.floor;
        c.v.multiplyScalar(0.4);
        c.v.y = Math.abs(c.v.y);
      }
      const k = c.life <= 0 ? 0 : c.s * Math.min(1, (c.life / c.max) * 2);
      this.q.setFromAxisAngle(this.z, c.life * 14 + i);
      this.m.compose(c.p, this.q, this.s.setScalar(k));
      this.chipMesh.setMatrixAt(i, this.m);
      this.chipMesh.instanceMatrix.needsUpdate = true;
    }
    for (const pool of [this.puffs, this.fires])
      for (const f of pool) {
        if (f.life <= 0) continue;
        f.life -= dt;
        if (f.life <= 0) {
          f.sp.visible = false;
          continue;
        }
        const t = 1 - f.life / f.max;
        f.sp.position.addScaledVector(f.v, dt);
        f.v.multiplyScalar(Math.exp(-2.2 * dt));
        f.sp.scale.setScalar(f.s0 + (f.s1 - f.s0) * Math.sqrt(t));
        f.sp.material.opacity = f.a * (1 - t) * Math.min(1, t * 12 + 0.3);
      }
    for (const t of this.tracers) {
      if (t.life <= 0) continue;
      t.t += dt;
      const k = t.t / t.life;
      if (k >= 1) {
        t.life = 0;
        t.m.visible = false;
        continue;
      }
      const d = t.from.distanceTo(t.to);
      const len = Math.min(7, d * 0.4);
      const head = k * (d - len) + len / 2;
      t.m.position.lerpVectors(t.from, t.to, head / d);
      t.m.lookAt(t.to);
      t.m.scale.set(1, 1, len);
    }
    for (const f of this.flashes) {
      if (f.life <= 0) continue;
      f.life -= dt;
      if (f.life <= 0) f.sp.visible = false;
    }
    this.lightLife -= dt;
    this.light.intensity = this.lightLife > 0 ? 14 : 0;
    this.boomLife = Math.max(0, this.boomLife - dt);
    this.boom.intensity = this.boomLife * 420;
    this.shake = Math.max(0, this.shake - dt * 0.9);
  }
}

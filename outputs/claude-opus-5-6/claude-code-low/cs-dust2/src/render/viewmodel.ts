import * as THREE from 'three';
import type { Actor, Team } from '../sim/actor';
import { clamp, lerp } from '../sim/math';
import type { WeaponId } from '../sim/weapons';
import { Geo, meshOf } from './geo';
import { forearmGeo, solveArm } from './humanoid';
import { WeaponModel, buildBomb, buildWeapon } from './weaponModels';

const REST: Record<string, [number, number, number]> = { primary: [0.15, -0.185, -0.41], secondary: [0.105, -0.14, -0.46], melee: [0.17, -0.17, -0.4] };
const smooth = (t: number, a: number, b: number) => { const k = clamp((t - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

/** 第一人称手持模型：独立场景 + 独立深度，永远不会插进墙里 */
export class ViewModel {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(58, 1, 0.01, 10);
  private rig = new THREE.Group();
  private gun = new THREE.Group();
  private models = new Map<WeaponId, WeaponModel>();
  private cur: WeaponModel | null = null;
  private arms = new Map<Team, { up: THREE.Mesh; fore: THREE.Mesh }[]>();
  private bomb = buildBomb();
  private kick = 0; private kickSide = 0;
  private sx = 0; private sy = 0;
  private bob = 0; private land = 0;

  constructor() {
    this.scene.add(new THREE.HemisphereLight(0xdceef2, 0xb08a68, 1.5));
    const d = new THREE.DirectionalLight(0xffe6c4, 2.4); d.position.set(-1, 2, 1.2); this.scene.add(d);
    this.rig.add(this.gun, this.bomb.root); this.scene.add(this.rig);
    for (const t of ['T', 'CT'] as const) {
      this.arms.set(t, [0, 1].map(() => {
        const up = meshOf(new Geo().color(t === 'T' ? 0xc4512b : 0x27545e).loft([{ y: -0.29, w: 0.09, d: 0.09 }, { y: 0, w: 0.12, d: 0.12 }], 0.28)), fore = meshOf(forearmGeo(t));
        this.rig.add(up, fore);
        return { up, fore };
      }));
    }
  }
  fire(up: number) { this.kick = Math.min(1.4, this.kick + 0.35 + up * 16); this.kickSide = (Math.random() - 0.5) * 0.05; }
  look(dx: number, dy: number) { this.sx = clamp(this.sx - dx * 0.0006, -0.05, 0.05); this.sy = clamp(this.sy + dy * 0.0006, -0.04, 0.04); }
  thud() { this.land = 1; }
  /** 枪口在手模空间中的位置（供主场景换算曳光起点） */
  muzzle(out: THREE.Vector3) { return this.cur ? this.cur.root.localToWorld(out.copy(this.cur.muzzle)) : out.set(0.1, -0.1, -0.8); }

  update(a: Actor, now: number, dt: number) {
    const w = a.weapon, id = w.def.id, slot = w.def.slot;
    let m = this.models.get(id);
    if (!m) { m = buildWeapon(id); m.root.traverse(o => { o.castShadow = o.receiveShadow = false; }); this.models.set(id, m); this.gun.add(m.root); }
    this.cur = m;
    for (const o of this.models.values()) o.root.visible = o === m;
    for (const [t, arr] of this.arms) for (const x of arr) x.up.visible = x.fore.visible = t === a.team;
    this.rig.visible = !a.scoped && a.alive;

    this.kick *= Math.exp(-dt * 13); this.land *= Math.exp(-dt * 8);
    this.sx *= Math.exp(-dt * 9); this.sy *= Math.exp(-dt * 9);
    const sp = a.onGround ? clamp(a.speed2D / 5, 0, 1) : 0;
    this.bob += dt * (3 + a.speed2D * 1.55) * (sp > 0.05 ? 1 : 0);
    const bx = Math.cos(this.bob) * 0.011 * sp, by = -Math.abs(Math.sin(this.bob)) * 0.013 * sp + Math.sin(now * 1.7) * 0.0015;
    const [rx, ry, rz] = REST[slot], draw = 1 - smooth(1 - (a.readyAt - now) / w.def.draw, 0, 1), g = this.gun;
    g.position.set(rx + bx + this.sx, ry + by + this.sy - draw * 0.24 - this.land * 0.035, rz + this.kick * (slot === 'primary' ? 0.055 : 0.035));
    g.rotation.set(this.kick * (slot === 'primary' ? 0.045 : 0.13) - draw * 0.8 - a.vel.y * 0.006, 0.035 + this.kickSide * this.kick + this.sx, -this.sx * 2);

    // 换弹：侧倾 → 卸匣 → 上匣 → 拉栓
    let off = 0, rack = 0;
    if (a.reloading) {
      const t = (now - a.reloadStart) / (a.reloadEnd - a.reloadStart), tilt = smooth(t, 0, 0.16) - smooth(t, 0.84, 1);
      g.rotation.z += tilt * 0.55; g.rotation.x += tilt * 0.22; g.position.y += tilt * 0.03; g.position.x -= tilt * 0.04;
      off = smooth(t, 0.17, 0.32) - smooth(t, 0.45, 0.66); rack = smooth(t, 0.7, 0.77) - smooth(t, 0.79, 0.86);
      g.position.z += rack * 0.03; g.rotation.x += rack * 0.1;
    }
    if (m.mag) m.mag.position.y = (m.mag.userData.y as number) - off * 0.3;
    // 栓动：开火后抬枪推拉
    if (w.def.scope && a.nextFire > now && !a.reloading) { const t = 1 - (a.nextFire - now) / (60 / w.def.rpm); rack = Math.sin(clamp((t - 0.25) / 0.55, 0, 1) * Math.PI); g.rotation.z += rack * 0.22; g.rotation.x += rack * 0.08; }
    if (slot === 'melee') {
      const t = clamp((now - a.lastShot) / 0.32, 0, 1), k = Math.sin(t * Math.PI);
      g.rotation.y += 0.3 + k * 1.1; g.rotation.x += 0.35 - k * 0.5; g.position.x -= k * 0.26; g.position.z -= k * 0.16; g.position.y += k * 0.07;
    }
    const busy = a.action !== null;
    g.visible = !busy;
    this.bomb.root.visible = a.action === 'plant';
    this.bomb.root.scale.setScalar(0.6); this.bomb.root.position.set(0, -0.23 - by, -0.52); this.bomb.root.rotation.set(0.55, 0, 0);
    this.bomb.led.visible = Math.sin(now * 14) > 0;

    g.updateMatrix();
    const r = new THREE.Vector3().copy(m.right).applyMatrix4(g.matrix), l = new THREE.Vector3();
    if (off > 0.02 && m.mag) l.copy(m.mag.position).add(_v.set(0, -0.06, 0)).applyMatrix4(g.matrix);
    else if (rack > 0.02) l.set(lerp(m.left.x, 0.05, rack), lerp(m.left.y, 0.1, rack), lerp(m.left.z, -0.03, rack)).applyMatrix4(g.matrix);
    else l.copy(m.left).applyMatrix4(g.matrix);
    if (busy) { r.set(0.07 + Math.sin(now * 11) * 0.02, -0.14 + Math.abs(Math.sin(now * 8)) * 0.02, -0.46); l.set(-0.1 + Math.cos(now * 9) * 0.015, -0.15, -0.46); }
    else if (!m.twoHand) l.set(-0.2, -0.3 + by, -0.34);
    r.add(_v.set(0.008, -0.022, 0.045)); l.add(_v.set(-0.012, -0.035, 0.04));
    const arms = this.arms.get(a.team)!;
    solveArm(arms[0].up, arms[0].fore, _r0, r, _pr); solveArm(arms[1].up, arms[1].fore, _l0, l, _pl);
  }
}
const _v = new THREE.Vector3();
const _r0 = new THREE.Vector3(0.3, -0.42, 0), _l0 = new THREE.Vector3(-0.17, -0.38, -0.38);
const _pr = new THREE.Vector3(0.6, -1, 0.1), _pl = new THREE.Vector3(-0.8, -1, 0.1);

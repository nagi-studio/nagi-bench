import * as THREE from 'three';
import { clamp, lerp } from '../sim/math';
import type { Actor, Team } from '../sim/types';
import { WEAPONS, type WeaponId } from '../sim/weapons';
import { GeoBuilder, solveArm, vertexMat } from './geo';
import { weaponModel } from './weaponModels';

interface Parts {
  pelvis: THREE.BufferGeometry; torso: THREE.BufferGeometry; head: THREE.BufferGeometry;
  upperArm: THREE.BufferGeometry; foreArm: THREE.BufferGeometry; thigh: THREE.BufferGeometry; shin: THREE.BufferGeometry;
}
export const ARM1 = 0.29, ARM2 = 0.3;
const THIGH = 0.44, SHIN = 0.42;

/** 「锈潮」：橙褐连帽雨披、双滤罐呼吸面具、腰挂浮筒 */
function raider(): Parts {
  const coat = 0xc8602c, coat2 = 0x99431f, skin = 0xb98a68, dark = 0x2c2a2a, tan = 0x8a7350, pants = 0x4b4136;
  return {
    pelvis: new GeoBuilder().taper(0.36, 0.25, 0.32, 0.22, 0.2, 0, -0.02, 0, coat2).box(0.36, 0.05, 0.25, 0, 0.07, 0, dark)
      .taper(0.42, 0.3, 0.33, 0.23, 0.2, 0, -0.1, 0.01, coat).ball(0.07, 0.1, 0.07, 0.22, -0.03, 0.06, 0xe8c23c).build(),
    torso: new GeoBuilder().taper(0.31, 0.21, 0.4, 0.25, 0.34, 0, 0.2, 0, coat).taper(0.4, 0.25, 0.3, 0.17, 0.12, 0, 0.42, 0, coat)
      .box(0.05, 0.46, 0.27, 0.1, 0.24, 0, tan, [0, 0, 0.22]).box(0.28, 0.13, 0.06, 0, 0.16, -0.13, tan).box(0.08, 0.1, 0.03, -0.08, 0.16, -0.17, dark).box(0.08, 0.1, 0.03, 0.03, 0.16, -0.17, dark)
      .box(0.28, 0.32, 0.13, 0, 0.26, 0.18, 0x5d5140).tube(0.06, 0.1, 0, 0.46, 0.17, tan)
      .ball(0.095, 0.08, 0.1, 0.2, 0.42, 0, coat2).ball(0.095, 0.08, 0.1, -0.2, 0.42, 0, coat2).build(),
    head: new GeoBuilder().cyl(0.055, 0.065, 0.1, 0, -0.1, 0.01, skin).ball(0.095, 0.125, 0.11, 0, 0.03, -0.01, skin)
      .ball(0.125, 0.145, 0.135, 0, 0.05, 0.03, coat).taper(0.24, 0.2, 0.2, 0.16, 0.08, 0, -0.07, 0.03, coat2)
      .box(0.15, 0.06, 0.05, 0, 0.055, -0.1, dark).box(0.055, 0.038, 0.012, -0.036, 0.055, -0.13, 0xffd98a).box(0.055, 0.038, 0.012, 0.036, 0.055, -0.13, 0xffd98a)
      .taper(0.1, 0.08, 0.13, 0.08, 0.09, 0, -0.025, -0.1, dark).cyl(0.033, 0.033, 0.05, -0.07, -0.04, -0.13, tan, [Math.PI / 2, 0, 0.4]).cyl(0.033, 0.033, 0.05, 0.07, -0.04, -0.13, tan, [Math.PI / 2, 0, -0.4]).build(),
    upperArm: new GeoBuilder().taper(0.095, 0.1, 0.125, 0.125, ARM1, 0, -ARM1 / 2, 0, coat).ball(0.05, 0.05, 0.05, 0, -ARM1, 0, coat2).build(),
    foreArm: new GeoBuilder().taper(0.075, 0.075, 0.1, 0.1, ARM2 - 0.06, 0, -(ARM2 - 0.06) / 2, 0, coat2).box(0.085, 0.03, 0.085, 0, -ARM2 + 0.08, 0, tan).taper(0.06, 0.09, 0.07, 0.08, 0.1, 0, -ARM2, 0, dark).build(),
    thigh: new GeoBuilder().taper(0.125, 0.13, 0.165, 0.175, THIGH, 0, -THIGH / 2, 0, pants).box(0.05, 0.13, 0.11, 0.085, -0.2, 0, tan).build(),
    shin: new GeoBuilder().taper(0.1, 0.11, 0.125, 0.135, SHIN - 0.1, 0, -(SHIN - 0.1) / 2, 0, pants).ball(0.065, 0.07, 0.07, 0, 0, -0.015, tan)
      .taper(0.135, 0.14, 0.13, 0.14, 0.24, 0, -SHIN + 0.17, 0, dark).box(0.125, 0.09, 0.27, 0, -SHIN + 0.02, -0.055, dark).box(0.13, 0.025, 0.28, 0, -SHIN - 0.015, -0.055, 0xe8c23c).build(),
  };
}

/** 「白闸」：深青制服 + 骨白硬甲、一体式头盔与发光横条目镜 */
function warden(): Parts {
  const suit = 0x1d4854, plate = 0xe9e6dc, plate2 = 0xc3cac8, glow = 0x72f2ff, dark = 0x1b2428;
  return {
    pelvis: new GeoBuilder().taper(0.33, 0.23, 0.3, 0.21, 0.2, 0, -0.02, 0, suit).box(0.36, 0.06, 0.26, 0, 0.07, 0, dark).box(0.09, 0.08, 0.04, 0, 0.07, -0.13, plate)
      .box(0.09, 0.13, 0.12, -0.2, -0.02, 0.02, plate2).box(0.07, 0.12, 0.1, 0.2, -0.02, 0.05, dark).build(),
    torso: new GeoBuilder().taper(0.3, 0.2, 0.38, 0.23, 0.36, 0, 0.2, 0, suit).taper(0.38, 0.23, 0.28, 0.17, 0.12, 0, 0.42, 0, suit)
      .taper(0.26, 0.05, 0.36, 0.07, 0.24, 0, 0.3, -0.12, plate).box(0.24, 0.1, 0.05, 0, 0.12, -0.11, plate2).box(0.12, 0.018, 0.015, 0.06, 0.36, -0.16, glow)
      .taper(0.26, 0.09, 0.3, 0.09, 0.34, 0, 0.27, 0.15, plate2).box(0.05, 0.22, 0.03, 0, 0.28, 0.2, 0x2f7f89)
      .box(0.15, 0.1, 0.2, 0.225, 0.41, 0, plate, [0, 0, -0.3]).box(0.15, 0.1, 0.2, -0.225, 0.41, 0, plate, [0, 0, 0.3]).build(),
    head: new GeoBuilder().cyl(0.055, 0.065, 0.1, 0, -0.1, 0.01, dark).ball(0.12, 0.14, 0.14, 0, 0.045, 0, plate).box(0.05, 0.03, 0.26, 0, 0.18, 0.0, 0x2f7f89)
      .box(0.21, 0.07, 0.08, 0, 0.045, -0.1, dark).box(0.17, 0.018, 0.015, 0, 0.05, -0.145, glow).taper(0.12, 0.08, 0.18, 0.1, 0.08, 0, -0.045, -0.075, plate2)
      .cyl(0.045, 0.045, 0.03, 0.125, 0.03, 0.01, 0x2f7f89, [0, 0, Math.PI / 2]).cyl(0.045, 0.045, 0.03, -0.125, 0.03, 0.01, 0x2f7f89, [0, 0, Math.PI / 2]).build(),
    upperArm: new GeoBuilder().taper(0.085, 0.09, 0.115, 0.115, ARM1, 0, -ARM1 / 2, 0, suit).box(0.11, 0.08, 0.11, 0, -0.17, 0, plate2).ball(0.048, 0.048, 0.048, 0, -ARM1, 0, dark).build(),
    foreArm: new GeoBuilder().taper(0.07, 0.07, 0.09, 0.09, ARM2 - 0.06, 0, -(ARM2 - 0.06) / 2, 0, suit).taper(0.085, 0.09, 0.105, 0.105, 0.15, 0, -0.12, 0, plate).taper(0.06, 0.085, 0.07, 0.08, 0.1, 0, -ARM2, 0, dark).build(),
    thigh: new GeoBuilder().taper(0.12, 0.125, 0.155, 0.165, THIGH, 0, -THIGH / 2, 0, suit).taper(0.1, 0.04, 0.13, 0.05, 0.2, 0, -0.2, -0.075, plate).build(),
    shin: new GeoBuilder().taper(0.1, 0.1, 0.12, 0.125, SHIN - 0.06, 0, -(SHIN - 0.06) / 2, 0, suit).box(0.12, 0.11, 0.07, 0, 0, -0.06, plate).taper(0.1, 0.05, 0.12, 0.05, 0.22, 0, -0.2, -0.06, plate2)
      .box(0.12, 0.1, 0.27, 0, -SHIN + 0.02, -0.05, dark).box(0.125, 0.03, 0.1, 0, -SHIN + 0.05, -0.13, plate).build(),
  };
}

let partsCache: Record<Team, Parts> | null = null;
export const teamParts = (t: Team): Parts => (partsCache ??= { atk: raider(), def: warden() })[t];

const MOUNT: Record<'rifle' | 'pistol' | 'knife', THREE.Vector3> = {
  rifle: new THREE.Vector3(0.1, -0.07, -0.27),
  pistol: new THREE.Vector3(0.04, 0.0, -0.44),
  knife: new THREE.Vector3(0.24, -0.12, -0.34),
};
const SH_R = new THREE.Vector3(0.21, 0, 0), SH_L = new THREE.Vector3(-0.21, 0, 0);
const POLE_R = new THREE.Vector3(0.7, -1, 0.3), POLE_L = new THREE.Vector3(-0.5, -1, 0.1);
const HIP = 0.9;
const tgt = new THREE.Vector3();

export class CharacterView {
  readonly root = new THREE.Group();
  private body = new THREE.Group();
  private hips = new THREE.Group();
  private spine = new THREE.Group();
  private aim = new THREE.Group();
  private head: THREE.Mesh;
  private pelvis: THREE.Mesh;
  private torso: THREE.Mesh;
  private uR: THREE.Mesh; private fR: THREE.Mesh; private uL: THREE.Mesh; private fL: THREE.Mesh;
  private legs: { hip: THREE.Group; knee: THREE.Group; thigh: THREE.Mesh; shin: THREE.Mesh }[] = [];
  private gun: THREE.Mesh;
  private team: Team | null = null;
  private weapon: WeaponId | null = null;
  private phase = 0;
  private crouch = 0;
  private moveYaw = 0;
  readonly muzzleWorld = new THREE.Vector3();

  constructor() {
    const mesh = (p: THREE.Object3D) => {
      const m = new THREE.Mesh(new THREE.BufferGeometry(), vertexMat);
      m.castShadow = true; m.receiveShadow = true;
      p.add(m);
      return m;
    };
    this.root.add(this.body);
    this.body.add(this.hips);
    this.pelvis = mesh(this.hips);
    this.hips.add(this.spine);
    this.spine.position.y = 0.06;
    this.torso = mesh(this.spine);
    this.head = mesh(this.spine);
    this.head.position.set(0, 0.66, -0.01);
    this.spine.add(this.aim);
    this.aim.position.y = 0.42;
    this.uR = mesh(this.aim); this.fR = mesh(this.aim); this.uL = mesh(this.aim); this.fL = mesh(this.aim);
    this.gun = mesh(this.aim);
    for (const s of [1, -1]) {
      const hip = new THREE.Group(), knee = new THREE.Group();
      hip.position.set(0.1 * s, -0.04, 0);
      knee.position.y = -THIGH;
      const thigh = mesh(hip);
      hip.add(knee);
      const shin = mesh(knee);
      this.hips.add(hip);
      this.legs.push({ hip, knee, thigh, shin });
    }
  }

  private setTeam(t: Team) {
    if (this.team === t) return;
    this.team = t;
    const p = teamParts(t);
    this.pelvis.geometry = p.pelvis; this.torso.geometry = p.torso; this.head.geometry = p.head;
    this.uR.geometry = this.uL.geometry = p.upperArm;
    this.fR.geometry = this.fL.geometry = p.foreArm;
    for (const l of this.legs) { l.thigh.geometry = p.thigh; l.shin.geometry = p.shin; }
  }

  update(a: Actor, alpha: number, time: number, dt: number) {
    this.setTeam(a.team);
    const id = a.weapons[a.slot]!.id;
    if (id !== this.weapon) { this.weapon = id; this.gun.geometry = weaponModel(id).geo; }
    this.root.position.set(lerp(a.prev.x, a.pos.x, alpha), lerp(a.prev.y, a.pos.y, alpha) + a.stepOffset, lerp(a.prev.z, a.pos.z, alpha));
    this.root.rotation.y = a.yaw;

    // ---- 死亡倒地 ----
    if (!a.alive) {
      const t = clamp((time - a.deathTime) / 0.55, 0, 1), e = t * t * (3 - 2 * t);
      const rel = a.deathDir - a.yaw;
      this.body.rotation.set(Math.cos(rel) * e * 1.48, 0, -Math.sin(rel) * e * 1.48);
      this.body.position.y = 0.13 * e;
      this.legs[0].knee.rotation.x = -0.6 * e; this.legs[1].hip.rotation.x = 0.35 * e;
      this.aim.rotation.x = -0.8 * e;
      return;
    }
    this.body.rotation.set(0, 0, 0);
    this.body.position.y = 0;

    // ---- 下肢：按速度与移动方向摆腿 ----
    const speed = Math.hypot(a.vel.x, a.vel.z);
    const s = Math.sin(a.yaw), c = Math.cos(a.yaw);
    const fwd = -s * a.vel.x - c * a.vel.z, right = c * a.vel.x - s * a.vel.z;
    const amp = clamp(speed / 5, 0, 1);
    this.phase += dt * (2.6 + speed * 1.9) * (amp > 0.05 ? 1 : 0);
    this.crouch += ((a.crouching ? 1 : 0) - this.crouch) * (1 - Math.exp(-dt * 14));
    const back = fwd < -0.3 ? -1 : 1;
    const want = amp > 0.1 ? clamp(Math.atan2(-right * back, Math.abs(fwd)), -0.9, 0.9) : 0;
    this.moveYaw += (want - this.moveYaw) * (1 - Math.exp(-dt * 10));
    const cr = this.crouch;
    this.hips.position.y = HIP + 0.02 - cr * 0.42 + Math.abs(Math.sin(this.phase)) * 0.03 * amp;
    this.hips.rotation.y = this.moveYaw;
    this.spine.rotation.y = -this.moveYaw;
    this.legs.forEach((l, i) => {
      const w = Math.sin(this.phase + i * Math.PI) * back;
      const lift = Math.max(0, Math.cos(this.phase + i * Math.PI)) * amp;
      const air = a.onGround ? 0 : 0.5;
      const stance = i ? -0.16 : 0.14;
      l.hip.rotation.x = w * 0.62 * amp + (1 - amp) * -stance + cr * (i ? 1.45 : 0.95) + air;
      l.hip.rotation.z = (i ? -1 : 1) * (0.05 + cr * 0.12);
      l.knee.rotation.x = -(0.1 + lift * 0.95 + cr * (i ? 1.75 : 1.9) + air * 1.3);
    });
    this.spine.rotation.x = -0.05 - cr * 0.25 - amp * 0.06;

    // ---- 上肢：武器挂点 + 双臂 IK ----
    const kick = Math.max(0, 1 - (time - a.lastShot) / 0.12);
    this.aim.rotation.x = clamp(a.pitch, -1, 1) * 0.92 - this.spine.rotation.x;
    this.head.rotation.x = clamp(a.pitch, -0.8, 0.8) * 0.75 - this.spine.rotation.x;
    const def = WEAPONS[id], m = weaponModel(id);
    const mount = def.slot === 'primary' ? MOUNT.rifle : def.slot === 'secondary' ? MOUNT.pistol : MOUNT.knife;
    this.gun.position.copy(mount);
    this.gun.rotation.set(0, 0, 0);
    if (def.slot === 'melee') this.gun.position.z -= kick * 0.3;
    else { this.gun.position.z += kick * 0.045; this.gun.rotation.x = kick * 0.05; }
    let reload = 0;
    if (a.reloading > 0) {
      const p = 1 - a.reloading / def.reloadTime;
      reload = Math.sin(p * Math.PI);
      this.gun.rotation.x += 0.35 * reload; this.gun.rotation.z = 0.35 * reload;
    }
    if (a.using) { this.gun.position.y -= 0.18; this.gun.rotation.x = -0.9; }
    this.gun.updateMatrix();
    solveArm(this.uR, this.fR, SH_R, tgt.copy(m.grip).applyMatrix4(this.gun.matrix), POLE_R, ARM1, ARM2);
    tgt.copy(m.fore).lerp(m.mag, clamp(reload * 1.6, 0, 1)).applyMatrix4(this.gun.matrix);
    if (a.using) tgt.set(-0.05 + Math.sin(time * 14) * 0.04, -0.42, -0.36);
    solveArm(this.uL, this.fL, SH_L, tgt, POLE_L, ARM1, ARM2);
  }

  /** 枪口世界坐标，用于第三人称枪焰与弹道起点 */
  muzzle(): THREE.Vector3 {
    this.root.updateWorldMatrix(true, true);
    return this.muzzleWorld.copy(weaponModel(this.weapon ?? 'minnow').muzzle).applyMatrix4(this.gun.matrixWorld);
  }
}

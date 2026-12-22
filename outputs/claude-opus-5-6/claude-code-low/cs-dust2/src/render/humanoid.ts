import * as THREE from 'three';
import { Actor, CROUCH_DROP, Team } from '../sim/actor';
import { WeaponId } from '../sim/weapons';
import { clamp } from '../sim/math';
import { Geo, meshOf } from './geo';
import { WeaponModel, buildWeapon } from './weaponModels';

interface Palette { cloth: number; cloth2: number; armor: number; trim: number; skin: number; boot: number }
/** 攻方「余烬商队」：橙红长巾+缠头；守方「铜绿卫」：青绿护甲+羽冠盔+目镜 */
const PAL: Record<Team, Palette> = {
  T: { cloth: 0xc4512b, cloth2: 0x7a2f22, armor: 0x5b3a2a, trim: 0xf0b04a, skin: 0xa9745a, boot: 0x33231c },
  CT: { cloth: 0x27545e, cloth2: 0x1a3640, armor: 0x2fa394, trim: 0xe9e4d2, skin: 0xb98468, boot: 0x1c2529 },
};
const UP = 0.29, FORE = 0.27, THIGH = 0.46, SHIN = 0.46;

/** 手部：手掌 + 四指 + 拇指，供第三人称与第一人称共用 */
export function handGeo(g: Geo, team: Team, x = 0, y = 0, z = 0) {
  const c = PAL[team];
  g.color(c.boot).at(x, y - 0.035, z).box(0.062, 0.08, 0.05, 0.25);
  g.color(c.skin);
  for (let i = 0; i < 4; i++) g.at(x - 0.024 + i * 0.016, y - 0.09, z - 0.014, 0.6).box(0.0135, 0.045, 0.02, 0.2);
  g.at(x + 0.036, y - 0.045, z - 0.018, 0.5, 0, 0.3).box(0.016, 0.05, 0.02, 0.2);
}
/** 前臂 + 袖口 + 手，原点在肘部，向 -Y 延伸 */
export function forearmGeo(team: Team) {
  const c = PAL[team], g = new Geo();
  g.color(c.cloth).at().loft([{ y: 0.02, w: 0.085, d: 0.09 }, { y: -0.1, w: 0.092, d: 0.09 }, { y: -FORE + 0.05, w: 0.064, d: 0.066 }].reverse(), 0.28);
  g.color(team === 'T' ? c.cloth2 : c.armor).at(0, -0.13, 0.012).box(0.09, 0.12, 0.088, 0.28);
  g.color(c.trim).at(0, -0.2, 0).box(0.078, 0.018, 0.08, 0.28);
  handGeo(g, team, 0, -FORE + 0.045, 0);
  return g;
}

function headGeo(team: Team) {
  const c = PAL[team], g = new Geo();
  g.color(c.skin).at(0, 0, 0).loft([{ y: -0.02, w: 0.1, d: 0.11, z: 0.01 }, { y: 0.06, w: 0.1, d: 0.1, z: 0.01 }], 0.28);                              // 颈
  g.loft([{ y: 0.04, w: 0.1, d: 0.13, z: -0.025 }, { y: 0.09, w: 0.15, d: 0.18, z: -0.012 }, { y: 0.17, w: 0.165, d: 0.2 }, { y: 0.24, w: 0.15, d: 0.18 }, { y: 0.27, w: 0.09, d: 0.11 }], 0.28);
  g.at(0, 0.135, -0.108).box(0.026, 0.045, 0.03, 0.2);                                                                                              // 鼻
  if (team === 'T') {
    g.color(0x1d1512).at(0.037, 0.166, -0.098).box(0.03, 0.012, 0.012); g.at(-0.037, 0.166, -0.098).box(0.03, 0.012, 0.012);
    g.color(c.cloth2).at().loft([{ y: 0.03, w: 0.15, d: 0.18, z: -0.02 }, { y: 0.115, w: 0.185, d: 0.225, z: -0.012 }], 0.28);                          // 面巾
    for (let i = 0; i < 3; i++) g.color(i % 2 ? c.trim : c.cloth).at(0, 0.205 + i * 0.034, 0.006, 0.08 - i * 0.07, 0, (i - 1) * 0.12).box(0.205 - i * 0.02, 0.042, 0.235 - i * 0.024, 0.29);
    g.color(c.cloth).at(0, 0.29, 0.01).box(0.12, 0.035, 0.14, 0.29);
    g.at(0.04, 0.1, 0.135, -0.18, 0, 0.1).box(0.09, 0.24, 0.022, 0.2);                                                                              // 垂尾
  } else {
    g.color(c.armor).at().loft([{ y: 0.165, w: 0.215, d: 0.25, z: 0.012 }, { y: 0.24, w: 0.205, d: 0.24, z: 0.012 }, { y: 0.295, w: 0.12, d: 0.15, z: 0.012 }], 0.29);
    g.at(0.1, 0.115, 0.03).box(0.022, 0.12, 0.13, 0.2); g.at(-0.1, 0.115, 0.03).box(0.022, 0.12, 0.13, 0.2);                                            // 护颊
    g.color(0x0d1c22).at(0, 0.163, -0.1).box(0.168, 0.05, 0.04, 0.3);
    g.color(0x8ff5df).at(0, 0.166, -0.121).box(0.13, 0.018, 0.006);                                                                                  // 目镜
    g.color(c.trim).at(0, 0.305, 0.02).box(0.026, 0.06, 0.21, 0.2);                                                                                  // 盔冠
    g.color(c.cloth2).at(0, 0.075, -0.075).box(0.115, 0.05, 0.06, 0.25);
  }
  return g;
}
function torsoGeo(team: Team) {
  const c = PAL[team], g = new Geo();
  // 原点在髋部；腰→胸→肩→颈根
  g.color(c.cloth).at().loft([{ y: 0, w: 0.31, d: 0.2 }, { y: 0.12, w: 0.285, d: 0.19 }, { y: 0.32, w: 0.38, d: 0.235 }, { y: 0.48, w: 0.4, d: 0.22 }, { y: 0.56, w: 0.24, d: 0.16 }, { y: 0.6, w: 0.13, d: 0.13 }], 0.24);
  g.color(c.boot).at(0, 0.03, 0).box(0.33, 0.05, 0.22, 0.24);
  g.color(c.trim).at(0, 0.03, -0.112).box(0.05, 0.04, 0.012);
  if (team === 'T') {
    g.color(c.armor).at(0, 0.3, 0).box(0.3, 0.26, 0.262, 0.2);
    for (let i = 0; i < 4; i++) g.color(i % 2 ? 0x6e4a33 : c.boot).at(-0.105 + i * 0.07, 0.24, -0.146).box(0.058, 0.12, 0.045, 0.15);                // 弹匣袋
    g.color(c.trim).at(0, 0.36, 0, 0, 0, 0.62).box(0.05, 0.52, 0.275, 0.1);                                                                          // 斜挎带
    g.color(c.cloth).at(0, 0.54, -0.01).box(0.27, 0.1, 0.25, 0.29); g.at(-0.1, 0.4, -0.13, 0.12, 0, 0.12).box(0.1, 0.25, 0.022, 0.2);                 // 围巾
    g.color(0x8a6a44).at(0, 0.33, 0.18).box(0.27, 0.28, 0.13, 0.2); g.color(c.cloth2).at(0, 0.5, 0.18, 0, 0, Math.PI / 2).box(0.09, 0.3, 0.09, 0.29); // 行囊+毯卷
  } else {
    g.color(c.armor).at().loft([{ y: 0.14, w: 0.32, d: 0.245 }, { y: 0.34, w: 0.39, d: 0.285 }, { y: 0.47, w: 0.33, d: 0.26 }], 0.22);
    g.color(c.cloth2).at(0, 0.3, -0.143).box(0.2, 0.1, 0.02, 0.15);
    g.color(c.trim).at(0, 0.41, -0.137).box(0.09, 0.05, 0.02, 0.25);
    for (const s of [-1, 1]) { g.color(c.armor).at(s * 0.215, 0.475, 0, 0, 0, -s * 0.35).box(0.13, 0.08, 0.19, 0.28); g.color(c.trim).at(s * 0.222, 0.438, 0, 0, 0, -s * 0.35).box(0.135, 0.014, 0.195, 0.28); }
    for (let i = 0; i < 3; i++) g.color(c.cloth2).at(-0.09 + i * 0.09, 0.13, -0.118).box(0.075, 0.1, 0.05, 0.15);
    g.color(c.cloth2).at(0, 0.34, 0.165).box(0.24, 0.24, 0.07, 0.2); g.color(DARKLINE).at(0.09, 0.56, 0.17).box(0.01, 0.24, 0.01);                    // 电台
  }
  return g;
}
const DARKLINE = 0x15191c;
function pelvisGeo(team: Team) {
  const c = PAL[team], g = new Geo();
  g.color(c.cloth2).at().loft([{ y: -0.12, w: 0.27, d: 0.19 }, { y: 0.04, w: 0.32, d: 0.21 }], 0.22);
  if (team === 'T') { g.color(c.cloth).at(0, -0.13, 0.1, 0.08, 0, 0).box(0.26, 0.28, 0.02, 0.1); g.at(0.05, -0.12, -0.1, -0.06, 0, 0).box(0.13, 0.24, 0.02, 0.1); }
  else { g.color(c.armor).at(0.175, -0.07, 0).box(0.03, 0.16, 0.13, 0.2); g.at(-0.175, -0.07, 0).box(0.03, 0.16, 0.13, 0.2); }
  return g;
}
function upperArmGeo(team: Team) {
  const c = PAL[team], g = new Geo();
  g.color(c.cloth).at().loft([{ y: -UP - 0.01, w: 0.092, d: 0.096 }, { y: -0.12, w: 0.112, d: 0.12 }, { y: 0.03, w: 0.125, d: 0.135 }, { y: 0.065, w: 0.08, d: 0.09 }], 0.28);
  g.color(team === 'T' ? c.trim : c.trim).at(0, -0.14, 0).box(0.122, 0.03, 0.128, 0.28);
  return g;
}
function thighGeo(team: Team) {
  const c = PAL[team], g = new Geo();
  g.color(c.cloth2).at().loft([{ y: -THIGH, w: 0.12, d: 0.13 }, { y: -0.2, w: 0.155, d: 0.17 }, { y: 0.04, w: 0.165, d: 0.19 }], 0.26);
  g.color(c.boot).at(0, -0.22, 0).box(0.166, 0.03, 0.18, 0.26);
  return g;
}
function shinGeo(team: Team) {
  const c = PAL[team], g = new Geo();
  g.color(c.cloth2).at().loft([{ y: -0.3, w: 0.105, d: 0.115 }, { y: -0.12, w: 0.13, d: 0.145, z: 0.012 }, { y: 0.02, w: 0.12, d: 0.125 }], 0.26);
  g.color(team === 'T' ? c.armor : c.armor).at(0, 0, -0.055).box(0.115, 0.13, 0.05, 0.25);                                                           // 护膝
  g.color(c.boot).at().loft([{ y: -SHIN + 0.03, w: 0.11, d: 0.13 }, { y: -0.27, w: 0.125, d: 0.14 }], 0.24);
  g.at().loft([{ y: -SHIN, w: 0.115, d: 0.28, z: -0.05 }, { y: -SHIN + 0.05, w: 0.11, d: 0.265, z: -0.05 }, { y: -SHIN + 0.09, w: 0.1, d: 0.15, z: -0.005 }], 0.22);
  return g;
}

const cache = new Map<string, THREE.BufferGeometry>();
function part(key: string, team: Team, make: (t: Team) => Geo) {
  const k = key + team;
  const m = meshOf(new Geo());
  let g = cache.get(k);
  if (!g) { g = make(team).build(); cache.set(k, g); }
  m.geometry = g;
  return m;
}

const DOWN = new THREE.Vector3(0, -1, 0);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _e = new THREE.Vector3();
/** 两骨 IK：肩 s → 手 h，返回肘位置并设置上臂/前臂朝向 */
export function solveArm(upper: THREE.Object3D, fore: THREE.Object3D, s: THREE.Vector3, h: THREE.Vector3, pole: THREE.Vector3, l1 = UP, l2 = FORE) {
  _a.subVectors(h, s);
  const d = clamp(_a.length(), 0.05, l1 + l2 - 0.005);
  _a.normalize();
  const cosA = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
  _b.copy(pole).addScaledVector(_a, -pole.dot(_a)).normalize();
  _e.copy(s).addScaledVector(_a, cosA * l1).addScaledVector(_b, Math.sqrt(1 - cosA * cosA) * l1);
  upper.position.copy(s);
  upper.quaternion.setFromUnitVectors(DOWN, _c.subVectors(_e, s).normalize());
  fore.position.copy(_e);
  fore.quaternion.setFromUnitVectors(DOWN, _c.subVectors(h, _e).normalize());
}

/** 类人骨架：骨盆 / 躯干 / 头 / 双臂(IK) / 双腿(FK)，持枪姿态随俯仰变化 */
export class Humanoid {
  readonly root = new THREE.Group();
  private hips = new THREE.Group();
  private torso = new THREE.Group();
  private head: THREE.Mesh;
  private arms: { up: THREE.Mesh; fore: THREE.Mesh }[] = [];
  private legs: { th: THREE.Group; sh: THREE.Group }[] = [];
  private gun = new THREE.Group();
  private models = new Map<WeaponId, WeaponModel>();
  private cur: WeaponModel | null = null;
  private phase = Math.random() * 6;
  private kick = 0;
  private lean = 0;
  private pack: THREE.Group;

  constructor(readonly team: Team, bomb: THREE.Group) {
    this.hips.add(part('pelvis', team, pelvisGeo), this.torso);
    this.torso.add(part('torso', team, torsoGeo));
    this.head = part('head', team, headGeo);
    this.head.position.set(0, 0.575, 0);
    this.torso.add(this.head, this.gun);
    for (let i = 0; i < 2; i++) {
      const up = part('up', team, upperArmGeo), fore = part('fore', team, forearmGeo);
      this.torso.add(up, fore); this.arms.push({ up, fore });
      const th = new THREE.Group(), sh = new THREE.Group();
      th.add(part('thigh', team, thighGeo)); sh.add(part('shin', team, shinGeo));
      sh.position.y = -THIGH; th.add(sh); th.position.set(i ? -0.095 : 0.095, -0.02, 0);
      this.hips.add(th); this.legs.push({ th, sh });
    }
    this.pack = bomb; bomb.position.set(0, 0.22, 0.27); bomb.rotation.x = Math.PI / 2; bomb.scale.setScalar(0.8);
    this.torso.add(bomb);
    this.root.add(this.hips);
  }
  fire(strength: number) { this.kick = Math.min(1, this.kick + strength); }
  /** 枪口世界坐标 */
  muzzle(out: THREE.Vector3) { return this.cur ? this.cur.root.localToWorld(out.copy(this.cur.muzzle)) : this.root.getWorldPosition(out); }

  update(a: Actor, x: number, y: number, z: number, now: number, dt: number) {
    const id = a.weapon.def.id;
    let m = this.models.get(id);
    if (!m) { m = buildWeapon(id); this.models.set(id, m); this.gun.add(m.root); }
    if (m !== this.cur) { for (const o of this.models.values()) o.root.visible = o === m; this.cur = m; }
    this.pack.visible = a.hasBomb;
    this.root.position.set(x, y, z);
    this.root.rotation.set(0, a.yaw, 0);
    this.kick *= Math.exp(-dt * 16);

    if (!a.alive) { this.deathPose(a, now); return; }

    const cr = a.crouch, sp = a.speed2D;
    const s = Math.sin(a.yaw), c = Math.cos(a.yaw);
    const fwd = (-a.vel.x * s - a.vel.z * c) / 5, side = (a.vel.x * c - a.vel.z * s) / 5;
    this.phase += dt * (sp > 0.2 ? 3.2 + sp * 1.55 : 0);
    const amp = clamp(sp / 5, 0, 1), sw = Math.sin(this.phase), hipY = 0.94 - cr * CROUCH_DROP;
    this.hips.position.set(0, hipY - Math.abs(Math.cos(this.phase)) * 0.035 * amp + Math.sin(now * 1.8 + a.id) * 0.004, 0);
    this.lean += (side * 0.07 - this.lean) * Math.min(1, dt * 8);
    this.hips.rotation.set(0, 0, -this.lean);
    for (let i = 0; i < 2; i++) {
      const g = i ? -sw : sw, lift = Math.max(0, Math.cos(this.phase + (i ? Math.PI : 0)));
      const { th, sh } = this.legs[i];
      // 下蹲：前腿抬膝、后腿跪；空中收腿
      const bend = cr * (i ? 1.25 : 1.05), air = a.onGround ? 0 : 0.55;
      th.rotation.set(bend * (i ? 0.45 : 1) + g * 0.62 * amp * (Math.abs(fwd) + 0.35 * Math.abs(side)) * (fwd < -0.1 ? -1 : 1) * (1 - cr * 0.5) + air * (i ? 0.6 : 1), 0, g * 0.3 * side * amp + (i ? -0.05 : 0.05));
      sh.rotation.x = -(bend * (i ? 1.55 : 1.45) + lift * 0.95 * amp + 0.06 + air * 1.2);
    }
    this.torso.rotation.set(a.pitch * 0.3 - 0.06 * amp * Math.sign(fwd) - cr * 0.12, sw * 0.05 * amp, this.lean * 0.5);
    this.head.rotation.x = a.pitch * 0.55 + cr * 0.12;
    this.poseWeapon(a, now, m, sw * amp);
  }

  private poseWeapon(a: Actor, now: number, m: WeaponModel, bob: number) {
    const long = a.weapon.def.slot === 'primary', knife = a.weapon.def.slot === 'melee', g = this.gun;
    let dip = 0;
    if (a.reloading) dip = Math.sin(clamp((now - a.reloadStart) / (a.reloadEnd - a.reloadStart), 0, 1) * Math.PI);
    const slash = knife ? Math.max(0, 1 - (now - a.lastShot) / 0.3) : 0;
    if (long) g.position.set(0.105, 0.36 + bob * 0.01, -0.27 + this.kick * 0.05);
    else if (knife) g.position.set(0.16 - slash * 0.25, 0.28 + slash * 0.12, -0.34 - slash * 0.12);
    else g.position.set(0.03, 0.44 + bob * 0.01, -0.44 + this.kick * 0.04);
    g.rotation.set(a.pitch * 0.68 + this.kick * 0.09 - dip * 0.35, slash * 0.9, dip * 0.45);
    if (a.action) { g.position.set(0.1, 0.12, -0.3); g.rotation.set(-0.9, 0, 0.4); }
    g.updateMatrix();
    const mag = m.mag;
    const handOnMag = dip > 0.1 && mag;
    if (mag) mag.position.y = (mag.userData.y as number) - (dip > 0.3 && dip < 0.97 ? dip * 0.12 : 0);
    const r = new THREE.Vector3().copy(m.right).applyMatrix4(g.matrix);
    const l = new THREE.Vector3().copy(handOnMag ? mag.position : m.left).applyMatrix4(g.matrix);
    if (a.action) { r.set(0.1, 0.02 + Math.sin(now * 9) * 0.02, -0.42); l.set(-0.08, 0.02 + Math.cos(now * 8) * 0.02, -0.42); }
    else if (!m.twoHand) l.set(-0.2, 0.24, -0.26);
    // 腕部在手掌后方，手掌压到握点
    r.z += 0.05; r.y -= 0.01; l.z += 0.045; l.y -= 0.03; l.x -= 0.02;
    solveArm(this.arms[0].up, this.arms[0].fore, _s0, r, _p0);
    solveArm(this.arms[1].up, this.arms[1].fore, _s1, l, _p1);
  }

  private deathPose(a: Actor, now: number) {
    const t = clamp((now - a.diedAt) / 0.65, 0, 1), k = 1 - (1 - t) ** 3;
    // 按受击方向倒地
    const s = Math.sin(a.yaw), c = Math.cos(a.yaw);
    const back = a.deathDir.x * s + a.deathDir.z * c >= 0 ? 1 : -1;
    this.hips.position.set(0, 0.94 + (0.16 - 0.94) * k * k, 0);
    this.hips.rotation.set(back * 1.5 * k, 0, 0.12 * k * (a.id % 2 ? 1 : -1));
    this.torso.rotation.set(back * 0.08 * k, 0.2 * k, 0); this.head.rotation.x = 0.25 * k;
    this.legs.forEach(({ th, sh }, i) => { th.rotation.set((i ? 0.35 : 0.1) * k, 0, (i ? -0.18 : 0.14) * k); sh.rotation.x = -(i ? 0.7 : 0.25) * k; });
    this.gun.position.set(0.3 * k + 0.1, 0.36 - 0.2 * k, -0.27); this.gun.rotation.set(0, 0.6 * k, 0.9 * k);
    const r = new THREE.Vector3(0.28 + 0.16 * k, 0.4 + 0.12 * k, -0.25 + 0.2 * k), l = new THREE.Vector3(-0.28 - 0.2 * k, 0.3 - 0.05 * k, -0.25 + 0.2 * k);
    solveArm(this.arms[0].up, this.arms[0].fore, _s0, r, _p0); solveArm(this.arms[1].up, this.arms[1].fore, _s1, l, _p1);
  }
}
const _s0 = new THREE.Vector3(0.225, 0.465, 0), _s1 = new THREE.Vector3(-0.225, 0.465, 0);
const _p0 = new THREE.Vector3(0.75, -0.8, 0.25), _p1 = new THREE.Vector3(-0.6, -0.95, 0.1);

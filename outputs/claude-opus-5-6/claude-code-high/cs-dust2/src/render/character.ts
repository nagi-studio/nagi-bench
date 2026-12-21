import * as THREE from 'three';
import { clamp, damp, lerp, lerpAngle } from '../core/math';
import type { Actor, Team } from '../sim/types';
import { WEAPONS, type WeaponId } from '../sim/weapons';
import { aimLimb, Geo, solveJoint } from './geo';
import { makeWeapon, type WeaponModel } from './weaponMeshes';

/**
 * 类人角色：独立的头、躯干、骨盆、双上臂 / 前臂（含手）、双大腿 / 小腿（含靴），
 * 手脚位置由双骨 IK 求解，因此下蹲、行走、持枪俯仰都会自然带动关节。
 *
 * 两个原创阵营：
 *  T  「潮匪」：珊瑚橙救生背心 + 兜帽 + 护目镜，暖色、布料感
 *  CT 「港卫」：白色头盔 + 青色面罩 + 藏蓝护甲板，冷色、硬壳感
 */
const L_THIGH = 0.43;
const L_SHIN = 0.42;
const L_UP = 0.29;
const L_FORE = 0.29;

interface Palette {
  cloth: number; cloth2: number; vest: number; accent: number; skin: number; boot: number; glove: number; dark: number;
}
const SKIN = [0xe0ac86, 0xc68a62, 0x8d5a3c, 0xf0c6a4, 0xa8734e];
const palette = (team: Team, v: number): Palette =>
  team === 'T'
    ? {
        cloth: [0x6b4a3a, 0x7a5a3e, 0x5c4a44, 0x80604a, 0x64503c][v % 5], cloth2: [0x4a3f3a, 0x54463a, 0x3f3b3c, 0x5a4a3c, 0x4b4238][v % 5],
        vest: [0xf0693f, 0xe8783a, 0xe85f42, 0xf0803f, 0xe56a35][v % 5], accent: 0xf6d9a8, skin: SKIN[v % 5], boot: 0x3a2c25, glove: 0x4b3a30, dark: 0x2a2422,
      }
    : {
        cloth: [0x2f5068, 0x2a4a63, 0x35566c, 0x2c4d5e, 0x315a70][v % 5], cloth2: [0x223a4c, 0x1f3547, 0x263f50, 0x213a47, 0x244252][v % 5],
        vest: 0xe8eef0, accent: 0x2ec4c6, skin: SKIN[(v + 2) % 5], boot: 0x1b2730, glove: 0x1c2a33, dark: 0x16222b,
      };

type BoneName = 'pelvis' | 'torso' | 'head' | 'upL' | 'upR' | 'foreL' | 'foreR' | 'thighL' | 'thighR' | 'shinL' | 'shinR';
const geoCache = new Map<string, Record<BoneName, THREE.BufferGeometry>>();

function buildBones(team: Team, v: number): Record<BoneName, THREE.BufferGeometry> {
  const key = `${team}${v}`;
  const hit = geoCache.get(key);
  if (hit) return hit;
  const c = palette(team, v);
  const T = team === 'T';
  const make = (f: (g: Geo) => void) => {
    const g = new Geo();
    f(g);
    return g.build();
  };

  const pelvis = make((g) => {
    g.box(0.31, 0.17, 0.2, c.cloth2, { y: 0.0, bevel: 0.05 });
    g.box(0.33, 0.05, 0.22, c.dark, { y: 0.07, bevel: 0.012 });
    g.box(0.06, 0.04, 0.02, c.accent, { y: 0.07, z: -0.112, bevel: 0.006 });
    if (T) {
      g.box(0.09, 0.12, 0.07, c.accent, { x: 0.18, y: 0.02, z: 0.03, bevel: 0.02 });
      g.box(0.07, 0.1, 0.06, c.dark, { x: -0.18, y: 0.02, z: -0.02, bevel: 0.015 });
    } else {
      for (const x of [-0.17, 0.17]) g.box(0.06, 0.11, 0.09, c.dark, { x, y: 0.0, bevel: 0.012 });
      g.box(0.08, 0.09, 0.06, c.cloth, { x: -0.06, y: 0.04, z: 0.12, bevel: 0.012 });
    }
  });

  // 躯干以髋上缘为原点，向上 0.6m 到颈根
  const torso = make((g) => {
    g.box(0.29, 0.22, 0.19, c.cloth, { y: 0.14, bevel: 0.05 });
    g.box(0.36, 0.31, 0.22, c.cloth, { y: 0.37, bevel: 0.07, taper: [1.06, 0.95] });
    g.box(0.19, 0.08, 0.15, c.cloth, { y: 0.545, bevel: 0.035, taper: 0.75 });
    if (T) {
      // 分段浮力背心
      for (let i = 0; i < 4; i++)
        for (const s of [-1, 1]) g.box(0.145, 0.088, 0.075, i === 1 ? 0xf6e3c4 : c.vest, { x: s * 0.085, y: 0.17 + i * 0.093, z: -0.115, bevel: 0.026 });
      for (let i = 0; i < 4; i++) g.box(0.31, 0.088, 0.07, i === 1 ? 0xf6e3c4 : c.vest, { y: 0.17 + i * 0.093, z: 0.115, bevel: 0.026 });
      for (const s of [-1, 1]) g.box(0.075, 0.05, 0.25, c.vest, { x: s * 0.13, y: 0.545, bevel: 0.02 });
      g.box(0.02, 0.36, 0.02, c.dark, { y: 0.31, z: -0.153, bevel: 0.004 });
      // 兜帽堆在后颈
      g.box(0.25, 0.12, 0.13, c.cloth2, { y: 0.575, z: 0.08, bevel: 0.05 });
      // 斜挎绳
      g.box(0.03, 0.5, 0.012, c.accent, { y: 0.33, z: -0.163, rz: 0.72, bevel: 0.004 });
    } else {
      // 硬质护甲板 + 弹匣袋 + 背负电台
      g.box(0.3, 0.27, 0.06, c.vest, { y: 0.39, z: -0.13, bevel: 0.022, taper: [0.88, 1] });
      g.box(0.31, 0.3, 0.05, c.vest, { y: 0.38, z: 0.125, bevel: 0.02 });
      g.box(0.3, 0.035, 0.066, c.accent, { y: 0.43, z: -0.131, bevel: 0.006 });
      for (const x of [-0.09, 0, 0.09]) g.box(0.075, 0.11, 0.05, c.dark, { x, y: 0.18, z: -0.125, bevel: 0.012 });
      for (const s of [-1, 1]) {
        g.box(0.03, 0.2, 0.2, c.dark, { x: s * 0.185, y: 0.3, bevel: 0.01 });
        g.box(0.08, 0.05, 0.24, c.vest, { x: s * 0.13, y: 0.545, bevel: 0.018 });
      }
      g.box(0.17, 0.25, 0.09, c.cloth2, { y: 0.37, z: 0.19, bevel: 0.02 });
      g.cyl(0.006, 0.004, 0.3, 6, c.dark, { x: 0.07, y: 0.62, z: 0.2 });
    }
  });

  // 头以颈根为原点
  const head = make((g) => {
    g.cyl(0.055, 0.052, 0.09, 10, c.skin, { y: 0.02 });
    g.box(0.165, 0.2, 0.19, c.skin, { y: 0.135, bevel: 0.055, taper: [1.04, 1.04] });
    if (T) {
      // 毛线帽 + 护目镜 + 面巾
      g.ball(0.105, 0.1, 0.12, c.cloth2, { y: 0.195, z: 0.008 }, 14);
      g.box(0.2, 0.045, 0.225, c.vest, { y: 0.19, z: 0.004, bevel: 0.018 });
      for (const s of [-1, 1]) {
        g.cyl(0.036, 0.036, 0.03, 12, c.dark, { x: s * 0.042, y: 0.142, z: -0.1, rx: -Math.PI / 2 });
        g.cyl(0.027, 0.027, 0.034, 12, 0xf5b942, { x: s * 0.042, y: 0.142, z: -0.102, rx: -Math.PI / 2 });
      }
      g.box(0.196, 0.02, 0.2, c.dark, { y: 0.142, z: 0.004, bevel: 0.006 });
      g.box(0.176, 0.095, 0.2, c.accent, { y: 0.066, z: -0.006, bevel: 0.03, taper: [1.05, 1.05] });
      g.box(0.1, 0.09, 0.02, c.accent, { y: 0.025, z: -0.098, bevel: 0.008, taper: [1.5, 1] });
    } else {
      // 全盔 + 发光面罩 + 耳机
      g.ball(0.122, 0.125, 0.138, c.vest, { y: 0.175, z: 0.012 }, 16);
      g.box(0.236, 0.035, 0.27, c.vest, { y: 0.17, z: 0.008, bevel: 0.015 });
      g.box(0.19, 0.075, 0.05, c.accent, { y: 0.13, z: -0.104, bevel: 0.018 });
      g.box(0.2, 0.016, 0.06, c.dark, { y: 0.173, z: -0.106, bevel: 0.004 });
      g.box(0.13, 0.06, 0.06, c.dark, { y: 0.062, z: -0.082, bevel: 0.02 });
      for (const s of [-1, 1]) g.cyl(0.044, 0.044, 0.035, 12, c.dark, { x: s * 0.112, y: 0.13, z: 0.012, rz: Math.PI / 2 });
      g.box(0.03, 0.02, 0.18, c.accent, { y: 0.297, z: 0.02, bevel: 0.006 });
    }
  });

  // 四肢沿 -z 延伸，+y 为外侧
  const up = (s: number) =>
    make((g) => {
      g.box(0.115, 0.12, L_UP * 0.98, c.cloth, { z: -L_UP / 2 + 0.01, bevel: 0.035 });
      if (T) {
        g.box(0.125, 0.13, 0.05, c.cloth2, { z: -L_UP + 0.06, bevel: 0.02 });
        g.box(0.128, 0.133, 0.03, c.vest, { z: -0.11, bevel: 0.012 });
      } else {
        g.box(0.13, 0.15, 0.13, c.vest, { x: s * 0.008, z: -0.045, bevel: 0.035 });
        g.box(0.134, 0.154, 0.018, c.accent, { x: s * 0.008, z: -0.1, bevel: 0.006 });
      }
    });
  const fore = (s: number) =>
    make((g) => {
      g.box(0.1, 0.1, L_FORE * 0.72, T ? c.cloth : c.cloth2, { z: -L_FORE * 0.36 + 0.015, bevel: 0.03 });
      if (T) g.box(0.098, 0.098, 0.06, c.accent, { z: -L_FORE * 0.62, bevel: 0.02 });
      else g.box(0.112, 0.06, 0.15, c.vest, { y: 0.032, z: -L_FORE * 0.36, bevel: 0.018 });
      // 手：掌 + 四指 + 拇指
      g.box(0.075, 0.09, 0.085, c.glove, { z: -L_FORE + 0.02, bevel: 0.022 });
      for (let i = 0; i < 4; i++) g.box(0.058, 0.02, 0.05, c.glove, { x: -s * 0.02, y: 0.032 - i * 0.022, z: -L_FORE - 0.035, bevel: 0.007 });
      g.box(0.025, 0.025, 0.055, c.glove, { x: -s * 0.03, y: 0.05, z: -L_FORE + 0.01, ry: s * 0.4, bevel: 0.008 });
    });
  const thigh = make((g) => {
    g.box(0.155, 0.16, L_THIGH * 0.99, c.cloth2, { z: -L_THIGH / 2, bevel: 0.045, taper: 1 });
    if (T) g.box(0.05, 0.12, 0.13, c.cloth, { x: 0.07, z: -0.22, bevel: 0.015 });
    else g.box(0.168, 0.05, 0.16, c.dark, { y: 0.0, z: -0.2, bevel: 0.012 });
  });
  const shin = make((g) => {
    g.box(0.125, 0.13, L_SHIN * 0.92, c.cloth2, { z: -L_SHIN / 2 + 0.02, bevel: 0.035 });
    // 护膝
    g.box(0.13, 0.06, 0.13, T ? c.cloth : c.vest, { y: 0.055, z: 0.0, bevel: 0.022 });
    if (!T) g.box(0.11, 0.035, 0.17, c.vest, { y: 0.06, z: -0.2, bevel: 0.012 });
    // 靴（+y 是前方）
    g.box(0.13, 0.15, 0.16, c.boot, { y: 0.005, z: -L_SHIN + 0.05, bevel: 0.03 });
    g.box(0.125, 0.28, 0.085, c.boot, { y: 0.06, z: -L_SHIN - 0.035, bevel: 0.03 });
    g.box(0.132, 0.29, 0.025, c.dark, { y: 0.06, z: -L_SHIN - 0.078, bevel: 0.008 });
  });

  const out: Record<BoneName, THREE.BufferGeometry> = {
    pelvis, torso, head, upL: up(-1), upR: up(1), foreL: fore(-1), foreR: fore(1), thighL: thigh, thighR: thigh, shinL: shin, shinR: shin,
  };
  geoCache.set(key, out);
  return out;
}

const bodyMat = () => (sharedMat ??= new THREE.MeshLambertMaterial({ vertexColors: true }));
let sharedMat: THREE.MeshLambertMaterial | null = null;

const v = () => new THREE.Vector3();
const hip = v(), foot = v(), knee = v(), pole = v(), sh = v(), grip = v(), elbow = v(), tmp = v(), hand = v();
const m4 = new THREE.Matrix4();
const qt = new THREE.Quaternion();
const eul = new THREE.Euler();

export class CharacterView {
  readonly root = new THREE.Group();
  private body = new THREE.Group();
  private bones!: Record<BoneName, THREE.Mesh>;
  private weapon: WeaponModel | null = null;
  private weaponId: WeaponId | null = null;
  private weaponPivot = new THREE.Group();
  private pack: THREE.Group;
  private team: Team | null = null;
  private phase = 0;
  private speed = 0;
  private dirX = 0;
  private dirZ = -1;
  private recoil = 0;
  private lastShots = 0;
  private reloadTilt = 0;
  private flinch = 0;
  private visualYaw = 0;
  readonly muzzle = v();

  constructor(private readonly id: number) {
    this.root.add(this.body);
    this.body.add(this.weaponPivot);
    this.pack = makeWeapon('c4').group;
    this.pack.scale.setScalar(0.95);
    this.pack.visible = false;
    void this.id;
  }

  private setTeam(team: Team, variant: number) {
    this.team = team;
    if (this.bones) Object.values(this.bones).forEach((m) => m.removeFromParent());
    const g = buildBones(team, variant);
    this.bones = {} as Record<BoneName, THREE.Mesh>;
    (Object.keys(g) as BoneName[]).forEach((k) => {
      const m = new THREE.Mesh(g[k], bodyMat());
      m.castShadow = m.receiveShadow = true;
      this.bones[k] = m;
      this.body.add(m);
    });
    // C4 挂在背上
    this.pack.position.set(0, 0.24, team === 'T' ? 0.15 : 0.24);
    this.pack.rotation.set(Math.PI / 2, 0, 0);
    this.bones.torso.add(this.pack);
  }

  private setWeapon(id: WeaponId) {
    if (id === this.weaponId) return;
    this.weaponId = id;
    if (this.weapon) this.weapon.group.removeFromParent();
    this.weapon = makeWeapon(id);
    this.weapon.group.traverse((o) => (o.castShadow = true));
    this.weaponPivot.add(this.weapon.group);
  }

  hit() {
    this.flinch = 1;
  }

  update(a: Actor, alpha: number, time: number, dt: number) {
    if (this.team !== a.team) this.setTeam(a.team, a.variant);
    const w = a.inv[a.slot]!;
    this.setWeapon(w.id);
    const def = WEAPONS[w.id];
    this.pack.visible = a.hasBomb;

    this.root.position.set(lerp(a.prev.x, a.pos.x, alpha), lerp(a.prev.y, a.pos.y, alpha), lerp(a.prev.z, a.pos.z, alpha));
    const yaw = lerpAngle(a.prevYaw, a.yaw, alpha);
    const pitch = lerp(a.prevPitch, a.pitch, alpha);
    this.visualYaw = yaw;
    this.root.rotation.set(0, yaw, 0);

    if (!a.alive) return this.poseDead(a, time);
    this.body.position.set(0, 0, 0);
    this.body.rotation.set(0, 0, 0);
    const B = this.bones;

    // ---- 步态
    const sp = Math.hypot(a.vel.x, a.vel.z);
    this.speed = damp(this.speed, sp, 12, dt);
    if (sp > 0.3) {
      const c = Math.cos(yaw);
      const s = Math.sin(yaw);
      const lx = (a.vel.x * c - a.vel.z * s) / sp;
      const lz = (a.vel.x * s + a.vel.z * c) / sp;
      this.dirX = damp(this.dirX, lx, 14, dt);
      this.dirZ = damp(this.dirZ, lz, 14, dt);
    }
    const run = clamp(this.speed / 5, 0, 1.15);
    this.phase += this.speed * dt * (2.35 + (1 - run) * 0.9);
    const cr = a.crouch;
    const air = a.grounded ? 0 : 1;
    const bob = Math.abs(Math.cos(this.phase)) * 0.035 * run;
    const hipY = lerp(0.9, 0.52, cr) - 0.03 * run + bob;
    B.pelvis.position.set(0, hipY, 0);
    B.pelvis.rotation.set(0, Math.sin(this.phase) * 0.1 * run * -this.dirZ - 0.15, Math.sin(this.phase) * 0.04 * run);

    for (const s of [-1, 1]) {
      const ph = this.phase + (s > 0 ? Math.PI : 0);
      const stride = 0.34 * run;
      hip.set(s * 0.095, hipY - 0.03, 0);
      const swing = Math.sin(ph) * stride;
      const lift = Math.max(0, Math.cos(ph)) * 0.17 * run;
      foot.set(
        s * (0.115 + cr * 0.05) + this.dirX * swing,
        0.095 + lift + air * 0.16,
        this.dirZ * swing + (s > 0 ? 0.1 : -0.1) * (1 - run) * (1 + cr) + air * 0.1,
      );
      pole.set(s * 0.18, 0.1, -1);
      solveJoint(hip, foot, L_THIGH, L_SHIN - 0.02, pole, knee);
      tmp.set(0, 0.25, -1);
      aimLimb(s < 0 ? B.thighL : B.thighR, hip, knee, tmp);
      aimLimb(s < 0 ? B.shinL : B.shinR, knee, foot, tmp);
    }

    // ---- 躯干
    this.flinch = damp(this.flinch, 0, 9, dt);
    const lean = 0.06 + run * 0.1 * -this.dirZ + cr * 0.22 - this.flinch * 0.22;
    const twist = def.slot === 'primary' ? -0.5 : -0.12;
    const ty = hipY + 0.07;
    B.torso.position.set(0, ty, 0);
    eul.set(-lean + pitch * 0.32, twist, 0, 'YXZ');
    B.torso.rotation.copy(eul);
    m4.makeRotationFromEuler(eul).setPosition(0, ty, 0);
    B.head.position.set(0, 0.565, 0).applyMatrix4(m4);
    B.head.rotation.set(pitch * 0.75, 0, -0.05, 'YXZ');

    // ---- 武器
    if (a.shots !== this.lastShots) {
      if (a.shots > this.lastShots) this.recoil = 1;
      this.lastShots = a.shots;
    }
    this.recoil = damp(this.recoil, 0, 14, dt);
    this.reloadTilt = damp(this.reloadTilt, a.reloadEnd > 0 ? 1 : 0, 9, dt);
    const shoulderY = ty + 0.47 * Math.cos(lean);
    const P = this.weaponPivot;
    P.position.set(0.07, shoulderY - 0.02, -0.06 - lean * 0.35);
    P.rotation.set(pitch - this.reloadTilt * 0.55 + this.recoil * 0.05, 0, this.reloadTilt * 0.5, 'YXZ');
    const g = this.weapon!.group;
    if (def.slot === 'primary') g.position.set(0.03, -0.085, -0.3 + this.recoil * 0.05);
    else if (def.slot === 'secondary') g.position.set(-0.05, -0.05, -0.46 + this.recoil * 0.04);
    else g.position.set(0.1, -0.22 + this.recoil * 0.12, -0.3 - this.recoil * 0.25);
    P.updateMatrix();

    // ---- 双臂 IK
    // 右手在握把
    sh.set(0.205, 0.475, 0).applyMatrix4(m4);
    grip.set(0, -0.045, 0.03).add(g.position).applyMatrix4(P.matrix);
    hand.copy(grip);
    pole.set(0.75, -0.75, 0.25);
    solveJoint(sh, hand, L_UP, L_FORE, pole, elbow);
    tmp.set(1, 0.35, 0);
    aimLimb(B.upR, sh, elbow, tmp);
    aimLimb(B.foreR, elbow, hand, tmp);
    // 左手在护木 / 握把；换弹时移到弹匣
    sh.set(-0.205, 0.475, 0).applyMatrix4(m4);
    if (def.slot === 'melee') grip.set(-0.2, -0.28, -0.26);
    else {
      grip.copy(this.weapon!.left);
      if (this.reloadTilt > 0.02) {
        tmp.set(-0.02, -0.14 - Math.abs(Math.sin(time * 5)) * 0.1, -0.1);
        grip.lerp(tmp, this.reloadTilt);
      }
      grip.add(g.position);
    }
    hand.copy(grip).applyMatrix4(P.matrix);
    pole.set(-0.7, -0.8, 0.1);
    solveJoint(sh, hand, L_UP, L_FORE, pole, elbow);
    tmp.set(-1, 0.35, 0);
    aimLimb(B.upL, sh, elbow, tmp);
    aimLimb(B.foreL, elbow, hand, tmp);

    this.muzzle.copy(this.weapon!.muzzle).add(g.position).applyMatrix4(P.matrix);
    this.root.updateMatrixWorld(true);
    this.body.localToWorld(this.muzzle);
  }

  /** 中枪倒地：以脚为轴向受击反方向倒下，四肢松弛，武器脱手落在身旁 */
  private poseDead(a: Actor, time: number) {
    const t = clamp((time - a.diedAt) / 0.75, 0, 1);
    const k = t * t * (3 - 2 * t);
    const fall = t < 1 ? k + Math.sin(t * Math.PI) * 0.05 : 1;
    const B = this.bones;
    const dir = a.deathDir;
    // 面向攻击者时向后倒，否则朝前倒
    const back = Math.cos(dir) >= 0 ? 1 : -1;
    const side = Math.sin(dir) * 0.35;
    this.body.position.set(0, 0.13 * k, 0);
    this.body.rotation.set((back * fall * Math.PI) / 2.02, 0, side * fall, 'YXZ');
    const hipY = lerp(lerp(0.88, 0.5, a.crouch), 0.86, k);
    B.pelvis.position.set(0, hipY, 0);
    B.pelvis.rotation.set(0, 0, 0);
    B.torso.position.set(0, hipY + 0.07, 0);
    B.torso.rotation.set(-0.08 * back * k, 0.18 * k, 0.1 * k);
    B.torso.updateMatrix();
    B.head.position.set(0, 0.565, 0).applyMatrix4(B.torso.matrix);
    B.head.rotation.set(0.15 * k * back, 0.55 * k, 0.2 * k);
    for (const s of [-1, 1]) {
      hip.set(s * 0.095, hipY - 0.03, 0);
      foot.set(s * (0.12 + 0.13 * k), 0.09 + (s > 0 ? 0.2 * k : 0), s > 0 ? -0.05 * k : 0);
      pole.set(s * 0.6, 0, -1);
      solveJoint(hip, foot, L_THIGH, L_SHIN - 0.02, pole, knee);
      tmp.set(0, 0.25, -1);
      aimLimb(s < 0 ? B.thighL : B.thighR, hip, knee, tmp);
      aimLimb(s < 0 ? B.shinL : B.shinR, knee, foot, tmp);
      sh.set(s * 0.205, 0.475, 0).applyMatrix4(B.torso.matrix);
      hand.set(s * lerp(0.2, s > 0 ? 0.66 : 0.52, k), hipY + lerp(0.35, s > 0 ? 0.72 : 0.12, k), lerp(-0.35, -0.02 * back, k));
      pole.set(s, -0.4, 0.3);
      solveJoint(sh, hand, L_UP, L_FORE, pole, elbow);
      tmp.set(s, 0.2, 0.2);
      aimLimb(s < 0 ? B.upL : B.upR, sh, elbow, tmp);
      aimLimb(s < 0 ? B.foreL : B.foreR, elbow, hand, tmp);
    }
    // 武器落地（抵消 body 的倾倒，保持贴地）
    qt.copy(this.body.quaternion).invert();
    this.weaponPivot.position.set(0.62 * k + 0.1, lerp(1.2, 0.05, Math.min(1, t * 1.5) ** 2), -0.35 - 0.2 * k);
    this.weaponPivot.position.sub(this.body.position).applyQuaternion(qt);
    eul.set(0, 0.9 * k, (Math.PI / 2) * k);
    this.weaponPivot.quaternion.setFromEuler(eul).premultiply(qt);
    this.weapon!.group.position.set(0, 0, 0);
  }

  get yaw() {
    return this.visualYaw;
  }
}

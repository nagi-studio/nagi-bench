import * as THREE from 'three';
import { clamp, damp, lerp, smooth, wrapAngle } from '../core/math';
import type { Actor, Team } from '../sim/types';
import { WEAPONS, type WeaponId } from '../sim/weapons';
import { aimLimb, Geo } from './geo';
import { makeWeapon, type WeaponModel } from './weaponMeshes';

const REST: Record<WeaponId, [number, number, number]> = {
  ak47: [0.16, -0.21, -0.5],
  m4a4: [0.15, -0.21, -0.48],
  awp: [0.155, -0.215, -0.47],
  glock: [0.1, -0.135, -0.42],
  usp: [0.1, -0.135, -0.4],
  deagle: [0.1, -0.14, -0.4],
  knife: [0.17, -0.17, -0.4],
};

function armGeo(team: Team, side: number): THREE.BufferGeometry {
  const T = team === 'T';
  const cloth = T ? 0x6b4a3a : 0x2f5068;
  const cuff = T ? 0xf6d9a8 : 0xe8eef0;
  const acc = T ? 0xf0693f : 0x2ec4c6;
  const glove = T ? 0x4b3a30 : 0x1c2a33;
  const g = new Geo();
  // 沿 -z，手掌中心在 z=-0.42
  g.box(0.092, 0.092, 0.34, cloth, { z: -0.16, bevel: 0.03 });
  g.box(0.086, 0.086, 0.045, cuff, { z: -0.33, bevel: 0.018 });
  g.box(0.09, 0.09, 0.014, acc, { z: -0.302, bevel: 0.006 });
  if (!T) g.box(0.075, 0.03, 0.17, 0xe8eef0, { y: 0.045, z: -0.2, bevel: 0.01 });
  g.box(0.07, 0.078, 0.09, glove, { z: -0.4, bevel: 0.02 });
  g.box(0.05, 0.022, 0.05, acc, { y: 0.036, z: -0.4, bevel: 0.008 });
  for (let i = 0; i < 4; i++) {
    g.box(0.028, 0.0185, 0.05, glove, { x: -side * 0.012, y: 0.029 - i * 0.02, z: -0.458, bevel: 0.007 });
    g.box(0.04, 0.0185, 0.026, glove, { x: -side * 0.03, y: 0.029 - i * 0.02, z: -0.478, bevel: 0.007 });
  }
  g.box(0.024, 0.024, 0.06, glove, { x: -side * 0.034, y: 0.04, z: -0.43, ry: side * 0.35, bevel: 0.009 });
  return g.build();
}

const a3 = new THREE.Vector3();
const b3 = new THREE.Vector3();
const up = new THREE.Vector3();
const PALM = 0.42;

/** 第一人称手持模型：独立场景 + 独立相机，最后清深度叠画，永不穿墙。 */
export class ViewModel {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(56, 1, 0.01, 6);
  private rig = new THREE.Group();
  private models = new Map<WeaponId, WeaponModel>();
  private cur: WeaponModel | null = null;
  private curId: WeaponId | null = null;
  private armR: THREE.Mesh;
  private armL: THREE.Mesh;
  private geoR: Record<Team, THREE.BufferGeometry>;
  private geoL: Record<Team, THREE.BufferGeometry>;
  private kick = 0;
  private kickRot = 0;
  private slide = 0;
  private bobT = 0;
  private bobA = 0;
  private swayX = 0;
  private swayY = 0;
  private lastYaw = 0;
  private lastPitch = 0;
  private landing = 0;
  private swing = -1;
  private swingDir = 1;
  private viewed = -1;
  private flash: THREE.Sprite;
  private flashT = 0;
  readonly key: THREE.DirectionalLight;
  readonly fill: THREE.HemisphereLight;

  constructor(flashTex: THREE.Texture) {
    this.key = new THREE.DirectionalLight(0xffe3c0, 2.4);
    this.key.position.set(-0.6, 1.2, 0.8);
    this.fill = new THREE.HemisphereLight(0xbfdde6, 0x8a7d74, 1.5);
    this.scene.add(this.key, this.fill, this.rig);
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.geoR = { T: armGeo('T', 1), CT: armGeo('CT', 1) };
    this.geoL = { T: armGeo('T', -1), CT: armGeo('CT', -1) };
    this.armR = new THREE.Mesh(this.geoR.T, mat);
    this.armL = new THREE.Mesh(this.geoL.T, mat);
    this.rig.add(this.armR, this.armL);
    this.flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex, blending: THREE.AdditiveBlending, depthTest: false, transparent: true }));
    this.flash.visible = false;
    this.rig.add(this.flash);
  }

  shoot(id: WeaponId) {
    const k = WEAPONS[id].recoil.kick;
    this.kick = Math.min(0.16, this.kick + k);
    this.kickRot = Math.min(0.32, this.kickRot + k * 1.5);
    this.slide = 1;
    if (id !== 'usp') {
      this.flashT = 0.045;
      this.flash.material.rotation = Math.random() * 6.28;
    }
  }
  stab() {
    this.swing = 0;
    this.swingDir = -this.swingDir;
  }
  land(v: number) {
    this.landing = Math.min(1, v / 7);
  }

  /** 枪口在世界中的近似位置（给曳光弹起点用） */
  muzzleWorld(cam: THREE.Camera, out: THREE.Vector3): THREE.Vector3 {
    if (!this.cur) return out.setFromMatrixPosition(cam.matrixWorld);
    out.copy(this.cur.muzzle);
    this.cur.group.updateWorldMatrix(true, false);
    return out.applyMatrix4(this.cur.group.matrixWorld).applyMatrix4(cam.matrixWorld);
  }

  update(a: Actor, time: number, dt: number, yaw: number, pitch: number) {
    const w = a.inv[a.slot]!;
    const def = WEAPONS[w.id];
    if (this.curId !== w.id) {
      this.cur?.group.removeFromParent();
      let m = this.models.get(w.id);
      if (!m) this.models.set(w.id, (m = makeWeapon(w.id)));
      this.cur = m;
      this.curId = w.id;
      this.rig.add(m.group);
      this.kick = this.kickRot = 0;
      this.swing = -1;
    }
    if (this.viewed !== a.id) {
      this.viewed = a.id;
      this.lastYaw = yaw;
      this.lastPitch = pitch;
    }
    this.armR.geometry = this.geoR[a.team];
    this.armL.geometry = this.geoL[a.team];
    const m = this.cur!;

    // 惯性摆动
    const dy = wrapAngle(yaw - this.lastYaw);
    const dp = pitch - this.lastPitch;
    this.lastYaw = yaw;
    this.lastPitch = pitch;
    this.swayX = damp(this.swayX, clamp(dy * 0.5, -0.05, 0.05), 9, dt);
    this.swayY = damp(this.swayY, clamp(-dp * 0.5, -0.04, 0.04), 9, dt);
    // 走路晃动
    const sp = a.grounded ? Math.hypot(a.vel.x, a.vel.z) : 0;
    this.bobA = damp(this.bobA, clamp(sp / 5, 0, 1), 8, dt);
    this.bobT += dt * (4 + sp * 1.35);
    const bx = Math.sin(this.bobT) * 0.011 * this.bobA;
    const by = -Math.abs(Math.cos(this.bobT)) * 0.012 * this.bobA + Math.sin(time * 1.4) * 0.0015;
    this.landing = damp(this.landing, 0, 8, dt);
    this.kick = damp(this.kick, 0, 13, dt);
    this.kickRot = damp(this.kickRot, 0, 11, dt);
    this.slide = damp(this.slide, 0, 24, dt);

    // 掏枪
    const drawLeft = clamp((a.drawEnd - time) / def.draw, 0, 1);
    const draw = smooth(drawLeft);

    // 换弹时间轴：倾斜 → 拔匣 → 插匣 → 上膛
    let tilt = 0;
    let magDrop = 0;
    let leftToMag = 0;
    let rack = 0;
    if (a.reloadEnd > 0 && def.reload) {
      const p = clamp(1 - (a.reloadEnd - time) / def.reload, 0, 1);
      tilt = smooth(p / 0.15) * (1 - smooth((p - 0.85) / 0.15));
      leftToMag = smooth((p - 0.08) / 0.12) * (1 - smooth((p - 0.66) / 0.1));
      magDrop = smooth((p - 0.2) / 0.16) * (1 - smooth((p - 0.45) / 0.18));
      rack = p > 0.76 && p < 0.9 ? Math.sin(((p - 0.76) / 0.14) * Math.PI) : 0;
    }

    const rest = REST[w.id];
    const g = m.group;
    g.position.set(
      rest[0] + bx + this.swayX * 0.6 - tilt * 0.03,
      rest[1] + by + this.swayY * 0.5 - this.landing * 0.05 - draw * 0.24 + tilt * 0.035 - a.crouch * 0.006,
      rest[2] + this.kick * 0.75,
    );
    g.rotation.set(
      this.kickRot * 0.45 - draw * 0.9 + tilt * 0.3 - this.swayY * 0.8,
      0.035 + this.swayX * 1.1 + tilt * 0.32,
      -this.swayX * 0.8 - tilt * 0.5 + bx * 1.2,
      'YXZ',
    );
    // 挥刀
    if (this.swing >= 0) {
      this.swing += dt * 3.4;
      if (this.swing >= 1) this.swing = -1;
      else {
        const s = Math.sin(smooth(this.swing) * Math.PI);
        const t = smooth(this.swing * 1.6);
        g.position.x += lerp(0.1, -0.22, t) * s * 1.2;
        g.position.z -= s * 0.16;
        g.position.y += s * 0.05;
        g.rotation.y += s * 0.9;
        g.rotation.z += s * 0.7 * this.swingDir;
      }
    }
    if (def.slot === 'melee') {
      g.rotation.y += 0.35;
      g.rotation.x += 0.35;
    }
    if (m.mag) {
      m.mag.position.set(0, -magDrop * 0.26, magDrop * 0.06);
      m.mag.visible = magDrop < 0.97;
    }
    if (m.slide) {
      const empty = w.ammo === 0 && def.mag > 0 && a.reloadEnd === 0 ? 0.9 : 0;
      m.slide.position.z = Math.max(this.slide, empty, rack) * 0.04;
    }
    g.updateMatrix();

    // 双手
    a3.set(0, -0.045, 0.025).applyMatrix4(g.matrix);
    this.placeArm(this.armR, a3, b3.set(0.3 + bx, -0.44, -0.06));
    this.armL.visible = def.slot !== 'melee';
    a3.copy(m.left);
    if (leftToMag > 0) a3.lerp(b3.set(-0.01, -0.12 - magDrop * 0.26, def.slot === 'primary' ? -0.13 : 0.01), leftToMag);
    if (rack > 0 && def.slot === 'primary') a3.lerp(b3.set(0.02, 0.07, -0.02), rack);
    a3.applyMatrix4(g.matrix);
    this.placeArm(this.armL, a3, b3.set(def.slot === 'primary' ? -0.17 : -0.24, -0.5, def.slot === 'primary' ? -0.22 : 0.0));

    // 枪口焰
    this.flashT -= dt;
    this.flash.visible = this.flashT > 0;
    if (this.flash.visible) {
      this.flash.position.copy(m.muzzle).applyMatrix4(g.matrix);
      this.flash.scale.setScalar(def.slot === 'primary' ? 0.34 : 0.22);
    }
  }

  private placeArm(arm: THREE.Mesh, hand: THREE.Vector3, elbow: THREE.Vector3) {
    // 手固定在握点，前臂沿肘→手方向；手掌中心距模型原点 PALM
    up.set(0, 1, 0.2);
    aimLimb(arm, elbow, hand, up);
    b3.subVectors(hand, elbow).normalize();
    arm.position.copy(hand).addScaledVector(b3, -PALM);
  }
}

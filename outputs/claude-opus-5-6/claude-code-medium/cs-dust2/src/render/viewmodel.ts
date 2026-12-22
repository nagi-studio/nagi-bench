import * as THREE from 'three';
import { clamp } from '../sim/math';
import type { Actor, Team } from '../sim/types';
import { WEAPONS, type WeaponId } from '../sim/weapons';
import { ARM1, ARM2, teamParts } from './character';
import { solveArm, vertexMat } from './geo';
import { bombGeometry, weaponModel } from './weaponModels';

const SR = new THREE.Vector3(0.3, -0.44, -0.04);
/** 左肩：长枪托点更远，肩位随之前移 */
const SL_RIFLE = new THREE.Vector3(-0.12, -0.46, -0.34), SL_PISTOL = new THREE.Vector3(-0.2, -0.42, -0.1);
const PR = new THREE.Vector3(0.8, -1, 0.2), PL = new THREE.Vector3(-0.9, -0.8, 0.1);
const tgt = new THREE.Vector3();

/** 第一人称手持模型：独立场景叠加渲染，不会穿进墙体 */
export class ViewModel {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(58, 1, 0.01, 10);
  private rig = new THREE.Group();
  private gun = new THREE.Mesh(new THREE.BufferGeometry(), vertexMat);
  private bomb = new THREE.Mesh(bombGeometry(), vertexMat);
  private uR = new THREE.Mesh(new THREE.BufferGeometry(), vertexMat);
  private fR = this.uR.clone();
  private uL = this.uR.clone();
  private fL = this.uR.clone();
  private flash: THREE.Sprite;
  private team: Team | null = null;
  private weapon: WeaponId | null = null;
  private actorId = -1;
  private bob = 0;
  private swayX = 0;
  private swayY = 0;
  private lastYaw = 0;
  private lastPitch = 0;
  private kick = 0;
  private lastShot = -99;

  constructor(flashTex: THREE.Texture) {
    this.scene.add(new THREE.HemisphereLight(0xdfeef2, 0x8a7a68, 2.1));
    const sun = new THREE.DirectionalLight(0xffe2ba, 2.4);
    sun.position.set(-1, 2, 1.4);
    this.scene.add(sun, this.rig);
    this.rig.add(this.gun, this.uR, this.fR, this.uL, this.fL, this.bomb);
    this.bomb.scale.setScalar(0.75);
    this.flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    this.rig.add(this.flash);
  }

  update(a: Actor, time: number, dt: number, visible: boolean) {
    this.rig.visible = visible;
    const st = a.weapons[a.slot]!, def = WEAPONS[st.id], m = weaponModel(st.id);
    if (a.team !== this.team) {
      this.team = a.team;
      const p = teamParts(a.team);
      this.uR.geometry = this.uL.geometry = p.upperArm;
      this.fR.geometry = this.fL.geometry = p.foreArm;
    }
    if (st.id !== this.weapon) { this.weapon = st.id; this.gun.geometry = m.geo; }
    if (a.id !== this.actorId) { this.actorId = a.id; this.lastShot = a.lastShot; this.lastYaw = a.yaw; this.lastPitch = a.pitch; }

    // 摆动：视角惯性 + 步伐
    const dy = clamp(a.yaw - this.lastYaw, -0.2, 0.2), dp = clamp(a.pitch - this.lastPitch, -0.2, 0.2);
    this.lastYaw = a.yaw; this.lastPitch = a.pitch;
    const k = 1 - Math.exp(-dt * 12);
    this.swayX += (clamp(dy * 0.9, -0.05, 0.05) - this.swayX) * k;
    this.swayY += (clamp(-dp * 0.9, -0.05, 0.05) - this.swayY) * k;
    const speed = Math.hypot(a.vel.x, a.vel.z);
    const mv = a.onGround ? clamp(speed / 5.5, 0, 1) : 0;
    this.bob += dt * (3 + speed * 1.6);

    if (a.lastShot !== this.lastShot) { this.lastShot = a.lastShot; this.kick = 1; }
    this.kick *= Math.exp(-dt * (def.sound === 'sniper' ? 6 : 15));

    const pistol = def.slot === 'secondary', knife = def.slot === 'melee';
    const SL = def.slot === 'primary' && !a.using ? SL_RIFLE : SL_PISTOL;
    let x = knife ? 0.2 : pistol ? 0.13 : 0.16, y = knife ? -0.18 : pistol ? -0.165 : -0.2, z = knife ? -0.44 : pistol ? -0.54 : -0.46;
    x += this.swayX + Math.cos(this.bob) * 0.007 * mv;
    y += this.swayY - Math.abs(Math.sin(this.bob)) * 0.011 * mv + Math.sin(time * 1.6) * 0.0016;
    let rx = 0, ry = 0.02, rz = 0;
    const heavy = clamp(def.recoil.pitch * 22, 0.25, 1.1);
    let foreMix = 0;
    if (knife) {
      const t = clamp((time - a.lastShot) / 0.32, 0, 1), s = Math.sin(t * Math.PI);
      x -= s * 0.22; z -= s * 0.12; ry += s * 0.9; rx = 0.3; rz = -0.5 - s * 0.6;
    } else { z += this.kick * 0.075 * heavy; rx += this.kick * 0.11 * heavy; y += this.kick * 0.008; }
    if (a.drawing > 0) { const d = a.drawing / def.drawTime; y -= d * d * 0.32; rx -= d * 0.7; }
    if (a.reloading > 0) {
      const p = 1 - a.reloading / def.reloadTime;
      const e = Math.min(1, Math.min(p, 1 - p) * 6);
      rx += e * 0.32; rz += e * 0.42; y -= e * 0.035;
      // 左手：取下旧匣 → 离屏 → 插入新匣 → 复位
      foreMix = e;
      tgt.copy(m.mag);
      if (p > 0.2 && p < 0.62) tgt.y -= Math.sin(((p - 0.2) / 0.42) * Math.PI) * 0.28;
    } else tgt.copy(m.fore);
    if (foreMix > 0 && foreMix < 1) tgt.lerpVectors(m.fore, tgt, foreMix);
    if (def.sound === 'sniper' && a.cooldown > 0.2 && a.cooldown < 1.15) { const s = Math.sin(((1.15 - a.cooldown) / 0.95) * Math.PI); rz += s * 0.2; rx += s * 0.06; }

    this.bomb.visible = a.using === 'plant';
    this.gun.visible = !a.using;
    this.gun.position.set(x, y, z);
    this.gun.rotation.set(rx, ry, rz);
    this.gun.updateMatrix();
    if (a.using) {
      this.bomb.position.set(0.02, -0.24, -0.46);
      this.bomb.rotation.set(0.5, 0.1, 0);
      const tap = Math.sin(time * 13) * 0.025;
      solveArm(this.uR, this.fR, SR, tgt.set(0.06, -0.15 + tap, -0.44), PR, ARM1, ARM2);
      solveArm(this.uL, this.fL, SL, tgt.set(-0.13, -0.2 - tap * 0.4, -0.44), PL, ARM1, ARM2);
    } else {
      tgt.applyMatrix4(this.gun.matrix);
      solveArm(this.uL, this.fL, SL, tgt, PL, ARM1, ARM2);
      solveArm(this.uR, this.fR, SR, tgt.copy(m.grip).applyMatrix4(this.gun.matrix), PR, ARM1, ARM2);
    }
    this.uL.visible = this.fL.visible = !knife || !!a.using;

    const flashing = !knife && time - a.lastShot < 0.035 && def.sound !== 'pistolQuiet';
    this.flash.visible = flashing;
    if (flashing) {
      this.flash.position.copy(m.muzzle).applyMatrix4(this.gun.matrix);
      this.flash.scale.setScalar(0.16 + heavy * 0.16 + Math.random() * 0.05);
      this.flash.material.rotation = Math.random() * 6;
    }
  }
}

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CAMERA } from '../config';
import type { Character } from '../entities/Character';
import { clamp, damp, lerp, smoothstep } from '../math';
import type { Team, WeaponId } from '../types';
import { buildC4Model, buildWeaponModel } from './weaponModels';
import type { WeaponModel } from './weaponModels';

/**
 * First-person view model: the weapon, the two hands and the forearms, drawn in their own
 * scene with their own camera after the world has been rendered (so the gun never pokes
 * through a wall). Everything is animated procedurally from the character's state:
 * drawing a weapon, recoil kick, reloading, walking bob, look sway, knife swings and
 * planting.
 *
 * The hands are rigid parts of the weapon (they grip it, so they move with it); the
 * forearms are stretched every frame from an off-screen elbow to the wrist.
 */

interface Pose {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
}

/** How a hand holds what it is attached to. */
type HandKind = 'grip' | 'cradle' | 'wrap' | 'side';

interface Held {
  group: THREE.Group;
  muzzle: THREE.Vector3;
  /** Resting transform relative to the camera. */
  pose: Pose;
  /** Where the forearms meet the hands, in the weapon's space (null = hand not shown). */
  wristR: THREE.Vector3;
  wristL: THREE.Vector3 | null;
  /** Elbows in rig space (off screen). */
  elbowR: THREE.Vector3;
  elbowL: THREE.Vector3;
  /** Metres the weapon jumps back per shot. */
  kick: number;
  /** Radians the muzzle climbs per shot. */
  kickRot: number;
}

type HeldId = WeaponId | 'c4';

const UP = new THREE.Vector3(0, 1, 0);
const _dir = new THREE.Vector3();
const _hand = new THREE.Vector3();
const _quat = new THREE.Quaternion();

const SLEEVE: Record<Team, number> = { ct: 0x2f4a7d, t: 0x8f3323 };
const CUFF: Record<Team, number> = { ct: 0x1b1d21, t: 0xa4452f };
const SKIN: Record<Team, number> = { ct: 0xd9a57c, t: 0xc48a5c };
/** CT wears gloves; T has rolled-up sleeves and bare hands. */
const GLOVE: Record<Team, number> = { ct: 0x1b1d21, t: 0xc48a5c };
const BARE_FOREARM: Record<Team, boolean> = { ct: false, t: true };

/** Where the forearm meets the hand, relative to the point the hand holds. */
const WRIST: Record<HandKind, [number, number, number]> = {
  grip: [0.03, -0.03, 0.07],
  cradle: [-0.02, -0.045, 0.05],
  wrap: [-0.045, -0.03, 0.05],
  side: [0.035, -0.02, 0.04],
};

/**
 * A hand as three boxes (palm, curled fingers, thumb) around the point it holds, in the
 * weapon's space: +X right, +Y up, -Z towards the muzzle.
 */
function handGeometry(kind: HandKind, side: 1 | -1): THREE.BufferGeometry {
  const box = (w: number, h: number, d: number, x: number, y: number, z: number): THREE.BufferGeometry =>
    new THREE.BoxGeometry(w, h, d).translate(x * side, y, z);
  let parts: THREE.BufferGeometry[];
  if (kind === 'grip') {
    // Right hand around a pistol grip.
    parts = [box(0.05, 0.095, 0.08, 0.022, 0, 0.012), box(0.062, 0.075, 0.04, -0.002, -0.005, -0.05), box(0.022, 0.032, 0.07, -0.03, 0.045, -0.02)];
  } else if (kind === 'cradle') {
    // Left hand under a rifle's fore-end.
    parts = [box(0.085, 0.05, 0.105, 0, -0.028, 0), box(0.03, 0.075, 0.1, 0.043, 0.012, 0), box(0.026, 0.062, 0.034, -0.04, 0.012, 0.012)];
  } else if (kind === 'wrap') {
    // Left hand around the right hand on a pistol.
    parts = [box(0.04, 0.09, 0.075, -0.035, 0, 0.01), box(0.07, 0.07, 0.035, 0.005, -0.01, -0.045), box(0.024, 0.03, 0.065, -0.02, 0.05, -0.03)];
  } else {
    // One hand on each side of the bomb.
    parts = [box(0.045, 0.075, 0.11, 0.015, 0, 0), box(0.07, 0.03, 0.1, -0.02, -0.045, 0), box(0.03, 0.025, 0.06, -0.015, 0.045, 0)];
  }
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  return merged;
}

function makeHeld(id: HeldId, handMat: THREE.Material): Held {
  let model: WeaponModel;
  let pose: Pose;
  const grip = new THREE.Vector3(0, -0.05, 0.03);
  const off = new THREE.Vector3();
  const elbowR = new THREE.Vector3(0.33, -0.52, -0.04);
  let elbowL = new THREE.Vector3(-0.24, -0.5, -0.3);
  let right: HandKind = 'grip';
  let left: HandKind | null = 'cradle';
  let kick = 0.035;
  let kickRot = 0.035;

  if (id === 'c4') {
    const c4 = buildC4Model();
    model = { group: c4.group, muzzle: new THREE.Vector3(0, 0.08, 0), support: new THREE.Vector3(-0.16, 0.03, 0) };
    pose = { x: 0, y: -0.21, z: -0.42, rx: 1.05, ry: 0, rz: 0 };
    grip.set(0.16, 0.03, 0);
    elbowR.set(0.36, -0.5, -0.1);
    elbowL = new THREE.Vector3(-0.36, -0.5, -0.1);
    right = 'side';
    left = 'side';
    kick = 0;
    kickRot = 0;
  } else {
    model = buildWeaponModel(id);
    off.copy(model.support);
    switch (id) {
      case 'ak47':
      case 'm4a4':
        pose = { x: 0.13, y: -0.16, z: -0.5, rx: 0, ry: 0.03, rz: 0 };
        kick = 0.04;
        kickRot = 0.04;
        break;
      case 'awp':
        pose = { x: 0.125, y: -0.165, z: -0.46, rx: 0, ry: 0.03, rz: 0 };
        kick = 0.09;
        kickRot = 0.1;
        break;
      case 'knife':
        pose = { x: 0.15, y: -0.16, z: -0.42, rx: 0.4, ry: 0.65, rz: -0.25 };
        left = null;
        kick = 0;
        kickRot = 0;
        break;
      default:
        // Pistols.
        pose = { x: 0.09, y: -0.12, z: -0.35, rx: 0, ry: 0.03, rz: 0 };
        elbowL = new THREE.Vector3(-0.2, -0.5, -0.26);
        left = 'wrap';
        kick = id === 'deagle' ? 0.06 : 0.028;
        kickRot = id === 'deagle' ? 0.16 : 0.07;
        break;
    }
  }

  const group = new THREE.Group();
  group.add(model.group);
  const addHand = (kind: HandKind, side: 1 | -1, at: THREE.Vector3): THREE.Vector3 => {
    const mesh = new THREE.Mesh(handGeometry(kind, side), handMat);
    mesh.position.copy(at);
    group.add(mesh);
    const w = WRIST[kind];
    return new THREE.Vector3(at.x + w[0] * side, at.y + w[1], at.z + w[2]);
  };
  const wristR = addHand(right, 1, grip);
  const wristL = left ? addHand(left, -1, off) : null;
  group.visible = false;
  return { group, muzzle: model.muzzle, pose, wristR, wristL, elbowR, elbowL, kick, kickRot };
}

export class ViewModel {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(CAMERA.viewmodelFov, 16 / 9, 0.01, 8);

  private readonly rig = new THREE.Group();
  private readonly item = new THREE.Group();
  private readonly held = new Map<HeldId, Held>();
  private readonly sleeve: THREE.Mesh[] = [];
  private readonly cuff: THREE.Mesh[] = [];
  private readonly forearm: THREE.Mesh[] = [];
  private readonly sleeveMat = new THREE.MeshLambertMaterial({ color: SLEEVE.ct });
  private readonly cuffMat = new THREE.MeshLambertMaterial({ color: CUFF.ct });
  private readonly forearmMat = new THREE.MeshLambertMaterial({ color: SLEEVE.ct });
  private readonly gloveMat = new THREE.MeshLambertMaterial({ color: GLOVE.ct });
  private readonly flash: THREE.Mesh;
  private readonly flashLight = new THREE.PointLight(0xffc98a, 0, 3, 2);
  private readonly sun = new THREE.DirectionalLight(0xfff0d6, 2.4);
  /** Camera-fixed light so the side of the weapon that faces the player is never black. */
  private readonly fill = new THREE.DirectionalLight(0xe8f0ff, 0.9);
  private readonly hemi = new THREE.HemisphereLight(0xd6e6ff, 0xb89a6a, 1.25);

  private shown: Held | null = null;
  private kick = 0;
  private kickRot = 0;
  private kickRoll = 0;
  private moveBlend = 0;
  private swayX = 0;
  private swayY = 0;
  private air = 0;
  private swing = -1;
  private swingStab = false;
  private flashT = 1;
  private sunLevel = 1;

  constructor() {
    this.scene.add(this.rig);
    this.rig.add(this.item);
    this.rig.visible = false;

    // Forearms: a tapered sleeve from the elbow to just past the middle, a cuff, and the
    // bare forearm (T) or the rest of the sleeve (CT) down to the wrist.
    const sleeveGeo = new THREE.CylinderGeometry(0.041, 0.05, 1, 8);
    const cuffGeo = new THREE.CylinderGeometry(0.045, 0.045, 1, 8);
    const forearmGeo = new THREE.CylinderGeometry(0.03, 0.037, 1, 8);
    for (let i = 0; i < 2; i++) {
      const sleeve = new THREE.Mesh(sleeveGeo, this.sleeveMat);
      const cuff = new THREE.Mesh(cuffGeo, this.cuffMat);
      const forearm = new THREE.Mesh(forearmGeo, this.forearmMat);
      for (const m of [sleeve, cuff, forearm]) {
        m.frustumCulled = false;
        this.rig.add(m);
      }
      this.sleeve.push(sleeve);
      this.cuff.push(cuff);
      this.forearm.push(forearm);
    }

    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffd9a0,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
      toneMapped: false,
    });
    this.flash = new THREE.Mesh(new THREE.OctahedronGeometry(0.05, 0), flashMat);
    this.flash.scale.set(1, 1, 2.8);
    this.flash.visible = false;
    this.item.add(this.flash);
    this.item.add(this.flashLight);

    this.fill.position.set(-0.5, 0.6, 0.65).multiplyScalar(4);
    this.scene.add(this.sun, this.sun.target, this.fill, this.fill.target, this.hemi);
  }

  get visible(): boolean {
    return this.rig.visible;
  }

  setAspect(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  setTeam(team: Team): void {
    this.sleeveMat.color.setHex(SLEEVE[team]);
    this.cuffMat.color.setHex(CUFF[team]);
    this.forearmMat.color.setHex(BARE_FOREARM[team] ? SKIN[team] : SLEEVE[team]);
    this.gloveMat.color.setHex(GLOVE[team]);
  }

  private get(id: HeldId): Held {
    let h = this.held.get(id);
    if (!h) {
      h = makeHeld(id, this.gloveMat);
      this.item.add(h.group);
      this.held.set(id, h);
    }
    return h;
  }

  /** Recoil impulse for the weapon currently on screen. */
  onShot(weapon: WeaponId): void {
    const h = this.held.get(weapon);
    if (!h) return;
    this.kick = Math.min(0.12, this.kick + h.kick);
    this.kickRot = Math.min(0.3, this.kickRot + h.kickRot);
    this.kickRoll = (Math.random() - 0.5) * h.kickRot * 0.6;
    this.flashT = 0;
  }

  onKnife(stab: boolean): void {
    this.swing = 0;
    this.swingStab = stab;
  }

  reset(): void {
    this.kick = this.kickRot = this.kickRoll = 0;
    this.swing = -1;
    this.flashT = 1;
  }

  /**
   * @param c        character whose eyes we are looking through, null to hide everything
   * @param yawRate  camera turn rate this frame (rad/s, + = left)
   * @param pitchRate camera pitch rate this frame (rad/s, + = up)
   * @param sunView  direction towards the sun expressed in camera space
   * @param indoor   0 in the open, 1 under a roof
   */
  update(c: Character | null, dt: number, time: number, yawRate: number, pitchRate: number, sunView: THREE.Vector3, indoor: number): void {
    const visible = c !== null && c.alive && c.scopeLevel === 0;
    this.rig.visible = visible;
    if (!c) return;

    // ── Which item is on screen, and how far it has been drawn ──
    const slot = c.pendingSlot ?? c.activeSlot;
    const w = c.weaponIn(slot);
    const id: HeldId = w ? w.def.id : 'c4';
    const h = this.get(id);
    if (h !== this.shown) {
      if (this.shown) this.shown.group.visible = false;
      h.group.visible = true;
      this.shown = h;
    }
    let draw = 1;
    if (c.pendingSlot) draw = clamp(1 - c.switchTimer / (w ? w.def.drawTime : 0.6), 0, 1);
    const raised = 1 - Math.pow(1 - draw, 3);

    // ── Decay the impulses ──
    this.kick = damp(this.kick, 0, 15, dt);
    this.kickRot = damp(this.kickRot, 0, 13, dt);
    this.kickRoll = damp(this.kickRoll, 0, 12, dt);

    // ── Reload: tilt the weapon inwards, dip it, bring it back ──
    let reload = 0;
    if (c.reloadTimer > 0 && c.reloadDuration > 0) {
      const p = 1 - c.reloadTimer / c.reloadDuration;
      reload = smoothstep(p / 0.16) * (1 - smoothstep((p - 0.74) / 0.2));
      // Two small "magazine out / magazine in" jolts.
      this.kickRot += Math.sin(p * Math.PI * 6) * 0.012 * (p > 0.2 && p < 0.7 ? 1 : 0);
    }

    // ── Walking bob, look sway, falling lag ──
    const speed = Math.hypot(c.vel.x, c.vel.z);
    this.moveBlend = damp(this.moveBlend, c.onGround ? clamp(speed / 5.5, 0, 1) : 0, 10, dt);
    this.swayX = damp(this.swayX, clamp(yawRate * 0.018, -0.045, 0.045), 9, dt);
    this.swayY = damp(this.swayY, clamp(pitchRate * 0.018, -0.035, 0.035), 9, dt);
    this.air = damp(this.air, c.onGround ? 0 : clamp(c.vel.y / 6, -1, 1), 8, dt);
    const bobX = Math.cos(c.walkPhase) * 0.0075 * this.moveBlend;
    const bobY = -Math.abs(Math.sin(c.walkPhase)) * 0.0095 * this.moveBlend;
    const idle = Math.sin(time * 1.7) * 0.0016;

    this.rig.position.set(bobX + this.swayX * 0.7, bobY + idle - this.air * 0.022 - c.crouchAmount * 0.012, 0);
    this.rig.rotation.set(-this.swayY * 0.9, this.swayX * 1.3, this.swayX * 0.9);

    // ── Item pose ──
    const p = h.pose;
    let x = p.x;
    let y = p.y - (1 - raised) * 0.3 - reload * 0.045;
    let z = p.z + this.kick;
    let rx = p.rx + this.kickRot - (1 - raised) * 0.95 + reload * 0.32;
    let ry = p.ry + reload * 0.3;
    let rz = p.rz + this.kickRoll - reload * 0.55;

    if (this.swing >= 0) {
      this.swing += dt / (this.swingStab ? 0.36 : 0.27);
      if (this.swing >= 1) this.swing = -1;
      else {
        const s = this.swing;
        const arc = Math.sin(Math.PI * s);
        if (this.swingStab) {
          z -= 0.2 * arc;
          y += 0.03 * arc;
          rx -= 0.35 * arc;
        } else {
          ry += lerp(0.9, -1.3, smoothstep(s)) * arc;
          rz -= 0.7 * arc;
          x -= 0.14 * arc;
          z -= 0.07 * arc;
        }
      }
    }
    if (c.plantProgress > 0) {
      y -= 0.035 + Math.sin(time * 15) * 0.008;
      rx += 0.12;
    }

    this.item.position.set(x, y, z);
    this.item.rotation.set(rx, ry, rz);
    this.item.updateMatrix();

    // ── Forearms: from an off-screen elbow to the wrist on the weapon ──
    for (let i = 0; i < 2; i++) {
      const right = i === 1;
      const wrist = right ? h.wristR : h.wristL;
      const show = wrist !== null;
      this.sleeve[i].visible = this.cuff[i].visible = this.forearm[i].visible = show;
      if (!wrist) continue;
      _hand.copy(wrist).applyMatrix4(this.item.matrix);
      const elbow = right ? h.elbowR : h.elbowL;
      _dir.subVectors(_hand, elbow);
      const len = _dir.length();
      _dir.divideScalar(len);
      _quat.setFromUnitVectors(UP, _dir);
      this.sleeve[i].position.copy(elbow).addScaledVector(_dir, len * 0.31);
      this.sleeve[i].quaternion.copy(_quat);
      this.sleeve[i].scale.set(1, len * 0.62, 1);
      this.cuff[i].position.copy(elbow).addScaledVector(_dir, len * 0.62);
      this.cuff[i].quaternion.copy(_quat);
      this.cuff[i].scale.set(1, 0.035, 1);
      this.forearm[i].position.copy(elbow).addScaledVector(_dir, len * 0.81);
      this.forearm[i].quaternion.copy(_quat);
      this.forearm[i].scale.set(1, len * 0.38, 1);
    }

    // ── Muzzle flash ──
    this.flashT += dt;
    const firing = w !== null && w.def.kind !== 'knife' && c.pendingSlot === null && this.flashT < 0.05;
    this.flash.visible = firing;
    if (firing) {
      this.flash.position.copy(h.muzzle);
      this.flash.rotation.z = time * 113;
      this.flashLight.position.copy(h.muzzle);
    }
    this.flashLight.intensity = firing ? 2.2 : 0;

    // ── Lighting follows the world: the sun turns with the camera and dims indoors ──
    this.sunLevel = damp(this.sunLevel, 1 - indoor * 0.8, 6, dt);
    this.sun.position.copy(sunView).multiplyScalar(4);
    this.sun.target.position.set(0, 0, 0);
    this.sun.intensity = 2.4 * this.sunLevel;
    this.fill.intensity = 0.9 * (1 - indoor * 0.35);
    this.hemi.intensity = lerp(1.25, 0.8, indoor);
  }

  /**
   * World-space point that lines up on screen with the view model's muzzle. Used to
   * start tracers from the gun instead of from the eye.
   */
  muzzleWorld(main: THREE.PerspectiveCamera, out: THREE.Vector3): THREE.Vector3 {
    const h = this.shown;
    if (!h) return out.setFromMatrixPosition(main.matrixWorld);
    out.copy(h.muzzle).applyMatrix4(this.item.matrix).applyMatrix4(this.rig.matrix);
    const depth = Math.max(0.15, -out.z);
    const ndcX = out.x / (depth * Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.aspect);
    const ndcY = out.y / (depth * Math.tan((this.camera.fov * Math.PI) / 360));
    const t = Math.tan((main.fov * Math.PI) / 360);
    return out.set(ndcX * t * main.aspect * depth, ndcY * t * depth, -depth).applyMatrix4(main.matrixWorld);
  }
}

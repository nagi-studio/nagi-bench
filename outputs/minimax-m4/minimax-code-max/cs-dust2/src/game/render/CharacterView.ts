import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Character } from '../entities/Character';
import { clamp, lerp, lerpAngle } from '../math';
import type { Team, WeaponId } from '../types';
import { buildC4Model, buildWeaponModel } from './weaponModels';
import type { WeaponModel } from './weaponModels';

const UP = new THREE.Vector3(0, 1, 0);
const _d = new THREE.Vector3();
const _p = new THREE.Vector3();

interface Palette {
  skin: number;
  shirt: number;
  pants: number;
  vest: number;
  boots: number;
  gloves: number;
  helmet: number | null;
  visor: number;
  scarf: number | null;
}

/** CT: navy uniform, dark vest, helmet with a bright visor. T: red shirt, khaki trousers, head scarf. */
const LOOKS: Record<Team, Palette> = {
  ct: { skin: 0xd9a57c, shirt: 0x3b5c99, pants: 0x2b3d63, vest: 0x1b2433, boots: 0x0e0f11, gloves: 0x15171a, helmet: 0x243247, visor: 0x8fe0ff, scarf: null },
  t: { skin: 0xc48a5c, shirt: 0xa63a26, pants: 0x8a7748, vest: 0x3f2d1d, boots: 0x231911, gloves: 0x2a2018, helmet: null, visor: 0, scarf: 0xc22a1c },
};

const UPPER_ARM = 0.31;
const FOREARM = 0.29;
const THIGH = 0.43;
const SHIN = 0.42;
const ANKLE = 0.09;
const HIP_Y = 0.93;

/**
 * All body parts share one material: the colour is baked into each box as a vertex
 * colour, and the boxes that never move relative to each other (torso, head) are fused
 * into a single mesh. A character is 16 draw calls instead of about 50.
 */
const BODY_MATERIAL = new THREE.MeshLambertMaterial({ vertexColors: true });

/** A box geometry of the given size at an offset, tinted with a vertex colour. */
function part(w: number, h: number, d: number, color: number, x = 0, y = 0, z = 0): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  const c = new THREE.Color(color);
  const n = geo.getAttribute('position').count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

function block(w: number, h: number, d: number, color: number, x = 0, y = 0, z = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(part(w, h, d, color, x, y, z), BODY_MATERIAL);
  return mesh;
}

/** Fuse several coloured boxes into one mesh. */
function fused(parts: THREE.BufferGeometry[]): THREE.Mesh {
  const mesh = new THREE.Mesh(mergeGeometries(parts, false), BODY_MATERIAL);
  for (const p of parts) p.dispose();
  return mesh;
}

/** A box whose local Y axis is the unit segment between two joints. */
function segment(w: number, d: number, color: number): THREE.Mesh {
  return new THREE.Mesh(part(w, 1, d, color), BODY_MATERIAL);
}

function placeSegment(mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3): void {
  _d.subVectors(b, a);
  const len = _d.length() || 1e-4;
  mesh.position.addVectors(a, b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(UP, _d.divideScalar(len));
  mesh.scale.set(1, len, 1);
}

/** Two-bone IK: returns the middle joint and the reachable end point. */
function solveLimb(
  a: THREE.Vector3,
  target: THREE.Vector3,
  l1: number,
  l2: number,
  pole: THREE.Vector3,
  mid: THREE.Vector3,
  end: THREE.Vector3,
): void {
  _d.subVectors(target, a);
  const dir = _d.clone().divideScalar(_d.length() || 1);
  const dist = clamp(_d.length(), Math.abs(l1 - l2) + 0.002, l1 + l2 - 0.002);
  const cosA = (l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist);
  const along = l1 * cosA;
  const h = l1 * Math.sqrt(Math.max(0, 1 - cosA * cosA));
  _p.copy(pole).addScaledVector(dir, -pole.dot(dir));
  if (_p.lengthSq() < 1e-6) _p.set(0, 0, -1);
  _p.normalize();
  mid.copy(a).addScaledVector(dir, along).addScaledVector(_p, h);
  end.copy(a).addScaledVector(dir, dist);
}

function nameSprite(name: string, team: Team): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.font = 'bold 34px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 6;
  ctx.strokeStyle = 'rgba(0,0,0,0.85)';
  ctx.strokeText(name, 128, 32);
  ctx.fillStyle = team === 'ct' ? '#8fc4ff' : '#ffc27a';
  ctx.fillText(name, 128, 32);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, fog: false }));
  sprite.scale.set(1.1, 0.275, 1);
  sprite.renderOrder = 10;
  return sprite;
}

/**
 * Procedural humanoid: separate head, torso, pelvis, upper/lower arms, hands, thighs,
 * shins and feet. Limbs are posed with two-bone IK so the hands really hold the weapon
 * and the legs really step, crouch and fall.
 */
export class CharacterView {
  readonly root = new THREE.Group();
  private readonly tilt = new THREE.Group();
  private readonly upper = new THREE.Group();
  private readonly head = new THREE.Group();
  private readonly holder = new THREE.Group();
  private readonly pelvis: THREE.Mesh;
  private readonly upperArm: THREE.Mesh[] = [];
  private readonly foreArm: THREE.Mesh[] = [];
  private readonly hand: THREE.Mesh[] = [];
  private readonly thigh: THREE.Mesh[] = [];
  private readonly shin: THREE.Mesh[] = [];
  private readonly foot: THREE.Mesh[] = [];
  private readonly models = new Map<WeaponId, WeaponModel>();
  private readonly c4 = buildC4Model();
  private readonly pack: THREE.Mesh;
  private readonly flash: THREE.Mesh;
  private readonly tag: THREE.Sprite;
  private readonly showTag: boolean;
  private shown: WeaponId | 'c4' | null = null;
  private moveBlend = 0;
  private deathT = 0;
  private fallSign = 1;

  // Scratch vectors.
  private readonly a = new THREE.Vector3();
  private readonly b = new THREE.Vector3();
  private readonly mid = new THREE.Vector3();
  private readonly end = new THREE.Vector3();
  private readonly pole = new THREE.Vector3();
  private readonly tgt = new THREE.Vector3();

  constructor(
    private readonly c: Character,
    showTag: boolean,
  ) {
    const look = LOOKS[c.team];

    this.root.add(this.tilt);
    this.tilt.add(this.upper);

    this.pelvis = block(0.34, 0.2, 0.21, look.pants);
    this.tilt.add(this.pelvis);

    // Torso group, origin at the waist.
    this.upper.add(
      fused([
        part(0.4, 0.46, 0.23, look.shirt, 0, 0.25, 0),
        part(0.43, 0.34, 0.27, look.vest, 0, 0.27, 0),
        part(0.11, 0.09, 0.11, look.skin, 0, 0.52, 0),
      ]),
    );

    const headParts = [part(0.2, 0.23, 0.22, look.skin, 0, 0.115, 0)];
    if (look.helmet !== null) {
      headParts.push(
        part(0.25, 0.14, 0.27, look.helmet, 0, 0.2, 0.005),
        part(0.25, 0.1, 0.05, look.helmet, 0, 0.11, 0.115),
        part(0.215, 0.065, 0.03, look.visor, 0, 0.135, -0.115),
      );
    } else if (look.scarf !== null) {
      headParts.push(
        part(0.225, 0.12, 0.245, look.scarf, 0, 0.2, 0.005),
        part(0.225, 0.13, 0.06, look.scarf, 0, 0.1, 0.105),
        part(0.21, 0.05, 0.025, look.scarf, 0, 0.185, -0.115),
        part(0.2, 0.07, 0.2, look.skin, 0, 0.11, -0.02),
        part(0.034, 0.022, 0.012, 0x1a1410, -0.046, 0.128, -0.121),
        part(0.034, 0.022, 0.012, 0x1a1410, 0.046, 0.128, -0.121),
      );
    }
    this.head.position.set(0, 0.585, 0);
    this.head.add(fused(headParts));
    this.upper.add(this.head);

    for (let i = 0; i < 2; i++) {
      const ua = segment(0.115, 0.115, look.shirt);
      const fa = segment(0.095, 0.095, look.shirt);
      const hd = block(0.085, 0.1, 0.09, look.gloves);
      this.upper.add(ua, fa, hd);
      this.upperArm.push(ua);
      this.foreArm.push(fa);
      this.hand.push(hd);

      const th = segment(0.165, 0.175, look.pants);
      const sh = segment(0.125, 0.135, look.pants);
      const ft = block(0.115, 0.09, 0.27, look.boots);
      this.tilt.add(th, sh, ft);
      this.thigh.push(th);
      this.shin.push(sh);
      this.foot.push(ft);
    }

    this.pack = block(0.28, 0.34, 0.12, 0x4d5238);
    this.pack.position.set(0, 0.27, 0.2);
    this.upper.add(this.pack);

    this.upper.add(this.holder);
    this.c4.group.scale.setScalar(0.9);
    this.holder.add(this.c4.group);

    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffd9a0,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    this.flash = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), flashMat);
    this.flash.scale.set(1, 1, 2.6);
    this.flash.visible = false;
    this.holder.add(this.flash);

    this.tag = nameSprite(c.name, c.team);
    this.tag.position.set(0, 2.08, 0);
    this.showTag = showTag;
    this.tag.visible = showTag;
    this.root.add(this.tag);

    this.root.traverse((o) => {
      if (o instanceof THREE.Mesh && o !== this.flash) {
        o.castShadow = true;
        o.receiveShadow = false;
      }
    });
  }

  private model(id: WeaponId): WeaponModel {
    let m = this.models.get(id);
    if (!m) {
      m = buildWeaponModel(id);
      this.holder.add(m.group);
      this.models.set(id, m);
    }
    return m;
  }

  /** World position of the weapon muzzle (for tracers). */
  muzzleWorld(out: THREE.Vector3): THREE.Vector3 {
    const w = this.c.activeWeapon();
    if (w) {
      const m = this.model(w.def.id);
      this.holder.updateWorldMatrix(true, false);
      return out.copy(m.muzzle).applyMatrix4(this.holder.matrixWorld);
    }
    return out.setFromMatrixPosition(this.holder.matrixWorld);
  }

  update(alpha: number, time: number, dt: number, hidden: boolean): void {
    const c = this.c;
    this.root.visible = !hidden;
    if (hidden) return;

    const x = lerp(c.prevPos.x, c.pos.x, alpha);
    const y = lerp(c.prevPos.y, c.pos.y, alpha);
    const z = lerp(c.prevPos.z, c.pos.z, alpha);
    const yaw = lerpAngle(c.prevYaw, c.yaw, alpha);
    const pitch = lerp(c.prevPitch, c.pitch, alpha) + c.punchPitch * 0.5;
    this.root.position.set(x, y, z);
    this.root.rotation.y = yaw;

    // ── Death: topple over and stay down ──
    if (!c.alive) {
      if (this.deathT === 0) {
        const fx = -Math.sin(c.yaw);
        const fz = -Math.cos(c.yaw);
        this.fallSign = c.deathFromX * fx + c.deathFromZ * fz > 0 ? -1 : 1;
      }
      this.deathT = Math.min(1, this.deathT + dt / 0.5);
    } else {
      this.deathT = 0;
    }
    const fall = this.deathT * this.deathT * (3 - 2 * this.deathT);
    this.tilt.rotation.x = this.fallSign * fall * (Math.PI / 2 - 0.06);
    this.tilt.position.y = fall * 0.13;
    this.tag.visible = this.showTag && c.alive;

    // ── Legs ──
    const speed = Math.hypot(c.vel.x, c.vel.z);
    this.moveBlend = lerp(this.moveBlend, c.alive ? clamp(speed / 5, 0, 1) : 0, 1 - Math.exp(-12 * dt));
    const sf = this.moveBlend;
    const phase = c.walkPhase;
    const crouch = c.crouchAmount;
    const hipY = HIP_Y - crouch * 0.38 + Math.abs(Math.sin(phase)) * 0.025 * sf;
    this.pelvis.position.set(0, hipY + 0.05, 0);
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      const ph = phase + (i === 0 ? 0 : Math.PI);
      this.a.set(side * 0.1, hipY, 0);
      this.tgt.set(side * (0.11 + crouch * 0.05), ANKLE + Math.max(0, Math.cos(ph)) * 0.16 * sf, -Math.sin(ph) * 0.32 * sf + crouch * 0.08);
      if (!c.alive) this.tgt.set(side * 0.16, ANKLE + fall * 0.02, 0.05 * side);
      this.pole.set(side * 0.18, 0, -1);
      solveLimb(this.a, this.tgt, THIGH, SHIN, this.pole, this.mid, this.end);
      placeSegment(this.thigh[i], this.a, this.mid);
      placeSegment(this.shin[i], this.mid, this.end);
      this.foot[i].position.set(this.end.x, this.end.y - 0.045, this.end.z - 0.05);
    }

    // ── Upper body ──
    this.upper.position.set(0, hipY + 0.11, crouch * 0.03);
    this.upper.rotation.x = pitch * 0.5 + crouch * 0.12;
    this.head.rotation.x = pitch * 0.3;

    // Weapon in hand.
    const slot = c.activeSlot;
    const w = c.activeWeapon();
    const key: WeaponId | 'c4' = w ? w.def.id : 'c4';
    if (key !== this.shown) {
      for (const m of this.models.values()) m.group.visible = false;
      this.c4.group.visible = key === 'c4';
      if (w) this.model(w.def.id).group.visible = true;
      this.shown = key;
    }
    this.pack.visible = c.hasBomb;

    const long = w && (w.def.kind === 'rifle' || w.def.kind === 'sniper');
    const hx = long ? 0.1 : w ? 0.07 : 0;
    const hy = long ? 0.35 : w ? 0.4 : 0.22;
    const hz = long ? -0.2 : w ? (w.def.kind === 'knife' ? -0.3 : -0.42) : -0.3;
    this.holder.position.set(hx, hy, hz);
    const reloading = c.reloadTimer > 0;
    this.holder.rotation.set(pitch * 0.45 - (reloading ? 0.5 : 0), 0, 0);
    if (reloading) this.holder.position.y -= 0.08;

    // Hands: right hand on the grip, left on the fore-end (or tucked for pistols).
    this.holder.updateMatrix();
    const rightTarget = this.a.set(0, -0.05, 0.03).applyMatrix4(this.holder.matrix);
    const leftTarget = this.b;
    if (long && w) {
      leftTarget.copy(this.model(w.def.id).support).applyMatrix4(this.holder.matrix);
    } else if (slot === 'c4') {
      leftTarget.set(-0.13, -0.02, 0.02).applyMatrix4(this.holder.matrix);
    } else if (w && w.def.kind === 'knife') {
      leftTarget.set(-0.3, 0.2, -0.16);
    } else {
      leftTarget.set(-0.035, -0.065, 0.035).applyMatrix4(this.holder.matrix);
    }
    if (!c.alive) {
      rightTarget.set(0.36, 0.12, -0.1);
      leftTarget.set(-0.36, 0.12, -0.1);
    }

    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      this.a.set(side * 0.235, 0.43, 0);
      this.tgt.copy(i === 0 ? leftTarget : rightTarget);
      this.pole.set(side * 0.6, -1, 0.35);
      solveLimb(this.a, this.tgt, UPPER_ARM, FOREARM, this.pole, this.mid, this.end);
      placeSegment(this.upperArm[i], this.a, this.mid);
      placeSegment(this.foreArm[i], this.mid, this.end);
      this.hand[i].position.copy(this.end);
      this.hand[i].quaternion.copy(this.foreArm[i].quaternion);
    }

    // Muzzle flash.
    const firing = c.alive && w !== null && w.def.kind !== 'knife' && time - c.lastShotTime < 0.045;
    this.flash.visible = firing;
    if (firing && w) {
      this.flash.position.copy(this.model(w.def.id).muzzle);
      this.flash.rotation.z = time * 97;
    }
  }
}

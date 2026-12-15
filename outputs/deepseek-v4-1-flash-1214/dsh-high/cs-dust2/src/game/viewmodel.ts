import * as THREE from 'three';
import { buildWorldWeapon, WORLD_MUZZLE } from './models';
import { WEAPONS } from './weapons';
import type { ActionKind, Team, WeaponId } from './types';

// ---------------------------------------------------------------------------
// First-person weapons rendered in a dedicated scene/camera so they never clip
// into walls. All models + arms + muzzle flash are procedural.
// ---------------------------------------------------------------------------
const VIEW_SCALE: Record<WeaponId, number> = {
  ak47: 1.32, m4a4: 1.32, awp: 1.24, glock: 1.55, usp: 1.55, deagle: 1.6, knife: 1.4,
};

const HAND_POINTS: Record<WeaponId, { r: [number, number, number]; l: [number, number, number] }> = {
  ak47: { r: [0.0, -0.075, 0.085], l: [-0.01, -0.06, -0.33] },
  m4a4: { r: [0.0, -0.065, 0.085], l: [-0.005, -0.065, -0.3] },
  awp: { r: [0.0, -0.065, 0.095], l: [-0.005, -0.035, -0.4] },
  glock: { r: [0.012, -0.09, 0.065], l: [-0.03, -0.105, 0.05] },
  usp: { r: [0.012, -0.09, 0.065], l: [-0.03, -0.105, 0.05] },
  deagle: { r: [0.012, -0.095, 0.065], l: [-0.032, -0.11, 0.05] },
  knife: { r: [0.0, -0.015, 0.035], l: [-0.08, -0.3, 0.3] },
};

const SLEEVE_COLOR: Record<Team, number> = { CT: 0x2b4c6e, T: 0x8a7450 };
const CUFF_COLOR: Record<Team, number> = { CT: 0x1b2e42, T: 0x5d4c34 };
const GLOVE_COLOR: Record<Team, number> = { CT: 0x242b35, T: 0x3b332a };
const ACCENT_COLOR: Record<Team, number> = { CT: 0x3f7fb8, T: 0xd27a2e };

function limbBetween(a: THREE.Vector3, b: THREE.Vector3, thick: number, m: THREE.Material): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(thick, thick * 0.9, len), m);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
  return mesh;
}

function makeFlashTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,240,1)');
  g.addColorStop(0.22, 'rgba(255,225,140,0.95)');
  g.addColorStop(0.5, 'rgba(255,150,50,0.55)');
  g.addColorStop(1, 'rgba(255,90,20,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 === 0 ? 62 : 23;
    const x = 64 + Math.cos(a) * r;
    const y = 64 + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface WeaponEntry {
  group: THREE.Group;
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
  flash: THREE.Mesh;
  flash2: THREE.Mesh;
  light: THREE.PointLight;
  knife: boolean;
}

export interface ViewParams {
  speed: number;
  onGround: boolean;
  scoped: boolean;
  action: ActionKind;
  reloadProgress: number; // 0..1, -1 when not reloading
  drawProgress: number; // 0..1 (1 = fully lowered)
}

export class ViewModel {
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  private team: Team = 'CT';
  private entries = new Map<WeaponId, WeaponEntry>();
  private current: WeaponEntry | null = null;
  private currentId: WeaponId | null = null;
  private time = 0;
  private bobPhase = 0;
  private swayX = 0;
  private swayY = 0;
  private recoil = 0;
  private slashT = 0;
  private flashTimer = 0;
  private flashTex = makeFlashTexture();

  constructor(aspect: number) {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(52, aspect, 0.01, 8);
    this.camera.position.set(0, 0, 0);
    this.scene.add(new THREE.HemisphereLight(0xf4f6ff, 0x5a4a3c, 1.05));
    const key = new THREE.DirectionalLight(0xfff4e6, 1.9);
    key.position.set(1.2, 2.4, 2.6);
    this.scene.add(key);
    const front = new THREE.DirectionalLight(0xf4f0ea, 0.9);
    front.position.set(-0.8, 0.9, 2.2);
    this.scene.add(front);
    const rim = new THREE.DirectionalLight(0x9fc2ff, 0.8);
    rim.position.set(-2.5, 0.6, -0.8);
    this.scene.add(rim);
    const fill = new THREE.PointLight(0xffc27a, 2.2, 4, 2);
    fill.position.set(-0.5, 0.1, -0.6);
    this.scene.add(fill);
  }

  resize(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  setTeam(team: Team): void {
    if (this.team === team) return;
    this.team = team;
    this.entries.clear();
    this.current = null;
    this.currentId = null;
  }

  setWeapon(id: WeaponId): void {
    if (id === this.currentId) return;
    this.currentId = id;
    let entry = this.entries.get(id);
    if (!entry) {
      entry = this.buildEntry(id);
      this.entries.set(id, entry);
    }
    if (this.current) this.current.group.removeFromParent();
    this.current = entry;
    this.scene.add(entry.group);
    this.recoil = 0;
    this.slashT = 0;
    this.flashTimer = 0;
    this.applyVisibility();
  }

  private buildEntry(id: WeaponId): WeaponEntry {
    const def = WEAPONS[id];
    const group = new THREE.Group();
    const scale = VIEW_SCALE[id];
    const gun = buildWorldWeapon(id, true);
    gun.scale.setScalar(scale);
    group.add(gun);

    const sleeveMat = new THREE.MeshStandardMaterial({ color: SLEEVE_COLOR[this.team], roughness: 0.92 });
    const cuffMat = new THREE.MeshStandardMaterial({ color: CUFF_COLOR[this.team], roughness: 0.9 });
    const gloveMat = new THREE.MeshStandardMaterial({ color: GLOVE_COLOR[this.team], roughness: 0.86 });
    const accentMat = new THREE.MeshStandardMaterial({
      color: ACCENT_COLOR[this.team], roughness: 0.6, emissive: ACCENT_COLOR[this.team], emissiveIntensity: 0.08,
    });

    const hp = HAND_POINTS[id];
    const handR = new THREE.Vector3(hp.r[0] * scale, hp.r[1] * scale, hp.r[2] * scale);
    const handL = new THREE.Vector3(hp.l[0] * scale, hp.l[1] * scale, hp.l[2] * scale);
    // Arm roots are defined in camera space (just outside the bottom corners,
    // safely in front of the near plane) and converted to weapon-local space.
    const basePos = new THREE.Vector3(def.view.x, def.view.y, def.view.z);
    const startR = new THREE.Vector3(0.44, -0.36, -0.47).sub(basePos);
    const startL = new THREE.Vector3(-0.46, -0.39, -0.47).sub(basePos);
    const elbowR = startR.clone().lerp(handR, 0.52).add(new THREE.Vector3(0.05, -0.04, 0.03));
    const elbowL = startL.clone().lerp(handL, 0.52).add(new THREE.Vector3(-0.07, -0.05, 0.03));

    // right arm
    group.add(limbBetween(startR, elbowR, 0.105, sleeveMat));
    group.add(limbBetween(elbowR, handR, 0.092, sleeveMat));
    group.add(limbBetween(elbowR.clone().lerp(handR, 0.78), handR.clone().lerp(elbowR, 0.08), 0.104, cuffMat));
    // wrist accent band
    group.add(limbBetween(elbowR.clone().lerp(handR, 0.48), elbowR.clone().lerp(handR, 0.6), 0.104, accentMat));
    const gloveR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.1, 0.115), gloveMat);
    gloveR.position.copy(handR);
    gloveR.rotation.set(0.15, 0.1, 0.1);
    group.add(gloveR);

    // left arm
    group.add(limbBetween(startL, elbowL, 0.105, sleeveMat));
    group.add(limbBetween(elbowL, handL, 0.092, sleeveMat));
    group.add(limbBetween(elbowL.clone().lerp(handL, 0.78), handL.clone().lerp(elbowL, 0.08), 0.104, cuffMat));
    group.add(limbBetween(elbowL.clone().lerp(handL, 0.48), elbowL.clone().lerp(handL, 0.6), 0.104, accentMat));
    const gloveL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.095, 0.115), gloveMat);
    gloveL.position.copy(handL);
    gloveL.rotation.set(0.1, -0.1, -0.15);
    group.add(gloveL);

    // muzzle flash
    const mz = WORLD_MUZZLE[id];
    const flashMat = new THREE.MeshBasicMaterial({
      map: this.flashTex, color: 0xffd27a, transparent: true, opacity: 1, blending: THREE.AdditiveBlending,
      depthTest: false, depthWrite: false, side: THREE.DoubleSide,
    });
    const flash = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), flashMat);
    flash.position.set(mz[0] * scale, mz[1] * scale, mz[2] * scale - 0.05);
    flash.renderOrder = 20;
    flash.visible = false;
    group.add(flash);
    const flash2 = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.1), flashMat.clone());
    flash2.position.copy(flash.position);
    flash2.position.z -= 0.12;
    flash2.renderOrder = 20;
    flash2.visible = false;
    group.add(flash2);
    const light = new THREE.PointLight(0xffbb66, 0, 5, 2);
    light.position.copy(flash.position);
    group.add(light);

    const baseRot = new THREE.Euler(def.view.rotX, def.view.rotY, def.view.rotZ);
    return { group, basePos, baseRot, flash, flash2, light, knife: def.kind === 'melee' };
  }

  addSway(dx: number, dy: number): void {
    this.swayX = THREE.MathUtils.clamp(this.swayX + dx, -120, 120);
    this.swayY = THREE.MathUtils.clamp(this.swayY + dy, -120, 120);
  }

  onFire(): void {
    this.recoil = Math.min(2.2, this.recoil + 1);
    this.flashTimer = 0.06;
    if (this.current?.knife) this.slashT = 0.3;
  }

  setScopedVisual(_scoped: boolean): void {
    // handled by the engine hiding the viewmodel scene while zoomed
  }

  private applyVisibility(): void {
    if (!this.current) return;
    const vis = this.flashTimer > 0;
    this.current.flash.visible = vis;
    this.current.flash2.visible = vis;
  }

  update(dt: number, params: ViewParams): void {
    this.time += dt;
    const entry = this.current;
    if (!entry) return;
    const def = WEAPONS[this.currentId!];
    const speed = params.speed;
    const moveFactor = params.onGround ? Math.min(1, speed / 4.4) : 0.25;

    // bob & breathing
    this.bobPhase += dt * (1.6 + speed * 1.75);
    const bobAmp = 0.011 * moveFactor + 0.002;
    const bobX = Math.sin(this.bobPhase) * bobAmp * 1.15;
    const bobY = -Math.abs(Math.cos(this.bobPhase)) * bobAmp * 0.9 + Math.sin(this.time * 1.7) * 0.002;
    const bobRotZ = Math.sin(this.bobPhase) * 0.012 * moveFactor;

    // sway from mouse movement (smoothed spring)
    this.swayX *= Math.exp(-dt * 9);
    this.swayY *= Math.exp(-dt * 9);
    const swayX = -this.swayX * 0.00055;
    const swayY = this.swayY * 0.0005;

    // recoil + knife slash
    this.recoil = Math.max(0, this.recoil - dt * 8.5);
    const rk = this.recoil * this.recoil;
    if (this.slashT > 0) this.slashT = Math.max(0, this.slashT - dt);

    // reload dip
    let dipY = 0;
    let dipRotX = 0;
    let dipRotZ = 0;
    if (params.reloadProgress >= 0) {
      const p = params.reloadProgress;
      const arc = Math.sin(Math.min(1, Math.max(0, p)) * Math.PI);
      dipY = -0.26 * arc - 0.05 * Math.min(1, p * 6);
      dipRotX = 0.55 * arc;
      dipRotZ = 0.34 * arc;
    }
    // draw / switch
    if (params.drawProgress > 0) {
      const d = Math.min(1, Math.max(0, params.drawProgress));
      dipY -= 0.3 * d;
      dipRotX += 0.55 * d;
      dipRotZ += 0.25 * d;
    }
    // planting / defusing lowers the weapon
    if (params.action !== 'none') {
      dipY -= 0.22;
      dipRotX += 0.55;
      dipRotZ += 0.2;
    }

    // focus pull when scoped (the engine hides the viewmodel, but keep it tidy)
    const scopedDip = params.scoped ? 0 : 0;

    const pos = entry.basePos.clone();
    pos.x += swayX + bobX;
    pos.y += swayY + bobY + dipY + scopedDip + rk * def.view.kickBack * 0.55;
    pos.z += rk * def.view.kickBack * 1.45;

    const rot = new THREE.Euler(
      entry.baseRot.x + swayY * 1.6 - rk * def.view.kickPitch * 2.4 + dipRotX + bobY * 2.2,
      entry.baseRot.y + swayX * 2.6 + bobX * 0.9,
      entry.baseRot.z + bobRotZ + dipRotZ + swayX * 1.8,
    );

    if (this.slashT > 0) {
      const sp = 1 - this.slashT / 0.3; // 0..1
      const arc = Math.sin(sp * Math.PI);
      rot.y += arc * 0.95;
      rot.x -= arc * 0.38;
      rot.z -= arc * 0.8;
      pos.x -= arc * 0.07;
      pos.y += arc * 0.06;
      pos.z -= arc * 0.08;
    }

    // ease the weapon back up after firing / switching for AWP weight
    const ease = 1 - Math.exp(-dt * 18);
    entry.group.position.lerp(pos, ease);
    entry.group.rotation.x += (rot.x - entry.group.rotation.x) * ease;
    entry.group.rotation.y += (rot.y - entry.group.rotation.y) * ease;
    entry.group.rotation.z += (rot.z - entry.group.rotation.z) * ease;

    // muzzle flash
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      const s = 0.7 + Math.random() * 0.7;
      entry.flash.scale.set(s, s, s);
      entry.flash.rotation.z = Math.random() * Math.PI;
      entry.flash2.scale.set(0.7 + Math.random() * 0.7, 1, 1);
      entry.flash2.rotation.z = (Math.random() - 0.5) * 0.6;
      entry.light.intensity = this.flashTimer > 0 ? 16 : 0;
    } else {
      entry.light.intensity = 0;
    }
    this.applyVisibility();
  }
}

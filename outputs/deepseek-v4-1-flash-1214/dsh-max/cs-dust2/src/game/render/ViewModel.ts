import * as THREE from 'three';
import type { Team, WeaponDef, WeaponId } from '../types';
import { WEAPONS } from '../weapons/weapons';
import { buildWeaponModel } from '../weapons/weaponModels';
import { createMuzzleFlashTexture } from './textures';
import { clamp, damp, DEG } from '../math';

interface RigPose {
  pos: THREE.Vector3;
  rot: THREE.Euler;
  scale: number;
}

const POSES: Record<'rifle' | 'sniper' | 'pistol' | 'melee', RigPose> = {
  rifle: { pos: new THREE.Vector3(0.225, -0.2, -0.52), rot: new THREE.Euler(0.02, 0.055, 0.0), scale: 1.0 },
  sniper: { pos: new THREE.Vector3(0.205, -0.215, -0.55), rot: new THREE.Euler(0.02, 0.055, 0.0), scale: 0.98 },
  pistol: { pos: new THREE.Vector3(0.225, -0.19, -0.56), rot: new THREE.Euler(0.01, 0.065, 0.03), scale: 1.0 },
  melee: { pos: new THREE.Vector3(0.285, -0.24, -0.52), rot: new THREE.Euler(-0.2, 0.5, -0.35), scale: 1.0 },
};

const UP = new THREE.Vector3(0, 1, 0);

function limbSegment(parent: THREE.Object3D, material: THREE.Material, from: THREE.Vector3, to: THREE.Vector3, thick: number): void {
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(thick, len, thick), material);
  mesh.position.copy(from).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, dir.normalize());
  parent.add(mesh);
}

export class ViewModel {
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  private readonly rig = new THREE.Group();
  private readonly weaponHolder = new THREE.Group();
  private readonly handsGroup = new THREE.Group();
  private readonly flashSprite: THREE.Sprite;
  private weaponModel: THREE.Group | null = null;
  private weaponId: WeaponId | null = null;
  private team: Team | null = null;
  private rigPose: RigPose = POSES.rifle;
  private flashTimer = 0;
  private equipTimer = 0;
  private equipTotal = 0.5;
  private reloadTimer = 0;
  private reloadTotal = 0;
  private swingTimer = 0;
  private swingTotal = 0;
  private swingHeavy = false;
  private kickBack = 0;
  private kickRot = 0;
  private bobPhase = 0;
  private bobAmount = 0;
  private swayX = 0;
  private swayY = 0;
  private landDip = 0;
  private readonly flashBaseScale = 0.22;

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(60, aspect, 0.01, 10);
    this.scene.add(this.camera);
    this.scene.add(this.rig);
    this.rig.add(this.weaponHolder);
    this.weaponHolder.add(this.handsGroup);

    const hemi = new THREE.HemisphereLight(0xf4f7ff, 0x91795a, 2.0);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff2dc, 2.7);
    key.position.set(1.2, 2.2, 1.4);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0xa9c9ff, 1.15);
    rim.position.set(-1.8, 1.2, 0.4);
    this.scene.add(rim);
    const front = new THREE.DirectionalLight(0xffffff, 0.7);
    front.position.set(0.2, 0.4, -1.2);
    this.scene.add(front);

    const flashMat = new THREE.SpriteMaterial({
      map: createMuzzleFlashTexture(),
      color: 0xffffff,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.flashSprite = new THREE.Sprite(flashMat);
    this.flashSprite.visible = false;
    this.flashSprite.renderOrder = 20;
    this.weaponHolder.add(this.flashSprite);
    this.rig.visible = false;
  }

  resize(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  private clearGroup(g: THREE.Group): void {
    while (g.children.length > 0) {
      const child = g.children.pop()!;
      child.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
      });
    }
  }

  syncWeapon(id: WeaponId | null, team: Team): void {
    if (this.weaponId === id && this.team === team) return;
    this.weaponId = id;
    this.team = team;
    if (this.weaponModel) {
      this.weaponHolder.remove(this.weaponModel);
      this.weaponModel = null;
    }
    this.clearGroup(this.handsGroup);
    if (!id) {
      this.rig.visible = false;
      return;
    }
    const def = WEAPONS[id];
    const cat = def.category === 'sniper' ? 'sniper' : def.category === 'pistol' ? 'pistol' : def.category === 'melee' ? 'melee' : 'rifle';
    this.rigPose = POSES[cat];
    const model = buildWeaponModel(id);
    this.weaponHolder.add(model);
    this.weaponModel = model;

    // Muzzle flash anchor
    const muzzle = model.getObjectByName('muzzle');
    const mp = muzzle ? muzzle.position.clone() : new THREE.Vector3(0, 0.04, -0.5);
    this.flashSprite.position.copy(mp).add(new THREE.Vector3(0, 0, -0.03));
    const flashScale =
      id === 'usp' ? 0.075 : id === 'glock' || id === 'deagle' ? 0.13 : id === 'awp' ? 0.3 : id === 'knife' ? 0.0 : 0.2;
    (this.flashSprite.material as THREE.SpriteMaterial).rotation = Math.random() * Math.PI * 2;
    (this.flashSprite.material as THREE.SpriteMaterial).opacity = id === 'usp' ? 0.65 : 1.0;
    this.flashSprite.scale.set(flashScale, flashScale, 1);
    this.flashSprite.visible = false;
    this.flashTimer = 0;

    this.buildHands(def);
    this.rig.visible = true;
  }

  private buildHands(def: WeaponDef): void {
    const sleeveColor = this.team === 'CT' ? 0x30465f : 0xa98558;
    const cuffColor = this.team === 'CT' ? 0x3aa7e2 : 0xc23d29;
    const sleeveMat = new THREE.MeshStandardMaterial({ color: sleeveColor, roughness: 0.92, metalness: 0 });
    const gloveMat = new THREE.MeshStandardMaterial({ color: 0x25282d, roughness: 0.82, metalness: 0.04 });
    const gloveDark = new THREE.MeshStandardMaterial({ color: 0x181b1f, roughness: 0.86, metalness: 0.03 });
    const cuffMat = new THREE.MeshStandardMaterial({ color: cuffColor, roughness: 0.7, metalness: 0.05 });
    const g = this.handsGroup;

    const addHand = (wrist: THREE.Vector3, elbow: THREE.Vector3, rot: THREE.Euler) => {
      // Palm / back of glove
      const glove = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.075, 0.1), gloveMat);
      glove.position.copy(wrist);
      glove.rotation.copy(rot);
      g.add(glove);
      // Finger block wrapped around the grip / handguard
      const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.055, 0.06), gloveDark);
      fingers.position.copy(wrist);
      fingers.position.z -= 0.045;
      fingers.position.y -= 0.022;
      fingers.rotation.copy(rot);
      g.add(fingers);
      // Team-coloured cuff
      const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.052, 0.095), cuffMat);
      cuff.position.copy(wrist).lerp(elbow, 0.16);
      g.add(cuff);
      limbSegment(g, sleeveMat, wrist.clone().lerp(elbow, 0.12), elbow, 0.095);
    };

    if (def.category === 'pistol') {
      addHand(new THREE.Vector3(0.012, -0.068, 0.03), new THREE.Vector3(0.14, -0.15, 0.24), new THREE.Euler(0.35, 0.1, 0));
      addHand(new THREE.Vector3(-0.04, -0.088, -0.005), new THREE.Vector3(-0.13, -0.16, 0.19), new THREE.Euler(0.35, -0.25, 0));
    } else if (def.category === 'melee') {
      addHand(new THREE.Vector3(0.0, -0.005, 0.065), new THREE.Vector3(0.17, -0.38, 0.27), new THREE.Euler(0.25, 0.1, 0.1));
      addHand(new THREE.Vector3(-0.1, -0.14, 0.11), new THREE.Vector3(-0.28, -0.4, 0.24), new THREE.Euler(0.3, -0.3, 0));
    } else {
      const frontZ = def.id === 'awp' ? -0.44 : -0.35;
      addHand(new THREE.Vector3(0.018, -0.07, 0.028), new THREE.Vector3(0.26, -0.4, 0.24), new THREE.Euler(0.35, 0.08, 0.05));
      addHand(new THREE.Vector3(-0.012, 0.0, frontZ), new THREE.Vector3(-0.27, -0.4, frontZ + 0.42), new THREE.Euler(0.25, -0.35, -0.25));
    }
    g.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        (o as THREE.Mesh).frustumCulled = false;
      }
    });
  }

  hide(): void {
    this.rig.visible = false;
  }

  show(): void {
    if (this.weaponId) this.rig.visible = true;
  }

  onFire(def: WeaponDef): void {
    if (def.category === 'melee') return;
    const scale = def.category === 'sniper' ? 2.6 : def.category === 'pistol' ? 1.0 : 1.35;
    this.kickBack = Math.min(0.2, this.kickBack + 0.022 * scale);
    this.kickRot = Math.min(0.35, this.kickRot + (0.018 + def.recoilPitch * 0.014) * scale);
    this.flashTimer = def.id === 'usp' ? 0.035 : 0.05;
    this.flashSprite.visible = true;
    (this.flashSprite.material as THREE.SpriteMaterial).rotation = Math.random() * Math.PI * 2;
    const base = def.id === 'usp' ? 0.075 : def.id === 'glock' || def.id === 'deagle' ? 0.13 : def.id === 'awp' ? 0.3 : 0.2;
    const s = base * (0.85 + Math.random() * 0.4);
    this.flashSprite.scale.set(s, s, 1);
  }

  onEquip(id: WeaponId, team: Team): void {
    this.syncWeapon(id, team);
    const def = WEAPONS[id];
    this.equipTimer = Math.max(0.2, def.equipTime * 0.85);
    this.equipTotal = this.equipTimer;
    this.reloadTimer = 0;
    this.swingTimer = 0;
    this.kickBack = 0;
    this.kickRot = 0;
    this.flashTimer = 0;
    this.flashSprite.visible = false;
  }

  onReload(duration: number): void {
    this.reloadTimer = duration;
    this.reloadTotal = duration;
    this.swingTimer = 0;
  }

  onKnifeSwing(heavy: boolean): void {
    this.swingHeavy = heavy;
    this.swingTotal = heavy ? 0.5 : 0.32;
    this.swingTimer = this.swingTotal;
  }

  addSway(dx: number, dy: number): void {
    this.swayX = clamp(this.swayX - dx * 0.00022, -0.025, 0.025);
    this.swayY = clamp(this.swayY + dy * 0.00022, -0.02, 0.02);
  }

  onLand(impact: number): void {
    this.landDip = Math.min(0.05, this.landDip + impact * 0.008);
  }

  cancelSwing(): void {
    this.swingTimer = 0;
  }

  update(dt: number, params: { speedNorm: number; onGround: boolean; scoped: boolean; visible: boolean }): void {
    if (!this.weaponId || !params.visible) {
      this.rig.visible = false;
      return;
    }
    if (params.scoped) {
      this.rig.visible = false;
      return;
    }
    this.rig.visible = true;

    // Timers
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      if (this.flashTimer <= 0) this.flashSprite.visible = false;
    }
    if (this.equipTimer > 0) this.equipTimer = Math.max(0, this.equipTimer - dt);
    if (this.reloadTimer > 0) this.reloadTimer = Math.max(0, this.reloadTimer - dt);
    if (this.swingTimer > 0) this.swingTimer = Math.max(0, this.swingTimer - dt);

    // Spring-like recovery of recoil
    this.kickBack = damp(this.kickBack, 0, 16, dt);
    this.kickRot = damp(this.kickRot, 0, 14, dt);
    this.swayX = damp(this.swayX, 0, 9, dt);
    this.swayY = damp(this.swayY, 0, 9, dt);
    this.landDip = damp(this.landDip, 0, 10, dt);

    // Bob
    const targetBob = params.onGround ? clamp(params.speedNorm, 0, 1.2) : 0.15;
    this.bobAmount = damp(this.bobAmount, targetBob, 9, dt);
    this.bobPhase += dt * (6.4 + this.bobAmount * 5.0) * (this.bobAmount > 0.03 ? 1 : 0.25);
    const bobX = Math.sin(this.bobPhase) * 0.0085 * this.bobAmount;
    const bobY = Math.abs(Math.cos(this.bobPhase)) * 0.009 * this.bobAmount;

    // Base pose
    let px = this.rigPose.pos.x + bobX + this.swayX;
    let py = this.rigPose.pos.y - bobY + this.swayY - this.landDip;
    let pz = this.rigPose.pos.z + this.kickBack;
    let rx = this.rigPose.rot.x + this.kickRot;
    let ry = this.rigPose.rot.y + this.swayX * 1.6;
    let rz = this.rigPose.rot.z - (this.swayX + bobX) * 1.8;

    // Equip raise animation
    if (this.equipTimer > 0 && this.equipTotal > 0) {
      const t = 1 - this.equipTimer / this.equipTotal;
      const e = 1 - Math.pow(1 - t, 3);
      py -= (1 - e) * 0.32;
      rx -= (1 - e) * 0.55;
      rz += (1 - e) * 0.25;
    }

    // Reload dip / roll animation
    if (this.reloadTimer > 0 && this.reloadTotal > 0) {
      const t = clamp(this.reloadTimer / this.reloadTotal, 0, 1); // goes 1 -> 0
      const wave = Math.sin((1 - t) * Math.PI);
      py -= wave * 0.13;
      rx += wave * 0.38;
      rz += wave * 0.42;
      px -= wave * 0.03;
    }

    // Knife swing
    if (this.swingTimer > 0 && this.swingTotal > 0) {
      const t = 1 - this.swingTimer / this.swingTotal;
      const arc = Math.sin(clamp(t, 0, 1) * Math.PI);
      if (this.swingHeavy) {
        const thrust = Math.sin(clamp(t, 0, 1) * Math.PI) ** 1.5;
        pz -= thrust * 0.26;
        px -= thrust * 0.08;
        ry += thrust * 0.55;
        rx -= thrust * 0.18;
      } else {
        px -= arc * 0.17;
        rz -= arc * 0.95;
        ry += arc * 0.7;
        py += arc * 0.03;
      }
    }

    this.rig.position.set(px, py, pz);
    this.rig.rotation.set(rx, ry, rz);
    this.rig.scale.setScalar(this.rigPose.scale);
  }
}

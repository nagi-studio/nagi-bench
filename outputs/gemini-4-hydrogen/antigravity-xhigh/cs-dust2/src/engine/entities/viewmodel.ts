import * as THREE from 'three';
import type { ActorState, Team, WeaponId, WeaponSlot } from '../../types/game';
import { clamp, lerp } from '../math';
import { buildProceduralWeaponMesh } from './characterRig';

export class ViewModelRenderer {
  public readonly root: THREE.Group;
  private readonly weaponContainer: THREE.Group;
  private readonly muzzleFlash: THREE.Mesh;
  private readonly c4Led: THREE.Mesh;

  private activeKey = '';
  private recoilKick = 0;
  private slashAnim = 0;
  private swayX = 0;
  private swayY = 0;
  private prevYaw = 0;
  private prevPitch = 0;
  private drawBlend = 1;

  constructor() {
    this.root = new THREE.Group();
    this.weaponContainer = new THREE.Group();
    this.root.add(this.weaponContainer);

    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffd56b,
      transparent: true,
      opacity: 0.92,
    });
    this.muzzleFlash = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), flashMat);
    this.muzzleFlash.visible = false;
    this.weaponContainer.add(this.muzzleFlash);

    this.c4Led = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, 0.022, 0.022),
      new THREE.MeshBasicMaterial({ color: 0xff2222 })
    );
    this.c4Led.visible = false;
  }

  public triggerFire(isMelee: boolean): void {
    if (isMelee) {
      this.slashAnim = 1.0;
    } else {
      this.recoilKick = Math.min(1.0, this.recoilKick + 0.65);
    }
  }

  public triggerDraw(): void {
    this.drawBlend = 0;
  }

  private buildC4ViewMesh(): THREE.Group {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.09, 0.22),
      new THREE.MeshStandardMaterial({ color: 0xbea472, roughness: 0.72 })
    );
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.015, 0.11),
      new THREE.MeshStandardMaterial({ color: 0x26292e, roughness: 0.5 })
    );
    pad.position.set(0, 0.05, 0.02);
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.016, 0.038),
      new THREE.MeshBasicMaterial({ color: 0x3b8c52 })
    );
    screen.position.set(0, 0.052, -0.055);

    this.c4Led.visible = true;
    this.c4Led.position.set(0.05, 0.06, -0.06);

    g.add(body, pad, screen, this.c4Led);
    return g;
  }

  private rebuildViewModel(key: string, weaponId: WeaponId | 'c4', team: Team): void {
    while (this.weaponContainer.children.length > 0) {
      this.weaponContainer.remove(this.weaponContainer.children[0]);
    }
    this.weaponContainer.add(this.muzzleFlash);
    this.c4Led.visible = false;

    const isCT = team === 'CT';
    const sleeveMat = new THREE.MeshStandardMaterial({
      color: isCT ? 0x1d3454 : 0xc79e6b,
      roughness: 0.8,
    });
    const gloveMat = new THREE.MeshStandardMaterial({
      color: 0x1d2024,
      roughness: 0.7,
    });

    // Procedural First-Person Arms & Gloved Hands
    const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.085, 0.34), sleeveMat);
    rightArm.position.set(0.11, -0.1, 0.23);
    rightArm.rotation.set(0.15, -0.18, 0);

    const rightHand = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.1), gloveMat);
    rightHand.position.set(0.02, -0.06, 0.07);

    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.34), sleeveMat);
    leftArm.position.set(-0.18, -0.11, 0.12);
    leftArm.rotation.set(0.22, 0.45, 0);

    const leftHand = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.072, 0.1), gloveMat);
    leftHand.position.set(-0.04, -0.04, -0.12);

    this.weaponContainer.add(rightArm, rightHand);
    if (weaponId !== 'knife' && weaponId !== 'glock' && weaponId !== 'usp') {
      this.weaponContainer.add(leftArm, leftHand);
    }

    if (weaponId === 'c4') {
      const c4Mesh = this.buildC4ViewMesh();
      c4Mesh.position.set(-0.04, -0.03, -0.12);
      this.weaponContainer.add(c4Mesh);
    } else {
      const wMesh = buildProceduralWeaponMesh(weaponId);
      wMesh.scale.setScalar(0.86);
      if (weaponId === 'knife') {
        wMesh.rotation.set(0.25, 0.35, -0.2);
        wMesh.position.set(-0.01, -0.02, -0.06);
      }
      this.weaponContainer.add(wMesh);

      const muzzleZ =
        weaponId === 'awp' ? -0.78 : weaponId === 'ak47' || weaponId === 'm4a4' ? -0.58 : -0.34;
      this.muzzleFlash.position.set(0, 0.025, muzzleZ);
    }

    this.activeKey = key;
    this.drawBlend = 0;
  }

  public update(actor: ActorState | null, timeNow: number, dt: number): void {
    if (!actor || !actor.alive || actor.scopeLevel > 0) {
      this.root.visible = false;
      return;
    }
    this.root.visible = true;

    const slot: WeaponSlot = actor.activeSlot;
    const weaponId: WeaponId | 'c4' =
      slot === 'c4' ? 'c4' : actor.inventory[slot]?.weaponId ?? 'knife';
    const key = `${actor.team}_${weaponId}`;
    if (key !== this.activeKey) {
      this.rebuildViewModel(key, weaponId, actor.team);
    }

    // Smooth draw raise
    this.drawBlend = Math.min(1, this.drawBlend + dt * 6.5);
    const drawDip = (1 - this.drawBlend) * -0.18;

    // Look sway
    const dYaw = actor.yaw - this.prevYaw;
    const dPitch = actor.pitch - this.prevPitch;
    this.prevYaw = actor.yaw;
    this.prevPitch = actor.pitch;
    this.swayX = lerp(this.swayX, clamp(dYaw * 0.4, -0.03, 0.03), 0.25);
    this.swayY = lerp(this.swayY, clamp(dPitch * 0.4, -0.03, 0.03), 0.25);

    // Movement bob
    const speed = Math.hypot(actor.velocity.x, actor.velocity.z);
    const bobAmt = clamp(speed / 6.0, 0, 1);
    const bobX = Math.cos(actor.animWalkPhase * 0.5) * 0.01 * bobAmt;
    const bobY = Math.abs(Math.sin(actor.animWalkPhase)) * 0.012 * bobAmt;

    // Recoil kick recovery
    this.recoilKick = Math.max(0, this.recoilKick - dt * 6.8);
    this.slashAnim = Math.max(0, this.slashAnim - dt * 4.5);

    // Reload dip animation
    let reloadDip = 0;
    let reloadRoll = 0;
    if (timeNow < actor.reloadingUntil && actor.reloadDuration > 0) {
      const rem = (actor.reloadingUntil - timeNow) / actor.reloadDuration;
      const curve = Math.sin(clamp(1 - rem, 0, 1) * Math.PI);
      reloadDip = -0.16 * curve;
      reloadRoll = 0.45 * curve;
    }

    // Base placement in camera space (bottom-right)
    const slashForward = Math.sin(this.slashAnim * Math.PI) * 0.18;
    const slashRotY = Math.sin(this.slashAnim * Math.PI) * 0.55;

    this.root.position.set(
      0.24 + bobX + this.swayX,
      -0.23 - bobY + this.swayY + drawDip + reloadDip,
      -0.42 + this.recoilKick * 0.065 - slashForward
    );
    this.root.rotation.set(
      this.recoilKick * 0.09 - (1 - this.drawBlend) * 0.45,
      slashRotY,
      reloadRoll
    );

    // Muzzle flash visibility
    this.muzzleFlash.visible =
      weaponId !== 'knife' && weaponId !== 'c4' && timeNow < actor.muzzleFlashUntil;
    if (this.muzzleFlash.visible) {
      this.muzzleFlash.rotation.z += 1.1;
      const s = 0.75 + Math.random() * 0.45;
      this.muzzleFlash.scale.setScalar(s);
    }

    // Blink C4 LED
    if (weaponId === 'c4') {
      this.c4Led.visible = Math.floor(timeNow * 4) % 2 === 0;
    }
  }
}

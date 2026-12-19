import * as THREE from 'three';
import type { ActorState, Team, WeaponId } from '../../types/game';
import { clamp, lerp } from '../math';

export function buildProceduralWeaponMesh(weaponId: WeaponId): THREE.Group {
  const g = new THREE.Group();
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x23262a, roughness: 0.42, metalness: 0.72 });
  const gunMetal = new THREE.MeshStandardMaterial({ color: 0x3b4046, roughness: 0.38, metalness: 0.75 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x854924, roughness: 0.75, metalness: 0.08 });
  const oliveMat = new THREE.MeshStandardMaterial({ color: 0x4c6337, roughness: 0.65, metalness: 0.15 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xbcc5ce, roughness: 0.28, metalness: 0.88 });
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0xd0d7de, roughness: 0.25, metalness: 0.9 });

  const add = (w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material, rx = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (rx !== 0) m.rotation.x = rx;
    m.castShadow = true;
    g.add(m);
    return m;
  };

  // All weapons point forward along -Z (barrel at negative Z)
  switch (weaponId) {
    case 'ak47': {
      add(0.06, 0.085, 0.32, 0, 0, 0, darkMetal); // receiver
      add(0.052, 0.1, 0.24, 0, -0.02, 0.27, woodMat, 0.08); // stock
      add(0.055, 0.07, 0.24, 0, 0.005, -0.27, woodMat); // handguard
      add(0.024, 0.024, 0.38, 0, 0.015, -0.48, gunMetal); // barrel
      add(0.022, 0.04, 0.02, 0, 0.04, -0.62, darkMetal); // front sight
      add(0.04, 0.13, 0.055, 0, -0.09, 0.08, woodMat, 0.25); // grip
      add(0.042, 0.19, 0.07, 0, -0.14, -0.11, darkMetal, -0.28); // curved banana mag
      break;
    }
    case 'm4a4': {
      add(0.062, 0.09, 0.3, 0, 0, 0, darkMetal); // receiver
      add(0.045, 0.09, 0.22, 0, -0.005, 0.26, darkMetal); // collapsible stock
      add(0.058, 0.072, 0.25, 0, 0.005, -0.27, gunMetal); // quad rail
      add(0.024, 0.024, 0.3, 0, 0.01, -0.48, gunMetal); // barrel
      add(0.036, 0.04, 0.18, 0, 0.065, -0.01, darkMetal); // carry handle / optic
      add(0.022, 0.045, 0.025, 0, 0.045, -0.37, darkMetal); // front post
      add(0.04, 0.12, 0.05, 0, -0.09, 0.08, darkMetal, 0.24); // grip
      add(0.038, 0.16, 0.062, 0, -0.12, -0.09, gunMetal, -0.08); // magazine
      break;
    }
    case 'awp': {
      add(0.068, 0.095, 0.56, 0, -0.01, -0.05, oliveMat); // chassis
      add(0.055, 0.1, 0.26, 0, -0.015, 0.33, oliveMat); // thumbhole stock
      add(0.028, 0.028, 0.58, 0, 0.025, -0.58, darkMetal); // heavy barrel
      add(0.044, 0.04, 0.065, 0, 0.025, -0.86, gunMetal); // muzzle brake
      add(0.044, 0.044, 0.32, 0, 0.085, -0.06, darkMetal); // scope tube
      add(0.056, 0.056, 0.07, 0, 0.085, -0.21, gunMetal); // scope objective lens bell
      add(0.038, 0.11, 0.06, 0, -0.1, -0.07, darkMetal); // mag
      break;
    }
    case 'glock': {
      add(0.038, 0.045, 0.21, 0, 0.02, -0.05, darkMetal); // slide
      add(0.034, 0.03, 0.18, 0, -0.01, -0.04, gunMetal); // frame
      add(0.032, 0.11, 0.048, 0, -0.07, 0.02, darkMetal, 0.24); // grip
      break;
    }
    case 'usp': {
      add(0.036, 0.044, 0.2, 0, 0.02, -0.04, darkMetal); // slide
      add(0.034, 0.038, 0.18, 0, 0.018, -0.22, gunMetal); // suppressor
      add(0.032, 0.11, 0.046, 0, -0.065, 0.02, darkMetal, 0.22); // grip
      break;
    }
    case 'deagle': {
      add(0.044, 0.055, 0.27, 0, 0.024, -0.07, chromeMat); // heavy chrome slide
      add(0.038, 0.025, 0.2, 0, -0.008, -0.05, chromeMat); // frame
      add(0.036, 0.115, 0.052, 0, -0.07, 0.02, darkMetal, 0.24); // grip
      break;
    }
    case 'knife': {
      add(0.026, 0.03, 0.12, 0, 0, 0.03, darkMetal); // handle
      add(0.032, 0.012, 0.035, 0, 0, -0.035, gunMetal); // guard
      add(0.008, 0.032, 0.16, 0, 0.005, -0.12, bladeMat); // blade
      break;
    }
  }
  return g;
}

export class CharacterRig {
  public readonly root: THREE.Group;
  private readonly bodyGroup: THREE.Group;
  private readonly headGroup: THREE.Group;
  private readonly leftLegPivot: THREE.Group;
  private readonly rightLegPivot: THREE.Group;
  private readonly leftArmPivot: THREE.Group;
  private readonly rightArmPivot: THREE.Group;
  private readonly weaponMount: THREE.Group;
  private readonly muzzleFlash: THREE.Mesh;
  private readonly c4BackPack: THREE.Group;

  private currentWeaponId: WeaponId | null = null;
  private weaponMesh: THREE.Group | null = null;
  private deathBlend = 0;

  constructor(team: Team) {
    this.root = new THREE.Group();
    this.bodyGroup = new THREE.Group();
    this.root.add(this.bodyGroup);

    const isCT = team === 'CT';

    // Distinct Team Palettes (unmistakable at a glance!)
    const uniformMat = new THREE.MeshStandardMaterial({
      color: isCT ? 0x1e3556 : 0xc79e6b,
      roughness: 0.78,
      metalness: 0.05,
    });
    const vestMat = new THREE.MeshStandardMaterial({
      color: isCT ? 0x3b4d3f : 0x56412d,
      roughness: 0.85,
      metalness: 0.08,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: isCT ? 0x1c2533 : 0x323029,
      roughness: 0.84,
      metalness: 0.02,
    });
    const bootMat = new THREE.MeshStandardMaterial({
      color: isCT ? 0x131619 : 0x4b3b2a,
      roughness: 0.9,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: isCT ? 0x25282e : 0xc88d65, // CT balaclava vs T skin
      roughness: 0.72,
    });
    const gearMat = new THREE.MeshStandardMaterial({
      color: isCT ? 0x242e3b : 0xb83828, // CT dark helmet vs T red/terracotta headband
      roughness: 0.55,
      metalness: isCT ? 0.35 : 0.05,
    });
    const visorMat = new THREE.MeshStandardMaterial({
      color: isCT ? 0x56b4e9 : 0x161618, // CT tactical cyan goggles vs T dark sunglasses
      roughness: 0.2,
      metalness: 0.65,
    });

    // 1. PELVIS & BELT (waist at y = 0.84)
    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.24), pantsMat);
    pelvis.position.set(0, 0.86, 0);
    pelvis.castShadow = true;
    this.bodyGroup.add(pelvis);

    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.06, 0.26), vestMat);
    belt.position.set(0, 0.94, 0);
    this.bodyGroup.add(belt);

    // 2. TORSO / CHEST
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.25), uniformMat);
    torso.position.set(0, 1.18, 0);
    torso.castShadow = true;
    this.bodyGroup.add(torso);

    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.38, 0.28), vestMat);
    vest.position.set(0, 1.18, 0);
    vest.castShadow = true;
    this.bodyGroup.add(vest);

    // Tactical pouches on vest front
    const pouchL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.06), gearMat);
    pouchL.position.set(-0.1, 1.08, -0.15);
    this.bodyGroup.add(pouchL);
    const pouchR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.06), gearMat);
    pouchR.position.set(0.1, 1.08, -0.15);
    this.bodyGroup.add(pouchR);

    // 3. HEAD & HELMET / HEADBAND
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 1.43, 0);
    this.bodyGroup.add(this.headGroup);

    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.14), skinMat);
    neck.position.set(0, 0.03, 0);
    this.headGroup.add(neck);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.25), skinMat);
    head.position.set(0, 0.18, 0);
    head.castShadow = true;
    this.headGroup.add(head);

    if (isCT) {
      // Ballistic helmet + visor goggles
      const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.15, 0.29), gearMat);
      helmet.position.set(0, 0.27, 0.01);
      helmet.castShadow = true;
      this.headGroup.add(helmet);

      const goggles = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.065, 0.05), visorMat);
      goggles.position.set(0, 0.2, -0.125);
      this.headGroup.add(goggles);
    } else {
      // T Scarf/Headband + Dark Sunglasses + Keffiyeh drape at back
      const bandana = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.27), gearMat);
      bandana.position.set(0, 0.27, 0);
      this.headGroup.add(bandana);

      const keffiyeh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.14), new THREE.MeshStandardMaterial({ color: 0xe6dfd3, roughness: 0.9 }));
      keffiyeh.position.set(0, 0.2, 0.08);
      this.headGroup.add(keffiyeh);

      const shades = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.05, 0.04), visorMat);
      shades.position.set(0, 0.19, -0.125);
      this.headGroup.add(shades);
    }

    // 4. LEGS (Hip pivots -> Thigh + Knee Pad + Shin + Boot)
    const buildLeg = (side: -1 | 1): THREE.Group => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.11, 0.8, 0);

      const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.36, 0.18), pantsMat);
      thigh.position.set(0, -0.18, 0);
      thigh.castShadow = true;
      hip.add(thigh);

      const knee = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.09, 0.2), vestMat);
      knee.position.set(0, -0.37, -0.01);
      hip.add(knee);

      const shin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.16), pantsMat);
      shin.position.set(0, -0.56, 0);
      shin.castShadow = true;
      hip.add(shin);

      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.12, 0.25), bootMat);
      boot.position.set(0, -0.74, -0.04);
      boot.castShadow = true;
      hip.add(boot);

      return hip;
    };

    this.leftLegPivot = buildLeg(-1);
    this.rightLegPivot = buildLeg(1);
    this.bodyGroup.add(this.leftLegPivot, this.rightLegPivot);

    // 5. ARMS (Shoulder pivots -> Upper arm + Forearm + Hand in shooting stance!)
    const gloveMat = new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.7 });
    const buildArm = (side: -1 | 1): THREE.Group => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.27, 1.33, 0);

      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.28, 0.13), uniformMat);
      upper.position.set(0, -0.12, 0);
      upper.castShadow = true;
      shoulder.add(upper);

      const forearm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.3), isCT ? uniformMat : skinMat);
      forearm.position.set(side === -1 ? 0.08 : -0.03, -0.22, -0.14);
      forearm.rotation.y = side === -1 ? -0.38 : 0.12;
      forearm.castShadow = true;
      shoulder.add(forearm);

      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.09), gloveMat);
      hand.position.set(side === -1 ? 0.16 : -0.06, -0.22, -0.28);
      shoulder.add(hand);

      return shoulder;
    };

    this.leftArmPivot = buildArm(-1);
    this.rightArmPivot = buildArm(1);
    this.bodyGroup.add(this.leftArmPivot, this.rightArmPivot);

    // 6. WEAPON MOUNT (follows character yaw & aim pitch!)
    this.weaponMount = new THREE.Group();
    this.weaponMount.position.set(0.16, 1.18, -0.32);
    this.bodyGroup.add(this.weaponMount);

    // Muzzle flash mesh
    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffd266,
      transparent: true,
      opacity: 0.9,
    });
    this.muzzleFlash = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), flashMat);
    this.muzzleFlash.position.set(0, 0.02, -0.68);
    this.muzzleFlash.visible = false;
    this.weaponMount.add(this.muzzleFlash);

    // 7. C4 PACK ON BACK (visible only when carrying C4)
    this.c4BackPack = new THREE.Group();
    const c4Block = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.28, 0.12),
      new THREE.MeshStandardMaterial({ color: 0xb59c6c, roughness: 0.7 })
    );
    const c4Led = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.05, 0.03),
      new THREE.MeshBasicMaterial({ color: 0xff2b2b })
    );
    c4Led.position.set(0.06, 0.08, 0.06);
    this.c4BackPack.add(c4Block, c4Led);
    this.c4BackPack.position.set(0, 1.18, 0.19);
    this.c4BackPack.visible = false;
    this.bodyGroup.add(this.c4BackPack);
  }

  private setEquippedWeapon(weaponId: WeaponId): void {
    if (this.currentWeaponId === weaponId) return;
    if (this.weaponMesh) {
      this.weaponMount.remove(this.weaponMesh);
    }
    this.currentWeaponId = weaponId;
    this.weaponMesh = buildProceduralWeaponMesh(weaponId);
    this.weaponMount.add(this.weaponMesh);
  }

  public updateFromActor(actor: ActorState, timeNow: number, dt: number, hideThirdPerson: boolean): void {
    this.root.visible = !hideThirdPerson;
    this.root.position.set(actor.position.x, actor.position.y, actor.position.z);
    this.root.rotation.y = actor.yaw;

    if (!actor.alive) {
      this.deathBlend = Math.min(1, this.deathBlend + dt * 3.8);
      this.bodyGroup.rotation.x = lerp(0, -Math.PI * 0.48, this.deathBlend);
      this.bodyGroup.position.y = lerp(0, 0.14, this.deathBlend);
      this.muzzleFlash.visible = false;
      this.c4BackPack.visible = false;
      return;
    }

    this.deathBlend = 0;
    this.bodyGroup.rotation.x = 0;

    // Crouch posture compression
    const crouchFactor = actor.crouching ? 1 : 0;
    this.bodyGroup.position.y = lerp(this.bodyGroup.position.y, crouchFactor * -0.34, 0.35);

    // Weapon & C4 pack sync
    const weaponId: WeaponId =
      actor.activeSlot === 'c4'
        ? actor.inventory.secondary?.weaponId ?? 'glock'
        : actor.inventory[actor.activeSlot]?.weaponId ?? 'knife';
    this.setEquippedWeapon(weaponId);
    this.c4BackPack.visible = actor.hasC4;

    // Leg walking stride animation
    const speed = Math.hypot(actor.velocity.x, actor.velocity.z);
    const walkAmp = clamp(speed / 6.0, 0, 1) * 0.62;
    const stride = Math.sin(actor.animWalkPhase) * walkAmp;
    this.leftLegPivot.rotation.x = stride + crouchFactor * 0.42;
    this.rightLegPivot.rotation.x = -stride + crouchFactor * 0.42;

    // Head & Arm aim pitch
    const pitchClamped = clamp(actor.pitch, -0.85, 0.85);
    this.headGroup.rotation.x = pitchClamped * 0.75;
    this.weaponMount.rotation.x = pitchClamped;
    this.rightArmPivot.rotation.x = 0.25 + pitchClamped * 0.85;
    this.leftArmPivot.rotation.x = 0.25 + pitchClamped * 0.85;

    // Muzzle flash
    this.muzzleFlash.visible = timeNow < actor.muzzleFlashUntil && weaponId !== 'knife';
    if (this.muzzleFlash.visible) {
      this.muzzleFlash.rotation.z += 0.8;
    }
  }
}

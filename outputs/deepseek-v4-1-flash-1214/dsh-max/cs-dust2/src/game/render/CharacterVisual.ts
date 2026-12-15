import * as THREE from 'three';
import type { Team, WeaponId } from '../types';
import { WEAPONS } from '../weapons/weapons';
import { buildWeaponModel } from '../weapons/weaponModels';
import { damp } from '../math';

interface TeamPalette {
  jacket: THREE.MeshStandardMaterial;
  vest: THREE.MeshStandardMaterial;
  pants: THREE.MeshStandardMaterial;
  boots: THREE.MeshStandardMaterial;
  skin: THREE.MeshStandardMaterial;
  gloves: THREE.MeshStandardMaterial;
  headGear: THREE.MeshStandardMaterial;
  accent: THREE.MeshStandardMaterial;
  accentEmissive: THREE.MeshStandardMaterial;
  dark: THREE.MeshStandardMaterial;
  visor: THREE.MeshStandardMaterial;
}

const paletteCache: Partial<Record<Team, TeamPalette>> = {};
function getPalette(team: Team): TeamPalette {
  if (paletteCache[team]) return paletteCache[team]!;
  const std = (color: number, roughness = 0.82, metalness = 0.02, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  if (team === 'CT') {
    paletteCache.CT = {
      jacket: std(0x283a50, 0.84),
      vest: std(0x48627e, 0.78, 0.05),
      pants: std(0x1c2838, 0.88),
      boots: std(0x11161d, 0.82),
      skin: std(0xc99b74, 0.8),
      gloves: std(0x161c25, 0.86),
      headGear: std(0x1d2b3b, 0.62, 0.18),
      accent: std(0x39a9e6, 0.55, 0.15),
      accentEmissive: std(0x39a9e6, 0.4, 0.1, { emissive: 0x1a7fbf, emissiveIntensity: 0.9 }),
      dark: std(0x121820, 0.8),
      visor: std(0x2b4a62, 0.18, 0.65, { emissive: 0x1d7cb0, emissiveIntensity: 0.45 }),
    };
  }
  paletteCache.T = {
    jacket: std(0xa8855c, 0.9),
    vest: std(0x6e5337, 0.88),
    pants: std(0x57513e, 0.92),
    boots: std(0x2e261d, 0.9),
    skin: std(0xc49368, 0.84),
    gloves: std(0x3d3126, 0.9),
    headGear: std(0x363a31, 0.9),
    accent: std(0xc63c27, 0.72),
    accentEmissive: std(0xd8452b, 0.5, 0.05, { emissive: 0x9c2814, emissiveIntensity: 0.5 }),
    dark: std(0x2a221a, 0.9),
    visor: std(0x1d1a16, 0.25, 0.2),
  };
  return paletteCache[team]!;
}

const tempA = new THREE.Vector3();
const tempB = new THREE.Vector3();
const tempDir = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

function addBox(parent: THREE.Object3D, material: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, cast = true): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = false;
  parent.add(mesh);
  return mesh;
}

function addLimbSegment(parent: THREE.Object3D, material: THREE.Material, from: THREE.Vector3, to: THREE.Vector3, thickness: number, depth = thickness): THREE.Mesh {
  tempDir.subVectors(to, from);
  const len = tempDir.length();
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(thickness, len, depth), material);
  mesh.position.copy(from).addScaledVector(tempDir, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, tempDir.normalize());
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function buildArm(
  parent: THREE.Object3D,
  palette: TeamPalette,
  side: -1 | 1,
  hand: THREE.Vector3,
  elbowBias: THREE.Vector3,
  armband: boolean,
): void {
  const shoulder = new THREE.Vector3(side * 0.29, 0.02, 0.0);
  const elbow = new THREE.Vector3().addVectors(shoulder, hand).multiplyScalar(0.5).add(elbowBias);
  addLimbSegment(parent, palette.jacket, shoulder, elbow, 0.135, 0.145);
  addLimbSegment(parent, palette.jacket, elbow, hand, 0.115, 0.12);
  // elbow pad / joint
  const j = new THREE.Mesh(new THREE.SphereGeometry(0.078, 8, 6), palette.vest);
  j.position.copy(elbow);
  j.castShadow = true;
  parent.add(j);
  // glove hand
  const handMesh = addBox(parent, palette.gloves, 0.095, 0.085, 0.105, hand.x, hand.y, hand.z);
  handMesh.rotation.x = side > 0 ? 0.35 : 0.15;
  // armband on upper arm (near shoulder)
  if (armband) {
    const bandPos = new THREE.Vector3().lerpVectors(shoulder, elbow, 0.32);
    tempDir.subVectors(elbow, shoulder);
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.085, 0.16), palette.accentEmissive);
    band.position.copy(bandPos);
    band.quaternion.setFromUnitVectors(UP, tempDir.normalize());
    band.castShadow = true;
    parent.add(band);
  }
  // shoulder pad
  const pad = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 6), palette.vest);
  pad.position.copy(shoulder);
  pad.scale.set(1.05, 0.9, 1.0);
  pad.castShadow = true;
  parent.add(pad);
}

export class CharacterVisual {
  readonly team: Team;
  readonly root = new THREE.Group();
  private readonly tilt = new THREE.Group();
  private readonly legL = new THREE.Group();
  private readonly legR = new THREE.Group();
  private readonly shinL = new THREE.Group();
  private readonly shinR = new THREE.Group();
  private readonly headGroup = new THREE.Group();
  private readonly aimGroup = new THREE.Group();
  private readonly armsGroup = new THREE.Group();
  private readonly bombPack = new THREE.Group();
  private weaponModel: THREE.Group | null = null;
  private weaponId: WeaponId | null = null;
  private walkPhase = 0;
  private moveBlend = 0;
  private deathBlend = 0;
  private headBob = 0;
  private flashLight: THREE.PointLight | null = null;

  constructor(scene: THREE.Scene, team: Team) {
    this.team = team;
    const p = getPalette(team);
    this.root.name = `character-${team}`;
    this.root.add(this.tilt);
    scene.add(this.root);

    // --- Pelvis & torso ------------------------------------------------------
    addBox(this.tilt, p.pants, 0.40, 0.23, 0.27, 0, 0.99, 0);
    addBox(this.tilt, p.dark, 0.43, 0.075, 0.30, 0, 1.065, 0); // belt
    addBox(this.tilt, p.dark, 0.09, 0.085, 0.06, 0.14, 1.065, -0.14, false); // belt pouch
    addBox(this.tilt, p.jacket, 0.47, 0.52, 0.29, 0, 1.32, 0);
    if (team === 'CT') {
      // Bulky plate carrier with pouches
      addBox(this.tilt, p.vest, 0.51, 0.39, 0.345, 0, 1.345, 0);
      addBox(this.tilt, p.dark, 0.13, 0.16, 0.06, -0.14, 1.21, -0.19, false);
      addBox(this.tilt, p.dark, 0.13, 0.16, 0.06, 0.0, 1.21, -0.195, false);
      addBox(this.tilt, p.dark, 0.13, 0.16, 0.06, 0.14, 1.21, -0.19, false);
      // shoulder straps
      addBox(this.tilt, p.dark, 0.09, 0.07, 0.34, -0.17, 1.545, 0, false);
      addBox(this.tilt, p.dark, 0.09, 0.07, 0.34, 0.17, 1.545, 0, false);
      // glowing ID patch on chest
      addBox(this.tilt, p.accentEmissive, 0.12, 0.045, 0.02, 0.13, 1.455, -0.18, false);
      addBox(this.tilt, p.accent, 0.3, 0.035, 0.02, 0, 1.10, -0.16, false);
    } else {
      // Chest rig, rolled sleeves & crossed straps
      addBox(this.tilt, p.vest, 0.43, 0.2, 0.325, 0, 1.3, 0, true);
      addBox(this.tilt, p.dark, 0.13, 0.12, 0.06, -0.13, 1.25, -0.18, false);
      addBox(this.tilt, p.dark, 0.13, 0.12, 0.06, 0.02, 1.25, -0.185, false);
      addBox(this.tilt, p.dark, 0.43, 0.045, 0.03, 0, 1.44, -0.158, false);
      addBox(this.tilt, p.accent, 0.1, 0.07, 0.02, 0.13, 1.52, -0.16, false);
      addBox(this.tilt, p.vest, 0.09, 0.2, 0.31, -0.2, 1.48, 0, false);
      addBox(this.tilt, p.vest, 0.09, 0.2, 0.31, 0.2, 1.48, 0, false);
      // red scarf / collar
      addBox(this.tilt, p.accent, 0.23, 0.05, 0.265, 0, 1.588, 0, false);
      addBox(this.tilt, p.accent, 0.07, 0.1, 0.035, -0.08, 1.54, -0.155, false);
    }

    // --- Neck & head ---------------------------------------------------------
    addBox(this.tilt, p.skin, 0.115, 0.1, 0.115, 0, 1.585, 0, false);
    this.headGroup.position.set(0, 1.6, 0);
    this.tilt.add(this.headGroup);
    this.buildHead(p);

    // --- Legs ----------------------------------------------------------------
    for (const side of [-1, 1] as const) {
      const leg = side < 0 ? this.legL : this.legR;
      const shin = side < 0 ? this.shinL : this.shinR;
      leg.position.set(side * 0.12, 0.95, 0);
      addBox(leg, p.pants, 0.185, 0.43, 0.21, 0, -0.215, 0);
      // thigh side pocket
      addBox(leg, p.vest, 0.07, 0.16, 0.15, side * 0.1, -0.22, 0, false);
      shin.position.set(0, -0.44, 0);
      leg.add(shin);
      addBox(shin, p.pants, 0.165, 0.41, 0.185, 0, -0.205, 0);
      if (team === 'CT') {
        addBox(shin, p.dark, 0.185, 0.14, 0.1, 0, -0.1, -0.075, false); // knee pad
        addBox(shin, p.vest, 0.15, 0.2, 0.04, 0, -0.22, -0.1, false); // shin guard
      }
      addBox(shin, p.boots, 0.18, 0.13, 0.31, 0, -0.435, -0.055);
      addBox(shin, p.dark, 0.19, 0.045, 0.32, 0, -0.485, -0.055, false); // sole
      this.tilt.add(leg);
    }

    // --- Aim group (arms + weapon pivot at shoulder height) -------------------
    this.aimGroup.position.set(0, 1.42, 0);
    this.aimGroup.add(this.armsGroup);
    this.tilt.add(this.aimGroup);

    // --- Bomb pack on back ---------------------------------------------------
    const pack = addBox(this.bombPack, new THREE.MeshStandardMaterial({ color: 0xb79b6a, roughness: 0.8 }), 0.3, 0.22, 0.1, 0, 1.32, 0.2);
    pack.castShadow = true;
    addBox(this.bombPack, p.dark, 0.33, 0.04, 0.115, 0, 1.36, 0.2, false);
    addBox(this.bombPack, new THREE.MeshStandardMaterial({ color: 0x17191c, roughness: 0.5 }), 0.12, 0.07, 0.03, 0.05, 1.28, 0.26, false);
    addBox(this.bombPack, new THREE.MeshStandardMaterial({ color: 0xe53b2d, emissive: 0xcc2014, emissiveIntensity: 1.6 }), 0.035, 0.035, 0.02, -0.08, 1.36, 0.265, false);
    this.bombPack.visible = false;
    this.tilt.add(this.bombPack);
  }

  private buildHead(p: TeamPalette): void {
    const head = addBox(this.headGroup, p.skin, 0.235, 0.255, 0.235, 0, 0.12, 0);
    // jaw / face mask
    if (this.team === 'CT') {
      // Rounded ballistic helmet + rim + visor
      addBox(this.headGroup, p.skin, 0.22, 0.2, 0.22, 0, 0.1, 0);
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.165, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), p.headGear);
      helmet.position.set(0, 0.15, 0.005);
      helmet.scale.set(1.0, 1.0, 1.08);
      helmet.castShadow = true;
      this.headGroup.add(helmet);
      addBox(this.headGroup, p.headGear, 0.28, 0.065, 0.29, 0, 0.12, 0.015, false); // helmet rim
      addBox(this.headGroup, p.dark, 0.23, 0.07, 0.06, 0, 0.12, -0.115, false); // visor frame
      addBox(this.headGroup, p.visor, 0.19, 0.042, 0.025, 0, 0.121, -0.145, false); // glowing visor
      addBox(this.headGroup, p.headGear, 0.06, 0.03, 0.06, 0, 0.27, 0.01, false); // helmet top
      addBox(this.headGroup, p.dark, 0.1, 0.07, 0.06, 0, 0.065, -0.11, false); // chin guard
    } else {
      // Head wrap / balaclava and red headband
      addBox(this.headGroup, p.headGear, 0.25, 0.14, 0.25, 0, 0.15, 0.005, false); // cap wrap
      addBox(this.headGroup, p.headGear, 0.235, 0.085, 0.24, 0, 0.055, 0.0, false); // face wrap
      addBox(this.headGroup, p.skin, 0.21, 0.055, 0.03, 0, 0.118, -0.115, false); // eye slit skin
      addBox(this.headGroup, p.dark, 0.2, 0.03, 0.02, 0, 0.118, -0.132, false); // sunglasses
      // red headband wraps around
      addBox(this.headGroup, p.accent, 0.254, 0.04, 0.254, 0, 0.2, 0.0, false);
      addBox(this.headGroup, p.accent, 0.065, 0.03, 0.04, 0.115, 0.19, 0.115, false); // knot tail
      // headset
      addBox(this.headGroup, p.dark, 0.035, 0.08, 0.07, -0.13, 0.12, 0.0, false);
    }
    void head;
  }

  private rebuildArms(category: 'rifle' | 'sniper' | 'pistol' | 'melee'): void {
    while (this.armsGroup.children.length > 0) {
      const c = this.armsGroup.children.pop()!;
      this.disposeObject(c);
    }
    const p = getPalette(this.team);
    const rightElbowBias = new THREE.Vector3(0.07, -0.1, 0.02);
    const leftElbowBias = new THREE.Vector3(-0.08, -0.11, 0.02);
    if (category === 'pistol') {
      buildArm(this.armsGroup, p, 1, new THREE.Vector3(0.055, -0.115, -0.27), rightElbowBias, false);
      buildArm(this.armsGroup, p, -1, new THREE.Vector3(-0.04, -0.15, -0.25), leftElbowBias, true);
    } else if (category === 'melee') {
      buildArm(this.armsGroup, p, 1, new THREE.Vector3(0.12, -0.08, -0.29), rightElbowBias, false);
      buildArm(this.armsGroup, p, -1, new THREE.Vector3(-0.19, -0.12, -0.26), leftElbowBias, true);
    } else {
      const reach = category === 'sniper' ? -0.6 : -0.52;
      buildArm(this.armsGroup, p, 1, new THREE.Vector3(0.08, -0.11, -0.29), rightElbowBias, false);
      buildArm(this.armsGroup, p, -1, new THREE.Vector3(-0.035, -0.045, reach), leftElbowBias, true);
    }
  }

  private disposeObject(obj: THREE.Object3D): void {
    obj.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
    });
  }

  setWeapon(id: WeaponId | null): void {
    if (this.weaponId === id) return;
    this.weaponId = id;
    if (this.weaponModel) {
      this.aimGroup.remove(this.weaponModel);
      this.weaponModel = null;
    }
    if (!id) return;
    const def = WEAPONS[id];
    this.rebuildArms(def.category);
    const model = buildWeaponModel(id);
    model.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) o.castShadow = true;
    });
    const anchor = new THREE.Vector3();
    if (def.category === 'pistol') anchor.set(0.025, -0.095, -0.31);
    else if (def.category === 'melee') anchor.set(0.12, -0.075, -0.33);
    else if (def.category === 'sniper') anchor.set(0.1, -0.06, -0.33);
    else anchor.set(0.1, -0.075, -0.32);
    model.position.copy(anchor);
    if (def.category === 'melee') model.rotation.set(-0.15, 0.2, -0.25);
    this.weaponModel = model;
    this.aimGroup.add(model);
  }

  setBombVisible(visible: boolean): void {
    this.bombPack.visible = visible;
  }

  getMuzzleWorld(target = new THREE.Vector3()): THREE.Vector3 {
    if (this.weaponModel) {
      const muzzle = this.weaponModel.getObjectByName('muzzle');
      if (muzzle) return muzzle.getWorldPosition(target);
    }
    return this.root.getWorldPosition(target);
  }

  flashMuzzle(): void {
    if (!this.flashLight) {
      this.flashLight = new THREE.PointLight(0xffc477, 0, 8, 2);
      this.root.add(this.flashLight);
      this.flashLight.position.set(0, 1.4, -0.8);
    }
    this.flashLight.intensity = 12;
  }

  resetForRound(): void {
    this.root.visible = true;
    this.tilt.rotation.set(0, 0, 0);
    this.tilt.position.set(0, 0, 0);
    this.deathBlend = 0;
    this.moveBlend = 0;
    this.walkPhase = 0;
    this.headGroup.rotation.set(0, 0, 0);
    this.aimGroup.rotation.set(0, 0, 0);
    this.bombPack.visible = false;
    if (this.flashLight) this.flashLight.intensity = 0;
  }

  setPose(x: number, y: number, z: number, yaw: number, pitch: number): void {
    this.root.position.set(x, y, z);
    this.root.rotation.y = yaw;
    this.aimGroup.rotation.x = pitch;
    this.headGroup.rotation.x = pitch * 0.55;
  }

  update(dt: number, moveSpeedNorm: number, alive: boolean): void {
    if (this.flashLight && this.flashLight.intensity > 0) {
      this.flashLight.intensity = Math.max(0, this.flashLight.intensity - dt * 90);
    }
    if (!alive) {
      this.deathBlend = Math.min(1, this.deathBlend + dt * 3.2);
      const e = 1 - (1 - this.deathBlend) * (1 - this.deathBlend);
      // Fall backwards around the feet pivot
      this.tilt.rotation.x = e * 1.42;
      this.tilt.position.y = -e * 0.05;
      this.tilt.position.z = e * 0.22;
      this.legL.rotation.x = damp(this.legL.rotation.x, 0.25, 8, dt);
      this.legR.rotation.x = damp(this.legR.rotation.x, -0.15, 8, dt);
      this.shinL.rotation.x = damp(this.shinL.rotation.x, -0.3, 8, dt);
      this.shinR.rotation.x = damp(this.shinR.rotation.x, -0.1, 8, dt);
      return;
    }
    // Alive idle/walk animation
    if (this.deathBlend > 0) {
      this.deathBlend = 0;
      this.tilt.rotation.x = 0;
      this.tilt.position.set(0, 0, 0);
    }
    const speed = Math.min(1, moveSpeedNorm);
    this.moveBlend = damp(this.moveBlend, speed > 0.08 ? 1 : 0, 10, dt);
    const prev = this.walkPhase;
    this.walkPhase += dt * (5.2 + speed * 4.6) * (speed > 0.05 ? 1 : 0);
    void prev;
    const amp = 0.68 * this.moveBlend * Math.max(0.35, speed);
    const s = Math.sin(this.walkPhase);
    const c = Math.cos(this.walkPhase);
    this.legL.rotation.x = s * amp;
    this.legR.rotation.x = -s * amp;
    // knee bends when leg swings forward / lifts
    this.shinL.rotation.x = -Math.max(0, Math.sin(this.walkPhase + 0.7)) * amp * 1.25;
    this.shinR.rotation.x = -Math.max(0, Math.sin(this.walkPhase + Math.PI + 0.7)) * amp * 1.25;
    this.headBob = Math.abs(c) * 0.022 * this.moveBlend * speed;
    this.tilt.position.y = this.headBob;
    // subtle torso/weapon sway while running
    const sway = Math.sin(this.walkPhase) * 0.035 * this.moveBlend * speed;
    this.aimGroup.position.x = sway * 0.5;
    this.aimGroup.rotation.z = -sway * 0.3;
  }
}

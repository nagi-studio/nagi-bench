import * as THREE from 'three';
import { Team, WeaponId } from './types';

interface ViewmodelEntry {
  group: THREE.Group;
  muzzlePos: THREE.Vector3;
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
  magMesh?: THREE.Object3D;
  c4Led?: THREE.Mesh;
}

export class FirstPersonViewmodel {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  private readonly holder: THREE.Group;
  private readonly entries: Record<WeaponId, ViewmodelEntry>;
  private readonly muzzleFlash: THREE.Mesh;
  private readonly muzzleLight: THREE.PointLight;
  private activeId: WeaponId = 'glock';
  private recoilKick = 0;
  private recoilRot = 0;
  private swayX = 0;
  private swayY = 0;
  private slashTimer = 0;
  private handMats: THREE.MeshStandardMaterial[] = [];

  constructor(aspect: number) {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, aspect, 0.05, 10);

    // Clean dedicated studio lighting so weapon viewmodel always reads sharply
    const hemi = new THREE.HemisphereLight(0xfff4df, 0x6b5b4a, 1.35);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0d1, 1.55);
    key.position.set(2.5, 4.0, 2.0);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x9fc2e8, 0.55);
    rim.position.set(-2.5, 1.2, -1.5);
    this.scene.add(rim);

    this.holder = new THREE.Group();
    this.scene.add(this.holder);

    this.entries = {
      ak47: this.buildAK47(),
      m4a4: this.buildM4A4(),
      awp: this.buildAWP(),
      glock: this.buildGlock(),
      usp: this.buildUSP(),
      deagle: this.buildDeagle(),
      knife: this.buildKnife(),
      c4: this.buildC4(),
    };

    (Object.keys(this.entries) as WeaponId[]).forEach((id) => {
      const e = this.entries[id];
      e.group.visible = false;
      this.holder.add(e.group);
    });
    this.entries[this.activeId].group.visible = true;

    // Muzzle flash geometry + light
    const flashGeo = new THREE.OctahedronGeometry(0.085, 0);
    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffd570,
      transparent: true,
      opacity: 0.94,
    });
    this.muzzleFlash = new THREE.Mesh(flashGeo, flashMat);
    this.muzzleFlash.visible = false;
    this.holder.add(this.muzzleFlash);

    this.muzzleLight = new THREE.PointLight(0xffb454, 0, 3.5);
    this.holder.add(this.muzzleLight);
  }

  public setAspect(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  public setTeamGloves(team: Team): void {
    const col = team === 'CT' ? 0x2e4560 : 0x7d583d;
    for (const m of this.handMats) m.color.setHex(col);
  }

  private addHands(g: THREE.Group, leftPos: [number, number, number], rightPos: [number, number, number]): void {
    const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x2e4560, roughness: 0.85 });
    const gloveMat = new THREE.MeshStandardMaterial({ color: 0x222528, roughness: 0.72 });
    this.handMats.push(sleeveMat);

    // Right arm/hand gripping rear
    const rArm = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.08, 0.34), sleeveMat);
    rArm.position.set(rightPos[0] + 0.05, rightPos[1] - 0.06, rightPos[2] + 0.16);
    rArm.rotation.set(0.28, -0.22, 0);
    g.add(rArm);
    const rGlove = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.074, 0.095), gloveMat);
    rGlove.position.set(rightPos[0], rightPos[1], rightPos[2]);
    g.add(rGlove);

    // Left arm/hand supporting front
    const lArm = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.36), sleeveMat);
    lArm.position.set(leftPos[0] - 0.11, leftPos[1] - 0.07, leftPos[2] + 0.14);
    lArm.rotation.set(0.22, 0.56, 0);
    g.add(lArm);
    const lGlove = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.068, 0.095), gloveMat);
    lGlove.position.set(leftPos[0], leftPos[1], leftPos[2]);
    g.add(lGlove);
  }

  private mats() {
    return {
      dark: new THREE.MeshStandardMaterial({ color: 0x202327, roughness: 0.38, metalness: 0.72 }),
      steel: new THREE.MeshStandardMaterial({ color: 0x4b5159, roughness: 0.3, metalness: 0.8 }),
      chrome: new THREE.MeshStandardMaterial({ color: 0xd0d6dc, roughness: 0.18, metalness: 0.92 }),
      wood: new THREE.MeshStandardMaterial({ color: 0x874e26, roughness: 0.74, metalness: 0.05 }),
      woodDark: new THREE.MeshStandardMaterial({ color: 0x62371a, roughness: 0.78 }),
      olive: new THREE.MeshStandardMaterial({ color: 0x4c6139, roughness: 0.62, metalness: 0.08 }),
      accent: new THREE.MeshStandardMaterial({ color: 0xd64a32, roughness: 0.5 }),
    };
  }

  private addBox(g: THREE.Group, w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z);
    g.add(mesh);
    return mesh;
  }

  private buildAK47(): ViewmodelEntry {
    const g = new THREE.Group();
    const m = this.mats();
    this.addBox(g, 0.056, 0.088, 0.34, m.steel, 0, 0, -0.08); // receiver
    this.addBox(g, 0.058, 0.025, 0.32, m.dark, 0, 0.048, -0.07); // dust cover
    this.addBox(g, 0.052, 0.078, 0.24, m.wood, 0, -0.018, 0.18); // iconic wood stock
    this.addBox(g, 0.05, 0.062, 0.23, m.wood, 0, -0.002, -0.35); // wood handguard
    this.addBox(g, 0.046, 0.032, 0.21, m.woodDark, 0, 0.038, -0.34); // upper handguard
    this.addBox(g, 0.022, 0.022, 0.28, m.dark, 0, 0.016, -0.60); // barrel
    this.addBox(g, 0.02, 0.02, 0.16, m.steel, 0, 0.042, -0.49); // gas tube
    this.addBox(g, 0.012, 0.042, 0.018, m.dark, 0, 0.048, -0.71); // front sight post
    const mag = this.addBox(g, 0.038, 0.185, 0.072, m.woodDark, 0, -0.115, -0.17);
    mag.rotation.x = 0.28;
    const grip = this.addBox(g, 0.042, 0.095, 0.048, m.wood, 0, -0.075, 0.02);
    grip.rotation.x = -0.22;
    this.addHands(g, [-0.01, -0.04, -0.36], [0.01, -0.08, 0.04]);
    return {
      group: g,
      muzzlePos: new THREE.Vector3(0.24, -0.18, -1.16),
      basePos: new THREE.Vector3(0.24, -0.21, -0.42),
      baseRot: new THREE.Euler(0.01, 0.03, 0),
      magMesh: mag,
    };
  }

  private buildM4A4(): ViewmodelEntry {
    const g = new THREE.Group();
    const m = this.mats();
    this.addBox(g, 0.056, 0.092, 0.34, m.dark, 0, 0, -0.08);
    this.addBox(g, 0.05, 0.082, 0.24, m.dark, 0, -0.01, 0.19); // stock
    this.addBox(g, 0.054, 0.068, 0.28, m.steel, 0, 0.008, -0.37); // quad rail
    this.addBox(g, 0.02, 0.02, 0.26, m.dark, 0, 0.01, -0.62); // barrel
    this.addBox(g, 0.018, 0.028, 0.03, m.accent, 0, 0.058, -0.08); // red dot lens tint
    this.addBox(g, 0.034, 0.044, 0.09, m.dark, 0, 0.064, -0.09); // holographic sight frame
    this.addBox(g, 0.012, 0.038, 0.02, m.steel, 0, 0.045, -0.51); // front iron sight
    const mag = this.addBox(g, 0.036, 0.165, 0.062, m.steel, 0, -0.11, -0.18);
    mag.rotation.x = 0.14;
    this.addHands(g, [-0.01, -0.04, -0.36], [0.01, -0.08, 0.04]);
    return {
      group: g,
      muzzlePos: new THREE.Vector3(0.24, -0.18, -1.16),
      basePos: new THREE.Vector3(0.24, -0.21, -0.42),
      baseRot: new THREE.Euler(0.01, 0.025, 0),
      magMesh: mag,
    };
  }

  private buildAWP(): ViewmodelEntry {
    const g = new THREE.Group();
    const m = this.mats();
    this.addBox(g, 0.062, 0.095, 0.56, m.olive, 0, -0.015, -0.12);
    this.addBox(g, 0.058, 0.085, 0.26, m.olive, 0, -0.02, 0.24);
    this.addBox(g, 0.024, 0.024, 0.56, m.dark, 0, 0.022, -0.66); // long barrel
    this.addBox(g, 0.034, 0.034, 0.06, m.steel, 0, 0.022, -0.94); // muzzle brake
    this.addBox(g, 0.044, 0.044, 0.28, m.dark, 0, 0.082, -0.18); // scope tube
    this.addBox(g, 0.062, 0.062, 0.05, m.steel, 0, 0.082, -0.32); // front bell
    this.addBox(g, 0.048, 0.048, 0.05, m.dark, 0, 0.082, -0.04); // rear eyepiece
    this.addBox(g, 0.016, 0.016, 0.07, m.chrome, 0.048, 0.02, -0.02); // bolt handle
    const mag = this.addBox(g, 0.042, 0.1, 0.068, m.dark, 0, -0.09, -0.2);
    this.addHands(g, [-0.01, -0.05, -0.38], [0.02, -0.08, 0.04]);
    return {
      group: g,
      muzzlePos: new THREE.Vector3(0.24, -0.18, -1.36),
      basePos: new THREE.Vector3(0.24, -0.22, -0.44),
      baseRot: new THREE.Euler(0.01, 0.02, 0),
      magMesh: mag,
    };
  }

  private buildGlock(): ViewmodelEntry {
    const g = new THREE.Group();
    const m = this.mats();
    this.addBox(g, 0.038, 0.054, 0.21, m.steel, 0, 0.02, -0.08);
    this.addBox(g, 0.036, 0.025, 0.2, m.dark, 0, -0.012, -0.075);
    const mag = this.addBox(g, 0.034, 0.105, 0.048, m.dark, 0, -0.062, 0.0);
    mag.rotation.x = -0.2;
    this.addHands(g, [-0.04, -0.055, -0.03], [0.01, -0.06, 0.01]);
    return {
      group: g,
      muzzlePos: new THREE.Vector3(0.22, -0.17, -0.62),
      basePos: new THREE.Vector3(0.22, -0.2, -0.42),
      baseRot: new THREE.Euler(0, 0.02, 0),
      magMesh: mag,
    };
  }

  private buildUSP(): ViewmodelEntry {
    const g = new THREE.Group();
    const m = this.mats();
    this.addBox(g, 0.04, 0.056, 0.22, m.dark, 0, 0.02, -0.08);
    this.addBox(g, 0.038, 0.018, 0.19, m.steel, 0, 0.045, -0.08);
    // Iconic USP-S suppressor!
    const sup = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.19, 10), m.dark);
    sup.rotation.x = Math.PI / 2;
    sup.position.set(0, 0.026, -0.28);
    g.add(sup);
    const mag = this.addBox(g, 0.034, 0.108, 0.046, m.dark, 0, -0.062, 0.0);
    mag.rotation.x = -0.18;
    this.addHands(g, [-0.04, -0.055, -0.03], [0.01, -0.06, 0.01]);
    return {
      group: g,
      muzzlePos: new THREE.Vector3(0.22, -0.17, -0.78),
      basePos: new THREE.Vector3(0.22, -0.2, -0.42),
      baseRot: new THREE.Euler(0, 0.02, 0),
      magMesh: mag,
    };
  }

  private buildDeagle(): ViewmodelEntry {
    const g = new THREE.Group();
    const m = this.mats();
    // Bulky gleaming chrome Desert Eagle!
    this.addBox(g, 0.048, 0.068, 0.28, m.chrome, 0, 0.024, -0.11);
    this.addBox(g, 0.044, 0.022, 0.27, m.steel, 0, -0.015, -0.105);
    const mag = this.addBox(g, 0.04, 0.115, 0.055, m.dark, 0, -0.068, 0.0);
    mag.rotation.x = -0.22;
    this.addHands(g, [-0.04, -0.06, -0.03], [0.01, -0.065, 0.01]);
    return {
      group: g,
      muzzlePos: new THREE.Vector3(0.22, -0.16, -0.68),
      basePos: new THREE.Vector3(0.22, -0.2, -0.42),
      baseRot: new THREE.Euler(0, 0.02, 0),
      magMesh: mag,
    };
  }

  private buildKnife(): ViewmodelEntry {
    const g = new THREE.Group();
    const m = this.mats();
    this.addBox(g, 0.032, 0.038, 0.14, m.dark, 0, -0.02, 0.02); // handle
    this.addBox(g, 0.065, 0.016, 0.022, m.steel, 0, -0.01, -0.05); // crossguard
    const blade = this.addBox(g, 0.012, 0.044, 0.24, m.chrome, 0, 0.0, -0.17);
    blade.rotation.x = -0.06;
    const tip = this.addBox(g, 0.01, 0.026, 0.08, m.chrome, 0, 0.008, -0.31);
    tip.rotation.x = -0.22;
    this.addHands(g, [-0.14, -0.12, -0.06], [0.01, -0.03, 0.04]);
    return {
      group: g,
      muzzlePos: new THREE.Vector3(0.2, -0.2, -0.6),
      basePos: new THREE.Vector3(0.23, -0.22, -0.4),
      baseRot: new THREE.Euler(0.22, 0.42, -0.25),
    };
  }

  private buildC4(): ViewmodelEntry {
    const g = new THREE.Group();
    const packMat = new THREE.MeshStandardMaterial({ color: 0x726d52, roughness: 0.85 });
    const tapeMat = new THREE.MeshStandardMaterial({ color: 0x3b3830, roughness: 0.72 });
    const screenMat = new THREE.MeshBasicMaterial({ color: 0x16381b });
    const ledMat = new THREE.MeshBasicMaterial({ color: 0xff2222 });

    this.addBox(g, 0.22, 0.15, 0.1, packMat, 0, -0.02, -0.06);
    this.addBox(g, 0.23, 0.03, 0.11, tapeMat, 0, -0.02, -0.06);
    this.addBox(g, 0.09, 0.05, 0.015, screenMat, -0.04, 0.025, -0.112);
    const led = this.addBox(g, 0.022, 0.022, 0.018, ledMat, 0.065, 0.035, -0.112);
    this.addBox(g, 0.08, 0.065, 0.015, tapeMat, -0.03, -0.04, -0.112);
    this.addHands(g, [-0.12, -0.06, -0.04], [0.12, -0.06, -0.04]);
    return {
      group: g,
      muzzlePos: new THREE.Vector3(0, -0.2, -0.5),
      basePos: new THREE.Vector3(0.0, -0.22, -0.44),
      baseRot: new THREE.Euler(-0.35, 0, 0),
      c4Led: led,
    };
  }

  public triggerFire(weaponId: WeaponId): void {
    if (weaponId === 'knife') {
      this.slashTimer = 0.28;
      return;
    }
    this.recoilKick = weaponId === 'awp' ? 0.14 : weaponId === 'ak47' ? 0.075 : weaponId === 'deagle' ? 0.095 : 0.045;
    this.recoilRot = weaponId === 'awp' ? 0.24 : weaponId === 'ak47' ? 0.14 : weaponId === 'deagle' ? 0.19 : 0.08;
    const entry = this.entries[weaponId];
    this.muzzleFlash.position.copy(entry.muzzlePos);
    this.muzzleFlash.visible = true;
    const s = weaponId === 'awp' ? 1.55 : weaponId === 'ak47' ? 1.2 : weaponId === 'usp' ? 0.45 : 0.85;
    this.muzzleFlash.scale.set(s, s, s * 1.4);
    this.muzzleFlash.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    this.muzzleLight.position.copy(entry.muzzlePos);
    this.muzzleLight.intensity = weaponId === 'usp' ? 0.8 : 4.5;
  }

  public addLookSway(dx: number, dy: number): void {
    this.swayX = Math.max(-0.04, Math.min(0.04, this.swayX - dx * 0.00018));
    this.swayY = Math.max(-0.035, Math.min(0.035, this.swayY + dy * 0.00018));
  }

  public update(
    dt: number,
    weaponId: WeaponId,
    moveSpeed: number,
    walkPhase: number,
    reloading: boolean,
    reloadProgress: number,
    drawProgress: number, // 0..1 (1 = fully drawn)
    muzzleActive: boolean,
    scoped: boolean,
    timeSec: number
  ): void {
    if (weaponId !== this.activeId) {
      this.entries[this.activeId].group.visible = false;
      this.entries[weaponId].group.visible = true;
      this.activeId = weaponId;
    }

    const entry = this.entries[weaponId];
    entry.group.visible = !scoped;

    // Decay recoil & sway
    this.recoilKick *= Math.exp(-dt * 18);
    this.recoilRot *= Math.exp(-dt * 15);
    this.swayX *= Math.exp(-dt * 10);
    this.swayY *= Math.exp(-dt * 10);
    if (this.slashTimer > 0) this.slashTimer = Math.max(0, this.slashTimer - dt);

    // Muzzle flash visibility
    if (!muzzleActive || scoped) {
      this.muzzleFlash.visible = false;
      this.muzzleLight.intensity = 0;
    }

    // Walk bob
    const bobAmp = Math.min(1, moveSpeed / 6.5) * 0.014;
    const bobX = Math.cos(walkPhase) * bobAmp;
    const bobY = Math.abs(Math.sin(walkPhase)) * bobAmp * 1.25;

    // Draw drop
    const drawOffset = (1 - drawProgress) * -0.22;

    // Reload animation tilt + magazine slide out/in
    let relY = 0;
    let relRotZ = 0;
    let relRotX = 0;
    if (reloading) {
      const wave = Math.sin(reloadProgress * Math.PI);
      relY = -wave * 0.14;
      relRotZ = wave * 0.42;
      relRotX = -wave * 0.25;
      if (entry.magMesh) {
        const magDrop = reloadProgress < 0.7 ? Math.sin((reloadProgress / 0.7) * Math.PI) * 0.24 : 0;
        entry.magMesh.position.y = -0.11 - magDrop;
      }
    } else if (entry.magMesh && weaponId !== 'knife' && weaponId !== 'c4') {
      const baseMagY =
        weaponId === 'glock' || weaponId === 'usp'
          ? -0.062
          : weaponId === 'deagle'
          ? -0.068
          : weaponId === 'awp'
          ? -0.09
          : -0.11;
      entry.magMesh.position.y = baseMagY;
    }

    // Knife slash swing arc
    let slashX = 0;
    let slashRotY = 0;
    let slashRotZ = 0;
    if (this.slashTimer > 0) {
      const t = 1 - this.slashTimer / 0.28;
      const arc = Math.sin(t * Math.PI);
      slashX = -arc * 0.26;
      slashRotY = arc * 0.95;
      slashRotZ = arc * 0.65;
    }

    // C4 blinking LED
    if (entry.c4Led) {
      entry.c4Led.visible = Math.sin(timeSec * 10) > 0;
    }

    entry.group.position.set(
      entry.basePos.x + bobX + this.swayX + slashX,
      entry.basePos.y - bobY + this.swayY + drawOffset + relY,
      entry.basePos.z + this.recoilKick
    );
    entry.group.rotation.set(
      entry.baseRot.x + this.recoilRot + relRotX,
      entry.baseRot.y + slashRotY,
      entry.baseRot.z + relRotZ + slashRotZ
    );
  }
}

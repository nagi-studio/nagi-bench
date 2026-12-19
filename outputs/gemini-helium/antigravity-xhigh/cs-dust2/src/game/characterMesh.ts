import * as THREE from 'three';
import { CombatantState, Team, WeaponId } from './types';

export interface HumanoidRig {
  root: THREE.Group;
  bodyTilt: THREE.Group; // rotates on death
  pelvis: THREE.Group;
  torso: THREE.Group;
  headPivot: THREE.Group;
  leftArmPivot: THREE.Group;
  leftForearmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  rightForearmPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  leftShinPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  rightShinPivot: THREE.Group;
  weaponSocket: THREE.Group;
  weaponModels: Record<WeaponId, THREE.Group>;
  muzzleFlash: THREE.Mesh;
  c4Pack: THREE.Group;
  c4Led: THREE.Mesh;
  teammatePip: THREE.Mesh;
  currentWeaponId: WeaponId;
  flashMaterials: THREE.MeshStandardMaterial[];
}

function buildWorldWeaponMesh(id: WeaponId): THREE.Group {
  const g = new THREE.Group();
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x26292d, roughness: 0.42, metalness: 0.65 });
  const gunMetal = new THREE.MeshStandardMaterial({ color: 0x454a52, roughness: 0.35, metalness: 0.72 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x7c4824, roughness: 0.76, metalness: 0.05 });
  const olive = new THREE.MeshStandardMaterial({ color: 0x4b5c3b, roughness: 0.62, metalness: 0.1 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xc2c8ce, roughness: 0.22, metalness: 0.88 });
  const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    g.add(mesh);
    return mesh;
  };

  // Weapon points along -Z in local frame
  if (id === 'ak47') {
    box(0.055, 0.085, 0.34, darkMetal, 0, 0, -0.14); // receiver
    box(0.05, 0.075, 0.22, wood, 0, -0.02, 0.12); // wood stock
    box(0.048, 0.055, 0.22, wood, 0, 0.01, -0.36); // handguard
    box(0.024, 0.024, 0.26, gunMetal, 0, 0.018, -0.58); // barrel
    const mag = box(0.036, 0.17, 0.068, wood, 0, -0.11, -0.2); // iconic curved mag
    mag.rotation.x = 0.26;
    box(0.04, 0.09, 0.045, wood, 0, -0.07, -0.02); // grip
  } else if (id === 'm4a4') {
    box(0.056, 0.088, 0.32, darkMetal, 0, 0, -0.14);
    box(0.048, 0.078, 0.2, darkMetal, 0, 0, 0.12); // collapsible stock
    box(0.052, 0.062, 0.24, gunMetal, 0, 0.008, -0.38); // quad rail
    box(0.022, 0.022, 0.24, gunMetal, 0, 0.012, -0.6); // barrel
    box(0.035, 0.15, 0.058, darkMetal, 0, -0.1, -0.21); // mag
    box(0.036, 0.08, 0.04, darkMetal, 0, -0.07, -0.02); // grip
    box(0.028, 0.035, 0.08, darkMetal, 0, 0.06, -0.12); // carry optic
  } else if (id === 'awp') {
    box(0.062, 0.095, 0.56, olive, 0, -0.01, -0.16); // green thumbhole chassis
    box(0.056, 0.08, 0.22, olive, 0, -0.015, 0.18); // rear stock
    box(0.026, 0.026, 0.52, darkMetal, 0, 0.02, -0.68); // long sniper barrel
    box(0.042, 0.042, 0.26, darkMetal, 0, 0.078, -0.22); // scope tube
    box(0.056, 0.056, 0.04, gunMetal, 0, 0.078, -0.35); // scope lens bell
    box(0.044, 0.044, 0.04, darkMetal, 0, 0.078, -0.09); // scope eyepiece
    box(0.04, 0.095, 0.065, darkMetal, 0, -0.09, -0.23); // mag
  } else if (id === 'deagle') {
    box(0.042, 0.062, 0.24, chrome, 0, 0.02, -0.12); // heavy chrome slide
    box(0.036, 0.095, 0.05, darkMetal, 0, -0.055, -0.03); // grip
  } else if (id === 'usp') {
    box(0.036, 0.052, 0.19, darkMetal, 0, 0.018, -0.09);
    box(0.024, 0.024, 0.16, darkMetal, 0, 0.022, -0.25); // suppressor!
    box(0.032, 0.088, 0.042, darkMetal, 0, -0.048, -0.02);
  } else if (id === 'glock') {
    box(0.034, 0.048, 0.175, gunMetal, 0, 0.018, -0.085);
    box(0.03, 0.085, 0.042, darkMetal, 0, -0.045, -0.02);
  } else if (id === 'knife') {
    box(0.026, 0.032, 0.11, darkMetal, 0, 0, -0.04);
    box(0.008, 0.034, 0.16, chrome, 0, 0.005, -0.17);
  } else if (id === 'c4') {
    box(0.18, 0.12, 0.09, new THREE.MeshStandardMaterial({ color: 0x6b674f, roughness: 0.8 }), 0, 0, -0.1);
    box(0.08, 0.05, 0.02, new THREE.MeshStandardMaterial({ color: 0x202820, emissive: 0x114411, emissiveIntensity: 0.8 }), 0, 0.02, -0.145);
  }

  return g;
}

/**
 * Builds an articulated humanoid 3D character mesh (NO capsule/cylinder pillars!).
 * Distinct CT (navy/slate helmet + goggles + armor vest) vs T (desert tan + crimson headscarf/balaclava + tactical rig).
 */
export function createHumanoidRig(team: Team, isTeammate: boolean): HumanoidRig {
  const root = new THREE.Group();
  const bodyTilt = new THREE.Group();
  root.add(bodyTilt);

  const isCT = team === 'CT';

  // Team-differentiated palette readable from 50m across A Long!
  const uniformColor = isCT ? 0x2b3f57 : 0xa16a43;
  const pantsColor = isCT ? 0x24303e : 0x454a3d;
  const vestColor = isCT ? 0x465850 : 0x6b5b43;
  const skinColor = 0xc99c7b;
  const gearDark = 0x1f2328;
  const accentColor = isCT ? 0x4a82b5 : 0xbc3c2d;

  const uniformMat = new THREE.MeshStandardMaterial({ color: uniformColor, roughness: 0.84 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.88 });
  const vestMat = new THREE.MeshStandardMaterial({ color: vestColor, roughness: 0.78 });
  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.72 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x1e1d1b, roughness: 0.85 });
  const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.65 });
  const darkMat = new THREE.MeshStandardMaterial({ color: gearDark, roughness: 0.6 });

  const flashMaterials = [uniformMat, pantsMat, vestMat, skinMat, accentMat];

  const makeBox = (w: number, h: number, d: number, mat: THREE.Material) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  // ===== PELVIS / HIPS =====
  const pelvis = new THREE.Group();
  pelvis.position.set(0, 0.88, 0);
  bodyTilt.add(pelvis);

  const hipMesh = makeBox(0.32, 0.16, 0.21, pantsMat);
  pelvis.add(hipMesh);
  // Tactical belt + pouches
  const belt = makeBox(0.34, 0.055, 0.23, darkMat);
  belt.position.y = 0.05;
  pelvis.add(belt);
  const pouchL = makeBox(0.08, 0.09, 0.06, vestMat);
  pouchL.position.set(-0.12, 0.02, 0.115);
  pelvis.add(pouchL);
  const pouchR = makeBox(0.08, 0.09, 0.06, vestMat);
  pouchR.position.set(0.12, 0.02, 0.115);
  pelvis.add(pouchR);

  // ===== TORSO / CHEST =====
  const torso = new THREE.Group();
  torso.position.set(0, 0.08, 0);
  pelvis.add(torso);

  // Abdomen
  const abdomen = makeBox(0.3, 0.2, 0.19, uniformMat);
  abdomen.position.y = 0.1;
  torso.add(abdomen);
  // Upper chest
  const chest = makeBox(0.38, 0.32, 0.22, uniformMat);
  chest.position.y = 0.34;
  torso.add(chest);
  // Ballistic armor vest / chest rig
  const vest = makeBox(0.35, 0.31, 0.26, vestMat);
  vest.position.y = 0.31;
  torso.add(vest);
  // Shoulder strap / faction patches
  const patchL = makeBox(0.05, 0.09, 0.24, accentMat);
  patchL.position.set(-0.195, 0.43, 0);
  torso.add(patchL);
  const patchR = makeBox(0.05, 0.09, 0.24, accentMat);
  patchR.position.set(0.195, 0.43, 0);
  torso.add(patchR);

  // CT backpack / T ammo bandolier
  if (isCT) {
    const pack = makeBox(0.24, 0.26, 0.1, darkMat);
    pack.position.set(0, 0.32, 0.16);
    torso.add(pack);
  } else {
    const bandolier = makeBox(0.34, 0.08, 0.27, accentMat);
    bandolier.position.set(0, 0.42, 0);
    bandolier.rotation.z = 0.4;
    torso.add(bandolier);
  }

  // ===== C4 PACK (visible when carrying C4) =====
  const c4Pack = new THREE.Group();
  c4Pack.position.set(0, 0.32, 0.18);
  const c4Body = makeBox(0.22, 0.18, 0.1, new THREE.MeshStandardMaterial({ color: 0x726e4f, roughness: 0.78 }));
  c4Pack.add(c4Body);
  const c4LedMat = new THREE.MeshBasicMaterial({ color: 0xff2222 });
  const c4Led = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.025), c4LedMat);
  c4Led.position.set(0.05, 0.05, 0.052);
  c4Pack.add(c4Led);
  c4Pack.visible = false;
  torso.add(c4Pack);

  // ===== NECK & HEAD =====
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.52, 0);
  torso.add(headPivot);

  const neck = makeBox(0.12, 0.08, 0.12, isCT ? darkMat : skinMat);
  neck.position.y = 0.03;
  headPivot.add(neck);

  // Head cube (slightly sculpted proportions)
  const headMesh = makeBox(0.22, 0.24, 0.22, isCT ? darkMat : skinMat);
  headMesh.position.y = 0.18;
  headPivot.add(headMesh);

  if (isCT) {
    // Tactical ballistic helmet + blue-tinted visor goggles + earcomms
    const helmet = makeBox(0.27, 0.14, 0.27, new THREE.MeshStandardMaterial({ color: 0x2a3946, roughness: 0.55 }));
    helmet.position.set(0, 0.26, 0.01);
    headPivot.add(helmet);
    const helmetRim = makeBox(0.28, 0.045, 0.28, accentMat);
    helmetRim.position.set(0, 0.20, 0.01);
    headPivot.add(helmetRim);
    const goggles = makeBox(0.2, 0.075, 0.04, new THREE.MeshStandardMaterial({ color: 0x3b7ca8, roughness: 0.2, metalness: 0.6 }));
    goggles.position.set(0, 0.19, -0.115);
    headPivot.add(goggles);
    const earL = makeBox(0.045, 0.09, 0.09, darkMat);
    earL.position.set(-0.13, 0.17, 0);
    headPivot.add(earL);
    const earR = makeBox(0.045, 0.09, 0.09, darkMat);
    earR.position.set(0.13, 0.17, 0);
    headPivot.add(earR);
  } else {
    // T distinct crimson headscarf / keffiyeh wrap + dark sunglasses + beard/bandana
    const scarfTop = makeBox(0.26, 0.11, 0.26, accentMat);
    scarfTop.position.set(0, 0.27, 0.01);
    headPivot.add(scarfTop);
    const scarfTail = makeBox(0.16, 0.16, 0.06, accentMat);
    scarfTail.position.set(0, 0.12, 0.13);
    scarfTail.rotation.x = 0.25;
    headPivot.add(scarfTail);
    const mask = makeBox(0.23, 0.1, 0.12, new THREE.MeshStandardMaterial({ color: 0x2c2824, roughness: 0.9 }));
    mask.position.set(0, 0.11, -0.06);
    headPivot.add(mask);
    const shades = makeBox(0.18, 0.055, 0.03, new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.2, metalness: 0.7 }));
    shades.position.set(0, 0.2, -0.115);
    headPivot.add(shades);
  }

  // ===== ARMS (TWO-HANDED WEAPON STANCE) =====
  // Right arm (trigger arm)
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.23, 0.44, 0);
  torso.add(rightArmPivot);

  const rShoulder = makeBox(0.12, 0.12, 0.12, uniformMat);
  rightArmPivot.add(rShoulder);
  const rUpper = makeBox(0.1, 0.28, 0.1, uniformMat);
  rUpper.position.set(0, -0.14, 0);
  rightArmPivot.add(rUpper);

  const rightForearmPivot = new THREE.Group();
  rightForearmPivot.position.set(0, -0.27, 0);
  rightArmPivot.add(rightForearmPivot);

  const rFore = makeBox(0.09, 0.26, 0.09, isCT ? uniformMat : skinMat);
  rFore.position.set(0, -0.13, 0);
  rightForearmPivot.add(rFore);
  const rHand = makeBox(0.085, 0.085, 0.095, darkMat); // tactical glove
  rHand.position.set(0, -0.26, 0);
  rightForearmPivot.add(rHand);

  // Left arm (foregrip support arm)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.23, 0.44, 0);
  torso.add(leftArmPivot);

  const lShoulder = makeBox(0.12, 0.12, 0.12, uniformMat);
  leftArmPivot.add(lShoulder);
  const lUpper = makeBox(0.1, 0.28, 0.1, uniformMat);
  lUpper.position.set(0, -0.14, 0);
  leftArmPivot.add(lUpper);

  const leftForearmPivot = new THREE.Group();
  leftForearmPivot.position.set(0, -0.27, 0);
  leftArmPivot.add(leftForearmPivot);

  const lFore = makeBox(0.09, 0.26, 0.09, isCT ? uniformMat : skinMat);
  lFore.position.set(0, -0.13, 0);
  leftForearmPivot.add(lFore);
  const lHand = makeBox(0.085, 0.085, 0.095, darkMat);
  lHand.position.set(0, -0.26, 0);
  leftForearmPivot.add(lHand);

  // Base firing pose: both arms raised forward holding weapon across chest!
  rightArmPivot.rotation.set(1.18, -0.18, 0.08);
  rightForearmPivot.rotation.set(0.32, 0, -0.08);
  leftArmPivot.rotation.set(1.1, 0.56, -0.12);
  leftForearmPivot.rotation.set(0.45, 0.18, 0.1);

  // ===== WEAPON SOCKET (mounted to torso aiming forward -Z so sightline matches crosshair!) =====
  const weaponSocket = new THREE.Group();
  weaponSocket.position.set(0.17, 0.36, -0.22);
  torso.add(weaponSocket);

  const weaponIds: WeaponId[] = ['ak47', 'm4a4', 'awp', 'glock', 'usp', 'deagle', 'knife', 'c4'];
  const weaponModels = {} as Record<WeaponId, THREE.Group>;
  for (const wid of weaponIds) {
    const wm = buildWorldWeaponMesh(wid);
    wm.visible = false;
    weaponSocket.add(wm);
    weaponModels[wid] = wm;
  }
  const initialWeapon: WeaponId = isCT ? 'usp' : 'glock';
  weaponModels[initialWeapon].visible = true;

  // Muzzle flash star
  const flashMat = new THREE.MeshBasicMaterial({
    color: 0xffd26a,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
  });
  const muzzleFlash = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), flashMat);
  muzzleFlash.position.set(0, 0.02, -0.78);
  muzzleFlash.visible = false;
  weaponSocket.add(muzzleFlash);

  // ===== LEGS (THIGH + SHIN + BOOT) =====
  const makeLeg = (side: -1 | 1) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.105, -0.06, 0);
    pelvis.add(legPivot);

    const thigh = makeBox(0.135, 0.41, 0.145, pantsMat);
    thigh.position.set(0, -0.2, 0);
    legPivot.add(thigh);
    // Knee pad
    const knee = makeBox(0.12, 0.11, 0.06, darkMat);
    knee.position.set(0, -0.4, -0.065);
    legPivot.add(knee);

    const shinPivot = new THREE.Group();
    shinPivot.position.set(0, -0.4, 0);
    legPivot.add(shinPivot);

    const shin = makeBox(0.12, 0.36, 0.13, pantsMat);
    shin.position.set(0, -0.18, 0);
    shinPivot.add(shin);

    const boot = makeBox(0.125, 0.11, 0.22, bootMat);
    boot.position.set(0, -0.37, -0.035);
    shinPivot.add(boot);

    return { legPivot, shinPivot };
  };

  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  // Subtle floating diamond ONLY for friendly teammates
  const pipMat = new THREE.MeshBasicMaterial({
    color: isCT ? 0x62b7ff : 0xffbe55,
    depthTest: true,
    transparent: true,
    opacity: 0.85,
  });
  const teammatePip = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), pipMat);
  teammatePip.position.set(0, 2.15, 0);
  teammatePip.visible = isTeammate;
  root.add(teammatePip);

  return {
    root,
    bodyTilt,
    pelvis,
    torso,
    headPivot,
    leftArmPivot,
    leftForearmPivot,
    rightArmPivot,
    rightForearmPivot,
    leftLegPivot: leftLeg.legPivot,
    leftShinPivot: leftLeg.shinPivot,
    rightLegPivot: rightLeg.legPivot,
    rightShinPivot: rightLeg.shinPivot,
    weaponSocket,
    weaponModels,
    muzzleFlash,
    c4Pack,
    c4Led,
    teammatePip,
    currentWeaponId: initialWeapon,
    flashMaterials,
  };
}

export function updateHumanoidRig(
  rig: HumanoidRig,
  actor: CombatantState,
  hasBomb: boolean,
  timeSec: number,
  showPip: boolean
): void {
  rig.root.position.set(actor.pos.x, actor.pos.y, actor.pos.z);
  rig.root.rotation.y = actor.yaw;

  // Update active world weapon mesh
  const activeId = actor.slots[actor.activeSlot]?.defId ?? 'knife';
  if (activeId !== rig.currentWeaponId) {
    rig.weaponModels[rig.currentWeaponId].visible = false;
    rig.weaponModels[activeId].visible = true;
    rig.currentWeaponId = activeId;
  }

  rig.c4Pack.visible = hasBomb && actor.isAlive;
  if (rig.c4Pack.visible) {
    rig.c4Led.visible = Math.sin(timeSec * 8) > 0.2;
  }

  rig.teammatePip.visible = showPip && actor.isAlive;
  if (rig.teammatePip.visible) {
    rig.teammatePip.rotation.y = timeSec * 2.2;
    rig.teammatePip.position.y = 2.16 - actor.crouchAmount * 0.42 + Math.sin(timeSec * 3.5) * 0.04;
  }

  // Hit flash tint
  const flash = actor.hitFlashTimer > 0;
  for (const m of rig.flashMaterials) {
    m.emissive.setHex(flash ? 0x551818 : 0x000000);
    m.emissiveIntensity = flash ? 1.0 : 0.0;
  }

  if (!actor.isAlive) {
    const t = Math.min(1, actor.deathTimer / 0.45);
    const ease = 1 - (1 - t) * (1 - t);
    rig.bodyTilt.rotation.x = ease * actor.deathDir * (Math.PI * 0.48);
    rig.bodyTilt.position.y = ease * 0.14;
    rig.muzzleFlash.visible = false;
    return;
  }

  rig.bodyTilt.rotation.x = 0;
  rig.bodyTilt.position.y = 0;

  // Crouch lowering & knee bend
  const crouch = actor.crouchAmount;
  rig.pelvis.position.y = 0.88 - crouch * 0.34;
  rig.torso.rotation.x = -crouch * 0.22;

  // Head & weapon socket track pitch smoothly
  const pitchClamp = Math.max(-0.65, Math.min(0.65, actor.pitch));
  rig.headPivot.rotation.x = pitchClamp * 0.72;
  rig.weaponSocket.rotation.x = pitchClamp * 0.82;

  // Walk / run leg swing synchronized to horizontal speed
  const horizSpeed = Math.hypot(actor.vel.x, actor.vel.z);
  const moveBlend = Math.min(1, horizSpeed / 5.5);
  const swing = Math.sin(actor.walkPhase) * 0.62 * moveBlend;
  const kneeBend = Math.max(0, -Math.cos(actor.walkPhase)) * 0.42 * moveBlend;

  rig.leftLegPivot.rotation.x = swing + crouch * 0.65;
  rig.rightLegPivot.rotation.x = -swing + crouch * 0.65;
  rig.leftShinPivot.rotation.x = -kneeBend - crouch * 1.1;
  rig.rightShinPivot.rotation.x = -(Math.max(0, Math.cos(actor.walkPhase)) * 0.42 * moveBlend) - crouch * 1.1;

  // Subtle weapon recoil kickback
  const kick = actor.muzzleFlashTimer > 0 ? 0.065 : 0;
  rig.weaponSocket.position.z = -0.22 + kick;
  rig.rightArmPivot.rotation.x = 1.18 + pitchClamp * 0.68 - kick * 0.8;
  rig.leftArmPivot.rotation.x = 1.1 + pitchClamp * 0.68 - kick * 0.6;

  // Muzzle flash
  if (actor.muzzleFlashTimer > 0 && activeId !== 'knife' && activeId !== 'c4') {
    rig.muzzleFlash.visible = true;
    const muzzleZ = activeId === 'awp' ? -0.96 : activeId === 'ak47' || activeId === 'm4a4' ? -0.74 : -0.34;
    rig.muzzleFlash.position.set(0, 0.02, muzzleZ);
    rig.muzzleFlash.rotation.z = timeSec * 40;
    const s = activeId === 'awp' ? 1.5 : activeId === 'ak47' ? 1.2 : 0.85;
    rig.muzzleFlash.scale.setScalar(s);
  } else {
    rig.muzzleFlash.visible = false;
  }
}

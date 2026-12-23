import * as THREE from "three";
import { applyPose, float, lerpPose, type Pose } from "@agentbench/voxel-kit";
import type { World } from "../world";
import { delegateWorldPos } from "../world";
import { HATCH_FWD } from "../world";
import { DIR_BASE1, getSunDir } from "../sets/space";
import { T } from "../timeline";
import { clamp01, faceYaw, lerp, poseTrack, seg, smooth, syncToAnchor } from "../util";
import { ensureLeftGlove, placePropWorld, PROP_SCALE } from "./common";

/** ZBH smooth root position in space for any t in [189, 352]. */
export function zbhSpacePosAt(t: number, out = new THREE.Vector3()): THREE.Vector3 {
  const bobX = Math.sin(t * 0.21) * 0.25;
  const bobY = Math.cos(t * 0.17) * 0.2;
  out.set(bobX, 0.5 + bobY, -4.0 - Math.sin(t * 0.11) * 0.3);
  if (t >= T.zbhIgnite) {
    const dt = t - T.zbhIgnite;
    const dist = 0.42 * Math.pow(dt, 2.05); // accelerating away toward Base No.1
    out.addScaledVector(DIR_BASE1, dist);
  }
  return out;
}

/** ZBH body orientation Euler angles [x, y, z] at time t. */
export function zbhSpaceEulerAt(t: number): [number, number, number] {
  const zp = zbhSpacePosAt(t);
  const hatchDir = new THREE.Vector3(60, 68, -985).sub(zp);
  const yawToHatch = Math.atan2(hatchDir.x, hatchDir.z);
  const sd = getSunDir(t);
  const yawToSun = Math.atan2(sd.x, sd.z);

  let yaw = yawToHatch;
  let pitch = -0.22;
  let roll = Math.sin(t * 0.31) * 0.13;

  if (t >= T.suitSunTurn && t < T.scopeRaiseSpace) {
    const k = smooth(seg(t, T.suitSunTurn, T.suitSunTurn + 4.5)) * (1 - 0.35 * smooth(seg(t, 242.8, 245)));
    yaw = yawToHatch + (yawToSun - yawToHatch) * k * 0.62;
    pitch = lerp(-0.22, -0.06, k);
    roll = lerp(roll, 0.06, k);
  } else if (t >= T.scopeRaiseSpace && t < 259.0) {
    pitch = -0.1;
    roll *= 0.5;
  } else if (t >= 259.0 && t < 267.5) {
    const sunK = smooth(seg(t, T.sunHandTurn - 0.2, 263.5)) * (1 - smooth(seg(t, 264.3, 265.1)));
    // Turn torso slightly so right side (-X local) faces warm sun while keeping station ahead
    yaw = lerp(yawToHatch, yawToSun + 0.45, sunK * 0.5);
    pitch = lerp(-0.1, -0.04, smooth(seg(t, 259, 262)));
    roll *= 0.4;
  } else if (t >= 267.5 && t < T.zbhIgnite) {
    const tgt = delegateWorldPos(4, Math.min(t, 312.2));
    yaw = faceYaw(zp.x, zp.z, tgt.x, tgt.z);
    pitch = -0.06;
    roll *= 0.25;
  } else if (t >= T.zbhIgnite) {
    const k = smooth(seg(t, T.zbhIgnite, T.zbhIgnite + 2.2));
    const yawBase1 = Math.atan2(DIR_BASE1.x, DIR_BASE1.z);
    yaw = lerp(yawToHatch, yawBase1, k);
    pitch = lerp(-0.05, 1.2, k); // head-first forward flight: chest down, feet trailing
    roll = lerp(roll, 0.04, k);
  }
  return [pitch, yaw, roll];
}

/** Continuous limb pose for ZBH in space (pure function of t). */
export function zbhSpacePoseAt(w: World, t: number): Pose {
  const pos = zbhSpacePosAt(t);
  const f = float(t);
  const targetAim = t < 285.4 ? delegateWorldPos(4, t) : t < 289.05 ? delegateWorldPos(5, t) : delegateWorldPos(6, t);
  const dy = targetAim.y - (pos.y + 1.45);
  const elev = Math.atan2(dy, Math.hypot(targetAim.x - pos.x, targetAim.z - pos.z));
  const aimArmX = -Math.PI / 2 - elev;

  const scopeHold: Pose = {
    hips: f.hips,
    neck: [0.03, 0.02, 0],
    armR: [-1.56, 0.05, 0.06],
    armL: [-0.75 + Math.sin(t) * 0.05, 0.1, -0.2],
    legR: f.legR, legL: f.legL, lift: f.lift,
  };
  const relax: Pose = {
    hips: f.hips,
    neck: [0.1, Math.sin(t * 0.3) * 0.1, 0],
    armR: [-0.62 + Math.sin(t * 0.5) * 0.08, 0, 0.26],
    armL: [-0.48 + Math.cos(t * 0.45) * 0.08, 0, -0.3],
    legR: f.legR, legL: f.legL, lift: f.lift,
  };

  if (t < T.scopeRaiseSpace) return relax;
  if (t < 259.0) return lerpPose(relax, scopeHold, smooth(seg(t, T.scopeRaiseSpace, T.scopeRaiseSpace + 1.3)));

  if (t < 266.8) {
    return poseTrack([
      [259.0, scopeHold],
      [260.2, { neck: [0.12, 0.05, 0], armR: [-1.05, 0.1, 0.08], armL: [-1.15, -0.35, -0.1], legR: f.legR, legL: f.legL, lift: f.lift }],
      [261.2, { neck: [0.26, -0.18, 0], armR: [-1.22, -0.08, 0.08], armL: [-1.35, -0.58, -0.12], legR: f.legR, legL: f.legL, lift: f.lift }],
      [262.5, { neck: [0.28, -0.2, 0], armR: [-1.12, -0.12, 0.1], armL: [-1.3, -0.52, -0.12], legR: f.legR, legL: f.legL, lift: f.lift }],
      [263.2, { neck: [0.3, -0.24, 0], armR: [-1.02, -0.32, 0.2], armL: [-0.85, -0.25, -0.15], legR: f.legR, legL: f.legL, lift: f.lift }],
      [264.4, { neck: [0.32, -0.2, 0], armR: [-1.05, -0.25, 0.18], armL: [-0.6, 0, -0.2], legR: f.legR, legL: f.legL, lift: f.lift }],
      [264.9, { neck: [0.22, 0, 0], armR: [-0.42, 0.18, -0.12], armL: [-0.55, 0, -0.2], legR: f.legR, legL: f.legL, lift: f.lift }],
      [265.5, { neck: [0.06, -0.06, 0], armR: [-1.22, 0.02, 0.06], armL: [-1.38, 0.32, -0.1], legR: f.legR, legL: f.legL, lift: f.lift }],
      [266.2, { neck: [0.08, -0.05, 0], armR: [-1.2, -0.05, 0.06], armL: [-1.35, 0.22, -0.12], legR: f.legR, legL: f.legL, lift: f.lift }],
      [266.8, { neck: [0.05, 0, 0], armR: [-1.38, -0.04, 0.06], armL: [-1.38, -0.26, -0.14], legR: f.legR, legL: f.legL, lift: f.lift }],
    ], t);
  }

  const aimBase: Pose = {
    hips: [0, 0, 0],
    neck: [-elev * 0.85, 0.03, 0],
    armR: [aimArmX, 0.02, 0.05],
    armL: [-1.32 - elev * 0.6, -0.24, -0.18],
    legR: f.legR, legL: f.legL, lift: f.lift,
  };
  const kick = w.recoilKick(t, T.allSpaceShots);
  aimBase.armR![0] -= kick * 0.11;
  aimBase.neck![0] -= kick * 0.03;

  if (t >= T.mag1Out - 0.08 && t <= T.mag2In + 0.15) {
    const mc = Math.sin(seg(t, T.mag1Out - 0.08, T.mag2In + 0.15) * Math.PI);
    aimBase.armR![0] += mc * 0.32;
    aimBase.armL = [-1.05 + mc * 0.15, -0.15, -0.1];
  }
  if (t >= T.mag2Out - 0.05 && t <= T.mag3In + 0.1) {
    const mc = Math.sin(seg(t, T.mag2Out - 0.05, T.mag3In + 0.1) * Math.PI);
    aimBase.armR![0] += mc * 0.28;
    aimBase.armL = [-1.08, -0.16, -0.1];
  }

  if (t >= T.zbhIgnite) {
    const fly: Pose = {
      hips: [-0.05, 0, 0],
      neck: [-0.32, 0, 0], // look slightly toward camera / ahead while flying
      armR: [0.18, 0, 0.28], // pistol held loosely trailing at side
      armL: [0.28, 0, -0.28],
      legR: [0.06, 0, 0.05],
      legL: [-0.05, 0, -0.05],
      lift: 0,
    };
    return lerpPose({ ...f }, fly, smooth(seg(t, T.zbhIgnite, T.zbhIgnite + 1.8)));
  }

  if (t >= 292.5) {
    const watch = smooth(seg(t, 292.5, 295)) * (1 - 0.4 * smooth(seg(t, 324.5, 328)));
    return lerpPose(aimBase, {
      ...aimBase,
      armL: [-1.05, -0.18, -0.22],
      neck: [-elev * 0.85 + 0.02, 0.03, 0],
    }, watch);
  }
  if (t < T.scopeMountAim) {
    const fromPose: Pose = {
      neck: [0.05, 0, 0], armR: [-1.38, -0.04, 0.06], armL: [-1.38, -0.26, -0.14], legR: f.legR, legL: f.legL, lift: f.lift,
    };
    return lerpPose(fromPose, aimBase, smooth(seg(t, 266.8, T.scopeMountAim)));
  }
  return aimBase;
}

export function poseZbhAt(w: World, t: number): void {
  w.zbh.figure.root.position.copy(zbhSpacePosAt(t));
  w.zbh.figure.root.rotation.set(...zbhSpaceEulerAt(t));
  applyPose(w.zbh.figure, zbhSpacePoseAt(w, t));
  w.zbh.figure.root.updateMatrixWorld(true);
}

export function applyMatrixToObj(obj: THREE.Object3D, m: THREE.Matrix4): void {
  obj.visible = true;
  obj.matrixAutoUpdate = true;
  m.decompose(obj.position, obj.quaternion, obj.scale);
  obj.updateMatrix();
}

function pistolMatrixFromHand(w: World): THREE.Matrix4 {
  return new THREE.Matrix4().copy(w.zbh.figure.anchors.handR.matrixWorld).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.45));
}

function heldScopeState(w: World, side: "R" | "L"): { pos: THREE.Vector3; quat: THREE.Quaternion } {
  const anchor = side === "R" ? w.zbh.figure.anchors.handR : w.zbh.figure.anchors.handL;
  anchor.updateWorldMatrix(true, false);
  const m = new THREE.Matrix4().copy(anchor.matrixWorld).multiply(new THREE.Matrix4().makeTranslation(0, 0.35, 1.3));
  const pos = new THREE.Vector3(), quat = new THREE.Quaternion(), sc = new THREE.Vector3();
  m.decompose(pos, quat, sc);
  return { pos, quat };
}

/** Complete pure-time placement of pistol, scope, magazines, right glove, plus muzzle flashes in space. */
export function updateSpaceWeaponRig(w: World, t: number): void {
  ensureLeftGlove(w).visible = true;

  // Phase A: reference states at past event instants
  poseZbhAt(w, T.scopeRelease);
  const scopeReleaseHeld = heldScopeState(w, "R");
  const relScopeQuatBase = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.3, Math.atan2(HATCH_FWD.x, HATCH_FWD.z), 0.2));

  poseZbhAt(w, T.gloveOff);
  const gloveOffPos = w.zbh.figure.anchors.handR.getWorldPosition(new THREE.Vector3());

  poseZbhAt(w, T.drawGun + 0.6);
  const pocketRef1 = w.zbh.figure.anchors.hipR.getWorldPosition(new THREE.Vector3());
  poseZbhAt(w, T.drawGun + 0.8);
  const pocketRef2 = w.zbh.figure.anchors.hipR.getWorldPosition(new THREE.Vector3());

  poseZbhAt(w, T.mag1Out);
  const magEject1Ref = pistolMatrixFromHand(w).multiply(new THREE.Matrix4().makeTranslation(0, -1.25, -0.1));
  poseZbhAt(w, T.mag2Out);
  const mag2EjectRef = pistolMatrixFromHand(w).multiply(new THREE.Matrix4().makeTranslation(0, -1.25, -0.1));

  // Phase B: pose ZBH at CURRENT t and never mutate root/pose again below
  poseZbhAt(w, t);
  const rootScale = w.zbh.figure.root.scale.x;

  // Phase C: place props
  const kick = w.recoilKick(t, T.allSpaceShots);
  const pistolM = pistolMatrixFromHand(w).multiply(new THREE.Matrix4().makeRotationX(-kick * 0.13));
  w.pistol.group.visible = t >= T.drawGun;
  if (w.pistol.group.visible) applyMatrixToObj(w.pistol.group, pistolM);
  w.pistol.group.updateMatrixWorld(true);

  const inGripPos = new THREE.Vector3(0, -1.25, -0.1).applyMatrix4(pistolM);
  const inGripQuat = new THREE.Quaternion().setFromRotationMatrix(pistolM);

  // Scope
  if (t < T.scopeRaiseSpace) {
    const local = new THREE.Matrix4().makeTranslation(2.2, 18.5, 2.8)
      .multiply(new THREE.Matrix4().makeRotationZ(0.35))
      .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));
    applyMatrixToObj(w.scopeGroup, w.zbh.figure.root.matrixWorld.clone().multiply(local));
  } else if (t < T.scopeRelease) {
    syncToAnchor(w.scopeGroup, w.zbh.figure.anchors.handR, new THREE.Vector3(0, 0.35, 1.3));
    w.scopeGroup.visible = true;
  } else if (t < 266.8) {
    const drift = new THREE.Vector3(0.05, 0.035, -0.022);
    const floatPos = (tt: number) => scopeReleaseHeld.pos.clone().addScaledVector(drift, tt - T.scopeRelease).add(new THREE.Vector3(0, 0.03 * (tt - T.scopeRelease), 0));
    const floatQuat = (tt: number) => {
      const dt = tt - T.scopeRelease;
      return relScopeQuatBase.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(dt * 0.25, dt * 0.4, dt * 0.15)));
    };
    const handL = heldScopeState(w, "L");
    const scMul = rootScale / PROP_SCALE;
    if (t < 265.8) {
      placePropWorld(w.scopeGroup, floatPos(t), floatQuat(t), scMul);
    } else if (t < 266.3) {
      const u = smooth(seg(t, 265.8, 266.3));
      placePropWorld(w.scopeGroup, floatPos(t).lerp(handL.pos, u), floatQuat(t).slerp(handL.quat, u), scMul);
    } else {
      const u = smooth(seg(t, 266.3, 266.8));
      const mountPos = w.pistol.scopeMountPos.clone().applyMatrix4(pistolM);
      const mountQ = new THREE.Quaternion().setFromRotationMatrix(pistolM);
      placePropWorld(w.scopeGroup, handL.pos.clone().lerp(mountPos, u), handL.quat.clone().slerp(mountQ, u), scMul);
    }
  } else {
    const scopeM = pistolM.clone().multiply(new THREE.Matrix4().makeTranslation(w.pistol.scopeMountPos.x, w.pistol.scopeMountPos.y, w.pistol.scopeMountPos.z));
    applyMatrixToObj(w.scopeGroup, scopeM);
  }

  // Right outer glove
  if (t < T.gloveOff) {
    syncToAnchor(w.gloveR, w.zbh.figure.anchors.handR);
    w.gloveR.visible = true;
  } else {
    const dt = t - T.gloveOff;
    const pos = gloveOffPos.clone().add(new THREE.Vector3(-0.06, 0.05, 0.035).multiplyScalar(dt));
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(dt * 0.35, dt * 0.5, dt * 0.22));
    placePropWorld(w.gloveR, pos, q, rootScale / PROP_SCALE);
  }

  const hoverMagPos = (tt: number, idx: number): THREE.Vector3 => {
    const local = new THREE.Vector3(5.5 + idx * 2.4, 18.0 - idx * 2.0, 6.0 + idx * 1.5);
    return local.applyMatrix4(w.zbh.figure.root.matrixWorld).add(new THREE.Vector3(Math.sin(tt * 0.7 + idx) * 0.015, Math.cos(tt * 0.6 + idx) * 0.015, 0));
  };

  // mags[0]: initial loaded mag -> ejected at mag1Out
  if (t < T.mag1Out) {
    w.mags[0].visible = t >= T.drawGun;
    if (w.mags[0].visible) placePropWorld(w.mags[0], inGripPos, inGripQuat, rootScale / PROP_SCALE);
  } else {
    const baseP = new THREE.Vector3(), baseQ = new THREE.Quaternion(), baseS = new THREE.Vector3();
    magEject1Ref.decompose(baseP, baseQ, baseS);
    const dt = t - T.mag1Out;
    placePropWorld(w.mags[0], baseP.add(new THREE.Vector3(-0.09, 0.08, 0.04).multiplyScalar(dt)), baseQ.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(dt * 0.4, dt * 0.3, dt * 0.55))), 1);
  }

  // mags[1]: spare 1 -> inserted at mag2In -> ejected at mag2Out
  if (t < T.mag2In) {
    if (t >= T.drawGun) {
      const u = smooth(seg(t, T.drawGun + 0.05, T.drawGun + 0.8));
      const hover1 = hoverMagPos(t, 0);
      let pos = pocketRef1.clone().lerp(hover1, u);
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.2, t * 0.2, 0.3)).slerp(inGripQuat, seg(t, T.mag1Out, T.mag2In));
      if (t >= T.mag1Out) {
        const handP = heldScopeState(w, "L").pos;
        const uLoad = smooth(seg(t, T.mag1Out, T.mag2In));
        pos = hover1.clone().lerp(handP, smooth(seg(t, T.mag1Out - 0.25, T.mag1Out + 0.3))).lerp(inGripPos, uLoad * uLoad);
      }
      placePropWorld(w.mags[1], pos, q, rootScale / PROP_SCALE);
    }
  } else if (t < T.mag2Out) {
    placePropWorld(w.mags[1], inGripPos, inGripQuat, rootScale / PROP_SCALE);
  } else {
    const baseP = new THREE.Vector3(), baseQ = new THREE.Quaternion(), baseS = new THREE.Vector3();
    mag2EjectRef.decompose(baseP, baseQ, baseS);
    const dt = t - T.mag2Out;
    placePropWorld(w.mags[1], baseP.add(new THREE.Vector3(0.08, 0.095, -0.05).multiplyScalar(dt)), baseQ.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(dt * 0.5, -dt * 0.35, dt * 0.4))), 1);
  }

  // mags[2]: spare 2 -> inserted at mag3In
  if (t < T.mag3In) {
    if (t >= T.drawGun) {
      const u = smooth(seg(t, T.drawGun + 0.25, T.drawGun + 1.0));
      const hover2 = hoverMagPos(t, 1);
      let pos = pocketRef2.clone().lerp(hover2, u);
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.3, -t * 0.15, -0.2)).slerp(inGripQuat, seg(t, T.mag2Out, T.mag3In));
      if (t >= T.mag2Out) {
        const handP = heldScopeState(w, "L").pos;
        const uLoad = smooth(seg(t, T.mag2Out, T.mag3In));
        pos = hover2.clone().lerp(handP, 0.6).lerp(inGripPos, uLoad * uLoad);
      }
      placePropWorld(w.mags[2], pos, q, rootScale / PROP_SCALE);
    }
  } else {
    placePropWorld(w.mags[2], inGripPos, inGripQuat, rootScale / PROP_SCALE);
  }

  w.zbh.figure.root.updateMatrixWorld(true);
  w.pistol.group.updateMatrixWorld(true);
  w.scopeGroup.updateMatrixWorld(true);
}

export function headWorldOfDelegate(w: World, idx: number): THREE.Vector3 {
  w.delegates[idx].figure.root.updateMatrixWorld(true);
  return w.delegates[idx].figure.parts.head.getWorldPosition(new THREE.Vector3());
}

export function emitZbhJetTrail(w: World, t: number): void {
  if (t < T.zbhIgnite) return;
  const fx = w.space.fxGlow;
  w.zbh.figure.root.updateMatrixWorld(true);
  const packPos = w.zbh.figure.anchors.back.getWorldPosition(new THREE.Vector3());
  const now = packPos;
  const side = new THREE.Vector3().crossVectors(DIR_BASE1, new THREE.Vector3(0, 1, 0)).normalize();
  for (let k = 1; k <= 34; k++) {
    const pastT = t - k * 0.12;
    if (pastT < T.zbhIgnite) continue;
    const p = zbhSpacePosAt(pastT);
    const age = k / 34;
    const b = (1 - age) * 0.65;
    const spread = 0.12 + age * 0.55;
    fx.add(p.x + Math.sin(k * 1.7 + t) * spread, p.y + 0.15 + Math.cos(k * 2.3) * spread * 0.6, p.z + Math.cos(k * 1.3 + t) * spread, 0.22 + age * 0.55, b, b, b * 1.05);
  }
  if (t < T.zbhIgnite + 11) {
    for (let k = 0; k < 12; k++) {
      const d = k * 0.26;
      const p = now.clone().addScaledVector(DIR_BASE1, -d - 0.5);
      const b = (1 - k / 12) * 0.75;
      fx.add(p.x + Math.sin(k * 3 + t * 20) * 0.06, p.y + 0.18 + Math.cos(k * 5) * 0.06, p.z, 0.16 + k * 0.028, b, b * 0.96, b * 0.9);
    }
  }
}

export function hashDet(i: number, s: number): number {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

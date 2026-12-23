import type { Shot } from "@agentbench/cinematic-player";
import {
  THREE, makeShot, float, lerpPose,
  lerp, smooth, T,
  scopeCamera, ensureLeftGlove, type ShotSpec, type World, type FilmContext,
} from "./common";
import { applyPose as kitApplyPose } from "@agentbench/voxel-kit";
import {
  zbhSpacePosAt, updateSpaceWeaponRig, headWorldOfDelegate, emitZbhJetTrail, hashDet,
} from "./spaceRig";
import { delegateWorldPos, HATCH_FWD } from "../world";
import { getSunDir, DIR_BASE1 } from "../sets/space";

function headPosOf(w: World): THREE.Vector3 {
  return w.zbh.figure.parts.head.getWorldPosition(new THREE.Vector3());
}

export function buildSpaceShots(): Shot<FilmContext>[] {
  const specs: ShotSpec[] = [
    {
      id: "sp01", start: 189.0, end: 192.5, set: "space", exposure: 1.1,
      caption: "近地同步轨道 · 距黄河站五公里", captionStart: 189.4, captionEnd: 192.4,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        ensureLeftGlove(w).visible = true;
        updateSpaceWeaponRig(w, t);
        const k = smooth(Math.max(0, (t - 189.0) / 3.5));
        const zp = zbhSpacePosAt(t);
        w.placeCamera([zp.x - 2.2 + k * 0.8, zp.y + 1.2, zp.z + 6.0 - k * 0.5], [-42, 82, -1280], 42, -4 + k * 1.5);
      },
    },
    {
      id: "sp02", start: 192.5, end: 197.9, set: "space", exposure: 1.12,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        w.commuter.figure.root.visible = true;
        const uC = Math.max(0, Math.min(1, (t - 192.5) / (197.9 - 192.5)));
        const cx = lerp(-26, 64, uC);
        const cy = lerp(2.8, 22, uC);
        const cz = lerp(-14, -150, uC);
        w.commuter.figure.root.position.set(cx, cy, cz);
        w.commuter.figure.root.rotation.set(0.65, 1.1, -0.4);
        kitApplyPose(w.commuter.figure, float(t));
        for (let k = 1; k < 26; k++) {
          const uPast = uC - k * 0.012;
          if (uPast < 0) continue;
          const px = lerp(-26, 64, uPast);
          const py = lerp(2.8, 22, uPast);
          const pz = lerp(-14, -150, uPast);
          const b = (1 - k / 26) * 0.55;
          w.space.fxGlow.add(px, py - 0.4, pz + 1.2, 0.35 + k * 0.03, b, b, b);
        }
        w.placeCamera([-4.5, 2.4, 5.8], [2 + uC * 10, 4.0 + uC * 8, -48 - uC * 26], 40, 5);
      },
    },
    {
      id: "sp03", start: 197.9, end: 203.3, set: "space", exposure: 1.1,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        const zp = zbhSpacePosAt(t);
        const k = smooth((t - 197.9) / 5.4);
        w.placeCamera([zp.x + 2.4 - k * 0.6, zp.y - 1.2, zp.z + 4.2 - k * 0.7], [zp.x, zp.y + 1.2, zp.z], 32, 10);
      },
    },
    {
      id: "sp04", start: 203.3, end: 210.3, set: "space", exposure: 1.12,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        const head = headPosOf(w);
        const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(w.zbh.figure.root.quaternion);
        const camP = new THREE.Vector3(head.x + fwd.x * 2.1 + 0.7, head.y + 0.35, head.z + fwd.z * 2.1);
        w.faceLight.position.copy(camP).lerp(head, 0.35).add(new THREE.Vector3(-0.4, 0.4, 0));
        w.faceLight.intensity = 1.5;
        w.faceLight.color.setHex(0xffe2c0);
        w.placeCamera([camP.x, camP.y, camP.z], [head.x, head.y - 0.02, head.z], 27, -4);
      },
    },
    {
      id: "sp05", start: 210.3, end: 217.9, set: "space", exposure: 1.1,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        const zp = zbhSpacePosAt(t);
        const k = smooth((t - 210.3) / 7.6);
        w.placeCamera([zp.x + 2.6, zp.y + 2.8 + k * 0.4, zp.z + 6.2], [-680, -300, -900], 52, 4);
      },
    },
    {
      id: "sp06", start: 217.9, end: 224.3, set: "space", exposure: 1.12,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        const p = lerpPose(float(t), { neck: [-0.18, 0.1, 0], armR: [-0.45, 0, 0.5], armL: [-0.4, 0, -0.55], legR: [-0.25, 0, 0.14], legL: [-0.18, 0, -0.12], lift: 0 }, 0.65);
        kitApplyPose(w.zbh.figure, p);
        const zp = zbhSpacePosAt(t);
        const ang = lerp(0.4, 1.3, smooth((t - 217.9) / 6.4));
        const r = 4.2;
        w.placeCamera([zp.x + Math.sin(ang) * r, zp.y + 1.2, zp.z + Math.cos(ang) * r], [zp.x, zp.y + 1.15, zp.z], 33, 8);
      },
    },
    {
      id: "sp07", start: 224.3, end: 232.5, set: "space", exposure: 1.12,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        const zp = zbhSpacePosAt(t);
        const k = smooth((t - 224.3) / 8.2);
        w.placeCamera([zp.x - 1.7 + k * 0.6, zp.y - 2.8, zp.z + 3.1], [zp.x + 0.2, zp.y + 4.5, zp.z - 3.2], 42, -8);
      },
    },
    {
      id: "sp08", start: 232.5, end: 241.2, set: "space", exposure: 1.14,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "soft");
        updateSpaceWeaponRig(w, t);
        const head = headPosOf(w);
        const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(w.zbh.figure.root.quaternion);
        const k = smooth((t - 232.5) / 8.7);
        const sunH = getSunDir(t);
        const sunSide = new THREE.Vector3(sunH.x, 0, sunH.z).normalize();
        const camOff = fwd.clone().addScaledVector(sunSide, 0.65).normalize().multiplyScalar(lerp(2.2, 1.6, k));
        const camP = head.clone().add(camOff).add(new THREE.Vector3(0, 0.26, 0));
        w.faceLight.position.copy(camP).lerp(head, 0.4).addScaledVector(sunSide, 0.3);
        w.faceLight.intensity = 2.1;
        w.faceLight.color.setHex(0xffc98a);
        w.placeCamera([camP.x, camP.y, camP.z], [head.x, head.y, head.z], 25, -2);
      },
    },
    {
      id: "sp09", start: 241.2, end: 245.5, set: "space", exposure: 1.05,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        const sd = getSunDir(t);
        const target = sd.clone().multiplyScalar(18000);
        w.placeCamera([0, 0, 0], [target.x, target.y, target.z], lerp(32, 24, smooth((t - 241.2) / 4.3)), 0);
      },
    },
    {
      id: "sg1", start: 245.5, end: 248.5, set: "space", scope: true, scopeLabel: "倍率 16× · 气闸 A-04", exposure: 1.1,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const doorCenter = new THREE.Vector3(0, 0, 3).applyMatrix4(w.space.hatchGroup.matrixWorld);
        scopeCamera(w, doorCenter, 96, 13.5, 0.004, t);
      },
    },
    {
      id: "sg2", start: 248.5, end: 251.6, set: "space", scope: true, scopeLabel: "倍率 24× · 气闸灯", exposure: 1.1,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const lampWorld = new THREE.Vector3(8.2, 4.6, 3.6).applyMatrix4(w.space.hatchGroup.matrixWorld);
        const doorW = new THREE.Vector3(0, 1.5, 3).applyMatrix4(w.space.hatchGroup.matrixWorld);
        const tgt = lampWorld.clone().lerp(doorW, smooth(Math.max(0, (t - 249.8) / 1.7)));
        scopeCamera(w, tgt, 84, lerp(13, 11, smooth(Math.max(0, (t - 248.5) / 3.1))), 0.0028, t);
      },
    },
    {
      id: "sg3", start: 251.6, end: 255.5, set: "space", scope: true, scopeLabel: "倍率 12× · 散会合影", exposure: 1.12,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const centerW = new THREE.Vector3(0, -0.5, 13 + smooth((t - 251.6) / 3.9) * 8).applyMatrix4(w.space.hatchGroup.matrixWorld);
        scopeCamera(w, centerW, 125, lerp(20, 25, smooth((t - 251.6) / 3.9)), 0.0025, t, 2);
      },
    },
    {
      id: "sg4", start: 255.5, end: 259.0, set: "space", exposure: 1.12,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const c5 = delegateWorldPos(5, t);
        const sideVec = new THREE.Vector3().crossVectors(HATCH_FWD, new THREE.Vector3(0, 1, 0)).normalize();
        const camPos = c5.clone().addScaledVector(HATCH_FWD, 76).addScaledVector(sideVec, -26).add(new THREE.Vector3(0, 7.5, 0));
        const look = delegateWorldPos(12, t).clone().lerp(c5, 0.5).add(new THREE.Vector3(0, 0.6, 0));
        w.placeCamera([camPos.x, camPos.y, camPos.z], [look.x, look.y, look.z], 42, -3);
      },
    },
    {
      id: "pr1", start: 259.0, end: 261.2, set: "space", exposure: 1.14,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        const zp = zbhSpacePosAt(t);
        w.placeCamera([zp.x - 1.9, zp.y + 1.8, zp.z + 2.6], [zp.x, zp.y + 1.45, zp.z], 29, 5);
      },
    },
    {
      id: "pr2", start: 261.2, end: 263.0, set: "space", exposure: 1.15,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        const hpR = w.zbh.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
        const hpL = w.zbh.figure.anchors.handL.getWorldPosition(new THREE.Vector3());
        const midH = hpR.clone().lerp(hpL, 0.35);
        const yaw = w.zbh.figure.root.rotation.y;
        const rightSide = new THREE.Vector3(-Math.cos(yaw), 0, Math.sin(yaw));
        const fwdB = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
        const camP = midH.clone().addScaledVector(rightSide, 0.95).addScaledVector(fwdB, 0.85).add(new THREE.Vector3(0, 0.65, 0));
        w.placeCamera([camP.x, camP.y, camP.z], [midH.x, midH.y, midH.z], 31);
      },
    },
    {
      id: "pr3", start: 263.0, end: 264.6, set: "space", exposure: 1.15,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        const hp = w.zbh.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
        for (let k = 0; k < 18; k++) {
          const age = ((t - 263.0) * 0.9 + k / 18) % 1;
          const a = k * 2.4;
          const r = 0.04 + age * 0.12;
          const b = (1 - age) * 0.55;
          w.space.fxGlow.add(hp.x + Math.cos(a) * r, hp.y + (hashDet(k, 5) - 0.3) * 0.08 + age * 0.03, hp.z + Math.sin(a) * r, 0.01, b, b * 1.05, b * 1.2);
        }
        const yaw3 = w.zbh.figure.root.rotation.y;
        const rightSide3 = new THREE.Vector3(-Math.cos(yaw3), 0, Math.sin(yaw3));
        const fwd3 = new THREE.Vector3(Math.sin(yaw3), 0, Math.cos(yaw3));
        const camP3 = hp.clone().addScaledVector(rightSide3, 0.85).addScaledVector(fwd3, 0.7).add(new THREE.Vector3(0, 0.5, 0));
        w.placeCamera([camP3.x, camP3.y, camP3.z], [hp.x, hp.y, hp.z], 31);
      },
    },
    {
      id: "pr4", start: 264.6, end: 267.5, set: "space", exposure: 1.14,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        updateSpaceWeaponRig(w, t);
        const zp = zbhSpacePosAt(t);
        const focus = t < 265.5 ? new THREE.Vector3(zp.x - 0.3, zp.y + 1.0, zp.z + 0.1) : zp.clone().add(new THREE.Vector3(0, 1.45, 0));
        w.placeCamera([focus.x + 1.85, focus.y + 0.38, focus.z + 2.05], [focus.x, focus.y, focus.z], 30, -4);
      },
    },
    {
      id: "pr5", start: 267.5, end: 275.8, set: "space", scope: true, scopeLabel: "倍率 32× · 目标锁定", scopeRange: "5.0 km", exposure: 1.1,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const p1 = headWorldOfDelegate(w, 4);
        const p2 = headWorldOfDelegate(w, 5);
        const pStart = p1.clone().lerp(p2, 0.45).add(new THREE.Vector3(2.2, -1.5, 0));
        const lockU = smooth(Math.min(1, Math.max(0, (t - 267.5) / 2.7)));
        const target = pStart.lerp(p1, lockU);
        scopeCamera(w, target, 95, lerp(16, 6.8, smooth(Math.min(1, Math.max(0, (t - 267.5) / 4.0)))), 0.0014 * (1 - 0.75 * Math.min(1, Math.max(0, (t - 269) / 2.5))), t);
      },
    },
    {
      id: "pr6a", start: 275.8, end: 279.0, set: "space", exposure: 1.08,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        const zp = zbhSpacePosAt(t);
        const yaw = w.zbh.figure.root.rotation.y;
        const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
        const fwd = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
        const head = new THREE.Vector3(zp.x, zp.y + 1.5, zp.z);
        const camP = head.clone().addScaledVector(right, -1.65).addScaledVector(fwd, 0.85);
        w.placeCamera([camP.x, camP.y, camP.z], [head.x + fwd.x * 0.35, head.y + 0.05, head.z + fwd.z * 0.35], 27, 5);
      },
    },
    {
      id: "pr6b", start: 279.0, end: 282.5, set: "space", exposure: 1.1,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        const gripP = w.pistol.group.position;
        const pDir = new THREE.Vector3(0, 0, 1).applyQuaternion(w.pistol.group.quaternion);
        const sideP = new THREE.Vector3().crossVectors(pDir, new THREE.Vector3(0, 1, 0)).normalize();
        const camP = gripP.clone().addScaledVector(sideP, 1.05).addScaledVector(pDir, 0.08).add(new THREE.Vector3(0, 0.14, 0));
        const lookP = gripP.clone().add(new THREE.Vector3(0, 0.02, 0)).addScaledVector(pDir, 0.05);
        w.placeCamera([camP.x, camP.y, camP.z], [lookP.x, lookP.y, lookP.z], 30);
      },
    },
    {
      id: "sh1", start: 282.5, end: 285.4, set: "space", exposure: 1.08,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        w.updateGunshotFX(t, T.t1Shots, 0.075, true);
        w.space.fireflySprite.visible = false;
        const kick = w.recoilKick(t, T.t1Shots);
        const zp = zbhSpacePosAt(t);
        const yawS = w.zbh.figure.root.rotation.y;
        const fwdS = new THREE.Vector3(Math.sin(yawS), 0, Math.cos(yawS));
        const rightS = new THREE.Vector3(Math.cos(yawS), 0, -Math.sin(yawS));
        const camP = zp.clone().addScaledVector(fwdS, 2.2).addScaledVector(rightS, -2.0).add(new THREE.Vector3(0, 1.6, 0));
        const look = zp.clone().add(new THREE.Vector3(0, 1.35, 0)).addScaledVector(fwdS, 0.45);
        w.placeCamera([camP.x, camP.y, camP.z], [look.x, look.y, look.z], 34 + kick * 1.5);
      },
    },
    {
      id: "sh2", start: 285.4, end: 286.8, set: "space", exposure: 1.1,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        const hp = w.pistol.group.position;
        const pDir2 = new THREE.Vector3(0, 0, 1).applyQuaternion(w.pistol.group.quaternion);
        const sidePerp2 = new THREE.Vector3().crossVectors(pDir2, new THREE.Vector3(0, 1, 0)).normalize();
        const zp2 = zbhSpacePosAt(t);
        const outSign = sidePerp2.dot(hp.clone().sub(zp2)) >= 0 ? 1 : -1;
        const camP = hp.clone().addScaledVector(sidePerp2, outSign * 1.25).add(new THREE.Vector3(0, 0.32, 0)).addScaledVector(pDir2, -0.15);
        w.placeCamera([camP.x, camP.y, camP.z], [hp.x - 0.05, hp.y - 0.04, hp.z], 31);
      },
    },
    {
      id: "sh3", start: 286.8, end: 289.05, set: "space", exposure: 1.08,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        w.updateGunshotFX(t, T.t2Shots, 0.075, true);
        w.space.fireflySprite.visible = false;
        const kick = w.recoilKick(t, T.t2Shots);
        const zp = zbhSpacePosAt(t);
        const yaw = w.zbh.figure.root.rotation.y;
        const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
        const fwd = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
        const muzzleW = w.pistol.muzzle.getWorldPosition(new THREE.Vector3());
        const camP = muzzleW.clone().addScaledVector(right, -2.3).addScaledVector(fwd, -0.35).add(new THREE.Vector3(0, 0.12, 0));
        const look = muzzleW.clone().lerp(new THREE.Vector3(zp.x, zp.y + 1.45, zp.z), 0.55);
        w.placeCamera([camP.x, camP.y, camP.z], [look.x, look.y, look.z], 30 + kick * 0.8, -3);
      },
    },
    {
      id: "sh4", start: 289.05, end: 292.5, set: "space", exposure: 1.06,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        w.updateGunshotFX(t, T.t3Shots, 0.095, true);
        const zp = zbhSpacePosAt(t);
        const k = smooth((t - 289.05) / 3.45);
        w.placeCamera([zp.x - 46 + k * 3, zp.y + 10, zp.z + 92], [zp.x, zp.y + 1.2, zp.z - 6], 11, -2);
      },
    },
    {
      id: "fl1", start: 292.5, end: 297.0, set: "space", scope: true, scopeLabel: "倍率 32× · 弹道飞行中", scopeRange: "5.0 km", exposure: 1.1,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const t1 = headWorldOfDelegate(w, 4);
        const t2 = headWorldOfDelegate(w, 5);
        const t3 = headWorldOfDelegate(w, 6);
        const center = t1.clone().add(t2).add(t3).multiplyScalar(1 / 3);
        for (let k = 0; k < 30; k++) {
          const a = k * 1.7;
          const r = 2 + (k % 7) * 1.4;
          const b = 0.14 + 0.08 * Math.sin(t + k);
          w.space.fxGlow.add(center.x + Math.cos(a) * r, center.y - 1.2 + Math.sin(a * 2) * 1.2, center.z - 4 - (k % 5), 0.45, b, b, b);
        }
        scopeCamera(w, center.add(new THREE.Vector3(0, -0.15, 0)), 105, 12.5, 0.0012, t);
      },
    },
    {
      id: "fl2", start: 297.0, end: 301.7, set: "space", scope: true, scopeLabel: "倍率 64× · 目标甲", scopeRange: "5.0 km", exposure: 1.12,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const face = headWorldOfDelegate(w, 4).add(new THREE.Vector3(0, -0.02, 0));
        scopeCamera(w, face, 38, 4.2, 0.0007, t);
        w.faceLight.distance = 12;
        w.faceLight.color.setHex(0xfff0e2);
        w.faceLight.position.copy(w.camera.position).lerp(face, 0.25);
        w.faceLight.intensity = 1.0;
      },
    },
    {
      id: "fl3", start: 301.7, end: 307.0, set: "space", scope: true, scopeLabel: "倍率 48× · 偏移射击", scopeRange: "5.0 km", exposure: 1.1,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const t1 = headWorldOfDelegate(w, 4);
        const by1 = headWorldOfDelegate(w, 3);
        const by2 = headWorldOfDelegate(w, 7);
        const wob = poseTrackVec([
          [301.7, t1], [302.9, t1.clone().lerp(by1, 0.85)], [304.1, t1], [305.1, t1.clone().lerp(by2, 0.85)], [306.2, t1],
        ], t);
        scopeCamera(w, wob, 68, 8.8, 0.0008, t);
      },
    },
    {
      id: "fl4", start: 307.0, end: 312.2, set: "space", exposure: 1.1,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        const zp = zbhSpacePosAt(t);
        const tgt = delegateWorldPos(5, t);
        const dir = tgt.clone().sub(zp).normalize();
        const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
        const camP = zp.clone().addScaledVector(dir, -3.4).addScaledVector(right, 1.1).add(new THREE.Vector3(0, 1.95, 0));
        const k = smooth((t - 307.0) / 5.2);
        w.placeCamera([camP.x + k * 0.3, camP.y, camP.z], [lerp(zp.x, tgt.x, 0.14), lerp(zp.y + 1.45, tgt.y, 0.14), lerp(zp.z, tgt.z, 0.14)], 25, 2);
      },
    },
    {
      id: "im1", start: 312.2, end: 316.4, set: "space", scope: true, scopeLabel: "倍率 24× · 命中观测", scopeRange: "5.0 km", exposure: 1.12,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const t1 = headWorldOfDelegate(w, 4);
        const t2 = headWorldOfDelegate(w, 5);
        const mid = t1.clone().lerp(t2, 0.5).add(new THREE.Vector3(0, -0.4, 0));
        scopeCamera(w, mid, 85, 14.5, 0.0014, t);
      },
    },
    {
      id: "im2", start: 316.4, end: 320.4, set: "space", scope: true, scopeLabel: "倍率 64× · 面罩破裂", scopeRange: "5.0 km", exposure: 1.14,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const h = headWorldOfDelegate(w, 4);
        scopeCamera(w, h, 25, 7.5, 0.001, t);
        w.faceLight.distance = 12;
        w.faceLight.color.setHex(0xffeee0);
        w.faceLight.position.copy(w.camera.position).lerp(h, 0.2);
        w.faceLight.intensity = 0.7;
      },
    },
    {
      id: "im3", start: 320.4, end: 323.8, set: "space", scope: true, scopeLabel: "倍率 64× · 读唇", scopeRange: "5.0 km", exposure: 1.15,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const face = headWorldOfDelegate(w, 2).add(new THREE.Vector3(0, -0.03, 0));
        scopeCamera(w, face, 11.5, 5.4, 0.0005, t);
        w.faceLight.distance = 12;
        w.faceLight.color.setHex(0xfff1e6);
        w.faceLight.position.copy(w.camera.position).lerp(face, 0.3);
        w.faceLight.intensity = 0.85;
      },
    },
    {
      id: "im4", start: 323.8, end: 328.5, set: "space", exposure: 1.12,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("mirror", "cold");
        updateSpaceWeaponRig(w, t);
        w.updateDelegates(t);
        const midG = delegateWorldPos(5, t);
        const hatchC = new THREE.Vector3(0, 0, 8).applyMatrix4(w.space.hatchGroup.matrixWorld);
        const k = smooth((t - 323.8) / 4.7);
        const sideVec = new THREE.Vector3().crossVectors(HATCH_FWD, new THREE.Vector3(0, 1, 0)).normalize();
        const camPos = midG.clone().addScaledVector(HATCH_FWD, lerp(58, 48, k)).addScaledVector(sideVec, -16).add(new THREE.Vector3(0, 8, 0));
        const look = midG.clone().lerp(hatchC, 0.42);
        w.placeCamera([camPos.x, camPos.y, camPos.z], [look.x, look.y, look.z], 42, -3);
      },
    },
    {
      id: "e01", start: 328.5, end: 337.5, set: "space", exposure: 1.14,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "soft");
        updateSpaceWeaponRig(w, t);
        emitZbhJetTrail(w, t);
        w.zbh.figure.root.updateMatrixWorld(true);
        const center = w.zbh.figure.parts.torso.getWorldPosition(new THREE.Vector3()).lerp(headPosOf(w), 0.45);
        const dir = DIR_BASE1;
        const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
        const k = smooth((t - 328.5) / 9.0);
        const camP = center.clone().addScaledVector(right, lerp(3.4, 2.7, k)).addScaledVector(dir, -0.2).add(new THREE.Vector3(0, 1.15, 0));
        w.faceLight.position.copy(camP).lerp(center, 0.35);
        w.faceLight.intensity = 1.2;
        w.faceLight.color.setHex(0xffdcb0);
        w.placeCamera([camP.x, camP.y, camP.z], [center.x, center.y, center.z], 34, -5);
      },
    },
    {
      id: "e02", start: 337.5, end: 346.2, set: "space", exposure: 1.1,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "soft");
        updateSpaceWeaponRig(w, t);
        emitZbhJetTrail(w, t);
        const zp = zbhSpacePosAt(t);
        const k = smooth((t - 337.5) / 8.7);
        const dist = lerp(18, 55, k);
        const side = new THREE.Vector3().crossVectors(DIR_BASE1, new THREE.Vector3(0, 1, 0)).normalize();
        const camP = zp.clone().addScaledVector(side, -dist).add(new THREE.Vector3(0, -dist * 0.12, 0));
        const lookP = zp.clone().addScaledVector(DIR_BASE1, 12).lerp(new THREE.Vector3(60, 68, -985), 0.18);
        w.placeCamera([camP.x, camP.y, camP.z], [lookP.x, lookP.y, lookP.z], lerp(38, 30, k), -3);
        w.space.base1Beacon.scale.setScalar(85);
      },
    },
    {
      id: "e03", start: 346.2, end: 352.0, set: "space", exposure: 1.05,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "soft");
        updateSpaceWeaponRig(w, t);
        emitZbhJetTrail(w, t);
        const zp = zbhSpacePosAt(t);
        w.placeCamera([zp.x - 60, zp.y - 8, zp.z + 80], [0, 80, -1150], 40, 0);
        w.space.base1Beacon.scale.setScalar(90);
      },
    },
  ];

  return specs.map(makeShot);
}

function poseTrackVec(keys: Array<[number, THREE.Vector3]>, t: number): THREE.Vector3 {
  if (t <= keys[0][0]) return keys[0][1].clone();
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, a] = keys[i];
    const [t1, b] = keys[i + 1];
    if (t >= t0 && t <= t1) return a.clone().lerp(b, smooth((t - t0) / (t1 - t0)));
  }
  return keys[keys.length - 1][1].clone();
}

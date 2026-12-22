import * as THREE from "three";
import { lerpPose, type Figure, type Pose } from "@agentbench/voxel-kit";
import { clamp01, smoothstep } from "@agentbench/cinematic-player";
import { P, mix, aimArmAt, type V3 } from "./performance";
import type { PistolRig } from "./props";
import type { FilmContext } from "./context";

export function resetProps(ctx: FilmContext): void {
  const m = ctx.cast.mounts;
  const hideList = [
    m.zPistolMount, m.zScopeR, m.zScopeL, m.zCupR, m.zPhoneR, m.zKnifeR,
    m.zCapL, m.zMagL, m.zPliersL, m.zPack, m.zThrustJets,
    m.cTeapotMount, m.cStoneR, m.cMagnifier, m.cMarsCase, m.changPointer,
    ctx.sets.workshop.handBrush, ctx.sets.workshop.handCutter,
    ctx.sets.basement.handGravel,
    ctx.sets.space.floatScope, ctx.sets.space.floatGlove,
    ctx.pourStream,
  ];
  for (const o of hideList) o.visible = false;

  const p = m.zPistol;
  p.mag.visible = true;
  p.scopeOnGun.visible = false;
  p.flash.visible = false;
  p.lightGlow.visible = false;
  p.slide.position.z = 0;
  p.slide.rotation.set(0, 0, 0);
  m.zPistolMount.rotation.set(0, 0, 0);
  m.zPistolMount.position.set(0, 0, 0);
  m.zCupR.rotation.set(0, 0, 0);
  m.zPhoneR.rotation.set(0, 0, 0);
  m.cTeapotTilt.rotation.z = 0;
  m.zScopeL.rotation.set(0, 0, 0);
  m.zPliersL.rotation.set(Math.PI / 2, 0, 0);
  m.zKnifeR.rotation.set(0, 0, 0);
  m.zKnifeR.position.set(0, -2.2, 0.3);
  m.zScopeL.position.set(0, 0.5, -4.2);
  m.zScopeR.rotation.set(0, 0, 0);
  m.zScopeR.position.set(0, 0.5, -4.2);

  ctx.sets.room.cupA.visible = true;
  ctx.sets.room.cupB.visible = true;
  ctx.sets.room.teapotTable.visible = true;
}

/** Exact world-space alignment of pistol barrel axis (+Z) from breech through muzzle toward targetWorld. */
export function pointPistolAt(fig: Figure, pistol: PistolRig, targetWorld: THREE.Vector3): void {
  const mount = pistol.root.parent as THREE.Object3D;
  fig.root.updateMatrixWorld(true);
  for (let pass = 0; pass < 2; pass++) {
    const pBreech = new THREE.Vector3(1.5, 8.5, 0).applyMatrix4(pistol.root.matrixWorld);
    const pMuzzle = pistol.muzzle.getWorldPosition(new THREE.Vector3());
    const b0 = pMuzzle.clone().sub(pBreech).normalize();
    const want = targetWorld.clone().sub(pMuzzle).normalize();
    const qCorrWorld = new THREE.Quaternion().setFromUnitVectors(b0, want);
    const qAnchorW = mount.parent!.getWorldQuaternion(new THREE.Quaternion());
    const qCorrLocal = qAnchorW.clone().invert().multiply(qCorrWorld).multiply(qAnchorW);
    mount.quaternion.premultiply(qCorrLocal);
    fig.root.updateMatrixWorld(true);
  }
}

export function applyPistolFire(
  pistol: PistolRig,
  t: number,
  times: readonly number[],
  flashDur = 0.06,
  lockBackAt?: number,
): void {
  let rec = 0;
  let flashIdx = -1;
  for (let i = 0; i < times.length; i++) {
    const dt = t - times[i]!;
    if (dt < 0) break;
    if (dt < 0.22) {
      rec += dt < 0.04 ? dt / 0.04 : Math.exp(-(dt - 0.04) * 24);
    }
    if (dt < flashDur) flashIdx = i;
  }
  let slideZ = -2.0 * Math.min(1, rec);
  if (lockBackAt !== undefined && t >= lockBackAt) slideZ = -2.15;
  pistol.slide.position.z = slideZ;
  pistol.flash.visible = flashIdx >= 0;
  pistol.lightGlow.visible = flashIdx >= 0;
  if (flashIdx >= 0) {
    const s = 1.1 + (flashIdx % 3) * 0.28;
    pistol.flash.scale.setScalar(s);
    pistol.flash.rotation.z = flashIdx * 0.9;
  }
}

export function sumLinearImpulse(t: number, times: readonly number[]): number {
  let s = 0;
  for (const tk of times) {
    if (tk > t) break;
    s += t - tk;
  }
  return s;
}

export function lerpAngle(a: number, b: number, u: number): number {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * u;
}

export function walkBetween(
  fig: Figure,
  from: V3,
  to: V3,
  t: number,
  t0: number,
  t1: number,
  rotFrom: number,
  rotTo: number,
  basePose: Pose,
): Pose {
  const dur = Math.max(0.01, t1 - t0);
  const u = clamp01((t - t0) / dur);
  const e = smoothstep(u);
  const px = mix(from[0], to[0], e);
  const py = mix(from[1], to[1], e);
  const pz = mix(from[2], to[2], e);
  fig.root.position.set(px, py, pz);

  const moving = t > t0 && t < t1;
  const dx = to[0] - from[0], dz = to[2] - from[2];
  const walkYaw = Math.hypot(dx, dz) > 0.05 ? Math.atan2(dx, dz) : rotTo;
  let rotY: number;
  if (u <= 0) rotY = rotFrom;
  else if (u >= 1) rotY = rotTo;
  else {
    const wIn = clamp01(u / 0.22);
    const wOut = clamp01((1 - u) / 0.22);
    const rMid = lerpAngle(rotFrom, walkYaw, wIn);
    rotY = lerpAngle(rMid, rotTo, 1 - wOut);
  }
  fig.root.rotation.set(0, rotY, 0);
  if (!moving) return basePose;
  const w = Math.sin(Math.PI * u) * 0.88;
  return lerpPose(basePose, P.walk(t, 1.15), w);
}

export function armToward(fig: Figure, joint: "armL" | "armR", worldTarget: THREE.Vector3, weight = 1): void {
  const target = aimArmAt(fig, joint, worldTarget);
  const cur = fig.joints[joint].rotation;
  cur.set(mix(cur.x, target[0], weight), mix(cur.y, target[1], weight), mix(cur.z, target[2], weight));
}

export function anchorWorld(fig: Figure, name: keyof Figure["anchors"]): THREE.Vector3 {
  fig.root.updateMatrixWorld(true);
  return fig.anchors[name].getWorldPosition(new THREE.Vector3());
}

export function headCenterWorld(fig: Figure): THREE.Vector3 {
  fig.root.updateMatrixWorld(true);
  return fig.parts.head.getWorldPosition(new THREE.Vector3());
}

export function v3set(x: number, y: number, z: number): THREE.Vector3 {
  return new THREE.Vector3(x, y, z);
}

export function pourStreamUpdate(ctx: FilmContext, from: THREE.Vector3, to: THREE.Vector3, t: number, active: boolean): void {
  const im = ctx.pourStream;
  im.visible = active;
  if (!active) return;
  const dummy = new THREE.Object3D();
  const n = im.count;
  for (let i = 0; i < n; i++) {
    const u = ((t * 2.8 + i / n) % 1 + 1) % 1;
    const px = mix(from.x, to.x, u);
    const pz = mix(from.z, to.z, u);
    const py = mix(from.y, to.y, u * u);
    dummy.position.set(px, py, pz);
    dummy.scale.setScalar(0.8 + (i % 3) * 0.2);
    dummy.updateMatrix();
    im.setMatrixAt(i, dummy.matrix);
  }
  im.instanceMatrix.needsUpdate = true;
}

export type CamKey = [number, V3, V3, number];

export function camTrack(cam: THREE.PerspectiveCamera, keys: CamKey[], t: number, opts: { roll?: number; offsetX?: number; offsetY?: number; up?: V3; sway?: number } = {}): void {
  if (keys.length === 0) return;
  let pos: V3 = keys[0]![1];
  let tgt: V3 = keys[0]![2];
  let fov = keys[0]![3];
  if (t <= keys[0]![0]) {
    pos = keys[0]![1]; tgt = keys[0]![2]; fov = keys[0]![3];
  } else if (t >= keys[keys.length - 1]![0]) {
    const last = keys[keys.length - 1]!;
    pos = last[1]; tgt = last[2]; fov = last[3];
  } else {
    for (let i = 1; i < keys.length; i++) {
      const a = keys[i - 1]!, b = keys[i]!;
      if (t <= b[0]) {
        const u = smoothstep((t - a[0]) / Math.max(0.0001, b[0] - a[0]));
        pos = [mix(a[1][0], b[1][0], u), mix(a[1][1], b[1][1], u), mix(a[1][2], b[1][2], u)];
        tgt = [mix(a[2][0], b[2][0], u), mix(a[2][1], b[2][1], u), mix(a[2][2], b[2][2], u)];
        fov = mix(a[3], b[3], u);
        break;
      }
    }
  }
  const sw = opts.sway ?? 0;
  const sx = sw ? Math.sin(t * 1.7) * sw + Math.sin(t * 3.1) * sw * 0.3 : 0;
  const sy = sw ? Math.cos(t * 1.3) * sw : 0;
  setCameraSafe(cam, [pos[0] + sx, pos[1] + sy, pos[2]], tgt, { fov, roll: opts.roll, offsetX: opts.offsetX, offsetY: opts.offsetY, up: opts.up });
}

import { setCamera as setCameraSafe } from "./performance";

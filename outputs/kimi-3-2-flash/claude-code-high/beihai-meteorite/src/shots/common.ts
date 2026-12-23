import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { applyPose, aim, float, idle, lerpPose, walk, type Pose } from "@agentbench/voxel-kit";
import type { World } from "../world";
import { type SetName } from "../world";
import { T } from "../timeline";
import type { OverlayState } from "../ui";
import {
  clamp01,
  faceYaw,
  lerp,
  poseTrack,
  scalarTrack,
  seg,
  smooth,
  syncToAnchor,
  groundPath,
} from "../util";

export { THREE, applyPose, aim, float, idle, lerpPose, walk, type Pose };
export { clamp01, faceYaw, lerp, poseTrack, scalarTrack, seg, smooth, syncToAnchor, groundPath, T };
export type { World, SetName, OverlayState };

export interface FilmContext {
  world: World;
  view: OverlayState;
}

export interface ShotSpec {
  id: string;
  start: number;
  end: number;
  set: SetName;
  exposure?: number;
  scope?: boolean;
  scopeLabel?: string;
  scopeRange?: string;
  micro?: boolean;
  caption?: string;
  captionStart?: number;
  captionEnd?: number;
  title?: boolean;
  run: (w: World, t: number, lt: number, u: number) => void;
  viewMod?: (v: OverlayState, t: number) => void;
}

export function makeShot(spec: ShotSpec): Shot<FilmContext> {
  return {
    id: spec.id,
    start: spec.start,
    end: spec.end,
    update: ({ context, time }) => {
      const w = context.world;
      const v = context.view;
      w.beginFrame();
      w.setActiveSet(spec.set);
      spec.run(w, time, time - spec.start, spec.end - spec.start > 0 ? (time - spec.start) / (spec.end - spec.start) : 1);
      w.endFrame();
      v.exposure = spec.exposure ?? (spec.set === "space" ? 1.1 : 1.15);
      v.scopeAlpha = spec.scope ? 1 : 0;
      v.microAlpha = spec.micro ? 1 : 0;
      v.scopeZoomLabel = spec.scopeLabel ?? "倍率 16×";
      v.scopeRangeLabel = spec.scopeRange ?? "5.0 km";
      v.titleAlpha = spec.title ? smooth(seg(time, 0.7, 1.9)) * (1 - smooth(seg(time, 4.6, 5.55))) : 0;
      v.caption = spec.caption ?? "";
      const cs = spec.captionStart ?? spec.start + 0.4;
      const ce = spec.captionEnd ?? spec.end - 0.5;
      v.captionAlpha = spec.caption ? smooth(seg(time, cs, cs + 0.6)) * (1 - smooth(seg(time, ce - 0.5, ce))) : 0;
      v.fadeBlack = time >= T.fadeOutStart ? smooth(seg(time, T.fadeOutStart, T.fadeBlack)) : 0;
      v.endAlpha = time >= 348.8 ? smooth(seg(time, 348.8, 350.1)) : 0;
      if (spec.viewMod) spec.viewMod(v, time);
    },
  };
}

/** Segment-to-point distance in 3D. */
function pointSegDist(px: number, py: number, pz: number, ax: number, ay: number, az: number, bx: number, by: number, bz: number): number {
  const abx = bx - ax, aby = by - ay, abz = bz - az;
  const apx = px - ax, apy = py - ay, apz = pz - az;
  const len2 = abx * abx + aby * aby + abz * abz || 1e-6;
  const t = Math.max(0, Math.min(1, (apx * abx + apy * aby + apz * abz) / len2));
  const dx = px - (ax + abx * t), dy = py - (ay + aby * t), dz = pz - (az + abz * t);
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

/**
 * Scope camera looking straight at targetWorld (dead-center reticle) with
 * breathing sway AND automatic clear-line-of-sight selection among nearby angles
 * so other formation members never block the viewed face.
 */
export function scopeCamera(
  w: World,
  targetWorld: THREE.Vector3,
  distFromTarget: number,
  fov: number,
  swayAmp = 0.003,
  t = 0,
  rollDeg = 0,
): void {
  const origin = new THREE.Vector3(0, 2, 0);
  const baseDir = origin.clone().sub(targetWorld).normalize();
  const up0 = new THREE.Vector3(0, 1, 0);
  const right0 = new THREE.Vector3().crossVectors(baseDir, up0).normalize();
  const upAxis = new THREE.Vector3().crossVectors(right0, baseDir).normalize();

  const offsets: Array<[number, number]> = [[0, 0]];
  for (const r of [0.12, 0.24, 0.38, 0.55]) {
    for (let a = 0; a < 8; a++) {
      const ang = (a / 8) * Math.PI * 2;
      offsets.push([Math.cos(ang) * r, Math.sin(ang) * r * 0.8 + 0.12]);
    }
  }
  const others: THREE.Vector3[] = [];
  for (const d of w.delegates) {
    if (!d.figure.root.visible) continue;
    const p = d.figure.parts.torso.getWorldPosition(new THREE.Vector3());
    if (p.distanceTo(targetWorld) > 0.3) others.push(p);
  }
  let bestPos: THREE.Vector3 | null = null;
  let bestScore = -Infinity;
  for (const [oy, op] of offsets.slice(0, 21)) {
    const dir = baseDir.clone().applyAxisAngle(upAxis, oy).applyAxisAngle(right0, op);
    const pos = targetWorld.clone().addScaledVector(dir, distFromTarget);
    const end = targetWorld.clone().addScaledVector(dir, 1.4);
    let minD = 999;
    for (const p of others) {
      const d = pointSegDist(p.x, p.y + 0.3, p.z, pos.x, pos.y, pos.z, end.x, end.y, end.z);
      if (d < minD) minD = d;
      if (minD < 0.55) break;
    }
    const score = Math.min(minD, 1.6) - Math.hypot(oy, op) * 1.15;
    if (score > bestScore) { bestScore = score; bestPos = pos; }
  }
  const swayYaw = (Math.sin(t * 0.9) * 0.6 + Math.sin(t * 2.3) * 0.3) * swayAmp;
  const swayPitch = (Math.cos(t * 1.1) * 0.6 + Math.sin(t * 2.7) * 0.25) * swayAmp;
  const dir0 = bestPos!.clone().sub(targetWorld).normalize();
  dir0.applyAxisAngle(upAxis, swayYaw).applyAxisAngle(right0, swayPitch);
  const pos = targetWorld.clone().addScaledVector(dir0, distFromTarget);
  w.placeCamera([pos.x, pos.y, pos.z], [targetWorld.x, targetWorld.y, targetWorld.z], fov, rollDeg);
}

export const PROP_SCALE = 0.05625;

/** Place a prop free-floating at world pos & quaternion with canonical figure-px scale. */
export function placePropWorld(obj: THREE.Object3D, pos: THREE.Vector3, quat: THREE.Quaternion, scaleMul = 1): void {
  obj.visible = true;
  obj.matrixAutoUpdate = true;
  obj.position.copy(pos);
  obj.quaternion.copy(quat);
  obj.scale.setScalar(PROP_SCALE * scaleMul);
  obj.updateMatrix();
}

/** ZBH's spacesuit glove on his left hand (stays on; right glove is removable). */
let _zbhLeftGlove: THREE.Object3D | null = null;
export function ensureLeftGlove(w: World): THREE.Object3D {
  if (!_zbhLeftGlove || !_zbhLeftGlove.parent) {
    const g = new THREE.Group();
    const white = new THREE.MeshStandardMaterial({ color: 0xe9eff5, roughness: 0.85 });
    const grey = new THREE.MeshStandardMaterial({ color: 0x9aa7b4, roughness: 0.6, metalness: 0.25 });
    const palm = new THREE.Mesh(new THREE.BoxGeometry(4.9, 4.8, 4.9), white);
    palm.position.set(0, -0.2, 1.2);
    const cuff = new THREE.Mesh(new THREE.BoxGeometry(5.3, 5.3, 1.1), grey);
    cuff.position.set(0, -0.2, -1.3);
    g.add(palm, cuff);
    g.name = "leftOuterGlove";
    w.zbh.figure.anchors.handL.add(g);
    _zbhLeftGlove = g;
  }
  return _zbhLeftGlove;
}

/** Zero-G pistol-aiming pose pointing right arm toward an arbitrary world target. */
export function spaceAimPose(zbhPos: THREE.Vector3, target: THREE.Vector3, t: number, blend = 1, steady = 0): Pose {
  const dy = target.y - (zbhPos.y + 1.35);
  const horiz = Math.hypot(target.x - zbhPos.x, target.z - zbhPos.z);
  const elev = Math.atan2(dy, horiz);
  const f = float(t);
  const jitter = (1 - steady) * Math.sin(t * 2.1) * 0.02;
  const aimP: Pose = {
    hips: [-0.12, 0, 0],
    neck: [-elev * 0.7 + jitter, 0.04, 0],
    armR: [-Math.PI / 2 - elev + jitter, 0.05, 0.05],
    armL: [-1.25 + jitter, -0.28, -0.22], // left hand near pistol/forend support
    legR: f.legR,
    legL: f.legL,
    lift: f.lift,
  };
  return lerpPose(f, aimP, blend);
}

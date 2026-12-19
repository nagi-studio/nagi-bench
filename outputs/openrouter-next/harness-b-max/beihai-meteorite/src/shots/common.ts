import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import type { FilmContext, SetKey } from "../world/context";
import { clamp01, smoothstep, easeInOutCubic, lerp, segmentProgress } from "@agentbench/cinematic-player";

export type FShot = Shot<FilmContext>;

export function clamp(v: number, min = 0, max = 1): number { return Math.min(max, Math.max(min, v)); }
export { lerp, smoothstep, easeInOutCubic, segmentProgress };

export function win(t: number, a: number, b: number): number {
  if (b <= a) return t >= b ? 1 : 0;
  return smoothstep(clamp01((t - a) / (b - a)));
}

/** Short attack, smooth decay envelope starting at `t0`. */
export function pulse(t: number, t0: number, attack: number, decay: number): number {
  if (t < t0) return 0;
  const dt = t - t0;
  if (dt < attack) return dt / Math.max(1e-4, attack);
  return Math.exp(-(dt - attack) / Math.max(1e-4, decay));
}

export function dampedShake(t: number, t0: number, decay = 0.18, freq = 28): [number, number, number] {
  if (t < t0) return [0, 0, 0];
  const dt = t - t0;
  const a = Math.exp(-dt / decay);
  return [
    Math.sin(dt * freq * 1.7) * a,
    Math.sin(dt * freq * 2.3 + 1.2) * a,
    Math.cos(dt * freq * 1.3 + 0.4) * a,
  ];
}

const _pos = new THREE.Vector3();
const _tgt = new THREE.Vector3();

export function camSet(
  ctx: FilmContext,
  pos: [number, number, number],
  target: [number, number, number],
  fov: number,
  roll = 0,
): void {
  const cam = ctx.camera;
  cam.position.set(pos[0], pos[1], pos[2]);
  _tgt.set(target[0], target[1], target[2]);
  cam.up.set(0, 1, 0);
  cam.lookAt(_tgt);
  if (roll !== 0) cam.rotateZ(roll);
  if (cam.fov !== fov || cam.near !== 0.05) {
    cam.fov = fov;
    cam.near = 0.05;
    cam.updateProjectionMatrix();
  }
}

export function camLerp(
  ctx: FilmContext,
  p0: [number, number, number],
  p1: [number, number, number],
  t0: [number, number, number],
  t1: [number, number, number],
  u: number,
  fov0: number,
  fov1: number,
  roll = 0,
): void {
  const k = clamp01(u);
  camSet(
    ctx,
    [lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k)],
    [lerp(t0[0], t1[0], k), lerp(t0[1], t1[1], k), lerp(t0[2], t1[2], k)],
    lerp(fov0, fov1, k),
    roll,
  );
}

/** Deterministic idle handheld micro-drift (never random per call). */
export function drift(t: number, amp = 0.01): [number, number, number] {
  return [
    Math.sin(t * 0.9) * amp + Math.sin(t * 2.3) * amp * 0.4,
    Math.cos(t * 0.7) * amp * 0.8 + Math.sin(t * 1.9) * amp * 0.3,
    Math.sin(t * 0.55) * amp * 0.5,
  ];
}

export function resetAll(ctx: FilmContext): void {
  const { post } = ctx;
  post.apply({
    fade: 0,
    vignette: 0.34,
    grain: 0.022,
    contrast: 1.04,
    tint: new THREE.Color(1, 1, 1),
    scopeAlpha: 0,
    titleAlpha: 0,
    creditAlpha: 0,
    circleAlpha: 0,
    iris: 0,
  });
  post.bloom.strength = 0.34;
  post.bloom.radius = 0.6;
  post.bloom.threshold = 0.88;

  ctx.scene.background = new THREE.Color(0x05070c);
  ctx.scene.fog = null;

  ctx.prologueGroup.visible = false;
  ctx.hutong.root.visible = false;
  ctx.siheyuan.root.visible = false;
  ctx.siheyuan.microGroup.visible = false;
  ctx.office.root.visible = false;
  ctx.workshop.root.visible = false;
  ctx.workshop.trayPieces.visible = false;
  ctx.workshop.vial.visible = true;
  ctx.basement.root.visible = false;
  ctx.space.root.visible = false;
  ctx.space.cabinGroup.visible = false;

  ctx.zhangIndoor.show(false);
  ctx.collector.show(false);
  ctx.chang.show(false);
  ctx.zhangIndoor.showProps();
  ctx.collector.showProps();
  ctx.chang.showProps();

  ctx.space.zhang.show(false);
  ctx.space.zhang.showProps();
  ctx.space.photographer.show(false);
  ctx.space.photographer.showProps();
  for (const c of ctx.space.crew) c.show(false);
  for (const c of ctx.space.commuters) c.show(false);
  ctx.space.scopeFloat.visible = false;
  ctx.palmStones.visible = false;

  // Reset dynamic transforms that are not guarded by skin caches
  ctx.hutong.leftDoor.rotation.y = 0;
  ctx.hutong.rightDoor.rotation.y = 0;
  ctx.hutong.newsScreen.setPhase(0);

  ctx.siheyuan.safeDoorPivot.rotation.y = 0;
  ctx.siheyuan.safeDial.rotation.z = 0;
  ctx.siheyuan.lampLight.intensity = 13.5;

  ctx.office.stamp.position.set(0.12, 1.1, 0.12);

  ctx.basement.lampLight.intensity = 22;
  ctx.basement.palmLight.intensity = 0;
  ctx.workshop.debrisPile.visible = true;
  ctx.basement.muzzleLight.intensity = 0;
  ctx.basement.doorSpill.intensity = 0;
  ctx.basement.ammoBoxLid.rotation.x = 0;
  ctx.basement.doorGroup.rotation.y = 0;
  ctx.basement.bundleFlapL.rotation.z = 0;
  ctx.basement.bundleFlapR.rotation.z = 0;
  ctx.basement.bundleFlapL.position.set(-0.14, 0.06, 0.15);
  ctx.basement.bundleFlapR.position.set(0.14, 0.06, 0.15);
  ctx.basement.bundleMeat.visible = true;
  for (const h of ctx.basement.holeMarks) h.visible = false;
  ctx.basement.pistolProp.group.visible = false;
  ctx.basement.magProp.visible = false;
  ctx.basement.pistolProp.slide.position.z = (ctx.basement.pistolProp.group as any).slideHomeZ ?? 0;

  // Clear all particle pools so un-emitted systems never linger on screen
  for (const pf of [ctx.siheyuan.dust, ctx.workshop.sparks, ctx.workshop.mist, ctx.basement.smoke, ctx.space.plume, ctx.space.flash, ctx.space.crystals, ctx.space.jetGas]) {
    pf.mesh.count = 0;
  }

  ctx.space.airlock.door.position.x = 0;
  ctx.space.airlock.beaconMat.color.setRGB(3.2, 0.22, 0.16);
  ctx.space.airlock.beaconGlow.material.color.setHex(0xff2a1c);
  ctx.space.airlock.beaconGlow.material.opacity = 0.85;

  // Space suit scope attached to pistol (child added in initShots)
  if ((ctx as any)._pistolScope) (ctx as any)._pistolScope.visible = false;
  // Basement indoor scope/glove props optional
  if ((ctx as any)._basementGloveProp) (ctx as any)._basementGloveProp.visible = false;
}

export function activateSets(ctx: FilmContext, keys: SetKey[]): void {
  ctx.post.bloom.threshold = keys.includes("space") ? 1.12 : 0.88;
  for (const k of keys) {
    if (k === "prologue") ctx.prologueGroup.visible = true;
    else if (k === "hutong") ctx.hutong.root.visible = true;
    else if (k === "siheyuan") ctx.siheyuan.root.visible = true;
    else if (k === "office") ctx.office.root.visible = true;
    else if (k === "workshop") ctx.workshop.root.visible = true;
    else if (k === "basement") ctx.basement.root.visible = true;
    else if (k === "space") ctx.space.root.visible = true;
  }
}

export function wrapShot(
  id: string,
  start: number,
  end: number,
  update: (ctx: FilmContext, t: number, localTime: number, progress: number) => void,
): FShot {
  return {
    id,
    start,
    end,
    enter: ({ context }) => {
      resetAll(context);
      context.scene.updateMatrixWorld(true);
    },
    update: ({ context, time, localTime, progress }) => {
      resetAll(context);
      update(context, time, localTime, progress);
      if (context.space.root.visible && context.space.zhang.figure.root.visible) {
        context.space.zhang.figure.root.updateMatrixWorld(true);
        const hp = context.space.zhang.figure.parts.head.getWorldPosition(new THREE.Vector3());
        const dirToCam = context.camera.position.clone().sub(hp).normalize();
        const lp = hp.clone().addScaledVector(dirToCam, 2.4).add(new THREE.Vector3(0, 0.9, 0));
        context.space.zhangLight.position.copy(lp);
        context.space.zhangLight.decay = 1.0;
        context.space.zhangLight.distance = 30;
        context.space.zhangLight.color.setHex(0xdce8ff);
        context.space.zhangLight.intensity = Math.max(context.space.zhangLight.intensity, 9.0);
      }
      context.scene.updateMatrixWorld(true);
    },
  };
}

export const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Smooth interpolation between two positions with cubic ease. */
export function easeVec(out: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3, u: number): THREE.Vector3 {
  const e = easeInOutCubic(clamp01(u));
  return out.copy(a).lerp(b, e);
}

import type { Actor } from "../world/cast";

/** Camera placed in front of an actor's face at azimuth offset (deg) from their facing direction. */
export function faceCam(
  ctx: FilmContext,
  actor: Actor,
  azDeg: number,
  dist: number,
  fov: number,
  yOff = 0.06,
  lookYOff = 0.0,
  roll = 0,
): void {
  actor.figure.root.updateMatrixWorld(true);
  const head = actor.figure.parts.head.getWorldPosition(new THREE.Vector3());
  const yaw = actor.figure.root.rotation.y;
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  const rx = fz, rz = -fx; // unit right vector perpendicular to forward
  const az = (azDeg * Math.PI) / 180;
  const dx = fx * Math.cos(az) + rx * Math.sin(az);
  const dz = fz * Math.cos(az) + rz * Math.sin(az);
  camSet(ctx, [head.x + dx * dist, head.y + yOff, head.z + dz * dist], [head.x, head.y + lookYOff, head.z], fov, roll);
}

/** Over-the-shoulder shot from behind `from` looking at `to`'s face/head. */
export function otsCam(
  ctx: FilmContext,
  from: Actor,
  to: Actor,
  sideOffset: number,
  backDist: number,
  fov: number,
  yOff = 0.18,
): void {
  from.figure.root.updateMatrixWorld(true);
  to.figure.root.updateMatrixWorld(true);
  const fp = from.figure.parts.head.getWorldPosition(new THREE.Vector3());
  const tp = to.figure.parts.head.getWorldPosition(new THREE.Vector3());
  const yaw = from.figure.root.rotation.y;
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  const sx = Math.cos(yaw), sz = -Math.sin(yaw); // screen-right vector for camera looking along f
  const camP = new THREE.Vector3(fp.x - fx * backDist + sx * sideOffset, fp.y + yOff, fp.z - fz * backDist + sz * sideOffset);
  camSet(ctx, [camP.x, camP.y, camP.z], [tp.x, tp.y - 0.05, tp.z], fov);
}

/** Two-shot from side angle so neither actor blocks the other. */
export function twoShotCam(
  ctx: FilmContext,
  a: Actor,
  b: Actor,
  sideSign: number,
  dist: number,
  fov: number,
  height = 1.95,
  lookY = 1.72,
): void {
  a.figure.root.updateMatrixWorld(true);
  b.figure.root.updateMatrixWorld(true);
  const ha = a.figure.parts.head.getWorldPosition(new THREE.Vector3());
  const hb = b.figure.parts.head.getWorldPosition(new THREE.Vector3());
  const mx = (ha.x + hb.x) * 0.5, mz = (ha.z + hb.z) * 0.5;
  const dx = hb.x - ha.x, dz = hb.z - ha.z;
  const len = Math.hypot(dx, dz) || 1;
  const px = (-dz / len) * sideSign, pz = (dx / len) * sideSign;
  camSet(ctx, [mx + px * dist, height, mz + pz * dist], [mx, lookY, mz], fov);
}

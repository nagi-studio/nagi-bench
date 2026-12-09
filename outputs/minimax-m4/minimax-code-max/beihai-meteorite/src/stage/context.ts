import * as THREE from "three";
import type { Shot, ShotFrame } from "@agentbench/cinematic-player";
import type { Post, QualityTier } from "./post";
import { lerp, wobble, type V3 } from "./units";

/** One place of the film: its scene graph and the blocking controller that drives it. */
export interface SetEntry {
  group: THREE.Group;
  scene: unknown;
}

export interface Ctx {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  post: Post;
  tier: QualityTier;
  /** Built sets, keyed by id. Exactly one is visible at a time. */
  sets: Record<string, SetEntry>;
  /** Sets are built on first use (or ahead of time by the warm-up queue). */
  builders: Record<string, (tier: QualityTier) => SetEntry>;
  /** Set by the frame hook: the last rendered absolute time. */
  time: number;
}

export function ensureSet(ctx: Ctx, id: string): SetEntry {
  let entry = ctx.sets[id];
  if (!entry) {
    const build = ctx.builders[id];
    if (!build) throw new Error(`Unknown set: ${id}`);
    entry = build(ctx.tier);
    ctx.scene.add(entry.group);
    ctx.sets[id] = entry;
  }
  return entry;
}

/** The blocking controller of a set, built on first use. */
export function sceneOf<T>(ctx: Ctx, id: string): T {
  return ensureSet(ctx, id).scene as T;
}

export interface CamSpec {
  pos: V3;
  look: V3;
  fov: number;
  roll?: number;
  near?: number;
  far?: number;
}

const UP = new THREE.Vector3();

export function setCam(camera: THREE.PerspectiveCamera, spec: CamSpec): void {
  camera.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
  const roll = spec.roll ?? 0;
  UP.set(Math.sin(roll), Math.cos(roll), 0);
  camera.up.copy(UP);
  camera.lookAt(spec.look[0], spec.look[1], spec.look[2]);
  camera.fov = spec.fov;
  camera.near = spec.near ?? 0.1;
  camera.far = spec.far ?? 200;
  camera.updateProjectionMatrix();
}

export function mixCam(a: CamSpec, b: CamSpec, t: number): CamSpec {
  return {
    pos: [lerp(a.pos[0], b.pos[0], t), lerp(a.pos[1], b.pos[1], t), lerp(a.pos[2], b.pos[2], t)],
    look: [lerp(a.look[0], b.look[0], t), lerp(a.look[1], b.look[1], t), lerp(a.look[2], b.look[2], t)],
    fov: lerp(a.fov, b.fov, t),
    roll: lerp(a.roll ?? 0, b.roll ?? 0, t),
    near: lerp(a.near ?? 0.1, b.near ?? 0.1, t),
    far: lerp(a.far ?? 200, b.far ?? 200, t),
  };
}

/** Hand-held breathing: a deterministic low-frequency wander, so seeking never changes the frame. */
export function handheld(spec: CamSpec, t: number, amount: number, seed = 0): CamSpec {
  const k = amount * spec.fov * 0.012;
  return {
    ...spec,
    pos: [spec.pos[0] + wobble(t * 0.7, seed + 1) * k, spec.pos[1] + wobble(t * 0.6, seed + 2) * k, spec.pos[2] + wobble(t * 0.5, seed + 3) * k],
    look: [spec.look[0] + wobble(t * 0.5, seed + 4) * k * 2, spec.look[1] + wobble(t * 0.45, seed + 5) * k * 2, spec.look[2]],
    roll: (spec.roll ?? 0) + wobble(t * 0.3, seed + 6) * amount * 0.01,
  };
}

/** Reveal one set, hide the rest, and restore the grade to its neutral state. */
export function useSet(ctx: Ctx, id: string): void {
  for (const [key, entry] of Object.entries(ctx.sets)) entry.group.visible = key === id;
  ensureSet(ctx, id).group.visible = true;
  const u = ctx.post.uniforms;
  u.uFade!.value = 0;
  u.uScope!.value = 0;
  u.uScopeR!.value = 0.46;
  u.uReticle!.value = 1;
  u.uFlash!.value = 0;
  u.uSat!.value = 1;
  (u.uTint!.value as THREE.Vector3).set(1, 1, 1);
  u.uVignette!.value = 0.55;
  u.uGrain!.value = 0.035;
  ctx.post.bloom.strength = 0.5;
  ctx.post.bloom.radius = 1;
  ctx.post.bloom.threshold = 1.6;
  ctx.post.exposure = 1;
  ctx.scene.fog = null;
  ctx.scene.background = null;
}

export type ShotUpdate = (frame: ShotFrame<Ctx>, t: number, p: number) => void;

/** A shot that switches to its set on enter and cleans up on leave. */
export function shot(id: string, start: number, end: number, set: string, update: ShotUpdate, leave?: (frame: ShotFrame<Ctx>) => void): Shot<Ctx> {
  return {
    id,
    start,
    end,
    enter: (frame) => {
      useSet(frame.context, set);
      update(frame, frame.localTime, frame.progress);
    },
    update: (frame) => update(frame, frame.localTime, frame.progress),
    leave,
  };
}

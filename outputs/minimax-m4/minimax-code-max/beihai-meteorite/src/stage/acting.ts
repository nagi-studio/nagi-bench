import type { Object3D } from "three";
import { lerpPose, type Euler3, type Pose } from "@agentbench/voxel-kit";
import { clamp, clamp01, ramp, smooth, type V3 } from "./units";

export type PoseKey = [number, Pose];

/** Keyframed acting: interpolate between authored poses at absolute time `t`. */
export function poseAt(keys: PoseKey[], t: number): Pose {
  if (t <= keys[0]![0]) return keys[0]![1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, b] = keys[i]!;
    if (t <= t1) {
      const [t0, a] = keys[i - 1]!;
      return lerpPose(a, b, smooth((t - t0) / (t1 - t0)));
    }
  }
  return keys[keys.length - 1]![1];
}

/** 1 inside [a,b] with soft edges of width `w`. */
export function pulse(t: number, a: number, b: number, w = 0.12): number {
  if (t <= a || t >= b) return 0;
  return Math.min(ramp(t, a, a + w), 1 - ramp(t, b - w, b));
}

/** A slow breath layered on top of any pose. */
export function breathe(pose: Pose, t: number, amount = 1): Pose {
  const b = Math.sin(t * 1.3) * amount;
  const out: Pose = { ...pose };
  out.lift = (pose.lift ?? 0) + b * 0.06;
  out.neck = [pose.neck?.[0] ?? 0, pose.neck?.[1] ?? 0, pose.neck?.[2] ?? 0];
  out.armR = [pose.armR?.[0] ?? 0, pose.armR?.[1] ?? 0, pose.armR?.[2] ?? 0];
  out.armL = [pose.armL?.[0] ?? 0, pose.armL?.[1] ?? 0, pose.armL?.[2] ?? 0];
  out.armR[0] += b * 0.012;
  out.armL[0] += b * 0.012;
  return out;
}

function wrapAngle(a: number): number {
  let d = a % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function lerpAngle(a: number, b: number, t: number): number {
  return a + wrapAngle(b - a) * t;
}

// ---------------------------------------------------------------------------
// Blocking by marks: where an actor stands, which way they face, what they do
// ---------------------------------------------------------------------------

export interface Mark {
  /** Film time of the mark. */
  t: number;
  /** Position in metres; omitted values carry over from the previous mark. */
  x?: number;
  y?: number;
  z?: number;
  /** Heading in radians (0 = +Z, PI/2 = +X). Omit to face the way the walk goes. */
  yaw?: number;
  /** Pose held from this mark on; walking is layered on top automatically. */
  pose?: Pose;
  /** Expression key (a face variant of the actor). */
  face?: string;
  /** Name of someone to keep an eye on (head turn only). */
  look?: string;
}

export interface MarkState {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pose: Pose;
  face: string;
  look: string | null;
}

interface Resolved {
  t: number;
  x: number;
  y: number;
  z: number;
  /** Heading the actor has when this mark is reached. */
  yaw: number;
  /** Heading wanted at the mark, or null when the next walk decides. */
  turn: number | null;
  pose: Pose;
  face: string;
  look: string | null;
}

const STRIDE = 1.35;
const resolved = new WeakMap<Mark[], Resolved[]>();

function resolve(marks: Mark[]): Resolved[] {
  const cached = resolved.get(marks);
  if (cached) return cached;
  const out: Resolved[] = [];
  let x = 0, y = 0, z = 0, yaw = 0;
  for (const m of marks) {
    x = m.x ?? x;
    y = m.y ?? y;
    z = m.z ?? z;
    const prev = out[out.length - 1];
    if (prev) {
      const dx = x - prev.x, dz = z - prev.z;
      if (Math.hypot(dx, dz) > 0.3) yaw = Math.atan2(dx, dz);
    }
    if (m.yaw !== undefined) yaw = m.yaw;
    out.push({ t: m.t, x, y, z, yaw, turn: m.yaw ?? null, pose: m.pose ?? {}, face: m.face ?? "base", look: m.look ?? null });
  }
  resolved.set(marks, out);
  return out;
}

/** One full walk cycle (two steps) at `phase`; `swing` scales the stride. */
export function walkCycle(phase: number, swing = 1): Pose {
  const s = Math.sin(phase);
  const c = Math.abs(Math.cos(phase));
  return {
    hips: [0, s * 0.04, 0],
    neck: [-c * 0.03, 0, 0],
    armR: [s * 0.62 * swing, 0, 0.06],
    armL: [-s * 0.62 * swing, 0, -0.06],
    legR: [-s * 0.58 * swing, 0, 0],
    legL: [s * 0.58 * swing, 0, 0],
    lift: c * 0.35 - 0.2,
  };
}

/** Where an actor is and what they are doing at film time `t`. */
export function markState(marks: Mark[], t: number): MarkState {
  const r = resolve(marks);
  let i = 0;
  while (i < r.length - 2 && t >= r[i + 1]!.t) i++;
  const a = r[i]!;
  const b = r[Math.min(i + 1, r.length - 1)]!;
  const u = b.t - a.t < 0.01 ? (t >= b.t ? 1 : 0) : clamp01((t - a.t) / Math.max(1e-6, b.t - a.t));
  const s = smooth(u);
  const dx = b.x - a.x, dz = b.z - a.z;
  const dist = Math.hypot(dx, dz);
  let pose = lerpPose(a.pose, b.pose, s);
  let yaw: number;
  if (dist > 0.3 && b.turn === null) {
    // walking: swing into the direction of travel during the first steps
    yaw = lerpAngle(a.yaw, Math.atan2(dx, dz), smooth(clamp01(u / 0.3)));
    const w = clamp01(Math.sin(Math.PI * u) * 2.5);
    pose = lerpPose(pose, walkCycle(((dist * s) / STRIDE) * Math.PI * 2), w);
  } else {
    yaw = lerpAngle(a.yaw, b.turn ?? a.yaw, s);
  }
  return { x: a.x + dx * s, y: a.y + (b.y - a.y) * s, z: a.z + dz * s, yaw, pose, face: a.face, look: a.look };
}

/** Turn the head towards a point, within what a neck can do. */
export function lookTowards(state: MarkState, tx: number, tz: number, amount = 0.75): Pose {
  const rel = wrapAngle(Math.atan2(tx - state.x, tz - state.z) - state.yaw);
  const neck = state.pose.neck ?? [0, 0, 0];
  return { ...state.pose, neck: [neck[0], neck[1] + clamp(rel, -1.0, 1.0) * amount, neck[2]] };
}

/**
 * Point an arm at a world position: the joint angles that put the hand anchor on
 * the target, for a figure standing at `at` and leaning forward by `lean` at the
 * hips. The anchor sits 9.5 px down a 12 px arm, so a target further away than
 * that is reached along the same line, not beyond it.
 */
export function reachArm(
  side: "R" | "L",
  at: { x: number; y: number; z: number; yaw: number },
  lean: number,
  target: V3,
  heightM = 1.8,
): Euler3 {
  const S = heightM / 32;
  // The hand anchor sits 9.5 px down the arm and 1 px outboard of the shoulder joint, so the
  // reach is the hypotenuse of the two and the joint has to take up that 1 px.
  const off = side === "R" ? -1 : 1;
  const R = Math.hypot(off, 9.5) * S;
  const c = Math.cos(at.yaw), s = Math.sin(at.yaw);
  const dx = target[0] - at.x, dy = target[1] - at.y, dz = target[2] - at.z;
  // into the figure's own frame, then relative to the shoulder, then undo the lean
  const rx = dx * c - dz * s - (side === "R" ? -5 : 5) * S;
  const ry = dy - (12 + 10 * Math.cos(lean)) * S;
  const rz = dx * s + dz * c - 10 * Math.sin(lean) * S;
  const ty = ry * Math.cos(lean) + rz * Math.sin(lean);
  const tz = -ry * Math.sin(lean) + rz * Math.cos(lean);
  // Joint order is XYZ, so the z turn is applied first: both arms swing to +X for a positive z.
  const z = Math.asin(clamp(rx / R, -1, 1)) - Math.atan2(off, 9.5);
  const x = Math.atan2(-tz, -ty);
  return [x, 0, z];
}

/**
 * The same, with the body leaning in (or back) as far as it must so the hand
 * arrives exactly: a straight arm can only touch a sphere around the shoulder, so
 * the hips take up the slack. Returns the lean to use for the whole figure.
 */
export function reachBody(
  side: "R" | "L",
  at: { x: number; y: number; z: number; yaw: number },
  target: V3,
  heightM = 1.8,
  minLean = -0.5,
  maxLean = 1.0,
): { lean: number; arm: Euler3 } {
  const S = heightM / 32;
  const L = 9.5 * S;
  const c = Math.cos(at.yaw), s = Math.sin(at.yaw);
  const dx = target[0] - at.x, dy = target[1] - at.y, dz = target[2] - at.z;
  const rx = dx * c - dz * s - (side === "R" ? -5 : 5) * S;
  const lz = dx * s + dz * c;
  const dist = (h: number): number => Math.hypot(rx, dy - (12 + 10 * Math.cos(h)) * S, lz - 10 * Math.sin(h) * S);
  let lean = minLean;
  if (dist(minLean) > L) {
    lean = maxLean;
    if (dist(maxLean) < L) {
      let lo = minLean, hi = maxLean;
      for (let i = 0; i < 20; i++) {
        const mid = (lo + hi) / 2;
        if (dist(mid) > L) lo = mid;
        else hi = mid;
      }
      lean = hi;
    }
  }
  return { lean, arm: reachArm(side, at, lean, target, heightM) };
}

/** Put an actor on their mark. */
export function applyState(actor: { root: Object3D; pose(p: Pose): unknown; face(k: string): unknown }, state: MarkState, pose: Pose = state.pose): void {
  actor.root.position.set(state.x, state.y, state.z);
  actor.root.rotation.set(0, state.yaw, 0);
  actor.pose(pose);
  actor.face(state.face);
}

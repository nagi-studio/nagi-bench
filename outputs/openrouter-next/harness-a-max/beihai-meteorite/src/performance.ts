import * as THREE from "three";
import {
  applyPose,
  idle,
  walk,
  float,
  lerpPose,
  type Figure,
  type Pose,
  type Euler3,
} from "@agentbench/voxel-kit";
import { clamp01, smoothstep } from "@agentbench/cinematic-player";

const JOINTS = ["hips", "neck", "armR", "armL", "legR", "legL"] as const;

export function makePose(overrides: Partial<Pose> = {}, base?: Pose): Pose {
  const out: Pose = {};
  for (const j of JOINTS) {
    out[j] = [...(overrides[j] ?? base?.[j] ?? [0, 0, 0])] as Euler3;
  }
  out.lift = overrides.lift ?? base?.lift ?? 0;
  return out;
}

export function poseTrack(keys: Array<[number, Pose]>, t: number): Pose {
  if (keys.length === 0) return makePose(idle(t));
  if (t <= keys[0]![0]) return makePose(keys[0]![1]);
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1]!;
    const b = keys[i]!;
    if (t <= b[0]) {
      const u = smoothstep(clamp01((t - a[0]) / Math.max(0.0001, b[0] - a[0])));
      return lerpPose(a[1], b[1], u);
    }
  }
  return makePose(keys[keys.length - 1]![1]);
}

export function playPose(fig: Figure, pose: Pose): void {
  applyPose(fig, pose);
}

/** Keep a child of handR/handL upright in world terms when shoulder angle is armRx. */
export function levelHandMount(mount: THREE.Object3D, armRx: number, extraPitch = 0): void {
  mount.rotation.x = -(armRx + Math.PI / 2) + extraPitch;
}

export const P = {
  idle: (t: number): Pose => makePose(idle(t), { legR: [0, 0, 0], legL: [0, 0, 0] }),
  walk: (t: number, speed = 1.2): Pose => makePose(walk(t, speed)),
  float: (t: number): Pose => makePose(float(t)),
  attention: (): Pose =>
    makePose({
      neck: [-0.03, 0, 0],
      armR: [0.04, 0, 0.06],
      armL: [0.04, 0, -0.06],
      legR: [0, 0, 0.05],
      legL: [0, 0, -0.05],
    }),
  paradeRest: (): Pose =>
    makePose({
      neck: [0.02, 0, 0],
      armR: [-0.42, 0.3, 0.1],
      armL: [-0.42, -0.3, -0.1],
      legR: [0, 0, 0.12],
      legL: [0, 0, -0.12],
    }),
  holdCap: (t: number): Pose =>
    makePose(
      {
        armL: [-0.62, 0.32, -0.18],
        neck: [0.05, Math.sin(t * 0.4) * 0.12, 0],
      },
      P.idle(t),
    ),
  cupHold: (lift = 0.25, sip = 0): Pose =>
    makePose({
      armR: [-0.95 - lift * 0.5 - sip * 0.45, -0.2 - sip * 0.1, 0.14],
      armL: [-0.35, 0.1, -0.08],
      neck: [sip * -0.16, -0.08, 0],
      lift: 0,
    }),
  pourTea: (tilt: number): Pose =>
    makePose({
      hips: [0.04, -0.12, 0],
      neck: [0.22, -0.12, 0],
      armR: [-1.08 - tilt * 0.18, -0.22, 0.08],
      armL: [-0.62, 0.28, -0.12],
      legR: [0, 0, 0.03],
      legL: [0, 0, -0.03],
    }),
  point: (yaw = 0, raise = -1.25, pitchHead = 0): Pose =>
    makePose({
      neck: [pitchHead, yaw * 0.6, 0],
      armR: [raise, yaw, 0.05],
      armL: [0.05, 0, -0.08],
      legR: [0, 0, 0.03],
      legL: [0, 0, -0.03],
    }),
  inspectLoupe: (t: number): Pose =>
    makePose({
      hips: [0.12, 0, 0],
      neck: [0.3 + Math.sin(t * 1.2) * 0.03, 0, 0],
      armR: [-1.45, -0.28, 0.12],
      armL: [-0.85, 0.2, -0.1],
    }),
  microscope: (t: number): Pose =>
    makePose({
      hips: [0.26, 0, 0],
      neck: [0.38, 0, 0],
      armR: [-1.15, -0.12, 0.1],
      armL: [-1.05, 0.18, -0.1],
      lift: -0.6 + Math.sin(t * 1.5) * 0.05,
    }),
  presentCase: (t: number): Pose =>
    makePose({
      neck: [-0.08, -0.2, 0],
      armR: [-1.2, -0.32, 0.08],
      armL: [-0.9, 0.35, -0.08],
      lift: Math.sin(t * 1.4) * 0.06,
    }),
  laugh: (t: number): Pose => {
    const b = Math.sin(t * 11) * 0.05;
    return makePose({
      hips: [-0.05, 0.05, 0],
      neck: [-0.2 + b, 0.12, 0],
      armR: [-1.38 + b * 1.5, -0.28, 0.12],
      armL: [-0.65 + b, 0.2, -0.15],
      legR: [0, 0, 0.04],
      legL: [0, 0, -0.04],
    });
  },
  awkwardRub: (t: number): Pose => {
    const s = Math.sin(t * 13) * 0.09;
    return makePose({
      neck: [0.18, -0.12, 0.1],
      armR: [-1.12 + s, 0.32, 0.12],
      armL: [-1.1 - s, -0.32, -0.12],
      legR: [0, 0, 0.02],
      legL: [0, 0, -0.02],
    });
  },
  scratchHead: (t: number): Pose =>
    makePose({
      neck: [0.14, 0.1, 0.14],
      armR: [-2.32 + Math.sin(t * 8) * 0.06, -0.38, -0.28],
      armL: [-0.15, 0, -0.1],
    }),
  phoneHold: (): Pose =>
    makePose({
      neck: [0.22, -0.1, 0],
      armR: [-1.18, -0.3, 0.12],
      armL: [-0.15, 0, -0.08],
    }),
  oldSoldier: (t: number): Pose =>
    makePose({
      hips: [-0.04, 0, 0],
      neck: [-0.12 + Math.sin(t) * 0.01, 0.08, 0],
      armR: [0.06, 0, 0.08],
      armL: [0.06, 0, -0.08],
      legR: [0, 0, 0.08],
      legL: [0, 0, -0.08],
    }),
  tableLean: (t: number): Pose =>
    makePose(
      {
        hips: [0.08, 0, 0],
        neck: [0.1, Math.sin(t * 0.35) * 0.1, 0],
        armR: [-0.62, -0.12, 0.08],
        armL: [-0.58, 0.12, -0.08],
      },
      P.idle(t),
    ),
  operateLow: (t: number): Pose => {
    const w = Math.sin(t * 3.2);
    return makePose({
      hips: [0.18, 0, 0],
      neck: [0.38, Math.sin(t * 0.8) * 0.12, 0],
      armR: [-1.02 + w * 0.12, -0.18, 0.1],
      armL: [-0.96 - w * 0.1, 0.22, -0.1],
    });
  },
  sweepSwarf: (t: number): Pose => {
    const s = Math.sin(t * 5.6);
    return makePose({
      hips: [0.24, s * 0.08, 0],
      neck: [0.42, s * 0.1, 0],
      armR: [-1.05 + s * 0.35, -0.2 + s * 0.28, 0.12],
      armL: [-0.75, 0.3, -0.12],
      lift: -0.4,
    });
  },
  scopeObserve: (yaw = 0, pitch = 0, t = 0): Pose =>
    makePose({
      neck: [-pitch * 0.5 + Math.sin(t * 1.3) * 0.012, yaw * 0.5, 0],
      armR: [-1.96 - pitch, yaw * 0.45, 0.04],
      armL: [-0.35, 0.1, -0.1],
      lift: Math.sin(t * 0.8) * 0.12,
    }),
  pistolAim: (pitchDown = 0, yaw = 0, twoHand = true, sway = 0): Pose =>
    makePose({
      hips: [0, yaw * 0.4, 0],
      neck: [pitchDown * 0.45, yaw * 0.55, 0],
      armR: [-1.98 + pitchDown, yaw, 0.04 + sway],
      armL: twoHand ? [-1.88 + pitchDown, yaw - 0.34, -0.24 + sway * 0.5] : [0.05, 0, -0.1],
      legR: [0, 0, 0.08],
      legL: [0, 0, -0.08],
    }),
};

export function syncAimProp(mount: THREE.Object3D, pose: Pose, pitchDown = 0, yawOffset = 0): void {
  const armRx = pose.armR?.[0] ?? -1.98;
  mount.rotation.x = -(armRx + Math.PI / 2) + pitchDown;
  mount.rotation.y = yawOffset - (pose.armR?.[1] ?? 0) * 0.6;
}

export type V3 = [number, number, number];

export function mix(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function mix3(a: V3, b: V3, t: number): V3 {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
}

export function ease3(a: V3, b: V3, t: number): V3 {
  return mix3(a, b, smoothstep(clamp01(t)));
}

export interface CamOpts {
  fov: number;
  roll?: number;
  offsetX?: number;
  offsetY?: number;
  up?: V3;
}

const _pos = new THREE.Vector3();
const _tgt = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _right = new THREE.Vector3();
const _upv = new THREE.Vector3();
const _upWorld = new THREE.Vector3(0, 1, 0);

export function setCamera(cam: THREE.PerspectiveCamera, pos: V3, target: V3, opts: CamOpts): void {
  _pos.set(pos[0], pos[1], pos[2]);
  _tgt.set(target[0], target[1], target[2]);
  _upWorld.set(...(opts.up ?? [0, 1, 0]));
  _dir.subVectors(_tgt, _pos).normalize();
  _right.crossVectors(_dir, _upWorld).normalize();
  _upv.crossVectors(_right, _dir).normalize();
  _tgt.addScaledVector(_right, opts.offsetX ?? 0).addScaledVector(_upv, opts.offsetY ?? 0);
  cam.position.copy(_pos);
  cam.up.copy(_upWorld);
  if (opts.roll) cam.up.applyAxisAngle(_dir, opts.roll);
  cam.lookAt(_tgt);
  if (cam.fov !== opts.fov) {
    cam.fov = opts.fov;
  }
  cam.near = opts.fov < 12 ? 0.02 : 0.05;
  cam.far = 40000;
  cam.updateProjectionMatrix();
}

export function dampOsc(t: number, events: readonly number[], freq: number, decay: number): number {
  let s = 0;
  for (const e of events) {
    const dt = t - e;
    if (dt >= 0) s += Math.exp(-dt * decay) * Math.sin(dt * freq);
  }
  return s;
}

export function impulse(t: number, events: readonly number[], decay: number): number {
  let s = 0;
  for (const e of events) {
    const dt = t - e;
    if (dt >= 0) s += Math.exp(-dt * decay);
  }
  return s;
}

const _invHips = new THREE.Matrix4();
const _targetH = new THREE.Vector3();
const _dirH = new THREE.Vector3();
const _downV = new THREE.Vector3(0, -1, 0);
const _qAim = new THREE.Quaternion();
const _eAim = new THREE.Euler(0, 0, 0, "XYZ");

export function aimArmAt(fig: Figure, joint: "armL" | "armR", targetWorld: THREE.Vector3): Euler3 {
  fig.root.updateMatrixWorld(true);
  _invHips.copy(fig.joints.hips.matrixWorld).invert();
  _targetH.copy(targetWorld).applyMatrix4(_invHips);
  const sx = joint === "armR" ? -5 : 5;
  _dirH.set(_targetH.x - sx, _targetH.y - 10, _targetH.z).normalize();
  _qAim.setFromUnitVectors(_downV, _dirH);
  _eAim.setFromQuaternion(_qAim, "XYZ");
  return [_eAim.x, _eAim.y, _eAim.z];
}

import * as THREE from "three";
import { applyPose, lerpPose, type Figure, type Pose } from "@agentbench/voxel-kit";

export const clamp01 = (x: number): number => (x < 0 ? 0 : x > 1 ? 1 : x);
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const seg = (t: number, a: number, b: number): number => clamp01((t - a) / (b - a));
export function smooth(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}
export function easeIO(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}
export function fadeWindow(t: number, start: number, end: number, fin: number, fout: number): number {
  if (t < start || t > end) return 0;
  const a = fin <= 0 ? 1 : smooth(seg(t, start, start + fin));
  const b = fout <= 0 ? 1 : 1 - smooth(seg(t, end - fout, end));
  return Math.min(a, b);
}
export function hash1(n: number): number {
  let x = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}
export function noise1(x: number): number {
  const i = Math.floor(x);
  const f = x - i;
  return lerp(hash1(i), hash1(i + 1), smooth(f));
}

const _m4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scl = new THREE.Vector3();

/** Position an object in world space from a local matrix relative to a reference object. */
export function placeWorldFromLocal(obj: THREE.Object3D, ref: THREE.Object3D, localPos: THREE.Vector3, localEuler?: THREE.Euler, localScale?: number): void {
  ref.updateWorldMatrix(true, false);
  _pos.copy(localPos);
  if (localEuler) _quat.setFromEuler(localEuler);
  else _quat.identity();
  const s = localScale ?? 1;
  _scl.set(s, s, s);
  _m4.compose(_pos, _quat, _scl);
  _m4.premultiply(ref.matrixWorld);
  obj.matrixAutoUpdate = true;
  _m4.decompose(obj.position, obj.quaternion, obj.scale);
  obj.updateMatrix();
}

export function syncToAnchor(obj: THREE.Object3D, anchor: THREE.Object3D, offsetPos?: THREE.Vector3, offsetEuler?: THREE.Euler): void {
  anchor.updateWorldMatrix(true, false);
  const m = new THREE.Matrix4().copy(anchor.matrixWorld);
  if (offsetPos || offsetEuler) {
    const lm = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    if (offsetEuler) q.setFromEuler(offsetEuler);
    lm.compose(offsetPos ?? new THREE.Vector3(), q, new THREE.Vector3(1, 1, 1));
    m.multiply(lm);
  }
  obj.matrixAutoUpdate = true;
  m.decompose(obj.position, obj.quaternion, obj.scale);
  obj.updateMatrix();
}

const _camTarget = new THREE.Vector3();
const _camUp = new THREE.Vector3(0, 1, 0);
const _zAxis = new THREE.Vector3(0, 0, 1);

export function setCamera(
  cam: THREE.PerspectiveCamera,
  pos: THREE.Vector3 | [number, number, number],
  target: THREE.Vector3 | [number, number, number],
  fov: number,
  rollDeg = 0,
): void {
  if (Array.isArray(pos)) cam.position.set(pos[0], pos[1], pos[2]);
  else cam.position.copy(pos);
  if (Array.isArray(target)) _camTarget.set(target[0], target[1], target[2]);
  else _camTarget.copy(target);
  const roll = (rollDeg * Math.PI) / 180;
  if (Math.abs(roll) > 1e-5) {
    const dir = new THREE.Vector3().subVectors(_camTarget, cam.position).normalize();
    _camUp.set(0, 1, 0).applyAxisAngle(dir, roll);
    cam.up.copy(_camUp);
  } else {
    cam.up.set(0, 1, 0);
  }
  cam.lookAt(_camTarget);
  void _zAxis;
  if (Math.abs(cam.fov - fov) > 1e-4) {
    cam.fov = fov;
    cam.updateProjectionMatrix();
  }
}

/** Linear interpolation of camera position & target with eased progress. */
export function moveCamera(
  cam: THREE.PerspectiveCamera,
  fromPos: [number, number, number],
  toPos: [number, number, number],
  fromTarget: [number, number, number],
  toTarget: [number, number, number],
  u: number,
  fovFrom: number,
  fovTo: number = fovFrom,
  rollDeg = 0,
): void {
  const k = smooth(u);
  setCamera(
    cam,
    [lerp(fromPos[0], toPos[0], k), lerp(fromPos[1], toPos[1], k), lerp(fromPos[2], toPos[2], k)],
    [lerp(fromTarget[0], toTarget[0], k), lerp(fromTarget[1], toTarget[1], k), lerp(fromTarget[2], toTarget[2], k)],
    lerp(fovFrom, fovTo, k),
    rollDeg,
  );
}

export function setPose(fig: Figure, pose: Pose): void {
  applyPose(fig, pose);
}

export function blendTo(fig: Figure, a: Pose, b: Pose, t: number): void {
  applyPose(fig, lerpPose(a, b, t));
}

/** Smoothly hold a pose blended from idle by weight w. */
export function withIdle(base: Pose, time: number, w: number): Pose {
  // Return a deterministic gentle breathing variation around base
  const b = Math.sin(time * 1.6) * w;
  return {
    hips: base.hips ?? [0, 0, 0],
    neck: [
      (base.neck?.[0] ?? 0) + b * 0.025,
      (base.neck?.[1] ?? 0) + Math.sin(time * 0.5) * 0.03 * w,
      base.neck?.[2] ?? 0,
    ],
    armR: base.armR,
    armL: base.armL,
    legR: base.legR,
    legL: base.legL,
    lift: (base.lift ?? 0) + b * 0.05,
  };
}

export function disposeGroup(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.geometry?.dispose();
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) m?.dispose();
    }
  });
}

/** Piecewise-smooth pose keyframe track: keys are [time, Pose] sorted by time. */
export function poseTrack(keys: Array<[number, Pose]>, t: number): Pose {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, a] = keys[i];
    const [t1, b] = keys[i + 1];
    if (t >= t0 && t <= t1) return lerpPose(a, b, smooth(seg(t, t0, t1)));
  }
  return keys[keys.length - 1][1];
}

export function vecTrack(keys: Array<[number, [number, number, number]]>, t: number): [number, number, number] {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, a] = keys[i];
    const [t1, b] = keys[i + 1];
    if (t >= t0 && t <= t1) {
      const k = smooth(seg(t, t0, t1));
      return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
    }
  }
  return keys[keys.length - 1][1];
}

export function scalarTrack(keys: Array<[number, number]>, t: number): number {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, a] = keys[i];
    const [t1, b] = keys[i + 1];
    if (t >= t0 && t <= t1) return lerp(a, b, smooth(seg(t, t0, t1)));
  }
  return keys[keys.length - 1][1];
}

/** Constant-pace polyline waypoint interpolation along 2D ground path. */
export function groundPath(points: Array<[number, number]>, u: number): [number, number] {
  if (u <= 0) return points[0];
  if (u >= 1) return points[points.length - 1];
  const lens: number[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const l = Math.hypot(points[i + 1][0] - points[i][0], points[i + 1][1] - points[i][1]);
    lens.push(l);
    total += l;
  }
  let target = u * total;
  for (let i = 0; i < lens.length; i++) {
    if (target <= lens[i] || i === lens.length - 1) {
      const k = lens[i] > 0 ? target / lens[i] : 0;
      return [lerp(points[i][0], points[i + 1][0], k), lerp(points[i][1], points[i + 1][1], k)];
    }
    target -= lens[i];
  }
  return points[points.length - 1];
}

/** Heading angle around Y so a +Z-facing figure faces toward (dx, dz). */
export function faceYaw(fromX: number, fromZ: number, toX: number, toZ: number): number {
  return Math.atan2(toX - fromX, toZ - fromZ);
}


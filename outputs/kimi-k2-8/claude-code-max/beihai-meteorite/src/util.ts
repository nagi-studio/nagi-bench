import * as THREE from "three";
import { lerpPose, type Pose } from "@agentbench/voxel-kit";
import { clamp01, smoothstep } from "@agentbench/cinematic-player";

/** Deterministic PRNG. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic 3D lattice hash -> 0..1 */
export function hash3(x: number, y: number, z: number): number {
  let h = (x * 374761393 + y * 668265263 + z * 1274126177) | 0;
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/** Trilinear value noise over the integer lattice. */
export function valueNoise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const sx = xf * xf * (3 - 2 * xf), sy = yf * yf * (3 - 2 * yf), sz = zf * zf * (3 - 2 * zf);
  let acc = 0;
  for (let dz = 0; dz <= 1; dz++)
    for (let dy = 0; dy <= 1; dy++)
      for (let dx = 0; dx <= 1; dx++) {
        const w = (dx ? sx : 1 - sx) * (dy ? sy : 1 - sy) * (dz ? sz : 1 - sz);
        acc += w * hash3(xi + dx, yi + dy, zi + dz);
      }
  return acc;
}

export function fbm3(x: number, y: number, z: number, octaves = 3): number {
  let sum = 0, amp = 0.5, freq = 1;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise3(x * freq, y * freq, z * freq);
    amp *= 0.5;
    freq *= 2.1;
  }
  return sum;
}

export interface CamKey {
  t: number;
  pos: [number, number, number];
  look: [number, number, number];
  fov?: number;
}

const _pos = new THREE.Vector3();
const _look = new THREE.Vector3();
const _pa = new THREE.Vector3();
const _pb = new THREE.Vector3();
const _la = new THREE.Vector3();
const _lb = new THREE.Vector3();

/**
 * Sample a camera keyframe track at local time t and apply it. Position and
 * look-at are smooth-stepped between keys; fov is linear. Pure function of t.
 */
export function applyCamTrack(camera: THREE.PerspectiveCamera, keys: CamKey[], t: number): void {
  if (keys.length === 0) return;
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1]!.t) i++;
  const a = keys[i]!;
  const b = keys[Math.min(i + 1, keys.length - 1)]!;
  const span = b.t - a.t;
  const raw = span > 0 ? clamp01((t - a.t) / span) : 1;
  const k = smoothstep(raw);
  _pa.set(...a.pos); _pb.set(...b.pos);
  _la.set(...a.look); _lb.set(...b.look);
  _pos.lerpVectors(_pa, _pb, k);
  _look.lerpVectors(_la, _lb, k);
  camera.position.copy(_pos);
  camera.lookAt(_look);
  const fa = a.fov ?? 45, fb = b.fov ?? 45;
  const fov = fa + (fb - fa) * k;
  if (Math.abs(camera.fov - fov) > 1e-4) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
}

export interface PoseKey {
  t: number;
  pose: Pose;
}

/** Sample a pose keyframe track at time t (lerped), pure function of t. */
export function samplePose(keys: PoseKey[], t: number): Pose {
  if (keys.length === 0) return {};
  if (t <= keys[0]!.t) return keys[0]!.pose;
  const last = keys[keys.length - 1]!;
  if (t >= last.t) return last.pose;
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1]!.t) i++;
  const a = keys[i]!, b = keys[i + 1]!;
  const k = smoothstep(clamp01((t - a.t) / (b.t - a.t)));
  return lerpPose(a.pose, b.pose, k);
}

export function lerp(a: number, b: number, k: number): number {
  return a + (b - a) * k;
}

export function lerp3(a: readonly number[], b: readonly number[], k: number): [number, number, number] {
  return [lerp(a[0]!, b[0]!, k), lerp(a[1]!, b[1]!, k), lerp(a[2]!, b[2]!, k)];
}

export const D2R = Math.PI / 180;

/** Plain colour box, the workhorse of the block world. */
export function box(
  w: number, h: number, d: number,
  color: number,
  opts: { roughness?: number; metalness?: number; emissive?: number; emissiveIntensity?: number } = {},
): THREE.Mesh {
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.92,
    metalness: opts.metalness ?? 0,
  });
  if (opts.emissive !== undefined) {
    mat.emissive = new THREE.Color(opts.emissive);
    mat.emissiveIntensity = opts.emissiveIntensity ?? 1;
  }
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function setShadows(root: THREE.Object3D, cast: boolean, receive: boolean): void {
  root.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      o.castShadow = cast;
      o.receiveShadow = receive;
    }
  });
}

/** Simple glow sprite texture drawn on a small canvas (radial gradient). */
export function makeGlowTexture(inner: string, outer: string, size = 128): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.25, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

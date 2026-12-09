import * as THREE from "three";
import type { PerspectiveCamera } from "three";

/**
 * A deterministic pool of little cubes for gas, vapour, sparks, smoke and ice.
 * Every frame is rebuilt from absolute time, so seeking and replay match exactly.
 */
export class Puffs {
  readonly mesh: THREE.InstancedMesh;
  private count = 0;
  private readonly matrix = new THREE.Matrix4();
  private readonly colour = new THREE.Color();

  constructor(readonly max: number, material: THREE.Material) {
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, max);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.setColorAt(0, this.colour.setRGB(1, 1, 1));
    this.mesh.instanceColor!.setUsage(THREE.DynamicDrawUsage);
    this.mesh.count = 0;
  }

  begin(): void {
    this.count = 0;
  }

  add(x: number, y: number, z: number, size: number, r: number, g: number, b: number, spin = 0): void {
    if (this.count >= this.max || size <= 0) return;
    const s = size;
    this.matrix.makeRotationFromEuler(new THREE.Euler(spin * 1.3, spin * 2.1, spin * 0.7));
    this.matrix.scale(new THREE.Vector3(s, s, s));
    this.matrix.setPosition(x, y, z);
    this.mesh.setMatrixAt(this.count, this.matrix);
    this.mesh.setColorAt(this.count, this.colour.setRGB(r, g, b));
    this.count++;
  }

  end(): void {
    this.mesh.count = this.count;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}

export interface JetSpec {
  /** Emission point, or the emitter's position at the moment a particle is born. */
  origin: THREE.Vector3 | ((time: number) => THREE.Vector3);
  /** Unit direction of the jet, or the direction at a given film time. */
  dir: THREE.Vector3 | ((time: number) => THREE.Vector3);
  /** Film time at which the jet starts. */
  start: number;
  /** Seconds the valve stays open. */
  duration: number;
  /** Cubes alive at any moment. */
  count: number;
  speed: number;
  spread: number;
  life: number;
  size: number;
  seed: number;
  colour: [number, number, number];
  /** Optional second colour the particles cool into (blood turning to ice). */
  colour2?: [number, number, number];
  /** Optional gravity (sparks in air). */
  gravity?: number;
  /** Optional drag: velocity multiplier per second (smoke). */
  drag?: number;
}

const tmp = new THREE.Vector3();
const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();

function basis(dir: THREE.Vector3): [THREE.Vector3, THREE.Vector3] {
  const ref = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const u = new THREE.Vector3().crossVectors(dir, ref).normalize();
  const v = new THREE.Vector3().crossVectors(dir, u).normalize();
  return [u, v];
}

/** Emit one valve's worth of cubes into a pool at absolute time `t`. */
export function emitJet(pool: Puffs, spec: JetSpec, t: number): void {
  if (t < spec.start || t > spec.start + spec.duration + spec.life) return;
  const dir = typeof spec.dir === "function" ? spec.dir(t) : spec.dir;
  const [u, v] = basis(dir);
  const period = spec.duration / spec.count;
  for (let i = 0; i < spec.count; i++) {
    const birth = spec.start + (i + 0.5) * period;
    const age = t - birth;
    if (age < 0 || age > spec.life) continue;
    const h = (n: number) => {
      let x = Math.imul(i + 1, 2654435761) ^ Math.imul(n + 3, 40503) ^ Math.imul(spec.seed + 11, 2246822519);
      x = Math.imul(x ^ (x >>> 15), 2246822519);
      x ^= x >>> 13;
      return (x >>> 0) / 4294967296;
    };
    const a = h(1) * Math.PI * 2;
    const r = Math.sqrt(h(2)) * spec.spread;
    const speed = spec.speed * (0.55 + 0.45 * h(3));
    const drag = spec.drag ?? 0;
    // distance travelled under linear drag: v0 * (1 - e^{-kt}) / k
    const travelled = drag > 0 ? (speed * (1 - Math.exp(-drag * age))) / drag : speed * age;
    tmp.copy(dir).multiplyScalar(travelled);
    tmpA.copy(u).multiplyScalar(Math.cos(a) * r * travelled);
    tmpB.copy(v).multiplyScalar(Math.sin(a) * r * travelled);
    tmp.add(tmpA).add(tmpB).add(typeof spec.origin === "function" ? spec.origin(birth) : spec.origin);
    if (spec.gravity) tmp.y -= 0.5 * spec.gravity * age * age;
    const k = age / spec.life;
    const size = spec.size * (0.5 + 0.9 * Math.sin(Math.min(1, k * 1.6) * Math.PI * 0.5)) * (1 - k * k);
    const c = spec.colour;
    const d = spec.colour2 ?? spec.colour;
    const m = spec.colour2 ? Math.min(1, Math.max(0, (k - 0.25) * 2.2)) : 0;
    pool.add(tmp.x, tmp.y, tmp.z, size, c[0] + (d[0] - c[0]) * m, c[1] + (d[1] - c[1]) * m, c[2] + (d[2] - c[2]) * m, h(4) * 6 + age * 2);
  }
}

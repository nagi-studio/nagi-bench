import * as THREE from "three";
import { float as floatPose, lerpPose, type Pose } from "@agentbench/voxel-kit";
import { breathe, poseAt, pulse, type PoseKey } from "../stage/acting";
import { emitJet, type JetSpec } from "../stage/fx";
import type { Delegate, SpaceSet } from "../stage/sets/space";
import { blankTexture } from "../stage/figures";
import { makeMagazine, makeRound, makeScope } from "../stage/props";
import { clamp01, easeIn, hash, ramp, smooth, smoother, wobble } from "../stage/units";
import { EV, SHOT_TIMES, sunProgressAt } from "./timing";

/**
 * Blocking for the orbit sequences. Everything here is a pure function of film time:
 * the thirty delegates, the photographer, Zhang Beihai, the thirty rounds in flight,
 * the gas, the blood that freezes. Call apply(t) from any shot and the stage is set.
 */

const REST: Pose = {};
const UP = new THREE.Vector3(0, 1, 0);

// --- 章北海 -------------------------------------------------------------------
const Z_DRIFT: Pose = { hips: [-0.1, 0, 0.03], neck: [0.06, 0, 0], armR: [-0.5, 0, -0.2], armL: [-0.42, 0, 0.22], legR: [-0.28, 0, 0.06], legL: [-0.1, 0, -0.08] };
const Z_LOOK_SUN: Pose = { ...Z_DRIFT, neck: [0.02, 0.75, 0] };
const Z_LOOK_EARTH: Pose = { ...Z_DRIFT, neck: [0.02, 0.55, 0] };
const Z_SCOPE: Pose = { ...Z_DRIFT, neck: [0.02, 0.1, 0], armR: [-0.35, 0, -0.25], armL: [-1.95, 0, -0.3] };
const Z_GLOVE: Pose = { ...Z_DRIFT, neck: [0.24, -0.1, 0], armR: [-1.1, 0, 0.45], armL: [-1.25, 0, -0.6] };
const Z_POCKET: Pose = { ...Z_DRIFT, neck: [0.2, -0.3, 0], armR: [0.15, 0, 0.1], armL: [-0.6, 0, 0.2] };
const Z_HOLD: Pose = { ...Z_DRIFT, neck: [0.14, 0.15, 0], armR: [-1.2, 0, 0.3], armL: [-1.1, 0, -0.3] };
const Z_MOUNT: Pose = { ...Z_HOLD, neck: [0.16, 0.05, 0], armL: [-1.35, 0, -0.55] };
const Z_AIM: Pose = { hips: [-0.06, 0, 0], neck: [0.02, 0, 0], armR: [-Math.PI / 2, 0, 0.09], armL: [-Math.PI / 2, 0, -0.24], legR: [-0.35, 0, 0.08], legL: [-0.12, 0, -0.1] };
const Z_RELOAD: Pose = { ...Z_AIM, neck: [0.16, 0, 0], armR: [-1.22, 0, 0.22], armL: [-1.3, 0, -0.55] };
const Z_LOWER: Pose = { ...Z_DRIFT, armR: [-0.85, 0, 0.05], armL: [-0.5, 0, 0.2] };

const Z_KEYS: PoseKey[] = [
  [222, Z_DRIFT],
  [240, Z_DRIFT],
  [247, Z_LOOK_EARTH],
  [258, Z_LOOK_SUN],
  [263.6, Z_LOOK_SUN],
  [265.4, Z_SCOPE],
  [280.4, Z_SCOPE],
  [281.8, Z_GLOVE],
  [284.4, Z_GLOVE],
  [285.6, Z_POCKET],
  [286.8, Z_HOLD],
  [288.0, Z_MOUNT],
  [289.4, Z_MOUNT],
  [290.8, Z_AIM],
  [320.6, Z_AIM],
  [323.4, Z_LOWER],
  [340, Z_LOWER],
];

const Z_KEYS_COLD: PoseKey[] = [
  [0, Z_DRIFT],
  [8.0, Z_LOOK_SUN],
  [13.0, Z_LOOK_SUN],
  [15.8, { ...Z_DRIFT, neck: [0.02, 0.1, 0] }],
  [17.4, Z_SCOPE],
  [20, Z_SCOPE],
];

// --- 合影者 -------------------------------------------------------------------
function formationPose(t: number, seed: number): Pose {
  return lerpPose(REST, floatPose(t * 0.5 + seed * 3.7), 0.5);
}

function panicPose(t: number, seed: number): Pose {
  const a = t * 7 + seed;
  return {
    hips: [Math.sin(a * 0.4) * 0.25, Math.sin(a * 0.3) * 0.4, Math.sin(a * 0.5) * 0.2],
    neck: [Math.sin(a * 1.3) * 0.3, Math.sin(a * 0.9) * 0.5, 0],
    armR: [-2.2 + Math.sin(a) * 0.9, 0, -0.5 - Math.sin(a * 1.1) * 0.3],
    armL: [-2.0 + Math.sin(a + 1.3) * 0.9, 0, 0.5 + Math.sin(a * 0.8) * 0.3],
    legR: [-0.5 + Math.sin(a * 1.2) * 0.5, 0, 0.1],
    legL: [-0.2 + Math.sin(a * 1.4 + 2) * 0.5, 0, -0.1],
  };
}

function limpPose(t: number, seed: number): Pose {
  return {
    hips: [-0.3, 0, 0.2],
    neck: [0.35, 0.3, 0.1],
    armR: [-1.3 + Math.sin(t * 0.8 + seed) * 0.2, 0, -0.7],
    armL: [-0.9 + Math.sin(t * 0.7 + seed + 2) * 0.2, 0, 0.8],
    legR: [-0.5, 0, 0.25],
    legL: [0.1, 0, -0.3],
  };
}

function fleePose(t: number, seed: number): Pose {
  return {
    hips: [-0.35, 0, 0],
    neck: [-0.2, 0, 0],
    armR: [-2.6, 0, -0.15],
    armL: [-2.6, 0, 0.15],
    legR: [0.15 + Math.sin(t * 5 + seed) * 0.15, 0, 0.08],
    legL: [0.25 + Math.sin(t * 5 + seed + 2) * 0.15, 0, -0.08],
  };
}

const PHOTO_HOLD: Pose = { hips: [-0.12, 0, 0.04], neck: [0.05, 0, 0], armR: [-1.5, 0, 0.25], armL: [-1.5, 0, -0.35], legR: [-0.4, 0, 0.08], legL: [-0.15, 0, -0.1] };

function photoDirect(t: number): Pose {
  return {
    ...PHOTO_HOLD,
    neck: [0.0, Math.sin(t * 1.1) * 0.3, 0],
    armR: [-2.5 + Math.sin(t * 2.3) * 0.35, 0, -0.3],
    armL: [-1.9 + Math.sin(t * 2.3 + 1.6) * 0.3, 0, 0.45],
  };
}

function lerpAngle(a: number, b: number, t: number): number {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

function crackTexture(seed: number): THREE.CanvasTexture {
  const size = 32;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#e6ecf1";
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = "#5b6670";
  ctx.lineWidth = 1;
  const cx = 12 + hash(seed, 1) * 8, cy = 12 + hash(seed, 2) * 8;
  for (let i = 0; i < 9; i++) {
    let x = cx, y = cy;
    const a = (i / 9) * Math.PI * 2 + hash(seed, i + 3) * 0.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 5; s++) {
      x += Math.cos(a + (hash(seed, i * 7 + s) - 0.5) * 1.3) * 4.5;
      y += Math.sin(a + (hash(seed, i * 7 + s + 20) - 0.5) * 1.3) * 4.5;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.fillStyle = "#8a0f14";
  for (let i = 0; i < 16; i++) {
    const r = hash(seed, i + 40) * 6;
    const a = hash(seed, i + 60) * Math.PI * 2;
    ctx.fillRect(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), 1 + Math.floor(hash(seed, i + 80) * 2), 1 + Math.floor(hash(seed, i + 90) * 2));
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const VICTIM_A = 5; // front row, two places to the right of the targets
const VICTIM_B = 11; // second row
const CRACK_AT = [306.5, 308.2, 309.6];

export class SpaceScene {
  readonly freeScope: THREE.Mesh;
  readonly reloadMag: THREE.Mesh;
  readonly bullets: THREE.Mesh[] = [];
  readonly muzzle = new THREE.Vector3();
  readonly targets: THREE.Vector3[] = [];
  readonly eye = new THREE.Vector3(0, 0.42, -0.6);
  private readonly bulletDir: THREE.Vector3[] = [];
  private readonly bulletSpeed: number[] = [];
  private readonly hitTime = new Map<number, number>();
  private readonly jets: JetSpec[] = [];
  private readonly crackTextures: THREE.CanvasTexture[];
  private readonly hatchOut: THREE.Vector3;
  private readonly hatchMid: THREE.Vector3;
  private readonly photoSlot: THREE.Vector3;
  private readonly gloveStart = new THREE.Vector3();
  private readonly scopeStart = new THREE.Vector3();
  private readonly tmp = new THREE.Vector3();
  private readonly tmp2 = new THREE.Vector3();
  private readonly dir = new THREE.Vector3();
  private readonly side = new THREE.Vector3();
  private readonly firstImpact = SHOT_TIMES[0]! + EV.flight;

  constructor(readonly set: SpaceSet) {
    const s = set;
    this.hatchOut = s.hatchPoint.clone().addScaledVector(s.axis, 1.2);
    this.hatchMid = s.hatchPoint.clone().addScaledVector(s.axis, 15);
    this.photoSlot = s.groupCentre.clone().addScaledVector(s.facing, 17).add(new THREE.Vector3(0, -0.8, 0));
    this.side.set(s.facing.z, 0, -s.facing.x).normalize();

    this.freeScope = makeScope();
    this.freeScope.visible = false;
    s.group.add(this.freeScope);
    this.reloadMag = makeMagazine();
    this.reloadMag.visible = false;
    s.zhang.figure.anchors.handL.add(this.reloadMag);

    for (const d of s.delegates) if (d.target >= 0) this.targets[d.target] = d.slot.clone().add(new THREE.Vector3(0, 0.35, 0));
    this.crackTextures = [crackTexture(1), crackTexture(2), crackTexture(3)];

    // The muzzle position is fixed once he is on aim; bullets leave from there.
    s.zhang.root.position.set(0, -1.2, 0);
    s.zhang.root.rotation.set(0, Math.PI, 0);
    s.zhang.pose(Z_AIM);
    s.zhang.root.updateMatrixWorld(true);
    s.pistol.muzzle.getWorldPosition(this.muzzle);
    // Where the glove and the scope are let go.
    s.zhang.pose(Z_GLOVE);
    s.zhang.root.updateMatrixWorld(true);
    s.zhang.figure.anchors.handR.getWorldPosition(this.gloveStart);
    s.zhang.pose(Z_SCOPE);
    s.zhang.root.updateMatrixWorld(true);
    s.zhang.figure.anchors.handL.getWorldPosition(this.scopeStart);

    const proto = makeRound(0.004, true, 3);
    for (let b = 0; b < 30; b++) {
      const burst = Math.floor(b / 10);
      const i = b % 10;
      const aim = this.tmp;
      if (i < 5) aim.copy(this.targets[burst]!);
      else if (b === 7) aim.copy(s.delegates[VICTIM_A]!.slot).add(new THREE.Vector3(0, 0.3, 0));
      else if (b === 16) aim.copy(s.delegates[VICTIM_B]!.slot).add(new THREE.Vector3(0, 0.4, 0));
      else {
        aim.copy(this.targets[burst]!)
          .addScaledVector(this.side, (hash(b, 1) > 0.5 ? 1 : -1) * (1.3 + hash(b, 2) * 1.6))
          .add(new THREE.Vector3(0, (hash(b, 3) - 0.3) * 2.6, 0));
      }
      const dir = aim.clone().sub(this.muzzle);
      const length = dir.length();
      dir.normalize();
      this.bulletDir.push(dir);
      this.bulletSpeed.push(length / EV.flight);
      const mesh = new THREE.Mesh(proto.geometry, proto.material);
      mesh.castShadow = true;
      mesh.visible = false;
      mesh.position.copy(this.muzzle);
      mesh.lookAt(aim);
      s.group.add(mesh);
      this.bullets.push(mesh);
    }

    this.buildJets();
  }

  private chest(index: number): THREE.Vector3 {
    return this.set.delegates[index]!.slot.clone().add(new THREE.Vector3(0, 0.35, 0));
  }

  private buildJets(): void {
    const s = this.set;
    const gas: [number, number, number] = [0.93, 0.96, 1.0];
    const blood: [number, number, number] = [0.78, 0.05, 0.06];
    const ice: [number, number, number] = [0.97, 0.9, 0.92];
    const hits: Array<{ bullet: number; victim: number }> = [];
    for (let b = 0; b < 30; b++) {
      const burst = Math.floor(b / 10);
      if (b % 10 < 5) hits.push({ bullet: b, victim: s.delegates.find((d) => d.target === burst)!.index });
    }
    hits.push({ bullet: 7, victim: VICTIM_A }, { bullet: 16, victim: VICTIM_B });

    for (const { bullet, victim } of hits) {
      const at = SHOT_TIMES[bullet]! + EV.flight;
      if (!this.hitTime.has(victim)) this.hitTime.set(victim, at);
      const origin = this.chest(victim).add(new THREE.Vector3((hash(bullet, 4) - 0.5) * 0.3, (hash(bullet, 5) - 0.5) * 0.4, (hash(bullet, 6) - 0.5) * 0.3));
      const dir = this.bulletDir[bullet]!;
      this.jets.push({
        origin, dir: dir.clone().negate(), start: at, duration: 0.45, count: 14, speed: 3.4, spread: 0.22, life: 1.5, size: 0.2, seed: bullet, colour: gas,
      });
      this.jets.push({
        origin, dir: dir.clone().add(new THREE.Vector3(0, 0.3, 0)).normalize(), start: at + 0.02, duration: 0.5, count: 10, speed: 2.4, spread: 0.4, life: 1.7, size: 0.3, seed: bullet + 40, colour: gas,
      });
      this.jets.push({
        origin: origin.clone().add(new THREE.Vector3(0, 0.5, 0)), dir: s.facing.clone().multiplyScalar(-0.6).add(new THREE.Vector3(0, 0.5, 0)).normalize(),
        start: at + 0.3, duration: 0.5, count: 7, speed: 1.5, spread: 0.7, life: 2.6, size: 0.075, seed: bullet + 80, colour: blood, colour2: ice,
      });
    }

    // The big white cloud between the first and second rows: a thruster pack going off.
    const t1 = s.delegates.find((d) => d.target === 1)!;
    const cloud = t1.slot.clone().add(new THREE.Vector3(0, 1.1, 0)).addScaledVector(s.facing, -1.2);
    const cloudAt = this.hitTime.get(t1.index)! + 0.35;
    this.jets.push({ origin: cloud, dir: UP, start: cloudAt, duration: 0.35, count: 46, speed: 2.1, spread: 1.5, life: 2.8, size: 0.62, seed: 201, colour: gas });
    this.jets.push({ origin: cloud, dir: new THREE.Vector3(0, -1, 0), start: cloudAt, duration: 0.35, count: 30, speed: 1.7, spread: 1.5, life: 2.6, size: 0.5, seed: 202, colour: gas });

    // The centre target's helmet: blood on the inside of the visor, then snow outside.
    const t2 = s.delegates.find((d) => d.target === 2)!;
    const helmet = t2.slot.clone().add(new THREE.Vector3(0, 0.62, 0)).addScaledVector(s.facing, 0.3);
    const bleedAt = this.hitTime.get(t2.index)! + 0.35;
    this.jets.push({
      origin: helmet, dir: s.facing.clone().multiplyScalar(0.7).add(new THREE.Vector3(0, 0.45, 0)).addScaledVector(this.side, -0.3).normalize(),
      start: bleedAt, duration: 1.1, count: 44, speed: 1.7, spread: 0.55, life: 3.2, size: 0.085, seed: 301, colour: blood, colour2: ice,
    });

    // Rounds that miss strike the hull behind them.
    for (let b = 0; b < 30; b++) {
      if (b % 10 < 5 || b === 7 || b === 16) continue;
      const dir = this.bulletDir[b]!;
      const travel = this.tmp.copy(s.hatchPoint).sub(this.muzzle).dot(s.axis) / dir.dot(s.axis);
      this.jets.push({
        origin: this.muzzle.clone().addScaledVector(dir, travel), dir: dir.clone().negate(), start: SHOT_TIMES[b]! + EV.flight,
        duration: 0.2, count: 6, speed: 1.6, spread: 0.8, life: 0.9, size: 0.26, seed: 400 + b, colour: [0.72, 0.74, 0.78],
      });
    }

    // The five keep venting until they are hauled inside.
    for (const [index, at] of this.hitTime) {
      this.jets.push({
        origin: this.chest(index), dir: this.bulletDir[0]!.clone().negate().add(new THREE.Vector3(0, 0.25, 0)).normalize(),
        start: at + 0.6, duration: 8, count: 60, speed: 1.1, spread: 0.25, life: 1.6, size: 0.16, seed: 500 + index, colour: gas,
      });
    }

    // Everyone's thrusters at full power on the way home.
    for (const d of s.delegates) {
      if (d.victim) continue;
      const fleeAt = EV.flee + hash(d.index, 5) * 1.3;
      const back = d.slot.clone().sub(this.hatchOut).normalize();
      this.jets.push({
        origin: (time) => this.delegatePosition(d, time, new THREE.Vector3()),
        dir: back, start: fleeAt, duration: 3.0, count: 22, speed: 2.2, spread: 0.18, life: 1.3, size: 0.34, seed: 600 + d.index, colour: gas,
      });
    }

    // Zhang's own pack, on the way to Base One.
    this.jets.push({
      origin: (time) => {
        const yaw = this.zhangYaw(time);
        return this.zhangCentre(time, new THREE.Vector3()).add(new THREE.Vector3(-0.45 * Math.sin(yaw), 1.3, -0.45 * Math.cos(yaw)));
      },
      dir: (time) => {
        const yaw = this.zhangYaw(time);
        return new THREE.Vector3(-Math.sin(yaw), 0.1, -Math.cos(yaw)).normalize();
      },
      start: EV.thrust, duration: 14, count: 110, speed: 1.9, spread: 0.2, life: 1.7, size: 0.3, seed: 700, colour: gas,
    });
  }

  /** Zhang's heading: towards the station until he turns for home. */
  zhangYaw(t: number): number {
    return Math.PI * (1 - smooth((t - 318.6) / 3.4));
  }

  /** Where Zhang's feet are at time `t`. */
  zhangCentre(t: number, out: THREE.Vector3): THREE.Vector3 {
    const leave = Math.max(0, t - EV.thrust);
    return out.set(wobble(t * 0.13, 1) * 0.12, -1.2 + wobble(t * 0.11, 2) * 0.1, 0.5 * 0.35 * leave * leave + wobble(t * 0.09, 3) * 0.1);
  }

  /** World position of a delegate's body centre at time `t` (formation slot, exit and flight home). */
  delegatePosition(d: Delegate, t: number, out: THREE.Vector3): THREE.Vector3 {
    const k = (t - (EV.exitStart + (29 - d.index) * EV.exitGap)) / EV.exitTravel;
    if (k < 1) {
      if (k <= 0) return out.copy(this.hatchOut);
      if (k < 0.3) return out.lerpVectors(this.hatchOut, this.hatchMid, smooth(k / 0.3));
      return out.lerpVectors(this.hatchMid, d.slot, smoother((k - 0.3) / 0.7));
    }
    out.copy(d.slot);
    out.x += wobble(t * 0.21, d.seed) * 0.18;
    out.y += wobble(t * 0.17, d.seed + 3) * 0.16;
    out.z += wobble(t * 0.19, d.seed + 6) * 0.18;
    const fk = (t - (EV.flee + hash(d.index, 5) * 1.3 + (d.victim ? 0.9 : 0))) / 3.2;
    if (fk > 0) out.lerpVectors(d.slot, this.hatchOut, easeIn(clamp01(fk)));
    return out;
  }

  private setCracked(d: Delegate, on: boolean): void {
    const m = d.actor.visorMaterial;
    if (!m || d.cracked === on) return;
    d.cracked = on;
    d.actor.visorLocked = on;
    if (on) {
      m.map = this.crackTextures[d.target] ?? null;
      m.color.set(0xffffff);
      m.opacity = 1;
      m.roughness = 0.75;
      m.metalness = 0;
      m.emissiveIntensity = 0;
    } else {
      m.map = blankTexture();
      m.color.set(0xd9a441);
      m.opacity = 0.55;
      m.roughness = 0.22;
      m.metalness = 0.35;
      m.emissiveIntensity = 0.35;
    }
    m.needsUpdate = true;
  }

  /** Position of round `b` at time `t`, if it is in the air. */
  bulletPosition(b: number, t: number, out: THREE.Vector3): boolean {
    const dt = t - SHOT_TIMES[b]!;
    if (dt < 0 || dt >= EV.flight) return false;
    out.copy(this.muzzle).addScaledVector(this.bulletDir[b]!, this.bulletSpeed[b]! * dt);
    return true;
  }

  /** The crosshair's subject while he fires: target 0, then 1, then 2, with the moves made during the reloads. */
  aimPoint(t: number, out: THREE.Vector3): THREE.Vector3 {
    const b2 = SHOT_TIMES[10]! - 0.6;
    const b3 = SHOT_TIMES[20]! - 0.6;
    const a = this.targets[0]!, b = this.targets[1]!, c = this.targets[2]!;
    if (t < b2) return out.copy(a);
    if (t < b2 + 0.45) return out.lerpVectors(a, b, smooth((t - b2) / 0.45));
    if (t < b3) return out.copy(b);
    if (t < b3 + 0.45) return out.lerpVectors(b, c, smooth((t - b3) / 0.45));
    return out.copy(c);
  }

  /** Index of the most recent shot, or -1. */
  lastShot(t: number): number {
    for (let b = 29; b >= 0; b--) if (t >= SHOT_TIMES[b]!) return b;
    return -1;
  }

  apply(t: number): void {
    this.set.setSun(sunProgressAt(t));
    this.stageHatch(t);
    this.stageDelegates(t);
    this.stagePhotographer(t);
    this.stageZhang(t);
    this.stageBullets(t);
    const puffs = this.set.puffs;
    puffs.begin();
    for (const jet of this.jets) emitJet(puffs, jet, t);
    puffs.end();
  }

  private stageHatch(t: number): void {
    const open = t < 20 ? 0 : ramp(t, EV.hatchOpen, EV.hatchOpen + 1.0) - ramp(t, EV.hatchClose, EV.hatchClose + 1.2);
    this.set.setHatch(open);
    this.set.setLamp(t >= EV.lampGreen && t < EV.hatchClose + 0.6);
  }

  private stageDelegates(t: number): void {
    const s = this.set;
    const axisYaw = Math.atan2(s.axis.x, s.axis.z);
    for (const d of s.delegates) {
      const exitAt = EV.exitStart + (29 - d.index) * EV.exitGap;
      const k = (t - exitAt) / EV.exitTravel;
      const fleeAt = EV.flee + hash(d.index, 5) * 1.3 + (d.victim ? 0.9 : 0);
      const fk = (t - fleeAt) / 3.2;
      const visible = t >= 20 && k > 0 && fk < 1;
      d.actor.root.visible = visible;
      if (!visible) continue;
      const p = this.delegatePosition(d, t, this.tmp);
      const form = smooth(clamp01(k));
      this.dir.copy(s.axis).lerp(this.tmp2.copy(this.photoSlot).sub(p), form);
      let yaw = Math.atan2(this.dir.x, this.dir.z);
      if (fk > 0) yaw = lerpAngle(yaw, axisYaw, smooth(clamp01(fk * 3)));

      const hitAt = this.hitTime.get(d.index);
      const hit = hitAt !== undefined && t >= hitAt;
      const panicAt = this.firstImpact + hash(d.index, 7) * 0.9;
      const panic = t >= panicAt;
      const root = d.actor.root;
      root.rotation.order = "YXZ";
      root.position.set(p.x, p.y - 0.9, p.z);
      const tumble = hit ? (t - hitAt!) * 0.22 : 0;
      const lean = fk > 0 && !hit ? -0.5 * smooth(clamp01(fk * 3)) : 0;
      root.rotation.set(wobble(t * 0.2, d.seed + 8) * 0.07 + lean, yaw, wobble(t * 0.17, d.seed + 9) * 0.09 + tumble);

      let pose = formationPose(t, d.seed);
      if (k < 1) pose = lerpPose(fleePose(t, d.seed), pose, form);
      if (panic) pose = lerpPose(pose, panicPose(t, d.seed), ramp(t, panicAt, panicAt + 0.4));
      if (hit) pose = lerpPose(pose, limpPose(t, d.seed), ramp(t, hitAt!, hitAt! + 0.5));
      if (fk > 0 && !hit) pose = lerpPose(pose, fleePose(t, d.seed), smooth(clamp01(fk * 3)));
      d.actor.pose(pose);
      d.actor.face(hit || panic ? "shock" : "base");
      const clearAt = EV.visorsStart + d.index * EV.visorsGap;
      d.actor.setVisor(1 - ramp(t, clearAt, clearAt + 0.9));
      if (d.target >= 0) this.setCracked(d, t >= CRACK_AT[d.target]!);
    }
  }

  private stagePhotographer(t: number): void {
    const s = this.set;
    const a = s.photographer;
    const k = (t - (EV.exitStart - 1.4)) / 3.2;
    const fk = (t - (EV.flee - 0.3)) / 3.0;
    const visible = t >= 20 && k > 0 && fk < 1;
    a.root.visible = visible;
    if (!visible) {
      s.flash.intensity = 0;
      return;
    }
    const p = this.tmp;
    if (k < 1) {
      if (k < 0.35) p.lerpVectors(this.hatchOut, this.hatchMid, smooth(k / 0.35));
      else p.lerpVectors(this.hatchMid, this.photoSlot, smoother((k - 0.35) / 0.65));
    } else {
      p.copy(this.photoSlot);
      p.x += wobble(t * 0.2, 91) * 0.15;
      p.y += wobble(t * 0.17, 92) * 0.12;
    }
    if (fk > 0) p.lerpVectors(this.photoSlot, this.hatchOut, easeIn(clamp01(fk)));
    const form = smooth(clamp01(k));
    this.dir.copy(s.axis).lerp(this.tmp2.copy(s.groupCentre).sub(p), form);
    let yaw = Math.atan2(this.dir.x, this.dir.z);
    if (fk > 0) yaw = lerpAngle(yaw, Math.atan2(s.axis.x, s.axis.z), smooth(clamp01(fk * 3)));
    const root = a.root;
    root.rotation.order = "YXZ";
    root.position.set(p.x, p.y - 0.9, p.z);
    root.rotation.set(wobble(t * 0.2, 93) * 0.06, yaw, wobble(t * 0.17, 94) * 0.08);

    const direct = 1 - ramp(t, 275.5, 277.0);
    const panic = ramp(t, this.firstImpact, this.firstImpact + 0.4);
    let pose = lerpPose(PHOTO_HOLD, photoDirect(t), direct);
    pose = lerpPose(pose, panicPose(t, 77), panic);
    if (fk > 0) pose = lerpPose(pose, fleePose(t, 77), smooth(clamp01(fk * 3)));
    a.pose(pose);
    a.face(t >= this.firstImpact ? "shock" : "base");
    a.setVisor(1 - ramp(t, 275.0, 276.0));

    const dt = t - EV.photoFlash;
    const flash = dt >= 0 && dt < 0.2 ? Math.exp(-dt / 0.05) : 0;
    s.flash.position.copy(p).addScaledVector(s.facing, -1.2).add(new THREE.Vector3(0, 0.5, 0));
    s.flash.intensity = 50 + 900 * flash;
  }

  private stageZhang(t: number): void {
    const s = this.set;
    const z = s.zhang;
    const cold = t < 20;
    const leave = Math.max(0, t - EV.thrust);
    const root = z.root;
    root.rotation.order = "YXZ";
    this.zhangCentre(t, root.position);
    root.rotation.set(wobble(t * 0.1, 4) * 0.04 - 0.3 * ramp(leave, 0, 2.5), this.zhangYaw(t), wobble(t * 0.12, 5) * 0.05);

    let pose = poseAt(cold ? Z_KEYS_COLD : Z_KEYS, t);
    const r1 = pulse(t, SHOT_TIMES[9]! + 0.02, SHOT_TIMES[10]! - 0.02, 0.14);
    const r2 = pulse(t, SHOT_TIMES[19]! + 0.02, SHOT_TIMES[20]! - 0.02, 0.14);
    const reload = Math.max(r1, r2);
    if (reload > 0) pose = lerpPose(pose, Z_RELOAD, reload);
    const last = this.lastShot(t);
    let flash = 0;
    if (last >= 0) {
      const dt = t - SHOT_TIMES[last]!;
      if (dt < 0.3) {
        const kick = Math.exp(-dt / 0.05);
        pose = { ...pose, armR: [pose.armR![0] - 0.07 * kick, pose.armR![1], pose.armR![2]] };
      }
      if (dt < 0.07) flash = 1 - dt / 0.07;
    }
    z.pose(breathe(pose, t, 1));
    z.outfit(!cold && t >= EV.gloveOff ? "bare" : "base");
    z.face(t > 280 && t < 296 ? "think" : "base");

    s.pistol.group.visible = !cold && t >= EV.pistolOut;
    s.pistol.scope.visible = !cold && t >= EV.scopeMounted;
    s.scope.visible = cold ? t >= 16.6 : t >= 264.8 && t < 283.6;
    this.reloadMag.visible = reload > 0.05;
    s.magazines[0]!.visible = t < SHOT_TIMES[9]! + 0.3;
    s.magazines[1]!.visible = t < SHOT_TIMES[19]! + 0.3;
    s.muzzleFlash.visible = flash > 0;
    s.muzzleFlash.scale.setScalar(0.6 + flash * 0.8);
    s.muzzleLight.intensity = flash * 90;
    if (flash > 0) s.pistol.muzzle.getWorldPosition(s.muzzleLight.position);

    root.updateMatrixWorld(true);

    // the glove he pulls off
    const gdt = t - EV.gloveOff;
    s.glove.visible = !cold && gdt >= 0;
    if (gdt >= 0) {
      s.glove.position.copy(this.gloveStart).add(this.tmp.set(0.05 * gdt, 0.07 * gdt - 0.004 * gdt * gdt, -0.05 * gdt));
      s.glove.rotation.set(gdt * 0.5, gdt * 0.3, gdt * 0.7);
    }

    // the scope he lets float, then clips to the pistol
    const sdt = t - 283.6;
    this.freeScope.visible = !cold && sdt >= 0 && t < EV.scopeMounted;
    if (this.freeScope.visible) {
      const p = this.tmp.copy(this.scopeStart);
      p.x += 0.03 * sdt;
      p.y += 0.02 * sdt;
      const grab = smooth((t - 287.2) / 2.0);
      if (grab > 0) {
        s.pistol.scope.getWorldPosition(this.tmp2);
        p.lerp(this.tmp2, grab);
      }
      this.freeScope.position.copy(p);
      this.freeScope.rotation.set(0.3 * sdt * (1 - grab), Math.PI, 0.2 * sdt * (1 - grab));
    }
  }

  private stageBullets(t: number): void {
    for (let b = 0; b < 30; b++) {
      const mesh = this.bullets[b]!;
      mesh.visible = this.bulletPosition(b, t, mesh.position);
    }
  }
}

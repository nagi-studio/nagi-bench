import * as THREE from "three";
import { blend, converse, pistolAim, spaceFloat, stand } from "../world/cast";
import {
  IMPACT1_T, IMPACT2_T, MAG2_START, MAG3_START,
  RELOAD1_START, RELOAD1_END, RELOAD2_START, RELOAD2_END, VAC_SHOT_TIMES,
} from "../cues/timeline";
import {
  FShot, activateSets, camLerp, camSet, drift, faceCam, lerp,
  smoothstep, win, wrapShot,
} from "./common";
import { hash01 } from "../fx/particles";
import { buildScope } from "../art/props";
import type { FilmContext } from "../world/context";
import type { Actor } from "../world/cast";
import type { Pose } from "@agentbench/voxel-kit";

// ---------------- Hub-front +Z airlock geography ----------------
export const HATCH_WORLD = new THREE.Vector3(0, 0, 32);
export const LINEUP_CENTER = new THREE.Vector3(0, 0.5, 134);
export const ZHANG_POS = new THREE.Vector3(55, 16, 250);
export const EARTH_POS = (() => {
  // Open deep space on the far side of Zhang from the station -> pure starry backdrop for existence shots
  const dir = new THREE.Vector3(0.22, -0.38, 0.9).normalize();
  return ZHANG_POS.clone().addScaledVector(dir, 2850);
})();
export const BASE1_DIR = new THREE.Vector3(0.55, 0.36, 0.75).normalize();
const PHOTO_POS = new THREE.Vector3(0, 0.8, 166);

const CREW_SLOTS: THREE.Vector3[] = [];
for (let i = 0; i < 9; i++) CREW_SLOTS.push(new THREE.Vector3(-13.2 + i * 3.3, (i % 3) * 0.12, 128));
for (let i = 0; i < 9; i++) CREW_SLOTS.push(new THREE.Vector3(-11.5 + (i - 9) * 3.3, 0.8 + ((i * 5) % 3) * 0.12, 134.5));
for (let i = 0; i < 12; i++) CREW_SLOTS.push(new THREE.Vector3(-18.2 + (i - 18) * 3.3, 1.5 + ((i * 3) % 4) * 0.12, 141));

const TARGET_INDICES = [3, 4, 5]; // front row dead-centre (x = -3.3, 0, +3.3)
const HIT_INDICES = [3, 4, 5, 2, 14]; // 3 targets + 2 stray-hit bystanders = 5 victims

const HELPER_FOR: Record<number, number> = { 3: 6, 4: 7, 5: 8, 2: 1, 14: 13 };
const HELPER_IDS = new Set(Object.values(HELPER_FOR));
const VICTIM_FIRST_HIT: Record<number, number> = {
  3: IMPACT1_T,
  2: IMPACT1_T + 0.72,
  4: MAG2_START + 10.0,
  14: IMPACT2_T + 0.48,
  5: MAG3_START + 10.0,
};

function clamp01(v: number): number { return Math.min(1, Math.max(0, v)); }
function easeInOut(u: number): number {
  const x = clamp01(u);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function frameAgainstBackdrop(
  ctx: FilmContext,
  actor: Actor,
  backdropA: THREE.Vector3,
  backdropB: THREE.Vector3,
  camDist: number,
  lateral: number,
  upOff: number,
  fov: number,
  roll = 0,
): void {
  const actorHead = actor.figure.root.position.clone().add(new THREE.Vector3(0, 1.48, 0));
  const avgDir = backdropA.clone().add(backdropB).multiplyScalar(0.5).sub(actorHead).normalize();
  const sideV = new THREE.Vector3(-avgDir.z, 0, avgDir.x).normalize();
  const camPos = actorHead.clone().addScaledVector(avgDir, -camDist).addScaledVector(sideV, lateral * 0.45).add(new THREE.Vector3(0, upOff, 0));
  const dirA = backdropA.clone().sub(camPos).normalize();
  const dirB = backdropB.clone().sub(camPos).normalize();
  const midDir = dirA.add(dirB).normalize();
  const lookP = camPos.clone().addScaledVector(midDir, 1000);
  camSet(ctx, [camPos.x, camPos.y, camPos.z], [lookP.x, lookP.y, lookP.z], fov, roll);
}

function photoIdlePose(t: number, i: number): Pose {
  const br = Math.sin(t * 0.9 + i * 1.7);
  return {
    hips: [-0.04 + br * 0.015, Math.sin(t * 0.3 + i) * 0.03, Math.sin(t * 0.25 + i) * 0.02],
    neck: [0.02 + br * 0.02, Math.sin(t * 0.35 + i * 2) * 0.06, 0],
    armR: [-0.22 + br * 0.03, 0.05, 0.12],
    armL: [-0.18 - br * 0.03, -0.05, -0.12],
    legR: [-0.16, 0, 0.06],
    legL: [-0.12, 0, -0.06],
    lift: br * 0.12,
  };
}

function crewPosAt(i: number, t: number, out: THREE.Vector3): THREE.Vector3 {
  const slot = CREW_SLOTS[i];
  const exitStart = 267.85 + i * 0.105;
  const exitDur = 3.6 + (i % 5) * 0.2;
  if (t < exitStart) return out.copy(HATCH_WORLD);
  const u = clamp01((t - exitStart) / exitDur);
  const e = easeInOut(u);
  out.set(
    lerp(HATCH_WORLD.x + (i % 3 - 1) * 1.2, slot.x, e),
    lerp(HATCH_WORLD.y, slot.y, smoothstep(clamp01(u * 1.4))),
    lerp(HATCH_WORLD.z, slot.z, e),
  );
  if (t > 274) {
    out.lerp(slot, win(t, 274, 278.5));
    const swayAmp = (i >= 18 ? 0.2 : i >= 9 ? 0.08 : 0.03) * (1 - win(t, 295, 302) * 0.85);
    out.x += Math.sin(t * 0.6 + i * 1.3) * swayAmp;
    out.y += Math.sin(t * 0.85 + i * 2.1) * swayAmp;
  }
  return out;
}

function computeEscapePos(i: number, from: THREE.Vector3, elapsed: number, dur: number): THREE.Vector3 {
  if (elapsed <= 0) return from.clone();
  const u = clamp01(elapsed / dur);
  const e = u * u * (3 - 2 * u);
  const p = new THREE.Vector3().lerpVectors(from, HATCH_WORLD, e);
  p.x += Math.sin(u * Math.PI) * (hash01(i, 55) - 0.5) * 16;
  p.y += Math.sin(u * Math.PI) * 5.0;
  return p;
}

function computeVictimDrift(base: THREE.Vector3, victimId: number, dtHit: number, out: THREE.Vector3): THREE.Vector3 {
  out.copy(base);
  out.z -= Math.min(5.5, dtHit * 0.8);
  out.x += Math.sin(victimId * 5) * Math.min(1.2, dtHit * 0.15);
  out.y -= Math.min(2.4, dtHit * 0.28);
  return out;
}

function computeVictimDraggedPos(victimId: number, t: number, out: THREE.Vector3): THREE.Vector3 {
  const firstHit = VICTIM_FIRST_HIT[victimId];
  const tRef = Math.min(t, 310.9);
  const base = crewPosAt(victimId, tRef, new THREE.Vector3());
  computeVictimDrift(base, victimId, Math.max(0, tRef - firstHit), base);
  const u = clamp01((t - 310.9) / (8.4 + (victimId % 3) * 0.4));
  const e = u * u * (3 - 2 * u);
  out.lerpVectors(base, HATCH_WORLD, e);
  out.x += Math.sin(u * Math.PI) * Math.sin(victimId * 2) * 7;
  return out;
}

function updateCrewMember(ctx: FilmContext, i: number, t: number): void {
  const a = ctx.space.crew[i];
  a.show(true);

  const base = crewPosAt(i, t, new THREE.Vector3());
  const firstHit = VICTIM_FIRST_HIT[i] ?? Infinity;
  const isHit = firstHit !== Infinity && t >= firstHit;
  const escapeStart = 308.2 + hash01(i, 77) * 2.2 + (isHit ? 0.7 : 0);
  const isHelper = HELPER_IDS.has(i);
  const flyDur = 3.4 + hash01(i, 81) * 2.8;

  let pos = base.clone();
  let fleeing = false;

  if (isHit && t >= firstHit) computeVictimDrift(base, i, t - firstHit, pos);

  if (isHelper && t >= 309.4) {
    const victimId = Number(Object.keys(HELPER_FOR).find((k) => HELPER_FOR[Number(k)] === i));
    const vpos = computeVictimDraggedPos(victimId, t, new THREE.Vector3());
    if (t < 311.2) {
      const grabU = win(t, 309.4, 311.2);
      const startP = crewPosAt(i, 309.4, new THREE.Vector3());
      pos.lerpVectors(startP, vpos.clone().add(new THREE.Vector3(0.7, 0.15, 0.35)), grabU);
    } else {
      pos.copy(vpos).add(new THREE.Vector3(0.7, 0.12, 0.32));
    }
    fleeing = true;
  } else if (t >= escapeStart) {
    const startBase = crewPosAt(i, escapeStart, new THREE.Vector3());
    if (isHit && escapeStart > firstHit) computeVictimDrift(startBase, i, escapeStart - firstHit, startBase);
    pos = computeEscapePos(i, startBase, t - escapeStart, flyDur);
    fleeing = true;
  }

  let yaw = (hash01(i, 91) - 0.5) * 0.14;
  let pitch = 0, roll = 0;
  if (isHit && t >= firstHit) {
    pitch = -0.3 - Math.min(0.7, (t - firstHit) * 0.1);
    roll = Math.sin(i * 3) * 0.5;
  }
  if (fleeing) {
    yaw = Math.PI + Math.sin(t * 1.5 + i) * 0.22;
    pitch = isHit ? -0.45 : -0.22;
  }

  a.place(pos.x, pos.y - 0.95, pos.z, yaw, pitch, roll);

  const clearTime = 272.2 + (i % 10) * 0.3;
  if (isHit && t >= firstHit + (TARGET_INDICES.includes(i) ? 0.9 : 1.8)) {
    a.clothes(TARGET_INDICES.includes(i) ? "suitCrackBlood" : "suitCrack");
  } else if (t >= clearTime) {
    a.clothes("suitClear");
  } else {
    a.clothes("suitGold");
  }

  if (isHit && t >= firstHit) a.body(TARGET_INDICES.includes(i) ? "shout" : "shocked");
  else if (t >= 303.2 && t < 309) a.body("shocked");
  else if (t >= 308.2) a.body("shout");
  else if (t >= 272.6 && t < 275.8 && i === 8) a.body("laugh");
  else a.body(i % 3 === 0 ? "smile" : "calm");

  if (isHit) {
    a.pose({
      hips: [-0.18, 0.1, Math.sin(t * 1.2 + i) * 0.05], neck: [0.32, Math.sin(t * 2 + i) * 0.2, 0],
      armR: [-0.95, 0.3, 0.35], armL: [-0.45 + Math.sin(t * 1.5 + i) * 0.2, 0.1, -0.4],
      legR: [-0.25, 0, 0.12], legL: [-0.4, 0, -0.15],
    });
  } else if (isHelper && t >= 309.8) {
    a.pose({
      hips: [-0.1, -0.3, 0], neck: [-0.05, 0.5, 0],
      armR: [-1.35, -0.4, 0.25], armL: [-1.3, 0.4, -0.2],
      legR: [-0.35, 0, 0.12], legL: [-0.2, 0, -0.14],
    });
  } else if (t >= 308.2 && fleeing) {
    a.pose(spaceFloat(t * 1.6, i));
  } else if (i === 8 && t >= 272.6 && t < 276.5) {
    a.pose(converse(t, 0.9, i));
  } else if (i >= 18 && t < 278) {
    a.pose(spaceFloat(t * 0.8, i, 0.45));
  } else {
    a.pose(photoIdlePose(t, i));
  }
}

function pushTrail(pf: any, endPos: THREE.Vector3, backDir: THREE.Vector3, strength: number, seed: number, count = 10, scaleK = 1): void {
  const dir = backDir.clone().normalize();
  for (let k = 1; k <= count; k++) {
    const age = k * 0.16;
    const d = age * 18;
    const spread = 0.14 + age * 0.75;
    const x = endPos.x + dir.x * d + (hash01(seed * 31 + k, 1) - 0.5) * spread;
    const y = endPos.y + dir.y * d + (hash01(seed * 31 + k, 2) - 0.5) * spread;
    const z = endPos.z + dir.z * d + (hash01(seed * 31 + k, 3) - 0.5) * spread;
    const s = (0.14 + age * 0.95) * scaleK;
    const a = Math.max(0, 0.26 * (1 - k / (count + 1))) * strength;
    pf.push(x, y, z, s, s, s, 0.95, 0.97, 1.0, a);
  }
}

function updateSpaceSky(ctx: FilmContext, t: number, elevationAboveLimbDeg: number): void {
  const { space } = ctx;
  space.earth.group.position.copy(EARTH_POS);
  space.earth.clouds.rotation.y = t * 0.004;

  const V = ZHANG_POS, C = EARTH_POS;
  const toC = C.clone().sub(V).normalize();
  const distVC = V.distanceTo(C);
  const limbAngleDeg = THREE.MathUtils.radToDeg(Math.asin(629 / distVC));
  const side = new THREE.Vector3(0.82, 0.45, 0.1).normalize();
  side.addScaledVector(toC, -side.dot(toC)).normalize();
  const upPerp = new THREE.Vector3().crossVectors(side, toC).normalize();
  const ang = THREE.MathUtils.degToRad(limbAngleDeg + elevationAboveLimbDeg);
  const limbDir = toC.clone().multiplyScalar(Math.cos(ang)).addScaledVector(upPerp, Math.sin(ang));
  // Lateral offset eases from -46° (side-lit blue Earth) to -15° (Sun near Earth's left horizon)
  const latDeg = lerp(-15.0, -46.0, clamp01((elevationAboveLimbDeg + 3.0) / 16.0));
  limbDir.applyAxisAngle(upPerp, THREE.MathUtils.degToRad(latDeg)).normalize();
  space.sun.group.position.copy(V.clone().addScaledVector(limbDir, 3400));

  const setProgress = clamp01((11.0 - elevationAboveLimbDeg) / 13.5);
  const warm = new THREE.Color(0xfff3de);
  const amber = new THREE.Color(0xffb267);
  const rose = new THREE.Color(0xff7a60);
  const sunCol = setProgress > 0.55 ? amber.clone().lerp(rose, (setProgress - 0.55) / 0.45) : warm.clone().lerp(amber, setProgress / 0.55);
  (space.sun.core.material as THREE.MeshBasicMaterial).color.copy(sunCol).multiplyScalar(3.4);
  (space.sun.haloInner.material as THREE.SpriteMaterial).color.copy(sunCol).multiplyScalar(0.85);
  (space.sun.haloOuter.material as THREE.SpriteMaterial).color.copy(sunCol).multiplyScalar(0.5);
  space.sun.haloInner.scale.setScalar(310);
  space.sun.haloOuter.scale.setScalar(720);

  const earthHaloCol = new THREE.Color(0x3f95ff).lerp(new THREE.Color(0xff8f4d), clamp01(setProgress * 1.1));
  (space.earth.halo.material as THREE.SpriteMaterial).color.copy(earthHaloCol);
  (space.earth.halo.material as THREE.SpriteMaterial).opacity = lerp(0.32, 0.5, setProgress);

  space.sunLight.color.copy(sunCol);
  space.sunLight.shadow.bias = -0.0012;
  space.sunLight.shadow.normalBias = 0.06;
  space.sunLight.intensity = lerp(3.8, 4.4, setProgress) * lerp(1, 0.65, clamp01((t - 306) / 18));
  // Directional sunlight comes from direction of Sun relative to Earth so lighting matches visible star
  const sunDirFromEarth = space.sun.group.position.clone().sub(EARTH_POS).normalize();
  space.sunLight.target.position.set(0, 0, 90);
  space.sunLight.position.copy(space.sunLight.target.position).addScaledVector(sunDirFromEarth, 2000);
  space.sunLight.target.updateMatrixWorld(true);
  space.hullShadowLight.intensity = 0;
  space.earthBounce.intensity = lerp(0.62, 0.52, setProgress);
}

function setBeaconState(ctx: FilmContext, state: "red" | "green" | "off"): void {
  const b = ctx.space.airlock;
  if (state === "green") {
    b.beaconMat.color.setRGB(0.3, 3.8, 0.8);
    b.beaconGlow.material.color.setHex(0x35ff7c);
    b.beaconGlow.material.opacity = 0.85;
  } else if (state === "red") {
    b.beaconMat.color.setRGB(3.4, 0.2, 0.14);
    b.beaconGlow.material.color.setHex(0xff2a1c);
    b.beaconGlow.material.opacity = 0.85;
  } else {
    b.beaconMat.color.setRGB(0.15, 0.04, 0.03);
    b.beaconGlow.material.opacity = 0;
  }
}

function spaceFlashState(t: number): { flash: number; recoil: number; slideBack: number } {
  let flash = 0, recoil = 0, slideBack = 0;
  for (const st of VAC_SHOT_TIMES) {
    flash += pulseLocal(t, st, 0.002, 0.03);
    recoil += pulseLocal(t, st, 0.006, 0.055);
    slideBack += pulseLocal(t, st, 0.004, 0.028);
  }
  return { flash: Math.min(1.5, flash), recoil: Math.min(1.2, recoil), slideBack: Math.min(1, slideBack) };
}

function pulseLocal(t: number, t0: number, attack: number, decay: number): number {
  if (t < t0) return 0;
  const dt = t - t0;
  if (dt < attack) return dt / Math.max(1e-4, attack);
  return Math.exp(-(dt - attack) / Math.max(1e-4, decay));
}

function updateSpaceImpactsFX(ctx: FilmContext, t: number): void {
  const { space } = ctx;
  space.jetGas.begin();
  space.crystals.begin();

  for (const vi of HIT_INDICES) {
    const firstHit = VICTIM_FIRST_HIT[vi];
    if (t < firstHit) continue;
    const actor = space.crew[vi];
    actor.figure.root.updateMatrixWorld(true);
    const origin = actor.figure.root.position.clone().add(new THREE.Vector3(0, 1.05, 0));
    const targetMain = TARGET_INDICES.includes(vi);
    const numPuffs = targetMain ? 6 : 2;

    // Gas vents away from shooter (-Z), keeping sightline from +Z scope clear
    for (let h = 0; h < numPuffs; h++) {
      const ht = firstHit + h * 0.125;
      const age = t - ht;
      if (age < 0 || age > 12) continue;
      const burstDir = new THREE.Vector3((hash01(vi * 10 + h, 1) - 0.5) * 0.9, (hash01(vi * 10 + h, 2) - 0.2) * 0.5, -0.85).normalize();
      for (let k = 0; k < 7; k++) {
        const kk = k / 7;
        const speed = 2.0 + kk * 4.5;
        const spread = age * (0.35 + kk * 0.5);
        const px = origin.x + burstDir.x * speed * age + (hash01(h * 31 + k, vi) - 0.5) * spread;
        const py = origin.y + burstDir.y * speed * age + (hash01(h * 17 + k, vi + 3) - 0.5) * spread;
        const pz = origin.z + burstDir.z * speed * age + (hash01(h * 23 + k, vi + 7) - 0.5) * spread;
        const sz = 0.12 + age * 0.5 + kk * 0.16;
        const alpha = 0.24 * Math.exp(-age / 3.8) * Math.min(1, age * 25);
        space.jetGas.push(px, py, pz, sz, sz, sz, 0.96, 0.97, 1.0, Math.max(0, alpha));
      }
    }

    const bigAge = t - (firstHit + 0.55);
    if (bigAge > 0 && bigAge < 9) {
      for (let k = 0; k < 28; k++) {
        const theta = hash01(k, vi * 13) * Math.PI * 2;
        const phi = (hash01(k, vi * 17) - 0.5) * Math.PI;
        const spd = 2.5 + hash01(k, vi * 19) * 5.0;
        const px = origin.x + Math.cos(theta) * Math.cos(phi) * spd * bigAge * 0.55;
        const py = origin.y + Math.sin(phi) * spd * bigAge * 0.6;
        const pz = origin.z - 1.0 - bigAge * 3.0 + Math.sin(theta) * Math.cos(phi) * spd * bigAge * 0.5;
        const sz = (0.3 + bigAge * 0.8) * (0.7 + hash01(k, 3) * 0.6);
        space.jetGas.push(px, py, pz, sz, sz, sz, 1.0, 1.0, 1.0, 0.28 * Math.exp(-bigAge / 3.2));
      }
    }

    // Blood droplets expelled from cracked visor freeze into tiny snowflake-like ice crystals sparkling in sunlight
    if (targetMain) {
      const bAge = t - (firstHit + 0.9);
      if (bAge > 0) {
        for (let k = 0; k < 48; k++) {
          const dirX = (hash01(k, vi * 31 + 1) - 0.5) * 2.2;
          const dirY = (hash01(k, vi * 31 + 2) - 0.2) * 1.8;
          const dirZ = 0.4 + hash01(k, vi * 31 + 3) * 1.4;
          const freeze = clamp01(bAge / 0.35 + hash01(k, 99) * 0.2);
          const dist = (1.2 - 0.45 * freeze) * Math.min(bAge, 6.5);
          const px = origin.x + 0.45 + dirX * dist * 0.85;
          const py = origin.y + 0.42 + dirY * dist * 0.85;
          const pz = origin.z + 0.55 + dirZ * dist * 0.8;
          const r = lerp(0.6, 1.0, freeze), g = lerp(0.08, 0.96, freeze), b = lerp(0.06, 1.0, freeze);
          const sz = 0.013 + freeze * 0.011 + (k % 3) * 0.004;
          space.crystals.push(px, py, pz, sz, sz * 0.9, sz, r, g, b, 1, bAge * 0.5, k * 0.7, 0);
        }
        // fine surrounding frost speck cloud (snowflake ice crystals suspended in vacuum)
        for (let k = 0; k < 85; k++) {
          const ang = hash01(k, vi * 41) * Math.PI * 2;
          const rr = (0.3 + hash01(k, vi * 43) * 0.85) * Math.min(1.5, 0.4 + bAge * 0.25);
          const px = origin.x + 0.5 + Math.cos(ang) * rr;
          const py = origin.y + 0.4 + Math.sin(ang) * rr;
          const pz = origin.z + 0.65 + (hash01(k, 77) - 0.3) * rr * 1.3;
          const sz = 0.008 + hash01(k, 88) * 0.007;
          space.crystals.push(px, py, pz, sz, sz, sz, 0.98, 0.99, 1.05, 1);
        }
      }
    }
  }
  space.jetGas.end();
  space.crystals.end();
}

function updateSpaceDebris(debris: THREE.Group[], t: number): void {
  debris.forEach((g, i) => {
    const bx = ZHANG_POS.x + (hash01(i, 201) - 0.5) * 190;
    const by = ZHANG_POS.y - 10 + (hash01(i, 202) - 0.5) * 110;
    const bz = ZHANG_POS.z - 80 + (hash01(i, 203) - 0.5) * 190;
    g.position.set(
      bx + Math.sin(t * 0.05 + i) * 3 + t * (hash01(i, 204) - 0.5) * 0.3,
      by + t * (hash01(i, 205) - 0.5) * 0.2,
      bz + t * (hash01(i, 206) - 0.5) * 0.25,
    );
    g.rotation.set(t * (0.08 + hash01(i, 207) * 0.2) + i, t * (0.1 + hash01(i, 208) * 0.2), i * 0.7);
  });
}

function scopeCamPos(targetSlot: THREE.Vector3, dist = 38, lateralX = 2.0): THREE.Vector3 {
  return new THREE.Vector3(targetSlot.x + lateralX, targetSlot.y + 0.6, targetSlot.z + dist);
}

export function buildAct3Shots(): FShot[] {
  const shots: FShot[] = [];

  const ensureScope = (ctx: FilmContext): THREE.Group => {
    let sc = (ctx as any)._pistolScope as THREE.Group | undefined;
    if (!sc) {
      sc = buildScope();
      sc.name = "mounted-scope";
      sc.position.set(0, 2.95, 1.05);
      sc.scale.setScalar(1.35);
      ctx.space.zhang.props["pistolR"].add(sc);
      (ctx as any)._pistolScope = sc;
    }
    return sc;
  };

  // S25 SPACE ARRIVAL
  shots.push(wrapShot("S25_space_arrival", 219, 232, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space } = ctx;
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, 2.6);
    updateSpaceDebris(space.debris, t);

    space.zhang.body("calm");
    space.zhang.clothes("suitGold");
    space.zhang.place(ZHANG_POS.x, ZHANG_POS.y - 0.95 + Math.sin(t * 0.4) * 0.12, ZHANG_POS.z, -0.2, 0.05, 0.04);
    space.zhang.pose(spaceFloat(t, 3));
    space.zhang.show(t >= 228.0);

    if (t < 226.0) {
      const cp = new THREE.Vector3().lerpVectors(new THREE.Vector3(-78, 42, -275), new THREE.Vector3(-58, 36, -255), win(t, 219, 226));
      const dW = new THREE.Vector3(0, 0, 0).sub(cp).normalize();
      const dE = EARTH_POS.clone().sub(cp).normalize();
      const lt = cp.clone().addScaledVector(dW.add(dE).normalize(), 800);
      camSet(ctx, [cp.x, cp.y, cp.z], [lt.x, lt.y, lt.z], 52);
    } else if (t < 229.5) {
      camLerp(ctx, [-1120, 680, -620], [-1010, 630, -560], [-1860, 410, -1480], [-1880, 405, -1500], win(t, 226, 229.5), 46, 42);
    } else {
      frameAgainstBackdrop(ctx, space.zhang, EARTH_POS, space.sun.group.position, lerp(13, 7.5, win(t, 229.5, 232)), -2.0, 0.8, 42, 0.04);
    }
    ctx.post.apply({ fade: 1 - win(t, 220.1, 221.8), vignette: 0.34, contrast: 1.05 });
    ctx.post.bloom.strength = 0.36;
  }));

  // S26 TRACKER CABIN
  shots.push(wrapShot("S26_tracker_cabin", 232, 236.8, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space } = ctx;
    ctx.scene.background = new THREE.Color(0x05080e);
    updateSpaceSky(ctx, t, 2.6);
    space.cabinGroup.visible = true;
    space.trackerLed.visible = Math.sin(t * 5.2) > -0.2;
    const bx = 9000, by = 9000, bz = 9000;
    const d = drift(t, 0.008);
    camLerp(ctx, [bx - 0.55 + d[0], by + 1.32, bz + 0.55], [bx - 0.85 + d[0], by + 1.18, bz + 0.05], [bx - 1.7, by + 0.7, bz - 1.1], [bx - 1.7, by + 0.7, bz - 1.05], win(t, 232, 236.8), 34, 28);
    ctx.post.apply({ fade: (1 - win(t, 232, 232.4)) + win(t, 236.5, 236.8), vignette: 0.46 });
  }));

  // S27 SPACE TRAFFIC
  shots.push(wrapShot("S27_space_traffic", 236.8, 243.5, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space } = ctx;
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, 2.5);
    updateSpaceDebris(space.debris, t);

    space.plume.begin();
    for (let i = 0; i < 3; i++) {
      const c = space.commuters[i];
      c.show(true);
      c.clothes("suitGold");
      c.body("calm");
      const p0 = new THREE.Vector3(ZHANG_POS.x - 55 + i * 10, ZHANG_POS.y - 8 + i * 10, ZHANG_POS.z - 45 + i * 8);
      const dir = new THREE.Vector3(-0.25, 0.05 - i * 0.04, -1.0).normalize();
      const p = p0.clone().addScaledVector(dir, (t - 236.8) * 22 + i * 12);
      c.place(p.x, p.y - 0.95, p.z, Math.atan2(dir.x, dir.z), -0.1, 0.1);
      c.pose(spaceFloat(t * 1.2, i));
      pushTrail(space.plume, p.clone().add(new THREE.Vector3(0, 1.2, 0)), dir.clone().negate(), 0.8, i + 10, 8, 0.8);
    }
    space.plume.end();

    space.zhang.body("calm");
    space.zhang.clothes("suitGold");
    space.zhang.place(ZHANG_POS.x, ZHANG_POS.y - 0.95 + Math.sin(t * 0.4) * 0.12, ZHANG_POS.z, 0.2, 0.04, 0.03);
    space.zhang.pose(spaceFloat(t, 5));
    space.zhang.show(true);

    frameAgainstBackdrop(ctx, space.zhang, EARTH_POS, space.sun.group.position, 8.5, 2.6, 0.9, 46, -0.05);
    ctx.post.apply({ vignette: 0.42 });
    ctx.post.bloom.strength = 0.36;
  }));

  // S28 EXISTENCE & FATHER
  shots.push(wrapShot("S28_existence_father", 243.5, 261, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space } = ctx;
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, lerp(13.0, 3.8, win(t, 243.5, 261)));

    space.zhang.body("calm");
    space.zhang.clothes(t >= 248.4 ? "suitClear" : "suitGold");
    space.zhang.place(ZHANG_POS.x, ZHANG_POS.y - 0.95 + Math.sin(t * 0.3) * 0.12, ZHANG_POS.z, -0.25, 0.05, 0.03);
    space.zhang.pose(spaceFloat(t, 0, 0.65));
    space.zhang.showProps();
    space.zhang.show(true);

    if (t < 248.4) {
      frameAgainstBackdrop(ctx, space.zhang, EARTH_POS, space.sun.group.position, 7.0, -2.2, 1.0, 46, 0.05);
    } else if (t < 255.2) {
      space.zhang.place(ZHANG_POS.x, ZHANG_POS.y - 0.95, ZHANG_POS.z, -0.35, 0.05, 0.05);
      frameAgainstBackdrop(ctx, space.zhang, EARTH_POS, space.sun.group.position, 9.5, 3.8, 0.4, 44, 0.08);
    } else {
      space.zhang.place(ZHANG_POS.x, ZHANG_POS.y - 0.95, ZHANG_POS.z, -Math.PI * 0.7, 0.05, 0.02);
      faceCam(ctx, space.zhang, 8, lerp(2.1, 1.45, win(t, 255.2, 261)), 30, 0.05, 0, 0);
    }
    ctx.post.apply({ vignette: 0.4, contrast: 1.05 });
    ctx.post.bloom.strength = 0.4;
  }));

  // S29 SUNSET RING & SCOPE
  shots.push(wrapShot("S29_sunset_scope", 261, 268.2, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space, post } = ctx;
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, lerp(3.8, -0.75, win(t, 261, 268.2)));
    updateSpaceDebris(space.debris, t);

    space.zhang.body("calm");
    space.zhang.clothes("suitClear");

    if (t < 264.2) {
      space.zhang.place(ZHANG_POS.x, ZHANG_POS.y - 0.95, ZHANG_POS.z, -0.25, 0.04, 0);
      space.zhang.pose(spaceFloat(t, 2));
      space.zhang.showProps("scopeL");
      space.zhang.show(true);
      frameAgainstBackdrop(ctx, space.zhang, EARTH_POS, space.sun.group.position, 5.5, -2.8, 0.6, 46, 0.03);
    } else {
      space.zhang.show(false);
      if (t < 265.6) {
        space.zhang.show(true);
        space.zhang.place(ZHANG_POS.x, ZHANG_POS.y - 0.95, ZHANG_POS.z, Math.atan2(HATCH_WORLD.x - ZHANG_POS.x, HATCH_WORLD.z - ZHANG_POS.z), 0.04, 0);
        space.zhang.pose({ ...spaceFloat(t, 2), armL: [-2.05, 0.25, -0.35], neck: [0.05, 0.25, 0] });
        space.zhang.showProps("scopeL");
        faceCam(ctx, space.zhang, 55, 2.8, 32, 0.05, -0.12);
      } else {
        setBeaconState(ctx, t >= 266.9 ? "green" : "red");
        const swayX = Math.sin(t * 1.7) * 0.22, swayY = Math.cos(t * 1.3) * 0.18;
        const toH = HATCH_WORLD.clone().sub(ZHANG_POS).normalize();
        const camP = ZHANG_POS.clone().addScaledVector(toH, 6);
        const tgt = new THREE.Vector3(HATCH_WORLD.x, HATCH_WORLD.y + 6.0, HATCH_WORLD.z);
        camSet(ctx, [camP.x + swayX, camP.y + swayY, camP.z], [tgt.x + swayX, tgt.y + swayY * 1.5, tgt.z], 8.6);
        post.apply({ scopeAlpha: win(t, 265.6, 266.0), vignette: 0.5, contrast: 1.08 });
      }
    }
    ctx.post.bloom.strength = 0.4;
  }));

  // S30 EXIT & PHOTO LINEUP
  shots.push(wrapShot("S30_lineup", 268.2, 278, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space } = ctx;
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, lerp(-0.75, -2.4, win(t, 268.2, 278)));
    updateSpaceDebris(space.debris, t);

    space.airlock.door.position.x = win(t, 268.2, 269.9) * 19.2;
    setBeaconState(ctx, "green");
    for (let i = 0; i < 30; i++) updateCrewMember(ctx, i, t);

    const ph = space.photographer;
    ph.show(true);
    ph.clothes("suitClear");
    ph.body("calm");
    const phZ = t < 270 ? lerp(68, PHOTO_POS.z, win(t, 268.5, 272.5)) : PHOTO_POS.z;
    ph.place(0, PHOTO_POS.y + Math.sin(t) * 0.12, phZ, Math.PI, 0, 0);
    ph.pose({ ...spaceFloat(t, 9), armR: [-1.55, -0.15, 0.1], armL: [-1.0 + Math.sin(t * 2) * 0.3, 0, -0.2] });
    ph.showProps("cam");

    space.plume.begin();
    if (t < 275) {
      for (let i = 0; i < 30; i++) {
        const exitStart = 267.85 + i * 0.105;
        if (t < exitStart + 0.3 || t > exitStart + 4.4) continue;
        const p = crewPosAt(i, t, new THREE.Vector3());
        pushTrail(space.plume, p.clone().add(new THREE.Vector3(0, 1.0, -0.5)), new THREE.Vector3(0, 0.05, -1), 0.75 * (1 - win(t, exitStart + 3.2, exitStart + 4.4)), i, 6, 0.7);
      }
    }
    space.plume.end();

    if (t < 272.2) {
      camLerp(ctx, [-40, 20, 96], [-32, 16, 104], [6, 1, 62], [8, 1, 78], win(t, 268.2, 272.2), 46, 42);
    } else {
      camLerp(ctx, [-20, 3.2, 168], [-13, 2.6, 161], [1.5, 1.0, 131], [1.5, 1.0, 131], win(t, 272.2, 278), 32, 27);
    }
    ctx.post.apply({ vignette: 0.4, contrast: 1.05 });
    ctx.post.bloom.strength = 0.4;
  }));

  // S31 GLOVE OFF
  shots.push(wrapShot("S31_glove_off", 278, 283.6, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space } = ctx;
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, lerp(-2.4, -2.6, win(t, 278, 283.6)));
    for (let i = 0; i < 30; i++) updateCrewMember(ctx, i, t);

    space.zhang.body("calm");
    space.zhang.clothes(t >= 280.6 ? "suitClearGloveOff" : "suitClear");
    space.zhang.place(ZHANG_POS.x, ZHANG_POS.y - 0.95, ZHANG_POS.z, Math.PI + 0.3, 0.0, 0);

    const pull = win(t, 280.4, 281.6);
    const warmHand = win(t, 281.8, 283.6);
    space.zhang.pose({
      hips: [0, -warmHand * 0.22, 0],
      neck: [0.16 - warmHand * 0.08, -warmHand * 0.25, 0],
      armR: [-1.15 - warmHand * 0.5, -0.1 - warmHand * 0.2, 0.25],
      armL: [-1.35 + pull * 0.45 - warmHand * 0.75, -0.45 + pull * 0.25, -0.15 - pull * 0.2],
    });
    space.zhang.showProps();
    space.zhang.show(true);

    space.zhang.figure.root.updateMatrixWorld(true);
    const rp = space.zhang.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
    const lp = space.zhang.figure.anchors.handL.getWorldPosition(new THREE.Vector3());
    const mid = new THREE.Vector3().lerpVectors(rp, lp, t < 280.6 ? 0.45 : 0.12);
    const d = drift(t, 0.008);
    const yaw = space.zhang.figure.root.rotation.y;
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    camSet(ctx, [mid.x + fx * 1.05 + d[0], mid.y + 0.3, mid.z + fz * 1.05], [mid.x, mid.y, mid.z], 32, -0.1);
    ctx.post.apply({ vignette: 0.44, contrast: 1.06 });
    ctx.post.bloom.strength = 0.36;
  }));

  // S32 GEAR UP & SCOPE ACQUISITION
  shots.push(wrapShot("S32_gear_aim", 283.6, 292, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space, post } = ctx;
    const sc = ensureScope(ctx);
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, lerp(-2.6, -2.8, win(t, 283.6, 292)));
    for (let i = 0; i < 30; i++) updateCrewMember(ctx, i, t);

    const aimToLine = LINEUP_CENTER.clone().sub(ZHANG_POS).setY(0).normalize();
    space.scopeFloat.position.set(ZHANG_POS.x + aimToLine.x * 0.7, ZHANG_POS.y + 0.05 + Math.sin(t * 0.8) * 0.02, ZHANG_POS.z + aimToLine.z * 0.7);
    space.scopeFloat.rotation.set(0, Math.atan2(aimToLine.x, aimToLine.z), 0);
    space.scopeFloat.visible = t < 286.7;
    space.scopeFloat.scale.setScalar(0.06);

    space.zhang.body(t >= 290.5 ? "stern" : "calm");
    space.zhang.clothes("suitClearGloveOff");
    const aimYaw = Math.atan2(LINEUP_CENTER.x - ZHANG_POS.x, LINEUP_CENTER.z - ZHANG_POS.z);
    space.zhang.place(ZHANG_POS.x, ZHANG_POS.y - 0.95, ZHANG_POS.z, aimYaw, 0.03, 0);
    space.zhang.showProps(t >= 284.4 ? "pistolR" : "");
    space.zhang.show(true);
    space.zhang.props["magL"].visible = t >= 284.8 && t < 285.9;

    const drawGun = win(t, 283.8, 285.0);
    const attachScope = win(t, 286.2, 286.95);
    const raiseGun = win(t, 287.2, 288.3);

    if (t < 287.2) {
      space.zhang.pose({
        hips: [0.04, -0.1, 0], neck: [0.26, 0, 0],
        armR: [-0.95 + drawGun * 0.15 + attachScope * -0.25, 0.2, 0.2],
        armL: [-0.85 - (1 - attachScope) * 0.25, 0.35 * (1 - attachScope), -0.2],
      });
      faceCam(ctx, space.zhang, -58, 3.1, 33, -0.2, -0.42);
    } else {
      sc.visible = true;
      space.zhang.pose(blend({ ...spaceFloat(t, 3), armR: [-0.8, 0, 0.15] }, pistolAim(0, 0, false), raiseGun));
      space.zhang.showProps("pistolR");
      sc.visible = true;
      if (t < 288.3) {
        faceCam(ctx, space.zhang, 62, 3.0, 30, -0.05, -0.28);
      } else {
        const t1Slot = CREW_SLOTS[4];
        const u = win(t, 288.3, 290.8);
        const target = new THREE.Vector3().lerpVectors(new THREE.Vector3(LINEUP_CENTER.x, 0.6, LINEUP_CENTER.z), new THREE.Vector3(t1Slot.x, t1Slot.y + 0.55, t1Slot.z), u);
        const camPos = scopeCamPos(t1Slot, 38, lerp(5.0, 1.5, u));
        const d = drift(t, 0.015);
        camSet(ctx, [camPos.x + d[0], camPos.y + d[1], camPos.z], [target.x + d[0] * 0.4, target.y + d[1] * 0.4, target.z], lerp(11.5, 3.2, u));
        post.apply({ scopeAlpha: win(t, 288.3, 288.85), vignette: 0.5, contrast: 1.06 });
      }
    }
    ctx.post.bloom.strength = 0.38;
  }));

  // S33 SILENT FIRE
  shots.push(wrapShot("S33_silent_fire", 292, 297.2, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space, post } = ctx;
    const sc = ensureScope(ctx);
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, lerp(-2.8, -3.0, win(t, 292, 297.2)));
    for (let i = 0; i < 30; i++) updateCrewMember(ctx, i, t);

    const fs = spaceFlashState(t);
    let shotsFired = 0;
    for (const st of VAC_SHOT_TIMES) if (t >= st) shotsFired++;
    const driftBack = shotsFired * 0.03;

    const reloading = (t >= RELOAD1_START && t < RELOAD1_END) || (t >= RELOAD2_START && t < RELOAD2_END);
    const targetIdx = t < RELOAD1_START ? 4 : t < RELOAD2_START ? 3 : 5;
    const tgt = CREW_SLOTS[targetIdx];

    const baseDir = LINEUP_CENTER.clone().sub(ZHANG_POS).normalize();
    const zPos = ZHANG_POS.clone().addScaledVector(baseDir, -driftBack);
    const toTgt = new THREE.Vector3(tgt.x - zPos.x, (tgt.y + 0.4) - (zPos.y + 0.45), tgt.z - zPos.z).normalize();
    const rootYaw = Math.atan2(toTgt.x, toTgt.z);
    const pitchUp = Math.asin(Math.max(-1, Math.min(1, toTgt.y)));

    space.zhang.body("stern");
    space.zhang.clothes("suitClearGloveOff");
    space.zhang.place(zPos.x, zPos.y - 0.95, zPos.z, rootYaw, -pitchUp * 0.55, 0);
    const pz = pistolAim(pitchUp - fs.recoil * 0.16 + (reloading ? -0.25 : 0), fs.recoil * 0.9, false);
    if (reloading) pz.armL = [-1.32, 0.0, -0.42];
    space.zhang.pose(pz);
    space.zhang.showProps("pistolR");
    space.zhang.props["magL"].visible = reloading;
    sc.visible = true;
    space.zhang.show(true);

    const pistolSlide = (space.zhang as any).pistolSlide as THREE.Mesh;
    pistolSlide.position.z = -0.91 - fs.slideBack * 0.52;

    space.zhang.figure.root.updateMatrixWorld(true);
    const muzzlePos = new THREE.Vector3(0, 1.69, 3.4).applyMatrix4(space.zhang.props["pistolR"].matrixWorld);
    const muzzleDir = new THREE.Vector3(0, 0, 1).applyQuaternion(space.zhang.props["pistolR"].getWorldQuaternion(new THREE.Quaternion())).normalize();

    space.flash.begin();
    if (fs.flash > 0.02) {
      for (let k = 0; k < 16; k++) {
        const a = hash01(k, Math.floor(t * 500)) * Math.PI * 2;
        const r = (k / 16) * 0.12 * fs.flash;
        const sx = 0.052 * (1.1 - k / 20);
        space.flash.push(muzzlePos.x + muzzleDir.x * (k * 0.03) + Math.cos(a) * r, muzzlePos.y + muzzleDir.y * (k * 0.03) + Math.sin(a) * r, muzzlePos.z + muzzleDir.z * (k * 0.03), sx, sx, sx * 2.0, 8 * fs.flash, 4.2 * fs.flash, 1.1 * fs.flash, 1);
      }
      space.flash.push(muzzlePos.x + muzzleDir.x * 0.06, muzzlePos.y + muzzleDir.y * 0.06, muzzlePos.z + muzzleDir.z * 0.06, 0.15 * fs.flash, 0.15 * fs.flash, 0.24 * fs.flash, 14, 10, 5, 1);
    }
    space.flash.end();
    space.muzzleLight.position.copy(muzzlePos).addScaledVector(muzzleDir, 0.15);
    space.muzzleLight.intensity = fs.flash * 22;

    const inScope = (t >= 292.0 && t < 293.3) || (t >= 293.95 && t < 295.05) || (t >= 295.7 && t < 295.88);
    if (inScope) {
      const camP = scopeCamPos(tgt, 38, 1.5);
      camSet(ctx, [camP.x + Math.sin(t * 43) * 0.015 * fs.recoil, camP.y + fs.recoil * 0.08, camP.z + fs.recoil * 0.3], [tgt.x, tgt.y + 0.55, tgt.z], 3.4 + fs.recoil * 0.15);
      post.apply({ scopeAlpha: 1, vignette: 0.5, contrast: 1.06 });
    } else if (t >= 295.88 && t < 297.2) {
      // Firefly telephoto: tiny lone astronaut & twinkling muzzle glints on pure black void
      const sideDir = new THREE.Vector3(-toTgt.z, 0, toTgt.x).normalize();
      const camP = zPos.clone().addScaledVector(sideDir, 150).add(new THREE.Vector3(0, 24, 0)).addScaledVector(toTgt, -55);
      camSet(ctx, [camP.x, camP.y, camP.z], [zPos.x, zPos.y + 0.5, zPos.z], 4.8);
      post.apply({ vignette: 0.4, contrast: 1.1 });
    } else {
      // Front-side view looking back at his face & hands working reloads (never behind backpack)
      const sideDir = new THREE.Vector3(-toTgt.z, 0, toTgt.x).normalize();
      const camP = zPos.clone().addScaledVector(toTgt, 2.3).addScaledVector(sideDir, 0.95).add(new THREE.Vector3(0, 0.55, 0));
      camSet(ctx, [camP.x, camP.y, camP.z], [zPos.x + toTgt.x * 0.35, zPos.y + 0.25, zPos.z + toTgt.z * 0.35], 38);
      post.apply({ vignette: 0.45, contrast: 1.06 });
    }
    ctx.post.bloom.strength = 0.5;
  }));

  // S34 CALM RADIO & FLIGHT
  shots.push(wrapShot("S34_calm_radio_flight", 297.2, 302.2, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space } = ctx;
    ensureScope(ctx).visible = true;
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, -3.0);
    for (let i = 0; i < 30; i++) updateCrewMember(ctx, i, t);

    space.zhang.body("calm");
    space.zhang.clothes("suitClearGloveOff");
    space.zhang.place(ZHANG_POS.x, ZHANG_POS.y - 1.1, ZHANG_POS.z, Math.atan2(LINEUP_CENTER.x - ZHANG_POS.x, LINEUP_CENTER.z - ZHANG_POS.z), 0, 0);
    space.zhang.pose({ ...pistolAim(-0.12, 0, false), neck: [-0.02, 0.04, 0] });
    space.zhang.showProps("pistolR");
    (space.zhang as any).pistolSlide.position.z = -0.91 - 0.35;
    space.zhang.show(true);

    if (t < 299.6) {
      faceCam(ctx, space.zhang, -26, 2.3, 30, 0.06, -0.05);
    } else {
      space.crystals.begin();
      const lineDir = CREW_SLOTS[4].clone().sub(new THREE.Vector3(ZHANG_POS.x, ZHANG_POS.y, ZHANG_POS.z)).normalize();
      for (let b = 0; b < 30; b++) {
        const layer = Math.floor(b / 10);
        const within = b % 10;
        const backM = layer * 1.6 + within * 0.4;
        const frac = clamp01(lerp(0.62, 0.985, (t - 299.6) / 2.6));
        const centre = new THREE.Vector3().lerpVectors(new THREE.Vector3(ZHANG_POS.x, ZHANG_POS.y - 0.3, ZHANG_POS.z), LINEUP_CENTER, frac);
        const laneY = ((b % 4) - 1.5) * 0.2;
        const laneX = ((b % 3) - 1) * 0.35 + (hash01(b, 11) - 0.5) * 0.14;
        const stray = b === 4 || b === 24 || b === 27;
        const peel = stray ? win(t, 299.6, 302.2) : 0;
        const peelDir = b === 24 ? 2.6 : -2.6;
        const p = centre.clone().addScaledVector(lineDir, -backM);
        p.y += laneY - peel * 0.4;
        p.x += laneX + peel * peelDir;
        const glint = 0.65 + 0.35 * Math.sin(t * 22 + b * 1.7);
        const bright = stray ? 1.25 : 0.9;
        space.crystals.push(p.x, p.y, p.z, 0.036, 0.036, 0.09, (0.45 + glint * 0.35) * bright, (0.43 + glint * 0.3) * bright, (0.4 + glint * 0.28) * bright, 1);
      }
      space.crystals.end();

      const fracC = lerp(0.62, 0.985, (t - 299.6) / 2.6);
      const centreP = new THREE.Vector3().lerpVectors(new THREE.Vector3(ZHANG_POS.x, ZHANG_POS.y - 0.3, ZHANG_POS.z), LINEUP_CENTER, fracC);
      camSet(ctx, [centreP.x + 1.35, centreP.y + 0.45, centreP.z + 1.5], [centreP.x - 0.2, centreP.y, centreP.z - 4.5], 38, 0.12);
    }
    ctx.post.apply({ vignette: 0.45, contrast: 1.06 });
    ctx.post.bloom.strength = 0.38;
  }));

  // S35 IMPACT & CRACKED VISORS
  shots.push(wrapShot("S35_impact_crystals", 302.2, 308.2, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space, post } = ctx;
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, lerp(-3.0, -3.2, win(t, 302.2, 308.2)));

    for (let i = 0; i < 30; i++) updateCrewMember(ctx, i, t);
    space.zhang.show(false);
    updateSpaceImpactsFX(ctx, t);

    if (t < 304.4) {
      const t1 = CREW_SLOTS[4];
      const camP = scopeCamPos(t1, 38, 3.0);
      camSet(ctx, [camP.x, camP.y + Math.sin(t * 4.5) * 0.03, camP.z], [t1.x - 0.5, t1.y + 0.35, t1.z - 0.6], 8.4);
      post.apply({ scopeAlpha: 1, vignette: 0.5, contrast: 1.08 });
    } else if (t < 306.6) {
      // crew[3] hit at 302.2 -> cracked bloody visor surrounded by glittering snowflake ice crystals
      const victim = space.crew[3];
      victim.body("shout");
      victim.clothes("suitCrackBlood");
      victim.figure.root.updateMatrixWorld(true);
      const headP = victim.figure.parts.head.getWorldPosition(new THREE.Vector3());
      camSet(ctx, [headP.x + 0.8, headP.y + 0.25, headP.z + 5.6], [headP.x, headP.y + 0.06, headP.z + 0.8], 20.0);
      post.apply({ scopeAlpha: 1, vignette: 0.5, contrast: 1.1 });
    } else {
      const witness = space.crew[7];
      witness.body("shout");
      witness.clothes("suitClear");
      witness.figure.root.updateMatrixWorld(true);
      const hp = witness.figure.parts.head.getWorldPosition(new THREE.Vector3());
      camLerp(
        ctx,
        [hp.x - 0.5, hp.y + 0.15, hp.z + 4.8], [hp.x, hp.y + 0.1, hp.z + 4.2],
        [hp.x, hp.y - 0.05, hp.z], [hp.x, hp.y - 0.05, hp.z],
        win(t, 306.6, 308.2), 19.0, 16.0,
      );
      post.apply({ scopeAlpha: 1, vignette: 0.52, contrast: 1.1 });
    }
    ctx.post.bloom.strength = 0.38;
  }));

  // S36 ESCAPE TO HATCH
  shots.push(wrapShot("S36_escape_hatch", 308.2, 320, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space } = ctx;
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, lerp(-3.2, -3.6, win(t, 308.2, 320)));

    for (let i = 0; i < 30; i++) updateCrewMember(ctx, i, t);
    updateSpaceImpactsFX(ctx, t);

    space.airlock.door.position.x = (1 - win(t, 318.3, 320.0)) * 19.2;
    if (Math.sin(t * 10) > 0) setBeaconState(ctx, "red"); else setBeaconState(ctx, "off");

    space.plume.begin();
    for (let i = 0; i < 30; i++) {
      const a = space.crew[i];
      const pos = a.figure.root.position.clone().add(new THREE.Vector3(0, 1.1, 0));
      const escapeStart = 308.2 + hash01(i, 77) * 2.2 + (VICTIM_FIRST_HIT[i] !== undefined ? 0.7 : 0);
      const inTransit = (t > escapeStart && t < escapeStart + 7.5) || (HELPER_IDS.has(i) && t > 310 && t < 319);
      if (inTransit) pushTrail(space.plume, pos.clone().add(new THREE.Vector3(0, 0, 0.5)), new THREE.Vector3(0, 0.05, 1), 1.0, i + 50, 12, 0.8);
    }
    space.plume.end();

    space.zhang.body("stern");
    space.zhang.clothes("suitClearGloveOff");
    space.zhang.place(ZHANG_POS.x, ZHANG_POS.y - 1.1, ZHANG_POS.z, Math.atan2(LINEUP_CENTER.x - ZHANG_POS.x, LINEUP_CENTER.z - ZHANG_POS.z), 0, 0);
    space.zhang.pose(t < 313.5 ? pistolAim(-0.05, 0, false) : { ...stand(t), armR: [-0.65, 0.1, 0.12] });
    space.zhang.showProps("pistolR");
    ensureScope(ctx).visible = t < 313.5;
    space.zhang.show(t >= 316.5 && t < 317.2);

    if (t < 312.5) {
      camLerp(ctx, [42, 28, 212], [36, 24, 200], [-2, 1, 72], [-1, 0, 60], win(t, 308.2, 312.5), 46, 42);
    } else if (t < 316.5) {
      const v3 = computeVictimDraggedPos(4, t, new THREE.Vector3());
      camLerp(ctx, [v3.x + 11, v3.y + 3.0, v3.z + 8], [v3.x + 8, v3.y + 2.4, v3.z + 6], [v3.x, v3.y, v3.z - 6], [v3.x, v3.y - 0.5, v3.z - 10], win(t, 312.5, 316.5), 34, 30);
    } else if (t < 317.2) {
      faceCam(ctx, space.zhang, 24, 2.0, 28, 0.05, -0.02);
    } else {
      camLerp(ctx, [26, 8, 78], [20, 6, 72], [HATCH_WORLD.x, HATCH_WORLD.y, HATCH_WORLD.z], [HATCH_WORLD.x, HATCH_WORLD.y, HATCH_WORLD.z], win(t, 317.2, 320), 38, 34);
    }
    ctx.post.bloom.strength = 0.42;
  }));

  // S37 DEPARTURE
  shots.push(wrapShot("S37_departure", 320, 330, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space } = ctx;
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, lerp(-3.6, -4.2, win(t, 320, 330)));

    for (let i = 0; i < 30; i++) space.crew[i].show(false);
    space.photographer.show(false);
    space.airlock.door.position.x = 0;
    setBeaconState(ctx, "red");

    const turn = win(t, 320.2, 322.2);
    const startYaw = Math.atan2(LINEUP_CENTER.x - ZHANG_POS.x, LINEUP_CENTER.z - ZHANG_POS.z);
    const flyDir = BASE1_DIR.clone();
    const yaw = lerp(startYaw, Math.atan2(flyDir.x, flyDir.z), turn);
    const dtF = Math.max(0, t - 322.4);
    const dist = dtF * 2.6 + dtF * dtF * 1.4;
    const pos = ZHANG_POS.clone().add(new THREE.Vector3(0, -0.15, 0)).addScaledVector(flyDir, dist);

    space.zhang.body("calm");
    space.zhang.clothes("suitClear");
    space.zhang.place(pos.x, pos.y - 0.95, pos.z, yaw, -0.12, 0.06);
    space.zhang.pose({
      ...spaceFloat(t, 1, 0.35),
      armR: [-0.7 + win(t, 320, 321.8) * -0.4, 0.15, 0.18],
      neck: [0.05, t < 321.5 ? -0.3 : 0.0, 0],
    });
    space.zhang.showProps(t < 321.6 ? "pistolR" : "");
    space.zhang.show(true);

    space.plume.begin();
    if (t >= 322.2) {
      const packPos = pos.clone().addScaledVector(flyDir, -0.65).add(new THREE.Vector3(0, 1.05, 0));
      pushTrail(space.plume, packPos, flyDir.clone().negate(), win(t, 322.2, 323.2) * 0.9, 200, 26, 0.26);
    }
    space.plume.end();

    if (t < 323.2) {
      camLerp(ctx, [pos.x - 4.2, pos.y + 1.2, pos.z + 4.8], [pos.x - 3.4, pos.y + 1.0, pos.z + 3.9], [pos.x, pos.y - 0.3, pos.z], [pos.x, pos.y - 0.3, pos.z], win(t, 320, 323.2), 34, 32);
    } else {
      const u = win(t, 323.2, 330);
      const sideDir = new THREE.Vector3(-flyDir.z, 0, flyDir.x).normalize();
      const camP = pos.clone().addScaledVector(flyDir, -lerp(6, 24, u)).addScaledVector(sideDir, lerp(2.5, 10, u)).add(new THREE.Vector3(0, lerp(1.5, 5, u), 0));
      const lookP = pos.clone().addScaledVector(flyDir, lerp(3, 14, u)).add(new THREE.Vector3(0, 1.1, 0));
      camSet(ctx, [camP.x, camP.y, camP.z], [lookP.x, lookP.y, lookP.z], lerp(34, 38, u), 0.03);
    }
    ctx.post.apply({ vignette: 0.4, contrast: 1.05 });
    ctx.post.bloom.strength = 0.38;
  }));

  // S38 FATHER'S GAZE
  shots.push(wrapShot("S38_father_peace", 330, 341.5, (ctx, t) => {
    activateSets(ctx, ["space"]);
    const { space } = ctx;
    ctx.scene.background = new THREE.Color(0x010308);
    updateSpaceSky(ctx, t, lerp(-4.2, -4.8, win(t, 330, 338)));

    for (let i = 0; i < 30; i++) space.crew[i].show(false);
    space.photographer.show(false);
    space.airlock.door.position.x = 0;

    const flyDir = BASE1_DIR.clone();
    const d = Math.max(0, t - 322.4);
    const dist = d * 2.6 + d * d * 1.4;
    const pos = ZHANG_POS.clone().add(new THREE.Vector3(0, -0.15, 0)).addScaledVector(flyDir, dist);

    space.zhang.body("calm");
    space.zhang.clothes("suitClear");
    space.zhang.place(pos.x, pos.y - 0.95, pos.z, Math.atan2(flyDir.x, flyDir.z), -0.12, 0.06);
    space.zhang.pose(spaceFloat(t, 1, 0.25));
    space.zhang.showProps();
    space.zhang.show(true);

    space.plume.begin();
    const packPos = pos.clone().addScaledVector(flyDir, -0.65).add(new THREE.Vector3(0, 1.05, 0));
    pushTrail(space.plume, packPos, flyDir.clone().negate(), (1 - win(t, 333.5, 337.0)) * 0.85, 201, 26, 0.24);
    space.plume.end();

    const u = win(t, 330, 340.5);
    const sideDir = new THREE.Vector3(-flyDir.z, 0, flyDir.x).normalize();
    const camP = pos.clone().addScaledVector(flyDir, -lerp(24, 55, u)).addScaledVector(sideDir, lerp(10, 28, u)).add(new THREE.Vector3(0, lerp(5, 22, u), 0));
    const dZ = pos.clone().add(new THREE.Vector3(0, 1.0, 0)).sub(camP).normalize();
    const dE = EARTH_POS.clone().sub(camP).normalize();
    const lookDir = dZ.multiplyScalar(lerp(2.6, 2.0, u)).add(dE.multiplyScalar(lerp(0.35, 0.75, u))).normalize();
    const lookP = camP.clone().addScaledVector(lookDir, 500);
    camSet(ctx, [camP.x, camP.y, camP.z], [lookP.x, lookP.y, lookP.z], lerp(38, 44, u), 0.03);
    space.zhangLight.intensity = lerp(6, 24, u);

    ctx.post.apply({ fade: win(t, 338.0, 341.0), vignette: 0.42, grain: 0.02 });
    ctx.post.bloom.strength = 0.38;
  }));

  // S39 END CREDITS
  shots.push(wrapShot("S39_end_credits", 341.5, 352, (ctx, t) => {
    ctx.scene.background = new THREE.Color(0x000000);
    ctx.camera.position.set(0, 0, 10);
    ctx.camera.lookAt(0, 0, 0);
    ctx.post.apply({
      fade: 0.0, vignette: 0, grain: 0.006, contrast: 1,
      creditAlpha: win(t, 344.2, 346.2) * (1 - win(t, 349.2, 351.2)),
    });
  }));

  return shots;
}

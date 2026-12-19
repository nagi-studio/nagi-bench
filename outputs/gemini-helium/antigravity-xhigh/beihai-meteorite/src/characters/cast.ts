import { lerpPose, type Pose } from "@agentbench/voxel-kit";

/**
 * Custom editorial pose composers layered atop voxel-kit's locomotion helpers.
 * All angles are in radians; all poses are pure functions of absolute time.
 */

export function poseStandCalm(time: number, lookYaw = 0, lookPitch = 0): Pose {
  const b = Math.sin(time * 1.35);
  return {
    hips: [0, 0, 0],
    neck: [lookPitch + b * 0.015, lookYaw + Math.sin(time * 0.4) * 0.03, 0],
    armR: [b * 0.02, 0, 0.06],
    armL: [-b * 0.02, 0, -0.06],
    legR: [0, 0, 0],
    legL: [0, 0, 0],
    lift: b * 0.05,
  };
}

export function poseInspectBench(time: number, headYaw = 0): Pose {
  const sway = Math.sin(time * 1.1);
  return {
    hips: [0.16, sway * 0.03, 0],
    neck: [0.34 + sway * 0.025, headYaw, 0],
    armR: [-0.88 + sway * 0.04, -0.18, 0.08],
    armL: [-0.78 - sway * 0.03, 0.14, -0.08],
    legR: [-0.04, 0, 0],
    legL: [0.02, 0, 0],
    lift: -0.22,
  };
}

export function poseRaiseTeacup(time: number, raiseAmount: number): Pose {
  const base = poseStandCalm(time, -0.15, -0.04);
  const lifted: Pose = {
    hips: [0.02, -0.08, 0],
    neck: [-0.06, -0.12, 0],
    armR: [-1.18, -0.12, 0.14],
    armL: [-0.14, 0, -0.08],
    lift: 0,
  };
  return lerpPose(base, lifted, Math.min(1, Math.max(0, raiseAmount)));
}

export function poseGestureTalk(time: number, energy = 1): Pose {
  const s = Math.sin(time * 2.2);
  const c = Math.cos(time * 1.6);
  return {
    hips: [0.04, s * 0.05 * energy, 0],
    neck: [c * 0.04 * energy, s * 0.07 * energy, 0],
    armR: [-0.55 - Math.abs(s) * 0.25 * energy, -0.1, 0.16],
    armL: [-0.42 - Math.abs(c) * 0.2 * energy, 0.12, -0.18],
    lift: Math.sin(time * 1.4) * 0.05,
  };
}

export function poseOneHandAim(pitch = 0, yaw = 0, recoil = 0): Pose {
  return {
    hips: [0, yaw * 0.35, 0],
    neck: [pitch * 0.55 - recoil * 0.04, yaw * 0.4, 0],
    // Right arm locked razor-straight along +Z with recoil kick upward
    armR: [-Math.PI / 2 + pitch - recoil * 0.26, yaw * 0.25, 0.04],
    // Left arm steadies underside or hovers ready for magnetic swap
    armL: [-Math.PI / 2 + pitch + 0.12, -0.28 + yaw * 0.25, -0.26],
    legR: [-0.08, 0, 0.05],
    legL: [0.08, 0, -0.05],
  };
}

export function poseZeroGAim(time: number, pitch = 0, yaw = 0, recoil = 0): Pose {
  const drift = Math.sin(time * 0.48);
  return {
    hips: [-0.08 + drift * 0.03, yaw * 0.3, Math.cos(time * 0.33) * 0.03],
    neck: [pitch * 0.5 + 0.04, yaw * 0.38, 0],
    armR: [-Math.PI / 2 + pitch - recoil * 0.24, yaw * 0.2, 0.05],
    armL: [-1.18 + Math.sin(time * 0.7) * 0.05, -0.35 + yaw * 0.2, -0.32],
    legR: [-0.48 + Math.sin(time * 0.52) * 0.07, 0, 0.1],
    legL: [-0.22 + Math.sin(time * 0.44 + 1.4) * 0.07, 0, -0.1],
    lift: drift * 0.32,
  };
}

export function poseHoldScope(time: number): Pose {
  const drift = Math.sin(time * 0.52);
  return {
    hips: [-0.12 + drift * 0.03, Math.sin(time * 0.31) * 0.06, 0.02],
    neck: [-0.04, 0.05, 0],
    armR: [-1.38, -0.14, 0.12],
    armL: [-0.66 + drift * 0.06, 0.06, -0.28],
    legR: [-0.52 + drift * 0.06, 0, 0.12],
    legL: [-0.28 - drift * 0.05, 0, -0.12],
    lift: drift * 0.35,
  };
}

export function poseRemoveGauntlet(time: number, p: number): Pose {
  const t = Math.min(1, Math.max(0, p));
  return {
    hips: [-0.1 + Math.sin(time * 0.5) * 0.03, 0.14 * t, 0],
    neck: [0.22, -0.15, 0],
    armR: [-1.12, -0.22 + 0.18 * t, 0.25],
    armL: [-1.18, 0.28 - 0.1 * t, -0.25 - 0.28 * t],
    legR: [-0.46, 0, 0.1],
    legL: [-0.24, 0, -0.12],
    lift: Math.sin(time * 0.45) * 0.28,
  };
}

export function poseZeroGPanic(time: number, seed: number): Pose {
  const f = Math.sin(time * 4.4 + seed);
  const g = Math.cos(time * 3.8 + seed * 1.7);
  return {
    hips: [-0.36 + f * 0.16, g * 0.22, f * 0.18],
    neck: [-0.15 + g * 0.14, f * 0.2, 0],
    armR: [-1.45 + f * 0.55, g * 0.3, 0.65],
    armL: [-1.25 - f * 0.5, -g * 0.3, -0.68],
    legR: [-0.62 + f * 0.25, 0, 0.2],
    legL: [-0.35 - g * 0.22, 0, -0.22],
    lift: f * 0.6,
  };
}

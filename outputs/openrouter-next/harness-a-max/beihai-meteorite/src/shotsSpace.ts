import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { applyPose, lerpPose, type Pose } from "@agentbench/voxel-kit";
import { P, makePose, setCamera, mix, levelHandMount } from "./performance";
import { T, FILM_DURATION } from "./timeline";
import { dressFigure } from "./characters";
import { activateLocation, showOnlyFigures, type FilmContext } from "./context";
import {
  GROUP_CENTER,
  HATCH_POS,
  ZHANG_ANCHOR,
  BASE1_POS,
  LIMB_POINT,
  sunAngleAt,
  sunDirectionFromEye,
  distForWidth,
} from "./sets/space";
import {
  resetProps,
  applyPistolFire,
  sumLinearImpulse,
  armToward,
  anchorWorld,
  camTrack,
  pointPistolAt,
} from "./shotHelpers";

type V3 = [number, number, number];

function v3arr(v: THREE.Vector3): V3 {
  return [v.x, v.y, v.z];
}

function faceToward(from: V3, to: THREE.Vector3): number {
  return Math.atan2(to.x - from[0], to.z - from[2]);
}

function setupZhangSpace(
  ctx: FilmContext,
  t: number,
  zPos: V3,
  zRotY: number,
  zPose: Pose,
  castActive = true,
  pistolInHand = false,
): void {
  const { cast } = ctx;
  activateLocation(ctx, "space", { bg: 0x010206, exposure: 1.05, envIntensity: 0.85 });
  resetProps(ctx);
  showOnlyFigures(ctx, [cast.zhang]);

  const gloveOff = t >= T.gloveOffTime;
  dressFigure(cast.zhang, gloveOff ? cast.zTex.suitOff : cast.zTex.suitGold, cast.zTex.bodyNormal);
  cast.zhang.root.position.set(zPos[0], zPos[1], zPos[2]);
  cast.zhang.root.rotation.set(0, zRotY, 0);
  applyPose(cast.zhang, zPose);
  cast.mounts.zPack.visible = true;

  if (pistolInHand) {
    cast.mounts.zPistolMount.visible = true;
    cast.mounts.zPistol.mag.visible = true;
    cast.mounts.zPistol.scopeOnGun.visible = t >= T.scopeMountTime;
  }

  ctx.sets.space.update(t, ctx.lights, castActive);
}

/** Optical-axis camera from bearing origin (Zhang) toward targetWorld at exact subject width. */
function bearingShot(
  ctx: FilmContext,
  targetWorld: THREE.Vector3,
  fromOrigin: THREE.Vector3,
  widthMeters: number,
  fov: number,
  fillIntensity = 0,
  roll = 0,
): THREE.Vector3 {
  const dir = targetWorld.clone().sub(fromOrigin).normalize();
  const dist = distForWidth(widthMeters, fov, ctx.camera.aspect);
  const camPos = targetWorld.clone().addScaledVector(dir, -dist);
  setCamera(ctx.camera, v3arr(camPos), v3arr(targetWorld), { fov, roll });
  if (fillIntensity > 0) {
    const l = ctx.lights;
    l.dirB.color.setHex(0xeef4ff);
    l.dirB.intensity = fillIntensity;
    l.dirB.position.set(camPos.x + 6, camPos.y + 14, camPos.z + 10);
    // dirB.target defaults to (0,0,0); point it at subject for correct direction:
    pointDirLightAt(l.dirB, camPos.clone().add(new THREE.Vector3(8, 16, 0)), targetWorld);
  }
  return camPos;
}

function pointDirLightAt(dl: THREE.DirectionalLight, fromWorld: THREE.Vector3, targetWorld: THREE.Vector3): void {
  dl.position.copy(fromWorld);
  dl.target.position.copy(targetWorld);
  dl.target.updateMatrixWorld();
}


function aimPistolAt(ctx: FilmContext, target: THREE.Vector3, pitchOffset = 0): void {
  const z = ctx.cast.zhang;
  pointPistolAt(z, ctx.cast.mounts.zPistol, target);
  if (pitchOffset !== 0) {
    ctx.cast.mounts.zPistolMount.rotateX(-pitchOffset);
    z.root.updateMatrixWorld(true);
  }
}

function applyRecoilKick(t: number, times: readonly number[]): number {
  let s = 0;
  for (const tk of times) {
    const dt = t - tk;
    if (dt >= 0 && dt < 0.3) s += Math.exp(-dt * 22);
  }
  return Math.min(1, s);
}

const fCut2 = T.v["v45"]!.e + 0.2;
const fCut3 = T.v["v46"]!.e + 0.25;

export function buildSpaceShots(): Array<Shot<FilmContext>> {
  const shots: Array<Shot<FilmContext>> = [];
  const zHome: V3 = [ZHANG_ANCHOR.x, ZHANG_ANCHOR.y, ZHANG_ANCHOR.z];

  // 1. Orbital arrival — Zhang foreground right third against wheel station & Earth horizon
  shots.push({
    id: "sp_orbit_arrival",
    start: T.spaceStart,
    end: T.spaceLocatorStart,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI - 0.25, P.float(t), true);
      const z = ctx.cast.zhang;
      ctx.cast.mounts.zScopeR.visible = t > 234.5;
      if (t > 234.5) applyPose(z, lerpPose(P.float(t), makePose({ armR: [-0.5, 0, 0.2] }), 0.45));
      // add extra rim fill on Zhang so his suit reads white on edge
      ctx.lights.dirB.intensity = 1.1;

      const u = (t - T.spaceStart) / (T.spaceLocatorStart - T.spaceStart);
      const e = Math.min(1, u * 1.2);
      const se = e * e * (3 - 2 * e);
      // camera behind-left of Zhang looking past his right shoulder toward wheel & Earth curve
      const camPos0 = new THREE.Vector3(zHome[0] + 5.5, zHome[1] + 1.8, zHome[2] + 7.5);
      const camPos1 = new THREE.Vector3(zHome[0] + 11, zHome[1] + 4.5, zHome[2] + 18);
      const camPos = camPos0.lerp(camPos1, se);
      void camPos;
      const zRef = new THREE.Vector3(zHome[0], zHome[1] + 1.15, zHome[2]);
      const camPos0b = new THREE.Vector3(zHome[0] + 4.6, zHome[1] + 1.6, zHome[2] + 5.8);
      const finalCamPos = camPos0b.lerp(new THREE.Vector3(zHome[0] + 9, zHome[1] + 3.2, zHome[2] + 14), se);
      setCamera(ctx.camera, v3arr(finalCamPos), v3arr(zRef), { fov: mix(40, 44, se), offsetX: -1.6 - se * 3, offsetY: -0.65 - se * 1.2, roll: 0.04 });
    },
  });

  // 2. Locator unit left behind in Base 1 cabin
  shots.push({
    id: "sp_locator_cabin",
    start: T.spaceLocatorStart,
    end: T.spaceSolitudeStart,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "cabin", { bg: 0x0c131c, fog: [0x0c131c, 4, 14], exposure: 1.14, envIntensity: 0.3 });
      resetProps(ctx);
      showOnlyFigures(ctx, []);
      ctx.sets.cabin.update(t, ctx.lights);
      camTrack(
        ctx.camera,
        [
          [T.spaceLocatorStart, [0.88, 1.34, 0.25], [0.24, 1.13, -0.99], 30],
          [T.spaceSolitudeStart, [0.56, 1.22, -0.1], [0.24, 1.12, -0.99], 25],
        ],
        t,
      );
    },
  });

  // 3. Solitude against black abyss & Earth limb
  shots.push({
    id: "sp_solitude_earth",
    start: T.spaceSolitudeStart,
    end: T.spaceFatherStart,
    update: ({ context: ctx, time: t }) => {
      const zP: V3 = [ZHANG_ANCHOR.x - 1.0, ZHANG_ANCHOR.y + 0.6, ZHANG_ANCHOR.z];
      setupZhangSpace(ctx, t, zP, Math.PI - 0.2, P.float(t), true);
      ctx.lights.dirB.intensity = 1.2;
      // Camera slightly below Zhang looking up so he hangs against pure black starfield, Earth glowing blue far below
      camTrack(
        ctx.camera,
        [
          [T.spaceSolitudeStart, [zP[0] + 6.5, zP[1] - 4.2, zP[2] + 11], [zP[0] + 1, zP[1] - 4.5, zP[2] - 28], 42],
          [T.spaceFatherStart, [zP[0] + 5.2, zP[1] - 4.8, zP[2] + 12], [zP[0] + 1, zP[1] - 5.5, zP[2] - 30], 40],
        ],
        t,
        { roll: -0.05 },
      );
    },
  });

  // 4. Father's spirit & raising scope as telescope toward setting sun touching limb
  shots.push({
    id: "sp_father_scope_sun",
    start: T.spaceFatherStart,
    end: T.spaceRingStart,
    update: ({ context: ctx, time: t }) => {
      const sd = sunDirectionFromEye(sunAngleAt(t), new THREE.Vector3());
      const zRot = Math.atan2(sd.x, sd.z);
      setupZhangSpace(ctx, t, zHome, zRot, P.scopeObserve(0, 0.05, t), true);
      ctx.cast.mounts.zScopeR.visible = true;

      const fwd = new THREE.Vector3(Math.sin(zRot), 0, Math.cos(zRot));
      const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), fwd).normalize();
      const zHead = ctx.cast.zhang.parts.head.getWorldPosition(new THREE.Vector3());
      const camPos = zHead.clone().addScaledVector(fwd, -2.1).addScaledVector(right, -0.75).add(new THREE.Vector3(0, 0.35, 0));
      const look = zHead.clone().addScaledVector(sd, 500);
      setCamera(ctx.camera, v3arr(camPos), v3arr(look), { fov: 32, offsetY: -1.5, offsetX: 1.2 });
    },
  });

  // 5. Ring of fire on Earth's limb (exact tangent geometry from Zhang's eye)
  shots.push({
    id: "sp_ring_of_fire",
    start: T.spaceRingStart,
    end: T.spaceHatchOutStart,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "space", { bg: 0x010206, exposure: 1.1, envIntensity: 0.4 });
      resetProps(ctx);
      ctx.sets.space.update(t, ctx.lights, false);
      showOnlyFigures(ctx, []);
      const u = (t - T.spaceRingStart) / (T.spaceHatchOutStart - T.spaceRingStart);
      const camPos = new THREE.Vector3(ZHANG_ANCHOR.x, ZHANG_ANCHOR.y + 0.6, ZHANG_ANCHOR.z);
      const look = LIMB_POINT.clone();
      camTrack(
        ctx.camera,
        [
          [T.spaceRingStart, v3arr(camPos), v3arr(look), 36],
          [T.spaceHatchOutStart, [camPos.x, camPos.y + 0.2, camPos.z], [look.x, look.y - 0.5, look.z], 33],
        ],
        t,
        { roll: mix(0.08, 0.03, u), offsetX: -18 },
      );
    },
  });

  // 6. Hatch green -> opens -> group exits; continuous focal push into scope POV
  shots.push({
    id: "sp_hatch_green_out",
    start: T.spaceHatchOutStart,
    end: T.spaceFormStart,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI - 0.08, P.scopeObserve(0, 0.02, t), true);
      ctx.cast.mounts.zScopeR.visible = true;

      const eye = new THREE.Vector3(zHome[0], zHome[1] + 1.5, zHome[2]);
      const targetStart = new THREE.Vector3(2.0, 1.8, HATCH_POS.z);
      const targetMid = new THREE.Vector3(0, 2, 60);
      const targetEnd = new THREE.Vector3(0, 2, 88);
      const u = (t - T.spaceHatchOutStart) / (T.spaceFormStart - T.spaceHatchOutStart);

      const push = THREE.MathUtils.clamp((t - (T.spaceHatchOutStart + 1.2)) / 0.85, 0, 1);
      const pe = push * push * (3 - 2 * push);
      const dir0 = targetStart.clone().sub(eye).normalize();
      const behindPos = eye.clone().addScaledVector(dir0, -1.8).add(new THREE.Vector3(0.45, 0.1, 0));
      const dirTgt = targetEnd.clone().sub(eye).normalize();
      const povPos = eye.clone().addScaledVector(dirTgt, 0.34);
      const camPos = behindPos.lerp(povPos, pe);

      const tgtA = targetStart.clone().lerp(targetMid, Math.min(1, u * 1.4));
      const tgt = tgtA.lerp(targetEnd, Math.max(0, (u - 0.45) * 1.8));
      const fov = mix(13, 5.2, Math.min(1, Math.max(0, (t - (T.spaceHatchOutStart + 1.3)) / (T.spaceFormStart - (T.spaceHatchOutStart + 1.3)))));
      setCamera(ctx.camera, v3arr(camPos), v3arr(tgt), { fov });
      // brighten station wall & emerging white suits
      ctx.lights.dirB.intensity = 1.1;
    },
  });

  // 7. Tiered formation in zero-G & visors turning transparent
  shots.push({
    id: "sp_formation_visors",
    start: T.spaceFormStart,
    end: T.spaceScopeStart,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI, P.scopeObserve(0, 0.02, t), true);
      ctx.cast.mounts.zScopeR.visible = true;

      const mid = GROUP_CENTER.clone().add(new THREE.Vector3(0, 1.8, -4));
      bearingShot(ctx, mid, new THREE.Vector3(ZHANG_ANCHOR.x - 40, ZHANG_ANCHOR.y + 20, ZHANG_ANCHOR.z), 34, 8.5, 1.5, -0.02);
    },
  });

  // 8. Scope POV finds the three leaders in front row center (faces large & bright)
  shots.push({
    id: "sp_scope_finds_three",
    start: T.spaceScopeStart,
    end: T.spaceGloveStart,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI, P.idle(t), true);
      ctx.cast.zhang.root.visible = false;

      const a10 = ctx.cast.astronauts[10]!.fig.parts.head.getWorldPosition(new THREE.Vector3());
      const a11 = ctx.cast.astronauts[11]!.fig.parts.head.getWorldPosition(new THREE.Vector3());
      const a12 = ctx.cast.astronauts[12]!.fig.parts.head.getWorldPosition(new THREE.Vector3());
      const origin = new THREE.Vector3(ZHANG_ANCHOR.x, ZHANG_ANCHOR.y + 1.5, ZHANG_ANCHOR.z);

      const w0 = 12.5, w1 = 6.2;
      let w = w0;
      const tgt = new THREE.Vector3();
      if (t < T.spaceScopeStart + 1.8) {
        const u = THREE.MathUtils.clamp((t - T.spaceScopeStart) / 1.8, 0, 1);
        tgt.copy(a10).lerp(a12, u * u * (3 - 2 * u));
        w = mix(w0, 10.5, u);
      } else {
        const u = THREE.MathUtils.clamp((t - (T.spaceScopeStart + 1.8)) / (T.spaceGloveStart - (T.spaceScopeStart + 1.8)), 0, 1);
        tgt.copy(a12).lerp(a11, u * u * (3 - 2 * u));
        w = mix(10.5, w1, Math.min(1, u * 1.4));
      }
      bearingShot(ctx, tgt, origin, w, 4.5, 2.4);
    },
  });

  // 9. Glove off in -100C, turn hand to weak sun, draw pistol & mags (tight real-hand framing)
  shots.push({
    id: "sp_glove_off_cold",
    start: T.spaceGloveStart,
    end: T.spaceMountStart,
    update: ({ context: ctx, time: t }) => {
      const zRot = Math.PI - 0.35 + (t > T.gloveOffTime ? Math.min(0.3, (t - T.gloveOffTime) * 0.12) : 0);
      const keys: Array<[number, Pose]> = [
        [T.spaceGloveStart, makePose({ armR: [-1.24, 0.12, 0.06], armL: [-0.7, 0.2, -0.1], neck: [0.3, 0, 0] })],
        [T.gloveOffTime - 0.3, makePose({ armR: [-1.34, 0.08, 0.05], armL: [-1.3, 0.3, -0.15], neck: [0.34, 0, 0] })],
        [T.gloveOffTime, makePose({ armR: [-1.34, 0.08, 0.05], armL: [-1.1, 0.3, -0.15], neck: [0.34, 0, 0] })],
        [T.pistolDrawTime - 0.2, makePose({ armR: [-1.38, 0.04, 0.04], armL: [-0.45, -0.1, -0.18], neck: [0.36, 0, 0] })],
        [T.pistolDrawTime + 0.3, makePose({ hips: [0, 0, 0], armR: [-1.24, -0.06, 0.08], armL: [-1.1, 0.2, -0.1], neck: [0.28, 0, 0] })],
        [T.spaceMountStart, makePose({ armR: [-1.3, -0.06, 0.08], armL: [-1.2, 0.25, -0.1], neck: [0.3, 0, 0] })],
      ];
      let pose = keys[keys.length - 1]![1];
      if (t <= keys[0]![0]) pose = keys[0]![1];
      else {
        for (let i = 1; i < keys.length; i++) {
          const a = keys[i - 1]!, b = keys[i]!;
          if (t <= b[0]) {
            const u = THREE.MathUtils.clamp((t - a[0]) / (b[0] - a[0]), 0, 1);
            pose = lerpPose(a[1], b[1], u * u * (3 - 2 * u));
            break;
          }
        }
      }
      if (t >= T.gloveOffTime && t < T.pistolDrawTime) {
        const tr = Math.sin(t * 36) * 0.025;
        pose.armR = [pose.armR![0] + tr, pose.armR![1], pose.armR![2] + tr * 0.5];
      }

      setupZhangSpace(ctx, t, zHome, zRot, pose, true, t >= T.pistolDrawTime);
      const z = ctx.cast.zhang;
      const m = ctx.cast.mounts;
      void keys;
      void pose;

      // Stage all hand work around one clean chest-front action point, hands brought into real contact
      const bodyFwd = new THREE.Vector3(Math.sin(zRot), 0, Math.cos(zRot)).normalize();
      const rightDirW = new THREE.Vector3(-1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), zRot).normalize();
      ctx.sets.space.floatScope.visible = false; // scope picked up in next shot; keep frame clean for glove work
      m.zMagL.position.set(0, 2.6, -1.6);

      // Right arm uses deterministic palm-up Euler pose (same convention as basement palm shot)
      // Left hand contacts right wrist during pull, then drops aside; after pistol draw brings mag to grip
      if (t < T.gloveOffTime) {
        z.root.updateMatrixWorld(true);
        const rightW = anchorWorld(z, "handR");
        const tug = Math.max(0, (t - (T.gloveOffTime - 1.8)) / 1.8) * Math.sin((t - T.gloveOffTime) * 15) * 0.05;
        armToward(z, "armL", rightW.clone().addScaledVector(bodyFwd, -0.12 + tug).addScaledVector(rightDirW, 0.05), 0.92);
      } else if (t < T.pistolDrawTime) {
        z.joints.armL.rotation.set(-0.45, -0.1, -0.2);
      }

      z.root.updateMatrixWorld(true);
      m.zMagL.visible = t >= T.pistolDrawTime + 0.55;
      if (t >= T.pistolDrawTime) {
        const gripPistolW = new THREE.Vector3(1.5, 3.5, 4.0).applyMatrix4(m.zPistol.root.matrixWorld);
        if (m.zMagL.visible) {
          const uIn = THREE.MathUtils.clamp((t - (T.pistolDrawTime + 0.55)) / 1.2, 0, 1);
          armToward(z, "armL", gripPistolW.clone().add(new THREE.Vector3(0, -0.22, 0.06)).lerp(gripPistolW, uIn * uIn * (3 - 2 * uIn)), 0.88);
        } else {
          z.joints.armL.rotation.set(-0.55, 0.15, -0.18);
        }
      }

      // shiver on cold exposed inner glove in -100C
      if (t >= T.gloveOffTime && t < T.pistolDrawTime) {
        z.joints.armR.rotation.x += Math.sin(t * 38) * 0.018;
        z.joints.armR.rotation.z += Math.cos(t * 31) * 0.012;
      }
      if (t >= T.pistolDrawTime) levelHandMount(m.zPistolMount, z.joints.armR.rotation.x, -0.08);
      z.root.updateMatrixWorld(true);

      // exact palm center in handR anchor local space (verified formula: anchor +Y is palm normal)
      const palmLocalToW = (rootM: THREE.Matrix4) => new THREE.Vector3(0, 2.3, -2.0).applyMatrix4(rootM);
      const palmW = palmLocalToW(z.anchors.handR.matrixWorld);

      // exact release palm position sampled at gloveOffTime with pure pose evaluation
      const releasePalm = (() => {
        const savedP = z.joints.armR.rotation.clone();
        // pose at T.gloveOffTime from keys
        let pS = keys[1]![1];
        for (let k = 1; k < keys.length; k++) {
          if (T.gloveOffTime <= keys[k]![0]) {
            const uu = THREE.MathUtils.clamp((T.gloveOffTime - keys[k - 1]![0]) / (keys[k]![0] - keys[k - 1]![0]), 0, 1);
            pS = lerpPose(keys[k - 1]![1], keys[k]![1], uu * uu * (3 - 2 * uu));
            break;
          }
        }
        applyPose(z, pS);
        z.root.updateMatrixWorld(true);
        const rp = palmLocalToW(z.anchors.handR.matrixWorld);
        applyPose(z, { ...pose });
        z.joints.armR.rotation.copy(savedP);
        z.root.updateMatrixWorld(true);
        return rp;
      })();

      const fg = ctx.sets.space.floatGlove;
      if (t >= T.gloveOffTime && t < T.spaceMountStart) {
        fg.visible = true;
        const age = t - T.gloveOffTime;
        fg.position.copy(releasePalm).add(new THREE.Vector3(0, age * 0.14 + 0.12, 0)).addScaledVector(rightDirW, age * 0.3 + 0.18);
        fg.rotation.set(age * 0.6, age * 0.35, age * 0.3);
      } else {
        fg.visible = false;
      }

      // Side-three-quarter silhouette camera: looks past hands into black starfield (not white chest), keeping hands crisp
      const hLW = anchorWorld(z, "handL");
      let lookW = palmW;
      let camPos: THREE.Vector3;
      if (t < T.pistolDrawTime) {
        lookW = t < T.gloveOffTime ? palmW.clone().lerp(hLW, 0.35) : palmW;
        const sideD = t < T.gloveOffTime ? 0.98 : 0.86;
        camPos = lookW.clone().addScaledVector(rightDirW, sideD).addScaledVector(bodyFwd, 0.38).add(new THREE.Vector3(0, 0.48, 0));
      } else {
        const gunMidW = new THREE.Vector3(1.5, 8.5, 6.5).applyMatrix4(m.zPistol.root.matrixWorld);
        lookW = gunMidW.clone().lerp(palmW, 0.35);
        camPos = lookW.clone().addScaledVector(rightDirW, 1.0).addScaledVector(bodyFwd, 0.42).add(new THREE.Vector3(0, 0.42, 0));
      }
      setCamera(ctx.camera, v3arr(camPos), v3arr(lookW), { fov: 30, roll: 0.04 });
      pointDirLightAt(ctx.lights.dirB, camPos.clone().addScaledVector(rightDirW, 0.5).add(new THREE.Vector3(0, 0.8, 0)), lookW);
      ctx.lights.dirB.color.setHex(0xf4ecdc);
      ctx.lights.dirB.intensity = 2.4;
    },
  });

  // 10. Scope carried to pistol & magnetic snap + magazine seat (world prop exact placement)
  shots.push({
    id: "sp_mount_scope_mag",
    start: T.spaceMountStart,
    end: T.spaceMountMid,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI - 0.2, makePose({
        armR: [-1.38, -0.12, 0.08],
        armL: [-1.32, 0.3, -0.15],
        neck: [0.3, 0, 0],
      }), true, true);

      const z = ctx.cast.zhang;
      const m = ctx.cast.mounts;
      const pistol = m.zPistol;
      pistol.scopeOnGun.visible = t >= T.scopeMountTime;
      pistol.mag.visible = t >= T.initMagIn;

      // scope center on slide rail (exact child local position of scopeOnGun)
      pistol.root.updateMatrixWorld(true);
      const railW = pistol.scopeOnGun.position.clone().applyMatrix4(pistol.root.matrixWorld);
      const gripW = new THREE.Vector3(1.5, 3.2, 3.7).applyMatrix4(pistol.root.matrixWorld);
      const qP = pistol.root.getWorldQuaternion(new THREE.Quaternion());
      const barrelDir = new THREE.Vector3(0, 0, 1).applyQuaternion(qP).normalize();
      const gunUp = new THREE.Vector3(0, 1, 0).applyQuaternion(qP).normalize();
      let sideDir = new THREE.Vector3().crossVectors(gunUp, barrelDir).normalize();
      // choose side facing away from Zhang's torso center
      const chestW = z.parts.torso.getWorldPosition(new THREE.Vector3());
      const toPistol = pistol.root.getWorldPosition(new THREE.Vector3()).sub(chestW);
      if (sideDir.dot(toPistol) < 0) sideDir = sideDir.negate();

      if (t < T.scopeMountTime) {
        ctx.sets.space.floatScope.visible = true;
        const startPos = railW.clone().addScaledVector(sideDir, -0.28).addScaledVector(gunUp, 0.12);
        const u = THREE.MathUtils.clamp((t - T.spaceMountStart) / (T.scopeMountTime - T.spaceMountStart), 0, 1);
        const e = u * u * (3 - 2 * u);
        ctx.sets.space.floatScope.position.copy(startPos).lerp(railW, e);
        ctx.sets.space.floatScope.quaternion.copy(qP);
        armToward(z, "armL", ctx.sets.space.floatScope.position, 0.85);
      } else if (t < T.initMagIn) {
        ctx.sets.space.floatScope.visible = false;
        m.zMagL.visible = true;
        const u = THREE.MathUtils.clamp((t - (T.scopeMountTime + 0.2)) / Math.max(0.2, T.initMagIn - (T.scopeMountTime + 0.2)), 0, 1);
        const fromHip = gripW.clone().add(new THREE.Vector3(0, -0.22, 0.1));
        armToward(z, "armL", fromHip.lerp(gripW, u * u * (3 - 2 * u)), 0.85);
      } else {
        m.zMagL.visible = false;
        armToward(z, "armL", railW.clone().addScaledVector(gunUp, 0.05), 0.55 * Math.max(0, 1 - (t - T.initMagIn) / 1.0));
      }

      z.root.updateMatrixWorld(true);
      const slideMidW = new THREE.Vector3(1.5, 8.5, 7.5).applyMatrix4(pistol.root.matrixWorld);
      const focusW = t < T.scopeMountTime
        ? slideMidW.clone().lerp(railW, 0.45)
        : (t < T.initMagIn ? slideMidW.clone().lerp(gripW, 0.42) : slideMidW.clone().lerp(railW, 0.3));
      const camDirM = sideDir.clone().multiplyScalar(0.84).addScaledVector(gunUp, 0.5).addScaledVector(barrelDir, 0.06).normalize();
      const fovM = 28;
      const uAll = (t - T.spaceMountStart) / (T.spaceMountMid - T.spaceMountStart);
      const widthM = mix(0.8, 0.72, uAll);
      const camPos = focusW.clone().addScaledVector(camDirM, distForWidth(widthM, fovM, ctx.camera.aspect));
      setCamera(ctx.camera, v3arr(camPos), v3arr(focusW), { fov: fovM, roll: -0.03 });
      pointDirLightAt(ctx.lights.dirB, camPos.clone().addScaledVector(camDirM, 1.2).addScaledVector(gunUp, 0.65), focusW);
      ctx.lights.dirB.color.setHex(0xeaf2ff);
      ctx.lights.dirB.intensity = 3.0;
    },
  });

  // 11. Two-handed aim lock (frame real pistol & profile together)
  shots.push({
    id: "sp_aim_lock_hold",
    start: T.spaceMountMid,
    end: T.spaceBurst1Start,
    update: ({ context: ctx, time: t }) => {
      const targetPoint = ctx.cast.astronauts[10]!.fig.root.position.clone().add(new THREE.Vector3(0, 1.2, 0));
      const zRot = faceToward(zHome, targetPoint);
      setupZhangSpace(ctx, t, zHome, zRot, P.pistolAim(0, 0, true, 0), true, true);
      ctx.cast.mounts.zPistol.scopeOnGun.visible = true;
      aimPistolAt(ctx, targetPoint);
      ctx.sets.space.update(t, ctx.lights, true);
      ctx.cast.mounts.zPistol.scopeOnGun.visible = true;

      const fwd = new THREE.Vector3(Math.sin(zRot), 0, Math.cos(zRot));
      const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
      const gunW = ctx.cast.mounts.zPistol.root.getWorldPosition(new THREE.Vector3());
      const camPos = gunW.clone().addScaledVector(fwd, -1.05).addScaledVector(right, 0.42).add(new THREE.Vector3(0, 0.3, 0));
      const look = gunW.clone().addScaledVector(fwd, 18).add(new THREE.Vector3(0, 0.1, 0));
      setCamera(ctx.camera, v3arr(camPos), v3arr(look), { fov: 32, roll: 0.02 });
      pointDirLightAt(ctx.lights.dirB, camPos.clone().add(new THREE.Vector3(0.5, 0.5, 0)), gunW);
      ctx.lights.dirB.color.setHex(0xfff0dc);
      ctx.lights.dirB.intensity = 2.0;
    },
  });

  // 12. First burst (10 shots) — side close, silent muzzle fireflies & recoil
  shots.push({
    id: "sp_burst1_ten",
    start: T.spaceBurst1Start,
    end: T.spaceFireflyStart,
    update: ({ context: ctx, time: t }) => {
      const targetPoint = ctx.cast.astronauts[10]!.fig.root.position.clone().add(new THREE.Vector3(0, 1.2, 0));
      const backDir = new THREE.Vector3(zHome[0] - targetPoint.x, 0, zHome[2] - targetPoint.z).normalize();
      const push = sumLinearImpulse(t, T.shotsB1) * 0.012;
      const zP: V3 = [zHome[0] + backDir.x * push, zHome[1] - push * 0.15, zHome[2] + backDir.z * push];
      const zRot = faceToward(zP, targetPoint);
      const rec = applyRecoilKick(t, T.shotsB1);
      setupZhangSpace(ctx, t, zP, zRot, P.pistolAim(0, 0, true, 0), true, true);
      aimPistolAt(ctx, targetPoint, -rec * 0.06);
      ctx.sets.space.update(t, ctx.lights, true);
      ctx.cast.mounts.zPistol.scopeOnGun.visible = true;
      applyPistolFire(ctx.cast.mounts.zPistol, t, T.shotsB1, 0.075);

      const headW = ctx.cast.zhang.parts.head.getWorldPosition(new THREE.Vector3());
      const gunW = ctx.cast.mounts.zPistol.root.getWorldPosition(new THREE.Vector3());
      const mid = gunW.clone().lerp(headW, 0.4);
      const camOffset = new THREE.Vector3(2.2, 0.35, 0.65).normalize();
      closeOnPoint(ctx, mid, camOffset, 1.5, 32, -0.03);
    },
  });

  // 13. Wide firefly volley: second burst 10 blinks on black
  shots.push({
    id: "sp_firefly_wide",
    start: T.spaceFireflyStart,
    end: T.spaceFireflyEnd,
    update: ({ context: ctx, time: t }) => {
      const zP: V3 = [zHome[0] - 0.6, zHome[1], zHome[2] + 0.4];
      const zRot = faceToward(zP, GROUP_CENTER);
      setupZhangSpace(ctx, t, zP, zRot, P.pistolAim(0, 0, true, 0), true, true);
      ctx.cast.mounts.zPistol.scopeOnGun.visible = true;
      ctx.sets.space.update(t, ctx.lights, true);
      ctx.cast.mounts.zPistol.scopeOnGun.visible = true;
      applyPistolFire(ctx.cast.mounts.zPistol, t, T.shotsB2, 0.095);

      // make firefly sprite prominent for extreme wide
      const sp = ctx.sets.space.firefly;
      if (sp.visible) {
        sp.scale.setScalar(9.5);
        sp.material.opacity = 1;
      }

      const zPos = new THREE.Vector3(zP[0], zP[1] + 1.2, zP[2]);
      const camPos = new THREE.Vector3(zP[0] + 36, zP[1] + 5, zP[2] + 28);
      setCamera(ctx.camera, v3arr(camPos), v3arr(zPos), { fov: 22, offsetX: -6, offsetY: -2, roll: 0.04 });
      ctx.lights.dirB.intensity = 1.4;
    },
  });

  // 14. 1-second reload 2 close insert (mag out, mag in, rack)
  shots.push({
    id: "sp_reload2_insert",
    start: T.spaceFireflyEnd,
    end: T.spaceReload2End,
    update: ({ context: ctx, time: t }) => {
      const r = T.reloads[1]!;
      setupZhangSpace(ctx, t, zHome, Math.PI - 0.25, makePose({
        armR: [-1.38, -0.15, 0.08],
        armL: [-1.3, 0.3, -0.12],
        neck: [0.26, 0, 0],
      }), true, true);
      const pistol = ctx.cast.mounts.zPistol;
      pistol.scopeOnGun.visible = true;
      pistol.mag.visible = t >= r.in;
      pistol.slide.position.z = t >= r.rack ? -Math.max(0, 2.0 * Math.exp(-(t - r.rack) * 28)) : 0;

      pistol.root.updateMatrixWorld(true);
      const gripW = new THREE.Vector3(1.5, 3.2, 3.7).applyMatrix4(pistol.root.matrixWorld);
      const m = ctx.cast.mounts;
      m.zMagL.visible = t >= r.out && t < r.in;
      if (t < r.in) {
        const u = THREE.MathUtils.clamp((t - r.out) / (r.in - r.out), 0, 1);
        const drop = Math.sin(Math.min(1, u * 1.3) * Math.PI) * 0.22;
        armToward(ctx.cast.zhang, "armL", gripW.clone().add(new THREE.Vector3(0, -drop - 0.06, 0)), 0.92);
      } else {
        armToward(ctx.cast.zhang, "armL", gripW.clone().add(new THREE.Vector3(0, 0.02, 0)), 0.8);
      }

      const qR = pistol.root.getWorldQuaternion(new THREE.Quaternion());
      const bDir = new THREE.Vector3(0, 0, 1).applyQuaternion(qR).normalize();
      const gUpR = new THREE.Vector3(0, 1, 0).applyQuaternion(qR).normalize();
      const sideR = new THREE.Vector3().crossVectors(gUpR, bDir).normalize();
      const camDirR = sideR.clone().multiplyScalar(0.85).addScaledVector(gUpR, 0.42).normalize();
      const focus = new THREE.Vector3(1.5, 6.5, 5.5).applyMatrix4(pistol.root.matrixWorld);
      closeOnPoint(ctx, focus, camDirR, 0.56, 26, 0.02, 3.0);
    },
  });

  // 15. Third burst in scope POV — crosshair deliberately drifts onto bystander on last 4 shots
  shots.push({
    id: "sp_burst3_scope_drift",
    start: T.spaceReload2End,
    end: T.spaceFlightStart,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI, P.idle(t), true);
      ctx.cast.zhang.root.visible = false;
      ctx.cast.mounts.zPistolMount.visible = false;

      const leader = ctx.cast.astronauts[11]!.fig.parts.head.getWorldPosition(new THREE.Vector3());
      const bystanderHead = ctx.cast.astronauts[14]!.fig.parts.head.getWorldPosition(new THREE.Vector3());
      const bystanderChest = ctx.cast.astronauts[14]!.fig.parts.torso.getWorldPosition(new THREE.Vector3());
      const bystanderAim = bystanderHead.clone().lerp(bystanderChest, 0.22);
      const uRaw = THREE.MathUtils.clamp((t - T.shotsB3[5]!) / 0.44, 0, 1);
      const uDrift = uRaw * uRaw * (3 - 2 * uRaw);
      const aimPoint = leader.clone().lerp(bystanderAim, uDrift);
      const origin = new THREE.Vector3(zHome[0], zHome[1] + 1.5, zHome[2]);
      bearingShot(ctx, aimPoint, origin, mix(2.5, 2.3, uDrift), 4.5, 1.9);
    },
  });

  // 16. Flight A — tracking glinting iron slivers dead-center with Earth below
  shots.push({
    id: "sp_flight_stream",
    start: T.spaceFlightStart,
    end: fCut2,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI, P.idle(t), true);
      ctx.cast.zhang.root.visible = false;

      const sum = new THREE.Vector3();
      for (let k = 0; k < 30; k++) sum.add(ctx.sets.space.bulletPosition(k, t, new THREE.Vector3()));
      const centroid = sum.multiplyScalar(1 / 30);
      const dirFly = GROUP_CENTER.clone().sub(ZHANG_ANCHOR).normalize();
      const side = new THREE.Vector3().crossVectors(dirFly, new THREE.Vector3(0, 1, 0)).normalize();
      const camPos = centroid.clone().addScaledVector(side, 9.5).add(new THREE.Vector3(0, 3.2, 0));
      const look = centroid.clone().addScaledVector(dirFly, 2.0);
      setCamera(ctx.camera, v3arr(camPos), v3arr(look), { fov: 26, roll: 0.06 });
    },
  });

  // 17. Flight B — innocent faces in transparent visors ("无辜？他们也是无辜的")
  shots.push({
    id: "sp_flight_faces",
    start: fCut2,
    end: fCut3,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI, P.idle(t), true);
      ctx.cast.zhang.root.visible = false;

      const h10 = ctx.cast.astronauts[10]!.fig.parts.head.getWorldPosition(new THREE.Vector3());
      const h11 = ctx.cast.astronauts[11]!.fig.parts.head.getWorldPosition(new THREE.Vector3());
      const h12 = ctx.cast.astronauts[12]!.fig.parts.head.getWorldPosition(new THREE.Vector3());
      const mid = h10.clone().add(h11).add(h12).multiplyScalar(1 / 3);
      const origin = new THREE.Vector3(ZHANG_ANCHOR.x, ZHANG_ANCHOR.y + 1.5, ZHANG_ANCHOR.z);
      const u = (t - fCut2) / (fCut3 - fCut2);
      bearingShot(ctx, mid.lerp(h11, u * 0.35), origin.clone().add(new THREE.Vector3(16, 3, 0)), mix(6.2, 5.2, u), 4.2, 1.85);
    },
  });

  // 18. Final held-breath stillness before silent hits (tight face)
  shots.push({
    id: "sp_flight_last_still",
    start: fCut3,
    end: T.spaceImpactStart,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI, P.idle(t), true);
      ctx.cast.zhang.root.visible = false;
      const h11 = ctx.cast.astronauts[11]!.fig.parts.head.getWorldPosition(new THREE.Vector3());
      const origin = new THREE.Vector3(ZHANG_ANCHOR.x, ZHANG_ANCHOR.y + 1.5, ZHANG_ANCHOR.z);
      bearingShot(ctx, h11, origin.clone().add(new THREE.Vector3(14, 3, 0)), mix(2.2, 2.0, (t - fCut3) / Math.max(0.1, T.spaceImpactStart - fCut3)), 4.2, 1.9);
    },
  });

  // 19. Impacts in total external silence — white gas jets, big pack plume, visor cracks & blood
  shots.push({
    id: "sp_impacts_silent",
    start: T.spaceImpactStart,
    end: T.spaceImpactEnd,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI, P.idle(t), true);
      ctx.cast.zhang.root.visible = false;
      const mid = GROUP_CENTER.clone().add(new THREE.Vector3(0, 1.0, 0));
      const origin = new THREE.Vector3(ZHANG_ANCHOR.x, ZHANG_ANCHOR.y + 1.5, ZHANG_ANCHOR.z);
      bearingShot(ctx, mid, origin, 11.4, 4.8, 1.8);
    },
  });

  // 20. Lip-read "陨石雨！" — camera exactly along target's visor normal, helmet lamp light
  shots.push({
    id: "sp_lipread_meteor_rain",
    start: T.spaceImpactEnd,
    end: T.spaceLipEnd,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI, P.idle(t), true);
      ctx.cast.zhang.root.visible = false;

      const targetFig = ctx.cast.astronauts[11]!.fig;
      targetFig.root.updateMatrixWorld(true);
      const hp = targetFig.parts.head.getWorldPosition(new THREE.Vector3());
      const headQ = targetFig.parts.head.getWorldQuaternion(new THREE.Quaternion());
      const frontDir = new THREE.Vector3(0, 0, 1).applyQuaternion(headQ).normalize();
      const fovL = 12;
      const uL = THREE.MathUtils.clamp((t - T.spaceImpactEnd) / (T.spaceLipEnd - T.spaceImpactEnd), 0, 1);
      const viewH = mix(0.62, 0.54, uL);
      const dist = viewH / (2 * Math.tan((fovL * Math.PI) / 360));
      const camPos = hp.clone().addScaledVector(frontDir, dist);
      setCamera(ctx.camera, v3arr(camPos), v3arr(hp), { fov: fovL, roll: 0, offsetY: -0.042 });
      pointDirLightAt(ctx.lights.dirB, camPos.clone().add(new THREE.Vector3(0.5, 0.85, 0.3)), hp);
      ctx.lights.dirB.color.setHex(0xeef3ff);
      ctx.lights.dirB.intensity = 0.95;
    },
  });

  // 21. Panic full-power retreat toward hatch, radio screams & alarm
  shots.push({
    id: "sp_panic_retreat",
    start: T.spaceLipEnd,
    end: T.spaceDragStart,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI, P.idle(t), true);
      ctx.cast.zhang.root.visible = false;

      camTrack(
        ctx.camera,
        [
          [T.spaceLipEnd, [GROUP_CENTER.x + 22, GROUP_CENTER.y + 8, GROUP_CENTER.z + 58], [GROUP_CENTER.x * 0.4, GROUP_CENTER.y + 2, 58], 11],
          [T.spaceDragStart, [GROUP_CENTER.x + 18, GROUP_CENTER.y + 7, GROUP_CENTER.z + 48], [HATCH_POS.x + 1, HATCH_POS.y, 38], 13],
        ],
        t,
        { sway: 0.05 },
      );
      ctx.lights.dirB.intensity = 1.2;
    },
  });

  // 22. Five wounded dragged into airlock; hatch closes & beacon red
  shots.push({
    id: "sp_drag_five_home",
    start: T.spaceDragStart,
    end: T.spaceDepartStart,
    update: ({ context: ctx, time: t }) => {
      setupZhangSpace(ctx, t, zHome, Math.PI, P.idle(t), true);
      ctx.cast.zhang.root.visible = false;

      camTrack(
        ctx.camera,
        [
          [T.spaceDragStart, [HATCH_POS.x + 12, HATCH_POS.y + 5, HATCH_POS.z + 56], [HATCH_POS.x, HATCH_POS.y + 0.5, HATCH_POS.z - 3], 17],
          [T.spaceDepartStart, [HATCH_POS.x + 10, HATCH_POS.y + 4, HATCH_POS.z + 48], [HATCH_POS.x, HATCH_POS.y, HATCH_POS.z - 1], 15],
        ],
        t,
        { sway: 0.02 },
      );
      ctx.lights.dirB.intensity = 1.25;
    },
  });

  // 23. Closing long take: cold calm departure toward Base 1 point, father, fade & end card
  shots.push({
    id: "sp_departure_peace",
    start: T.spaceDepartStart,
    end: FILM_DURATION,
    update: ({ context: ctx, time: t }) => {
      const baseZ = new THREE.Vector3(ZHANG_ANCHOR.x, ZHANG_ANCHOR.y, ZHANG_ANCHOR.z);
      const toBase = BASE1_POS.clone().sub(baseZ).normalize();
      const baseYaw = faceToward([baseZ.x, baseZ.y, baseZ.z], BASE1_POS);
      const burnAge = Math.max(0, t - T.thrustStart);
      const aThrust = 0.72;
      const distTravel = 0.5 * aThrust * burnAge * burnAge;
      const zPosVec = baseZ.clone().addScaledVector(toBase, distTravel);
      const turnToBase = Math.min(1, Math.max(0, (t - (T.thrustStart - 0.5)) / 1.6));
      const yaw = mix(Math.PI - 0.1, baseYaw, turnToBase * turnToBase * (3 - 2 * turnToBase));

      const calmPose = lerpPose(P.float(t * 0.5), makePose({
        neck: [0.06, Math.sin(t * 0.3) * 0.08, 0],
        armR: [-0.42, 0, 0.14],
        armL: [-0.22, 0, -0.16],
        legR: [-0.2, 0, 0.08],
        legL: [-0.16, 0, -0.08],
      }), 0.78);

      setupZhangSpace(ctx, t, v3arr(zPosVec), yaw, calmPose, true, true);
      const p = ctx.cast.mounts.zPistol;
      p.scopeOnGun.visible = true;
      applyPistolFire(p, t, [], 0);
      p.slide.position.z = -2.15;

      const jets = ctx.cast.mounts.zThrustJets;
      jets.visible = t >= T.thrustStart;
      if (jets.visible) {
        const grow = Math.min(1, burnAge / 1.1);
        const flick = 0.88 + 0.12 * Math.sin(t * 43);
        jets.scale.set(grow * flick, grow * flick, grow * (0.9 + Math.min(1.6, burnAge * 0.08)) * flick);
      }

      // medium close start -> majestic wide pull-back looking along Base 1 direction (clean starry vista)
      const u = (t - T.spaceDepartStart) / (FILM_DURATION - T.spaceDepartStart);
      const e = u * u * (3 - 2 * u);
      const camOffsetDir = new THREE.Vector3(-toBase.x * 0.75 - 0.35, 0.22, -toBase.z * 0.6 + 0.45).normalize();
      const camDist = mix(3.2, 38, e);
      const camPos = zPosVec.clone().addScaledVector(camOffsetDir, camDist).add(new THREE.Vector3(0, 0.6 + e * 2, 0));
      const aheadLook = zPosVec.clone().addScaledVector(toBase, mix(0.6, 42, e));
      setCamera(ctx.camera, v3arr(camPos), v3arr(aheadLook), { fov: mix(34, 38, e), roll: mix(0.02, -0.03, e) });
      ctx.lights.dirB.intensity = 1.3;
    },
  });

  return shots;
}

function closeOnPoint(
  ctx: FilmContext,
  point: THREE.Vector3,
  camOffsetDir: THREE.Vector3,
  widthM: number,
  fov: number,
  roll = 0,
  fillIntensity = 2.2,
): THREE.Vector3 {
  const dist = distForWidth(widthM, fov, ctx.camera.aspect);
  const camPos = point.clone().addScaledVector(camOffsetDir.clone().normalize(), dist);
  setCamera(ctx.camera, v3arr(camPos), v3arr(point), { fov, roll });
  if (fillIntensity > 0) {
    pointDirLightAt(ctx.lights.dirB, camPos.clone().add(new THREE.Vector3(0.3, 0.5, 0)), point);
    ctx.lights.dirB.color.setHex(0xf2f6ff);
    ctx.lights.dirB.intensity = fillIntensity;
  }
  return camPos;
}

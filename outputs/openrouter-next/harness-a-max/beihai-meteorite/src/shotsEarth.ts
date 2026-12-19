import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { applyPose, lerpPose, type Pose } from "@agentbench/voxel-kit";
import { P, makePose, setCamera, mix, levelHandMount, type V3 } from "./performance";
import { T } from "./timeline";
import { dressFigure, type Cast } from "./characters";
import { activateLocation, showOnlyFigures, type FilmContext } from "./context";
import { distForWidth } from "./sets/space";
import {
  resetProps,
  applyPistolFire,
  walkBetween,
  armToward,
  anchorWorld,
  camTrack,
  pourStreamUpdate,
  pointPistolAt,
} from "./shotHelpers";

const ZH_TEA: V3 = [0.45, 0, 2.72];
const CO_TEA: V3 = [0.25, 0, 1.05];
type RoomMoodC = "normal" | "smile" | "laugh" | "awkward" | "absorbed";

function yawTo(ax: number, az: number, bx: number, bz: number): number {
  return Math.atan2(bx - ax, bz - az);
}

function setupRoom(
  ctx: FilmContext,
  t: number,
  zPos: V3,
  zYawOff: number,
  cPos: V3,
  cYawOff: number,
  zPose: Pose = P.idle(t),
  cPose: Pose = P.idle(t),
  cMood: RoomMoodC = "smile",
  zSmile = false,
): void {
  const { cast } = ctx;
  activateLocation(ctx, "room", { bg: 0x120b07, fog: [0x120b07, 15, 34], exposure: 1.15, envIntensity: 0.25 });
  resetProps(ctx);
  showOnlyFigures(ctx, [cast.zhang, cast.collector]);

  const capOnHead = t < 22.6;
  dressFigure(cast.zhang, capOnHead ? cast.zTex.uniformCap : cast.zTex.uniformNoCap, zSmile ? cast.zTex.bodySmile : cast.zTex.bodyNormal);
  dressFigure(cast.collector, cast.cTex.cardigan, cast.cTex[cMood]);

  cast.zhang.root.position.set(zPos[0], zPos[1], zPos[2]);
  cast.zhang.root.rotation.set(0, yawTo(zPos[0], zPos[2], cPos[0], cPos[2]) + zYawOff, 0);
  cast.collector.root.position.set(cPos[0], cPos[1], cPos[2]);
  cast.collector.root.rotation.set(0, yawTo(cPos[0], cPos[2], zPos[0], zPos[2]) + cYawOff, 0);

  cast.mounts.zCapL.visible = !capOnHead && t < 58;
  applyPose(cast.zhang, zPose);
  applyPose(cast.collector, cPose);
  ctx.sets.room.update(t, ctx.lights);
}

function closeCamOn(
  cam: THREE.PerspectiveCamera,
  point: THREE.Vector3,
  fromDir: THREE.Vector3,
  widthMeters: number,
  fov: number,
  opts: { roll?: number; offsetX?: number; offsetY?: number; sway?: number; t?: number } = {},
): void {
  const dist = distForWidth(widthMeters, fov, cam.aspect);
  const d = fromDir.clone().normalize();
  const pos = point.clone().addScaledVector(d, dist);
  const sw = opts.sway ?? 0;
  const tt = opts.t ?? 0;
  if (sw > 0) pos.add(new THREE.Vector3(Math.sin(tt * 1.9) * sw, Math.cos(tt * 1.4) * sw, Math.sin(tt * 1.1) * sw * 0.5));
  setCamera(cam, [pos.x, pos.y, pos.z], [point.x, point.y, point.z], {
    fov,
    roll: opts.roll,
    offsetX: opts.offsetX,
    offsetY: opts.offsetY,
  });
}

export function buildEarthShots(): Array<Shot<FilmContext>> {
  const shots: Array<Shot<FilmContext>> = [];
  const rc = T.roomCuts;

  // ---------- PROLOGUE ----------
  shots.push({
    id: "s01_meteor_void",
    start: 0,
    end: T.prologueS1End,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "prologue", { bg: 0x010205, exposure: 1.1, envIntensity: 0.5 });
      resetProps(ctx);
      showOnlyFigures(ctx, []);
      ctx.prologueMeteor.visible = true;
      ctx.prologueMeteor.position.set(0, 0, 0);
      ctx.prologueMeteor.rotation.set(t * 0.13 + 0.3, t * 0.19, t * 0.07 + 0.4);

      const l = ctx.lights;
      l.reset();
      l.setShadowBox(4);
      l.hemi.color.setHex(0x8fa4c8);
      l.hemi.groundColor.setHex(0x151a24);
      l.hemi.intensity = 0.35;
      l.dirA.color.setHex(0xe8f0ff);
      l.dirA.intensity = 3.0;
      l.dirAAt([3.5, 3.2, 4.5], [0, 0, 0]);
      l.dirB.color.setHex(0x4b88e8);
      l.dirB.intensity = 0.85;
      l.dirB.position.set(-2, -4, 3);
      l.dirC.color.setHex(0xffb060);
      l.dirC.intensity = 1.4;
      l.dirC.position.set(5, -0.5, 1.5);
      l.spot.intensity = 0;
      l.ptA.intensity = 0;
      l.ptB.intensity = 0;
      l.ptC.intensity = 0;

      const a = 0.3 + t * 0.05;
      const dist = mix(3.1, 3.9, t / T.prologueS1End);
      setCamera(
        ctx.camera,
        [Math.sin(a) * dist, 0.6 + t * 0.08, Math.cos(a) * dist],
        [0, 0, 0],
        { fov: 25 },
      );
    },
  });

  shots.push({
    id: "s02_title_match",
    start: T.prologueS1End,
    end: T.prologueS2End,
    update: ({ context: ctx, time: t }) => {
      setupRoom(ctx, t, [-1.4, 0, -2.0], 0, [0.25, 0, 0.95], 0, P.idle(t), P.idle(t), "absorbed");
      showOnlyFigures(ctx, []);
      const rockWorld = ctx.sets.room.deskStone.position.clone().add(new THREE.Vector3(0, 0.055, 0));
      const u = (t - T.prologueS1End) / (T.prologueS2End - T.prologueS1End);
      const widthM = mix(0.36, 0.86, u);
      const fromDir = new THREE.Vector3(0.16, 0.86, 0.52).normalize();
      closeCamOn(ctx.camera, rockWorld, fromDir, widthM, 25, { offsetY: mix(0.075, 0.125, u), roll: mix(0.02, 0, u) });
      ctx.lights.ptA.color.setHex(0xffc782);
      ctx.lights.ptA.intensity = 1.5;
      ctx.lights.ptA.distance = 2.4;
      ctx.lights.ptA.decay = 1.6;
      ctx.lights.ptA.position.copy(rockWorld).add(new THREE.Vector3(0.18, 0.32, 0.24));
    },
  });

  // ---------- HUTONG ----------
  shots.push({
    id: "s03_hutong_arrival",
    start: T.prologueS2End,
    end: T.hutongEnd,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "hutong", { bg: 0x131c2d, fog: [0x131c2d, 16, 62], exposure: 1.15, envIntensity: 0.22 });
      resetProps(ctx);
      showOnlyFigures(ctx, [ctx.cast.zhang]);
      dressFigure(ctx.cast.zhang, ctx.cast.zTex.uniformCap, ctx.cast.zTex.bodyNormal);
      const z = ctx.cast.zhang;

      const wp = walkBetween(z, [0.5, 0, -5.8], [0.05, 0, -1.12], t, 9.8, 11.38, 0, 0.06, P.idle(t));
      let pose = wp;
      if (t > 11.2 && t < 13.9) {
        const raise = Math.min(1, (t - 11.2) / 0.35) * (t < 13.4 ? 1 : Math.max(0, (13.9 - t) / 0.5));
        pose = lerpPose(wp, makePose({ armR: [-1.7, 0, 0.05], neck: [0.08, 0, 0] }), raise * 0.9);
      }
      if (t >= 14.35) {
        const u = Math.min(1, (t - 14.35) / 0.8);
        z.root.position.z = mix(-1.12, -1.38, u);
        pose = lerpPose(pose, makePose({ neck: [-0.04, 0, 0] }), 0.4);
      }
      applyPose(z, pose);
      ctx.sets.hutong.update(t);

      // knocking hand physically reaches door knocker during two knocks
      if (t >= 11.4 && t < 13.5) {
        const kPulse = Math.exp(-Math.max(0, t - T.knocks[0]!) * 14) * (t >= T.knocks[0]! ? 1 : 0)
          + (t >= T.knocks[1]! ? Math.exp(-(t - T.knocks[1]!) * 14) : 0);
        const knocker = new THREE.Vector3(-0.22, 1.42 - kPulse * 0.04, -0.18 + kPulse * 0.05);
        armToward(z, "armR", knocker, 0.82);
      }

      camTrack(
        ctx.camera,
        [
          [9.8, [-2.3, 1.6, -7.5], [0.3, 1.35, -2.2], 40],
          [11.3, [-2.85, 1.62, -1.6], [0.1, 1.48, -0.4], 36],
          [13.4, [-2.7, 1.6, -1.2], [0.08, 1.48, -0.4], 35],
          [15.3, [-2.4, 1.58, -1.4], [0.05, 1.45, -0.2], 34],
        ],
        t,
        { sway: 0.01 },
      );
    },
  });

  // ---------- ROOM 17 SHOTS ----------
  // r01: museum entrance, warm monologue, tea poured
  shots.push({
    id: "r01_museum_warm",
    start: rc[0]!,
    end: rc[1]!,
    update: ({ context: ctx, time: t }) => {
      setupRoom(ctx, t, ZH_TEA, 0.35, CO_TEA, -0.2, P.holdCap(t), P.idle(t), "smile", true);
      const z = ctx.cast.zhang, c = ctx.cast.collector;
      let zp: Pose;
      if (t < 20.6) {
        zp = walkBetween(z, [-1.85, 0, -4.6], [-1.45, 0, -2.2], t, 15.3, 17.6, 0, 0.3, P.holdCap(t));
        if (t >= 17.6) {
          zp = lerpPose(P.holdCap(t), makePose({ neck: [0.02, Math.sin(t * 0.75) * 0.45, 0] }), 0.85);
          z.root.position.set(-1.45, 0, -2.2);
          z.root.rotation.set(0, 0.35, 0);
        }
      } else {
        zp = walkBetween(z, [-1.45, 0, -2.2], ZH_TEA, t, 20.8, 24.4, 0.3, yawTo(ZH_TEA[0], ZH_TEA[2], CO_TEA[0], CO_TEA[2]), P.holdCap(t));
      }
      applyPose(z, zp);

      if (t < 24.4) {
        c.root.position.set(0.4, 0, 0.95);
        c.root.rotation.set(0, 0.2, 0);
        applyPose(c, t < 23.5 ? lerpPose(P.idle(t), P.point(0.4, -1.0), 0.5) : P.tableLean(t));
        dressFigure(c, ctx.cast.cTex.cardigan, ctx.cast.cTex.smile);
      } else {
        c.root.position.set(CO_TEA[0], 0, CO_TEA[2]);
        c.root.rotation.set(0, 0, 0);
        applyPose(c, P.pourTea(1));
        dressFigure(c, ctx.cast.cTex.cardigan, ctx.cast.cTex.normal);
      }
      ctx.sets.room.update(t, ctx.lights);

      const m = ctx.cast.mounts;
      m.cTeapotMount.visible = t >= 24.85 && t <= T.teaPourEnd + 0.1;
      ctx.sets.room.teapotTable.visible = !m.cTeapotMount.visible;
      if (m.cTeapotMount.visible) {
        const cupTop = ctx.sets.room.cupA.position.clone().add(new THREE.Vector3(0, 0.3, 0.02));
        armToward(c, "armR", cupTop, 0.8);
        const tiltPhase = Math.min(1, Math.max(0, (t - T.teaPourStart) / 0.45)) * Math.min(1, Math.max(0, (T.teaPourEnd - t) / 0.4));
        m.cTeapotTilt.rotation.z = 0.62 * tiltPhase;
        c.root.updateMatrixWorld(true);
        const spoutPos = m.cTeapotSpout.getWorldPosition(new THREE.Vector3());
        const cupMouth = ctx.sets.room.cupA.position.clone().add(new THREE.Vector3(0, 0.048, 0));
        pourStreamUpdate(ctx, spoutPos, cupMouth, t, t >= T.teaPourStart && t <= T.teaPourEnd);
      }

      camTrack(
        ctx.camera,
        [
          [15.3, [3.4, 1.9, 5.6], [-1.1, 1.6, -3.2], 43],
          [19.5, [2.6, 1.85, 5.4], [-0.6, 1.5, -1.0], 40],
          [24.4, [-2.3, 1.6, 4.5], [0.25, 1.38, 1.6], 36],
          [28.0, [-2.05, 1.56, 4.2], [0.3, 1.3, 1.7], 35],
        ],
        t,
        { sway: 0.008 },
      );
    },
  });

  // r02: tea lateral two-shot A (您是军人吧)
  shots.push({
    id: "r02_tea_soldier_a",
    start: rc[1]!,
    end: rc[2]!,
    update: ({ context: ctx, time: t }) => {
      const v4 = T.v["v04"]!;
      const nod = Math.exp(-Math.pow((t - (v4.e + 0.2)) * 4, 2)) * 0.2;
      let zPose = P.cupHold(0.15, 0);
      zPose = { ...zPose, neck: [nod, 0.05, 0] };
      let cPose = P.tableLean(t);
      if (t > v4.s - 0.4 && t < v4.e + 1.5) cPose = lerpPose(P.tableLean(t), makePose({ neck: [0.1, 0, 0], hips: [0.08, 0, 0] }), 0.6);
      else if (t >= T.v["v05"]!.s && t < T.v["v05"]!.e) cPose = lerpPose(P.point(0.3, -0.9), P.tableLean(t), 0.5);
      const cn = cPose.neck ?? [0, 0, 0];
      cPose = { ...cPose, neck: [cn[0] - 0.14, cn[1], cn[2]] };
      setupRoom(ctx, t, ZH_TEA, 0.45, CO_TEA, -0.42, zPose, cPose, "smile", false);

      camTrack(
        ctx.camera,
        [
          [rc[1]!, [-3.35, 1.52, 2.55], [0.35, 1.42, 1.88], 33],
          [rc[2]!, [-3.05, 1.5, 2.42], [0.35, 1.43, 1.88], 32],
        ],
        t,
      );
    },
  });

  // r03: reverse lateral B (您也曾经是军人 / 测绘局 + 老军人身姿)
  shots.push({
    id: "r03_tea_soldier_b",
    start: rc[2]!,
    end: rc[3]!,
    update: ({ context: ctx, time: t }) => {
      const v7s = T.v["v07"]!.s;
      const zSmile = t > T.v["v06"]!.s - 0.4;
      let cPose = P.tableLean(t);
      let cMood: RoomMoodC = "normal";
      if (t > v7s - 0.9 && t < v7s + 0.5) {
        cPose = lerpPose(P.tableLean(t), P.oldSoldier(t), Math.min(1, (t - (v7s - 0.9)) / 0.9));
        cMood = "smile";
      } else if (t >= v7s + 0.5) {
        cPose = t < v7s + 3.4 ? P.oldSoldier(t) : lerpPose(P.oldSoldier(t), P.tableLean(t), Math.min(1, (t - (v7s + 3.4)) / 1.1));
        cMood = "smile";
      }
      setupRoom(ctx, t, ZH_TEA, -0.45, CO_TEA, 0.42, P.cupHold(0.2, 0), cPose, cMood, zSmile);

      camTrack(
        ctx.camera,
        [
          [rc[2]!, [3.45, 1.55, 3.25], [0.38, 1.44, 1.88], 31],
          [rc[3]!, [3.15, 1.52, 3.05], [0.38, 1.45, 1.88], 30],
        ],
        t,
      );
    },
  });

  // r04: antarctic memory & stone from cabinet
  shots.push({
    id: "r04_antarctic",
    start: rc[3]!,
    end: rc[4]!,
    update: ({ context: ctx, time: t }) => {
      const cTarget: V3 = [-3.45, 0, -0.75];
      const zTarget: V3 = [-1.95, 0, -0.2];
      setupRoom(ctx, t, ZH_TEA, 0, cTarget, 0.3, P.holdCap(t), P.point(0, -1.05), "smile", true);
      const z = ctx.cast.zhang, c = ctx.cast.collector;
      const zp = walkBetween(z, ZH_TEA, zTarget, t, 43.6, 46.2, yawTo(ZH_TEA[0], ZH_TEA[2], CO_TEA[0], CO_TEA[2]), yawTo(zTarget[0], zTarget[2], cTarget[0], cTarget[2]), P.holdCap(t));
      applyPose(z, zp);

      const cp = walkBetween(c, CO_TEA, cTarget, t, 43.4, 45.35, 0, -Math.PI / 2, P.point(-0.3, -1.1));
      let cRotAfter = yawTo(cTarget[0], cTarget[2], zTarget[0], zTarget[2]);
      applyPose(c, cp);
      if (t >= 45.35) {
        c.root.rotation.y = lerpAngleVal(-Math.PI / 2, cRotAfter, Math.min(1, (t - 45.35) / 0.6));
        applyPose(c, lerpPose(P.point(-0.2, -1.2), P.presentCase(t), Math.min(1, (t - 45.35) / 0.8)));
      }
      ctx.sets.room.update(t, ctx.lights);
      ctx.cast.mounts.cStoneR.visible = t >= 45.3;

      camTrack(
        ctx.camera,
        [
          [rc[3]!, [-0.4, 1.75, -3.1], [-2.9, 1.4, -0.6], 34],
          [45.4, [-0.65, 1.6, -2.6], [-2.85, 1.38, -0.55], 32],
          [rc[4]!, [-0.75, 1.56, -2.3], [-2.6, 1.42, -0.45], 32],
        ],
        t,
      );
    },
  });

  // r05: stone in weathered palm & boyish wonder
  shots.push({
    id: "r05_stone_wonder",
    start: rc[4]!,
    end: rc[5]!,
    update: ({ context: ctx, time: t }) => {
      const cPos: V3 = [-3.05, 0, -0.6];
      const zPos: V3 = [-1.85, 0, 0.05];
      setupRoom(ctx, t, zPos, 0.1, cPos, -0.15, P.holdCap(t), P.presentCase(t), "absorbed", true);
      ctx.cast.mounts.cStoneR.visible = true;
      const c = ctx.cast.collector;
      c.root.updateMatrixWorld(true);
      const stoneHand = ctx.cast.mounts.cStoneR.getWorldPosition(new THREE.Vector3());
      const headW = c.parts.head.getWorldPosition(new THREE.Vector3());
      const cRot = c.root.rotation.y;
      const fwd = new THREE.Vector3(Math.sin(cRot), 0, Math.cos(cRot));
      const right = new THREE.Vector3(fwd.z, 0, -fwd.x);

      const tSplit = rc[4]! + 3.6;
      if (t < tSplit) {
        const qH = ctx.cast.mounts.cStoneR.parent!.getWorldQuaternion(new THREE.Quaternion());
        const palmUp = new THREE.Vector3(0, 1, 0).applyQuaternion(qH).normalize();
        const fromDir = palmUp.clone().multiplyScalar(0.86).addScaledVector(fwd, 0.42).normalize();
        closeCamOn(ctx.camera, stoneHand, fromDir, mix(0.38, 0.32, (t - rc[4]!) / 3.6), 27, { sway: 0.003, t });
      } else {
        const mid = stoneHand.clone().lerp(headW, 0.52);
        closeCamOn(ctx.camera, mid, fwd.clone().multiplyScalar(0.9).addScaledVector(right, 0.38).add(new THREE.Vector3(0, 0.16, 0)), 1.18, 28, { sway: 0.003, t });
      }
      ctx.lights.ptA.color.setHex(0xffcf96);
      ctx.lights.ptA.intensity = 3.2;
      ctx.lights.ptA.distance = 3.2;
      ctx.lights.ptA.position.copy(stoneHand).add(new THREE.Vector3(0.35, 0.55, 0.5));
    },
  });

  // r06: earth is a big meteorite — cup raised, 3/4 face close
  shots.push({
    id: "r06_earth_meteor",
    start: rc[5]!,
    end: rc[6]!,
    update: ({ context: ctx, time: t }) => {
      const v10s = T.v["v10"]!.s;
      const v11e = T.v["v11"]!.e;
      const cupTake = v10s - 0.75;
      const shake = t > v10s && t < v10s + 2.2 ? Math.sin((t - v10s) * 7) * 0.14 : 0;
      const raiseCup = Math.min(1, Math.max(0, (t - (v11e - 3.4)) / 1.3)) * 0.6;
      const zp = P.cupHold(0.25 + raiseCup, 0);
      zp.neck = [0.05 - raiseCup * 0.06, shake, 0];
      setupRoom(ctx, t, ZH_TEA, 0.3, CO_TEA, -0.25, zp, P.tableLean(t), "smile", true);
      const holdingCup = t >= cupTake;
      ctx.cast.mounts.zCupR.visible = holdingCup;
      ctx.sets.room.cupA.visible = !holdingCup;
      if (holdingCup) levelHandMount(ctx.cast.mounts.zCupR, zp.armR![0], 0.05);

      const zHead = ctx.cast.zhang.parts.head.getWorldPosition(new THREE.Vector3());
      const zRot = ctx.cast.zhang.root.rotation.y;
      const fwd = new THREE.Vector3(Math.sin(zRot), 0, Math.cos(zRot));
      const fromDir = fwd.clone().add(new THREE.Vector3(-0.45, 0.12, 0)).normalize();
      const focus = zHead.clone().lerp(anchorWorld(ctx.cast.zhang, "handR"), 0.22);
      closeCamOn(ctx.camera, focus, fromDir, mix(1.45, 1.2, (t - rc[5]!) / (rc[6]! - rc[5]!)), 28, { sway: 0.004, t });
    },
  });

  // r07: collector laughs & leads to safe, dial spins
  shots.push({
    id: "r07_laugh_to_safe",
    start: rc[6]!,
    end: rc[7]!,
    update: ({ context: ctx, time: t }) => {
      const v12 = T.v["v12"]!;
      const safePos: V3 = [-3.5, 0, 2.4];
      setupRoom(ctx, t, ZH_TEA, 0.4, CO_TEA, -0.35, P.cupHold(0.1, 0), P.laugh(t), "laugh", true);
      const c = ctx.cast.collector, z = ctx.cast.zhang;
      let zp = P.cupHold(0.1, 0);
      let cp = lerpPose(P.laugh(t), P.point(0.3, -1.3), 0.55);

      if (t >= 75.9) {
        ctx.cast.mounts.zCupR.visible = false;
        ctx.sets.room.cupA.visible = true;
        const moveC = walkBetween(c, CO_TEA, safePos, t, 76.2, T.safeSpinStart + 0.2, 0.2, -2.35, P.point(-0.4, -1.2));
        cp = t < 76.2 ? cp : moveC;
        if (t >= T.safeSpinStart - 0.1) {
          cp = makePose({ hips: [0.08, 0, 0], neck: [0.18, 0, 0], armR: [-1.05, 0, 0.1], armL: [-0.2, 0, -0.1] });
          c.root.position.set(safePos[0], 0, safePos[2]);
          c.root.rotation.set(0, -Math.PI / 2 + 0.35, 0);
        }
        zp = walkBetween(z, ZH_TEA, [-2.45, 0, 2.85], t, 77.0, 79.4, yawTo(ZH_TEA[0], ZH_TEA[2], CO_TEA[0], CO_TEA[2]), yawTo(-2.45, 2.85, safePos[0], safePos[2]), P.idle(t));
      } else {
        ctx.cast.mounts.zCupR.visible = t < v12.s + 0.8;
        ctx.sets.room.cupA.visible = !ctx.cast.mounts.zCupR.visible;
        if (ctx.cast.mounts.zCupR.visible) levelHandMount(ctx.cast.mounts.zCupR, zp.armR![0], 0.05);
      }
      applyPose(z, zp);
      applyPose(c, cp);
      ctx.sets.room.update(t, ctx.lights);

      if (t >= T.safeSpinStart - 0.15) {
        const dialW = ctx.sets.room.safeDial.getWorldPosition(new THREE.Vector3());
        armToward(c, "armR", dialW, 0.88);
      }

      if (t < 76.2) {
        camTrack(ctx.camera, [[rc[6]!, [-2.9, 1.56, 3.6], [0.35, 1.44, 1.88], 32], [76.2, [-2.7, 1.56, 3.5], [0.25, 1.44, 1.86], 32]], t);
      } else {
        camTrack(
          ctx.camera,
          [
            [76.2, [-2.9, 1.56, 3.6], [-0.2, 1.42, 1.8], 33],
            [rc[7]!, [-2.2, 1.45, 0.85], [-3.85, 1.28, 1.62], 32],
          ],
          t,
        );
      }
    },
  });

  // r08: safe opens -> Mars stone on velvet case shown between them
  shots.push({
    id: "r08_safe_mars",
    start: rc[7]!,
    end: rc[8]!,
    update: ({ context: ctx, time: t }) => {
      const takeFromSafe = T.safeDoorOpen + 0.85;
      const placeOnStage = T.v["v14"]!.s - 1.25;
      const cPos: V3 = [-3.5, 0, 2.4];
      const zPos: V3 = [-2.35, 0, 0.55];
      setupRoom(ctx, t, zPos, -0.3, cPos, 0.2, P.idle(t), P.presentCase(t), "smile", true);
      const c = ctx.cast.collector, z = ctx.cast.zhang;
      if (t < takeFromSafe) {
        c.root.rotation.y = yawTo(cPos[0], cPos[2], -4.4, 1.55) + 0.15;
        applyPose(c, makePose({ hips: [0.1, 0, 0], neck: [0.2, 0, 0], armR: [-1.2, 0, 0.1] }));
      } else {
        // turns slightly toward Zhang & lifts velvet case
        applyPose(c, P.presentCase(t));
      }
      applyPose(z, t < takeFromSafe ? lerpPose(P.idle(t), P.microscope(t), 0.22) : lerpPose(P.idle(t), makePose({ hips: [0.12, 0, 0], neck: [0.22, 0, 0] }), 0.65));
      ctx.sets.room.update(t, ctx.lights);

      const m = ctx.cast.mounts;
      m.cMarsCase.visible = t >= takeFromSafe && t < placeOnStage;
      m.cMagnifier.visible = t >= placeOnStage - 0.4;
      c.root.updateMatrixWorld(true);
      ctx.sets.room.marsInSafe.updateMatrixWorld(true);
      const marsSafeW = ctx.sets.room.marsInSafe.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.024, 0));
      const caseW = m.cMarsCase.getWorldPosition(new THREE.Vector3());
      const cHead = c.parts.head.getWorldPosition(new THREE.Vector3());
      const l = ctx.lights;

      if (t < takeFromSafe) {
        // strict match with room.update marsInSafe.visible: stone never disappears while we are on it
        const u = THREE.MathUtils.clamp((t - rc[7]!) / (takeFromSafe - rc[7]!), 0, 1);
        closeCamOn(ctx.camera, marsSafeW, new THREE.Vector3(0.95, 0.27, -0.18), mix(0.42, 0.21, u), 26, { sway: 0.001, t });
        l.ptB.color.setHex(0xffd9a6);
        l.ptB.intensity = 1.75;
        l.ptB.distance = 2.4;
        l.ptB.decay = 1.7;
        l.ptB.position.copy(marsSafeW).add(new THREE.Vector3(0.34, 0.3, -0.06));
      } else if (t < takeFromSafe + 3.0) {
        // macro into open velvet box: red-brown Mars achondrite resting on crimson pad
        const u = THREE.MathUtils.clamp((t - takeFromSafe) / 3.0, 0, 1);
        const qCase = m.cMarsCase.getWorldQuaternion(new THREE.Quaternion());
        const boxUp = new THREE.Vector3(0, 1, 0).applyQuaternion(qCase).normalize();
        const boxFwd = new THREE.Vector3(0, 0, 1).applyQuaternion(qCase).normalize();
        const stoneInCaseW = caseW.clone().addScaledVector(boxUp, 1.5 * 0.34 * 0.05625);
        const fromDir = boxUp.clone().multiplyScalar(0.8).addScaledVector(boxFwd, 0.6).normalize();
        closeCamOn(ctx.camera, stoneInCaseW, fromDir, mix(0.15, 0.115, u), 25, { sway: 0.0008, t });
        l.ptB.color.setHex(0xffe0b8);
        l.ptB.intensity = 1.2;
        l.ptB.distance = 2.2;
        l.ptB.decay = 1.6;
        l.ptB.position.copy(stoneInCaseW).addScaledVector(fromDir, 0.45);
      } else if (t < placeOnStage) {
        // proud collector holding open case up between them, face and stone both clear
        const u = THREE.MathUtils.clamp((t - (takeFromSafe + 3.0)) / (placeOnStage - (takeFromSafe + 3.0)), 0, 1);
        const focus = caseW.clone().lerp(cHead, 0.42);
        // lateral three-quarter view perpendicular-ish to pair axis so face & box are both unobstructed
        const toZ = new THREE.Vector3(zPos[0] - cPos[0], 0, zPos[2] - cPos[2]).normalize();
        const perp = new THREE.Vector3(-toZ.z, 0, toZ.x); // points toward open room
        const fromDir = perp.clone().multiplyScalar(0.85).addScaledVector(toZ, 0.42).add(new THREE.Vector3(0, 0.3, 0)).normalize();
        closeCamOn(ctx.camera, focus, fromDir, mix(1.5, 1.32, u), 28, { sway: 0.002, t });
        l.dirC.color.setHex(0xffd2a0);
        l.dirC.intensity = 0.95;
        l.dirC.position.copy(focus).add(new THREE.Vector3(fromDir.x * 3, 2.2, fromDir.z * 3));
      } else {
        const stW = ctx.sets.room.marsOnStage.position.clone().add(new THREE.Vector3(0, 0.012, 0));
        closeCamOn(ctx.camera, stW, new THREE.Vector3(0.35, 0.78, 0.52), 0.2, 25);
      }
    },
  });

  // r09: Mars microbe craters macro on velvet pad
  shots.push({
    id: "r09_mars_craters",
    start: rc[8]!,
    end: rc[9]!,
    update: ({ context: ctx, time: t }) => {
      setupRoom(ctx, t, [1.62, 0, 2.45], 0.2, [0.5, 0, 1.0], -0.2, P.microscope(t), P.point(-0.3, -1.1), "smile");
      showOnlyFigures(ctx, []);
      const st = ctx.sets.room.marsOnStage.position.clone();
      st.y += 0.01;
      ctx.sets.room.marsOnStage.rotation.y = t * 0.18;
      const u = (t - rc[8]!) / (rc[9]! - rc[8]!);
      const fromDir = new THREE.Vector3(Math.sin(0.3 + u * 0.45) * 0.85, 0.72, Math.cos(0.3 + u * 0.45) * 0.85).normalize();
      closeCamOn(ctx.camera, st, fromDir, mix(0.25, 0.18, u), 24, { roll: 0.06, offsetY: -0.01 });
    },
  });

  // r10: Zhang at eyepiece, collector proud (1000x gold) — clean two-shot
  shots.push({
    id: "r10_mars_price",
    start: rc[9]!,
    end: rc[10]!,
    update: ({ context: ctx, time: t }) => {
      const straight = Math.min(1, Math.max(0, (t - (rc[10]! - 1.4)) / 1.2));
      const zp = lerpPose(P.microscope(t), P.idle(t), straight);
      setupRoom(ctx, t, [0.85, 0, 2.55], 0.45, [0.35, 0, 1.02], -0.4, zp, P.presentCase(t), "smile", false);
      // Zhang bends toward microscope position beside him
      ctx.sets.room.update(t, ctx.lights);

      camTrack(
        ctx.camera,
        [
          [rc[9]!, [-2.75, 1.54, 3.1], [0.6, 1.4, 1.7], 33],
          [rc[10]!, [-2.5, 1.52, 2.95], [0.55, 1.4, 1.65], 32],
        ],
        t,
      );
    },
  });

  // r11: collection origin & needs question — lateral clear two-shot
  shots.push({
    id: "r11_origin_specs",
    start: rc[10]!,
    end: rc[11]!,
    update: ({ context: ctx, time: t }) => {
      const v16s = T.v["v16"]!.s, v17 = T.v["v17"]!;
      const zPos: V3 = [0.85, 0, 2.65];
      let cPos: V3 = [2.15, 0, 1.95];
      let zPose = P.idle(t), cPose = P.idle(t);
      if (t > v16s - 0.3 && t < v17.s) zPose = P.point(-0.5 + Math.sin(t * 0.8) * 0.3, -1.05);
      if (t > v17.s - 0.3) cPose = lerpPose(P.idle(t), makePose({ armR: [-0.7, -0.2, 0.35], armL: [-0.7, 0.2, -0.35] }), 0.65);
      setupRoom(ctx, t, zPos, 0.4, cPos, -0.4, zPose, cPose, "smile", false);
      if (t > 103.2) {
        cPos = [3.35, 0, 2.2];
        const cp2 = walkBetween(ctx.cast.collector, [2.15, 0, 1.95], cPos, t, 103.2, 105.8, yawTo(2.15, 1.95, 3.35, 2.2), yawTo(3.35, 2.2, 0.85, 2.65), cPose);
        applyPose(ctx.cast.collector, cp2);
        ctx.sets.room.update(t, ctx.lights);
      }

      camTrack(
        ctx.camera,
        [
          [rc[10]!, [-2.6, 1.56, 3.85], [1.35, 1.42, 2.3], 33],
          [rc[11]!, [-2.2, 1.54, 4.05], [1.85, 1.42, 2.3], 33],
        ],
        t,
      );
    },
  });

  // r12: specs + iron meteorite reveal (要雕刻是吧)
  shots.push({
    id: "r12_iron_reveal",
    start: rc[11]!,
    end: rc[12]!,
    update: ({ context: ctx, time: t }) => {
      const v18 = T.v["v18"]!, v18b = T.v["v18b"]!;
      const zP: V3 = [2.08, 0, 1.62];
      const cP: V3 = [3.32, 0, 1.95];
      setupRoom(ctx, t, zP, 0, cP, 0, P.idle(t), P.idle(t), "smile");
      const z = ctx.cast.zhang, c = ctx.cast.collector;
      z.root.rotation.y = 0.72; // between direction to collector (1.31) and to south camera (0.16) -> 3/4 face to lens
      c.root.rotation.y = -1.05; // between direction to Zhang (-1.83) and to camera (-0.24) -> 3/4 face to lens
      if (t < v18b.s) {
        applyPose(z, makePose({ neck: [0.06, 0.08, 0], armR: [-0.25, 0, 0.08] }));
        applyPose(c, makePose({ hips: [0.04, 0, 0], neck: [0.05, 0, 0], armR: [-0.75, -0.15, 0.15] }));
      } else {
        applyPose(z, makePose({ neck: [0.16, 0.05, 0], armR: [-0.2, 0, 0.06], armL: [-0.15, 0, -0.06] }));
        applyPose(c, makePose({ neck: [0.16, -0.08, 0], armR: [-1.12, -0.18, 0.06], armL: [-0.28, 0, -0.1] }));
        ctx.cast.mounts.cStoneR.visible = true;
      }
      ctx.sets.room.update(t, ctx.lights);

      camTrack(
        ctx.camera,
        [
          [rc[11]!, [2.62, 1.54, 4.85], [2.7, 1.36, 1.75], 38],
          [v18b.s - 0.3, [2.66, 1.52, 4.7], [2.75, 1.36, 1.75], 37],
          [rc[12]!, [2.7, 1.5, 4.45], [2.78, 1.32, 1.8], 35],
        ],
        t,
      );
    },
  });

  // r13: walnut -> apple -> three stones centered on velvet
  shots.push({
    id: "r13_three_sizes",
    start: rc[12]!,
    end: rc[13]!,
    update: ({ context: ctx, time: t }) => {
      const vc = ctx.sets.room.velvetCenter;
      setupRoom(ctx, t, [vc.x + 0.95, 0, vc.z + 0.55], 0.3, [vc.x - 0.15, 0, vc.z - 0.82], -0.3, P.idle(t), P.point(-0.1, -1.0), "smile");
      const c = ctx.cast.collector;
      applyPose(c, t > T.v["v19"]!.s - 0.3 && t < T.v["v19"]!.e ? P.presentCase(t) : lerpPose(P.point(0, -0.95), P.idle(t), 0.4));
      ctx.sets.room.update(t, ctx.lights);

      const active = ctx.sets.room.threeStones[0]!.visible
        ? vc.clone().add(new THREE.Vector3(0, 0.05, 0))
        : ctx.sets.room.appleStone.visible
          ? ctx.sets.room.appleStone.position.clone()
          : ctx.sets.room.walnutStone.position.clone();
      const u = (t - rc[12]!) / (rc[13]! - rc[12]!);
      closeCamOn(ctx.camera, active, new THREE.Vector3(0.18, 0.78, 0.75), mix(0.42, 0.62, u), 26);
    },
  });

  // r14: Widmanstatten stripes macro glide on the 3 stones
  shots.push({
    id: "r14_stripes_macro",
    start: rc[13]!,
    end: rc[14]!,
    update: ({ context: ctx, time: t }) => {
      setupRoom(ctx, t, [1.35, 0, 2.65], 0.4, [0.4, 0, 1.02], -0.35, P.idle(t), P.point(-0.2, -1.0), "smile");
      const vc = ctx.sets.room.velvetCenter;
      const u = (t - rc[13]!) / (rc[14]! - rc[13]!);
      const tgt = vc.clone().add(new THREE.Vector3(mix(-0.05, 0.05, u), 0.06, -0.01));
      const fromDir = new THREE.Vector3(0.12, 0.9, 0.42).normalize();
      closeCamOn(ctx.camera, tgt, fromDir, mix(0.78, 0.66, u), 25, { roll: -0.03, offsetY: -0.02 });
      ctx.lights.ptB.color.setHex(0xdceaff);
      ctx.lights.ptB.intensity = 4.0;
      ctx.lights.ptB.distance = 3.5;
      ctx.lights.ptB.position.copy(vc).add(new THREE.Vector3(0.2, 0.65, 0.3));
    },
  });

  // r15: price 180k -> immediate phone pay (lateral both faces + phone screen)
  shots.push({
    id: "r15_price_pay",
    start: rc[14]!,
    end: rc[15]!,
    update: ({ context: ctx, time: t }) => {
      const v21s = T.v["v21"]!.s, v22 = T.v["v22"]!;
      let cp = P.idle(t);
      if (t > v21s - 0.4 && t < v22.s - 0.5) cp = makePose({ neck: [0.04, 0, 0], armR: [-0.85, 0.15, 0.3], armL: [-0.3, 0, -0.1] });
      else if (t >= v22.s) cp = lerpPose(P.idle(t), makePose({ neck: [0.12, -0.1, 0] }), 0.6);
      const phoneOut = t >= v22.s - 0.65;
      const zp = phoneOut ? makePose({ armR: [-1.16, 0.12, 0.06], armL: [-0.2, 0, -0.08], neck: [0.24, -0.06, 0] }) : P.tableLean(t);
      setupRoom(ctx, t, [1.05, 0, 2.62], 0.42, [0.5, 0, 1.02], -0.38, zp, cp, t >= v22.s ? "normal" : "smile", false);
      const m = ctx.cast.mounts;
      m.zPhoneR.visible = phoneOut;
      if (phoneOut) {
        levelHandMount(m.zPhoneR, zp.armR![0], 0.22);
      }
      ctx.sets.room.update(t, ctx.lights);

      if (t < 136.65) {
        camTrack(
          ctx.camera,
          [
            [rc[14]!, [-2.6, 1.58, 2.95], [0.78, 1.36, 1.82], 30],
            [136.65, [-2.45, 1.56, 2.86], [0.78, 1.36, 1.84], 29],
          ],
          t,
        );
      } else {
        // clean insert of phone screen: ¥180,000 / 支付成功 fills frame, hand hidden behind body
        ctx.cast.zhang.root.updateMatrixWorld(true);
        let phoneMesh: THREE.Mesh | null = null;
        m.zPhoneR.traverse((o) => { if ((o as THREE.Mesh).isMesh) phoneMesh = o as THREE.Mesh; });
        const pm = phoneMesh as unknown as THREE.Mesh;
        const sW = pm.getWorldPosition(new THREE.Vector3());
        const sQ = pm.getWorldQuaternion(new THREE.Quaternion());
        const nW = new THREE.Vector3(0, 1, 0).applyQuaternion(sQ).normalize();
        // Text top is phone local -Z (canvas y=0 at z=-half, u along +X); use up = -zLocal so text upright & unmirrored
        const textUp = new THREE.Vector3(0, 0, -1).applyQuaternion(sQ).normalize();
        const fromDir = nW.clone().addScaledVector(textUp, 0.08).normalize();
        const tgt = sW.clone().addScaledVector(nW, 0.004);
        closeCamOn(ctx.camera, tgt, fromDir, 0.33, 24, { offsetY: -0.013 });
        const viewDir = tgt.clone().sub(ctx.camera.position).normalize();
        const upOrtho = textUp.clone().addScaledVector(viewDir, -textUp.dot(viewDir)).normalize();
        setCamera(ctx.camera, [ctx.camera.position.x, ctx.camera.position.y, ctx.camera.position.z], [tgt.x, tgt.y, tgt.z], { fov: 24, up: [upOrtho.x, upOrtho.y, upOrtho.z], offsetY: -0.013 });
        ctx.lights.ptA.intensity = 0.25;
      }
    },
  });

  // r16: awkward freeze on chime ("我是准备您还价的")
  shots.push({
    id: "r16_awkward_freeze",
    start: rc[15]!,
    end: rc[16]!,
    update: ({ context: ctx, time: t }) => {
      const v23s = T.v["v23"]!.s;
      const mood: RoomMoodC = t < T.phoneChime + 0.7 ? "smile" : "awkward";
      let cp: Pose = P.idle(t);
      if (t < T.phoneChime + 0.6) cp = lerpPose(P.tableLean(t), P.idle(t), 0.5);
      else if (t < v23s) cp = lerpPose(P.idle(t), P.scratchHead(t), Math.min(1, (t - (T.phoneChime + 0.6)) / 0.7));
      else cp = P.awkwardRub(t);
      setupRoom(ctx, t, [0.95, 0, 2.62], 0.35, [0.5, 0, 1.04], -0.3, P.idle(t), cp, mood, false);
      ctx.sets.room.update(t, ctx.lights);

      const cHead = ctx.cast.collector.parts.head.getWorldPosition(new THREE.Vector3());
      const cRot = ctx.cast.collector.root.rotation.y;
      const fwd = new THREE.Vector3(Math.sin(cRot), 0, Math.cos(cRot));
      closeCamOn(ctx.camera, cHead, fwd.clone().add(new THREE.Vector3(0.3, 0.06, 0)), 1.05, 28, { sway: 0.004, t, offsetX: 0.08 });
    },
  });

  // r17: price cut-off refusal & double-meaning push into Zhang's eyes
  shots.push({
    id: "r17_no_bargain",
    start: rc[16]!,
    end: rc[17]!,
    update: ({ context: ctx, time: t }) => {
      const v25s = T.v["v25"]!.s;
      const cMood: RoomMoodC = t < v25s ? "awkward" : "normal";
      const cp = t < v25s ? lerpPose(P.awkwardRub(t), P.tableLean(t), 0.45) : P.tableLean(t);
      let zp = P.idle(t);
      if (t >= v25s - 0.25) {
        const lift = Math.min(1, (t - (v25s - 0.25)) / 0.5) * Math.min(1, Math.max(0.4, 1 - (t - (v25s + 3.6)) / 2.0));
        zp = lerpPose(P.idle(t), makePose({ armL: [-1.05, 0.32, -0.15], neck: [-0.02, 0.05, 0] }), lift * 0.8);
      }
      setupRoom(ctx, t, [0.88, 0, 2.6], 0.32, [0.42, 0, 1.04], -0.3, zp, cp, cMood, false);
      ctx.sets.room.update(t, ctx.lights);

      const zHead = ctx.cast.zhang.parts.head.getWorldPosition(new THREE.Vector3());
      const u = Math.min(1, Math.max(0, (t - (v25s - 1.2)) / (rc[17]! - (v25s - 1.2))));
      const e = u * u * (3 - 2 * u);
      const zRot = ctx.cast.zhang.root.rotation.y;
      const zFwd = new THREE.Vector3(Math.sin(zRot), 0, Math.cos(zRot));
      const fromDir = zFwd.clone().add(new THREE.Vector3(-0.38, 0.06, 0)).normalize();
      closeCamOn(ctx.camera, zHead, fromDir, mix(2.0, 0.82, e), mix(30, 25, e), { sway: 0.003, t, offsetY: -0.02 });
    },
  });

  // ---------- OFFICE & SPACE BRIDGE ----------
  shots.push({
    id: "o01_chang_map",
    start: T.officeStart,
    end: T.officeChangEnd,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "office", { bg: 0x141b17, fog: [0x141b17, 12, 28], exposure: 1.18, envIntensity: 0.22 });
      resetProps(ctx);
      showOnlyFigures(ctx, [ctx.cast.zhang, ctx.cast.chang]);
      dressFigure(ctx.cast.zhang, ctx.cast.zTex.uniformCap, ctx.cast.zTex.bodyNormal);
      dressFigure(ctx.cast.chang, ctx.cast.changTex.clothes, ctx.cast.changTex.body);

      const z = ctx.cast.zhang, ch = ctx.cast.chang;
      z.root.position.set(-0.35, 0, 0.45);
      z.root.rotation.set(0, yawTo(-0.35, 0.45, -1.75, -1.85) + 0.68, 0);
      applyPose(z, P.paradeRest());

      const v26 = T.v["v26"]!;
      const pointMap = t > v26.s + 0.4 && t < v26.e - 1.8;
      const chPos: V3 = [-1.75, 0, -1.85];
      ch.root.position.set(chPos[0], chPos[1], chPos[2]);
      ch.root.rotation.set(0, yawTo(chPos[0], chPos[2], -0.35, 0.45) - 0.18, 0);
      applyPose(ch, pointMap ? lerpPose(P.point(0.5, -1.35), P.paradeRest(), 0.25) : P.paradeRest());
      ctx.sets.office.update(t, ctx.lights);
      ctx.cast.mounts.changPointer.visible = pointMap;
      if (pointMap) armToward(ch, "armR", new THREE.Vector3(-0.8, 2.2, -2.9), 0.65);

      camTrack(
        ctx.camera,
        [
          [T.officeStart, [-3.85, 1.68, 2.85], [-1.05, 1.42, -0.8], 37],
          [T.officeChangEnd, [-3.6, 1.66, 2.65], [-1.02, 1.42, -0.78], 36],
        ],
        t,
      );
    },
  });

  shots.push({
    id: "o02_zhang_request",
    start: T.officeChangEnd,
    end: T.elevatorStart,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "office", { bg: 0x141b17, fog: [0x141b17, 12, 28], exposure: 1.18, envIntensity: 0.22 });
      resetProps(ctx);
      showOnlyFigures(ctx, [ctx.cast.zhang, ctx.cast.chang]);
      dressFigure(ctx.cast.zhang, ctx.cast.zTex.uniformCap, ctx.cast.zTex.bodyNormal);
      dressFigure(ctx.cast.chang, ctx.cast.changTex.clothes, ctx.cast.changTex.body);
      const z = ctx.cast.zhang, ch = ctx.cast.chang;
      z.root.position.set(-0.35, 0, 0.45);
      z.root.rotation.set(0, yawTo(-0.35, 0.45, -1.75, -1.85) + 0.62, 0);
      applyPose(z, P.attention());
      ch.root.position.set(-1.75, 0, -1.85);
      ch.root.rotation.set(0, yawTo(-1.75, -1.85, -0.35, 0.45), 0);
      applyPose(ch, P.idle(t));
      ctx.sets.office.update(t, ctx.lights);
      ctx.lights.hemi.intensity = 0.68;

      const zHead = z.parts.head.getWorldPosition(new THREE.Vector3());
      const zFwd = new THREE.Vector3(Math.sin(z.root.rotation.y), 0, Math.cos(z.root.rotation.y));
      closeCamOn(ctx.camera, zHead, zFwd.clone().add(new THREE.Vector3(-0.3, 0.08, 0)).normalize(), mix(1.5, 1.3, (t - T.officeChangEnd) / (T.elevatorStart - T.officeChangEnd)), 27, { offsetY: -0.05 });
    },
  });

  shots.push({
    id: "o03_elevator_bridge",
    start: T.elevatorStart,
    end: T.shipyardStart,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "space", { bg: 0x010409, exposure: 1.1, envIntensity: 0.45 });
      resetProps(ctx);
      ctx.sets.space.update(t, ctx.lights, false);
      showOnlyFigures(ctx, []);
      // Blue Earth horizon below-left and space elevator ribbon rising into orbit
      camTrack(
        ctx.camera,
        [
          [T.elevatorStart, [-245, -640, 160], [-165, -790, -570], 50],
          [T.shipyardStart, [-222, -608, 170], [-148, -720, -535], 48],
        ],
        t,
        { roll: -0.12 },
      );
    },
  });

  shots.push({
    id: "o04_shipyard_bones",
    start: T.shipyardStart,
    end: T.workshopStart,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "space", { bg: 0x010307, exposure: 1.08, envIntensity: 0.42 });
      resetProps(ctx);
      ctx.sets.space.update(t, ctx.lights, false);
      showOnlyFigures(ctx, []);
      camTrack(
        ctx.camera,
        [
          [T.shipyardStart, [-610, 230, -160], [-370, 145, -545], 38],
          [T.workshopStart, [-585, 220, -135], [-372, 145, -548], 36],
        ],
        t,
        { roll: -0.1, sway: 0.2 },
      );
    },
  });

  // ---------- WORKSHOP 4 SHOTS ----------
  shots.push({
    id: "w01_cnc_night",
    start: T.workshopStart,
    end: T.workshopWideEnd,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "workshop", { bg: 0x080d14, fog: [0x080d14, 10, 34], exposure: 1.08, envIntensity: 0.25 });
      resetProps(ctx);
      showOnlyFigures(ctx, [ctx.cast.zhang]);
      dressFigure(ctx.cast.zhang, ctx.cast.zTex.work, ctx.cast.zTex.bodyNormal);
      const z = ctx.cast.zhang;
      const zWorkPos: V3 = [1.62, 0, 1.58];
      const pose = walkBetween(z, [3.6, 0, 3.2], zWorkPos, t, T.workshopStart, T.workshopStart + 2.1, -0.7, -Math.PI / 2 - 0.2, P.idle(t));
      applyPose(z, t >= T.workshopStart + 2.0 ? P.operateLow(t) : pose);
      ctx.sets.workshop.update(t, ctx.lights);

      camTrack(
        ctx.camera,
        [
          [T.workshopStart, [7.5, 3.1, 9.5], [0.2, 1.35, 0.4], 38],
          [T.workshopWideEnd, [4.6, 2.35, 6.4], [0.4, 1.35, 0.5], 35],
        ],
        t,
      );
    },
  });

  shots.push({
    id: "w02_cutting_sparks",
    start: T.workshopWideEnd,
    end: T.workshopTrayStart,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "workshop", { bg: 0x080d14, fog: [0x080d14, 10, 34], exposure: 1.04, envIntensity: 0.28 });
      resetProps(ctx);
      showOnlyFigures(ctx, []);
      ctx.sets.workshop.update(t, ctx.lights);

      camTrack(
        ctx.camera,
        [
          [T.workshopWideEnd, [0.95, 1.6, 1.22], [-0.3, 1.36, -0.02], 26],
          [T.workshopTrayStart, [0.62, 1.52, 1.05], [-0.26, 1.37, -0.04], 23],
        ],
        t,
        { sway: 0.005, roll: -0.04 },
      );
    },
  });

  shots.push({
    id: "w03_tray_36",
    start: T.workshopTrayStart,
    end: T.workshopCleanStart,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "workshop", { bg: 0x080d14, exposure: 1.08, envIntensity: 0.28 });
      resetProps(ctx);
      showOnlyFigures(ctx, []);
      ctx.sets.workshop.update(t, ctx.lights);

      const tc = ctx.sets.workshop.trayCenter;
      const u = (t - T.workshopTrayStart) / (T.workshopCleanStart - T.workshopTrayStart);
      closeCamOn(ctx.camera, tc.clone(), new THREE.Vector3(0.04, 0.92, 0.38).normalize(), mix(0.64, 0.54, u), 28, { offsetY: -0.025 });
    },
  });

  shots.push({
    id: "w04_sworf_and_tool",
    start: T.workshopCleanStart,
    end: T.workshopCleanEnd,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "workshop", { bg: 0x080d14, fog: [0x080d14, 10, 32], exposure: 1.1, envIntensity: 0.25 });
      resetProps(ctx);
      showOnlyFigures(ctx, [ctx.cast.zhang]);
      dressFigure(ctx.cast.zhang, ctx.cast.zTex.work, ctx.cast.zTex.bodyNormal);
      const z = ctx.cast.zhang;
      const wsT0 = T.workshopCleanStart;
      const cutToMachine = wsT0 + 3.05;
      const toolDetach = wsT0 + 4.35;
      const ws = ctx.sets.workshop;

      if (t < cutToMachine) {
        // Part A: beside inspection table sweeping swarf into tin, tray of 36 beside him
        const tableStand: V3 = [-2.12, 0, 2.65];
        z.root.position.set(tableStand[0], 0, tableStand[2]);
        z.root.rotation.set(0, yawTo(tableStand[0], tableStand[2], -0.5, 2.65), 0);
        applyPose(z, P.sweepSwarf(t));
        ctx.sets.workshop.update(t, ctx.lights);
        ws.handBrush.visible = true;
        ws.handCutter.visible = false;
        armToward(z, "armR", new THREE.Vector3(-0.48 + Math.sin(t * 5.6) * 0.12, 0.96, 2.66), 0.78);

        camTrack(
          ctx.camera,
          [
            [wsT0, [0.85, 1.62, 4.35], [-0.95, 1.0, 2.65], 31],
            [cutToMachine, [0.6, 1.56, 4.1], [-0.9, 1.0, 2.65], 30],
          ],
          t,
          { sway: 0.004 },
        );
      } else {
        // Part B: tool pulled to front lip of CNC bay; Zhang stands outside on hall floor reaching in from behind it
        z.root.position.set(0.22, 0, 1.64);
        z.root.rotation.set(0, Math.PI, 0); // faces -Z toward machine; tool & hand are closer to camera than his body
        applyPose(z, makePose({ hips: [0, 0, 0], neck: [0.22, 0, 0], armR: [-1.2, 0, 0.06], armL: [-0.35, 0.1, -0.12] }));
        ctx.sets.workshop.update(t, ctx.lights);
        ws.handBrush.visible = false;
        ws.spindleTool.updateMatrixWorld(true);

        const cutterOnMachineW = new THREE.Vector3(0, 0, 0).applyMatrix4(ws.spindleTool.matrixWorld); // local origin of gold tip block
        const shankTarget = cutterOnMachineW.clone().add(new THREE.Vector3(0.34, -0.01, -0.03)); // exact right bar end for 0.53m reach
        ws.handCutter.visible = t >= toolDetach;
        if (t < toolDetach) {
          armToward(z, "armR", shankTarget, 0.94);
        } else {
          const uInsp = THREE.MathUtils.clamp((t - toolDetach) / 1.2, 0, 1);
          const eInsp = uInsp * uInsp * (3 - 2 * uInsp);
          const holdTarget = shankTarget.clone().lerp(new THREE.Vector3(0.14, 1.38, 1.3), eInsp);
          armToward(z, "armR", holdTarget, 0.92);
        }
        z.root.updateMatrixWorld(true);

        // Fixed camera inside empty bay on left looking outward: gold cutter tip closest to lens, hand & face behind it
        const goldTipInHandW = ws.handCutter.localToWorld(new THREE.Vector3(0, 0, 9.8));
        const focusW = t < toolDetach
          ? cutterOnMachineW.clone().add(new THREE.Vector3(0.12, 0, 0))
          : goldTipInHandW.lerp(new THREE.Vector3(0.05, 1.36, 1.15), 0.18);
        const uSeg = THREE.MathUtils.clamp((t - cutToMachine) / (T.workshopCleanEnd - cutToMachine), 0, 1);
        const camPosB = new THREE.Vector3(-0.46, 1.53, 0.98);
        setCamera(ctx.camera, [camPosB.x, camPosB.y, camPosB.z], [focusW.x, focusW.y, focusW.z], { fov: mix(28, 25, uSeg), roll: -0.03 });
        // soft warm inspection lamp aimed into bay & onto hand/cutter so gold tip & steel glint
        ctx.lights.ptA.color.setHex(0xeaf4ff);
        ctx.lights.ptA.intensity = 5.0;
        ctx.lights.ptA.distance = 4.0;
        ctx.lights.ptA.position.set(-0.25, 1.95, 1.35);
        // switch clunk dims CNC work lamp at T.workshopCleanEnd - 0.9
        const dimU = THREE.MathUtils.clamp((t - (T.workshopCleanEnd - 0.95)) / 0.5, 0, 1);
        ctx.lights.spot.intensity *= 1 - dimU * 0.85;
        ctx.lights.ptC.intensity *= 1 - dimU * 0.75;
        ctx.lights.hemi.intensity *= 1 - dimU * 0.6;
      };
    },
  });

  // ---------- BASEMENT 8 SHOTS ----------
  // Convention for tabletop work: Zhang stands on FAR side (z = -0.65, facing +Z) and camera on NEAR side above table (z ~ 1.35) -> zero torso blocking!
  const tGlueMid = T.glueRows[2]!;

  shots.push({
    id: "b01_pull_heads",
    start: T.basementStart,
    end: T.basementPullEnd,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "basement", { bg: 0x070707, fog: [0x070707, 7, 18], exposure: 1.08, envIntensity: 0.12 });
      resetProps(ctx);
      showOnlyFigures(ctx, [ctx.cast.zhang]);
      dressFigure(ctx.cast.zhang, ctx.cast.zTex.work, ctx.cast.zTex.bodyNormal);
      const z = ctx.cast.zhang;
      z.root.position.set(-0.32, 0, -0.42);
      z.root.rotation.set(0, 0, 0); // faces +Z toward table & camera
      ctx.cast.mounts.zPliersL.visible = true;
      applyPose(z, makePose({
        hips: [0.28, 0, 0],
        neck: [0.4, Math.sin(t * 0.9) * 0.06, 0],
        armR: [-1.1, 0.15, 0.08],
        armL: [-1.05, -0.18, -0.1],
      }));
      ctx.sets.basement.update(t, ctx.lights);
      // Track exact bullet head being pulled (matches basement.update pullStarts schedule)
      const bs0 = ctx.sets.basement;
      const tPull0 = T.basementStart + 0.8;
      const pullSpan = T.basementPullEnd - T.basementStart - 1.35;
      const fIdx = THREE.MathUtils.clamp((t - tPull0) / pullSpan, 0, 0.999) * 36;
      const bi = Math.floor(fIdx);
      const localP = fIdx - bi;
      const bCol = bi % 6, bRow = Math.floor(bi / 6);
      const bx = bs0.padCenter.x - 0.13 + bCol * 0.052;
      const bz = bs0.padCenter.z - 0.13 + bRow * 0.052;
      const padTopY = bs0.padCenter.y + 0.014;
      const liftAmt = localP > 0.35 ? Math.sin(((localP - 0.35) / 0.65) * Math.PI) * 0.045 : 0;
      const headTarget = new THREE.Vector3(bx, padTopY + 0.022 + liftAmt, bz);
      // pliers jaws extend forward from left hand along its +Z -> aim past bullet slightly so jaws straddle head
      armToward(z, "armL", headTarget.clone().add(new THREE.Vector3(0, 0.01, 0.02)), 0.94);
      armToward(z, "armR", new THREE.Vector3(bx + 0.06, padTopY + 0.012, bz + 0.02), 0.75);

      camTrack(
        ctx.camera,
        [
          [T.basementStart, [0.18, 1.62, 1.38], [-0.34, 0.92, 0.18], 27],
          [T.basementPullEnd, [0.08, 1.55, 1.3], [-0.34, 0.92, 0.18], 26],
        ],
        t,
        { roll: -0.04, sway: 0.004 },
      );
    },
  });

  shots.push({
    id: "b02_glue_a",
    start: T.basementPullEnd,
    end: tGlueMid,
    update: ({ context: ctx, time: t }) => {
      basementGlueShot(ctx, t);
      camTrack(
        ctx.camera,
        [
          [T.basementPullEnd, [0.25, 1.62, 1.38], [-0.32, 0.91, 0.2], 28],
          [tGlueMid, [0.12, 1.56, 1.3], [-0.32, 0.91, 0.2], 27],
        ],
        t,
      );
    },
  });

  shots.push({
    id: "b03_glue_b",
    start: tGlueMid,
    end: T.basementGlueEnd,
    update: ({ context: ctx, time: t }) => {
      basementGlueShot(ctx, t);
      camTrack(
        ctx.camera,
        [
          [tGlueMid, [-0.72, 1.5, 1.32], [-0.3, 0.92, 0.2], 26],
          [T.basementGlueEnd, [-0.5, 1.48, 1.26], [-0.26, 0.92, 0.2], 26],
        ],
        t,
      );
    },
  });

  shots.push({
    id: "b04_load_mag",
    start: T.basementLoadStart,
    end: T.basementAimStart,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "basement", { bg: 0x070707, exposure: 1.1, envIntensity: 0.12 });
      resetProps(ctx);
      showOnlyFigures(ctx, [ctx.cast.zhang]);
      dressFigure(ctx.cast.zhang, ctx.cast.zTex.work, ctx.cast.zTex.bodyNormal);
      const z = ctx.cast.zhang, m = ctx.cast.mounts;
      z.root.position.set(0.05, 0, -0.62);
      z.root.rotation.set(0, 0.05, 0);
      m.zPistolMount.visible = true;
      m.zPistol.mag.visible = t >= T.bsMagIn;

      let loaded = 0;
      for (const ct of T.bsMagClicks) if (t >= ct) loaded++;
      m.zMagL.visible = t < T.bsMagIn;
      ensureMagTips(m.zMagL, loaded);

      playPoseZ(z, makePose({
        neck: [0.32, 0, 0],
        armR: [-1.28, 0.18, 0.08],
        armL: [-1.18, -0.3, -0.12],
      }));
      ctx.sets.basement.update(t, ctx.lights);

      z.root.updateMatrixWorld(true);
      const gunBodyW = new THREE.Vector3(1.5, 6.5, 6.5).applyMatrix4(m.zPistol.root.matrixWorld);
      const gripW = new THREE.Vector3(1.5, 3.2, 4.0).applyMatrix4(m.zPistol.root.matrixWorld);
      const inWindow = t >= T.bsMagIn - 0.45 && t < T.bsMagIn + 0.25;
      const rackWindow = t >= T.bsSlideRack - 0.18 && t < T.bsSlideRack + 0.4;
      if (inWindow || rackWindow) armToward(z, "armL", inWindow ? gripW : gunBodyW.clone().add(new THREE.Vector3(0, 0.05, 0)), 0.85);
      if (t >= T.bsSlideRack) m.zPistol.slide.position.z = -Math.max(0, 2.0 * Math.exp(-(t - T.bsSlideRack) * 18));

      const qG = m.zPistol.root.getWorldQuaternion(new THREE.Quaternion());
      const gUp = new THREE.Vector3(0, 1, 0).applyQuaternion(qG).normalize();
      const gDir = new THREE.Vector3(0, 0, 1).applyQuaternion(qG).normalize();
      let gSide = new THREE.Vector3().crossVectors(gUp, gDir).normalize();
      if (gSide.z < 0) gSide = gSide.negate(); // camera on +Z room side of pistol looking back at Zhang hand/gun
      const camDirB = gSide.multiplyScalar(0.78).addScaledVector(gUp, 0.55).add(new THREE.Vector3(0, 0, 0.25)).normalize();
      closeCamOn(ctx.camera, gunBodyW, camDirB, 0.56, 28, { roll: -0.04, sway: 0.003, t });
    },
  });

  shots.push({
    id: "b05_aim_bundle",
    start: T.basementAimStart,
    end: T.basementShotsStart,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "basement", { bg: 0x070707, fog: [0x070707, 7, 18], exposure: 1.08, envIntensity: 0.12 });
      resetProps(ctx);
      showOnlyFigures(ctx, [ctx.cast.zhang]);
      dressFigure(ctx.cast.zhang, ctx.cast.zTex.work, ctx.cast.zTex.bodyNormal);
      const z = ctx.cast.zhang, m = ctx.cast.mounts;
      m.zPistolMount.visible = true;
      m.zPistol.mag.visible = true;
      const bundlePosB5 = ctx.sets.basement.bundleGroup.position;
      const bundleAimB5 = bundlePosB5.clone().add(new THREE.Vector3(0, 0.28, 0));
      z.root.position.set(-0.35, 0, 0.75);
      const zRot = yawTo(z.root.position.x, z.root.position.z, bundlePosB5.x, bundlePosB5.z);
      z.root.rotation.set(0, zRot, 0);
      applyPose(z, P.pistolAim(0, 0, true, 0));
      ctx.sets.basement.update(t, ctx.lights);
      pointPistolAt(z, m.zPistol, bundleAimB5);

      const bundleC5 = bundlePosB5.clone().add(new THREE.Vector3(0, 0.3, 0));
      const chestRef5 = z.parts.torso.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.32, 0));
      const focus = chestRef5.clone().lerp(bundleC5, 0.5);
      const fH = new THREE.Vector3(bundlePosB5.x - z.root.position.x, 0, bundlePosB5.z - z.root.position.z).normalize();
      const sideDir = new THREE.Vector3(fH.z, 0, -fH.x).normalize();
      const camPos = focus.clone().addScaledVector(sideDir, 3.8).add(new THREE.Vector3(0, 0.4, 0));
      setCamera(ctx.camera, [camPos.x, camPos.y, camPos.z], [focus.x, focus.y + 0.05, focus.z], { fov: 36, roll: 0.015 });
      ctx.lights.ptC.color.setHex(0x7fa8e8);
      ctx.lights.ptC.intensity = 5.0;
      ctx.lights.ptC.position.set(1.8, 1.8, -2.4);
      ctx.lights.ptA.intensity = 2.4;
    },
  });

  shots.push({
    id: "b06_four_shots",
    start: T.basementShotsStart,
    end: T.basementHolesStart,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "basement", { bg: 0x070707, exposure: 1.06, envIntensity: 0.12 });
      resetProps(ctx);
      showOnlyFigures(ctx, [ctx.cast.zhang]);
      dressFigure(ctx.cast.zhang, ctx.cast.zTex.work, ctx.cast.zTex.bodyNormal);
      const z = ctx.cast.zhang, m = ctx.cast.mounts;
      m.zPistolMount.visible = true;
      m.zPistol.mag.visible = true;

      const bundlePos = ctx.sets.basement.bundleGroup.position;
      const bundleAim = bundlePos.clone().add(new THREE.Vector3(0, 0.3, 0));
      z.root.position.set(0.25, 0, 1.15);
      const zRot = yawTo(z.root.position.x, z.root.position.z, bundlePos.x, bundlePos.z);
      z.root.rotation.set(0, zRot, 0);
      const kick = sumRecoil(t, T.bsShots);
      applyPose(z, P.pistolAim(-kick * 0.03, 0, true, -kick * 0.05));
      ctx.sets.basement.update(t, ctx.lights);
      pointPistolAt(z, m.zPistol, bundleAim);
      applyPistolFire(m.zPistol, t, T.bsShots, 0.11);

      z.root.updateMatrixWorld(true);
      const muzzleW = m.zPistol.muzzle.getWorldPosition(new THREE.Vector3());
      ctx.lights.ptB.position.copy(muzzleW);

      const bundleC = bundlePos.clone().add(new THREE.Vector3(0, 0.3, 0));
      const chestRef = z.parts.torso.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.32, 0));
      const focus = chestRef.clone().lerp(bundleC, 0.5);
      const fH = new THREE.Vector3(bundlePos.x - z.root.position.x, 0, bundlePos.z - z.root.position.z).normalize();
      const sideDir = new THREE.Vector3(fH.z, 0, -fH.x).normalize(); // -X side of firing line, matches b05 axis
      const fovB6 = 44;
      const camPos = focus.clone().addScaledVector(sideDir, 3.35).add(new THREE.Vector3(kick * 0.03, 0.44 + kick * 0.03, 0));
      setCamera(ctx.camera, [camPos.x, camPos.y, camPos.z], [focus.x, focus.y + 0.03, focus.z], { fov: fovB6, roll: -0.015 });
      ctx.lights.ptC.color.setHex(0x7fa8e8);
      ctx.lights.ptC.intensity = 5.0;
      ctx.lights.ptC.position.set(1.8, 1.8, -2.4);
      ctx.lights.ptA.intensity = 2.4;
    },
  });

  shots.push({
    id: "b07_five_small_holes",
    start: T.basementHolesStart,
    end: T.basementBeefOpen,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "basement", { bg: 0x070707, exposure: 1.08, envIntensity: 0.12 });
      resetProps(ctx);
      showOnlyFigures(ctx, [ctx.cast.zhang]);
      dressFigure(ctx.cast.zhang, ctx.cast.zTex.work, ctx.cast.zTex.bodyNormal);
      const z = ctx.cast.zhang;
      const bPos = ctx.sets.basement.bundleGroup.position;
      const standPos: V3 = [bPos.x + 0.85, 0, bPos.z + 0.95];
      z.root.position.set(standPos[0], 0, standPos[2]);
      z.root.rotation.set(0, yawTo(standPos[0], standPos[2], bPos.x, bPos.z), 0);
      ctx.sets.basement.update(t, ctx.lights);

      // front face of bundle (holes) unobstructed camera view (worked well in previous review)
      const bw = bPos.clone().add(new THREE.Vector3(0, 0.25, 0.22));
      camTrack(
        ctx.camera,
        [
          [T.basementHolesStart, [bw.x - 0.55, bw.y + 0.35, bw.z + 0.95], [bw.x, bw.y, bw.z], 27],
          [T.basementBeefOpen, [bw.x - 0.42, bw.y + 0.28, bw.z + 0.78], [bw.x, bw.y + 0.02, bw.z], 25],
        ],
        t,
        { roll: -0.04 },
      );
    },
  });

  shots.push({
    id: "b08_beef_to_palm",
    start: T.basementBeefOpen,
    end: T.spaceStart,
    update: ({ context: ctx, time: t }) => {
      activateLocation(ctx, "basement", { bg: 0x070707, exposure: 1.12, envIntensity: 0.14 });
      resetProps(ctx);
      showOnlyFigures(ctx, [ctx.cast.zhang]);
      dressFigure(ctx.cast.zhang, ctx.cast.zTex.work, ctx.cast.zTex.bodyNormal);
      const b = ctx.sets.basement;
      const z = ctx.cast.zhang;
      const gravelAppear = 226.95;
      const bPos = b.bundleGroup.position;

      if (t < gravelAppear) {
        // Pure clean insert of opened suit-fabric liner, insulation sponge, pipes & beef (voice v33 synced to full span)
        z.root.visible = false;
        ctx.sets.basement.update(t, ctx.lights);
        const bwL = bPos.clone().add(new THREE.Vector3(0, 0.26, 0));
        const cpL = new THREE.Vector3(bPos.x + 0.42, bwL.y + 1.2, bPos.z + 0.52);
        setCamera(ctx.camera, [cpL.x, cpL.y, cpL.z], [bwL.x - 0.03, bwL.y - 0.03, bwL.z], { fov: 25, roll: -0.03, offsetY: -0.045 });
        ctx.lights.ptA.color.setHex(0xffd2a0);
        ctx.lights.ptA.intensity = 3.6;
        ctx.lights.ptA.distance = 3.2;
        ctx.lights.ptA.position.set(bPos.x + 0.2, bwL.y + 0.85, bPos.z + 0.2);
        return;
      }
      z.root.visible = true;
      // Stand in clear floor space away from table & crates, facing +Z; right palm extended forward, palm up
        z.root.position.set(-1.35, 0, 1.72);
        z.root.rotation.set(0, 0.1, 0);
        const posePalm = makePose({
          hips: [0, 0, 0],
          neck: [0.34, -0.06, 0],
          armR: [-1.34, 0.04, 0.05],
          armL: [-0.2, -0.05, -0.08],
        });
        applyPose(z, posePalm);
        ctx.sets.basement.update(t, ctx.lights);
        b.handGravel.visible = true;
        b.handGravel.rotation.set(0, 0, 0);
        b.handGravel.position.set(0, 2.25, -2.0);
        z.root.updateMatrixWorld(true);

        // Auto-seat gravel pile bottom flush onto palm top using measured world boxes
        const handAnchor = z.anchors.handR;
        const gb0 = new THREE.Box3().setFromObject(b.handGravel);
        const palmTopW = new THREE.Vector3(0, 2.22, -2.0).applyMatrix4(handAnchor.matrixWorld);
        const liftW = palmTopW.y - gb0.min.y + 0.001;
        const gOriginW = b.handGravel.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, liftW, 0));
        b.handGravel.position.copy(handAnchor.worldToLocal(gOriginW));
        z.root.updateMatrixWorld(true);

        const gb = new THREE.Box3().setFromObject(b.handGravel);
        const gravelC = gb.getCenter(new THREE.Vector3());
        const uPush = THREE.MathUtils.clamp((t - gravelAppear) / 2.4, 0, 1);
        const e = uPush * uPush * (3 - 2 * uPush);
        const off = new THREE.Vector3(0.2, 0.62, 0.58).lerp(new THREE.Vector3(0.1, 0.34, 0.29), e);
        const camPos = gravelC.clone().add(off);
        setCamera(ctx.camera, [camPos.x, camPos.y, camPos.z], [gravelC.x, gravelC.y - 0.008, gravelC.z], { fov: mix(25, 20, e), roll: mix(-0.05, -0.02, e) });

        // warm pool of light over the palm so dark iron grit & warm skin read clearly
        ctx.lights.ptA.color.setHex(0xffd4aa);
        ctx.lights.ptA.intensity = 2.5;
        ctx.lights.ptA.distance = 3.0;
        ctx.lights.ptA.decay = 1.5;
        ctx.lights.ptA.position.copy(camPos).add(new THREE.Vector3(0.1, 0.25, 0.12));
    },
  });

  return shots;
}

function lerpAngleVal(a: number, b: number, u: number): number {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * u;
}

function playPoseZ(fig: Cast["zhang"], pose: Pose): void {
  applyPose(fig, pose);
}

function basementGlueShot(ctx: FilmContext, t: number): void {
  activateLocation(ctx, "basement", { bg: 0x070707, exposure: 1.1, envIntensity: 0.12 });
  resetProps(ctx);
  showOnlyFigures(ctx, [ctx.cast.zhang]);
  dressFigure(ctx.cast.zhang, ctx.cast.zTex.work, ctx.cast.zTex.bodyNormal);
  const z = ctx.cast.zhang;
  z.root.position.set(-0.35, 0, -0.62);
  z.root.rotation.set(0, 0, 0);
  applyPose(z, P.operateLow(t));
  ctx.sets.basement.update(t, ctx.lights);
  if (ctx.sets.basement.glueTube.visible) {
    armToward(z, "armR", ctx.sets.basement.glueTube.position, 0.72);
  }
  armToward(z, "armL", new THREE.Vector3(-0.3, 0.98, 0.2), 0.45);
}

function sumRecoil(t: number, times: readonly number[]): number {
  let s = 0;
  for (const tk of times) {
    const dt = t - tk;
    if (dt >= 0 && dt < 0.4) s += Math.exp(-dt * 16);
  }
  return Math.min(1, s);
}

function ensureMagTips(magGroup: THREE.Group, count: number): void {
  let tips = magGroup.userData.tips as THREE.Mesh[] | undefined;
  if (!tips) {
    tips = [];
    const mat = new THREE.MeshStandardMaterial({ color: 0x7b8490, metalness: 0.5, roughness: 0.4 });
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 1.1), mat);
      m.position.set(0, 2.8 + i * 0.85, 0);
      magGroup.add(m);
      tips.push(m);
    }
    magGroup.userData.tips = tips;
  }
  tips.forEach((m, i) => { m.visible = i < count; });
}

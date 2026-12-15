import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { applyPose, lerpPose, float, walk, type Pose } from "@agentbench/voxel-kit";
import type { FilmContext } from "./film";
import {
  EMERGE_START,
  FIRE_END,
  FIRE_SCHEDULE,
  FIRE_START,
  HATCH_GREEN_TIME,
  HATCH_OPEN_START,
  IMPACT_EVENTS,
  IMPACT_TIME,
  LOCATIONS,
  RELOAD_STARTS,
  RETREAT_START,
  SHOTS,
  TOTAL_DURATION,
  VISOR_CLEAR_START,
} from "./timeline";
import {
  ELEVATOR_EARTH_CENTER,
  HATCH_EXIT,
  ORBIT_EARTH_CENTER,
  SHIPYARD_EARTH_CENTER,
} from "./sets/orbit";
import { setPistolFlash, setScopeInstall, setThruster } from "./lib/props";
import {
  clamp01,
  easeInOut,
  easeOutCubic,
  keyframes,
  lerp,
  pulse,
  seg,
  smooth,
  windowEnv,
  TAU,
} from "./lib/util";

/* ————————————————————————————————————————————————————————————————
   Shared shot-direction helpers
   ———————————————————————————————————————————————————————————————— */

type V3 = [number, number, number];
type SetKey = "hutong" | "collector" | "briefing" | "hall" | "workshop" | "basement" | "orbit";
const SET_KEYS: SetKey[] = ["hutong", "collector", "briefing", "hall", "workshop", "basement", "orbit"];

function v3(a: V3, b: V3, t: number): V3 {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

function setCamera(
  cam: THREE.PerspectiveCamera,
  fov: number,
  pos: V3,
  look: V3,
  roll = 0,
  near = 0.05,
  far = 1600,
): void {
  cam.fov = fov;
  cam.near = near;
  cam.far = far;
  cam.position.set(pos[0], pos[1], pos[2]);
  cam.up.set(0, 1, 0);
  cam.lookAt(look[0], look[1], look[2]);
  if (roll !== 0) cam.rotateZ(roll);
  const w = typeof window !== "undefined" ? window.innerWidth : 16;
  const h = typeof window !== "undefined" ? window.innerHeight : 9;
  cam.aspect = w / Math.max(1, h);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
}

function activateSet(
  ctx: FilmContext,
  active: SetKey,
  bg: number,
  fogColor?: number,
  fogDensity?: number,
): void {
  for (const k of SET_KEYS) {
    (ctx[k] as unknown as { group: THREE.Group }).group.visible = k === active;
  }
  ctx.activeSet = active;
  ctx.scene.background = new THREE.Color(bg);
  ctx.scene.fog = fogColor !== undefined && fogDensity !== undefined ? new THREE.FogExp2(fogColor, fogDensity) : null;
}

function resetOverlays(ctx: FilmContext, loc = ""): void {
  ctx.overlay.setTitle(null);
  ctx.overlay.updateScope(null);
  ctx.overlay.setCredits(0);
  ctx.overlay.setLocation(loc, 0);
  ctx.overlay.setFade(0);
}

function showLoc(ctx: FilmContext, shotId: keyof typeof SHOTS, localTime: number, hold = 5.0, startAt = 0.4): void {
  const label = LOCATIONS[shotId];
  if (!label) {
    ctx.overlay.setLocation("", 0);
    return;
  }
  ctx.overlay.setLocation(label, windowEnv(localTime, startAt, hold, 0.55, 0.75));
}

function clonePose(p: Pose): Pose {
  const out: Pose = {};
  if (p.hips) out.hips = [...p.hips] as [number, number, number];
  if (p.neck) out.neck = [...p.neck] as [number, number, number];
  if (p.armR) out.armR = [...p.armR] as [number, number, number];
  if (p.armL) out.armL = [...p.armL] as [number, number, number];
  if (p.legR) out.legR = [...p.legR] as [number, number, number];
  if (p.legL) out.legL = [...p.legL] as [number, number, number];
  if (p.lift !== undefined) out.lift = p.lift;
  return out;
}

function poseAt(t: number, keys: Array<[number, Pose]>, ease: (v: number) => number = smooth): Pose {
  if (t <= keys[0][0]) return clonePose(keys[0][1]);
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, p0] = keys[i];
    const [t1, p1] = keys[i + 1];
    if (t <= t1) {
      const k = t1 <= t0 ? 1 : ease((t - t0) / (t1 - t0));
      return lerpPose(p0, p1, k);
    }
  }
  return clonePose(keys[keys.length - 1][1]);
}

/* ————————————————————————————————————————————————————————————————
   Reusable performance poses
   ———————————————————————————————————————————————————————————————— */

const COLLECTOR_SIT: Pose = {
  hips: [0.12, 0, 0],
  neck: [0.32, 0.06, 0],
  armR: [-1.02, 0.28, 0.08],
  armL: [-0.95, -0.28, -0.08],
  legR: [-1.45, 0, 0.07],
  legL: [-1.45, 0, -0.07],
  lift: -4.0,
};

const COLLECTOR_SIT_UP: Pose = {
  hips: [0.03, 0.05, 0],
  neck: [-0.04, -0.1, 0],
  armR: [-0.72, 0.25, 0.1],
  armL: [-0.78, -0.25, -0.1],
  legR: [-1.42, 0, 0.07],
  legL: [-1.42, 0, -0.07],
  lift: -4.0,
};

const STAND_ARMED: Pose = {
  hips: [0, 0.03, 0],
  neck: [0.01, -0.04, 0],
  armR: [0.05, 0, 0.06],
  armL: [0.05, 0, -0.06],
  legR: [0, 0, 0.03],
  legL: [0, 0, -0.03],
  lift: 0,
};

const GREET_OPEN: Pose = {
  hips: [0, 0.08, 0],
  neck: [-0.06, 0.06, 0],
  armR: [-1.38, 0.16, 0.48],
  armL: [0.08, 0, -0.1],
  legR: [0, 0, 0.03],
  legL: [0, 0, -0.03],
  lift: 0.05,
};

function holdCupPose(t: number): Pose {
  const b = Math.sin(t * 1.4) * 0.02;
  return {
    hips: [0.0, 0.06, 0],
    neck: [0.04 + b, -0.08, 0],
    armR: [-0.92 + b, 0.12, 0.2],
    armL: [0.06, 0, -0.09],
    legR: [0, 0, 0.03],
    legL: [0, 0, -0.03],
    lift: b * 0.6,
  };
}

function workBenchPose(t: number, side = 0): Pose {
  const a = Math.sin(t * 2.3) * 0.05;
  const b = Math.sin(t * 1.7 + 1.2) * 0.04;
  return {
    hips: [0.3, 0.04 * side + a * 0.3, 0.02],
    neck: [0.28, 0.1 + a, 0],
    armR: [-1.0 + a, 0.24, 0.14],
    armL: [-0.92 + b, -0.24, -0.12],
    legR: [-0.06, 0, 0.07],
    legL: [0.04, 0, -0.07],
    lift: -0.1 + Math.sin(t * 1.8) * 0.04,
  };
}

/* ————————————————————————————————————————————————————————————————
   ACT I — 旧宅与石头
   ———————————————————————————————————————————————————————————————— */

function openingShot(ctx: FilmContext): Shot<FilmContext> {
  const title = {
    kicker: "危机纪元 · 程序化体素电影",
    main: "陨石子弹",
    sub: "THE METEOR BULLETS",
    credit: "改编自刘慈欣《三体》系列",
  };
  return {
    id: "opening",
    ...SHOTS.opening,
    enter: ({ context }) => {
      activateSet(context, "orbit", 0x02040a);
      resetOverlays(context);
      context.orbit.setMode("title");
      context.overlay.setTitle({ opacity: 0, ...title, chapter: false });
    },
    update: ({ context: c, time, localTime, progress }) => {
      const o = c.orbit;
      o.configureBackdrop({
        earthPos: new THREE.Vector3(0, -13.4, -14),
        earthScale: 1.06,
        earthRotY: 0.9 + time * 0.007,
        earthRotZ: 0.2,
        sunPos: new THREE.Vector3(9.4 + localTime * 0.03, -1.4 + localTime * 0.08, -60),
        sunScale: 1.0,
        sunLightPos: [22, 8, 25],
        sunIntensity: 3.3,
        fillIntensity: 0.8,
        hemiIntensity: 0.42,
        sunGlow: true,
        rim: "off",
      });
      const e = easeInOut(progress);
      const pos = v3([0.6, 5.9, 40.5], [0.0, 5.0, 36.2], e);
      const look = v3([0, 2.6, -14], [0, 2.15, -14], e);
      setCamera(c.camera, 41 - e * 2, pos, look);
      o.updateEnvironment(time);

      // fade in from black and out toward the hutong
      const fadeIn = 0.5 * (1 - smooth(seg(localTime, 0.0, 1.2)));
      const fadeOut = smooth(seg(localTime, 7.1, 7.95));
      c.overlay.setFade(Math.max(fadeIn, fadeOut));
      const titleOp = windowEnv(localTime, -1.0, 7.55, 2.0, 1.25);
      c.overlay.setTitle({ opacity: titleOp, ...title, chapter: false });
      c.overlay.setLocation("", 0);
      c.overlay.updateScope(null);

      // a single falling stone, far above the old city
      const mt = o.titleMeteor;
      const mp = seg(localTime, 0.55, 5.25);
      mt.visible = mp > 0.005 && mp < 0.995;
      if (mt.visible) {
        const m = easeInOut(mp);
        mt.position.set(lerp(-22, 13, m), lerp(13.2, 2.6, m) - Math.sin(m * Math.PI) * 1.3, lerp(2.5, -22, m));
        mt.rotation.set(m * 1.7, m * 2.6, m * 1.2);
        const grow = 0.8 + 0.6 * Math.sin(Math.min(1, mp * 4.5) * Math.PI * 0.5);
        const out = 1 - smooth(seg(mp, 0.82, 1.0));
        mt.scale.setScalar(Math.max(0.001, grow * out));
      }
    },
  };
}

function hutongShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "hutong",
    ...SHOTS.hutong,
    enter: ({ context }) => {
      activateSet(context, "hutong", 0x050912, 0x0a1220, 0.023);
      resetOverlays(context);
    },
    update: ({ context: c, time, localTime, progress }) => {
      const e = easeInOut(progress);
      const pos = v3([-0.7, 2.55, 15.4], [-0.85, 2.0, 11.3], e);
      pos[1] += Math.sin(localTime * 0.7) * 0.035;
      pos[0] += Math.sin(localTime * 0.45) * 0.05;
      const look = v3([0.35, 2.65, -8.1], [0.45, 2.15, -8.4], e);
      setCamera(c.camera, 40 - e * 2, pos, look);
      c.hutong.update(time);
      c.overlay.setFade(1 - smooth(seg(localTime, 0.0, 0.95)));
      showLoc(c, "hutong", localTime, 4.2, 0.45);
      c.overlay.updateScope(null);
      c.overlay.setTitle(null);
    },
  };
}

function collectorWideShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "collector-wide",
    ...SHOTS.collectorWide,
    enter: ({ context: c }) => {
      activateSet(c, "collector", 0x0c0907, 0x120d09, 0.011);
      resetOverlays(c);
      const set = c.collector;
      set.setIronStones(0);
      set.zhangCup.visible = false;
      set.zhangPhone.visible = false;
      set.collectorPot.visible = false;
      set.collectorLoupe.visible = true;
      set.collector.root.position.set(2.3, 0, -3.14);
      set.collector.root.rotation.y = 0;
      set.zhang.root.position.set(-2.7, 0, 2.8);
      set.zhang.root.rotation.y = 2.5;
      c.overlay.setLocation(LOCATIONS.collectorWide, 0);
      c.overlay.setFade(1);
    },
    update: ({ context: c, time, localTime, progress }) => {
      const set = c.collector;
      set.update(time);

      // ————— collector: looks up, rises from his chair, waves his guest in —————
      const t = localTime; // 16..27
      const keys: Array<[number, Pose]> = [
        [0.0, COLLECTOR_SIT],
        [2.0, COLLECTOR_SIT_UP],
        [2.55, lerpPose(COLLECTOR_SIT_UP, STAND_ARMED, 0.65)],
        [3.15, GREET_OPEN],
        [3.75, { ...GREET_OPEN, armR: [-1.5, 0.12, 0.68], neck: [-0.04, 0.02, 0] }],
        [4.45, GREET_OPEN],
        [5.6, { ...STAND_ARMED, armR: [-0.88, 0.3, 0.38], neck: [0.01, 0.14, 0] }],
        [6.7, { ...STAND_ARMED, armR: [-0.55, 0.2, 0.3], neck: [0.02, 0.05, 0] }],
        [8.2, STAND_ARMED],
        [11.0, { ...STAND_ARMED, neck: [0.03, -0.06, 0], armR: [0.1, 0, 0.1] }],
      ];
      const cp = poseAt(t, keys);
      // small living offsets
      cp.neck = [(cp.neck?.[0] ?? 0) + Math.sin(t * 1.2) * 0.012, (cp.neck?.[1] ?? 0) + Math.sin(t * 0.5) * 0.02, cp.neck?.[2] ?? 0];
      applyPose(set.collector, cp);
      set.collectorLoupe.visible = t < 2.25;
      const seatedK = 1 - smooth(seg(t, 2.0, 3.15));
      set.collector.root.position.set(2.3, 0, lerp(-3.3, -3.14, seatedK));
      // stand-up easing for hips height comes from pose keys; chair slides back a touch
      set.chair.position.z = lerp(-3.52, -3.66, 1 - seatedK);
      set.chair.position.x = lerp(2.3, 2.12, 1 - seatedK);

      // ————— Zhang: lets himself in and crosses the little museum —————
      const walkK = easeInOut(seg(t, 0.35, 8.0));
      const zx = lerp(-2.7, -0.2, walkK);
      const zz = lerp(2.8, 0.15, walkK);
      set.zhang.root.position.set(zx, 0, zz);
      set.zhang.root.rotation.y = 2.5;
      if (t < 8.05) {
        const wp = walk(localTime * 1.05, 1.3);
        // looking around the room while walking
        wp.neck = [0.02, Math.sin(t * 0.75) * 0.26, 0];
        wp.armR = [(wp.armR?.[0] ?? 0) * 0.7, 0, 0.06];
        wp.armL = [(wp.armL?.[0] ?? 0) * 0.7, 0, -0.06];
        applyPose(set.zhang, wp);
      } else {
        const zp = poseAt(t, [
          [8.05, { ...STAND_ARMED, armR: [0.28, 0, 0.12], armL: [0.28, 0, -0.12], neck: [0.02, -0.22, 0] }],
          [8.6, { ...STAND_ARMED, armR: [0.28, 0, 0.12], armL: [0.28, 0, -0.12], neck: [0.02, -0.1, 0] }],
          [9.8, { ...STAND_ARMED, armR: [0.28, 0, 0.12], armL: [0.28, 0, -0.12], neck: [0.0, -0.18, 0] }],
          [11.0, { ...STAND_ARMED, armR: [0.2, 0, 0.1], armL: [0.2, 0, -0.1], neck: [-0.02, -0.05, 0] }],
        ]);
        applyPose(set.zhang, zp);
      }

      // ————— camera: glide in from the doorway, past glass cases, to the desk —————
      const e = easeInOut(progress);
      const pos = v3([4.0, 1.78, 5.1], [2.55, 1.58, 3.25], e);
      pos[0] += Math.sin(localTime * 0.42) * 0.035;
      pos[1] += Math.sin(localTime * 0.6) * 0.025;
      const look = v3([-0.45, 1.36, -2.55], [-0.05, 1.42, -2.5], e);
      setCamera(c.camera, 42 - e * 2.5, pos, look);

      c.overlay.setFade(1 - smooth(seg(localTime, 0.0, 0.9)));
      showLoc(c, "collectorWide", localTime, 4.2, 0.4);
      c.overlay.updateScope(null);
      c.overlay.setTitle(null);
    },
  };
}


function teaShot(ctx: FilmContext): Shot<FilmContext> {
  const base: Pose = { hips: [0.0, 0.05, 0], neck: [0.02, -0.1, 0], armR: [0.06, 0, 0.08], armL: [0.06, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 };
  return {
    id: "tea",
    ...SHOTS.tea,
    enter: ({ context: c }) => {
      activateSet(c, "collector", 0x0c0907, 0x120d09, 0.011);
      resetOverlays(c);
      const set = c.collector;
      set.setIronStones(0);
      set.zhangCup.visible = false;
      set.zhangPhone.visible = false;
      set.collectorLoupe.visible = false;
      set.collectorPot.visible = false;
      set.collector.root.position.set(2.28, 0, -3.3);
      set.collector.root.rotation.y = 0;
      set.zhang.root.position.set(0.42, 0, -0.82);
      set.zhang.root.rotation.y = 2.1;
      set.chair.position.set(2.1, 0, -3.66);
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime;
      const set = c.collector;
      set.update(time);
      set.collectorPot.visible = t > 0.45 && t < 3.2;
      set.zhangCup.visible = t >= 3.3;

      // collector: pours tea, sets the pot down, tells his story with his hands
      const cp = poseAt(t, [
        [0.0, { hips: [0.02, 0.03, 0], neck: [0.08, -0.06, 0], armR: [-0.78, 0.2, 0.26], armL: [0.08, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [0.8, { hips: [0.04, 0.04, 0], neck: [0.22, -0.1, 0], armR: [-1.22, 0.16, 0.3], armL: [0.08, 0, -0.1], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [2.55, { hips: [0.04, 0.04, 0], neck: [0.22, -0.1, 0], armR: [-1.16, 0.18, 0.32], armL: [0.08, 0, -0.1], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [3.35, { hips: [0.02, 0.05, 0], neck: [0.08, -0.14, 0], armR: [-0.75, 0.22, 0.26], armL: [0.08, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [4.2, base],
        [4.9, { ...base, armR: [-0.82, 0.22, 0.34], neck: [0, -0.1, 0] }],
        [5.8, { ...base, armR: [-0.66, 0.2, 0.3], neck: [-0.02, -0.14, 0] }],
        [6.8, base],
        [7.6, { ...base, neck: [0.02, 0.04, 0], armR: [-0.2, 0.05, 0.15] }],
        [8.7, base],
        [9.6, { ...base, armR: [-0.7, 0.15, 0.34], neck: [0.0, -0.12, 0] }],
        [10.8, { ...base, hips: [0.02, -0.1, 0], armR: [-0.92, 0.28, 0.28], neck: [-0.02, -0.17, 0] }],
        [12.2, { ...base, hips: [0.02, -0.08, 0], armR: [-1.02, 0.3, 0.24], neck: [-0.04, -0.12, 0] }],
        [14.0, { ...base, armR: [-0.95, 0.28, 0.22], neck: [-0.02, -0.12, 0] }],
        [15.0, base],
      ]);
      cp.neck = [(cp.neck?.[0] ?? 0) + Math.sin(t * 1.1) * 0.012, (cp.neck?.[1] ?? 0) + Math.sin(t * 0.6) * 0.025, 0];
      applyPose(set.collector, cp);
      // pot tilt while pouring
      if (t > 0.45 && t < 3.2) {
        const pour = windowEnv(t, 0.7, 3.0, 0.3, 0.3);
        set.collectorPot.rotation.x = 0.1 + pour * 0.55;
        set.collectorPot.rotation.z = Math.sin(t * 7) * 0.025 * pour;
      }

      // Zhang: picks up the cup once it is filled
      const zBase: Pose = { hips: [0.0, 0.05, 0], neck: [0.02, -0.04, 0], armR: [0.06, 0, 0.08], armL: [0.06, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 };
      let zp: Pose;
      if (t < 3.3) {
        zp = poseAt(t, [
          [0.0, zBase],
          [1.4, { ...zBase, neck: [0.06, 0.12, 0] }],
          [2.3, { ...zBase, neck: [0.03, 0.0, 0] }],
          [3.2, { ...zBase, armR: [-0.55, 0.15, 0.22], neck: [0.08, -0.08, 0] }],
        ]);
      } else if (t < 11.2) {
        zp = holdCupPose(t);
        // small listening nods
        const nod = windowEnv(t, 6.8, 8.2, 0.35, 0.45) * 0.08;
        zp.neck = [(zp.neck?.[0] ?? 0) + nod, (zp.neck?.[1] ?? 0) - 0.02, 0];
      } else {
        zp = poseAt(t, [
          [11.2, holdCupPose(t)],
          [12.1, { ...zBase, armR: [-0.55, 0.12, 0.22], neck: [0.02, -0.06, 0] }],
          [13.2, { ...zBase, armR: [-0.45, 0.1, 0.2], neck: [0.02, -0.08, 0] }],
          [15.0, { ...zBase, armR: [-0.42, 0.1, 0.2], neck: [0.0, -0.08, 0] }],
        ]);
      }
      applyPose(set.zhang, zp);

      const e = easeInOut(progress);
      const pos = v3([3.98, 1.52, -0.08], [3.55, 1.47, 0.22], e);
      pos[1] += Math.sin(localTime * 0.55) * 0.018;
      const look = v3([1.5, 1.43, -2.0], [1.42, 1.44, -1.94], e);
      setCamera(c.camera, 42 - e * 2.5, pos, look);
      c.overlay.setFade(0);
      showLoc(c, "tea", t, 4.0, 0.45);
      c.overlay.updateScope(null);
      c.overlay.setTitle(null);
    },
  };
}

function cabinetTourShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "cabinet-tour",
    ...SHOTS.cabinetTour,
    enter: ({ context: c }) => {
      activateSet(c, "collector", 0x0c0907, 0x120d09, 0.011);
      resetOverlays(c);
      const set = c.collector;
      set.setIronStones(0);
      set.zhangCup.visible = false;
      set.zhangPhone.visible = false;
      set.collectorPot.visible = false;
      set.collectorLoupe.visible = false;
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime;
      const set = c.collector;
      set.update(time);
      const k = easeInOut(seg(t, 0.15, 9.6));
      const cx = lerp(-2.6, -1.15, k);
      const cz = lerp(-1.75, -1.5, k);
      const zx = lerp(-1.85, -0.45, k);
      const zz = lerp(-2.55, -2.35, k);
      set.collector.root.position.set(cx, 0, cz);
      set.collector.root.rotation.y = 0.36;
      set.zhang.root.position.set(zx, 0, zz);
      set.zhang.root.rotation.y = 0.18;

      const cp = walk(localTime * 0.92, 0.6);
      cp.neck = [0.03, Math.sin(t * 0.75) * 0.2 - 0.05, 0];
      // sweep a hand toward the lit cases (two gestures)
      const g1 = windowEnv(t, 1.1, 4.4, 0.55, 0.55);
      const g2 = windowEnv(t, 5.2, 8.9, 0.55, 0.6);
      cp.armR = [lerp(cp.armR?.[0] ?? 0, -1.18 + Math.sin(t * 1.8) * 0.1, g1), lerp(0, 0.18, g1), lerp(cp.armR?.[2] ?? 0, 0.36, g1)];
      cp.armL = [lerp(cp.armL?.[0] ?? 0, -1.05 + Math.sin(t * 1.5 + 1) * 0.12, g2), lerp(0, -0.25, g2), lerp(cp.armL?.[2] ?? 0, -0.45, g2)];
      // soften leg swing to a museum stroll
      if (cp.legR) cp.legR = [cp.legR[0] * 0.62, cp.legR[1], cp.legR[2]];
      if (cp.legL) cp.legL = [cp.legL[0] * 0.62, cp.legL[1], cp.legL[2]];
      if (cp.lift !== undefined) cp.lift *= 0.55;
      applyPose(set.collector, cp);

      const zp = walk(localTime * 0.92 + 0.35, 0.6);
      zp.armR = [(zp.armR?.[0] ?? 0) * 0.6, 0, 0.06];
      zp.armL = [(zp.armL?.[0] ?? 0) * 0.6, 0, -0.06];
      zp.neck = [0.03, Math.sin(t * 0.6 + 1.3) * 0.24, 0];
      if (zp.legR) zp.legR = [zp.legR[0] * 0.62, zp.legR[1], zp.legR[2]];
      if (zp.legL) zp.legL = [zp.legL[0] * 0.62, zp.legL[1], zp.legL[2]];
      if (zp.lift !== undefined) zp.lift *= 0.55;
      applyPose(set.zhang, zp);

      const e = easeInOut(progress);
      const pos = v3([-3.86, 1.48, 1.78], [-1.25, 1.42, 2.25], e);
      pos[1] += Math.sin(localTime * 0.6) * 0.02;
      const look = v3([-1.95, 1.4, -2.05], [-0.95, 1.38, -1.9], e);
      setCamera(c.camera, 40 - e * 2, pos, look);
      c.overlay.setFade(0);
      showLoc(c, "cabinetTour", t, 5.2, 0.45);
    },
  };
}

function microscopeShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "microscope",
    ...SHOTS.microscope,
    enter: ({ context: c }) => {
      activateSet(c, "collector", 0x0c0907, 0x120d09, 0.011);
      resetOverlays(c);
      const set = c.collector;
      set.setIronStones(0);
      set.zhangCup.visible = false;
      set.zhangPhone.visible = false;
      set.collectorPot.visible = false;
      set.collectorLoupe.visible = false;
      set.zhang.root.position.set(-2.0, 0, -0.6);
      set.collector.root.position.set(-1.2, 0, -2.6);
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime;
      const set = c.collector;
      set.update(time);
      applyPose(set.zhang, STAND_ARMED);
      applyPose(set.collector, STAND_ARMED);
      const e = easeInOut(progress);
      const pos = v3([1.46, 1.45, -1.76], [1.54, 1.4, -1.9], e);
      pos[0] += Math.sin(localTime * 0.8) * 0.005;
      pos[1] += Math.sin(localTime * 0.65) * 0.004;
      setCamera(c.camera, 22 - e * 2.5, pos, [1.706, 1.345, -2.46], -0.012);
      c.overlay.setFade(0);
      showLoc(c, "microscope", t, 3.3, 0.3);
    },
  };
}

function teacupShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "teacup",
    ...SHOTS.teacup,
    enter: ({ context: c }) => {
      activateSet(c, "collector", 0x0c0907, 0x120d09, 0.011);
      resetOverlays(c);
      const set = c.collector;
      set.setIronStones(0);
      set.zhangCup.visible = true;
      set.zhangPhone.visible = false;
      set.collectorPot.visible = false;
      set.collectorLoupe.visible = false;
      set.collector.root.position.set(2.25, 0, -3.28);
      set.collector.root.rotation.y = 0;
      set.zhang.root.position.set(0.42, 0, -0.82);
      set.zhang.root.rotation.y = 2.1;
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime;
      const set = c.collector;
      set.update(time);
      set.zhangCup.visible = true;
      const base: Pose = { hips: [0, 0.04, 0], neck: [0.02, -0.12, 0], armR: [0.06, 0, 0.08], armL: [0.06, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 };
      const cp = poseAt(t, [
        [0.0, { ...base, armR: [-0.82, 0.22, 0.34], neck: [-0.02, -0.1, 0] }],
        [0.8, { hips: [-0.09, 0.06, 0], neck: [-0.15, -0.06, 0], armR: [-0.98, 0.2, 0.44], armL: [-0.72, -0.2, -0.4], legR: [0, 0, 0.04], legL: [0, 0, -0.04], lift: 0.04 }],
        [1.5, { hips: [-0.04, 0.05, 0], neck: [-0.08, -0.08, 0], armR: [-0.82, 0.2, 0.36], armL: [-0.45, -0.15, -0.28], legR: [0, 0, 0.04], legL: [0, 0, -0.04], lift: 0.02 }],
        [2.2, { ...base, armR: [-0.55, 0.15, 0.26] }],
        [3.5, { ...base, armR: [-0.25, 0.08, 0.15], neck: [0.03, -0.13, 0] }],
        [4.7, { ...base, armR: [-1.08, 0.32, 0.26], neck: [0.02, -0.14, 0], hips: [0.0, 0.04, 0] }],
        [5.6, { ...base, armR: [-1.02, 0.3, 0.24], neck: [0.03, -0.13, 0] }],
        [6.4, { ...base, armR: [-1.1, 0.33, 0.27], neck: [0.0, -0.14, 0] }],
        [8.0, { ...base, armR: [-1.06, 0.31, 0.25], neck: [0.01, -0.12, 0] }],
      ]);
      cp.neck = [(cp.neck?.[0] ?? 0) + Math.sin(t * 1.3) * 0.01, (cp.neck?.[1] ?? 0) + Math.sin(t * 0.6) * 0.025, 0];
      applyPose(set.collector, cp);

      const zp = poseAt(t, [
        [0.0, holdCupPose(t)],
        [1.6, holdCupPose(t)],
        [2.5, { hips: [0.0, 0.05, 0], neck: [0.03, -0.04, 0], armR: [-0.68, 0.12, 0.2], armL: [0.06, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [3.5, { hips: [0.0, 0.05, 0], neck: [0.06, -0.06, 0], armR: [-0.52, 0.1, 0.2], armL: [0.06, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [4.6, { hips: [0.0, 0.05, 0], neck: [0.02, -0.06, 0], armR: [-0.48, 0.1, 0.2], armL: [0.06, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [5.7, { hips: [0.0, 0.05, 0], neck: [-0.03, -0.05, 0], armR: [-0.46, 0.1, 0.2], armL: [0.06, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [8.0, { hips: [0.0, 0.05, 0], neck: [0.01, -0.06, 0], armR: [-0.45, 0.1, 0.2], armL: [0.06, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
      ]);
      applyPose(set.zhang, zp);

      const e = easeInOut(progress);
      const pos = v3([3.95, 1.52, -0.08], [3.52, 1.47, 0.24], e);
      pos[1] += Math.sin(localTime * 0.6) * 0.016;
      const look = v3([1.5, 1.43, -2.0], [1.4, 1.45, -1.9], e);
      setCamera(c.camera, 42 - e * 3, pos, look);
      c.overlay.setFade(0);
      showLoc(c, "teacup", t, 3.2, 0.4);
    },
  };
}

function stonesShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "stones",
    ...SHOTS.stones,
    enter: ({ context: c }) => {
      activateSet(c, "collector", 0x0c0907, 0x120d09, 0.011);
      resetOverlays(c);
      const set = c.collector;
      set.setIronStones(0);
      set.zhangCup.visible = false;
      set.zhangPhone.visible = false;
      set.collectorPot.visible = false;
      set.collectorLoupe.visible = false;
      set.collector.root.position.set(2.25, 0, -3.28);
      set.collector.root.rotation.y = 0;
      set.zhang.root.position.set(0.42, 0, -0.82);
      set.zhang.root.rotation.y = 2.1;
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime;
      const set = c.collector;
      set.update(time);
      set.collectorPot.visible = false;
      set.zhangCup.visible = false;
      const stones = (t >= 11.0 ? 1 : 0) + (t >= 12.25 ? 1 : 0) + (t >= 13.5 ? 1 : 0);
      set.setIronStones(stones);

      const base: Pose = { hips: [0, 0.04, 0], neck: [0.02, -0.12, 0], armR: [0.06, 0, 0.08], armL: [0.06, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 };
      const cp = poseAt(t, [
        [0.0, { ...base, armR: [-0.22, 0.08, 0.16] }],
        [1.2, { hips: [0.02, -0.3, 0], neck: [0.05, -0.22, 0], armR: [-0.62, -0.4, 0.35], armL: [0.1, 0, -0.12], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [2.8, { hips: [0.02, -0.15, 0], neck: [0.04, -0.2, 0], armR: [-0.85, -0.1, 0.3], armL: [0.08, 0, -0.1], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [4.2, { ...base, armR: [-0.28, 0.05, 0.18] }],
        [6.6, { ...base, armR: [-0.45, 0.12, 0.24], neck: [-0.02, -0.08, 0] }],
        [7.1, { hips: [0.02, 0.08, 0.05], neck: [-0.04, -0.08, 0], armR: [-1.12, 0.16, 0.4], armL: [0.08, 0, -0.1], legR: [0, 0, 0.04], legL: [0, 0, -0.04], lift: 0.02 }],
        [7.8, { hips: [0.02, 0.08, 0.06], neck: [-0.02, -0.1, 0], armR: [-1.0, 0.2, 0.3], armL: [0.08, 0, -0.1], legR: [0, 0, 0.04], legL: [0, 0, -0.04], lift: 0.02 }],
        [8.6, { ...base, armR: [-0.35, 0.12, 0.22] }],
        [9.6, { ...base, armR: [-0.5, 0.15, 0.25] }],
        [10.6, { hips: [0.08, 0.08, 0], neck: [0.16, -0.08, 0], armR: [-1.12, 0.2, 0.28], armL: [0.06, 0, -0.1], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [11.25, { hips: [0.08, 0.08, 0], neck: [0.16, -0.08, 0], armR: [-1.1, 0.2, 0.28], armL: [0.06, 0, -0.1], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [11.75, { ...base, armR: [-0.45, 0.15, 0.24] }],
        [12.0, { hips: [0.08, 0.08, 0], neck: [0.16, -0.1, 0], armR: [-1.1, 0.2, 0.28], armL: [0.06, 0, -0.1], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [12.5, { ...base, armR: [-0.45, 0.15, 0.24] }],
        [13.25, { hips: [0.09, 0.1, 0], neck: [0.17, -0.06, 0], armR: [-1.12, 0.2, 0.3], armL: [0.06, 0, -0.1], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [13.75, { ...base, armR: [-0.45, 0.15, 0.24] }],
        [14.25, { hips: [0.05, 0.08, 0.04], neck: [0.12, -0.08, 0], armR: [-1.0, 0.24, 0.38], armL: [0.08, 0, -0.12], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [15.4, { hips: [0.04, 0.1, 0.04], neck: [0.1, -0.06, 0], armR: [-0.92, 0.28, 0.4], armL: [0.08, 0, -0.12], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [17.0, { ...base, armR: [-0.5, 0.16, 0.26], armL: [0.06, 0, -0.08] }],
      ]);
      cp.neck = [(cp.neck?.[0] ?? 0) + Math.sin(t * 1.1) * 0.012, (cp.neck?.[1] ?? 0) + Math.sin(t * 0.5) * 0.02, 0];
      if (t > 7.0 && t < 8.2) cp.armR = [(cp.armR?.[0] ?? 0) + Math.sin(t * 7.5) * 0.07, cp.armR?.[1] ?? 0, cp.armR?.[2] ?? 0];
      applyPose(set.collector, cp);

      const zb: Pose = { hips: [0.0, 0.05, 0], armR: [0.3, 0, 0.12], armL: [0.3, 0, -0.12], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 };
      const zp = poseAt(t, [
        [0.0, { ...zb, neck: [0.02, -0.04, 0] }],
        [3.0, { ...zb, neck: [0.04, -0.07, 0] }],
        [6.4, { ...zb, neck: [0.02, 0.02, 0] }],
        [9.2, { ...zb, neck: [0.09, -0.06, 0] }],
        [10.1, { ...zb, neck: [0.02, -0.06, 0] }],
        [12.0, { ...zb, neck: [0.15, -0.02, 0], hips: [0.03, 0.05, 0] }],
        [15.0, { ...zb, neck: [0.12, -0.04, 0], hips: [0.03, 0.05, 0] }],
        [17.0, { ...zb, neck: [0.06, -0.06, 0] }],
      ]);
      zp.neck = [(zp.neck?.[0] ?? 0) + Math.sin(t * 1.0 + 0.7) * 0.01, (zp.neck?.[1] ?? 0), 0];
      applyPose(set.zhang, zp);

      const e = easeInOut(progress);
      const pos = v3([4.0, 1.52, -0.08], [2.72, 1.36, 0.12], e);
      pos[1] += Math.sin(localTime * 0.55) * 0.018;
      const look = v3([1.52, 1.43, -2.0], [1.86, 1.12, -2.16], e);
      setCamera(c.camera, 42 - e * 9, pos, look);
      c.overlay.setFade(0);
      showLoc(c, "stones", t, 3.6, 0.4);
    },
  };
}

function priceShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "price",
    ...SHOTS.price,
    enter: ({ context: c }) => {
      activateSet(c, "collector", 0x0c0907, 0x120d09, 0.011);
      resetOverlays(c);
      const set = c.collector;
      set.setIronStones(3);
      set.zhangCup.visible = false;
      set.zhangPhone.visible = false;
      set.collectorPot.visible = false;
      set.collectorLoupe.visible = false;
      set.collector.root.position.set(2.25, 0, -3.28);
      set.collector.root.rotation.y = 0;
      set.zhang.root.position.set(0.42, 0, -0.82);
      set.zhang.root.rotation.y = 2.1;
    },
    update: ({ context: c, time, localTime }) => {
      const t = localTime;
      const set = c.collector;
      set.update(time);
      set.setIronStones(3);
      set.zhangPhone.visible = t >= 7.15;

      const base: Pose = { hips: [0, 0.04, 0], neck: [0.02, -0.12, 0], armR: [0.06, 0, 0.08], armL: [0.06, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 };
      const cp = poseAt(t, [
        [0.0, { ...base, armR: [-0.42, 0.16, 0.26], neck: [0.03, -0.1, 0] }],
        [1.3, { hips: [0.02, 0.06, 0.03], neck: [0.05, -0.08, 0], armR: [-0.96, 0.24, 0.36], armL: [-0.45, -0.15, -0.2], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0.02 }],
        [2.8, { hips: [0.02, 0.06, 0.03], neck: [0.03, -0.08, 0], armR: [-1.16, 0.1, 0.4], armL: [-0.35, -0.12, -0.18], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0.02 }],
        [4.2, { ...base, armR: [-0.62, 0.18, 0.25], neck: [0.02, -0.05, 0] }],
        [6.0, { ...base, armR: [-0.32, 0.1, 0.2], neck: [0.04, -0.1, 0], hips: [0.02, 0.04, 0] }],
        [7.4, { ...base, armR: [-0.22, 0.12, 0.2], neck: [0.05, -0.08, 0] }],
        [9.6, { hips: [0.0, 0.07, 0.02], neck: [0.04, 0.06, 0], armR: [-0.92, 0.22, 0.42], armL: [-0.18, -0.1, -0.2], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0.03 }],
        [10.6, { hips: [0.0, 0.07, 0.02], neck: [0.02, 0.02, 0], armR: [-0.75, 0.3, 0.32], armL: [-0.12, -0.08, -0.18], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0.03 }],
        [11.8, { hips: [0.0, 0.06, 0.02], neck: [0.03, -0.03, 0], armR: [-1.0, 0.28, 0.38], armL: [-0.3, -0.1, -0.2], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0.02 }],
        [13.4, { ...base, armR: [-0.3, 0.08, 0.18], neck: [0.02, -0.12, 0] }],
        [15.0, { ...base, armR: [0.04, 0, 0.08], neck: [0.03, -0.14, 0] }],
        [16.0, { ...base, neck: [0.04, -0.14, 0] }],
      ]);
      cp.neck = [(cp.neck?.[0] ?? 0) + Math.sin(t * 1.1) * 0.01, (cp.neck?.[1] ?? 0) + Math.sin(t * 0.55) * 0.02, 0];
      if (t > 9.4 && t < 12.4) cp.armR = [(cp.armR?.[0] ?? 0) + Math.sin(t * 5.6) * 0.06, cp.armR?.[1] ?? 0, cp.armR?.[2] ?? 0];
      applyPose(set.collector, cp);

      const zb: Pose = { hips: [0.0, 0.05, 0], neck: [0.02, -0.1, 0], armR: [0.26, 0, 0.12], armL: [0.26, 0, -0.12], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 };
      const phoneHold: Pose = { hips: [0.01, 0.06, 0], neck: [0.12, -0.06, 0], armR: [-1.08, 0.16, 0.2], armL: [0.26, 0, -0.12], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 };
      const zp = poseAt(t, [
        [0.0, zb],
        [3.2, { ...zb, neck: [0.04, -0.08, 0] }],
        [6.4, { ...zb, neck: [0.02, -0.1, 0] }],
        [7.0, { ...zb, armR: [-0.62, 0.2, 0.25], neck: [0.1, -0.08, 0] }],
        [7.6, phoneHold],
        [9.6, { ...phoneHold, armR: [-1.04, 0.16, 0.2] }],
        [10.3, { ...phoneHold, neck: [-0.02, -0.15, 0] }],
        [12.2, { ...phoneHold, armR: [-0.86, 0.12, 0.2], neck: [0.0, -0.13, 0] }],
        [13.6, { hips: [0.0, 0.05, 0], neck: [0.0, -0.16, 0], armR: [-0.62, 0.06, 0.16], armL: [0.26, 0, -0.12], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [14.3, { hips: [-0.02, 0.04, 0], neck: [0.0, -0.18, 0], armR: [-0.46, 0.04, 0.14], armL: [0.26, 0, -0.12], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [15.2, { hips: [0.02, 0.04, 0], neck: [0.0, -0.18, 0], armR: [-0.44, 0.04, 0.14], armL: [0.26, 0, -0.12], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
        [16.0, { hips: [0.04, 0.04, 0], neck: [0.0, -0.18, 0], armR: [-0.42, 0.04, 0.14], armL: [0.26, 0, -0.12], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 }],
      ]);
      applyPose(set.zhang, zp);

      const px = keyframes(t, [[0, 4.0], [6.0, 3.82], [13.8, 2.14], [16, 2.08]]);
      const py = keyframes(t, [[0, 1.52], [6.0, 1.5], [13.8, 1.58], [16, 1.58]]);
      const pz = keyframes(t, [[0, -0.08], [6.0, 0.02], [13.8, -1.66], [16, -1.72]]);
      const lx = keyframes(t, [[0, 1.52], [6.0, 1.46], [13.8, 0.58], [16, 0.58]]);
      const ly = keyframes(t, [[0, 1.43], [6.0, 1.44], [13.8, 1.61], [16, 1.61]]);
      const lz = keyframes(t, [[0, -2.0], [6.0, -1.96], [13.8, -0.72], [16, -0.72]]);
      const fv = keyframes(t, [[0, 42], [6.0, 40], [13.8, 29.5], [16, 28.5]]);
      setCamera(c.camera, fv, [px, py + Math.sin(localTime * 0.55) * 0.012, pz], [lx, ly, lz]);
      c.overlay.setFade(smooth(seg(t, 15.3, 16.0)));
      showLoc(c, "price", t, 3.2, 0.4);
    },
  };
}


/* ————————————————————————————————————————————————————————————————
   ACT II — 增援未来
   ———————————————————————————————————————————————————————————————— */

function elevatorShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "elevator",
    ...SHOTS.elevator,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("elevator");
    },
    update: ({ context: c, time, localTime, progress }) => {
      const o = c.orbit;
      o.configureBackdrop({
        earthPos: ELEVATOR_EARTH_CENTER,
        earthScale: 1.0,
        earthRotY: 1.55 + time * 0.0038,
        earthRotZ: 0.16,
        sunPos: new THREE.Vector3(24.0, 13.0, -82),
        sunScale: 0.9,
        sunLightPos: [22, 14, 18],
        sunColor: 0xffb377,
        sunIntensity: 3.3,
        fillIntensity: 0.8,
        hemiIntensity: 0.42,
        sunGlow: true,
        rim: "off",
      });
      o.updateEnvironment(time);
      const e = easeInOut(progress);
      const pos = v3([9.9, 5.9, 23.2], [7.2, 6.6, 19.6], e);
      pos[1] += Math.sin(localTime * 0.5) * 0.035;
      pos[0] += Math.sin(localTime * 0.35) * 0.04;
      const look = v3([0.4, 8.7, -12.0], [0.2, 10.4, -11.5], e);
      setCamera(c.camera, 52 - e * 2, pos, look);
      c.overlay.setFade(1 - smooth(seg(localTime, 0.0, 0.95)));
      showLoc(c, "elevator", localTime, 5.0, 0.55);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function shipyardShot(ctx: FilmContext): Shot<FilmContext> {
  const chapter = { kicker: "第二阶段", main: "增援未来", sub: "REINFORCE THE FUTURE", credit: "", chapter: true };
  return {
    id: "shipyard",
    ...SHOTS.shipyard,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("shipyard");
    },
    update: ({ context: c, time, localTime, progress }) => {
      const o = c.orbit;
      o.configureBackdrop({
        earthPos: SHIPYARD_EARTH_CENTER,
        earthScale: 1.0,
        earthRotY: 2.3 + time * 0.003,
        earthRotZ: 0.12,
        sunPos: new THREE.Vector3(27, 14.5, -78),
        sunScale: 1.02,
        sunLightPos: [22, 14, 16],
        sunColor: 0xffb377,
        sunIntensity: 3.4,
        fillIntensity: 0.88,
        hemiIntensity: 0.46,
        sunGlow: true,
        rim: "off",
      });
      o.updateEnvironment(time);
      const e = easeInOut(progress);
      const pos = v3([12.9, 8.9, 15.0], [10.2, 7.7, 11.8], e);
      pos[0] += Math.sin(localTime * 0.4) * 0.05;
      const look = v3([0, 6.9, -22.0], [0, 7.2, -22.2], e);
      setCamera(c.camera, 44 - e * 2, pos, look);
      c.overlay.setFade(0);
      showLoc(c, "shipyard", localTime, 4.2, 0.25);
      c.overlay.setTitle({ ...chapter, opacity: windowEnv(localTime, 4.35, 9.55, 0.75, 0.8) });
      c.overlay.updateScope(null);
    },
  };
}

function briefingShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "briefing",
    ...SHOTS.briefing,
    enter: ({ context: c }) => {
      activateSet(c, "briefing", 0x04080d, 0x06101a, 0.014);
      resetOverlays(c);
      const set = c.briefing;
      set.zhang.root.position.set(1.45, 0, -2.65);
      set.zhang.root.rotation.y = -0.12;
      set.chang.root.position.set(-2.2, 0, -2.72);
      set.chang.root.rotation.y = 0.16;
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime;
      const set = c.briefing;
      set.update(time);

      // background officers at ease
      set.officers.forEach((f, i) => {
        const b = Math.sin(time * 1.2 + i * 0.8);
        applyPose(f, { hips: [0, 0.02 * Math.sin(time * 0.4 + i), 0], neck: [0.02, Math.sin(time * 0.3 + i) * 0.06, 0], armR: [0.26, 0, 0.12], armL: [0.26, 0, -0.12], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: b * 0.04 });
      });

      const base: Pose = { hips: [0, 0.03, 0], neck: [0.02, -0.05, 0], armR: [0.06, 0, 0.08], armL: [0.06, 0, -0.08], legR: [0, 0, 0.03], legL: [0, 0, -0.03], lift: 0 };
      const chang = poseAt(t, [
        [0.0, base],
        [1.0, { ...base, armR: [-0.82, 0.22, 0.3], neck: [0.03, -0.1, 0] }],
        [2.7, { ...base, armR: [-0.95, 0.18, 0.4], neck: [0.02, -0.08, 0] }],
        [4.1, { ...base, armR: [-0.86, 0.16, 0.38], neck: [0.02, -0.06, 0] }],
        [5.5, { ...base, armR: [-0.3, 0.08, 0.18], armL: [0.06, 0, -0.08] }],
        [6.9, { ...base, armR: [0.28, 0, 0.12], armL: [0.28, 0, -0.12], neck: [0.02, 0.22, 0] }],
        [9.2, { ...base, armR: [0.28, 0, 0.12], armL: [0.28, 0, -0.12], neck: [0.05, 0.2, 0] }],
        [12.8, { ...base, armR: [0.28, 0, 0.12], armL: [0.28, 0, -0.12], neck: [0.04, 0.18, 0] }],
        [14.4, { ...base, armR: [0.1, 0, 0.1], armL: [0.1, 0, -0.1], neck: [0.0, 0.05, 0] }],
        [16.6, { ...base, armR: [0.06, 0, 0.08], armL: [0.06, 0, -0.08], neck: [-0.03, 0.08, 0] }],
        [18.4, { ...base, neck: [-0.02, 0.1, 0] }],
      ]);
      chang.neck = [(chang.neck?.[0] ?? 0) + Math.sin(t * 1.1) * 0.012, (chang.neck?.[1] ?? 0) + Math.sin(t * 0.5) * 0.02, 0];
      applyPose(set.chang, chang);

      const zhang = poseAt(t, [
        [0.0, { ...base, armR: [0.22, 0, 0.12], armL: [0.22, 0, -0.12], neck: [0.02, -0.08, 0] }],
        [4.2, { ...base, armR: [0.22, 0, 0.12], armL: [0.22, 0, -0.12], neck: [0.03, -0.1, 0] }],
        [6.7, { ...base, armR: [0.22, 0, 0.12], armL: [0.22, 0, -0.12], hips: [0.04, 0.02, 0], neck: [0.03, -0.12, 0] }],
        [9.5, { ...base, hips: [0.07, 0.02, 0], neck: [0.02, -0.12, 0], armR: [-0.55, 0.18, 0.26], armL: [0.24, 0, -0.12] }],
        [10.4, { ...base, hips: [0.07, 0.03, 0], neck: [0.02, -0.1, 0], armR: [-1.04, 0.22, 0.32], armL: [0.24, 0, -0.12] }],
        [11.5, { ...base, hips: [0.06, 0.03, 0], neck: [0.02, -0.08, 0], armR: [-1.1, 0.16, 0.34], armL: [0.22, 0, -0.12] }],
        [12.7, { ...base, hips: [0.03, 0.02, 0], neck: [0.02, -0.06, 0], armR: [-0.42, 0.1, 0.2], armL: [0.22, 0, -0.12] }],
        [13.8, { ...base, armR: [0.1, 0, 0.12], armL: [0.22, 0, -0.12], neck: [0.02, 0.24, 0] }],
        [15.2, { ...base, armR: [0.22, 0, 0.12], armL: [0.22, 0, -0.12], neck: [-0.02, 0.24, 0], hips: [0.0, -0.02, 0] }],
        [16.9, { ...base, armR: [0.22, 0, 0.12], armL: [0.22, 0, -0.12], neck: [0.02, 0.08, 0] }],
        [18.4, { ...base, armR: [0.24, 0, 0.12], armL: [0.24, 0, -0.12], neck: [0.02, 0.03, 0] }],
      ]);
      zhang.neck = [(zhang.neck?.[0] ?? 0) + Math.sin(t * 1.15 + 0.6) * 0.012, (zhang.neck?.[1] ?? 0) + Math.sin(t * 0.55) * 0.018, 0];
      applyPose(set.zhang, zhang);

      const e = easeInOut(progress);
      const pos = v3([0.72, 2.02, 5.85], [0.3, 1.62, 3.95], e);
      pos[1] += Math.sin(localTime * 0.45) * 0.022;
      const look = v3([0.02, 1.5, -2.42], [0.12, 1.56, -2.34], e);
      setCamera(c.camera, 39 - e * 5, pos, look);
      c.overlay.setFade(1 - smooth(seg(localTime, 0.0, 0.7)));
      showLoc(c, "briefing", t, 4.6, 0.5);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function officersShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "officers",
    ...SHOTS.officers,
    enter: ({ context: c }) => {
      activateSet(c, "hall", 0x060c14, 0x0a1420, 0.012);
      resetOverlays(c);
    },
    update: ({ context: c, time, localTime, progress }) => {
      c.hall.update(time, undefined, true);
      const e = easeInOut(progress);
      const pos = v3([-0.15, 1.74, 7.1], [0.48, 1.5, 5.95], e);
      pos[1] += Math.sin(localTime * 0.45) * 0.02;
      const look = v3([-0.15, 1.3, -2.25], [0.3, 1.3, -2.1], e);
      setCamera(c.camera, 46 - e * 4, pos, look);
      c.overlay.setFade(1 - smooth(seg(localTime, 0.0, 0.5)));
      showLoc(c, "officers", localTime, 5.0, 0.45);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

/* ————————————————————————————————————————————————————————————————
   ACT III — 三十六颗子弹
   ———————————————————————————————————————————————————————————————— */

function workshopWideShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "workshop-wide",
    ...SHOTS.workshopWide,
    enter: ({ context: c }) => {
      activateSet(c, "workshop", 0x070c12, 0x0b131c, 0.014);
      resetOverlays(c);
      c.workshop.setRodCount(0);
      c.workshop.showSpecialTool(false);
      c.basement.zhang.anchors.handL.children[0].visible = false;
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime;
      const set = c.workshop;
      set.update(time);
      set.setRodCount(0);
      set.showSpecialTool(false);
      // Zhang at the operator console
      const z = c.workshop.zhang;
      z.root.position.set(2.24, 0, 0.64);
      z.root.rotation.y = -2.25;
      const tap = Math.sin(t * 3.1) * 0.035 + Math.sin(t * 7.3) * 0.015;
      let zp: Pose = {
        hips: [0.06, -0.12, 0],
        neck: [0.12, 0.12 + Math.sin(t * 0.7) * 0.05, 0],
        armR: [-1.04 + tap, -0.18, 0.1],
        armL: [-0.86 + Math.sin(t * 2.6 + 1) * 0.03, 0.24, -0.08],
        legR: [-0.03, 0, 0.05],
        legL: [0.03, 0, -0.05],
        lift: 0,
      };
      if (t > 8.0 && t < 11.0) {
        // watches the cut, head tilts
        zp = { ...zp, neck: [0.1, -0.08, 0.05] };
      }
      applyPose(z, zp);

      const e = easeInOut(progress);
      const pos = v3([4.78, 2.55, 5.1], [3.32, 1.98, 3.55], e);
      pos[1] += Math.sin(localTime * 0.42) * 0.025;
      pos[0] += Math.sin(localTime * 0.37) * 0.04;
      const look = v3([-0.25, 1.5, -0.95], [-0.08, 1.3, -1.0], e);
      setCamera(c.camera, 42 - e * 3.5, pos, look);
      c.overlay.setFade(1 - smooth(seg(localTime, 0.0, 0.7)));
      showLoc(c, "workshopWide", t, 4.8, 0.5);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function workshopCloseShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "workshop-close",
    ...SHOTS.workshopClose,
    enter: ({ context: c }) => {
      activateSet(c, "workshop", 0x070c12, 0x0b131c, 0.014);
      resetOverlays(c);
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime;
      const set = c.workshop;
      set.update(time);
      set.setRodCount(Math.min(36, Math.floor(36 * seg(time, 158.2, 173.0))));
      set.showSpecialTool(time >= 176.15);

      // Zhang stands beside the tray cart, gathering shavings and setting the tool down
      const z = set.zhang;
      z.root.position.set(1.99, 0, 1.1);
      z.root.rotation.y = -1.22;
      const gather = windowEnv(t, 10.0, 13.4, 0.5, 0.5);
      const zb: Pose = {
        hips: [0.12 + gather * 0.08, 0.16, 0],
        neck: [0.24 + gather * 0.04, -0.12, 0],
        armR: [-0.82 - gather * (0.12 + 0.06 * Math.sin(t * 4.2)), 0.2, 0.14],
        armL: [-0.32 - gather * 0.1, 0.14, -0.12],
        legR: [-0.04, 0, 0.04],
        legL: [0.03, 0, -0.04],
        lift: Math.sin(t * 1.6) * 0.03,
      };
      applyPose(z, zb);

      // A: close on the tool turning down the meteorite rod
      const eA = easeInOut(seg(t, 0.0, 5.0));
      const cutWorldX = (tt: number) => {
        const prog = tt < 154.3 ? 0.02 : tt < 160.2 ? 0.02 + 0.34 * clamp01((tt - 154.3) / 5.9) : tt < 161.0 ? 0.36 : tt < 166.8 ? 0.36 + 0.33 * clamp01((tt - 161.0) / 5.8) : tt < 167.44 ? 0.69 : 0.69 + 0.28 * clamp01((tt - 167.44) / 5.46);
        return -0.62 + 0.08 + 0.84 * prog;
      };
      const posA = v3([-1.12, 1.8, 1.06], [-0.66, 1.7, 0.88], eA);
      const lookA: V3 = [cutWorldX(time) - 0.05, 1.43, -0.84];
      const posB: V3 = [1.78, 1.66, 2.46];
      const lookB: V3 = [1.06, 0.99, 1.3];
      const posC: V3 = [1.5, 1.51, 2.22];
      const lookC: V3 = [1.04, 0.94, 1.25];
      let pos: V3;
      let look: V3;
      let fov = 32;
      if (t < 5.0) {
        pos = posA;
        look = lookA;
        fov = 31 + eA * 1.2;
      } else if (t < 10.0) {
        const k = easeInOut(seg(t, 5.0, 10.0));
        pos = v3([-0.66, 1.7, 0.88], posB, k);
        look = v3([cutWorldX(169.0) - 0.05, 1.43, -0.84], lookB, k);
        fov = lerp(32.2, 32.4, k);
      } else {
        const k = easeInOut(seg(t, 10.0, 14.0));
        pos = v3(posB, posC, k);
        look = v3(lookB, lookC, k);
        fov = lerp(32.2, 31.0, k);
      }
      pos[1] += Math.sin(localTime * 0.5) * 0.012;
      setCamera(c.camera, fov, pos, look);
      c.overlay.setFade(0);
      showLoc(c, "workshopClose", t, 3.8, 0.45);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function basementAssembleShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "basement-assemble",
    ...SHOTS.basementAssemble,
    enter: ({ context: c }) => {
      activateSet(c, "basement", 0x070504, 0x0d0906, 0.02);
      resetOverlays(c);
      const set = c.basement;
      set.setBundle({ open: 0, holes: 0, embedded: false, fragments: false });
      set.knifeAnim.visible = false;
      set.pistol.group.visible = false;
      set.zhang.root.position.set(-0.1, 0, -0.44);
      set.zhang.root.rotation.y = Math.PI - 0.12;
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime;
      const set = c.basement;
      set.update(time);
      set.setBundle({ open: 0, holes: 0, embedded: false, fragments: false });
      set.pistol.group.visible = false;
      set.spareMag.visible = t < 1.4 || t > 22.2;
      const z = set.zhang;
      z.root.position.set(-0.1 + Math.sin(t * 0.6) * 0.025, 0, -0.44);
      z.root.rotation.y = Math.PI - 0.12 + 0.06 * Math.sin(t * 0.35);
      const workA = Math.sin(t * 2.6) * 0.06;
      const workB = Math.sin(t * 2.1 + 1.3) * 0.07;
      const loaded = smooth(seg(t, 21.0, 23.2));
      const zp: Pose = {
        hips: [0.32 - loaded * 0.1, -0.12 + 0.05 * Math.sin(t * 0.5), 0],
        neck: [0.26 + workA * 0.25, -0.16 + Math.sin(t * 0.4) * 0.08, 0],
        armR: [-1.02 + workA, 0.34 + workB * 0.5 + loaded * 0.2, 0.14],
        armL: [-0.88 + workB, -0.16 + workA * 0.4, -0.2],
        legR: [-0.05, 0, 0.07],
        legL: [0.04, 0, -0.07],
        lift: -0.1 + Math.sin(t * 1.8) * 0.03,
      };
      applyPose(z, zp);

      const e = easeInOut(progress);
      const pos = v3([-1.75, 1.43, 0.12], [-1.28, 1.48, 0.38], e);
      pos[1] += Math.sin(localTime * 0.55) * 0.015;
      pos[0] += Math.sin(localTime * 0.4) * 0.02;
      const look = v3([-0.92, 1.0, -1.58], [-0.88, 1.0, -1.56], e);
      setCamera(c.camera, 30 + e * 1.5, pos, look);
      c.overlay.setFade(1 - smooth(seg(localTime, 0.0, 0.75)));
      showLoc(c, "basementAssemble", t, 4.6, 0.5);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function basementTestShot(ctx: FilmContext): Shot<FilmContext> {
  const shotTimes = [210.6, 212.5, 214.4, 216.3];
  return {
    id: "basement-test",
    ...SHOTS.basementTest,
    enter: ({ context: c }) => {
      activateSet(c, "basement", 0x070504, 0x0d0906, 0.02);
      resetOverlays(c);
      const set = c.basement;
      set.zhang.root.position.set(-0.62, 0, 0.32);
      set.zhang.root.rotation.y = 2.34;
      set.pistol.group.visible = true;
      set.pistol.scope.visible = false;
      set.flashLight.intensity = 0;
      set.spareMag.visible = false;
      set.knifeAnim.visible = false;
    },
    update: ({ context: c, time, localTime }) => {
      const t = localTime;
      const set = c.basement;
      const z = set.zhang;
      set.update(time);
      let holes = 0;
      for (const st of shotTimes) if (time >= st - 0.02) holes++;
      if (time >= 216.56) holes = 5;
      set.setBundle({ open: 0, holes, embedded: false, fragments: false });
      z.root.position.set(-0.62, 0, 0.32);
      z.root.rotation.y = 2.34;

      const ready: Pose = {
        hips: [0.06, -0.05, 0],
        neck: [0.2, 0.08, 0],
        armR: [-1.15, 0.12, 0.1],
        armL: [-1.26, -0.34, -0.44],
        legR: [-0.04, 0, 0.06],
        legL: [0.04, 0, -0.06],
        lift: 0,
      };
      const aimPose: Pose = {
        hips: [0.02, -0.06, 0],
        neck: [0.1, 0.02, 0],
        armR: [-1.515, 0.02, 0.09],
        armL: [-1.43, 0.24, -0.22],
        legR: [-0.08, 0, 0.07],
        legL: [0.06, 0, -0.07],
        lift: 0,
      };
      let p = poseAt(t, [
        [0.0, ready],
        [1.35, ready],
        [1.75, { ...ready, armL: [-1.32, -0.38, -0.28], armR: [-1.1, 0.12, 0.12], neck: [0.22, 0.05, 0] }],
        [2.15, ready],
        [2.45, { ...ready, armL: [-1.05, -0.42, -0.42], armR: [-1.12, 0.04, 0.15], neck: [0.18, 0.02, 0] }],
        [2.8, { ...ready, armL: [-1.3, -0.36, -0.24], armR: [-1.08, 0.08, 0.12] }],
        [3.25, ready],
        [4.7, ready],
        [6.3, aimPose],
        [8.6, aimPose],
        [14.3, aimPose],
        [15.9, { ...aimPose, armR: [-1.43, 0.03, 0.1], armL: [-1.31, 0.24, -0.22], neck: [0.13, 0.02, 0] }],
        [18.0, { ...aimPose, armR: [-1.38, 0.03, 0.1], armL: [-1.24, 0.22, -0.2], neck: [0.15, 0.02, 0] }],
      ]);
      // recoil impulse
      let recoil = 0;
      for (const st of shotTimes) {
        if (time >= st) recoil = Math.max(recoil, Math.exp(-(time - st) * 20) * (1 - Math.exp(-(time - st) * 220)));
      }
      if (recoil > 0.002) {
        p = { ...p, hips: [(p.hips?.[0] ?? 0) - recoil * 0.05, p.hips?.[1] ?? 0, p.hips?.[2] ?? 0], neck: [(p.neck?.[0] ?? 0) - recoil * 0.05, p.neck?.[1] ?? 0, p.neck?.[2] ?? 0], armR: [(p.armR?.[0] ?? 0) - recoil * 0.09, p.armR?.[1] ?? 0, p.armR?.[2] ?? 0], armL: [(p.armL?.[0] ?? 0) - recoil * 0.07, p.armL?.[1] ?? 0, p.armL?.[2] ?? 0] };
      }
      applyPose(z, p);

      // muzzle flash & room light
      let flash = 0;
      let flashSeed = 0;
      shotTimes.forEach((st, i) => {
        const f = pulse(time, st + 0.012, 0.01, 0.085);
        if (f > flash) {
          flash = f;
          flashSeed = i + 1;
        }
      });
      const flicker = 0.82 + 0.18 * Math.sin(time * 173) * Math.sin(time * 47);
      setPistolFlash(set.pistol, flash * flicker, flashSeed);
      set.group.updateMatrixWorld(true);
      const muzzle = set.pistol.group.localToWorld(new THREE.Vector3().copy(set.pistol.muzzle));
      set.flashLight.position.set(muzzle.x, muzzle.y + 0.05, muzzle.z);
      set.flashLight.intensity = flash * flicker * 18;

      // camera: begin close on the loading hands, pull back as the pistol comes up
      const px = keyframes(t, [[0, 2.28], [6.8, 2.24], [18, 2.16]]);
      const py = keyframes(t, [[0, 1.52], [6.8, 1.47], [18, 1.43]]);
      const pz = keyframes(t, [[0, 1.62], [6.8, 1.5], [18, 1.34]]);
      const lx = keyframes(t, [[0, 0.18], [6.8, 0.26], [18, 0.32]]);
      const ly = keyframes(t, [[0, 1.24], [6.8, 1.22], [18, 1.2]]);
      const lz = keyframes(t, [[0, -1.0], [6.8, -1.06], [18, -1.1]]);
      const fv = keyframes(t, [[0, 41], [6.8, 40], [18, 38.5]]);
      const shake = shotTimes.reduce((acc, st) => acc + (time >= st ? Math.exp(-(time - st) * 14) : 0), 0);
      const pos: V3 = [px + Math.sin(localTime * 0.7) * 0.01 + Math.sin(time * 67) * 0.018 * shake, py + Math.cos(localTime * 0.6) * 0.01 + Math.sin(time * 53 + 1) * 0.014 * shake, pz];
      const look: V3 = [lx, ly + Math.sin(time * 59) * 0.013 * shake, lz];
      setCamera(c.camera, fv, pos, look);
      c.overlay.setFade(0);
      showLoc(c, "basementTest", t, 4.2, 0.45);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function basementAftermathShot(ctx: FilmContext): Shot<FilmContext> {
  const cutTimes = [6.1, 6.45, 6.8, 7.15];
  return {
    id: "basement-aftermath",
    ...SHOTS.basementAftermath,
    enter: ({ context: c }) => {
      activateSet(c, "basement", 0x070504, 0x0d0906, 0.02);
      resetOverlays(c);
      const set = c.basement;
      set.pistol.group.visible = false;
      set.spareMag.visible = false;
      set.zhang.root.position.set(0.02, 0, 0.42);
      set.zhang.root.rotation.y = 2.45;
      set.flashLight.intensity = 0;
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime;
      const set = c.basement;
      set.update(time);
      set.pistol.group.visible = false;
      set.spareMag.visible = false;
      const openK = smooth(seg(t, 3.2, 4.9));
      set.setBundle({ open: openK, holes: 5, embedded: true, fragments: false });
      set.embeddedRods.forEach((r, i) => {
        r.visible = openK > 0.2 && t < cutTimes[i];
      });
      const fragK = easeOutCubic(seg(t, 7.35, 7.8));
      set.fragmentsGroup.visible = t >= 7.35;
      set.fragmentsGroup.scale.setScalar(0.35 + 0.65 * fragK);

      // knife
      const knife = set.knifeAnim;
      knife.visible = t > 5.25 && t < 8.05;
      if (knife.visible) {
        const kx = keyframes(t, [[5.25, 0.72], [6.1, 1.12], [6.8, 1.18], [7.3, 1.28], [7.6, 0.95], [8.05, 0.72]]);
        const ky = keyframes(t, [[5.25, 1.32], [6.1, 1.23], [6.8, 1.16], [7.3, 1.17], [7.6, 1.28], [8.05, 1.32]]);
        const kz = keyframes(t, [[5.25, -1.3], [6.1, -1.62], [6.8, -1.68], [7.3, -1.68], [7.6, -1.46], [8.05, -1.28]]);
        knife.position.set(kx, ky, kz);
        knife.rotation.set(-0.35 + 0.4 * Math.sin(t * 5.2), 0.2, -0.3 + 0.2 * Math.sin(t * 6.4));
      }

      // Zhang leans in to inspect, cuts, then straightens with the fragments
      const z = set.zhang;
      z.root.position.set(0.02, 0, 0.42);
      z.root.rotation.y = 2.45;
      const zp = poseAt(t, [
        [0.0, { hips: [0.16, 0.08, 0], neck: [0.22, 0.04, 0], armR: [-1.08, 0.22, 0.2], armL: [0.08, 0, -0.1], legR: [-0.04, 0, 0.06], legL: [0.04, 0, -0.06], lift: 0 }],
        [3.0, { hips: [0.14, 0.08, 0], neck: [0.2, 0.04, 0], armR: [-1.02, 0.2, 0.2], armL: [0.08, 0, -0.1], legR: [-0.04, 0, 0.06], legL: [0.04, 0, -0.06], lift: 0 }],
        [5.0, { hips: [0.2, 0.05, 0], neck: [0.26, 0.0, 0], armR: [-1.15, 0.22, 0.16], armL: [0.08, 0, -0.1], legR: [-0.04, 0, 0.06], legL: [0.04, 0, -0.06], lift: 0 }],
        [6.2, { hips: [0.24, 0.02, 0], neck: [0.28, -0.02, 0], armR: [-1.24, 0.22, 0.1], armL: [0.06, 0, -0.1], legR: [-0.04, 0, 0.06], legL: [0.04, 0, -0.06], lift: 0 }],
        [7.3, { hips: [0.24, 0.02, 0], neck: [0.28, -0.02, 0], armR: [-1.2, 0.2, 0.12], armL: [0.06, 0, -0.1], legR: [-0.04, 0, 0.06], legL: [0.04, 0, -0.06], lift: 0 }],
        [8.6, { hips: [0.12, 0.06, 0], neck: [0.2, 0.02, 0], armR: [-0.92, 0.18, 0.2], armL: [0.08, 0, -0.1], legR: [-0.04, 0, 0.06], legL: [0.04, 0, -0.06], lift: 0 }],
        [10.0, { hips: [0.05, 0.05, 0], neck: [0.14, 0.04, 0], armR: [-0.52, 0.12, 0.2], armL: [0.08, 0, -0.1], legR: [-0.02, 0, 0.05], legL: [0.02, 0, -0.05], lift: 0 }],
        [12.0, { hips: [0.03, 0.04, 0], neck: [0.1, 0.05, 0], armR: [-0.36, 0.1, 0.18], armL: [0.08, 0, -0.1], legR: [-0.02, 0, 0.05], legL: [0.02, 0, -0.05], lift: 0 }],
      ]);
      if (t > 6.0 && t < 7.3) zp.armR = [(zp.armR?.[0] ?? 0) + Math.sin(t * 8.5) * 0.06, zp.armR?.[1] ?? 0, zp.armR?.[2] ?? 0];
      applyPose(z, zp);

      const e = easeInOut(progress);
      const pos = v3([-0.04, 1.43, -0.32], [0.36, 1.35, -0.54], e);
      pos[1] += Math.sin(localTime * 0.5) * 0.01;
      const look = v3([1.2, 1.12, -1.72], [1.2, 1.03, -1.73], e);
      setCamera(c.camera, 32.5 - e * 1.8, pos, look);
      c.overlay.setFade(smooth(seg(t, 10.55, 11.55)));
      showLoc(c, "basementAftermath", t, 4.0, 0.45);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}


/* ————————————————————————————————————————————————————————————————
   ACT IV — 日落时分的合影
   ———————————————————————————————————————————————————————————————— */

const ORBIT_HOME = new THREE.Vector3(5.9, 5.08, 4.8);

function orbitBackdrop(c: FilmContext, time: number, sunY: number, opts: { rim?: "off" | "coda"; sunScale?: number; sunIntensity?: number; fill?: number } = {}): void {
  c.orbit.configureBackdrop({
    earthPos: ORBIT_EARTH_CENTER,
    earthScale: 1.0,
    earthRotY: 2.15 + time * 0.0034,
    earthRotZ: 0.16,
    sunPos: new THREE.Vector3(7.5, sunY, -58),
    sunScale: opts.sunScale ?? 0.92,
    sunLightPos: [18, 7, 25],
    sunColor: 0xffcf9f,
    sunIntensity: opts.sunIntensity ?? 2.55,
    fillIntensity: opts.fill ?? 1.3,
    hemiIntensity: 0.62,
    sunGlow: true,
    rim: opts.rim ?? "off",
  });
}

function orbitApproachShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "orbit-approach",
    ...SHOTS.orbitApproach,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("orbit");
      c.orbit.resetZhang(ORBIT_HOME, -2.74);
    },
    update: ({ context: c, time, localTime, progress }) => {
      const o = c.orbit;
      orbitBackdrop(c, time, 1.8);
      o.updateEnvironment(time);
      o.handScope.visible = false;
      o.pistol.group.visible = false;
      o.pistol.scope.visible = false;
      o.gloveProp.visible = false;
      o.setZhangGlove(false);
      o.firstBase.visible = false;

      // Zhang arrives from the direction of First Base and kills his jets
      const arrive = easeOutCubic(seg(localTime, 0.0, 2.7));
      const startOffset = new THREE.Vector3(3.0, 1.0, 4.9);
      const drift = new THREE.Vector3(Math.sin(time * 0.4) * 0.05, Math.sin(time * 0.33) * 0.05, Math.cos(time * 0.37) * 0.04);
      o.zhangFig.root.position.copy(ORBIT_HOME).addScaledVector(startOffset, 1 - arrive).add(drift);
      o.zhangFig.root.rotation.set(0, -2.74 + (1 - arrive) * 0.25, 0);
      const fp = float(time);
      fp.neck = [0.02 + Math.sin(time * 0.5) * 0.03, -0.12 + Math.sin(time * 0.3) * 0.1, 0];
      fp.armR = [-0.55 + Math.sin(time * 0.6) * 0.06, 0.08, 0.36];
      fp.armL = [-0.38 + Math.sin(time * 0.55 + 1) * 0.06, -0.05, -0.4];
      applyPose(o.zhangFig, fp);
      const jet = 0.85 * (1 - smooth(seg(localTime, 1.6, 2.7)));
      setThruster(o.zhangRig, jet, time);

      const e = easeInOut(progress);
      const pos = v3([14.2, 9.2, 26.6], [11.2, 8.0, 21.4], e);
      pos[1] += Math.sin(localTime * 0.4) * 0.04;
      const look = v3([-3.2, 6.3, -15.0], [-2.75, 6.8, -15.0], e);
      setCamera(c.camera, 44 - e * 2.5, pos, look);
      c.overlay.setFade(1 - smooth(seg(localTime, 0.0, 0.95)));
      showLoc(c, "orbitApproach", localTime, 5.4, 0.6);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function waitingShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "waiting",
    ...SHOTS.waiting,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("orbit");
      c.orbit.resetZhang(ORBIT_HOME, -2.74);
    },
    update: ({ context: c, time, localTime, progress }) => {
      const o = c.orbit;
      const sunY = lerp(3.0, -3.3, smooth(seg(localTime, 0.0, 13.7)));
      orbitBackdrop(c, time, sunY);
      o.updateEnvironment(time);
      o.firstBase.visible = false;
      o.pistol.group.visible = false;
      o.pistol.scope.visible = false;
      o.gloveProp.visible = false;
      o.handScope.visible = localTime >= 9.3;
      o.setZhangGlove(false);

      // Zhang floats, watches the sun go down, then lifts the scope to his visor
      const drift = new THREE.Vector3(Math.sin(time * 0.4) * 0.05, Math.sin(time * 0.33) * 0.05, Math.cos(time * 0.37) * 0.04);
      o.zhangFig.root.position.set(6.75, 5.08, 4.45).add(drift);
      const raise = easeInOut(seg(localTime, 8.7, 10.2));
      o.zhangFig.root.rotation.y = -2.2 + 0.06 * Math.sin(localTime * 0.22);
      const base = float(time);
      const scopePose: Pose = {
        hips: [-0.16, 0.06, 0.02],
        neck: [0.12, 0.02, 0.02],
        armR: [-2.0, 0.2, 0.34],
        armL: [-0.56, -0.08, -0.42],
        legR: [-0.36 + Math.sin(time * 0.5) * 0.06, 0, 0.12],
        legL: [-0.2 + Math.sin(time * 0.47 + 1) * 0.06, 0, -0.12],
        lift: Math.sin(time * 0.5) * 0.25,
      };
      const idlePose: Pose = {
        ...base,
        armR: [-0.55 + Math.sin(time * 0.6) * 0.05, 0.08, 0.36],
        armL: [-0.36 + Math.sin(time * 0.55 + 1) * 0.05, -0.05, -0.4],
      };
      const p = lerpPose(idlePose, scopePose, raise);
      // tiny searching motion once the scope is up
      if (raise > 0.6) {
        p.neck = [(p.neck?.[0] ?? 0) + Math.sin(localTime * 1.6) * 0.015, (p.neck?.[1] ?? 0) + Math.sin(localTime * 0.9) * 0.05, 0];
      }
      applyPose(o.zhangFig, p);
      setThruster(o.zhangRig, 0, time);

      const k = easeInOut(seg(localTime, 4.6, 13.3));
      const pos = v3([8.9, 6.45, 12.6], [7.2, 6.35, 9.9], k);
      pos[1] += Math.sin(localTime * 0.45) * 0.025;
      const look = v3([-1.7, 6.35, -11.0], [-1.1, 6.3, -10.4], k);
      setCamera(c.camera, 42 - k * 5.5, pos, look);
      c.overlay.setFade(0);
      showLoc(c, "waiting", localTime, 4.3, 0.45);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function targetBracketWorld(c: FilmContext, i: number): THREE.Vector3 {
  return c.orbit.targetPoints[i].clone().add(new THREE.Vector3(0, 0.18, 0.16));
}

function lineupShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "lineup",
    ...SHOTS.lineup,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("orbit");
      c.orbit.resetZhang(ORBIT_HOME, -2.74);
    },
    update: ({ context: c, time, localTime }) => {
      const o = c.orbit;
      orbitBackdrop(c, time, -2.45);
      o.updateEnvironment(time);
      o.handScope.visible = false;
      o.pistol.group.visible = false;
      o.gloveProp.visible = false;
      o.firstBase.visible = false;
      o.zhangFig.root.position.copy(ORBIT_HOME);
      applyPose(o.zhangFig, float(time));

      // scope POV, aimed left-of-centre at the Huanghe airlock
      const pos: V3 = [0.05 * Math.sin(localTime * 0.4), 6.36 + 0.02 * Math.sin(localTime * 0.33), 10.4 - localTime * 0.028];
      const look: V3 = [-2.05 + localTime * 0.02, 6.6, -10.0];
      setCamera(c.camera, 24.5, pos, look);

      const open = o.hatchOpenAmount(time);
      const clearCount = Math.max(0, Math.min(30, Math.floor((time - 263.9) / 0.052) + 1));
      const hatchBracket = { world: new THREE.Vector3(-7.82, 7.52, -27.0), camera: c.camera, label: "气闸 03", sub: open > 0.6 ? "OPEN" : "SEALED", locked: true, flash: open > 0.5 && open < 0.85, scale: 1.7 };
      c.overlay.updateScope({
        visible: true,
        mode: "光学瞄具 // ×8.0",
        sub: "黄河站 · 气闸舱 03",
        state: open > 0.05 ? "OBSERVE / BREACH" : "OBSERVE",
        clock: `T+00:${String(Math.floor(time - 258)).padStart(2, "0")}`,
        extra: `面罩透明 ${clearCount} / 30 · 真空`,
        timer: "",
        timerLabel: open > 0.05 ? "气闸开启" : "等待出舱",
        brackets: localTime < 4.7 ? [hatchBracket] : [],
        status: "同步轨道 · 光学观测 · 静默",
      });
      c.overlay.setFade(1 - smooth(seg(localTime, 0.0, 0.4)));
      c.overlay.setTitle(null);
      c.overlay.setLocation("", 0);
    },
  };
}

function targetsShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "targets",
    ...SHOTS.targets,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("orbit");
      c.orbit.resetZhang(ORBIT_HOME, -2.74);
    },
    update: ({ context: c, time, localTime, progress }) => {
      const o = c.orbit;
      orbitBackdrop(c, time, -2.85);
      o.updateEnvironment(time);
      o.handScope.visible = false;
      o.pistol.group.visible = false;
      o.gloveProp.visible = false;
      o.firstBase.visible = false;
      o.zhangFig.root.position.copy(ORBIT_HOME);
      applyPose(o.zhangFig, float(time));

      const e = easeInOut(progress);
      const pos: V3 = [0, 6.32, 10.3 - e * 0.75];
      const look: V3 = [0, 5.9, -8.85];
      setCamera(c.camera, 19.7 - e * 0.7, pos, look);

      const lockTimes = [7.9, 8.35, 8.8];
      const locks = lockTimes.map((x) => localTime >= x);
      const count = locks.filter(Boolean).length;
      const brackets = [0, 1, 2].map((i) => ({
        world: targetBracketWorld(c, i),
        camera: c.camera,
        label: `目标 0${i + 1}`,
        sub: localTime >= lockTimes[i] ? "已锁定 · 5.0 km" : "",
        visible: locks[i],
        locked: true,
        flash: localTime >= lockTimes[i] && localTime < lockTimes[i] + 0.22,
        scale: 1.72,
      }));
      c.overlay.updateScope({
        visible: true,
        mode: "光学瞄具 // ×8.0",
        sub: "黄河站 · 合影队列",
        state: localTime < 7.85 ? "ANALYZE" : localTime < 8.8 ? "TRACKING" : "TARGET LOCK",
        clock: "T+00:10",
        extra: `目标识别：${count} / 3 · 面罩透明`,
        timer: "",
        timerLabel: "前排正中",
        targets: [0, 1, 2].map((i) => ({ label: `目标 0${i + 1} · 前排`, status: locks[i] ? "LOCKED" : "ANALYZE", locked: locks[i] })),
        brackets,
        status: "同步轨道 · 光学识别 · 静默",
      });
      c.overlay.setFade(0);
      c.overlay.setTitle(null);
      c.overlay.setLocation("", 0);
    },
  };
}

function prepShot(ctx: FilmContext): Shot<FilmContext> {
  const GL_START = new THREE.Vector3(5.7, 6.24, 5.34);
  const GL_VEL = new THREE.Vector3(0.24, 0.16, 0.28);
  const gloveAt = (time: number, out: THREE.Vector3): THREE.Vector3 => {
    const age = time - 283.35;
    return out.copy(GL_START).addScaledVector(GL_VEL, age).add(new THREE.Vector3(Math.sin(age * 0.8) * 0.05, Math.sin(age * 0.6 + 1) * 0.04, Math.cos(age * 0.7) * 0.04));
  };
  return {
    id: "prep",
    ...SHOTS.prep,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("orbit");
      c.orbit.resetZhang(ORBIT_HOME, 0.2);
    },
    update: ({ context: c, time, localTime, progress }) => {
      const o = c.orbit;
      orbitBackdrop(c, time, -3.05);
      o.updateEnvironment(time);
      o.firstBase.visible = false;

      const t = localTime; // 282..292
      const bob = new THREE.Vector3(Math.sin(time * 0.42) * 0.03, Math.sin(time * 0.6) * 0.03, Math.cos(time * 0.34) * 0.025);
      o.zhangFig.root.position.copy(ORBIT_HOME).add(bob);
      const turn = easeInOut(seg(t, 6.1, 7.6));
      o.zhangFig.root.rotation.set(0, lerp(0.2, -0.55, turn), 0);

      // prop state
      const gloveRemoved = t >= 1.35;
      o.setZhangGlove(gloveRemoved);
      const drawn = t >= 3.3;
      o.handScope.visible = !drawn;
      o.pistol.group.visible = drawn;
      o.gloveProp.visible = gloveRemoved;
      if (gloveRemoved) {
        gloveAt(time, o.gloveProp.position);
        const age = time - 283.35;
        o.gloveProp.rotation.set(0.2 + age * 0.28, 0.5 + age * 0.34, 0.3 * Math.sin(age * 0.5));
      }
      for (const m of o.spareMags) m.visible = false;
      if (drawn) {
        const inst = smooth(seg(t, 5.45, 5.95));
        setScopeInstall(o.pistol, inst, 1);
        if (inst <= 0.001) o.pistol.scope.visible = true;
      } else {
        o.pistol.scope.visible = false;
      }
      setPistolFlash(o.pistol, 0, 0);

      const ready: Pose = { hips: [-0.02, 0.02, 0], neck: [0.1, -0.06, 0], armR: [-0.95, 0.03, 0.34], armL: [-0.8, 0.26, -0.46], legR: [-0.2, 0, 0.12], legL: [-0.05, 0, -0.12], lift: Math.sin(time * 0.7) * 0.12 };
      const twist: Pose = { hips: [-0.03, 0.05, 0], neck: [0.14, 0.1, 0], armR: [-0.92, 0.02, 0.32], armL: [-1.08, 0.36, -0.5], legR: [-0.22, 0, 0.12], legL: [-0.04, 0, -0.12], lift: Math.sin(time * 0.7) * 0.1 };
      const reachHip: Pose = { hips: [0.04, -0.12, 0], neck: [0.16, -0.12, 0], armR: [0.16, -0.22, 0.34], armL: [-0.34, 0.14, -0.3], legR: [-0.16, 0, 0.1], legL: [-0.03, 0, -0.1], lift: 0 };
      const drawHold: Pose = { hips: [-0.02, 0.03, 0], neck: [0.12, 0.04, 0], armR: [-1.08, -0.02, 0.24], armL: [-0.86, 0.28, -0.4], legR: [-0.2, 0, 0.12], legL: [-0.05, 0, -0.12], lift: Math.sin(time * 0.7) * 0.1 };
      const scopePrep: Pose = { hips: [-0.02, 0.03, 0], neck: [0.13, 0.06, 0], armR: [-1.1, -0.02, 0.24], armL: [-1.22, 0.38, -0.32], legR: [-0.2, 0, 0.12], legL: [-0.05, 0, -0.12], lift: Math.sin(time * 0.7) * 0.1 };
      const scopeReady: Pose = { hips: [-0.02, 0.03, 0], neck: [0.12, 0.05, 0], armR: [-1.06, -0.02, 0.22], armL: [-0.96, 0.3, -0.36], legR: [-0.2, 0, 0.12], legL: [-0.05, 0, -0.12], lift: Math.sin(time * 0.7) * 0.1 };
      const aimHold: Pose = { hips: [-0.04, 0.01, 0], neck: [0.03, 0.03, 0], armR: [-1.545, 0.02, 0.09], armL: [-1.43, 0.25, -0.23], legR: [-0.2, 0, 0.12], legL: [-0.06, 0, -0.12], lift: Math.sin(time * 0.7) * 0.1 };
      let p = poseAt(t, [
        [0.0, ready],
        [0.85, ready],
        [1.25, twist],
        [1.55, ready],
        [1.8, ready],
        [2.7, reachHip],
        [3.3, drawHold],
        [4.4, drawHold],
        [5.3, scopePrep],
        [5.95, scopeReady],
        [6.15, scopeReady],
        [7.6, aimHold],
        [8.4, aimHold],
        [10.0, aimHold],
      ]);
      // ring twisting tremor, scope seating nudge
      if (t > 0.9 && t < 1.35) p.armL = [(p.armL?.[0] ?? 0) + Math.sin(t * 22) * 0.05, (p.armL?.[1] ?? 0) + Math.sin(t * 16) * 0.06, p.armL?.[2] ?? 0];
      if (t > 5.45 && t < 5.95) p.armL = [(p.armL?.[0] ?? 0) + Math.sin(t * 14) * 0.025, p.armL?.[1] ?? 0, p.armL?.[2] ?? 0];
      applyPose(o.zhangFig, p);
      setThruster(o.zhangRig, 0, time);
      o.setAllBulletsVisible(false);

      const e = easeInOut(progress);
      const pos = v3([8.95, 6.05, 10.35], [8.25, 5.98, 10.0], e);
      pos[1] += Math.sin(localTime * 0.45) * 0.02;
      const look = v3([5.72, 5.95, 4.82], [5.62, 6.0, 4.86], e);
      setCamera(c.camera, 35.5 - e * 2, pos, look);
      c.overlay.setFade(0);
      showLoc(c, "prep", localTime, 4.2, 0.45);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function fireShot(ctx: FilmContext): Shot<FilmContext> {
  const originVec = new THREE.Vector3();
  return {
    id: "fire",
    ...SHOTS.fire,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("orbit");
      c.orbit.resetZhang(ORBIT_HOME, -2.75);
      c.orbit.setZhangGlove(true);
      c.orbit.handScope.visible = false;
      c.orbit.pistol.group.visible = true;
      c.orbit.pistol.scope.visible = true;
      setScopeInstall(c.orbit.pistol, 1, 1);
      c.orbit.gloveProp.visible = false;
      for (const m of c.orbit.spareMags) m.visible = false;
    },
    update: ({ context: c, time, localTime, progress }) => {
      const o = c.orbit;
      orbitBackdrop(c, time, -3.15);
      o.updateEnvironment(time);
      o.setZhangGlove(true);
      o.handScope.visible = false;
      o.pistol.group.visible = true;
      o.pistol.scope.visible = true;
      setScopeInstall(o.pistol, 1, 1);
      o.gloveProp.visible = false;
      o.firstBase.visible = false;

      const drift = new THREE.Vector3(Math.sin(time * 0.4) * 0.035, Math.sin(time * 0.55) * 0.04, Math.cos(time * 0.33) * 0.03);
      o.zhangFig.root.position.copy(ORBIT_HOME).add(drift);
      o.zhangFig.root.rotation.set(0, -2.75, 0);

      const aimPose: Pose = { hips: [-0.04, 0.01, 0], neck: [0.03, 0.03, 0], armR: [-1.545, 0.02, 0.09], armL: [-1.43, 0.25, -0.23], legR: [-0.2, 0, 0.12], legL: [-0.06, 0, -0.12], lift: Math.sin(time * 0.7) * 0.09 };
      let p = clonePose(aimPose);

      // recoil from the most recent shot
      let recoil = 0;
      let flash = 0;
      let flashSeed = 1;
      let lastEvent: (typeof FIRE_SCHEDULE)[number] | null = null;
      for (const ev of FIRE_SCHEDULE) {
        if (time >= ev.time) {
          lastEvent = ev;
          const dt = time - ev.time;
          const r = Math.exp(-dt * 21) * (1 - Math.exp(-dt * 240));
          if (r > recoil) {
            recoil = r;
            flashSeed = ev.round + 1;
          }
        }
        const f = pulse(time, ev.time + 0.012, 0.008, 0.075);
        if (f > flash) {
          flash = f;
          flashSeed = ev.round + 1;
        }
      }
      if (recoil > 0.002) {
        p = { ...p, hips: [(p.hips?.[0] ?? 0) - recoil * 0.035, p.hips?.[1] ?? 0, p.hips?.[2] ?? 0], neck: [(p.neck?.[0] ?? 0) - recoil * 0.025, p.neck?.[1] ?? 0, p.neck?.[2] ?? 0], armR: [(p.armR?.[0] ?? 0) - recoil * 0.075, p.armR?.[1] ?? 0, p.armR?.[2] ?? 0], armL: [(p.armL?.[0] ?? 0) - recoil * 0.065, p.armL?.[1] ?? 0, p.armL?.[2] ?? 0] };
      }

      // magazine swaps (lower the pistol, left hand works, raise again)
      const reloadPose: Pose = { hips: [-0.02, 0.05, 0], neck: [0.12, 0.06, 0], armR: [-1.22, 0.14, 0.2], armL: [-1.38, 0.4, -0.34], legR: [-0.18, 0, 0.12], legL: [-0.06, 0, -0.12], lift: 0 };
      const reloadPose2: Pose = { hips: [-0.02, 0.05, 0], neck: [0.12, 0.04, 0], armR: [-1.14, 0.1, 0.22], armL: [-1.08, 0.34, -0.14], legR: [-0.18, 0, 0.12], legL: [-0.06, 0, -0.12], lift: 0 };
      for (let r = 0; r < RELOAD_STARTS.length; r++) {
        const rs = RELOAD_STARTS[r] - 0.04;
        const u = seg(time, rs, rs + 0.92);
        if (u > 0 && u < 1) {
          const w = Math.sin(Math.PI * u);
          const rp = u < 0.5 ? reloadPose : reloadPose2;
          p = lerpPose(p, rp, smooth(w));
          // a dropped magazine drifts away
          const mag = o.spareMags[r];
          const age = time - rs;
          mag.visible = age >= 0 && age < 1.55;
          if (mag.visible) {
            mag.position.set(5.62 - age * 0.32, 6.18 - age * 0.42 - age * age * 0.12, 5.22 + age * 0.34);
            mag.rotation.set(age * 2.4, age * 1.5, age * 3.1);
          }
        } else if (o.spareMags[r]) {
          const age = time - (rs + 0.92);
          if (age > 0 && age < 0.7) {
            const mag = o.spareMags[r];
            mag.visible = true;
            mag.position.set(5.62 - age * 0.32, 6.18 - age * 0.42 - age * age * 0.12, 5.22 + age * 0.34);
            mag.rotation.set(age * 2.4 + 2, age * 1.5 + 1, age * 3.1 + 1);
          } else {
            o.spareMags[r].visible = false;
          }
        }
      }
      applyPose(o.zhangFig, p);
      setThruster(o.zhangRig, 0, time);

      const flick = flash * (0.86 + 0.14 * Math.sin(time * 177) * Math.sin(time * 43));
      setPistolFlash(o.pistol, flick, flashSeed);
      const muzzle = o.getZhangMuzzleWorld(originVec);
      o.updateBullets(time, muzzle);

      const e = easeInOut(progress);
      const pos = v3([10.25, 6.68, 7.95], [9.45, 6.5, 7.35], e);
      const recoilShake = recoil * 0.012;
      pos[0] += Math.sin(localTime * 0.55) * 0.014 + recoilShake * Math.sin(time * 73);
      pos[1] += Math.cos(localTime * 0.6) * 0.014 + recoilShake * Math.sin(time * 61 + 1);
      const look = v3([0.75, 6.1, -4.8], [0.35, 6.1, -4.9], e);
      look[1] += recoilShake * 0.7 * Math.sin(time * 67);
      setCamera(c.camera, 38 - e * 1.5, pos, look);
      c.overlay.setFade(0);
      showLoc(c, "fire", localTime, 4.0, 0.4);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function flightShot(ctx: FilmContext): Shot<FilmContext> {
  const origin = new THREE.Vector3(5.5, 6.4, 3.9);
  return {
    id: "flight",
    ...SHOTS.flight,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("orbit");
      c.orbit.resetZhang(ORBIT_HOME, -2.75);
      c.orbit.setZhangGlove(true);
      c.orbit.pistol.group.visible = true;
      c.orbit.pistol.scope.visible = true;
      setScopeInstall(c.orbit.pistol, 1, 1);
      c.orbit.firstBase.visible = false;
    },
    update: ({ context: c, time, localTime, progress }) => {
      const o = c.orbit;
      orbitBackdrop(c, time, -3.3);
      o.updateEnvironment(time);
      o.gloveProp.visible = false;
      o.handScope.visible = false;
      o.firstBase.visible = false;
      // Zhang stays just behind the scope camera
      o.zhangFig.root.position.copy(ORBIT_HOME);
      o.zhangFig.root.rotation.set(0, -2.75, 0);
      applyPose(o.zhangFig, { hips: [-0.04, 0.01, 0], neck: [0.03, 0.03, 0], armR: [-1.545, 0.02, 0.09], armL: [-1.43, 0.25, -0.23], legR: [-0.2, 0, 0.12], legL: [-0.06, 0, -0.12], lift: 0 });
      setPistolFlash(o.pistol, 0, 0);
      o.updateBullets(time, origin);

      const e = easeInOut(progress);
      const pos: V3 = [0, 6.32, 10.3 - e * 0.75];
      const look: V3 = [0, 5.9, -8.85];
      setCamera(c.camera, 19.4 - e * 0.6, pos, look);

      const rem = Math.max(0, IMPACT_TIME - time);
      const burst = rem > 0.55 ? "INBOUND" : rem > 0.1 ? "TERMINAL" : "IMPACT";
      const brackets = [0, 1, 2].map((i) => ({
        world: targetBracketWorld(c, i),
        camera: c.camera,
        label: `目标 0${i + 1}`,
        sub: `弹着 T-${rem.toFixed(1)}s`,
        visible: true,
        locked: true,
        flash: rem < 0.45,
        scale: 1.72,
      }));
      c.overlay.updateScope({
        visible: true,
        mode: "光学瞄具 // ×8.0",
        sub: "弹道诸元 · 真空",
        state: burst,
        clock: "T+00:10",
        extra: "3 目标 · 各 10 发 · 500 m/s",
        timer: `T-${rem.toFixed(1)} s`,
        timerLabel: "弹道飞行",
        targets: [0, 1, 2].map((i) => ({
          label: `目标 0${i + 1} · 前排`,
          status: rem > 0.55 ? "INBOUND" : rem > 0.1 ? "TERMINAL" : "HIT",
          locked: true,
        })),
        brackets,
        status: "同步轨道 · 静默跟踪",
      });
      c.overlay.setFade(0);
      c.overlay.setTitle(null);
      c.overlay.setLocation("", 0);
    },
  };
}

function impactShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "impact",
    ...SHOTS.impact,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("orbit");
      c.orbit.resetZhang(ORBIT_HOME, -2.75);
      c.orbit.setZhangGlove(true);
      c.orbit.handScope.visible = false;
      c.orbit.pistol.group.visible = true;
      c.orbit.pistol.scope.visible = true;
      setScopeInstall(c.orbit.pistol, 1, 1);
      c.orbit.gloveProp.visible = false;
      c.orbit.setAllBulletsVisible(false);
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime; // 313..324
      const o = c.orbit;
      orbitBackdrop(c, time, -3.25);
      o.updateEnvironment(time);
      o.handScope.visible = false;
      o.gloveProp.visible = false;
      o.firstBase.visible = false;
      o.setAllBulletsVisible(false);
      setPistolFlash(o.pistol, 0, 0);
      // Zhang watches from his firing position, pistol lowered by a fraction
      o.zhangFig.root.position.copy(ORBIT_HOME);
      o.zhangFig.root.rotation.set(0, -2.75, 0);
      const lower = smooth(seg(t, 1.4, 5.2));
      const holdPose: Pose = { hips: [-0.04, 0.01, 0], neck: [0.03, 0.03, 0], armR: [-1.545 + lower * 0.14, 0.02, 0.09], armL: [-1.43 + lower * 0.3, 0.25, -0.23 + lower * 0.08], legR: [-0.2, 0, 0.12], legL: [-0.06, 0, -0.12], lift: Math.sin(time * 0.6) * 0.08 };
      applyPose(o.zhangFig, holdPose);
      setThruster(o.zhangRig, 0, time);

      // impacts shake the close camera; then we drift back to take in the whole retreat
      const shake = IMPACT_EVENTS.reduce((acc, ev) => acc + (time >= ev ? Math.exp(-(time - ev) * 11) : 0), 0);
      const k = easeInOut(seg(t, 2.4, 10.7));
      const closePos: V3 = [0.38 + Math.sin(time * 0.7) * 0.04 + Math.sin(time * 71) * 0.035 * shake, 5.95 + Math.sin(time * 61 + 1) * 0.025 * shake, 1.55 - Math.min(t, 2.4) * 0.12];
      const closeLook: V3 = [0.02, 5.82 + Math.sin(time * 57) * 0.03 * shake, -8.9];
      const widePos: V3 = [8.8, 8.9, 16.2];
      const wideLook: V3 = [-4.6, 7.5, -23.0];
      const pos = v3(closePos, widePos, k);
      const look = v3(closeLook, wideLook, k);
      setCamera(c.camera, lerp(30.5, 44, k), pos, look);
      c.overlay.setFade(0);
      showLoc(c, "impact", t, 4.2, 0.35);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function codaShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "coda",
    ...SHOTS.coda,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("coda");
      c.orbit.resetZhang(ORBIT_HOME, -2.75);
      c.orbit.setZhangGlove(true);
      c.orbit.handScope.visible = false;
      c.orbit.pistol.group.visible = true;
      c.orbit.pistol.scope.visible = true;
      setScopeInstall(c.orbit.pistol, 1, 1);
      c.orbit.gloveProp.visible = false;
      c.orbit.setAllBulletsVisible(false);
      c.orbit.firstBase.visible = true;
      c.orbit.firstBase.position.set(16.5, 6.5, -22);
    },
    update: ({ context: c, time, localTime, progress }) => {
      const t = localTime; // 324..338
      const o = c.orbit;
      orbitBackdrop(c, time, -3.45, { rim: "coda", sunIntensity: 2.95, fill: 0.68, sunScale: 0.9 });
      o.updateEnvironment(time);
      o.handScope.visible = false;
      o.gloveProp.visible = false;
      o.pistol.group.visible = true;
      o.pistol.scope.visible = true;
      setScopeInstall(o.pistol, 1, 1);
      o.setAllBulletsVisible(false);
      o.firstBase.visible = true;
      o.firstBase.position.set(16.5, 6.5, -22);

      // Zhang lowers the pistol, turns his back on the station, and lets the suit carry him home
      const yawTurn = easeInOut(seg(t, 1.3, 3.0));
      const yaw = lerp(-2.75, -4.16, yawTurn);
      const travel = easeInOut(seg(t, 3.5, 9.1));
      const bob = new THREE.Vector3(Math.sin(time * 0.35) * 0.04, Math.sin(time * 0.45 + 1) * 0.04, Math.cos(time * 0.3) * 0.035);
      const move = new THREE.Vector3(0.845, 0.13, -0.52).multiplyScalar(6.4 * travel);
      o.zhangFig.root.position.copy(ORBIT_HOME).add(bob).add(move);
      o.zhangFig.root.rotation.set(0.04 * travel, yaw, 0);
      const aimPose: Pose = { hips: [-0.04, 0.01, 0], neck: [0.03, 0.03, 0], armR: [-1.545, 0.02, 0.09], armL: [-1.43, 0.25, -0.23], legR: [-0.2, 0, 0.12], legL: [-0.06, 0, -0.12], lift: 0 };
      const lowerPose: Pose = { hips: [-0.08, 0.04, 0], neck: [0.06, 0.05, 0], armR: [-0.62, 0.1, 0.26], armL: [-0.5, 0.1, -0.38], legR: [-0.24, 0, 0.12], legL: [-0.1, 0, -0.12], lift: Math.sin(time * 0.6) * 0.2 };
      const driftPose: Pose = { hips: [-0.2 + Math.sin(time * 0.5) * 0.05, Math.sin(time * 0.31) * 0.1, 0.03], neck: [0.05 + Math.sin(time * 0.4 + 1) * 0.04, 0.1 * Math.sin(time * 0.33), 0], armR: [-0.6 + Math.sin(time * 0.62) * 0.05, 0.12, 0.28], armL: [-0.5 + Math.sin(time * 0.55 + 1) * 0.06, -0.08, -0.4], legR: [-0.3 + Math.sin(time * 0.5) * 0.07, 0, 0.12], legL: [-0.14 + Math.sin(time * 0.47 + 1.4) * 0.07, 0, -0.12], lift: Math.sin(time * 0.5) * 0.3 };
      let p = poseAt(t, [
        [0.0, aimPose],
        [1.4, lowerPose],
        [3.2, driftPose],
        [14.0, driftPose],
      ]);
      applyPose(o.zhangFig, p);
      const jet = clamp01(seg(t, 3.5, 4.2)) * (1 - smooth(seg(t, 8.2, 9.1)));
      setThruster(o.zhangRig, jet, time);

      const e = easeInOut(seg(t, 1.5, 11.6));
      const pos = v3([7.9, 6.25, 10.8], [11.2, 7.4, 15.8], e);
      pos[1] += Math.sin(t * 0.4) * 0.03;
      const look = v3([2.3, 5.88, -2.2], [4.2, 5.55, -6.2], e);
      setCamera(c.camera, 39 + e * 4.5, pos, look);
      c.overlay.setFade(smooth(seg(t, 12.55, 13.75)));
      showLoc(c, "coda", t, 4.2, 0.6);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
    },
  };
}

function creditsShot(ctx: FilmContext): Shot<FilmContext> {
  return {
    id: "credits",
    ...SHOTS.credits,
    enter: ({ context: c }) => {
      activateSet(c, "orbit", 0x02040a);
      resetOverlays(c);
      c.orbit.setMode("credits");
    },
    update: ({ context: c, time, localTime, progress }) => {
      setCamera(c.camera, 40, [0, 0, 12], [0, 0, 0]);
      c.orbit.stars.rotation.y = time * 0.0035;
      c.orbit.starsBright.rotation.y = time * 0.005;
      c.orbit.updateEnvironment(time);
      c.overlay.setFade(0);
      c.overlay.setLocation("", 0);
      c.overlay.setTitle(null);
      c.overlay.updateScope(null);
      const op = smooth(seg(localTime, 0.1, 1.1));
      c.overlay.setCredits(op, progress);
    },
  };
}

export function buildShots(ctx: FilmContext): Shot<FilmContext>[] {
  const shots: Shot<FilmContext>[] = [
    openingShot(ctx),
    hutongShot(ctx),
    collectorWideShot(ctx),
    teaShot(ctx),
    cabinetTourShot(ctx),
    microscopeShot(ctx),
    teacupShot(ctx),
    stonesShot(ctx),
    priceShot(ctx),
    elevatorShot(ctx),
    shipyardShot(ctx),
    briefingShot(ctx),
    officersShot(ctx),
    workshopWideShot(ctx),
    workshopCloseShot(ctx),
    basementAssembleShot(ctx),
    basementTestShot(ctx),
    basementAftermathShot(ctx),
    orbitApproachShot(ctx),
    waitingShot(ctx),
    lineupShot(ctx),
    targetsShot(ctx),
    prepShot(ctx),
    fireShot(ctx),
    flightShot(ctx),
    impactShot(ctx),
    codaShot(ctx),
    creditsShot(ctx),
  ];
  return shots;
}

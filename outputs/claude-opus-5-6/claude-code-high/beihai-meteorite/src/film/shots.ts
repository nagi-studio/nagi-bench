import * as THREE from "three";
import { float, idle, lerpPose, walk, type Pose } from "@agentbench/voxel-kit";
import { clamp01, easeInOutCubic, lerp, segmentProgress as seg, smoothstep, type Shot } from "@agentbench/cinematic-player";
import { pose, SIT } from "../cast/actor";
import { defaultLook, type Look, type Stage3D } from "../engine/pipeline";
import { collectorSet, hutongSet } from "../sets/collector";
import { autopsySet, basementSet, cabinSet, loadingSet, traySet, workshopSet } from "../sets/forge";
import { GROUP_Z, spaceSet, sunDir } from "../sets/space";
import * as B from "./beats";

type V3 = [number, number, number];
type Ease = (x: number) => number;
const linear: Ease = (x) => x;
const V = (v: V3) => new THREE.Vector3(...v);

/** Sunset is the film's clock. Piecewise, so each return to orbit finds it lower. */
export function sunset(T: number): number {
  const keys: Array<[number, number]> = [[0, -0.75], [31, -0.55], [116, -0.1], [136, 0.12], [219, 0.42], [244, 0.6], [264, 0.7], [286, 0.8], [298, 0.88], [312, 0.97], [322, 1.06], [332, 1.35]];
  for (let i = 1; i < keys.length; i++) {
    const [t1, s1] = keys[i]!;
    const [t0, s0] = keys[i - 1]!;
    if (T <= t1) return lerp(s0, s1, seg(T, t0, t1));
  }
  return 1.35;
}

export function buildFilm(stage: Stage3D) {
  const home = collectorSet();
  const lane = hutongSet();
  const shop = workshopSet();
  const tray = traySet();
  const load = loadingSet();
  const cellar = basementSet();
  const autopsy = autopsySet();
  const cabin = cabinSet();
  const space = spaceSet();
  const cam = stage.camera;
  const look = (o: Partial<Look>) => Object.assign(stage.look, o);

  /** Dolly/zoom with a breath of operator drift; everything derives from T. */
  function shoot(T: number, k: number, from: { p: V3; l: V3; f: number }, to: Partial<{ p: V3; l: V3; f: number }> = {}, o: { ease?: Ease; sway?: number; roll?: number; jolt?: number } = {}): void {
    const e = (o.ease ?? smoothstep)(clamp01(k));
    const p = V(from.p).lerp(V(to.p ?? from.p), e);
    const l = V(from.l).lerp(V(to.l ?? from.l), e);
    const d = p.distanceTo(l);
    const s = (o.sway ?? 0.004) * d;
    p.x += Math.sin(T * 0.71) * s + Math.sin(T * 1.93 + 1) * s * 0.35;
    p.y += Math.sin(T * 0.93 + 2) * s * 0.7;
    if (o.jolt) {
      l.x += Math.sin(T * 91) * o.jolt * d * 0.02;
      l.y += Math.cos(T * 77) * o.jolt * d * 0.026;
    }
    cam.position.copy(p);
    cam.up.set(Math.sin(o.roll ?? 0), Math.cos(o.roll ?? 0), 0);
    cam.fov = lerp(from.f, to.f ?? from.f, e);
    cam.near = 0.02;
    cam.far = 200;
    cam.lookAt(l);
    if (stage.scene === space.scene && (space.station.visible || space.hatchVisible())) {
      // the only fill in orbit is bounce: keep it over the lens's left shoulder
      p.sub(l).normalize().multiplyScalar(10);
      space.fill.position.copy(space.fill.target.position).add(p).add(new THREE.Vector3(-4.5, 5, 0));
    }
  }

  const shots: Shot<Stage3D>[] = [];
  const shot = (id: string, start: number, end: number, scene: THREE.Scene, update: (T: number, k: number, t: number) => void) => {
    shots.push({
      id, start, end,
      update: ({ time, progress, localTime }) => {
        stage.scene = scene;
        stage.time = time;
        Object.assign(stage.look, defaultLook());
        update(time, progress, localTime);
      },
    });
  };

  // ----------------------------------------------------------------------- I
  const ORBIT: Partial<Look> = { exposure: 1.05, bloom: 0.8, threshold: 1.1, contrast: 1.08, saturation: 0.95, vignette: 0.55, lift: [0.0, 0.002, 0.008] };

  shot("void-stone", 0, 13, space.scene, (T, k) => {
    space.setup("void", T, cam, -0.75);
    look({ ...ORBIT, bloom: 0.4, exposure: 1.1, fade: 1 - smoothstep(T / 0.9) });
    look({ fade: 0.08 * (1 - clamp01(T / 0.9)), exposure: 1.45 });
    space.sun.position.set(-26, 13, 9);
    space.sun.target.position.set(0, 0, 0);
    space.sun.color.set(0xfff0dc);
    space.sun.intensity = 4.2;
    space.sun.castShadow = true;
    space.fill.position.set(12, -5, -10);
    space.fill.intensity = 1.1;
    space.ambient.intensity = 0.1;
    const go = Math.pow(seg(T, 2.0, 13), 2.4);
    space.wanderer.visible = true;
    space.wanderer.position.set(Math.sin(seg(T, 0, 13) * Math.PI) * 3.1 - 0.25, lerp(-0.05, 0, k) - Math.sin(k * Math.PI) * 0.5, -go * 230);
    space.wanderer.rotation.set(T * 0.13 + 0.5, T * 0.21 + 0.4, T * 0.05);
    const on = smoothstep(seg(T, 4.6, 7.2)) * (1 - smoothstep(seg(T, 10.4, 12.2)));
    space.title.visible = on > 0.002;
    space.title.position.set(0, 0.25, -6.5 - T * 0.09);
    space.title.rotation.set(0, 0, 0);
    space.title.children.forEach((c, i) => {
      const o = smoothstep(seg(T, 4.6 + i * 0.45, 6.4 + i * 0.45)) * (1 - smoothstep(seg(T, 10.4, 12.2)));
      ((c as THREE.Mesh).material as THREE.MeshLambertMaterial).color.setScalar(o * 1.1);
    });
    shoot(T, k, { p: [0, 0, 4.7], l: [0, 0, 0], f: 30 }, { p: [0, 0, 5.1] }, { ease: linear, sway: 0.001 });
    cam.far = 6000;
  });

  const drift = (T: number, amount = 1): Pose => {
    const f = float(T);
    return lerpPose({ neck: f.neck, armR: [-0.3, 0, 0.2], armL: [-0.25, 0, -0.22], legR: [-0.25, 0, 0.06], legL: [-0.08, 0, -0.06], hips: [0, 0, 0] }, f, amount);
  };

  shot("adrift-wide", 13, 21, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    look({ ...ORBIT, exposure: 1.0, bloom: 0.9 });
    space.fill.intensity = 1.5;
    space.zhang.at(0, -0.9, 0, 0.35 + (T - 13) * 0.02, 0.1, -0.22 + k * 0.1).pose(drift(T)).face(T);
    shoot(T, k, { p: [1.6, -5.0, 19], l: [1.9, -0.7, 0], f: 34 }, { p: [1.3, -3.7, 13.5], l: [1.5, -0.55, 0] }, { ease: linear, sway: 0.001, roll: -0.04 });
    cam.far = 6000;
  });

  shot("adrift-visor", 21, 26.3, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    look({ ...ORBIT, exposure: 1.12 });
    space.fill.intensity = 1.25;
    const turn = smoothstep(seg(T, 23.4, 25.6));
    space.zhang.at(0, 0, 0, 0.1 + turn * 0.7, 0.04, 0.06).pose(pose(drift(T, 0.7), { neck: [-0.05, 0.05 + turn * 0.85, 0] })).face(T);
    shoot(T, k, { p: [-0.75, 1.32, 1.9], l: [0.1, 1.42, 0], f: 34 }, { p: [-0.55, 1.34, 1.72] }, { ease: linear, sway: 0.003, roll: 0.05 });
    cam.far = 6000;
  });

  shot("adrift-sun", 26.3, 31, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    space.zhang.root.visible = false;
    look({ ...ORBIT, exposure: 0.95, bloom: 0.95 });
    const d = sunDir(sunset(T));
    const target: V3 = [d.x * 100 - 9.5, d.y * 100 - 6.2, d.z * 100];
    shoot(T, k, { p: [0, 0, 0], l: target, f: 30 }, { f: 26 }, { ease: linear, sway: 0 });
    cam.far = 6000;
  });

  // ---------------------------------------------------------------------- II
  const LANTERN: Partial<Look> = { exposure: 1.02, bloom: 0.6, threshold: 0.95, contrast: 1.06, saturation: 0.92, vignette: 0.7, lift: [0.012, 0.007, 0.004], gain: [1.02, 1.0, 0.96] };

  shot("hutong", 31, 38, lane.scene, (T, k) => {
    lane.ambient(T);
    look({ exposure: 1.25, bloom: 0.75, vignette: 0.7, contrast: 1.05, lift: [0.0, 0.004, 0.014] });
    const p = seg(T, 31, 36.4);
    const turn = smoothstep(seg(T, 35.2, 36.4));
    lane.zhang.at(-0.15 + turn * 1.5, 0, lerp(3.4, -2.35, p), Math.PI - turn * 1.35).pose(walk(T, 0.82));
    shoot(T, k, { p: [-1.15, 0.85, 8.2], l: [0.35, 2.15, -4], f: 38 }, { p: [-1.0, 1.0, 6.2], l: [0.5, 2.05, -4] }, { ease: linear });
  });

  const collectorSit = (T: number, more: Pose = {}): Pose => pose(idle(T), SIT, { armR: [-0.95, 0, 0.32], armL: [-0.95, 0, -0.32], neck: [0.12 + Math.sin(T * 0.7) * 0.03, 0, 0] }, more);
  const zhangSit = (T: number, more: Pose = {}): Pose => pose(idle(T), SIT, { armR: [-0.72, 0, 0.14], armL: [-0.72, 0, -0.14], neck: [0.03 + Math.sin(T * 0.6) * 0.015, 0, 0] }, more);
  const SEAT_C: [number, number, number, number] = [-0.2, -0.17, -0.95, 0.1];
  const SEAT_Z: [number, number, number, number] = [0.35, -0.17, 1.12, Math.PI + 0.12];

  /** Resets the room to its resting state; shots then perturb it. */
  function room(T: number, o: { stones?: "shelf" | "table" | "gone"; zhang?: boolean; lit?: boolean } = {}): void {
    home.ambient(T);
    home.collector.root.visible = true;
    const { stones = "shelf", zhang = true, lit = true } = o;
    home.strip.visible = lit;
    home.backing.color.set(lit ? 0x8d8a80 : 0x17140f);
    home.door.rotation.y = 0;
    home.pot.position.set(0.62, 0.895, -0.3);
    home.pot.rotation.set(0, 0, 0);
    home.cup.position.set(0.42, 0.83, 0.34);
    home.cup.rotation.set(0, 0, 0);
    home.glass.position.set(-0.48, 0.81, 0.2);
    home.glass.rotation.set(-Math.PI / 2, 0, 0.7);
    home.specimen.visible = true;
    home.specimen.position.set(-0.14, 0.88, 0.04);
    home.specimen.rotation.set(-0.35, 0.15, 0);
    home.key.intensity = 11;
    home.spill.intensity = 1.1;
    home.bulb.visible = true;
    home.beam.visible = true;
    home.steam.visible = true;
    home.spill.position.set(-0.35, 1.2, 0.18);
    home.irons.forEach((m, i) => {
      m.visible = stones !== "gone";
      m.scale.setScalar(1);
      if (stones === "table") m.position.set(-0.06 + i * 0.27, 0.905, 0.12 + (i % 2) * 0.05);
      else m.position.set(...home.slot(i));
      m.rotation.set(0, i * 1.4 - (i === 1 ? 1.4 : 0), 0);
    });
    if (stones === "table") home.specimen.position.set(-0.62, 0.87, 0.2);
    home.zhang.root.visible = zhang;
    home.collector.at(...SEAT_C).pose(collectorSit(T)).face(T);
    home.zhang.at(...SEAT_Z).pose(zhangSit(T)).face(T);
    look(LANTERN);
  }

  shot("museum-wide", 38, 43.8, home.scene, (T, k) => {
    room(T);
    const enter = seg(T, 38, 41.2);
    const sit = smoothstep(seg(T, 41.2, 42.2));
    home.door.rotation.y = -1.5 * (1 - smoothstep(seg(T, 39.6, 41.2)));
    const up = smoothstep(seg(T, 39.4, 40.3));
    home.collector.pose(collectorSit(T, { neck: [0.55 - up * 0.6, up * 0.35, 0], armR: [-1.55 + up * 0.5, 0, 0.42] }));
    home.collector.face(T, up > 0.5 ? "smile" : "neutral");
    home.glass.position.set(-0.32, 1.02, -0.32);
    home.glass.rotation.set(-0.5, 0, 0);
    if (up > 0.4) {
      home.glass.position.set(-0.48, 0.81, 0.2);
      home.glass.rotation.set(-Math.PI / 2, 0, 0.7);
    }
    const x = lerp(2.0, 0.42, smoothstep(enter)), z = lerp(3.0, 1.35, smoothstep(enter));
    const yaw = Math.PI + 0.75 - smoothstep(seg(T, 40.2, 41.4)) * 0.65;
    if (sit <= 0) home.zhang.at(x, 0, z, yaw).pose(enter < 1 ? walk(T, 0.95) : idle(T));
    else home.zhang.at(lerp(x, 0.35, sit), -0.17 * sit, lerp(z, 1.12, sit), Math.PI + 0.12).pose(lerpPose(idle(T), zhangSit(T), sit));
    shoot(T, k, { p: [-2.85, 1.95, 2.95], l: [0.35, 0.95, -0.7], f: 44 }, { p: [-2.45, 1.8, 2.7], l: [0.25, 0.95, -0.6] }, { ease: linear });
  });

  const overCollector = (T: number, k: number, push = 0, f = 27) =>
    shoot(T, k, { p: [-0.62 + push * 0.35, 1.28, -0.95 + push * 0.6], l: [0.36, 1.17, 1.12], f }, { p: [-0.52 + push * 0.35, 1.27, -0.78 + push * 0.6] }, { ease: linear });
  const overZhang = (T: number, k: number, push = 0, f = 27) => {
    home.zhang.root.visible = false;
    home.steam.visible = false;
    home.spill.position.set(0.1, 1.45, 0.35);
    shoot(T, k, { p: [0.72 - push * 0.3, 1.3, 1.3 - push * 0.55], l: [-0.16, 1.14, -0.95], f }, { p: [0.64 - push * 0.3, 1.28, 1.14 - push * 0.55] }, { ease: linear });
  };

  shot("zhang-first", 43.8, 46.1, home.scene, (T, k) => {
    room(T);
    home.collector.root.visible = true;
    home.zhang.pose(zhangSit(T, { neck: [0.02, -0.2 + 0.1 * k, 0] })).face(T, T > 45.5 ? "smile" : "neutral");
    overCollector(T, k);
  });

  shot("collector-tea", 46.1, 52, home.scene, (T, k) => {
    room(T);
    const pour = smoothstep(seg(T, 46.4, 47.2)) * (1 - smoothstep(seg(T, 49.4, 50.2)));
    home.pot.position.set(lerp(0.62, 0.1, pour), 0.895 + pour * 0.16, lerp(-0.3, -0.16, pour));
    home.pot.rotation.set(0, lerp(0, 0.5, pour), -0.5 * pour);
    home.collector.pose(collectorSit(T, { neck: [0.05 + pour * 0.2, 0.05, 0], armL: [-0.95 - pour * 0.4, 0, -0.32 + pour * 0.2] })).face(T, "smile");
    overZhang(T, k, 0.35);
  });

  shot("stone-macro", 52, 60.2, home.scene, (T, k, t) => {
    room(T);
    home.zhang.root.visible = false;
    home.specimen.position.set(-0.12, 0.94, 0.1);
    home.specimen.rotation.set(-0.12 + Math.sin(T * 0.4) * 0.05, -0.5 + t * 0.12, 0);
    const lens = smoothstep(seg(T, 54.6, 57));
    home.glass.position.set(lerp(-0.5, -0.12, lens), lerp(0.86, 0.95, lens), 0.28);
    home.glass.rotation.set(0, 0.1, 0.25);
    home.collector.pose(collectorSit(T, { neck: [0.32, 0, Math.sin(T * 0.5) * 0.05], hips: [0.14, 0, 0], armR: [-1.32, 0, 0.2], armL: [-1.35, 0, -0.12] })).face(T, "neutral");
    home.spill.intensity = 1.0;
    home.spill.position.set(0.25, 1.25, 0.75);
    home.steam.visible = false;
    look({ exposure: 0.95, vignette: 0.8 });
    shoot(T, k, { p: [0.2, 1.01, 0.62], l: [-0.13, 1.02, 0], f: 34 }, { p: [-0.02, 1.0, 0.54], l: [-0.13, 1.03, 0] }, { ease: linear });
  });

  const cupUp = (T: number, a: number) => {
    const c = home.cup;
    c.position.set(lerp(0.42, 0.33, a), lerp(0.83, 1.06, a), lerp(0.34, 0.6, a));
    c.rotation.set(0, 0, Math.sin(T * 1.2) * 0.04 * a);
  };

  shot("tea-is-stone", 60.2, 66.2, home.scene, (T, k) => {
    room(T);
    const a = smoothstep(seg(T, 62.8, 63.9));
    cupUp(T, a);
    home.zhang.pose(zhangSit(T, { armR: [-0.72 - a * 0.6, 0, 0.14 + a * 0.25], armL: [-0.72 - a * 0.62, 0, -0.14 - a * 0.25], neck: [0.02 + a * 0.12, -0.08, 0] })).face(T, "smile");
    overCollector(T, k, 0.55, 28);
  });

  shot("haggling", 66.2, 70.2, home.scene, (T, k) => {
    room(T);
    cupUp(T, 1 - smoothstep(seg(T, 66.4, 67.4)));
    const point = smoothstep(seg(T, 66.4, 67)) * (1 - smoothstep(seg(T, 69, 69.8)));
    const laugh = Math.sin(T * 13) * 0.05 * smoothstep(seg(T, 66.5, 67)) * (1 - smoothstep(seg(T, 68.4, 69.4)));
    home.collector.pose(collectorSit(T, { hips: [-0.08 * point + laugh * 0.5, 0, 0], neck: [-0.1 * point + laugh, 0.05, 0.08 * point], armR: [-0.95 - point * 0.55, 0, 0.32 - 0.3 * point] })).face(T, "smile");
    overZhang(T, k, 0.45, 27);
  });

  shot("two-shot", 70.2, 73.7, home.scene, (T, k) => {
    room(T);
    home.collector.pose(collectorSit(T, { hips: [0.1, 0, 0] })).face(T, "smile");
    shoot(T, k, { p: [-2.75, 1.32, 0.62], l: [0.6, 1.02, 0.05], f: 33 }, { p: [-2.6, 1.3, 0.58] }, { ease: linear });
  });

  shot("requirements", 73.7, 81.2, home.scene, (T, k) => {
    room(T);
    home.collector.root.visible = true;
    const cold = smoothstep(k);
    home.spill.intensity = 1.1 - cold * 0.5;
    look({ exposure: 1.12 - cold * 0.1, vignette: 0.7 + cold * 0.35, saturation: 1 - cold * 0.18 });
    home.zhang.pose(zhangSit(T, { neck: [0.02, 0.02, 0] })).face(T, "narrow");
    shoot(T, k, { p: [-0.12, 1.26, -0.42], l: [0.35, 1.24, 1.12], f: 29 }, { p: [0.12, 1.24, -0.08], l: [0.35, 1.27, 1.12] }, { ease: linear, sway: 0.002 });
    home.collector.root.visible = false;
  });

  shot("hesitation", 81.2, 85.5, home.scene, (T, k) => {
    room(T);
    const away = smoothstep(seg(T, 84.0, 85.2));
    home.collector.pose(collectorSit(T, { neck: [0.05, 0.05 + away * 1.0, 0.04], hips: [0, away * 0.5, 0] })).face(T, "neutral");
    overZhang(T, k, 0.6, 25);
  });

  shot("three-stones", 85.5, 92.3, home.scene, (T, k) => {
    room(T, { stones: "table" });
    let arm = 0;
    home.irons.forEach((m, i) => {
      const land = B.STONES_DOWN[i]!;
      const d = 1 - seg(T, land - 0.55, land);
      m.visible = T > land - 0.55;
      m.position.y += d * d * 0.42;
      m.position.z -= d * 0.22;
      if (T > land - 0.7 && T < land + 0.25) arm = 1;
    });
    home.collector.pose(collectorSit(T, { hips: [0.16, 0, 0], neck: [0.2 - smoothstep(seg(T, 89.4, 90)) * 0.2, 0.08, 0], armR: [-1.0 - arm * 0.35, 0, 0.1], armL: [-1.0, 0, -0.3] })).face(T, T > 89.6 ? "smile" : "neutral");
    home.cup.position.set(0.42, -5, 0.3);
    home.pot.position.y = -5;
    home.steam.visible = false;
    home.spill.intensity = 1.6;
    home.spill.position.set(0.45, 1.35, 0.85);
    const settle = B.STONES_DOWN.reduce((v, s) => v + (T > s ? Math.exp(-(T - s) * 9) : 0), 0);
    shoot(T, k, { p: [0.62, 0.95, 0.98], l: [0.12, 1.0, -0.2], f: 34 }, { p: [0.42, 0.97, 0.9], l: [0.08, 1.02, -0.2] }, { ease: linear, jolt: settle * 0.14 });
    home.zhang.root.visible = false;
  });

  shot("agreed", 92.3, 94.7, home.scene, (T, k) => {
    room(T, { stones: "table" });
    home.collector.root.visible = false;
    home.zhang.face(T, "neutral");
    shoot(T, k, { p: [0.0, 1.1, -0.62], l: [0.34, 1.13, 1.12], f: 28 }, {}, { ease: linear });
  });

  shot("conscience", 94.7, 98.4, home.scene, (T, k) => {
    room(T, { stones: "table" });
    home.collector.root.visible = true;
    const scratch = smoothstep(seg(T, 95.2, 95.8)) * (1 - smoothstep(seg(T, 97.2, 98)));
    home.collector.pose(collectorSit(T, { neck: [0.12, -0.15, 0.1 * scratch], armR: [-0.95 - scratch * 1.75, 0, 0.32 + scratch * 0.28 + Math.sin(T * 14) * 0.04 * scratch] })).face(T, "smile");
    overZhang(T, k, 0.55, 26);
  });

  shot("respect", 98.4, 104.9, home.scene, (T, k) => {
    room(T, { stones: "table" });
    home.collector.root.visible = false;
    const down = smoothstep(seg(T, 100, 101));
    home.spill.intensity = 0.8;
    look({ vignette: 0.95, saturation: 0.88 });
    home.zhang.pose(zhangSit(T, { neck: [0.05 + down * 0.24, -0.1 * down, 0] })).face(T, "narrow");
    shoot(T, k, { p: [-0.14, 1.12, -0.3], l: [0.35, 1.2, 1.12], f: 30 }, { p: [0.1, 1.12, 0.02], l: [0.35, 1.24, 1.12] }, { ease: linear, sway: 0.002 });
  });

  shot("blessing", 104.9, 109.4, home.scene, (T, k) => {
    room(T, { stones: "table" });
    home.collector.root.visible = true;
    const toast = smoothstep(seg(T, 105, 106));
    home.cup2.position.set(lerp(0.2, -0.05, toast), lerp(0.83, 1.05, toast), lerp(-0.32, -0.45, toast));
    home.collector.pose(collectorSit(T, { neck: [-0.02, 0.05, 0], armR: [-1.15 - toast * 0.15, 0, 0.45], armL: [-1.1 - toast * 0.15, 0, -0.35] })).face(T, "smile");
    overZhang(T, k, 0.7, 25);
  });

  /** From inside the cabinet, across the shelf that has just been emptied. */
  const cabinetEye = (T: number, k: number) => shoot(T, k, { p: [1.8, home.shelfY + 0.2, -2.8], l: [1.05, home.shelfY - 0.02, 0.4], f: 46 }, { p: [1.8, home.shelfY + 0.18, -2.74] }, { ease: linear, sway: 0.0006 });

  /** Three clean circles in ten years of dust. */
  function absences(T: number, k: number): void {
    room(T, { stones: "gone", zhang: false });
    home.collector.root.visible = false;
    home.spill.position.set(1.45, home.shelfY + 0.34, -2.32);
    home.spill.intensity = 0.34;
    look({ exposure: 1.05, vignette: 0.95, saturation: 0.85 });
    shoot(T, k, { p: [1.62, home.shelfY + 0.34, -1.86], l: [1.8, home.shelfY - 0.02, -2.6], f: 33 }, { p: [1.78, home.shelfY + 0.33, -2.0] }, { ease: linear, sway: 0.001 });
  }

  shot("he-leaves", 109.4, 113.3, home.scene, (T, k) => {
    room(T, { stones: "gone" });
    home.cup2.position.set(0.2, 0.83, -0.32);
    const go = seg(T, 109.6, 113.2);
    home.door.rotation.y = -1.5 * smoothstep(seg(T, 111, 112)) * (1 - smoothstep(seg(T, 113.5, B.DOOR_SHUT)));
    home.zhang.at(lerp(0.7, 2.1, smoothstep(go)), 0, lerp(1.3, 4.1, go), 0.5 - 0.4 * go).pose(walk(T, 0.95));
    home.zhang.root.visible = T < 113.7;
    home.collector.pose(collectorSit(T, { neck: [0.3 * smoothstep(seg(T, 114, 115)), 0.25, 0], hips: [0, 0.2, 0] }));
    cabinetEye(T, k);
    look({ exposure: 1.25 });
  });

  shot("three-absences", 113.3, 116, home.scene, (T, k) => {
    absences(T, k);
    look({ fade: smoothstep(seg(T, 115.2, 116)) });
  });

  // --------------------------------------------------------------------- III
  shot("contact", 116, 121, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    look({ ...ORBIT, exposure: 0.98, bloom: 0.9, fade: 1 - smoothstep(seg(T, 116, 116.7)) });
    space.fill.intensity = 1.1;
    const raise = smoothstep(seg(T, 118.4, 119.8));
    space.handScope.visible = true;
    space.zhang.at(0, -0.9, 0, -0.1, 0.02, 0.05).pose(lerpPose(drift(T, 0.6), pose(drift(T, 0.3), { armL: [-1.95, 0, -0.42], neck: [0.02, 0, 0] }), raise)).face(T);
    shoot(T, k, { p: [1.5, -1.35, 5.4], l: [1.15, 0.05, 0], f: 37 }, { p: [1.4, -1.25, 4.8] }, { ease: linear, sway: 0.001 });
    cam.far = 6000;
  });

  shot("sight-wheel", 121, 124.4, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    space.zhang.root.visible = false;
    look({ ...ORBIT, scope: 1, exposure: 0.78, bloom: 0.5 });
    space.fill.intensity = 0;
    shoot(T, k, { p: [0, 1.5, 0], l: [40, 24, 700], f: 9.5 }, { l: [46, 26, 700], f: 6.6 }, { sway: 0.0009 });
    cam.far = 6000;
  });

  shot("sight-hatch", 124.4, 128.7, space.scene, (T, k) => {
    space.setup("hatch", T, cam, sunset(T));
    space.hatchState(0, false);
    look({ ...ORBIT, scope: 1, exposure: 0.75, bloom: 0.5 });
    space.fill.intensity = 0.1;
    shoot(T, k, { p: [6, 4, GROUP_Z - 62], l: [0.6, 1.2, GROUP_Z + 11], f: 12.5 }, { l: [0, 1.0, GROUP_Z + 11], f: 11 }, { sway: 0.0011 });
    cam.far = 6000;
  });

  shot("he-knows", 128.7, 136, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    look({ ...ORBIT, exposure: 1.08 });
    space.fill.intensity = 1.0;
    space.handScope.visible = true;
    const down = smoothstep(seg(T, 132.2, 133.6));
    const back = smoothstep(seg(T, 133.4, 134.8));
    space.zhang.at(0, 0, 0, 0.15, 0, 0.03).pose(pose(drift(T, 0.4), { armL: [-1.95 + down * 0.9, 0, -0.42], neck: [0.02 + down * 0.05, -back * 0.95, 0] })).face(T);
    shoot(T, k, { p: [-0.95, 1.3, 1.95], l: [0.12, 1.38, 0], f: 34 }, { p: [-0.8, 1.32, 1.75] }, { ease: linear, sway: 0.002, roll: -0.04 });
    cam.far = 6000;
  });

  // ---------------------------------------------------------------------- IV
  const STEEL: Partial<Look> = { exposure: 1.1, bloom: 0.75, threshold: 1.0, contrast: 1.1, saturation: 0.92, vignette: 0.7, lift: [0, 0.008, 0.007], gain: [0.95, 1.04, 1.0] };
  const spinAt = (T: number) => {
    const u = Math.max(0, T - 138.3);
    return u < 2 ? u * u * 6 : 24 + (u - 2) * 24;
  };
  const latheRest = (T: number) => {
    look(STEEL);
    shop.work.visible = true;
    shop.core.visible = false;
    shop.work.scale.setScalar(1);
    shop.spindle.rotation.x = spinAt(T);
    shop.tool.position.set(-0.4, 1.42, 0.16);
    shop.top.intensity = 26;
    shop.inside.intensity = 1.6;
    shop.tube.visible = shop.screen.visible = true;
    shop.zhang.root.visible = true;
  };

  shot("night-shop", 136, 141, shop.scene, (T, k) => {
    latheRest(T);
    shop.cut(T, 0, 0, 0, 0);
    shop.zhang.at(1.05, 0, 1.45, Math.PI - 0.25).pose(pose(idle(T), { armR: [-1.25 - Math.sin(T * 5) * 0.05 * (T < 138.4 ? 1 : 0), 0, -0.25], neck: [0.1, 0.3 * smoothstep(seg(T, 138.4, 139.4)), 0] })).face(T);
    shoot(T, k, { p: [-3.4, 1.5, 6.2], l: [0.1, 1.35, 0], f: 36 }, { p: [-2.9, 1.45, 5.5] }, { ease: linear });
  });

  shot("first-cut", 141, 146.6, shop.scene, (T, k) => {
    latheRest(T);
    shop.zhang.root.visible = false;
    const feed = seg(T, 141.7, 146.4);
    const x = lerp(-0.42, -0.86, feed);
    const heat = T > 141.8 ? 0.75 + Math.sin(T * 7) * 0.2 : 0;
    shop.core.visible = true;
    shop.work.scale.set(1, lerp(1, 0.62, feed), lerp(1, 0.62, feed));
    shop.tool.position.set(x, 1.42, lerp(0.42, 0.2, seg(T, 141.1, 141.8)));
    shop.cut(T, heat, x - 0.04, 1.44, 0.24);
    look({ exposure: 0.95 });
    shoot(T, k, { p: [0.62, 1.68, 1.25], l: [-0.58, 1.4, 0.05], f: 31 }, { p: [0.4, 1.62, 1.1] }, { ease: linear, jolt: heat * 0.12 });
  });

  shot("sparks-on-him", 146.6, 150.2, shop.scene, (T, k) => {
    latheRest(T);
    shop.zhang.at(0.3, 0, 1.42, Math.PI + 0.1).pose(pose(idle(T), { neck: [0.2, 0.1, 0], armR: [-0.9, 0, 0.1], armL: [-0.9, 0, -0.1] })).face(T, "narrow");
    shop.cut(T, 0.95, -0.45, 1.42, 0.24);
    shop.top.intensity = 9;
    look({ exposure: 1.15 });
    shoot(T, k, { p: [-0.42, 1.5, -0.42], l: [0.3, 1.52, 1.42], f: 36 }, { p: [-0.32, 1.5, -0.35] }, { ease: linear, jolt: 0.05 });
  });

  shot("rod", 150.2, 152.8, shop.scene, (T, k) => {
    latheRest(T);
    shop.zhang.root.visible = false;
    shop.work.visible = false;
    shop.core.visible = true;
    const nick = seg(T, 151.0, 152.4);
    shop.tool.position.set(-0.3, 1.42, lerp(0.22, 0.12, nick));
    shop.cut(T, T < 152.4 ? 0.45 : 0, -0.34, 1.43, 0.14);
    shoot(T, k, { p: [0.45, 1.6, 0.8], l: [-0.5, 1.42, 0], f: 26 }, {}, { ease: linear, jolt: 0.06 });
  });

  shot("thirty-six", 152.8, 160.3, tray.scene, (T, k) => {
    look({ ...STEEL, exposure: 1.05 });
    tray.brush.visible = false;
    tray.envelope.visible = false;
    tray.sweep(0, false);
    let settle = 0;
    tray.pieces.forEach((m, i) => {
      const land = B.pieceTime(i);
      const d = 1 - seg(T, land - 0.28, land);
      const [x, y, z] = tray.slot(i);
      m.visible = T > land - 0.28;
      m.position.set(x, y + d * d * 3.2, z);
      m.rotation.set(d * 0.5, 0, 0);
      if (T > land) settle += Math.exp(-(T - land) * 14);
    });
    const e = smoothstep(k);
    shoot(T, k, { p: [-2.6, 4.2, 5.2], l: [-1.4, 0, -1.2], f: 34 }, { p: [0, 14.2, 1.6], l: [0, 0, 0.05], f: 34 }, { sway: 0.001, jolt: settle * 0.05, roll: (1 - e) * 0.12 });
  });

  shot("sweep", 160.3, 165, tray.scene, (T, k) => {
    look({ ...STEEL, exposure: 1.05 });
    tray.pieces.forEach((m) => { m.visible = false; });
    tray.envelope.visible = true;
    tray.brush.visible = true;
    const p = easeInOutCubic(seg(T, 160.8, 162.4)) * 0.62 + easeInOutCubic(seg(T, 162.9, 164.4)) * 0.38;
    tray.brush.position.set(-9 + p * 15.4, Math.sin(clamp01(seg(T, 162.4, 162.9)) * Math.PI) * 0.3, Math.sin(T * 5) * 0.12);
    tray.brush.rotation.set(0, Math.PI / 2, 0);
    tray.sweep(p, true);
    shoot(T, k, { p: [-1.5, 5.5, 9.2], l: [0.6, 0.2, 0], f: 34 }, { p: [1.5, 5.0, 8.6], l: [2.4, 0.2, 0] }, { ease: linear });
  });

  shot("lights-out", 165, 168, shop.scene, (T, k) => {
    latheRest(T);
    shop.spindle.rotation.x = 0.4;
    shop.work.visible = false;
    shop.cut(T, 0, 0, 0, 0);
    const on = T < B.LIGHTS_OUT;
    shop.tube.visible = on;
    shop.top.intensity = on ? 26 : 0;
    shop.inside.intensity = on ? 1.6 : 0;
    const w = seg(T, 165, 168);
    shop.zhang.at(lerp(0.6, 2.9, w), 0, lerp(1.7, 2.8, w), 1.15).pose(walk(T, 0.95)).face(T);
    look({ exposure: on ? 1.1 : 0.9, fade: smoothstep(seg(T, 167.4, 168)) });
    shoot(T, k, { p: [-3.0, 1.45, 5.6], l: [0.3, 1.35, 0.4], f: 36 }, {}, { ease: linear });
  });

  const EMBER: Partial<Look> = { exposure: 1.1, bloom: 0.6, threshold: 1.0, contrast: 1.12, saturation: 0.82, vignette: 0.8, lift: [0.006, 0.004, 0.003], gain: [1.06, 1.0, 0.92] };
  const U = load.unit;
  const rest = (o: THREE.Object3D, x: number, y: number, z: number, rx = 0, rz = 0) => {
    o.position.set(x, y, z);
    o.rotation.set(rx, 0, rz);
  };
  /** Rounds stand in a line; `done` of them already carry stone. */
  function line(done: number): void {
    look(EMBER);
    load.plier.visible = false;
    load.bodies.forEach((b, i) => rest(b, -13.2 + i * 2.4, 8 * U, -0.4));
    load.heads.forEach((h, i) => {
      h.visible = i >= done;
      rest(h, -13.2 + i * 2.4, (16 + 7) * U, -0.4);
    });
    load.irons.forEach((h, i) => {
      h.visible = i < done;
      rest(h, -13.2 + i * 2.4, (16 + 6) * U, -0.4);
    });
  }

  shot("pull", 168, 173.3, load.scene, (T, k) => {
    line(5);
    look({ fade: 1 - smoothstep(seg(T, 168, 168.6)) });
    const i = 5, x = -13.2 + i * 2.4, top = 23 * U;
    const grip = smoothstep(seg(T, 168.7, 169.6));
    const twist = Math.sin(seg(T, 169.8, B.PULL) * Math.PI * 4) * 0.07;
    const lift = easeInOutCubic(seg(T, B.PULL - 0.1, 171.6));
    const away = smoothstep(seg(T, 171.6, 173.2));
    load.irons[i]!.visible = false;
    load.plier.visible = true;
    const px = x + away * -6, py = top + lift * 2.0 + away * 1.4;
    load.plier.position.set(px + Math.sin(-1.0) * -(1 - grip) * 3.2 + 2.3, py + 1.55 + (1 - grip) * 2.2, -0.4 + twist);
    load.plier.rotation.set(0, 0, -0.98 + twist);
    load.heads[i]!.visible = true;
    rest(load.heads[i]!, px, py, -0.4, twist, twist);
    shoot(T, k, { p: [x + 1.8, 3.6, 9.4], l: [x + 0.3, 2.7, -0.4], f: 34 }, { p: [x + 0.9, 3.7, 8.4], l: [x + 0.2, 3.0, -0.4] }, { ease: linear });
  });

  shot("seat", 173.3, 178.3, load.scene, (T, k) => {
    line(5);
    const i = 5, x = -13.2 + i * 2.4;
    load.heads[i]!.visible = false;
    const m = load.irons[i]!;
    m.visible = true;
    const d = 1 - easeInOutCubic(seg(T, 173.5, B.SEAT));
    rest(m, x + d * 0.6, (16 + 6) * U + d * 3.0, -0.4 + d * 0.4, 0, d * 0.3);
    m.rotation.y = d * 1.2;
    shoot(T, k, { p: [x - 1.6, 3.1, 7.6], l: [x + 0.15, 2.75, -0.4], f: 31 }, { p: [x - 1.0, 2.8, 6.4], l: [x + 0.1, 2.6, -0.4] }, { ease: linear });
  });

  shot("row", 178.3, 182.4, load.scene, (T, k) => {
    line(12);
    shoot(T, k, { p: [-13.5, 2.2, 5.2], l: [-9.4, 2.0, -0.6], f: 34 }, { p: [7.2, 2.2, 5.2], l: [11.3, 2.0, -0.6] }, { ease: smoothstep, sway: 0.001 });
  });

  const muzzle = new THREE.Vector3();
  const stand = (T: number, aimK: number, kick: number): Pose => lerpPose(
    pose(idle(T), { armR: [-1.05, 0, 0.42], armL: [-1.05, 0, -0.42], neck: [0.32, 0, 0] }),
    { hips: [0, 0, 0], neck: [0.04 - kick * 0.1, 0, 0], armR: [-1.5 - kick * 0.32, 0, 0.1], armL: [-1.46 - kick * 0.3, 0, -0.62], legR: [-0.12, 0, 0.05], legL: [0.14, 0, -0.05] },
    aimK,
  );
  const recoil = (T: number, times: readonly number[]) => times.reduce((v, s) => v + (T >= s ? Math.exp(-(T - s) * 9) * Math.min(1, (T - s) * 50 + 0.3) : 0), 0);

  function vault(T: number, aimK: number): number {
    look(EMBER);
    const kick = recoil(T, B.TEST_SHOTS);
    const since = B.TEST_SHOTS.reduce((v, s) => v + (T > s ? Math.exp(-(T - s) * 0.55) * 0.5 : 0), 0);
    cellar.ambient(T, since);
    cellar.zhang.at(0.12, 0, 1.7, Math.PI).pose(stand(T, aimK, kick)).face(T, "narrow");
    cellar.gun.slide.position.z = 3.6 - Math.min(1, kick) * 1.6;
    cellar.gun.clip.position.set(0, -0.6, 0);
    cellar.gun.clip.visible = true;
    cellar.holes.forEach((h, i) => { h.visible = T > B.TEST_SHOTS[i]!; });
    cellar.zhang.root.updateWorldMatrix(true, true);
    cellar.gun.muzzle.getWorldPosition(muzzle);
    const light = cellar.shots(T, [...B.TEST_SHOTS], muzzle);
    look({ aberration: Math.min(0.03, kick * 0.03), exposure: 1.1 + light * 0.004 });
    const hit = B.TEST_SHOTS.reduce((v, s) => v + (T > s ? Math.exp(-(T - s) * 14) : 0), 0);
    cellar.bundle.rotation.x = -hit * 0.12;
    cellar.bundle.position.z = -2.72 - hit * 0.03;
    return kick;
  }

  shot("magazine", 182.4, 187.4, cellar.scene, (T, k) => {
    vault(T, 0);
    const clip = 1 - smoothstep(seg(T, 183.3, B.CLIP_IN));
    cellar.gun.clip.visible = T > 183.0;
    cellar.gun.clip.position.y = -0.6 - clip * 7;
    cellar.gun.clip.position.z = -clip * 1.5;
    const rack = Math.sin(seg(T, B.RACK - 0.3, B.RACK + 0.12) * Math.PI);
    cellar.gun.slide.position.z = 3.6 - rack * 2;
    cellar.zhang.pose(pose(stand(T, 0, 0), { armL: [-1.05 - rack * 0.12, 0, -0.42 - clip * 0.25 + rack * 0.1] }));
    shoot(T, k, { p: [-0.75, 1.42, -0.05], l: [0.1, 1.24, 1.6], f: 34 }, { p: [-0.62, 1.42, 0.12] }, { ease: linear });
  });

  shot("target", 187.4, 190.25, cellar.scene, (T, k) => {
    vault(T, smoothstep(seg(T, 187.6, 188.9)));
    shoot(T, k, { p: [0.95, 1.78, 2.95], l: [0.0, 1.14, -2.7], f: 36 }, { p: [0.88, 1.74, 2.7] }, { ease: linear });
  });

  shot("shot-one", 190.25, 191.5, cellar.scene, (T, k) => {
    const kick = vault(T, 1);
    shoot(T, k, { p: [-0.35, 1.2, -1.2], l: [0.1, 1.28, 1.7], f: 34 }, {}, { jolt: kick });
  });
  shot("shot-two", 191.5, 192.65, cellar.scene, (T, k) => {
    const kick = vault(T, 1);
    shoot(T, k, { p: [0.42, 1.2, -1.7], l: [0, 1.12, -2.72], f: 36 }, {}, { jolt: kick });
  });
  shot("shot-three", 192.65, 193.9, cellar.scene, (T, k) => {
    const kick = vault(T, 1);
    shoot(T, k, { p: [-0.62, 1.6, 0.6], l: [0.08, 1.5, 1.7], f: 34 }, {}, { jolt: kick });
  });
  shot("shot-four", 193.9, 197.2, cellar.scene, (T, k) => {
    const kick = vault(T, 1 - smoothstep(seg(T, 195.6, 196.8)));
    shoot(T, k, { p: [1.35, 2.05, 2.85], l: [-0.2, 0.95, -1.2], f: 50 }, { p: [1.3, 2.0, 2.75] }, { jolt: kick, ease: linear });
  });

  shot("wound", 197.2, 200.3, autopsy.scene, (T, k) => {
    look({ ...EMBER, exposure: 1.0, saturation: 0.82 });
    autopsy.palm.position.set(0, -50, 0);
    autopsy.crumble(new THREE.Vector3(0, -50, 0), 0);
    autopsy.beef.visible = true;
    shoot(T, k, { p: [-3.5, 8.5, 9.5], l: [0.4, 1.4, 0.6], f: 36 }, { p: [-1.0, 7.4, 7.0], l: [0.4, 2, -0.2] }, { ease: linear });
  });

  shot("gravel", 200.3, 208, autopsy.scene, (T, k) => {
    look({ ...EMBER, exposure: 1.05, saturation: 0.95 });
    autopsy.beef.visible = true;
    const p = seg(T, B.CRUMBLE, 202.8);
    const o = new THREE.Vector3(0.4, 5.4, 2.2);
    const pour = seg(T, 205.6, 208);
    autopsy.palm.position.copy(o);
    autopsy.palm.rotation.set(0.0, 0.0, pour > 0 ? -smoothstep(pour * 1.6) * 1.5 : Math.sin(T * 2) * 0.01);
    const pit = o.clone();
    pit.x += pour * pour * 3.2;
    pit.y -= pour * pour * 16;
    autopsy.crumble(pit, p);
    look({ fade: smoothstep(seg(T, 206.8, 207.8)) });
    shoot(T, k, { p: [-1.2, 12.0, 8.6], l: [0.4, 5.6, 2.4], f: 34 }, { p: [0.0, 11.2, 8.0] }, { ease: linear });
  });

  // ----------------------------------------------------------------------- V
  const CABIN: Partial<Look> = { exposure: 1.1, bloom: 0.7, threshold: 0.95, contrast: 1.06, saturation: 0.9, vignette: 0.75, lift: [0.0, 0.004, 0.012], gain: [0.95, 1.0, 1.08] };
  const unitAt = (T: number) => {
    const a = smoothstep(seg(T, 208.9, B.UNIT_SET));
    cabin.unit.position.set(lerp(0.32, 0.12, a), lerp(1.12, 1.25, a), lerp(-0.72, -1.2, a));
    cabin.unit.rotation.set(0, 0, lerp(-0.5, 0.04, a));
    const blink = (T * 0.8) % 1 < 0.16;
    cabin.led.visible = blink;
    cabin.ledLight.position.copy(cabin.unit.position).add(new THREE.Vector3(0.05, 0.03, 0.12));
    cabin.ledLight.intensity = blink ? 0.5 : 0;
  };

  shot("alibi", 208, 213, cabin.scene, (T, k) => {
    look({ ...CABIN, fade: 1 - smoothstep(seg(T, 208, 208.6)) });
    unitAt(T);
    const reach = smoothstep(seg(T, 208.5, B.UNIT_SET)) * (1 - smoothstep(seg(T, 211, 212.2)));
    cabin.zhang.root.visible = true;
    const leave = smoothstep(seg(T, 212.0, 213.4));
    cabin.zhang.at(0.42 + leave * 0.8, -0.05 + Math.sin(T * 0.6) * 0.015, -0.42 + leave * 0.5, Math.PI + 0.55 - leave * 0.9, 0, 0.03).pose(pose(float(T * 0.6), { hips: [0.02, 0, 0], neck: [0.06, -0.12 + smoothstep(seg(T, 210.8, 211.4)) * 0.3, 0], armR: [-0.7, 0, 0.2], armL: [-0.75 - reach * 0.72, 0, 0.1 - reach * 0.12] })).face(T);
    shoot(T, k, { p: [-0.95, 1.5, 0.75], l: [0.0, 1.36, -1.1], f: 38 }, { p: [-0.85, 1.48, 0.62] }, { ease: linear });
  });

  shot("absent", 213, 219, cabin.scene, (T, k) => {
    look({ ...CABIN, fade: smoothstep(seg(T, 218.3, 219)) });
    unitAt(T);
    cabin.zhang.root.visible = false;
    shoot(T, k, { p: [-0.18, 1.42, 0.35], l: [-0.1, 1.36, -1.18], f: 34 }, { p: [-0.13, 1.4, -0.12], l: [-0.11, 1.355, -1.18] }, { ease: linear, sway: 0.002 });
  });

  // ---------------------------------------------------------------------- VI
  shot("half-sun", 219, 223.4, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    look({ ...ORBIT, exposure: 1.05, bloom: 0.95, fade: 1 - smoothstep(seg(T, 219, 219.6)) });
    space.fill.intensity = 1.6;
    space.zhang.at(0, -0.9, 0, 0.2, 0.05, 0.12).pose(drift(T)).face(T);
    shoot(T, k, { p: [2.2, -6.3, 23], l: [2.8, -1.0, 0], f: 32 }, { p: [2.0, -5.6, 20.5] }, { ease: linear, sway: 0.0006, roll: 0.03 });
    cam.far = 6000;
  });

  shot("green-light", 223.4, 225.6, space.scene, (T, k) => {
    space.setup("hatch", T, cam, sunset(T));
    space.hatchState(smoothstep(seg(T, B.HATCH_OPEN, 226.4)), T > B.GREEN);
    space.procession(T, 225.7);
    look({ ...ORBIT, scope: 1, exposure: 0.9, bloom: 0.55 });
    space.fill.intensity = 0.12;
    shoot(T, k, { p: [6, 4, GROUP_Z - 62], l: [0.2, 1.1, GROUP_Z + 11], f: 11 }, { f: 10 }, { sway: 0.0009 });
    cam.far = 6000;
  });

  shot("procession", 225.6, 228.3, space.scene, (T, k) => {
    space.setup("hatch", T, cam, sunset(T));
    space.hatchState(smoothstep(seg(T, B.HATCH_OPEN, 226.2)), true);
    space.procession(T, 224.2);
    look({ ...ORBIT, exposure: 1.15, bloom: 0.6 });
    space.fill.intensity = 0.35;
    shoot(T, k, { p: [-5.6, -0.7, GROUP_Z + 3.4], l: [0.2, 1.0, GROUP_Z + 9.5], f: 44 }, { p: [-6.1, -0.9, GROUP_Z + 2.4] }, { ease: linear, sway: 0.002, roll: 0.06 });
    cam.far = 6000;
  });

  shot("forming-up", 228.3, 233.2, space.scene, (T, k) => {
    space.setup("group", T, cam, sunset(T));
    space.photograph(T);
    look({ ...ORBIT, exposure: 1.1 });
    space.fill.intensity = 0.25;
    shoot(T, k, { p: [5.6, 1.4, GROUP_Z - 12.4], l: [0.6, 2.3, GROUP_Z], f: 40 }, { p: [5.0, 1.4, GROUP_Z - 11.6] }, { ease: linear, sway: 0.0015 });
    cam.far = 6000;
  });

  shot("old-chief", 233.2, 239, space.scene, (T, k) => {
    space.setup("group", T, cam, sunset(T));
    space.photograph(T);
    space.photographer.root.visible = false;
    look({ ...ORBIT, exposure: 1.25 });
    space.fill.intensity = 0.55;
    space.fill.color.set(0xf4e4d2);
    const x = space.at(0, 3).home.x;
    const c = space.at(0, 3).actor;
    c.pose(pose(float(T * 0.7), { hips: [-0.03, 0.05, 0], neck: [0.02, 0.4 * Math.sin(seg(T, 234.5, 238.5) * Math.PI), 0.04], armR: [-0.2, 0, 0.15], armL: [-0.5 - Math.sin(T * 1.4) * 0.12, 0, -0.2], legR: [-0.16, 0, 0.05], legL: [-0.05, 0, -0.05] }));
    shoot(T, k, { p: [x + 0.85, 1.42, GROUP_Z - 3.1], l: [x + 0.1, 1.45, GROUP_Z], f: 30 }, { p: [x + 0.6, 1.42, GROUP_Z - 2.7] }, { ease: linear, sway: 0.002 });
    cam.far = 6000;
  });

  /** Sight picture: magnified, breathing, always too steady. */
  function sight(T: number, tx: number, ty: number, tz: number, f: number, breath: number, kick = 0): void {
    look({ ...ORBIT, scope: 1, exposure: 1.12, bloom: 0.5 });
    space.fill.intensity = 0.4;
    const b = breath;
    const x = tx + (Math.sin(T * 0.9) * 0.12 + Math.sin(T * 2.3) * 0.03) * b;
    const y = ty + (Math.sin(T * 1.3) * 0.16 + Math.cos(T * 2.9) * 0.02) * b + kick * 0.5;
    shoot(T, 0, { p: [2.5, 2.2, GROUP_Z - 60], l: [x + kick * 0.06, y, tz], f }, {}, { sway: 0 });
    cam.far = 6000;
  }

  shot("sight-chief", 239, 244.2, space.scene, (T, k) => {
    space.setup("group", T, cam, sunset(T));
    space.photograph(T);
    space.photographer.root.visible = false;
    const c = space.at(0, 3).home;
    sight(T, lerp(1.6, c.x, smoothstep(k * 1.3)), lerp(1.9, 1.35, smoothstep(k * 1.3)), GROUP_Z, lerp(5.6, 4.2, smoothstep(k)), 0.8);
  });

  const faceUs = (T: number, armR: Pose["armR"], armL: Pose["armL"], neck: Pose["neck"] = [0.03, 0, 0]) => pose(drift(T, 0.35), { armR, armL, neck });

  shot("dawn-men", 244.2, 248.5, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    look({ ...ORBIT, exposure: 1.18 });
    space.zhang.dress(space.wardrobe.clear);
    space.fill.intensity = 1.5;
    space.handScope.visible = true;
    const down = smoothstep(seg(T, 244.4, 245.6));
    space.zhang.at(0, 0, 0, -0.06, 0, 0.02).pose(faceUs(T, [-0.3, 0, 0.2], [-1.95 + down * 1.0, 0, -0.42])).face(T, T > 247 ? "narrow" : "neutral");
    shoot(T, k, { p: [-0.55, 1.4, 1.75], l: [0.1, 1.46, 0], f: 31 }, { p: [-0.42, 1.42, 1.5] }, { ease: linear, sway: 0.002 });
    cam.far = 6000;
  });

  const toWorld = (o: THREE.Object3D, p: THREE.Vector3, yaw = 0, pitch = 0, roll = 0) => {
    o.visible = true;
    o.position.copy(p);
    o.rotation.set(pitch, yaw, roll);
  };

  shot("bare-hand", 248.5, 253, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    const off = T > B.GLOVE_OFF;
    space.zhang.dress(off ? space.wardrobe.bare : space.wardrobe.clear);
    look({ ...ORBIT, exposure: 1.18, frost: smoothstep(seg(T, 250.2, 252.6)) * 0.8 });
    space.fill.intensity = 1.35;
    const twist = off ? 0 : Math.sin(seg(T, 248.7, B.GLOVE_OFF) * Math.PI * 3) * 0.08;
    const part = smoothstep(seg(T, B.GLOVE_OFF, 251.2));
    space.zhang.at(0, 0, 0, 0.9 + part * 0.35, 0, 0).pose(pose(drift(T, 0.2), { armR: [-1.32 - part * 0.1, 0, 0.42 - part * 0.3], armL: [-1.36 + part * 0.2, 0, -0.55 - twist - part * 0.35], neck: [0.3, -0.1, 0] })).face(T, "narrow");
    space.zhang.root.updateWorldMatrix(true, true);
    const hand = space.zhang.fig.anchors.handR.getWorldPosition(new THREE.Vector3());
    if (off) {
      const d = T - B.GLOVE_OFF;
      toWorld(space.floatGlove, hand.clone().add(new THREE.Vector3(0.24 + d * 0.06, 0.12 + d * 0.03, 0.1 + d * 0.03)), 0.5 + d * 0.4, 0.5 + d * 0.25, -0.7 + d * 0.3);
    }
    shoot(T, k, { p: [hand.x + 0.35, hand.y + 0.22, hand.z + 1.35], l: [hand.x - 0.02, hand.y + 0.03, hand.z], f: 31 }, { p: [hand.x + 0.22, hand.y + 0.18, hand.z + 1.15] }, { ease: linear, sway: 0.002 });
    cam.far = 6000;
  });

  const twoHands: Pose = { armR: [-1.52, 0, 0.1], armL: [-1.48, 0, -0.6], neck: [0.05, 0, 0] };

  shot("assembly", 253, 258.4, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    space.zhang.dress(space.wardrobe.bare);
    look({ ...ORBIT, exposure: 1.2, frost: 0.4 });
    space.fill.intensity = 1.4;
    const up = smoothstep(seg(T, B.GUN_OUT, 254.9));
    space.gun.root.visible = T > B.GUN_OUT;
    const snapped = T >= B.SCOPE_SNAP;
    space.gun.scope.visible = snapped;
    const jolt = snapped ? Math.exp(-(T - B.SCOPE_SNAP) * 8) : 0;
    space.zhang.at(0, 0, 0, 0.95, 0, 0).pose(pose(drift(T, 0.2), { armR: [lerp(0.3, -1.42, up) - jolt * 0.05, 0, 0.14], armL: [lerp(-1.0, -1.5, smoothstep(seg(T, 254.6, 256.2))), 0, lerp(-0.45, -0.52, up)], neck: [0.2, 0.05, 0] })).face(T, "narrow");
    space.zhang.root.updateWorldMatrix(true, true);
    const seat = space.gun.scope.getWorldPosition(new THREE.Vector3());
    const q = space.gun.root.getWorldQuaternion(new THREE.Quaternion());
    if (!snapped) {
      const d = 1 - Math.pow(seg(T, 254.9, B.SCOPE_SNAP), 2.2);
      space.floatScope.visible = T > 253.2;
      space.floatScope.position.copy(seat).add(new THREE.Vector3(0.12 * d, 0.36 * d, 0.1 * d));
      space.floatScope.quaternion.copy(q);
      space.floatScope.rotateY(d * 0.9);
      space.floatScope.rotateX(d * 0.5);
    }
    const c: V3 = [0.42, 1.32, 0.36];
    shoot(T, k, { p: [c[0] + 0.25, c[1] + 0.12, c[2] + 1.55], l: c, f: 33 }, { p: [c[0] + 0.1, c[1] + 0.14, c[2] + 1.35] }, { ease: linear, sway: 0.002, jolt: jolt * 0.25 });
    cam.far = 6000;
  });

  shot("one-man-one-star", 258.4, 264, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    space.zhang.dress(space.wardrobe.bare);
    look({ ...ORBIT, exposure: 1.12, bloom: 0.95 });
    space.fill.intensity = 1.3;
    space.gun.root.visible = true;
    const up = smoothstep(seg(T, 260.2, 262.4));
    space.zhang.at(0, -0.9, 0, 0, 0, 0).pose(lerpPose(pose(drift(T, 0.4), { armR: [-0.9, 0, 0.12], armL: [-1.0, 0, -0.4] }), pose(drift(T, 0.15), twoHands), up)).face(T, "narrow");
    shoot(T, k, { p: [-3.1, -0.7, 3.6], l: [0.75, 0.3, 0.2], f: 36 }, { p: [-2.8, -0.65, 3.2] }, { ease: linear, sway: 0.001 });
    cam.far = 6000;
  });

  shot("crosshair", 264, 269.8, space.scene, (T, k) => {
    space.setup("group", T, cam, sunset(T));
    space.photograph(T);
    space.photographer.root.visible = false;
    const c = space.at(0, 3).home;
    sight(T, c.x, 1.28, GROUP_Z, lerp(4.4, 3.3, smoothstep(k)), lerp(0.7, 0.06, smoothstep(k)));
  });

  function gunman(T: number): number {
    space.setup("zhang", T, cam, sunset(T));
    space.zhang.dress(space.wardrobe.bare);
    space.gun.root.visible = true;
    look({ ...ORBIT, exposure: 1.18 });
    space.fill.intensity = 0.85;
    const kick0 = recoil(T, B.VOLLEY);
    space.zhang.at(0, -0.02 * kick0, -0.03 * kick0, 0, 0, 0).pose(pose(drift(T, 0.12), twoHands, { armR: [-1.52 - kick0 * 0.1, 0, 0.1], armL: [-1.48 - kick0 * 0.09, 0, -0.6] })).face(T, "narrow");
    const kick = space.fire(T, B.VOLLEY);
    space.gun.slide.position.z = 3.6 - Math.min(1, kick) * 1.5;
    return kick;
  }

  shot("fire-front", 269.8, 271.5, space.scene, (T, k) => {
    const kick = gunman(T);
    shoot(T, k, { p: [0.62, 1.82, 2.0], l: [0.0, 1.38, 0], f: 34 }, {}, { jolt: kick * 0.12, sway: 0.001 });
    cam.far = 6000;
  });
  shot("fire-side", 271.5, 273.0, space.scene, (T, k) => {
    const kick = gunman(T);
    shoot(T, k, { p: [2.1, 1.42, 0.75], l: [-0.05, 1.32, 0.5], f: 34 }, {}, { jolt: kick * 0.12, sway: 0.001 });
    cam.far = 6000;
  });

  const reload = (T: number, span: readonly [number, number]) => {
    const [a, b] = span;
    space.gun.clip.visible = T < a || T > b - 0.35;
    const into = 1 - smoothstep(seg(T, b - 0.35, b));
    if (T > a) space.gun.clip.position.set(0, -0.6 - into * 5, -into);
    else space.gun.clip.position.set(0, -0.6, 0);
    if (T > a) {
      const grip = space.gun.root.getWorldPosition(new THREE.Vector3());
      const d = T - a;
      toWorld(space.floatClip, grip.add(new THREE.Vector3(0.02 + d * 0.05, -0.1 - d * 0.34, -d * 0.05)), d * 0.7, d * 1.3, d * 0.5);
    }
    return smoothstep(seg(T, a, a + 0.4)) * (1 - smoothstep(seg(T, b, b + 0.4)));
  };

  shot("reload-one", 273.0, 275.35, space.scene, (T, k) => {
    gunman(T);
    const w = reload(T, B.RELOAD_1);
    space.zhang.pose(pose(drift(T, 0.12), twoHands, { armL: [-1.48 + w * 0.45, 0, -0.6 + w * 0.12] }));
    shoot(T, k, { p: [-1.15, 1.72, 1.35], l: [-0.1, 1.18, 0.5], f: 34 }, { p: [-1.05, 1.68, 1.28] }, { ease: linear, sway: 0.001 });
    cam.far = 6000;
  });

  shot("firefly", 275.35, 278.5, space.scene, (T, k) => {
    gunman(T);
    space.fire(T, B.VOLLEY, 4.5);
    look({ ...ORBIT, exposure: 1.1, bloom: 1.3, threshold: 0.8 });
    shoot(T, k, { p: [-12, 1.6, -31], l: [-0.9, 3.3, 0], f: 27 }, { p: [-11.7, 1.6, -30.4] }, { ease: linear, sway: 0 });
    cam.far = 6000;
  });

  shot("reload-two", 278.5, 280.8, space.scene, (T, k) => {
    gunman(T);
    const w = reload(T, B.RELOAD_2);
    space.zhang.pose(pose(drift(T, 0.12), twoHands, { armL: [-1.48 + w * 0.45, 0, -0.6 + w * 0.12], neck: [0.05 + w * 0.22, 0, 0] }));
    shoot(T, k, { p: [0.45, 1.86, 1.4], l: [0.0, 1.45, 0], f: 32 }, {}, { ease: linear, sway: 0.001 });
    cam.far = 6000;
  });

  shot("no-one-in-particular", 280.8, 286, space.scene, (T) => {
    space.setup("group", T, cam, sunset(T));
    space.photograph(T);
    space.photographer.root.visible = false;
    const a = space.at(0, 2).home, y = space.at(0, 5).home;
    const move = easeInOutCubic(seg(T, 282.7, 284.0));
    sight(T, lerp(a.x, y.x + 0.12, move), lerp(1.25, 1.2, move), GROUP_Z, 3.4, 0.09, recoil(T, B.CLIP_3));
    const f = B.CLIP_3.reduce((v, s) => v + (T >= s && T < s + 0.07 ? 1 : 0), 0);
    look({ exposure: 1.12 + f * 0.55 });
  });

  shot("ten-seconds", 286, 289.9, space.scene, (T, k) => {
    gunman(T);
    look({ frost: 0.55 });
    space.fill.intensity = 1.1;
    const low = smoothstep(seg(T, 286.4, 287.6));
    space.zhang.pose(pose(drift(T, 0.12), twoHands, { armR: [-1.52 + low * 0.35, 0, 0.1], armL: [-1.48 + low * 0.35, 0, -0.6] })).face(T, "narrow");
    shoot(T, k, { p: [-0.35, 1.44, 1.45], l: [0.08, 1.47, 0], f: 30 }, { p: [-0.25, 1.45, 1.2] }, { ease: linear, sway: 0.001 });
    cam.far = 6000;
  });

  shot("look-here", 289.9, 292.6, space.scene, (T, k) => {
    space.setup("group", T, cam, sunset(T));
    space.photograph(T);
    look({ ...ORBIT, exposure: 1.2 });
    space.fill.intensity = 0.35;
    space.photographer.at(1.2, 0.35, GROUP_Z - 8.8, -0.12, 0.05, 0.04);
    shoot(T, k, { p: [2.5, 1.75, GROUP_Z - 11.2], l: [0.1, 1.75, GROUP_Z], f: 37 }, { p: [2.4, 1.7, GROUP_Z - 10.9] }, { ease: linear, sway: 0.0015 });
    cam.far = 6000;
  });

  const inFlight = (T: number, k: number, p0: V3, p1: V3, l: V3, f: number, ease: Ease = linear) => {
    space.setup("zhang", T, cam, sunset(T));
    space.zhang.root.visible = false;
    look({ ...ORBIT, exposure: 1.1, bloom: 0.9 });
    space.fill.intensity = 1.3;
    space.sun.intensity = 2.6;
    space.flight(T, 0);
    shoot(T, k, { p: p0, l, f }, { p: p1 }, { ease, sway: 0 });
    cam.far = 6000;
  };

  shot("in-flight", 292.6, 294.5, space.scene, (T, k) => inFlight(T, k, [-0.9, -0.62, 2.0], [-0.7, -0.55, 1.35], [0.6, 0.35, -4], 34));

  shot("he-was-blessed", 294.5, 295.4, home.scene, (T, k) => {
    room(T, { stones: "table", zhang: false });
    home.collector.root.visible = true;
    home.cup2.position.set(-0.05, 1.05, -0.45);
    home.collector.pose(collectorSit(T, { neck: [-0.02, 0.05, 0], armR: [-1.3, 0, 0.45], armL: [-1.25, 0, -0.35] })).face(T, "smile");
    look({ saturation: 0.7, exposure: 1.35, bloom: 1.1 });
    overZhang(T, k, 0.75, 24);
  });

  shot("in-flight-close", 295.4, 296.7, space.scene, (T, k) => inFlight(T, k, [0.1, 0.12, -3.2], [-0.05, 0.02, 1.2], [0.2, 0.22, -30], 40, (x) => x * x));

  const picture = (T: number, k: number) => {
    shoot(T, k, { p: [0.2, 1.75, GROUP_Z - 10.6], l: [0.15, 1.85, GROUP_Z], f: 30 }, {}, { sway: 0 });
    cam.far = 6000;
  };

  shot("say-cheese", 296.7, B.IMPACT, space.scene, (T, k) => {
    space.setup("group", T, cam, sunset(T));
    space.photograph(T);
    space.photographer.root.visible = false;
    look({ ...ORBIT, exposure: 1.1, bloom: 0.5 });
    space.fill.intensity = 0.45;
    picture(T, k);
  });

  /** The shutter closes on the first wound. The only record of it is a souvenir. */
  shot("the-photograph", B.IMPACT, 299.6, space.scene, (T, k) => {
    const frozen = B.IMPACT + 0.2;
    space.setup("group", frozen, cam, sunset(frozen));
    space.photograph(frozen);
    space.photographer.root.visible = false;
    space.fill.intensity = 0.9;
    space.fill.color.set(0xffffff);
    space.fill.position.set(0, 2, GROUP_Z - 12);
    look({ ...ORBIT, exposure: 0.72, bloom: 0.3, still: 1, grain: 0.09, flash: Math.pow(1 - seg(T, B.IMPACT, B.IMPACT + 0.55), 2) });
    picture(frozen, 0);
    stage.time = frozen;
    void k;
  });

  const headOf = (a: { fig: { joints: { neck: THREE.Object3D } } }) => {
    const n = a.fig.joints.neck;
    n.updateWorldMatrix(true, false);
    return { eye: n.localToWorld(new THREE.Vector3(0, 4, 0)), front: new THREE.Vector3(0, 0, 1).applyQuaternion(n.getWorldQuaternion(new THREE.Quaternion())) };
  };

  shot("silence", 299.6, 306.2, space.scene, (T, k) => {
    space.setup("group", T, cam, sunset(T));
    space.photograph(T);
    space.photographer.root.visible = false;
    sight(T, lerp(-0.2, -0.4, k), lerp(1.7, 1.45, k), GROUP_Z, lerp(8.4, 6.2, smoothstep(k)), 0.22);
    look({ saturation: 0.85, exposure: 1.2 });
  });

  shot("snow", 306.2, 310.4, space.scene, (T, k) => {
    space.setup("group", T, cam, sunset(T));
    space.photograph(T);
    space.photographer.root.visible = false;
    look({ ...ORBIT, exposure: 0.95, bloom: 0.8 });
    space.fill.intensity = 0.75;
    space.fill.color.set(0xffb98a);
    const { eye, front } = headOf(space.at(0, 3).actor);
    const near = (d: number, side: number): V3 => [eye.x + front.x * d + side, eye.y + front.y * d - 0.1, eye.z + front.z * d];
    shoot(T, k, { p: near(3.3, 0.9), l: [eye.x + 0.25, eye.y - 0.12, eye.z], f: 33 }, { p: near(2.8, 0.7) }, { ease: linear, sway: 0.002, roll: 0.12 });
    cam.far = 6000;
  });

  shot("witness", 310.4, 313, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    space.zhang.dress(space.wardrobe.bare);
    space.gun.root.visible = true;
    look({ ...ORBIT, exposure: 1.2, frost: 0.65 });
    space.fill.intensity = 1.1;
    space.zhang.at(0, 0, 0).pose(pose(drift(T, 0.12), twoHands, { armR: [-1.2, 0, 0.1], armL: [-1.16, 0, -0.6] })).face(T, "narrow");
    shoot(T, k, { p: [-0.12, 1.47, 1.12], l: [0.02, 1.49, 0], f: 29 }, { p: [-0.1, 1.47, 1.04] }, { ease: linear, sway: 0.001 });
    cam.far = 6000;
  });

  shot("read-my-lips", 313, 317.8, space.scene, (T, k) => {
    space.setup("group", T, cam, sunset(T));
    space.photograph(T);
    space.photographer.root.visible = false;
    const { eye } = headOf(space.at(0, 6).actor);
    sight(T, eye.x, eye.y - 0.1, eye.z, lerp(2.2, 4.6, smoothstep(seg(T, 315.8, 317.8))), 0.2);
    look({ exposure: 1.15 });
    space.fill.intensity = 0.95;
  });

  shot("retreat", 317.8, 322.6, space.scene, (T, k) => {
    space.setup("group", T, cam, sunset(T));
    space.photograph(T);
    look({ ...ORBIT, exposure: 1.4, bloom: 0.9 });
    space.fill.intensity = 0.55;
    shoot(T, k, { p: [-7, 5.5, GROUP_Z - 14], l: [4, 5, GROUP_Z + 70], f: 38 }, { p: [-6.5, 5.5, GROUP_Z - 10] }, { ease: linear, sway: 0.0008 });
    cam.far = 6000;
  });

  // --------------------------------------------------------------------- VII
  shot("father", 322.6, 327.2, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    space.zhang.dress(space.wardrobe.bare);
    space.gun.root.visible = true;
    look({ ...ORBIT, exposure: 1.25 });
    space.fill.intensity = 1.0;
    space.fill.color.set(0xa9bbd6);
    const low = smoothstep(seg(T, 322.8, 324.4));
    const lift = smoothstep(seg(T, 324.6, 325.8));
    space.zhang.at(0, 0, 0, 0.1, 0, 0.02).pose(pose(drift(T, 0.3), { armR: [-1.2 + low * 0.85, 0, 0.12], armL: [-1.16 + low * 0.85, 0, -0.6 + low * 0.4], neck: [0.12 - lift * 0.36, lift * 0.12, 0] })).face(T, T > 326.5 ? "closed" : "neutral");
    shoot(T, k, { p: [-0.62, 1.32, 1.7], l: [0.12, 1.47, 0], f: 31 }, { p: [-0.5, 1.32, 1.5] }, { ease: linear, sway: 0.002 });
    cam.far = 6000;
  });

  shot("burn", 327.2, 332, space.scene, (T, k) => {
    space.setup("zhang", T, cam, sunset(T));
    space.zhang.dress(space.wardrobe.gold);
    look({ ...ORBIT, exposure: 1.35, bloom: 1.0, fade: smoothstep(seg(T, 331.1, 331.95)) });
    space.fill.intensity = 0.55;
    const u = Math.max(0, T - B.BURN);
    const d = u * u * 2.6;
    space.zhang.at(d * 0.34, -0.9 + d * 0.3, -d, Math.PI * 0.92, 0.25 + 0.35 * smoothstep(u), 0.05).pose(pose(drift(T, 0.3), { armR: [-0.1, 0, 0.12], armL: [-0.1, 0, -0.12], legR: [0.1, 0, 0.03], legL: [0.16, 0, -0.03], neck: [-0.25, 0, 0] })).face(T);
    space.thrust(T, smoothstep(seg(T, B.BURN - 0.05, B.BURN + 0.25)));
    shoot(T, k, { p: [-1.5, -0.6, 6.4], l: [1.3, 0.75, 0], f: 36 }, { p: [-1.6, -0.6, 6.9] }, { ease: linear, sway: 0.001 });
    cam.far = 6000;
  });

  shot("the-news", 332, 337.2, home.scene, (T, k) => {
    room(T, { stones: "gone", zhang: false });
    look({ fade: 1 - smoothstep(seg(T, 332, 332.7)), saturation: 0.9 });
    home.cup.position.set(0.42, -5, 0.34);
    home.cup2.position.set(0.2, 0.83, -0.32);
    const stop = smoothstep(seg(T, 334.8, 335.4));
    home.specimen.position.set(-0.12, 0.9 + (1 - stop) * 0.05, 0.02);
    home.specimen.rotation.set(-0.3, 0.15 + Math.min(T, 335) * 0.35, 0);
    home.glass.position.set(-0.14, lerp(1.06, 1.0, stop), -0.24);
    home.glass.rotation.set(-0.55 - stop * 0.3, 0, 0.1);
    home.collector.pose(collectorSit(T, { neck: [0.42 - stop * 0.34, stop * 0.5, 0], hips: [0.1 - stop * 0.08, 0, 0], armR: [-1.4, 0, 0.24], armL: [-1.1, 0, -0.3] })).face(T);
    shoot(T, k, { p: [1.42, 1.32, 1.1], l: [0.1, 1.08, -0.6], f: 34 }, { p: [1.28, 1.3, 0.95] }, { ease: linear });
  });

  shot("he-turns", 337.2, 340.2, home.scene, (T, k) => {
    room(T, { stones: "gone", zhang: false });
    home.cup.position.set(0.42, -5, 0.34);
    look({ exposure: 1.2, saturation: 0.88 });
    const turn = smoothstep(seg(T, 337.7, 339.6));
    home.collector.at(-0.2, -0.17, -0.95, 0.1 + turn * 1.35).pose(collectorSit(T, { neck: [0.05, 0.25 + turn * 0.95, 0], hips: [0, 0, 0], armR: [-0.7, 0, 0.1], armL: [-0.7, 0, -0.1] })).face(T);
    home.spill.position.set(0.9, 1.5, -1.9);
    shoot(T, k, { p: [1.8, home.shelfY + 0.2, -2.8], l: [0.55, home.shelfY + 0.02, -1.2], f: 42 }, { p: [1.78, home.shelfY + 0.19, -2.72] }, { ease: linear, sway: 0.0006 });
  });

  shot("three-absences-again", 340.2, 342.4, home.scene, (T, k) => absences(T, k));

  shot("lamp", 342.4, 346, home.scene, (T, k) => {
    const on = T < B.LAMP_OFF;
    room(T, { stones: "gone", zhang: false, lit: on });
    home.spill.position.set(0.9, 1.5, -1.9);
    home.spill.intensity = 1.5;
    home.steam.visible = false;
    home.cup.position.set(0.42, -5, 0.34);
    look({ saturation: 0.85, exposure: 1.15, fade: smoothstep(seg(T, 345.4, 346)) });
    home.collector.at(-0.2, -0.17, -0.95, 1.45).pose(collectorSit(T, { neck: [0.1 + smoothstep(seg(T, 343.4, 344.4)) * 0.28, 0.6, 0], armR: [-0.7, 0, 0.1], armL: [-0.7, 0, -0.1] })).face(T, T > 344.2 ? "closed" : "neutral");
    if (!on) {
      home.key.intensity = 0;
      home.spill.intensity = 0.05;
      home.bulb.visible = home.beam.visible = false;
    }
    shoot(T, k, { p: [1.35, 1.16, -1.55], l: [-0.18, 1.2, -0.95], f: 30 }, { p: [1.15, 1.16, -1.48] }, { ease: linear, sway: 0.002 });
  });

  shot("wanderer", 346, 356, space.scene, (T, k) => {
    space.setup("void", T, cam, -0.75);
    look({ ...ORBIT, bloom: 0.45, exposure: 0.8, fade: Math.max(1 - smoothstep(seg(T, 346, 347)), smoothstep(seg(T, 354.6, 355.9))) });
    space.sun.position.set(-26, 13, 9);
    space.sun.target.position.set(0, 0, 0);
    space.sun.color.set(0xfff0dc);
    space.sun.intensity = 4.2;
    space.fill.position.set(12, -5, -10);
    space.fill.intensity = 1.1;
    space.ambient.intensity = 0.1;
    space.last.visible = true;
    const go = Math.pow(seg(T, 346.5, 354.5), 3.3);
    space.last.position.set(-0.15 + Math.sin(k * Math.PI) * 0.9, -Math.sin(k * Math.PI) * 0.15, 1.9 - go * 240);
    space.last.rotation.set(T * 0.23 + 0.5, T * 0.11, 0.9 + T * 0.17);
    shoot(T, k, { p: [0, 0, 4.7], l: [0, 0, 0], f: 30 }, { p: [0, 0, 5.0] }, { ease: linear, sway: 0.001 });
    cam.far = 6000;
  });

  /** Stage one representative frame per set so its programs are ready before its cut. */
  const warm = [20, 33, 43, 139, 155, 170, 186, 199, 210, 122, 126, 230, 271, 301].map((t) => () => {
    const s = shots.find((x) => t >= x.start && t < x.end)!;
    s.update!({ context: stage, shot: s, time: t, previousTime: t, delta: 0, duration: B.DURATION, reason: "init", localTime: t - s.start, progress: (t - s.start) / (s.end - s.start) });
  });

  return { shots, warm };
}

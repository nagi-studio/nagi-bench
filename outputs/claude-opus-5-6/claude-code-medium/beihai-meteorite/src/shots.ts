import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import { easeInOutCubic, lerp, segmentProgress as seg, smoothstep } from "@agentbench/cinematic-player";
import { lerpPose, walk, type Pose } from "@agentbench/voxel-kit";
import type { Actor, Expr } from "./cast";
import type { Overlay } from "./fx";
import type { House } from "./sets/house";
import type { Basement, Cabin, Workshop } from "./sets/rooms";
import type { Crowd, Orbit, Station } from "./sets/space";
import { glyphMesh, hash } from "./vox";
import { voiceCues } from "./voice";

export const DURATION = 346;

export interface Film {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  overlay: Overlay;
  house: House;
  workshop: Workshop;
  basement: Basement;
  cabin: Cabin;
  orbit: Orbit;
  station: Station;
  title: THREE.Mesh;
}

/* ---------- small acting and camera vocabulary ------------------------------- */

const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const ease = (t: number, a: number, b: number) => smoothstep(seg(t, a, b));
const HALF = Math.PI / 2;

function cam(f: Film, p: [number, number, number], at: [number, number, number], fov: number, o: { roll?: number; shake?: number; t?: number; up?: THREE.Vector3 } = {}): void {
  const c = f.camera;
  const s = o.shake ?? 0, t = o.t ?? 0;
  const n = (k: number) => (Math.sin(t * 1.3 + k * 7) + Math.sin(t * 2.1 + k * 3.1) * 0.6 + Math.sin(t * 0.7 + k * 1.7)) * s;
  c.position.set(p[0] + n(1), p[1] + n(2), p[2] + n(3));
  if (o.up) c.up.copy(o.up); else c.up.set(0, 1, 0);
  c.lookAt(at[0] + n(4) * 0.6, at[1] + n(5) * 0.6, at[2] + n(6) * 0.6);
  if (o.roll) c.rotateZ(o.roll);
  if (c.fov !== fov) c.fov = fov;
  c.updateProjectionMatrix();
  c.updateMatrixWorld(true);
}
const mix3 = (a: [number, number, number], b: [number, number, number], k: number): [number, number, number] => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

/** Mouth texels open only while that character's line is on the timeline. */
function speaking(who: string, t: number): boolean {
  const cue = voiceCues.find((c) => c.speaker === who && c.kind !== "monologue" && t >= c.start && t < c.end - 0.15);
  return !!cue && hash(Math.floor(t * 7.5), cue.text.length) > 0.38;
}
const blink = (t: number, seed: number) => (t + seed * 1.93) % (3.1 + (seed % 3) * 0.7) < 0.13;
function face(a: Actor, who: string, t: number, e: Expr = {}, seed = 1): void {
  a.express({ blink: blink(t, seed) || undefined, ...e, mouth: speaking(who, t) ? "open" : e.mouth });
}
/** Standing at rest with a slow weight shift and breath. */
function stand(t: number, o: Pose = {}): Pose {
  const b = Math.sin(t * 1.5) * 0.012, w = Math.sin(t * 0.4) * 0.015;
  const base: Pose = { hips: [0.01, w, 0], neck: [b, -w, 0], armR: [0.03 + b * 2, 0, -0.05], armL: [0.03 - b * 2, 0, 0.05], legR: [-0.01, 0, 0], legL: [-0.01, 0, 0], lift: b * 4 };
  return { ...base, ...o };
}
const bend = (k: number, o: Pose = {}): Pose => ({ hips: [k, 0, 0], legR: [-k, 0, 0], legL: [-k, 0, 0], ...o });

/* ---------- timing of the kill, shared by picture and sound -------------------- */

const burst = (a: number) => Array.from({ length: 10 }, (_, i) => a + i * 0.235);
export const SHOTS_FIRED = [...burst(263.7), ...burst(268.5), ...burst(272.0)];
export const TEST_SHOTS = [195.6, 196.5, 197.25, 197.95];
export const IMPACT = 284.2;

/** Sun elevation over the limb, one continuous sunset under the whole film. */
export function elevation(t: number): number {
  const k: [number, number][] = [[77, 4.2], [107, 3.0], [142, 1.35], [152, 0.95], [169, 0.35], [214, -0.05], [230, -0.25], [262, -0.45], [284, -0.6], [300, -0.75], [309, -0.95], [313.5, -1.12], [318, -1.7]];
  if (t <= k[0]![0]) return k[0]![1];
  for (let i = 1; i < k.length; i++) if (t < k[i]![0]) return lerp(k[i - 1]![1], k[i]![1], (t - k[i - 1]![0]) / (k[i]![0] - k[i - 1]![0]));
  return -1.7;
}

/* ---------- shot table --------------------------------------------------------- */

type Draw = (f: Film, t: number, l: number, p: number) => void;
const shots: Shot<Film>[] = [];
function shot(id: string, start: number, end: number, draw: Draw): void {
  shots.push({
    id, start, end,
    update: ({ context, time, localTime, progress }) => {
      context.overlay.reset(time, context.camera.aspect);
      draw(context, time, localTime, progress);
      if (context.scene === context.house.scene) context.house.steam.end();
    },
  });
}

/* ---- I. The house of stones ---- */

function house(f: Film, t: number): House {
  const h = f.house;
  f.scene = h.scene;
  h.reset(t);
  f.title.visible = false;
  return h;
}
const HOST = [-1.1, 0, 0.06] as const, GUEST = [1.1, 0, 0.06] as const;
function pair(h: House, t: number, host: Pose = {}, guest: Pose = {}, eh: Expr = {}, eg: Expr = {}): void {
  h.host.put(...HOST, HALF, stand(t + 3, host));
  h.zhang.put(...GUEST, -HALF, stand(t, guest));
  face(h.host, "收藏者", t, eh, 2);
  face(h.zhang, "章北海", t, eg, 5);
}

// A planet, or an asteroid: only the rim is lit and the dust stands in for stars.
shot("01-asteroid", 0, 11, (f, t, _l, p) => {
  const h = house(f, t);
  h.power(0);
  h.rim.position.set(-1.02, 1.55, -2.22);
  h.rim.intensity = 0.5 + 0.25 * ease(t, 0, 5);
  h.hero.rotation.set(0.35, 0.4 + t * 0.055, 0.12);
  h.dust.position.z += 0.2;
  f.title.visible = true;
  f.title.position.set(-0.4, 1.32, -2.02);
  f.title.rotation.y = -0.12;
  f.title.scale.setScalar(0.72);
  const k = t < 0.02 ? 1 : ease(t, 1.4, 3.6) * (1 - ease(t, 8.6, 10.2));
  (f.title.material as THREE.MeshBasicMaterial).color.setRGB(0.95 * k, 0.74 * k, 0.5 * k);
  f.title.visible = k > 0.01;
  cam(f, mix3([-0.52, 1.325, -1.49], [-0.5, 1.33, -1.43], p), [-0.49, 1.315, -2.1], 27);
  f.overlay.fade(t < 0.02 ? 0 : 1 - ease(t, 0, 1.6));
});
// The lights come on: it was only a cabinet. Seen from the stone's side of the glass.
shot("02-behind-glass", 11, 18, (f, t, l) => {
  const h = house(f, t);
  const flick = t < 11.12 ? 0.15 : t < 11.22 ? 0.75 : t < 11.34 ? 0.3 : 1;
  h.power(flick);
  h.showDoor();
  h.stripMesh.visible = false;
  h.hero.rotation.set(0.35, 1.0, 0.12);
  h.lens.visible = true;
  const turn = ease(t, 14.9, 15.8);
  h.host.put(-0.62, 0, -1.02, Math.PI - turn * 1.0, bend(0.14 - turn * 0.1, {
    neck: [0.02 + Math.sin(t * 0.9) * 0.03, -0.12 - turn * 0.35, 0], armR: [-1.75 + turn * 0.7, 0, 0.3], armL: [-0.25, 0, 0.05],
  }));
  face(h.host, "收藏者", t, { mouth: "smile", brow: l < 2 ? "up" : "rest", look: turn > 0.3 ? -1 : 0 }, 2);
  const go = ease(t, 11.2, 14.4);
  const w = walk(t, 0.85);
  h.zhang.put(lerp(1.3, 0.72, go), 0, lerp(3.3, 0.75, go), Math.PI + 0.42, lerpPose(w, stand(t), ease(t, 13.7, 14.5)));
  face(h.zhang, "章北海", t, {}, 5);
  cam(f, [-0.46, 1.45, -2.29], [0.02, 1.38, 0], 47 - l * 0.4);
});
shot("03-museum", 18, 24.2, (f, t, _l, p) => {
  const h = house(f, t);
  pair(h, t, { neck: [-0.02, 0.5 * Math.sin(p * 3), 0], armL: [-0.9 * ease(t, 19.6, 20.6) * (1 - ease(t, 23, 24)), 0, 0.9], armR: [-0.3, 0, -0.05] },
    { neck: [0, 0.5 * ease(t, 20.4, 21.4), 0] }, { mouth: "smile" }, { look: t > 21 ? 1 : 0 });
  h.steamAt(t, v3(0.52, 0.9, 0.2));
  cam(f, mix3([0.5, 1.5, 3.5], [-0.15, 1.42, 2.75], easeInOutCubic(p)), [0, 1.16, -0.5], 38);
});
shot("04-seller", 24.2, 26.4, (f, t) => {
  const h = house(f, t);
  pair(h, t, bend(0.1, { neck: [0.02, 0, 0.05], armR: [-0.7, 0, 0.3], armL: [-0.7, 0, -0.3] }), {}, { mouth: "smile", brow: "up" });
  cam(f, [0.95, 1.62, 0.62], [-1.05, 1.42, 0.02], 26, { shake: 0.004, t });
});
shot("05-soldier", 26.4, 32, (f, t, _l, p) => {
  const h = house(f, t);
  pair(h, t, {}, { neck: [0.02, 0, 0], armR: [-0.55, 0, 0.2] }, {}, {});
  cam(f, mix3([-0.75, 1.55, 0.72], [-0.55, 1.55, 0.6], p), [1.1, 1.46, 0.02], 25, { shake: 0.003, t });
});
shot("06-iron", 32, 36.4, (f, t) => {
  const h = house(f, t);
  const down = ease(t, 32.2, 33.1), y = lerp(1.35, 0.9, down * down);
  h.sold.forEach((m, i) => (m.visible = i === 1));
  h.host.put(0, 0, 0, HALF, bend(0.22, { armR: [-1.32, 0, 0.15], armL: [-0.4, 0, 0.1], neck: [0.15, 0, 0] }));
  h.host.reach("R", -0.17 - ease(t, 33.8, 34.6) * 0.28, y + 0.1 + ease(t, 33.8, 34.6) * 0.1, 0.06);
  face(h.host, "收藏者", t, { mouth: "smile" }, 2);
  h.zhang.put(...GUEST, -HALF, stand(t));
  const m = h.sold[1]!;
  m.position.set(0.02, y - 0.015, 0.06);
  m.rotation.set(0, 1.2 + ease(t, 33.8, 36.4) * 0.35, 0);
  cam(f, [0.45, 1.13, 0.86], [-0.04, 0.95, 0.03], 32, { shake: t > 33.05 && t < 33.3 ? 0.008 : 0.0015, t: t > 33.05 && t < 33.3 ? t * 14 : t });
});
shot("07-three", 36.4, 41, (f, t) => {
  const h = house(f, t);
  const pick = ease(t, 36.6, 37.4);
  h.sold.forEach((m, i) => (m.visible = i !== 1));
  pair(h, t, {}, { armR: [-1.25 * pick, 0, 0.18], neck: [0.22 * pick * (1 - ease(t, 38.6, 39.2)), 0, 0] }, {}, {});
  const m = h.sold[1]!;
  m.visible = true;
  h.zhang.fig.root.updateMatrixWorld(true);
  h.zhang.fig.anchors.handR.getWorldPosition(m.position);
  m.position.y += 0.17;
  m.position.x -= 0.03;
  m.rotation.y = 1.5 + t * 0.12;
  cam(f, [-0.72, 1.36, 0.95], [1.02, 1.36, 0.1], 27, { shake: 0.003, t });
});
shot("08-bargain", 41, 46.6, (f, t, _l, p) => {
  const h = house(f, t);
  pair(h, t, bend(0.08, { neck: [0.05, 0, 0], armR: [-0.85, 0, 0.1], armL: [-0.6, 0, 0.1] }), { neck: [0.1 * (1 - ease(t, 43.8, 44.2)), 0, 0] }, { brow: "up", mouth: "smile" }, {});
  h.sold.forEach((m, i) => { m.position.set((i - 1) * 0.27, 0.875, 0.08 + (i % 2) * 0.03); m.rotation.y = i * 2; });
  h.rim.position.set(0.25, 1.35, 0.95);
  h.rim.intensity = 1.5;
  cam(f, mix3([0.06, 1.14, 2.5], [0.0, 1.1, 2.05], p), [0, 1.12, 0], 39);
});
shot("09-embarrassed", 46.6, 51, (f, t) => {
  const h = house(f, t);
  const sc = ease(t, 48, 48.6);
  pair(h, t, { neck: [0.1 + sc * 0.08, Math.sin(t * 2) * 0.04, 0.05], armR: [-0.3, 0, 0.1], armL: [-0.3 - sc * 2.3, 0, 0.12 * sc] }, {}, { mouth: t < 48.6 ? "flat" : "smile", brow: "up", look: t > 48.6 ? 1 : 0 });
  h.sold.forEach((m, i) => m.position.set((i - 1) * 0.27, 0.875, 0.08));
  cam(f, [0.8, 1.55, 0.78], [-1.08, 1.38, 0.02], 26, { shake: 0.004, t });
});
shot("10-respect", 51, 57, (f, t, _l, p) => {
  const h = house(f, t);
  pair(h, t, {}, { neck: [0.12 * ease(t, 53, 53.8), 0, 0] }, {}, {});
  h.sold.forEach((m, i) => m.position.set((i - 1) * 0.27 + 0.25, 0.875, 0.08));
  cam(f, mix3([-0.75, 1.52, 0.72], [-0.4, 1.53, 0.55], easeInOutCubic(p)), [1.1, 1.43, 0.04], 25);
});
shot("11-remarkable", 57, 62.4, (f, t, _l, p) => {
  const h = house(f, t);
  h.sold.forEach((m) => (m.visible = false));
  // He looks from the three bare stands to his guest; the empty places sit between them.
  h.host.put(0.0, 0, -1.2, HALF - 0.55 + ease(t, 57.4, 58.4) * 0.5, stand(t, { neck: [0.02, -0.3 + 0.35 * ease(t, 57.4, 58.4), 0], armR: [-0.35, 0, 0.3], armL: [-0.35, 0, -0.3] }));
  h.zhang.put(1.42, 0, -1.2, -HALF + 0.5, stand(t, { neck: [0, -0.1, 0] }));
  face(h.host, "收藏者", t, { mouth: "smile", brow: "up" }, 2);
  face(h.zhang, "章北海", t, {}, 5);
  cam(f, mix3([0.72, 1.4, 1.5], [0.72, 1.4, 1.2], p), [0.71, 1.27, -1.6], 34);
});
shot("12-yes", 62.4, 67, (f, t, _l, p) => {
  const h = house(f, t);
  h.sold.forEach((m) => (m.visible = false));
  h.zhang.put(1.42, 0, -1.2, -HALF + 0.4, stand(t, { neck: [0.04 + ease(t, 62.6, 63.2) * 0.12, -0.35 * ease(t, 62.6, 63.4), 0] }));
  face(h.zhang, "章北海", t, { look: t > 62.8 && t < 65.2 ? -1 : 0, mouth: "tight" }, 7);
  cam(f, mix3([-0.05, 1.5, -0.1], [0.12, 1.5, -0.22], p), [1.42, 1.43, -1.18], 24);
});
shot("13-tea", 67, 71.2, (f, t, l) => {
  const h = house(f, t);
  h.sold.forEach((m) => (m.visible = false));
  const up = ease(t, 67.2, 68.4);
  pair(h, t, {}, { armR: [-1.0 - up * 0.42, 0, 0.32], neck: [0.2, 0, 0] }, { mouth: "smile" }, {});
  h.zhang.fig.root.updateMatrixWorld(true);
  h.zhang.fig.anchors.handR.getWorldPosition(h.cup.position);
  h.cup.position.y += 0.125;
  h.cup.position.x -= 0.02;
  h.steamAt(t, h.cup.position.clone().add(v3(0, 0.09, 0)));
  cam(f, [-0.28 + l * 0.02, 1.42, 0.98], [0.95, 1.33, 0.08], 27);
});
shot("14-cup-world", 71.2, 77, (f, t, _l, p) => {
  const h = house(f, t);
  h.sold.forEach((m) => (m.visible = false));
  h.glint.visible = true;
  h.lamp(1 - 0.75 * ease(t, 73.6, 76.8));
  h.hero.visible = false;
  h.zhang.put(0, 0, 0, Math.PI, stand(t, { armR: [-1.2, 0, 0.1] }));
  h.zhang.reach("R", 0.09, 0.76, 0.42);
  h.cup.position.set(0, 0.79, 0.1);
  h.cup.rotation.y = 0.18;
  h.steamAt(t, v3(0, 0.88, 0.1), 0.7);
  const y = lerp(1.6, 1.26, easeInOutCubic(p));
  cam(f, [0, y, 0.1], [0, 0.85, 0.1], 30, { up: v3(0, 0, -1) });
  f.overlay.u.vignette.value = 0.55 + p * 0.45;
});

/* ---- II. Waiting for the sun to go down ---- */

const PX = 0.0569;
function orbit(f: Film, t: number): Orbit {
  const o = f.orbit;
  f.scene = o.scene;
  o.reset(elevation(t));
  o.suit({ visor: "gold", bareR: false });
  return o;
}
const drift = (t: number, k = 1): Pose => ({
  hips: [-0.06 + Math.sin(t * 0.4) * 0.03 * k, 0, Math.sin(t * 0.33) * 0.04 * k], neck: [0.04, 0, 0],
  armR: [-0.42 + Math.sin(t * 0.5) * 0.06 * k, 0, -0.22], armL: [-0.34 + Math.sin(t * 0.46 + 2) * 0.06 * k, 0, 0.24],
  legR: [-0.34 + Math.sin(t * 0.42) * 0.05 * k, 0, -0.03], legL: [0.02 + Math.sin(t * 0.38 + 1) * 0.05 * k, 0, 0.05],
});
/** Zhang faces +X, toward the station, in every orbit shot. */
const AIM: Pose = { hips: [-0.03, 0, 0], neck: [0.05, 0, -0.06], armR: [-HALF, 0, 0.16], armL: [-HALF + 0.12, 0, -0.42], legR: [-0.3, 0, -0.03], legL: [0.08, 0, 0.05] };

shot("20-the-planet", 77, 87, (f, t, _l, p) => {
  const o = orbit(f, t);
  o.station.visible = false;
  // Framed exactly where the tea was.
  const d = o.sky.dir;
  cam(f, [0, 0, 0], [d.x, d.y, d.z], lerp(38, 50, easeInOutCubic(p)), {});
  f.camera.rotateY(-0.13 * ease(t, 79.5, 87));
  f.camera.updateMatrixWorld(true);
  o.finish(f.camera, v3(0, 0, 0));
});
shot("21-alone", 87, 95.4, (f, t, _l, p) => {
  const o = orbit(f, t);
  o.zhang.put(-4.5, -0.75, 0, HALF, drift(t));
  o.fill.intensity = 1.5;
  o.fill.position.set(-1, 1.2, 6);
  cam(f, mix3([-1.2, 0.5, 11], [-1.7, 0.4, 8.6], p), [-0.9, 0.05, 0], 34);
  o.finish(f.camera, v3(0, 0, 0));
});
shot("22-present", 95.4, 101, (f, t, _l, p) => {
  f.scene = f.cabin.scene;
  f.cabin.reset(t);
  cam(f, mix3([0.25, 1.3, 1.35], [-0.12, 1.24, 0.72], easeInOutCubic(p)), [-0.4, 1.16, -0.4], 36);
});
shot("23-visor", 101, 107, (f, t, _l, p) => {
  const o = orbit(f, t);
  o.zhang.put(0, -0.95, 0, HALF + 0.25, { ...drift(t), neck: [0.02, 0.1 - p * 0.2, 0] });
  cam(f, mix3([1.9, 0.72, 1.5], [1.35, 0.66, 1.2], p), [0.05, 0.6, 0.05], 26, { roll: 0.05 });
  o.finish(f.camera, v3(0, 0, 0));
  const k = ease(t, 106.2, 107);
  f.overlay.fade(k * 0.9, 0x1a0a02);
});

/* ---- the workshop ---- */

function shopFor(f: Film): Workshop {
  const w = f.workshop;
  f.scene = w.scene;
  w.reset();
  return w;
}
function sparksAt(w: Workshop, t: number, p: THREE.Vector3, dir: THREE.Vector3, k = 1): void {
  const rate = 0.0085, first = Math.floor((t - 0.7) / rate);
  for (let i = first; i < first + 84; i++) {
    w.sparks.emit({ from: p, dir: v3(dir.x + (hash(i, 1) - 0.5) * 1.1, dir.y + (hash(i, 2) - 0.35) * 1.1, dir.z + (hash(i, 3) - 0.4) * 0.9), start: i * rate, stop: i * rate + 0.001, count: 1, life: 0.28 + hash(i, 4) * 0.4, speed: 1.5 * k, spread: 0.1, size: 0.0052, gravity: 5, color: hash(i, 5) > 0.5 ? 0xffc060 : 0xff7a24, seed: i }, t);
  }
  const fl = 0.7 + hash(Math.floor(t * 24)) * 0.6;
  w.sparkLight.position.copy(p).add(v3(0.02, 0.12, 0.26));
  w.sparkLight.intensity = 0.75 * fl * k;
  w.sparkGlow.visible = true;
  w.sparkGlow.position.copy(p).add(v3(0, 0, 0.03));
  w.sparkGlow.material.uniforms.k!.value = 0.9 * fl;
}

shot("30-after-hours", 107, 112.5, (f, t, _l, p) => {
  const w = shopFor(f);
  w.machineLight.intensity = 1 + ease(t, 110.6, 110.8) * 5;
  w.zhang.put(-0.05, 0, -0.72, Math.PI, bend(0.08, { armR: [-1.35 + ease(t, 109.6, 110.4) * 0.35, 0, 0.1], armL: [-1.2, 0, -0.1], neck: [0.12, 0, 0] }));
  w.door.position.x = lerp(-1.6, -0.25, ease(t, 109.8, 110.7));
  w.lamp.color.setHex(t > 110.7 ? 0xffa030 : 0x50d070).multiplyScalar(1.6);
  w.sparks.end(); w.shavings.end();
  cam(f, mix3([2.9, 1.75, 2.6], [2.3, 1.6, 1.9], p), [0.1, 1.25, -1.5], 38);
  f.overlay.fade(1 - ease(t, 107, 107.7));
});
shot("31-first-cut", 112.5, 118.4, (f, t, _l, p) => {
  const w = shopFor(f), W = w.W;
  const spin = ease(t, 112.5, 113.6);
  w.chuck.rotation.z = (t - 112.5) * (6 + spin * 25);
  const cut = ease(t, 113.7, 114.3);
  w.tool.position.set(W.x + lerp(0.36, 0.135, cut) - p * 0.035, W.y - 0.02, W.z + 0.03);
  if (cut > 0.95) sparksAt(w, t, v3(W.x + 0.035 - p * 0.035, W.y + 0.01, W.z + 0.05), v3(0.15, 0.75, 0.7));
  w.sparks.end(); w.shavings.end();
  w.door.visible = false;
  cam(f, mix3([W.x + 0.5, W.y + 0.2, W.z + 0.82], [W.x + 0.34, W.y + 0.13, W.z + 0.66], p), [W.x + 0.0, W.y + 0.01, W.z + 0.02], 36, { shake: 0.0016, t: t * 9 });
});
shot("32-watching", 118.4, 123, (f, t, _l, p) => {
  const w = shopFor(f);
  // From inside the machine: his face through tinted glass, lit by what he is making.
  const fl = 0.6 + hash(Math.floor(t * 20)) * 0.9;
  w.sparkLight.position.set(-0.45, 1.35, -1.0);
  w.sparkLight.intensity = 1.5 * fl;
  w.machineLight.intensity = 0.9;
  w.over.intensity = 4;
  w.zhang.put(-0.35, 0, -0.55, Math.PI, stand(t, { neck: [0.06, 0.05, 0] }));
  face(w.zhang, "章北海", t, { mouth: "tight" }, 4);
  sparksAt(w, t, v3(-0.62, 1.4, -1.45), v3(0.6, 0.5, 0.4), 0.8);
  w.sparkLight.position.set(-0.45, 1.35, -1.0);
  w.sparkLight.intensity = 0.8 * fl;
  w.sparks.end(); w.shavings.end();
  cam(f, mix3([-0.12, 1.4, -1.95], [-0.18, 1.43, -1.82], p), [-0.36, 1.47, -0.55], 33);
});
shot("33-segments", 123, 128.6, (f, t) => {
  const w = shopFor(f), W = w.W;
  w.stone.visible = false;
  w.bar.visible = true;
  w.door.visible = false;
  w.tool.visible = false;
  // One slug every 0.7 s: advance, drop the blade, fall.
  const T = 0.7, k = Math.floor((t - 123) / T), u = ((t - 123) % T) / T;
  w.chuck.rotation.z = t * 28;
  w.bar.position.z = 0.17 + 0.099 * ease(u, 0, 0.28);
  const blade = Math.sin(Math.PI * seg(u, 0.32, 0.78));
  w.cutter.visible = true;
  w.cutter.position.set(W.x + 0.235, W.y + 0.16 - blade * 0.1, W.z);
  if (u > 0.4 && u < 0.66) sparksAt(w, t, v3(W.x + 0.235, W.y + 0.02, W.z + 0.03), v3(0.1, 0.5, 1), 0.55);
  const drop = (i: number, a: number) => {
    const p = w.pieces[i]!;
    p.visible = true;
    w.scene.attach(p);
    p.scale.setScalar(1);
    p.rotation.set(a * 4, HALF, a * 3);
    p.position.set(W.x + 0.29 + a * 0.12, W.y - 4.2 * a * a, W.z + a * 0.1);
    if (p.position.y < W.y - 0.27) { p.position.set(W.x + 0.2 + hash(i, 1) * 0.3, W.y - 0.27 + hash(i, 4) * 0.03, W.z + hash(i, 2) * 0.24); p.rotation.set(0, hash(i, 3) * 3, 0); }
  };
  for (let i = 0; i <= k; i++) { const a = (t - 123 - i * T) - T * 0.62; if (a > 0) drop(i, a); }
  w.sparks.end(); w.shavings.end();
  cam(f, [W.x + 0.72, W.y + 0.12, W.z + 0.62], [W.x + 0.2, W.y - 0.09, W.z + 0.03], 37, { shake: u > 0.36 && u < 0.7 ? 0.0022 : 0.0004, t: t * 11 });
  w.tool.visible = true;
  w.tool.position.set(0, -5, 0);
});
shot("34-thirty-six", 128.6, 135, (f, t, _l, p) => {
  const w = shopFor(f);
  const n = Math.min(36, 27 + Math.floor((t - 128.6) / 0.52));
  place(w, n);
  const T = w.tray.position, i = Math.min(35, n), u = ((t - 128.6) % 0.52) / 0.52;
  const tx = T.x + ((i % 6) - 2.5) * 0.098, tz = T.z + (Math.floor(i / 6) - 2.5) * 0.098;
  if (n < 36) {
    const lift = 1 - ease(u, 0.2, 0.95);
    w.zhang.put(0, 0, 0, Math.PI - 0.1, bend(0.2, { armR: [-0.95, 0, 0.05] }));
    w.zhang.reach("R", tx + 0.02, T.y + 0.23 + lift * 0.09, tz + 0.1 + lift * 0.06);
    w.pieces[i]!.visible = true;
    w.pieces[i]!.position.y = 0.055 + lift * 0.12;
  }
  w.machineLight.intensity = 1;
  w.over.intensity = 26;
  w.over.position.set(T.x - 0.7, T.y + 2.1, T.z + 0.7);
  w.over.target.position.copy(T);
  w.sparks.end(); w.shavings.end();
  const push = easeInOutCubic(p);
  cam(f, [T.x, T.y + lerp(1.45, 1.3, push), T.z + 0.041], [T.x, T.y, T.z + 0.04], 36, { up: v3(Math.sin(push * 0.35), 0, -Math.cos(push * 0.35)) });
});
function place(w: Workshop, n: number): void {
  w.pieces.forEach((p, i) => {
    if (p.parent !== w.tray) w.tray.add(p);
    p.scale.setScalar(1);
    p.rotation.set(-HALF, 0, 0);
    p.position.set(((i % 6) - 2.5) * 0.098, 0.055, (Math.floor(i / 6) - 2.5) * 0.098);
    p.visible = i < n;
  });
}
shot("35-no-trace", 135, 142, (f, t) => {
  const w = shopFor(f);
  place(w, 0);
  w.stone.visible = false;
  const off = ease(t, 140.5, 140.6);
  // He sweeps every filing into a bag, then the lights go.
  const W = w.W, sweep = ease(t, 135.3, 138.6);
  for (let i = 0; i < 80; i++) {
    const x0 = W.x - 0.55 + hash(i, 1) * 1.3, gone = sweep * 1.45 - 0.7 > x0 - W.x ? 1 : 0;
    const x = Math.max(x0, W.x - 0.62 + sweep * 1.42);
    w.shavings.emit({ from: v3(x, W.y - 0.27 + (gone ? hash(i, 6) * 0.05 : 0), W.z - 0.1 + hash(i, 2) * 0.42), dir: v3(0, 0, 0), start: 0, stop: 1, count: 1, life: 1e5, speed: 0, spread: 0, size: 0.013, color: hash(i, 3) > 0.5 ? 0xb8b2a4 : 0x7a6a5e, seed: i }, t);
  }
  w.bag.visible = true;
  w.legs(false);
  w.sparkLight.color.setHex(0xcfe8f0);
  w.sparkLight.position.set(W.x - 0.2, W.y + 0.5, W.z + 1.1);
  w.sparkLight.intensity = 1.1 * (1 - off);
  w.bag.position.set(W.x + 0.74, W.y - 0.13, W.z + 0.3);
  w.zhang.put(0, 0, 0, -HALF, bend(0.2, { armL: [-1.05, 0, -0.1], neck: [0.25, 0, 0], armR: [-0.2, 0, 0] }));
  w.zhang.reach("L", W.x - 0.62 + sweep * 1.3, W.y - 0.13, W.z + 0.12);
  face(w.zhang, "章北海", t, {}, 4);
  w.tool.position.set(W.x + 0.2, W.y + 0.06, W.z - 0.2);
  w.machineLight.intensity = 5 * (1 - off);
  w.over.intensity = 12 * (1 - off);
  w.hemi.intensity = 0.5 * (1 - off) + 0.05;
  w.screen.color.setHex(0x58e0c0).multiplyScalar(1 - off);
  w.door.visible = false;
  w.sparks.end(); w.shavings.end();
  cam(f, [W.x - 0.25, W.y + 0.3, W.z + 1.25], [W.x - 0.02, W.y - 0.13, W.z], 38);
  f.overlay.fade(ease(t, 140.6, 141.6));
});

/* ---- the open channel ---- */

shot("40-contact", 142, 151.8, (f, t, _l, p) => {
  const o = orbit(f, t);
  o.station.visible = false;
  const s = o.sky.dir.clone().multiplyScalar(400).add(v3(80, 14, 0));
  cam(f, [0, 0, 0], [s.x, s.y, s.z], lerp(24, 19, p));
  o.finish(f.camera, v3(0, 0, 0));
  f.overlay.fade(1 - ease(t, 142, 142.6));
});
shot("41-listening", 151.8, 158.4, (f, t, _l, p) => {
  const o = orbit(f, t);
  // Over his shoulder: the station is a coin at the end of his gaze.
  o.zhang.put(0, -0.95, 0, HALF, { ...drift(t), neck: [0.02, -0.06, 0] });
  o.hemi.intensity = 1;
  o.fill.position.set(-6, 2, 3);
  o.fill.intensity = 1.6;
  cam(f, mix3([-2.6, 1.05, 0.95], [-2.3, 1.0, 0.85], p), [6, 0.55, -1.15], 30);
  o.finish(f.camera, v3(0, 0, 0));
});
shot("42-verdict", 158.4, 169, (f, t, _l, p) => {
  const o = orbit(f, t);
  o.suit({ visor: "clear", bareR: false });
  o.zhang.put(0, -0.95, 0, HALF + 0.35, { ...drift(t), neck: [0.04, -0.12, 0] });
  o.zhang.express({ blink: blink(t, 6) || undefined, mouth: "tight", brow: t > 165.6 ? "down" : "rest" });
  o.fill.position.set(6, 1.5, 3);
  o.fill.intensity = 2.0;
  o.hemi.intensity = 1.1;
  cam(f, mix3([2.0, 0.72, 1.62], [1.5, 0.68, 1.16], easeInOutCubic(p)), [0.02, 0.53, 0.02], 26);
  o.finish(f.camera, v3(0, 0, 0));
});

/* ---- III. What the stones became ---- */

function cellar(f: Film, t: number): Basement {
  const b = f.basement;
  f.scene = b.scene;
  b.reset(t);
  return b;
}
const TOP = 0.86;
shot("50-cellar", 169, 175.5, (f, t, _l, p) => {
  const b = cellar(f, t);
  b.zhang.put(0.05, 0, -0.72, 0, bend(0.16, { armR: [-0.95 + Math.sin(t * 1.3) * 0.05, 0, 0.25], armL: [-0.95, 0, -0.25], neck: [0.3, 0, 0] }));
  b.zhang.express({ blink: blink(t, 3) || undefined, mouth: "tight" });
  b.smoke.end();
  cam(f, mix3([-0.75, 1.7, 2.35], [-0.35, 1.42, 1.45], easeInOutCubic(p)), [0.02, 1.08, -0.25], 40);
  f.overlay.fade(1 - ease(t, 169, 169.8));
});
shot("51-pull", 175.5, 181, (f, t) => {
  const b = cellar(f, t);
  b.rounds[10]!.root.visible = false;
  const h = b.hero;
  h.root.visible = true;
  b.block.visible = true;
  h.root.position.set(0.1, TOP + 0.115, 0.14);
  h.root.rotation.set(-HALF, 0, 0);
  const grip = ease(t, 176, 176.7), off = ease(t, 177.55, 177.75), away = ease(t, 178.2, 179.4);
  const strain = t > 176.8 && t < 177.55 ? Math.sin(t * 60) * 0.0012 : 0;
  const up = 0.05 * off + 0.12 * away;
  h.copper.position.z += up;
  h.copper.position.x = strain + away * 0.16;
  h.copper.rotation.y = away * 0.7;
  b.pliers.visible = true;
  b.glue.position.set(0.5, TOP + 0.084, -0.12);
  b.zhang.put(0, 0, 0, 0.0, bend(0.2, { armR: [-1.42, 0, 0.9], armL: [-0.7, 0, -0.35], neck: [0.3, 0, 0] }));
  // The pliers' jaws, not the fist, meet the bullet.
  const jaw = v3(0.1 + strain + away * 0.16 - 0.2 - (1 - grip) * 0.14, TOP + 0.21 + up, -0.02);
  b.zhang.reach("R", jaw.x, jaw.y, jaw.z);
  b.smoke.end();
  cam(f, [0.1 + 0.18, TOP + 0.27, 0.78], [0.08, TOP + 0.155, 0.12], 29, { shake: 0.0008, t });
});
shot("52-graft", 181, 187.5, (f, t) => {
  const b = cellar(f, t);
  b.rounds.forEach((r, i) => { r.copper.visible = i > 22; r.slug.visible = i <= 14; });
  const h = b.hero;
  h.root.visible = true;
  b.block.visible = true;
  h.root.position.set(0.1, TOP + 0.115, 0.14);
  h.root.rotation.set(-HALF, 0, 0);
  h.copper.visible = false;
  h.slug.visible = true;
  const down = ease(t, 182.0, 183.5);
  h.slug.position.z += (1 - down) * 0.16;
  h.slug.rotation.z = (1 - down) * 0.8;
  const leave = ease(t, 184.0, 184.9);
  b.fill.position.set(0.42, 1.2, 0.85);
  b.fill.intensity = 0.9;
  b.zhang.put(0, 0, 0, 0, bend(0.2, { armR: [-1.42, 0, 0.9], armL: [-0.7, 0, -0.35] }));
  b.zhang.reach("R", 0.1 - 0.13 - leave * 0.4, TOP + 0.24 + (1 - down) * 0.16 + leave * 0.06, 0.03);
  const turn = ease(t, 184.6, 187.5);
  h.root.rotation.z = turn * 1.6;
  b.smoke.end();
  cam(f, mix3([0.28, TOP + 0.27, 0.78], [0.2, TOP + 0.17, 0.5], ease(t, 183.4, 187.3)), [0.1, TOP + 0.155, 0.13], 29);
});
shot("53-load", 187.5, 191.6, (f, t) => {
  const b = cellar(f, t);
  b.rounds.forEach((r, i) => { r.copper.visible = false; r.slug.visible = true; if (i > 31) r.root.visible = false; });
  b.gun.visible = true;
  const k = ease(t, 188.2, 189.4), snap = ease(t, 189.4, 189.52);
  b.zhang.put(0, 0, 0, -HALF, bend(0.05, { armR: [-1.45, 0, 0.1], armL: [-0.9, 0, -0.2] }));
  b.zhang.reach("R", 0.25, TOP + 0.36, 0.1);
  b.zhang.fig.root.updateMatrixWorld(true);
  const g = b.gun.getWorldPosition(new THREE.Vector3());
  b.mag.visible = true;
  b.mag.scale.setScalar(PX);
  b.mag.rotation.set(0, -HALF, 0);
  b.mag.position.set(g.x - 0.032, g.y - lerp(0.3, 0.115, k) + snap * 0.028, g.z);
  b.smoke.end();
  const j = t > 189.45 && t < 189.65 ? 0.006 : 0.0008;
  cam(f, [0.02, TOP + 0.36, 0.92], [0.08, TOP + 0.31, 0.1], 30, { shake: j, t: t * (j > 0.002 ? 14 : 1) });
});
const RAISE: Pose = { hips: [0.02, -0.1, 0], neck: [0.06, 0.05, -0.05], armR: [-HALF + 0.13, 0, 0.12], armL: [-HALF + 0.22, 0, -0.4], legR: [0.16, 0, -0.05], legL: [-0.2, 0, 0.06] };
function flashAt(b: Basement, t: number): number {
  let k = 0;
  for (const s of TEST_SHOTS) if (t >= s && t < s + 0.16) k = Math.max(k, 1 - (t - s) / 0.16);
  return k;
}
function recoil(times: readonly number[], t: number, len = 0.22): number {
  let k = 0;
  for (const s of times) if (t >= s && t < s + len) k = Math.max(k, Math.pow(1 - (t - s) / len, 2));
  return k;
}
function shooter(b: Basement, t: number, raise = 1): void {
  const r = recoil(TEST_SHOTS, t);
  const p = lerpPose(stand(t, { armR: [-0.35, 0, 0.05] }), RAISE, raise);
  p.armR = [p.armR![0] - r * 0.22, 0, p.armR![2]];
  p.armL = [p.armL![0] - r * 0.2, 0, p.armL![2]];
  p.hips = [p.hips![0] - r * 0.04, p.hips![1], 0];
  b.gun.visible = true;
  b.zhang.put(-0.75, 0, 0.95, 2.35, p);
  b.zhang.express({ mouth: "tight", brow: "down", blink: r > 0.55 || undefined });
}
shot("54-corner", 191.6, 195.4, (f, t, _l, p) => {
  const b = cellar(f, t);
  b.rounds.forEach((r, i) => { r.copper.visible = false; r.slug.visible = true; if (i > 31) r.root.visible = false; });
  shooter(b, t, easeInOutCubic(seg(t, 192.0, 193.4)));
  b.smoke.end();
  cam(f, mix3([0.36, 1.46, 2.05], [0.46, 1.44, 1.98], p), [-0.4, 1.22, -1], 47);
});
shot("55-detonation", 195.4, 199, (f, t) => {
  const b = cellar(f, t);
  const k = flashAt(b, t), r = recoil(TEST_SHOTS, t, 0.3);
  shooter(b, t);
  const muzzle = v3(0, 0, 0);
  b.zhang.fig.root.updateMatrixWorld(true);
  b.gun.localToWorld(muzzle.set(0, 2.6, 8.5));
  b.flash.position.copy(muzzle);
  b.flash.intensity = k * 26;
  b.flashCard.visible = k > 0;
  b.flashCard.position.copy(muzzle);
  b.flashCard.material.uniforms.k!.value = k * 2.2;
  const shots = TEST_SHOTS.filter((s) => s <= t).length;
  b.holes.forEach((h, i) => (h.visible = i < shots));
  TEST_SHOTS.forEach((s, i) => b.smoke.emit({ from: muzzle, dir: v3(0.7, 0.35, -0.7), start: s, stop: s + 0.12, count: 24, life: 2.4, speed: 0.4, spread: 0.6, size: 0.022, grow: 3.2, seed: 60 + i }, t));
  b.smoke.end();
  // Dust shaken off the ceiling
  cam(f, [0.95, 1.5, -0.55], [-0.62, 1.42, 0.85], 38, { shake: 0.002 + r * 0.022, t: t * 23 });
  f.overlay.fade(k > 0.75 ? 0.28 : 0, 0xffd090);
});
shot("56-four-holes", 199, 202.6, (f, t, _l, p) => {
  const b = cellar(f, t);
  b.holes.forEach((h) => (h.visible = true));
  b.key.target.position.set(1.0, 0.4, -0.9);
  b.key.intensity = 30;
  const o = b.bundle.position;
  for (let i = 0; i < 4; i++) {
    const w = b.holes[i]!.getWorldPosition(new THREE.Vector3());
    const first = Math.floor((t - 1.8) / 0.09);
    for (let j = first; j < first + 21; j++) b.smoke.emit({ from: w, dir: v3(-0.12, 0.7, 0.2), start: j * 0.09, stop: j * 0.09 + 0.001, count: 1, life: 1.8, speed: 0.12, spread: 0.18, size: 0.012, grow: 3, seed: j * 4 + i }, t);
  }
  b.smoke.end();
  cam(f, mix3([o.x - 0.85, o.y + 0.32, o.z + 1.1], [o.x - 0.52, o.y + 0.22, o.z + 0.72], easeInOutCubic(p)), [o.x, o.y + 0.08, o.z], 32);
});
shot("57-flesh", 202.6, 205.6, (f, t, _l, p) => {
  const b = cellar(f, t);
  b.opened.visible = true;
  b.bundle.visible = false;
  b.rounds.forEach((r) => (r.root.visible = false));
  b.glue.visible = false;
  b.zhang.put(0.05, 0, -0.72, 0, bend(0.2, { armR: [-1.15 + Math.sin(p * 5) * 0.05, 0, 0.35], armL: [-1.15, 0, -0.35], neck: [0.32, 0, 0] }));
  b.zhang.express({ mouth: "tight" });
  b.smoke.end();
  cam(f, mix3([0.6, 1.6, 1.5], [0.48, 1.52, 1.25], p), [0.0, 1.09, -0.2], 36);
});
shot("58-gravel", 205.6, 210.8, (f, t, _l, p) => {
  const b = cellar(f, t);
  b.crumbs.visible = true;
  b.rounds.forEach((r) => (r.root.visible = false));
  b.zhang.put(0, 0, 0, 1.25, bend(0.1, { armL: [-HALF, 0, -0.1], armR: [-0.4, 0, 0], neck: [0.4, 0, 0] }));
  b.zhang.reach("L", 0.08, 1.16, 0.2);
  // The crumbs rest on the flat of the raised forearm's end.
  b.zhang.fig.root.updateMatrixWorld(true);
  const c = b.zhang.fig.anchors.handL.getWorldPosition(new THREE.Vector3());
  b.crumbs.scale.setScalar(PX);
  b.crumbs.rotation.y = 1.25;
  b.crumbs.position.set(c.x, c.y + 2.28 * PX, c.z);
  b.smoke.end();
  cam(f, mix3([0.42, 1.56, 0.78], [0.3, 1.5, 0.6], p), [c.x, c.y + 0.12, c.z - 0.02], 30);
});
shot("59-constellation", 210.8, 214.4, (f, t, _l, p) => {
  const b = cellar(f, t);
  // He lifts the cloth against the bulb. Four stars.
  b.cloth.visible = true;
  b.rounds.forEach((r) => (r.root.visible = false));
  b.key.intensity = 8;
  b.lampRig.visible = false;
  b.fill.position.set(-0.6, 2.1, 1.1);
  b.fill.intensity = 0.5 * (1 - p * 0.8);
  b.wash.intensity = 0.5;
  b.hemi.intensity = 0.9 - p * 0.65;
  const y = 1.9 - (1 - ease(t, 210.8, 211.9)) * 0.45;
  b.cloth.position.set(0.1, y - 0.06, 0.25);
  b.cloth.rotation.set(0.04, Math.sin(t * 0.8) * 0.03, 0);
  b.holeGlow.forEach((g, i) => (g.material.uniforms.k!.value = 0.8 + Math.sin(t * 3 + i) * 0.15));
  b.halo.material.uniforms.k!.value = 0;
  b.smoke.end();
  // Settle on the single hole that becomes the hatch light.
  const hx = 0.1 + 0.044, hy = y - 0.06 - 0.006;
  cam(f, mix3([0.02, 1.8, 0.98], [hx, 1.835, 0.5], easeInOutCubic(p)), mix3([0.08, 1.83, 0.25], [hx, hy, 0.25], easeInOutCubic(p)), 34);
});

/* ---- IV. The portrait ---- */

function station(f: Film, t: number): Station {
  const s = f.station;
  f.scene = s.scene;
  s.reset(elevation(t));
  for (const c of s.crowd) c.actor.fig.root.visible = false;
  return s;
}
function jets(s: Station, t: number, src: THREE.Vector3, dir: THREE.Vector3, a: number, b: number, seed: number, k = 1): void {
  s.vapour.emit({ from: src, dir, start: a, stop: b, count: 26, life: 1.5, speed: 1.6 * k, spread: 0.35, size: 0.11 * k, grow: 1.6, seed }, t);
}
function showHatch(s: Station, t: number): void {
  s.hatch.visible = true;
  s.wheel.visible = false;
  s.cable.visible = false;
  const green = t >= 216.9;
  const hex = green ? 0x30ff70 : 0xff2a18;
  s.lampRed.color.setHex(hex).multiplyScalar(2.4);
  s.lampCard.material.uniforms.c!.value.setHex(hex);
  s.lampCard.material.uniforms.k!.value = 1.0;
  s.lampLight.color.setHex(hex);
  s.lampLight.intensity = 3.5;
  s.door.position.set(-2.75 * easeInOutCubic(seg(t, 218.4, 220.4)), -0.2, 1.05 - 0.35 * ease(t, 218.1, 218.5));
}
shot("60-red-green", 214.4, 217.8, (f, t, _l, p) => {
  const s = station(f, t);
  showHatch(s, t);
  const H = s.H, k = easeInOutCubic(p);
  cam(f, [H.x + lerp(2.6, 2.2, k), 1.2, H.z + lerp(1.7, 4.4, k)], [H.x + lerp(2.6, 2.1, k), 1.2, H.z], 32);
  s.vapour.end(); s.crystals.end();
  s.finish(f.camera, H);
});
shot("61-filing-out", 217.8, 228.4, (f, t, _l, p) => {
  const s = station(f, t);
  showHatch(s, t);
  const H = s.H;
  s.crowd.slice(0, 14).forEach((c, i) => {
    const a = t - 219.7 - i * 0.55;
    if (a < 0) return;
    const side = (hash(i, 31) - 0.5) * 2, lift = (hash(i, 32) - 0.4) * 1.6;
    const z = 0.4 + a * 1.15;
    c.actor.put(H.x + side * Math.min(1, a * 0.3) * 1.9, -1.1 + lift * Math.min(1, a * 0.3), z, side * 0.12, { ...s.hang(i, t), hips: [0.34 - a * 0.03, side * 0.1, side * 0.12], legR: [0.2, 0, 0], legL: [0.32, 0, 0], neck: [-0.25, 0, 0] });
    s.visor(c, "gold");
    c.actor.express({});
    if (a < 5) jets(s, t, v3(H.x + side * 0.5, -0.1 + lift * 0.3, 0.7), v3(-side * 0.2, 0.1, -0.2), 219.9 + i * 0.55, 220.5 + i * 0.55, i, 0.8);
  });
  cam(f, mix3([H.x + 4.6, 1.3, 8.6], [H.x + 3.6, 0.4, 10.4], p), [H.x + 0.3, 0.2, 1.2], 38);
  s.vapour.end(); s.crystals.end();
  s.finish(f.camera, v3(H.x, 0, 3));
  // Low sun: their shadows climb the hull as they leave it.
  s.sun.position.set(-0.62, 0.34, 1).normalize().multiplyScalar(24).add(v3(H.x, 0, 2));
});
function clearAll(s: Station, t: number, at = 0): void {
  s.crowd.forEach((c, i) => s.visor(c, t > at + (c.x + 5) * 0.16 + hash(i, 12) * 0.5 ? "clear" : "gold"));
}
function smiles(s: Station, t: number): void {
  s.crowd.forEach((c, i) => {
    const who = ["总设计师", "总指挥", "老院士"][c.target] ?? "";
    face(c.actor, who, t, { mouth: c.target >= 0 || hash(i, 21) > 0.35 ? "smile" : "flat" }, i);
  });
}
shot("62-assembling", 228.4, 234.6, (f, t, _l, p) => {
  const s = station(f, t);
  s.line(t, 1 - ease(t, 228.4, 233.5));
  clearAll(s, t, 231.2);
  smiles(s, t);
  s.crowd.forEach((c, i) => { if (hash(i, 40) > 0.5) jets(s, t, c.actor.fig.root.position.clone().add(v3(0, 1, -0.4)), v3(hash(i, 41) - 0.5, -0.2, -0.6), 228 + hash(i, 42) * 4, 228.5 + hash(i, 42) * 4, i, 0.7); });
  s.photographer.put(-3.1, -1.6, 6.4, Math.PI - 0.42, { armR: [-1.45, 0, 0.2], armL: [-1.45 + Math.sin(t * 3) * 0.2, 0, 0.5], legR: [-0.3, 0, 0], legL: [0.1, 0, 0] });
  cam(f, mix3([2.8, 1.3, 13.2], [1.6, 0.9, 11.0], p), [-0.2, 0.65, 0], 37);
  s.vapour.end(); s.crystals.end();
  s.finish(f.camera, v3(0, 0.4, 0));
});
shot("63-faces", 234.6, 242, (f, t, _l, p) => {
  const s = station(f, t);
  s.line(t);
  clearAll(s, 999);
  smiles(s, t);
  s.flood.intensity = 1.2;
  // They keep turning to one another; a family, more than a committee.
  const [a, b, c] = [s.targets[0]!, s.targets[1]!, s.targets[2]!];
  a.actor.fig.joints.neck.rotation.y += 0.32 * ease(t, 238.6, 239.2);
  b.actor.fig.joints.neck.rotation.y += lerp(0.3, -0.25, ease(t, 238.4, 239.0));
  c.actor.fig.joints.neck.rotation.y += -0.3 * ease(t, 238.8, 239.4);
  c.actor.fig.joints.neck.rotation.x += Math.sin(t * 8) * 0.03 * ease(t, 240.6, 241);
  a.actor.fig.joints.armL.rotation.set(-0.5 * ease(t, 239, 239.6), 0, 1.0 * ease(t, 239, 239.6));
  const k = easeInOutCubic(seg(p, 0.42, 0.72));
  cam(f, mix3([1.55, -0.18, 4.2], [-0.45, -0.2, 3.9], k), [lerp(1.0, -0.62, k), -0.52, 0.75], 24);
  s.vapour.end(); s.crystals.end();
  s.finish(f.camera, v3(0, 0, 0));
});

/* Zhang, five kilometres away */

shot("64-bare-hand", 242, 247.6, (f, t) => {
  const o = orbit(f, t);
  const off = ease(t, 243.2, 244.3);
  o.suit({ visor: "gold", bareR: t > 243.25 });
  o.zhang.put(0, 0, 0, HALF, { ...drift(t, 0.5), armR: [-1.25, 0, -0.1], armL: [-1.15, 0, -0.35] });
  o.zhang.reach("R", 0.35, 0.1, 0.4);
  o.zhang.fig.root.updateMatrixWorld(true);
  const h = o.zhang.fig.anchors.handR.getWorldPosition(new THREE.Vector3());
  o.glove.visible = t > 243.2;
  o.glove.position.set(h.x + 0.02 + off * 0.3 + Math.max(0, t - 244.3) * 0.02, h.y + off * 0.05 + (t - 243.2) * 0.012, h.z + off * 0.05);
  o.glove.rotation.set(0.2 * off + (t - 243.2) * 0.12, 0, -HALF - 0.32 + (t - 243.2) * 0.1);
  // The last breath of warmth leaves the wrist ring as frost.
  o.frost.emit({ from: h.clone().add(v3(0.03, 0, 0)), dir: v3(1, 0.3, 0.3), start: 243.25, stop: 244.0, count: 50, life: 3.2, speed: 0.22, spread: 0.9, size: 0.011, seed: 3 }, t);
  o.puffs.end(); o.frost.end();
  o.fill.color.setHex(0xffe0c6);
  o.fill.intensity = 1.9;
  cam(f, [h.x + 0.35, h.y + 0.28, h.z + 1.2], [h.x + 0.06, h.y + 0.02, h.z - 0.1], 31, { shake: 0.0015, t });
  o.finish(f.camera, h);
});
shot("65-magnet", 247.6, 252.4, (f, t) => {
  const o = orbit(f, t);
  o.suit({ visor: "gold", bareR: true });
  o.gun.visible = true;
  const on = t >= 249.6;
  o.gun.getObjectByName("scope")!.visible = on;
  o.zhang.put(0, 0, 0, HALF, { ...drift(t, 0.3), armR: [-HALF, 0, 0.05], armL: [-1.2, 0, -0.35] });
  o.zhang.reach("R", 0.1, 0.05, 0.3);
  o.zhang.fig.root.updateMatrixWorld(true);
  const m = o.gun.localToWorld(new THREE.Vector3(0, 2.9, 1.3));
  const s = o.scopeL;
  if (s.parent !== o.scene) o.scene.add(s);
  s.scale.setScalar(PX);
  s.visible = !on;
  const k = Math.pow(seg(t, 248.0, 249.6), 2.6);
  s.position.set(m.x + (1 - k) * 0.12, m.y + (1 - k) * 0.24, m.z + (1 - k) * 0.05);
  s.rotation.set(0, HALF - 0.05, (1 - k) * 0.35);
  o.mags[1]!.visible = o.mags[2]!.visible = true;
  o.mags[1]!.position.set(m.x + 0.52, m.y - 0.16 + Math.sin(t) * 0.01, m.z - 0.12);
  o.mags[2]!.position.set(m.x + 0.6, m.y + 0.1 + Math.sin(t + 1) * 0.01, m.z - 0.22);
  o.mags[1]!.rotation.set(t * 0.12, HALF, 0.3); o.mags[2]!.rotation.set(0.5, HALF + 0.3, t * -0.1);
  o.puffs.end(); o.frost.end();
  o.fill.color.setHex(0xffe0c6);
  o.fill.intensity = 2.2;
  const j = on && t < 249.8 ? 0.005 : 0.0008;
  cam(f, [m.x + 0.22, m.y + 0.08, m.z + 1.0], [m.x + 0.13, m.y - 0.05, m.z], 32, { shake: j, t: j > 0.002 ? t * 15 : t });
  o.finish(f.camera, m);
});
shot("66-silhouette", 252.4, 257.2, (f, t, _l, p) => {
  const o = orbit(f, t);
  o.suit({ visor: "gold", bareR: true });
  o.gun.visible = true;
  const k = easeInOutCubic(seg(t, 252.6, 254.4));
  o.zhang.put(0.3, -1.1, 0, HALF, lerpPose({ ...drift(t), armR: [-0.7, 0, 0.1], armL: [-0.6, 0, 0.1] }, AIM, k));
  o.fill.intensity = 0.7;
  o.hemi.intensity = 0.5;
  o.puffs.end(); o.frost.end();
  cam(f, mix3([0.1, 0.1, 5.0], [0.35, 0.1, 4.1], p), [0.8, -0.05, 0], 34);
  o.finish(f.camera, v3(0.3, 0, 0));
});

function scopeView(f: Film, s: Station, t: number, aim: [number, number, number], fov: number): void {
  const br = Math.sin(t * 1.25) * 0.02;
  cam(f, [3.4 + br * 0.3, 1.2, 60], [aim[0] + Math.sin(t * 0.9) * 0.02, aim[1] + br, aim[2]], fov);
  f.overlay.u.scope.value = 1;
  f.overlay.u.jitter.value.set(Math.sin(t * 0.8) * 0.004, Math.cos(t * 1.1) * 0.004);
  s.vapour.end(); s.crystals.end();
  s.finish(f.camera, v3(0, 0.4, 0));
}
const headOf = (c: Crowd): [number, number, number] => [c.x, c.y - 0.9 + 1.42, c.z];
shot("67-crosshair", 257.2, 263.2, (f, t) => {
  const s = station(f, t);
  s.line(t, 0.12);
  clearAll(s, 999);
  smiles(s, t);
  s.flood.intensity = 1.1;
  const [a, b, c] = s.targets.map(headOf) as [number, number, number][];
  let aim = mix3([a![0] - 1.4, a![1] + 1.6, 0], a!, ease(t, 257.2, 258.4));
  aim = mix3(aim, b!, ease(t, 259.2, 259.8));
  aim = mix3(aim, c!, ease(t, 260.6, 261.2));
  aim = mix3(aim, a!, ease(t, 262.0, 262.7));
  scopeView(f, s, t, aim, lerp(4.2, 3.0, ease(t, 257.2, 258.6)));
});

function fire(o: Orbit, t: number): number {
  let k = 0;
  for (const s of SHOTS_FIRED) if (t >= s && t < s + 0.09) k = Math.max(k, 1 - (t - s) / 0.09);
  o.zhang.fig.root.updateMatrixWorld(true);
  const m = o.gun.localToWorld(new THREE.Vector3(0, 2.6, 8.4));
  o.flash.position.copy(m);
  o.flash.intensity = k * 9;
  o.flashCard.visible = k > 0.02;
  o.flashCard.position.copy(m);
  o.flashCard.material.uniforms.k!.value = k * 1.9;
  return k;
}
function aimPose(t: number): Pose {
  const r = recoil(SHOTS_FIRED, t, 0.2);
  return { ...AIM, armR: [AIM.armR![0] - r * 0.13, 0, AIM.armR![2]], armL: [AIM.armL![0] - r * 0.11, 0, AIM.armL![2]], hips: [-0.03 - r * 0.02, 0, 0] };
}
/** In vacuum, propellant gas flies off as a clean expanding fan. */
function gas(o: Orbit, t: number): void {
  const m = o.gun.localToWorld(new THREE.Vector3(0, 2.6, 8.6));
  SHOTS_FIRED.forEach((s, i) => o.puffs.emit({ from: m, dir: v3(1, 0, 0), start: s, stop: s + 0.02, count: 9, life: 0.55, speed: 2.6, spread: 0.75, size: 0.02, grow: 1.6, seed: i }, t));
}
shot("68-first-ten", 263.2, 266.6, (f, t, l) => {
  const o = orbit(f, t);
  o.suit({ visor: "gold", bareR: true });
  o.gun.visible = true;
  o.zhang.put(0, -1.0, 0, HALF, aimPose(t));
  fire(o, t);
  gas(o, t);
  o.puffs.end(); o.frost.end();
  o.fill.intensity = 1.3;
  cam(f, [1.05 + l * 0.03, 0.62, 2.35], [0.52, 0.42, 0], 32, { shake: 0.0012 + recoil(SHOTS_FIRED, t, 0.12) * 0.004, t: t * 13 });
  o.finish(f.camera, v3(0, 0, 0));
});
shot("69-reload", 266.6, 268, (f, t) => {
  const o = orbit(f, t);
  o.suit({ visor: "gold", bareR: true });
  o.gun.visible = true;
  o.zhang.put(0, 0, 0, HALF, { ...AIM, armR: [-HALF - 0.12, 0, 0.1], armL: [-1.1, 0, -0.35] });
  o.zhang.reach("R", 0.1, 0.05, 0.3);
  o.zhang.fig.root.updateMatrixWorld(true);
  const g = o.gun.localToWorld(new THREE.Vector3(0, -0.6, 0.6));
  const a = t - 266.6, up = Math.pow(seg(t, 267.0, 267.6), 2);
  const [m0, m1] = [o.mags[0]!, o.mags[1]!];
  m0.visible = m1.visible = true;
  m0.position.set(g.x + 0.05 + a * 0.1, g.y - 0.04 - a * 0.3, g.z + a * 0.1);
  m0.rotation.set(a * 1.2, HALF, a * 0.9);
  m1.position.set(g.x + (1 - up) * 0.03, g.y - (1 - up) * 0.36, g.z);
  m1.rotation.set(0, HALF, 0);
  o.puffs.end(); o.frost.end();
  o.fill.color.setHex(0xffe0c6);
  o.fill.intensity = 2.2;
  cam(f, [g.x + 0.3, g.y + 0.02, g.z + 1.0], [g.x + 0.12, g.y - 0.02, g.z], 34, { shake: t > 267.58 && t < 267.75 ? 0.006 : 0.001, t: t * 13 });
  o.finish(f.camera, g);
});
// Reverse: from the victims' side it is only a spark among stars.
shot("70-firefly", 268, 271.4, (f, t, _l, p) => {
  const s = station(f, t);
  s.line(t);
  clearAll(s, 999);
  smiles(s, t);
  for (const c of s.crowd) if (c.row > 0) c.actor.hide();
  const [a, c] = [s.targets[0]!, s.targets[2]!];
  c.actor.fig.joints.neck.rotation.set(-0.05, -0.12 * ease(t, 269.2, 270), 0);
  a.actor.fig.joints.armR.rotation.set(-1.5 * ease(t, 268.6, 269.4), 0, 0.1);
  s.photographer.put(2.6, -0.9, 6.6, Math.PI + 0.25, { armR: [-1.5, 0, 0.25], armL: [-1.3, 0, -0.2], legR: [-0.35, 0, 0], legL: [0.1, 0, 0] });
  const k = SHOTS_FIRED.some((x) => t >= x && t < x + 0.1);
  s.firefly.visible = k;
  s.firefly.position.set(-9, 13, 120);
  s.firefly.material.uniforms.k!.value = 2.4;
  s.flood.position.set(-4, 4, -8);
  s.flood.intensity = 0.6;
  cam(f, mix3([-0.55, 0.15, -2.0], [-0.45, 0.17, -1.8], p), [0.35, 0.02, 8], 40);
  s.vapour.end(); s.crystals.end();
  s.finish(f.camera, v3(0, 0, 0));
});
shot("71-last-ten", 271.4, 275.2, (f, t, l) => {
  const o = orbit(f, t);
  // Into the barrel. Each flash puts his face in the glass.
  const k0 = SHOTS_FIRED.some((x) => t >= x && t < x + 0.1);
  o.suit({ visor: "clear", bareR: true });
  o.gun.visible = true;
  o.zhang.put(0, -1.0, 0, HALF, aimPose(t));
  o.zhang.express({ mouth: "tight", brow: "down" });
  const k = fire(o, t);
  o.flash.intensity = k * 14;
  o.fill.position.set(6, 1.5, 2);
  o.fill.intensity = k0 ? 0.6 : 0.5;
  o.hemi.intensity = 0.5;
  gas(o, t);
  o.puffs.end(); o.frost.end();
  o.station.visible = false;
  cam(f, [2.35 - l * 0.05, 0.6, 0.62], [0, 0.46, 0.06], 29, { shake: 0.001 + k * 0.002, t: t * 13 });
  o.finish(f.camera, v3(0, 0, 0));
});

/* Ten seconds */

const slugM = new THREE.Matrix4(), slugQ = new THREE.Quaternion(), slugE = new THREE.Euler(), slugP = new THREE.Vector3(), slugS = new THREE.Vector3();
function swarm(o: Orbit, t: number, spread: number, gap: number): void {
  o.slugs.visible = true;
  for (let i = 0; i < 30; i++) {
    slugP.set(-i * gap + Math.floor(i / 10) * -gap * 2.5, (hash(i, 51) - 0.5) * spread, (hash(i, 52) - 0.5) * spread);
    slugE.set(0, HALF + (hash(i, 54) - 0.5) * 0.1, t * (5 + hash(i, 53) * 3), "YXZ");
    slugQ.setFromEuler(slugE);
    slugM.compose(slugP, slugQ, slugS.setScalar(1.15));
    o.slugs.setMatrixAt(i, slugM);
  }
  o.slugs.instanceMatrix.needsUpdate = true;
}
shot("72-homeward", 275.2, 279.4, (f, t, _l, p) => {
  const o = orbit(f, t);
  swarm(o, t, 0.75, 0.2);
  o.fill.color.setHex(0xffd0a8);
  o.fill.intensity = 2.2;
  o.puffs.end(); o.frost.end();
  o.station.visible = false;
  cam(f, mix3([-0.6, 0.34, 1.75], [-1.9, 0.16, 1.35], p), mix3([-0.5, 0.0, 0], [-1.6, 0.0, 0], p), 40);
  o.finish(f.camera, v3(-1, 0, 0));
});
shot("73-hold-still", 279.4, 281.7, (f, t, _l, p) => {
  const s = station(f, t);
  s.line(t);
  clearAll(s, 999);
  smiles(s, t);
  s.flood.intensity = 1.2;
  // The academician has stopped smiling. She is still looking for the star.
  const c = s.targets[2]!;
  c.actor.express({ mouth: "flat", brow: "up", look: -1 });
  c.actor.fig.joints.neck.rotation.set(-0.08, 0.1, 0);
  cam(f, mix3([1.85, -0.2, 4.2], [1.65, -0.22, 3.6], p), [1.0, -0.52, 0.75], 22);
  s.vapour.end(); s.crystals.end();
  s.finish(f.camera, v3(0, 0, 0));
});
shot("74-approach", 281.7, 283.3, (f, t, _l, p) => {
  const o = orbit(f, t);
  swarm(o, t, 0.5, 0.16);
  o.puffs.end(); o.frost.end();
  o.fill.color.setHex(0xffd0a8);
  o.fill.position.set(-6, 3, 4);
  o.fill.intensity = 2.4;
  o.station.scale.setScalar(0.34);
  // Riding behind the stones; the wheel swells ahead of them.
  o.station.position.set(lerp(170, 90, p * p), 5, 0);
  o.station.rotation.set(0, -HALF + 0.3, 0);
  cam(f, [-7.6 + p * 0.6, 0.28, 0.42], [6, 0.1, -0.05], 34);
  o.finish(f.camera, v3(-3, 0, 0));
  o.station.scale.setScalar(0.26);
});
shot("75-shutter", 283.3, 284.5, (f, t) => {
  const s = station(f, t);
  portrait(s);
  s.photographer.put(-3.0, -1.5, 6.2, Math.PI - 0.42, { armR: [-1.5, 0, 0.25], armL: [-1.35, 0, -0.1], legR: [-0.3, 0, 0], legL: [0.1, 0, 0] });
  cam(f, [1.5, 0.9, 10.8], [-0.2, 0.6, 0], 37);
  s.cameraFlash.visible = t >= IMPACT - 0.02;
  s.cameraFlash.position.set(-2.8, -0.2, 5.5);
  s.vapour.end(); s.crystals.end();
  s.finish(f.camera, v3(0, 0.4, 0));
  f.overlay.fade(t >= IMPACT ? 1 : 0, 0xffffff);
});
/** The exact arrangement the photograph records. */
export function portrait(s: Station): void {
  s.line(283.9);
  clearAll(s, 999);
  smiles(s, 283.9);
  for (const c of s.crowd) c.actor.express({ mouth: c.target >= 0 || hash(c.x * 10, c.row) > 0.3 ? "smile" : "flat" });
  s.targets[2]!.actor.express({ mouth: "flat", look: -1 });
  s.flood.intensity = 1.2;
}
shot("76-photograph", 284.5, 288, (f, t, _l, p) => {
  const s = station(f, t);
  s.vapour.end(); s.crystals.end();
  cam(f, [0, 400, 0], [0, 500, 0], 30);
  s.finish(f.camera, v3(0, 0, 0));
  f.overlay.photo.visible = true;
  f.overlay.photo.scale.set(1.56 * (1 + p * 0.03), 0.877 * (1 + p * 0.03), 1);
  f.overlay.photo.position.set(0, 0.0, -1);
  f.overlay.photo.rotation.z = -0.012;
  f.overlay.u.vignette.value = 0.25;
  f.overlay.fade(1 - ease(t, 284.5, 285.1), 0xffffff);
});

/** Who is hit, and where: the three, and two he chose at random. */
function wounded(s: Station): Crowd[] {
  return [s.targets[0]!, s.targets[1]!, s.targets[2]!, s.crowd[10]!, s.crowd[5]!];
}
function strike(s: Station, t: number, t0: number): void {
  const hit = wounded(s);
  hit.forEach((c, i) => {
    const a = t - t0 - i * 0.28;
    if (a < 0) return;
    const r = c.actor.fig.root;
    const k = 1 - Math.exp(-a * 1.4);
    r.position.z -= k * 0.5;
    r.position.x += (hash(i, 60) - 0.5) * k * 0.5;
    r.rotation.set(-k * 0.35, (hash(i, 61) - 0.5) * k * 0.9, (hash(i, 62) - 0.5) * k * 0.7);
    c.actor.fig.joints.armR.rotation.set(-1.2 * k, 0, -0.7 * k);
    c.actor.fig.joints.armL.rotation.set(-0.9 * k, 0, 0.8 * k);
    c.actor.fig.joints.neck.rotation.x = 0.35 * k;
    s.visor(c, "cracked");
    c.actor.express({ blink: true, mouth: "flat" });
    const src = v3(c.x, c.y + 0.05, c.z + 0.2);
    s.vapour.emit({ from: src, dir: v3((hash(i, 63) - 0.5) * 0.7, 0.35, 1), start: t0 + i * 0.28, stop: t0 + i * 0.28 + 3.4, count: 90, life: 1.3, speed: 1.5, spread: 0.26, size: 0.07, grow: 1.9, seed: 100 + i }, t);
    s.crystals.emit({ from: src.clone().add(v3(0, 0.45, 0.1)), dir: v3(0.1, 0.25, 0.6), start: t0 + i * 0.28 + 0.2, stop: t0 + i * 0.28 + 2.6, count: 34, life: 6, speed: 0.3, spread: 0.9, size: 0.032, color: i % 2 ? 0x8f1a1c : 0xc8a0a0, seed: 200 + i }, t);
  });
  // A thruster pack goes behind the front row.
  s.vapour.emit({ from: v3(0.4, -0.1, -0.2), dir: v3(0, 0.5, 0.2), start: t0 + 0.7, stop: t0 + 1.1, count: 90, life: 2.6, speed: 1.5, spread: 1.3, size: 0.24, grow: 1.4, seed: 300 }, t);
}
function panic(s: Station, t: number, t0: number): void {
  s.crowd.forEach((c, i) => {
    if (wounded(s).includes(c)) return;
    const a = Math.max(0, t - t0 - hash(i, 70) * 0.9);
    c.actor.express({ mouth: hash(Math.floor(t * 5), i) > 0.3 ? "cry" : "open", brow: "up" });
    const j = c.actor.fig.joints, k = Math.min(1, a * 2);
    j.armR.rotation.set(-1.9 * k + Math.sin(t * 9 + i) * 0.35 * k, 0, -0.5 * k);
    j.armL.rotation.set(-1.7 * k + Math.cos(t * 8 + i) * 0.35 * k, 0, 0.5 * k);
    c.actor.fig.root.rotation.y += (hash(i, 71) - 0.5) * 2.4 * k;
  });
}
shot("77-silent-hits", 288, 292.8, (f, t) => {
  const s = station(f, t);
  s.line(t, 0.05);
  clearAll(s, 999);
  smiles(s, t);
  s.flood.intensity = 1.1;
  strike(s, t, 288.7);
  if (t > 289.9) panic(s, t, 289.9);
  scopeView(f, s, t, mix3([0.1, -0.35, 0.6], [0.1, 0.1, 0.4], ease(t, 289, 291)), lerp(3.3, 4.6, ease(t, 288.9, 291.5)));
});
shot("78-meteors", 292.8, 296.2, (f, t, _l, p) => {
  const s = station(f, t);
  s.line(t, 0.3);
  clearAll(s, 999);
  strike(s, t, 288.7);
  panic(s, t, 289.6);
  s.flood.intensity = 1.0;
  const c = s.targets[1]!;
  const r = c.actor.fig.root;
  cam(f, mix3([r.position.x + 1.7, 0.5, 5.4], [r.position.x + 0.9, 0.35, 4.6], p), [r.position.x - 0.1, -0.1, 0.4], 36, { shake: 0.02, t: t * 2.2, roll: 0.12 });
  s.vapour.end(); s.crystals.end();
  s.finish(f.camera, v3(0, 0, 0));
});
shot("79-retreat", 296.2, 300.4, (f, t, _l, p) => {
  const s = station(f, t);
  // Everyone burns for the hatch; the five are towed.
  const hit = wounded(s);
  s.crowd.forEach((c, i) => {
    const w = hit.indexOf(c);
    const a = t - 295 - hash(i, 80) * 1.2, k = Math.max(0, a);
    const z = c.z - k * k * 1.5 - k * 0.8, x = c.x * (1 + k * 0.05), y = c.y - 0.9 + k * 0.35;
    if (w >= 0) {
      c.actor.put(x, y - 0.25, z, 0.4 * w, { hips: [-0.5, 0, 0.3], armR: [-1.4, 0, -0.5], armL: [-1.1, 0, 0.6], neck: [0.4, 0, 0], legR: [-0.5, 0, 0], legL: [-0.2, 0, 0] });
      s.visor(c, "cracked");
    } else {
      c.actor.put(x, y, z, Math.PI + (hash(i, 81) - 0.5) * 0.7, { ...s.hang(i, t), hips: [0.55, 0, 0], legR: [0.35, 0, 0], legL: [0.5, 0, 0], neck: [-0.3, 0, 0] });
      s.visor(c, "clear");
    }
    s.vapour.emit({ from: v3(0, 0, 0), path: (b, out) => { const q = Math.max(0, b - 295 - hash(i, 80) * 1.2); out.set(c.x * (1 + q * 0.05), c.y + q * 0.35, c.z - q * q * 1.5 - q * 0.8 + 0.5); }, dir: v3(0, 0, 1), start: 295 + hash(i, 80) * 1.2, stop: 300.4, count: 34, life: 1.7, speed: 0.9, spread: 0.18, size: 0.13, grow: 1.5, seed: 400 + i }, t);
  });
  for (let i = 0; i < 5; i++) s.crystals.emit({ from: v3(hit[i]!.x, hit[i]!.y + 0.4, hit[i]!.z + 0.4), dir: v3(0, 0.1, 0.2), start: 289, stop: 291, count: 30, life: 30, speed: 0.045, spread: 1.6, size: 0.035, color: i % 2 ? 0x8f1a1c : 0xc8a0a0, seed: 200 + i }, t);
  cam(f, mix3([1.2, -0.3, 5.0], [0.9, 0.1, 4.6], p), [0.6, 2.2, -12], 44);
  s.vapour.end(); s.crystals.end();
  s.finish(f.camera, v3(0, 0.4, -3));
});

/* ---- V. Afterwards ---- */

shot("80-cold", 300.4, 309.4, (f, t, _l, p) => {
  const o = orbit(f, t);
  o.suit({ visor: "clear", bareR: true });
  o.gun.visible = true;
  const low = ease(t, 300.8, 303);
  o.zhang.put(0, -0.95, 0, HALF + 0.3, lerpPose(AIM, { ...drift(t), neck: [0.1, -0.1, 0] }, low));
  o.zhang.express({ blink: blink(t, 6) || (t > 307.8 && t < 308.6) || undefined, mouth: "tight" });
  o.fill.position.set(6, 1.5, 3);
  o.fill.intensity = lerp(1.9, 0.8, p);
  o.hemi.intensity = 0.8;
  o.puffs.end(); o.frost.end();
  cam(f, mix3([1.75, 0.7, 1.45], [1.5, 0.67, 1.22], p), [0.0, 0.53, 0.02], 27);
  o.finish(f.camera, v3(0, 0, 0));
});
shot("81-last-light", 309.4, 319, (f, t, _l, p) => {
  const o = orbit(f, t);
  o.suit({ visor: "gold", bareR: false });
  // Away from everyone, toward a point too faint to have a shape.
  const a = Math.max(0, t - 311), x = -a * a * 0.3 - a * 0.25;
  o.zhang.put(0.8 + x, -0.95 - a * 0.05, -a * 0.7, -HALF - 0.25, { hips: [0.5 * ease(t, 310, 311.4), 0, 0], neck: [-0.3 * ease(t, 310, 311.4), 0, 0], armR: [0.1, 0, -0.12], armL: [0.1, 0, 0.12], legR: [0.1, 0, 0], legL: [0.2, 0, 0] });
  o.puffs.emit({ from: v3(0, 0, 0), path: (b, out) => { const q = b - 311; out.set(1.1 - q * q * 0.3 - q * 0.25, 0.1 - q * 0.05, -q * 0.7); }, dir: v3(1, 0.05, 0.2), start: 311, stop: 319, count: 260, life: 1.9, speed: 0.55, spread: 0.16, size: 0.07, grow: 1.2, seed: 9 }, t);
  o.puffs.end(); o.frost.end();
  o.fill.intensity = 0.9;
  o.hemi.intensity = 0.7;
  cam(f, [-1.6, 0.35, lerp(7.2, 8.6, p)], [-1.2 + p * 0.4, 0.15, 0], 38);
  o.finish(f.camera, v3(0.8 + x, 0, -a * 0.7));
  f.overlay.fade(ease(t, 317.6, 318.9));
});

function epilogue(f: Film, t: number): House {
  const h = house(f, t);
  h.sold.forEach((m) => (m.visible = false));
  h.paper.visible = true;
  h.cup.position.set(-0.5, 0.77, 0.3);
  h.cupB.position.set(9, 0, 0);
  h.lamp(0.75);
  return h;
}
shot("90-radio", 319, 325.4, (f, t, _l, p) => {
  const h = epilogue(f, t);
  h.host.put(-1.1, 0, 0.06, HALF, bend(0.1, { neck: [0.25, 0, 0], armR: [-0.7, 0, 0.1], armL: [-0.7, 0, -0.1] }));
  h.host.express({ blink: blink(t, 2) || undefined, mouth: "flat" });
  cam(f, mix3([-0.28, 1.28, 1.0], [0.0, 1.38, 0.62], easeInOutCubic(p)), mix3([-0.28, 0.82, -0.02], [-0.02, 0.72, 0.1], easeInOutCubic(p)), 38);
  f.overlay.fade(1 - ease(t, 319, 320.2));
});
shot("91-he-knows", 325.4, 331.4, (f, t, _l, p) => {
  const h = epilogue(f, t);
  // At "iron meteorite" his head comes up, and turns to the cabinet behind him.
  const up = ease(t, 329.2, 329.9), turn = ease(t, 330.1, 331.2);
  h.host.put(-1.1, 0, 0.06, HALF + turn * 0.25, bend(0.08 - up * 0.06, { neck: [0.16 - up * 0.16, turn * 0.5, 0], armR: [-0.7, 0, 0.1], armL: [-0.7, 0, -0.1] }));
  h.host.express({ blink: blink(t, 2) || undefined, mouth: "flat", brow: up > 0.5 ? "up" : "rest", look: turn > 0.1 ? 1 : 0 });
  cam(f, mix3([0.62, 1.4, 0.5], [0.4, 1.42, 0.3], p), [-1.08, 1.32, 0.0], 28);
});
shot("92-three-gaps", 331.4, 339.2, (f, t, _l, p) => {
  const h = epilogue(f, t);
  h.host.put(1.36, 0, -1.55, Math.PI + 0.85, stand(t, { neck: [0.12, 0.1, 0], armL: [-0.1, 0, 0.05], armR: [-0.1, 0, 0.1] }));
  face(h.host, "收藏者", t, { mouth: "flat", brow: "up" }, 2);
  // The switch: click, and the cabinet goes back to being night.
  const off = t >= 338.8;
  if (off) h.power(0.02);
  cam(f, mix3([0.42, 1.44, 0.15], [0.48, 1.41, -0.35], easeInOutCubic(p)), mix3([0.8, 1.34, -2.1], [0.72, 1.3, -2.1], p), 34);
});
shot("93-asteroid-again", 339.2, 346, (f, t) => {
  const h = house(f, t);
  h.sold.forEach((m) => (m.visible = false));
  h.power(0);
  h.rim.position.set(-1.02, 1.55, -2.22);
  h.rim.intensity = 0.75 * (1 - ease(t, 343.2, 345.4));
  h.hero.rotation.set(0.35, 1.0 + (t - 339) * 0.055, 0.12);
  h.dust.position.z += 0.2;
  cam(f, [-0.52, 1.325, -1.5 + (t - 339) * 0.02], [-0.49, 1.315, -2.1], 27);
  const c = f.overlay.credit;
  const k = ease(t, 340.6, 341.8) * (1 - ease(t, 344.6, 345.7));
  c.visible = k > 0.001;
  (c.material as THREE.MeshBasicMaterial).opacity = k;
  c.position.set(0.4, 0, -2);
  c.scale.setScalar(1.25);
  f.overlay.fade(Math.max(1 - ease(t, 339.2, 340.4), ease(t, 344.8, 346)));
});

export { shots };

export function makeTitle(house: House): THREE.Mesh {
  const m = glyphMesh("title", 0.0052, new THREE.MeshBasicMaterial({ color: 0x000000 }), 2);
  house.scene.add(m);
  return m;
}

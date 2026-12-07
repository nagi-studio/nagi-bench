import * as THREE from "three";
import { CinematicPlayer, WebAudioCueBus, validateVoiceCues, type SoundCue } from "@agentbench/cinematic-player";
import { installDom, MockAudioContext } from "./dom";
import { writePng } from "./png";
import { renderFrame } from "./softrender";
import { mkdirSync } from "node:fs";

installDom();

const { createFilm } = await import("../src/film");
const { DURATION, voiceCues, soundCues } = await import("../src/cues");
const { defineSounds } = await import("../src/sounds");

const mode = process.argv[2] ?? "check";
const arg = process.argv[3] ?? "";

function fail(msg: string): never {
  console.error(`FAIL: ${msg}`);
  process.exit(1);
}

const overlays = {
  fade: { style: { opacity: "1" } },
  title: { style: { opacity: "0" } },
  endcard: { style: { opacity: "0" } },
  scope: { style: { opacity: "0" } },
};

console.log("== build ==");
const t0 = performance.now();
const { context, shots } = createFilm(overlays as never);
console.log(`film built in ${(performance.now() - t0).toFixed(0)} ms, shots: ${shots.length}`);

// Scene stats.
let meshCount = 0, triCount = 0, pointsCount = 0;
context.scene.traverse((o) => {
  const m = o as THREE.Mesh;
  if ((m as unknown as { isPoints?: boolean }).isPoints) pointsCount++;
  else if (m.isMesh) {
    meshCount++;
    const g = m.geometry as THREE.BufferGeometry;
    triCount += (g.index ? g.index.count : g.getAttribute("position")?.count ?? 0) / 3;
  }
});
console.log(`meshes: ${meshCount}, triangles: ${Math.round(triCount)}, points clouds: ${pointsCount}`);

// Voice manifest validation.
validateVoiceCues(voiceCues, DURATION);
console.log(`voice cues: ${voiceCues.length} valid, total ${voiceCues.reduce((a, c) => a + (c.end - c.start), 0).toFixed(1)}s of speech`);
for (const c of [...voiceCues, ...soundCues]) {
  if (c.end > DURATION) fail(`${c.id} ends past duration`);
  if (c.end <= c.start) fail(`${c.id} empty range`);
}

const player = new CinematicPlayer({
  duration: DURATION,
  context,
  shots,
  cues: [...voiceCues, ...soundCues],
  requestFrame: () => 0,
  cancelFrame: () => {},
});

// Audio bus with a mock context so every factory is exercised for real.
const bus = new WebAudioCueBus(player);
const mockAC = new MockAudioContext();
(bus as unknown as { audioContext: unknown }).audioContext = mockAC;
(bus as unknown as { master: unknown }).master = mockAC.createGain();
defineSounds(bus);

const factories = (bus as unknown as { factories: Map<string, unknown> }).factories;
let factoryFails = 0;
for (const cue of soundCues as SoundCue[]) {
  const f = factories.get(cue.sound) as undefined | ((c: unknown) => { stop?: () => void } | void);
  if (!f) {
    console.error(`missing factory: ${cue.sound} (${cue.id})`);
    factoryFails++;
    continue;
  }
  try {
    const h = f({ audioContext: mockAC, output: mockAC.createGain(), cue, offset: 0 });
    if (h && typeof h.stop === "function") h.stop();
    const mid = Math.min((cue.end - cue.start) * 0.6, cue.end - cue.start - 0.01);
    const h2 = f({ audioContext: mockAC, output: mockAC.createGain(), cue, offset: Math.max(0, mid) });
    if (h2 && typeof h2.stop === "function") h2.stop();
  } catch (e) {
    console.error(`factory ${cue.sound} threw: ${(e as Error).message}`);
    factoryFails++;
  }
}
if (factoryFails > 0) fail(`${factoryFails} sound factories failed`);
console.log(`sound cues: ${soundCues.length} across ${factories.size} factories, all fire clean`);

// ---- Timeline sweep ---------------------------------------------------
console.log("== sweep 0..334 @0.1s ==");
const camEl = context.camera.matrixWorld.elements;
let errors = 0;
const sweepStart = performance.now();
for (let t = 0; t <= DURATION + 1e-6; t += 0.1) {
  try {
    player.seek(Math.min(t, DURATION));
  } catch (e) {
    console.error(`seek(${t.toFixed(1)}) threw: ${(e as Error).stack?.split("\n")[0]}`);
    if (++errors > 8) fail("too many seek errors");
  }
  context.scene.updateMatrixWorld(true);
  for (const el of camEl) {
    if (!Number.isFinite(el)) {
      console.error(`camera matrix NaN at t=${t.toFixed(1)}`);
      errors++;
      break;
    }
  }
  const zp = context.zhang.root.position;
  if (!Number.isFinite(zp.x + zp.y + zp.z)) {
    console.error(`zhang position NaN at t=${t.toFixed(1)}`);
    errors++;
  }
}
console.log(`sweep done in ${((performance.now() - sweepStart) / 1000).toFixed(1)}s, errors: ${errors}`);
if (errors > 0) fail("timeline sweep had errors");

// ---- Determinism probe --------------------------------------------------
console.log("== determinism ==");
const probes = [45, 100, 150, 205, 250, 258, 300];
for (const p of probes) {
  player.seek(p);
  context.scene.updateMatrixWorld(true);
  const a = context.zhang.root.position.clone();
  const ca = context.camera.position.clone();
  player.seek(Math.max(0, p - 37));
  player.seek(p);
  context.scene.updateMatrixWorld(true);
  const b = context.zhang.root.position.clone();
  const cb = context.camera.position.clone();
  if (a.distanceTo(b) > 1e-6 || ca.distanceTo(cb) > 1e-6) {
    fail(`non-deterministic state at t=${p}: zhang ${a.distanceTo(b)}, cam ${ca.distanceTo(cb)}`);
  }
}
console.log("seeking is deterministic");

// ---- Subtitle spot check -------------------------------------------------
for (const t of [33, 93, 116, 170, 215, 258, 269, 310]) {
  player.seek(t);
  const subs = player.getActiveCues()
    .filter((c) => "speaker" in c)
    .map((c) => `【${(c as { speaker: string }).speaker}】${(c as { text: string }).text}`);
  console.log(`t=${t}: ${subs.length ? subs.join(" | ") : "(no subtitle)"}`);
}

// ---- Framing report -------------------------------------------------------
console.log("== framing (NDC of key subjects) ==");
const project = (v: THREE.Vector3): string => {
  const vv = v.clone().project(context.camera);
  const inFrame = Math.abs(vv.x) <= 1 && Math.abs(vv.y) <= 1 && vv.z > -1 && vv.z < 1;
  return `(${vv.x.toFixed(2)},${vv.y.toFixed(2)})${inFrame ? "" : " OFF"}`;
};
const subjects: [number, string, () => THREE.Vector3][] = [
  [6, "zhang", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1.5, 0))],
  [16, "zhang", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1.5, 0))],
  [24, "zhang", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1.2, 0))],
  [34, "collector", () => context.collector.root.position.clone().add(new THREE.Vector3(0, 1.4, 0))],
  [40, "zhang", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1.4, 0))],
  [55, "collector", () => context.collector.root.position.clone().add(new THREE.Vector3(0, 1.4, 0))],
  [70, "table-stones", () => new THREE.Vector3(-0.7, 0.85, 0.35)],
  [80, "collector", () => context.collector.root.position.clone().add(new THREE.Vector3(0, 1.4, 0))],
  [93, "zhang-head", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1.62, 0))],
  [100, "table", () => new THREE.Vector3(-0.9, 0.8, 0.5)],
  [115, "cnc", () => new THREE.Vector3(0.1, 1.3, -1)],
  [130, "tray", () => new THREE.Vector3(0.1, 0.85, 0.4)],
  [145, "bundle", () => new THREE.Vector3(-1.7, 1.35, -1.95)],
  [150, "zhang-hand", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1.1, 0))],
  [158, "station", () => new THREE.Vector3(0, 0, 0)],
  [170, "zhang", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1.4, 0))],
  [184, "airlock", () => new THREE.Vector3(14.8, 0.6, 0)],
  [192, "sun-limb", () => new THREE.Vector3(0, -8000, 0)],
  [204, "airlock", () => new THREE.Vector3(14.8, 1, 0)],
  [216, "crowd-c", () => new THREE.Vector3(77, 2.4, 0)],
  [224, "crowd-c", () => new THREE.Vector3(77, 2.4, 0)],
  [234, "zhang", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1.3, 0))],
  [245, "crowd-c", () => new THREE.Vector3(77, 2.4, 0)],
  [249, "zhang", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1.3, 0))],
  [253, "zhang", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1.3, 0))],
  [258, "bullet27", () => {
    const bp = new THREE.Vector3();
    const { bulletPosition } = spaceMod;
    bulletPosition(27, 258, bp, context.space.bulletStarts, context.space.bulletDirs);
    return bp;
  }],
  [262, "victims", () => new THREE.Vector3(77.5, 2.5, 0.5)],
  [266, "cracked", () => new THREE.Vector3(78, 2.55, 0.35)],
  [272, "crowd-c", () => new THREE.Vector3(78, 2.5, 2)],
  [286, "airlock", () => new THREE.Vector3(14.8, 1, 0)],
  [291, "dropcam", () => context.space.dropCam.position.clone()],
  [298, "zhang", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1, 0))],
  [312, "zhang", () => context.zhang.root.position.clone().add(new THREE.Vector3(0, 1, 0))],
  [326, "zhang", () => context.zhang.root.position.clone()],
];
const spaceMod = await import("../src/space");
for (const [t, name, get] of subjects) {
  player.seek(t);
  context.scene.updateMatrixWorld(true);
  console.log(`t=${String(t).padStart(3)} ${name.padEnd(12)} ${project(get())}`);
}

// ---- Stills ---------------------------------------------------------------
if (mode === "render") {
  const times = arg
    ? arg.split(",").map((s) => parseFloat(s))
    : [1, 15, 24, 34, 48, 63, 80, 93, 105, 115, 131, 144.5, 150, 157, 170, 184, 192, 203, 214, 224, 232, 245, 249.5, 253, 258, 262.5, 266, 273, 288, 296, 312, 328];
  mkdirSync("harness/out", { recursive: true });
  for (const t of times) {
    player.seek(t);
    const start = performance.now();
    const rgb = renderFrame(context.scene, context.camera, 480, 270);
    const name = `harness/out/f${String(t).replace(".", "_").padStart(5, "0")}.png`;
    writePng(name, 480, 270, rgb);
    console.log(`rendered t=${t} -> ${name} (${((performance.now() - start) / 1000).toFixed(1)}s)`);
  }
}

console.log("PASS");

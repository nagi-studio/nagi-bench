/**
 * Headless timeline verification: drives the real CinematicPlayer through the
 * full 350 s film (stepping + seeking) with the real shot list and context,
 * catching exceptions, NaN transforms, and timeline coverage gaps.
 *
 * Run: bun scripts/sim.ts
 */

/* ---- minimal DOM stubs (assets paint skins onto canvases) ---- */
class FakeGradient { addColorStop(): void { /* stub */ } }
class FakeCtx2D {
  fillStyle: unknown = "#000";
  imageSmoothingEnabled = false;
  fillRect(): void { /* stub */ }
  clearRect(): void { /* stub */ }
  getImageData(_x: number, _y: number, w: number, h: number) {
    const data = new Uint8ClampedArray(w * h * 4);
    for (let i = 3; i < data.length; i += 4) data[i] = 255;
    return { data, width: w, height: h };
  }
  putImageData(): void { /* stub */ }
  createRadialGradient(): FakeGradient { return new FakeGradient(); }
}
class FakeCanvas {
  width = 0;
  height = 0;
  getContext(): FakeCtx2D { return new FakeCtx2D(); }
}
(globalThis as Record<string, unknown>).document = {
  createElement: (tag: string) => (tag === "canvas" ? new FakeCanvas() : { style: {} }),
};

const THREE = await import("three");
const { CinematicPlayer, validateVoiceCues } = await import("@agentbench/cinematic-player");
const { buildContext } = await import("../src/context");
const { shots } = await import("../src/shots");
const { voiceCues, soundCues, DURATION } = await import("../src/cues");

validateVoiceCues(voiceCues, DURATION);
console.log(`voice cues: ${voiceCues.length} OK, sound cues: ${soundCues.length}, duration ${DURATION}s`);

const overlayEl = () => ({ style: { opacity: "0" } }) as unknown as HTMLElement;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 6000);
const ctx = buildContext(scene, camera, {
  fade: overlayEl(), title: overlayEl(), end: overlayEl(), scope: overlayEl(),
});

const player = new CinematicPlayer({ duration: DURATION, context: ctx, shots, cues: [...voiceCues, ...soundCues] });

const visited = new Set<string>();
player.addTypedEventListener("frame", (e) => {
  for (const s of player.getShots()) {
    if (e.detail.time >= s.start && e.detail.time < s.end) visited.add(s.id);
  }
  const p = camera.position;
  if (!Number.isFinite(p.x + p.y + p.z)) throw new Error(`NaN camera at t=${e.detail.time}`);
  if (!Number.isFinite(camera.fov)) throw new Error(`NaN fov at t=${e.detail.time}`);
});

// Full pass at half-second granularity
let steps = 0;
while (player.currentTime < DURATION) {
  player.step(0.5);
  steps++;
}
console.log(`full pass: ${steps} steps to t=${player.currentTime}, no exceptions`);

// Random seeks across the whole timeline
const seekTargets = [0, 3, 15.9, 16, 33, 47, 61, 62, 88, 96, 118.3, 126.5, 131.9, 132, 168.2, 176, 198, 205.5, 209.6, 224, 230, 236.9, 238.3, 243.9, 244.9, 249.8, 255, 262.5, 268, 276, 282, 286.1, 289.6, 293, 301, 306, 315, 318, 322.5, 335, 343, 346, 349.9, 0, 200, 120, 40];
for (const t of seekTargets) {
  player.seek(t);
  const p = camera.position;
  if (!Number.isFinite(p.x + p.y + p.z)) throw new Error(`NaN camera after seek(${t})`);
}
console.log(`seeks: ${seekTargets.length} targets, no exceptions`);

// Shot coverage
const missing = shots.filter((s) => !visited.has(s.id));
if (missing.length) throw new Error(`shots never visited: ${missing.map((s) => s.id).join(", ")}`);
console.log(`all ${shots.length} shots exercised: ${[...visited].join(", ")}`);

// Gap/overlap audit
const sorted = [...shots].sort((a, b) => a.start - b.start);
for (let i = 1; i < sorted.length; i++) {
  const prev = sorted[i - 1]!, cur = sorted[i]!;
  if (cur.start > prev.end) console.log(`GAP: ${prev.id} ends ${prev.end}, ${cur.id} starts ${cur.start}`);
  if (cur.start < prev.end) console.log(`OVERLAP: ${prev.id} ${prev.start}-${prev.end} vs ${cur.id} ${cur.start}-${cur.end}`);
}
if (sorted[sorted.length - 1]!.end !== DURATION) console.log(`NOTE: last shot ends ${sorted[sorted.length - 1]!.end}, duration ${DURATION}`);

// Scene hygiene at the end: only the final shot's group should be mounted
console.log(`scene children at end: ${scene.children.length}`);
console.log("SIM OK");
scene.children.forEach((c) => console.log("child:", c.type, c.name || "(unnamed)"));

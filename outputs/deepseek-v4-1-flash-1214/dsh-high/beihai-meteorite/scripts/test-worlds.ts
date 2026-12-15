// Headless smoke test for world construction and deterministic shot updates.
// Uses a tiny canvas 2D shim; it does not render WebGL.
class Ctx2D {
  imageSmoothingEnabled = false;
  fillStyle: any = "#000";
  strokeStyle: any = "#000";
  lineWidth = 1;
  font = "";
  textAlign = "left";
  textBaseline = "middle";
  globalAlpha = 1;
  letterSpacing = "0px";
  fillRect() {}
  clearRect() {}
  strokeRect() {}
  fillText() {}
  beginPath() {}
  moveTo() {}
  lineTo() {}
  closePath() {}
  stroke() {}
  arc() {}
  save() {}
  restore() {}
  translate() {}
  scale() {}
  createRadialGradient() { return { addColorStop() {} }; }
  createLinearGradient() { return { addColorStop() {} }; }
  getImageData(x: number, y: number, w: number, h: number) { return { data: new Uint8ClampedArray(Math.max(1, w * h * 4)), width: w, height: h }; }
  putImageData() {}
  measureText(t: string) { return { width: t.length * 10 }; }
}
class FakeCanvas {
  width = 64; height = 64; style: any = {};
  _ctx = new Ctx2D();
  getContext(kind: string) { if (kind === "2d") return this._ctx; return null; }
  addEventListener() {} removeEventListener() {}
}
(globalThis as any).document = {
  createElement(tag: string) { if (tag === "canvas") return new FakeCanvas(); return { style: {}, appendChild() {}, addEventListener() {} }; },
  getElementById() { return null; },
  body: { appendChild() {} },
};
(globalThis as any).window = globalThis;
(globalThis as any).requestAnimationFrame = () => 0;
(globalThis as any).cancelAnimationFrame = () => {};
(globalThis as any).ResizeObserver = class { observe() {} disconnect() {} };

const THREE = await import("three");
const { buildShots, DURATION } = await import("../src/timeline");
const { voiceCues } = await import("../src/voice");
const { soundCues } = await import("../src/sounds");

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.05, 720);
const context: any = { scene, camera, renderer: {} };

console.log("building shots...");
const t0 = performance.now();
const shots = buildShots(context);
console.log(`built ${shots.length} shots in ${(performance.now() - t0).toFixed(0)} ms; scene children: ${scene.children.length}`);

// coverage & ordering
shots.sort((a, b) => a.start - b.start);
let cursor = 0;
for (const s of shots) {
  if (Math.abs(s.start - cursor) > 1e-6) console.log(`  ! timeline mismatch before ${s.id}: expected ${cursor}, got ${s.start}`);
  cursor = s.end;
}
if (Math.abs(cursor - DURATION) > 1e-6) console.log(`  ! timeline end mismatch: ${cursor} vs ${DURATION}`);

// voice cue checks
const voices = [...voiceCues].sort((a, b) => a.start - b.start);
for (let i = 0; i < voices.length; i++) {
  const v = voices[i]!;
  const keys = Object.keys(v).sort().join(",");
  if (keys !== "delivery,end,id,kind,speaker,start,text") console.log(`  ! ${v.id} has fields ${keys}`);
  if (i > 0 && v.start < voices[i - 1]!.end - 1e-6) console.log(`  ! voice overlap ${voices[i - 1]!.id} -> ${v.id}`);
  if (v.end > DURATION) console.log(`  ! voice beyond end ${v.id}`);
}
console.log(`voices: ${voices.length}, longest text ${Math.max(...voices.map((v) => v.text.length))} chars`);

// sound cue checks
for (const c of soundCues) {
  if (c.start < 0 || c.end > DURATION || c.end <= c.start) console.log(`  ! bad sound cue ${c.id} ${c.start}-${c.end}`);
  if (c.id.length === 0) console.log("  ! empty sound id");
}
const ids = new Set(soundCues.map((c) => c.id));
console.log(`sound cues: ${soundCues.length}, unique ids: ${ids.size}`);

// simulate every shot: enter, update at 0.2s steps (and finer near boundaries), leave
let updates = 0;
for (const shot of shots) {
  const frameBase = { context, shot, previousTime: shot.start, delta: 0, duration: DURATION, reason: "play" as const };
  try {
    shot.enter?.({ ...frameBase, time: shot.start, localTime: 0, progress: 0 });
    const steps = Math.ceil((shot.end - shot.start) / 0.2);
    for (let k = 0; k <= steps; k++) {
      const time = Math.min(shot.end - 1e-4, shot.start + (k / steps) * (shot.end - shot.start));
      shot.update?.({ ...frameBase, time, previousTime: Math.max(shot.start, time - 0.1), localTime: Math.max(0, time - shot.start), progress: (time - shot.start) / (shot.end - shot.start) });
      updates++;
    }
    // also test seeking to exact start and midpoints out of order
    for (const frac of [0.0, 0.5, 0.95, 0.2, 0.75]) {
      const time = shot.start + frac * (shot.end - shot.start);
      shot.update?.({ ...frameBase, time, previousTime: shot.start, localTime: time - shot.start, progress: frac });
      updates++;
    }
    shot.leave?.({ ...frameBase, time: shot.end, localTime: shot.end - shot.start, progress: 1 });
    console.log(`  ok ${shot.id.padEnd(20)} ${String(shot.start).padStart(6)} – ${String(shot.end).padEnd(6)} (${(shot.end - shot.start).toFixed(1)}s)`);
  } catch (e) {
    console.error(`  FAIL ${shot.id}`, e);
    process.exitCode = 1;
  }
}
console.log(`updates exercised: ${updates}`);

// sanity: camera never NaN after a full linear pass
for (const shot of shots) {
  shot.enter?.({ context, shot, previousTime: shot.start, delta: 0, duration: DURATION, reason: "play", time: shot.start, localTime: 0, progress: 0 });
  shot.update?.({ context, shot, previousTime: shot.start, delta: 0, duration: DURATION, reason: "play", time: shot.start + 0.5, localTime: 0.5, progress: 0.1 });
  const p = camera.position;
  if (!Number.isFinite(p.x + p.y + p.z)) console.log(`  ! camera NaN in ${shot.id}`);
  shot.leave?.({ context, shot, previousTime: shot.start, delta: 0, duration: DURATION, reason: "play", time: shot.end, localTime: shot.end - shot.start, progress: 1 });
}
console.log("done");

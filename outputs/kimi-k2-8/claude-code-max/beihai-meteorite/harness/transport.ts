import { installDom, MockAudioContext } from "./dom";
import { CinematicPlayer, WebAudioCueBus } from "@agentbench/cinematic-player";

installDom();
const { createFilm } = await import("../src/film");
const { DURATION, voiceCues, soundCues } = await import("../src/cues");
const { defineSounds } = await import("../src/sounds");

/**
 * Transport verification: drive the player's own requestAnimationFrame loop
 * with synthetic timestamps — the same code path a browser Play click takes.
 */
const overlays = {
  fade: { style: { opacity: "1" } },
  title: { style: { opacity: "0" } },
  endcard: { style: { opacity: "0" } },
  scope: { style: { opacity: "0" } },
};
const { context, shots } = createFilm(overlays as never);

let rafCallbacks = new Map<number, FrameRequestCallback>();
let rafHandle = 0;
const player = new CinematicPlayer({
  duration: DURATION,
  context,
  shots,
  cues: [...voiceCues, ...soundCues],
  requestFrame: (cb) => {
    rafCallbacks.set(++rafHandle, cb);
    return rafHandle;
  },
  cancelFrame: (h) => {
    rafCallbacks.delete(h);
  },
});

const bus = new WebAudioCueBus(player);
const mockAC = new MockAudioContext();
(bus as unknown as { audioContext: unknown }).audioContext = mockAC;
(bus as unknown as { master: unknown }).master = mockAC.createGain();
defineSounds(bus);

let now = 1000;
function pump(frames: number, stepMs = 16.7): void {
  for (let i = 0; i < frames; i++) {
    now += stepMs;
    const cbs = [...rafCallbacks.values()];
    rafCallbacks = new Map();
    for (const cb of cbs) cb(now);
  }
}

function assert(cond: boolean, msg: string): void {
  if (!cond) {
    console.error("FAIL: " + msg);
    process.exit(1);
  }
  console.log("ok: " + msg);
}

// Play from the top: the timeline must advance continuously.
player.play();
assert(player.isPlaying, "play() enters playing state");
pump(120);
assert(Math.abs(player.currentTime - 2.0) < 0.15, `time advances with frames (${player.currentTime.toFixed(2)}s after 120 frames)`);
const t1 = player.currentTime;
pump(60);
assert(player.currentTime > t1 + 0.9, "time keeps advancing");

// Pause freezes.
player.pause();
const frozen = player.currentTime;
pump(30);
assert(player.currentTime === frozen, "pause() freezes the timeline");

// Mid-film seek while paused, then resume.
player.seek(150);
assert(Math.abs(player.currentTime - 150) < 1e-9, "seek(150) lands exactly");
player.play();
pump(90);
assert(player.currentTime > 151.3 && player.currentTime < 152.2, `resumes from seek point (${player.currentTime.toFixed(2)})`);

// Sustained sounds restart after seeking into their interval.
player.seek(200);
const activeSustains = player.getActiveCues("sound").filter((c) => (c as { sustain?: boolean }).sustain);
assert(activeSustains.length >= 3, `sustain beds active mid-space (${activeSustains.length})`);
player.seek(150);
player.play();
pump(30);
player.pause();

// Seek near the end and play out: state becomes "ended".
player.seek(DURATION - 0.5);
player.play();
pump(60);
assert(player.state === "ended", `plays to the end (state=${player.state})`);

// Replay from the end seeks back to zero.
player.play();
assert(player.currentTime < 0.2, "replay restarts from zero");
pump(30);
player.pause();

// Volume + rate APIs are safe.
bus.setMasterGain(0.5);
bus.setGroupGain("sfx", 1.2);
player.setPlaybackRate(2);
player.seek(100);
player.play();
pump(30);
const advanced = player.currentTime - 100;
assert(advanced > 0.8 && advanced < 1.4, `playbackRate 2x advances ~2x (${advanced.toFixed(2)}s in 30 frames)`);
player.setPlaybackRate(1);
player.pause();

// Step API.
player.step(1 / 24);
assert(player.state === "paused", "step() stays paused");

console.log("TRANSPORT PASS");

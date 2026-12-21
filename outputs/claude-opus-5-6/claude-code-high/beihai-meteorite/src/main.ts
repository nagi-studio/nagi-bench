import * as THREE from "three";
import { CinematicPlayer, ThreeStage, WebAudioCueBus, mountCinematicControls, segmentProgress, smoothstep, validateVoiceCues } from "@agentbench/cinematic-player";
import { defineSounds } from "./audio/synth";
import { defaultLook, Pipeline, type Stage3D } from "./engine/pipeline";
import { DURATION } from "./film/beats";
import { buildFilm } from "./film/shots";
import { soundCues } from "./film/sounds";
import { voiceCues } from "./film/voice";

const stage: Stage3D = {
  scene: new THREE.Scene(),
  camera: new THREE.PerspectiveCamera(40, 2.39, 0.05, 6000),
  look: defaultLook(),
  time: 0,
  playing: false,
  glanceYaw: 0,
  glancePitch: 0,
};

const app = document.querySelector<HTMLElement>("#app")!;
const mount = document.querySelector<HTMLElement>("#stage")!;
const pipeline = new Pipeline(stage);
const film = buildFilm(stage);

const player = new CinematicPlayer<Stage3D>({
  duration: DURATION,
  context: stage,
  shots: film.shots,
  cues: [...validateVoiceCues(voiceCues, DURATION), ...soundCues],
});

const audio = new WebAudioCueBus(player);
defineSounds(audio);

new ThreeStage<Stage3D>({ player, renderer: pipeline as never, scene: stage.scene, camera: () => stage.camera, container: mount, maxPixelRatio: 2 });
const controls = mountCinematicControls({ player, audio, container: app });

// --- presentation ------------------------------------------------------------
const poster = document.querySelector<HTMLButtonElement>("#poster")!;
const credit = document.querySelector<HTMLElement>("#credit")!;
const playButton = controls.root.querySelector<HTMLButtonElement>('[data-action="play"]')!;
poster.addEventListener("click", () => playButton.click());

function layout(): void {
  const pic = pipeline.picture();
  const bar = Math.max(0, (app.clientHeight - pic.h) / 2);
  app.style.setProperty("--matte", `${bar}px`);
  // One line of type fits inside the lower matte at common sizes; otherwise sit just above it.
  const size = Math.min(30, Math.max(18, app.clientWidth * 0.021));
  const line = size * 1.45 + size * 0.9;
  app.style.setProperty("--subtitle", `${bar >= line ? (bar - line) / 2 : bar + 10}px`);
}
new ResizeObserver(() => {
  layout();
  if (!player.isPlaying) player.refresh(); // resizing clears the canvas
}).observe(app);
layout();

let idle = 0;
const wake = (): void => {
  app.classList.add("awake");
  window.clearTimeout(idle);
  idle = window.setTimeout(() => {
    if (player.isPlaying) app.classList.remove("awake");
  }, 2200);
};
for (const type of ["pointermove", "pointerdown", "keydown", "focusin"] as const) window.addEventListener(type, wake);
player.addTypedEventListener("statechange", ({ detail }) => {
  stage.playing = detail.state === "playing";
  app.classList.toggle("started", player.currentTime > 0.05 || stage.playing);
  wake();
});
// The player never advances more than 0.25 s per frame. On a machine slower
// than that, raise the rate so film time still equals wall time and the sound
// stays under the picture it belongs to.
let lastFrame = 0;
let pace = 0;
player.addTypedEventListener("frame", ({ detail }) => {
  const now = performance.now();
  if (detail.reason === "play" && player.isPlaying) {
    const dt = Math.min(1.5, (now - lastFrame) / 1000);
    pace += (dt - pace) * 0.3;
    player.setPlaybackRate(pace > 0.25 ? Math.min(5, pace / 0.25) : 1);
  } else {
    pace = 0;
    player.setPlaybackRate(1);
  }
  lastFrame = now;
  const t = detail.time;
  app.classList.toggle("started", t > 0.05 || player.isPlaying);
  credit.style.opacity = String(smoothstep(segmentProgress(t, 351.6, 352.6)) * (1 - smoothstep(segmentProgress(t, 354.6, 355.6))));
});

window.addEventListener("keydown", (event) => {
  if (event.target instanceof HTMLInputElement && event.key.startsWith("Arrow")) return;
  if (event.key === " ") {
    event.preventDefault();
    if (!(event.target instanceof HTMLButtonElement) || event.target === poster) playButton.click();
    else (event.target as HTMLButtonElement).blur(), playButton.click();
  } else if (event.key === "ArrowRight") player.seek(Math.min(DURATION, player.currentTime + 5));
  else if (event.key === "ArrowLeft") player.seek(Math.max(0, player.currentTime - 5));
  else if (event.key === "f") void app.requestFullscreen?.();
});

// Drag to glance around inside the shot; the authored framing returns on release.
let drag: { x: number; y: number } | undefined;
let easing = 0;
const settle = (): void => {
  stage.glanceYaw *= 0.86;
  stage.glancePitch *= 0.86;
  if (Math.abs(stage.glanceYaw) + Math.abs(stage.glancePitch) < 0.0005) stage.glanceYaw = stage.glancePitch = 0;
  else easing = requestAnimationFrame(settle);
  if (!player.isPlaying) player.refresh();
};
mount.addEventListener("pointerdown", (e) => {
  drag = { x: e.clientX, y: e.clientY };
  cancelAnimationFrame(easing);
  mount.setPointerCapture(e.pointerId);
});
mount.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const soft = (v: number, max: number) => max * Math.tanh(v / max);
  stage.glanceYaw = soft((e.clientX - drag.x) * 0.0006, 0.16);
  stage.glancePitch = soft((e.clientY - drag.y) * 0.0006, 0.09);
  if (!player.isPlaying) player.refresh();
});
const release = (): void => {
  if (!drag) return;
  drag = undefined;
  settle();
};
mount.addEventListener("pointerup", release);
mount.addEventListener("pointercancel", release);

// Behind the poster, develop one frame of every set off-screen. Cuts then land
// on time; pressing play early simply skips whatever is left.
// One set at a time: the next waits for the GPU, so play never queues behind them.
const queue = [...film.warm];
let settled = (): boolean => true;
const develop = (): void => {
  if (!player.isPlaying && !settled()) {
    setTimeout(develop, 30);
    return;
  }
  const next = queue.shift();
  if (!next || player.isPlaying) {
    document.documentElement.dataset.warm = "true";
    if (!player.isPlaying) player.refresh();
    return;
  }
  next();
  settled = pipeline.prewarm();
  stage.look = defaultLook();
  setTimeout(develop, 30);
};
setTimeout(develop, 120);

document.documentElement.dataset.ready = "true";
Object.assign(window, { film: { player, stage, pipeline, voiceCues, soundCues } });

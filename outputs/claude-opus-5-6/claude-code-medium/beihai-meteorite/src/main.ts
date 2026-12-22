import * as THREE from "three";
import { CinematicPlayer, ThreeStage, WebAudioCueBus, mountCinematicControls, validateVoiceCues } from "@agentbench/cinematic-player";
import { Overlay } from "./fx";
import { House } from "./sets/house";
import { Basement, Cabin, Workshop } from "./sets/rooms";
import { Orbit, Station } from "./sets/space";
import { DURATION, elevation, makeTitle, portrait, shots, type Film } from "./shots";
import { voiceCues } from "./voice";
import { soundCues } from "./audio/cues";
import { registerSounds } from "./audio/synth";

const theatre = document.querySelector<HTMLElement>("#theatre")!;
const container = document.querySelector<HTMLElement>("#stage")!;
const start = document.querySelector<HTMLButtonElement>("#start")!;

/** Software rasterisers cannot afford multisampling; everyone else gets it. */
const software = (() => {
  const gl = document.createElement("canvas").getContext("webgl2");
  const info = gl?.getExtension("WEBGL_debug_renderer_info");
  const name = gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
})();

const renderer = new THREE.WebGLRenderer({ antialias: !software, powerPreference: "high-performance" });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.autoClear = false;
// Link errors are caught in development; in the film they would only force synchronous compiles.
renderer.debug.checkShaderErrors = import.meta.env.DEV;

const camera = new THREE.PerspectiveCamera(38, 2.35, 0.03, 4000);

// The group portrait is a real render of the real scene, taken once before the film starts.
const portraitTarget = new THREE.WebGLRenderTarget(1024, 576, { type: THREE.HalfFloatType, samples: 4 });
const station = new Station();
{
  station.reset(elevation(284));
  portrait(station);
  const c = new THREE.PerspectiveCamera(28.5, 1024 / 576, 0.1, 4000);
  c.position.set(1.1, 0.7, 13.2);
  c.lookAt(0.05, 0.7, 0);
  c.updateMatrixWorld(true);
  station.vapour.end();
  station.crystals.end();
  station.finish(c, new THREE.Vector3(0, 0.4, 0));
  renderer.setRenderTarget(portraitTarget);
  renderer.clear();
  renderer.render(station.scene, c);
  renderer.setRenderTarget(null);
}

const house = new House(portraitTarget.texture);
const film: Film = {
  scene: house.scene, camera, house, station,
  overlay: new Overlay(portraitTarget.texture),
  workshop: new Workshop(), basement: new Basement(), cabin: new Cabin(), orbit: new Orbit(),
  title: makeTitle(house),
};

const player = new CinematicPlayer<Film>({
  duration: DURATION,
  context: film,
  shots,
  cues: [...validateVoiceCues(voiceCues, DURATION), ...soundCues],
});

const lens = {
  domElement: renderer.domElement,
  setSize: (w: number, h: number, css?: boolean) => renderer.setSize(w, h, css),
  setPixelRatio: (r: number) => renderer.setPixelRatio(r),
  dispose: () => renderer.dispose(),
  // Each set is its own scene, so cuts never change a scene's light count or recompile shaders.
  render: () => {
    renderer.clear();
    renderer.render(film.scene, camera);
    renderer.clearDepth();
    renderer.render(film.overlay.scene, film.overlay.camera);
  },
};
const stageOptions = { player, renderer: lens, scene: film.scene, camera: () => camera, container, maxPixelRatio: software ? 1 : 2 };
const stage = new ThreeStage(stageOptions);

// Resizing clears the canvas, so a paused film must be redrawn.
new ResizeObserver(() => { if (!player.isPlaying) player.refresh(); }).observe(container);

const audio = new WebAudioCueBus(player);
registerSounds(audio);
const controls = mountCinematicControls({ player, audio, container: theatre });

// Warm every set's shaders and buffers behind the poster, one set per task. Pressing
// play or seeking takes over immediately; whatever is left compiles at its own cut.
const pending = [12, 97, 90, 114, 176, 232, 285];
const warm = () => {
  const t = pending.shift();
  if (t === undefined || player.isPlaying || player.currentTime !== 0) return;
  player.seek(t);
  player.seek(0);
  // Wait for the GPU before queueing the next set, so an early click never faces a backlog.
  const gl = renderer.getContext() as WebGL2RenderingContext;
  const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)!;
  gl.flush();
  const poll = () => {
    if (gl.getSyncParameter(fence, gl.SYNC_STATUS) === gl.SIGNALED || gl.isContextLost()) {
      gl.deleteSync(fence);
      window.setTimeout(warm, 30);
    } else window.setTimeout(poll, 30);
  };
  poll();
};
window.setTimeout(warm, 60);

/* ---------- house rules --------------------------------------------------------- */

const toggle = () => controls.root.querySelector<HTMLButtonElement>('[data-action="play"]')!.click();
start.addEventListener("click", toggle);
container.addEventListener("click", toggle);
player.addTypedEventListener("statechange", ({ detail }) => {
  if (detail.state === "playing") theatre.classList.add("rolling");
  if (detail.state === "ended") theatre.classList.remove("rolling");
});
window.addEventListener("keydown", (e) => {
  if (e.target instanceof HTMLInputElement && e.code !== "Space") return;
  if (e.code === "Space") {
    e.preventDefault();
    if (!e.repeat) toggle();
  } else if (e.code === "ArrowRight" || e.code === "ArrowLeft") {
    player.seek(Math.max(0, Math.min(DURATION, player.currentTime + (e.code === "ArrowRight" ? 5 : -5))));
  } else if (e.code === "KeyF") {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void theatre.requestFullscreen?.();
  }
});
// A focused button would otherwise also fire on Space keyup.
window.addEventListener("keyup", (e) => { if (e.code === "Space") e.preventDefault(); });

let idleTimer = 0;
const wake = () => {
  theatre.classList.remove("idle");
  window.clearTimeout(idleTimer);
  idleTimer = window.setTimeout(() => { if (player.isPlaying) theatre.classList.add("idle"); }, 2600);
};
window.addEventListener("pointermove", wake);
player.addTypedEventListener("statechange", wake);

// Hold the frame rate on weak GPUs by trading resolution, never timing. Anything
// standing still (poster, pause, seek while paused) is always drawn at full quality.
const FULL = software ? 1 : 2;
let running = software ? 0.6 : 2;
const setRatio = (r: number) => {
  if (stageOptions.maxPixelRatio === r) return;
  stageOptions.maxPixelRatio = r;
  stage.resize();
};
player.addTypedEventListener("statechange", ({ detail }) => {
  setRatio(detail.state === "playing" ? running : FULL);
  if (detail.state !== "playing") player.refresh();
});
let frames = 0, since = 0;
player.addTypedEventListener("frame", ({ detail }) => {
  if (detail.reason !== "play") { frames = 0; return; }
  const now = performance.now();
  if (frames++ === 0) { since = now; return; }
  if (frames < (now - since > 900 ? 4 : 40)) return;
  const ms = (now - since) / (frames - 1);
  frames = 0;
  const current = Math.min(running, window.devicePixelRatio || 1);
  if (ms > 30 && current > 0.4) {
    running = Math.max(0.4, current * 0.75);
    setRatio(running);
  }
});

Object.assign(window, { film: player, filmAudio: audio });

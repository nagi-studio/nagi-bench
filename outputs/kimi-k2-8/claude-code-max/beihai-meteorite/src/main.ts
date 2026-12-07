import * as THREE from "three";
import {
  CinematicPlayer,
  ThreeStage,
  WebAudioCueBus,
  mountCinematicControls,
  validateVoiceCues,
} from "@agentbench/cinematic-player";
import { DURATION, soundCues, voiceCues } from "./cues";
import { createFilm, type OverlayEls } from "./film";
import { defineSounds, prewarmSounds } from "./sounds";

const app = document.querySelector<HTMLDivElement>("#app")!;

const overlays: OverlayEls = {
  fade: document.querySelector<HTMLDivElement>("#overlay-fade")!,
  title: document.querySelector<HTMLDivElement>("#overlay-title")!,
  endcard: document.querySelector<HTMLDivElement>("#overlay-endcard")!,
  scope: document.querySelector<HTMLDivElement>("#overlay-scope")!,
};

validateVoiceCues(voiceCues, DURATION);

const { context, shots } = createFilm(overlays);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setClearColor(0x000000, 1);

const player = new CinematicPlayer({
  duration: DURATION,
  context,
  shots,
  cues: [...voiceCues, ...soundCues],
});

const stage = new ThreeStage({
  player,
  renderer: renderer as unknown as import("@agentbench/cinematic-player").ThreeRendererLike,
  scene: context.scene,
  camera: () => context.camera,
  container: app,
  maxPixelRatio: 2,
});

const audio = new WebAudioCueBus(player);
defineSounds(audio);

const controls = mountCinematicControls({ player, audio, container: app });

// Pre-render every PCM recipe in idle time so no sound cue ever hitches the
// frame it starts on (pure math, no AudioContext needed).
setTimeout(() => prewarmSounds(), 1200);

// Keyboard transport: space = play/pause, arrows = seek.
window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    void audio.unlock().then(() => (player.isPlaying ? player.pause() : player.play()));
  } else if (e.code === "ArrowRight") {
    player.seek(Math.min(DURATION, player.currentTime + 5));
  } else if (e.code === "ArrowLeft") {
    player.seek(Math.max(0, player.currentTime - 5));
  }
});

// Expose for debugging/verification harnesses.
(window as unknown as { __film?: unknown }).__film = { player, stage, audio, controls, context };

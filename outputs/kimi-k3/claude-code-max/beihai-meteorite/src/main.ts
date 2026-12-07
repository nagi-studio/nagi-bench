import * as THREE from "three";
import {
  CinematicPlayer, ThreeStage, WebAudioCueBus, mountCinematicControls,
  validateVoiceCues, segmentProgress, smoothstep,
  type ThreeRendererLike,
} from "@agentbench/cinematic-player";
import { DURATION, voiceCues, soundCues } from "./cues";
import { defineSounds } from "./audio";
import { buildContext } from "./context";
import { shots, type Ctx } from "./shots";

const container = document.querySelector<HTMLDivElement>("#stage")!;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 6000);

const ctx: Ctx = buildContext(scene, camera, {
  fade: document.querySelector("#fade")!,
  title: document.querySelector("#title-card")!,
  end: document.querySelector("#end-card")!,
  scope: document.querySelector("#scope")!,
});

validateVoiceCues(voiceCues, DURATION);

const player = new CinematicPlayer<Ctx>({
  duration: DURATION,
  context: ctx,
  shots,
  cues: [...voiceCues, ...soundCues],
});

const stage = new ThreeStage({
  player, renderer: renderer as unknown as ThreeRendererLike, scene,
  camera: () => camera,
  container,
  maxPixelRatio: 2,
});

const audio = new WebAudioCueBus(player);
defineSounds(audio);

const controls = mountCinematicControls({ player, audio, container });

/* Title card, fade and end card: pure functions of absolute time so seeking
 * always reproduces the exact same frame. */
player.addTypedEventListener("frame", (event) => {
  const t = event.detail.time;
  ctx.overlay.fade.style.opacity = String(
    Math.max(
      1 - smoothstep(segmentProgress(t, 0, 1.6)),
      smoothstep(segmentProgress(t, 342, 346.5)),
    ),
  );
  ctx.overlay.title.style.opacity = String(
    smoothstep(segmentProgress(t, 1.5, 2.2)) * (1 - smoothstep(segmentProgress(t, 4.2, 5.0))),
  );
  ctx.overlay.end.style.opacity = String(smoothstep(segmentProgress(t, 344, 345.5)));
});
player.refresh();

// Exposed for manual inspection.
(window as unknown as { film: unknown }).film = { player, stage, audio, controls };

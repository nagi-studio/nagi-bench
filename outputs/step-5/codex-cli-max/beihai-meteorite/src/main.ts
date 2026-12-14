import "./styles.css";
import * as THREE from "three";
import {
  CinematicPlayer,
  ThreeStage,
  WebAudioCueBus,
  mountCinematicControls,
  validateVoiceCues,
} from "@agentbench/cinematic-player";
import { buildShots, createFilmContext } from "./film";
import { installSoundFactories, soundCues } from "./sound";
import { FILM_DURATION, voiceCues } from "./voiceCues";

const context = createFilmContext(document);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: false,
  powerPreference: "high-performance",
});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setClearColor(0x030507, 1);

const validatedVoiceCues = validateVoiceCues(voiceCues, FILM_DURATION);
const player = new CinematicPlayer({
  duration: FILM_DURATION,
  context,
  shots: buildShots(context),
  cues: [...validatedVoiceCues, ...soundCues],
  loop: false,
});

const stage = new ThreeStage({
  player,
  renderer,
  scene: context.scene,
  camera: () => context.camera,
  container: document.querySelector("#stage")!,
  maxPixelRatio: 1.75,
});

const audio = installSoundFactories(new WebAudioCueBus(player));
audio.setGroupGain("score", 0.9);
audio.setGroupGain("ambience", 0.9);
audio.setGroupGain("sfx", 1);
audio.setGroupGain("suit", 0.95);
audio.setGroupGain("radio", 0.9);

const controls = mountCinematicControls({
  player,
  audio,
  container: document.body,
  showFullscreen: true,
});

window.addEventListener("keydown", (event) => {
  const target = event.target as HTMLElement | null;
  if (target?.tagName === "INPUT" || target?.tagName === "BUTTON") return;
  if (event.code === "Space") {
    event.preventDefault();
    if (player.isPlaying) player.pause();
    else void audio.unlock().then(() => player.play());
  }
  if (event.code === "ArrowRight") player.seek(player.currentTime + 5);
  if (event.code === "ArrowLeft") player.seek(player.currentTime - 5);
});

declare global {
  interface Window {
    __film: {
      player: CinematicPlayer<typeof context>;
      audio: WebAudioCueBus<typeof context>;
      stage: ThreeStage<typeof context>;
      controls: ReturnType<typeof mountCinematicControls<typeof context>>;
      renderer: THREE.WebGLRenderer;
    };
  }
}

window.__film = { player, audio, stage, controls, renderer };

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    controls.destroy();
    audio.destroy();
    stage.destroy(true);
    player.destroy();
  });
}

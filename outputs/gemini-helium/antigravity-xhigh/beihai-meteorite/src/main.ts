import * as THREE from "three";
import {
  CinematicPlayer,
  ThreeStage,
  WebAudioCueBus,
  mountCinematicControls,
  validateVoiceCues,
} from "@agentbench/cinematic-player";
import "./style.css";
import { FILM_DURATION } from "./config";
import { voiceCues } from "./data/voiceCues";
import { soundCues } from "./data/soundCues";
import { registerSoundFactories } from "./audio/soundEngine";
import { createCourtyardWorld } from "./scenes/courtyard";
import { createWorkshopWorld } from "./scenes/workshop";
import { createBasementWorld } from "./scenes/basement";
import { createBaseCabinWorld } from "./scenes/baseCabin";
import { createOrbitWorld } from "./scenes/orbit";
import { getOverlayElements, updateOverlays } from "./film/overlays";
import { createFilmShots, type FilmContext } from "./film/shots";

// Validate speech manifest upfront (fail fast on missing fields, bad ranges, or overflow)
const validatedVoices = validateVoiceCues(voiceCues, FILM_DURATION);

const appEl = document.querySelector<HTMLElement>("#app")!;
const stageEl = document.querySelector<HTMLElement>("#stage")!;

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: "high-performance",
});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020308);

const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.08, 600);

// Instantiate all five procedural voxel environments
const courtyard = createCourtyardWorld();
const workshop = createWorkshopWorld();
const basement = createBasementWorld();
const baseCabin = createBaseCabinWorld();
const orbit = createOrbitWorld();

scene.add(courtyard.group, workshop.group, basement.group, baseCabin.group, orbit.group);

const overlays = getOverlayElements();

const context: FilmContext = {
  scene,
  camera,
  renderer,
  courtyard,
  workshop,
  basement,
  baseCabin,
  orbit,
  overlays,
};

const shots = createFilmShots();

const player = new CinematicPlayer<FilmContext>({
  duration: FILM_DURATION,
  context,
  shots,
  cues: [...validatedVoices, ...soundCues],
});

const audio = new WebAudioCueBus<FilmContext>(player);
registerSoundFactories(audio);

const stage = new ThreeStage<FilmContext>({
  player,
  renderer: {
    domElement: renderer.domElement,
    setSize: (w, h, updateStyle) => renderer.setSize(w, h, updateStyle),
    setPixelRatio: (r) => renderer.setPixelRatio(r),
    render: (s, c) => renderer.render(s as THREE.Scene, c as THREE.Camera),
    dispose: () => renderer.dispose(),
  },
  scene,
  camera: () => context.camera,
  container: stageEl,
  maxPixelRatio: 2,
});

const controls = mountCinematicControls<FilmContext>({
  player,
  audio,
  container: appEl,
  showFullscreen: true,
});

// Keep deterministic overlays tightly synced on every player frame
const detachOverlays = player.addTypedEventListener("frame", ({ detail }) => {
  updateOverlays(overlays, detail.time);
});

// Keyboard ergonomics: Space toggles play/pause, Left/Right steps 5 s
const onKeyDown = async (ev: KeyboardEvent): Promise<void> => {
  if (ev.target instanceof HTMLInputElement || ev.target instanceof HTMLButtonElement) return;
  if (ev.code === "Space") {
    ev.preventDefault();
    await audio.unlock();
    if (player.isPlaying) player.pause();
    else player.play();
  } else if (ev.code === "ArrowRight") {
    player.seek(Math.min(player.duration, player.currentTime + 5));
  } else if (ev.code === "ArrowLeft") {
    player.seek(Math.max(0, player.currentTime - 5));
  }
};
window.addEventListener("keydown", onKeyDown);

// Initial deterministic frame draw (beautiful t = 0 poster frame!)
player.refresh();

window.addEventListener("beforeunload", () => {
  detachOverlays();
  window.removeEventListener("keydown", onKeyDown);
  controls.destroy();
  stage.destroy(true);
  audio.destroy();
  player.destroy();
  courtyard.dispose();
  workshop.dispose();
  basement.dispose();
  baseCabin.dispose();
  orbit.dispose();
});

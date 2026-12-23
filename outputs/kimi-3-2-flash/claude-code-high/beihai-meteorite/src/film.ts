import * as THREE from "three";
import {
  CinematicPlayer,
  ThreeStage,
  WebAudioCueBus,
  mountCinematicControls,
  validateVoiceCues,
  type CinematicControlsHandle,
  type SoundCue,
  type VoiceCue,
} from "@agentbench/cinematic-player";
import { DURATION } from "./timeline";
import { voiceCues } from "./voice";
import { registerSoundEffects, soundCues } from "./audio/sound";
import { World } from "./world";
import { buildEarthShots } from "./shots/earth";
import { buildSpaceShots } from "./shots/space";
import type { FilmContext } from "./shots/common";
import { FilmOverlays, type OverlayState } from "./ui";

export interface FilmOptions {
  container: HTMLElement;
  /** Inject renderer in tests; defaults to WebGLRenderer in browser. */
  renderer?: THREE.WebGLRenderer | any;
  controlsContainer?: HTMLElement;
}

export interface FilmHandle {
  player: CinematicPlayer<FilmContext>;
  audio: WebAudioCueBus<FilmContext>;
  stage: ThreeStage<FilmContext>;
  controls: CinematicControlsHandle;
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  world: World;
  overlays: FilmOverlays;
  view: OverlayState;
  voiceCues: VoiceCue[];
  soundCues: SoundCue[];
  destroy: () => void;
}

export function createFilm(options: FilmOptions): FilmHandle {
  validateVoiceCues(voiceCues, DURATION);

  const container = options.container;
  const renderer = options.renderer ?? new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
    logarithmicDepthBuffer: true,
  });
  if (!options.renderer) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x010307);
  const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.04, 65000);
  const world = new World(scene, camera);

  const view: OverlayState = {
    exposure: 1.12,
    titleAlpha: 0,
    caption: "",
    captionAlpha: 0,
    scopeAlpha: 0,
    scopeZoomLabel: "",
    scopeRangeLabel: "",
    microAlpha: 0,
    fadeBlack: 0,
    endAlpha: 0,
  };
  const context: FilmContext = { world, view };
  const overlays = new FilmOverlays(container);

  const shots = [...buildEarthShots(), ...buildSpaceShots()];
  // Ensure complete contiguous coverage 0..DURATION
  if (shots[0].start !== 0 || Math.abs(shots[shots.length - 1].end - DURATION) > 1e-6) {
    throw new Error("Shot table must cover 0..DURATION exactly");
  }
  for (let i = 1; i < shots.length; i++) {
    if (Math.abs(shots[i].start - shots[i - 1].end) > 1e-4) {
      throw new Error(`Gap or overlap between shots ${shots[i - 1].id} and ${shots[i].id}`);
    }
  }

  const player = new CinematicPlayer<FilmContext>({
    duration: DURATION,
    context,
    shots,
    cues: [...voiceCues, ...soundCues],
    loop: false,
  });

  const audio = new WebAudioCueBus<FilmContext>(player);
  registerSoundEffects(audio);

  // Apply overlays & exposure right before stage renders each frame
  player.addTypedEventListener("frame", ({ detail }) => {
    renderer.toneMappingExposure = context.view.exposure;
    overlays.update(context.view);
  });

  const stage = new ThreeStage<FilmContext>({
    player,
    renderer,
    scene,
    camera,
    container,
    maxPixelRatio: 2,
  });

  const controls = mountCinematicControls({
    player,
    audio,
    container: options.controlsContainer ?? container,
    showFullscreen: true,
  });

  player.refresh();

  return {
    player,
    audio,
    stage,
    controls,
    renderer,
    scene,
    camera,
    world,
    overlays,
    view,
    voiceCues,
    soundCues,
    destroy() {
      controls.destroy();
      stage.destroy(false);
      audio.destroy();
      player.destroy();
      overlays.root.remove();
      renderer.dispose?.();
    },
  };
}

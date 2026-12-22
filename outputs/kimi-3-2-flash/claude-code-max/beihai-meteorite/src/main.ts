import * as THREE from "three";
import {
  CinematicPlayer,
  WebAudioCueBus,
  mountCinematicControls,
  validateVoiceCues,
  type SoundCue,
  type TimelineCue,
} from "@agentbench/cinematic-player";
import { FILM_DURATION } from "./cues/timeline";
import { voiceCues } from "./cues/voice";
import { soundCues } from "./cues/sound";
import { registerSounds } from "./audio/engine";
import { createPost, type PostPipeline } from "./fx/post";
import { buildContext, type FilmContext } from "./world/context";
import { buildAllShots } from "./shots";

export interface FilmApp {
  player: CinematicPlayer<FilmContext>;
  audio: WebAudioCueBus<FilmContext>;
  post: PostPipeline;
  renderer: THREE.WebGLRenderer;
  ctx: FilmContext;
}

declare global {
  interface Window {
    __film?: FilmApp;
  }
}

export function boot(container: HTMLElement): FilmApp {
  validateVoiceCues(voiceCues, FILM_DURATION);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: true,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020305);
  const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.05, 16000);
  scene.add(camera);

  const post = createPost(renderer, scene, camera);
  const ctx = buildContext(scene, camera, post);
  const shots = buildAllShots();

  const allCues: TimelineCue[] = [...voiceCues, ...soundCues as SoundCue[]];
  const player = new CinematicPlayer<FilmContext>({
    duration: FILM_DURATION,
    context: ctx,
    shots,
    cues: allCues,
    loop: false,
  });

  const audio = new WebAudioCueBus<FilmContext>(player);
  registerSounds(audio);

  if (!container.contains(renderer.domElement)) container.appendChild(renderer.domElement);

  const resize = (): void => {
    const w = Math.max(1, container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, container.clientHeight || window.innerHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    post.setSize(w * dpr, h * dpr);
  };
  resize();

  // Render on every timeline frame (including seeks, pauses, refreshes and playback)
  player.addTypedEventListener("frame", (event) => {
    post.render(event.detail.time);
  });

  window.addEventListener("resize", resize);
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      resize();
      player.refresh();
    });
    ro.observe(container);
  }

  mountCinematicControls({ player, audio, container: document.body });

  // Unlock audio strictly on user play gestures (button handler in mountCinematicControls also unlocks)
  const unlockOnGesture = (): void => {
    void audio.unlock();
  };
  window.addEventListener("pointerdown", unlockOnGesture, { passive: true });
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      void audio.unlock().then(() => {
        if (player.isPlaying) player.pause();
        else player.play();
      });
    } else if (e.code === "ArrowRight") {
      player.seek(Math.min(player.duration, player.currentTime + 5));
    } else if (e.code === "ArrowLeft") {
      player.seek(Math.max(0, player.currentTime - 5));
    }
  });

  player.refresh();

  const app: FilmApp = { player, audio, post, renderer, ctx };
  window.__film = app;
  return app;
}

if (typeof document !== "undefined") {
  const el = document.getElementById("stage");
  if (el) boot(el);
}

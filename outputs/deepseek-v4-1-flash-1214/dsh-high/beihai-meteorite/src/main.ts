import "./style.css";
import * as THREE from "three";
import {
  CinematicPlayer,
  ThreeStage,
  WebAudioCueBus,
  mountCinematicControls,
  validateVoiceCues,
  type SoundCue,
} from "@agentbench/cinematic-player";
import type { FilmContext } from "./context";
import { DURATION, buildShots } from "./timeline";
import { voiceCues } from "./voice";
import { registerSoundFactories, soundCues } from "./sounds";
import { updateOverlays } from "./overlays";

const stageEl = document.getElementById("stage") as HTMLElement | null;
const appEl = document.getElementById("app") as HTMLElement | null;
if (!stageEl || !appEl) throw new Error("Missing #stage or #app container");

/* ---------------- renderer / scene / camera ---------------- */
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x02040b);

const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.05, 720);
camera.position.set(0, 0.15, 10.8);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: false,
  powerPreference: "high-performance",
  stencil: false,
});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setClearColor(0x02040b, 1);

const context: FilmContext = { scene, camera, renderer };

/* ---------------- validate authored data early ---------------- */
if (DURATION > 360) throw new Error("Film exceeds the six-minute limit");
validateVoiceCues(voiceCues, DURATION);

const shots = buildShots(context);

// Guard editorial structure: no holes, no overlaps, first shot at 0, last at DURATION.
{
  const sorted = [...shots].sort((a, b) => a.start - b.start);
  let cursor = 0;
  for (const shot of sorted) {
    if (shot.start < cursor - 1e-6) console.warn(`Shot overlap: ${shot.id} starts at ${shot.start}, previous ends at ${cursor}`);
    if (shot.start > cursor + 1e-6) console.warn(`Timeline gap before shot ${shot.id}: ${cursor} → ${shot.start}`);
    cursor = Math.max(cursor, shot.end);
  }
  if (cursor < DURATION - 1e-6) console.warn(`Timeline ends before DURATION: ${cursor}`);
}

const allCues = [...voiceCues, ...(soundCues as SoundCue[])];
const player = new CinematicPlayer<FilmContext>({
  duration: DURATION,
  context,
  shots,
  cues: allCues,
  loop: false,
});

/* ---------------- stage, audio, transport ---------------- */
const stage = new ThreeStage({
  player,
  renderer: renderer as unknown as never,
  scene,
  camera: () => camera,
  container: stageEl,
  maxPixelRatio: 2,
});

const audio = new WebAudioCueBus<FilmContext>(player);
registerSoundFactories(audio as unknown as WebAudioCueBus<unknown>);
audio.setMasterGain(0.84);

const controls = mountCinematicControls({ player, audio, container: appEl });

/* ---------------- DOM overlays driven by absolute time ---------------- */
player.addTypedEventListener("frame", ({ detail }) => {
  updateOverlays(detail.time);
});
updateOverlays(player.currentTime);

/* ---------------- optional keyboard transport ---------------- */
window.addEventListener("keydown", (event) => {
  const target = event.target as HTMLElement | null;
  if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "BUTTON" || target.isContentEditable)) return;
  if (event.code === "Space") {
    event.preventDefault();
    if (player.isPlaying) {
      player.pause();
    } else {
      void audio.unlock().then(() => player.play());
    }
  } else if (event.code === "ArrowRight") {
    player.seek(Math.min(DURATION, player.currentTime + 5));
  } else if (event.code === "ArrowLeft") {
    player.seek(Math.max(0, player.currentTime - 5));
  } else if (event.code === "Home") {
    player.seek(0);
  } else if (event.code === "End") {
    player.seek(DURATION);
  }
});

/* ---------------- expose for inspection / automation ---------------- */
declare global {
  interface Window {
    __film?: {
      player: CinematicPlayer<FilmContext>;
      audio: WebAudioCueBus<FilmContext>;
      stage: ThreeStage<FilmContext>;
      context: FilmContext;
      shots: typeof shots;
      voiceCues: typeof voiceCues;
      soundCues: SoundCue[];
    };
  }
}
window.__film = { player, audio, stage, context, shots, voiceCues, soundCues: soundCues as SoundCue[] };

// Keep references alive for dev tooling.
void controls;

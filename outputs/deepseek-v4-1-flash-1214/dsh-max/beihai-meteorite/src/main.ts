import "./style.css";
import * as THREE from "three";
import {
  CinematicPlayer,
  ThreeStage,
  WebAudioCueBus,
  mountCinematicControls,
  validateVoiceCues,
} from "@agentbench/cinematic-player";
import { FilmOverlay } from "./overlay";
import { HutongSet } from "./sets/hutong";
import { CollectorSet } from "./sets/collector";
import { BriefingSet } from "./sets/briefing";
import { HallSet } from "./sets/hall";
import { WorkshopSet } from "./sets/workshop";
import { BasementSet } from "./sets/basement";
import { OrbitSet } from "./sets/orbit";
import { buildShots } from "./shots";
import { voiceCues } from "./timeline/voiceCues";
import { soundCues } from "./timeline/soundCues";
import { registerSoundFactories } from "./audio";
import { TOTAL_DURATION } from "./timeline";
import type { FilmContext } from "./film";

function boot(): void {
  const container = document.getElementById("stage") as HTMLElement;
  const overlay = new FilmOverlay();

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x02040a, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.setAttribute("aria-label", "陨石子弹 电影画面");
  renderer.domElement.setAttribute("tabindex", "0");

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02040a);
  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.05, 1600);
  camera.position.set(0, 5, 38);
  camera.lookAt(0, 2, -14);

  // Build every set once. Shots reveal and drive them deterministically.
  const hutong = new HutongSet();
  const collector = new CollectorSet();
  const briefing = new BriefingSet();
  const hall = new HallSet();
  const workshop = new WorkshopSet();
  const basement = new BasementSet();
  const orbit = new OrbitSet();
  for (const s of [hutong, collector, briefing, hall, workshop, basement, orbit]) {
    scene.add(s.group);
  }

  const ctx: FilmContext = {
    scene,
    camera,
    renderer,
    overlay,
    hutong,
    collector,
    briefing,
    hall,
    workshop,
    basement,
    orbit,
    activeSet: "",
  };

  // Voice manifest is the single source of truth for subtitles; fail fast if malformed.
  validateVoiceCues(voiceCues, TOTAL_DURATION);

  // Hybrid frame scheduler: requestAnimationFrame for 60 fps in normal browsers,
  // with a 45 ms timer fallback so playback never stalls in software-rendered or
  // background-throttled environments.
  const frameHandles = new Map<number, { cancel: () => void }>();
  let frameSeq = 0;
  const requestFrameHybrid = (callback: FrameRequestCallback): number => {
    const id = ++frameSeq;
    let done = false;
    let timer = 0;
    let raf = 0;
    const cleanup = () => {
      done = true;
      if (timer) window.clearTimeout(timer);
      if (raf) window.cancelAnimationFrame(raf);
      frameHandles.delete(id);
    };
    const fire = (ts: number) => {
      if (done) return;
      cleanup();
      callback(ts);
    };
    timer = window.setTimeout(() => fire(performance.now()), 45);
    raf = window.requestAnimationFrame((ts) => fire(ts));
    frameHandles.set(id, { cancel: cleanup });
    return id;
  };
  const cancelFrameHybrid = (id: number): void => {
    const h = frameHandles.get(id);
    if (h) h.cancel();
  };

  const shots = buildShots(ctx);
  const player = new CinematicPlayer<FilmContext>({
    duration: TOTAL_DURATION,
    context: ctx,
    shots,
    cues: [...voiceCues, ...soundCues],
    requestFrame: requestFrameHybrid,
    cancelFrame: cancelFrameHybrid,
  });

  const audio = new WebAudioCueBus<FilmContext>(player);
  registerSoundFactories(audio as unknown as WebAudioCueBus<unknown>);

  const stage = new ThreeStage({
    player,
    renderer: renderer as never,
    scene,
    camera: () => ctx.camera,
    container,
    maxPixelRatio: 2,
  });

  const controls = mountCinematicControls({ player, audio });

  // Mix groups once the audio context exists.
  player.addTypedEventListener("statechange", (e) => {
    if (e.detail.state === "playing") {
      audio.setGroupGain("music", 0.82);
      audio.setGroupGain("amb", 0.92);
      audio.setGroupGain("sfx", 0.96);
      audio.setGroupGain("foley", 0.95);
      audio.setGroupGain("space", 1.0);
      audio.setGroupGain("radio", 0.95);
    }
    updateHint();
  });
  player.addTypedEventListener("frame", () => updateHint());

  function updateHint(): void {
    overlay.setStartHint(!player.isPlaying && player.currentTime < 0.2 && player.state !== "ended");
  }
  updateHint();

  // Expose a small handle for automated inspection / educational debugging.
  (window as unknown as Record<string, unknown>).__film = {
    player,
    audio,
    stage,
    controls,
    ctx,
    renderer,
    voiceCues,
    soundCues,
    totalDuration: TOTAL_DURATION,
  };

  // Keep keyboard shortcuts familiar: space toggles play, arrows seek.
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      if (player.isPlaying) player.pause();
      else {
        void audio.unlock().then(() => player.play());
      }
    } else if (e.code === "ArrowRight") {
      player.seek(Math.min(player.duration, player.currentTime + 5));
    } else if (e.code === "ArrowLeft") {
      player.seek(Math.max(0, player.currentTime - 5));
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

import * as THREE from "three";
import {
  CinematicPlayer,
  ThreeStage,
  WebAudioCueBus,
  mountCinematicControls,
  validateVoiceCues,
  type ThreeRendererLike,
} from "@agentbench/cinematic-player";
import { SOUNDS, registerSounds } from "./audio/sounds";
import type { SoundFactory } from "@agentbench/cinematic-player";
import { soundCues } from "./film/sound-cues";
import { buildShots, SET_BUILDERS } from "./film/timeline";
import { DURATION } from "./film/timing";
import { createTitles } from "./film/titles";
import { voiceCues } from "./film/voice-cues";
import { ensureSet, type Ctx } from "./stage/context";
import { Post, TIERS } from "./stage/post";

const stageEl = document.querySelector<HTMLElement>("#stage")!;
const frameEl = document.querySelector<HTMLElement>("#frame")!;
const titlesEl = document.querySelector<HTMLElement>("#titles")!;

const timings: Record<string, number> = {};
let mark = performance.now();
const lap = (name: string): void => {
  const now = performance.now();
  timings[name] = Math.round(now - mark);
  mark = now;
};

const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
const gl = renderer.getContext();
const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
const rendererName = debugInfo ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)) : "";
const software = /swiftshader|llvmpipe|software|basic render/i.test(rendererName);
const tier = software ? TIERS.software! : TIERS.gpu!;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 2.39, 0.1, 200);
const post = new Post(renderer, tier);
const ctx: Ctx = { scene, camera, post, tier, sets: {}, builders: SET_BUILDERS, time: 0 };
lap("renderer");

/**
 * The player clamps every frame step to 0.25 s. On a slow renderer that would make
 * the film run slower than the clock, so gaps of up to two seconds are replayed in
 * 0.25 s steps (state only, no extra rendering) before the real frame is drawn.
 * Each replayed step asks for a frame of its own; those requests are answered with a
 * dummy handle, so exactly one real frame is ever queued.
 */
const REPLAYED = -1;
let lastStamp = 0;
let replaying = false;
const requestFrame = (callback: FrameRequestCallback): number => {
  if (replaying) return REPLAYED;
  return requestAnimationFrame((stamp) => {
    const gap = stamp - lastStamp;
    if (lastStamp > 0 && gap > 250 && gap < 2000) {
      replaying = true;
      let t = lastStamp;
      while (stamp - t > 250) {
        t += 250;
        callback(t);
      }
      replaying = false;
    }
    lastStamp = stamp;
    callback(stamp);
  });
};
const cancelFrame = (handle: number): void => {
  if (handle !== REPLAYED) cancelAnimationFrame(handle);
};

const shots = buildShots();
const cues = [...validateVoiceCues(voiceCues, DURATION), ...soundCues];
const player = new CinematicPlayer<Ctx>({ duration: DURATION, context: ctx, shots, cues, requestFrame, cancelFrame });

const filmRenderer: ThreeRendererLike = {
  domElement: renderer.domElement,
  setSize: (width, height) => post.setSize(width, height),
  setPixelRatio: (ratio) => post.setPixelRatio(ratio),
  render: (targetScene, targetCamera) => {
    if (replaying) return;
    post.render(targetScene as THREE.Scene, targetCamera as THREE.Camera);
    if (syncAfterRender) {
      // a jump, not a frame of playback: wait for the picture, so that pressing play straight
      // afterwards is not held up behind the renderer
      syncAfterRender = false;
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, READBACK);
    }
  },
  dispose: () => post.dispose(),
};

// Per-frame state that is not part of a shot: titles, grain seed, resolution governor.
const updateTitles = createTitles(titlesEl);
let lastFrameAt = 0;
let averageMs = 16;
let cooldown = 0;
let syncAfterRender = false;
player.addTypedEventListener("frame", (event) => {
  const time = event.detail.time;
  syncAfterRender = event.detail.reason === "seek" || event.detail.reason === "init";
  ctx.time = time;
  post.uniforms.uTime!.value = time;
  updateTitles(time);

  const now = performance.now();
  if (player.isPlaying && lastFrameAt > 0 && !replaying) {
    averageMs = averageMs * 0.9 + (now - lastFrameAt) * 0.1;
    if (now > cooldown) {
      if (averageMs > tier.slowMs && post.getScale() > tier.minScale) {
        post.setScale(Math.max(tier.minScale, post.getScale() - 0.2));
        cooldown = now + 1500;
      } else if (averageMs < tier.slowMs * 0.3 && post.getScale() < 1) {
        post.setScale(Math.min(1, post.getScale() + 0.2));
        cooldown = now + 4000;
      }
    }
  }
  lastFrameAt = now;
});
player.addTypedEventListener("statechange", (event) => {
  if (event.detail.state === "playing") lastStamp = 0;
});

/**
 * Draw a set once with everything switched on and culling off, so its shader
 * programs and shadow maps exist before the first cut to it. The frame the viewer
 * was looking at is redrawn straight after, inside the same task, so nothing flickers.
 */
const READBACK = new Uint8Array(4);
const warm = (id: string): void => {
  const before = performance.now();
  // A set that is built here has never been on screen, so it stays hidden after the
  // warm-up draw; one that is already showing keeps its place.
  const existed = id in ctx.sets;
  const entry = ensureSet(ctx, id);
  timings[`build:${id}`] = Math.round(performance.now() - before);
  const wasVisible = existed && entry.group.visible;
  const saved: Array<[THREE.Object3D, boolean, boolean]> = [];
  entry.group.traverse((object) => {
    saved.push([object, object.visible, object.frustumCulled]);
    object.visible = true;
    object.frustumCulled = false;
  });
  entry.group.visible = true;
  post.render(scene, camera);
  // WebGL calls are only queued for the GPU process, and on a software renderer that queue
  // can run seconds behind. Reading one pixel back waits for it, so "ready" means the machine
  // is really idle and the first frame after the play click is not held up behind the warm-up.
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, READBACK);
  for (const [object, visible, culled] of saved) {
    object.visible = visible;
    object.frustumCulled = culled;
  }
  entry.group.visible = wasVisible;
  player.refresh();
};

// The first frame builds the opening set and nothing else; the rest is prepared behind it.
const stage = new ThreeStage<Ctx>({
  player,
  renderer: filmRenderer,
  scene,
  camera: () => camera,
  container: stageEl,
  maxPixelRatio: tier.pixelRatio,
});
lap("firstFrame");
document.querySelector("#boot")?.remove();

const audio = new WebAudioCueBus<Ctx>(player);
registerSounds(audio);
const controls = mountCinematicControls<Ctx>({ player, audio, container: frameEl });

player.refresh();

let ready = false;
const pending = Object.keys(SET_BUILDERS);
const warmNext = (): void => {
  const id = pending.shift();
  if (!id) {
    ready = true;
    lap("allSets");
    return;
  }
  warm(id);
  lap(`warm:${id}`);
  setTimeout(warmNext, 30);
};
setTimeout(warmNext, 60);

declare global {
  interface Window {
    __film?: {
      player: CinematicPlayer<Ctx>;
      audio: WebAudioCueBus<Ctx>;
      post: Post;
      ctx: Ctx;
      rendererName: string;
      timings: Record<string, number>;
      isReady: () => boolean;
      /** For offline level checks: every factory and every cue, as the film uses them. */
      sounds: Record<string, SoundFactory>;
      soundCues: typeof soundCues;
    };
  }
}
window.__film = { player, audio, post, ctx, rendererName, timings, isReady: () => ready, sounds: SOUNDS, soundCues };
void controls;

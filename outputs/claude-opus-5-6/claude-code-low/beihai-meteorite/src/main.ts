import * as THREE from "three";
import { CinematicPlayer, ThreeStage, WebAudioCueBus, mountCinematicControls, validateVoiceCues } from "@agentbench/cinematic-player";
import { DURATION, voiceCues } from "./voices";
import { soundCues, registerSounds, mixdown } from "./sound";
import { FilmRenderer } from "./post";
import { buildFilm, type Film } from "./shots";

const root = document.querySelector<HTMLElement>("#film")!, holder = document.querySelector<HTMLElement>("#stage")!, cardEl = document.querySelector<HTMLElement>("#card")!;

const gl = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
gl.shadowMap.enabled = true;
gl.shadowMap.type = THREE.PCFShadowMap;
gl.setClearColor(0x000000);

const film: Film = { scene: new THREE.Scene(), camera: new THREE.PerspectiveCamera(40, 16 / 9, 0.05, 6000), card: { opacity: 0, title: "", sub: "" } };
const { shots, sets, use } = buildFilm(film);

// 预编译每个场景的着色器，避免切镜时卡顿
for (const name of Object.keys(sets) as (keyof typeof sets)[]) {
  use(name, name === "control");
  gl.compile(film.scene, film.camera);
}

const player = new CinematicPlayer({ duration: DURATION, context: film, shots, cues: [...validateVoiceCues(voiceCues, DURATION), ...soundCues] });
const renderer = new FilmRenderer(gl);

// 必须先于 ThreeStage 注册：渲染前同步胶片颗粒时间与片名
const [title, sub] = [cardEl.querySelector("b")!, cardEl.querySelector("span")!];
player.addTypedEventListener("frame", ({ detail }) => {
  renderer.time = detail.time;
  renderer.tick(player.isPlaying);
  cardEl.style.opacity = film.card.opacity.toFixed(3);
  if (title.textContent !== film.card.title) title.textContent = film.card.title;
  if (sub.textContent !== film.card.sub) sub.textContent = film.card.sub;
});

const stage = new ThreeStage({ player, renderer: renderer as any, scene: film.scene, camera: () => film.camera, container: holder, maxPixelRatio: 1.5 });
// 尺寸变化后立即重绘，暂停时也不会黑屏
new ResizeObserver(() => { if (!player.isPlaying) player.refresh(); }).observe(holder);

const audio = new WebAudioCueBus(player);
registerSounds(audio);
const controls = mountCinematicControls({ player, audio, container: root });

const playButton = controls.root.querySelector<HTMLButtonElement>('[data-action="play"]')!;
holder.addEventListener("click", () => playButton.click());
window.addEventListener("keydown", (e) => {
  if (e.target instanceof HTMLButtonElement && e.code === "Space") return;
  if (e.code === "Space") { e.preventDefault(); playButton.click(); }
  if (e.target instanceof HTMLInputElement) return;
  if (e.code === "ArrowRight") player.seek(Math.min(DURATION, player.currentTime + 5));
  if (e.code === "ArrowLeft") player.seek(Math.max(0, player.currentTime - 5));
});

Object.assign(window, { __film: { player, stage, audio, controls, mixdown, gl, film } });

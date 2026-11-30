import * as THREE from "three";
import { CinematicPlayer, ThreeStage, WebAudioCueBus, mountCinematicControls, validateVoiceCues, type Shot, type ThreeRendererLike } from "@agentbench/cinematic-player";
import { voiceCues } from "./voices";
import { soundCues, registerAudio } from "./audio";
import { FilmWorld, type SceneName } from "./scenes";
import "./style.css";

const DURATION = 342;
validateVoiceCues(voiceCues, DURATION);

const container = document.querySelector<HTMLElement>("#stage")!;
const film = document.querySelector<HTMLElement>("#film")!;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x020407);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const world = new FilmWorld(scene);
const context = { scene, camera: world.camera, world };

type FilmContext = typeof context;
type FilmShot = Shot<FilmContext> & { sceneName: SceneName };
const shot = (id: string, start: number, end: number, sceneName: SceneName): FilmShot => ({
  id, start, end, sceneName,
  enter: ({ context: c }) => {
    c.world.activate(sceneName);
    const colors: Record<SceneName, number> = { prologue: 0x010308, collector: 0x17130e, workshop: 0x20292c, basement: 0x1b1c1b, orbit: 0x01040a };
    c.scene.background = new THREE.Color(colors[sceneName]);
  },
  update: (frame) => frame.context.world.update(id, frame.time, frame.localTime),
});

const shots: FilmShot[] = [
  shot("cold-meteor", 0, 12, "prologue"),
  shot("collector-wide", 12, 23, "collector"),
  shot("collector-tea", 23, 32, "collector"),
  shot("collector-stones", 32, 43, "collector"),
  shot("collector-price", 43, 55, "collector"),
  shot("cnc-wide", 55, 76, "workshop"),
  shot("cnc-macro", 76, 89, "workshop"),
  shot("cnc-parts", 89, 99, "workshop"),
  shot("basement-load", 99, 108, "basement"),
  shot("basement-test", 108, 118, "basement"),
  shot("basement-after", 118, 132, "basement"),
  shot("orbit-establish", 132, 154, "orbit"),
  shot("orbit-wait", 154, 169, "orbit"),
  shot("orbit-earth", 169, 193, "orbit"),
  shot("airlock", 193, 210, "orbit"),
  shot("scope-targets", 210, 222, "orbit"),
  shot("prep-glove", 222, 236, "orbit"),
  shot("prep-gun", 236, 254, "orbit"),
  shot("shooting", 254, 270, "orbit"),
  shot("flight", 270, 280, "orbit"),
  shot("impact", 280, 310, "orbit"),
  shot("aftermath", 310, 320, "orbit"),
  shot("return", 320, 328, "orbit"),
  shot("epilogue", 328, 342, "orbit"),
];

const player = new CinematicPlayer({ duration: DURATION, context, shots, cues: [...voiceCues, ...soundCues] });
const stage = new ThreeStage({ player, renderer: renderer as unknown as ThreeRendererLike, scene, camera: () => context.camera, container, maxPixelRatio: 1.6 });
const audio = new WebAudioCueBus(player); registerAudio(audio);
const controls = mountCinematicControls({ player, audio, container: film, showFullscreen: true });
audio.setGroupGain("ambience", 0.85).setGroupGain("machinery", 0.85).setGroupGain("suit", 0.9);

const title = document.querySelector<HTMLElement>("#title-card")!;
const chapter = document.querySelector<HTMLElement>("#chapter")!;
const scope = document.querySelector<HTMLElement>("#scope")!;
const shotData = document.querySelector<HTMLElement>("#shot-data")!;
const endCard = document.querySelector<HTMLElement>("#end-card")!;

player.addTypedEventListener("frame", ({ detail }) => {
  const t = detail.time;
  title.classList.toggle("show", t >= 1.4 && t < 11.6);
  endCard.classList.toggle("show", t >= 330.5);
  scope.classList.toggle("show", (t >= 210 && t < 222) || (t >= 270 && t < 280));
  chapter.textContent = t < 12 ? "序 / 天外之物" : t < 55 ? "第一章 / 尘世之外" : t < 99 ? "第二章 / 三十六段" : t < 132 ? "第三章 / 地下室" : t < 193 ? "第四章 / 日落之前" : t < 254 ? "第五章 / 合影" : t < 328 ? "第六章 / 寂静" : "尾声 / 航向";
  shotData.textContent = t >= 132 && t < 154 ? "黄河空间站 / 同步轨道\n太空电梯配重段" : t >= 154 && t < 193 ? "生命维持余量  07:42:18\n距一号基地  80 km" : t >= 254 && t < 270 ? `陨石弹头  ${String(Math.min(30, Math.max(0, Math.floor((t - 254) / 0.5) + 1))).padStart(2, "0")} / 30\n外弹道：真空 / 无减速` : t >= 270 && t < 280 ? `弹道飞行  ${(t - 270).toFixed(1).padStart(4, "0")} s\n外部声压  0 Pa` : "";
});

// 空格也是播放手势；只在用户操作时解锁声音。
window.addEventListener("keydown", (event) => {
  if (event.code === "Space" && !(event.target instanceof HTMLInputElement)) {
    event.preventDefault(); void audio.unlock().then(() => player.isPlaying ? player.pause() : player.play());
  }
  if (event.code === "ArrowRight") player.seek(Math.min(DURATION, player.currentTime + 5));
  if (event.code === "ArrowLeft") player.seek(Math.max(0, player.currentTime - 5));
});

// 只暴露播放器传输接口，供交付验证读取时间；没有额外场景入口。
Object.assign(window, { __silentOrbit: { player, duration: DURATION } });
void stage; void controls;

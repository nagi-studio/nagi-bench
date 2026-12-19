import "./style.css";
import * as THREE from "three";
import {
  CinematicPlayer,
  ThreeStage,
  WebAudioCueBus,
  mountCinematicControls,
  validateVoiceCues,
  type ThreeRendererLike,
} from "@agentbench/cinematic-player";
import { meteorRockGeometry } from "./materials";
import { createLightRig } from "./lighting";
import { createCast } from "./characters";
import { createHutongSet } from "./sets/hutong";
import { createRoomSet } from "./sets/room";
import { createOfficeSet, createCabinSet } from "./sets/officeCabin";
import { createWorkshopSet } from "./sets/workshop";
import { createBasementSet } from "./sets/basement";
import { createSpaceSet } from "./sets/space";
import { createShots } from "./shots";
import { type FilmContext, type LocationName } from "./context";
import { voiceCues } from "./voiceCues";
import { soundCues } from "./soundCues";
import { FILM_DURATION } from "./timeline";
import { registerAllSounds, applyGroupGains } from "./audio";
import { mountOverlayDriver } from "./overlays";

validateVoiceCues(voiceCues, FILM_DURATION);

const container = document.getElementById("stage")!;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x010307);

const camera = new THREE.PerspectiveCamera(35, window.innerWidth / Math.max(1, window.innerHeight), 0.05, 45000);
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: "high-performance",
  logarithmicDepthBuffer: true,
});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// Procedural studio/metal environment for specular highlights (no external HDRIs)
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
envScene.background = new THREE.Color(0x1a2028);
const panelGeo = new THREE.BoxGeometry(4, 4, 0.2);
const warmPanel = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: 0xffd89c }));
warmPanel.position.set(4, 4, 4);
warmPanel.lookAt(0, 0, 0);
const coolPanel = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: 0x7fb4ff }));
coolPanel.position.set(-5, 2, -3);
coolPanel.lookAt(0, 0, 0);
const topPanel = new THREE.Mesh(new THREE.BoxGeometry(6, 0.2, 6), new THREE.MeshBasicMaterial({ color: 0xdce8ff }));
topPanel.position.set(0, 6, 0);
envScene.add(warmPanel, coolPanel, topPanel);
const envRT = pmrem.fromScene(envScene, 0);
const envTexture = envRT.texture;
pmrem.dispose();

const lights = createLightRig(scene);
const cast = createCast(scene);

const prologueGroup = new THREE.Group();
const prologueMeteor = new THREE.Mesh(
  meteorRockGeometry(8, 0.075, 909, [0x5e6672, 0x49505a, 0x737c88], false),
  new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.45 }),
);
prologueMeteor.castShadow = true;
prologueGroup.add(prologueMeteor);
// prologue star field
{
  const n = 1400;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const u = ((i * 73) % 101) / 101 * 2 - 1;
    const th = ((i * 37) % 97) / 97 * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    pos[i * 3] = Math.cos(th) * r * 800;
    pos[i * 3 + 1] = u * 800;
    pos[i * 3 + 2] = Math.sin(th) * r * 800;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  prologueGroup.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfdff5, size: 1.6, sizeAttenuation: false, depthWrite: false })));
}
scene.add(prologueGroup);

const pourStream = new THREE.InstancedMesh(
  new THREE.BoxGeometry(0.009, 0.014, 0.009),
  new THREE.MeshBasicMaterial({ color: 0xb97426 }),
  10,
);
pourStream.visible = false;
scene.add(pourStream);

const hutong = createHutongSet();
const room = createRoomSet();
const office = createOfficeSet();
const cabin = createCabinSet();
const workshop = createWorkshopSet();
const basement = createBasementSet();
const space = createSpaceSet(cast);

const locationGroups: Record<LocationName, THREE.Group> = {
  prologue: prologueGroup,
  hutong: hutong.group,
  room: room.group,
  office: office.group,
  cabin: cabin.group,
  workshop: workshop.group,
  basement: basement.group,
  space: space.group,
};
for (const g of Object.values(locationGroups)) {
  scene.add(g);
  g.visible = false;
}

// attach workshop/basement hand props once to Zhang's right hand anchor
cast.zhang.anchors.handR.add(workshop.handBrush);
cast.zhang.anchors.handR.add(workshop.handCutter);
cast.zhang.anchors.handR.add(basement.handGravel);

const ctx: FilmContext = {
  scene,
  camera,
  renderer,
  lights,
  cast,
  sets: { hutong, room, office, cabin, workshop, basement, space },
  locationGroups,
  prologueMeteor,
  pourStream,
  envTexture,
};

const shots = createShots();
const allCues = [...voiceCues, ...soundCues];

const player = new CinematicPlayer<FilmContext>({
  duration: FILM_DURATION,
  context: ctx,
  shots,
  cues: allCues,
  loop: false,
});

const audioGate = { suppressTransient: false };
player.addTypedEventListener("cue", (ev) => {
  audioGate.suppressTransient = ev.detail.frame.reason === "seek";
});
player.addTypedEventListener("frame", () => {
  audioGate.suppressTransient = false;
});

const audio = new WebAudioCueBus<FilmContext>(player);
const registeredSounds = registerAllSounds(audio, audioGate);
for (const sc of soundCues) {
  if (!registeredSounds.has(sc.sound)) throw new Error(`Missing sound factory for ${sc.sound} (${sc.id})`);
}
player.addTypedEventListener("statechange", (ev) => {
  if (ev.detail.state === "playing") applyGroupGains(audio);
});

const stage = new ThreeStage<FilmContext>({
  player,
  renderer: renderer as unknown as ThreeRendererLike,
  scene,
  camera: () => camera,
  container,
  maxPixelRatio: 1.5,
});

const controls = mountCinematicControls({ player, audio });

const applyOverlays = mountOverlayDriver();
player.addTypedEventListener("frame", (ev) => {
  applyOverlays(ev.detail.time);
});
applyOverlays(0);

// Compile initial visible program set to avoid first-cut stutter
renderer.compile(scene, camera);

// keyboard convenience (does not interfere with transport buttons/sliders)
window.addEventListener("keydown", (e) => {
  const tag = (e.target as HTMLElement | null)?.tagName;
  if (tag === "INPUT" || tag === "BUTTON") return;
  if (e.code === "Space") {
    e.preventDefault();
    void audio.unlock().then(() => {
      if (player.isPlaying) player.pause();
      else player.play();
    });
  }
});

// Inspection handle for verification & post-production cue hookup
const filmApi = {
  player,
  audio,
  voiceCues,
  soundCues,
  stage,
  controls,
  renderer,
  ctx,
};
(window as unknown as { __film: typeof filmApi; __THREE: typeof THREE }).__film = filmApi;
(window as unknown as { __THREE: typeof THREE }).__THREE = THREE;


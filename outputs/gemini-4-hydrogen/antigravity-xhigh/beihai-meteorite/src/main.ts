import * as THREE from "three";
import {
  CinematicPlayer,
  ThreeStage,
  WebAudioCueBus,
  mountCinematicControls,
  validateVoiceCues,
  type ThreeRendererLike,
} from "@agentbench/cinematic-player";
import { createFigure } from "@agentbench/voxel-kit";
import "./style.css";
import { FILM_DURATION } from "./data/timeline";
import { VOICE_CUES } from "./data/voiceCues";
import { SOUND_CUES } from "./data/soundCues";
import { registerProceduralAudio } from "./audio/synth";
import { createCharacterSkins } from "./cast/skins";
import {
  createDetachedGloveMesh,
  createKnifeMesh,
  createMagnifierMesh,
  createPhoneMesh,
  createPistolMesh,
  createPliersMesh,
  createScopeMesh,
  createTeacupMesh,
} from "./cast/props";
import { createCourtyardSet } from "./scenes/courtyard";
import { createBasementSet, createWorkshopSet } from "./scenes/workshopAndBasement";
import { createOrbitSet } from "./scenes/orbit";
import { queryHudElements } from "./film/hud";
import { buildShots, type FilmContext } from "./film/shots";

// Export single authoritative speech manifest & validate early
export const voiceCues = validateVoiceCues(VOICE_CUES, FILM_DURATION);

const stageElement = document.querySelector<HTMLElement>("#stage");
if (!stageElement) {
  throw new Error("Missing #stage mount container");
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 1500);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

// Build skins, cast & props
const skins = createCharacterSkins();
const zhang = createFigure({
  body: skins.zhangBody.texture,
  clothes: skins.zhangOfficerClothes.texture,
  heightM: 1.82,
  arm: "classic",
});
const collector = createFigure({
  body: skins.collectorBody.texture,
  clothes: skins.collectorClothes.texture,
  heightM: 1.74,
  arm: "classic",
});

scene.add(zhang.root, collector.root);

// Props anchored cleanly to voxel-kit hand sockets & scene
const pistolPlain = createPistolMesh(false);
const pistolWithScope = createPistolMesh(true);
const scopeInHandL = createScopeMesh();
scopeInHandL.position.set(0, 0.25, 1.4);

const teacupZhang = createTeacupMesh();
teacupZhang.position.set(0, -0.35, 1.2);
const phoneZhang = createPhoneMesh();
phoneZhang.position.set(0, 0.15, 1.3);
const pliersZhang = createPliersMesh();
pliersZhang.position.set(0, -0.1, 1.35);
const knifeZhang = createKnifeMesh();
knifeZhang.position.set(0, 0.1, 1.35);
const brushZhang = new THREE.Mesh(
  new THREE.BoxGeometry(0.9, 0.35, 2.2),
  new THREE.MeshStandardMaterial({ color: 0x6b472b, roughness: 0.9 }),
);
brushZhang.position.set(0, -0.1, 1.4);

zhang.anchors.handR.add(
  pistolPlain,
  pistolWithScope,
  teacupZhang,
  phoneZhang,
  pliersZhang,
  knifeZhang,
  brushZhang,
);
zhang.anchors.handL.add(scopeInHandL);

const magnifierCollector = createMagnifierMesh();
magnifierCollector.position.set(0, 0.2, 1.35);
collector.anchors.handR.add(magnifierCollector);

const floatingScope = createScopeMesh();
floatingScope.scale.setScalar(0.05625);
const floatingGlove = createDetachedGloveMesh();
floatingGlove.scale.setScalar(0.05625);
scene.add(floatingScope, floatingGlove);

// Build sets
const courtyard = createCourtyardSet();
const workshop = createWorkshopSet();
const basement = createBasementSet();
const orbit = createOrbitSet(skins);

scene.add(courtyard.root, workshop.root, basement.root, orbit.root);

const hud = queryHudElements();

const context: FilmContext = {
  scene,
  camera,
  skins,
  zhang,
  collector,
  props: {
    pistolPlain,
    pistolWithScope,
    scopeInHandL,
    floatingScope,
    floatingGlove,
    teacupZhang,
    magnifierCollector,
    phoneZhang,
    pliersZhang,
    knifeZhang,
    brushZhang,
  },
  courtyard,
  workshop,
  basement,
  orbit,
  hud,
};

const shots = buildShots();

const player = new CinematicPlayer<FilmContext>({
  duration: FILM_DURATION,
  context,
  shots,
  cues: [...voiceCues, ...SOUND_CUES],
});

const stageRenderer: ThreeRendererLike = {
  domElement: renderer.domElement,
  setSize: (width, height, updateStyle) => renderer.setSize(width, height, updateStyle),
  setPixelRatio: (ratio) => renderer.setPixelRatio(ratio),
  render: (s, c) => renderer.render(s as THREE.Scene, c as THREE.Camera),
  dispose: () => renderer.dispose(),
};

const stage = new ThreeStage({
  player,
  renderer: stageRenderer,
  scene,
  camera: () => context.camera,
  container: stageElement,
  maxPixelRatio: 2,
});

const audio = new WebAudioCueBus(player);
registerProceduralAudio(audio);

const controls = mountCinematicControls({
  player,
  audio,
  container: stageElement,
  showFullscreen: true,
});

// Expose read-only references for debugging or inspection if needed
Object.assign(window, { __FILM__: { player, stage, audio, controls, voiceCues } });

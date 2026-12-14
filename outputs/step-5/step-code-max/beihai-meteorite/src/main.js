import './style.css';
import * as THREE from 'three';
import { CinematicPlayer, ThreeStage, WebAudioCueBus, mountCinematicControls, validateVoiceCues } from '@agentbench/cinematic-player';
import { FILM_DURATION, voiceCues, soundCues } from './cues.js';
import { defineSoundLibrary } from './audio.js';
import { buildFilm } from './shots.js';

const app = document.querySelector('#app');
const stageElement = document.querySelector('#stage');

const titleCard = document.createElement('div');
titleCard.id = 'title-card';
titleCard.innerHTML = '<div class="title-kicker">一部程序化体素电影</div><h1>静 海</h1><div class="title-en">SILENT ORBIT</div><div class="title-rule"></div>';
app.appendChild(titleCard);

const endCard = document.createElement('div');
endCard.id = 'end-card';
endCard.innerHTML = '<div class="end-title">静 海</div><div class="end-en">SILENT ORBIT</div><div class="end-note">他做了自己能做的。</div>';
app.appendChild(endCard);

const fade = document.createElement('div');
fade.id = 'fade';
app.appendChild(fade);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020409);
scene.fog = new THREE.FogExp2(0x020409, 0.006);
const camera = new THREE.PerspectiveCamera(42, 1, 0.08, 600);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
stageElement.appendChild(renderer.domElement);

const context = { scene, camera, renderer, groups: [] };
const { shots } = buildFilm(context);
validateVoiceCues(voiceCues, FILM_DURATION);

const player = new CinematicPlayer({
  duration: FILM_DURATION,
  context,
  shots,
  cues: [...voiceCues, ...soundCues]
});

const stage = new ThreeStage({
  player,
  renderer,
  scene,
  camera: () => camera,
  container: stageElement,
  maxPixelRatio: 1.75
});

const audio = new WebAudioCueBus(player);
defineSoundLibrary(audio);
audio.setGroupGain('ambience', 0.9);
audio.setGroupGain('sfx', 1.0);

const controls = mountCinematicControls({
  player,
  audio,
  container: app,
  showFullscreen: true
});
controls.root.classList.add('film-controls');

const invitation = document.querySelector('#play-invitation');
const startFilm = async () => {
  await audio.unlock();
  if (player.currentTime >= FILM_DURATION) player.seek(0);
  player.play();
};
invitation.addEventListener('click', startFilm);

player.addTypedEventListener('statechange', ({ detail }) => {
  document.body.classList.toggle('is-playing', detail.state !== 'paused' || player.currentTime > 0);
  invitation.style.display = detail.state === 'playing' ? 'none' : '';
});

const cuts = [14, 30, 47, 62, 76, 93, 109, 122, 140, 158, 176, 193, 208, 221, 236, 253, 283];
function updateOverlays(time) {
  let opacity = 0;
  for (const cut of cuts) {
    const d = Math.abs(time - cut);
    if (d < 0.34) opacity = Math.max(opacity, (1 - d / 0.34) * 0.92);
  }
  fade.style.opacity = String(opacity);

  if (time < 13.2) {
    const inAlpha = Math.min(1, Math.max(0, (time - 1.1) / 1.8));
    const outAlpha = Math.min(1, Math.max(0, (11.2 - time) / 2.0));
    titleCard.style.opacity = String(inAlpha * outAlpha);
    titleCard.style.visibility = 'visible';
    titleCard.style.transform = `translateY(${(1 - inAlpha) * 12}px)`;
  } else {
    titleCard.style.opacity = '0';
    titleCard.style.visibility = 'hidden';
  }

  if (time > 287.5) {
    const a = Math.min(1, (time - 287.5) / 2.2);
    endCard.style.opacity = String(a);
    endCard.style.visibility = 'visible';
  } else {
    endCard.style.opacity = '0';
    endCard.style.visibility = 'hidden';
  }
}

player.addTypedEventListener('frame', ({ detail }) => updateOverlays(detail.time));
updateOverlays(0);

window.addEventListener('keydown', (event) => {
  if (event.code === 'Space') {
    event.preventDefault();
    if (player.isPlaying) player.pause();
    else void startFilm();
  }
  if (event.code === 'ArrowRight') player.seek(Math.min(FILM_DURATION, player.currentTime + 5));
  if (event.code === 'ArrowLeft') player.seek(Math.max(0, player.currentTime - 5));
});

renderer.domElement.addEventListener('webglcontextlost', (event) => {
  event.preventDefault();
  player.pause();
  console.error('WebGL context lost');
});

window.addEventListener('beforeunload', () => {
  player.destroy();
  audio.destroy();
  controls.destroy();
  stage.destroy(true);
});

window.__SILENT_ORBIT__ = { player, audio, scene, camera, renderer, voiceCues, soundCues };

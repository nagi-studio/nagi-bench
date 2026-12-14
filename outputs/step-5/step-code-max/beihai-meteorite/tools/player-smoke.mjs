import * as THREE from 'three';
import { CinematicPlayer } from '@agentbench/cinematic-player';

class Ctx {
  constructor() { this.imageSmoothingEnabled = false; this.fillStyle = '#000'; this.strokeStyle = '#000'; this.lineWidth = 1; this.font = '10px sans-serif'; }
  fillRect() {} clearRect() {} strokeRect() {} fillText() {}
  getImageData(x, y, w, h) { return { data: new Uint8ClampedArray(w * h * 4), width: w, height: h }; }
  putImageData() {} createRadialGradient() { return { addColorStop() {} }; }
}
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => new Ctx(), toJSON: () => ({}) }) };
const { buildFilm } = await import('../src/shots.js');
const { voiceCues, soundCues, FILM_DURATION } = await import('../src/cues.js');

let rafCallback = null;
let rafId = 0;
const requestFrame = (callback) => { rafCallback = callback; return ++rafId; };
const cancelFrame = () => { rafCallback = null; };
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.08, 600);
const context = { scene, camera, groups: [] };
const { shots } = buildFilm(context);
const player = new CinematicPlayer({ duration: FILM_DURATION, context, shots, cues: [...voiceCues, ...soundCues], requestFrame, cancelFrame });

const tick = (ms) => { const callback = rafCallback; rafCallback = null; callback?.(ms); };
const assert = (condition, message) => { if (!condition) throw new Error(message); };

assert(player.currentTime === 0, 'Player must initialise at zero');
assert(player.getShots().find((s) => s.start <= 0 && s.end > 0)?.id === '01-stone', 'Opening shot must be active');
player.play();
tick(0); tick(250);
assert(Math.abs(player.currentTime - 0.25) < 0.001, 'Play must advance timeline');
player.pause();
const pausedAt = player.currentTime;
tick(2000);
assert(player.currentTime === pausedAt, 'Pause must freeze timeline');

player.seek(150);
assert(player.currentTime === 150, 'Seek must set exact time');
assert(player.getShots().find((s) => s.start <= 150 && s.end > 150)?.id === '10-wait', 'Midpoint seek must activate correct shot');
assert(player.getActiveCues().some((c) => c.id === 'v13'), 'Midpoint subtitle cue must be active');

player.seek(244);
assert(player.getShots().find((s) => s.start <= 244 && s.end > 244)?.id === '16-impact', 'Climax seek must activate impact shot');
assert(player.getActiveCues().some((c) => c.id === 'v19'), 'Climax subtitle cue must be active');

player.seek(290);
assert(player.getShots().find((s) => s.start <= 290 && s.end > 290)?.id === '18-coda', 'Ending seek must activate coda');
assert(player.getActiveCues().some((c) => c.id === 'v21'), 'Ending subtitle cue must be active');

player.seek(299.75);
player.play(); tick(0); tick(250);
assert(player.currentTime === FILM_DURATION, 'Timeline must clamp to duration');
assert(player.state === 'ended', 'Player must enter ended state');
player.play();
assert(player.currentTime === 0 && player.isPlaying, 'Replay must restart from zero');
player.pause();
console.log(JSON.stringify({ duration: player.duration, state: player.state, shots: shots.length, cues: player.getCues().length, replay: true }, null, 2));

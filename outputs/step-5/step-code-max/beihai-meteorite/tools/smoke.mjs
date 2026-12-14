import * as THREE from 'three';
import { validateVoiceCues } from '@agentbench/cinematic-player';


class MockContext {
  constructor() {
    this.imageSmoothingEnabled = false;
    this.fillStyle = '#000';
    this.strokeStyle = '#000';
    this.lineWidth = 1;
    this.font = '10px sans-serif';
  }
  fillRect() {}
  clearRect() {}
  strokeRect() {}
  fillText() {}
  getImageData(x, y, w, h) { return { data: new Uint8ClampedArray(w * h * 4), width: w, height: h }; }
  putImageData() {}
  createRadialGradient() { return { addColorStop() {} }; }
}

globalThis.document = {
  createElement(tag) {
    if (tag !== 'canvas') throw new Error(`Unexpected element: ${tag}`);
    return { width: 0, height: 0, getContext: () => new MockContext(), toJSON: () => ({}) };
  }
};

const { buildFilm } = await import('../src/shots.js');
const { voiceCues, soundCues, FILM_DURATION } = await import('../src/cues.js');

validateVoiceCues(voiceCues, FILM_DURATION);
if (FILM_DURATION > 360) throw new Error('Film exceeds hard duration limit');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.08, 600);
const context = { scene, camera, groups: [] };
const { shots, worlds } = buildFilm(context);

let updates = 0;
for (const shot of shots) {
  for (const fraction of [0, 0.25, 0.5, 0.75, 0.999]) {
    const time = shot.start + (shot.end - shot.start) * fraction;
    const frame = {
      context, shot, time, previousTime: time, delta: 0, duration: FILM_DURATION,
      reason: 'seek', localTime: time - shot.start, progress: fraction
    };
    shot.enter?.(frame);
    shot.update?.(frame);
    updates++;
    camera.updateMatrixWorld();
    scene.updateMatrixWorld(true);
    scene.traverse((node) => {
      if (!Number.isFinite(node.position.x + node.position.y + node.position.z)) throw new Error(`${shot.id}: non-finite position on ${node.name || node.type}`);
      if (!Number.isFinite(node.quaternion.x + node.quaternion.y + node.quaternion.z + node.quaternion.w)) throw new Error(`${shot.id}: non-finite quaternion on ${node.name || node.type}`);
    });
  }
  shot.leave?.({ context, shot, time: shot.end, previousTime: shot.end, delta: 0, duration: FILM_DURATION, reason: 'seek', localTime: shot.end - shot.start, progress: 1 });
}

let meshes = 0;
let figures = 0;
let triangles = 0;
for (const group of context.groups) {
  group.traverse((node) => {
    if (node.isMesh) {
      meshes++;
      const g = node.geometry;
      triangles += g.index ? g.index.count / 3 : (g.attributes.position?.count ?? 0) / 3;
    }
    if (node.isGroup && node.children.some((child) => child.name === 'part:head')) figures++;
  });
}

const soundNames = new Set(soundCues.map((cue) => cue.sound));
const required = ['roomTone', 'basement', 'machine', 'suit', 'elevator', 'escape', 'lowDrone', 'tea', 'glass', 'stone', 'machineStop', 'pliers', 'indoorGun', 'shell', 'fabric', 'latch', 'radio', 'hatch', 'thruster', 'glove', 'scope', 'magazine', 'vacuumBurst', 'whoosh', 'impactMetal', 'impactSuit', 'depressurize', 'alarm'];
for (const name of required) if (!soundNames.has(name)) throw new Error(`Missing sound cue: ${name}`);

console.log(JSON.stringify({
  duration: FILM_DURATION,
  shots: shots.length,
  voiceCues: voiceCues.length,
  soundCues: soundCues.length,
  updates,
  figures,
  meshes,
  triangles: Math.round(triangles),
  worlds: Object.keys(worlds)
}, null, 2));

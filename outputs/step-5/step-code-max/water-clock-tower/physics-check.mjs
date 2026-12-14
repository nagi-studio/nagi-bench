import * as THREE from 'three';
import { createPhysics } from './src/physics.js';

const names = ['wheel','gearB','gearC','gearD','balance','connectingRod','vertical','globe','armillary','bellArm','drumArm','tabletArm','camWheel'];
const mechanical = Object.fromEntries(names.map(name => [name, new THREE.Object3D()]));
const visuals = {
  scene: new THREE.Scene(),
  mechanical,
  water: { tankWater: { material: { opacity: .6 } } },
};
const physics = await createPhysics(visuals);
let min = Infinity, max = -Infinity, minGate = Infinity, maxGate = -Infinity;
let minWheel = Infinity, maxWheel = -Infinity;
const samples = [];
for (let i = 0; i < 30 * 60; i++) {
  physics.step(1 / 60, i / 60);
  const d = physics.debug();
  min = Math.min(min, d.balance); max = Math.max(max, d.balance);
  minGate = Math.min(minGate, d.gate); maxGate = Math.max(maxGate, d.gate);
  minWheel = Math.min(minWheel, d.wheelSpeed); maxWheel = Math.max(maxWheel, d.wheelSpeed);
  if (i % 60 === 0) samples.push({ t: i / 60, balance: +d.balance.toFixed(3), gate: +d.gate.toFixed(3), wheel: +d.wheelSpeed.toFixed(3), gearD: +d.gearD.toFixed(3) });
}
console.log({ min, max, minGate, maxGate, minWheel, maxWheel });
console.table(samples);

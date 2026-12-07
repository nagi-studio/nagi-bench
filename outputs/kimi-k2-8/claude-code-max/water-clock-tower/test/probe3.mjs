// Probe ALL contacts in the stalled state (anchor disabled).
import { createSim } from '../src/sim/mechanism.js';
const sim = await createSim();
sim.bodies.anchor.setEnabled(false);
sim.setValve(true);
while (sim.state.time < 5) sim.step();
const DEG = Math.PI / 180;
console.log('wheel stall at', (sim.state.wheelAngle / DEG).toFixed(1), 'angvel', sim.bodies.wheel.angvel().z.toFixed(3));
const names = new Map();
for (const [n, b] of Object.entries(sim.bodies)) {
  if (typeof b.numColliders !== 'function') continue;
  for (let i = 0; i < b.numColliders(); i++) names.set(b.collider(i).handle, n + '#' + i);
}
const seen = new Set();
for (const [n, b] of Object.entries(sim.bodies)) {
  if (n === 'frame' || typeof b.numColliders !== 'function') continue;
  for (let i = 0; i < b.numColliders(); i++) {
    const c = b.collider(i);
    sim.world.contactPairsWith(c, (c2) => {
      sim.world.contactPair(c, c2, (m) => {
        for (let k = 0; k < m.numContacts(); k++) {
          if (m.contactDist(k) < 0.01) {
            const o2 = names.get(c2.handle) ?? '?';
            const key = [n + '#' + i, o2].sort().join('|');
            if (seen.has(key)) continue;
            seen.add(key);
            const p = m.solverContactPoint(k);
            console.log(`${n}#${i} <-> ${o2} imp=${m.contactImpulse(k).toFixed(2)} d=${m.contactDist(k).toFixed(4)} at (${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)})`);
          }
        }
      });
    });
  }
}

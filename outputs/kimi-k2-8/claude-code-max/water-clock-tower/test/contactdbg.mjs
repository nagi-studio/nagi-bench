// Pinpoint which collider pairs actually touch (world.contactPair API).
import { createSim } from '../src/sim/mechanism.js';

const sim = await createSim();
const warm = Number(process.argv[2] ?? 0);
if (warm > 0) {
  sim.setValve(true);
  while (sim.state.time < warm) sim.step();
}
sim.step();

const names = new Map();
for (const [n, b] of Object.entries(sim.bodies)) {
  if (typeof b.numColliders !== 'function') continue;
  for (let i = 0; i < b.numColliders(); i++) names.set(b.collider(i).handle, `${n}#${i}`);
}
const seen = new Set();
for (const [n, b] of Object.entries(sim.bodies)) {
  if (n === 'frame' || typeof b.numColliders !== 'function') continue;
  for (let i = 0; i < b.numColliders(); i++) {
    const c = b.collider(i);
    sim.world.contactPairsWith(c, (c2) => {
      const key = [c.handle, c2.handle].sort().join('|');
      if (seen.has(key)) return;
      seen.add(key);
      sim.world.contactPair(c, c2, (m, flipped) => {
        const nc = m.numContacts();
        for (let k = 0; k < nc; k++) {
          const d = m.contactDist(k);
          if (d < 0.005) {
            const o2 = names.get(c2.handle) ?? '?';
            const p = m.solverContactPoint(k) ?? m.localContactPoint1(k);
            console.log(`CONTACT ${n}#${i} <-> ${o2} dist=${d.toFixed(4)} at (${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)})`);
          }
        }
      });
    });
  }
}
console.log('done');

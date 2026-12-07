// Probe the stuck escapement: contact points, normals, impulses on the anchor.
import { createSim, L } from '../src/sim/mechanism.js';
const sim = await createSim();
sim.setValve(true);
const DEG = Math.PI / 180;
while (sim.state.time < 6) sim.step();
const s = sim.state;
console.log(`stuck: wheel=${(s.wheelAngle / DEG).toFixed(1)}° anchor=${(s.anchorAngle / DEG).toFixed(1)}°`);

const names = new Map();
for (const [n, b] of Object.entries(sim.bodies)) {
  if (typeof b.numColliders !== 'function') continue;
  for (let i = 0; i < b.numColliders(); i++) names.set(b.collider(i).handle, `${n}#${i}`);
}
const anchor = sim.bodies.anchor;
for (let i = 0; i < anchor.numColliders(); i++) {
  const c = anchor.collider(i);
  sim.world.contactPairsWith(c, (c2) => {
    sim.world.contactPair(c, c2, (m) => {
      const n = m.normal();
      for (let k = 0; k < m.numContacts(); k++) {
        const p = m.solverContactPoint(k);
        const imp = m.contactImpulse(k);
        console.log(`anchor#${i}(${names.get(c.handle)}) <-> ${names.get(c2.handle)} imp=${imp.toFixed(2)} dist=${m.contactDist(k).toFixed(3)} n=(${n.x.toFixed(2)},${n.y.toFixed(2)},${n.z.toFixed(2)}) at (${p.x.toFixed(3)},${p.y.toFixed(3)},${p.z.toFixed(2)})`);
      }
    });
  });
}
// wheel angular state
console.log(`wheel angvel=${sim.bodies.wheel.angvel().z.toFixed(3)} anchor angvel=${anchor.angvel().z.toFixed(3)}`);
console.log(`anchor mass=${anchor.mass().toFixed(2)}`);

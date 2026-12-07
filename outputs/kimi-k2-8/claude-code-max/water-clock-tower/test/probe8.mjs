import { createSim } from '../src/sim/mechanism.js';
const sim = await createSim();
sim.setValve(true);
while (sim.state.time < 8) sim.step();
const DEG = Math.PI / 180;
console.log('wheel=' + (sim.state.wheelAngle / DEG).toFixed(1) + ' anchor=' + (sim.state.anchorAngle / DEG).toFixed(1) + ' s3=' + (sim.state.s3Angle / DEG).toFixed(1));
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
          if (m.contactDist(k) < -0.001 || m.contactImpulse(k) > 0.08) {
            const o2 = names.get(c2.handle) ?? '?';
            const key = [n + '#' + i, o2].sort().join('|');
            if (seen.has(key)) continue;
            seen.add(key);
            const p = m.solverContactPoint(k);
            console.log(n + '#' + i + ' <-> ' + o2 + ' imp=' + m.contactImpulse(k).toFixed(3) + ' d=' + m.contactDist(k).toFixed(4) + ' at (' + p.x.toFixed(2) + ',' + p.y.toFixed(2) + ',' + p.z.toFixed(2) + ')');
          }
        }
      });
    });
  }
}

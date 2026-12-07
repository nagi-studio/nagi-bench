import { createSim, TUNE } from '../src/sim/mechanism.js';
TUNE.bobDensity = 340;
const sim = await createSim();
const L = (await import('../src/sim/mechanism.js')).L;
L.flowRate = 6.5; L.bucketCap = 17;
const mode = process.argv[2] ?? 'none';
sim.setValve(true);
while (sim.state.time < 6) sim.step();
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
          if (m.contactImpulse(k) > 0.1 || m.contactDist(k) < -0.005) {
            const o2 = names.get(c2.handle) ?? '?';
            const key = [n + '#' + i, o2].sort().join('|');
            if (seen.has(key)) continue;
            seen.add(key);
            const p = m.solverContactPoint(k);
            console.log(n + '#' + i + ' <-> ' + o2 + ' imp=' + m.contactImpulse(k).toFixed(2) + ' d=' + m.contactDist(k).toFixed(3) + ' at (' + p.x.toFixed(2) + ',' + p.y.toFixed(2) + ',' + p.z.toFixed(2) + ')');
          }
        }
      });
    });
  }
}

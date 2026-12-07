import { createSim } from '../src/sim/mechanism.js';
const sim = await createSim();
sim.setValve(true);
while (sim.state.time < 6) sim.step();
const DEG = Math.PI / 180;
const s = sim.state;
console.log('state: wheel=' + (s.wheelAngle / DEG).toFixed(1) + ' anchor=' + (s.anchorAngle / DEG).toFixed(1) + ' water=' + [...s.water].reduce((a, b) => a + b, 0).toFixed(1));
const names = new Map();
for (const [n, b] of Object.entries(sim.bodies)) {
  if (typeof b.numColliders !== 'function') continue;
  for (let i = 0; i < b.numColliders(); i++) names.set(b.collider(i).handle, n + '#' + i);
}
for (const bn of ['anchor', 'wheel']) {
  const body = sim.bodies[bn];
  for (let i = 0; i < body.numColliders(); i++) {
    const c = body.collider(i);
    sim.world.contactPairsWith(c, (c2) => {
      sim.world.contactPair(c, c2, (m) => {
        for (let k = 0; k < m.numContacts(); k++) {
          const o2 = names.get(c2.handle) ?? '?';
          if (o2.startsWith('s1') || o2.startsWith('s7') || o2.startsWith('s4') || o2.startsWith('s3')) continue;
          const p = m.solverContactPoint(k);
          console.log(bn + '#' + i + ' <-> ' + o2 + ' imp=' + m.contactImpulse(k).toFixed(3) + ' d=' + m.contactDist(k).toFixed(4) + ' at (' + p.x.toFixed(3) + ',' + p.y.toFixed(3) + ',' + p.z.toFixed(2) + ')');
        }
      });
    });
  }
}

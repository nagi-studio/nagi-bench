// 卡死诊断：跑到 t 秒，列出冲量最大的接触
import RAPIER from '@dimforge/rapier3d-compat';
import { ClockSim } from '../src/sim.js';
await RAPIER.init();
const s = new ClockSim(RAPIER), T = +process.argv[2] || 5;
while (s.time < T) s.step();
const name = new Map(s.bodies.map((b) => [b.body.handle, b.name]));
const out = [], seen = new Set();
s.world.forEachCollider((c) => s.world.contactPairsWith(c, (d) => {
  const key = [c.handle, d.handle].sort().join();
  if (seen.has(key)) return; seen.add(key);
  s.world.contactPair(c, d, (m, flip) => {
    let I = 0; for (let i = 0; i < m.numContacts(); i++) I += m.contactImpulse(i);
    if (I > 0) { const n = m.normal(), p = c.translation(); out.push([I * 240, name.get(c.parent().handle), name.get(d.parent().handle), [n.x, n.y, n.z].map((q) => q.toFixed(2)).join(), [p.x, p.y, p.z].map((q) => q.toFixed(2)).join(), m.contactDist(0).toFixed(4)]); }
  });
}));
out.sort((a, b) => b[0] - a[0]);
console.log('wheel', (s.wheelAngle * 57.3).toFixed(2));
for (const o of out.slice(0, 14)) console.log(o[0].toFixed(1) + 'N', ...o.slice(1));

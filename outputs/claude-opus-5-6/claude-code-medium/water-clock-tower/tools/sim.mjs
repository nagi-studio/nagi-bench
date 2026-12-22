// 无画面物理自检:bun tools/sim.mjs [秒数] [最多打印行数] —— 每次天关落锁打印一行
import { initPhysics, Machine, DT } from '../src/physics.js';
import { TUNE } from '../src/tune.js';
for (const a of process.argv.slice(4)) TUNE[a.split(':')[0]] = +a.split(':')[1];
await initPhysics();
const m = new Machine();
const T = +(process.argv[2] || 12), t0 = performance.now(), d = 180 / Math.PI;
let maxA = 0, rec = 0, lastT = 0, mf = 0, ms = 0, wm = 0, prev = 0, pf = 0, ps = 0, dn = 0;
const log = [];
for (let i = 0; i < T / DT; i++) {
  m.step();
  let a = m.angX(m.wheel) * d;
  while (a - prev > 180) a -= 360;
  while (a - prev < -180) a += 360;
  prev = a;
  if (m.forkDip() * d < pf - 0.05 && !dn) { dn = 1; log.push(`   fork returns at w=${a.toFixed(1)}`); }
  if (m.forkDip() * d > pf + 0.05) dn = 0;
  if (ps > 1 && m.stopLift() * d <= 1) log.push(`   stop <1deg at w=${a.toFixed(1)}`);
  pf = m.forkDip() * d; ps = m.stopLift() * d;
  maxA = Math.max(maxA, a); rec = Math.max(rec, maxA - a);
  mf = Math.max(mf, m.forkDip() * d); ms = Math.max(ms, m.stopLift() * d);
  for (const s of m.scoops) {
    const p = Math.atan2(s.y - 2.35, s.z) * d;
    if (p > 22 && p < 28) wm = Math.max(wm, s.water);
  }
  const jk = (m.angY(m.jack) * d).toFixed(2);
  for (const h of m.hits) {
    if (h.kind === 'tick') {
      log.push(`T${m.time.toFixed(2)} dt=${(m.time - lastT).toFixed(2)} w=${a.toFixed(1)} recoil=${rec.toFixed(2)} fork=${mf.toFixed(0)} stop=${ms.toFixed(0)} water=${wm.toFixed(1)} jack=${jk}`);
      lastT = m.time; rec = 0; mf = 0; ms = 0; wm = 0;
    } else if (h.kind !== 'fork') log.push(`     ${m.time.toFixed(2)} ${h.kind} v=${h.v.toFixed(1)} jack=${jk}`);
  }
}
console.log(log.slice(0, +(process.argv[3] || 40)).join('\n'));
console.log('ms/step', ((performance.now() - t0) / (T / DT)).toFixed(3), 'ticks', m.ticks);
console.log('end', prev.toFixed(2), 'fork', pf.toFixed(1), 'stop', ps.toFixed(1), m.scoops.map((s) => [Math.atan2(s.y - 2.35, s.z) * d, s.water, (m.angX(s.body) - m.angX(m.wheel)) * d].map((x) => x.toFixed(0)).join('/')).filter((x) => +x.split('/')[0] > -30 && +x.split('/')[0] < 40).join('  '));

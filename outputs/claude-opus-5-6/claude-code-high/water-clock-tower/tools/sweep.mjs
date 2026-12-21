// 参数扫描：bun tools/sweep.mjs <秒> '<JSON数组>'
import R from '@dimforge/rapier3d-compat';
import { createSim } from '../src/sim.js';
await R.init();
const T = +process.argv[2];
const t0 = performance.now();
for (const opt of JSON.parse(process.argv[3])) {
  const s = createSim(R, opt);
  let ml = 0, back = 0, open = false;
  const close = [], amin = {}, yaw = (b) => { const r = b.rotation(); return 2 * Math.atan2(r.y, r.w) * 57.2958; };
  const hits = [];
  let ne = 0;
  for (let i = 0; i < T * 100; i++) {
    s.step(); ml = Math.max(ml, s.st.live); back = Math.max(back, s.st.wheelW);
    if (s.st.beamA < -0.07) open = true;
    if (open && s.st.beamA > -0.02) { open = false; close.push((((-s.st.wheelAngle * 57.2958) % 10)).toFixed(1)); }
    for (const n of ['arm_bell', 'arm_drum', 'arm_chime']) { const r = s.B[n].rotation(), a = 2 * Math.atan2(r.z, r.w) * 57.2958; amin[n] = [Math.min(amin[n]?.[0] ?? 0, a), Math.max(amin[n]?.[1] ?? 0, a)]; }
    for (; ne < s.events.length; ne++) { const e = s.events[ne]; if (['bell', 'drum', 'chime'].includes(e.type)) hits.push(e.type + '@' + e.t.toFixed(2) + '/day' + yaw(s.B.day).toFixed(0) + '/v' + e.v.toFixed(1)); }
  }
  const lk = s.events.filter((e) => e.type === 'lock').map((e) => e.t);
  const d = lk.slice(1).map((t, i) => (t - lk[i]).toFixed(2));
  console.log(JSON.stringify(opt), 'wheel', (s.st.wheelAngle * 57.2958).toFixed(1), 'locks', lk.length, 'maxlive', ml, 'back', back.toFixed(2), 'ms', (performance.now() - t0).toFixed(0), '\n  periods', d.join(' '), '\n  gate closed at', close.join(' '), '\n  arms', JSON.stringify(amin, (k, v) => typeof v === 'number' ? +v.toFixed(1) : v), '\n  hits', hits.join(' '));
  s.dispose();
}

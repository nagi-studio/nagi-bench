// 无头运行物理：bun tools/run.mjs <秒> '<参数JSON>'，V=1 打印过程
import R from '@dimforge/rapier3d-compat';
import { createSim } from '../src/sim.js';
await R.init();
const opt = process.argv[3] ? JSON.parse(process.argv[3]) : {};
const T = +(process.argv[2] || 20);
const t0 = performance.now();
const s = createSim(R, opt);
const deg = (r) => (r * 57.2958).toFixed(1);
const yaw = (b) => { const r = b.rotation(); return 2 * Math.atan2(r.y, r.w); };
const rz = (b) => { const r = b.rotation(); return 2 * Math.atan2(r.z, r.w); };
const every = +(process.env.EVERY || 30);
let maxLive = 0;
for (let i = 0; i < T * 100; i++) {
  s.step(); maxLive = Math.max(maxLive, s.st.live);
  if (i % every === 0 && process.env.V) {
    const k = ((Math.round(-s.st.wheelAngle / (Math.PI / 18)) % 36) + 36) % 36;
    let n = 0; for (const b of s.balls) if (b.live && b.x > 1.5 && b.x < 1.9 && Math.abs(b.y - 3) < 0.12) n++;
    const g = s.B.globe.rotation();
    console.log(s.st.t.toFixed(2), 'wheel', deg(s.st.wheelAngle), 'w', s.st.wheelW.toFixed(2), 'scoop' + k, deg(rz(s.B['scoop' + k]) - rz(s.B.wheel)), 'n', n, 'fork', deg(s.st.forkA), 'beam', deg(s.st.beamA),
      'shaft', deg(yaw(s.B.shaft)), 'day', deg(yaw(s.B.day)), 'globe', deg(2 * Math.acos(Math.min(1, Math.abs(g.w)))), 'live', s.st.live);
  }
}
console.log('ms', (performance.now() - t0).toFixed(0), 'maxLive', maxLive, 'ticks', s.st.ticks, 'wheel', deg(s.st.wheelAngle), 'day', deg(yaw(s.B.day)));
console.log(s.events.filter((e) => !process.env.ONLY || process.env.ONLY.includes(e.type)).map((e) => e.t.toFixed(2) + e.type + (e.v ? '(' + e.v.toFixed(2) + ')' : '')).join(' '));

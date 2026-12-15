import { Mechanism, CFG, DEG } from '../src/sim/Mechanism.js';
const m = await Mechanism.create();
let nextReport = 0;
const events = [];
for (let i = 0; i < Math.round(32 / CFG.substep); i++) {
  m.step();
  for (const ev of m.drainEvents()) { events.push(ev); if (ev.type === 'puppetOut') console.log(`   -> t=${ev.time.toFixed(2)} puppetOut floor=${ev.floor} (${ev.kind})`); }
  if (m.time >= nextReport) {
    const ext = m.followers.map((b) => (b.translation().z - CFG.report.restZ).toFixed(2)).join(' ');
    const fills = m.buckets.map((b, j) => [j, b.fill]).filter(([, f]) => f > 0.02).map(([j, f]) => `${j}:${f.toFixed(2)}`).join(' ');
    console.log(`t=${m.time.toFixed(1)} w=${(m.telemetry.thetaWheel / DEG).toFixed(1)} cam=${(m.telemetry.thetaCam / DEG).toFixed(1)} arm=${(m.telemetry.thetaArm / DEG).toFixed(1)} globe=${(m.telemetry.thetaGlobe / DEG).toFixed(1)} lev=${(m.telemetry.thetaLever / DEG).toFixed(1)} lat=${m.telemetry.latchTravel.toFixed(2)} ticks=${m.ticks} fills=[${fills}] ext=[${ext}]`);
    nextReport += 1.0;
  }
}
const ticks = events.filter(e => e.type === 'tick').map(e => e.time);
const gaps = ticks.slice(1).map((v, i) => v - ticks[i]);
console.log('ticks:', ticks.length, 'gaps first 15:', gaps.slice(0, 15).map(g => g.toFixed(2)).join(','));
console.log('puppetOut floors:', events.filter(e => e.type === 'puppetOut').map(e => `${e.time.toFixed(1)}:${e.floor}`).join(' '));

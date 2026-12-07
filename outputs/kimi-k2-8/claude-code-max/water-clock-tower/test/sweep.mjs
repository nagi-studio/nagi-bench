import { createSim, TUNE } from '../src/sim/mechanism.js';
const bd = Number(process.argv[2]);
TUNE.bobDensity = bd;
const sim = await createSim();
for (const n of ['rodDrum', 'rodBell', 'rodPlatform', 'hammerBell', 'hammerDrum', 'platform', 'bell']) sim.bodies[n].setEnabled(false);
sim.setValve(true);
const DEG = Math.PI / 180;
let rel = 0;
const times = [];
while (sim.state.time < 20) {
  const evs = sim.step();
  for (const e of evs) if (e.type === 'release') { rel++; times.push(sim.state.time); }
}
const intervals = times.slice(1).map((t, i) => (t - times[i]).toFixed(1)).join(',');
console.log(`bob=${bd} releases=${rel} wheel=${(sim.state.wheelAngle / DEG).toFixed(0)} intervals=[${intervals}]`);

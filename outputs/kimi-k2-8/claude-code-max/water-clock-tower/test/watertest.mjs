// Does water torque drive the wheel at all? (anchor disabled)
import { createSim, L } from '../src/sim/mechanism.js';
const sim = await createSim();
sim.bodies.anchor.setEnabled(false);
sim.setValve(true);
const DEG = Math.PI / 180;
let last = -1;
while (sim.state.time < 6) {
  sim.step();
  const s = sim.state;
  if (s.time - last >= 0.5) {
    last = s.time;
    const w = [...s.water].reduce((a, b) => a + b, 0);
    console.log(`t=${s.time.toFixed(1)} wheel=${(s.wheelAngle / DEG).toFixed(1)}° ω=${s.wheelVel.toFixed(3)} water=${w.toFixed(1)}kg`);
  }
}

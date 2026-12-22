// 格叉与壶销的相对位置（相对枢轮轴心高度）
import RAPIER from '@dimforge/rapier3d-compat';
import { ClockSim } from '../src/sim.js';
import { FORK, SCOOP, WHEEL } from '../src/spec.js';
await RAPIER.init();
const s = new ClockSim(RAPIER), [T0, T1] = [+process.argv[2] || 0.7, +process.argv[3] || 1.4];
let n = 0;
while (s.time < T1) {
  s.step();
  if (s.time < T0 || ++n % 6) continue;
  const f = s.zAngle(s.fork), tip = [FORK.px - FORK.len * Math.cos(f), FORK.py - WHEEL.y - FORK.len * Math.sin(f)];
  const pins = s.scoops.map((c) => { const p = c.body.translation(), a = s.zAngle(c.body) + c.a0; return [c.i, p.x + SCOOP.armX * Math.cos(a), p.y - WHEEL.y + SCOOP.armX * Math.sin(a), (s.zAngle(c.body) - s.wheelAngle) * 57.3, c.water]; }).filter((q) => q[1] > 1.6 && Math.abs(q[2]) < 0.5);
  console.log(s.time.toFixed(3), 'w', (s.wheelAngle * 57.3).toFixed(1), 'fork', (f * 57.3).toFixed(1), 'tip', tip.map((q) => q.toFixed(3)).join(), 'pins', pins.map((q) => `#${q[0]}(${q[1].toFixed(3)},${q[2].toFixed(3)} d${q[3].toFixed(1)} ${q[4].toFixed(1)}kg)`).join(' '));
}

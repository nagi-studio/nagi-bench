// 木人手臂 / 机轮角度轨迹：bun tools/arms.mjs 起 止
import RAPIER from '@dimforge/rapier3d-compat';
import { ClockSim } from '../src/sim.js';
await RAPIER.init();
const s = new ClockSim(RAPIER), D = 57.3, T0 = +process.argv[2] || 5, T1 = +process.argv[3] || 10;
let n = 0;
const f = (x) => (x * D).toFixed(1);
while (s.time < T1) {
  s.step();
  const ev = s.drain().filter((e) => ['drum', 'bell', 'ring'].includes(e.type)).map((e) => e.type + e.k.toFixed(1)).join(' ');
  if (s.time > T0 && (++n % 24 === 0 || ev)) console.log(s.time.toFixed(2), 'jack', f(s.jack.rotation().y * 2), 'ring', f(s.zAngle(s.arm_ring)), 'drum', f(s.zAngle(s.arm_drum)), 'bell', f(s.zAngle(s.arm_bell)), '| bellbody', f(s.zAngle(s.bell)), 'hb', f(s.zAngle(s.handbell)), ev);
}

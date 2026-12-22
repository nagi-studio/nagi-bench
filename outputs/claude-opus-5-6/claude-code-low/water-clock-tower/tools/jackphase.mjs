// 求指定影片时刻报时轮的转角（弧度），用来让时辰牌“午”正对门洞
import RAPIER from '@dimforge/rapier3d-compat';
import { ClockSim } from '../src/sim.js';
import { Director } from '../src/director.js';
await RAPIER.init();
const s = new ClockSim(RAPIER), d = new Director(s);
for (const t of [20, 24, 26, 27.5, 29, 33]) { d.advance(t, 1e9); const q = s.jack.rotation(); console.log(t, (2 * Math.atan2(q.y, q.w)).toFixed(3)); }

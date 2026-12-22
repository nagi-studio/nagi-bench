// 无画面跑物理：每走一格一行（时刻 / 本格锁定时长 / 放行时壶内水量），以及敲击事件与总转角。
// 用法：bun tools/simtest.mjs [秒数] [逐帧起点] [逐帧终点]
import RAPIER from '@dimforge/rapier3d-compat';
import { ClockSim } from '../src/sim.js';
await RAPIER.init();
const s = new ClockSim(RAPIER);
const T = +process.argv[2] || 30, d0 = +process.argv[3] || -1, d1 = +process.argv[4] || -1;
const acc = {}, prev = {}, D = 180 / Math.PI;
const dirs = { wheel: [0, 0, 1], shaft: [0, 1, 0], jack: [0, 1, 0], globe: [0, -0.574, 0.819], armil: [0, 0.574, -0.819] };
let lastN = 0, n = 0, still = 0, maxDrops = 0, water = 0, line = [], peak = 0;
const hits = {};
const t0 = performance.now();
while (s.time < T) {
  s.step(); n++;
  for (const k in dirs) {
    const q = s[k].rotation(), a = 2 * Math.atan2(q.x * dirs[k][0] + q.y * dirs[k][1] + q.z * dirs[k][2], q.w);
    let d = a - (prev[k] ?? a); d -= Math.round(d / 2 / Math.PI) * 2 * Math.PI; acc[k] = (acc[k] || 0) + d; prev[k] = a;
  }
  if (s.time > 3) maxDrops = Math.max(maxDrops, 190 - s.free.length);
  const w = Math.abs(s.wheel.angvel().z), N = Math.floor(-acc.wheel * D / 10 + 0.4);
  peak = Math.max(peak, w);
  if (w < 0.03) { still++; water = s.scoops[(lastN % 36 + 36) % 36].water; }
  if (N > lastN) { line.push(`${s.time.toFixed(2)}(${(still / 240).toFixed(2)}s,${water.toFixed(1)}kg)`); lastN = N; still = 0; }
  for (const e of s.drain()) if (!['pawl', 'pin', 'lock'].includes(e.type)) (hits[e.type] ||= []).push(`${e.t.toFixed(2)}/${e.k.toFixed(1)}`);
  if (s.time >= d0 && s.time <= d1 && n % 6 === 0) {
    console.log(s.time.toFixed(3), 'wheel', (acc.wheel * D).toFixed(2), 'w', s.wheel.angvel().z.toFixed(2), 'fork', (s.zAngle(s.fork) * D).toFixed(1), 'beam', (s.zAngle(s.beam) * D).toFixed(1), 'hook', (s.zAngle(s.hook) * D).toFixed(1), 'pawl', (s.zAngle(s.pawl) * D).toFixed(1),
      'water', s.scoops.map((q) => q.water).filter((q) => q > 0).map((q) => q.toFixed(1)).join(' '));
  }
}
console.log('ms/s', ((performance.now() - t0) / T).toFixed(1), 'maxDrops', maxDrops, 'peak w', peak.toFixed(2));
console.log('steps', line.length, line.join(' '));
for (const k in hits) console.log(k, hits[k].join(' '));
console.log(Object.entries(acc).map(([k, x]) => k + ' ' + (x * D).toFixed(1)).join(', '));

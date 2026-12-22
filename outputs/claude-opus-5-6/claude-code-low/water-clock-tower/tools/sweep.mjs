// 参数扫描：参数组合写在 tools/sweep.json
import { readFileSync } from 'node:fs';
import RAPIER from '@dimforge/rapier3d-compat';
import * as spec from '../src/spec.js';
import { ClockSim } from '../src/sim.js';
await RAPIER.init();
const { T, axes } = JSON.parse(readFileSync(new URL('./sweep.json', import.meta.url), 'utf8'));
const [part, parts] = [+process.argv[2] || 0, +process.argv[3] || 1]; // 分片并行：sweep.mjs 片号 总片数
let idx = 0;
const run = () => {
  const s = new ClockSim(RAPIER);
  let last = 0, still = 0, tot = 0, prev = 0, good = 0, n = 0, t0 = 0, water = 0, w0 = [];
  const per = [], dw = [];
  while (s.time < T) {
    s.step();
    const a = s.wheelAngle * 57.29578; let d = a - prev; d -= Math.round(d / 360) * 360; tot -= d; prev = a;
    if (Math.abs(s.wheel.angvel().z) < 0.03) { still++; water = s.scoops[((last % 36) + 36) % 36].water; }
    if (tot / 10 - last > 0.6) { last++; n++; per.push(s.time - t0); t0 = s.time; dw.push(still / 240); w0.push(water); if (still > 48) good++; still = 0; }
  }
  const m = (a) => (a.reduce((x, y) => x + y, 0) / (a.length || 1)).toFixed(2);
  return `steps ${n} locked ${good} dwell ${m(dw)} (min ${Math.min(...dw).toFixed(2)}) period ${Math.min(...per.slice(2)).toFixed(2)}..${Math.max(...per.slice(2)).toFixed(2)} avg ${m(per)} trip ${m(w0)}kg`;
};
const rec = (i, label) => {
  if (i === axes.length) { if (idx++ % parts !== part) return; console.log(label.padEnd(46), run()); return; }
  const [k, vs] = axes[i], [o, f] = k.split('.');
  for (const v of vs) { spec[o][f] = v; rec(i + 1, `${label} ${k}=${v}`); }
};
rec(0, '');

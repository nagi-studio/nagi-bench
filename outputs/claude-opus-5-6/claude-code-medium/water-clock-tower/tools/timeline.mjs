// 不渲染,只推演"影片时刻 → 物理事件"对照表:bun tools/timeline.mjs [截止秒] [覆盖参数 k:v ...]
import { initPhysics, Machine, DT } from '../src/physics.js';
import { TUNE } from '../src/tune.js';
import { speedAt, PREROLL, Escapement, DURATION } from '../src/director.js';
const end = +(process.argv[2] || DURATION);
let pre = PREROLL;
for (const a of process.argv.slice(3)) { const [k, v] = a.split(':'); if (k === 'pre') pre = +v; else TUNE[k] = +v; }
await initPhysics();
const m = new Machine(), esc = new Escapement(), TICK = 1 / 120, d = 180 / Math.PI;
while (m.time < pre) m.step();
let film = 0, acc = 0, rate = speedAt(0, 1), step = -1;
const out = [];
while (film < end) {
  film += TICK; rate += (speedAt(film, esc.phase) - rate) * Math.min(1, TICK * 9); acc += TICK * rate;
  while (acc >= DT) {
    acc -= DT; m.step();
    for (const h of m.hits) if (!['tick', 'fork'].includes(h.kind)) out.push(`${film.toFixed(2)} ${h.kind} v${h.v.toFixed(1)} jack ${(m.angY(m.jack) * d).toFixed(1)}`);
    const w = m.angX(m.wheel) * d, n = Math.floor((w + 0.6) / 10);
    if (n > step) { step = n; out.push(`${film.toFixed(2)} step ${n}`); }
    if (film > 5) { const p = esc.phase; if (esc.update(m, film) !== p) out.push(`${film.toFixed(2)}    phase ${esc.phase}`); }
  }
}
console.log(out.join('\n'));

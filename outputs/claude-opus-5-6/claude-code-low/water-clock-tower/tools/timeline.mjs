// 离线核对影片节奏：慢动作各环节与敲击事件落在影片的哪一秒
import RAPIER from '@dimforge/rapier3d-compat';
import { ClockSim } from '../src/sim.js';
import { Director, FILM_END } from '../src/director.js';
await RAPIER.init();
const s = new ClockSim(RAPIER), d = new Director(s);
const j0 = s.jack.rotation().y * 2 * 57.3;
d.advance(FILM_END, 1e9);
const by = {};
for (const e of d.takeEvents()) (by[e.type] ||= []).push(e.film.toFixed(2) + (e.type === 'lock' || e.type === 'pawl' || e.type === 'pin' ? '' : '/' + e.k.toFixed(1)));
for (const k in by) console.log(k, by[k].join(' '));
console.log('slow-mo', Object.fromEntries(Object.entries(d.marks).map(([k, v]) => [k, +v.toFixed(2)])), 'sim', s.time.toFixed(2), 'jack', j0.toFixed(1), (s.jack.rotation().y * 2 * 57.3).toFixed(1));

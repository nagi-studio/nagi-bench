// 用 OfflineAudioContext 按真实物理事件渲染整段声音，检查峰值 / 响度 / 削波，并存 WAV 以便复听。
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import RAPIER from '@dimforge/rapier3d-compat';
import { ClockSim } from '../src/sim.js';
import { Director, FILM_END } from '../src/director.js';
await RAPIER.init();
const d = new Director(new ClockSim(RAPIER)), events = [];
for (let t = 0; t < FILM_END; t += 1 / 60) { d.advance(t, 1e9); for (const e of d.takeEvents()) events.push({ ...e, slow: d.scale }); }
const b = await chromium.launch({ executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 64, height: 36 } });
p.on('pageerror', (e) => console.log('[pageerror]', e.message));
await p.goto('file://' + resolve('dist/index.html') + '?t=0&prof');
await p.waitForFunction('window.__ready', null, { timeout: 60000 });
const r = await p.evaluate(async ({ events, END }) => {
  const sr = 32000, off = new OfflineAudioContext(2, sr * END, sr);
  let now = 0; // 让 Sound 以为自己处在影片时刻 now
  const ctx = new Proxy(off, { get: (o, k) => (k === 'currentTime' ? now : typeof o[k] === 'function' ? o[k].bind(o) : o[k]) });
  const s = new window.__sound(ctx); s.seek(0);
  for (now = 0; now < END; now += 0.1) {
    s.schedule(now);
    const near = now < 5 ? 0.1 : now < 28 ? 0.9 : 0.25;
    s.setWater(near * near * (now < 10.5 ? 0.2 : now < 17 ? 0.11 : 0.045));
  }
  for (const e of events) { now = e.film; s.hit(e, ['drum', 'bell', 'ring'].includes(e.type) ? (now > 21 && now < 30 ? 1 : 0.12) : now < 5 ? 0.1 : now < 21.5 ? 0.9 : now < 28 ? 0.45 : 0.25, e.slow); }
  const buf = await off.startRendering(), L = buf.getChannelData(0), out = []; let peak = 0, clip = 0;
  for (let i = 0; i < END; i++) { let p = 0, q = 0; for (let k = i * sr; k < Math.min(L.length, (i + 1) * sr); k++) { p = Math.max(p, Math.abs(L[k])); q += L[k] * L[k]; } peak = Math.max(peak, p); out.push(p.toFixed(2) + '/' + Math.sqrt(q / sr).toFixed(3)); }
  for (const x of L) if (Math.abs(x) > 0.87) clip++;
  const seg = (a, z) => { let m = 0; for (let k = a * sr + 1; k < z * sr; k++) m = Math.max(m, Math.abs(L[k] - L[k - 1])); return m.toFixed(2); };
  return { peak: peak.toFixed(3), nearLimit: clip, maxSlope: seg(0, END), perSec: out.join(' ') };
}, { events, END: FILM_END });
console.log(r);
await b.close();

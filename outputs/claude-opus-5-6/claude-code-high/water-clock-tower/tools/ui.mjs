// 交互检查：自动播放被拦截 -> 点按钮有声重来 -> 跳到片尾 -> 拖动 -> 重播
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
const b = await chromium.launch({ executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage', '--autoplay-policy=user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 400, height: 225 } });
const errs = []; const reqs = [];
p.on('pageerror', (e) => errs.push(e.stack)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('request', (r) => reqs.push(r.url().slice(0, 90)));
// 模拟浏览器的自动播放拦截：没有用户手势时 resume() 一直挂起
await p.addInitScript(() => {
  let ok = false; addEventListener('click', () => { ok = true; }, true);
  const P = AudioContext.prototype, res = BaseAudioContext.prototype.resume ?? P.resume, sus = P.suspend, C = AudioContext;
  window.AudioContext = class extends C { constructor(o) { super(o); this._b = !ok; if (!ok) sus.call(this); } get state() { return this._b ? 'suspended' : super.state; } resume() { if (!ok) return new Promise(() => {}); this._b = false; return res.call(this); } };
});
await p.goto('file://' + resolve('dist/index.html'));
await p.waitForFunction(() => window.__film, null, { timeout: 60000 });
await p.waitForTimeout(2500);
const st = () => p.evaluate(() => ({ t: +window.__film.t.toFixed(2), btn: document.querySelector('#sound').classList.contains('on'), end: document.querySelector('#end').classList.contains('on'), ev: window.__film.sim.events.length, audio: window.__film.audioState }));
console.log('auto', await st());
await p.click('#sound', { timeout: 20000 });
await p.waitForTimeout(3000); console.log('after click', await st());
await p.waitForFunction(() => window.__film.t >= 32.5, null, { timeout: 80000 }); console.log('end', await st());
await p.mouse.move(200, 100); await p.mouse.down(); await p.mouse.move(120, 90, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(400);
await p.evaluate(() => document.querySelector('#replay').click()); await p.waitForTimeout(1500); console.log('replay', await st());
console.log('errors', errs, 'requests', reqs); await b.close();

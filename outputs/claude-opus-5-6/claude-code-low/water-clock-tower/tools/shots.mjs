// 精确抽帧：直接以 file:// 打开 dist/index.html，逐时刻推进并截图。
// bun tools/shots.mjs 0,3,8 [输出目录] [宽x高]
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const times = (process.argv[2] || '0').split(',').map(Number), out = resolve(process.argv[3] || 'preview'), [width, height] = (process.argv[4] || '960x540').split('x').map(Number);
await mkdir(out, { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'] });
const p = await b.newPage({ viewport: { width, height } });
p.on('console', (m) => { if (!/GPU stall|swiftshader|AudioContext/i.test(m.text())) console.log('[console]', m.type(), m.text()); });
p.on('pageerror', (e) => console.log('[pageerror]', e.stack || e.message));
await p.goto('file://' + resolve('dist/index.html') + '?t=0' + (process.argv[5] || ''));
await p.waitForFunction('window.__ready', null, { timeout: 100000 });
const T0 = Date.now(), lap = (s) => console.log(s, ((Date.now() - T0) / 1000).toFixed(1) + 's');
for (const t of times) {
  await p.evaluate((x) => window.__seek(x), t); lap('seek ' + t);
  await p.screenshot({ path: `${out}/f${t.toFixed(1).padStart(4, '0')}.png`, timeout: 100000 }); lap('shot ' + t);
}
await b.close();

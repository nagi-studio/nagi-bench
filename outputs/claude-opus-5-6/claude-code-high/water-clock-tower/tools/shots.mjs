// 精确取景：bun tools/shots.mjs <输出目录> <t1,t2,...> [宽x高]
// 用 window.__film.seek 逐帧推进物理后截图。file:// 直开，顺带验证离线双击可用。
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const [out, ts, size = '960x540', q = ''] = process.argv.slice(2);
const [width, height] = size.split('x').map(Number);
await mkdir(out, { recursive: true });
const b = await chromium.launch({
  executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
});
const p = await b.newPage({ viewport: { width, height } });
p.on('console', (m) => { if (!/GPU stall/.test(m.text())) console.log('[' + m.type() + ']', m.text().slice(0, 900)); });
p.on('pageerror', (e) => console.log('[pageerror]', e.stack));
await p.goto('file://' + resolve('dist/index.html') + (q ? '?q=' + q : ''));
await p.waitForFunction(() => window.__film, null, { timeout: 60000 });
for (const t of ts.split(',').map(Number)) {
  const s0 = Date.now();
  await p.evaluate((x) => window.__film.seek(x), t);
  await p.screenshot({ path: `${out}/${t.toFixed(2).padStart(5, '0')}.png`, timeout: 120000 });
  if (process.env.V) console.log(t, Date.now() - s0, 'ms');
}
if (process.env.EV) console.log(await p.evaluate(() => window.__film.sim.events.map((e) => e.t.toFixed(3) + e.type).join(' ')));
await b.close();

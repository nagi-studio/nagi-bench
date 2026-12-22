// 精确跳到某些片中时刻截图:bun tools/shots.mjs 0,5,10 [输出目录] [宽x高] [并行数]
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const times = (process.argv[2] || '0').split(',').map(Number).sort((a, b) => a - b), out = resolve(process.argv[3] || 'preview');
const [width, height] = (process.argv[4] || '960x540').split('x').map(Number);
await mkdir(out, { recursive: true });
const job = async (list) => {
  const b = await chromium.launch({
    executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
  });
  const page = await b.newPage({ viewport: { width, height } });
  page.on('console', (m) => console.log('[console]', m.text()));
  page.on('pageerror', (e) => console.log('[pageerror]', e.stack));
  await page.goto('file://' + resolve('dist/index.html') + '#still');
  await page.waitForSelector('body.ready', { timeout: 170000 });
  for (const t of list) {
    await page.evaluate((q) => window.__film.seek(q), t);
    await page.waitForFunction(() => window.__film.settled, null, { timeout: 170000 });
    await page.waitForTimeout(1300);
    await page.screenshot({ path: `${out}/s${t.toFixed(1).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 86, timeout: 170000 });
  }
  await b.close();
};
const n = Number(process.argv[5] || 1); // 机器空闲时可调大以并行
await Promise.all(Array.from({ length: n }, (_, i) => job(times.filter((_, k) => Math.floor((k * n) / times.length) === i))));
console.log('done', times.join(' '));

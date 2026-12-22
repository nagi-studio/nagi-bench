// 真实播放测试:不跳转,记录帧率、片中时间是否跟得上真实时间,并按时截图
// bun tools/live.mjs 1.5,3.5,5 [输出目录] [宽x高]
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const times = (process.argv[2] || '2').split(',').map(Number), out = resolve(process.argv[3] || 'preview');
const [width, height] = (process.argv[4] || '960x540').split('x').map(Number);
await mkdir(out, { recursive: true });
const b = await chromium.launch({
  executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
});
const page = await b.newPage({ viewport: { width, height } });
page.on('console', (m) => console.log('[console]', m.text()));
page.on('pageerror', (e) => console.log('[pageerror]', e.stack));
let t0 = performance.now();
await page.goto('file://' + resolve('dist/index.html'));
await page.waitForSelector('body.ready', { timeout: 60000 });
console.log('load ms', Math.round(performance.now() - t0));
await page.evaluate(() => { window.__n = 0; const f = () => { window.__n++; requestAnimationFrame(f); }; f(); });
t0 = performance.now();
for (const t of times) {
  const wait = t * 1000 - (performance.now() - t0);
  if (wait > 0) await page.waitForTimeout(wait);
  await page.screenshot({ path: `${out}/live${String(t).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 86, timeout: 60000 });
  const s = await page.evaluate(() => [window.__film.t.toFixed(2), window.__n, window.__film.audio]);
  console.log('wall', ((performance.now() - t0) / 1000).toFixed(2), 'film', s[0], 'frames', s[1], s[2]);
}
await b.close();

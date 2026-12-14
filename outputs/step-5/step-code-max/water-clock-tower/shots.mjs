import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const browser = await chromium.launch({
  executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',
  chromiumSandbox: false,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
});
const out = process.argv[2] ?? 'preview4';
const times = (process.argv[3] ?? '0,5,10,15,20,25,30').split(',').map(Number);
await mkdir(out, { recursive: true });
for (const time of times) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 810 } });
  page.on('console', m => { if (m.type() === 'error') console.log(`[${time}s console.error] ${m.text()}`); });
  page.on('pageerror', e => console.log(`[${time}s pageerror] ${e.stack ?? e.message}`));
  const started = Date.now();
  await page.goto(`file:///workspace/dist/index.html?t=${time}&pause=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => window.__CLOCK_DEBUG__ !== undefined, null, { timeout: 120000 });
  await page.waitForTimeout(250);
  const file = `${out}/t${String(time).padStart(3, '0')}s.png`;
  await page.screenshot({ path: file, timeout: 120000 });
  const debug = await page.evaluate(() => window.__CLOCK_DEBUG__);
  console.log(`[shot] ${file} ${Date.now() - started}ms`, JSON.stringify(debug));
  await page.close();
}
await browser.close();

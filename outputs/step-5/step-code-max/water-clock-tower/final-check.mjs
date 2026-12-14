import { chromium } from 'playwright-core';
const browser = await chromium.launch({
  executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',
  chromiumSandbox: false,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
const errors = [];
const requests = [];
page.on('pageerror', e => errors.push(e.stack ?? e.message));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('request', r => requests.push(r.url()));
await page.goto('file:///workspace/dist/index.html', { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => window.__CLOCK_DEBUG__ !== undefined, null, { timeout: 120000 });
await page.waitForTimeout(31000);
const result = await page.evaluate(() => ({
  clock: window.__CLOCK_DEBUG__,
  visual: window.__VISUAL_DEBUG__(),
  title: document.title,
  caption: document.querySelector('#caption')?.textContent,
  timeline: document.querySelector('#timelineFill')?.style.width,
  resources: performance.getEntriesByType('resource').map(entry => entry.name),
}));
console.log(JSON.stringify({ result, errors, requests }, null, 2));
await page.screenshot({ path: '/workspace/final-playback.png', timeout: 120000 });
await browser.close();

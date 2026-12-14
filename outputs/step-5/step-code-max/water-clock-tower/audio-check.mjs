import { chromium } from 'playwright-core';
const browser = await chromium.launch({
  executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',
  chromiumSandbox: false,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto('file:///workspace/dist/index.html', { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => window.__CLOCK_DEBUG__ !== undefined, null, { timeout: 120000 });
await page.click('#soundToggle');
await page.waitForTimeout(2500);
const on = await page.evaluate(() => ({ audio: window.__AUDIO_DEBUG__(), text: document.querySelector('#soundText').textContent, className: document.querySelector('#soundToggle').className }));
await page.click('#soundToggle');
await page.waitForTimeout(500);
const off = await page.evaluate(() => ({ audio: window.__AUDIO_DEBUG__(), text: document.querySelector('#soundText').textContent, className: document.querySelector('#soundToggle').className }));
console.log(JSON.stringify({ on, off, errors }, null, 2));
await browser.close();

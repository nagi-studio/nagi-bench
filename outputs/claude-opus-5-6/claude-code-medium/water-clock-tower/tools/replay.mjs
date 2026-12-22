// 交互自检(小画面):自动播放受限时的提示、点击开声、播完重看、重播后物理是否逐事件一致
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
const b = await chromium.launch({
  executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'],
});
const page = await b.newPage({ viewport: { width: 320, height: 180 } });
let errors = 0;
page.on('pageerror', (e) => { errors++; console.log('[pageerror]', e.stack); });
await page.goto('file://' + resolve('dist/index.html'));
await page.waitForSelector('body.ready', { timeout: 120000 });
const st = () => page.evaluate(() => ({ t: +window.__film.t.toFixed(2), audio: window.__film.audio, hint: document.getElementById('hint').className, end: document.getElementById('end').className }));
await page.waitForTimeout(1500); console.log('before click', JSON.stringify(await st()));
await page.mouse.click(160, 60); await page.waitForTimeout(1200); console.log('after click', JSON.stringify(await st()));
const log = () => page.evaluate(() => { window.__film.seek(12); const a = JSON.stringify(window.__film.machine.log); window.__film.seek(0.1); window.__film.seek(12); return [a === JSON.stringify(window.__film.machine.log), window.__film.machine.log.length]; });
console.log('replay identical, events:', JSON.stringify(await log()));
await page.evaluate(() => window.__film.seek(35.1)); await page.waitForTimeout(2500); console.log('at end', JSON.stringify(await st()));
await page.waitForSelector('#end.on', { timeout: 40000 }); await page.click('#again', { timeout: 20000 }); await page.waitForFunction(() => window.__film.t > 0.5 && window.__film.t < 20, null, { timeout: 40000 }); console.log('after again', JSON.stringify(await st()));
console.log('page errors', errors);
await b.close();

// 离线渲染整条音轨并报告每秒峰值/响度(dB RMS):bun tools/audio.mjs
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
const b = await chromium.launch({
  executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'],
});
const page = await b.newPage({ viewport: { width: 320, height: 180 } });
page.on('pageerror', (e) => console.log('[pageerror]', e.stack));
await page.goto('file://' + resolve('dist/index.html') + '#still');
await page.waitForSelector('body.ready', { timeout: 60000 });
const r = await page.evaluate(async () => { window.__film.seek(35); return { log: window.__film.machine.log.filter((x) => x[1] !== 'tick'), mix: await window.__film.mixdown() }; });
console.log(r.log.map((x) => x.join(' ')).join(' | '));
console.log(r.mix.map((x) => `${x[0]}s peak ${x[1]} rms ${x[2]}`).join('\n'));
console.log('max peak', Math.max(...r.mix.map((x) => x[1])));
await b.close();

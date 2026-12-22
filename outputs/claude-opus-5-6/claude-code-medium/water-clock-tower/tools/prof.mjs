// 性能剖析:载入各阶段耗时、单帧渲染耗时、1 秒物理耗时
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
const b = await chromium.launch({
  executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'],
});
const page = await b.newPage({ viewport: { width: 1280, height: 720 } });
page.on('pageerror', (e) => console.log('[pageerror]', e.stack));
page.on('console', (m) => console.log(m.text()));
await page.goto('file://' + resolve('dist/index.html') + '#still');
await page.waitForSelector('body.ready', { timeout: 90000 });
console.log(JSON.stringify(await page.evaluate(() => window.__film.bench())));
await b.close();

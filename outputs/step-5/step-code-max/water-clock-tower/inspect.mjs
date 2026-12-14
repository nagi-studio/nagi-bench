import { chromium } from 'playwright-core';
const browser = await chromium.launch({
  executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell',
  chromiumSandbox: false,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on('console', m => console.log('console', m.type(), m.text()));
page.on('pageerror', e => console.log('pageerror', e.message, String(e), e.stack));
page.on('requestfailed', r => console.log('failed', r.url(), r.failure()));
await page.goto(process.env.URL ?? 'file:///workspace/dist/index.html', { waitUntil: 'load', timeout: 120000 });
console.log('loaded');
await page.waitForTimeout(12000);
console.log(await page.evaluate(() => ({
  ready: document.readyState,
  bodyText: document.body.innerText.slice(0, 500),
  centerElement: document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.outerHTML.slice(0, 200),
  masthead: getComputedStyle(document.querySelector('.masthead')).opacity,
  canvas: document.querySelector('canvas')?.toDataURL('image/png').slice(0, 80),
  loading: document.querySelector('#loading')?.className,
  error: document.querySelector('#error')?.textContent,
  hidden: document.querySelector('#error')?.hidden,
  debug: window.__CLOCK_DEBUG__,
  visual: window.__VISUAL_DEBUG__?.(),
  pixel: window.__PIXEL_DEBUG__,
  canvas: [document.querySelector('canvas')?.width, document.querySelector('canvas')?.height],
})));
const shotStart = Date.now();
await page.screenshot({ path: '/workspace/inspect.png', timeout: 120000 });
console.log('screenshotMs', Date.now() - shotStart);
await browser.close();

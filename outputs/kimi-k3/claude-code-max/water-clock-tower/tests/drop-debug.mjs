// tests/drop-debug.mjs — trace droplet trajectories in the headless page.
//   bun tests/drop-debug.mjs
import { chromium } from "playwright-core";
import { readFile } from "node:fs/promises";
import { extname, join, resolve, normalize } from "node:path";

const BROWSER = "/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell";
const ORIGIN = "http://preview.local";
const root = resolve("dist");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css" };

const browser = await chromium.launch({
  executablePath: BROWSER, chromiumSandbox: false,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist",
    "--disable-dev-shm-usage", "--autoplay-policy=no-user-gesture-required"],
});
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
page.on("pageerror", (e) => console.log(`[pageerror] ${e.message}`));
await page.route("**/*", async (route) => {
  const url = new URL(route.request().url());
  if (url.origin !== ORIGIN) return route.abort();
  let path = normalize(decodeURIComponent(url.pathname));
  if (path.endsWith("/")) path += "index.html";
  try {
    await route.fulfill({ status: 200, body: await readFile(join(root, path)), contentType: TYPES[extname(path).toLowerCase()] ?? "application/octet-stream" });
  } catch { await route.fulfill({ status: 404, body: "nf" }); }
});
await page.goto(`${ORIGIN}/`, { waitUntil: "load" });
await page.waitForFunction(() => window.__sim, { timeout: 30000 });

// trace every droplet from birth to death
await page.evaluate(() => {
  const m = window.__sim;
  const seen = new Map();
  window.__trace = [];
  const origStep = m.step;
  let wrappedSteps = 0;
  m.step = function () {
    origStep.call(m);
    wrappedSteps++;
    for (const d of m.drops) {
      if (!seen.has(d)) seen.set(d, { born: m.simTime, x0: d.body.translation().x });
    }
    if (wrappedSteps % 12 === 0) {
      const ys = m.drops.map(d => d.body.translation().y);
      window.__trace.push({ t: +m.simTime.toFixed(2), n: m.drops.length, maxY: ys.length ? +Math.max(...ys).toFixed(2) : null });
    }
  };
});
await page.waitForTimeout(25000);
const trace = await page.evaluate(() => window.__trace.slice(-40));
console.log(JSON.stringify(trace, null, 0));
// where are the drops right now?
const sample = await page.evaluate(() => {
  const m = window.__sim;
  return m.drops.slice(0, 20).map(d => {
    const p = d.body.translation();
    return [+p.x.toFixed(2), +p.y.toFixed(2), +p.z.toFixed(2)];
  });
});
console.log("drop positions:", JSON.stringify(sample));
await browser.close();

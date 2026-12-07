// tests/jack-debug.mjs — trace jack carriage z over a cam cycle.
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
const page = await browser.newPage({ viewport: { width: 320, height: 180 } });
page.on("pageerror", (e) => console.log(`[pageerror] ${e.message}`));
page.on("console", (m) => { if (/BELL|peg/.test(m.text())) console.log(`[pg] ${m.text()}`); });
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

const rows = await page.evaluate(() => {
  const m = window.__sim;
  const out = [];
  let lastZ = 0.9;
  for (let i = 0; i < 60 * 45; i++) {
    m.step();
    const z = m.bodies.jack.translation().z;
    if (Math.abs(z - lastZ) > 0.03 || (i % 120 === 0)) {
      out.push({ t: +m.simTime.toFixed(2), z: +z.toFixed(3) });
      lastZ = z;
    }
  }
  return out;
});
for (const r of rows) console.log(`t=${r.t} jackZ=${r.z}`);
await browser.close();

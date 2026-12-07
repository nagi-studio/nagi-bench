// tests/drivetrain.mjs — verify shaft/globe/armillary actually rotate (gear constraints).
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

const out = await page.evaluate(() => {
  const m = window.__sim;
  const yaw = (b) => { const q = b.rotation(); return 2 * Math.atan2(q.y, q.w) * 180 / Math.PI; };
  const rec = [];
  for (let s = 0; s < 8; s++) {
    for (let i = 0; i < 120; i++) m.step();
    rec.push({
      t: +m.simTime.toFixed(1),
      wheel: +(2 * Math.atan2(m.bodies.wheel.rotation().z, m.bodies.wheel.rotation().w) * 180 / Math.PI).toFixed(1),
      shaftYaw: +yaw(m.bodies.shaft).toFixed(1),
      shaftW: +m.bodies.shaft.angvel().y.toFixed(3),
      globeW: +m.bodies.globe.angvel().y.toFixed(3),
    });
  }
  return rec;
});
for (const r of out) console.log(JSON.stringify(r));
await browser.close();

// tests/cup-dump.mjs — dump world positions of cup colliders and key bodies.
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
  const cups = [];
  m.world.forEachCollider((c) => {
    const t = m.tags.get(c.handle);
    if (t === 'cup') {
      const p = c.translation();
      const q = c.rotation();
      cups.push({
        x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2),
        qz: +(2 * Math.atan2(q.z, q.w) * 180 / Math.PI).toFixed(1),
      });
    }
  });
  // wheel body rotation
  const wq = m.bodies.wheel.rotation();
  const wang = 2 * Math.atan2(wq.z, wq.w) * 180 / Math.PI;
  // spout
  return { wang: +wang.toFixed(2), nCups: cups.length, cups: cups.slice(0, 12), spout: m.DIMS.spoutTip };
});
console.log("wheel angle:", out.wang, "spout:", JSON.stringify(out.spout));
console.log("cup colliders (world):");
for (const c of out.cups) console.log(`  (${c.x}, ${c.y}, ${c.z}) rot=${c.qz}°`);
await browser.close();

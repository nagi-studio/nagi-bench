// tests/narrow-debug.mjs — exact narrow-phase contact check on pawl tips.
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

const rows = await page.evaluate(() => {
  const m = window.__sim;
  const world = m.world;
  const colliders = [];
  world.forEachCollider((c) => colliders.push(c));
  const out = [];
  for (let i = 0; i < 200; i++) {
    m.step();
    if (i % 40 === 0) {
      // find exact narrow-phase contacts involving any pawlTip
      const info = [];
      for (const c of colliders) {
        const t = m.tags.get(c.handle);
        if (!t || !t.startsWith('pawlTip')) continue;
        for (const o of colliders) {
          if (o.handle === c.handle) continue;
          world.contactPair(c, o, (manifold) => {
            const n = manifold.numContacts();
            if (n > 0) {
              let d = 99;
              for (let k = 0; k < n; k++) d = Math.min(d, manifold.contactDist(k));
              info.push(`${t}x${m.tags.get(o.handle) ?? 'h' + o.handle}:n${n}:d${d.toFixed(3)}`);
            }
          });
        }
      }
      const wq = m.bodies.wheel.rotation();
      out.push({ t: +m.simTime.toFixed(1), wheel: +(2 * Math.atan2(wq.z, wq.w) * 180 / Math.PI).toFixed(1), info });
    }
  }
  return out;
});
for (const r of rows) console.log(`t=${r.t} wheel=${r.wheel} :: ${r.info.join(" | ") || "no-tip-contacts"}`);
await browser.close();

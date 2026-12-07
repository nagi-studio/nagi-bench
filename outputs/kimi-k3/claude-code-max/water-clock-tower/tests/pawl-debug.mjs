// tests/pawl-debug.mjs — is the pawl tip actually touching pins?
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
page.on("console", (m) => console.log(`[pg] ${m.text()}`));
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
  // collect colliders of interest
  let tip0 = null, tip1 = null;
  const pins = [];
  world.forEachCollider((c) => {
    const t = m.tags.get(c.handle);
    if (t === 'pawlTip0') tip0 = c;
    if (t === 'pawlTip1') tip1 = c;
    if (t === 'pin') pins.push(c);
  });
  const out = [];
  const ang = (body) => {
    const q = body.rotation();
    return +(2 * Math.atan2(q.z, q.w) * 180 / Math.PI).toFixed(1);
  };
  for (let i = 0; i < 240; i++) {
    m.step();
    if (i % 12 === 0) {
      // check contact of tips with any pin
      const contactInfo = (tip) => {
        if (!tip) return 'none';
        let best = 'no';
        world.contactPairsWith(tip, (other) => {
          const t = m.tags.get(other.handle);
          best = 'touch:' + t;
        });
        return best;
      };
      const tp0 = tip0.translation(), tp1 = tip1.translation();
      out.push({
        t: +m.simTime.toFixed(2),
        wheel: ang(m.bodies.wheel),
        p0: ang(m.bodies.pawls[0]), p1: ang(m.bodies.pawls[1]),
        c0: contactInfo(tip0), c1: contactInfo(tip1),
        tip0pos: [+tp0.x.toFixed(2), +tp0.y.toFixed(2), +tp0.z.toFixed(2)],
        tip1pos: [+tp1.x.toFixed(2), +tp1.y.toFixed(2), +tp1.z.toFixed(2)],
      });
    }
  }
  return out;
});
for (const r of rows) {
  console.log(`t=${r.t} wheel=${r.wheel} p0=${r.p0} p1=${r.p1} tip0contact=${r.c0} tip1contact=${r.c1} tip0pos=${r.tip0pos} tip1pos=${r.tip1pos}`);
}
await browser.close();

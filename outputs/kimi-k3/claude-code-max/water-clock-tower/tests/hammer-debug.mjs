// tests/hammer-debug.mjs — trace hammer swing and head-to-bell distance.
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
page.on("console", (m) => { if (m.text().includes('BELL')) console.log(`[pg] ${m.text()}`); });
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
  for (let i = 0; i < 60 * 14; i++) m.step();   // ff near a cam event
  const out = [];
  const headLocal = { x: 0, y: -0.34, z: 0.07 };
  for (let i = 0; i < 60 * 6; i++) {
    m.step();
    if (i % 6 === 0) {
      const q = m.bodies.hammer.rotation();
      const ang = 2 * Math.atan2(q.x, q.w) * 180 / Math.PI;
      // head world
      const hp = m.bodies.hammer.translation();
      const hw = { x: hp.x, y: hp.y, z: hp.z };
      // rotate headLocal by q
      const { x: qx, y: qy, z: qz, w: qw } = q;
      const v = headLocal;
      const tx = 2 * (qy * v.z - qz * v.y), ty = 2 * (qz * v.x - qx * v.z), tz = 2 * (qx * v.y - qy * v.x);
      const wx = qw * tx + qy * v.z - qz * v.y, wy = qw * ty + qz * v.x - qx * v.z, wz = qw * tz + qx * v.y - qy * v.x;
      const hx = v.x + wx, hy = v.y + wy, hz = v.z + wz;
      const head = { x: hw.x + hx, y: hw.y + hy, z: hw.z + hz };
      const bp = m.bodies.bell.translation();
      const bellLip = { x: bp.x, y: bp.y - 0.52, z: bp.z };
      const d = Math.hypot(head.x - bellLip.x, head.y - bellLip.y, head.z - bellLip.z);
      out.push({ t: +m.simTime.toFixed(2), ang: +ang.toFixed(1), head: [+head.x.toFixed(2), +head.y.toFixed(2), +head.z.toFixed(2)], d: +d.toFixed(3) });
    }
  }
  return out;
});
for (const r of rows) console.log(`t=${r.t} hammer=${r.ang}° head=(${r.head}) distToBell=${r.d}`);
await browser.close();

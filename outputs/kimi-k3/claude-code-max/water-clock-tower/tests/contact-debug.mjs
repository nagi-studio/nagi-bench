// tests/contact-debug.mjs — follow one droplet step by step; report what it touches.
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
  const R = m.RAPIER;
  // fast-forward a little so the machine settles
  for (let i = 0; i < 120; i++) m.step();
  // manually spawn one probe drop at the spout and trace it
  const tip = m.DIMS.spoutTip;
  const world = m.world;
  const b = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(tip.x, tip.y, tip.z).setLinvel(0, -0.5, 0).setCcdEnabled(true));
  const c = R.ColliderDesc.ball(0.062).setDensity(100).setCollisionGroups(((0x008 << 16) | 0x002 | 0x001 | 0x008) >>> 0);
  const col = world.createCollider(c, b);
  const frames = [];
  for (let i = 0; i < 200; i++) {
    m.step();
    if (i % 6 === 0) {
      const p = b.translation();
      // what colliders are within 0.12 of the probe?
      const near = [];
      world.intersectionsWithPoint(p, (cc) => {
        if (cc.handle !== col.handle) near.push(m.tags.get(cc.handle) ?? ('h' + cc.handle));
        return true;
      }, undefined, undefined, undefined, undefined, undefined);
      frames.push({ i, x: +p.x.toFixed(3), y: +p.y.toFixed(3), z: +p.z.toFixed(3), near });
      if (p.y < 0.5) break;
    }
  }
  // also dump the current wheel rotation and one cup's world transform
  const wq = m.bodies.wheel.rotation();
  const wang = 2 * Math.atan2(wq.z, wq.w) * 180 / Math.PI;
  return { frames, wang: +wang.toFixed(2) };
});
console.log("wheel angle:", out.wang);
for (const f of out.frames) console.log(`i=${f.i} p=(${f.x}, ${f.y}, ${f.z}) near=[${f.near.join(",")}]`);
await browser.close();

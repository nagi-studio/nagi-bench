// tests/shot.mjs — screenshot with arbitrary query params.
//   bun tests/shot.mjs "ff=2&cam=1.8,4.7,2.2,0.8,4.2,0" out.png [waitSec]
import { chromium } from "playwright-core";
import { readFile } from "node:fs/promises";
import { extname, join, resolve, normalize } from "node:path";

const BROWSER = "/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell";
const ORIGIN = "http://preview.local";
const root = resolve("dist");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css" };
let cfg = {};
try { cfg = JSON.parse(await readFile("tests/shot-params.json", "utf8")); } catch {}
const query = process.argv[2] ? process.argv[2].replaceAll(",", "&") : (cfg.query ?? "");
const outFile = process.argv[3] ?? cfg.out ?? "shots/debug.png";
const waitSec = Number(process.argv[4] ?? cfg.wait ?? 2);

const browser = await chromium.launch({
  executablePath: BROWSER, chromiumSandbox: false,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist",
    "--disable-dev-shm-usage", "--autoplay-policy=no-user-gesture-required"],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on("pageerror", (e) => console.log(`[pageerror] ${e.message}`));
page.on("console", (m) => { if (m.type() === "error") console.log(`[console.error] ${m.text()}`); });
await page.route("**/*", async (route) => {
  const url = new URL(route.request().url());
  if (url.origin !== ORIGIN) return route.abort();
  let path = normalize(decodeURIComponent(url.pathname));
  if (path.endsWith("/")) path += "index.html";
  try {
    await route.fulfill({ status: 200, body: await readFile(join(root, path)), contentType: TYPES[extname(path).toLowerCase()] ?? "application/octet-stream" });
  } catch { await route.fulfill({ status: 404, body: "nf" }); }
});
await page.goto(`${ORIGIN}/${query ? "?" + query : ""}`, { waitUntil: "load" });
await page.waitForTimeout(waitSec * 1000);
await page.screenshot({ path: outFile, timeout: 120000 });
console.log("saved", outFile);
await browser.close();

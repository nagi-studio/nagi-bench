// 软件渲染下的单帧耗时与三角形数：bun tools/perf.mjs [宽x高]
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
const [width, height] = (process.argv[2] || '960x540').split('x').map(Number);
const b = await chromium.launch({ executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'] });
const p = await b.newPage({ viewport: { width, height } });
p.on('pageerror', (e) => console.log('[pageerror]', e.message));
await p.goto('file://' + resolve('dist/index.html') + '?t=13');
await p.waitForFunction('window.__ready', null, { timeout: 60000 });
console.log(JSON.stringify(await p.evaluate(() => {
  const { renderer, scene, camera, sun } = window.__dbg, gl = renderer.getContext(), px = new Uint8Array(4), out = {};
  const time = (n) => { const t = performance.now(); renderer.render(scene, camera); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); out[n] = +((performance.now() - t) / 1000).toFixed(2); };
  time('warm'); time('full'); out.tris = renderer.info.render.triangles; out.calls = renderer.info.render.calls; out.programs = renderer.info.programs.map((q) => q.name + ':' + q.usedTimes);
  renderer.shadowMap.autoUpdate = false; time('noShadowPass'); out.trisMain = renderer.info.render.triangles;
  sun.castShadow = false; time('compile'); time('noShadowAtAll');
  const list = []; scene.traverse((m) => { if (m.isMesh) list.push([Math.round((m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3) * (m.isInstancedMesh ? m.count : 1), m.parent.name || '', m.material.color?.getHexString()]); });
  out.top = list.sort((a, b) => b[0] - a[0]).slice(0, 12).map((q) => q.join(' '));
  return out;
}), null, 1));
await b.close();

// 首帧编译剖析：逐材质首次绘制耗时（软件渲染）
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
const b = await chromium.launch({ executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'] });
const p = await b.newPage({ viewport: { width: 960, height: 540 } });
p.on('pageerror', (e) => console.log('[pageerror]', e.message));
const t0 = Date.now();
await p.goto('file://' + resolve('dist/index.html') + '?t=0&prof');
await p.waitForFunction('window.__ready', null, { timeout: 60000 });
console.log('ready', (Date.now() - t0) / 1000);
console.log(await p.evaluate(() => {
  const { renderer, scene, camera, sun } = window.__dbg, gl = renderer.getContext(), px = new Uint8Array(4), rows = [];
  const meshes = []; scene.traverse((m) => { if (m.isMesh) meshes.push(m); });
  for (const m of meshes) m.layers.set(3);
  const shot = (label) => { const t = performance.now(); renderer.render(scene, camera); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); rows.push([performance.now() - t, label]); };
  shot('empty');
  const seen = new Set();
  sun.castShadow = true;
  for (const m of meshes) { const k = m.material.uuid + m.isInstancedMesh + m.receiveShadow; if (seen.has(k)) continue; seen.add(k); m.layers.set(0); m.frustumCulled = false; shot((m.material.type || '') + ' ' + (m.material.color?.getHexString() ?? 'sky') + (m.material.map ? ' map' : '') + (m.isInstancedMesh ? ' inst' : '') + (m.receiveShadow ? '' : ' norecv')); m.layers.set(3); }
  const sum = rows.reduce((a, r) => a + r[0], 0);
  return 'total ' + (sum / 1000).toFixed(1) + 's\n' + rows.sort((a, b) => b[0] - a[0]).slice(0, 34).map((r) => (r[0] / 1000).toFixed(2) + ' ' + r[1]).join('\n');
}));
await b.close();

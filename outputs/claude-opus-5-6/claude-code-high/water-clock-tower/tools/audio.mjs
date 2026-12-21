// 离线渲染音轨 -> shots/audio.wav，并打印每秒峰值/RMS
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
const b = await chromium.launch({ executablePath: '/opt/agentbench/browser/chromium_headless_shell-1228/chrome-linux/headless_shell', chromiumSandbox: false,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'] });
const p = await b.newPage({ viewport: { width: 320, height: 180 } });
p.on('pageerror', (e) => console.log(e.stack));
await p.goto('file://' + resolve('dist/index.html'));
await p.waitForFunction(() => window.__film, null, { timeout: 60000 });
const r = await p.evaluate(async () => {
  const buf = await window.__film.renderAudio(34), L = buf.getChannelData(0), R = buf.getChannelData(1), sr = buf.sampleRate, rows = [];
  for (let s = 0; s < 34; s++) { let m = 0, q = 0; for (let i = s * sr; i < (s + 1) * sr; i++) { m = Math.max(m, Math.abs(L[i]), Math.abs(R[i])); q += L[i] * L[i] + R[i] * R[i]; } rows.push(`${s}s ${m.toFixed(2)}/${(10 * Math.log10(q / sr / 2 + 1e-9)).toFixed(0)}dB`); }
  const o = new Int16Array(L.length * 2); for (let i = 0; i < L.length; i++) { o[2 * i] = Math.max(-1, Math.min(1, L[i])) * 32767; o[2 * i + 1] = Math.max(-1, Math.min(1, R[i])) * 32767; }
  const u = new Uint8Array(o.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768));
  return { rows, b64: btoa(s), ev: window.__film.sim.events.length };
});
const d = Buffer.from(r.b64, 'base64'), h = Buffer.alloc(44);
h.write('RIFF', 0); h.writeUInt32LE(36 + d.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(44100, 24); h.writeUInt32LE(176400, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(d.length, 40);
writeFileSync('shots/audio.wav', Buffer.concat([h, d]));
console.log(r.rows.join('  '));
await b.close();

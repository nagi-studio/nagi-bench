// 多进程取景：bun tools/sheet.mjs <名字> <t1,t2,...|起:止:步> [宽x高]，之后用 tools/tile.py 拼图
import { spawn } from 'node:child_process';
import { rmSync } from 'node:fs';
const [name, ts, size = '640x360'] = process.argv.slice(2);
const dir = `shots/${name}`; rmSync(dir, { recursive: true, force: true });
const all = ts.includes(':') ? (() => { const [a, b, s] = ts.split(':').map(Number), r = []; for (let t = a; t <= b + 1e-6; t += s) r.push(+t.toFixed(3)); return r; })() : ts.split(',').map(Number);
const P = Math.min(3, all.length), per = Math.ceil(all.length / P);
await Promise.all(Array.from({ length: P }, (_, i) => all.slice(i * per, (i + 1) * per)).filter((x) => x.length)
  .map((x) => new Promise((r) => spawn('bun', ['tools/shots.mjs', dir, x.join(','), size], { stdio: 'inherit' }).on('exit', r))));

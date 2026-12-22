/**
 * 浏览器冒烟测试入口（先 npm run build）：node scripts/smoke.mjs ui+bomb map guns+people
 * 每个参数是一个独立浏览器进程，+ 连接的组在同一页面内顺序执行。路径可用环境变量 PW / CHROME 覆盖。
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';

const root = `${homedir()}/.cache/ms-playwright`;
const findChrome = () => {
  for (const d of existsSync(root) ? readdirSync(root).filter(x => x.startsWith('chromium_headless_shell')).sort().reverse() : [])
    for (const s of readdirSync(`${root}/${d}`)) { const p = `${root}/${d}/${s}/chrome-headless-shell`; if (existsSync(p)) return p; }
  return '';
};
const env = {
  ...process.env, OUT: process.env.OUT ?? 'node_modules/.shots',
  PW: process.env.PW ?? '/opt/agentbench/tools/node/node_modules/playwright-core', CHROME: process.env.CHROME ?? findChrome(),
};
mkdirSync(env.OUT, { recursive: true });
const t0 = Date.now();
const codes = await Promise.all(process.argv.slice(2).map((g, i) => new Promise(done => {
  let out = '';
  const p = spawn(process.execPath, ['scripts/shots.mjs', String(4310 + i), ...g.split('+')], { env, timeout: 115000 });
  p.stdout.on('data', d => { out += d; }); p.stderr.on('data', d => { out += d; });
  p.on('close', code => { const c = out.includes('控制台无报错') ? code : 'TIMEOUT'; console.log(`== ${g} (exit ${c}, ${((Date.now() - t0) / 1000).toFixed(0)}s)\n${out}`); done(c); });
})));
process.exit(codes.some(c => c !== 0) ? 1 : 0);

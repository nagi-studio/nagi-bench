import { build } from 'vite';
import { spawn } from 'node:child_process';

const outDir = 'node_modules/.simtest';
await build({
  configFile: false,
  logLevel: 'warn',
  build: { ssr: 'scripts/simtest.ts', outDir, emptyOutDir: true },
});
// 各组互不依赖，分进程并行
const run = part => new Promise(done => {
  let out = '';
  const p = spawn(process.execPath, [`${outDir}/simtest.js`, part]);
  p.stdout.on('data', d => { out += d; });
  p.stderr.on('data', d => { out += d; });
  p.on('close', code => { console.log(out); done(code ?? 1); });
});
const codes = await Promise.all(['rules', 'match', 'pistol', 'rifle'].map(run));
process.exit(codes.some(c => c !== 0) ? 1 : 0);

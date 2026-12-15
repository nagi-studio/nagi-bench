import { readFileSync } from 'node:fs';
let src=readFileSync('scripts/probe-4bar.mjs','utf8');
src=src.slice(0, src.indexOf('const v=run('));
src += `\nconst r=run({verbose:true,I:45,wdamp:0.4,m:5.8,seconds:10}); console.log(r.log.join('\\n'));\n`;
await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));

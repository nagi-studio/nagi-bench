import { readFileSync } from 'node:fs';
let src=readFileSync('scripts/probe-4bar.mjs','utf8');
src=src.slice(0, src.indexOf('const v=run('));
src += `\nfor (const cfg of [{I:45,wdamp:0.4,m:5.8,drainRate:4},{I:45,wdamp:0.4,m:5.8,drainRate:8},{I:80,wdamp:0.5,m:5.8,drainRate:5}]) { const r=run({...cfg,seconds:10,verbose:false}); console.log(JSON.stringify(cfg),'ticks',r.ticks,'mean',r.mean.toFixed(2),'sd',r.sd.toFixed(2),'min',r.min.toFixed(2),'max',r.max.toFixed(2),'gaps',r.gaps.slice(0,10).map(g=>g.toFixed(2)).join(','),'final',r.finalTheta.toFixed(2)); }\n`;
await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));

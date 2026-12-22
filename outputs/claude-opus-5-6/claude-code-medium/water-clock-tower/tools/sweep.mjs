// 并行比较几组参数:bun tools/sweep.mjs 30 "flow:10 wheelDamp:11" "flow:10 wheelDamp:16"
const [T, ...sets] = process.argv.slice(2);
const run = async (s) => {
  const p = Bun.spawn(['bun', 'tools/sim.mjs', T, '9999', ...s.split(' ').filter(Boolean)], { stdout: 'pipe' });
  const txt = await new Response(p.stdout).text(), L = txt.split('\n');
  const ticks = L.filter((x) => x.startsWith('T')).map((x) => ({ t: +x.slice(1).split(' ')[0], w: +x.match(/w=([-\d.]+)/)[1], r: +x.match(/recoil=([\d.]+)/)[1] }));
  const steps = [];
  for (const k of ticks) { const n = Math.round(k.w / 10); if (Math.abs(k.w - n * 10) < 0.9 && !steps.some((q) => q.n === n)) steps.push({ n, t: k.t }); }
  const gaps = steps.slice(1).map((q, i) => ((q.t - steps[i].t) / (q.n - steps[i].n)).toFixed(2));
  const hits = L.filter((x) => /ling|gu |zhong/.test(x)).map((x) => x.trim().replace(/ v=[\d.]+/, '').replace('jack=', '@'));
  return `== ${s}\n steps ${steps.length} (last ${steps.at(-1)?.n}) gaps ${gaps.join(' ')}\n maxRecoil ${Math.max(...ticks.map((k) => k.r))}\n ${hits.join(' | ')}\n ${L.find((x) => x.startsWith('ms/'))}`;
};
console.log((await Promise.all((sets.length ? sets : ['']).map(run))).join('\n'));

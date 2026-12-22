// 齿轮侧隙扫描：主动轮每个相位下，从动轮可自由转动的角区间（度）。区间 <=0 即卡死。
import { bevelTeeth } from '../src/sim.js';
import { BEVEL, GLOBE } from '../src/spec.js';
const sub = (a, b) => a.map((q, i) => q - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function dist([p1, q1], [p2, q2]) {
  const d1 = sub(q1, p1), d2 = sub(q2, p2), r = sub(p1, p2), a = dot(d1, d1), e = dot(d2, d2), f = dot(d2, r), c = dot(d1, r), b = dot(d1, d2), den = a * e - b * b, cl = (x) => Math.max(0, Math.min(1, x));
  let s = den > 1e-9 ? cl((b * f - c * e) / den) : 0.5, t = (b * s + f) / e;
  if (t < 0) { t = 0; s = cl(-c / a); } else if (t > 1) { t = 1; s = cl((b - c) / a); }
  return Math.hypot(...p1.map((q, i) => q + d1[i] * s - p2[i] - d2[i] * t));
}
const rot = (ax, a) => (p) => { const c = Math.cos(a), s = Math.sin(a), k = dot(ax, p) * (1 - c), x = [ax[1] * p[2] - ax[2] * p[1], ax[2] * p[0] - ax[0] * p[2], ax[0] * p[1] - ax[1] * p[0]]; return p.map((q, i) => q * c + x[i] * s + ax[i] * k); };
// g: {teeth:[[p,q]], axis, center, rad, n}
export function scan(label, g1, g2, ratio) {
  const xf = (g, a) => { const R = rot(g.axis, a); return g.teeth.map((t) => t.map((p) => R(p).map((q, i) => q + g.center[i]))); };
  let worst = 99, best = -99, loMax = -99, hiMin = 99;
  const P1 = (2 * Math.PI) / g1.n, P2 = (2 * Math.PI) / g2.n;
  for (let k = 0; k < 24; k++) {
    const A = xf(g1, (k / 24) * P1);
    const near = A.filter((s) => true);
    const ok = (d) => { const Bt = xf(g2, (k / 24) * P1 * ratio + d); for (const s of near) for (const t of Bt) if (dist(s, t) < g1.rad + g2.rad) return false; return true; };
    let best0 = null;
    for (let j = 0; j <= 40; j++) { const d = (j / 40 - 0.5) * P2; if (ok(d)) { if (!best0) best0 = [d, d]; best0[1] = d; } else if (best0 && best0[1] < 0) best0 = null; else if (best0) break; }
    const w = best0 ? best0[1] - best0[0] : -1;
    worst = Math.min(worst, w); best = Math.max(best, w);
    if (best0) { loMax = Math.max(loMax, best0[0]); hiMin = Math.min(hiMin, best0[1]); }
  }
  const D = 180 / Math.PI;
  console.log(label.padEnd(34), 'free min', (worst * D).toFixed(2), 'max', (best * D).toFixed(2), 'common', ((hiMin - loMax) * D).toFixed(2), 'pitch', (P2 * D).toFixed(1));
}
const seg = (a, b, r) => { const d = sub(b, a), L = Math.hypot(...d), u = d.map((q) => q / L); return [a.map((q, i) => q + u[i] * r), b.map((q, i) => q - u[i] * r)]; };
const T = 2 * Math.PI;
const pin = (r, rad, sgn) => ({ n: 9, rad, axis: [0, 1, 0], center: [0, 0, 0], teeth: [...Array(9)].map((_, i) => { const a = (i / 9) * T; return [[Math.sin(a) * r, -0.12, sgn * Math.cos(a) * r], [Math.sin(a) * r, 0.12, sgn * Math.cos(a) * r]]; }) });
for (const [rb, rp, out, C] of [[.036, .036, 1.26, 1.5], [.038, .038, 1.26, 1.5], [.04, .036, 1.25, 1.5]]) {
  scan(`jack bar${rb} peg${rp} out${out} C${C}`, pin(0.3, rb, 1), { n: 36, rad: rp, axis: [0, 1, 0], center: [0, 0, C], teeth: [...Array(36)].map((_, i) => { const a = ((i + 0.5) / 36) * T, x = Math.sin(a), z = -Math.cos(a); return seg([x, 0, z], [x * out, 0, z * out], rp); }) }, -0.25);
}
for (const [rb, rp, z1] of [[.042, .042, .03], [.044, .044, .03], [.044, .044, .05], [.046, .046, .04]]) {
  // 冠齿轮主动：齿在顶部，沿 +z 伸入灯笼；z1 为齿尖越过栏杆圆的深度
  scan(`crown bar${rb} peg${rp} tip+${z1}`, { n: 18, rad: rp, axis: [0, 0, 1], center: [0, -0.6, 0], teeth: [...Array(18)].map((_, i) => { const a = ((i + 0.5) / 18) * T + Math.PI / 2, x = Math.cos(a) * 0.6, y = Math.sin(a) * 0.6; return seg([x, y, -0.2], [x, y, z1], rp); }) }, { ...pin(0.3, rb, -1), center: [0, 0, 0.3] }, 2);
}
for (const rad of [BEVEL.rad, 0.018, 0.015]) {
  const up = [0, GLOBE.shaftDir, 0], c = [0, 0, 0];
  scan('bevel ' + rad, { n: BEVEL.n1, rad, axis: [0, 1, 0], center: c, teeth: bevelTeeth(up, GLOBE.dir, BEVEL.a1, BEVEL.n1, 0) }, { n: BEVEL.n2, rad, axis: GLOBE.dir, center: c, teeth: bevelTeeth(GLOBE.dir, up, BEVEL.a2, BEVEL.n2, 0.5) }, 0.5);
}

// 受水壶在不同倾角下能留住多少水（kg）
const clip = (poly, ux, uy, h) => { const o = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], da = a[0] * ux + a[1] * uy - h, db = b[0] * ux + b[1] * uy - h; if (da <= 0) o.push(a); if (da * db < 0) { const t = da / (da - db); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return o; };
const area = (p) => { let A = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; A += a[0] * b[1] - b[0] * a[1]; }); return A / 2; };
const shapes = {
  now: [[0.03, -0.125], [0.27, -0.125], [0.335, 0.1], [0.03, 0.045]],
  deep: [[0.03, -0.13], [0.3, -0.13], [0.345, 0.12], [0.03, 0.05]],
  hook: [[0.03, -0.1], [0.2, -0.14], [0.33, -0.12], [0.355, 0.12], [0.03, 0.05]],
  hook2: [[0.03, -0.08], [0.2, -0.13], [0.345, -0.12], [0.35, 0.14], [0.03, 0.05]],
};
for (const k in shapes) {
  const P = shapes[k], out = P[P.length - 2], inn = P[P.length - 1];
  console.log(k, [0, 9, 19, 29, 39, 49, 59, 69, 79].map((d) => { const a = -d / 57.3, u = Math.sin(a), w = Math.cos(a); return d + ':' + (Math.max(0, area(clip(P, u, w, Math.min(out[0] * u + out[1] * w, inn[0] * u + inn[1] * w)))) * 320).toFixed(1); }).join('  '));
}

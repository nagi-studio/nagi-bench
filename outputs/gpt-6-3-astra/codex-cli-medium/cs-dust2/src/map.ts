export type Point = { x: number; z: number };
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z);
export const sites = [
  { x: 25, z: -11, name: "A" },
  { x: -25, z: -11, name: "B" },
];
export type Block = {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  kind: string;
};
export const blocks: Block[] = [];
function block(
  x: number,
  z: number,
  w: number,
  d: number,
  h: number,
  kind = "house",
) {
  blocks.push({ x, z, w, d, h, kind });
}
for (const s of [-1, 1]) {
  block(35 * s, 0, 2, 66, 6, "edge");
  block(13 * s, 15, 16, 10, s === 1 ? 6 : 8);
  block(13 * s, -6, 13, 14, s === 1 ? 7 : 6);
  block(14 * s, -19, 15, 5, 8);
  block(30 * s, 18, 8, 6, 6);
  block(31 * s, -21, 6, 9, 7);
  block(3.78 * s, 12, 2.44, 1.14, 4, "pier");
  block(4.38 * s, -3, 4.24, 1.14, 4, "pier");
  block(2 * s, -3.9, 0.36, 2.3, 3.6, "door");
}
block(0, 32, 70, 2, 7, "edge");
block(0, -32, 70, 2, 7, "edge");
block(-31, 4, 6, 17, 7);
block(-22, 5, 5, 10, 5);
block(13, 8, 11, 1, 3, "rail");
block(13, 2.6, 11, 0.6, 1.3, "rail");
block(30, 4, 8, 6, 5);
block(2, -16, 7, 4, 6);
block(-1.65, 3, 4, 2, 2.5, "rail");
for (const [x, z, h = 2, w = 2] of [
  [-7, 21.3, 2.5, 2.5],
  [-9.4, 21, 1.6],
  [9, 27],
  [18, 23],
  [23, 12],
  [28, -1],
  [21, 0],
  [21, -8, 3],
  [27, -13],
  [31, -8],
  [24, -19],
  [-26, -7],
  [-21, -12, 3],
  [-29, -13],
  [-24, -20],
  [-27, 10],
  [-22, 23],
  [-16, 26],
  [-6, 6],
  [4, 7],
  [5, -10],
  [-5, -13],
  [-9, -27],
  [12, -24],
  [-20, -15, 1.5],
  [-12, 2.5],
])
  block(x, z, w, w, h, "crate");
export function zone(p: Point) {
  for (const s of sites) if (dist(p, s) < 7) return s.name + " 点";
  return p.z > 20 && Math.abs(p.x) < 18
    ? "T 出生点"
    : p.z < -21
      ? "CT 出生点"
      : p.x < -19
        ? "B 洞"
        : p.x > 20
          ? "A 大"
          : p.x > 6
            ? "猫道"
            : p.z < -6
              ? "北广场"
              : p.z < 1
                ? "中门"
                : "中庭";
}
export function solid(x: number, z: number, r = 0.34) {
  return blocks.some(
    (b) => Math.abs(x - b.x) < b.w / 2 + r && Math.abs(z - b.z) < b.d / 2 + r,
  );
}
// Parametric ray vs axis-aligned box, origin at eye height
export function ray(
  x: number,
  y: number,
  z: number,
  dx: number,
  dy: number,
  dz: number,
  bx: number,
  by: number,
  bz: number,
  w: number,
  h: number,
  d: number,
) {
  let a = (bx - w / 2 - x) / (dx || 1e-9),
    b = (bx + w / 2 - x) / (dx || 1e-9),
    c = (by - h / 2 - y) / (dy || 1e-9),
    e = (by + h / 2 - y) / (dy || 1e-9),
    f = (bz - d / 2 - z) / (dz || 1e-9),
    g = (bz + d / 2 - z) / (dz || 1e-9);
  const entry = Math.max(0, Math.min(a, b), Math.min(c, e), Math.min(f, g));
  return entry <= Math.min(Math.max(a, b), Math.max(c, e), Math.max(f, g))
    ? entry
    : Infinity;
}
export function wall(
  x: number,
  y: number,
  z: number,
  dx: number,
  dy: number,
  dz: number,
) {
  let t = dy < 0 ? -y / dy : Infinity;
  for (const b of blocks)
    t = Math.min(t, ray(x, y, z, dx, dy, dz, b.x, b.h / 2, b.z, b.w, b.h, b.d));
  return t;
}
const N = 72,
  id = (p: Point) => Math.round(p.x) + 36 + (Math.round(p.z) + 36) * N;
const point = (i: number) => ({ x: (i % N) - 36, z: Math.floor(i / N) - 36 });
const cells = Array.from({ length: N * N }, (_, i) => i).filter((i) => {
  const { x, z } = point(i);
  return Math.abs(x) < 34 && Math.abs(z) < 31 && !solid(x, z, 0.46);
});
const free = new Set(cells);
export function clear(a: Point, b: Point, r = 0.38) {
  for (let i = 0, n = Math.ceil(dist(a, b) * 6); i <= n; i++) {
    const t = i / (n || 1);
    if (solid(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t, r)) return false;
  }
  return true;
}
function nearest(p: Point) {
  if (free.has(id(p)) && clear(p, point(id(p)), 0.34)) return id(p);
  let best = Infinity,
    k = 0;
  for (const i of cells) {
    const d = dist(point(i), p);
    if (d < best && clear(p, point(i), 0.34)) {
      best = d;
      k = i;
    }
  }
  return k;
}
export function route(start: Point, end: Point) {
  const a = nearest(start),
    b = nearest(end),
    prev = new Int16Array(N * N).fill(-1),
    q = [a];
  prev[a] = a;
  for (let j = 0; j < q.length && prev[b] < 0; j++) {
    const i = q[j];
    for (const n of [i + 1, i - 1, i + N, i - N])
      if (prev[n] < 0 && free.has(n)) {
        prev[n] = i;
        q.push(n);
      }
  }
  if (prev[b] < 0) return [];
  const path: Point[] = [];
  for (let i = b; i !== a; i = prev[i]) path.push(point(i));
  path.push(point(a));
  while (path.length > 1 && clear(start, path[path.length - 2], 0.34))
    path.pop();
  return path.reverse();
}

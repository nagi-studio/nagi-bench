export type Point = { x: number; z: number }
export const sites = [
  { x: 24, z: -20 },
  { x: -24, z: -19 },
]
export const walls: {
  x: number
  z: number
  w: number
  d: number
  h: number
  k: string
}[] = []
function block(x: number, z: number, w: number, d: number, h = 6, k = 'house') {
  walls.push({ x, z, w, d, h, k })
}
for (const s of [-1, 1]) {
  block(0, s * 36, 70, 2, 5)
  block(s * 34, 0, 2, 70, 5)
  block(s * 16, 31, 12, 8)
  block(s * 12, -26, 5, 18, 7)
  block(s * 7, -7, 8, 13, 5)
  block(s * 3, 0, 3.6, 0.5, 4, 'door')
}
block(-17, -1, 8, 21, 8)
block(-14, 17, 15, 7, 5)
block(-30, 11, 6, 4)
block(-24, -6, 6, 3)
block(17, -9, 5, 9, 4)
block(19, 8, 12, 17, 7)
block(7, 15, 5, 16, 4)
block(10, 1, 6, 3, 1.45, 'stone')
block(-6, 6, 6, 6, 5)
block(30, -6, 6, 8)
block(0, -19, 10, 3, 4)
for (const [x, z, w, d, h] of [
  [-5, 25, 3, 2, 2],
  [6, 29, 3, 3, 1.5],
  [1, 10, 2, 2, 1.3],
  [-2, -10, 2, 2, 2],
  [26, 21, 3, 3, 2],
  [31, 6, 3, 3, 2],
  [-28, 23, 4, 2, 2],
  [-24, 4, 2, 3, 1.6],
  [20, -22, 3, 4, 2],
  [26, -16, 4, 2, 1.4],
  [-26, -22, 4, 3, 2],
  [-19, -17, 3, 3, 1.3],
  [5, -26, 3, 3, 2],
])
  block(x, z, w, d, h, 'box')
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z)
export function free(x: number, z: number, r = 0.34) {
  return !walls.some(
    (b) => Math.abs(x - b.x) < b.w / 2 + r && Math.abs(z - b.z) < b.d / 2 + r,
  )
}
export function ray(
  x: number,
  y: number,
  z: number,
  dx: number,
  dy: number,
  dz: number,
  X: number,
  Y: number,
  Z: number,
  w: number,
  h: number,
  d: number,
) {
  const a = (X - w / 2 - x) / (dx || 1e-9),
    b = (X + w / 2 - x) / (dx || 1e-9),
    c = (Y - h / 2 - y) / (dy || 1e-9),
    e = (Y + h / 2 - y) / (dy || 1e-9),
    f = (Z - d / 2 - z) / (dz || 1e-9),
    g = (Z + d / 2 - z) / (dz || 1e-9)
  const near = Math.max(0, Math.min(a, b), Math.min(c, e), Math.min(f, g))
  return near <= Math.min(Math.max(a, b), Math.max(c, e), Math.max(f, g))
    ? near
    : Infinity
}
export function barrier(p: Point, y: number, x: number, v: number, z: number) {
  let t = Infinity
  for (const b of walls)
    t = Math.min(t, ray(p.x, y, p.z, x, v, z, b.x, b.h / 2, b.z, b.w, b.h, b.d))
  return t
}
export const visible = (a: Point & { y: number }, b: Point & { y: number }) =>
  barrier(a, a.y + 1.62, b.x - a.x, b.y - a.y - 0.09, b.z - a.z) >= 1
// Reverse breadth-first search shared by agents with the same destination.
const N = 144,
  grid = Array.from({ length: N * N }, (_, i) => ({
    x: (i % N) / 2 - 36,
    z: Math.floor(i / N) / 2 - 36,
  }))
const valid = grid.map((p) => free(p.x, p.z, 0.42))
const fields = new Map<number, Int32Array>()
function cell(p: Point) {
  const i = Math.round((p.z + 36) * 2) * N + Math.round((p.x + 36) * 2)
  return [0, 1, -1, N, -N, N + 1, N - 1, -N + 1, -N - 1]
    .map((o) => i + o)
    .find((j) => valid[j])!
}
export function steer(p: Point, dest: Point) {
  const end = cell(dest)
  let route = fields.get(end)
  if (!route) {
    route = new Int32Array(grid.length).fill(-1)
    const q = [end]
    route[end] = end
    for (let j = 0; j < q.length; j++)
      for (const n of [q[j] + 1, q[j] - 1, q[j] + N, q[j] - N])
        if (valid[n] && route[n] < 0) {
          route[n] = q[j]
          q.push(n)
        }
    if (fields.size > 64) fields.clear()
    fields.set(end, route)
  }
  let i = cell(p),
    goal = i === end ? dest : grid[i]
  for (let step = 0; step < 8 && i !== end; step++) {
    i = route[i]
    const b = grid[i]
    if (
      !b ||
      walls.some(
        (w) =>
          ray(
            p.x,
            1,
            p.z,
            b.x - p.x,
            0,
            b.z - p.z,
            w.x,
            1,
            w.z,
            w.w + 0.679,
            3,
            w.d + 0.679,
          ) <= 1,
      )
    )
      break
    goal = b
  }
  return goal
}

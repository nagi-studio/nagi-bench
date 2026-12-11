import { collides, dist, floor, type Point } from './map.ts'
// Half-metre cells. Reverse breadth-first fields are shared by bots with the same destination.
const W = 144,
  N = W * W
const pos = (i: number) => ({ x: (i % W) / 2 - 36, z: Math.floor(i / W) / 2 - 36 })
const index = (p: Point) => Math.round(p.x * 2) + 72 + W * (Math.round(p.z * 2) + 72)
const dirs = [1, -1, W, -W, W + 1, W - 1, 1 - W, -1 - W]
const free = new Uint8Array(N),
  edges: number[][] = []
for (let i = 0; i < N; i++) {
  const { x, z } = pos(i)
  free[i] = +(Math.abs(x) < 34 && Math.abs(z) < 31 && !collides(x, floor(x, z), z, 0.39))
}
for (let i = 0; i < N; i++) {
  const p = pos(i)
  edges[i] = free[i]
    ? dirs.flatMap((d) => {
        const q = pos(i + d)
        if (!free[i + d] || Math.abs(floor(p.x, p.z) - floor(q.x, q.z)) > 0.23) return []
        if (
          Math.abs(d) > 1 &&
          Math.abs(d) !== W &&
          (!free[i + Math.sign(d) * W] || !free[i + d - Math.sign(d) * W])
        )
          return []
        return [i + d]
      })
    : []
}
function nearest(p: Point) {
  const j = index(p)
  if (free[j]) return j
  let best = Infinity,
    cell = 0
  for (let n = 1; n < 12 && !cell; n++)
    for (let i = -n; i <= n; i++)
      for (let k = -n; k <= n; k++) {
        const m = j + i * W + k
        if (free[m] && dist(pos(m), p) < best) {
          best = dist(pos(m), p)
          cell = m
        }
      }
  return cell
}
const cache = new Map<number, Int16Array>(),
  queue = new Int32Array(N)
function field(end: number) {
  const existing = cache.get(end)
  if (existing) return existing
  const steps = new Int16Array(N).fill(-1)
  let head = 0,
    tail = 1
  steps[end] = 0
  queue[0] = end
  while (head < tail) {
    const i = queue[head++]
    for (const j of edges[i])
      if (steps[j] < 0) {
        steps[j] = steps[i] + 1
        queue[tail++] = j
      }
  }
  if (cache.size >= 48) cache.delete(cache.keys().next().value!)
  cache.set(end, steps)
  return steps
}
export function path(from: Point, to: Point) {
  let i = nearest(from)
  const end = nearest(to),
    steps = field(end),
    points = []
  if (steps[i] < 0) return []
  if (dist(from, pos(i)) > 0.28) points.push(pos(i))
  while (i !== end) {
    let next = i,
      best = Infinity
    for (const k of edges[i])
      if (steps[k] === steps[i] - 1) {
        const score = dist(pos(k), to)
        if (score < best) {
          best = score
          next = k
        }
      }
    if (next === i) break
    i = next
    points.push(pos(i))
  }
  return points
}

import { dist, floorAt, inside, point, walls, radius, clamp, type Point } from './world.ts'

const size = 129
const cells = Array.from({ length: size * size }, (_, i) =>
  point(((i % size) - 64) * 0.5, (Math.floor(i / size) - 64) * 0.5)
)
const ok = cells.map(
  (p) => Math.abs(p.x) < 32 && p.z < 30 && p.z > -31 && !walls.some((w) => inside(p, w, radius + 0.09))
)
const height = cells.map((p) => floorAt(p.x, p.z))
const edges = cells.map((_, i) => {
  if (!ok[i]) return []
  const next: number[] = []
  for (let x = -1; x <= 1; x++)
    for (let z = -1; z <= 1; z++) {
      const j = i + x + z * size
      if ((x || z) && ok[j] && ok[i + x] && ok[i + z * size] && Math.abs(height[j] - height[i]) < 0.16)
        next.push(j)
    }
  return next
})
function nearest(p: Point) {
  const center = Math.round(p.x * 2) + 64 + size * (Math.round(p.z * 2) + 64)
  if (ok[center]) return center
  let nearest = -1,
    d = Infinity
  for (let i = 0; i < cells.length; i++) {
    if (!ok[i]) continue
    const delta = dist(cells[i], p)
    if (delta < d) {
      d = delta
      nearest = i
    }
  }
  return nearest
}
class Frontier {
  heap: { node: number; cost: number }[] = []
  push(node: number, cost: number) {
    const arr = this.heap
    let j = arr.length
    while (j) {
      const k = (j - 1) >> 1
      if (arr[k].cost <= cost) break
      arr[j] = arr[k]
      j = k
    }
    arr[j] = { node, cost }
  }
  pop() {
    const a = this.heap,
      node = a[0].node,
      last = a.pop()!
    if (a.length) {
      let i = 0
      while (i * 2 + 1 < a.length) {
        let j = i * 2 + 1
        if (j + 1 < a.length && a[j + 1].cost < a[j].cost) j++
        if (last.cost <= a[j].cost) break
        a[i] = a[j]
        i = j
      }
      a[i] = last
    }
    return node
  }
}
const costs = new Float64Array(cells.length),
  prev = new Int32Array(cells.length),
  seen = new Uint8Array(cells.length)
function walkable(a: Point, b: Point) {
  const divisions = Math.ceil(dist(a, b) * 8)
  let h = floorAt(a.x, a.z)
  for (let n = 1; n <= divisions; n++) {
    const t = n / divisions
    const x = a.x + (b.x - a.x) * t,
      z = a.z + (b.z - a.z) * t
    const y = floorAt(x, z)
    if (Math.abs(h - y) > 0.17 || walls.some((w) => inside({ x, z }, w, radius + 0.045))) return false
    h = y
  }
  return true
}
// Eight-connected A* with corner constraints and line-of-travel simplification.
export function pathTo(a: Point, b: Point): Point[] {
  const start = nearest(a),
    end = nearest(b)
  if (start === end) return [cells[end]]
  const queue = new Frontier()
  costs.fill(Infinity)
  prev.fill(-1)
  seen.fill(0)
  costs[start] = 0
  queue.push(start, 0)
  while (queue.heap.length) {
    const i = queue.pop()
    if (i === end) break
    if (seen[i]) continue
    seen[i] = 1
    for (const j of edges[i]) {
      if (seen[j]) continue
      const g = costs[i] + dist(cells[i], cells[j])
      if (g >= costs[j]) continue
      prev[j] = i
      costs[j] = g
      queue.push(j, g + dist(cells[j], cells[end]))
    }
  }
  if (prev[end] === -1) return []
  const raw: Point[] = []
  for (let n = end; n !== -1; n = prev[n]) raw.push(cells[n])
  raw.reverse()
  const path: Point[] = []
  let p = a
  for (let i = 0; i < raw.length; ) {
    let j = i
    while (j + 1 < raw.length && walkable(p, raw[j + 1])) j++
    p = raw[j]
    path.push(p)
    i = j + 1
  }
  return path
}
export function randomNear(p: Point, range: number) {
  return cells[
    nearest(
      point(
        clamp(p.x + (Math.random() - 0.5) * range, -31, 31),
        clamp(p.z + (Math.random() - 0.5) * range, -30, 29)
      )
    )
  ]
}

import { clear, dist, floorAt, groundBlocks, inside, type Point, RADIUS } from './arena.ts'

const step = 0.5,
  width = 125,
  rows = 113,
  size = width * rows
const nodes: Point[] = Array.from({ length: size }, (_, i) => ({
  x: (i % width) * step - 31,
  z: Math.floor(i / width) * step - 28
}))
const open = nodes.map((p) => !groundBlocks.some((b) => inside(b, p.x, p.z, RADIUS + 0.04)))
const links = nodes.map((p, i) => {
  const out: number[] = []
  if (!open[i]) return out
  for (const s of [-width, 0, width]) {
    for (const t of [-1, 0, 1]) {
      const j = i + s + t
      if (!open[j] || !open[i + s] || !open[i + t] || j === i) continue
      if (Math.abs(floorAt(p.x, p.z) - floorAt(nodes[j].x, nodes[j].z)) < 0.23) out.push(j)
    }
  }
  return out
})
function nearest(p: Point) {
  const c = Math.round((p.z + 28) / step) * width + Math.round((p.x + 31) / step)
  let best = Infinity,
    id = -1
  for (let r = 0; r <= 10; r++) {
    for (let z = -r; z <= r; z++)
      for (let x = -r; x <= r; x++) {
        if (Math.abs(z) !== r && Math.abs(x) !== r) continue
        const i = c + z * width + x
        if (!open[i]) continue
        const d = dist(nodes[i], p)
        if (d < best && clear(p, nodes[i], RADIUS - 0.001)) {
          best = d
          id = i
        }
      }
    if (id !== -1) return id
  }
  return -1
}
// Reuse work arrays for all agents. Entries store an immutable cost for heap ordering.
const g = new Float32Array(size),
  parent = new Int32Array(size),
  done = new Uint8Array(size)
type Entry = { id: number; cost: number }
const heap: Entry[] = []
function push(id: number, cost: number) {
  let i = heap.length
  while (i > 0) {
    const j = (i - 1) >> 1
    if (heap[j].cost <= cost) break
    heap[i] = heap[j]
    i = j
  }
  heap[i] = { id, cost }
}
function pop() {
  const id = heap[0].id,
    last = heap.pop()!
  if (heap.length) {
    let i = 0
    while (2 * i + 1 < heap.length) {
      let j = i * 2 + 1
      if (j + 1 < heap.length && heap[j + 1].cost < heap[j].cost) j++
      if (heap[j].cost >= last.cost) break
      heap[i] = heap[j]
      i = j
    }
    heap[i] = last
  }
  return id
}
export function path(from: Point, to: Point): Point[] {
  const end = { x: to.x, z: to.z }
  if (clear(from, end, RADIUS - 0.0001)) return [end]
  const a = nearest(from),
    b = nearest(end)
  if (a < 0 || b < 0) return []
  g.fill(Infinity)
  done.fill(0)
  heap.length = 0
  g[a] = 0
  push(a, 0)
  while (heap.length) {
    const i = pop()
    if (i === b) {
      const rev = [end]
      for (let j = b; j !== a; j = parent[j]) rev.push(nodes[j])
      rev.push(nodes[a])
      let p = from
      const result: Point[] = []
      for (let j = rev.length - 1; j >= 0; ) {
        let k = 0
        while (k < j && !clear(p, rev[k], RADIUS + 0.005)) k++
        p = rev[k]
        result.push(p)
        j = k - 1
      }
      return result
    }
    if (done[i]) continue
    done[i] = 1
    for (const j of links[i]) {
      const cost = g[i] + dist(nodes[i], nodes[j])
      if (!done[j] && cost < g[j]) {
        g[j] = cost
        parent[j] = i
        push(j, cost + dist(nodes[j], nodes[b]))
      }
    }
  }
  return []
}

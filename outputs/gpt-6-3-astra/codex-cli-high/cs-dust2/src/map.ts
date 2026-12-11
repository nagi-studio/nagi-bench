// Metres. North is -Z. The renderer, radar, collision and navigation share this plan.
export type Point = { x: number; z: number }
export type Solid = {
  x1: number
  x2: number
  z1: number
  z2: number
  low: number
  high: number
  kind: string
}
export const solids: Solid[] = []
export const blocks: Solid[] = []
function block(x1: number, x2: number, z1: number, z2: number, high: number, kind = 'house', low = 0) {
  const s = { x1, x2, z1, z2, high, low, kind }
  solids.push(s)
  blocks.push(s)
  return s
}
block(-37, -34, -34, 34, 6)
block(34, 37, -34, 34, 7)
block(-34, 34, -34, -31, 7)
block(-34, 34, 31, 34, 6)
// South bazaar
block(-26, -9, 22, 31, 6.8)
block(9, 22, 22, 31, 7.6)
block(-20, -9, 8, 16.8, 8.7)
block(-23, -20, 8, 16.8, 5)
block(15, 25, 6, 17, 8.2)
block(17, 25, -9, 6, 6.5)
block(15, 17, -7, 6, 2.5)
block(24, 27, -13, -9, 3.2)
// Caravansary and royal footway
block(-9, -2.4, 14.8, 16.8, 6.4, 'gate')
block(2.4, 9, 14.8, 16.8, 6.4, 'gate')
block(-9, -6, 6, 14.8, 6.4)
block(6, 9, 1, 14.8, 6.4)
block(6, 9, -10, 1, 3.85)
block(-23, -6, -11, -1, 6.8)
block(-17, -6, -1, 1, 4)
block(-6, -2.25, -7, -5, 5.9, 'gate')
block(2.25, 6, -7, -5, 5.9, 'gate')
block(-6, -2.25, -11, -7, 5.9)
block(2.25, 6, -11, -7, 5.9)
block(-2.4, 2.4, 14.8, 16.8, 6.4, 'lintel', 5)
block(-2.25, 2.25, -7, -5, 5.9, 'lintel', 4.8)
// Vaulted route from the west to B
block(-34, -23, -10, 16, 5, 'roof', 4.1)
block(-34, -31, -6, 2, 4.1)
block(-26, -23, 7, 11, 4.1)
block(-26, -23, -10, -7, 4.1)
block(-23, -16, 1, 8, 5, 'roof', 4.1)
// North galleries
block(-16, -12, -24, -11, 6.2)
block(9, 13, -25, -17, 7.4)
block(-6, 4, -22, -18, 5.6)
block(-28, -25, -31, -26, 5)
block(26, 34, -31, -27, 7.6)
block(29, 34, -16, -12, 3.5)

export const boxes: Solid[] = []
function crate(x: number, z: number, w = 1.65, h = w, y = 0) {
  const s = { x1: x - w / 2, x2: x + w / 2, z1: z - w / 2, z2: z + w / 2, low: y, high: y + h, kind: 'crate' }
  boxes.push(s)
  solids.push(s)
}
crate(-6.95, 20.65, 2.05)
crate(-6.95, 20.65, 1.92, 1.84, 2.05)
crate(-5.1, 20.94, 1.55)
crate(7.45, 20.05, 2.1)
crate(14.1, 28, 2)
crate(-27.8, 24, 2.2)
crate(-14, 9.1)
crate(26.3, 10, 2.35)
crate(32.9, 2, 2)
crate(32.9, 2, 1.86, 1.8, 2)
crate(19, -5, 2)
crate(-4.75, 9.2, 2.1)
crate(4.75, -2.6, 2, 2.4)
crate(-8, 4.7, 1.6)
crate(-32.9, 12, 2)
crate(-29.5, -8)
crate(-10, -12.2, 2.1)
crate(5.7, -20.7, 2)
crate(-21, -16, 2.6)
crate(-21, -18.35, 2)
crate(-21, -16, 2.5, 1.65, 2.6)
crate(-27, -21, 2.25)
crate(-27, -21, 2.15, 1.8, 2.25)
crate(-18, -26.5, 2.3)
crate(-32.6, -18, 2.5)
crate(17.8, -18.6, 2.5)
crate(17.8, -18.6, 2.45, 1.6, 2.5)
crate(20.1, -18.65, 2)
crate(24, -22.5, 2.45)
crate(22, -25, 1.75)
crate(13.9, -28.7, 1.7)
crate(30, -20, 2.5)
crate(8, -14, 1.8)
export const gates = [
  { z: 16.8, r: 2.4, h: 6.4, depth: 1.65 },
  { z: -5, r: 2.25, h: 5.9, depth: 1.92 },
]
// Staggered colliders follow each open door leaf.
for (const g of gates)
  for (const side of [-1, 1])
    for (let i = 0; i < 10; i++) {
      const x = side * (g.r - (0.93 * (i + 0.5)) / 10),
        z = g.z + (g.depth * (i + 0.5)) / 10
      solids.push({
        x1: x - 0.14,
        x2: x + 0.14,
        z1: z - 0.15,
        z2: z + 0.15,
        low: 0,
        high: 3.55,
        kind: 'door',
      })
    }
export const palms = [
  [-8.42, 17.85, 8.15],
  [9.56, 14.6, 7.65],
  [7.54, 9, 10.4],
  [-17, 18, 6],
  [26, 15, 7],
  [-29, -26, 7],
  [17, -29, 8],
  [32, -10, 7],
  [-10, -19, 7],
  [13, 23, 10],
  [-27, 29, 8],
]
for (const [x, z, h] of palms)
  solids.push({ x1: x - 0.2, x2: x + 0.2, z1: z - 0.2, z2: z + 0.2, high: h, low: 0, kind: 'palm' })
// Fill the curved spandrels over the two gateway passages.
for (const { r, z } of gates) {
  const h = z > 0 ? 5 : 4.8
  for (const side of [-1, 1])
    for (let i = 1; i < 13; i++) {
      const x = (side * r * (i + 0.5)) / 13
      solids.push({
        x1: x - r / 26,
        x2: x + r / 26,
        z1: z - 2,
        z2: z,
        high: h,
        low: h - r + Math.sqrt(r * r - x * x),
        kind: 'arch',
      })
    }
}
export const sites = [
  { x: 21, z: -21, name: 'A' },
  { x: -24, z: -20, name: 'B' },
]
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z)
export function location(p: Point) {
  if (p.z < -11) return p.x < -13 ? 'B 点' : p.x > 12 ? 'A 点' : p.z < -19 ? 'CT 出生点' : '北廊'
  if (p.z > 17) return p.x < -18 ? '西市集' : p.x > 17 ? 'A 大入口' : 'T 出生点'
  return p.x < -17 ? 'B 洞' : p.x > 16 ? 'A 大' : p.x > 7 ? '猫道' : p.z < 0 ? '中门' : '中路'
}
export function floor(x: number, z: number) {
  return x >= 8 && x <= 16 ? Math.max(0, Math.min(1.55, (15 - z) * 0.31, (z + 13) * 0.31)) : 0
}
export function collides(x: number, y: number, z: number, r = 0.32) {
  for (const b of solids)
    if (x > b.x1 - r && x < b.x2 + r && z > b.z1 - r && z < b.z2 + r && y < b.high - 0.001 && y + 1.8 > b.low)
      return true
  return false
}
export type Ray = Point & { y: number; dx: number; dy: number; dz: number }
export function intersect(r: Ray, b: Solid) {
  const x1 = (b.x1 - r.x) / (r.dx || 1e-10),
    x2 = (b.x2 - r.x) / (r.dx || 1e-10)
  const z1 = (b.z1 - r.z) / (r.dz || 1e-10),
    z2 = (b.z2 - r.z) / (r.dz || 1e-10)
  const a = Math.max(Math.min(x1, x2), Math.min(z1, z2), 0),
    end = Math.min(Math.max(x1, x2), Math.max(z1, z2))
  if (a > end) return Infinity
  const y1 = (b.low - r.y) / (r.dy || 1e-10),
    y2 = (b.high - r.y) / (r.dy || 1e-10)
  const d = Math.max(a, Math.min(y1, y2))
  return d <= Math.min(end, Math.max(y1, y2)) ? d : Infinity
}
export function wall(r: Ray, max = 110) {
  for (const b of solids) max = Math.min(max, intersect(r, b))
  if (r.dy < 0) max = Math.min(max, -r.y / r.dy)
  // Intersect the three planes of the elevated walk.
  for (const [start, end, slope, c] of [
    [-13, -8, 0.31, 4.03],
    [-8, 10, 0, 1.55],
    [10, 15, -0.31, 4.65],
  ]) {
    const d = (slope * r.z + c - r.y) / (r.dy - slope * r.dz),
      x = r.x + d * r.dx,
      z = r.z + d * r.dz
    if (d > 0 && d < max && x >= 8 && x <= 16 && z >= start && z <= end) max = d
  }
  return max
}

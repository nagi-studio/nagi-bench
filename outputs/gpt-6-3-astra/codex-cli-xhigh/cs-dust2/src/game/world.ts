// All horizontal coordinates are in metres. North is -Z.
export type Point = { x: number; z: number }
export type Vec = Point & { y: number }
export type Team = 'CT' | 'T'
export type Site = 'A' | 'B'
type Kind = 'house' | 'wall' | 'gate' | 'door' | 'crate' | 'roof' | 'arch' | 'step' | 'pot'
export interface Solid {
  x1: number
  x2: number
  z1: number
  z2: number
  b: number
  h: number
  kind: Kind
  color: number
}
export const solids: Solid[] = []
export const sites = { A: { x: 23, z: 7 }, B: { x: -24, z: 6 } }
export const siteRadius = 4.6
export const dist = (p: Point, q: Point) => Math.hypot(q.x - p.x, q.z - p.z)
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
export const opposite = (t: Team): Team => (t === 'CT' ? 'T' : 'CT')
export const point = (x: number, z: number) => ({ x, z })
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const angleDiff = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b))
export function siteAt(p: Point): Site | null {
  return dist(p, sites.A) <= siteRadius ? 'A' : dist(p, sites.B) <= siteRadius ? 'B' : null
}
export function place(p: Point) {
  const s = siteAt(p)
  if (s) return s + ' 区平台'
  if (p.z > 15 && Math.abs(p.x) < 12) return 'CT 出生点'
  if (p.z < -21 && Math.abs(p.x) < 11) return 'T 出生点'
  if (p.x < -18) return p.z < -18 ? '西市集' : p.z < 0 ? 'B 洞' : p.z < 12 ? 'B 区庭院' : '西侧连廊'
  if (p.x > 17) return p.z < -14 ? '东市集' : p.z < 3 ? 'A 大道' : p.z < 13 ? 'A 区庭院' : '东侧连廊'
  if (p.z > 14) return p.x > 0 ? '东侧连廊' : '西侧连廊'
  if (p.x > 5 && p.z > -14) return '猫道'
  if (p.x < -6) return '地下通道'
  if (p.z > 2 && p.z < 13) return '中门'
  return p.z < -10 ? '中路高街' : '中路'
}
function add(
  x1: number,
  x2: number,
  z1: number,
  z2: number,
  h: number,
  color = 0,
  kind: Kind = 'house',
  b = 0
) {
  solids.push({ x1, x2, z1, z2, h, color, kind, b })
}
// Perimeter, staggered courtyards and two wings
add(-34, 34, -34, -31, 6, 1)
add(-34, -32, -31, 30, 5, 2)
add(32, 34, -31, 30, 6, 0)
add(-34, 34, 30, 33, 7, 0)
add(-32, -11, 22, 30, 6, 1)
add(11, 32, 22, 30, 7, 3)
add(-32, -28, 12, 22, 5, 0)
add(27, 32, 14, 22, 4.5, 2)
add(-18, -7, -4, 15, 7.1, 0)
add(7, 17, 7, 15, 6.4, 1)
add(-22, -6, -23, -11, 6, 3)
add(-22, -18, -11, -9, 5, 3)
add(-32, -28, -18, -3, 6, 1)
add(13, 23, -20, -1, 7, 0)
add(7, 13, -23, -14, 6, 1)
add(4.8, 6.5, -9, 7, 2.45, 2, 'wall')
add(12, 14, -1, 3, 2.7, 3, 'wall')
add(-4, 3.2, -20, -14, 4.8, 2)
add(-32, -25, -31, -26, 6, 0)
add(18, 32, -31, -26, 5, 2)
add(29, 32, -13, -6, 5, 1)
add(23, 26, -9, -5, 3.1, 0, 'wall')
add(18, 21, 11, 14, 2.45, 3, 'wall')
add(-24, -21, 10, 13, 2.65, 2, 'wall')
// West covered passage and its cross-link into mid
add(-28, -18, -18, -4, 5.35, 0, 'roof', 4.3)
add(-18, -12, -11, -4, 4.95, 1, 'roof', 4.1)
add(-23, -18, -6.2, -4, 4.3, 1, 'wall')
add(-28, -26, -12, -10, 4.3, 1, 'wall')
// The south arcade and recessed twin gate leaves. Their opening is walkable.
add(-7, -3.6, 10.2, 13, 6.5, 2, 'gate')
add(3.6, 7, 10.2, 13, 6.5, 2, 'gate')
add(-3.6, 3.6, 10.2, 13, 6.5, 2, 'arch', 4.2)
add(-7, -3.3, 3, 4.6, 5.6, 0, 'gate')
add(3.3, 4.8, 3, 4.6, 5.6, 0, 'gate')
add(-3.3, 3.3, 3, 4.6, 5.6, 0, 'arch', 4)
add(-3.3, -1.25, 3.6, 3.94, 4, 0, 'door')
add(1.25, 3.3, 3.65, 3.99, 4, 0, 'door')
// Terraced catwalk with stairs at both ends
for (let i = 0; i < 9; i++) {
  add(6.5, 13, -10 + i * 0.5, -9.5 + i * 0.5, (i + 1) * 0.14, 0, 'step')
  add(6.5, 12, 1.5 + i * 0.5, 2 + i * 0.5, (9 - i) * 0.14, 0, 'step')
}
add(6.5, 13, -5.5, -1, 1.26, 0, 'step')
add(6.5, 12, -1, 1.5, 1.26, 0, 'step')
function crate(x: number, z: number, w = 1.8, h = 1.75, d = w, c = 0, b = 0) {
  add(x - w / 2, x + w / 2, z - d / 2, z + d / 2, b + h, c, 'crate', b)
}
crate(-8.6, 18.15, 2.1, 1.77)
crate(-6.86, 18.42, 1.33, 1.11)
crate(8.85, 18.55, 2.3, 1.84, 2.18, 1)
crate(7.02, 18.87, 1.34, 1.18)
crate(8, 26, 2)
crate(-5, 28, 2.4, 1.8)
crate(-4, 7.3, 2.3, 1.95)
crate(2.8, -2, 2, 1.55)
crate(-4.9, -6)
crate(-8.3, -24.3, 2.1)
crate(4.75, -18.4, 2.5, 1.95)
crate(-5.2, -29, 2.6, 1.9)
crate(10, -28.7)
crate(-15, -8, 1.8, 1.76)
crate(-21, -14, 2.2, 2.4)
crate(-26, 1.5, 2.8, 2.4, 2, 1)
crate(-21.3, 4, 2, 1.45)
crate(-30, 6, 2.65, 2.05)
crate(-19.3, 13, 1.8, 1.8)
crate(-24, 19, 2.5, 2.2)
crate(-13.6, 20.5, 2, 1.5)
crate(-21, -24.4)
crate(25, -18, 2.4, 2)
crate(29, 0, 2.45, 2.45)
crate(30.4, 11, 2.4, 2)
crate(25.7, 6.5, 2.2, 2, 2.2, 1)
crate(24.08, 6.6, 1.18, 1.1)
crate(20, 2, 2.2, 1.65)
crate(16, 18.7, 2.1, 2.1)
crate(24, 14.8)
crate(18, -24.8, 2.1, 2.05)
for (const [x, z] of [
  [-9.3, 21.2],
  [8.9, 16],
  [-12, 15.69],
  [13.75, 15.72],
  [-30, 12],
  [3, -30],
  [30, 6],
  [-17, -24],
  [-17, 21],
]) {
  add(x - 0.48, x + 0.48, z - 0.48, z + 0.48, 0.94, 0, 'pot')
}
export const radius = 0.34
const steps = solids.filter((s) => s.kind === 'step')
export const walls = solids.filter((s) => s.kind !== 'step' && s.b === 0)
export function floorAt(x: number, z: number) {
  if (x >= 6.5 && x <= 13 && z >= -10 && z <= 6) {
    for (const s of steps) if (x >= s.x1 && x <= s.x2 && z >= s.z1 && z <= s.z2) return s.h
  }
  return 0
}
export function inside(p: Point, s: Solid, r = 0) {
  return p.x > s.x1 - r && p.x < s.x2 + r && p.z > s.z1 - r && p.z < s.z2 + r
}
// Resolve each axis separately to preserve sliding along a wall.
export function move(p: Vec, dx: number, dz: number) {
  for (const axis of ['x', 'z'] as const) {
    const delta = axis === 'x' ? dx : dz
    if (!delta) continue
    const prev = p[axis]
    p[axis] += delta
    for (const s of walls) {
      if (!inside(p, s, radius) || p.y >= s.h - 0.001) continue
      p[axis] =
        axis === 'x' ? (delta > 0 ? s.x1 - radius : s.x2 + radius) : delta > 0 ? s.z1 - radius : s.z2 + radius
    }
    if (floorAt(p.x, p.z) > p.y + 0.17) p[axis] = prev
    else p.y = Math.max(p.y, floorAt(p.x, p.z))
  }
}
export function ground(p: Vec) {
  let y = floorAt(p.x, p.z)
  for (const s of walls) if (s.h <= p.y + 0.02 && inside(p, s, radius - 0.0001)) y = Math.max(y, s.h)
  return y
}
// Slab intersection. The reciprocal of the ray is shared across all boxes.
export function rayBox(
  p: Vec,
  inv: Vec,
  x1: number,
  x2: number,
  b: number,
  h: number,
  z1: number,
  z2: number
) {
  const ax = (x1 - p.x) * inv.x,
    bx = (x2 - p.x) * inv.x
  const az = (z1 - p.z) * inv.z,
    bz = (z2 - p.z) * inv.z
  const ay = (b - p.y) * inv.y,
    by = (h - p.y) * inv.y
  const near = Math.max(0, Math.min(ax, bx), Math.min(az, bz), Math.min(ay, by))
  return near <= Math.min(Math.max(ax, bx), Math.max(az, bz), Math.max(ay, by)) ? near : Infinity
}
export const inverse = (v: Vec) => ({ x: 1 / (v.x || 1e-10), y: 1 / (v.y || 1e-10), z: 1 / (v.z || 1e-10) })
export function obstacle(p: Vec, dir: Vec, limit = 100) {
  const inv = inverse(dir)
  let at = dir.y < 0 ? Math.min(limit, -p.y * inv.y) : limit
  for (const s of solids) at = Math.min(at, rayBox(p, inv, s.x1, s.x2, s.b, s.h, s.z1, s.z2))
  return at
}
export const lineClear = (a: Vec, b: Vec) => obstacle(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, 1) >= 1

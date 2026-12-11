// World units are metres. North is -Z. All bounds use the same coordinate system.
export type Point = { x: number; z: number }
export type Vec = Point & { y: number }
export type Rect = { x0: number; z0: number; x1: number; z1: number }
export type Solid = Rect & {
  bottom: number
  top: number
  kind: 'house' | 'crate' | 'door' | 'rail' | 'roof' | 'arch' | 'barrel'
  paint: number
}
export const RADIUS = 0.34,
  HEIGHT = 1.86,
  EYE = 1.64
export const sites = { A: { x: 23, z: -18 }, B: { x: -23, z: -18 } }
export type Site = keyof typeof sites
export const SITE_RADIUS = 4.8
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z)
export const siteAt = (a: Point): Site | null =>
  dist(a, sites.A) <= SITE_RADIUS ? 'A' : dist(a, sites.B) <= SITE_RADIUS ? 'B' : null
export const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
export const inside = (r: Rect, x: number, z: number, p = 0) =>
  x > r.x0 - p && x < r.x1 + p && z > r.z0 - p && z < r.z1 + p
export const blocks: Solid[] = []
function add(
  kind: Solid['kind'],
  x0: number,
  z0: number,
  x1: number,
  z1: number,
  top: number,
  paint = 0,
  bottom = 0
) {
  blocks.push({ x0, z0, x1, z1, bottom, top, kind, paint })
}
function house(x0: number, z0: number, x1: number, z1: number, h: number, paint = 0) {
  add('house', x0, z0, x1, z1, h, paint)
}
// The perimeter, defender barracks and the two market squares
house(-35, -32, 35, -28, 7, 2)
house(-35, -28, -31, 30, 6.6, 1)
house(31, -28, 35, 30, 6, 3)
house(-31, 28, 31, 32, 7, 0)
house(-17, -28, -8, -21, 5.8, 1)
house(8, -28, 17, -21, 7, 0)
house(-17, -16, -6, -10, 6.5, 3)
house(6, -16, 8, -10, 5.2, 1)
house(13, -16, 17, -10, 5.2, 1)
house(-31, -11, -26, -7, 5, 2)
house(17, -11, 24, -6, 6.5, 2)
// Tunnel bend and lower arcade
house(-21, -11, -17, -2, 5.5, 1)
house(-31, -3, -26, 6, 7.2, 2)
house(-21, 3, -16, 14, 5.8, 3)
house(-31, 12, -27, 17, 5, 0)
house(-27, 12, -23, 14, 4, 3)
add('roof', -31, -8, -21, -3, 5.3, 0, 4.5)
add('roof', -26, -3, -21, 9, 5.3, 0, 4.5)
add('roof', -21, -2, -15, 3, 5.2, 0, 4.5)
// Centre, twin doors and ramps leading to the upper walk
house(-17, -10, -6, -2, 5.4, 2)
house(-6, -9, -2.9, -7.6, 5.3, 1)
house(2.9, -9, 6, -7.6, 5.3, 1)
add('door', -2.9, -9.9, -0.7, -9.52, 4.45)
add('door', 0.9, -7.15, 2.9, -6.77, 4.45)
add('arch', -2.9, -9, 2.9, -7.6, 5.3, 0, 4.42)
house(6, -10, 8, -1, 4.5, 2)
house(13, -10, 17, 3, 6.4, 0)
add('rail', 8, -10, 8.36, -1, 2.15, 1)
add('rail', 12.64, -9, 13, 3, 2.15, 1)
house(17, -6, 21, 8, 5.4, 1)
house(21, 3, 25, 8, 4.4, 2)
// Attacker courtyard, carpet market and east lane
house(-31, 22, -8, 28, 6, 2)
house(8, 22, 31, 28, 5.4, 1)
house(-16, 3, -7, 14, 5.5, 1)
house(-7, 7.5, -3, 11, 6.3, 0)
house(3, 7.5, 7, 11, 6.3, 0)
add('arch', -3, 7.5, 3, 11, 6.3, 0, 5.1)
house(7, 7.5, 17, 14, 5.3, 3)
house(17, 8, 20, 14, 6.5, 2)
house(-16, 14, -12, 16, 4.6, 2)
house(22, 13, 26, 17, 4.15, 0)
house(-31, 17, -27, 22, 7, 3)
house(-11, 18.5, -8, 22, 5.25, 3)
house(9, 20.5, 18, 22, 4.6, 2)
// Physical cover. Higher stacks share their footprint with the lower box.
function crate(x: number, z: number, w = 1.7, d = w, h = w, paint = 0) {
  add('crate', x - w / 2, z - d / 2, x + w / 2, z + d / 2, h, paint)
}
function barrel(x: number, z: number) {
  add('barrel', x - 0.43, z - 0.43, x + 0.43, z + 0.43, 1.24)
}
crate(-6.15, 17.65, 1.98, 1.98, 1.98)
crate(-4.49, 17.83, 1.27, 1.42, 1.26)
barrel(-7.3, 19.15)
crate(7.23, 16.15, 1.93, 1.95, 3.85, 1)
crate(5.45, 16.43, 1.53, 1.5, 1.5)
crate(7.2, 18.04, 1.51, 1.48, 1.49)
barrel(5.93, 17.95)
crate(-5.4, 26.8, 2, 2, 2, 1)
crate(-4.94, 5.2, 1.9, 2, 1.98)
crate(-0.14, 0.65, 3.24, 2.3, 2.18, 1)
crate(4, -4, 2.2, 2.2, 1.36)
crate(-11.4, 0.87, 1.9, 1.85, 1.95, 1)
crate(-25.2, 7.6, 1.45, 1.45, 1.49)
crate(-22, -4.9, 1.6, 1.6, 1.8)
crate(-20.5, 20.7, 2.3, 2.3, 2.5)
barrel(-19, 21.3)
crate(17, 16.9, 2.45, 2.44, 1.55, 1)
crate(29.5, 9.8, 2.94, 3.1, 3.1)
crate(25.45, -3.96, 2.05, 2.04, 1.48, 1)
crate(30, -13, 1.9, 2.2, 2)
crate(19.28, -15.7, 2.68, 2.1, 2.4, 1)
crate(24.9, -20.4, 2.7, 2.3, 2.76)
crate(26.93, -20.4, 1.35, 1.71, 1.39)
crate(20.1, -25, 1.9, 1.84, 1.85)
barrel(21.5, -25)
crate(-26.44, -15.1, 3, 2, 2.25, 1)
crate(-21.58, -20.3, 2.9, 2.42, 2.67)
crate(-20.78, -14.68, 1.9, 1.9, 1.3)
crate(-29.8, -23.34, 2.1, 2.35, 3.6)
crate(-12, -17.04, 2, 2, 1.8, 1)
crate(9, -19.94, 2, 2, 1.8)
crate(-3.55, -12.48, 2.2, 2.2, 2.32)
crate(4.71, -22.8, 2.3, 2.3, 1.5, 1)
export const groundBlocks = blocks.filter((b) => b.bottom === 0)
export const rampSections = [
  { x0: 8, x1: 13, z0: -14, z1: -10, y0: 0, y1: 1.35 },
  { x0: 8, x1: 13, z0: -10, z1: 1, y0: 1.35, y1: 1.35 },
  { x0: 8, x1: 13, z0: 1, z1: 5, y0: 1.35, y1: 0 }
]
export function floorAt(x: number, z: number) {
  if (x < 8 || x > 13 || z < -14 || z > 5) return 0
  return Math.min(1.35, (z + 14) * 0.3375, (5 - z) * 0.3375)
}
export function location(p: Point) {
  const { x, z } = p
  if (z < -10.8 && Math.abs(x) > 16.9) return x > 0 ? 'A 点' : 'B 点'
  if (z < -18.4 && Math.abs(x) < 8.2) return 'CT 出生点'
  if (z < -15.9 && Math.abs(x) > 7) return '守卫长廊'
  if (z < -10.6 && x < 8) return '中路广场'
  if (x >= 8 && x <= 13 && z < 5) return '猫道'
  if (x >= 17) return 'A 大'
  if (x < -15 && z < 13) return 'B 洞'
  if (x < -8 && z < 4) return '地下通道'
  if (z > 14 && x < -8) return '西市'
  if (z > 14 && x > 8) return '东市'
  if (z < -5) return '中门'
  if (z < 11) return '中路'
  return 'T 出生点'
}

// Slab intersections. Direction may be unit length (ray), or a displacement (segment).
export function intersect(
  o: Vec,
  d: Vec,
  x0: number,
  y0: number,
  z0: number,
  x1: number,
  y1: number,
  z1: number,
  max: number
) {
  let lo = 0,
    hi = max
  if (Math.abs(d.x) < 1e-8) {
    if (o.x < x0 || o.x > x1) return Infinity
  } else {
    const a = (x0 - o.x) / d.x,
      b = (x1 - o.x) / d.x
    lo = Math.max(lo, Math.min(a, b))
    hi = Math.min(hi, Math.max(a, b))
    if (hi < lo) return Infinity
  }
  if (Math.abs(d.z) < 1e-8) {
    if (o.z < z0 || o.z > z1) return Infinity
  } else {
    const a = (z0 - o.z) / d.z,
      b = (z1 - o.z) / d.z
    lo = Math.max(lo, Math.min(a, b))
    hi = Math.min(hi, Math.max(a, b))
    if (hi < lo) return Infinity
  }
  if (Math.abs(d.y) < 1e-8) {
    if (o.y < y0 || o.y > y1) return Infinity
  } else {
    const a = (y0 - o.y) / d.y,
      b = (y1 - o.y) / d.y
    lo = Math.max(lo, Math.min(a, b))
    hi = Math.min(hi, Math.max(a, b))
  }
  return lo <= hi ? lo : Infinity
}
export function rayWorld(o: Vec, d: Vec, max: number) {
  let t = d.y < 0 ? Math.min(max, -o.y / d.y) : max
  for (const b of blocks) {
    const h = intersect(o, d, b.x0, b.bottom, b.z0, b.x1, b.top, b.z1, t)
    if (h < t) t = h
  }
  for (const r of rampSections) {
    const slope = (r.y1 - r.y0) / (r.z1 - r.z0)
    const h = intersect(
      { x: o.x, y: o.y - (o.z - r.z0) * slope, z: o.z },
      { x: d.x, y: d.y - d.z * slope, z: d.z },
      r.x0,
      -2,
      r.z0,
      r.x1,
      r.y0,
      r.z1,
      t
    )
    if (h < t) t = h
  }
  return t
}
export function visible(a: Vec, b: Vec) {
  return rayWorld(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, 1) >= 0.9999
}
export function clear(a: Point, b: Point, r = RADIUS + 0.035) {
  const dx = b.x - a.x,
    dz = b.z - a.z
  for (const box of groundBlocks) {
    if (
      (a.z < box.z0 - r && b.z < box.z0 - r) ||
      (a.z > box.z1 + r && b.z > box.z1 + r) ||
      (a.x < box.x0 - r && b.x < box.x0 - r) ||
      (a.x > box.x1 + r && b.x > box.x1 + r)
    )
      continue
    if (
      intersect(
        { x: a.x, y: 1, z: a.z },
        { x: dx, y: 0, z: dz },
        box.x0 - r,
        0,
        box.z0 - r,
        box.x1 + r,
        4,
        box.z1 + r,
        1
      ) <= 1
    )
      return false
  }
  // Paths along a raised edge may only enter via the sloped ends.
  const stepCount = Math.ceil(Math.hypot(dx, dz) / 0.38)
  let h = floorAt(a.x, a.z)
  for (let i = 1; i <= stepCount; i++) {
    const y = floorAt(a.x + (dx * i) / stepCount, a.z + (dz * i) / stepCount)
    if (Math.abs(y - h) > 0.24) return false
    h = y
  }
  return true
}

export interface Body extends Vec {
  vy: number
  grounded: boolean
}
export function move(p: Body, dx: number, dz: number, dt: number) {
  const r = RADIUS
  for (const k of ['x', 'z'] as const) {
    const prev = p[k]
    p[k] += k === 'x' ? dx : dz
    if (floorAt(p.x, p.z) > p.y + 0.23) {
      p[k] = prev
      continue
    }
    for (const b of blocks) {
      if (p.y + 0.025 >= b.top || p.y + HEIGHT <= b.bottom || !inside(b, p.x, p.z, r - 1e-7)) continue
      if (k === 'x') p.x = dx > 0 ? b.x0 - r : b.x1 + r
      else p.z = dz > 0 ? b.z0 - r : b.z1 + r
    }
  }
  let floor = floorAt(p.x, p.z)
  p.vy -= 22 * dt
  let y = p.y + p.vy * dt
  for (const b of blocks) {
    if (!inside(b, p.x, p.z, r - 0.00001)) continue
    if (b.top <= p.y + 0.025) floor = Math.max(floor, b.top)
    if (b.bottom >= p.y + HEIGHT && b.bottom < y + HEIGHT) {
      y = b.bottom - HEIGHT
      p.vy = 0
    }
  }
  p.grounded = y <= floor + (p.grounded ? 0.075 : 0)
  if (p.grounded) {
    y = floor
    p.vy = 0
  }
  p.y = y
}

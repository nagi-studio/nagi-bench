import * as T from 'three'
import { bake, box, part, group, link, ball, vec, cyl, canvas, type Paint } from './geometry.ts'
import { solids, blocks, boxes, gates, sites, palms } from './map.ts'
let seed = 19783
function rand() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
  return seed / 4294967296
}
const choice = (list: string[]) => list[Math.floor(rand() * list.length)]
const trim = '#ffe3b4',
  ochre = '#cc905c',
  shadow = '#925636',
  wood = '#69442e',
  iron = '#333841',
  blue = '#187c87'
function grit(c: CanvasRenderingContext2D, size: number, n: number) {
  for (let i = 0; i < n; i++) {
    c.fillStyle = rand() > 0.53 ? 'rgba(95,49,17,.09)' : 'rgba(255,255,240,.14)'
    c.fillRect(rand() * size, rand() * size, 1 + rand() ** 4 * 7, rand() * 3)
  }
}
function plaster() {
  return canvas(512, 512, (c) => {
    c.fillStyle = '#fff8ee'
    c.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 700; i++) {
      c.fillStyle = 'rgba(156,89,47,.025)'
      c.beginPath()
      c.ellipse(rand() * 512, rand() * 512, rand() * 55, rand() * 25, 0, 0, 7)
      c.fill()
    }
    for (let i = 0; i < 5; i++) {
      c.fillStyle = 'rgba(129,75,34,.09)'
      for (let j = 0; j < 512; j++) c.fillRect(j, 512, 1, -rand() * 16 - 16 * i)
    }
    grit(c, 512, 23000)
  })
}
function paving() {
  return canvas(2048, 2048, (c) => {
    c.fillStyle = '#c69f7a'
    c.fillRect(0, 0, 2048, 2048)
    for (let i = 0; i < 98; i++)
      for (let j = -1; j < 75; j++) {
        const x = (j + (i % 2) * 0.5) * 28,
          y = i * 21
        c.fillStyle = choice(['#ebcfaa', '#e7c8a3', '#e7c7a2', '#f2d5b0', '#edceaa', '#e4c39f'])
        c.fillRect(x, y, 27.35, 20.45)
      }
    for (let i = 0; i < 3800; i++) {
      c.fillStyle = rand() > 0.4 ? 'rgba(243,212,168,.18)' : 'rgba(202,150,96,.09)'
      c.beginPath()
      c.ellipse(rand() * 2048, rand() * 2048, rand() * 100, rand() * 58, 0, 0, 7)
      c.fill()
    }
    for (const b of solids) {
      if (b.low > 0) continue
      const f = 2048 / 68
      c.shadowColor = 'rgba(69,37,19,.75)'
      c.shadowBlur = 25
      c.fillStyle = '#99734d'
      c.fillRect((34 + b.x1) * f, (34 + b.z1) * f, (b.x2 - b.x1) * f, (b.z2 - b.z1) * f)
    }
    c.shadowBlur = 0
    grit(c, 2048, 74000)
    for (const p of sites) {
      c.save()
      c.translate(((34 + p.x) * 2048) / 68, ((34 + p.z) * 2048) / 68)
      c.strokeStyle = c.fillStyle = 'rgba(175,55,22,.82)'
      c.lineWidth = 6
      c.beginPath()
      c.arc(0, 0, 138, 0, Math.PI * 2)
      c.stroke()
      c.font = 'bold 152px sans-serif'
      c.textAlign = 'center'
      c.fillText(p.name, 0, 54)
      c.restore()
    }
  })
}
function sign(label: string, dir: number) {
  const map = canvas(384, 256, (c) => {
    c.translate(192, 128)
    c.fillStyle = c.strokeStyle = label === 'A' ? '#b82a16' : '#105675'
    c.rotate(-0.045)
    c.lineWidth = 17
    c.lineCap = 'square'
    c.font = '1000 205px sans-serif'
    c.textAlign = 'center'
    c.fillText(label, -dir * 66, 75)
    c.scale(dir, 1)
    c.beginPath()
    c.moveTo(32, -3)
    c.lineTo(161, -3)
    c.moveTo(113, -50)
    c.lineTo(163, -3)
    c.lineTo(113, 45)
    c.stroke()
    c.globalCompositeOperation = 'source-atop'
    for (let i = 0; i < 500; i++) c.fillRect(rand() * 384 - 192, rand() * 256 - 128, 3, rand() * 10)
    c.globalCompositeOperation = 'destination-out'
    for (let i = 0; i < 2300; i++) c.fillRect(rand() * 384 - 192, rand() * 256 - 128, rand() * 4, rand() * 3)
  })
  return new T.MeshStandardMaterial({ map, alphaTest: 0.5 })
}
function tiles() {
  const map = canvas(512, 64, (c) => {
    c.fillStyle = '#154a58'
    c.fillRect(0, 0, 512, 64)
    for (let i = 0; i < 8; i++) {
      c.save()
      c.translate(i * 64 + 32, 32)
      c.rotate(Math.PI / 4)
      c.fillStyle = '#f6cd83'
      c.fillRect(-21, -21, 42, 42)
      c.fillStyle = '#39a7a1'
      c.fillRect(-17, -17, 34, 34)
      c.fillStyle = '#fff1c6'
      c.fillRect(-7, -7, 14, 14)
      c.restore()
    }
  })
  return new T.MeshStandardMaterial({ map })
}
function arch(g: T.Group, r: number, h: number, depth: number, mat: Paint) {
  const base = h - r,
    shape = new T.Shape()
  shape.moveTo(-r, base)
  shape.lineTo(-r, h + 0.16)
  shape.lineTo(r, h + 0.16)
  shape.lineTo(r, base)
  for (let i = 0; i <= 24; i++)
    shape.lineTo(r * Math.cos((i * Math.PI) / 24), base + r * Math.sin((i * Math.PI) / 24))
  part(g, new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false }), mat, 0, 0, -depth)
  for (const z of [0.025, -depth - 0.025]) {
    for (let i = 0; i < 21; i++) {
      const angle = (Math.PI * (i + 0.5)) / 21,
        rad = r + 0.2
      box(
        g,
        i === 10 ? ochre : i % 3 === 0 ? '#ecc28e' : trim,
        Math.cos(angle) * rad,
        base + Math.sin(angle) * rad,
        z,
        0.4,
        (r + 0.15) * 0.145,
        0.19,
      ).rotation.z = angle
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < 6; i++)
        box(
          g,
          i % 2 === 0 ? '#edc291' : trim,
          side * (r + 0.2),
          ((i + 0.5) * base) / 6,
          z,
          0.4,
          base / 6 - 0.012,
          0.2,
        )
      box(g, trim, side * (r + 0.2), base, z, 0.58, 0.19, 0.37)
    }
  }
}
function doors(g: T.Group, r: number, d: number) {
  for (const side of [-1, 1]) {
    const leaf = group(g, side * r, 0, 0)
    leaf.rotation.y = -Math.atan2(d, -side * 0.93)
    const w = Math.hypot(0.93, d)
    box(leaf, '#482f26', w / 2, 1.74, 0, w, 3.48, 0.17)
    for (let j = 0; j < 9; j++)
      box(leaf, j % 2 ? '#875035' : '#9e6037', (w * (j + 0.5)) / 9, 1.74, 0, w / 9 - 0.016, 3.48, 0.185)
    for (const y of [0.18, 1.32, 2.37, 3.29]) {
      box(leaf, iron, w / 2, y, 0, w, 0.135, 0.23)
      for (let i = 0; i < 5; i++) box(leaf, '#c09564', (w * (i + 0.5)) / 5, y, 0, 0.056, 0.055, 0.26)
    }
    for (const x of [0.06, w - 0.06]) box(leaf, wood, x, 1.73, 0, 0.12, 3.5, 0.21)
    part(leaf, new T.TorusGeometry(0.13, 0.024, 6, 12), '#cc9556', w - 0.32, 1.56, side * 0.14)
  }
}
function windowFrame(g: T.Group, x: number, y: number, z: number) {
  box(g, shadow, x, y, z, 1.15, 1.84, 0.19)
  box(g, '#20323b', x, y, z + 0.035, 1, 1.63, 0.18)
  for (const side of [-1, 1]) {
    const shutter = group(g, x + 0.268 * side, y, z + 0.147)
    shutter.rotation.y = -side * 0.18
    box(shutter, '#19565f', 0, 0, 0, 0.49, 1.55, 0.087)
    for (let i = 0; i < 11; i++)
      box(shutter, blue, 0, i * 0.128 - 0.64, 0.05, 0.414, 0.088, 0.07).rotation.x = -0.21
  }
  for (const v of [-1, 1]) box(g, trim, x, y + v * 0.92, z, 1.39, 0.14, 0.5)
}
function palm(g: T.Group, x: number, z: number, h: number) {
  const base = group(g, x, 0, z)
  base.rotation.z = rand() * 0.082 - 0.041
  for (let i = 0; i < 18; i++)
    cyl(base, i % 3 ? wood : '#865c39', 0, ((i + 0.5) * h) / 18, 0, 0.22 - i * 0.002, 0.165, h / 18 + 0.018)
  for (let i = 0; i < 23; i++) {
    const leaf = group(base, 0, h, 0)
    leaf.rotation.y = i * 2.4
    const rise = (i / 23) * 2.5,
      len = 2.15 + rand() * 1.7
    const at = (t: number) => vec(len * t, Math.sin(t * 2.65) * (0.55 + rise * 0.43) + t * (rise - 1.6), 0)
    const verts: number[] = []
    for (let j = 0; j < 12; j++) {
      const t = j / 12,
        a = at(t),
        b = at(t + 0.08),
        w = 0.43 * Math.sin(t * 3.14) ** 0.6
      for (const s of [-1, 1]) {
        const tip = at(t + 0.19).add(vec(0, -0.22, w * s))
        verts.push(
          ...a.toArray(),
          ...b.toArray(),
          ...tip.toArray(),
          ...a.toArray(),
          ...tip.toArray(),
          ...at(t + 0.116)
            .add(vec(0, -0.19, w * s))
            .toArray(),
        )
      }
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
    geo.computeVertexNormals()
    part(
      leaf,
      geo,
      choice(i < 10 ? ['#386340', '#345638', '#597136'] : ['#6d8c37', '#88a040', '#447748']),
      0,
      0,
      0,
    )
  }
}
function wire(g: T.Group, a: T.Vector3, b: T.Vector3, sag: number) {
  const mid = a.clone().lerp(b, 0.5)
  mid.y -= sag * 2
  part(g, new T.TubeGeometry(new T.QuadraticBezierCurve3(a, mid, b), 18, 0.021, 4, false), '#323339', 0, 0, 0)
}
function tower(g: T.Group, x: number, z: number, h: number, tile: Paint) {
  const t = group(g, x, 0, z)
  box(t, '#e5ad73', 0, h * 0.5, 0, 3.1, h, 3.1)
  for (let i = 0; i < 4; i++) {
    const side = group(t)
    side.rotation.y = (i * Math.PI) / 2
    for (let j = -1; j <= 1; j++) {
      box(side, '#793f29', j * 0.76, h - 2.1, 1.56, 0.43, 1.55, 0.03)
      box(side, '#493935', j * 0.76, h - 1.96, 1.585, 0.26, 1.26, 0.04)
      box(side, trim, j * 0.76, h - 1.3, 1.56, 0.52, 0.11, 0.18)
    }
    box(side, tile, 0, h - 0.56, 1.57, 3.1, 0.4, 0.04)
  }
  for (const y of [h - 3.25, h - 0.14, h + 0.12]) box(t, trim, 0, y, 0, 3.52, 0.2, 3.52)
  box(t, '#e5af78', 0, h + 0.97, 0, 1.82, 1.82, 1.82)
  box(t, trim, 0, h + 1.83, 0, 2.06, 0.16, 2.06)
  ball(t, blue, 0, h + 1.9, 0, 1, 1.1, 1)
  cyl(t, '#ac792e', 0, h + 3.15, 0, 0.045, 0.07, 1.2)
  ball(t, '#ffba46', 0, h + 3.28, 0, 0.16)
}
export function scenery(scene: T.Scene) {
  seed = 19783
  const g = group(scene),
    tile = tiles(),
    stucco = plaster()
  const mat = (color: string) => new T.MeshStandardMaterial({ color, map: stucco })
  const floor = new T.MeshStandardMaterial({ map: paving() })
  part(g, new T.PlaneGeometry(68, 68), floor, 0, 0, 0).rotation.x = -Math.PI / 2
  for (const b of blocks) {
    const { x1, x2, z1, z2, high: h, low } = b,
      w = x2 - x1,
      d = z2 - z1,
      x = (x1 + x2) / 2,
      z = (z1 + z2) / 2
    const color =
      b.kind === 'house' ? choice(['#efbc89', '#fff0cc', '#dc9763', '#f4c593', '#ffe3b3']) : '#f2be87'
    box(g, mat(color), x, (h + low) / 2, z, w, h - low, d)
    if (b.kind === 'roof') continue
    box(g, trim, x, h, z, w + 0.27, 0.2, d + 0.27)
    box(g, ochre, x, h - 0.25, z, w + 0.12, 0.095, d + 0.12)
    if (low) continue
    box(g, '#b98560', x, 0.25, z, w + 0.056, 0.5, d + 0.056)
    box(g, '#dca779', x, 0.52, z, w + 0.11, 0.09, d + 0.11)
    if (b.kind !== 'house' || h < 4.5) continue
    for (let i = 0; i < 4; i++) {
      const side = group(g, x, 0, z)
      side.rotation.y = (i * Math.PI) / 2
      const width = i % 2 ? d : w,
        depth = i % 2 ? w : d
      for (let j = 1; j <= Math.floor(width / 3.3); j++) {
        if (rand() < 0.24) continue
        windowFrame(side, width * (j / (Math.floor(width / 3.3) + 1) - 0.5), h - 1.93, depth / 2)
      }
      if (width > 5 && rand() < 0.68) {
        const door = group(side, 0, 0, depth / 2 + 0.02)
        box(door, shadow, 0, 1.34, 0, 1.92, 2.68, 0.14)
        box(door, '#124656', 0, 1.26, 0.05, 1.69, 2.52, 0.12)
        for (let j = 0; j < 12; j++) box(door, blue, (j - 5.5) * 0.135, 1.25, 0.12, 0.124, 2.49, 0.05)
        for (const y of [0.24, 1.38, 2.24]) box(door, '#294148', 0, y, 0.16, 1.68, 0.076, 0.05)
        box(door, trim, 0, 2.72, 0, 2.18, 0.22, 0.58)
      }
    }
    if (w > 5 && d > 4) {
      box(g, mat('#f7d09c'), x, h + 0.9, z, w * 0.64, 1.8, d * 0.73)
      box(g, trim, x, h + 1.8, z, w * 0.64 + 0.12, 0.14, d * 0.73 + 0.12)
      cyl(g, iron, x + 0.46, h + 2.6, z, 0.036, 0.046, 2.7)
      for (let i = 0; i < 3; i++) box(g, iron, x + 0.46, h + 3.8 - i * 0.19, z, 1.1, 0.032, 0.031)
    }
  }
  const signs = [sign('B', -1), sign('A', 1)]
  for (const gate of gates) {
    const { r, z, h, depth } = gate,
      front = group(g, 0, 0, z)
    arch(front, r, z > 0 ? 5 : 4.8, 2, mat('#f2be87'))
    doors(front, r, depth)
    box(front, tile, 0, h - 0.62, 0.04, 6.3, 0.43, 0.09)
    for (const s of [-1, 1]) {
      const xx = s * 3.36
      box(front, '#e7ae77', xx, h / 2, 0.075, 0.49, h, 0.21)
      for (const y of [0.41, 3.67, h - 0.1]) box(front, trim, xx, y, 0.1, 0.64, 0.17, 0.39)
      if (z > 0) {
        part(front, new T.PlaneGeometry(4, 2.67), signs[+(s > 0)], s * 5.98, 3.14, 0.025)
        for (let j = 0; j < 5; j++) box(front, wood, s * (4.15 + j * 0.98), h - 0.65, 0.14, 0.22, 0.2, 0.62)
      }
      box(front, iron, xx, 3.05, 0.43, 0.25, 0.55, 0.24)
      box(front, '#ffdb87', xx, 3.05, 0.45, 0.268, 0.39, 0.26)
      cyl(front, iron, xx, 3.41, 0.43, 0.06, 0.25, 0.22, 4)
    }
    for (let i = -5; i <= 5; i++) box(front, '#f2c894', i * 0.8, h + 0.34, -0.25, 0.48, 0.6, 0.53)
  }
  for (const [x, z, angle, site] of [
    [21, -30.96, 0, 1],
    [-21, -30.96, 0, 0],
    [-16.04, -16, -Math.PI / 2, 0],
    [13.04, -21, Math.PI / 2, 1],
    [0, -17.95, 0, 1],
    [0, -22.06, Math.PI, 0],
  ]) {
    const facade = group(g, x, 2.3, z)
    facade.rotation.y = angle
    const siteMarker = !!(Math.abs(x) > 0)
    box(facade, '#e9c391', 0, 0, 0, 4.7, 3.2, 0.1)
    part(facade, new T.PlaneGeometry(4.32, 2.76), signs[site], 0, 0, 0.075)
    if (siteMarker) {
      box(facade, tile, 0, 1.83, 0, 5.1, 0.51, 0.13)
      box(facade, trim, 0, 2.12, 0, 5.35, 0.15, 0.3)
    }
  }
  for (const z of [-9, 5, 15]) arch(group(g, -28.5, 0, z), 4.9, 5.9, 0.65, ochre)
  for (const z of [-8, 10]) {
    const a = z === 10 ? 0.31 : -0.31
    const ramp = box(g, '#e4bd8d', 12, 0.775 - 0.2, z + Math.sign(a) * 2.5, 8, 0.42, 5 * Math.sqrt(1 + a * a))
    ramp.rotation.x = Math.atan(a)
  }
  box(g, '#e4bd8d', 12, 0.775, 1, 8, 1.55, 18)
  for (const b of boxes) {
    const w = b.x2 - b.x1,
      h = b.high - b.low,
      crate = group(g, b.x1 + w / 2, b.low + h / 2, b.z1 + w / 2)
    box(crate, wood, 0, 0, 0, w - 0.024, h - 0.024, w - 0.024)
    for (let j = 0; j < 7; j++)
      box(crate, '#a97147', ((j - 3) * w) / 7, h / 2, 0, w / 7 - 0.013, 0.02, w - 0.04)
    for (let i = 0; i < 4; i++) {
      const side = group(crate)
      side.rotation.y = (i * Math.PI) / 2
      for (let j = 0; j < 7; j++)
        box(
          side,
          choice(['#a16b3d', '#b27c4a', '#bc8850', '#a87342']),
          ((j - 3) * w) / 7,
          0,
          w / 2,
          w / 7 - 0.012,
          h,
          0.03,
        )
      for (const s of [-1, 1]) {
        box(side, '#845432', 0, s * (h / 2 - 0.088), w / 2, w, 0.17, 0.13)
        box(side, '#c5965f', s * (w / 2 - 0.09), 0, w / 2, 0.155, h - 0.3, 0.125)
        for (const t of [-1, 1])
          box(side, iron, s * (w / 2 - 0.095), t * (h / 2 - 0.085), w / 2 + 0.071, 0.067, 0.067, 0.023)
      }
      for (const sx of [-1, 1])
        for (const sy of [-1, 1]) {
          box(side, '#544840', sx * (w / 2 - 0.1), sy * (h / 2 - 0.084), w / 2 + 0.066, 0.22, 0.151, 0.012)
        }
      box(side, '#d19c60', 0, 0, w / 2 + 0.02, 0.145, Math.hypot(w - 0.34, h - 0.32), 0.08).rotation.z =
        Math.atan2(w - 0.34, h - 0.32)
    }
  }
  tower(g, -7.5, 8.5, 9.65, tile)
  tower(g, 22, -1, 15, tile)
  tower(g, -27, -36, 14, tile)
  for (const [x, z, h] of [
    [5.8, -1.8, 8.3],
    [-14, 8, 10],
    [-11, -5, 9],
    [21, -36, 10],
  ]) {
    cyl(g, trim, x, h - 1.6, z, 2.87, 2.91, 3.2, 20)
    cyl(g, blue, x, h, z, 3.1, 3.07, 0.24, 24)
    ball(g, '#169897', x, h, z, 2.9, 2.69, 2.9)
    cyl(g, ochre, x, h + 2.95, z, 0.035, 0.1, 1)
  }
  for (const [x, z, h] of palms) palm(g, x, z, h)
  for (let i = 0; i < 3; i++)
    wire(g, vec(-12, 9 + i * 0.24, 19), vec(12, 7 + i * 0.45, 18 - i * 2), 2.4 + i * 0.42)
  wire(g, vec(-9, 7, 24), vec(-5, 12, 4), 3.5)
  wire(g, vec(9, 7, 23), vec(6, 9, 4), 2.1)
  for (let i = 0; i < 50; i++) {
    const a = i * 2.4
    cyl(g, '#c8a68e', Math.sin(a) * 64, 0, Math.cos(a) * 64, 1 + rand() * 7, 13, 15 + rand() * 26, 7)
  }
  bake(g)
  for (const obj of g.children)
    if (obj instanceof T.Mesh && !obj.material.map) obj.material.side = T.DoubleSide
}

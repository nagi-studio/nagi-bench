import * as T from 'three'

export const PI = Math.PI,
  H = PI / 2
export type Col = number | string | T.Color
export type Surface = T.Material
const cube = new T.BoxGeometry()
const rect = new T.PlaneGeometry()
const vn = new T.Vector3()
export function paint(size: number, draw: (ctx: CanvasRenderingContext2D, n: number) => void) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  draw(c.getContext('2d')!, size)
  const texture = new T.CanvasTexture(c)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  return texture
}
export function surface(map?: T.Texture) {
  return new T.MeshLambertMaterial({ vertexColors: true, map: map || null, flatShading: true })
}
type Batch = { p: number[]; c: number[]; n: number[]; uv: number[] }
// A batch has one material and one draw call. Transforms are baked once on the CPU.
export class Build {
  batches = new Map<Surface, Batch>()
  base: Surface
  transform = new T.Matrix4()
  constructor(base = surface()) {
    this.base = base
  }
  at(x: number, y: number, z: number, rx: number, ry: number, rz: number, fn: () => void) {
    const prev = this.transform
    this.transform = prev
      .clone()
      .multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z))
    fn()
    this.transform = prev
  }
  shape(
    g: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col: Col,
    mat = this.base,
    tile = 0,
    shade = 0
  ) {
    let batch = this.batches.get(mat)
    if (!batch) {
      batch = { p: [], n: [], c: [], uv: [] }
      this.batches.set(mat, batch)
    }
    const { p, n, c, uv } = batch
    const m = this.transform.clone().multiply(new T.Matrix4().makeScale(w, h, d).setPosition(x, y, z))
    const rot = new T.Matrix3().getNormalMatrix(m)
    const color = new T.Color(col)
    const pos = g.getAttribute('position'),
      norm = g.getAttribute('normal'),
      coords = g.getAttribute('uv')
    const idx = g.index
    for (let i = 0; i < (idx ? idx.count : pos.count); i++) {
      const j = idx ? idx.getX(i) : i
      vn.fromBufferAttribute(pos, j).applyMatrix4(m)
      p.push(vn.x, vn.y, vn.z)
      const f = 1 - shade * (0.5 - pos.getY(j))
      c.push(color.r * f, color.g * f, color.b * f)
      vn.fromBufferAttribute(norm, j).applyMatrix3(rot).normalize()
      n.push(vn.x, vn.y, vn.z)
      if (tile) {
        const a = Math.abs(vn.x),
          b = Math.abs(vn.y)
        uv.push(
          (a > 0.6 ? p[p.length - 1] : p[p.length - 3]) / tile,
          (b > 0.6 ? p[p.length - 1] : p[p.length - 2]) / tile
        )
      } else if (coords) uv.push(coords.getX(j), coords.getY(j))
      else uv.push(0, 0)
    }
  }
  box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col: Col,
    mat = this.base,
    tile = 0,
    shade = 0
  ) {
    this.shape(cube, x, y, z, w, h, d, col, mat, tile, shade)
  }
  plane(x: number, y: number, z: number, w: number, h: number, col: Col, mat: Surface) {
    this.shape(rect, x, y, z, w, h, 1, col, mat)
  }
  cyl(x: number, y: number, z: number, r1: number, r2: number, h: number, col: Col, s = 10, mat = this.base) {
    this.shape(new T.CylinderGeometry(r1, r2, 1, s), x, y, z, 1, h, 1, col, mat)
  }
  oval(x: number, y: number, z: number, w: number, h: number, d: number, col: Col, s = 10) {
    this.shape(new T.SphereGeometry(0.5, s, Math.max(5, s / 2)), x, y, z, w, h, d, col)
  }
  beam(a: number[], b: number[], width: number, depth: number, col: Col) {
    const v = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    this.at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, 0, Math.atan2(v.x, v.z), 0, () => {
      this.at(0, 0, 0, -Math.atan2(v.y, Math.hypot(v.x, v.z)), 0, 0, () =>
        this.box(0, 0, 0, width, depth, v.length() + 0.007, col)
      )
    })
  }
  // Extruded faceted outline in the local XY plane
  profile(points: number[][], z: number, depth: number, col: Col, bevel = 0) {
    const path = new T.Shape(points.map((p) => new T.Vector2(p[0], p[1])))
    const g = new T.ExtrudeGeometry(path, {
      depth,
      bevelEnabled: !!bevel,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: 1,
      curveSegments: 8,
    })
    this.shape(g, 0, 0, z, 1, 1, 1, col)
  }
  done(shadow = true) {
    const group = new T.Group()
    for (const [material, b] of this.batches) {
      const geo = new T.BufferGeometry()
      for (const [name, data] of [
        ['position', b.p],
        ['normal', b.n],
        ['color', b.c],
        ['uv', b.uv],
      ] as const) {
        geo.setAttribute(name, new T.Float32BufferAttribute(data, name === 'uv' ? 2 : 3))
      }
      const mesh = new T.Mesh(geo, material)
      mesh.receiveShadow = true
      mesh.castShadow = shadow && !material.transparent
      group.add(mesh)
    }
    this.batches.clear()
    return group
  }
}
export function random(seed = 157) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
export function blob() {
  return new T.MeshBasicMaterial({
    map: paint(96, (c, n) => {
      const g = c.createRadialGradient(48, 48, 1, 48, 48, 48)
      g.addColorStop(0, '#1f1311b8')
      g.addColorStop(0.55, '#24152a55')
      g.addColorStop(1, '#25122500')
      c.fillStyle = g
      c.fillRect(0, 0, n, n)
    }),
    transparent: true,
    depthWrite: false,
    vertexColors: true,
  })
}

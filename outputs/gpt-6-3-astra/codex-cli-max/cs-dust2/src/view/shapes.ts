import * as T from 'three'

export type Obj = T.Object3D
export type Paint = number | string | T.Material
export const random = (seed: number) => () => {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
  return seed / 4294967296
}
export function group(parent: Obj, x = 0, y = 0, z = 0, ry = 0) {
  const t = new T.Group()
  t.position.set(x, y, z)
  t.rotation.y = ry
  parent.add(t)
  return t
}
const cube = new T.BoxGeometry()
const ico = new T.IcosahedronGeometry(1, 0)
const colors = new Map<Paint, T.Material>()
export function mat(p: Paint) {
  if (p instanceof T.Material) return p
  if (!colors.has(p)) colors.set(p, new T.MeshLambertMaterial({ color: p }))
  return colors.get(p)!
}
export function mesh(parent: Obj, g: T.BufferGeometry, p: Paint, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(g, mat(p))
  m.position.set(x, y, z)
  parent.add(m)
  return m
}
export function box(parent: Obj, p: Paint, x: number, y: number, z: number, w: number, h: number, d: number) {
  const m = mesh(parent, cube, p, x, y, z)
  m.scale.set(w, h, d)
  return m
}
export function lump(parent: Obj, p: Paint, x: number, y: number, z: number, w: number, h = w, d = w) {
  const m = mesh(parent, ico, p, x, y, z)
  m.scale.set(w, h, d)
  return m
}
export function tube(
  parent: Obj,
  p: Paint,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
  rt = r,
  n = 10
) {
  const g = new T.CylinderGeometry(rt, r, h, n).toNonIndexed()
  g.computeVertexNormals()
  return mesh(parent, g, p, x, y, z)
}
export function beam(parent: Obj, p: Paint, a: number[], b: number[], w: number, d = w) {
  const v = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2])
  const m = box(parent, p, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, w, v.length(), d)
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize())
  return m
}
// A chamfered rectangular prism, extruded along local Z.
export function bevel(
  parent: Obj,
  p: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  c = 0.03
) {
  const a = w / 2,
    b = h / 2,
    s = new T.Shape()
  s.moveTo(-a + c, -b)
  s.lineTo(a - c, -b)
  s.lineTo(a, -b + c)
  s.lineTo(a, b - c)
  s.lineTo(a - c, b)
  s.lineTo(-a + c, b)
  s.lineTo(-a, b - c)
  s.lineTo(-a, -b + c)
  s.closePath()
  return mesh(parent, new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), p, x, y, z - d / 2)
}
export function canvasMap(w: number, h: number, fn: (c: CanvasRenderingContext2D) => void, repeat = false) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  fn(canvas.getContext('2d')!)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 2
  if (repeat) map.wrapS = map.wrapT = T.RepeatWrapping
  return map
}
export function panel(parent: Obj, p: Paint, x: number, y: number, z: number, w: number, h: number, ry = 0) {
  const m = mesh(parent, new T.PlaneGeometry(w, h), p, x, y, z)
  m.rotation.y = ry
  return m
}
export function flatMaterial(map: T.Texture, unlit = false) {
  const opts = { map, transparent: true, depthWrite: false }
  return unlit ? new T.MeshBasicMaterial(opts) : new T.MeshLambertMaterial(opts)
}
export function textureBox(
  parent: Obj,
  p: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  scale = 3
) {
  const g = new T.BoxGeometry(w, h, d),
    uv = g.attributes.uv
  for (let i = 0; i < uv.count; i++) {
    const side = i >> 3
    uv.setXY(i, (uv.getX(i) * (side === 0 ? d : w)) / scale, (uv.getY(i) * (side === 1 ? d : h)) / scale)
  }
  return mesh(parent, g, p, x, y, z)
}
// Flatten static parts into vertex-coloured batches, retaining one batch per texture.
export function bake(root: T.Group, shadow = true) {
  const batches = new Map<T.Material | null, { p: number[]; n: number[]; c: number[]; uv: number[] }>()
  root.updateWorldMatrix(true, true)
  const inv = root.matrixWorld.clone().invert()
  const pos = new T.Vector3(),
    normal = new T.Vector3(),
    norm = new T.Matrix3(),
    model = new T.Matrix4()
  root.traverse((o) => {
    if (!(o instanceof T.Mesh)) return
    const g = o.geometry as T.BufferGeometry
    const m = o.material as T.MeshLambertMaterial
    const key = m.map || m.transparent || m.type !== 'MeshLambertMaterial' ? m : null
    if (!batches.has(key)) batches.set(key, { p: [], n: [], c: [], uv: [] })
    const { p, n, c, uv } = batches.get(key)!
    model.multiplyMatrices(inv, o.matrixWorld)
    norm.getNormalMatrix(model)
    const a = g.attributes
    for (let i = 0; i < (g.index?.count ?? a.position.count); i++) {
      const j = g.index ? g.index.getX(i) : i
      pos.fromBufferAttribute(a.position, j).applyMatrix4(model)
      normal.fromBufferAttribute(a.normal, j).applyMatrix3(norm).normalize()
      p.push(pos.x, pos.y, pos.z)
      n.push(normal.x, normal.y, normal.z)
      if (!key) c.push(m.color.r, m.color.g, m.color.b)
      if (key) uv.push(a.uv?.getX(j) ?? 0, a.uv?.getY(j) ?? 0)
    }
  })
  root.clear()
  for (const [m, a] of batches) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(a.p, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(a.n, 3))
    if (a.c.length) g.setAttribute('color', new T.Float32BufferAttribute(a.c, 3))
    if (a.uv.length) g.setAttribute('uv', new T.Float32BufferAttribute(a.uv, 2))
    const t = mesh(root, g, m ?? new T.MeshLambertMaterial({ vertexColors: true }))
    t.receiveShadow = shadow
    t.castShadow = shadow && !m?.transparent
  }
}
export function contactMaterial() {
  return flatMaterial(
    canvasMap(128, 128, (c) => {
      const a = c.createRadialGradient(64, 64, 0, 64, 64, 64)
      a.addColorStop(0, 'rgba(49,23,12,.63)')
      a.addColorStop(0.56, 'rgba(47,22,16,.28)')
      a.addColorStop(1, 'rgba(49,21,11,0)')
      c.fillStyle = a
      c.fillRect(0, 0, 128, 128)
    }),
    true
  )
}

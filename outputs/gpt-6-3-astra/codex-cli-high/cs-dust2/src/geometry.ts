import * as T from 'three'
export const vec = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
export const cube = new T.BoxGeometry()
export const group = (parent: T.Object3D, x = 0, y = 0, z = 0) => {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}
export type Paint = string | T.Material
const palettes = new Map<string, T.MeshLambertMaterial>()
export function paint(c: Paint) {
  if (typeof c !== 'string') return c
  if (!palettes.has(c)) palettes.set(c, new T.MeshLambertMaterial({ color: c, flatShading: true }))
  return palettes.get(c)!
}
export function part(g: T.Object3D, geo: T.BufferGeometry, c: Paint, x: number, y: number, z: number) {
  const m = new T.Mesh(geo, paint(c))
  m.position.set(x, y, z)
  g.add(m)
  return m
}
export function box(
  g: T.Object3D,
  c: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
) {
  const m = part(g, cube, c, x, y, z)
  m.scale.set(w, h, d)
  return m
}
export function cyl(
  g: T.Object3D,
  c: Paint,
  x: number,
  y: number,
  z: number,
  top: number,
  bot: number,
  h: number,
  n = 10,
) {
  return part(g, new T.CylinderGeometry(top, bot, h, n), c, x, y, z)
}
export function link(g: T.Object3D, c: Paint, a: T.Vector3, b: T.Vector3, r: number, end = r, n = 8) {
  const p = a.clone().lerp(b, 0.5)
  const m = cyl(g, c, p.x, p.y, p.z, end, r, a.distanceTo(b), n)
  m.quaternion.setFromUnitVectors(vec(0, 1, 0), b.clone().sub(a).normalize())
  return m
}
export function ball(g: T.Object3D, c: Paint, x: number, y: number, z: number, w: number, h = w, d = w) {
  const m = part(g, new T.SphereGeometry(1, 10, 7), c, x, y, z)
  m.scale.set(w, h, d)
  return m
}
export function canvas(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  draw(el.getContext('2d', { willReadFrequently: true })!)
  const t = new T.CanvasTexture(el)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 1
  return t
}
// Bake rigid parts into indexed meshes, keeping just one draw per surface type.
export function bake(root: T.Group) {
  const batches = new Map<
    string,
    { p: number[]; n: number[]; c: number[]; uv: number[]; idx: number[]; mat: T.MeshLambertMaterial }
  >()
  root.updateWorldMatrix(true, true)
  const inv = root.matrixWorld.clone().invert()
  const tmp = vec(0, 0, 0)
  root.traverse((child) => {
    if (!(child instanceof T.Mesh)) return
    const mat = child.material as T.MeshLambertMaterial
    const key = mat.map?.uuid || 'plain'
    if (!batches.has(key))
      batches.set(key, {
        p: [],
        n: [],
        c: [],
        uv: [],
        idx: [],
        mat: new T.MeshLambertMaterial({
          map: mat.map,
          vertexColors: true,
          flatShading: true,
          side: mat.side,
          alphaTest: mat.alphaTest,
        }),
      })
    const b = batches.get(key)!,
      offset = b.p.length / 3
    const matrix = inv.clone().multiply(child.matrixWorld),
      nm = new T.Matrix3().getNormalMatrix(matrix)
    const geo = child.geometry as T.BufferGeometry,
      attr = geo.attributes
    for (let i = 0; i < attr.position.count; i++) {
      tmp.fromBufferAttribute(attr.position, i).applyMatrix4(matrix)
      b.p.push(tmp.x, tmp.y, tmp.z)
      if (attr.normal) tmp.fromBufferAttribute(attr.normal, i).applyNormalMatrix(nm)
      b.n.push(tmp.x, tmp.y, tmp.z)
      b.c.push(mat.color.r, mat.color.g, mat.color.b)
      b.uv.push(attr.uv?.getX(i) ?? 0, attr.uv?.getY(i) ?? 0)
    }
    if (geo.index) for (const i of geo.index.array) b.idx.push(offset + i)
    else for (let i = 0; i < attr.position.count; i++) b.idx.push(offset + i)
    if (geo !== cube) geo.dispose()
  })
  root.clear()
  for (const b of batches.values()) {
    const geo = new T.BufferGeometry()
    for (const [k, v] of Object.entries({ position: b.p, normal: b.n, color: b.c, uv: b.uv }))
      geo.setAttribute(k, new T.Float32BufferAttribute(v, k === 'uv' ? 2 : 3))
    geo.setIndex(b.idx)
    const m = part(root, geo, b.mat, 0, 0, 0)
    m.castShadow = true
    m.receiveShadow = true
  }
  return root
}

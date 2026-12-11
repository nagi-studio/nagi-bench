import * as T from 'three'
import { groundBlocks, intersect } from '../game/arena'

const occluders = groundBlocks.filter((b) => b.kind === 'house')
const frustum = new T.Frustum(),
  clip = new T.Matrix4()
const eye = new T.Vector3(),
  temp = new T.Vector3()
interface Cell {
  box: T.Box3
  indices: number[]
  facing: number
  distance: number
}

// Conservative static occlusion test. Discard a whole cell only when all its
// corners are behind the same solid. Large walls remain in the depth buffer.
function covered(b: T.Box3) {
  for (const h of occluders) {
    if (b.max.y >= h.top) continue
    if (
      (eye.x < h.x0 && b.max.x < h.x0) ||
      (eye.x > h.x1 && b.min.x > h.x1) ||
      (eye.z < h.z0 && b.max.z < h.z0) ||
      (eye.z > h.z1 && b.min.z > h.z1)
    )
      continue
    let all = true
    for (let i = 0; i < 4; i++) {
      temp.set(i & 1 ? b.max.x : b.min.x, b.max.y, i & 2 ? b.max.z : b.min.z).sub(eye)
      if (intersect(eye, temp, h.x0, 0, h.z0, h.x1, h.top, h.z1, 0.998) > 0.998) {
        all = false
        break
      }
    }
    if (all && b.min.y >= 0) return true
  }
  return false
}
function partition(mesh: T.Mesh) {
  const g = mesh.geometry,
    p = g.attributes.position,
    n = g.attributes.normal
  const map = new Map<number, Cell>()
  for (let i = 0; i < p.count; i += 3) {
    const f =
      n.getX(i) === 1
        ? 1
        : n.getX(i) === -1
          ? 2
          : n.getZ(i) === 1
            ? 3
            : n.getZ(i) === -1
              ? 4
              : n.getY(i) === 1
                ? 5
                : n.getY(i) === -1
                  ? 6
                  : 0
    const key =
      f + 8 * Math.floor(p.getX(i) / 6) + 512 * Math.floor(p.getZ(i) / 6) + 32768 * Math.floor(p.getY(i) / 4)
    if (!map.has(key)) map.set(key, { box: new T.Box3(), indices: [], facing: f, distance: 0 })
    const cell = map.get(key)!
    for (let j = i; j < i + 3; j++) {
      cell.box.expandByPoint(temp.fromBufferAttribute(p, j))
      cell.indices.push(j)
    }
  }
  const cells = [...map.values()]
  const indices = new T.BufferAttribute(new Uint32Array(p.count), 1).setUsage(T.DynamicDrawUsage)
  g.setIndex(indices)
  return () => {
    const visible: Cell[] = []
    for (const c of cells) {
      const { box: b, facing: f } = c
      if (
        (f === 1 && eye.x <= b.min.x) ||
        (f === 2 && eye.x >= b.max.x) ||
        (f === 3 && eye.z <= b.min.z) ||
        (f === 4 && eye.z >= b.max.z) ||
        (f === 5 && eye.y <= b.min.y) ||
        (f === 6 && eye.y >= b.max.y) ||
        !frustum.intersectsBox(b) ||
        covered(b)
      )
        continue
      c.distance = b.distanceToPoint(eye)
      visible.push(c)
    }
    visible.sort((a, b) => a.distance - b.distance)
    let used = 0
    for (const c of visible) {
      indices.array.set(c.indices, used)
      used += c.indices.length
    }
    g.setDrawRange(0, used)
    if (used) {
      indices.clearUpdateRanges()
      indices.addUpdateRange(0, used)
      indices.needsUpdate = true
    }
  }
}

// The first frame captures the full static shadow map before culling starts.
export function staticVisibility(world: T.Group, camera: T.PerspectiveCamera) {
  const batches = world.children
    .filter(
      (m): m is T.Mesh =>
        m instanceof T.Mesh && !m.material.transparent && m.geometry.attributes.position.count > 3000
    )
    .map(partition)
  const last = new T.Matrix4()
  return () => {
    clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    if (last.equals(clip)) return
    last.copy(clip)
    frustum.setFromProjectionMatrix(clip)
    eye.copy(camera.position)
    batches.forEach((draw) => draw())
  }
}

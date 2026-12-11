import * as T from 'three'
import { avatar, beacon, gearModel } from './models'
import { city } from './city'
import { arsenal, type Weapon } from '../game/gear'
import type { Match } from '../game/match'
import { clamp, dist, lineClear } from '../game/world'
import { PI } from './build'

function kit(first: boolean) {
  return Object.fromEntries(
    (Object.keys(arsenal) as Weapon[]).map((k) => [k, gearModel(k, first)])
  ) as Record<Weapon, T.Group>
}
export class Display {
  renderer: T.WebGLRenderer
  scene = new T.Scene()
  camera = new T.PerspectiveCamera(65, 1, 0.045, 235)
  hands = new T.Scene()
  lens = new T.PerspectiveCamera(55, 1, 0.018, 5)
  models = kit(true)
  third = kit(false)
  actors: ReturnType<typeof avatar>[] = []
  tags: HTMLDivElement[] = []
  tagRoot: HTMLElement
  bomb = beacon()
  barrel = new T.Mesh(new T.OctahedronGeometry(0.058), new T.MeshBasicMaterial({ color: 0xffdc80 }))
  streakGeometry = new T.BufferGeometry()
  streaks = new T.LineSegments(
    this.streakGeometry,
    new T.LineBasicMaterial({ color: 0xffdc8c, transparent: true, opacity: 0.79, depthWrite: false })
  )
  vector = new T.Vector3()
  lastSide = ''
  constructor(canvas: HTMLCanvasElement, tags: HTMLElement) {
    this.tagRoot = tags
    this.renderer = new T.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    })
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = T.PCFShadowMap
    this.renderer.shadowMap.autoUpdate = false
    this.renderer.shadowMap.needsUpdate = true
    this.renderer.autoClear = false
    city(this.scene)
    this.streakGeometry.setAttribute(
      'position',
      new T.BufferAttribute(new Float32Array(6 * 48), 3).setUsage(T.DynamicDrawUsage)
    )
    this.streaks.frustumCulled = false
    this.scene.add(this.bomb, this.streaks)
    const sun = new T.DirectionalLight(0xfff3e1, 2.4)
    sun.position.set(-3, 4, 2)
    const rim = new T.DirectionalLight(0x9ee9ff, 1.65)
    rim.position.set(1, 1, -2)
    this.hands.add(
      new T.HemisphereLight(0xf6fcff, 0xf3d1ae, 1.89),
      sun,
      rim,
      this.barrel,
      ...Object.values(this.models)
    )
    this.resize()
  }
  resize() {
    const { clientWidth: w, clientHeight: h } = this.renderer.domElement
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6, Math.sqrt(2600000 / (w * h))))
    this.renderer.setSize(w, h, false)
    this.camera.aspect = this.lens.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.lens.updateProjectionMatrix()
  }
  draw(match: Match, ready: boolean) {
    const a = match.me
    const cam = this.camera
    const ratio = cam.aspect
    const zoom = match.zoom
    const fov = (zoom ? 21 : 65) + Math.max(0, 1.32 - ratio) * 23
    if (cam.fov !== fov) {
      cam.fov = fov
      cam.updateProjectionMatrix()
    }
    const sway = a.speed * 0.0018
    cam.position.set(a.x, a.eye.y + Math.sin(a.stride * 2) * sway, a.z)
    cam.rotation.set(a.view + (ready ? 0.081 : 0), -a.yaw, Math.sin(a.stride) * sway * 0.32, 'YXZ')
    cam.updateMatrixWorld()
    if (!this.actors.length) {
      this.actors = match.actors.map((v) => {
        const obj = avatar(v.team)
        this.scene.add(obj.whole)
        const tag = document.createElement('div')
        tag.className = 'nametag'
        this.tagRoot.appendChild(tag)
        this.tags.push(tag)
        return obj
      })
      this.lastSide = match.config.side
    }
    const swapped = this.lastSide !== match.config.side
    for (const actor of match.actors) {
      const i = actor.id,
        obj = this.actors[swapped ? (i + 5) % 10 : i],
        tag = this.tags[i]
      obj.whole.visible = actor !== a && (actor.alive || match.time - actor.deadAt < 1)
      if (obj.whole.visible) obj.update(actor, match.time - actor.deadAt, this.third, ready)
      const pos = this.vector.set(actor.x, actor.y + 2.03, actor.z).project(cam)
      if (
        actor !== a &&
        actor.alive &&
        a.team === actor.team &&
        pos.z > 0 &&
        pos.z < 1 &&
        Math.abs(pos.x) < 1 &&
        Math.abs(pos.y) < 1 &&
        lineClear(a.eye, actor.eye)
      ) {
        tag.style.display = 'block'
        tag.style.transform =
          'translate(-50%,-100%) scale(' + clamp(1.22 - dist(a, actor) * 0.032, 0.72, 1) + ')'
        tag.style.left = (pos.x * 0.5 + 0.5) * 100 + '%'
        tag.style.top = (0.5 - pos.y * 0.5) * 100 + '%'
        const title = actor.name + (match.bomb.carrier === i ? '  ◆' : '')
        if (tag.textContent !== title) tag.textContent = title
      } else tag.style.display = 'none'
    }
    const p = match.bomb.pos
    this.bomb.position.set(p.x, p.y, p.z)
    this.bomb.visible = match.bomb.carrier < 0
    const arr = this.streakGeometry.getAttribute('position')
    let count = 0
    for (const { from, to } of match.traces.slice(-48)) {
      arr.setXYZ(count++, from.x, from.y, from.z)
      arr.setXYZ(count++, to.x, to.y, to.z)
    }
    arr.needsUpdate = true
    this.streakGeometry.setDrawRange(0, count)
    const r = this.renderer
    r.clear()
    r.render(this.scene, cam)
    if (zoom || !a.alive) return
    const id = a.item.id,
      model = this.models[id]
    for (const item of Object.values(this.models)) item.visible = item === model
    const reload = a.reload ? Math.sin((PI * a.reload) / a.gun.reload) : 0
    const dip = a.switchTime * 3.7 + (a.action ? 1.4 : 0)
    const kick = Math.sin((a.flash / 0.125) * PI)
    const side = Math.min(1, ratio / 1.34)
    const knife = id === 'edge',
      pistol = arsenal[id].slot === 1
    model.position.set(
      ((pistol ? 0.207 : knife ? 0.208 : 0.313) + Math.cos(a.stride) * sway * 1.15) * side +
        0.075 * reload -
        (knife ? 0.26 * kick : 0),
      (pistol ? -0.231 : knife ? -0.17 : id === 'prism' ? -0.51 : -0.418) +
        Math.sin(a.stride * 2) * sway -
        0.137 * reload -
        0.23 * dip +
        0.008 * kick,
      (pistol ? -0.484 : knife ? -0.35 : -0.476) + 0.045 * kick + 0.067 * reload
    )
    model.rotation.set(
      (pistol ? 0.026 : 0.018) + kick * 0.056 + 0.36 * reload - 0.33 * dip,
      knife ? 0.43 + kick * 1.05 : 0.191 + 0.23 * reload,
      (knife ? -0.37 : 0.113) - 0.47 * reload - Math.sin(a.stride) * sway * 2,
      'YXZ'
    )
    this.barrel.visible = !knife && a.flash > 0.068
    if (this.barrel.visible) {
      this.barrel.position
        .set(0, 0.026, -(pistol ? 0.41 : id === 'prism' ? 1.25 : 0.994))
        .applyEuler(model.rotation)
        .add(model.position)
      this.barrel.scale.set(1, 0.81, 1.8)
      this.barrel.rotation.z = kick * 6
    }
    r.clearDepth()
    r.render(this.hands, this.lens)
  }
  dispose() {
    const materials = new Set<T.Material>(),
      geometries = new Set<T.BufferGeometry>()
    for (const obj of [this.scene, this.hands, ...Object.values(this.third)])
      obj.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.Line) {
          geometries.add(o.geometry)
          for (const m of Array.isArray(o.material) ? o.material : [o.material]) materials.add(m)
        }
        if (o instanceof T.DirectionalLight) o.shadow.dispose()
      })
    materials.forEach((m) => {
      if ('map' in m && m.map instanceof T.Texture) m.map.dispose()
      m.dispose()
    })
    geometries.forEach((g) => g.dispose())
    this.renderer.dispose()
    this.tagRoot.replaceChildren()
  }
}

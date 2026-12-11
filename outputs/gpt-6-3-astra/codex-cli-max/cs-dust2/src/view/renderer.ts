import * as T from 'three'
import { dist, floorAt, visible } from '../game/arena'
import type { Simulation, Effect } from '../game/simulation'
import type { Team, Weapon } from '../game/gear'
import { staticVisibility } from './visibility'
import { buildWorld } from './world'
import { character, viewModel, weaponModel } from './models'
import { bake, box, contactMaterial, group, lump, panel } from './shapes'

function agentView(scene: T.Scene, team: Team, shadow: T.Material) {
  const body = character(team)
  scene.add(body.g)
  const shade = group(scene)
  panel(shade, shadow, 0, 0, 0, 1.48, 1.14).rotation.x = -Math.PI / 2
  const tail = panel(shade, shadow, 0.68, 0, -0.49, 2.18, 0.79)
  tail.rotation.set(-Math.PI / 2, 0, 0.61)
  const glow = group(body.socket)
  const glowMat = new T.MeshBasicMaterial({ color: 0xffbf54 })
  lump(glow, glowMat, 0, 0, 0, 0.079, 0.089, 0.19)
  return { ...body, shade, glow, key: '' }
}
function makeDevice(scene: T.Scene) {
  const g = group(scene)
  box(g, 0x2b3038, 0, 0.141, 0, 0.51, 0.28, 0.47)
  box(g, 0xdc7925, 0, 0.183, 0, 0.53, 0.069, 0.48)
  box(g, 0x151c24, 0, 0.294, 0, 0.385, 0.07, 0.279)
  box(g, 0xfdc050, 0, 0.33, 0, 0.27, 0.016, 0.14)
  bake(g)
  const light = new T.MeshBasicMaterial({ color: 0xff3813 })
  lump(g, light, 0, 0.366, 0, 0.068)
  return { g, light }
}
type Particle = { m: T.Mesh; life: number; v: T.Vector3; fall: boolean }
function disposeTree(scene: T.Object3D) {
  const materials = new Set<T.Material>()
  scene.traverse((t) => {
    if (t instanceof T.Mesh) {
      t.geometry.dispose()
      for (const m of Array.isArray(t.material) ? t.material : [t.material]) materials.add(m)
    }
  })
  for (const m of materials) {
    if ('map' in m && m.map instanceof T.Texture) m.map.dispose()
    m.dispose()
  }
}

export class Renderer {
  private r: T.WebGLRenderer
  private scene = new T.Scene()
  private overlay = new T.Scene()
  private camera = new T.PerspectiveCamera(68, 1, 0.049, 170)
  private hands = new T.PerspectiveCamera(61, 1, 0.012, 8)
  private sun = new T.DirectionalLight()
  private agents: ReturnType<typeof agentView>[]
  private device = makeDevice(this.scene)
  private viewGroup = group(this.overlay)
  private muzzle = group(this.viewGroup)
  private models = new Map<string, T.Group>()
  private particles: Particle[] = []
  private pixelRatio = 1
  private w = 0
  private h = 0
  private world: T.Group
  private cull?: () => void
  private samples = 0
  private total = 0
  private frames = 0
  private currentKey = ''
  private clock = 0
  private lastRound = 0
  private labels: HTMLElement
  constructor(canvas: HTMLCanvasElement, labels: HTMLElement) {
    this.labels = labels
    this.r = new T.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false
    })
    this.r.autoClear = false
    this.r.shadowMap.enabled = true
    this.r.shadowMap.type = T.PCFSoftShadowMap
    this.r.shadowMap.autoUpdate = false
    this.r.shadowMap.needsUpdate = true
    this.world = buildWorld(this.scene, this.sun)
    const contact = contactMaterial()
    this.agents = Array.from({ length: 10 }, (_, i) => agentView(this.scene, i < 5 ? 'T' : 'CT', contact))
    this.overlay.add(new T.HemisphereLight(0xe4eeff, 0xffd1a4, 1.88))
    const l = new T.DirectionalLight(0xfff0dd, 2.69)
    l.position.set(-3, 5, -2)
    this.overlay.add(l)
    const glow = new T.MeshBasicMaterial({
      color: 0xffbd3a,
      transparent: true,
      opacity: 0.79,
      depthWrite: false
    })
    lump(this.muzzle, glow, 0, 0, 0, 0.074, 0.092, 0.207)
    lump(this.muzzle, new T.MeshBasicMaterial({ color: 0xfffecd }), 0, 0, -0.035, 0.063, 0.066, 0.16)
    for (let i = 0; i < 24; i++) {
      const m = box(this.scene, new T.MeshBasicMaterial({ color: 0xffb843 }), 0, 0, 0, 0.025, 0.025, 0.025)
      this.particles.push({ m, life: 0, v: new T.Vector3(), fall: false })
      m.visible = false
    }
    this.pixelRatio = Math.min(1.5, devicePixelRatio)
    this.resize()
  }
  resize() {
    this.w = innerWidth
    this.h = innerHeight
    this.r.setPixelRatio(this.pixelRatio)
    this.r.setSize(this.w, this.h, false)
    this.camera.aspect = this.hands.aspect = this.w / this.h
    this.hands.fov = this.w / this.h < 1.27 ? 74 : 61
    this.hands.updateProjectionMatrix()
  }
  // Keep the DOM overlay crisp when the GPU needs a lower drawing resolution.
  measure(seconds: number) {
    if (seconds <= 0) return
    if (this.frames++ === 0 && seconds > 0.095) {
      this.pixelRatio = 0.68
      this.resize()
    }
    this.total += seconds
    this.samples++
    if (this.total < 1.1) return
    const fps = this.samples / this.total
    const ratio =
      fps < 31
        ? Math.max(0.58, this.pixelRatio * 0.78)
        : fps > 56
          ? Math.min(devicePixelRatio, 1.5, this.pixelRatio * 1.09)
          : this.pixelRatio
    this.total = this.samples = 0
    if (Math.abs(this.pixelRatio - ratio) > 0.015) {
      this.pixelRatio = ratio
      this.resize()
    }
  }
  effect(e: Exclude<Effect, { kind: 'sound' }>, me: number) {
    const pt = e.kind === 'shot' ? e.b : e.pos
    const spawn = () => {
      const fx = this.particles.shift()!
      this.particles.push(fx)
      fx.m.visible = true
      fx.m.position.set(pt.x, pt.y, pt.z)
      fx.m.rotation.set(0, 0, 0)
      return fx
    }
    if (e.kind === 'shot' && e.id !== me) {
      const fx = spawn(),
        l = Math.hypot(pt.x - e.a.x, pt.y - e.a.y, pt.z - e.a.z)
      fx.m.lookAt(e.a.x, e.a.y, e.a.z)
      fx.m.translateZ(l * 0.5)
      fx.m.scale.set(0.012, 0.012, l * 0.86)
      fx.life = 0.067
      fx.fall = false
      ;(fx.m.material as T.MeshBasicMaterial).color.setHex(0xffdc79)
    }
    const boom = e.kind === 'boom'
    for (let i = 0; i < (boom ? 24 : 4); i++) {
      const fx = spawn()
      fx.v
        .set((Math.random() - 0.5) * 5, Math.random() * 3, (Math.random() - 0.5) * 5)
        .multiplyScalar(boom ? 4 : 1)
      fx.life = boom ? 0.82 : 0.22
      fx.fall = true
      fx.m.scale.setScalar(boom ? 0.66 : 0.029)
      ;(fx.m.material as T.MeshBasicMaterial).color.setHex(
        !boom && e.hit ? 0xff6a40 : i % 2 ? 0xffc051 : 0xfff3cd
      )
    }
  }
  private setHand(key: Weapon, team: Team) {
    const k = key + team
    if (k === this.currentKey) return
    this.currentKey = k
    for (const v of this.models.values()) v.visible = false
    let model = this.models.get(k)
    if (!model) {
      model = viewModel(key, team)
      this.viewGroup.add(model)
      this.models.set(k, model)
    }
    model.visible = true
    const tip =
      key === 'ak'
        ? -0.83
        : key === 'awp'
          ? -1.04
          : key === 'm4'
            ? -0.82
            : key === 'glock'
              ? -0.315
              : key === 'usp'
                ? -0.48
                : -0.39
    this.muzzle.position.set(0, 0.02, tip)
  }
  private drawLabels(sim: Simulation) {
    const me = sim.player
    let id = 0
    const v = new T.Vector3()
    for (const a of sim.actors) {
      if (a.team !== me.team || a === me) continue
      const el = this.labels.children[id++] as HTMLElement
      const d = dist(a, me)
      const hide = !a.alive || d > 32 || me.scoped || !visible(me.eyes, a.eyes)
      v.set(a.x, a.y + 2.028, a.z).project(this.camera)
      if (hide || v.z > 1 || v.z < 0 || Math.abs(v.x) > 1.02 || Math.abs(v.y) > 1.05) {
        el.style.display = 'none'
        continue
      }
      el.style.display = 'flex'
      el.style.transform =
        'translate(-50%,-100%) translate(' +
        Math.round((v.x + 1) * this.w * 0.5) +
        'px,' +
        Math.round((1 - v.y) * this.h * 0.5) +
        'px)'
      const name = el.firstElementChild!
      if (name.textContent !== a.name) name.textContent = a.name
      el.classList.toggle('carrier', a.id === sim.bomb.owner)
    }
  }
  render(sim: Simulation, dt: number, still: boolean) {
    const desired = still ? Math.min(devicePixelRatio, 1.5) : this.pixelRatio
    if (this.r.getPixelRatio() !== desired) this.r.setPixelRatio(desired)
    const { camera, viewGroup: g } = this,
      me = sim.player
    const ready = sim.clock === 0
    this.clock += dt
    const phase = me.stride,
      walk = me.grounded ? Math.min(1, me.speed / 5) : 0
    const bob = walk * Math.sin(phase)
    camera.fov = me.scoped ? 19 : this.camera.aspect < 1.18 ? 78 : 68
    camera.position.set(
      me.x,
      me.y + (me.alive ? 1.64 + Math.abs(bob) * 0.034 : 1.64 - Math.min(1.22, me.deadFor * 2.12)),
      me.z
    )
    camera.rotation.set(me.pitch + me.punch, me.yaw, me.alive ? -0.004 * bob : 0.21, 'YXZ')
    camera.updateProjectionMatrix()
    const b = sim.bomb
    this.device.g.visible = b.state === 'loose' || b.state === 'planted'
    this.device.g.position.set(b.pos.x, b.pos.y, b.pos.z)
    this.device.light.color.setHex(b.nextBeep < 0.13 ? 0xffffff : 0xff2716)
    for (const a of sim.actors) {
      const v = this.agents[a.id]
      v.g.visible = a !== me && (a.alive || a.deadFor < 3.3)
      v.shade.visible = v.g.visible
      if (!v.g.visible) continue
      if (v.key !== a.key) {
        v.socket.clear()
        v.socket.add(weaponModel(a.key))
        v.key = a.key
      }
      const moving = ready ? 0.52 : Math.min(a.speed / 3.2, 1)
      const shift = moving * (ready ? (a.id % 2 ? 0.79 : -0.83) : Math.sin(a.stride))
      const dead = a.alive ? 0 : Math.min(a.deadFor * 3.8, 1)
      v.g.position.set(a.x, a.y + 0.079 * dead, a.z)
      v.shade.position.set(a.x, floorAt(a.x, a.z) + 0.024, a.z)
      v.g.rotation.set(-dead * 1.49, a.yaw + (ready ? (a.id % 2 ? 0.33 : -0.32) : 0), 0, 'YXZ')
      v.torso.rotation.x = clampPitch(a.pitch) * 0.44 - 0.105
      v.torso.position.y = 0.941 + Math.abs(shift) * 0.026
      v.socket.rotation.x = clampPitch(a.pitch) * 0.54 + 0.094
      v.glow.position.z = a.slot === 0 ? -0.84 : -0.39
      v.glow.visible = a.flash > 0 && a.slot !== 2
      v.legs[0].rotation.x = shift * 0.6
      v.legs[1].rotation.x = -shift * 0.6
    }
    for (const fx of this.particles) {
      fx.life = this.lastRound !== sim.round ? 0 : fx.life - dt
      fx.m.visible = fx.life > 0
      if (fx.life > 0 && fx.fall) {
        fx.v.y -= dt * 10
        fx.m.position.addScaledVector(fx.v, dt)
      }
    }
    this.lastRound = sim.round
    camera.updateMatrixWorld()
    if (!this.cull && !this.r.shadowMap.needsUpdate) this.cull = staticVisibility(this.world, camera)
    this.cull?.()
    this.r.clear()
    this.r.render(this.scene, camera)
    this.drawLabels(sim)
    if (me.scoped || !me.alive) return
    this.setHand(me.key, me.team)
    const side = me.slot === 1,
      knife = me.slot === 2,
      sniper = me.key === 'awp'
    const reload = me.reload ? Math.sin((Math.PI * me.reload) / me.spec.reload) : 0
    const draw = me.swap * 3 + (b.by === me.id ? 0.84 : 0)
    const strike = knife ? Math.sin((me.flash / 0.24) * Math.PI) : 0
    const breath = Math.sin(this.clock * 1.67) * 0.002
    g.position.set(
      (side ? 0.166 : knife ? 0.225 : 0.256) + bob * 0.011 - strike * 0.21,
      (side ? -0.213 : knife ? -0.212 : sniper ? -0.358 : -0.286) +
        breath -
        Math.abs(bob) * 0.012 +
        me.recoil * 0.009 -
        draw * 0.24 -
        reload * 0.115,
      (side ? -0.393 : knife ? -0.391 : sniper ? -0.465 : -0.338) +
        me.recoil * 0.052 +
        reload * 0.061 -
        strike * 0.15
    )
    g.rotation.set(
      (side ? 0.109 : knife ? 0.41 : 0.115) +
        me.recoil * (side ? 0.183 : 0.055) +
        reload * 0.35 -
        draw * 0.44,
      (side ? 0.149 : knife ? -0.39 : 0.184) + reload * 0.29 + strike * 0.42,
      -0.081 - reload * 0.94 + bob * 0.027 + strike * 0.68,
      'YXZ'
    )
    this.muzzle.visible = me.flash > 0.01 && !knife
    this.r.clearDepth()
    this.r.render(this.overlay, this.hands)
  }
  dispose() {
    this.sun.shadow.dispose()
    disposeTree(this.scene)
    disposeTree(this.overlay)
    this.r.dispose()
  }
}
function clampPitch(n: number) {
  return Math.max(-0.92, Math.min(0.82, n))
}

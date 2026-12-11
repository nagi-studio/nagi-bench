import * as T from 'three'
import { scenery } from './scenery.ts'
import { soldier, weapon } from './models.ts'
import { group, vec, box, bake, canvas, part } from './geometry.ts'
import { floor, wall } from './map.ts'
import type { Game } from './game.ts'
import type { Weapon } from './weapons.ts'
function sky(scene: T.Scene) {
  const sphere = new T.Mesh(
    new T.SphereGeometry(100, 32, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 v;
    void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 v;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
    float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
      return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
    void main(){
      vec3 d=normalize(v);
      float t=max(0.,d.y);
      vec3 c=mix(vec3(.94,.921,.822),vec3(.24,.64,.9),smoothstep(0.,.53,t));
      c=mix(c,vec3(.045,.33,.7),smoothstep(.42,1.,t));
      vec2 p=d.xz/(.08+t)*4.;
      float cloud=noise(p)*.54+noise(2.3*p)*.27+noise(5.*p)*.15+noise(12.*p)*.04;
      c=mix(c,vec3(1.),smoothstep(.54,.85,cloud)*.77);
      gl_FragColor=vec4(c,1.);
    }`,
    }),
  )
  sphere.renderOrder = 10
  scene.add(sphere)
  return sphere
}
function dispose(obj: T.Object3D) {
  obj.traverse((m) => {
    if (m instanceof T.Mesh) {
      m.geometry.dispose()
      m.material.map?.dispose()
      m.material.dispose()
    }
    if (m instanceof T.DirectionalLight) m.shadow.dispose()
  })
}
export class View {
  renderer: T.WebGLRenderer
  scene = new T.Scene()
  cam = new T.PerspectiveCamera(68, 1, 0.035, 145)
  hands = new T.Scene()
  fp = new T.PerspectiveCamera(58, 1, 0.025, 4)
  sky = sky(this.scene)
  men: ReturnType<typeof soldier>[] = []
  held = new Map<Weapon, T.Group>()
  guns = new Map<Weapon, T.Group>()
  bomb = group(this.scene)
  flame = group(this.hands)
  fx: T.Mesh[] = []
  scale = 1
  private slow = 0
  private fast = 0
  // Lower only the 3D render resolution. The React overlay remains native.
  adapt(ms: number) {
    this.slow = ms > 31 ? this.slow + 1 : 0
    this.fast = ms < 19 ? this.fast + 1 : 0
    if (this.slow >= 6 && this.scale > 0.45) {
      this.scale = Math.max(0.45, this.scale - 0.15)
      this.slow = 0
      this.resize()
    } else if (this.fast > 120 && this.scale < 1) {
      this.scale = Math.min(1, this.scale + 0.1)
      this.fast = 0
      this.resize()
    }
  }
  constructor(el: HTMLCanvasElement) {
    const probe = document.createElement('canvas').getContext('webgl2')
    const ext = probe?.getExtension('WEBGL_debug_renderer_info')
    const software = !!(
      probe &&
      ext &&
      /swiftshader|llvmpipe/i.test(probe.getParameter(ext.UNMASKED_RENDERER_WEBGL))
    )
    probe?.getExtension('WEBGL_lose_context')?.loseContext()
    this.renderer = new T.WebGLRenderer({
      canvas: el,
      antialias: !software,
      alpha: false,
      powerPreference: 'high-performance',
    })
    this.renderer.autoClear = false
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = T.PCFSoftShadowMap
    this.renderer.shadowMap.autoUpdate = false
    this.renderer.shadowMap.needsUpdate = true
    const sun = new T.DirectionalLight(0xffeed5, 2.73)
    sun.position.set(-31, 48, 25)
    sun.castShadow = true
    Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 49, bottom: -49, near: 0.5, far: 128 })
    sun.shadow.mapSize.set(2048, 2048)
    sun.shadow.normalBias = 0.028
    sun.shadow.bias = -0.00028
    this.scene.add(new T.HemisphereLight(0xe7f0ff, 0xffd5ba, 1.55), sun)
    this.scene.fog = new T.FogExp2(0xffe5c4, 0.013)
    const key = new T.DirectionalLight(0xffebcd, 2.16)
    key.position.set(-4, 6, -3)
    this.hands.add(new T.HemisphereLight(0xe6f3ff, 0xffd7b8, 1.59), key)
    scenery(this.scene)
    const shade = canvas(64, 64, (c) => {
      const grad = c.createRadialGradient(32, 32, 1, 32, 32, 32)
      grad.addColorStop(0, 'rgba(24,14,8,.8)')
      grad.addColorStop(1, 'rgba(33,19,9,0)')
      c.fillStyle = grad
      c.fillRect(0, 0, 64, 64)
    })
    const silhouette = canvas(128, 256, (c) => {
      c.lineCap = 'round'
      c.lineJoin = 'round'
      c.lineWidth = 22
      c.filter = 'blur(3px)'
      c.beginPath()
      c.moveTo(44, 239)
      c.lineTo(59, 133)
      c.lineTo(88, 230)
      c.stroke()
      c.lineWidth = 52
      c.beginPath()
      c.moveTo(62, 125)
      c.lineTo(64, 72)
      c.stroke()
      c.beginPath()
      c.arc(64, 39, 17, 0, 2 * Math.PI)
      c.fill()
      c.fillRect(84, 66, 23, 52)
    })
    for (let i = 0; i < 10; i++) {
      const man = soldier(i < 5 ? 'T' : 'CT', i)
      part(
        man.g,
        new T.PlaneGeometry(1.34, 1.32),
        new T.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false }),
        0,
        0.018,
        0,
      ).rotation.x = -Math.PI / 2
      const cast = part(
        man.g,
        new T.PlaneGeometry(1.18, 1.94),
        new T.MeshBasicMaterial({ map: silhouette, transparent: true, depthWrite: false, opacity: 0.32 }),
        0,
        0.012,
        0,
      )
      cast.rotation.x = -Math.PI / 2
      man.g.userData.cast = cast
      man.g.traverse((o) => (o.castShadow = false))
      this.men.push(man)
      this.scene.add(man.g)
    }
    box(this.bomb, '#252420', 0, 0.111, 0, 0.47, 0.222, 0.31)
    box(this.bomb, '#ed9b39', 0, 0.225, 0, 0.29, 0.032, 0.19)
    for (const s of [-1, 1]) box(this.bomb, '#b67a35', s * 0.156, 0.114, 0, 0.048, 0.232, 0.32)
    bake(this.bomb)
    const light = new T.MeshBasicMaterial({ color: 0xffe795 })
    for (let i = 0; i < 10; i++) {
      const m = box(this.scene, light, 0, 0, 0, 0.014, 0.014, 1)
      this.fx.push(m)
    }
    for (let i = 0; i < 6; i++) box(this.flame, light, 0, 0, 0, 0.018, 0.154, 0.012).rotation.z = i * 0.51
    this.resize()
  }
  resize() {
    const w = innerWidth,
      h = innerHeight
    this.renderer.setPixelRatio(this.scale * Math.min(devicePixelRatio, 1.55, Math.sqrt(2800000 / (w * h))))
    this.renderer.setSize(w, h, false)
    this.fp.aspect = this.cam.aspect = w / h
    this.fp.fov = w / h < 1 ? 76 : 58
    this.cam.updateProjectionMatrix()
    this.fp.updateProjectionMatrix()
  }
  draw(game: Game) {
    const a = game.me,
      scope = a.scope && !!a.hp,
      bob = Math.min(1, a.pace / 4)
    this.cam.position.set(a.x, a.y + (a.hp ? 1.6 : 0.5), a.z)
    this.sky.position.copy(this.cam.position)
    this.cam.rotation.set(a.pitch + a.recoil, -a.yaw, 0, 'YXZ')
    this.cam.fov = scope ? 19 : 68
    this.cam.updateProjectionMatrix()
    for (const p of game.players) {
      const { g, legs, torso } = this.men[p.id]
      g.visible = p !== a && !!p.hp
      // Reject fully occluded bodies before submitting articulated meshes.
      if (g.visible) {
        const dx = p.x - a.x,
          dz = p.z - a.z
        const ray = { x: a.x, y: this.cam.position.y, z: a.z, dx, dz, dy: p.y + 1.64 - this.cam.position.y }
        if (wall(ray, 1) < 1) {
          const length = Math.hypot(dx, dz) || 1
          g.visible = [-0.4, 0.4, 0].some(
            (offset) =>
              wall(
                {
                  ...ray,
                  dx: dx + (dz / length) * offset,
                  dz: dz - (dx / length) * offset,
                  dy: ray.dy - (offset ? 0.45 : 1.42),
                },
                1,
              ) >= 1,
          )
        }
      }
      if (!g.visible) continue
      g.position.set(p.x, p.y, p.z)
      g.rotation.y = -p.yaw
      const cast = g.userData.cast as T.Mesh
      cast.visible = p.y === 0 && wall({ x: p.x, y: 0.75, z: p.z, dx: -0.646, dy: 1, dz: 0.52 }, 22) >= 22
      if (cast.visible) {
        const angle = 0.892 - p.yaw
        cast.rotation.z = -angle
        cast.position.set(0.79 * Math.sin(angle), 0.012, -0.79 * Math.cos(angle))
      }
      legs[0].rotation.x = Math.sin(p.stride) * 0.56
      legs[1].rotation.x = -legs[0].rotation.x
      torso.rotation.x = p.pitch * 0.35
      torso.position.y = Math.sin(p.stride * 2) * 0.021
      const id = p.gun.id
      if (g.userData.id !== id) {
        if (g.userData.gun) g.remove(g.userData.gun)
        if (!this.guns.has(id)) this.guns.set(id, weapon(id, false))
        const gun = this.guns.get(id)!.clone()
        gun.position.set(0.154, 1.403, -0.355)
        gun.scale.setScalar(0.85)
        gun.traverse((o) => (o.castShadow = false))
        g.add(gun)
        g.userData.gun = gun
        g.userData.id = id
      }
      g.userData.gun.rotation.x = p.pitch + (p.flash > 0 ? 0.07 : 0)
    }
    this.bomb.visible = game.carrier < 0
    this.bomb.position.set(game.drop.x, floor(game.drop.x, game.drop.z), game.drop.z)
    this.fx.forEach((m, i) => {
      const s = game.shots[i]
      m.visible = !!s && s.age < 0.071
      if (!m.visible) return
      const { r, d } = s,
        start = game.players[s.who]
      const p = vec(r.x + 0.15 * Math.cos(start.yaw), r.y - 0.18, r.z + 0.15 * Math.sin(start.yaw))
      const end = vec(r.x + r.dx * d, r.y + r.dy * d, r.z + r.dz * d)
      m.position.copy(p).lerp(end, 0.74)
      m.lookAt(end)
      m.scale.z = d * 0.41
    })
    this.renderer.clear()
    this.renderer.render(this.scene, this.cam)
    if (scope || !a.hp) return
    const id = a.gun.id,
      knife = id === 'knife',
      long = a.slot === 0
    if (!this.held.has(id)) {
      const model = weapon(id, true)
      this.hands.add(model)
      this.held.set(id, model)
    }
    const model = this.held.get(id)!
    for (const m of this.held.values()) m.visible = m === model
    const f = Math.max(0, a.flash),
      reload = Math.min(1, a.reload * 3),
      swing = knife ? Math.sin((f / 0.32) * Math.PI) : 0
    const narrow = Math.min(1, this.fp.aspect / 1.4)
    model.position.set(
      (long ? 0.283 : 0.212) * narrow + Math.sin(a.stride) * 0.009 * bob - 0.24 * swing,
      -0.235 + Math.sin(a.stride * 2) * 0.006 * bob - 0.09 * reload + 0.07 * swing,
      (long ? -0.46 : -0.6) + f * 0.4 - swing * 0.3,
    )
    model.rotation.set(
      0.084 + f * 0.67 + 0.43 * reload,
      0.135 * narrow + reload * 0.42 + swing * 0.7,
      -0.08 - reload * 0.84 - 0.51 * swing,
    )
    this.flame.visible = f > 0.031 && !knife
    this.flame.position
      .set(model.position.x, model.position.y, model.position.z)
      .add(vec(0, 0.025, long ? -0.88 : -0.28).applyEuler(model.rotation))
    this.renderer.clearDepth()
    this.renderer.render(this.hands, this.fp)
  }
  dispose() {
    dispose(this.scene)
    dispose(this.hands)
    this.renderer.dispose()
  }
}

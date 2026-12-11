import * as T from 'three'
import { Game } from './game'
import { sites, walls } from './map'
const cube = new T.BoxGeometry(),
  metal = 0x253039,
  black = 0x151e25,
  leather = 0x945036
const mats = new Map<number, T.MeshStandardMaterial>()
function box(
  parent: T.Object3D,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: number | T.Material,
) {
  if (typeof color === 'number' && !mats.has(color))
    mats.set(color, new T.MeshStandardMaterial({ color }))
  const m = new T.Mesh(
    cube,
    typeof color === 'number' ? mats.get(color) : color,
  )
  m.position.set(x, y, z)
  m.scale.set(w, h, d)
  parent.add(m)
  m.castShadow = m.receiveShadow = true
  return m
}
function group(p: T.Object3D) {
  const g = new T.Group()
  p.add(g)
  return g
}
function texture(draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement('canvas')
  cv.width = cv.height = 512
  draw(cv.getContext('2d')!)
  const tex = new T.CanvasTexture(cv)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 2
  return tex
}
function city(scene: T.Scene) {
  const stone = texture((c) => {
    c.fillStyle = '#fff9ed'
    c.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 80000; i++) {
      c.fillStyle = 'rgba(84,45,27,' + Math.random() * 0.095 + ')'
      c.fillRect(Math.random() * 512, Math.random() * 512, 2, 2)
    }
  })
  stone.wrapS = stone.wrapT = T.RepeatWrapping
  stone.repeat.set(14, 14)
  const ground = box(
    scene,
    0,
    -0.11,
    0,
    100,
    0.2,
    100,
    new T.MeshStandardMaterial({ color: 0xf3d5aa, map: stone }),
  )
  ground.castShadow = false
  const staticGroup = group(scene)
  function brick(
    ...args: Parameters<typeof box> extends [any, ...infer A] ? A : never
  ) {
    return box(staticGroup, ...args)
  }
  function sign(
    label: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    color: string,
    rot = 0,
  ) {
    const map = texture((c) => {
      c.fillStyle = color
      c.fillRect(0, 0, 512, 512)
      c.strokeStyle = '#fff2ca'
      c.lineWidth = 8
      c.strokeRect(10, 10, 492, 492)
      c.fillStyle = '#fff3d9'
      c.font = 'bold 255px sans-serif'
      c.textAlign = 'center'
      c.fillText(label, 256, 350, 448)
    })
    const plane = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshStandardMaterial({ map }),
    )
    plane.position.set(x, y, z)
    plane.rotation.y = rot
    scene.add(plane)
  }
  sign('A ↗', 7, 2.2, 23.02, 3, 1.6, '#bd4328')
  sign('↖ B', -5.35, 2.45, 9.26, 3, 1.6, '#166776')
  sign('B', -17, 3, 9.52, 2, 2, '#166776')
  sign('A', 18, 3, 16.52, 2, 2, '#bd4328')
  sign('A', 19, 2, -13.52, 2, 2, '#bd4328', Math.PI)
  sign('B', -17, 3, -11.52, 2, 2, '#166776', Math.PI)
  walls.forEach(({ x, z, w, d, h, k }, i) => {
    const wall = [0xe5bc89, 0xe2a575, 0xffe5ba, 0xf0c695, 0xd99263][i % 5]
    if (k === 'box' || k === 'door') {
      const door = k === 'door'
      brick(x, h / 2, z, w, h, d, door ? 0x74402c : 0xb47945)
      for (let j = 0; j < 8; j++)
        brick(x - w / 2 + (j * w) / 8, h / 2, z, 0.025, h, d + 0.03, 0x603e2b)
      for (const side of [-1, 1]) {
        brick(
          x + side * (w / 2 - 0.09),
          h / 2,
          z,
          0.16,
          h,
          d + 0.06,
          door ? black : 0x845231,
        )
        for (const y of [0.14, h - 0.14])
          brick(x, y, z, w + 0.05, 0.18, d + 0.1, door ? black : 0xe0a76b)
        if (door) brick(x, 1.45, z, w, 0.17, d + 0.1, metal)
        else
          brick(
            x,
            h / 2,
            z + side * (d / 2 + 0.045),
            Math.hypot(w - 0.2, h - 0.2),
            0.15,
            0.07,
            0xe2ae73,
          ).rotation.z = Math.atan2(h - 0.2, w - 0.2)
      }
      return
    }
    brick(x, h / 2, z, w, h, d, wall)
    brick(x, 0.38, z, w + 0.08, 0.76, d + 0.08, i % 4 ? 0xb68869 : 0x3b8387)
    brick(x, h, z, w + 0.3, 0.22, d + 0.3, 0xffe5bc)
    if (h < 3) return
    brick(x, h - 0.38, z, w + 0.12, 0.12, d + 0.12, 0xaa7551)
    for (let f = 0; f < 4; f++) {
      const a = (f * Math.PI) / 2,
        len = f % 2 ? d : w
      for (let j = 1; j < len / 3; j++) {
        const off = j * 3 - len / 2
        const xx = x + Math.sin(a) * (w / 2 + 0.04) + Math.cos(a) * off,
          zz = z + Math.cos(a) * (d / 2 + 0.04) - Math.sin(a) * off
        const trim = (
          y: number,
          width: number,
          height: number,
          depth: number,
          col: number,
        ) => {
          brick(xx, y, zz, width, height, depth, col).rotation.y = a
        }
        trim(h - 1.7, 1.15, 1.55, 0.12, 0xffdcad)
        trim(h - 1.7, 0.95, 1.36, 0.16, 0x26383e)
        trim(h - 2.45, 1.36, 0.12, 0.38, 0xf5d7a9)
        for (let q = -2; q <= 2; q++)
          trim(
            h - 1.7 + q * 0.24,
            0.9,
            0.155,
            0.19,
            i % 2 ? 0x247581 : 0x804839,
          )
      }
    }
    if (i % 3 === 0) {
      brick(x, h + 0.52, z, Math.min(3, w), 1, Math.min(3, d), wall)
      brick(x, h + 1.85, z, 0.05, 3, 0.05, metal)
      brick(x, h + 3, z, 1.3, 0.045, 0.045, metal)
    }
  })
  // Tunnel vault and gate lintel above jump height
  brick(-23, 3.75, 1, 10, 0.6, 13, 0xc88c59)
  for (let i = -4; i < 8; i += 2) brick(-23, 3.38, i, 10, 0.2, 0.23, leather)
  brick(0, 4, 0, 10, 0.6, 0.85, 0xd19b68)
  for (const s of sites) {
    const ring = new T.Mesh(
      new T.RingGeometry(4.84, 5, 64),
      new T.MeshBasicMaterial({ color: 0xe85d24 }),
    )
    ring.rotation.x = -Math.PI / 2
    ring.position.set(s.x, 0.012, s.z)
    scene.add(ring)
    for (const r of [-0.75, 0.75])
      brick(s.x, 0.004, s.z, 3, 0.01, 0.23, 0xd35223).rotation.y = r
  }
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4,
      x = Math.sin(a) * 54,
      z = Math.cos(a) * 54,
      h = 8 + (i % 7)
    brick(x, h / 2, z, 12, h, 12, 0xf1bf95)
    if (i % 3 === 0) {
      brick(x, h + 2, z, 3, 5, 3, 0xffdeab)
      brick(x, h + 4.5, z, 3.7, 0.36, 3.7, 0xffe4bb)
      const dome = new T.Mesh(
        new T.SphereGeometry(1.6, 20, 14),
        new T.MeshStandardMaterial({ color: 0x349395 }),
      )
      dome.position.set(x, h + 4.6, z)
      scene.add(dome)
      brick(x, h + 6, z, 0.12, 2, 0.12, 0xc7a15b)
    }
  }
  for (const [x, z, y] of [
    [-4, 5, 5],
    [15, 4, 7],
    [-16, -1, 8],
    [9, -7, 5],
    [-29, 11, 6],
    [21, 31, 5],
    [-11, -25, 7],
  ]) {
    brick(x, y + 1, z, 0.35, 3, 0.35, leather)
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4
      for (let j = 1; j <= 4; j++) {
        const leaf = brick(
          x + Math.sin(a) * j * 0.65,
          y + 2.4 + Math.sin(j * 0.85) + (i % 3) * 0.36,
          z + Math.cos(a) * j * 0.65,
          0.66 - j * 0.095,
          0.12,
          0.95,
          [0x527641, 0x779347, 0x395e46][i % 3],
        )
        leaf.rotation.set(-Math.cos(j * 0.85) * 0.85, a, 0, 'YXZ')
      }
    }
  }
  for (const z of [12, 14, -10, -24]) {
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(-18, 8, z),
      new T.Vector3(0, 4.7, z + 1),
      new T.Vector3(20, 8, z),
    ])
    scene.add(
      new T.Mesh(
        new T.TubeGeometry(curve, 20, 0.026, 5),
        new T.MeshBasicMaterial({ color: black }),
      ),
    )
  }
  const batch = new T.InstancedMesh(
    cube,
    new T.MeshStandardMaterial(),
    staticGroup.children.length,
  )
  staticGroup.children.forEach((o, i) => {
    o.updateMatrix()
    batch.setMatrixAt(i, o.matrix)
    batch.setColorAt(
      i,
      ((o as T.Mesh).material as T.MeshStandardMaterial).color,
    )
  })
  batch.castShadow = batch.receiveShadow = true
  scene.remove(staticGroup)
  scene.add(batch)
}
function weapon(parent: T.Object3D, i: number) {
  const g = group(parent),
    long = i < 3,
    wood = i === 0 ? leather : black
  const b = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
  ) => box(g, x, y, z, w, h, d, c)
  b(0, -0.09, 0, 0.082, 0.21, 0.1, black).rotation.x = -0.18
  if (i === 6) {
    b(0, 0.036, 0, 0.19, 0.025, 0.07, metal)
    b(0, 0.2, 0, 0.057, 0.32, 0.02, 0xb0c3cf).rotation.z = -0.12
    g.rotation.x = -0.86
    return g
  }
  b(
    0,
    0.033,
    -0.075,
    0.095,
    0.104,
    long ? 0.37 : 0.28,
    i === 5 ? 0xc3bdb0 : metal,
  )
  for (const side of [-1, 1]) {
    b(side * 0.029, 0.095, 0.045, 0.019, 0.024, 0.035, black)
    b(side * 0.029, 0.096, 0.064, 0.007, 0.007, 0.003, 0xffdc86)
    b(side * 0.047, 0.044, -0.084, 0.004, 0.013, 0.114, 0x485863)
  }
  b(0, 0.041, long ? 0.112 : 0.067, 0.072, 0.056, 0.005, 0x38434d)
  b(0, 0.046, long ? 0.116 : 0.071, 0.044, 0.024, 0.005, black)
  b(0, 0.083, -0.19, 0.018, 0.04, 0.025, black)
  for (let j = 0; j < 6; j++)
    b(0, 0.032, 0.032 - j * 0.014, 0.099, 0.069, 0.005, black)
  if (long) {
    b(0, -0.012, 0.215, 0.085, 0.125, 0.25, wood)
    b(0, 0.02, -0.36, 0.083, 0.094, 0.22, wood)
    b(0, 0.04, -0.53, 0.046, 0.046, i === 2 ? 0.56 : 0.32, black)
    b(0, -0.099, -0.18, 0.073, 0.22, 0.105, black).rotation.x = 0.22
    b(0, 0.104, -0.44, 0.024, 0.097, 0.022, metal)
    if (i === 2) {
      b(0, 0.146, -0.08, 0.108, 0.115, 0.35, black)
      b(0, 0.146, 0.1, 0.086, 0.086, 0.01, 0x35848a)
    }
  } else if (i === 4) b(0, 0.045, -0.31, 0.056, 0.056, 0.2, black)
  return g
}
function actor(scene: T.Scene, ct: boolean) {
  const root = group(scene),
    cloth = ct ? 0x214877 : 0xaa4125,
    pants = ct ? metal : 0x695749
  const legs = [-1, 1].map((s) => {
    const leg = group(root)
    leg.position.set(0.145 * s, 0.85, 0)
    box(leg, 0, -0.38, 0, 0.23, 0.77, 0.27, pants)
    box(leg, 0, -0.73, -0.04, 0.246, 0.23, 0.36, black)
    box(root, s * 0.325, 1.29, -0.095, 0.17, 0.23, 0.48, cloth).rotation.x =
      -0.31
    box(root, s * 0.22, 1.26, -0.38, 0.156, 0.16, 0.38, black).rotation.y =
      s * 0.52
    return leg
  })
  box(root, 0, 1.15, 0, 0.51, 0.69, 0.34, cloth)
  box(root, 0, 1.24, 0, 0.53, 0.38, 0.39, ct ? 0x233142 : 0x624333)
  box(root, 0, 1.66, 0, 0.334, 0.36, 0.34, ct ? black : 0xb87c58)
  box(root, 0, 1.79, 0, 0.38, 0.16, 0.39, ct ? cloth : 0x692c21)
  box(root, 0, 1.67, -0.17, 0.35, 0.084, 0.05, black)
  const gun = group(root)
  gun.position.set(0.13, 1.36, -0.36)
  root.traverse((o) => (o.castShadow = false))
  return { root, legs, gun, id: -1 }
}
export function createView(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true })
  const gl = renderer.getContext(),
    info = gl.getExtension('WEBGL_debug_renderer_info')
  const software =
    info &&
    /swiftshader|llvmpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  renderer.setPixelRatio(software ? 0.72 : Math.min(1.5, devicePixelRatio))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  renderer.shadowMap.type = T.PCFShadowMap
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(74, 1, 0.025, 155)
  scene.add(cam)
  scene.background = new T.Color(0x86cef4)
  scene.fog = new T.FogExp2(0xffe4c3, 0.012)
  const light = new T.DirectionalLight(0xffeed1, 2.25)
  light.position.set(-24, 45, 16)
  light.castShadow = true
  Object.assign(light.shadow.camera, {
    left: -49,
    right: 49,
    bottom: -49,
    top: 49,
    far: 115,
  })
  light.shadow.mapSize.set(1024, 1024)
  light.shadow.normalBias = 0.025
  scene.add(light, new T.HemisphereLight(0xe7f5ff, 0xffddcc, 1.72))
  city(scene)
  const actors = Array.from({ length: 10 }, (_, i) => actor(scene, i >= 5))
  const bomb = box(scene, 0, 0.14, 0, 0.48, 0.28, 0.38, 0x46492c)
  box(bomb, 0, 0.53, 0, 0.5, 0.12, 0.45, 0xff3011)
  const hands = group(cam),
    models = Array.from({ length: 7 }, (_, i) => weapon(hands, i))
  box(hands, 0.055, -0.174, 0.16, 0.134, 0.14, 0.45, 0x75533e).rotation.x =
    -0.34
  box(hands, 0, -0.1, 0, 0.128, 0.15, 0.155, metal)
  const arm = group(hands)
  box(arm, -0.16, -0.185, -0.11, 0.119, 0.134, 0.51, 0x896148).rotation.set(
    -0.42,
    -0.65,
    0,
    'YXZ',
  )
  box(arm, -0.018, -0.05, -0.319, 0.132, 0.124, 0.153, black)
  const flash = box(
    hands,
    0,
    0.04,
    -0.7,
    0.116,
    0.12,
    0.23,
    new T.MeshBasicMaterial({ color: 0xffcd52 }),
  )
  hands.traverse((o) => (o.castShadow = false))
  function resize() {
    renderer.setSize(innerWidth, innerHeight)
    cam.aspect = innerWidth / innerHeight
    cam.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)
  return {
    draw(g: Game) {
      const p = g.me
      cam.position.set(p.x, p.y + 1.62, p.z)
      cam.rotation.set(p.pitch, p.yaw, 0, 'YXZ')
      cam.fov = g.zoom ? 23 : 74
      cam.updateProjectionMatrix()
      hands.visible = !g.zoom && !!p.hp
      hands.position.set(
        0.245 + 0.008 * Math.sin(p.stride * 2),
        -0.239 + 0.008 * Math.sin(p.stride * 4),
        -0.59 + p.heat,
      )
      hands.rotation.set(
        p.heat * 1.4,
        0.18,
        p.reload > 0 ? -Math.sin(p.reload * 1.9) * 0.95 : 0,
      )
      arm.visible = p.index < 3
      models.forEach((m, i) => (m.visible = p.index === i))
      flash.visible = p.flash > 0 && p.index !== 6
      flash.position.z = p.index < 3 ? -0.72 : -0.31
      for (const u of g.units) {
        const a = actors[u.id]
        a.root.visible = u !== p && !!u.hp
        if (!a.root.visible) continue
        a.root.position.set(u.x, u.y, u.z)
        a.root.rotation.y = u.yaw
        a.legs.forEach(
          (l, i) =>
            (l.rotation.x = Math.sin(u.stride * 2 + i * Math.PI) * 0.41),
        )
        if (a.id !== u.index) {
          a.gun.clear()
          weapon(a.gun, u.index)
          a.gun.traverse((o) => (o.castShadow = false))
          a.id = u.index
        }
        a.gun.rotation.x = u.pitch + Math.max(0, u.flash)
      }
      bomb.visible = !g.carrier
      bomb.position.set(g.bomb.x, 0.14, g.bomb.z)
      renderer.render(scene, cam)
    },
    dispose() {
      window.removeEventListener('resize', resize)
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose()
          o.material.map?.dispose()
          o.material.dispose()
        }
      })
      renderer.dispose()
    },
  }
}

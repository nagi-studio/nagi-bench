import * as T from 'three'
import { blocks, rampSections, sites, SITE_RADIUS, type Solid } from '../game/arena'
import {
  bake,
  beam,
  box,
  group,
  lump,
  mesh,
  panel,
  random,
  textureBox,
  tube,
  contactMaterial,
  type Obj,
  type Paint
} from './shapes'
import { spray, surfaces } from './surfaces'
const rand = random(2101),
  tau = Math.PI * 2
const charcoal = 0x303039,
  oak = 0x733f29,
  ochre = 0xd48a45,
  brass = 0xe6ad53,
  turquoise = 0x198c96

function sky(scene: T.Scene) {
  scene.background = new T.Color(0x8ed6fa)
  scene.fog = new T.FogExp2(0xffe5c7, 0.012)
  const dome = new T.ShaderMaterial({
    vertexShader: `varying vec3 v; void main(){v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader: `varying vec3 v; void main(){
      vec3 d=normalize(v);float h=max(0.,d.y);
      vec3 sky=mix(vec3(.94,.85,.66),vec3(.22,.66,1.),smoothstep(-.07,.27,h));
      sky=mix(sky,vec3(.018,.24,.68),smoothstep(.13,.78,h));
      sky+=vec3(1.,.8,.5)*pow(max(0.,dot(d,normalize(vec3(-.7,.74,.1)))),8.)*.5;
      gl_FragColor=vec4(sky,1.);
      #include <colorspace_fragment>
    }`,
    side: T.BackSide,
    depthWrite: false
  })
  const skybox = mesh(scene, new T.SphereGeometry(145, 32, 20), dome)
  skybox.renderOrder = -5
  const horizon = group(scene)
  const cloud = new T.MeshBasicMaterial({ color: 0xfffbef, fog: false })
  for (let i = 0; i < 22; i++) {
    const a = (tau * i) / 22,
      h = 15 + rand() * 27
    const g = group(horizon, Math.cos(a) * 86, h, Math.sin(a) * 86, -a)
    for (let j = -3; j <= 3; j++) {
      const y = rand() * 2 + (4 - Math.abs(j)) * 0.89
      lump(g, cloud, 0, y * 0.38, j * 2.62, 4, y, 5 + rand() * 3)
    }
    lump(g, cloud, 0, -1, 1, 6, 0.86, 17)
  }
  for (let i = 0; i < 64; i++) {
    const a = (i * tau) / 64
    lump(
      horizon,
      i % 2 ? 0xc4947c : 0xd7ab83,
      Math.cos(a) * 68,
      0,
      Math.sin(a) * 68,
      14,
      10 + rand() * 12,
      13
    )
  }
  bake(horizon, false)
}
function palm(root: Obj, x: number, z: number, h: number) {
  const g = group(root, x, 0, z)
  const lean = rand() * 0.23 - 0.11
  for (let i = 0; i < 17; i++) {
    const t = i / 17
    const m = tube(
      g,
      i % 2 ? 0x94603e : 0x824a32,
      h * lean * t,
      (t + 0.03) * h,
      0,
      0.275 - t * 0.096,
      h / 16,
      0.218 - t * 0.07,
      8
    )
    m.rotation.z = -lean
  }
  for (let j = 0; j < 17; j++) {
    const frond = group(g, h * lean, h, 0, j * 2.39)
    const len = 2.6 + rand() * 1.8,
      up = j < 6 ? 1.35 + rand() : rand() * 0.68
    const paint = [0x447a39, 0x679536, 0x94ad37, 0x326c38, 0x5a902d][j % 5]
    const v: number[] = []
    const at = (t: number, side: number) => {
      const w = (1 - Math.abs(0.49 - t) * 1.94) * 0.42 + 0.11
      return [
        side * w,
        len * (Math.sin(t * 2.6) * 0.23 - t * t * 0.52) + up * t - 0.18 * Math.abs(side),
        len * t + Math.abs(side) * 0.16
      ]
    }
    for (let k = 0; k < 12; k++) {
      const t = k / 12,
        nt = (k + 1) / 12
      for (const s of [-1, 1]) {
        v.push(...at(t, 0), ...at(nt, 0), ...at(nt, s), ...at(t, 0), ...at(nt, s), ...at(t + 0.023, s))
      }
    }
    const geo = new T.BufferGeometry()
    const m = new T.MeshLambertMaterial({ color: paint, side: T.DoubleSide })
    // Face both ways after batching.
    const a = Array.from(v)
    for (let k = 0; k < v.length; k += 9)
      a.push(...v.slice(k + 6, k + 9), ...v.slice(k + 3, k + 6), ...v.slice(k, k + 3))
    geo.setAttribute('position', new T.Float32BufferAttribute(a, 3))
    geo.computeVertexNormals()
    mesh(frond, geo, m)
  }
  for (let i = 0; i < 6; i++)
    lump(g, 0x82572c, h * lean + rand() - 0.5, h - 0.32, rand() - 0.5, 0.24, 0.34, 0.23)
}
function tower(root: Obj, x: number, z: number, h: number, w: number, color: Paint) {
  const g = group(root, x, 0, z)
  box(g, color, 0, h / 2, 0, w, h, w)
  for (const [y, s, d, paint] of [
    [h - 0.3, 1.08, 0.43, 0xffdfa8],
    [h - 0.72, 1.04, 0.2, 0xb77045],
    [h - 3.7, 1.09, 0.23, 0xf6c185],
    [h - 3.95, 1.04, 0.15, 0xaf6840]
  ]) {
    box(g, paint, 0, y, 0, w * s, d, w * s)
  }
  for (let j = 0; j < 4; j++) {
    const f = group(g, 0, 0, 0, (j * Math.PI) / 2)
    for (let i = -1; i <= 1; i++) {
      const a = w * 0.22 * i
      box(f, 0x9f5e37, a, h - 2.3, w / 2 + 0.01, w * 0.152, 1.85, 0.07)
      box(f, 0x2c4852, a, h - 2.3, w / 2 + 0.05, w * 0.107, 1.58, 0.06)
      tube(f, 0x2c4852, a, h - 1.51, w / 2 + 0.05, w * 0.054, 0.08, w * 0.054).rotation.x = 1.57
      for (let k = -1; k <= 1; k++)
        box(f, 0x995d3d, a + k * w * 0.031, h - 2.26, w / 2 + 0.1, 0.035, 1.61, 0.035)
    }
    for (let i = 0; i < 5; i++) box(f, 0xffdfaa, (i - 2) * w * 0.23, h + 0.13, w * 0.45, w * 0.114, 0.5, 0.3)
  }
  tube(g, 0xe4a454, 0, h + 0.17, 0, w * 0.46, 0.37, w * 0.46, 20)
  const m = new T.SphereGeometry(w * 0.444, 20, 10, 0, tau, 0, Math.PI * 0.55).toNonIndexed()
  m.computeVertexNormals()
  mesh(g, m, 0x199da8, 0, h + 0.43, 0)
  tube(g, brass, 0, h + w * 0.56 + 0.52, 0, 0.086, 1.42, 0.032)
  lump(g, brass, 0, h + w * 0.5 + 0.73, 0, 0.21)
  lump(g, brass, 0, h + w * 0.5 + 1.13, 0, 0.13)
}
function wire(root: Obj, a: number[], b: number[], sag: number, flags = false) {
  const at = (t: number) => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t),
    a[2] + (b[2] - a[2]) * t
  ]
  for (let i = 0; i < 24; i++) {
    const p = at(i / 24),
      q = at((i + 1) / 24)
    beam(root, charcoal, p, q, flags ? 0.018 : 0.031)
    if (flags && i % 6 !== 5) {
      const f = group(root, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2)
      f.rotation.set(rand() * 0.32, Math.atan2(p[2] - q[2], q[0] - p[0]), (q[1] - p[1]) * 0.83, 'YXZ')
      const h = 0.48 + rand() * 0.39
      const c = [0xbd4024, 0xeeb035, 0x247986, 0xe16430, 0xf3dfac][i % 5]
      box(f, c, 0, -h * 0.5, 0, 0.41, h, 0.022)
      box(f, 0xf3d69b, 0, -h + 0.064, 0.014, 0.406, 0.026, 0.01)
    }
  }
}
function gate(g: Obj, b: Solid, p: ReturnType<typeof surfaces>) {
  const r = (b.x1 - b.x0) / 2,
    gap = b.bottom - r,
    d = b.z1 - b.z0
  box(g, p.walls[b.paint], 0, (b.top + b.bottom) / 2, 0, 2 * r, b.top - b.bottom, d)
  for (const s of [-1, 1]) {
    box(g, p.trim, s * (r + 0.23), gap / 2, 0, 0.46, gap, d + 0.62)
    box(g, p.walls[1], s * (r + 0.24), 0.31, 0, 0.68, 0.62, d + 0.82)
    box(g, p.trim, s * (r + 0.24), gap, 0, 0.68, 0.29, d + 0.82)
  }
  const n = 19
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * i) / n,
      c = (Math.PI * (i + 1)) / n
    const fill = new T.Shape()
    fill.moveTo(r * Math.cos(a), r * Math.sin(a))
    fill.lineTo(r * Math.cos(c), r * Math.sin(c))
    fill.lineTo(r * Math.cos(c), r + 0.04)
    fill.lineTo(r * Math.cos(a), r + 0.04)
    fill.closePath()
    mesh(g, new T.ExtrudeGeometry(fill, { depth: d, bevelEnabled: false }), p.walls[b.paint], 0, gap, -d / 2)
    const stone = new T.Shape(),
      r2 = r + (i === 9 ? 0.68 : 0.47)
    stone.moveTo((r - 0.01) * Math.cos(a), (r - 0.01) * Math.sin(a))
    stone.lineTo((r - 0.01) * Math.cos(c - 0.004), (r - 0.01) * Math.sin(c - 0.004))
    stone.lineTo(r2 * Math.cos(c - 0.004), r2 * Math.sin(c - 0.004))
    stone.lineTo(r2 * Math.cos(a), r2 * Math.sin(a))
    stone.closePath()
    mesh(
      g,
      new T.ExtrudeGeometry(stone, { depth: d + 0.54, bevelEnabled: false }),
      i % 2 ? p.trim : 0xe8b883,
      0,
      gap,
      -d / 2 - 0.27
    )
  }
  box(g, p.trim, 0, b.top, 0, 2 * r + 0.4, 0.28, d + 0.62)
  if (b.z0 > 0) {
    textureBox(g, p.tile, 0, b.top - 0.37, d / 2 + 0.04, 4.4, 0.23, 0.08, 0.44)
    for (let k = -5; k <= 5; k++) box(g, p.trim, k * 0.58, b.top + 0.32, 0, 0.32, 0.47, d + 0.2)
  }
}
function windowAt(f: Obj, x: number, y: number, w: number, h: number, blue = true) {
  box(f, 0xa2603a, x, y, 0.042, w + 0.21, h + 0.22, 0.13)
  box(f, 0x263a3e, x, y, 0.111, w, h, 0.08)
  const col = blue ? 0x296777 : 0x76402b
  for (const s of [-1, 1]) {
    box(f, col, x + s * w * 0.24, y, 0.18, w * 0.435, h * 0.935, 0.1)
    for (let i = -4; i <= 4; i++)
      box(f, blue ? 0x348294 : 0x8b5036, x + s * w * 0.24, y + i * h * 0.092, 0.24, w * 0.358, 0.054, 0.05)
  }
  box(f, 0xffd9a5, x, y - h / 2 - 0.13, 0.12, w + 0.52, 0.15, 0.41)
  box(f, 0xf7cb94, x, y + h / 2 + 0.15, 0.11, w + 0.34, 0.14, 0.36)
}
function shade(f: Obj, x: number, y: number, w: number, paint: number) {
  const n = Math.round(w / 0.36)
  for (let i = 0; i < n; i++) {
    const px = x - w / 2 + (w / n) * (i + 0.5),
      col = i % 2 ? paint : 0xffe1ad
    box(f, col, px, y - 0.29, 0.73, w / n + 0.004, 0.064, 1.57).rotation.x = 0.36
    box(f, col, px, y - 0.71, 1.44, w / n + 0.003, 0.32, 0.044)
  }
  for (const s of [-1, 1])
    beam(f, oak, [x + s * 0.44 * w, y - 0.95, 0], [x + s * 0.44 * w, y - 0.58, 1.43], 0.065)
}
function lamp(f: Obj, x: number, y: number) {
  box(f, charcoal, x, y + 0.25, 0.25, 0.08, 0.086, 0.53)
  box(f, charcoal, x, y + 0.11, 0.46, 0.041, 0.35, 0.041)
  tube(f, charcoal, x, y, 0.46, 0.24, 0.2, 0.08, 6)
  tube(f, 0xffb94a, x, y - 0.26, 0.46, 0.136, 0.34, 0.19, 6)
  tube(f, charcoal, x, y - 0.47, 0.46, 0.055, 0.13, 0.18, 6)
  for (let i = 0; i < 6; i++)
    box(
      f,
      charcoal,
      x + 0.169 * Math.cos((i * tau) / 6),
      y - 0.25,
      0.46 + 0.169 * Math.sin((i * tau) / 6),
      0.03,
      0.33,
      0.032
    )
}
function crate(g: Obj, b: Solid, p: ReturnType<typeof surfaces>) {
  const n = b.top > 3.4 ? 2 : 1,
    h = b.top / n,
    w = b.x1 - b.x0,
    d = b.z1 - b.z0
  for (let i = 0; i < n; i++) {
    const c = group(g, 0, (i + 0.5) * h)
    box(c, 0x593a2a, 0, 0, 0, w - 0.07, h - 0.07, d - 0.07)
    for (let k = 0; k < 4; k++) {
      const u = k % 2 ? d : w,
        l = k % 2 ? w : d
      const f = group(c, 0, 0, 0, (k * Math.PI) / 2)
      for (let j = 0; j < 7; j++)
        textureBox(
          f,
          p.wood[[1, 0, 2, 0, 1, 0, 2][j]],
          ((j - 3) * (u - 0.19)) / 7,
          0,
          l / 2 - 0.042,
          (u - 0.21) / 7 - 0.007,
          h - 0.16,
          0.047,
          1
        )
      for (const s of [-1, 1]) {
        box(f, 0xb47744, s * (u / 2 - 0.07), 0, l / 2 - 0.031, 0.127, h, 0.062)
        box(f, 0xd29256, 0, s * (h / 2 - 0.072), l / 2 - 0.022, u - 0.14, 0.14, 0.065)
        if (b.paint) box(f, 0x525550, s * u * 0.3, 0, l / 2 + 0.017, 0.086, h, 0.036)
        for (const t of [-1, 1]) {
          box(f, 0x4c4540, s * (u / 2 - 0.095), t * (h / 2 - 0.069), l / 2 + 0.021, 0.197, 0.116, 0.029)
          box(f, 0xcbb691, s * (u / 2 - 0.1), t * (h / 2 - 0.067), l / 2 + 0.04, 0.036, 0.036, 0.013)
        }
      }
      if (!b.paint)
        beam(
          f,
          0xc48850,
          [0.105 - u / 2, 0.137 - h / 2, l / 2],
          [u / 2 - 0.105, h / 2 - 0.137, l / 2],
          0.155,
          0.065
        )
      else {
        box(f, 0xe3c495, 0, h * 0.07, l / 2, 0.45, 0.28, 0.019)
        for (let j = -1; j <= 1; j++)
          box(f, 0x61462f, -0.05, h * 0.07 + j * 0.059, l / 2 + 0.015, 0.22, 0.027, 0.018)
      }
    }
    box(c, 0xab6d3f, 0, h / 2, 0, w - 0.1, 0.039, d - 0.1)
  }
}

export function buildWorld(scene: T.Scene, sun: T.DirectionalLight) {
  const p = surfaces()
  sky(scene)
  const root = group(scene),
    decor = group(scene),
    ao = contactMaterial()
  const floor = textureBox(root, p.road, 0, -0.11, 0, 70, 0.22, 66, 6.7)
  floor.receiveShadow = true
  for (const r of rampSections) {
    const w = r.x1 - r.x0,
      l = Math.hypot(r.z1 - r.z0, r.y1 - r.y0)
    const g = group(root, (r.x1 + r.x0) / 2, (r.y1 + r.y0) / 2, (r.z1 + r.z0) / 2)
    g.rotation.x = -Math.atan2(r.y1 - r.y0, r.z1 - r.z0)
    textureBox(g, p.road, 0, -0.091, 0, w, 0.2, l, 5)
    for (let i = 0; i < l; i += 0.5) box(g, 0xcd9a67, 0, 0.012, i - l / 2, w, 0.006, 0.033)
    if (r.y0 === r.y1) box(root, 0xc48756, 10.5, 0.6, (r.z0 + r.z1) / 2, 5, 1.21, r.z1 - r.z0)
    else
      for (let j = 0; j < 36; j++) {
        const t = (j + 0.5) / 36,
          h = r.y0 * (1 - t) + r.y1 * t
        box(root, 0xc48756, 10.5, h * 0.485, r.z0 + (r.z1 - r.z0) * t, 5, h * 0.97, 0.12)
      }
  }
  for (const b of blocks) {
    const x = (b.x0 + b.x1) / 2,
      z = (b.z0 + b.z1) / 2,
      w = b.x1 - b.x0,
      d = b.z1 - b.z0,
      h = b.top - b.bottom
    const g = group(root, x, 0, z)
    if (b.kind === 'arch') gate(g, b, p)
    else if (b.kind === 'crate') crate(g, b, p)
    else if (b.kind === 'door') {
      box(g, 0x442a20, 0, h / 2, 0, w, h, d - 0.08)
      for (let i = 0; i < 9; i++)
        textureBox(g, p.wood[i % 2 ? 3 : 1], ((i - 4) * w) / 9, h / 2, 0, w / 9 - 0.013, h, d, 1.6)
      for (let i = 0; i < 4; i++) {
        box(g, charcoal, 0, 0.41 + i * 1.19, 0, w + 0.03, 0.157, d + 0.065)
        for (const s of [-1, 1])
          for (let k = -2; k <= 2; k++)
            lump(g, brass, k * w * 0.2, 0.41 + i * 1.19, s * (d / 2 + 0.041), 0.038)
      }
    } else if (b.kind === 'barrel') {
      tube(g, 0x387782, 0, 0.62, 0, 0.43, 1.24, 0.43, 16)
      for (const y of [0.046, 0.38, 0.85, 1.21]) tube(g, 0x35474e, 0, y, 0, 0.455, 0.057, 0.455, 16)
      tube(g, 0xffd5a1, 0, 0.62, 0, 0.431, 0.19, 0.431, 16)
    } else {
      textureBox(g, p.walls[b.paint], 0, b.bottom + h / 2, 0, w, h, d)
      box(g, p.trim, 0, b.top - 0.061, 0, w + 0.24, 0.18, d + 0.24)
      if (b.kind === 'house') {
        box(g, 0xba754a, 0, h - 0.28, 0, w + 0.16, 0.133, d + 0.16)
        const blue = b.paint === 3
        textureBox(g, blue ? p.teal : p.walls[(b.paint + 1) % 4], 0, 0.63, 0, w + 0.026, 1.26, d + 0.026)
        box(g, blue ? 0xf5d299 : 0xb87951, 0, 1.23, 0, w + 0.044, 0.068, d + 0.044)
        for (let i = 0; i < 4; i++) {
          const f = group(g, 0, 0, 0, (i * Math.PI) / 2)
          const u = i % 2 ? d : w,
            back = i % 2 ? w : d
          f.translateZ(back / 2 + 0.014)
          panel(f, p.grime, 0, 0.38, 0.014, u, 0.76)
          const ground = panel(f, p.grime, 0, 0.013, 0.375, u, 0.75)
          ground.rotation.x = -Math.PI / 2
          ground.rotation.z = Math.PI
          const hero = b.z1 === 11 || (b.z1 === 14 && i === 0)
          if (u > 3.8 && !hero && h > 4.4) {
            const n = Math.floor(u / 3.4)
            for (let k = 0; k < n; k++) {
              if (rand() > 0.77) continue
              const u0 = ((k + 0.5) * u) / n - u / 2
              windowAt(f, u0, h - 1.85, 1.03, 1.38, b.paint !== 1)
              if (rand() < 0.17) shade(f, u0, h - 1.05, 2.1, 0x317481)
            }
          }
          for (let k = 0; k < Math.min(7, u * 0.45); k++) {
            const px = (rand() - 0.5) * (u - 0.86),
              py = rand() * (h - 0.92) + 0.36
            for (let l = 0; l < 4; l++) {
              box(
                f,
                py < 1.31 && blue ? 0x327684 : 0xcb8b61,
                px + ((l % 2) - 0.5) * 0.28 + Math.floor(l / 2) * 0.12,
                py + Math.floor(l / 2) * 0.136,
                0.016,
                0.258,
                0.119,
                0.013
              )
            }
          }
        }
        if (w > 4 && d > 3.7) {
          const t = group(g, (rand() - 0.5) * (w - 3), h, 0, rand() * tau)
          if (rand() < 0.59) {
            box(t, 0xd4a574, 0, 0.6, 0, 2.8, 1.3, 2.15)
            box(t, 0xffe1ae, 0, 1.3, 0, 3.06, 0.14, 2.33)
          } else {
            tube(t, 0x665044, 0, 1.65, 0, 0.048, 3.3)
            for (let j = 0; j < 4; j++) box(t, charcoal, 0, 2.31 + 0.24 * j, 0, 1.21, 0.034, 0.036)
          }
        }
      } else if (b.kind === 'roof') {
        for (let i = -d / 2 + 0.5; i < d / 2; i += 2) box(g, oak, 0, b.bottom - 0.11, i, w, 0.23, 0.24)
      }
    }
    if (['crate', 'barrel', 'door'].includes(b.kind)) {
      panel(decor, ao, x, 0.021, z, w * 1.9, d * 1.9).rotation.x = -Math.PI / 2
    }
  }
  const A = spray('A', 1),
    B = spray('B', -1)
  panel(decor, B, -4.96, 2.38, 11.06, 3.48, 3.48)
  panel(decor, A, 4.96, 2.38, 11.06, 3.48, 3.48)
  for (const s of [-1, 1]) {
    const f = group(root, s * 5.11, 0, 11.03)
    textureBox(f, p.tile, 0, 4.34, 0.025, 3.54, 0.24, 0.08, 0.48)
    for (let k = -2; k <= 2; k++) box(f, oak, k * 0.61, 5.9, 0.16, 0.18, 0.21, 0.65)
    windowAt(f, 0, 5.13, 0.86, 0.81)
    lamp(f, -s * 1.37, 3.42)
    const side = group(root, s * 11.48, 0, 14.04)
    shade(side, 0, 3.32, 7.1, s === -1 ? 0xb8472a : 0x117988)
    for (let j = -1; j <= 1; j++) {
      windowAt(side, j * 2.18, 4.2, 0.96, 1.1)
      box(side, 0x54352a, j * 2.18, 1.14, 0.05, 1.86, 2.34, 0.1)
      for (let k = -4; k <= 4; k++)
        box(side, k % 2 ? 0x258390 : 0x2d7380, j * 2.18 + k * 0.187, 1.12, 0.117, 0.17, 2.16, 0.038)
    }
  }
  panel(decor, B, -23, 3, -27.93, 4.4, 4.4)
  panel(decor, A, 23, 3, -27.93, 4.4, 4.4)
  panel(decor, A, 20, 2.5, -5.93, 3.6, 3.6)
  panel(decor, B, -23, 2.5, -7.04, 3.2, 3.2, Math.PI)
  panel(decor, A, 14.92, 2.44, -16.06, 3, 3, Math.PI)
  panel(decor, B, -11.73, 2.44, -16.06, 3, 3, Math.PI)
  for (const [key, site] of Object.entries(sites)) {
    const color = 0xe26026
    for (let i = 0; i < 48; i++) {
      if (i % 3 === 0) continue
      const m = group(root, site.x, 0.017, site.z, (i * tau) / 48)
      box(m, color, 0, 0, SITE_RADIUS, 0.64, 0.017, 0.161)
    }
    panel(decor, spray(key as 'A' | 'B', 0), site.x, 0.025, site.z, 5, 5).rotation.x = -Math.PI / 2
  }
  tower(root, -9.9, 4, 11, 4.52, p.walls[2])
  tower(root, 14, -5, 10.9, 3.9, p.walls[1])
  tower(root, -18, -31, 12, 4.6, p.walls[1])
  tower(root, 11.7, 25, 8, 3, p.walls[2])
  tower(root, 34, -6, 12, 4.6, p.walls[2])
  tower(root, -33, 12, 9, 4.1, p.walls[0])
  for (const [x, z, h] of [
    [-8, 12, 7.5],
    [8, 12, 8.9],
    [15, 9, 7.7],
    [-9, -4, 8],
    [5, -29, 8.4],
    [-8, -29, 10],
    [-27, -10, 7.4],
    [23, -8, 8],
    [32, 16, 9],
    [7, 29, 8.8],
    [-28, 13, 9.1],
    [-26, -30, 8.4],
    [30, -29, 8],
    [1, -31, 9.2]
  ])
    palm(root, x, z, h)
  wire(root, [-15, 8.4, 14.7], [14, 7.3, 10], 1.12, true)
  wire(root, [-15, 8.5, 14.9], [14, 7.4, 10], 0.87)
  wire(root, [-13, 8.5, 20], [16, 8.4, 16], 2)
  wire(root, [-13, 7, -12], [-5, 6, -31], 2.25, true)
  wire(root, [17, 7.2, -10], [33, 9, -19], 2.4, true)
  wire(root, [18, 6.8, 18], [33, 8, 3], 2.7)
  wire(root, [-26, 6, 13], [-12, 6, 25], 1.8, true)
  for (let i = 0; i < 340; i++) {
    const a = rand() * 0.057 + 0.012
    lump(decor, i % 2 ? 0xc19468 : 0xf9d496, rand() * 62 - 31, 0.004, rand() * 56 - 28, a, a * 0.39, a * 0.72)
  }
  bake(root)
  bake(decor, false)
  const ambient = new T.HemisphereLight(0xfff8f2, 0xffddc9, 1.31)
  ambient.color.setHex(0xc0d7ff)
  scene.add(ambient)
  sun.position.set(-30, 39, 21)
  sun.color.setHex(0xffefd6)
  sun.intensity = 3.12
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { near: 1, far: 112, left: -47, right: 47, top: 47, bottom: -47 })
  sun.shadow.normalBias = 0.049
  sun.shadow.bias = -0.00045
  sun.shadow.camera.updateProjectionMatrix()
  scene.add(sun)
  return root
}

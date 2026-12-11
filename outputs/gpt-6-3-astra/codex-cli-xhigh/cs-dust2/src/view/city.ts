import * as T from 'three'
import { Build, paint, surface, blob, random, H, PI, type Col } from './build'
import { solids, sites, siteRadius, type Solid } from '../game/world'

function sky() {
  const skyMesh = new T.Mesh(
    new T.SphereGeometry(170, 32, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 dir;
    float hash(vec2 p){return fract(sin(dot(p,vec2(43.25,78.171)))*143758.5);}
    float noise(vec2 p){
      vec2 a=floor(p),t=fract(p); t=t*t*(3.-2.*t);
      return mix(mix(hash(a),hash(a+vec2(1,0)),t.x),mix(hash(a+vec2(0,1)),hash(a+vec2(1,1)),t.x),t.y);
    }
    void main(){
      vec3 d=normalize(dir);
      float h=max(0.,d.y);
      vec3 col=mix(vec3(.98,.91,.73),vec3(.21,.66,.99),smoothstep(-.04,.4,h));
      col=mix(col,vec3(.038,.27,.72),smoothstep(.27,.95,h));
      vec2 t=d.xz/(h+.035)*3.;
      float cloud=.62*noise(t)+.25*noise(t*2.3)+.13*noise(t*5.8);
      col=mix(col,vec3(1.,.98,.92),.81*smoothstep(.53,.79,cloud)*smoothstep(.035,.35,h));
      col+=vec3(1.,.88,.59)*pow(max(0.,dot(d,normalize(vec3(-.65,.54,-.2)))),12.)*.33;
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`,
    })
  )
  skyMesh.renderOrder = 5
  return skyMesh
}
function grain(paving = false) {
  const rand = random()
  return surface(
    paint(512, (c, n) => {
      c.fillStyle = paving ? '#aa9b8d' : '#f8f7f4'
      c.fillRect(0, 0, n, n)
      if (paving) {
        for (let i = 0; i < 6; i++)
          for (let j = -1; j < 4; j++) {
            const x = j * 128 + (i % 2) * 64,
              y = (i * n) / 6,
              w = 127,
              h = n / 6 - 1.7
            const k = 232 + rand() * 21
            c.fillStyle = 'rgb(' + k + ',' + (k - 1) + ',' + (k - 3) + ')'
            c.beginPath()
            c.roundRect(x, y, w, h, 1 + rand() * 5)
            c.fill()
            c.fillStyle = '#ffffff88'
            c.fillRect(x + 3, y, w - 7, 1.5)
            for (let t = 0; t < 7; t++) {
              c.fillStyle = '#8b634629'
              c.fillRect(x + rand() * w, y + rand() * h, 2 + rand() * 4, 1.8)
            }
          }
      }
      for (let i = 0; i < 1400; i++) {
        c.fillStyle = rand() < 0.5 ? 'rgba(106,63,45,.023)' : 'rgba(255,255,255,.14)'
        c.fillRect(rand() * n, rand() * n, 2 + rand() * 48, rand() * 26)
      }
      const img = c.getImageData(0, 0, n, n)
      for (let i = 0; i < img.data.length; i += 4) {
        const delta = (rand() - 0.57) * 17
        for (let j = 0; j < 3; j++) img.data[i + j] += delta
      }
      c.putImageData(img, 0, 0)
    })
  )
}
function marking(letter: string, arrow: number, ink: string) {
  return new T.MeshLambertMaterial({
    map: paint(512, (c, n) => {
      c.fillStyle = ink
      c.textAlign = 'center'
      c.font = '1000 418px Arial, sans-serif'
      c.translate(256, 0)
      c.scale(0.97, 1)
      c.fillText(letter, 0, arrow ? 328 : 405)
      if (arrow) {
        c.scale(arrow, 1)
        c.beginPath()
        c.moveTo(-163, 383)
        c.lineTo(70, 383)
        c.lineTo(70, 338)
        c.lineTo(181, 409)
        c.lineTo(70, 481)
        c.lineTo(70, 437)
        c.lineTo(-163, 437)
        c.fill()
      }
      const rng = random()
      for (let i = 0; i < 7500; i++) c.clearRect(rng() * n - 256, rng() * n, rng() * 3, rng() * 4)
    }),
    transparent: true,
    depthWrite: false,
    vertexColors: true,
  })
}
export function city(scene: T.Scene) {
  const rng = random(413),
    g = new Build(),
    plaster = grain(),
    tile = grain(true),
    ao = blob()
  const walls = [0xffdfa9, 0xe6996b, 0xf5c083, 0xffedcb]
  const cream = 0xffe3ae,
    white = 0xffefc7,
    wood = 0x743f29,
    dark = 0x422e29,
    teal = 0x176775,
    turq = 0x209198,
    gold = 0xe99a32
  const labels = {
    A: marking('A', 1, '#c53920'),
    B: marking('B', -1, '#146078'),
    a: marking('A', 0, '#d13e22'),
    b: marking('B', 0, '#156280'),
  }
  const box = g.box.bind(g),
    at = g.at.bind(g),
    beam = g.beam.bind(g)
  function shade(x: number, y: number, z: number, w: number, d: number) {
    at(x, y + 0.013, z, -H, 0, 0, () => g.plane(0, 0, 0, w, d, 0xffffff, ao))
  }
  function line(x: number, y: number, z: number, w: number, h: number, d: number, col: Col) {
    box(x, y, z, w, h, d, col, plaster, 3)
  }
  // Each window is recessed behind a wooden grille, with a projecting sill.
  function windowFrame(x: number, y: number, open: boolean) {
    at(x, y, 0, 0, 0, 0, () => {
      line(0, 0, 0.035, 1.45, 2, 0.09, cream)
      box(0, 0, 0.097, 1.17, 1.72, 0.1, 0x2a3037)
      for (let i = -2; i <= 2; i++) box(i * 0.216, 0, 0.154, 0.185, 1.57, 0.07, open ? teal : wood)
      for (const j of [-1, 1]) {
        box(j * 0.57, 0, 0.16, 0.085, 1.79, 0.13, dark)
        box(0, j * 0.67, 0.2, 1.14, 0.075, 0.075, open ? turq : dark)
      }
      box(0, 0, 0.212, 0.043, 1.63, 0.061, 0x282c30)
      line(0, -0.99, 0.15, 1.71, 0.145, 0.38, white)
      box(0, 1.04, 0.15, 1.62, 0.14, 0.39, wood)
    })
  }
  function facade(w: number, h: number, side: number) {
    if (h < 4 || w < 4) return
    const count = h < 5.9 ? 0 : Math.floor((w - 0.8) / 3.8)
    for (let i = 0; i < count; i++) {
      const x = ((i - (count - 1) / 2) * (w - 0.8)) / count
      windowFrame(x, h - 1.94, (i + side) % 3 !== 1)
    }
    if (w > 6) {
      const x = (rng() - 0.5) * (w - 4)
      at(x, 0, 0, 0, 0, 0, () => {
        line(0, 1.42, 0.034, 2.36, 2.85, 0.12, cream)
        box(0, 1.31, 0.107, 2.07, 2.62, 0.13, dark)
        for (let j = 0; j < 10; j++)
          box((j - 4.5) * 0.192, 1.25, 0.183, 0.179, 2.48, 0.09, side % 2 ? teal : wood)
        for (const i of [-1, 1]) {
          for (const y of [0.33, 2.12]) box(0.48 * i, y, 0.25, 0.89, 0.09, 0.05, dark)
          g.oval(i * 0.18, 1.17, 0.295, 0.128, 0.128, 0.12, gold)
        }
        line(0, 2.87, 0.11, 2.65, 0.16, 0.35, white)
      })
    }
  }
  function roofTrim(x: number, z: number, w: number, d: number, h: number) {
    line(x, h - 0.13, z, w + 0.17, 0.22, d + 0.17, cream)
    box(x, h + 0.075, z, w + 0.34, 0.18, d + 0.34, white)
    box(x, h - 0.37, z, w + 0.08, 0.075, d + 0.08, wood)
  }
  function awning(x: number, y: number, z: number, w: number, ry: number, red = false) {
    at(x, y, z, 0, ry, 0, () => {
      const n = Math.round(w / 0.46)
      for (let i = 0; i < n; i++) {
        const col = i % 2 === 0 ? cream : red ? 0xc95839 : turq
        const offset = w * ((i + 0.5) / n - 0.5)
        at(offset, 0, 0, 0.29, 0, 0, () => box(0, 0, 0.81, w / n, 0.066, 1.65, col))
        box(offset, -0.62, 1.56, w / n, 0.31, 0.066, col)
      }
      for (const j of [-1, 1]) beam([w * 0.45 * j, -1, 0], [w * 0.45 * j, -0.5, 1.54], 0.075, 0.09, wood)
    })
  }
  function crate(s: Solid) {
    const w = s.x2 - s.x1,
      h = s.h - s.b,
      d = s.z2 - s.z1
    const timber = s.color ? [0x946442, 0x9e704b, 0xaf805a] : [0xd09a64, 0xc48956, 0xbc8455]
    const trim = s.color ? 0x675345 : 0x99623b
    const metal = 0x514942
    box(0, h * 0.5, 0, w - 0.06, h - 0.05, d - 0.06, 0x4e3525)
    for (let j = 0; j < 4; j++) {
      const u = j % 2 ? d : w,
        t = j % 2 ? w : d
      at(0, 0, 0, 0, j * H, 0, () => {
        const count = Math.ceil(u / 0.295)
        for (let k = 0; k < count; k++)
          box(
            ((k + 0.5) * u) / count - u / 2,
            h / 2,
            t / 2 - 0.029,
            u / count - 0.014,
            h - 0.12,
            0.065,
            timber[Math.floor(rng() * 3)],
            plaster,
            1.7,
            0.35
          )
        for (const side of [-1, 1]) {
          box(0, h / 2 + side * (h / 2 - 0.088), t / 2, u, 0.172, 0.095, trim)
          box(side * (u / 2 - 0.074), h / 2, t / 2, 0.142, h, 0.092, trim)
          for (const y of [0.12, h - 0.12]) {
            box(side * (u / 2 - 0.114), y, t / 2 + 0.061, 0.239, 0.18, 0.053, metal)
            box(side * (u / 2 - 0.135), y, t / 2 + 0.092, 0.048, 0.048, 0.02, 0xa8a9a0)
          }
        }
        beam([0.16 - u / 2, 0.19, t / 2], [u / 2 - 0.16, h - 0.19, t / 2], 0.085, 0.149, trim)
        if (j === 0 || j === 3) box(-u * 0.27, h * 0.69, t / 2 + 0.018, 0.26, 0.175, 0.025, 0xe4ca95)
      })
    }
    for (let i = 0; i < 6; i++)
      box(w * ((i + 0.5) / 6 - 0.5), h - 0.032, 0, w / 6 - 0.009, 0.1, d, timber[i % 3])
    shade(0, 0, 0, w * 2.3, d * 2.3)
  }
  function arch(s: Solid) {
    const r = s.x2,
      h = s.b,
      z = s.z2,
      d = s.z2 - s.z1
    const rise = 1.47
    for (const sign of [-1, 1]) {
      const a = [
        [sign * r, h],
        [0, h],
      ]
      for (let i = 0; i <= 14; i++) {
        const u = (i * H) / 14
        a.push([sign * r * Math.sin(u), h - rise * (1 - Math.cos(u))])
      }
      g.profile(a, s.z1, d, walls[s.color])
    }
    for (const front of [true, false]) {
      at(0, 0, front ? z : s.z1, 0, front ? 0 : PI, 0, () => {
        for (let i = 0; i < 23; i++) {
          const coords = (k: number, t: number) => [
            (r + t) * Math.cos((k * PI) / 23),
            h - rise + (rise + t) * Math.sin((k * PI) / 23),
          ]
          const t = i === 11 ? 0.56 : 0.38
          g.profile(
            [coords(i, 0), coords(i + 0.988, 0), coords(i + 0.988, t), coords(i, t)],
            0.001,
            i === 11 ? 0.29 : 0.21,
            i % 2 ? cream : white
          )
        }
        for (const j of [-1, 1]) {
          line(j * (r + 0.19), (h - rise) / 2, 0.035, 0.4, h - rise, 0.35, cream)
          for (const y of [0.29, h - rise - 0.12]) line(j * (r + 0.19), y, 0.045, 0.69, 0.29, 0.55, white)
          for (let k = 0; k < 4; k++) box(j * (r + 0.19), 0.64 + k * 0.46, 0.22, 0.42, 0.02, 0.02, 0xbb8254)
        }
        const top = s.h - 0.82
        box(0, top, 0.037, r * 2 + 2, 0.405, 0.14, teal)
        for (let i = -10; i <= 10; i++) {
          at(i * 0.4, top, 0.14, 0, 0, PI / 4, () => {
            box(0, 0, 0, 0.23, 0.23, 0.05, i % 2 ? turq : cream)
            box(0, 0, 0.04, 0.115, 0.115, 0.04, teal)
          })
        }
        for (const j of [-1, 1]) box(0, top + j * 0.236, 0.11, r * 2 + 2.3, 0.08, 0.25, white)
      })
    }
    roofTrim(0, (s.z1 + s.z2) / 2, 2 * r + 2.9, d, s.h)
  }
  function shrub(x: number, z: number) {
    at(x, 0, z, 0, 0, 0, () => {
      shade(0, 0, 0, 2.2, 1.8)
      g.cyl(0, 0.42, 0, 0.48, 0.31, 0.85, 0xb55733)
      g.cyl(0, 0.839, 0, 0.51, 0.51, 0.14, 0xdc7644)
      g.cyl(0, 0.91, 0, 0.4, 0.4, 0.02, 0x473a27)
      for (let i = 0; i < 15; i++)
        at(0, 0.88, 0, 0, i * 2.4, 0.14 + rng() * 0.91, () =>
          g.cyl(0, 0.35, 0, 0.005, 0.126, 0.68 + rng() * 0.57, i % 2 ? 0x508137 : 0x829938, 5)
        )
    })
  }
  line(0, -0.15, 0, 92, 0.26, 92, 0xdab58c)
  box(0, -0.105, 0, 68, 0.21, 66, 0xefd2aa, tile, 5.9)
  for (const s of solids) {
    const { x1, x2, z1, z2, b, h, kind } = s
    const x = (x1 + x2) / 2,
      z = (z1 + z2) / 2,
      w = x2 - x1,
      d = z2 - z1
    if (kind === 'pot') {
      shrub(x, z)
      continue
    }
    if (kind === 'crate') {
      at(x, b, z, 0, 0, 0, () => crate(s))
      continue
    }
    if (kind === 'door') {
      box(x, 2, z, w, 4, d, wood)
      for (let j = -4; j <= 4; j++)
        box(x + (j * w) / 9, 2, z, w / 9 - 0.02, 4, d + 0.045, j % 2 ? 0x925637 : 0x845036)
      for (const y of [0.25, 1.2, 2.75, 3.66]) {
        box(x, y, z, w, 0.145, d + 0.115, dark)
        for (let j = -2; j <= 2; j++) box(x + 0.395 * j, y, z, 0.056, 0.056, d + 0.18, 0xc19453)
      }
      continue
    }
    if (kind === 'step') {
      line(x, h / 2, z, w, h, d, 0xdbad7b)
      continue
    }
    box(x, (h + b) / 2, z, w, h - b, d, walls[s.color], plaster, 4.2, 0.32)
    if (kind === 'arch') arch(s)
    if (kind === 'house' || kind === 'wall' || kind === 'gate') {
      roofTrim(x, z, w, d, h)
      line(x, 0.295, z, w + 0.094, 0.59, d + 0.094, 0xba8c66)
      line(x, 0.626, z, w + 0.15, 0.099, d + 0.15, 0xe8ba88)
      if (kind === 'house') {
        if (z2 !== 15 && z2 < 30) at(x, 0, z2, 0, 0, 0, () => facade(w, h, 0))
        if (z1 > -31 && !(x1 === -4 && z1 === -20)) at(x, 0, z1, 0, PI, 0, () => facade(w, h, 1))
        if (x1 > -32 && x1 !== 7) at(x1, 0, z, 0, -H, 0, () => facade(d, h, 2))
        if (x2 < 32 && x2 !== -7) at(x2, 0, z, 0, H, 0, () => facade(d, h, 3))
        if (w > 4 && d > 4) {
          box(x, h + 0.27, z, w - 0.5, 0.4, d - 0.5, walls[s.color])
          for (let i = 0; i < 3; i++)
            box(
              x + (rng() - 0.5) * (w - 2),
              h + 0.65,
              z + (rng() - 0.5) * (d - 1),
              1.35,
              1.6,
              1.27,
              walls[s.color]
            )
        }
      }
      if (w < 19 && d < 22) shade(x, 0, z, w * 1.73, d * 1.56)
    }
  }
  for (const sign of [-1, 1]) {
    at(sign * 8.76, 0, 15, 0, 0, 0, () => {
      at(0, 2.85, 0.015, 0, 0, sign * 0.035, () =>
        g.plane(0, 0, 0, 3.08, 3.08, 0xffffff, sign === 1 ? labels.A : labels.B)
      )
      for (const offset of [0, 2.63, 5.37]) {
        windowFrame(offset * sign, sign < 0 ? 5.35 : 4.93, true)
      }
      for (let i = 0; i < 8; i++) {
        line(
          sign * (-1.66 + rng() * 0.085),
          0.44 + i * 0.73,
          0.02,
          0.52 + rng() * 0.3,
          0.675,
          0.132,
          sign > 0 ? 0xf4b583 : 0xeecc96
        )
      }
    })
    for (let j = 0; j < 7; j++) {
      line(sign * (4.93 + j * 0.29), 6.7, 11.35, 0.176, 0.52, 0.58, cream)
    }
    at(sign * 5.52, 3.15, 13, 0, 0, 0, () => {
      box(0, 0.53, 0.26, 0.082, 0.094, 0.62, dark)
      g.cyl(0, 0.25, 0.48, 0.27, 0.14, 0.31, dark, 6)
      g.cyl(0, -0.09, 0.48, 0.14, 0.19, 0.48, 0xf8b440, 6)
      g.cyl(0, -0.39, 0.48, 0.21, 0.06, 0.19, dark, 6)
    })
  }
  at(-0.4, 0, -20, 0, PI, 0, () => {
    line(0, 1.54, 0.03, 2.53, 3.08, 0.14, cream)
    box(0, 1.38, 0.13, 2.16, 2.76, 0.15, dark)
    for (let i = 0; i < 12; i++) box((i - 5.5) * 0.174, 1.34, 0.218, 0.158, 2.64, 0.081, teal)
    for (const sign of [-1, 1]) {
      g.oval(sign * 0.17, 1.35, 0.32, 0.141, 0.141, 0.086, gold)
      for (const y of [0.32, 2.28]) box(sign * 0.51, y, 0.286, 0.91, 0.083, 0.071, dark)
      g.plane(
        sign * 2.39,
        2,
        0.04,
        2.27,
        2.27,
        0xffffff,
        marking(sign > 0 ? 'B' : 'A', sign, sign > 0 ? '#146078' : '#bb331b')
      )
    }
    line(0, 3.16, 0.14, 2.77, 0.21, 0.4, white)
    for (let j = -7; j <= 7; j++) box(j * 0.48, 3.99, 0.11, 0.19, 0.245, 0.56, wood)
    box(0, 4.21, 0.16, 7.36, 0.19, 0.86, cream)
  })
  awning(-13.53, 3.91, 15, 5.4, 0)
  awning(13.3, 3.73, 15, 5.3, 0, true)
  awning(-28, 3.8, 5, 4.5, H, true)
  awning(31.96, 3.66, -18, 5, -H)
  awning(0, 3.55, -31, 7, 0, true)
  awning(15, 3.9, -20, 3.6, PI)
  awning(-6.03, 3.8, -16, 6, H)
  for (const name of ['A', 'B'] as const) {
    const { x, z } = sites[name]
    for (let i = 0; i < 40; i++) {
      at(x, 0.018, z, 0, (i * PI) / 20, 0, () =>
        box(0, 0, siteRadius, 0.585, 0.022, 0.143, name === 'A' ? 0xe35527 : teal)
      )
    }
    at(x, 0.025, z, -H, 0, 0, () => g.plane(0, 0, 0, 4, 4, 0xffffff, name === 'A' ? labels.a : labels.b))
    at(name === 'A' ? 31.7 : -31.7, 2.5, z, 0, name === 'A' ? -H : H, 0, () =>
      g.plane(0, 0, 0, 4, 4, 0xffffff, name === 'A' ? labels.a : labels.b)
    )
  }
  // Produce a scalloped turquoise cupola and a lantern on the roofline.
  function dome(x: number, y: number, z: number, r: number) {
    at(x, y, z, 0, 0, 0, () => {
      g.cyl(0, 0, 0, r * 0.96, r * 0.96, 1.4, cream, 24)
      g.cyl(0, 0.68, 0, r * 1.03, r * 1.04, 0.23, white, 24)
      const points = [
        [1, 0.78],
        [1.02, 1.08],
        [0.965, 1.45],
        [0.8, 1.87],
        [0.52, 2.23],
        [0.18, 2.58],
        [0.02, 2.86],
      ]
      const coords = points.map(([w, h]) => new T.Vector2(w * r, h * r * 0.42))
      g.shape(new T.LatheGeometry(coords, 32), 0, 0, 0, 1, 1, 1, 0x16939c)
      for (let i = 0; i < 16; i++)
        at(0, 0, 0, 0, (PI * i) / 8, 0, () => {
          for (let k = 1; k < coords.length; k++) {
            const a = coords[k - 1],
              b = coords[k]
            beam([a.x, a.y, 0], [b.x, b.y, 0], 0.045, 0.045, 0x60b4ac)
          }
        })
      g.cyl(0, r * 1.3, 0, 0.035, 0.08, 1.62, gold)
      g.oval(0, r * 1.22, 0, 0.42, 0.47, 0.42, gold)
      g.oval(0, r * 1.42, 0, 0.2, 0.2, 0.2, gold)
    })
  }
  function tower(x: number, z: number, h: number, r: number) {
    const w = r * 1.48
    line(x, h / 2, z, w, h, w, 0xf7c892)
    for (const step of [h - 0.15, h - 2.9, h - 3.38]) {
      line(x, step, z, w + 0.51, 0.18, w + 0.51, white)
      box(x, step - 0.18, z, w + 0.35, 0.15, w + 0.35, step === h - 2.9 ? teal : 0xb76538)
    }
    for (let i = 0; i < 4; i++)
      at(x, h - 1.5, z, 0, i * H, 0, () => {
        for (const s of [-1, 0, 1]) {
          box(s * w * 0.254, 0, w / 2 + 0.023, w * 0.148, 1.53, 0.088, 0x5e443a)
          for (let j = 0; j < 4; j++)
            box(s * w * 0.254, -0.64 + j * 0.206, w / 2 + 0.07, w * 0.15, 0.062, 0.06, wood)
        }
      })
    dome(x, h + 0.52, z, r * 0.69)
  }
  tower(8.41, -7, 16.1, 3.11)
  tower(-13, 5, 10.3, 2.19)
  tower(25, -32, 12, 2.8)
  tower(-34, -20, 11, 2.2)
  tower(7, 34, 11, 2.6)
  line(-3.7, 7.4, -16, 8.4, 5.8, 9, cream)
  line(-3.7, 12.6, -16, 8.4, 5.45, 8.4, cream)
  dome(-3.7, 15.42, -16, 4.15)
  dome(17.5, 7.71, -10, 3.8)
  dome(-14, 7.3, -14, 3.37)
  // Palm leaves use folded tapered strips with individual side fronds.
  function palm(x: number, y: number, z: number, h: number, lean: number) {
    const base = [x, y, z]
    for (let i = 1; i <= 17; i++) {
      const t = i / 17
      const next = [x + t * t * lean, y + h * t, z + t * t * 0.53]
      beam(base, next, 0.36 - 0.11 * t, 0.36 - 0.11 * t, i % 2 ? 0x95613b : 0x815035)
      base.splice(0, 3, ...next)
    }
    for (let i = 0; i < 15; i++) {
      at(base[0], base[1], base[2], 0, i * 2.4, 0, () => {
        const l = 2.3 + rng() * 1.85,
          up = 0.65 + rng() * 1.5,
          drop = i % 3 === 0 ? 1.4 : 0.42
        const color = [0x428239, 0x558836, 0x87a535, 0x347646, 0x759735][i % 5]
        const pt = (u: number) => [l * u, Math.sin(u * 2.62) * up - drop * u * u, 0]
        for (let k = 0; k < 9; k++) {
          const u = k / 9,
            a = pt(u),
            b = pt(u + 1 / 9)
          beam(a, b, 0.1, 0.064, color)
          const width = 0.12 + 0.38 * Math.sin(u * PI)
          for (const sign of [-1, 1]) {
            const c = [b[0] + 0.2, b[1] - 0.095 - rng() * 0.17, width * sign]
            beam(a, c, 0.14 + 0.09 * Math.sin(u * PI), 0.042, color)
          }
        }
      })
    }
  }
  palm(-6.55, 0, 9.44, 8.77, 1.41)
  palm(8.3, 0, 4.2, 9.5, 1.31)
  palm(-19, 0, 17, 7, -0.9)
  palm(21, 0, -4, 10, -1.16)
  palm(-29, 0, -7, 8, 1.4)
  palm(-12, 0, -19, 9, -1)
  palm(27, 0, 19, 8, 2)
  palm(-8, 0, 31, 8, -0.8)
  palm(8, 0, -32, 7, 0.8)
  function cable(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    sag: number,
    flags = false
  ) {
    const pt = (t: number) => [
      x0 + (x1 - x0) * t,
      y0 + (y1 - y0) * t - 4 * sag * t * (1 - t),
      z0 + (z1 - z0) * t,
    ]
    for (let i = 0; i < 28; i++) {
      const a = pt(i / 28),
        b = pt((i + 1) / 28)
      beam(a, b, 0.025, 0.03, 0x302a28)
      if (flags && i % 2 === 0) {
        at(a[0], a[1], a[2], 0, Math.atan2(a[2] - b[2], b[0] - a[0]), 0, () => {
          const w = Math.hypot(b[0] - a[0], b[2] - a[2]) * 0.92
          g.profile(
            [
              [0, -0.012],
              [w, b[1] - a[1] - 0.012],
              [w * 0.6, -0.57 + rng() * 0.14],
            ],
            0,
            0.02,
            [turq, 0xe66938, cream, gold, teal][i % 5]
          )
        })
      }
    }
  }
  for (const i of [-1, 1]) {
    g.cyl(i * 10.4, 6.78, 14.8, 0.045, 0.069, 3.4, wood, 7)
    g.oval(i * 10.4, 8.53, 14.8, 0.18, 0.21, 0.18, gold)
  }
  cable(-10.4, 8.33, 14.8, 10.4, 8.22, 14.8, 2.18, true)
  cable(-10.4, 8.44, 14.8, 10.4, 8.45, 14.8, 1.88)
  cable(-10.4, 8.37, 14.8, 10.4, 8.35, 14.8, 1.61)
  cable(-6, 6, -15, 13, 7, -18, 1.61, true)
  cable(-30, 6, 3, -14, 7, 7, 1.61, true)
  cable(14, 7, 8, 34, 7, 4, 1.59, true)
  for (let i = 0; i < 54; i++) {
    const a = (PI * i) / 27,
      r = 48 + rng() * 16
    const x = Math.cos(a) * r,
      z = Math.sin(a) * r
    const h = 5 + rng() * 13
    box(x, h / 2 - 1, z, 4 + rng() * 5, h, 6, walls[i % 4])
    g.cyl(x * 1.47, -4, z * 1.47, 1, 16 + rng() * 18, 30 + rng() * 19, 0xe0b598, 7)
  }
  const model = g.done()
  scene.add(model, sky())
  scene.fog = new T.FogExp2(0xfbe3c1, 0.0128)
  const hemi = new T.HemisphereLight(0xfff8ff, 0xeab6a8, 1.78)
  hemi.color.set(0xcbe1ff)
  const sun = new T.DirectionalLight(0xffefd4, 3.12)
  sun.position.set(-31, 39, 23)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 46, bottom: -46, near: 1, far: 118 })
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.bias = -0.00023
  sun.shadow.normalBias = 0.043
  scene.add(hemi, sun)
  return sun
}

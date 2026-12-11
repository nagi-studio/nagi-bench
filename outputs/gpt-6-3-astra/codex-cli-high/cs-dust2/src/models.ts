import * as T from 'three'
import { bake, box, part, group, link, ball, vec, cyl } from './geometry.ts'
import type { Side, Weapon } from './weapons.ts'
const black = '#171b22',
  steel = '#343d46',
  edge = '#59616a',
  rubber = '#20262b',
  leather = '#443c32',
  wood = '#aa4923'
function tube(g: T.Group, color: string, y: number, z: number, r: number, l: number, x = 0) {
  cyl(g, color, x, y, z, r, r, l, 12).rotation.x = Math.PI / 2
}
function sculpt(
  g: T.Group,
  color: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  b = 0.013,
) {
  const p = new T.Shape(),
    a = w / 2,
    l = h / 2
  p.moveTo(-a + b, -l)
  p.lineTo(a - b, -l)
  p.lineTo(a, -l + b)
  p.lineTo(a, l - b)
  p.lineTo(a - b, l)
  p.lineTo(-a + b, l)
  p.lineTo(-a, l - b)
  p.lineTo(-a, -l + b)
  p.closePath()
  return part(g, new T.ExtrudeGeometry(p, { depth: d, bevelEnabled: false }), color, x, y, z - d / 2)
}
function rifle(g: T.Group, id: Weapon) {
  const ak = id === 'ak',
    sniper = id === 'awp',
    body = sniper ? '#5b7049' : steel
  sculpt(g, body, 0, 0, 0, 0.108, 0.127, 0.364)
  sculpt(g, black, 0, 0.053, 0.007, 0.1, 0.064, 0.345, 0.022)
  sculpt(g, steel, 0, 0.061, 0.008, 0.094, 0.052, 0.31, 0.017)
  for (const s of [-1, 1]) {
    box(g, black, 0.054 * s, -0.002, -0.022, 0.007, 0.041, 0.17)
    box(g, edge, 0.058 * s, 0.009, -0.012, 0.005, 0.004, 0.14)
    for (let i = 0; i < 5; i++)
      cyl(
        g,
        i === 2 ? edge : black,
        0.056 * s,
        -0.032,
        i * 0.071 - 0.142,
        0.007,
        0.007,
        0.008,
        8,
      ).rotation.z = 1.57
    box(g, black, 0.056 * s, 0.036, 0.117, 0.01, 0.014, 0.085)
  }
  box(g, rubber, 0, -0.12, 0.087, 0.07, 0.16, 0.086).rotation.x = -0.33
  sculpt(g, ak ? wood : rubber, 0, -0.025, 0.321, 0.092, 0.128, 0.28)
  sculpt(g, black, 0, -0.005, 0.199, 0.105, 0.119, 0.036)
  const mag = group(g, 0, -0.051, -0.088)
  for (let i = 0; i < (sniper ? 4 : 10); i++) {
    const v = group(mag, 0, -i * 0.026, -i * i * (ak ? 0.0013 : 0.0004))
    v.rotation.x = ak ? 0.09 * i : 0.03 * i
    sculpt(v, i % 4 === 0 ? black : rubber, 0, 0, 0, 0.081, 0.043, 0.124, 0.006)
    for (let j = -1; j <= 1; j++) box(v, steel, -0.041, 0, 0.032 * j, 0.006, 0.044, 0.01)
  }
  tube(g, black, 0.016, -0.525, 0.028, sniper ? 0.91 : 0.56)
  tube(g, edge, 0.016, -0.643, 0.031, 0.018)
  tube(g, black, 0.016, sniper ? -0.97 : -0.782, 0.037, 0.104)
  for (let i = 0; i < 3; i++) tube(g, steel, 0.016, (sniper ? -0.982 : -0.81) + i * 0.022, 0.039, 0.008)
  const fore = ak ? wood : sniper ? body : black
  sculpt(g, fore, 0, -0.009, -0.352, 0.119, 0.094, 0.322, 0.024)
  sculpt(g, ak ? '#b35a2c' : body, 0, 0.055, -0.34, 0.087, 0.061, 0.24, 0.021)
  for (const z of [-0.193, -0.49]) {
    sculpt(g, black, 0, 0.003, z, 0.122, 0.113, 0.031, 0.014)
    tube(g, steel, 0.061, z, 0.039, 0.032)
  }
  if (ak) {
    tube(g, steel, 0.056, -0.513, 0.028, 0.122)
    link(g, black, vec(0, 0.061, -0.556), vec(0, 0.016, -0.609), 0.03)
    for (let j = 0; j < 7; j++) {
      const z = -0.32 + Math.sin(j) * 0.034
      box(g, j % 2 ? '#74331c' : '#de7639', -0.06, -0.03 + j * 0.006, z, 0.001, 0.0018, 0.18 + j * 0.006)
      box(g, j % 2 ? '#7b3722' : '#e38949', -0.044, 0.048 + j * 0.003, z, 0.001, 0.0013, 0.13)
    }
    for (let i = 0; i < 4; i++) box(g, black, 0, 0.026, -0.27 - i * 0.048, 0.094, 0.012, 0.033)
  } else {
    for (let i = 0; i < 16; i++) box(g, steel, 0, 0.095, -0.474 + i * 0.034, 0.086, 0.016, 0.015)
    for (let i = 0; i < 8; i++) box(g, steel, -0.061, 0, -0.23 - i * 0.036, 0.011, 0.071, 0.014)
  }
  if (sniper) {
    for (const z of [-0.196, 0.035]) box(g, black, 0, 0.129, z, 0.05, 0.079, 0.053)
    tube(g, black, 0.17, -0.111, 0.044, 0.56)
    for (const z of [-0.33, 0.111]) {
      tube(g, rubber, 0.17, z, 0.067, 0.16)
      tube(g, edge, 0.17, z, 0.069, 0.013)
      tube(g, '#172936', 0.17, z + 0.081, 0.056, 0.005)
    }
    cyl(g, steel, 0, 0.219, -0.09, 0.039, 0.039, 0.046)
  } else {
    box(g, steel, 0, 0.081, -0.153, 0.08, 0.036, 0.091)
    for (const s of [-1, 1]) box(g, black, s * 0.024, 0.112, -0.162, 0.018, 0.031, 0.031)
    box(g, black, 0, 0.069, -0.697, 0.026, 0.112, 0.034)
    part(g, new T.TorusGeometry(0.032, 0.008, 6, 14), black, 0, 0.122, -0.697)
    box(g, edge, 0, 0.107, -0.696, 0.007, 0.032, 0.007)
    box(g, '#edaa53', 0, 0.127, -0.696, 0.008, 0.007, 0.008)
  }
}
function pistol(g: T.Group, id: Weapon) {
  const long = id === 'deagle',
    color = long ? '#a6a8a8' : steel
  sculpt(g, color, 0, 0.028, -0.022, 0.098, 0.109, long ? 0.4 : 0.31)
  sculpt(g, black, 0, -0.047, -0.003, 0.089, 0.067, 0.274)
  box(g, rubber, 0, -0.12, 0.083, 0.084, 0.18, 0.103).rotation.x = -0.26
  for (let i = 0; i < 6; i++) box(g, black, -0.05, 0.02, 0.052 + i * 0.012, 0.005, 0.062, 0.006)
  box(g, black, 0, 0.09, 0.087, 0.084, 0.024, 0.036)
  box(g, black, 0, 0.092, -0.152, 0.012, 0.022, 0.021)
  box(g, '#85e0a1', 0, 0.096, -0.14, 0.009, 0.01, 0.005)
  if (id === 'usp') tube(g, black, 0.034, -0.284, 0.041, 0.225)
}
function hand(g: T.Group, x: number, y: number, z: number, support: boolean) {
  const glove = group(g, x, y, z)
  ball(glove, rubber, 0, 0, 0, 0.09, 0.096, 0.103)
  for (let j = 0; j < 4; j++) {
    const f = group(
      glove,
      support ? -0.034 : -0.044,
      support ? 0.039 : -0.06 + j * 0.039,
      support ? -0.073 + j * 0.045 : -0.057,
    )
    box(f, black, 0, 0, 0, 0.086, support ? 0.068 : 0.034, support ? 0.042 : 0.084)
    box(f, leather, -0.044, 0.002, 0, 0.019, support ? 0.046 : 0.027, support ? 0.034 : 0.055)
  }
  link(glove, '#34363a', vec(-0.072, -0.012, 0.047), vec(-0.069, 0.081, -0.032), 0.037, 0.032)
  for (let j = 0; j < 3; j++) box(glove, black, -0.086, -0.042 + j * 0.036, 0.034, 0.019, 0.017, 0.064)
}
export function weapon(id: Weapon, first: boolean) {
  const g = new T.Group(),
    long = ['ak', 'm4', 'awp'].includes(id)
  if (long) rifle(g, id)
  else if (id === 'knife') {
    cyl(g, black, 0, -0.112, 0, 0.033, 0.036, 0.23)
    box(g, steel, 0, 0, 0, 0.059, 0.03, 0.146)
    const blade = new T.Shape()
    blade.moveTo(-0.04, 0)
    blade.lineTo(-0.04, 0.27)
    blade.lineTo(-0.016, 0.39)
    blade.lineTo(0.045, 0.23)
    blade.lineTo(0.045, 0)
    const b = part(
      g,
      new T.ExtrudeGeometry(blade, {
        depth: 0.015,
        bevelEnabled: true,
        bevelSize: 0.004,
        bevelThickness: 0.003,
      }),
      edge,
      0,
      0,
      0,
    )
    b.rotation.y = -1.07
    g.rotation.z = -0.32
  } else pistol(g, id)
  if (first) {
    hand(g, 0, -0.128, 0.089, false)
    link(g, rubber, vec(0.028, -0.17, 0.113), vec(0.163, -0.41, 0.27), 0.078, 0.132)
    if (id !== 'knife') {
      const p = long ? vec(-0.022, -0.089, -0.385) : vec(-0.083, -0.133, 0.014)
      hand(g, p.x, p.y, p.z, true)
      const wrist = p.clone().add(vec(-0.065, -0.052, 0.055)),
        end = vec(-0.48, -0.48, -0.09)
      link(g, '#ac704b', wrist, end, 0.074, 0.103, 12)
      link(g, black, wrist, wrist.clone().lerp(end, 0.18), 0.09, 0.088, 12)
      link(g, '#565345', wrist.clone().lerp(end, 0.26), end, 0.11, 0.157, 10)
      for (let j = 0; j < 4; j++)
        link(
          g,
          '#393b35',
          wrist.clone().lerp(end, 0.255 + j * 0.055),
          wrist.clone().lerp(end, 0.3 + j * 0.055),
          0.118,
          0.109,
        )
    }
  }
  return bake(g)
}
export function soldier(side: Side, i: number) {
  const g = new T.Group(),
    torso = group(g),
    t = side === 'T'
  const cloth = t ? ['#a57145', '#ae7945', '#774033', '#ccb085', '#9b7447'][i % 5] : '#294b6c'
  const pants = t ? '#4a5045' : '#233649',
    armor = t ? '#483d2d' : '#151f2a',
    skin = t ? '#a76341' : '#354355'
  const legs = [-1, 1].map((s) => {
    const leg = group(g, s * 0.131, 0.855, s * 0.076)
    link(leg, pants, vec(0, 0, 0), vec(0.03 * s, -0.41, -0.07), 0.122, 0.113)
    link(leg, pants, vec(0.03 * s, -0.4, -0.065), vec(0.038 * s, -0.78, 0.005), 0.109, 0.082)
    box(leg, armor, 0.111 * s, -0.26, 0, 0.086, 0.19, 0.168)
    box(leg, black, 0.03 * s, -0.43, -0.137, 0.153, 0.158, 0.076)
    box(leg, black, 0.038 * s, -0.751, -0.04, 0.185, 0.193, 0.312)
    box(leg, '#332e2d', 0.038 * s, -0.817, -0.055, 0.19, 0.066, 0.345)
    return bake(leg)
  })
  box(torso, pants, 0, 0.86, 0, 0.425, 0.226, 0.285)
  box(torso, black, 0, 0.933, 0, 0.48, 0.115, 0.32)
  for (let j = 0; j < 5; j++) box(torso, armor, -0.192 + j * 0.097, 0.924, 0.18, 0.086, 0.105, 0.063)
  link(torso, cloth, vec(0, 0.97, 0), vec(0, 1.431, 0), 0.224, 0.293)
  sculpt(torso, armor, 0, 1.218, 0.014, 0.465, 0.512, 0.393, 0.06)
  for (const s of [-1, 1]) {
    box(torso, rubber, s * 0.151, 1.339, 0.195, 0.072, 0.35, 0.079)
    for (let j = 0; j < 3; j++)
      box(torso, '#343432', s * 0.123, 1.108 + j * 0.104, -0.202, 0.184, 0.09, 0.081)
  }
  box(torso, t ? '#5f503a' : '#26374c', 0, 1.228, 0.247, 0.364, 0.341, 0.155)
  for (let j = 0; j < 4; j++) box(torso, armor, 0, 1.112 + j * 0.055, 0.327, 0.345, 0.026, 0.021)
  box(torso, t ? '#e0ad55' : '#6eafd0', 0, 1.337, 0.328, 0.167, 0.046, 0.012)
  cyl(torso, skin, 0, 1.512, 0, 0.101, 0.112, 0.158)
  ball(torso, t ? '#633a2c' : black, 0, 1.667, -0.026, 0.165, 0.206, 0.167)
  if (t) {
    const scarf = i % 2 ? '#c8a578' : '#873b2b'
    for (let j = 0; j < 6; j++) {
      const y = 1.545 + j * 0.038
      cyl(torso, j % 2 ? '#e2c59d' : scarf, 0, y, 0.003, 0.18, 0.179, 0.045, 12).rotation.x = 0.18
    }
    ball(torso, scarf, 0, 1.779, 0, 0.184, 0.099, 0.177)
    box(torso, scarf, -0.163, 1.486, 0.163, 0.116, 0.31, 0.084).rotation.z = -0.3
  } else {
    ball(torso, '#2c435a', 0, 1.768, 0, 0.199, 0.151, 0.201)
    box(torso, black, 0, 1.741, -0.051, 0.381, 0.063, 0.387)
    for (const s of [-1, 1]) box(torso, black, 0.18 * s, 1.654, 0, 0.059, 0.176, 0.143)
  }
  box(torso, black, 0, 1.698, -0.157, 0.29, 0.091, 0.08)
  box(torso, t ? '#443527' : '#265878', 0, 1.702, -0.201, 0.236, 0.05, 0.015)
  for (const s of [-1, 1]) {
    const shoulder = vec(0.271 * s, 1.386, 0),
      elbow = vec(s * 0.35, 1.142, s > 0 ? 0.024 : -0.29),
      wrist = vec(0.153, s > 0 ? 1.298 : 1.357, s > 0 ? -0.277 : -0.55)
    ball(torso, cloth, shoulder.x, shoulder.y, 0, 0.124)
    link(torso, cloth, shoulder, elbow, 0.127, 0.097)
    link(torso, skin, elbow, wrist, 0.092, 0.071)
    ball(torso, black, wrist.x, wrist.y, wrist.z, 0.089)
    link(
      torso,
      t ? '#e0a44b' : '#639abd',
      shoulder.clone().lerp(elbow, 0.36),
      shoulder.clone().lerp(elbow, 0.55),
      0.124,
      0.115,
    )
  }
  bake(torso)
  return { g, torso, legs }
}

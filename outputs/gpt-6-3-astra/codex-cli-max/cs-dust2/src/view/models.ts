import * as T from 'three'
import { group, mesh, lump, tube, box, bevel, beam, bake, type Obj } from './shapes'
import { type Team, type Weapon } from '../game/gear'

const black = 0x141923,
  steel = 0x384149,
  dark = 0x242933,
  edge = 0x58606b,
  silver = 0x89959e,
  walnut = 0xa6471b,
  wood = 0xcf6826,
  orange = 0xf6a62a,
  glove = 0x27282b,
  leather = 0x473a32
const skin = 0xc0815d
const profiles = new Map<Weapon, T.Group>()
function barrel(g: Obj, c: number, y: number, z: number, d: number, r: number) {
  const b = tube(g, c, 0, y, z, r, d, r, 12)
  b.rotation.x = Math.PI / 2
}
function pin(g: Obj, x: number, y: number, z: number, r = 0.005) {
  const s = tube(g, edge, x, y, z, r, 0.004, r, 8)
  s.rotation.z = Math.PI / 2
  box(g, black, x - 0.0022, y, z, 0.001, r * 0.37, r * 1.44).rotation.x = 0.56
}
// Fictional low-poly skins share local coordinates for the player and squad models.
export function weaponModel(key: Weapon): T.Group {
  if (profiles.has(key)) return profiles.get(key)!.clone()
  const g = new T.Group()
  if (key === 'knife') {
    bevel(g, black, 0, 0, 0, 0.046, 0.056, 0.245, 0.012)
    for (let i = 0; i < 7; i++) box(g, leather, 0, 0, 0.094 - i * 0.032, 0.048, 0.058, 0.016)
    bevel(g, steel, 0, 0, -0.128, 0.048, 0.147, 0.025, 0.01)
    const s = new T.Shape()
    s.moveTo(-0.128, -0.047)
    s.lineTo(-0.38, -0.044)
    s.lineTo(-0.51, 0.051)
    s.lineTo(-0.13, 0.048)
    s.closePath()
    mesh(
      g,
      new T.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false }),
      silver,
      -0.006,
      0,
      0
    ).rotation.y = -Math.PI / 2
    box(g, steel, 0, 0.024, -0.292, 0.017, 0.048, 0.335)
    for (let i = 0; i < 6; i++)
      box(g, black, 0, 0.05, -0.15 - i * 0.022, 0.016, 0.017, 0.009).rotation.x = -0.39
    box(g, orange, -0.009, 0.02, -0.257, 0.003, 0.009, 0.194)
  } else if (['glock', 'usp', 'eagle'].includes(key)) {
    const long = key === 'usp',
      heavy = key === 'eagle',
      l = heavy ? 0.367 : 0.29
    const body = heavy ? silver : long ? 0x363d46 : 0x272d35
    bevel(g, black, 0, -0.111, 0.002, 0.072, 0.179, 0.098, 0.012).rotation.x = -0.23
    bevel(g, key === 'glock' ? 0x765747 : dark, 0, -0.031, -0.087, 0.078, 0.049, 0.243, 0.007)
    bevel(g, body, 0, 0.012, 0.043 - l / 2, 0.076, 0.076, l, 0.013)
    bevel(g, heavy ? edge : steel, 0, 0.044, 0.04 - l * 0.52, 0.061, 0.019, l * 0.92, 0.007)
    barrel(g, dark, 0.011, 0.04 - l, 0.032, 0.022)
    if (long) {
      barrel(g, black, 0.012, -0.336, 0.209, 0.031)
      barrel(g, edge, 0.012, -0.409, 0.009, 0.032)
    }
    for (const x of [-0.029, 0.029]) {
      box(g, black, x, 0.061, 0.015, 0.021, 0.021, 0.029)
      box(g, orange, x, 0.063, 0.031, 0.006, 0.006, 0.002)
      for (let i = 0; i < 7; i++)
        box(g, dark, Math.sign(x) * 0.038, 0.01, 0.02 - i * 0.009, 0.003, 0.045, 0.005).rotation.x = 0.18
    }
    box(g, steel, 0, 0.06, 0.066 - l, 0.009, 0.019, 0.022)
    box(g, orange, 0, 0.063, 0.078 - l, 0.005, 0.01, 0.002)
    box(g, black, 0, -0.078, -0.109, 0.016, 0.085, 0.015)
    box(g, black, 0, -0.113, -0.064, 0.016, 0.016, 0.099)
    box(g, black, 0, -0.072, -0.063, 0.011, 0.054, 0.02).rotation.x = -0.22
  } else {
    const ak = key === 'ak',
      scope = key === 'awp'
    const base = ak ? black : scope ? 0x687345 : 0x323d45
    const tip = scope ? -0.995 : ak ? -0.79 : -0.744
    barrel(g, black, 0.012, (tip - 0.33) / 2, -tip - 0.33, 0.021)
    barrel(g, steel, 0.012, tip + 0.046, 0.095, 0.029)
    for (let i = 0; i < 3; i++) barrel(g, black, 0.012, tip + 0.015 + i * 0.02, 0.009, 0.03)
    if (!scope) {
      bevel(g, black, 0, 0.044, tip + 0.116, 0.048, 0.099, 0.036, 0.01)
      const post = group(g, 0, 0.101, tip + 0.117)
      mesh(post, new T.TorusGeometry(0.023, 0.006, 5, 10), steel)
      box(post, dark, 0, -0.011, 0, 0.007, 0.029, 0.009)
      box(post, orange, 0, 0.003, 0, 0.006, 0.007, 0.008)
    }
    bevel(g, base, 0, -0.012, -0.118, 0.117, 0.142, 0.436, 0.014)
    bevel(g, steel, 0, 0.047, -0.118, 0.114, 0.076, 0.421, 0.019)
    bevel(g, dark, 0, 0.072, -0.102, 0.099, 0.064, 0.392, 0.018)
    bevel(g, ak ? walnut : base, 0, -0.021, 0.19, 0.103, 0.139, 0.26, 0.02)
    bevel(g, black, 0, -0.144, -0.042, 0.07, 0.177, 0.097, 0.01).rotation.x = -0.32
    bevel(g, ak ? walnut : base, 0, 0.004, -0.444, 0.109, 0.102, 0.246, 0.019)
    if (ak) {
      barrel(g, black, 0.041, -0.481, 0.335, 0.029)
      bevel(g, wood, 0, 0.044, -0.441, 0.092, 0.069, 0.193, 0.019)
      for (let i = 0; i < 9; i++) {
        const y = Math.sin(i * 6) * 0.023
        box(g, i % 2 ? 0x8a361a : 0xc25920, -0.0549, y, -0.441, 0.002, 0.004, 0.173 - i * 0.011).rotation.x =
          Math.sin(i) * 0.063
      }
      for (let i = 0; i < 3; i++) box(g, black, -0.047, 0.033, -0.399 - i * 0.038, 0.004, 0.019, 0.024)
      for (const z of [-0.558, -0.336]) bevel(g, dark, 0, 0.018, z, 0.117, 0.132, 0.024, 0.021)
      bevel(g, steel, 0, 0.098, -0.299, 0.077, 0.031, 0.106, 0.005)
      for (let i = 0; i < 5; i++) box(g, black, 0, 0.115, -0.333 + i * 0.014, 0.027, 0.003, 0.005)
      for (let i = 0; i < 3; i++) bevel(g, steel, 0, 0.066, -0.051 - i * 0.022, 0.105, 0.082, 0.006, 0.019)
      for (let i = 0; i < 7; i++) {
        const t = i / 6
        bevel(
          g,
          i % 2 ? 0x242c33 : 0x202831,
          0,
          -0.059 - 0.264 * t,
          -0.241 - 0.084 * t * t,
          0.085,
          0.069,
          0.122,
          0.012
        ).rotation.x = t * 0.56
      }
    } else {
      const len = scope ? 0.327 : 0.29
      bevel(g, base, 0, 0.028, -0.48, 0.109, 0.128, len, 0.024)
      for (let j = 0; j < 12; j++) box(g, dark, 0, 0.093, -0.364 - j * 0.021, 0.079, 0.019, 0.011)
      for (let i = 0; i < 7; i++) box(g, black, -0.055, 0.041, -0.39 - i * 0.027, 0.006, 0.037, 0.016)
      bevel(g, black, 0, -0.138, -0.23, 0.087, scope ? 0.146 : 0.223, 0.119, 0.012).rotation.x = 0.23
      for (let j = 0; j < 3; j++)
        box(g, steel, -0.043, -0.144, -0.227 - j * 0.022, 0.006, 0.153, 0.008).rotation.x = 0.23
      for (let j = 0; j < 13; j++) box(g, black, 0, 0.11, -0.31 + j * 0.022, 0.083, 0.018, 0.013)
      if (scope) {
        for (const z of [-0.284, -0.063]) box(g, steel, 0, 0.151, z, 0.069, 0.099, 0.058)
        barrel(g, black, 0.19, -0.194, 0.514, 0.044)
        for (const z of [-0.445, 0.03]) {
          barrel(g, dark, 0.19, z, 0.148, 0.075)
          for (let i = 0; i < 4; i++) barrel(g, black, 0.19, z + 0.02 + i * 0.013, 0.006, 0.076)
        }
        barrel(g, black, 0.19, 0.109, 0.018, 0.079)
        barrel(g, 0x27567c, 0.19, 0.119, 0.003, 0.059)
        barrel(g, 0x15243a, 0.19, 0.121, 0.003, 0.047)
        tube(g, steel, 0, 0.246, -0.186, 0.037, 0.069)
      } else {
        box(g, black, 0, 0.13, -0.033, 0.083, 0.04, 0.074)
        mesh(g, new T.TorusGeometry(0.026, 0.008, 6, 12), dark, 0, 0.163, -0.03)
      }
    }
    // Side plates, rivets and unit markings.
    box(g, steel, -0.061, 0.018, -0.104, 0.011, 0.045, 0.187)
    box(g, black, -0.068, 0.022, -0.092, 0.008, 0.018, 0.145)
    box(g, edge, -0.078, 0.021, -0.047, 0.034, 0.012, 0.052)
    for (const z of [0.037, -0.03, -0.254, -0.292]) pin(g, -0.059, -0.033, z, 0.008)
    for (const z of [-0.174, -0.201])
      box(g, orange, -0.0596, -0.034, z, 0.002, 0.038, 0.012).rotation.x = 0.49
    for (let j = 0; j < 3; j++)
      box(g, j % 2 ? 0xf0b354 : 0x91421f, 0, 0.08, -0.174 + j * 0.013, 0.102, 0.004, 0.007)
  }
  bake(g, false)
  profiles.set(key, g)
  return g.clone()
}

function hand(parent: Obj, x: number, y: number, z: number, side: number, team: Team, pistol: boolean) {
  const h = group(parent, x, y, z)
  const sleeve = team === 'T' ? 0xad5635 : 0x314c67
  const fore = group(h, -0.024 * side, -0.096, 0.054)
  fore.rotation.set(side < 0 ? 0.62 : 0.76, side < 0 ? -0.54 : 0.17, 0, 'YXZ')
  bevel(fore, skin, 0, 0, 0.132, 0.124, 0.137, 0.23, 0.036)
  bevel(fore, sleeve, 0, 0, 0.34, 0.172, 0.183, 0.31, 0.043)
  for (let i = 0; i < 3; i++)
    bevel(fore, i % 2 ? 0x382c2a : sleeve, 0, 0, 0.2 + i * 0.033, 0.175, 0.19, 0.039, 0.037)
  bevel(fore, black, 0, 0, 0.019, 0.145, 0.155, 0.089, 0.035)
  bevel(fore, leather, 0, 0, 0.05, 0.15, 0.158, 0.016, 0.033)
  box(fore, edge, -0.043, 0.067, 0.021, 0.078, 0.031, 0.062).rotation.z = 0.42
  box(fore, 0xc69447, -0.048, 0.082, 0.021, 0.051, 0.007, 0.04).rotation.z = 0.42
  bevel(h, glove, 0, -0.051, 0.01, 0.138, 0.141, 0.167, 0.037)
  const reach = pistol ? 0.041 : 0.056
  for (let i = 0; i < 4; i++) {
    const a = group(h, side * reach, -0.012 - i * 0.017, 0.05 - i * 0.035)
    if (!pistol) {
      a.position.y = -0.011 + Math.sin(i) * 0.008
    }
    bevel(a, i % 2 ? glove : 0x362e29, 0, 0, 0, 0.037, 0.078, 0.034, 0.009).rotation.z = side * 0.21
    bevel(a, black, -side * 0.009, 0.037, -0.001, 0.037, 0.029, 0.032, 0.007).rotation.z = side * 0.34
  }
  bevel(h, glove, side * 0.056, 0.027, 0.017, 0.049, 0.053, 0.119, 0.012).rotation.x = -0.26
  bevel(h, leather, side * 0.058, 0.04, -0.027, 0.048, 0.045, 0.058, 0.013).rotation.x = -0.14
}
export function viewModel(key: Weapon, team: Team) {
  const g = new T.Group(),
    m = weaponModel(key)
  g.add(m)
  const pistol = ['usp', 'eagle', 'glock'].includes(key)
  if (key === 'knife') {
    hand(g, 0, 0, 0, 1, team, true)
    g.rotation.z = -0.5
  } else {
    hand(g, 0.02, -0.098, 0.034, 1, team, true)
    if (pistol) hand(g, -0.044, -0.137, -0.039, -1, team, true)
    else hand(g, -0.017, -0.057, -0.438, -1, team, false)
  }
  // Keep the cached weapon geometry and the separately batched sleeves.
  g.remove(m)
  bake(g, false)
  g.add(m)
  return g
}

export function character(team: Team) {
  const g = new T.Group(),
    torso = group(g, 0, 0.94, 0),
    upper = group(torso)
  const ct = team === 'CT'
  const shirt = ct ? 0x36516d : 0xc26236,
    pants = ct ? 0x293e57 : 0x887054,
    vest = ct ? 0x1f2d41 : 0x403933
  const web = ct ? 0x455873 : 0x67503b,
    band = ct ? 0x3cdbea : 0xfbaf38
  bevel(upper, shirt, 0, 0.27, 0, 0.515, 0.568, 0.319, 0.069)
  bevel(upper, vest, 0, 0.295, 0, 0.568, 0.466, 0.399, 0.063)
  bevel(upper, black, 0, 0.024, 0, 0.535, 0.119, 0.356, 0.031)
  for (let i = -1; i <= 1; i++) {
    bevel(upper, web, i * 0.149, 0.233, -0.211, 0.13, 0.24, 0.086, 0.015)
    box(upper, vest, i * 0.149, 0.27, -0.261, 0.134, 0.054, 0.018)
  }
  bevel(upper, web, 0, 0.329, 0.222, 0.409, 0.42, 0.187, 0.049)
  bevel(upper, vest, 0, 0.246, 0.304, 0.386, 0.211, 0.093, 0.025)
  for (let i = 0; i < 3; i++) box(upper, web, 0, 0.186 + i * 0.049, 0.354, 0.302, 0.032, 0.025)
  for (const s of [-1, 1]) {
    box(upper, black, s * 0.176, 0.347, 0.324, 0.046, 0.344, 0.026)
    box(upper, web, s * 0.19, 0.385, -0.207, 0.079, 0.326, 0.034)
    bevel(upper, black, s * 0.236, 0.021, 0.093, 0.124, 0.166, 0.24, 0.019)
    box(upper, web, s * 0.236, 0.04, 0.219, 0.121, 0.065, 0.024)
  }
  box(upper, band, 0, 0.451, 0.322, 0.15, 0.046, 0.02)
  tube(upper, ct ? 0x19232b : 0xa34227, 0, 0.544, 0, 0.236, 0.122, 0.204)
  bevel(upper, ct ? 0x1c2433 : 0x302729, 0, 0.71, -0.043, 0.339, 0.366, 0.317, 0.069)
  bevel(upper, ct ? 0x294959 : skin, 0, 0.741, -0.203, 0.303, 0.099, 0.059, 0.024)
  bevel(upper, black, 0, 0.741, -0.225, 0.26, 0.056, 0.03, 0.009)
  if (ct) {
    bevel(upper, 0x263649, 0, 0.839, -0.039, 0.398, 0.198, 0.401, 0.058)
    bevel(upper, 0x405570, 0, 0.921, -0.039, 0.341, 0.069, 0.351, 0.023)
    box(upper, black, 0, 0.801, -0.235, 0.398, 0.033, 0.115)
    box(upper, band, 0, 0.838, -0.254, 0.148, 0.023, 0.017)
  } else {
    bevel(upper, 0x453e39, 0, 0.854, -0.049, 0.365, 0.118, 0.348, 0.038)
    bevel(upper, 0x221f20, 0, 0.805, -0.049, 0.375, 0.056, 0.363, 0.02)
    bevel(upper, 0x2f2a27, 0, 0.916, -0.033, 0.304, 0.035, 0.301, 0.016)
    box(upper, 0xb34b26, 0, 0.613, 0.151, 0.34, 0.089, 0.063)
  }
  for (const s of [-1, 1]) {
    bevel(upper, black, s * 0.183, 0.726, -0.036, 0.067, 0.172, 0.148, 0.024)
    box(upper, steel, s * 0.208, 0.74, -0.051, 0.024, 0.087, 0.087)
    const a = [s * 0.284, 0.433, -0.025],
      b = s === 1 ? [0.401, 0.198, -0.143] : [-0.283, 0.157, -0.263],
      c = s === 1 ? [0.153, 0.292, -0.399] : [0.089, 0.32, -0.697]
    beam(upper, shirt, a, b, 0.18, 0.194)
    lump(upper, shirt, a[0], a[1], a[2], 0.131, 0.133, 0.129)
    beam(upper, ct ? shirt : skin, b, c, 0.128, 0.135)
    lump(upper, glove, c[0], c[1], c[2], 0.089, 0.099, 0.112)
    beam(
      upper,
      band,
      a.map((n, i) => n * 0.54 + b[i] * 0.46),
      a.map((n, i) => n * 0.36 + b[i] * 0.64),
      0.192,
      0.208
    )
  }
  bake(upper, false)
  const legs = [-1, 1].map((s) => {
    const l = group(g, 0.142 * s, 0.916, 0)
    bevel(l, pants, 0, -0.227, 0, 0.234, 0.494, 0.262, 0.045)
    bevel(l, web, s * 0.1, -0.229, 0.018, 0.103, 0.197, 0.191, 0.025)
    bevel(l, pants, 0, -0.591, -0.015, 0.209, 0.343, 0.234, 0.029)
    bevel(l, vest, 0, -0.473, -0.107, 0.209, 0.18, 0.093, 0.04)
    bevel(l, black, 0, -0.768, 0, 0.211, 0.213, 0.261, 0.031)
    bevel(l, glove, 0, -0.839, -0.046, 0.224, 0.133, 0.37, 0.028)
    box(l, black, 0, -0.902, -0.05, 0.228, 0.037, 0.381)
    bake(l, false)
    l.rotation.z = s * 0.079
    return l
  })
  const socket = group(torso, 0.141, 0.424, -0.391)
  return { g, torso, legs, socket }
}

import * as T from 'three'
import { Build, blob, paint, PI, H, type Col } from './build'
import { arsenal, type Weapon } from '../game/gear'
import type { Actor } from '../game/match'
import type { Team } from '../game/world'

const rubber = 0x101822,
  graphite = 0x25313d,
  alloy = 0x435265,
  steel = 0x768795,
  ivory = 0xe3e8df,
  amber = 0xff9026
const fabric = 0x273647,
  knuckle = 0x344150
function stamp(text: string) {
  return new T.MeshBasicMaterial({
    map: paint(256, (c) => {
      c.fillStyle = '#fff'
      c.font = '900 100px Arial, sans-serif'
      c.textAlign = 'center'
      c.fillText(text, 128, 167, 246)
    }),
    vertexColors: true,
    transparent: true,
    depthWrite: false,
  })
}
// A modular sci-fi tagger. Its side panels are extruded from polygon outlines.
export function gearModel(id: Weapon, first = false) {
  const g = new Build()
  const b = g.box.bind(g),
    at = g.at.bind(g),
    profile = g.profile.bind(g)
  const color = arsenal[id].hue
  const long = id === 'prism',
    heavy = id === 'surge',
    small = arsenal[id].slot === 1
  const accent = long ? 0x85b534 : heavy ? 0xd55525 : 0x10bdc9
  const shell = heavy ? 0x9f4526 : long ? 0x788960 : ivory
  function band(x: number, y: number, r: number, d: number, col: Col) {
    at(x, y, 0, 0, 0, H, () => g.cyl(0, 0, 0, r, r, d, col, 10))
  }
  function bolt(x: number, y: number, z: number, r = 0.009) {
    at(x, y, z, H, 0, 0, () => g.cyl(0, 0, 0, r, r, 0.007, steel, 6))
  }
  function glove(x: number, y: number, z: number, left: boolean) {
    at(x, y, z, 0, 0, 0, () => {
      const k = left ? -1 : 1
      g.oval(0, 0, 0, 0.18, 0.14, 0.145, rubber)
      for (let i = 0; i < 4; i++) {
        const shift = (i - 1.5) * 0.033
        at(left ? shift : 0.039, left ? 0.02 : shift, -0.015, 0, 0, left ? 0.05 : 0.2, () => {
          b(0, 0, 0, left ? 0.029 : 0.077, left ? 0.075 : 0.028, 0.108, knuckle)
          b(0, -0.007, k * 0.05, left ? 0.025 : 0.054, left ? 0.05 : 0.021, 0.022, rubber)
        })
      }
      g.beam([-0.067, 0, 0.014 * k], [0.035, 0.077, k * 0.055], 0.051, 0.051, graphite)
      g.beam([-0.035, -0.005, 0.039 * k], [0.024, 0.037, 0.057 * k], 0.059, 0.021, knuckle)
    })
  }
  function arm(a: number[], p: number[]) {
    g.beam(a, p, 0.141, 0.16, fabric)
    const mix = (t: number) => a.map((n, i) => n + (p[i] - n) * t)
    g.beam(mix(0.08), mix(0.54), 0.169, 0.176, 0x31475a)
    g.beam(mix(0.54), mix(0.62), 0.175, 0.181, rubber)
    g.beam(mix(0.62), mix(0.66), 0.176, 0.18, accent)
    g.beam(mix(0.66), mix(0.78), 0.165, 0.173, graphite)
    g.beam(mix(0.8), mix(0.97), 0.142, 0.152, rubber)
  }
  at(0, 0, 0, 0, H, 0, () => {
    if (id === 'edge') {
      profile(
        [
          [0.045, -0.02],
          [0.055, 0.045],
          [0.28, 0.091],
          [0.51, 0.058],
          [0.38, -0.012],
          [0.17, -0.03],
        ],
        -0.014,
        0.028,
        steel,
        0.005
      )
      profile(
        [
          [0.1, -0.019],
          [0.46, 0.05],
          [0.38, -0.011],
          [0.16, -0.032],
        ],
        -0.022,
        0.031,
        ivory
      )
      profile(
        [
          [0.08, 0.012],
          [0.09, 0.036],
          [0.26, 0.065],
          [0.38, 0.056],
        ],
        -0.021,
        0.042,
        color
      )
      b(-0.037, 0, 0, 0.23, 0.06, 0.055, graphite)
      b(0.069, 0, 0, 0.037, 0.159, 0.078, rubber)
      b(0.068, 0.076, 0, 0.038, 0.021, 0.08, color)
      if (first) {
        glove(-0.03, -0.016, 0, false)
        arm([-0.26, -0.32, 0.19], [-0.093, -0.046, 0.01])
        glove(0.14, -0.056, -0.43, true)
        arm([-0.17, -0.34, -0.62], [0.094, -0.097, -0.431])
      }
      return
    }
    profile(
      [
        [-0.088, -0.212],
        [-0.007, -0.211],
        [0.054, -0.036],
        [-0.044, -0.023],
      ],
      -0.035,
      0.07,
      graphite,
      0.008
    )
    if (small) {
      const l = id === 'comet' ? 0.365 : 0.306,
        c = id === 'comet' ? 0xebaf59 : id === 'spark' ? 0xc77542 : alloy
      profile(
        [
          [-0.058, -0.02],
          [0.11, -0.054],
          [0.16, -0.036],
          [l, -0.025],
          [l, 0.027],
          [-0.055, 0.043],
        ],
        -0.038,
        0.076,
        graphite,
        0.006
      )
      profile(
        [
          [-0.074, 0.026],
          [-0.052, 0.082],
          [l - 0.024, 0.082],
          [l, 0.056],
          [l, 0.014],
          [-0.074, 0.014],
        ],
        -0.041,
        0.082,
        c,
        0.004
      )
      b(0.1, 0.006, 0, 0.288, 0.01, 0.088, color)
      for (let j = 0; j < 5; j++) b(-0.047 + j * 0.012, 0.048, 0, 0.006, 0.045, 0.09, rubber)
      for (const s of [-1, 1]) {
        b(-0.05, 0.094, s * 0.031, 0.052, 0.03, 0.02, rubber)
        b(-0.078, 0.097, s * 0.031, 0.004, 0.01, 0.01, color)
      }
      b(l - 0.042, 0.093, 0, 0.034, 0.029, 0.014, rubber)
      b(l - 0.061, 0.096, 0, 0.004, 0.012, 0.006, color)
      band(l, 0.031, 0.026, 0.032, rubber)
      if (first) {
        glove(-0.019, -0.099, 0, false)
        arm([-0.27, -0.38, 0.16], [-0.068, -0.15, 0.033])
        glove(0.038, -0.107, -0.055, true)
        arm([-0.257, -0.48, -0.4], [0.002, -0.137, -0.093])
      }
      return
    }
    const l = long ? 1.18 : heavy ? 0.94 : 0.902
    // Layered casing, energy cell and projecting nose
    band(l - 0.195, 0.015, 0.038, 0.391, graphite)
    for (let i = 0; i < 4; i++) band(l - 0.108 + i * 0.022, 0.015, 0.049, 0.015, i === 0 ? accent : rubber)
    band(l - 0.012, 0.015, 0.046, 0.064, alloy)
    profile(
      [
        [-0.29, 0.046],
        [-0.24, -0.126],
        [-0.064, -0.081],
        [0, 0.007],
        [0, 0.052],
      ],
      -0.055,
      0.11,
      rubber,
      0.008
    )
    profile(
      [
        [-0.21, -0.022],
        [-0.195, 0.057],
        [-0.13, 0.077],
        [0.072, 0.077],
        [0.05, -0.033],
      ],
      -0.062,
      0.124,
      alloy,
      0.009
    )
    profile(
      [
        [0.128, -0.065],
        [0.227, -0.057],
        [heavy ? 0.35 : 0.255, -0.298],
        [heavy ? 0.233 : 0.147, -0.31],
      ],
      -0.043,
      0.086,
      rubber,
      0.009
    )
    profile(
      [
        [-0.114, 0.064],
        [-0.072, 0.102],
        [0.28, 0.102],
        [0.36, 0.055],
        [0.336, -0.055],
        [0.257, -0.108],
        [0.118, -0.108],
        [0.08, -0.066],
        [-0.087, -0.066],
      ],
      -0.062,
      0.124,
      graphite,
      0.008
    )
    profile(
      [
        [-0.085, 0.002],
        [-0.062, 0.066],
        [0.231, 0.066],
        [0.279, 0.02],
        [0.235, -0.042],
        [0.09, -0.042],
        [0.03, -0.012],
      ],
      -0.074,
      0.148,
      shell,
      0.004
    )
    profile(
      [
        [-0.074, 0.064],
        [0.13, 0.064],
        [0.09, 0.006],
        [0.01, 0.006],
      ],
      -0.081,
      0.162,
      heavy ? rubber : accent
    )
    profile(
      [
        [-0.07, 0.055],
        [0.052, 0.055],
        [0.031, 0.022],
        [-0.062, 0.022],
      ],
      -0.083,
      0.166,
      graphite
    )
    profile(
      [
        [0.144, -0.094],
        [0.237, -0.094],
        [0.265, -0.059],
        [0.121, -0.059],
      ],
      -0.072,
      0.144,
      accent
    )
    const end = long ? 0.72 : heavy ? 0.646 : 0.693
    profile(
      [
        [0.298, -0.059],
        [0.3, 0.091],
        [end - 0.034, 0.091],
        [end, 0.063],
        [end, -0.018],
        [end - 0.05, -0.056],
      ],
      -0.053,
      0.106,
      alloy,
      0.008
    )
    profile(
      [
        [0.322, 0.056],
        [end - 0.028, 0.056],
        [end - 0.09, -0.036],
        [0.355, -0.036],
      ],
      -0.062,
      0.124,
      shell
    )
    for (let i = 0; i < 5; i++)
      at(0.375 + i * 0.045, 0.01, 0, 0, 0, -0.46, () => b(0, 0, 0, 0.026, 0.057, 0.133, graphite))
    b(0.296, 0.001, 0, 0.029, 0.162, 0.139, accent)
    b(end - 0.044, 0.013, 0, 0.043, 0.156, 0.131, graphite)
    b(end - 0.014, 0.014, 0, 0.016, 0.137, 0.124, color)
    b(0.276, 0.105, 0, 0.767, 0.023, 0.08, rubber)
    for (let i = 0; i < 24; i++)
      b(-0.088 + i * 0.031, 0.12, 0, 0.021, 0.019, 0.092, i % 3 === 0 ? graphite : alloy)
    for (const side of [-1, 1]) {
      for (const t of [
        [0.105, -0.023],
        [0.224, 0.031],
        [-0.044, -0.042],
        [0.313, 0.067],
      ])
        bolt(t[0], t[1], side * 0.08)
      for (let k = 0; k < 3; k++)
        at(0.007 - k * 0.023, 0.035, side * 0.085, 0, 0, -0.38, () => b(0, 0, 0, 0.012, 0.018, 0.006, color))
    }
    if (first)
      at(0.169, 0.018, -0.081, 0, PI, 0, () =>
        g.plane(0, 0, 0, 0.101, 0.088, graphite, stamp(long ? 'P / 01' : heavy ? '47' : 'M / 4'))
      )
    if (long) {
      b(0.187, 0.16, 0, 0.32, 0.094, 0.083, rubber)
      for (const [x, r, d, c] of [
        [0.203, 0.067, 0.52, graphite],
        [0.42, 0.092, 0.16, rubber],
        [0.49, 0.094, 0.022, color],
        [0.02, 0.082, 0.207, alloy],
        [-0.076, 0.089, 0.071, graphite],
        [-0.115, 0.067, 0.014, 0x133040],
        [-0.124, 0.048, 0.01, 0x1c5360],
      ] as const) {
        band(x, 0.258, r, d, c)
      }
      g.cyl(0.217, 0.34, 0, 0.051, 0.051, 0.067, rubber)
      g.cyl(0.217, 0.365, 0, 0.053, 0.053, 0.008, color)
    } else {
      b(0.122, 0.145, 0, 0.172, 0.04, 0.115, graphite)
      b(0.116, 0.168, 0, 0.147, 0.018, 0.084, alloy)
      b(0.039, 0.168, 0, 0.009, 0.014, 0.078, rubber)
      b(0.032, 0.169, 0, 0.006, 0.007, 0.05, color)
      for (const s of [-1, 1]) {
        b(0.103, 0.247, s * 0.051, 0.006, 0.011, 0.021, alloy)
        b(0.121, 0.181, s * 0.051, 0.025, 0.009, 0.021, accent)
        b(0.121, 0.172, s * 0.051, 0.03, 0.004, 0.021, color)
      }
      for (const k of [-1, 1]) {
        b(0.153, 0.209, 0.051 * k, 0.061, 0.097, 0.017, graphite)
        b(0.115, 0.212, 0.051 * k, 0.015, 0.085, 0.02, rubber)
        b(0.106, 0.208, 0.051 * k, 0.006, 0.014, 0.014, color)
        b(0.113, 0.161, 0.044 * k, 0.015, 0.011, 0.01, amber)
      }
      b(0.15, 0.26, 0, 0.072, 0.017, 0.094, graphite)
      b(0.623, 0.154, 0, 0.033, 0.081, 0.018, graphite)
      b(0.601, 0.188, 0, 0.011, 0.02, 0.011, color)
    }
    if (first) {
      glove(-0.02, -0.135, 0, false)
      arm([-0.3, -0.364, 0.19], [-0.072, -0.16, 0.043])
      glove(0.537, -0.064, -0.043, true)
      arm([-0.133, -0.409, -0.427], [0.48, -0.084, -0.063])
      g.beam([0.469, -0.041, -0.089], [0.567, 0.006, -0.078], 0.051, 0.049, rubber)
      for (let j = 0; j < 3; j++) b(0.505 + 0.04 * j, -0.072, -0.112, 0.023, 0.039, 0.01, 0x566473)
    }
  })
  return g.done(false)
}
export function avatar(team: Team) {
  const ct = team === 'CT'
  const suit = ct ? 0x33516a : 0xcc6532,
    armor = ct ? 0x233747 : 0x64372b
  const pads = ct ? 0x415f73 : 0xa34a26,
    trim = ct ? 0x38d8ed : 0xffbd43,
    pants = ct ? 0x25394c : 0x625446
  const whole = new T.Group(),
    body = new T.Group(),
    head = new T.Group(),
    arms = new T.Group()
  const g = new Build(),
    b = g.box.bind(g),
    c = g.cyl.bind(g)
  const legs: T.Group[] = []
  for (const s of [-1, 1]) {
    g.beam([0, 0, 0], [s * 0.058, -0.383, -0.036], 0.207, 0.229, pants)
    g.beam([s * 0.058, -0.38, -0.036], [s * 0.071, -0.722, 0.042], 0.169, 0.19, suit)
    b(s * 0.106, -0.238, 0, 0.17, 0.186, 0.238, armor)
    b(s * 0.048, -0.417, -0.115, 0.173, 0.201, 0.118, rubber)
    b(s * 0.066, -0.639, 0.036, 0.191, 0.082, 0.213, graphite)
    b(s * 0.065, -0.761, -0.024, 0.211, 0.169, 0.338, rubber)
    b(s * 0.065, -0.837, -0.024, 0.223, 0.048, 0.35, 0x0c141c)
    const leg = g.done(false)
    leg.position.set(s * 0.12, 0.87, 0)
    legs.push(leg)
    whole.add(leg)
  }
  // Segmented vest with individual shoulder flaps, belt and radio pack
  c(0, 1.166, 0, 0.288, 0.226, 0.584, suit, 8)
  b(0, 1.21, 0.006, 0.471, 0.485, 0.379, armor)
  b(0, 0.934, 0, 0.501, 0.12, 0.378, rubber)
  for (const s of [-1, 1]) {
    b(s * 0.179, 1.332, 0, 0.092, 0.311, 0.401, graphite)
    b(s * 0.198, 1.47, -0.001, 0.078, 0.047, 0.28, pads)
    b(s * 0.237, 0.953, 0.029, 0.154, 0.164, 0.194, armor)
    b(s * 0.089, 1.127, -0.207, 0.143, 0.163, 0.083, pads)
    b(s * 0.1, 1.18, -0.252, 0.158, 0.039, 0.02, rubber)
    b(s * 0.17, 1.07, 0.189, 0.098, 0.238, 0.11, pants)
    b(s * 0.17, 1.108, 0.25, 0.11, 0.042, 0.028, graphite)
  }
  b(0, 1.248, 0.204, 0.346, 0.379, 0.103, rubber)
  b(0, 1.333, 0.268, 0.306, 0.128, 0.028, armor)
  g.plane(0, 1.336, 0.285, 0.264, 0.238, 0xf6edd8, stamp(ct ? 'CT' : 'T'))
  for (let i = 0; i < 3; i++) b(0, 1.105 + i * 0.056, 0.266, 0.273, 0.024, 0.04, i === 2 ? trim : alloy)
  b(0, 1.354, -0.195, 0.272, 0.084, 0.047, pads)
  b(0, 1.356, -0.221, 0.205, 0.022, 0.015, trim)
  b(0.192, 1.445, 0.133, 0.019, 0.285, 0.02, rubber)
  c(0, 1.476, 0, 0.144, 0.162, 0.172, rubber)
  body.add(g.done(false))
  g.oval(0, 0.007, 0, 0.325, 0.372, 0.337, graphite)
  b(0, -0.036, -0.128, 0.211, 0.138, 0.111, rubber)
  b(0, 0.035, -0.152, 0.273, 0.074, 0.081, ct ? 0x216780 : 0x702e16)
  b(0, 0.044, -0.195, 0.242, 0.024, 0.008, trim)
  g.oval(0, 0.115, 0.005, 0.377, 0.238, 0.412, ct ? pads : armor, 12)
  c(0, 0.084, 0, 0.187, 0.19, 0.062, ct ? armor : suit, 12)
  b(0, 0.085, -0.162, 0.329, 0.036, 0.111, rubber)
  for (const s of [-1, 1]) {
    b(s * 0.166, 0.009, 0, 0.063, 0.164, 0.119, rubber)
    b(s * 0.19, 0.012, 0.007, 0.046, 0.101, 0.088, pads)
  }
  if (!ct) b(0, 0.079, 0.195, 0.317, 0.072, 0.042, amber)
  head.add(g.done(false))
  head.position.y = 1.629
  for (const s of [-1, 1]) {
    const shoulder = [s * 0.292, 0, 0],
      elbow = [s * 0.341, -0.218, s < 0 ? -0.21 : -0.077],
      hand = [0.103, -0.136, s < 0 ? -0.542 : -0.326]
    g.beam(shoulder, elbow, 0.195, 0.223, suit)
    g.oval(s * 0.308, -0.03, -0.023, 0.243, 0.269, 0.279, pads)
    b(s * 0.32, -0.103, -0.025, 0.187, 0.04, 0.23, trim)
    g.beam(elbow, hand, 0.158, 0.167, pads)
    g.oval(...(elbow as [number, number, number]), 0.204, 0.179, 0.192, graphite)
    g.oval(...(hand as [number, number, number]), 0.173, 0.16, 0.18, rubber)
  }
  arms.add(g.done(false))
  arms.position.y = 1.401
  body.add(head, arms)
  g.at(0, 0.024, 0, -H, 0, 0, () => g.plane(0, 0, 0, 1.72, 1.33, 0xffffff, blob()))
  whole.add(body, g.done(false))
  const holder = new T.Group()
  holder.position.set(0.12, -0.049, -0.249)
  holder.scale.setScalar(0.79)
  arms.add(holder)
  return {
    whole,
    update(a: Actor, dt: number, weapons: Record<Weapon, T.Group>, ready: boolean) {
      whole.position.set(a.x, a.y, a.z)
      whole.rotation.order = 'YXZ'
      whole.rotation.y = -a.yaw
      const fall = a.alive ? 0 : Math.min(1, dt * 2.7)
      whole.rotation.x = -fall * 1.45
      const cycle = Math.sin(a.stride) * (ready ? 0.42 : Math.min(0.5, a.speed * 0.112))
      legs[0].rotation.x = cycle
      legs[1].rotation.x = -cycle
      body.position.y = -Math.abs(cycle) * 0.076
      head.rotation.x = a.view * 0.63
      arms.rotation.x = a.view + (a.reload ? -0.48 : a.action ? -0.94 : 0)
      if (holder.name !== a.item.id) {
        holder.clear()
        holder.name = a.item.id
        holder.add(weapons[a.item.id].clone())
      }
    },
  }
}
export function beacon() {
  const g = new Build()
  g.box(0, 0.127, 0, 0.61, 0.254, 0.46, graphite)
  for (const k of [-1, 1]) g.box(k * 0.215, 0.15, 0, 0.053, 0.27, 0.48, amber)
  g.box(0, 0.27, 0, 0.251, 0.053, 0.25, rubber)
  g.box(0, 0.311, 0, 0.207, 0.028, 0.168, 0xff4334)
  return g.done(false)
}

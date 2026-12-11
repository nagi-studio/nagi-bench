import { collides, dist, floor, intersect, sites, solids, wall, type Point, type Ray } from './map.ts'
import { path } from './navigation.ts'
import {
  defaults,
  equip,
  regions,
  specs,
  type Gun,
  type Settings,
  type Side,
  type Weapon,
} from './weapons.ts'

const names = ['Rook', 'Viper', 'Atlas', 'Echo', 'Blaze', 'Nova', 'Wolf', 'Kite', 'Ghost', 'Frost']
const spawn = [
  [
    [0, 28],
    [-1.68, 23.16],
    [4.25, 22.55],
    [-1.65, 19.5],
    [5.2, 26.4],
  ],
  [
    [0, -28],
    [-3, -26],
    [3, -26],
    [-6, -28],
    [6, -28],
  ],
]
const aim = (a: Point, b: Point) => Math.atan2(b.x - a.x, a.z - b.z)
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))
const random = () => Math.random() * 2 - 1
export class Actor {
  id: number
  side: Side
  name: string
  x: number
  z: number
  y = 0
  vy = 0
  grounded = true
  yaw: number
  pitch = 0
  hp = 100
  armor = 100
  slot = 0
  guns: (Gun | null)[]
  cool = 0
  reload = 0
  scope = false
  recoil = 0
  bloom = 0
  flash = 0
  stride = 0
  pace = 0
  step = 0
  goal: Point[] = []
  route: Point[] = []
  repath = 0
  order = ''
  think = 0
  enemy = -1
  react = 0
  seen = new Set<number>()
  state: 'route' | 'fight' | 'recover' | 'plant' | 'defuse' | 'guard' = 'route'
  get gun() {
    return this.guns[this.slot]!
  }
  constructor(id: number, settings: Settings, human: boolean) {
    this.id = id
    this.side = id < 5 ? 'T' : 'CT'
    this.name = human ? 'YOU' : names[id]
    const t = this.side === 'T',
      i = id % 5
    ;[this.x, this.z] = spawn[t ? 0 : 1][i]
    this.yaw = t ? [0, -1.18, 1.42, 0.44, 1.35][i] : Math.PI
    if (human && t) this.pitch = 0.085
    this.guns = [
      settings.pistol ? null : equip(human ? settings.primary : i === 4 ? 'awp' : t ? 'ak' : 'm4'),
      equip(human && !settings.pistol ? settings.secondary : t ? 'glock' : 'usp'),
      equip('knife'),
    ]
    if (settings.pistol) {
      this.armor = 0
      this.slot = 1
    }
  }
}
export type Sound =
  | Weapon
  | 'swap'
  | 'reload'
  | 'step'
  | 'scope'
  | 'hit'
  | 'kill'
  | 'plant'
  | 'beep'
  | 'defuse'
  | 'boom'
  | 'drop'
  | 'start'
export type Shot = { r: Ray; d: number; who: number; age: number; blood: boolean }
export type Feed = { killer: Actor; victim: Actor; gun: Weapon; head: boolean; age: number }
export const input = () => ({ keys: new Set<string>(), firing: false, tap: false })
const point = (x: number, z: number) => ({ x, z })
export const PLANT = 2.8,
  DEFUSE = 5,
  FUSE = 35

export class Game {
  settings: Settings
  players: Actor[] = []
  control = 0
  get me() {
    return this.players[this.control]
  }
  get bomb() {
    return this.carrier < 0 ? this.drop : this.players[this.carrier]
  }
  get planted() {
    return this.fuse > 0
  }
  get spotted() {
    const visible = new Set<number>()
    for (const a of this.players)
      if (a.side === this.me.side && a.hp > 0) for (const id of a.seen) visible.add(id)
    return visible
  }
  round = 1
  score = { T: 0, CT: 0 }
  winner: Side | null = null
  reason = ''
  delay = 0
  time = 115
  elapsed = 0
  carrier = 0
  drop = point(0, 0)
  fuse = 0
  worker = -1
  progress = 0
  beep = 0
  target = 0
  shots: Shot[] = []
  feed: Feed[] = []
  input = input()
  hurt = 0
  marked = 0
  frag = 0
  explosion = 0
  sound: (s: Sound, gain: number) => void = () => {}
  constructor(settings: Settings = defaults) {
    this.settings = { ...settings }
    this.reset()
  }
  reset() {
    this.control = this.settings.side === 'T' ? 0 : 5
    this.players = names.map((_, id) => new Actor(id, this.settings, id === this.control))
    if (this.round > 1) this.me.pitch = 0
    this.time = 115
    this.elapsed = 0
    this.winner = null
    this.reason = ''
    this.feed = []
    this.shots = []
    this.input = input()
    this.hurt = this.marked = this.frag = this.explosion = this.progress = this.fuse = 0
    this.worker = -1
    this.carrier = this.round === 1 ? 0 : (this.round - 1) % 5
    this.target = Math.floor(Math.random() * 2)
    for (const a of this.players) {
      const i = a.id % 5,
        site = i === 0 || i === 2 || i === this.carrier ? this.target : i % 2
      const { x, z } = sites[site]
      if (a.side === 'T') {
        a.goal =
          i === 3 && i !== this.carrier
            ? [point(0, 4), point(0, -13)]
            : site
              ? [point(-27 - i * 0.8, 19), point(-27 - i * 0.74, -12)]
              : i === 4
                ? [point(28, 18), point(29, -10)]
                : [point(11 + i * 0.65, 11), point(11 + i * 0.65, -12)]
        a.goal.push(point(x, z))
      } else {
        a.goal =
          i === 2
            ? [point(0, -12), point(0, -3)]
            : i % 2
              ? [point(-18 - i, -24), point(-27 - i, -14)]
              : [point(16, -25), point(24, -15)]
      }
    }
  }
  audio(s: Sound, a: Point = this.me, level = 1) {
    this.sound(s, level / (1 + dist(a, this.me) * 0.17))
  }
  take() {
    if (this.me.hp || this.winner) return
    const next = this.players.find((a) => a.side === this.me.side && a.hp)
    if (next) {
      this.control = next.id
      next.scope = false
      this.input = input()
    }
  }
  switch(slot: number, a = this.me) {
    if (a.hp && a.guns[slot] && slot !== a.slot) {
      a.slot = slot
      a.scope = false
      a.reload = a.bloom = a.recoil = 0
      a.cool = 0.22
      this.audio('swap', a)
    }
  }
  zoom() {
    const a = this.me
    if (a.hp && a.gun.id === 'awp' && !a.reload) {
      a.scope = !a.scope
      this.audio('scope')
    }
  }
  reload(a = this.me) {
    const s = specs[a.gun.id]
    if (a.hp && !a.reload && a.gun.reserve && a.gun.ammo < s.capacity) {
      a.scope = false
      a.reload = s.reload
      this.audio('reload', a)
    }
  }
  move(a: Actor, dx: number, dz: number, dt: number, jump = false) {
    const ox = a.x,
      oz = a.z
    function can(x: number, z: number) {
      const base = floor(x, z)
      return base <= a.y + 0.21 && !collides(x, Math.max(base, a.y), z)
    }
    if (can(a.x + dx, a.z)) a.x += dx
    if (can(a.x, a.z + dz)) a.z += dz
    if (jump && a.grounded) {
      a.vy = 6.55
      a.grounded = false
      this.audio('step', a, 0.6)
    }
    const old = a.y
    a.vy -= 19 * dt
    a.y += a.vy * dt
    let base = floor(a.x, a.z)
    for (const b of solids)
      if (a.x > b.x1 - 0.32 && a.x < b.x2 + 0.32 && a.z > b.z1 - 0.32 && a.z < b.z2 + 0.32) {
        if (old >= b.high - 0.001) base = Math.max(base, b.high)
        if (old + 1.8 <= b.low && a.y + 1.8 > b.low) {
          a.y = b.low - 1.8
          a.vy = 0
        }
      }
    if (a.y <= base || (a.grounded && a.y < base + 0.18)) {
      a.y = base
      a.vy = 0
      a.grounded = true
    } else a.grounded = false
    const travel = Math.hypot(a.x - ox, a.z - oz)
    a.pace = travel / dt
    if (a.grounded) {
      a.stride += travel * 2.7
      a.step += travel
      if (a.step > 1.78) {
        a.step = 0
        this.audio('step', a, a.pace > 3 ? 0.55 : 0.19)
      }
    }
  }
  sight(a: Actor, b: Actor) {
    const d = dist(a, b)
    if (
      d > 49 ||
      (d > 4 && Math.abs(wrap(aim(a, b) - a.yaw)) > (a === this.me ? (a.scope ? 0.39 : 1.03) : 1.64))
    )
      return false
    const slope = b.y - a.y - 0.31
    if (a === this.me && Math.abs(Math.atan2(slope, d) - a.pitch) > (a.scope ? 0.23 : 0.68)) return false
    return wall({ x: a.x, z: a.z, y: a.y + 1.6, dx: b.x - a.x, dz: b.z - a.z, dy: slope }, 1) >= 1
  }
  scan(a: Actor) {
    a.seen.clear()
    let nearest = Infinity,
      enemy = -1
    for (const b of this.players)
      if (b.hp && b.side !== a.side && this.sight(a, b)) {
        a.seen.add(b.id)
        if (dist(a, b) < nearest) {
          nearest = dist(a, b)
          enemy = b.id
        }
      }
    if (enemy !== a.enemy) {
      a.enemy = enemy
      a.react = 0.29 + Math.random() * 0.27
    }
  }
  shoot(a: Actor) {
    if (a.cool > 0 || a.reload > 0) return
    const gun = a.gun,
      id = gun.id,
      s = specs[id],
      knife = id === 'knife',
      human = a === this.me
    if (!knife && !gun.ammo) {
      this.reload(a)
      return
    }
    if (!knife) gun.ammo--
    a.cool = s.interval
    a.flash = knife ? 0.32 : 0.075
    this.audio(id, a)
    const spread = human
      ? a.scope
        ? 0.0005
        : id === 'awp'
          ? 0.065
          : a.bloom * 0.42 + (a.pace > 4 ? 0.011 : 0.001)
      : id === 'awp'
        ? 0.021
        : 0.044
    const theta = a.yaw + random() * spread,
      phi = a.pitch + a.recoil + random() * spread
    const r = {
      x: a.x,
      z: a.z,
      y: a.y + 1.6,
      dx: Math.sin(theta) * Math.cos(phi),
      dz: -Math.cos(theta) * Math.cos(phi),
      dy: Math.sin(phi),
    }
    if (human) {
      a.recoil = Math.min(0.15, a.recoil + s.kick)
      a.bloom = Math.min(0.115, a.bloom + s.spread)
      a.yaw += random() * s.kick * 0.24
    }
    let d = wall(r, knife ? 2.05 : 105),
      victim: Actor | undefined,
      factor = 1
    for (const b of this.players)
      if (b.side !== a.side && b.hp) {
        const c = Math.cos(b.yaw),
          sn = Math.sin(b.yaw),
          x = r.x - b.x,
          z = r.z - b.z
        const local = {
          x: x * c + z * sn,
          z: z * c - x * sn,
          y: r.y - b.y,
          dx: r.dx * c + r.dz * sn,
          dz: r.dz * c - r.dx * sn,
          dy: r.dy,
        }
        for (const [, cx, y, w, h, l, mult] of regions) {
          const t = intersect(local, { x1: cx - w, x2: cx + w, z1: -l, z2: l, low: y, high: y + h, kind: '' })
          if (t < d) {
            d = t
            victim = b
            factor = mult
          }
        }
      }
    this.shots.push({ r, d, who: a.id, age: 0, blood: !!victim })
    if (!victim) return
    const b = victim,
      raw = s.damage * factor,
      absorb = Math.min(b.armor, Math.round(raw * 0.24))
    b.hp = Math.max(0, b.hp - Math.round(raw - absorb))
    b.armor -= absorb
    if (b === this.me) this.hurt = 0.4
    else if (b.enemy === -1) b.yaw = aim(b, a)
    if (human) {
      this.marked = 0.17
      this.audio(b.hp ? 'hit' : 'kill')
      if (!b.hp) this.frag = 1.1
    }
    if (!b.hp) {
      b.scope = false
      this.feed.unshift({ killer: a, victim: b, gun: id, head: factor === 2, age: 0 })
      this.feed.length = Math.min(this.feed.length, 5)
      if (this.carrier === b.id) {
        this.carrier = -1
        this.drop = point(b.x, b.z)
        this.audio('drop', b)
      }
    }
  }
  canWork(a: Actor) {
    return (
      a.hp &&
      (a.side === 'T'
        ? a.id === this.carrier && sites.some((p) => dist(p, a) < 4.6)
        : this.planted && dist(this.drop, a) < 1.85)
    )
  }
  work(a: Actor, dt: number) {
    if (this.worker >= 0 && this.worker !== a.id) return
    this.worker = a.id
    this.progress += dt
    if (this.progress < (this.planted ? DEFUSE : PLANT)) return
    if (this.planted) {
      this.audio('defuse')
      this.finish('CT', 'C4 已拆除')
    } else {
      this.drop = point(a.x, a.z)
      this.fuse = FUSE
      this.carrier = -1
      this.audio('plant')
      this.beep = 0
    }
    this.worker = -1
    this.progress = 0
  }
  human(a: Actor, dt: number) {
    const { keys, firing, tap } = this.input,
      key = (s: string) => Number(keys.has(s))
    const x = key('KeyD') - key('KeyA'),
      z = key('KeyW') - key('KeyS')
    const speed =
      (a.scope ? 2.3 : key('ShiftLeft') ? 2.5 : a.gun.id === 'knife' ? 6.2 : 5.2) /
      Math.max(1, Math.hypot(x, z))
    const sin = Math.sin(a.yaw),
      cos = Math.cos(a.yaw)
    this.move(a, (x * cos + z * sin) * speed * dt, (x * sin - z * cos) * speed * dt, dt, keys.has('Space'))
    if (this.canWork(a) && keys.has('KeyE') && a.grounded && a.pace < 0.1) {
      a.scope = false
      this.work(a, dt)
    } else if (tap || (firing && specs[a.gun.id].auto)) this.shoot(a)
    this.input.tap = false
  }
  bot(a: Actor, dt: number) {
    a.pace = 0
    const t = a.side === 'T',
      enemy = this.players[a.enemy],
      recover = t && this.carrier === -1 && !this.planted
    if (
      this.canWork(a) &&
      (this.worker < 0 || this.worker === a.id) &&
      (!enemy?.hp || this.worker === a.id || (this.fuse > 0 && this.fuse < 9))
    ) {
      a.state = t ? 'plant' : 'defuse'
      this.work(a, dt)
      return
    }
    if (!a.gun.ammo && a.slot !== 2) {
      if (a.gun.reserve) this.reload(a)
      else this.switch(a.slot < 1 ? 1 : 2, a)
    }
    if (enemy?.hp && this.sight(a, enemy)) {
      a.state = 'fight'
      a.yaw = aim(a, enemy)
      a.pitch = Math.atan2(enemy.y - a.y - 0.34, dist(a, enemy))
      if (a.react <= 0 && a.cool <= 0 && !a.reload && (a.slot !== 2 || dist(a, enemy) < 1.9)) {
        this.shoot(a)
        if (Math.random() < 0.26 || !specs[a.gun.id].auto) a.cool += 0.23 + Math.random() * 0.29
      }
      if (a.gun.id !== 'knife' || dist(a, enemy) < 1.7) return
    }
    a.pitch = 0
    const escort = this.planted && t
    if (escort && dist(a, this.drop) < 5) {
      a.state = 'guard'
      a.yaw += dt * 0.83
      return
    }
    if (!a.goal.length || dist(a, a.goal[0]) < 1) {
      a.goal.shift()
      if (!a.goal.length) {
        const p = t ? sites[this.target] : sites[(a.id + Math.floor(this.elapsed / 13)) % 2]
        let destination: Point
        do destination = point(p.x + random() * 4, p.z + random() * 4)
        while (collides(destination.x, 0, destination.z, 0.65))
        a.goal.push(destination)
      }
    }
    a.state = recover ? 'recover' : 'route'
    const goal = a.slot === 2 && enemy?.hp ? enemy : this.planted || recover ? this.drop : a.goal[0],
      order = goal.x + ',' + goal.z
    if (order !== a.order || a.repath <= 0) {
      a.order = order
      a.route = path(a, goal)
      a.repath = 1 + Math.random() * 0.5
    }
    while (a.route.length && dist(a, a.route[0]) < 0.115) a.route.shift()
    const next = a.route[0] || goal,
      angle = aim(a, next),
      speed = Math.min(dist(a, next), dt * (this.planted ? 4.9 : 3.55 + (a.id % 4) * 0.19))
    a.yaw += wrap(angle - a.yaw) * 0.24
    this.move(a, Math.sin(angle) * speed, -Math.cos(angle) * speed, dt)
    if (a.pace < 0.01) {
      a.repath = 0
      if (!a.route.length && !recover && !this.planted) a.goal.shift()
    }
  }
  finish(side: Side, reason: string) {
    if (this.winner) return
    this.score[side]++
    this.winner = side
    this.reason = reason
    this.delay = 4
  }
  tick(dt: number) {
    for (const s of this.shots) s.age += dt
    this.shots = this.shots.filter((s) => s.age < 0.16)
    for (const f of this.feed) f.age += dt
    this.feed = this.feed.filter((f) => f.age < 5)
    this.marked -= dt
    this.hurt -= dt
    this.frag -= dt
    this.explosion -= dt
    if (this.winner) {
      this.delay -= dt
      if (this.delay <= 0) {
        this.round++
        this.settings.pistol = false
        this.reset()
      }
      return
    }
    this.elapsed += dt
    this.time -= dt
    const before = this.progress
    for (const a of this.players)
      if (a.hp) {
        a.cool -= dt
        a.flash -= dt
        a.react -= dt
        a.think -= dt
        a.repath -= dt
        a.recoil *= Math.exp(-dt * 5.2)
        a.bloom *= Math.exp(-dt * 2.2)
        if (a.reload > 0) {
          a.reload = Math.max(0, a.reload - dt)
          if (!a.reload) {
            const n = Math.min(a.gun.reserve, specs[a.gun.id].capacity - a.gun.ammo)
            a.gun.ammo += n
            a.gun.reserve -= n
          }
        }
        if (a.think <= 0) {
          this.scan(a)
          a.think = 0.1 + Math.random() * 0.055
        }
        if (a === this.me) this.human(a, dt)
        else this.bot(a, dt)
        if (this.winner) break
        if (this.carrier < 0 && !this.planted && a.side === 'T' && dist(a, this.drop) < 1.32) {
          this.carrier = a.id
          this.audio('swap', a)
          a.goal = [sites[this.target]]
          a.repath = 0
        }
      }
    if (before === this.progress || !this.players[this.worker]?.hp) {
      this.worker = -1
      this.progress = 0
    }
    if (this.winner) return
    if (this.planted) {
      this.fuse -= dt
      this.beep -= dt
      if (this.beep <= 0) {
        this.audio('beep', this.drop)
        this.beep = 0.13 + (0.85 * this.fuse) / FUSE
      }
      if (this.fuse <= 0) {
        this.explosion = 1
        this.audio('boom')
        this.finish('T', 'C4 已引爆')
      }
    }
    if (!this.players.some((a) => a.hp && a.side === 'CT')) this.finish('T', '防守方已全灭')
    else if (!this.planted) {
      if (!this.players.some((a) => a.hp && a.side === 'T')) this.finish('CT', '进攻方已全灭')
      else if (this.time <= 0) this.finish('CT', '回合时间耗尽')
    }
  }
}

import { Point, sites, dist, ray, barrier, visible, free, steer } from './map'
import { sound } from './audio'
function weapon(
  name: string,
  damage: number,
  mag: number,
  delay: number,
  kick: number,
  tone: number,
) {
  return { name, damage, mag, delay, kick, tone }
}
export const guns = [
  weapon('AK-47', 42, 30, 0.115, 0.034, 110),
  weapon('M4A4', 34, 30, 0.085, 0.014, 169),
  weapon('AWP', 190, 5, 1.55, 0.06, 75),
  weapon('Glock', 21, 20, 0.18, 0.013, 320),
  weapon('USP', 25, 12, 0.21, 0.014, 420),
  weapon('Desert Eagle', 31, 7, 0.32, 0.04, 204),
  weapon('Knife', 70, Infinity, 0.46, 0, 600),
]
export class Unit {
  hp = 100
  armor = 0
  y = 0
  vy = 0
  pitch = 0
  cool = 0
  reload = 0
  heat = 0
  stride = 0
  flash = 0
  use = 0
  think = 0
  target?: Unit
  goal?: Point
  mode = '推进'
  seen = 0
  ammo = guns.map((g) => g.mag)
  slot = 1
  kit: number[]
  yaw: number
  x: number
  z: number
  team: number
  constructor(
    public id: number,
    primary: number,
    side: number,
  ) {
    this.team = +(id >= 5)
    this.x = [0, -2, 2, -4, 4][id % 5]
    this.z = (this.team ? -1 : 1) * (id % 5 ? 32 : 29)
    this.yaw = this.team ? Math.PI : 0
    this.kit = [primary, side, 6]
    if (primary >= 0) {
      this.slot = 0
      this.armor = 100
    }
  }
  get index() {
    return this.kit[this.slot]
  }
  get gun() {
    return guns[this.index]
  }
  get name() {
    return [
      'Rook',
      'Atlas',
      'Kite',
      'Nova',
      'Echo',
      'Frost',
      'Ghost',
      'Lynx',
      'Wolf',
      'Iris',
    ][this.id]
  }
}
export class Game {
  units: Unit[] = []
  me!: Unit
  team = 0
  primary = -1
  side = 3
  round = 0
  score = [0, 0]
  keys = new Set<string>()
  fire = false
  zoom = false
  active = false
  time = 0
  left = 105
  end = ''
  wait = 0
  hit = 0
  hurt = 0
  feed: { msg: string; t: number; team: number }[] = []
  carrier?: Unit
  bomb: Point = { x: 0, z: 0 }
  planted = false
  site = 0
  nextBeep = 0
  constructor() {
    this.reset()
  }
  reset() {
    this.round++
    this.site = Math.random() < 0.5 ? 0 : 1
    this.left = 105
    this.planted = false
    this.end = ''
    this.zoom = this.fire = false
    this.feed = []
    this.hit = this.hurt = 0
    this.units = Array.from(
      { length: 10 },
      (_, i) =>
        new Unit(
          i,
          this.primary < 0
            ? -1
            : i === 5 * this.team
              ? this.primary
              : i % 5 === 4
                ? 2
                : +(i >= 5),
          i === 5 * this.team ? this.side : i >= 5 ? 4 : 3,
        ),
    )
    this.me = this.units[this.team * 5]
    this.carrier = this.units[0]
    this.bomb = this.carrier
  }
  switch(slot: number) {
    const p = this.me
    if (p.kit[slot] >= 0 && p.hp > 0 && p.slot !== slot) {
      p.slot = slot
      p.reload = 0
      this.zoom = false
      sound('reload')
    }
  }
  takeover() {
    if (this.me.hp > 0) return
    const bot = this.units.find((u) => u.team === this.team && u.hp > 0)
    if (bot) {
      this.me = bot
      bot.pitch = 0
      this.zoom = false
      this.fire = false
    }
  }
  move(p: Unit, x: number, z: number, dt: number) {
    const l = Math.hypot(x, z)
    if (!l) return
    const speed =
      (p === this.me ? (this.zoom ? 2.4 : p.index === 6 ? 6.6 : 5.5) : 4.25) *
      dt
    if (free(p.x + (x / l) * speed, p.z)) p.x += (x / l) * speed
    if (free(p.x, p.z + (z / l) * speed)) p.z += (z / l) * speed
    const prev = p.stride
    p.stride += speed
    if (Math.floor(prev / 1.9) !== Math.floor(p.stride / 1.9) && !p.y)
      sound('step', 0.36 / (1 + dist(p, this.me)))
  }
  shoot(p: Unit) {
    if (p.cool > 0 || p.reload > 0) return
    const g = p.gun,
      bot = p !== this.me
    if (!p.ammo[p.index]) {
      this.load(p)
      return
    }
    p.ammo[p.index]--
    p.cool = g.delay * (bot ? 1.65 : 1)
    p.flash = 0.075
    sound(g.tone, 1 / (1 + dist(p, this.me) * 0.17))
    const err = bot
      ? 0.092
      : p.heat + (p.index === 2 && !this.zoom ? 0.085 : 0.002)
    const a = p.yaw + (Math.random() - 0.5) * err,
      b = p.pitch + (Math.random() - 0.5) * err
    const dx = -Math.sin(a) * Math.cos(b),
      dz = -Math.cos(a) * Math.cos(b),
      dy = Math.sin(b),
      y = p.y + 1.62
    if (!bot) {
      p.pitch = Math.min(1.48, p.pitch + g.kick)
      p.heat = Math.min(0.135, p.heat + g.kick * 0.8)
    }
    let best = Math.min(p.index === 6 ? 2 : 100, barrier(p, y, dx, dy, dz)),
      victim: Unit | undefined,
      mult = 1
    for (const u of this.units) {
      if (u.team === p.team || u.hp <= 0) continue
      const s = Math.sin(u.yaw),
        c = Math.cos(u.yaw),
        x = p.x - u.x,
        z = p.z - u.z
      for (const [offset, h, w, height, depth, m] of parts) {
        const t = ray(
          x * c - z * s,
          y - u.y,
          x * s + z * c,
          dx * c - dz * s,
          dy,
          dx * s + dz * c,
          offset,
          h,
          0,
          w,
          height,
          depth,
        )
        if (t < best) {
          best = t
          victim = u
          mult = m
        }
      }
    }
    if (!victim) return
    const v = victim,
      raw = g.damage * mult,
      absorb = Math.min(v.armor, raw * 0.22)
    v.hp = Math.max(0, v.hp - Math.round(raw - absorb))
    v.armor -= absorb
    if (v === this.me) this.hurt = 0.32
    if (!bot) {
      this.hit = 0.16
      sound(v.hp ? 'hit' : 'kill')
    }
    if (!v.hp) {
      if (v === this.carrier) {
        this.bomb = { x: v.x, z: v.z }
        this.carrier = undefined
      }
      if (v === this.me) this.zoom = false
      this.feed.unshift({
        msg: p.name + '   ' + g.name + (mult === 2 ? ' ◎ ' : '  ›  ') + v.name,
        t: this.time + 5,
        team: p.team,
      })
    }
  }
  load(u: Unit) {
    if (!u.reload && u.ammo[u.index] < u.gun.mag) {
      u.reload = 1.65
      if (u === this.me) {
        this.zoom = false
        sound('reload')
      }
    }
  }
  reachable(u: Unit) {
    return barrier(u, 0.25, this.bomb.x - u.x, 0, this.bomb.z - u.z) >= 1
  }
  canUse(u: Unit) {
    return this.planted
      ? u.team === 1 && dist(u, this.bomb) < 2.3 && this.reachable(u)
      : u === this.carrier && sites.some((s) => dist(s, u) < 5)
  }
  ai(u: Unit, dt: number) {
    if ((u.think -= dt) <= 0) {
      u.think = 0.14 + Math.random() * 0.08
      const old = u.target
      u.target = this.units
        .filter((v) => v.hp && v.team !== u.team && visible(u, v))
        .sort((a, b) => dist(a, u) - dist(b, u))[0]
      if (u.target !== old) u.cool = Math.max(0.35, u.cool)
      const recover = !this.planted && !this.carrier && !u.team
      const defuse = this.planted && u.team
      const site = sites[(this.site + (u.id % 5 >= 3 ? 1 : 0)) % 2]
      u.mode = defuse
        ? '拆除'
        : recover
          ? '拾取'
          : this.planted
            ? '守包'
            : u.team
              ? '巡逻'
              : '推进'
      let goal: Point = defuse || recover || this.planted ? this.bomb : site
      if (u.team && !this.planted && this.left < 87) {
        const patrol = [
          site,
          { x: 0, z: -5 },
          sites[1 - sites.indexOf(site)],
          { x: 0, z: 22 },
        ]
        goal =
          patrol[Math.floor((87 - this.left + u.id * 2) / 11) % patrol.length]
      }
      if (u === this.carrier) goal = sites[this.site]
      if (
        !u.team &&
        !this.planted &&
        !recover &&
        u.id % 5 === 2 &&
        this.left > 98
      )
        goal = { x: 0, z: -4 }
      u.goal =
        dist(u, goal) > (u.mode === '守包' ? 5 : 1) ? steer(u, goal) : undefined
    }
    const t = u.target
    if (t?.hp && visible(u, t)) {
      u.mode = '交火'
      u.yaw = Math.atan2(u.x - t.x, u.z - t.z)
      u.pitch = Math.atan2(t.y - u.y - 0.105, dist(u, t))
      if (u.index === 6 && dist(u, t) > 1.7) {
        u.slot = 1
        return
      }
      this.shoot(u)
      return
    }
    if (u.goal && dist(u, u.goal) > 0.12) {
      u.yaw = Math.atan2(u.x - u.goal.x, u.z - u.goal.z)
      u.pitch = 0
      this.move(u, u.goal.x - u.x, u.goal.z - u.z, dt)
    }
  }
  win(team: number, why: string) {
    this.end = (team ? 'CT' : 'T') + ' 胜利 · ' + why
    this.score[team]++
    this.wait = 3
    this.zoom = false
  }
  tick(dt: number) {
    if (this.end) {
      if ((this.wait -= dt) <= 0) {
        if (this.primary < 0) {
          this.primary = this.team
          this.side = 3 + this.team
        }
        this.reset()
      }
      return
    }
    this.time += dt
    this.left -= dt
    this.hit -= dt
    this.hurt -= dt
    this.feed = this.feed.filter((f) => f.t > this.time)
    const k = (code: string) => +this.keys.has(code)
    for (const u of this.units) {
      if (!u.hp) continue
      u.flash -= dt
      u.cool -= dt
      u.heat = Math.max(0, u.heat - dt * 0.15)
      if (u.reload > 0 && (u.reload -= dt) <= 0) u.ammo[u.index] = u.gun.mag
      u.vy -= 22 * dt
      u.y = Math.max(0, u.y + u.vy * dt)
      if (
        !this.planted &&
        !this.carrier &&
        !u.team &&
        dist(u, this.bomb) < 1.45 &&
        this.reachable(u)
      ) {
        this.carrier = u
        this.bomb = u
      }
      if (u === this.me) {
        const a = k('KeyD') - k('KeyA'),
          b = k('KeyW') - k('KeyS'),
          s = Math.sin(u.yaw),
          c = Math.cos(u.yaw)
        this.move(u, a * c - b * s, -a * s - b * c, dt)
        if (k('Space') && !u.y) u.vy = 6
      }
      if (this.canUse(u) && (u !== this.me || k('KeyE')) && !u.y) {
        if ((u.use += dt) >= (this.planted ? 5 : 3)) {
          if (this.planted) {
            sound('disarm')
            this.win(1, '拆除成功')
            return
          }
          this.planted = true
          this.carrier = undefined
          this.bomb = { x: u.x, z: u.z }
          this.left = 35
          u.use = 0
          sound('plant')
        }
        continue
      }
      u.use = 0
      if (u === this.me) {
        if (k('KeyR')) this.load(u)
        if (this.fire) this.shoot(u)
      } else this.ai(u, dt)
      for (const v of this.units) {
        if (v === u || !v.hp || u === this.me) continue
        const d = dist(v, u)
        if (d < 0.7) {
          const push = (0.7 - d) * dt * 6
          const x = u.x + (d ? (u.x - v.x) / d : 1) * push,
            z = u.z + (d ? (u.z - v.z) / d : 0) * push
          if (free(x, z)) {
            u.x = x
            u.z = z
          }
        }
      }
      if (
        this.team !== u.team &&
        this.units.some((v) => v.team === this.team && v.hp && visible(v, u))
      )
        u.seen = this.time + 0.55
    }
    if (this.planted && this.time > this.nextBeep) {
      sound('beep', 0.35)
      this.nextBeep = this.time + Math.max(0.15, this.left / 30)
    }
    if (!this.units.some((u) => u.team && u.hp)) this.win(0, '全歼')
    else if (!this.planted && !this.units.some((u) => !u.team && u.hp))
      this.win(1, '全歼')
    else if (this.left <= 0) {
      if (this.planted) sound('boom')
      this.win(this.planted ? 0 : 1, this.planted ? '引爆' : '时间耗尽')
    }
  }
}
const parts = [
  [0, 1.67, 0.36, 0.38, 0.36, 2],
  [0, 1.31, 0.5, 0.36, 0.35, 1],
  [0, 0.98, 0.46, 0.3, 0.34, 1.16],
  ...[-1, 1].flatMap((s) => [
    [s * 0.33, 1.24, 0.16, 0.52, 0.45, 0.78],
    [s * 0.14, 0.42, 0.23, 0.84, 0.29, 0.7],
  ]),
]

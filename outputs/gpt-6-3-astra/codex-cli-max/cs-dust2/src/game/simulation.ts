import { Actor, angle, face, heading, hitBody } from './actors.ts'
import {
  clear,
  clamp,
  dist,
  floorAt,
  move,
  rayWorld,
  siteAt,
  sites,
  visible,
  type Vec,
  type Point,
  type Site
} from './arena.ts'
import { damageFor, type Settings, type Team, type Weapon, type Zone } from './gear.ts'
import { path } from './path.ts'

export const STEP = 1 / 60,
  ROUND = 115,
  FUSE = 35,
  PLANT = 3,
  DEFUSE = 5
export type Cue =
  | 'step'
  | 'reload'
  | 'zoom'
  | 'hit'
  | 'kill'
  | 'plant'
  | 'defuse'
  | 'beep'
  | 'blast'
  | 'pickup'
  | 'swap'
  | 'win'
  | 'loss'
  | 'jump'
  | 'start'
export type Effect =
  | { kind: 'sound'; cue: Cue | Weapon; pos: Vec; local: boolean }
  | { kind: 'shot'; a: Vec; b: Vec; id: number; hit: boolean }
  | { kind: 'boom'; pos: Vec }
export type Feed = {
  who: string
  victim: string
  weapon: Weapon
  head: boolean
  team: Team
  mine: boolean
  time: number
}
export type Controls = { keys: Set<string>; firing: boolean; click: boolean; jump: boolean; action: boolean }
export function controls(): Controls {
  return { keys: new Set(), firing: false, click: false, jump: false, action: false }
}
type Bomb = {
  state: 'held' | 'loose' | 'planted' | 'safe' | 'exploded'
  owner: number
  pos: Vec
  site: Site | null
  timer: number
  by: number
  progress: number
  nextBeep: number
  lock: number
}
function bomb(owner: number): Bomb {
  return {
    state: 'held',
    owner,
    pos: { x: 0, y: 0, z: 0 },
    timer: FUSE,
    by: -1,
    progress: 0,
    nextBeep: 0,
    site: null,
    lock: 0
  }
}
const west = [
  { x: -15, z: 18 },
  { x: -23.4, z: 9 },
  { x: -23.4, z: -6 }
]
const east = [
  { x: 14, z: 18.8 },
  { x: 27.14, z: 10.1 },
  { x: 28, z: -6.1 }
]
const cat = [
  { x: 1, z: 5.5 },
  { x: 10, z: 4.6 },
  { x: 10, z: -11 }
]
const mid = [
  { x: 0, z: 6 },
  { x: 1.47, z: -2.5 },
  { x: 0, z: -10.8 }
]
const p = (a: Point) => ({ x: a.x, z: a.z })
const sub = (n: number, dt: number) => Math.max(0, n - dt)

export class Simulation {
  settings: Settings
  actors: Actor[] = []
  playerId = 0
  original = 0
  round = 1
  score = { T: 0, CT: 0 }
  time = ROUND
  clock = 0
  winner: Team | null = null
  reason = ''
  endIn = 0
  targetSite: Site = 'A'
  bomb = bomb(0)
  feed: Feed[] = []
  input = controls()
  deathTime = 0
  killMark = 0
  hitMark = 0
  hitAngle = 0
  blast = 0
  tip = ''
  tipTime = 0
  effect: (e: Effect) => void = () => {}
  private scan = 0
  private checkStall = 0
  private interaction = -1
  constructor(settings: Settings) {
    this.settings = { ...settings }
    this.resetRound()
  }
  get player() {
    return this.actors[this.playerId]
  }
  get pistol() {
    return this.round === 1 && this.settings.pistolRound
  }
  get pos() {
    return this.bomb.state === 'held' ? this.actors[this.bomb.owner] : this.bomb.pos
  }
  get actionLength() {
    return this.bomb.state === 'planted' ? DEFUSE : PLANT
  }
  get canInteract() {
    const a = this.player,
      b = this.bomb
    if (!a.alive || !a.grounded || this.winner) return false
    if (a.team === 'T') return b.owner === a.id && !!siteAt(a)
    return b.state === 'planted' && dist(a, b.pos) < 2 && visible(a.eyes, { ...b.pos, y: b.pos.y + 0.18 })
  }
  resetRound(next = false) {
    if (next) this.round++
    this.winner = null
    this.reason = ''
    this.time = ROUND
    this.endIn = 0
    this.deathTime = 0
    this.tipTime = this.hitMark = this.killMark = this.blast = this.clock = this.scan = this.checkStall = 0
    this.original = this.playerId = this.settings.team === 'T' ? 0 : 5
    this.input = controls()
    this.actors = Array.from({ length: 10 }, (_, i) => {
      const a = new Actor(i, this.settings, this.pistol, i === this.playerId)
      if (next) {
        a.kills = this.actors[i].kills
        a.deaths = this.actors[i].deaths
      }
      return a
    })
    this.targetSite = this.round % 2 ? 'A' : 'B'
    this.bomb = bomb(this.settings.team === 'T' && this.settings.carry ? 0 : this.round % 2 ? 2 : 1)
    this.feed = []
    const A = this.targetSite === 'A'
    for (const a of this.actors) {
      const i = a.id % 5
      if (a.team === 'T') {
        const route = [A ? cat : west, west, east, A ? east : west, mid][i]
        a.plan = [...route, sites[i === 1 ? 'B' : i === 2 ? 'A' : this.targetSite]]
      } else {
        a.plan = [
          [{ x: 1, z: -14 }],
          [
            { x: -19, z: -18 },
            { x: -24, z: -15.3 }
          ],
          [
            { x: 16, z: -18 },
            { x: 24, z: -16 }
          ],
          [
            { x: -20, z: -24 },
            { x: -22, z: -17 }
          ],
          [
            { x: 11, z: -17 },
            { x: 10, z: -7 }
          ]
        ][i]
      }
    }
  }
  live(team: Team) {
    return this.actors.filter((a) => a.team === team && a.alive)
  }
  message(t: string) {
    this.tip = t
    this.tipTime = 2.25
  }
  sound(cue: Cue | Weapon, a: Vec = this.player) {
    this.effect({ kind: 'sound', cue, pos: { ...p(a), y: a.y }, local: a === this.player })
  }
  look(dx: number, dy: number) {
    const a = this.player
    if (!a.alive || this.winner) return
    const m = this.settings.sensitivity * (a.scoped ? 0.00066 : 0.0022)
    a.yaw = angle(a.yaw - dx * m)
    a.pitch = clamp(a.pitch - dy * m, -1.51, 1.5)
  }
  scope() {
    const a = this.player
    if (!this.winner && a.alive && a.key === 'awp' && a.reload <= 0 && a.swap <= 0) {
      a.scoped = !a.scoped
      this.sound('zoom')
    }
  }
  cycle(direction: number) {
    const a = this.player
    for (let i = 1; i <= 3; i++) {
      const n = ((a.slot + i * direction + 6) % 3) as 0 | 1 | 2
      if (a.bag[n]) {
        a.select(n)
        this.sound('swap')
        break
      }
    }
  }
  reload(a = this.player) {
    if (
      this.winner ||
      !a.alive ||
      a.reload ||
      a.swap ||
      !a.current.stock ||
      a.current.rounds >= a.spec.capacity
    )
      return
    a.scoped = false
    a.reload = a.spec.reload
    this.sound('reload', a)
  }
  drop(a = this.player) {
    const b = this.bomb
    if (b.owner !== a.id || this.winner) return
    b.state = 'loose'
    b.owner = -1
    b.pos = { x: a.x, y: floorAt(a.x, a.z), z: a.z }
    b.by = -1
    b.progress = 0
    b.lock = a.alive ? 1.6 : 0
    if (a === this.player && a.alive) this.message('已放下 C4')
  }
  takeOver() {
    if (this.player.alive || this.winner) return
    const team = this.live(this.settings.team)
    const a = team.sort((x, y) => dist(x, this.player) - dist(y, this.player))[0]
    if (!a) return
    this.playerId = a.id
    this.deathTime = 0
    this.hitMark = 0
    this.input = controls()
    this.message('已接管  ' + a.name)
  }
  private finish(win: Team, reason: string) {
    if (this.winner) return
    this.score[win]++
    this.winner = win
    this.reason = reason
    this.endIn = 4.4
    this.sound(this.settings.team === win ? 'win' : 'loss')
    this.player.scoped = false
    this.input = controls()
  }
  private wound(a: Actor, t: Actor, zone: Zone) {
    const damage = damageFor(a.key, zone, t.armor)
    t.hp = sub(t.hp, damage.hp)
    t.armor = sub(t.armor, damage.armor)
    t.hurt = 0.38
    if (a === this.player) {
      this.hitMark = 0.16
      this.sound(t.alive ? 'hit' : 'kill')
    }
    if (t === this.player) this.hitAngle = angle(t.yaw - face(t, a))
    if (t.alive) {
      if (t.id !== this.playerId && t.target === -1) {
        t.lastSeen = p(a)
        t.memory = 2
      }
      return
    }
    if (this.bomb.owner === t.id) this.drop(t)
    t.scoped = false
    t.deaths++
    a.kills++
    if (a === this.player) this.killMark = 0.86
    this.feed = [
      ...this.feed.slice(-4),
      {
        who: a.name,
        victim: t.name,
        weapon: a.key,
        head: zone === 'head',
        team: a.team,
        mine: a === this.player,
        time: this.clock
      }
    ]
  }
  shoot(a: Actor) {
    if (!a.alive || a.cooldown > 0 || a.swap > 0 || a.reload > 0 || this.winner || this.bomb.by === a.id)
      return
    const spec = a.spec,
      knife = a.slot === 2,
      bot = a !== this.player
    if (!knife && !a.current.rounds) {
      this.reload(a)
      return
    }
    if (!knife) a.current.rounds--
    a.cooldown = spec.rate
    a.flash = knife ? 0.24 : 0.076
    a.recoil = 1
    const o = a.eyes,
      aim = a.scoped ? 0.00042 : spec.dispersion
    const cone = bot ? 0 : aim + a.spread + (a.grounded ? Math.min(1, a.speed / 5) * 0.014 : 0.046)
    const r = Math.sqrt(Math.random()) * cone,
      k = Math.random() * 6.283
    const d = heading(a.yaw + Math.cos(k) * r, a.pitch + a.punch + Math.sin(k) * r)
    if (!bot) {
      a.punch = Math.min(0.167, a.punch + spec.kick)
      a.spread = Math.min(0.069, a.spread + spec.bloom)
      a.yaw += spec.kick * (Math.random() - 0.5) * 0.44
    }
    let len = rayWorld(o, d, knife ? 2.24 : 108),
      target: Actor | null = null,
      zone: Zone = 'chest'
    for (const t of this.actors) {
      if (t.team === a.team || !t.alive) continue
      const h = hitBody(t, o, d, len)
      if (h) {
        len = h.t
        target = t
        zone = h.zone
      }
    }
    this.sound(a.key, a)
    if (!knife)
      this.effect({
        kind: 'shot',
        id: a.id,
        a: o,
        b: { x: o.x + d.x * len, y: o.y + d.y * len, z: o.z + d.z * len },
        hit: !!target
      })
    if (target) this.wound(a, target, zone)
  }
  private timers(a: Actor, dt: number) {
    a.hurt = sub(a.hurt, dt)
    a.cooldown = sub(a.cooldown, dt)
    a.swap = sub(a.swap, dt)
    a.flash = sub(a.flash, dt)
    a.recoil = sub(a.recoil, dt * 6)
    a.spread = sub(a.spread, dt * 0.041)
    a.punch *= Math.exp(-dt * (a.cooldown ? 0.95 : 6.4))
    a.stepIn = sub(a.stepIn, dt)
    a.wait = sub(a.wait, dt)
    if (a.reload > 0) {
      a.reload = sub(a.reload, dt)
      if (!a.reload) {
        const n = Math.min(a.current.stock, a.spec.capacity - a.current.rounds)
        a.current.rounds += n
        a.current.stock -= n
      }
    }
  }
  private walk(a: Actor, dx: number, dz: number, dt: number) {
    const x = a.x,
      z = a.z
    // Local separation while following routes. Never push the player or a stationary interactor.
    if (a !== this.player && (dx || dz)) {
      for (const other of this.actors) {
        if (other === a || !other.alive || Math.abs(a.y - other.y) > 1) continue
        const d = dist(a, other)
        if (d >= 0.81) continue
        const force = Math.min(1.64, (0.81 - d) * 3.7) / Math.max(d, 0.04)
        dx += (a.x - other.x) * force
        dz += (a.z - other.z) * force
      }
    }
    move(a, dx * dt, dz * dt, dt)
    a.speed = Math.hypot(a.x - x, a.z - z) / dt
    a.stride += a.speed * dt * 2.23
    if (a.speed > 0.75 && a.grounded && a.stepIn <= 0) {
      if (a.speed > 2.41) this.sound('step', a)
      a.stepIn = 1.88 / a.speed
    }
  }
  private human(a: Actor, dt: number) {
    const input = this.input,
      k = input.keys
    let f = +k.has('KeyW') - +k.has('KeyS'),
      s = +k.has('KeyD') - +k.has('KeyA')
    const speed = (a.spec.stride / (Math.hypot(f, s) || 1)) * (a.scoped || k.has('ShiftLeft') ? 0.42 : 1)
    if (input.jump && a.grounded) {
      a.vy = 6.63
      a.grounded = false
      this.sound('jump')
    }
    input.jump = false
    const c = Math.cos(a.yaw),
      sn = Math.sin(a.yaw)
    this.walk(a, (s * c - f * sn) * speed, (-f * c - s * sn) * speed, dt)
    if (input.action && this.canInteract && a.speed < 0.1) this.interaction = a.id
    else if (input.click || (input.firing && (a.spec.automatic || a.slot === 2))) this.shoot(a)
    input.click = false
  }
  private perceive(a: Actor) {
    let seen: Actor | undefined,
      best = 55
    for (const t of this.actors) {
      if (!t.alive || a.team === t.team) continue
      const d = dist(a, t),
        within =
          d < 4 || Math.abs(angle(face(a, t) - a.yaw)) < (a === this.player ? (a.scoped ? 0.43 : 1.06) : 1.32)
      if (!within || d > 54) continue
      if (!visible(a.eyes, t.eyes) && !visible(a.eyes, { ...p(t), y: t.y + 1.15 })) continue
      if (a.team === this.settings.team) t.seen = true
      const cost = d * (a.target === t.id ? 0.69 : 1)
      if (cost < best) {
        seen = t
        best = cost
      }
    }
    if (a === this.player) return
    if (seen) {
      if (a.target !== seen.id) {
        a.reaction = 0.27 + Math.random() * 0.32
        a.burst = 0
      }
      a.target = seen.id
      a.lastSeen = p(seen)
      a.memory = 2.1
    } else a.target = -1
  }
  private steer(a: Actor, to: Point, dt: number, speed: number, look = true) {
    if (!a.goal || dist(a.goal, to) > 0.28 || !a.route.length || a.stall > 0.39) {
      a.route = path(a, to)
      a.goal = p(to)
      a.stall = 0
    }
    while (a.route.length > 1 && (dist(a, a.route[0]) < 0.12 || clear(a, a.route[1]))) a.route.shift()
    const v = a.route[0] || to,
      d = dist(a, v)
    const k = Math.min(speed, d / dt) / Math.max(0.001, d)
    if (look) {
      a.yaw += clamp(angle(face(a, v) - a.yaw), -dt * 5.6, dt * 5.6)
      a.pitch *= 0.84
    }
    this.walk(a, (v.x - a.x) * k, (v.z - a.z) * k, dt)
  }
  private engage(a: Actor, t: Actor, dt: number) {
    a.task = 'engage'
    const d = Math.max(0.1, dist(a, t))
    const aim = face(a, t)
    a.yaw += clamp(angle(aim - a.yaw), -dt * 7, dt * 7)
    const y = t.y - a.y - 0.35
    a.pitch += clamp(Math.atan2(y, d) - a.pitch, -dt * 4, dt * 4)
    a.reaction = sub(a.reaction, dt)
    const rifle = a.slot === 0 && a.key !== 'awp'
    if (
      a.reaction <= 0 &&
      a.cooldown <= 0 &&
      !a.reload &&
      this.clock >= a.nextBurst &&
      Math.abs(angle(aim - a.yaw)) < 0.07
    ) {
      // Sample a point in the target plane. Unobstructed rays still have to hit a body part.
      const err = (0.243 + 0.027 * d) * (a.key === 'awp' ? 0.88 : 1)
      const h = Math.random() < 0.095 ? t.y - a.y : y
      a.yaw = aim + ((Math.random() - 0.5) * 2 * err) / d
      a.pitch = Math.atan2(h + (Math.random() - 0.5) * err * 1.62, d)
      this.shoot(a)
      if (++a.burst >= (rifle ? 4 : 1)) {
        a.nextBurst = this.clock + (rifle ? 0.51 : 0.33) + Math.random() * 0.34
        a.burst = 0
      }
    }
    const strafe = Math.sin(this.clock * 2.4 + a.id * 2.1) * 1.45
    const advance = d > 19 || a.slot === 2 ? 2.6 : 0
    this.walk(
      a,
      Math.cos(aim) * strafe - Math.sin(aim) * advance,
      -Math.cos(aim) * advance - Math.sin(aim) * strafe,
      dt
    )
  }
  private bot(a: Actor, dt: number, retriever: number, defuser: number) {
    const b = this.bomb,
      isT = a.team === 'T',
      carrier = b.owner === a.id
    const t = this.actors[a.target]
    if (!a.current.rounds && a.slot !== 2 && !a.reload) {
      if (a.current.stock) this.reload(a)
      else a.select(a.slot === 0 ? 1 : 2)
    }
    a.memory = sub(a.memory, dt)
    const near = defuser === a.id && dist(a, b.pos) < 1.6 && visible(a.eyes, { ...b.pos, y: b.pos.y + 0.16 })
    const planting = carrier && siteAt(a) && a.grounded
    if (
      (near || planting) &&
      this.interaction !== this.playerId &&
      (!t?.alive || b.by === a.id || b.timer < 7)
    ) {
      a.task = near ? 'defuse' : 'plant'
      a.pitch = -0.67
      this.walk(a, 0, 0, dt)
      this.interaction = a.id
      return
    }
    if (t?.alive) {
      this.engage(a, t, dt)
      return
    }
    if (a.id === retriever) {
      a.task = 'recover'
      this.steer(a, b.pos, dt, 4.54)
      return
    }
    if (!isT && b.state === 'planted') {
      a.task = 'retake'
      const dest = a.id === defuser ? b.pos : sites[b.site!]
      if (dist(a, dest) > 1.12 || a.id === defuser) {
        this.steer(a, dest, dt, 4.88)
        return
      }
    }
    if (a.memory > 0 && a.lastSeen && !carrier && dist(a, a.lastSeen) > 1.42) {
      a.task = 'pursue'
      this.steer(a, a.lastSeen, dt, 3.91)
      return
    }
    if (carrier && a.plan.length === 0) a.plan = [sites[this.targetSite]]
    if (b.state !== 'planted' && a.plan.length) {
      a.task = 'advance'
      if (dist(a, a.plan[0]) < 0.61) {
        a.plan.shift()
        a.goal = null
      }
      if (a.plan.length) {
        this.steer(a, a.plan[0], dt, 3.88 + (a.id % 4) * 0.22)
        return
      }
    }
    a.task = 'guard'
    const anchor = b.state === 'planted' ? b.pos : sites[isT ? this.targetSite : a.id % 2 ? 'B' : 'A']
    if (!a.goal || dist(a, a.goal) < 0.52 || dist(a.goal, anchor) > 9) {
      if (!a.wait) {
        const arc = a.id * 2.23 + a.patrolIndex++ * 2.04
        const goal = { x: anchor.x + Math.cos(arc) * 4.88, z: anchor.z + Math.sin(arc) * 4.92 }
        a.goal = clear(goal, goal) ? goal : p(anchor)
        a.route = []
        a.wait = 1 + Math.random() * 1.5
      }
    }
    if (a.wait || !a.goal) {
      a.yaw += dt * 1.65
      a.pitch *= 0.83
      this.walk(a, 0, 0, dt)
    } else this.steer(a, a.goal, dt, 2.87)
  }
  private objective(dt: number) {
    const b = this.bomb,
      id = this.interaction,
      a = this.actors[id]
    if (b.state === 'loose') {
      b.lock = sub(b.lock, dt)
      for (const t of this.actors)
        if (
          t.alive &&
          t.team === 'T' &&
          !(t === this.player && b.lock > 0) &&
          dist(t, b.pos) < 1.32 &&
          visible(t.eyes, { ...b.pos, y: b.pos.y + 0.22 })
        ) {
          b.state = 'held'
          b.owner = t.id
          t.plan = [sites[this.targetSite]]
          this.sound('pickup', t)
          if (t === this.player) this.message('已拾取 C4')
          break
        }
    }
    if (b.state === 'planted') {
      b.timer = sub(b.timer, dt)
      b.nextBeep -= dt
      if (b.nextBeep <= 0) {
        this.sound('beep', b.pos)
        b.nextBeep = clamp(b.timer / 24, 0.16, 1.1)
      }
      if (b.timer <= 0) {
        this.blast = 1
        b.state = 'exploded'
        this.sound('blast', b.pos)
        this.effect({ kind: 'boom', pos: b.pos })
        this.finish('T', 'C4 已引爆')
        return
      }
    } else this.time = sub(this.time, dt)
    if (b.by !== id || !a?.alive) {
      b.progress = 0
      b.by = -1
    }
    if (a?.alive && a.grounded && a.speed < 0.2) {
      b.by = id
      b.progress += dt
      a.scoped = false
      a.reload = 0
      if (b.progress >= this.actionLength) {
        b.by = -1
        b.progress = 0
        if (b.state === 'planted') {
          this.sound('defuse', b.pos)
          b.state = 'safe'
          this.finish('CT', 'C4 已拆除')
        } else if (a.id === b.owner && siteAt(a)) {
          b.state = 'planted'
          b.owner = -1
          b.site = siteAt(a)
          b.pos = { x: a.x, y: a.y, z: a.z }
          this.sound('plant', a)
          this.message('C4 已安放在 ' + b.site + ' 点')
          for (const agent of this.actors) {
            agent.plan = []
            agent.goal = null
            agent.wait = 0
          }
        }
      }
    }
    if (!this.live('CT').length) this.finish('T', '防守方已全灭')
    else if (b.state !== 'planted') {
      if (!this.live('T').length) this.finish('CT', '进攻方已全灭')
      else if (this.time <= 0) this.finish('CT', '回合时间耗尽')
    }
  }
  update(dt = STEP) {
    this.clock += dt
    this.tipTime = sub(this.tipTime, dt)
    this.hitMark = sub(this.hitMark, dt)
    this.killMark = sub(this.killMark, dt)
    this.blast = sub(this.blast, dt)
    this.feed = this.feed.filter((k) => this.clock - k.time < 6)
    if (this.winner) {
      this.endIn -= dt
      if (this.endIn <= 0) {
        this.resetRound(true)
        this.sound('start')
      }
      return
    }
    this.interaction = -1
    if (!this.player.alive) {
      this.deathTime += dt
      if (this.deathTime > 2.8) this.takeOver()
    }
    this.scan -= dt
    this.checkStall -= dt
    if (this.scan <= 0) {
      this.scan = 0.115
      for (const a of this.actors) a.seen = false
      for (const a of this.actors) if (a.alive) this.perceive(a)
    }
    const b = this.bomb
    const nearest = (team: Team) =>
      this.live(team)
        .filter((a) => a !== this.player)
        .sort((a, c) => dist(a, b.pos) - dist(c, b.pos))[0]?.id ?? -1
    const retriever = b.state === 'loose' ? nearest('T') : -1
    const defuser = b.state === 'planted' ? (b.by >= 0 && this.actors[b.by].alive ? b.by : nearest('CT')) : -1
    for (const a of this.actors) {
      if (!a.alive) {
        a.deadFor += dt
        continue
      }
      this.timers(a, dt)
      if (this.checkStall <= 0) {
        a.stall = Math.hypot(a.x - a.lastX, a.z - a.lastZ) < 0.1 ? a.stall + 0.21 : 0
        a.lastX = a.x
        a.lastZ = a.z
      }
      if (a === this.player) this.human(a, dt)
      else this.bot(a, dt, retriever, defuser)
    }
    if (this.checkStall <= 0) this.checkStall = 0.2
    this.objective(dt)
  }
}

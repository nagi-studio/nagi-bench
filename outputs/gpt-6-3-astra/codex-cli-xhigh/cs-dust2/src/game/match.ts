import {
  angleDiff,
  clamp,
  dist,
  floorAt,
  ground,
  inverse,
  lineClear,
  move,
  obstacle,
  opposite,
  point,
  rayBox,
  siteAt,
  sites,
  type Point,
  type Vec,
  type Site,
  type Team,
} from './world.ts'
import { arsenal, equip, zones, type Equipment, type Primary, type Secondary, type Weapon } from './gear.ts'
import { pathTo, randomNear } from './nav.ts'

export type Config = { side: Team; pistol: boolean; primary: Primary; secondary: Secondary }
export const defaults: Config = { side: 'CT', pistol: false, primary: 'vector', secondary: 'ice' }
export type Action = 'plant' | 'defuse'
export type Noise =
  | Weapon
  | 'reload'
  | 'scope'
  | 'hit'
  | 'step'
  | 'kill'
  | 'beep'
  | 'plant'
  | 'defuse'
  | 'explode'
  | 'swap'
  | 'pickup'
  | 'damage'
  | 'start'
export type Feed = { name: string; other: string; side: Team; id: Weapon; head: boolean; until: number }
export type Trace = { from: Vec; to: Vec; time: number; impact: boolean }
export const duration = 115,
  fuse = 35,
  hold = { plant: 3, defuse: 5 }
const starts = {
  CT: [
    [0, 26.95],
    [-2.77, 21.57],
    [1.41, 18.24],
    [-6.2, 24.5],
    [5.7, 24.7],
  ],
  T: [
    [0, -28.9],
    [-2.4, -23.8],
    [2.65, -23.56],
    [-7, -26.5],
    [6.6, -27],
  ],
}
const callsigns = ['NOVA', 'ECHO', 'VIPER', 'GHOST', 'ATLAS', 'KITE', 'ONYX', 'ROOK', 'FLINT', 'LYNX']
const patrol = {
  A: [point(18, 6), point(27, 4), point(28, -4), point(21, 9), point(12, 5)],
  B: [point(-24, 8), point(-27, 6), point(-24, -2), point(-20, 2), point(-21, 8)],
  mid: [point(0, 7), point(-2, 1), point(1, -6), point(0, 1), point(0, 5)],
}
export class Actor {
  id: number
  team: Team
  name: string
  x = 0
  y = 0
  z = 0
  vy = 0
  yaw = 0
  pitch = 0
  recoil = 0
  spread = 0
  hp = 100
  armor = 100
  alive = true
  deadAt = 0
  speed = 0
  stride = 0
  items: (Equipment | null)[] = []
  slot = 0
  reload = 0
  cooldown = 0
  flash = 0
  switchTime = 0
  nextStep = 0
  seen = 0
  lastSeen = point(0, 0)
  action: Action | null = null
  progress = 0
  target: Actor | null = null
  nextScan = 0
  fireAt = 0
  lastEnemy: Point | null = null
  memory = 0
  route: Point[] = []
  goal: Point | null = null
  path: Point[] = []
  repath = 0
  patrol = 0
  bound: Site | 'mid' = 'mid'
  state: 'advance' | 'engage' | 'patrol' | 'recover' | 'protect' | 'disarm' | 'plant' = 'advance'
  kills = 0
  deaths = 0
  constructor(id: number, team: Team, config: Config, first: boolean) {
    this.id = id
    this.team = team
    this.name = callsigns[id]
    const k = id % 5
    ;[this.x, this.z] = starts[team][k]
    this.yaw = (team === 'CT' ? 0 : Math.PI) + [0, -1.4, 0.96, -1.15, 1.13][k]
    const handgun = team === 'CT' ? 'ice' : 'spark'
    const primary = team === 'CT' ? 'vector' : 'surge'
    this.items = [
      first ? null : equip(id === 0 ? config.primary : k === 4 ? 'prism' : primary),
      equip(id === 0 && !first ? config.secondary : handgun),
      equip('edge'),
    ]
    this.armor = first ? 0 : 100
    this.slot = first ? 1 : 0
    this.nextScan = Math.random() * 0.1
    this.stride = [0, 0.94, 4.85, 0, 0][k]
  }
  get item() {
    return this.items[this.slot]!
  }
  get gun() {
    return arsenal[this.item.id]
  }
  get eye() {
    return { x: this.x, z: this.z, y: this.y + 1.62 }
  }
  get view() {
    return this.pitch + this.recoil
  }
  change(slot: number) {
    if (slot === this.slot || !this.items[slot] || !this.alive) return false
    this.reload = 0
    this.slot = slot
    this.switchTime = 0.25
    this.cooldown = 0.25
    this.flash = 0
    this.spread = 0
    return true
  }
}
export class Match {
  config: Config = { ...defaults }
  actors: Actor[] = []
  control = 0
  camera = 0
  time = 0
  remaining = duration
  round = 1
  score = { CT: 0, T: 0 }
  feed: Feed[] = []
  traces: Trace[] = []
  result: { winner: Team; reason: string; end: number } | null = null
  objective: { carrier: number; pos: Vec; site: Site | null; timer: number; beep: number; defuser: number } =
    { carrier: -1, pos: { x: 0, y: 0, z: 0 }, site: null, timer: fuse, beep: 0, defuser: -1 }
  keys = new Set<string>()
  shoot = false
  zoom = false
  jump = false
  hit = 0
  critical = false
  hurt = 0
  hurtAngle = 0
  sound: (name: Noise, source?: Point) => void = () => {}
  constructor() {
    this.reset(defaults)
  }
  get me() {
    return this.actors[this.camera]
  }
  get player() {
    return this.actors[this.control]
  }
  get pistol() {
    return this.round === 1 && this.config.pistol
  }
  get bomb() {
    return this.objective
  }
  get bombPos(): Vec {
    return this.bomb.carrier >= 0 ? this.actors[this.bomb.carrier] : this.bomb.pos
  }
  reset(config: Config) {
    this.config = { ...config }
    this.round = 1
    this.score = { CT: 0, T: 0 }
    this.actors = []
    this.time = 0
    this.newRound()
  }
  newRound() {
    const previous = this.actors
    this.actors = Array.from({ length: 10 }, (_, i) => {
      const team = i < 5 ? this.config.side : opposite(this.config.side)
      const a = new Actor(i, team, this.config, this.pistol)
      a.kills = previous[i]?.kills || 0
      a.deaths = previous[i]?.deaths || 0
      return a
    })
    const choice: Site = Math.random() > 0.5 ? 'A' : 'B'
    const ts = this.actors.filter((a) => a.team === 'T')
    const carrier = ts[0]
    this.objective = {
      carrier: carrier.id,
      pos: { x: carrier.x, y: 0, z: carrier.z },
      site: null,
      timer: fuse,
      beep: 0,
      defuser: -1,
    }
    for (const a of this.actors) {
      const i = a.id % 5
      if (a.team === 'CT') {
        a.bound = (['mid', 'B', 'A', 'B', 'A'] as const)[i]
        a.patrol = i >= 3 ? 1 : 0
        continue
      }
      a.bound = i === 3 ? (choice === 'A' ? 'B' : 'A') : choice
      if (i === 4) a.route = [point(3, -12), point(0, 6)]
      else if (a.bound === 'B') a.route = [point(-24.5, -21 + i * 0.28), point(-24.6, -8), point(-24.5, 0)]
      else if (i === 1) a.route = [point(8, -12), point(9, -2), point(10, 5)]
      else a.route = [point(26, -22), point(27.5, -11), point(27.5, -2)]
      a.route.push(randomNear(sites[a.bound], 3.2))
    }
    this.control = this.camera = 0
    this.remaining = duration
    this.feed = []
    this.traces = []
    this.result = null
    this.hit = this.hurt = 0
    this.clearInput()
  }
  clearInput() {
    this.keys.clear()
    this.shoot = this.zoom = this.jump = false
  }
  observe() {
    if (this.player.alive) return
    const alive = this.actors.filter((a) => a.team === this.config.side && a.alive)
    const index = alive.findIndex((a) => a.id === this.camera)
    if (alive.length) this.camera = alive[(index + 1) % alive.length].id
  }
  possess() {
    if (this.player.alive || !this.me.alive || this.result) return
    this.control = this.camera
    this.clearInput()
    this.me.action = null
    this.me.progress = 0
    this.me.target = null
  }
  look(dx: number, dy: number) {
    if (!this.player.alive || this.result) return
    const a = this.player
    a.yaw += dx
    a.pitch = clamp(a.pitch - dy, -1.45, 1.42)
  }
  select(slot: number) {
    if (!this.result && this.player.change(slot)) {
      this.zoom = false
      this.sound('swap')
    }
  }
  toggleScope() {
    const a = this.player
    if (a.alive && !a.reload && !this.result && a.item.id === 'prism') {
      this.zoom = !this.zoom
      this.sound('scope')
    }
  }
  reload(a: Actor) {
    if (!a.alive || a.reload > 0 || a.item.ammo === a.gun.mag || a.item.reserve <= 0 || a.switchTime > 0)
      return
    a.reload = a.gun.reload
    if (a === this.player) this.zoom = false
    this.sound('reload', a)
  }
  canAct(a: Actor): Action | null {
    if (!a.alive || a.y > ground(a) + 0.025) return null
    if (a.id === this.bomb.carrier && siteAt(a)) return 'plant'
    if (
      a.team === 'CT' &&
      this.bomb.site &&
      dist(a, this.bomb.pos) < 1.82 &&
      lineClear(a.eye, { ...this.bomb.pos, y: this.bomb.pos.y + 0.26 })
    )
      return 'defuse'
    return null
  }
  private interact(a: Actor, type: Action | null, dt: number) {
    if (type === 'defuse' && this.bomb.defuser >= 0 && this.bomb.defuser !== a.id) type = null
    if (type !== a.action) {
      if (this.bomb.defuser === a.id) this.bomb.defuser = -1
      a.action = type
      a.progress = 0
    }
    if (!type) return false
    if (!a.progress) {
      if (type === 'defuse') this.bomb.defuser = a.id
      this.sound(type, a)
      a.reload = 0
      if (a === this.player) this.zoom = false
    }
    a.progress += dt
    if (a.progress >= hold[type]) {
      if (type === 'plant') {
        this.bomb.site = siteAt(a)
        this.bomb.carrier = -1
        this.bomb.pos = { x: a.x, y: a.y, z: a.z }
        this.bomb.beep = 0
        for (const b of this.actors) {
          b.goal = null
          b.route = []
        }
      } else this.finish('CT', '已解除 C4')
      a.action = null
      a.progress = 0
    }
    return true
  }
  private walk(a: Actor, dx: number, dz: number, speed: number, dt: number) {
    const norm = Math.hypot(dx, dz)
    if (norm < 0.001) return
    const x = a.x,
      z = a.z
    move(a, (dx / norm) * speed * dt, (dz / norm) * speed * dt)
    a.speed = Math.hypot(a.x - x, a.z - z) / dt
    a.stride += dt * a.speed * 2.3
    if (a.nextStep <= 0 && a.speed > 1.2 && a.y - ground(a) < 0.1) {
      this.sound('step', a)
      a.nextStep = 1.63 / a.speed
    }
  }
  private input(a: Actor, dt: number) {
    const key = (k: string) => +this.keys.has(k)
    const x = key('KeyD') - key('KeyA'),
      z = key('KeyW') - key('KeyS')
    if (this.interact(a, key('KeyE') && !x && !z ? this.canAct(a) : null, dt)) return
    if (this.jump && a.y <= ground(a) + 0.03) a.vy = 5.6
    this.jump = false
    const s = Math.sin(a.yaw),
      c = Math.cos(a.yaw)
    const speed = this.zoom ? 2.15 : key('ShiftLeft') ? 2.5 : a.slot === 2 ? 6.65 : 5.5
    this.walk(a, x * c + z * s, x * s - z * c, speed, dt)
    if (this.shoot) this.fire(a)
  }
  private scan(a: Actor) {
    let target: Actor | null = null,
      best = 52
    for (const enemy of this.actors) {
      if (!enemy.alive || a.team === enemy.team) continue
      const d = dist(a, enemy)
      if (d > best) continue
      const bearing = Math.atan2(enemy.x - a.x, a.z - enemy.z)
      if (
        d > 6 &&
        Math.abs(angleDiff(bearing, a.yaw)) > 1.28 &&
        enemy !== a.target &&
        !(enemy.flash > 0 && d < 18)
      )
        continue
      if (lineClear(a.eye, enemy.eye) || lineClear(a.eye, { ...enemy.eye, y: enemy.y + 1.16 })) {
        target = enemy
        best = d
        if (a.team === this.config.side) {
          enemy.seen = 1.35
          enemy.lastSeen = point(enemy.x, enemy.z)
        }
      }
    }
    if (a === this.player) return
    if (target && target !== a.target) a.fireAt = this.time + 0.29 + Math.random() * 0.41
    a.target = target
    if (target) {
      a.lastEnemy = point(target.x, target.z)
      a.memory = 2.1
    }
  }
  private navigate(a: Actor, dest: Point, dt: number, look = true) {
    if (!a.goal || dist(a.goal, dest) > 1.25 || a.repath <= 0) {
      a.path = pathTo(a, dest)
      a.goal = point(dest.x, dest.z)
      a.repath = 1.65 + Math.random() * 0.7
    }
    while (a.path.length && dist(a, a.path[0]) < 0.135) a.path.shift()
    const p = a.path[0]
    if (!p) return
    const dx = p.x - a.x,
      dz = p.z - a.z
    if (look) {
      a.yaw += clamp(angleDiff(Math.atan2(dx, -dz), a.yaw), -5 * dt, 5 * dt)
      a.pitch *= 1 - 8 * dt
    }
    this.walk(a, dx, dz, look ? 3.8 : 2.45, dt)
    if (a.speed < 0.3) a.repath = Math.min(a.repath, 0.18)
  }
  private destination(a: Actor) {
    const b = this.bomb
    if (b.site) {
      if (a.team === 'CT') {
        a.state = 'disarm'
        return b.pos
      }
      a.state = 'protect'
      a.bound = b.site
    } else if (a.team === 'T' && b.carrier < 0) {
      a.state = 'recover'
      a.route = []
      return b.pos
    } else if (a.team === 'T' && a.route.length) {
      a.state = 'advance'
      if (dist(a, a.route[0]) < 0.82) a.route.shift()
      if (a.route.length) return a.route[0]
    }
    if (b.carrier === a.id) return sites[a.bound === 'B' ? 'B' : 'A']
    if (a.memory > 0 && a.lastEnemy && dist(a, a.lastEnemy) > 2 && !b.site) return a.lastEnemy
    if (!b.site) a.state = 'patrol'
    const points = patrol[a.bound]
    if (dist(a, points[a.patrol]) < 1.1) a.patrol = (a.patrol + 1) % points.length
    return points[a.patrol]
  }
  private think(a: Actor, dt: number) {
    const action = this.canAct(a)
    if (this.interact(a, action, dt)) {
      a.state = action === 'plant' ? 'plant' : 'disarm'
      return
    }
    const target = a.target
    if (!a.item.ammo && a.slot !== 2) {
      if (a.item.reserve) this.reload(a)
      else a.change(a.slot === 0 ? 1 : 2)
    }
    if (target?.alive) {
      a.state = 'engage'
      const yaw = Math.atan2(target.x - a.x, a.z - target.z)
      const d = dist(a, target)
      a.yaw += clamp(angleDiff(yaw, a.yaw), -6.5 * dt, 6.5 * dt)
      const visibleChest = lineClear(a.eye, { ...target.eye, y: target.y + 1.3 })
      const pitch = Math.atan2(target.y - a.y + (visibleChest ? -0.32 : 0.04), d)
      a.pitch += (pitch - a.pitch - a.recoil) * Math.min(1, dt * 9)
      const urgent = this.bomb.site && a.team === 'CT' && this.bomb.timer < 12
      if (urgent || a.slot === 2) this.navigate(a, urgent ? this.bomb.pos : target, dt, false)
      else if (d > 3) {
        const direction = Math.cos(this.time * 2 + a.id * 2)
        this.walk(a, Math.cos(a.yaw) * direction, Math.sin(a.yaw) * direction, 1.12, dt)
      }
      if (this.time >= a.fireAt && Math.abs(angleDiff(yaw, a.yaw)) < 0.08) {
        this.fire(a)
        a.fireAt = this.time + Math.max(a.gun.interval, 0.16 + Math.random() * 0.16)
      }
    } else {
      this.navigate(a, this.destination(a), dt)
    }
  }
  fire(a: Actor) {
    if (!a.alive || a.cooldown > 0 || a.reload || a.action || a.switchTime > 0 || this.result) return
    const w = a.gun,
      id = a.item.id
    if (w.slot !== 2 && a.item.ammo <= 0) {
      this.reload(a)
      return
    }
    if (w.slot !== 2) a.item.ammo--
    a.cooldown = w.interval
    a.flash = 0.125
    this.sound(id, a)
    const human = a === this.player
    const error = human
      ? a.spread +
        (a.speed > 3 ? 0.008 : 0) +
        (a.y > ground(a) + 0.1 ? 0.035 : 0) +
        (id === 'prism' && !this.zoom ? 0.065 : 0)
      : 0.027 + a.spread * 0.47
    const yaw = a.yaw + (Math.random() * 2 - 1) * error
    const pitch = a.view + (Math.random() * 2 - 1) * error
    const dir = {
      x: Math.sin(yaw) * Math.cos(pitch),
      z: -Math.cos(yaw) * Math.cos(pitch),
      y: Math.sin(pitch),
    }
    const eye = a.eye
    let nearest = obstacle(eye, dir, w.range),
      victim: Actor | null = null,
      hitbox = zones[0]
    for (const b of this.actors) {
      if (!b.alive || a.team === b.team || dist(a, b) > nearest + 0.7) continue
      const c = Math.cos(b.yaw),
        s = Math.sin(b.yaw)
      const x = eye.x - b.x,
        z = eye.z - b.z
      const origin = { x: x * c + z * s, y: eye.y - b.y, z: z * c - x * s }
      const inv = inverse({ x: dir.x * c + dir.z * s, y: dir.y, z: dir.z * c - dir.x * s })
      for (const box of zones) {
        const d = rayBox(
          origin,
          inv,
          box.x - box.w,
          box.x + box.w,
          box.y - box.h,
          box.y + box.h,
          -box.d,
          box.d
        )
        if (d < nearest) {
          nearest = d
          victim = b
          hitbox = box
        }
      }
    }
    if (w.slot !== 2)
      this.traces.push({
        from: {
          x: eye.x + dir.x * 0.7 + 0.15 * Math.cos(yaw),
          y: eye.y + dir.y * 0.7 - 0.16,
          z: eye.z + dir.z * 0.7 + 0.15 * Math.sin(yaw),
        },
        to: { x: eye.x + dir.x * nearest, y: eye.y + dir.y * nearest, z: eye.z + dir.z * nearest },
        time: 0.088,
        impact: !!victim,
      })
    a.recoil = Math.min(0.21, a.recoil + w.lift)
    a.spread = Math.min(0.08, a.spread + w.bloom)
    if (victim) this.damage(a, victim, w.power * hitbox.factor, hitbox === zones[0])
  }
  damage(a: Actor, b: Actor, amount: number, head: boolean) {
    const absorb = Math.min(b.armor, amount * 0.28)
    b.armor = Math.max(0, b.armor - absorb)
    b.hp = Math.max(0, b.hp - (amount - absorb))
    if (b === this.player) {
      this.hurt = 0.43
      this.hurtAngle = Math.atan2(a.x - b.x, b.z - a.z) - b.yaw
      this.sound('damage')
    } else if (!b.target) {
      b.yaw = Math.atan2(a.x - b.x, b.z - a.z)
      b.nextScan = 0
    }
    if (a === this.player) {
      this.hit = 0.21
      this.critical = head
      this.sound(b.hp ? 'hit' : 'kill')
    }
    if (b.hp > 0) return
    b.alive = false
    b.deadAt = this.time
    b.action = null
    b.progress = 0
    b.deaths++
    a.kills++
    if (b.id === this.bomb.defuser) this.bomb.defuser = -1
    if (this.bomb.carrier === b.id) {
      this.bomb.carrier = -1
      const pos = ground(b) > floorAt(b.x, b.z) + 0.05 ? randomNear(b, 0) : b
      this.bomb.pos = { x: pos.x, z: pos.z, y: floorAt(pos.x, pos.z) }
    }
    this.feed.unshift({
      name: a.name,
      other: b.name,
      side: a.team,
      id: a.item.id,
      head,
      until: this.time + 5,
    })
    this.feed.length = Math.min(5, this.feed.length)
    if (b === this.me) {
      this.clearInput()
      this.observe()
    }
  }
  finish(winner: Team, reason: string) {
    if (this.result) return
    this.result = { winner, reason, end: this.time + 5 }
    this.score[winner]++
    this.clearInput()
  }
  update(dt: number) {
    this.time += dt
    if (this.result) {
      this.traces.length = 0
      for (const actor of this.actors) actor.flash = 0
      if (this.time >= this.result.end) {
        this.round++
        this.newRound()
      }
      return
    }
    this.hit = Math.max(0, this.hit - dt)
    this.hurt = Math.max(0, this.hurt - dt)
    this.feed = this.feed.filter((f) => f.until > this.time)
    this.traces = this.traces.filter((t) => (t.time -= dt) > 0)
    const b = this.bomb
    for (const a of this.actors) {
      if (!a.alive) continue
      a.speed = 0
      a.nextStep -= dt
      a.seen -= dt
      a.repath -= dt
      a.memory -= dt
      for (const t of ['cooldown', 'flash', 'switchTime'] as const) a[t] = Math.max(0, a[t] - dt)
      a.recoil *= Math.exp(-dt * 4.1)
      a.spread = Math.max(0, a.spread - dt * 0.041)
      if (a.reload > 0) {
        a.reload = Math.max(0, a.reload - dt)
        if (!a.reload) {
          const n = Math.min(a.gun.mag - a.item.ammo, a.item.reserve)
          a.item.ammo += n
          a.item.reserve -= n
        }
      }
      if (
        !b.site &&
        b.carrier === -1 &&
        a.team === 'T' &&
        dist(a, b.pos) < 1.35 &&
        lineClear(a.eye, { ...b.pos, y: b.pos.y + 0.25 })
      ) {
        b.carrier = a.id
        this.sound('pickup', a)
      }
      if ((a.nextScan -= dt) <= 0) {
        this.scan(a)
        a.nextScan = 0.115
      }
      if (a === this.player) this.input(a, dt)
      else this.think(a, dt)
      const base = ground(a)
      a.vy -= 15 * dt
      a.y += a.vy * dt
      if (a.y <= base) {
        a.y = base
        a.vy = 0
      }
    }
    if (b.site) {
      b.timer -= dt
      b.beep -= dt
      if (b.beep <= 0) {
        this.sound('beep', b.pos)
        b.beep = clamp(b.timer * 0.065, 0.13, 1)
      }
      if (b.timer <= 0) {
        this.sound('explode', b.pos)
        this.finish('T', 'C4 已引爆')
      }
    } else if ((this.remaining -= dt) <= 0) this.finish('CT', '回合时间耗尽')
    if (!this.actors.some((a) => a.team === 'CT' && a.alive)) this.finish('T', '防守方已全灭')
    else if (!b.site && !this.actors.some((a) => a.team === 'T' && a.alive)) this.finish('CT', '进攻方已全灭')
  }
}

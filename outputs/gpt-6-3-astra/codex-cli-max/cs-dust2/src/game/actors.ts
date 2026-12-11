import { EYE, intersect, type Vec, type Point } from './arena.ts'
import {
  gear,
  item,
  starter,
  rifle,
  type Settings,
  type Slot,
  type Item,
  type Team,
  type Zone
} from './gear.ts'

const names = ['NOVA', 'RAVEN', 'VIPER', 'ATLAS', 'ECHO', 'GHOST', 'BISHOP', 'LYNX', 'HAWK', 'ONYX']
export type Task = 'advance' | 'guard' | 'pursue' | 'engage' | 'recover' | 'plant' | 'defuse' | 'retake'
export class Actor {
  id: number
  team: Team
  name: string
  x = 0
  y = 0
  z = 0
  yaw = 0
  pitch = 0
  vy = 0
  grounded = true
  hp = 100
  armor = 100
  kills = 0
  deaths = 0
  bag: [Item | null, Item, Item]
  slot: Slot = 0
  scoped = false
  cooldown = 0
  reload = 0
  swap = 0
  spread = 0
  punch = 0
  recoil = 0
  stride = 0
  speed = 0
  stepIn = 0
  flash = 0
  hurt = 0
  deadFor = 0
  task: Task = 'advance'
  plan: Point[] = []
  route: Point[] = []
  goal: Point | null = null
  target = -1
  memory = 0
  lastSeen: Point | null = null
  reaction = 0
  nextBurst = 0
  burst = 0
  seen = false
  stall = 0
  wait = 0
  lastX = 0
  lastZ = 0
  patrolIndex = 0
  constructor(id: number, settings: Settings, pistol: boolean, player: boolean) {
    this.id = id
    this.team = id < 5 ? 'T' : 'CT'
    this.name = names[id]
    const i = id % 5,
      t = this.team === 'T'
    const spawn = t
      ? [
          [0, 25.85],
          [-2.89, 19.33],
          [1.79, 17.6],
          [-4.77, 23.78],
          [4.69, 23.5]
        ]
      : [
          [0, -25],
          [-2.7, -20],
          [2.7, -20],
          [-5.5, -24],
          [5.5, -25.6]
        ]
    const [x, z] = spawn[i]
    this.x = x
    this.z = z
    this.yaw = (t ? 0 : Math.PI) + [0, 0.31, -0.41, 0.82, -0.79][i]
    this.pitch = player ? 0.047 : 0
    const primary = player ? settings.primary : i === 4 ? 'awp' : rifle(this.team)
    const second = pistol || !player ? starter(this.team) : settings.secondary
    this.bag = [pistol ? null : item(primary), item(second), item('knife')]
    this.slot = pistol ? 1 : 0
    this.armor = pistol ? 0 : 100
  }
  get alive() {
    return this.hp > 0
  }
  get eyes() {
    return { x: this.x, y: this.y + EYE, z: this.z }
  }
  get current() {
    return this.bag[this.slot]!
  }
  get key() {
    return this.current.key
  }
  get spec() {
    return gear[this.key]
  }
  select(n: Slot) {
    if (!this.alive || !this.bag[n] || this.slot === n) return
    this.reload = 0
    this.scoped = false
    this.swap = 0.3
    this.slot = n
    this.spread = 0
    this.cooldown = Math.max(this.cooldown, 0.25)
  }
}
export function heading(yaw: number, pitch: number): Vec {
  return { x: -Math.sin(yaw) * Math.cos(pitch), y: Math.sin(pitch), z: -Math.cos(yaw) * Math.cos(pitch) }
}
export function face(a: Point, b: Point) {
  return Math.atan2(a.x - b.x, a.z - b.z)
}
export function angle(n: number) {
  return Math.atan2(Math.sin(n), Math.cos(n))
}

// The test ray is transformed to the actor's local frame before checking body parts.
const zones: [Zone, number, number, number, number, number, number][] = [
  ['head', -0.193, 1.495, -0.249, 0.193, 1.881, 0.162],
  ['chest', -0.27, 1.117, -0.231, 0.27, 1.495, 0.224],
  ['abdomen', -0.243, 0.84, -0.182, 0.243, 1.117, 0.189],
  ['arm', -0.396, 1.042, -0.405, -0.263, 1.485, 0.132],
  ['arm', 0.263, 1.042, -0.357, 0.422, 1.485, 0.132],
  ['leg', -0.269, 0, -0.226, -0.015, 0.873, 0.183],
  ['leg', 0.015, 0, -0.226, 0.269, 0.873, 0.183]
]
export function hitBody(p: Actor, origin: Vec, d: Vec, max: number) {
  const c = Math.cos(p.yaw),
    s = Math.sin(p.yaw),
    x = origin.x - p.x,
    z = origin.z - p.z
  const local = { x: x * c - z * s, y: origin.y - p.y, z: z * c + x * s }
  const v = { x: d.x * c - d.z * s, y: d.y, z: d.z * c + d.x * s }
  let t = max,
    zone: Zone | null = null
  for (const [name, x0, y0, z0, x1, y1, z1] of zones) {
    const h = intersect(local, v, x0, y0, z0, x1, y1, z1, t)
    if (h < t) {
      t = h
      zone = name
    }
  }
  return zone ? { zone, t } : null
}

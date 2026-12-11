import assert from 'node:assert/strict'
import { Game, DEFUSE, PLANT } from '../src/game.ts'
import { path } from '../src/navigation.ts'
import { sites, collides, floor, dist } from '../src/map.ts'
import { defaults } from '../src/weapons.ts'

let seed = 141
Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
function advance(g, seconds) {
  for (let n = 0; n < Math.ceil(seconds * 60); n++) g.tick(1 / 60)
}
function scene() {
  const g = new Game()
  g.bot = () => {}
  return g
}
const start = { x: 0, z: 28 }
for (const dest of [
  ...sites,
  { x: -28, z: 5 },
  { x: 12, z: 0 },
  { x: 0, z: -6 },
  { x: 28, z: 1 },
  { x: 0, z: -28 },
]) {
  const route = path(start, dest)
  assert.ok(route.length > 0)
  for (const p of route) assert.ok(!collides(p.x, floor(p.x, p.z), p.z))
  assert.ok(dist(route.at(-1), dest) < 0.5)
}
{
  const g = scene(),
    a = g.me
  g.input.keys.add('KeyW')
  advance(g, 7)
  assert.ok(a.z < -6, 'both gates traversable')
  advance(g, 4)
  assert.ok(a.z > -18, 'north gallery blocks movement')
  g.input.keys.add('Space')
  advance(g, 0.23)
  assert.ok(a.y > 0.5)
  g.input.keys.clear()
  advance(g, 0.8)
  assert.equal(a.y, 0)
  a.x = 7.45
  a.z = 24
  g.input.keys.add('KeyW')
  advance(g, 1)
  assert.ok(a.z > 21.1, 'crate collision')
  const b = g.players[5]
  b.x = 7.45
  b.z = 18
  assert.equal(g.sight(a, b), false)
}
{
  const g = new Game({ ...defaults, pistol: true })
  for (const a of g.players) {
    assert.equal(a.guns[0], null)
    assert.equal(a.armor, 0)
    assert.equal(a.gun.id, a.side === 'T' ? 'glock' : 'usp')
  }
  g.switch(0)
  assert.equal(g.me.slot, 1)
  g.finish('T', '')
  advance(g, 4.1)
  assert.equal(g.round, 2)
  assert.equal(g.me.gun.id, 'ak')
}
function hit(y, armor = 0) {
  const g = scene(),
    a = g.me,
    b = g.players[5]
  b.x = 0
  b.z = 23
  b.armor = armor
  a.pitch = Math.atan2(y - 1.6, 5)
  g.shoot(a)
  return 100 - b.hp
}
assert.equal(hit(1.66), hit(1.32) * 2)
assert.ok(hit(0.98) > hit(1.32))
assert.ok(hit(0.36) < hit(1.32))
assert.ok(hit(1.32, 100) < hit(1.32))
{
  const g = scene(),
    a = g.me
  g.shoot(a)
  assert.equal(a.gun.ammo, 29)
  assert.ok(a.recoil > 0)
  g.reload()
  advance(g, 2.4)
  assert.equal(a.gun.ammo, 30)
  assert.equal(a.gun.reserve, 89)
  g.switch(2)
  assert.equal(a.gun.id, 'knife')
}
{
  const g = scene()
  Object.assign(g.me, sites[0])
  g.input.keys.add('KeyE')
  advance(g, PLANT / 2)
  g.input.keys.clear()
  advance(g, 0.1)
  assert.equal(g.progress, 0)
  g.input.keys.add('KeyE')
  advance(g, PLANT + 0.1)
  assert.ok(g.planted)
  g.control = 5
  Object.assign(g.me, sites[0])
  advance(g, DEFUSE + 0.1)
  assert.equal(g.winner, 'CT')
  assert.equal(g.reason, 'C4 已拆除')
}
{
  const g = scene()
  g.drop = sites[1]
  g.carrier = -1
  g.fuse = 0.5
  for (const p of g.players) if (p.side === 'T') p.hp = 0
  advance(g, 0.2)
  assert.equal(g.winner, null)
  advance(g, 0.4)
  assert.equal(g.winner, 'T')
}
{
  const g = scene(),
    b = g.players[5]
  b.x = 0
  b.z = 26
  b.yaw = Math.PI
  g.me.hp = 1
  g.shoot(b)
  assert.equal(g.me.hp, 0)
  assert.equal(g.carrier, -1)
  Object.assign(g.players[2], g.drop)
  g.tick(1 / 60)
  assert.equal(g.carrier, 2)
  g.take()
  assert.ok(g.me.hp > 0)
  assert.equal(g.me.side, 'T')
}
for (const index of [0, 1]) {
  const g = new Game({ ...defaults, side: 'CT' })
  g.sight = () => false
  g.target = index
  g.players[0].goal =
    index === 0
      ? [{ x: 11, z: 11 }, { x: 11, z: -12 }, sites[index]]
      : [{ x: -28, z: 19 }, { x: -28, z: -12 }, sites[index]]
  g.players.slice(5).forEach((p) => {
    p.x = 0
    p.z = -29
    p.think = 1000
  })
  const bot = g.bot.bind(g)
  g.bot = (p, dt) => {
    if (p.side === 'T') bot(p, dt)
  }
  for (let n = 0; n < 2400 && !g.planted; n++) g.tick(1 / 60)
  assert.ok(g.planted, 'T bots navigate and plant')
  assert.ok(dist(g.bomb, sites[index]) < 4.6)
  g.players.slice(0, 5).forEach((a) => (a.hp = 0))
  g.bot = bot
  for (let n = 0; n < 1800 && !g.winner; n++) g.tick(1 / 60)
  assert.equal(g.reason, 'C4 已拆除', 'CT bots retake and defuse')
}
{
  const g = scene()
  g.time = 0.025
  advance(g, 0.15)
  assert.equal(g.winner, 'CT')
  assert.equal(g.score.CT, 1)
  advance(g, 4)
  assert.equal(g.round, 2)
  assert.equal(g.carrier, 1)
}
{
  const g = new Game({ ...defaults, primary: 'awp' })
  const target = g.players[5]
  target.x = 0
  target.z = 23
  g.me.pitch = Math.atan2(-0.25, 5)
  g.zoom()
  assert.ok(g.me.scope)
  g.shoot(g.me)
  assert.equal(target.hp, 0)
  g.shoot(g.me)
  assert.equal(g.me.gun.ammo, 9)
}
console.log('Simulation checks passed')

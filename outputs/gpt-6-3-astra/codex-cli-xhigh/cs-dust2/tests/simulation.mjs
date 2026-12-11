// Node 22.6+ can run the headless simulation without the build or a WebGL context.
import assert from 'node:assert/strict'
import { Match, defaults, hold } from '../src/game/match.ts'
import { pathTo } from '../src/game/nav.ts'
import {
  point,
  dist,
  ground,
  move,
  inside,
  walls,
  radius,
  sites,
  lineClear,
  floorAt,
} from '../src/game/world.ts'
import { arsenal } from '../src/game/gear.ts'
let seed = 777
Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
let tests = 0
function test(name, fn) {
  fn()
  tests++
  console.log('✓', name)
}
function setPos(a, x, z) {
  Object.assign(a, { x, z, y: floorAt(x, z), vy: 0, yaw: 0, pitch: 0 })
}
const dt = 1 / 60
function step(m, n) {
  for (let i = 0; i < n; i++) m.update(dt)
}
function empty(side = 'CT') {
  const m = new Match()
  m.reset({ ...defaults, side })
  for (const a of m.actors) a.alive = [0, 5].includes(a.id)
  m.think = () => {}
  return m
}
test('two squads, pistol-only round and full equipment on round two', () => {
  const m = new Match()
  m.reset({ ...defaults, pistol: true, primary: 'prism', secondary: 'comet' })
  assert.equal(m.actors.length, 10)
  assert.equal(m.actors.filter((a) => a.team === 'CT').length, 5)
  for (const a of m.actors) {
    assert.equal(a.armor, 0)
    assert.equal(a.slot, 1)
    assert.equal(a.items[0], null)
    assert.equal(a.item.id, a.team === 'CT' ? 'ice' : 'spark')
  }
  m.select(0)
  assert.equal(m.me.slot, 1)
  m.finish('T', '')
  step(m, 301)
  assert.equal(m.me.item.id, 'prism')
  assert.equal(m.me.items[1].id, 'comet')
  assert.equal(m.score.T, 1)
})
test('walk every lane and staircase from spawn to site without intersecting solids', () => {
  const p = (x, z) => ({ x, z, y: floorAt(x, z) })
  const walk = (a, b) => {
    const path = pathTo(a, b)
    assert(path.length > 0)
    for (const waypoint of path) {
      let n = 0
      while (dist(a, waypoint) > 0.128) {
        assert(n++ < 1000, 'stuck at ' + JSON.stringify(a) + ' to ' + JSON.stringify(waypoint))
        const f = 0.063 / dist(a, waypoint)
        move(a, (waypoint.x - a.x) * f, (waypoint.z - a.z) * f)
        a.y = ground(a)
        assert(!walls.some((s) => inside(a, s, radius - 0.0001)))
      }
    }
    assert(dist(a, b) < 0.5, JSON.stringify({ a, b, path }))
  }
  for (const route of [
    [
      [0, -27],
      [27, -22],
      [27.5, -2],
      [23, 7],
      [0, 26.95],
    ],
    [
      [0, -27],
      [9, -12],
      [9, -2],
      [9, 5],
      [23, 7],
    ],
    [
      [0, -27],
      [-24, -18],
      [-24, -8],
      [-24, 6],
      [0, 26.95],
    ],
    [
      [0, 26.95],
      [0, 7],
      [0, 0],
      [-12, -7],
      [-24, -7],
      [-24, 6],
    ],
    [
      [0, 26.95],
      [0, 7],
      [0, 0],
      [3, -12],
      [0, -27],
    ],
  ]) {
    const a = p(...route[0])
    for (const dest of route.slice(1)) walk(a, p(...dest))
  }
})
test('walls, boxes and split gates block movement and line of sight', () => {
  for (const [x, z, target] of [
    [2, 6, 3.94],
    [-9, 17, 15],
    [7, 21, 19.54],
  ]) {
    const a = { x, y: 0, z }
    for (let i = 0; i < 100; i++) move(a, 0, -0.08)
    assert(a.z >= target + radius - 0.001)
    assert(!lineClear({ x, y: 1, z }, { x, y: 1, z: target - 2 }))
  }
  assert(lineClear({ x: 0, y: 1.6, z: 6 }, { x: 0, y: 1.6, z: 2 }))
  const a = { x: 0, y: 0, z: 6 }
  for (let i = 0; i < 60; i++) move(a, 0, -0.08)
  assert(a.z < 2)
})
test('separate body zones, exact head multiplier and armor absorption', () => {
  function shot(x, y, armor = 0) {
    const m = empty(),
      a = m.player,
      b = m.actors[5]
    setPos(a, 0, 25)
    setPos(b, 0, 20)
    b.armor = armor
    a.yaw = Math.atan2(x, 5)
    a.pitch = Math.atan2(y - 1.62, 5)
    m.fire(a)
    return 100 - b.hp
  }
  assert.equal(shot(0, 1.67), 2 * shot(0, 1.3))
  assert(shot(0, 1) > shot(0, 1.3))
  assert(shot(0.31, 1.25) < shot(0, 1.3))
  assert(shot(0.14, 0.51) > 0 && shot(0.14, 0.51) < shot(0.31, 1.25))
  assert(shot(0, 1.3, 100) < shot(0, 1.3))
  assert(arsenal.prism.power * 0.69 * 0.72 >= 100)
})
test('jump, cooldown, recoil, slot changes, scope and reload reserve', () => {
  const m = empty(),
    a = m.me
  m.jump = true
  step(m, 14)
  assert(a.y > 0.6)
  step(m, 60)
  assert.equal(a.y, 0)
  m.fire(a)
  m.fire(a)
  assert.equal(a.item.ammo, 29)
  assert(a.recoil > 0)
  assert(a.spread > 0)
  m.reload(a)
  step(m, 125)
  assert.equal(a.item.ammo, 30)
  assert.equal(a.item.reserve, 89)
  m.select(2)
  assert.equal(a.item.id, 'edge')
  m.reset({ ...defaults, primary: 'prism' })
  m.toggleScope()
  assert(m.zoom)
  m.select(1)
  assert(!m.zoom)
})
test('drop, recover, plant cancellation, successful defuse and timed detonation', () => {
  const m = empty('T'),
    a = m.me,
    ct = m.actors[5],
    t = m.actors[1]
  t.alive = true
  m.damage(ct, a, 200, true)
  assert.equal(m.bomb.carrier, -1)
  assert.equal(m.me, t)
  m.possess()
  assert.equal(m.player, t)
  setPos(t, a.x, a.z)
  step(m, 1)
  assert.equal(m.bomb.carrier, t.id)
  setPos(t, 23, 7)
  m.keys.add('KeyE')
  step(m, 45)
  assert(t.progress > 0)
  m.keys.clear()
  step(m, 1)
  assert.equal(t.progress, 0)
  m.keys.add('KeyE')
  step(m, hold.plant * 60 + 2)
  assert.equal(m.bomb.site, 'A')
  m.damage(ct, t, 200, false)
  step(m, 2)
  assert.equal(m.result, null)
  m.bomb.timer = 0.02
  step(m, 2)
  assert.equal(m.result.winner, 'T')
  const n = empty()
  setPos(n.me, -24, 6)
  Object.assign(n.bomb, { carrier: -1, site: 'B', pos: { ...sites.B, y: 0 } })
  n.keys.add('KeyE')
  step(n, hold.defuse * 60 + 2)
  assert.equal(n.result.winner, 'CT')
})
test('round termination by either team wipe and timeout', () => {
  for (const team of ['CT', 'T']) {
    const m = empty(team)
    m.damage(m.me, m.actors[5], 200, false)
    step(m, 1)
    assert.equal(m.result.winner, team)
  }
  const m = empty('T')
  m.remaining = 0.001
  step(m, 1)
  assert.equal(m.result.winner, 'CT')
})
test('bots independently complete both objectives', () => {
  for (const side of ['CT', 'T']) {
    const m = new Match()
    m.reset({ ...defaults, side })
    // Isolate navigation and interactions by disabling damage only.
    m.damage = () => {}
    if (side === 'CT') {
      setPos(m.me, 0, 28)
      for (const a of m.actors.slice(1, 5)) a.alive = false
      for (let i = 0; i < 60 * 65 && !m.bomb.site; i++) m.update(dt)
      assert(m.bomb.site, 'carrier failed to plant')
    } else {
      for (const a of m.actors.slice(1, 5)) a.alive = false
      Object.assign(m.bomb, { carrier: -1, site: 'A', pos: { ...sites.A, y: 0 } })
      step(m, 60 * 20)
      assert.equal(m.score.CT, 1)
    }
  }
})
test('live ten-agent simulations settle and actors stay outside walls', () => {
  for (let i = 0; i < 3; i++) {
    const m = new Match()
    m.reset({ ...defaults, pistol: i === 0 })
    for (let j = 0; j < 60 * 155 && !m.result; j++) {
      m.update(dt)
      if (j % 12 === 0)
        for (const a of m.actors)
          if (a.alive) {
            assert(
              !walls.some((s) => inside(a, s, radius - 0.001) && s.h > a.y + 0.01),
              a.name + ' inside wall'
            )
          }
    }
    assert(m.result)
    assert(m.actors.some((a) => a.kills > 0))
    console.log('  round', i + 1, m.time.toFixed(1) + 's', m.result.winner, m.result.reason)
  }
})
console.log(tests + ' checks passed')

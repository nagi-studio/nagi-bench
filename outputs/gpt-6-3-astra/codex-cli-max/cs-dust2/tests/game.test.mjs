import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Simulation, STEP, PLANT, DEFUSE, FUSE } from '../src/game/simulation.ts'
import { damageFor, defaults, gear } from '../src/game/gear.ts'
import { hitBody } from '../src/game/actors.ts'
import {
  clear,
  dist,
  floorAt,
  move,
  sites,
  visible,
  inside,
  RADIUS,
  groundBlocks
} from '../src/game/arena.ts'
import { path } from '../src/game/path.ts'

function run(s, seconds) {
  for (let i = 0; i < Math.ceil(seconds / STEP); i++) s.update()
}
function empty(cfg = {}) {
  const s = new Simulation({ ...defaults, ...cfg })
  for (const a of s.actors)
    if (a !== s.player) {
      a.hp = 0
    }
  const other = s.actors[s.player.team === 'T' ? 5 : 0]
  other.hp = 100
  other.x = -29
  other.z = 10
  other.wait = 180
  other.plan = []
  if (other.team === 'T') s.bomb.owner = other.id
  return s
}

test('all spawn positions and both objective centres have body clearance', () => {
  const s = new Simulation(defaults)
  for (const a of [...s.actors, sites.A, sites.B]) assert.ok(clear(a, a))
})
test('each route can be walked in both directions without intersecting solids', () => {
  const spawn = { x: 0, z: 25.85 },
    ct = { x: 0, z: -25 },
    m = { x: 0, z: 4 }
  const routes = [
    [spawn, { x: 18, z: 19 }, { x: 27, z: 10 }, { x: 28, z: -6 }, sites.A, ct],
    [spawn, m, { x: 0, z: -8.45 }, { x: 0, z: -11.7 }, ct],
    [m, { x: 10.5, z: 4.9 }, { x: 10.5, z: -5 }, { x: 10.5, z: -14.5 }, sites.A],
    [spawn, { x: -17, z: 18 }, { x: -23.3, z: 6 }, { x: -23.3, z: -5 }, sites.B, ct],
    [m, { x: -15, z: 1.1 }, { x: -23.3, z: 1.1 }, sites.B]
  ]
  for (const route of routes)
    for (const segments of [route, [...route].reverse()]) {
      const a = { ...segments[0], y: 0, vy: 0, grounded: true }
      for (const target of segments.slice(1)) {
        const points = path(a, target)
        assert.ok(points.length > 0, JSON.stringify({ a, target }))
        for (const t of points) {
          for (let n = 0; dist(a, t) > 0.02 && n < 660; n++) {
            const k = Math.min(1, 0.075 / dist(a, t))
            move(a, (t.x - a.x) * k, (t.z - a.z) * k, STEP)
            assert.ok(
              !groundBlocks.some((b) => inside(b, a.x, a.z, RADIUS - 0.000001) && a.y < b.top - 0.001)
            )
          }
          assert.ok(dist(a, t) < 0.03, JSON.stringify({ a, t, points }))
        }
        assert.ok(Math.abs(floorAt(a.x, a.z) - a.y) < 0.08)
      }
    }
})
test('solid walls, crates and door leaves stop travel and sight, the opening stays passable', () => {
  assert.equal(visible({ x: 0, y: 1.6, z: -4 }, { x: 0, y: 1.6, z: -14 }), true)
  assert.equal(visible({ x: 1.7, y: 1.6, z: -4 }, { x: 1.7, y: 1.6, z: -14 }), false)
  assert.equal(visible({ x: -6, y: 1.6, z: 20 }, { x: -6, y: 1.6, z: 15 }), false)
  assert.equal(visible({ x: 4, y: 1.6, z: 16 }, { x: 4, y: 1.6, z: 6 }), false)
  const a = { x: 1.7, z: -4, y: 0, vy: 0, grounded: true }
  for (let i = 0; i < 100; i++) move(a, 0, -0.09, STEP)
  assert.ok(a.z > -6.5)
  a.vy = 6.63
  a.grounded = false
  for (let i = 0; i < 14; i++) move(a, 0, 0, STEP)
  assert.ok(a.y > 0.8)
  for (let i = 0; i < 60; i++) move(a, 0, 0, STEP)
  assert.ok(a.grounded && a.y === 0)
})
test('local hitboxes, zone scaling and armor', () => {
  const s = new Simulation(defaults),
    t = s.actors[1]
  Object.assign(t, { x: 0, z: 0, yaw: 0 })
  for (const [x, y, zone] of [
    [0, 1.69, 'head'],
    [0, 1.32, 'chest'],
    [0, 1, 'abdomen'],
    [0.34, 1.3, 'arm'],
    [0.14, 0.54, 'leg']
  ]) {
    assert.equal(hitBody(t, { x, y, z: 3 }, { x: 0, y: 0, z: -1 }, 8)?.zone, zone)
  }
  assert.equal(damageFor('ak', 'head', 0).hp, damageFor('ak', 'chest', 0).hp * 2)
  assert.ok(damageFor('ak', 'chest', 100).hp < gear.ak.damage)
  assert.ok(damageFor('awp', 'leg', 100).hp >= 100)
  assert.ok(gear.m4.rate < gear.ak.rate && gear.m4.kick < gear.ak.kick)
})
test('pistol opening is limited to one round and fully restores loadouts', () => {
  const s = new Simulation({ ...defaults, team: 'CT', primary: 'awp', secondary: 'eagle', pistolRound: true })
  assert.equal(s.actors.length, 10)
  assert.equal(s.live('T').length, 5)
  for (const a of s.actors) {
    assert.equal(a.armor, 0)
    assert.equal(a.bag[0], null)
    assert.equal(a.key, a.team === 'CT' ? 'usp' : 'glock')
  }
  s.resetRound(true)
  assert.equal(s.player.key, 'awp')
  assert.equal(s.player.bag[1].key, 'eagle')
  s.scope()
  assert.ok(s.player.scoped)
  s.player.select(1)
  assert.equal(s.player.scoped, false)
})
test('firing, reload transfer, recoil and switch cancellation', () => {
  const s = empty(),
    a = s.player
  s.shoot(a)
  assert.equal(a.current.rounds, 29)
  assert.ok(a.punch > 0 && a.spread > 0)
  s.shoot(a)
  assert.equal(a.current.rounds, 29)
  s.reload()
  run(s, 2.3)
  assert.deepEqual([a.current.rounds, a.current.stock], [30, 89])
  s.shoot(a)
  s.reload()
  a.select(1)
  assert.equal(a.reload, 0)
  assert.equal(a.key, 'glock')
  a.select(2)
  assert.equal(a.key, 'knife')
})
test('death drops C4 and a surviving T can retrieve it and be controlled', () => {
  const s = new Simulation({ ...defaults, carry: true })
  const me = s.player,
    t = s.actors[1],
    ct = s.actors[5]
  Object.assign(ct, { x: me.x, z: me.z + 1, yaw: 0, pitch: 0 })
  me.hp = 1
  s.shoot(ct)
  assert.equal(me.alive, false)
  assert.equal(s.bomb.state, 'loose')
  t.x = me.x + 0.35
  t.z = me.z
  s.update()
  assert.equal(s.bomb.owner, t.id)
  s.takeOver()
  assert.equal(s.player, t)
})
test('plant can be cancelled, last T death after planting does not end the round, explosion wins', () => {
  const s = empty({ carry: true })
  Object.assign(s.player, sites.B)
  s.input.action = true
  run(s, 1.5)
  s.input.action = false
  s.update()
  assert.equal(s.bomb.progress, 0)
  s.input.action = true
  run(s, PLANT + 0.1)
  assert.equal(s.bomb.state, 'planted')
  assert.equal(s.bomb.site, 'B')
  s.player.hp = 0
  s.update()
  assert.equal(s.winner, null)
  s.bomb.timer = 0.04
  run(s, 0.1)
  assert.equal(s.winner, 'T')
  assert.equal(s.bomb.state, 'exploded')
})
test('defender requires proximity and continuous interaction', () => {
  const s = empty({ team: 'CT' })
  Object.assign(s.bomb, { state: 'planted', owner: -1, pos: { ...sites.A, y: 0 }, site: 'A' })
  s.input.action = true
  run(s, 1)
  assert.equal(s.bomb.progress, 0)
  Object.assign(s.player, sites.A)
  run(s, DEFUSE - 0.4)
  assert.equal(s.winner, null)
  s.input.action = false
  s.update()
  assert.equal(s.bomb.progress, 0)
  s.input.action = true
  run(s, DEFUSE + 0.1)
  assert.equal(s.winner, 'CT')
  assert.equal(s.bomb.state, 'safe')
})
test('bots plant at the objective, rotate to retake and defuse', () => {
  const s = new Simulation(defaults)
  for (const a of s.actors) if (![0, 2, 7].includes(a.id)) a.hp = 0
  const defender = s.actors[7]
  Object.assign(defender, { x: -29, z: 10, plan: [], wait: 150 })
  for (let i = 0; i < 60 * 28 && s.bomb.state !== 'planted'; i++) s.update()
  assert.equal(s.bomb.state, 'planted')
  s.actors[2].hp = 0
  for (let i = 0; i < 60 * FUSE && !s.winner; i++) s.update()
  assert.equal(s.winner, 'CT')
  assert.equal(s.bomb.state, 'safe')
})
test('elimination and timeout award the correct side and the score survives the reset', () => {
  for (const team of ['T', 'CT']) {
    const s = new Simulation(defaults)
    s.live(team).forEach((a) => (a.hp = 0))
    s.update()
    const other = team === 'CT' ? 'T' : 'CT'
    assert.equal(s.winner, other)
    run(s, 4.55)
    assert.equal(s.round, 2)
    assert.equal(s.score[other], 1)
  }
  const s = new Simulation(defaults)
  s.time = 0.005
  s.update()
  assert.equal(s.winner, 'CT')
})
test('initial cover blocks direct firing lanes between the two spawns', () => {
  const s = new Simulation(defaults)
  for (const attacker of s.live('T'))
    for (const defender of s.live('CT')) {
      assert.equal(visible(attacker.eyes, defender.eyes), false, attacker.name + ' / ' + defender.name)
    }
})
test('health damage to the head is twice chest damage for each item', () => {
  for (const weapon of Object.keys(gear))
    for (const armor of [0, 100]) {
      assert.equal(damageFor(weapon, 'head', armor).hp, damageFor(weapon, 'chest', armor).hp * 2)
    }
})

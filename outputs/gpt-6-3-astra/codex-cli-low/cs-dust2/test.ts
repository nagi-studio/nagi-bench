import { Game } from './src/game'
import { sites, free, dist, steer } from './src/map'
function check(value: boolean, label: string) {
  if (!value) throw Error(label)
}
const g = new Game()
check(
  g.units.every((u) => u.kit[0] === -1 && u.armor === 0),
  'pistols',
)
for (const start of [g.units[0], g.units[5]])
  for (const goal of [
    ...sites,
    { x: 0, z: 0 },
    { x: -26, z: 1 },
    { x: 12.5, z: -5 },
    { x: 28, z: 9 },
  ]) {
    const u = { ...start }
    for (let i = 0; i < 2500 && dist(u, goal) > 0.9; i++) {
      const p = steer(u, goal),
        l = dist(u, p)
      if (l) {
        u.x += ((p.x - u.x) * 0.07) / l
        u.z += ((p.z - u.z) * 0.07) / l
      }
      check(free(u.x, u.z), 'collision')
    }
    check(dist(u, goal) < 1, 'path ' + JSON.stringify(goal))
  }
g.ai = () => {}
function advance(t: number) {
  for (let i = 0; i < t * 60; i++) g.tick(1 / 60)
}
function plant() {
  g.reset()
  Object.assign(g.me, sites[0])
  g.keys.add('KeyE')
  advance(3.1)
  check(g.planted, 'plant')
}
plant()
g.me = g.units[5]
Object.assign(g.me, sites[0])
advance(5.1)
check(g.end.includes('拆除'), 'defuse')
plant()
g.left = 0.2
advance(0.3)
check(g.end.includes('引爆'), 'explode')
g.reset()
g.me.hp = 0
g.takeover()
check(g.me.id === 1, 'takeover')
console.log('PASS')
g.primary = 2
g.reset()
g.me = g.units[5]
g.me.slot = 0
g.me.kit[0] = 2
Object.assign(g.me, { x: 0, z: 25, yaw: Math.PI })
g.zoom = true
g.shoot(g.me)
check(!g.carrier && !g.units[0].hp && g.me.ammo[2] === 4, 'AWP and drop')
Object.assign(g.units[1], g.bomb)
advance(0.1)
check(g.carrier === g.units[1], 'pickup')
g.load(g.me)
advance(2)
check(g.me.ammo[2] === 5, 'reload')
console.log('Weapon and pickup PASS')

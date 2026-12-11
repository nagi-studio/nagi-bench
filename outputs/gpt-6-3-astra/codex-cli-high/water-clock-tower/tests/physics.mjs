import { strict as assert } from "node:assert"
import { Clockwork, dt, pitch, gearRatio, pins } from "../src/physics.js"

// Disable the outlet in a separate run. No torque or stepping is possible.
const dry = new Clockwork()
const emit = dry.drop.bind(dry)
dry.drop = (...args) => { if (args[7] !== 1) emit(...args) }
dry.advance(32)
assert.equal(dry.q,0)
assert.deepEqual(dry.events,[])

// Compare different presentation rates and check detent positions.
const slow = new Clockwork(), fast = new Clockwork()
for (let i=0; i<80*12; i++) {
  slow.advance((i+1)/12)
  if (slow.held) assert.equal(slow.q,slow.step*pitch)
  assert(slow.water.every(m=>m>=0 && Number.isFinite(m)))
}
fast.advance(80)
assert.deepEqual(slow.events,fast.events)
assert.equal(slow.q,fast.q)
const times = name => fast.events.filter(e=>e[0]===name).map(e=>e[1])
const locks=times('lock'), releases=times('unlock'), bells=times('bell')
const period=(bells[1]-bells[0])/6
for(let i=0;i<locks.length;i++){
  assert(releases[i]<locks[i])
  if(i>1)assert(Math.abs(locks[i]-locks[i-1]-period)<4*dt)
}
const stepsPerBell=Math.round(2*Math.PI/(gearRatio[1]*pitch*pins))
assert.equal(stepsPerBell,6)
assert(bells.length>=4)
for(let i=1;i<bells.length;i++){
  assert.equal(locks.filter(t=>t>bells[i-1]&&t<bells[i]).length,stepsPerBell)
}
console.log('Dry test, locking, repeatability and bell contact passed.')
console.log({locks:locks.length,bells})

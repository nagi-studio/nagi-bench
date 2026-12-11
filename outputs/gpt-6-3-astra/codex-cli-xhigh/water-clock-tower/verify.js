import { strict as assert } from 'node:assert'
import {Mechanism,pitch,h} from './src/physics.js'
const dry=new Mechanism(0)
dry.runUntil(12)
assert.equal(dry.events.length,0)
assert(Math.abs(dry.wheel.q)<1e-10 && Math.abs(dry.cam.q)<1e-10)
const wet=new Mechanism(),locks=[],strikes=[]
let lift=0,backlash=0,angle=0
while(wet.time<38){
  wet.step()
  for(const e of wet.events){
    if(e.kind==='lock'){
      locks.push(e.t)
      assert(Math.abs(-wet.wheel.q/pitch-locks.length)<.015)
    }else if(e.kind==='bell'){
      assert.equal(wet.hitIndex,2+strikes.length*3)
      strikes.push(e.t)
    }
  }
  wet.events.length=0
  lift=Math.max(lift,-wet.arm.q)
  angle=Math.max(angle,wet.scale.q)
  for(const [a,b,r] of wet.gears)backlash=Math.max(backlash,Math.abs(a.q*r+b.q))
}
assert(locks.length>20 && strikes.length>=8)
assert(lift>.32 && angle>.44 && backlash<.02)
const periods=locks.slice(2).map((e,i)=>e-locks[i+1])
assert(Math.max(...periods)-Math.min(...periods)<.04)
const slow=new Mechanism(.7)
slow.runUntil(38)
assert(-slow.wheel.q<-.8*wet.wheel.q)
const replay=new Mechanism()
for(let i=0;i<=38;i+=.25)replay.runUntil(i)
assert.equal(wet.ticks,Math.round(38/h))
for(const [i,b] of wet.bodies.entries())assert.equal(b.q,replay.bodies[i].q)
console.log('Dry run stationary. Steps in 38 s at reduced and normal flow',Math.round(-slow.wheel.q/pitch),locks.length)
console.log('Steady step range (s)',Math.min(...periods).toFixed(4),Math.max(...periods).toFixed(4))
console.log('Max gear error (rad)',backlash.toFixed(7),'Bell strikes',strikes.length)

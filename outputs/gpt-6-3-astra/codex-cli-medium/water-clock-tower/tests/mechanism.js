import assert from 'node:assert/strict'
import { Clockwork, pitch } from '../src/physics.js'

// Run without scene, transport, camera, or any wall clock.
const strikes=[], steps=[]
let tilt=0,lift=0
const engine=new Clockwork(event=>{
 if(event==='tick') steps.push(engine.t)
 if(event==='gong') strikes.push({step:engine.count,seconds:engine.t-.95})
})
while(engine.t<32.45){
 engine.step()
 assert(engine.drops.length<256)
 assert(engine.q>=engine.count*pitch-1e-5)
 assert(engine.q<(1+engine.count)*pitch)
 assert(engine.a>=-1e-6&&engine.a<=.461)
 tilt=Math.max(tilt,engine.a)
 lift=Math.max(lift,engine.arm)
}
assert(tilt>.33&&lift>.55)
assert.deepEqual(strikes.map(e=>e.step),[2,8,14])
assert(steps.every((v,i)=>!i||Math.abs(v-steps[i-1]-1.86)<.04))
console.log('Bell strikes',strikes)

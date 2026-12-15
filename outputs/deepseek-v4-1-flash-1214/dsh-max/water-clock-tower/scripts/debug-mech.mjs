import { Mechanism, CFG } from '../src/sim/Mechanism.js';
const m = await Mechanism.create();
console.log('mass f0', m.followers[0].mass(), 'mass cam', m.cam.mass(), 'wheel', m.wheel.mass(), 'lever', m.lever.mass(), 'latch', m.latch.mass(), 'lift', m.lift.mass());
const p = m.followers[0].translation();
// test force on f0
for (let i=0;i<12;i++) { m.followers[0].resetForces(false); m.followers[0].addForce({x:0,y:0,z:60}, true); m.world.step(); if(i%3===0) console.log('f0 force step',i,'z',m.followers[0].translation().z.toFixed(3), 'ext', (m.followers[0].translation().z-CFG.report.restZ).toFixed(3)); }

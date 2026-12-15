import RAPIER from '@dimforge/rapier3d-compat';
import { Mechanism, CFG, GROUP } from '../src/sim/Mechanism.js';
const m = await Mechanism.create();
console.log('joints count', m.world.impulseJoints.len());
m.world.impulseJoints.forEach(j => {});
// print contact pairs for follower 0 collider
const f0=m.followers[0]; const c0=f0.collider(0);
let pairs=0; m.world.contactPairsWith(c0, (other)=>{ pairs++; console.log('contact with collider', other.handle, 'parent', other.parent()?.handle, 'cam handle', m.cam.handle, 'pos', other.translation()); });
console.log('contacts initial', pairs);
// apply force after 2 steps
for(let i=0;i<4;i++){ m.world.step(); }
pairs=0; m.world.contactPairsWith(c0, (other)=>{ pairs++; }); console.log('contacts after 4 steps', pairs);
for(let i=0;i<24;i++){ f0.resetForces(false); f0.addForce({x:0,y:0,z:100},true); m.world.step(); }
console.log('after push ext', (f0.translation().z-CFG.report.restZ).toFixed(3), 'cam ang', (2*Math.atan2(m.cam.rotation().y, m.cam.rotation().w)*180/Math.PI).toFixed(1));
// try removing arm joint? list joint info from f0 colliders? instead check linvel
console.log('f0 pos', f0.translation(), 'linvel', f0.linvel());

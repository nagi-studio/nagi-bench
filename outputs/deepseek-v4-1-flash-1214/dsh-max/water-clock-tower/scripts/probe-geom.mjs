import RAPIER from '@dimforge/rapier3d-compat';
import { CFG } from '../src/sim/Mechanism.js';
const vec=(x,y,z)=>({x,y,z});
const qAxis=(axis,angle)=>{const s=Math.sin(angle/2);return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)};};
await RAPIER.init();
const world=new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep=1/120;
const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
const W=CFG.wheel,L=CFG.lever, DEG=Math.PI/180;
const wheel=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...W.center).setRotation(qAxis([0,0,1],W.initialAngle))
 .setAdditionalMassProperties(20,vec(0,0,0),vec(10,10,30),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(0.12));
for(let j=0;j<36;j++){const a=j*W.stepAngle; world.createCollider(RAPIER.ColliderDesc.ball(W.pegSize).setTranslation(Math.cos(a)*W.pegRadius,Math.sin(a)*W.pegRadius,0).setDensity(0).setFriction(.02).setCollisionGroups((1<<16)|3),wheel);}
world.createImpulseJoint(RAPIER.JointData.revolute(vec(...W.center),vec(0,0,0),vec(0,0,1)),anchor,wheel,true);
const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...L.pivot)
 .setAdditionalMassProperties(6.2,vec(1.28,0,0),vec(0.2,0.4,1.6),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(0.5));
world.createCollider(RAPIER.ColliderDesc.ball(.06).setTranslation(.35,-.36,0).setDensity(0).setFriction(.01).setCollisionGroups((2<<16)|3),lever);
const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(...L.pivot),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(-0.08,0.65);
wheel.recomputeMassPropertiesFromColliders(); lever.recomputeMassPropertiesFromColliders();
console.log('wheel mass',wheel.mass(),'pi',wheel.principalInertia(),'com',wheel.worldCom());
console.log('lever mass',lever.mass(),'pi',lever.principalInertia(),'com',lever.worldCom());
let theta=W.initialAngle;
for(let i=0;i<120*2;i++){
  const t=(i+1)/120;
  wheel.resetForces(false); wheel.resetTorques(false); lever.resetTorques(false);
  // temporarily no water force first 0.03s? use fill 0.29
  let fill=0.29; if (i>20) fill=0.29+1.55*t; fill=Math.min(1,fill);
  const a=theta+5*W.stepAngle; const px=W.center[0]+Math.cos(a)*W.bucketRadius, py=W.center[1]+Math.sin(a)*W.bucketRadius;
  if (i>=20) wheel.addForceAtPoint(vec(0,-250*fill,0),vec(px,py,W.center[2]),true);
  world.step();
  theta += wheel.angvel().z/120;
  const ql=lever.rotation(); const la=2*Math.atan2(ql.z,ql.w);
  if (i<50 || i%10===0) {
    const contacts=world.contactPairsWith(wheel.collider(0), c=>{});
    console.log(`i=${i} t=${t.toFixed(3)} wdot=${wheel.angvel().z.toFixed(4)} theta=${(theta/DEG).toFixed(2)} lever=${(la/DEG).toFixed(2)} ldot=${lever.angvel().z.toFixed(3)} comX=${lever.worldCom().x.toFixed(3)}`);
  }
}

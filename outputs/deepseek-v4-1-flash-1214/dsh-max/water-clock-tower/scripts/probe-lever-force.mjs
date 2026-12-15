import RAPIER from '@dimforge/rapier3d-compat';
const vec=(x,y,z)=>({x,y,z}); const qAxis=(axis,angle)=>{const s=Math.sin(angle/2);return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)};};
await RAPIER.init();
const world=new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep=1/120;
const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
// fixed wheel pegs
const wheel=world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(-2.15,3.0,-0.25).setRotation(qAxis([0,0,1],-5*Math.PI/180)));
for(let j=0;j<36;j++){const a=j*10*Math.PI/180; world.createCollider(RAPIER.ColliderDesc.ball(.07).setTranslation(Math.cos(a)*1.6,Math.sin(a)*1.6,0).setFriction(.01).setCollisionGroups((1<<16)|3),wheel);}
const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-2.5,5.02,-.25).setRotation(qAxis([0,0,1],-0.045))
 .setAdditionalMassProperties(6.2,vec(1.28,0,0),vec(.2,.4,1.6),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(0.5));
world.createCollider(RAPIER.ColliderDesc.ball(.06).setTranslation(.35,-.36,0).setFriction(.01).setCollisionGroups((2<<16)|3),lever);
const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(-2.5,5.02,-.25),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(-0.10,0.65);
lever.recomputeMassPropertiesFromColliders();
const F=Number(process.argv[2]??50);
for(let i=0;i<240;i++){
  lever.resetForces(false);
  const q=lever.rotation(); const ang=2*Math.atan2(q.z,q.w);
  // world hook point: rotate local (.35,-.36)
  const lx=.35, ly=-.36; const px=-2.5+lx*Math.cos(ang)-ly*Math.sin(ang), py=5.02+lx*Math.sin(ang)+ly*Math.cos(ang);
  lever.addForceAtPoint(vec(F,0,0),vec(px,py,-.25),true);
  world.step();
  if(i%12===0) { const qq=lever.rotation(); console.log(`t=${((i+1)/120).toFixed(2)} ang=${(2*Math.atan2(qq.z,qq.w)*180/Math.PI).toFixed(2)} ldot=${lever.angvel().z.toFixed(2)} F=${F}`); }
}

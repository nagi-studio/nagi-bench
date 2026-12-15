import RAPIER from '@dimforge/rapier3d-compat';
const vec=(x,y,z)=>({x,y,z}); const qAxis=(axis,angle)=>{const s=Math.sin(angle/2);return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)};};
await RAPIER.init();
for (const F of [40, 80, 120, 160]) {
  const world=new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep=1/120;
  const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-2.5,5.02,-.25).setRotation(qAxis([0,0,1],-0.045))
   .setAdditionalMassProperties(6.2,vec(1.28,0,0),vec(.2,.4,1.6),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(0.5));
  lever.recomputeMassPropertiesFromColliders();
  const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(-2.5,5.02,-.25),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(-0.10,0.65);
  if (F===40) console.log('mass',lever.mass(),'com',JSON.stringify(lever.worldCom()),'pi',JSON.stringify(lever.principalInertia()));
  let maxAng=-99;
  for(let i=0;i<240;i++){
    lever.resetForces(false);
    const q=lever.rotation(); const ang=2*Math.atan2(q.z,q.w);
    const lx=.35, ly=-.36; const px=-2.5+lx*Math.cos(ang)-ly*Math.sin(ang), py=5.02+lx*Math.sin(ang)+ly*Math.cos(ang);
    lever.addForceAtPoint(vec(F,0,0),vec(px,py,-.25),true);
    world.step();
    const qq=lever.rotation(); const aa=2*Math.atan2(qq.z,qq.w); if(aa>maxAng)maxAng=aa;
    if(i===119||i===239) console.log(`F=${F} t=${((i+1)/120).toFixed(1)} ang=${(aa*180/Math.PI).toFixed(2)} max=${(maxAng*180/Math.PI).toFixed(1)}`);
  }
}

import RAPIER from '@dimforge/rapier3d-compat';
const vec=(x,y,z)=>({x,y,z}); const qAxis=(axis,angle)=>{const s=Math.sin(angle/2);return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)};};
await RAPIER.init();
for (const [F, lims, l0] of [[0,[-.5,.8],-.2],[40,[-.5,.8],-.2],[100,[-.5,.8],-.2],[200,[-.5,.8],-.2],[40,[-.1,.65],-.2]]) {
  const world=new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep=1/120;
  const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-2.5,5.02,-.25).setRotation(qAxis([0,0,1],l0))
   .setAdditionalMassProperties(6.2,vec(1.28,0,0),vec(.2,.4,1.6),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(0.5));
  lever.recomputeMassPropertiesFromColliders();
  const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(-2.5,5.02,-.25),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(lims[0],lims[1]);
  let ang=0; const trace=[];
  for(let i=0;i<120;i++){
    lever.resetForces(false); lever.resetTorques(false);
    const q=lever.rotation(); ang=2*Math.atan2(q.z,q.w);
    const lx=.35, ly=-.36; const px=-2.5+lx*Math.cos(ang)-ly*Math.sin(ang), py=5.02+lx*Math.sin(ang)+ly*Math.cos(ang);
    if(F) lever.addForceAtPoint(vec(F,0,0),vec(px,py,-.25),true);
    world.step();
    if(i%12===0||i===119){ const qq=lever.rotation(); trace.push(`${((i+1)/120).toFixed(2)}:${(2*Math.atan2(qq.z,qq.w)*180/Math.PI).toFixed(1)}`); }
  }
  console.log(`F=${F} lims=${lims} l0=${l0} trace`, trace.join(' '));
}

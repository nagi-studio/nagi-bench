import RAPIER from '@dimforge/rapier3d-compat';
await RAPIER.init();
for (const [axis,lims,F] of [[[0,0,1],[0,0.31],60],[[0,0,1],[-0.31,0],60],[[0,0,1],[0,0.31],-60],[[0,0,-1],[0,0.31],60]]) {
  const world=new RAPIER.World({x:0,y:0,z:0}); world.timestep=1/120;
  const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const body=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(0,0,1.389).lockRotations().setCanSleep(false).setAdditionalMass(2.2));
  body.recomputeMassPropertiesFromColliders();
  const jd=RAPIER.JointData.prismatic({x:0,y:0,z:1.389},{x:0,y:0,z:0}, {x:axis[0],y:axis[1],z:axis[2]});
  const j=world.createImpulseJoint(jd,anchor,body,true); j.setLimits(lims[0],lims[1]);
  for(let i=0;i<24;i++){ body.resetForces(false); body.addForce({x:0,y:0,z:F},true); world.step(); }
  console.log('axis',axis,'lims',lims,'F',F,'-> z',body.translation().z.toFixed(4));
}
// now with prismatic + revolute arm
{
  const world=new RAPIER.World({x:0,y:0,z:0}); world.timestep=1/120;
  const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const body=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(0,0,1.389).lockRotations().setCanSleep(false).setAdditionalMass(2.2));
  body.recomputeMassPropertiesFromColliders();
  const arm=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-0.2,0.1,1.439).setGravityScale(0).setCanSleep(false).setAdditionalMassProperties(.22,{x:.1,y:0,z:0},{x:.008,y:.008,z:.04},{x:0,y:0,z:0,w:1}));
  arm.recomputeMassPropertiesFromColliders();
  const j=world.createImpulseJoint(RAPIER.JointData.prismatic({x:0,y:0,z:1.389},{x:0,y:0,z:0},{x:0,y:0,z:1}),anchor,body,true); j.setLimits(0,0.31);
  const aj=world.createImpulseJoint(RAPIER.JointData.revolute({x:-0.2,y:0.1,z:0.05},{x:0,y:0,z:0},{x:0,y:0,z:1}),body,arm,true); aj.setLimits(-1.3,1.3);
  for(let i=0;i<24;i++){ body.resetForces(false); body.addForce({x:0,y:0,z:60},true); world.step(); }
  console.log('with arm -> follower z',(body.translation().z-1.389).toFixed(4),'arm z',(arm.translation().z-1.389).toFixed(4));
}

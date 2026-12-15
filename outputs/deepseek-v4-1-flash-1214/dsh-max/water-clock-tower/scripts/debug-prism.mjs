import RAPIER from '@dimforge/rapier3d-compat';
await RAPIER.init();
for (const variant of ['prism_only','prism_enabled','prism_nolock','prism_fixedRotDesc']) {
  const world=new RAPIER.World({x:0,y:0,z:0}); world.timestep=1/120;
  const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  let desc=RAPIER.RigidBodyDesc.dynamic().setTranslation(-1.909,6.006,-.25).setCanSleep(false).setAdditionalMassProperties(.2,{x:0,y:0,z:0},{x:1,y:1,z:1},{x:0,y:0,z:0,w:1});
  if(variant==='prism_enabled') desc=desc.enabledTranslations(false,true,false).lockRotations();
  if(variant==='prism_nolock') desc=desc.lockRotations();
  if(variant==='prism_fixedRotDesc') desc=desc.lockRotations();
  const body=world.createRigidBody(desc);
  if(variant==='prism_fixedRotDesc') world.createCollider(RAPIER.ColliderDesc.ball(.01).setDensity(0).setCollisionGroups(0),body);
  body.recomputeMassPropertiesFromColliders();
  const jd=RAPIER.JointData.prismatic({x:-1.909,y:6.006,z:-.25},{x:0,y:0,z:0},{x:0,y:1,z:0});
  const j=world.createImpulseJoint(jd,anchor,body,true); j.setLimits(-0.24,0.01);
  for(let i=0;i<24;i++){ body.resetForces(false); body.addForce({x:0,y:-50,z:0},true); world.step(); }
  console.log(variant,'mass',body.mass().toFixed(2),'y',body.translation().y.toFixed(4),'x',body.translation().x.toFixed(3),'z',body.translation().z.toFixed(3));
}

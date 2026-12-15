import RAPIER from '@dimforge/rapier3d-compat';
await RAPIER.init();
for (const mode of ['com','origin','bodyorigin']) {
  const world=new RAPIER.World({x:0,y:0,z:0}); world.timestep=1/120;
  const body=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-2.5,5.02,-.25).setAdditionalMassProperties(6.2,{x:1.28,y:0,z:0},{x:.2,y:.4,z:1.6},{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(0));
  world.createCollider(RAPIER.ColliderDesc.ball(0.01).setDensity(0).setCollisionGroups(0), body); body.recomputeMassPropertiesFromColliders();
  const com=body.worldCom();
  let point = mode==='com' ? com : mode==='origin' ? {x:0,y:0,z:0} : {x:-2.5,y:5.02,z:-.25};
  body.addForceAtPoint({x:10,y:0,z:0}, point, true);
  world.step();
  console.log(mode, 'com', com, 'linvel', body.linvel().x.toFixed(5), 'angvel.z', body.angvel().z.toFixed(5));
}

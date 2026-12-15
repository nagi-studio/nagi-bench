import RAPIER from '@dimforge/rapier3d-compat';
await RAPIER.init();
const world = new RAPIER.World({x:0,y:-9.81,z:0});
function mk(label, colliderDens, fn) {
  const body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-2.5,5.02,-0.25).setCanSleep(false));
  if (colliderDens !== null) world.createCollider(RAPIER.ColliderDesc.ball(0.06).setTranslation(0.35,-0.48,0).setDensity(colliderDens).setCollisionGroups(0x10), body);
  fn(body);
  console.log(label, 'mass', body.mass().toFixed(4), 'com', JSON.stringify(body.worldCom()), 'pi', JSON.stringify(body.principalInertia()));
}
mk('zero+addMass', 0, b=>b.setAdditionalMass(5,true));
mk('one+addMass', 1, b=>b.setAdditionalMass(5,true));
mk('zero+addProps', 0, b=>{b.setAdditionalMassProperties(5,{x:1.28,y:0,z:0},{x:0.2,y:0.4,z:1.6},{x:0,y:0,z:0,w:1}, true);});
mk('one+addProps', 1, b=>{b.setAdditionalMassProperties(5,{x:1.28,y:0,z:0},{x:0.2,y:0.4,z:1.6},{x:0,y:0,z:0,w:1}, true);});
mk('noCollider+addProps', null, b=>{b.setAdditionalMassProperties(5,{x:1.28,y:0,z:0},{x:0.2,y:0.4,z:1.6},{x:0,y:0,z:0,w:1}, true);});
mk('noCollider+addMass', null, b=>{b.setAdditionalMass(5,true);});

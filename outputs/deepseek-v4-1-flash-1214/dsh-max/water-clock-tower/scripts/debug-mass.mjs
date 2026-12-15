import RAPIER from '@dimforge/rapier3d-compat';
await RAPIER.init();
const world = new RAPIER.World({x:0,y:-9.81,z:0});
const anchor = world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
function test(order) {
  const desc = RAPIER.RigidBodyDesc.dynamic().setTranslation(-2.5,5.02,-0.25).setAngularDamping(0.5).setCanSleep(false);
  if (order===1) desc.setAdditionalMassProperties(6.2,{x:1.28,y:0,z:0},{x:0.2,y:0.4,z:1.6},{x:0,y:0,z:0,w:1});
  const body = world.createRigidBody(desc);
  world.createCollider(RAPIER.ColliderDesc.ball(0.06).setTranslation(0.35,-0.48,0).setDensity(0).setCollisionGroups(0), body);
  if (order===2) body.setAdditionalMassProperties(6.2,{x:1.28,y:0,z:0},{x:0.2,y:0.4,z:1.6},{x:0,y:0,z:0,w:1}, true);
  if (order===3) { body.setAdditionalMass(6.2, true); body.setAdditionalMassProperties(6.2,{x:1.28,y:0,z:0},{x:0.2,y:0.4,z:1.6},{x:0,y:0,z:0,w:1}, true); }
  const jd = RAPIER.JointData.revolute({x:-2.5,y:5.02,z:-0.25},{x:0,y:0,z:0},{x:0,y:0,z:1});
  const j = world.createImpulseJoint(jd, anchor, body, true);
  j.setLimits(-0.10, 0.30);
  console.log('order', order, 'mass', body.mass().toFixed(3), 'com', JSON.stringify(body.worldCom()), 'wI', JSON.stringify(body.principalInertia()), 'limits', j.limitsEnabled(), j.limitsMin(), j.limitsMax());
  for (let i=0;i<80;i++) world.step();
  const q=body.rotation(); console.log('  after .67s angle(deg)', (2*Math.atan2(q.z,q.w)*180/Math.PI).toFixed(2), 'wz', body.angvel().z.toFixed(2));
}
test(1); test(2); test(3);
// free lever with setAdditionalMass after colliders
const b = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-2.5,5.02,-0.25).setCanSleep(false));
world.createCollider(RAPIER.ColliderDesc.ball(0.06).setTranslation(0.35,-0.48,0).setDensity(0).setCollisionGroups(0), b);
b.setAdditionalMassProperties(6.2,{x:1.28,y:0,z:0},{x:0.2,y:0.4,z:1.6},{x:0,y:0,z:0,w:1}, true);
console.log('free mass', b.mass(), 'com', b.worldCom());

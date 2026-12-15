import RAPIER from '@dimforge/rapier3d-compat';
await RAPIER.init();
const world = new RAPIER.World({x:0,y:-9.81,z:0});
const anchor = world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
for (const dens of [1e-6, 0.001, 0.01, 1]) {
  const desc = RAPIER.RigidBodyDesc.dynamic().setTranslation(-2.5,5.02,-0.25).setAngularDamping(0.5).setCanSleep(false)
    .setAdditionalMassProperties(6.2,{x:1.28,y:0,z:0},{x:0.2,y:0.4,z:1.6},{x:0,y:0,z:0,w:1});
  const body = world.createRigidBody(desc);
  world.createCollider(RAPIER.ColliderDesc.ball(0.06).setTranslation(0.35,-0.48,0).setDensity(dens).setCollisionGroups(0x10), body);
  const jd = RAPIER.JointData.revolute({x:-2.5,y:5.02,z:-0.25},{x:0,y:0,z:0},{x:0,y:0,z:1});
  const j = world.createImpulseJoint(jd, anchor, body, true); j.setLimits(-0.10, 0.30);
  console.log('dens', dens, 'mass', body.mass().toFixed(4), 'com', JSON.stringify(body.worldCom()), 'wI', JSON.stringify(body.principalInertia()));
  for (let i=0;i<80;i++) world.step();
  const q=body.rotation(); console.log('  angle', (2*Math.atan2(q.z,q.w)*180/Math.PI).toFixed(2));
}

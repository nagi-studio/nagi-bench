import RAPIER from '@dimforge/rapier3d-compat';
await RAPIER.init();
const world = new RAPIER.World({x:0,y:-9.81,z:0});
const anchor = world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
const body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-2.5,5.02,-0.25).setCanSleep(false));
world.createCollider(RAPIER.ColliderDesc.ball(0.06).setTranslation(0.35,-0.48,0).setDensity(0).setCollisionGroups(0x10), body);
body.setAdditionalMassProperties(6.2,{x:1.28,y:0,z:0},{x:0.2,y:0.4,z:1.6},{x:0,y:0,z:0,w:1}, true);
if (body.recomputeMassPropertiesFromColliders) { body.recomputeMassPropertiesFromColliders(); console.log('recomputed'); }
console.log('mass', body.mass().toFixed(3), 'com', body.worldCom(), 'pi', body.principalInertia());
const jd = RAPIER.JointData.revolute({x:-2.5,y:5.02,z:-0.25},{x:0,y:0,z:0},{x:0,y:0,z:1});
const j = world.createImpulseJoint(jd, anchor, body, true); j.setLimits(-0.1,0.3);
world.timestep = 1/120;
for (let i=0;i<120;i++) { world.step(); if (i%20===0) { const q=body.rotation(); console.log(i, 'ang', (2*Math.atan2(q.z,q.w)*180/Math.PI).toFixed(2), 'mass', body.mass().toFixed(2)); } }

import RAPIER from '@dimforge/rapier3d-compat';
await RAPIER.init();
const world = new RAPIER.World({x:0,y:-9.81,z:0});
world.timestep = 1/120;
const anchor = world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
const body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-2.5,5.02,-0.25)
  .setAdditionalMassProperties(6.2,{x:1.28,y:0,z:0},{x:0.2,y:0.4,z:1.6},{x:0,y:0,z:0,w:1}).setAngularDamping(0.5).setCanSleep(false));
world.createCollider(RAPIER.ColliderDesc.ball(0.06).setTranslation(0.35,-0.48,0).setDensity(0).setCollisionGroups(0), body);
const jd = RAPIER.JointData.revolute({x:-2.5,y:5.02,z:-0.25},{x:0,y:0,z:0},{x:0,y:0,z:1});
console.log('defaults', jd.limitsEnabled, jd.limits);
jd.limitsEnabled = true; jd.limits = [-0.10,0.30];
const j = world.createImpulseJoint(jd, anchor, body, true);
console.log('joint class', j.constructor.name, typeof j.setLimits, j.limitsEnabled?.(), j.limitsMin?.(), j.limitsMax?.());
console.log('mass', body.mass(), 'com', body.worldCom(), 'principalI', body.principalInertia());
for (let i=0;i<10;i++) { world.step(); const q=body.rotation(); console.log(i, 'angle', (2*Math.atan2(q.z,q.w)*180/Math.PI).toFixed(3), 'wz', body.angvel().z.toFixed(3)); }
const world2 = new RAPIER.World({x:0,y:-9.81,z:0});

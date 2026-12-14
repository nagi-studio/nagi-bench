import RAPIER from '@dimforge/rapier3d-compat';
await RAPIER.init();
const world=new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep=1/60;
const p={x:-3.15,y:5.18,z:1.32};
const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(p.x,p.y,p.z));
const body=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(p.x,p.y,p.z).setLinearDamping(.35).setAngularDamping(.55).setCanSleep(false));
world.createCollider(RAPIER.ColliderDesc.cuboid(1.18,.075,.11).setDensity(.75),body);
const joint=world.createImpulseJoint(RAPIER.JointData.revolute({x:0,y:0,z:0},{x:0,y:0,z:0},{x:0,y:0,z:1}),body,anchor,true);
joint.setLimits(.18,.58);
for(let i=0;i<600;i++){
 joint.setMotorMaxForce(3.2); joint.configureMotorPosition(.38,18,3.4); world.step();
 if(i%60===0){const q=body.rotation(); console.log(i/60,2*Math.atan2(q.z,q.w),body.angvel().z,joint.limitsMin(),joint.limitsMax(),joint.limitsEnabled());}
}

import RAPIER from '@dimforge/rapier3d-compat';
await RAPIER.init();
const world = new RAPIER.World({x:0,y:-9.81,z:0});
world.timestep=1/60;
const center={x:-4.1,y:2.6,z:1.25};
const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(center.x,center.y,center.z));
const body=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(center.x,center.y,center.z).setLinearDamping(.4).setAngularDamping(.72).setCanSleep(false));
world.createCollider(RAPIER.ColliderDesc.cylinder(.34,1.62).setRotation({x:Math.SQRT1_2,y:0,z:0,w:Math.SQRT1_2}).setDensity(.34).setFriction(.65),body);
// Paddle contacts are represented by the fluid torque, not unstable compound colliders.
const joint=world.createImpulseJoint(RAPIER.JointData.revolute({x:0,y:0,z:0},{x:0,y:0,z:0},{x:0,y:0,z:1}),body,anchor,true);
world.createCollider(RAPIER.ColliderDesc.cuboid(30,.25,30).setTranslation(0,-.25,0));
world.createCollider(RAPIER.ColliderDesc.cuboid(1.55,.18,1).setTranslation(-4.1,.7,1.25));
const drops=[];
for(let i=0;i<22;i++){
 const b=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-5.08+Math.sin(i*4.1)*.035,4.85-(i%7)*.13,1.25+Math.cos(i*2.7)*.045).setCcdEnabled(true).setLinearDamping(.02).setCanSleep(false));
 world.createCollider(RAPIER.ColliderDesc.ball(.058).setDensity(1.4).setRestitution(.08).setFriction(.15).setSensor(true),b);
 drops.push({b,age:i*.09});
}
for(let i=0;i<1800;i++){
 joint.configureMotorVelocity(-1.1,.6);
 world.step();
 for(let j=0;j<drops.length;j++){
  const d=drops[j]; d.age+=1/60; const p=d.b.translation();
  if(p.y<.82||p.x>-.2||d.age>2.2){d.b.setTranslation({x:-5.08,y:4.88,z:1.25},true);d.b.setLinvel({x:0,y:-.45,z:0},true);d.age=0;}
 }
 if(i%60===0){const q=body.rotation();console.log(i/60,2*Math.atan2(q.z,q.w),body.angvel().z)}
}

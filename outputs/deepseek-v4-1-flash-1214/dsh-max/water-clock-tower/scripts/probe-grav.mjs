import RAPIER from '@dimforge/rapier3d-compat';
const vec=(x,y,z)=>({x,y,z}); const qAxis=(axis,angle)=>{const s=Math.sin(angle/2);return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)};};
await RAPIER.init();
for (const withCol of [false, true]) {
  const world=new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep=1/120;
  const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-2.5,5.02,-.25).setRotation(qAxis([0,0,1],-0.045))
   .setAdditionalMassProperties(6.2,vec(1.28,0,0),vec(.2,.4,1.6),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(0.5));
  if (withCol) world.createCollider(RAPIER.ColliderDesc.ball(0.06).setDensity(0).setCollisionGroups(0), lever);
  lever.recomputeMassPropertiesFromColliders();
  world.createImpulseJoint(RAPIER.JointData.revolute(vec(-2.5,5.02,-.25),vec(0,0,0),vec(0,0,1)),anchor,lever,true).setLimits(-0.5,0.8);
  console.log('withCol', withCol, 'mass', lever.mass(), 'gravityScale', lever.gravityScale?.());
  for (let i=0;i<24;i++) world.step();
  const q=lever.rotation(); console.log('  after .2s ang', (2*Math.atan2(q.z,q.w)*180/Math.PI).toFixed(2), 'angvel', lever.angvel().z.toFixed(2), 'comY', lever.worldCom().y.toFixed(3));
}

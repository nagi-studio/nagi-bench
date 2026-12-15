import RAPIER from '@dimforge/rapier3d-compat';
const vec=(x,y,z)=>({x,y,z}); const qAxis=(axis,angle)=>{const s=Math.sin(angle/2);return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)};};
const rot=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return [x*c-y*s,x*s+y*c];};
await RAPIER.init();
for (const lims of [[-0.24,0.01], [-0.3,0.3], null]) {
  const world=new RAPIER.World({x:0,y:0,z:0}); world.timestep=1/120;
  const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const P_L=[-2.5,5.02,-.25], phi0=-0.06, xc=-1.909, rA=.45, aA=140*Math.PI/180, l=1.14;
  const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...P_L).setRotation(qAxis([0,0,1],phi0)).setCanSleep(false)
    .setAdditionalMassProperties(5,vec(0,0,0),vec(1,1,1),{x:0,y:0,z:0,w:1}));
  const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(...P_L),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(-0.06,0.27);
  const Alocal=[rA*Math.cos(aA),rA*Math.sin(aA)]; const A0r=rot(Alocal[0],Alocal[1],phi0); const A0=[P_L[0]+A0r[0],P_L[1]+A0r[1]];
  const dx0=xc-A0[0]; const B0y=A0[1]+Math.sqrt(l*l-dx0*dx0);
  const slider=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(xc,B0y,-.25).enabledTranslations(false,true,false).lockRotations().setCanSleep(false)
    .setAdditionalMassProperties(.05,vec(0,0,0),vec(.002,.002,.008),{x:0,y:0,z:0,w:1}).setGravityScale(0).setLinearDamping(2));
  const sj=RAPIER.JointData.prismatic(vec(xc,B0y,-.25),vec(0,0,0),vec(0,1,0));
  const sjoint=world.createImpulseJoint(sj,anchor,slider,true); if(lims) sjoint.setLimits(lims[0],lims[1]);
  const len=Math.hypot(xc-A0[0],B0y-A0[1]), ang=Math.atan2(B0y-A0[1],xc-A0[0]);
  const rod=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation((A0[0]+xc)/2,(A0[1]+B0y)/2,-.25).setRotation(qAxis([0,0,1],ang)).setCanSleep(false)
    .setAdditionalMassProperties(.05,vec(0,0,0),vec(.002,.002,.01),{x:0,y:0,z:0,w:1}));
  world.createImpulseJoint(RAPIER.JointData.revolute(vec(Alocal[0],Alocal[1],0),vec(-len/2,0,0),vec(0,0,1)),lever,rod,true);
  world.createImpulseJoint(RAPIER.JointData.revolute(vec(len/2,0,0),vec(0,0,0),vec(0,0,1)),rod,slider,true);
  for (const b of [lever,slider,rod]) b.recomputeMassPropertiesFromColliders();
  console.log('lims',lims,'B0y',B0y.toFixed(3),'len',len.toFixed(3),'A0',A0.map(v=>v.toFixed(2)));
  for(let i=0;i<240;i++){
    lever.resetTorques(false); lever.applyTorqueImpulse(vec(0,0,2*(1/120)),true);
    world.step();
    if(i%30===0||i===239){ const q=lever.rotation(); console.log(` i=${i} t=${((i+1)/120).toFixed(2)} lev=${(2*Math.atan2(q.z,q.w)*180/Math.PI).toFixed(1)} sliderY=${slider.translation().y.toFixed(3)} (rel ${(slider.translation().y-B0y).toFixed(3)})`); }
  }
}

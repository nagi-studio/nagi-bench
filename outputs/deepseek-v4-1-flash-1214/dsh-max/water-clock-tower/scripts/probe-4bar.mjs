import RAPIER from '@dimforge/rapier3d-compat';
const DEG=Math.PI/180; const vec=(x,y,z)=>({x,y,z});
const qAxis=(axis,angle)=>{const s=Math.sin(angle/2);return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)};};
const rot=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return [x*c-y*s,x*s+y*c];};
await RAPIER.init();
function run(opt={}) {
  const world=new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep=1/120;
  const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const O=[-2.15,3.0,-0.25], R=1.60, step=10*DEG, init=-5*DEG;
  const wheel=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...O).setRotation(qAxis([0,0,1],init))
   .setAdditionalMassProperties(20,vec(0,0,0),vec(opt.I??30,opt.I??30,opt.I??30),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.wdamp??0.2).setLinearDamping(.4));
  for(let j=0;j<36;j++){const a=j*step; world.createCollider(RAPIER.ColliderDesc.ball(.05).setTranslation(Math.cos(a)*R,Math.sin(a)*R,0).setDensity(0).setFriction(.01).setCollisionGroups((1<<16)|3),wheel);}
  world.createImpulseJoint(RAPIER.JointData.revolute(vec(...O),vec(0,0,0),vec(0,0,1)),anchor,wheel,true);
  // L rocker
  const P_L=[-2.5,5.02,-0.25], phi0=-0.06, phi1=opt.phi1??0.24, m=opt.m??6.0, Lc=1.28;
  const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...P_L).setRotation(qAxis([0,0,1],phi0))
   .setAdditionalMassProperties(m,vec(Lc,0,0),vec(0.2,0.4,opt.lI??1.8),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.ldamp??0.5));
  const hook=[0.35,-0.36];
  world.createCollider(RAPIER.ColliderDesc.ball(.06).setTranslation(hook[0],hook[1],0).setDensity(0).setFriction(.01).setCollisionGroups((2<<16)|3),lever);
  const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(...P_L),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(-0.08, opt.lmax??0.30);
  // C latch
  const P_C=[-1.38,5.08,-0.25], alpha=opt.alpha??0.38;
  const c0=-alpha;
  const latch=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...P_C).setRotation(qAxis([0,0,1],c0))
   .setAdditionalMassProperties(.5,vec(-.1,-.1,0),vec(0.02,0.02,0.12),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(0.3));
  world.createCollider(RAPIER.ColliderDesc.ball(.06).setTranslation(-0.482,-0.445,0).setDensity(0).setFriction(.01).setCollisionGroups((2<<16)|3),latch);
  const cj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(...P_C),vec(0,0,0),vec(0,0,1)),anchor,latch,true); cj.setLimits(-alpha-0.08, 0.08);
  // rod geometry
  const aA=opt.aA??60, rA=opt.rA??0.5, aB=opt.aB??100, rB=opt.rB??0.375;
  const Alocal=[rA*Math.cos(aA*DEG), rA*Math.sin(aA*DEG)];
  const AlocL0=rot(Alocal[0],Alocal[1],phi0);
  const A0=[P_L[0]+AlocL0[0], P_L[1]+AlocL0[1], -0.25];
  const Blocal=[rB*Math.cos(aB*DEG), rB*Math.sin(aB*DEG)];
  const BlocC0=rot(Blocal[0],Blocal[1],c0);
  const B0=[P_C[0]+BlocC0[0], P_C[1]+BlocC0[1], -0.25];
  const mid=[(A0[0]+B0[0])/2,(A0[1]+B0[1])/2,-0.25];
  const dx=B0[0]-A0[0], dy=B0[1]-A0[1], len=Math.hypot(dx,dy);
  const ang=Math.atan2(dy,dx);
  const rod=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...mid).setRotation(qAxis([0,0,1],ang)).setCanSleep(false).setAngularDamping(0.2)
    .setAdditionalMassProperties(.3,vec(0,0,0),vec(0.002,0.002,.05),{x:0,y:0,z:0,w:1}));
  const jd1=RAPIER.JointData.revolute(vec(Alocal[0],Alocal[1],0), vec(-len/2,0,0), vec(0,0,1));
  const jd2=RAPIER.JointData.revolute(vec(len/2,0,0), vec(Blocal[0],Blocal[1],0), vec(0,0,1));
  world.createImpulseJoint(jd1, lever, rod, true);
  world.createImpulseJoint(jd2, rod, latch, true);
  for (const b of [wheel,lever,latch,rod]) b.recomputeMassPropertiesFromColliders();
  let theta=init; const fills=Array(36).fill(0); fills[5]=opt.f0??0.05;
  let t=0, lastContactIdx=0, ticks=[], log=[]; const Fw=opt.F??250, fillRate=opt.fillRate??1.55, win=5.1*DEG, spout=45*DEG, drain=opt.drainRate??999;
  for(let i=0;i<120*(opt.seconds??20);i++){
    t+=1/120; wheel.resetForces(false); wheel.resetTorques(false); lever.resetTorques(false); latch.resetTorques(false); rod.resetTorques(false);
    let tor=0;
    for(let j=0;j<36;j++){ if(fills[j]<=0) continue; const a=theta+j*step; const px=O[0]+Math.cos(a)*1.46, py=O[1]+Math.sin(a)*1.46; const F=-Fw*fills[j]; wheel.addForceAtPoint(vec(0,F,0),vec(px,py,O[2]),true); tor+=(px-O[0])*F; }
    world.step();
    theta += wheel.angvel().z/120;
    for(let j=0;j<36;j++){ let a=(theta+j*step)%(2*Math.PI); if(a<0)a+=2*Math.PI; let d=Math.abs(a-spout); if(d>Math.PI)d=2*Math.PI-d; if(d<win) fills[j]=Math.min(1,fills[j]+fillRate/120); else if(fills[j]>0) fills[j]=Math.max(0,fills[j]-drain/120); }
    const idx=Math.floor((init-theta)/step+0.5);
    const ql=lever.rotation(), qc=latch.rotation(); const la=2*Math.atan2(ql.z,ql.w), ca=2*Math.atan2(qc.z,qc.w);
    if(idx>lastContactIdx){
      for(let k=lastContactIdx+1;k<=idx;k++){ ticks.push(t); if(opt.verbose) log.push(`  TICK#${k} t=${t.toFixed(2)} theta=${(theta/DEG).toFixed(2)} lev=${(la/DEG).toFixed(1)} latch=${(ca/DEG).toFixed(1)} wz=${wheel.angvel().z.toFixed(2)} torque=${tor.toFixed(0)} fills=${fills.map((f,j)=>f>.02?j+':'+f.toFixed(2):'').filter(Boolean).join(' ')}`); }
      lastContactIdx=idx;
    }
    if(opt.verbose && i%24===0) log.push(`t=${t.toFixed(2)} th=${(theta/DEG).toFixed(2)} wz=${wheel.angvel().z.toFixed(2)} lev=${(la/DEG).toFixed(1)} latch=${(ca/DEG).toFixed(1)} tor=${tor.toFixed(0)} fills=${fills.map((f,j)=>f>.02?j+':'+f.toFixed(2):'').filter(Boolean).join(' ')}`);
  }
  const gaps=ticks.slice(1).map((v,i)=>v-ticks[i]);
  const mean=gaps.reduce((a,b)=>a+b,0)/(gaps.length||1);
  const sd=Math.sqrt(gaps.reduce((a,b)=>a+(b-mean)**2,0)/(gaps.length||1));
  return {ticks:ticks.length, mean, sd, min:Math.min(...gaps), max:Math.max(...gaps), first:ticks[0], gaps, log, finalTheta:theta/DEG};
}
const v=run({verbose:true,m:6.0,seconds:7,show:100}); console.log(v.log.slice(0,60).join('\n')); console.log('first run:',v.ticks,v.mean.toFixed(2),v.sd.toFixed(2),v.gaps.slice(0,10).map(g=>g.toFixed(2)).join(','),'final',v.finalTheta.toFixed(2));
console.log('--- scan');
for (const I of [25,45,80]) for (const wd of [0.15,0.4,0.8]) for (const m of [5.4,5.8,6.2,6.6]) {
  const r=run({I,wdamp:wd,m,seconds:20});
  console.log(`I=${I} wd=${wd} m=${m} ticks=${r.ticks} mean=${r.mean.toFixed(2)} sd=${r.sd.toFixed(2)} min=${r.min.toFixed(2)} max=${r.max.toFixed(2)} first=${r.first?.toFixed(2)} final=${r.finalTheta.toFixed(1)} gaps=${r.gaps.slice(0,6).map(g=>g.toFixed(2)).join(',')}`);
}

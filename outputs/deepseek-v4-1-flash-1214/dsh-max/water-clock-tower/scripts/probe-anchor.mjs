import RAPIER from '@dimforge/rapier3d-compat';
const DEG=Math.PI/180; const vec=(x,y,z)=>({x,y,z});
const qAxis=(axis,angle)=>{const s=Math.sin(angle/2);return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)};};
await RAPIER.init();
function run(opt={}) {
  const world=new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep=1/120;
  const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const O=[-2.15,3.0,-0.25], R=1.60, step=10*DEG, init=-5*DEG;
  const wheel=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...O).setRotation(qAxis([0,0,1],init))
   .setAdditionalMassProperties(opt.wm??20,vec(0,0,0),vec(opt.I??30,opt.I??30,opt.I??30),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.wdamp??0.2).setLinearDamping(.4));
  for(let j=0;j<36;j++){const a=j*step; world.createCollider(RAPIER.ColliderDesc.ball(.05).setTranslation(Math.cos(a)*R,Math.sin(a)*R,0).setDensity(0).setFriction(opt.pf??0.01).setCollisionGroups((1<<16)|3),wheel);}
  world.createImpulseJoint(RAPIER.JointData.revolute(vec(...O),vec(0,0,0),vec(0,0,1)),anchor,wheel,true);
  const P=[-2.15,5.35,-0.25], DELTA=0.28, m=opt.m??9.0, L=1.28;
  const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...P).setRotation(qAxis([0,0,1],-DELTA))
   .setAdditionalMassProperties(m,vec(L,0,0),vec(0.2,0.4,opt.lI??1.8),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.ldamp??0.6));
  for (const [lx,rr] of [[-0.1375,.035],[0.1375,.035]]) world.createCollider(RAPIER.ColliderDesc.ball(rr).setTranslation(lx,-0.732,0).setDensity(0).setFriction(opt.pf??0.01).setCollisionGroups((2<<16)|3),lever);
  const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(...P),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(-DELTA,DELTA);
  wheel.recomputeMassPropertiesFromColliders(); lever.recomputeMassPropertiesFromColliders();
  let theta=init; const fills=Array(36).fill(0); fills[5]=opt.f0??0.05;
  let t=0, lastIdx=0, ticks=[], log=[]; const Fw=opt.F??250, fillRate=opt.fillRate??1.55, win=5.1*DEG, spout=45*DEG, drain=opt.drainRate??6;
  for(let i=0;i<120*(opt.seconds??16);i++){
    t+=1/120; wheel.resetForces(false); wheel.resetTorques(false); lever.resetTorques(false);
    let tor=0;
    for(let j=0;j<36;j++){ if(fills[j]<=0) continue; const a=theta+j*step; const px=O[0]+Math.cos(a)*1.46, py=O[1]+Math.sin(a)*1.46; const F=-Fw*fills[j]; wheel.addForceAtPoint(vec(0,F,0),vec(px,py,O[2]),true); tor+=(px-O[0])*F; }
    world.step();
    theta += wheel.angvel().z/120;
    for(let j=0;j<36;j++){ let a=(theta+j*step)%(2*Math.PI); if(a<0)a+=2*Math.PI; let d=Math.abs(a-spout); if(d>Math.PI)d=2*Math.PI-d; if(d<win) fills[j]=Math.min(1,fills[j]+fillRate/120); else if(fills[j]>0) fills[j]=Math.max(0,fills[j]-(opt.instant?999:drain)/120); }
    const idx=Math.floor((init-theta)/step+0.5);
    const ql=lever.rotation(); const la=2*Math.atan2(ql.z,ql.w);
    if(idx>lastIdx){
      for(let k=lastIdx+1;k<=idx;k++){ ticks.push(t); if(opt.verbose) log.push(`  TICK#${k} t=${t.toFixed(2)} theta=${(theta/DEG).toFixed(1)} lever=${(la/DEG).toFixed(1)} wz=${wheel.angvel().z.toFixed(2)} torque=${tor.toFixed(0)} fills=${fills.map((f,j)=>f>.02?j+':'+f.toFixed(2):'').filter(Boolean).join(' ')}`); }
      lastIdx=idx;
    }
    if(opt.verbose && i%60===0) log.push(`t=${t.toFixed(1)} th=${(theta/DEG).toFixed(1)} wz=${wheel.angvel().z.toFixed(2)} lev=${(la/DEG).toFixed(1)} torque=${tor.toFixed(0)} fills=${fills.map((f,j)=>f>.02?j+':'+f.toFixed(2):'').filter(Boolean).join(' ')}`);
  }
  const gaps=ticks.slice(1).map((v,i)=>v-ticks[i]);
  const mean=gaps.reduce((a,b)=>a+b,0)/(gaps.length||1);
  const sd=Math.sqrt(gaps.reduce((a,b)=>a+(b-mean)**2,0)/(gaps.length||1));
  console.log(`--- m=${m} I=${opt.I??30} F=${Fw} ticks=${ticks.length} mean=${mean.toFixed(2)} sd=${sd.toFixed(2)} min=${Math.min(...gaps).toFixed(2)} max=${Math.max(...gaps).toFixed(2)} first=${ticks[0]?.toFixed(2)} gaps=${gaps.slice(0,12).map(g=>g.toFixed(2)).join(',')}`);
  if(opt.verbose) console.log(log.slice(0,opt.show??30).join('\n'));
}
run({verbose:true, m:6.2, show:28, seconds:8});
for (const m of [4.5,5.0,5.5,6.0,6.4,6.8,7.2]) for (const dr of [6,30]) run({m, drainRate:dr, seconds:20});

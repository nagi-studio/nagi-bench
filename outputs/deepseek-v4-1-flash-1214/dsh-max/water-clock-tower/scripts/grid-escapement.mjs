import RAPIER from '@dimforge/rapier3d-compat';
import { CFG, DEG, GROUP } from '../src/sim/Mechanism.js';
const vec=(x,y,z)=>({x,y,z});
const qAxis=(axis,angle)=>{const s=Math.sin(angle/2);return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)};};
await RAPIER.init();
function run(opt={}) {
  const world=new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep=1/120;
  const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const W=CFG.wheel,L=CFG.lever;
  const wheel=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...W.center).setRotation(qAxis([0,0,1],W.initialAngle))
   .setAdditionalMassProperties(opt.wm??20,vec(0,0,0),vec(opt.I??30,opt.I??30,opt.I??30),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.wdamp??0.12).setLinearDamping(.4));
  for(let j=0;j<36;j++){const a=j*W.stepAngle; world.createCollider(RAPIER.ColliderDesc.ball(W.pegSize).setTranslation(Math.cos(a)*W.pegRadius,Math.sin(a)*W.pegRadius,0).setDensity(0).setFriction(.01).setCollisionGroups(GROUP.WHEEL),wheel);}
  world.createImpulseJoint(RAPIER.JointData.revolute(vec(...W.center),vec(0,0,0),vec(0,0,1)),anchor,wheel,true);
  const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...L.pivot).setRotation(qAxis([0,0,1],opt.l0??-0.045))
   .setAdditionalMassProperties(opt.m??6,vec(1.28,0,0),vec(0.2,0.4,opt.lI??1.6),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.ldamp??0.8));
  world.createCollider(RAPIER.ColliderDesc.ball(.06).setTranslation(.35,-.36,0).setDensity(0).setFriction(.01).setCollisionGroups(GROUP.LEVER),lever);
  const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(...L.pivot),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(-0.10,opt.maxA??0.30);
  wheel.recomputeMassPropertiesFromColliders(); lever.recomputeMassPropertiesFromColliders();
  let theta=W.initialAngle; const fills=Array(36).fill(0); fills[5]=0.05;
  let t=0, lastIdx=0, ticks=[];
  const Fw=opt.F??250, fillRate=opt.fillRate??1.55, win=5.1*DEG;
  for(let i=0;i<120*(opt.seconds??16);i++){
    t+=1/120; wheel.resetForces(false); wheel.resetTorques(false); lever.resetTorques(false);
    for(let j=0;j<36;j++){ if(fills[j]<=0) continue; const a=theta+j*W.stepAngle; const px=W.center[0]+Math.cos(a)*W.bucketRadius, py=W.center[1]+Math.sin(a)*W.bucketRadius; wheel.addForceAtPoint(vec(0,-Fw*fills[j],0),vec(px,py,W.center[2]),true); }
    world.step();
    theta += wheel.angvel().z/120;
    for(let j=0;j<36;j++){ let a=(theta+j*W.stepAngle)%(2*Math.PI); if(a<0)a+=2*Math.PI; let d=Math.abs(a-W.spoutAngle); if(d>Math.PI)d=2*Math.PI-d; if(d<win) fills[j]=Math.min(1,fills[j]+fillRate/120); else if(fills[j]>0) fills[j]=Math.max(0,fills[j]-(opt.drainRate??999)/120); }
    const idx=Math.floor((W.initialAngle-theta)/W.stepAngle+0.5);
    if(idx>lastIdx){ for(let k=lastIdx+1;k<=idx;k++) ticks.push(t); lastIdx=idx; }
  }
  const gaps=ticks.slice(1).map((v,i)=>v-ticks[i]);
  const mean=gaps.reduce((a,b)=>a+b,0)/(gaps.length||1);
  const sd=Math.sqrt(gaps.reduce((a,b)=>a+(b-mean)**2,0)/(gaps.length||1));
  const minGap=Math.min(...gaps), maxGap=Math.max(...gaps);
  return {ticks:ticks.length, mean, sd, minGap, maxGap, first:ticks[0]};
}
const results=[];
for (const I of [8,20,50,100]) for (const wdamp of [0.1,0.5,1.5]) for (const ldamp of [0.5,2.0,5.0]) for (const m of [5.2,5.6,6.0]) {
  const r=run({I,wdamp,ldamp,m,maxA:0.30,seconds:18});
  const score=Math.abs(r.sd||9) + Math.abs((r.mean||0)-1.1)*0.7 + (r.minGap<0.5?2:0) + (r.ticks<5?5:0);
  results.push({I,wdamp,ldamp,m,...r,score});
}
results.sort((a,b)=>a.score-b.score);
for (const r of results.slice(0,15)) console.log(`I=${r.I} wd=${r.wdamp} ld=${r.ldamp} m=${r.m} ticks=${r.ticks} mean=${r.mean.toFixed(2)} sd=${r.sd.toFixed(2)} min=${r.minGap.toFixed(2)} max=${r.maxGap.toFixed(2)} first=${r.first?.toFixed(2)} score=${r.score.toFixed(2)}`);

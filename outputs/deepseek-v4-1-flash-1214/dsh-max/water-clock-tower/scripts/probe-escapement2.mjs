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
   .setAdditionalMassProperties(20,vec(0,0,0),vec(10,10,opt.I??30),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.wdamp??0.12).setLinearDamping(.4));
  for(let j=0;j<36;j++){const a=j*W.stepAngle; world.createCollider(RAPIER.ColliderDesc.ball(W.pegSize).setTranslation(Math.cos(a)*W.pegRadius,Math.sin(a)*W.pegRadius,0).setDensity(0).setFriction(opt.pf??0.01).setCollisionGroups(GROUP.WHEEL),wheel);}
  world.createImpulseJoint(RAPIER.JointData.revolute(vec(...W.center),vec(0,0,0),vec(0,0,1)),anchor,wheel,true);
  const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...L.pivot).setRotation(qAxis([0,0,1],opt.l0??-0.045))
   .setAdditionalMassProperties(opt.m??6.2,vec(1.28,0,0),vec(0.2,0.4,opt.lI??1.6),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.ldamp??0.8));
  world.createCollider(RAPIER.ColliderDesc.ball(.06).setTranslation(.35,-.36,0).setDensity(0).setFriction(opt.pf??0.01).setCollisionGroups(GROUP.LEVER),lever);
  const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(...L.pivot),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(-0.10,opt.maxA??0.28);
  wheel.recomputeMassPropertiesFromColliders(); lever.recomputeMassPropertiesFromColliders();
  let theta=W.initialAngle; const fills=Array(36).fill(0); fills[5]=0.05;
  let t=0, lastIdx=0, ticks=[], log=[];
  const Fw=opt.F??250, fillRate=opt.fillRate??1.55, drainRate=opt.drainRate??5.5, win=5.1*DEG;
  for(let i=0;i<120*(opt.seconds??14);i++){
    t+=1/120; wheel.resetForces(false); wheel.resetTorques(false); lever.resetTorques(false);
    let totalTorque=0;
    for(let j=0;j<36;j++){ if(fills[j]<=0) continue; const a=theta+j*W.stepAngle; const px=W.center[0]+Math.cos(a)*W.bucketRadius, py=W.center[1]+Math.sin(a)*W.bucketRadius; const F=-Fw*fills[j]; wheel.addForceAtPoint(vec(0,F,0),vec(px,py,W.center[2]),true); totalTorque += (px-W.center[0])*F; }
    world.step();
    theta += wheel.angvel().z/120;
    // fills
    for(let j=0;j<36;j++){ let a=(theta+j*W.stepAngle)%(2*Math.PI); if(a<0)a+=2*Math.PI; let d=Math.abs(a-W.spoutAngle); if(d>Math.PI)d=2*Math.PI-d; if(d<win) fills[j]=Math.min(1,fills[j]+fillRate/120); else if(fills[j]>0) fills[j]=Math.max(0,fills[j]-drainRate/120); }
    const idx=Math.floor((W.initialAngle-theta)/W.stepAngle+0.5);
    if(idx>lastIdx){
      for(let k=lastIdx+1;k<=idx;k++){ ticks.push(t); log.push(`  TICK#${k} t=${t.toFixed(2)} theta=${(theta/DEG).toFixed(1)} lever=${(2*Math.atan2(lever.rotation().z,lever.rotation().w)/DEG).toFixed(1)} wz=${wheel.angvel().z.toFixed(2)} torque=${totalTorque.toFixed(0)} fills=${fills.map((f,j)=>f>.02?j+':'+f.toFixed(2):'').filter(Boolean).join(' ')}`); }
      lastIdx=idx;
    }
    if(i%60===0) log.push(`t=${t.toFixed(1)} th=${(theta/DEG).toFixed(1)} wz=${wheel.angvel().z.toFixed(2)} lev=${(2*Math.atan2(lever.rotation().z,lever.rotation().w)/DEG).toFixed(1)} torque=${totalTorque.toFixed(0)} fills=${fills.map((f,j)=>f>.02?j+':'+f.toFixed(2):'').filter(Boolean).join(' ')}`);
  }
  const gaps = ticks.slice(1,8).map((v,i)=>(v-ticks[i]).toFixed(2));
  console.log(`--- m=${opt.m??6.2} maxA=${opt.maxA??0.28} I=${opt.I??30} F=${opt.F??250} drain=${opt.drainRate??5.5} ticks=${ticks.length} gaps=${gaps.join(',')} first=${ticks[0]?.toFixed(2)}`);
  console.log(log.slice(0, opt.show??22).join('\n'));
}
for (const dr of [12, 25, 60]) for (const m of [5.2,5.6,6.0,6.2,6.4]) run({m,maxA:0.30,drainRate:dr,show:0,seconds:20});

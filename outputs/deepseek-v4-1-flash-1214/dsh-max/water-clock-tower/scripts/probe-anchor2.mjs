import RAPIER from '@dimforge/rapier3d-compat';
const DEG=Math.PI/180; const vec=(x,y,z)=>({x,y,z});
const qAxis=(axis,angle)=>{const s=Math.sin(angle/2);return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)};};
await RAPIER.init();
function run(opt={}) {
  const world=new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep=1/120;
  const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const O=[-2.15,3.0,-0.25], R=1.60, step=10*DEG, init=-5*DEG;
  const wheel=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...O).setRotation(qAxis([0,0,1],init))
   .setAdditionalMassProperties(20,vec(0,0,0),vec(opt.I??80,opt.I??80,opt.I??80),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.wdamp??0.3).setLinearDamping(.4));
  for(let j=0;j<36;j++){const a=j*step; world.createCollider(RAPIER.ColliderDesc.ball(.05).setTranslation(Math.cos(a)*R,Math.sin(a)*R,0).setDensity(0).setFriction(.01).setCollisionGroups((1<<16)|3),wheel);}
  world.createImpulseJoint(RAPIER.JointData.revolute(vec(...O),vec(0,0,0),vec(0,0,1)),anchor,wheel,true);
  const P=[-2.15,opt.Py??5.35,-0.25], DELTA=opt.DELTA??0.28, m=opt.m??6.2, L=1.28;
  const bAngle=opt.bBlock??92.5, aAngle=opt.aBlock??(bAngle-10);
  const Brel=[1.61*Math.cos(bAngle*DEG), 1.61*Math.sin(bAngle*DEG)+3.0-(opt.Py??5.35)], Arel=[1.61*Math.cos(aAngle*DEG), 1.61*Math.sin(aAngle*DEG)+3.0-(opt.Py??5.35)];
  // R(+D)*(x,y) = (x c - y s, x s + y c)
  const c=Math.cos(DELTA), s=Math.sin(DELTA);
  const bloc=[Brel[0]*c - Brel[1]*s, Brel[0]*s + Brel[1]*c];
  const aloc=[Arel[0]*c + Arel[1]*s, -Arel[0]*s + Arel[1]*c];
  const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...P).setRotation(qAxis([0,0,1],-DELTA))
   .setAdditionalMassProperties(m,vec(L,0,0),vec(0.2,0.4,opt.lI??1.8),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.ldamp??0.6));
  for (const [lx,ly] of [aloc,bloc]) world.createCollider(RAPIER.ColliderDesc.ball(.035).setTranslation(lx,ly,0).setDensity(0).setFriction(.01).setCollisionGroups((2<<16)|3),lever);
  const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(...P),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(-DELTA,DELTA);
  wheel.recomputeMassPropertiesFromColliders(); lever.recomputeMassPropertiesFromColliders();
  let theta=init; const fills=Array(36).fill(0); fills[5]=0.05;
  let t=0, lastIdx=0, ticks=[]; const Fw=opt.F??250, fillRate=opt.fillRate??1.55, win=5.1*DEG, spout=45*DEG, drain=opt.drainRate??999;
  for(let i=0;i<120*(opt.seconds??24);i++){
    t+=1/120; wheel.resetForces(false); wheel.resetTorques(false); lever.resetTorques(false);
    for(let j=0;j<36;j++){ if(fills[j]<=0) continue; const a=theta+j*step; const px=O[0]+Math.cos(a)*1.46, py=O[1]+Math.sin(a)*1.46; wheel.addForceAtPoint(vec(0,-Fw*fills[j],0),vec(px,py,O[2]),true); }
    world.step();
    theta += wheel.angvel().z/120;
    for(let j=0;j<36;j++){ let a=(theta+j*step)%(2*Math.PI); if(a<0)a+=2*Math.PI; let d=Math.abs(a-spout); if(d>Math.PI)d=2*Math.PI-d; if(d<win) fills[j]=Math.min(1,fills[j]+fillRate/120); else if(fills[j]>0) fills[j]=Math.max(0,fills[j]-drain/120); }
    const idx=Math.floor((init-theta)/step+0.5);
    if(idx>lastIdx){ for(let k=lastIdx+1;k<=idx;k++) ticks.push(t); lastIdx=idx; }
  }
  const gaps=ticks.slice(1).map((v,i)=>v-ticks[i]);
  const mean=gaps.reduce((a,b)=>a+b,0)/(gaps.length||1);
  const sd=Math.sqrt(gaps.reduce((a,b)=>a+(b-mean)**2,0)/(gaps.length||1));
  return {ticks:ticks.length, mean, sd, min:Math.min(...gaps), max:Math.max(...gaps), first:ticks[0], lastTheta:theta/DEG};
}
const res=[];
for (const I of [40,80,150,250]) for (const wdamp of [0.2,0.8,2.0]) for (const DELTA of [0.24,0.30,0.36]) for (const m of [5.2,5.8,6.4,7.0]) {
  const r=run({I,wdamp,DELTA,m,seconds:20});
  res.push({I,wdamp,DELTA,m,...r});
}
const good=res.filter(r=>r.ticks>=1).sort((a,b)=>b.ticks-a.ticks || a.sd-b.sd);
console.log('configs total',res.length,'ticks>=1',good.length);
for(const r of good.slice(0,25)) console.log(`I=${r.I} wd=${r.wdamp} D=${r.DELTA} m=${r.m} ticks=${r.ticks} mean=${r.mean.toFixed(2)} sd=${r.sd.toFixed(2)} min=${r.min.toFixed(2)} max=${r.max.toFixed(2)} first=${r.first?.toFixed(2)}`);

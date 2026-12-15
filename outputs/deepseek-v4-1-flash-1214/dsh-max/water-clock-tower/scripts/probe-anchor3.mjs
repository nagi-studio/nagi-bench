import RAPIER from '@dimforge/rapier3d-compat';
const DEG=Math.PI/180; const vec=(x,y,z)=>({x,y,z});
const qAxis=(axis,angle)=>{const s=Math.sin(angle/2);return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)};};
await RAPIER.init();
const opt={I:40,wdamp:0.2,DELTA:0.30,m:5.2,Py:5.35,bBlock:92.5,aBlock:82.5,seconds:8};
const world=new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep=1/120;
const anchor=world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
const O=[-2.15,3.0,-0.25], R=1.60, step=10*DEG, init=-5*DEG;
const wheel=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...O).setRotation(qAxis([0,0,1],init))
 .setAdditionalMassProperties(20,vec(0,0,0),vec(opt.I,opt.I,opt.I),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.wdamp).setLinearDamping(.4));
for(let j=0;j<36;j++){const a=j*step; world.createCollider(RAPIER.ColliderDesc.ball(.05).setTranslation(Math.cos(a)*R,Math.sin(a)*R,0).setDensity(0).setFriction(.01).setCollisionGroups((1<<16)|3),wheel);}
world.createImpulseJoint(RAPIER.JointData.revolute(vec(...O),vec(0,0,0),vec(0,0,1)),anchor,wheel,true);
const P=[-2.15,opt.Py,-0.25], DELTA=opt.DELTA, m=opt.m, L=1.28;
const c=Math.cos(DELTA), s=Math.sin(DELTA);
const Brel=[1.61*Math.cos(opt.bBlock*DEG),1.61*Math.sin(opt.bBlock*DEG)+3.0-opt.Py], Arel=[1.61*Math.cos(opt.aBlock*DEG),1.61*Math.sin(opt.aBlock*DEG)+3.0-opt.Py];
const bloc=[Brel[0]*c-Brel[1]*s, Brel[0]*s+Brel[1]*c], aloc=[Arel[0]*c+Arel[1]*s, -Arel[0]*s+Arel[1]*c];
console.log('A local/bworld rest', aloc, [P[0]+Arel[0],P[1]+Arel[1]], 'B local/rest', bloc, [P[0]+Brel[0],P[1]+Brel[1]]);
const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...P).setRotation(qAxis([0,0,1],-DELTA))
 .setAdditionalMassProperties(m,vec(L,0,0),vec(0.2,0.4,1.8),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(.6));
for (const [lx,ly] of [aloc,bloc]) world.createCollider(RAPIER.ColliderDesc.ball(.035).setTranslation(lx,ly,0).setDensity(0).setFriction(.01).setCollisionGroups((2<<16)|3),lever);
const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(...P),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(-DELTA,DELTA);
wheel.recomputeMassPropertiesFromColliders(); lever.recomputeMassPropertiesFromColliders();
let theta=init; const fills=Array(36).fill(0); fills[5]=0.05; let t=0,lastIdx=0;
for(let i=0;i<120*6;i++){
  t+=1/120; wheel.resetForces(false); wheel.resetTorques(false); lever.resetTorques(false);
  let tor=0;
  for(let j=0;j<36;j++){ if(fills[j]<=0) continue; const a=theta+j*step; const px=O[0]+Math.cos(a)*1.46, py=O[1]+Math.sin(a)*1.46; const F=-250*fills[j]; wheel.addForceAtPoint(vec(0,F,0),vec(px,py,O[2]),true); tor+=(px-O[0])*F; }
  world.step(); theta+=wheel.angvel().z/120;
  for(let j=0;j<36;j++){ let a=(theta+j*step)%(2*Math.PI); if(a<0)a+=2*Math.PI; let d=Math.abs(a-45*DEG); if(d>Math.PI)d=2*Math.PI-d; if(d<5.1*DEG) fills[j]=Math.min(1,fills[j]+1.55/120); else if(fills[j]>0) fills[j]=Math.max(0,fills[j]-999/120); }
  const ql=lever.rotation(); const la=2*Math.atan2(ql.z,ql.w); const idx=Math.floor((init-theta)/step+0.5);
  if(idx>lastIdx){ lastIdx=idx; console.log(`TICK#${idx} t=${t.toFixed(2)} theta=${(theta/DEG).toFixed(1)} lever=${(la/DEG).toFixed(1)} wz=${wheel.angvel().z.toFixed(2)} tor=${tor.toFixed(0)} fills=${fills.map((f,j)=>f>.02?j+':'+f.toFixed(2):'').filter(Boolean).join(' ')}`); }
  if(i%24===0) console.log(` t=${t.toFixed(2)} th=${(theta/DEG).toFixed(1)} lev=${(la/DEG).toFixed(1)} wz=${wheel.angvel().z.toFixed(2)} tor=${tor.toFixed(0)} fills=${fills.map((f,j)=>f>.02?j+':'+f.toFixed(2):'').filter(Boolean).join(' ')}`);
}

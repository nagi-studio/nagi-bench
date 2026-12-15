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
   .setAdditionalMassProperties(20,vec(0,0,0),vec(opt.I??35,opt.I??35,opt.I??35),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.wdamp??0.3).setLinearDamping(.4));
  for(let j=0;j<36;j++){const a=j*step; world.createCollider(RAPIER.ColliderDesc.ball(.05).setTranslation(Math.cos(a)*R,Math.sin(a)*R,0).setDensity(0).setFriction(.01).setCollisionGroups((1<<16)|3),wheel);}
  world.createImpulseJoint(RAPIER.JointData.revolute(vec(...O),vec(0,0,0),vec(0,0,1)),anchor,wheel,true);
  // L rocker
  const P_L=[-2.5,5.02,-0.25], phi0=-0.06, phi1=0.24, m=opt.m??6.0, Lc=1.28;
  const lever=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...P_L).setRotation(qAxis([0,0,1],phi0))
   .setAdditionalMassProperties(m,vec(Lc,0,0),vec(0.2,0.4,opt.lI??1.8),{x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.ldamp??0.5));
  world.createCollider(RAPIER.ColliderDesc.ball(.06).setTranslation(.35,-.36,0).setDensity(0).setFriction(.01).setCollisionGroups((2<<16)|3),lever);
  const lj=world.createImpulseJoint(RAPIER.JointData.revolute(vec(...P_L),vec(0,0,0),vec(0,0,1)),anchor,lever,true); lj.setLimits(-0.06, opt.lmax??0.27);
  // crank-slider
  const xc=-1.909, rA=0.45, aA=140*DEG;
  const Alocal=[rA*Math.cos(aA), rA*Math.sin(aA)];
  const A0r=rot(Alocal[0],Alocal[1],phi0); const A0=[P_L[0]+A0r[0],P_L[1]+A0r[1]];
  const A1r=rot(Alocal[0],Alocal[1],phi1); const A1=[P_L[0]+A1r[0],P_L[1]+A1r[1]];
  // choose rod length so that at lift B below; B_y = A_y - sqrt(l^2 - dx^2) or +? search had branch +1 => B above A
  const l=opt.rod??1.14;
  const dx0=xc-A0[0], dx1=xc-A1[0];
  const B0y=A0[1]+Math.sqrt(l*l-dx0*dx0), B1y=A1[1]+Math.sqrt(l*l-dx1*dx1);
  const drop=B0y-B1y;
  // slider body origin = pin B; engaged at B1 (y=B1y), retract up by drop
  const slider=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(xc,B0y,-0.25)
    .lockRotations().setAdditionalMassProperties(.05,vec(0,0,0),vec(.002,.002,.008),{x:0,y:0,z:0,w:1}).setCanSleep(false).setLinearDamping(2.0).setGravityScale(0));
  // blade collider spans downward; contact at wheel polar ~84.4deg
  const bladeHalfH=0.53, bladeTopWorld=5.60;
  // local blade center y = -(bladeTopWorld - B0y) - bladeHalfH? we want at engaged (B1y) blade bottom = 4.54, top ~5.6
  const bladeBottomEng=opt.bladeBottom??4.54; const bladeTopEng=5.62; const bh=(bladeTopEng-bladeBottomEng)/2; const cyEng=(bladeTopEng+bladeBottomEng)/2 - B1y;
  world.createCollider(RAPIER.ColliderDesc.cuboid(.035,bh,.075).setTranslation(0,cyEng,0).setDensity(0).setFriction(.01).setCollisionGroups((2<<16)|3),slider);
  const sj=RAPIER.JointData.prismatic(vec(xc,B0y,-.25),vec(0,0,0),vec(0,1,0));
  const sjoint=world.createImpulseJoint(sj,anchor,slider,true); sjoint.setLimits(-drop-0.01, 0.01);
  // rod
  const len=Math.hypot(xc-A0[0],B0y-A0[1]), ang=Math.atan2(B0y-A0[1],xc-A0[0]);
  const rod=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation((A0[0]+xc)/2,(A0[1]+B0y)/2,-0.25).setRotation(qAxis([0,0,1],ang)).setCanSleep(false).setAngularDamping(.1)
    .setAdditionalMassProperties(.25,vec(0,0,0),vec(.002,.002,.04),{x:0,y:0,z:0,w:1}));
  world.createImpulseJoint(RAPIER.JointData.revolute(vec(Alocal[0],Alocal[1],0),vec(-len/2,0,0),vec(0,0,1)),lever,rod,true);
  world.createImpulseJoint(RAPIER.JointData.revolute(vec(len/2,0,0),vec(0,0,0),vec(0,0,1)),rod,slider,true);
  for (const b of [wheel,lever,slider,rod]) b.recomputeMassPropertiesFromColliders();
  let theta=init; const fills=Array(36).fill(0); fills[5]=opt.f0??0.05;
  let t=0, lastIdx=0, ticks=[], log=[]; const Fw=opt.F??250, fillRate=opt.fillRate??1.55, win=5.1*DEG, spout=45*DEG, drain=opt.drainRate??999;
  for(let i=0;i<120*(opt.seconds??20);i++){
    t+=1/120; for (const b of [wheel,lever,slider,rod]) { b.resetForces(false); b.resetTorques(false); }
    let tor=0;
    for(let j=0;j<36;j++){ if(fills[j]<=0) continue; const a=theta+j*step; const px=O[0]+Math.cos(a)*1.46, py=O[1]+Math.sin(a)*1.46; const F=-Fw*fills[j]; wheel.addForceAtPoint(vec(0,F,0),vec(px,py,O[2]),true); tor+=(px-O[0])*F; }
    world.step();
    theta += wheel.angvel().z/120;
    for(let j=0;j<36;j++){ let a=(theta+j*step)%(2*Math.PI); if(a<0)a+=2*Math.PI; let d=Math.abs(a-spout); if(d>Math.PI)d=2*Math.PI-d; if(d<win) fills[j]=Math.min(1,fills[j]+fillRate/120); else if(fills[j]>0) fills[j]=Math.max(0,fills[j]-drain/120); }
    const idx=Math.floor((init-theta)/step+0.5);
    const ql=lever.rotation(); const la=2*Math.atan2(ql.z,ql.w); const sy=slider.translation().y-B0y-drop;
    if(idx>lastIdx){
      for(let k=lastIdx+1;k<=idx;k++){ ticks.push(t); if(opt.verbose) log.push(`  TICK#${k} t=${t.toFixed(2)} theta=${(theta/DEG).toFixed(2)} lev=${(la/DEG).toFixed(1)} slide=${sy.toFixed(2)} wz=${wheel.angvel().z.toFixed(2)} torque=${tor.toFixed(0)} fills=${fills.map((f,j)=>f>.02?j+':'+f.toFixed(2):'').filter(Boolean).join(' ')}`); }
      lastIdx=idx;
    }
    if(opt.verbose && i%24===0) log.push(`t=${t.toFixed(2)} th=${(theta/DEG).toFixed(2)} wz=${wheel.angvel().z.toFixed(2)} lev=${(la/DEG).toFixed(1)} slide=${sy.toFixed(2)} tor=${tor.toFixed(0)} fills=${fills.map((f,j)=>f>.02?j+':'+f.toFixed(2):'').filter(Boolean).join(' ')}`);
  }
  const gaps=ticks.slice(1).map((v,i)=>v-ticks[i]);
  const mean=gaps.reduce((a,b)=>a+b,0)/(gaps.length||1);
  const sd=Math.sqrt(gaps.reduce((a,b)=>a+(b-mean)**2,0)/(gaps.length||1));
  return {ticks:ticks.length, mean, sd, min:Math.min(...gaps), max:Math.max(...gaps), first:ticks[0], gaps, log, finalTheta:theta/DEG};
}
const v=run({m:5.9,I:55,wdamp:0.35,lmax:0.24,seconds:8,verbose:true}); console.log(v.log.slice(0,80).join('\n')); console.log('ticks',v.ticks,'final',v.finalTheta.toFixed(2));

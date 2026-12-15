import RAPIER from '@dimforge/rapier3d-compat';
import { CFG, DEG, GROUP } from '../src/sim/Mechanism.js';
const vec = (x,y,z)=>({x,y,z});
const qAxis = (axis, angle) => { const s=Math.sin(angle/2); return {x:axis[0]*s,y:axis[1]*s,z:axis[2]*s,w:Math.cos(angle/2)}; };
await RAPIER.init();
function run(opt = {}) {
  const world = new RAPIER.World({x:0,y:-9.81,z:0}); world.timestep = 1/120;
  const anchor = world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const W = CFG.wheel, L = CFG.lever;
  const wheel = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...W.center).setRotation(qAxis([0,0,1], W.initialAngle))
    .setAdditionalMassProperties(opt.wheelMass ?? 20, vec(0,0,0), vec(10,10,opt.wheelI ?? 30), {x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(0.12));
  for (let j=0;j<36;j++){ const a=j*W.stepAngle; world.createCollider(RAPIER.ColliderDesc.ball(W.pegSize).setTranslation(Math.cos(a)*W.pegRadius, Math.sin(a)*W.pegRadius,0).setDensity(0).setFriction(0.02).setCollisionGroups(GROUP.WHEEL), wheel); }
  let jd = RAPIER.JointData.revolute(vec(...W.center), vec(0,0,0), vec(0,0,1));
  world.createImpulseJoint(jd, anchor, wheel, true);
  const lever = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...L.pivot)
    .setAdditionalMassProperties(opt.leverMass ?? L.mass, vec(L.comX,0,0), vec(...L.inertia), {x:0,y:0,z:0,w:1}).setCanSleep(false).setAngularDamping(opt.damp ?? 0.5));
  world.createCollider(RAPIER.ColliderDesc.ball(L.hookRadius).setTranslation(...(opt.hookLocal ?? [0.35,-0.36,0])).setDensity(0).setFriction(opt.friction ?? 0.01).setCollisionGroups(GROUP.LEVER), lever);
  jd = RAPIER.JointData.revolute(vec(...L.pivot), vec(0,0,0), vec(0,0,1));
  let j = world.createImpulseJoint(jd, anchor, lever, true); j.setLimits(opt.minAngle ?? -0.08, opt.maxAngle ?? 0.65);
  wheel.recomputeMassPropertiesFromColliders(); lever.recomputeMassPropertiesFromColliders();
  let theta = W.initialAngle, lastTick = 0, t=0;
  const Fw = opt.force ?? 250;
  const log = [];
  for (let i=0;i<120*(opt.seconds ?? 12);i++) {
    t += 1/120;
    wheel.resetForces(false);
    const fill = opt.fillFn ? opt.fillFn(t) : Math.min(1, 0.28 + 1.55*t);
    const a = theta + 5*W.stepAngle;
    const px = W.center[0] + Math.cos(a)*W.bucketRadius, py = W.center[1] + Math.sin(a)*W.bucketRadius;
    wheel.addForceAtPoint(vec(0,-Fw*fill,0), vec(px,py,W.center[2]), true);
    world.step();
    theta += wheel.angvel().z / 120;
    const ql = lever.rotation(); const la = 2*Math.atan2(ql.z, ql.w);
    const idx = Math.floor((W.initialAngle - theta)/(10*DEG) + 0.5);
    if (idx > lastTick) { lastTick = idx; log.push(`  TICK#${lastTick} t=${t.toFixed(2)} theta=${(theta/DEG).toFixed(1)} fill=${fill.toFixed(2)} lever=${(la/DEG).toFixed(1)} wz=${wheel.angvel().z.toFixed(2)}`); }
    if (i%60===0) log.push(`t=${t.toFixed(1)} wheel=${(theta/DEG).toFixed(1)} wz=${wheel.angvel().z.toFixed(2)} lever=${(la/DEG).toFixed(1)} fill=${fill.toFixed(2)}`);
  }
  console.log(`--- mass=${opt.leverMass ?? L.mass} I=${opt.wheelI ?? 30} F=${Fw} hook=${(opt.hookLocal ?? [0.35,-0.36,0])} ticks=${lastTick} `);
  console.log(log.slice(0, 28).join('\n'));
}
run();
run({leverMass: 5.0});
run({leverMass: 7.5});
run({force: 200, leverMass: 5.0});

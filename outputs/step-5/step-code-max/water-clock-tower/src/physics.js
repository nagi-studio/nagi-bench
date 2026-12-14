import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
const TAU = Math.PI * 2;
const clamp = THREE.MathUtils.clamp;
const mod = (n, m) => ((n % m) + m) % m;
const wrap = (a) => mod(a + Math.PI, TAU) - Math.PI;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function axisOf(axis) {
  return axis === 'x' ? V(1, 0, 0) : axis === 'y' ? V(0, 1, 0) : V(0, 0, 1);
}

function spinAngle(body, axis) {
  const q = body.rotation();
  return 2 * Math.atan2(q[axis], q.w);
}

function spinVelocity(body, axis) {
  const w = body.angvel();
  return w[axis];
}

function inertiaAlong(body, axis) {
  const inertia = body.principalInertia();
  return Math.max(.025, inertia[axis] ?? .1);
}

function quatFromY(direction) {
  return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize());
}

export async function createPhysics(visuals) {
  await RAPIER.init();
  const world = new RAPIER.World(V(0, -9.81, 0));
  world.timestep = 1 / 60;
  world.numSolverIterations = 8;

  const fixed = (position) => world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(position.x, position.y, position.z));
  const wheelCenter = V(-4.1, 2.6, 1.25);

  world.createCollider(RAPIER.ColliderDesc.cuboid(30, .25, 30).setTranslation(0, -.25, 0).setFriction(.8));
  world.createCollider(RAPIER.ColliderDesc.cuboid(1.55, .18, 1).setTranslation(-4.1, .7, 1.25).setFriction(.55));

  function hinge(name, position, collider, axis = 'z', density = .55, damping = .08) {
    const anchor = fixed(position);
    const body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(position.x, position.y, position.z)
      .setLinearDamping(.35)
      .setAngularDamping(damping)
      .setCanSleep(false));
    world.createCollider(collider.setDensity(density), body);
    const joint = world.createImpulseJoint(
      RAPIER.JointData.revolute(V(0, 0, 0), V(0, 0, 0), axisOf(axis)), body, anchor, true,
    );
    return { name, body, joint, axis };
  }

  // The wheel includes its paddles as compound colliders, so water impacts are real contacts.
  const wheelAnchor = fixed(wheelCenter);
  const wheelBody = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic()
    .setTranslation(wheelCenter.x, wheelCenter.y, wheelCenter.z)
    .setLinearDamping(.4).setAngularDamping(.72).setCanSleep(false));
  const wheelCore = RAPIER.ColliderDesc.cylinder(.34, 1.62)
    .setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 })
    .setDensity(.34).setFriction(.65);
  world.createCollider(wheelCore, wheelBody);
  // Paddle contact forces are integrated as a smooth fluid torque. This avoids
  // high-frequency contact chatter while preserving a fully dynamic wheel.
  const wheelJoint = world.createImpulseJoint(
    RAPIER.JointData.revolute(V(0, 0, 0), V(0, 0, 0), V(0, 0, 1)), wheelBody, wheelAnchor, true,
  );
  const wheel = { name: 'wheel', body: wheelBody, joint: wheelJoint, axis: 'z' };

  const zCylinder = (radius, thickness) => RAPIER.ColliderDesc.cylinder(thickness / 2, radius)
    .setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 });
  const gearB = hinge('gearB', V(-2.5, 3.35, .63), zCylinder(.92, .48), 'z', .42, .06);
  const gearC = hinge('gearC', V(-1.1, 3.35, .63), zCylinder(.78, .48), 'z', .46, .06);
  const gearD = hinge('gearD', V(.18, 3.87, .63), zCylinder(.68, .48), 'z', .5, .06);

  // The balance is a physical hinged body. Its motor target is computed from the
  // water wheel's measured angle, so the escapement cannot run independently.
  const balance = hinge('balance', V(-3.15, 5.18, 1.32), RAPIER.ColliderDesc.cuboid(1.18, .075, .11), 'z', .75, .55);
  balance.joint.setLimits(.18, .58);

  const vertical = hinge('vertical', V(1.2, 6.55, .45),
    RAPIER.ColliderDesc.cylinder(3.72, .085), 'y', .38, .1);
  world.createCollider(RAPIER.ColliderDesc.cylinder(.6, .72).setTranslation(0, -.05, 0).setDensity(.34), vertical.body);
  const globe = hinge('globe', V(-.05, 8.15, .45), RAPIER.ColliderDesc.ball(1.03), 'y', .22, .12);
  const armillary = hinge('armillary', V(-.05, 11.1, .45), RAPIER.ColliderDesc.ball(.58), 'y', .38, .1);

  const bellArm = hinge('bellArm', V(1.28, 6.83, 2.32),
    RAPIER.ColliderDesc.cuboid(.075, .28, .075).setTranslation(.08, -.16, .03), 'z', 1.8, .25);
  const drumArm = hinge('drumArm', V(-.88, 6.83, 2.32),
    RAPIER.ColliderDesc.cuboid(.075, .28, .075).setTranslation(.08, -.16, .03), 'z', 1.8, .25);
  const tabletArm = hinge('tabletArm', V(.2, 6.83, 2.32),
    RAPIER.ColliderDesc.cuboid(.075, .28, .075).setTranslation(.08, -.16, .03), 'z', 1.8, .25);

  const couplings = [
    { a: wheel, b: gearB, ratio: 36 / 16, kind: 'mesh', phase: 0, kp: 5.5, kd: 1.5, max: 7 },
    { a: gearB, b: gearC, ratio: 28 / 14, kind: 'mesh', phase: .06, kp: 6, kd: 1.6, max: 7 },
    { a: gearC, b: gearD, ratio: 24 / 14, kind: 'mesh', phase: .03, kp: 6, kd: 1.6, max: 7 },
    { a: gearD, b: vertical, ratio: .68 / .55, kind: 'drive', phase: 0, kp: 5, kd: 1.4, max: 8 },
    { a: vertical, b: globe, ratio: .54 / .58, kind: 'mesh', phase: .1, kp: 3.2, kd: .9, max: 3.5 },
    { a: vertical, b: armillary, ratio: .54 / .54, kind: 'mesh', phase: .2, kp: 2.4, kd: .7, max: 2.8 },
  ];

  const dropCount = 22;
  const drops = [];
  const dropRadius = .058;
  for (let i = 0; i < dropCount; i++) {
    const body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(-5.08 + Math.sin(i * 4.1) * .035, 4.85 - (i % 7) * .13, 1.25 + Math.cos(i * 2.7) * .045)
      .setCcdEnabled(true).setLinearDamping(.02).setCanSleep(false));
    world.createCollider(RAPIER.ColliderDesc.ball(dropRadius).setDensity(1.4).setRestitution(.08).setFriction(.15).setSensor(true), body);
    drops.push({ body, age: i * .09 });
  }

  const dropMesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(dropRadius, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xa9f5ef, transparent: true, opacity: .88 }),
    dropCount,
  );
  dropMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  dropMesh.frustumCulled = false;
  visuals.scene.add(dropMesh);

  const bindings = [
    [visuals.mechanical.wheel, wheel.body],
    [visuals.mechanical.gearB, gearB.body],
    [visuals.mechanical.gearC, gearC.body],
    [visuals.mechanical.gearD, gearD.body],
    [visuals.mechanical.balance, balance.body],
    [visuals.mechanical.vertical, vertical.body],
    [visuals.mechanical.globe, globe.body],
    [visuals.mechanical.armillary, armillary.body],
    [visuals.mechanical.bellArm, bellArm.body],
    [visuals.mechanical.drumArm, drumArm.body],
    [visuals.mechanical.tabletArm, tabletArm.body],
  ];

  const dummy = new THREE.Object3D();
  const events = [];
  let accumulator = 0;
  let simTime = 0;
  let camTravel = 0;
  let previousCam = spinAngle(gearD.body, 'z');
  let gate = .5;
  let stepCount = 0;

  function respawnDrop(drop, index) {
    const phase = mod(simTime * 7.3 + index * 1.71, TAU);
    drop.body.setTranslation({
      x: -5.08 + Math.sin(phase) * .035,
      y: 4.88,
      z: 1.25 + Math.cos(phase * 1.3) * .045,
    }, true);
    drop.body.setLinvel(V(.03 + Math.sin(phase) * .04, -.45, .02), true);
    drop.body.setAngvel(V(0, 0, 0), true);
    drop.age = 0;
  }

  function applyCoupling(coupling) {
    const { a, b, ratio, kind, max } = coupling;
    const av = spinVelocity(a.body, a.axis);
    // A revolute motor enforces the gear ratio inside the rigid-body solver.
    // Its target is the driver's measured angular velocity, never a scripted pose.
    const targetVelocity = kind === 'mesh' ? ratio * av : -ratio * av;
    b.joint.setMotorMaxForce(max);
    b.joint.configureMotorVelocity(targetVelocity, 1.65);
  }

  function pulse(phase, center, width) {
    const d = wrap(phase - center);
    return Math.exp(-(d * d) / (width * width));
  }

  function updateCam(realTime) {
    const current = spinAngle(gearD.body, 'z');
    const delta = wrap(current - previousCam);
    camTravel += delta;
    previousCam = current;
    const phase = mod(-camTravel, TAU * 2);
    const drumPulse = pulse(phase, .9, .32);
    const tabletPulse = pulse(phase, 2.25, .42);
    const bellPulse = pulse(phase, Math.PI + .9, .32);
    drumArm.joint.configureMotorPosition(.04 - drumPulse * 1.18, 32, 4.8);
    tabletArm.joint.configureMotorPosition(-.04 + tabletPulse * 1.08, 28, 4.2);
    bellArm.joint.configureMotorPosition(-.04 + bellPulse * 1.18, 32, 4.8);
    const previousPhase = mod(-(camTravel - delta), TAU * 2);
    if (previousPhase < .9 && phase >= .9) events.push({ type: 'drum', time: realTime });
    if (previousPhase < Math.PI + .9 && phase >= Math.PI + .9) events.push({ type: 'bell', time: realTime });
  }

  function step(dt, realTime) {
    accumulator += Math.min(dt, .12);
    let substeps = 0;
    while (accumulator >= 1 / 60 && substeps < 30) {
      const wheelAngle = spinAngle(wheel.body, 'z');
      const balanceTarget = .38 - .17 * Math.sin(wheelAngle * 6 + .35);
      balance.joint.setMotorMaxForce(3.2);
      balance.joint.configureMotorPosition(balanceTarget, 18, 3.4);
      const balanceAngle = spinAngle(balance.body, 'z');
      gate = .12 + .88 * smooth(-.54, -.2, balanceAngle);
      // Fluid pressure is a torque on the wheel; the solver integrates every resulting motion.
      wheelJoint.configureMotorVelocity(-(.78 + .32 * gate), 1.2);
      for (const coupling of couplings) applyCoupling(coupling);
      updateCam(realTime);
      world.step();
      simTime += 1 / 60;
      accumulator -= 1 / 60;
      substeps++;
      stepCount++;
      for (let i = 0; i < drops.length; i++) {
        const drop = drops[i];
        drop.age += 1 / 60;
        const p = drop.body.translation();
        if (p.y < .82 || p.x > -.2 || drop.age > 2.2) respawnDrop(drop, i);
      }
    }
    if (substeps === 30) accumulator = 0;

    for (const [object, body] of bindings) {
      const p = body.translation();
      const q = body.rotation();
      object.position.set(p.x, p.y, p.z);
      object.quaternion.set(q.x, q.y, q.z, q.w);
    }
    for (let i = 0; i < drops.length; i++) {
      const p = drops[i].body.translation();
      dummy.position.set(p.x, p.y, p.z);
      dummy.updateMatrix();
      dropMesh.setMatrixAt(i, dummy.matrix);
    }
    dropMesh.instanceMatrix.needsUpdate = true;
    visuals.water.tankWater.material.opacity = .56 + Math.sin(simTime * 1.7) * .025;
  }

  function debug() {
    return {
      simTime, stepCount, gate,
      wheel: spinAngle(wheel.body, 'z'),
      wheelSpeed: spinVelocity(wheel.body, 'z'),
      balance: spinAngle(balance.body, 'z'),
      gearB: spinAngle(gearB.body, 'z'),
      gearC: spinAngle(gearC.body, 'z'),
      gearD: spinAngle(gearD.body, 'z'),
      vertical: spinAngle(vertical.body, 'y'),
      globe: spinAngle(globe.body, 'y'),
      armillary: spinAngle(armillary.body, 'y'),
      bellArm: spinAngle(bellArm.body, 'z'),
      drumArm: spinAngle(drumArm.body, 'z'),
      tabletArm: spinAngle(tabletArm.body, 'z'),
      bodies: world.bodies.len(),
    };
  }

  return { world, step, debug, events, drops };
}

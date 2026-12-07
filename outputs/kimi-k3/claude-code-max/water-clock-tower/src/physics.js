// ============================================================================
// physics.js — Su Song's water-powered clock tower, fully simulated.
//
// Everything mechanical here is driven by the Rapier rigid-body engine:
//   water droplets fall into scoops -> weight builds -> torque grows ->
//   a weighted pawl (the "celestial balance" escapement) is cammed aside ->
//   the great wheel advances exactly one step -> the next pawl catches it.
//   Gear pairs are enforced as velocity constraints (impulse based).
//   The bell hammer and the jack figure are driven by cam-peg CONTACT.
// No scripted motion anywhere in the machine.
// ============================================================================
import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';

// ---------------------------------------------------------------- collision
const G = {
  STATIC: 0x001, WHEEL: 0x002, PAWL: 0x004, DROP: 0x008,
  SHAFT: 0x010, HAMMER: 0x020, JACK: 0x040, GLOBE: 0x080, BELL: 0x100,
};
const cg = (mem, filter) => ((mem << 16) | filter) >>> 0;
const NONE = 0;

// ---------------------------------------------------------------- dimensions
export const DIMS = {
  wheelCenter: new THREE.Vector3(0, 3.0, 0),
  nCups: 10,
  rRim: 1.71, rPin: 1.62, rCup: 1.29,
  pinZ: 0.26,
  pawlAngles: [115, 133],      // degrees, upper-left quadrant
  pawlL: 0.55,                 // pivot -> tip
  tipRadius: 1.545,             // radial distance of pawl tip from wheel axis
  bobL: 0.80,                  // pivot -> bob
  cupOffsetDeg: -27.4,         // cups sit behind pins (rest positions 51°/69° at spout)
  cupTiltDeg: -12,              // scoops tilt back so they drain on the way down
  wheelInitDeg: 9.4,           // initial wheel angle: a pin rests on pawl B
  spoutTip: new THREE.Vector3(0.92, 5.15, 0),
  shaftPos: new THREE.Vector3(0, 3.0, 0.675),
  shaftSpanY: [1.9, 8.75],
  camY: 2.17, camR: 0.28,
  pegHAngle: 0,                // hammer cam peg, local angle (deg)
  pegJAngle: 88,            // jack cam peg
  shaftInitAngle: -255,         // deg — sets first bell strike time
  globeCenter: new THREE.Vector3(-0.90, 7.0, 0.675),
  globeR: 0.72,
  globeAxis: new THREE.Vector3(0, Math.cos(23.4 * Math.PI / 180), Math.sin(23.4 * Math.PI / 180)).normalize(),
  bellPivot: new THREE.Vector3(0.75, 2.94, 1.30),
  hammerPivot: new THREE.Vector3(0.75, 2.75, 0.95),
  jackPos: new THREE.Vector3(-0.55, 2.42, 0.90),
  jackRest: 0.90,
};

const DT = 1 / 60;
const DEG = Math.PI / 180;

// tuning ---------------------------------------------------------------------
export const TUNE = {
  dropInterval: 0.13,      // s between droplets
  dropMass: 0.13,
  dropRadius: 0.062,
  maxDrops: 200,
  pawlTipMass: 0.40,       // kg — escapement threshold
  pawlBobMass: 0.40,
  wheelDamping: 1.0,
  pawlDamping: 1.2,
  gearIters: 3,
  jackSpringK: 55,
  jackSpringC: 6,
};

const qz = (a) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), a);
const qx = (a) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), a);
const qy = (a) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a);

// ============================================================================
export async function initPhysics(debugEvents = false) {
  await RAPIER.init();
  const DEBUG_EVENTS = debugEvents;
  const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  world.timestep = DT;

  const tags = new Map();           // collider.handle -> tag
  const tag = (collider, name) => { tags.set(collider.handle, name); };

  // ---- fixed frame body (for joint anchors) --------------------------------
  const frame = world.createRigidBody(RAPIER.RigidBodyDesc.fixed());

  // ---- static colliders -----------------------------------------------------
  const addStatic = (desc, name = 'static') => {
    const c = world.createCollider(desc, frame);
    tag(c, name);
    return c;
  };
  // ground
  addStatic(
    RAPIER.ColliderDesc.cuboid(30, 0.5, 30).setTranslation(0, -0.5, 0)
      .setFriction(0.6).setRestitution(0.0)
      .setCollisionGroups(cg(G.STATIC, G.DROP)),
    'ground');
  // spill trough: two angled plates forming a funnel toward the basin
  const troughRot = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.42, 0, -0.55, 'ZXY'));
  addStatic(
    RAPIER.ColliderDesc.cuboid(0.85, 0.03, 0.62).setTranslation(1.62, 1.02, 0.62)
      .setRotation(troughRot).setFriction(0.2).setRestitution(0.02)
      .setCollisionGroups(cg(G.STATIC, G.DROP)),
    'trough');
  const trough2Rot = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.5, 0, -0.2, 'ZXY'));
  addStatic(
    RAPIER.ColliderDesc.cuboid(0.7, 0.03, 0.6).setTranslation(1.95, 0.5, 1.05)
      .setRotation(trough2Rot).setFriction(0.2).setRestitution(0.02)
      .setCollisionGroups(cg(G.STATIC, G.DROP)),
    'trough');

  // ---------------------------------------------------------------- THE WHEEL
  const C = DIMS.wheelCenter;
  const wheel = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(C.x, C.y, C.z)
      .setRotation(qz(DIMS.wheelInitDeg * DEG))
      .setAngularDamping(TUNE.wheelDamping)
      .setLinearDamping(0.5));
  const wheelFilter = cg(G.WHEEL, G.PAWL | G.DROP);
  {
    tag(world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.24, 0.17).setRotation(qx(Math.PI / 2))
        .setDensity(250).setCollisionGroups(wheelFilter), wheel), 'wheel');
    tag(world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.55, 0.065).setRotation(qx(Math.PI / 2))
        .setDensity(250).setCollisionGroups(wheelFilter), wheel), 'wheel');
    for (let i = 0; i < DIMS.nCups; i++) {
      const a = i * 36 * DEG;
      // spoke
      tag(world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.045, 0.78, 0.04)
          .setTranslation(0.88 * Math.cos(a), 0.88 * Math.sin(a), 0)
          .setRotation(qz(a - Math.PI / 2)).setDensity(60).setCollisionGroups(wheelFilter),
        wheel), 'wheel');
      // rim chord
      const b = a + 18 * DEG;
      tag(world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.556, 0.04, 0.055)
          .setTranslation(DIMS.rRim * Math.cos(b), DIMS.rRim * Math.sin(b), 0)
          .setRotation(qz(b + Math.PI / 2)).setDensity(70).setCollisionGroups(wheelFilter),
        wheel), 'wheel');
      // escapement drive pin
      tag(world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.085, 0.035).setRotation(qx(Math.PI / 2))
          .setTranslation(DIMS.rPin * Math.cos(a), DIMS.rPin * Math.sin(a), DIMS.pinZ)
          .setDensity(350).setFriction(0.0).setRestitution(0.0)
          .setCollisionGroups(wheelFilter)
          .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
        wheel), 'pin');
      // scoop (cup): local x = scoop axis (tilted back from radial)
      const ca = a + DIMS.cupOffsetDeg * DEG;
      const rot = qz(ca + DIMS.cupTiltDeg * DEG);
      const place = (lx, ly, lz) => new THREE.Vector3(lx, ly, lz).applyQuaternion(qz(ca));
      const cupF = cg(G.WHEEL, G.DROP | G.PAWL);
      const cupCol = (hx, hy, hz, lx, ly, lz) => {
        const p = place(lx, ly, lz);
        tag(world.createCollider(
          RAPIER.ColliderDesc.cuboid(hx, hy, hz)
            .setTranslation(p.x, p.y, p.z).setRotation(rot)
            .setDensity(30).setFriction(0.35).setRestitution(0.0)
            .setCollisionGroups(cupF)
            .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
          wheel), 'cup');
      };
      cupCol(0.045, 0.38, 0.17, 1.45, 0, 0);          // floor (thick: anti-tunnel)
      cupCol(0.21, 0.02, 0.17, 1.66, 0.36, 0);        // tangential wall +
      cupCol(0.21, 0.02, 0.17, 1.66, -0.36, 0);       // tangential wall -
      cupCol(0.21, 0.38, 0.02, 1.66, 0, 0.17);        // side wall z+
      cupCol(0.21, 0.38, 0.02, 1.66, 0, -0.17);       // side wall z-
    }
    // face gear G1: 12 pegs on the front face (12:4 vs shaft lantern pinion)
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 + 15) * DEG;
      tag(world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.21, 0.032).setRotation(qx(Math.PI / 2))
          .setTranslation(0.55 * Math.cos(a), 0.55 * Math.sin(a), 0.675)
          .setDensity(200).setCollisionGroups(cg(G.WHEEL, NONE)),
        wheel), 'wheel');
    }
  }
  world.createImpulseJoint(
    RAPIER.JointData.revolute({ x: C.x, y: C.y, z: C.z }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
    frame, wheel, true);

  // ---------------------------------------------------------------- THE PAWLS
  const pawls = [];
  for (const [idx, angDeg] of DIMS.pawlAngles.entries()) {
    const a = angDeg * DEG;
    const ur = new THREE.Vector2(Math.cos(a), Math.sin(a));   // radial out
    const tip = new THREE.Vector3(
      C.x + DIMS.tipRadius * ur.x, C.y + DIMS.tipRadius * ur.y, DIMS.pinZ);
    const pivot = new THREE.Vector3(
      tip.x + DIMS.pawlL * ur.x, tip.y + DIMS.pawlL * ur.y, DIMS.pinZ);
    const body = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic().setTranslation(pivot.x, pivot.y, pivot.z)
        .setAngularDamping(TUNE.pawlDamping));
    const filt = cg(G.PAWL, G.WHEEL | G.STATIC);
    const wTip = new THREE.Vector3(-DIMS.pawlL * ur.x, -DIMS.pawlL * ur.y, 0); // pivot->tip
    const armAng = Math.atan2(wTip.y, wTip.x);
    // arm stops short of the pin circle (pins pass beneath it); only the tip
    // ball dips into the pin path — so pins can never strike the arm's side.
    const armFrac = 0.62;
    tag(world.createCollider(
      RAPIER.ColliderDesc.cuboid(DIMS.pawlL * armFrac / 2, 0.022, 0.022)
        .setTranslation(wTip.x * armFrac / 2, wTip.y * armFrac / 2, 0).setRotation(qz(armAng))
        .setDensity(150).setCollisionGroups(filt),
      body), 'pawl');
    tag(world.createCollider(
      RAPIER.ColliderDesc.ball(0.055)
        .setTranslation(wTip.x, wTip.y, 0)
        .setDensity(TUNE.pawlTipMass / (4 / 3 * Math.PI * Math.pow(0.055, 3)))
        .setFriction(0.0).setRestitution(0.0)
        .setCollisionGroups(filt)
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      body), 'pawlTip' + idx);
    // bob pendulum arm (down, then jog +z so the bob clears the wheel plane)
    tag(world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.016, DIMS.bobL / 2, 0.016)
        .setTranslation(0, -DIMS.bobL / 2, 0).setDensity(120).setCollisionGroups(cg(G.PAWL, NONE)),
      body), 'pawl');
    tag(world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.016, 0.016, 0.15)
        .setTranslation(0, -DIMS.bobL, 0.15).setDensity(120).setCollisionGroups(cg(G.PAWL, NONE)),
      body), 'pawl');
    tag(world.createCollider(
      RAPIER.ColliderDesc.ball(0.085)
        .setTranslation(0, -DIMS.bobL - 0.02, 0.30)
        .setDensity(TUNE.pawlBobMass / (4 / 3 * Math.PI * Math.pow(0.085, 3)))
        .setCollisionGroups(cg(G.PAWL, NONE)),
      body), 'pawlBob');
    world.createImpulseJoint(
      RAPIER.JointData.revolute({ x: pivot.x, y: pivot.y, z: pivot.z }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
      frame, body, true);
    // stop peg (prevents backward swing) on the -v side of the tip
    const v = new THREE.Vector2(Math.sin(a), -Math.cos(a)); // pin travel dir (CW wheel)
    addStatic(
      RAPIER.ColliderDesc.cylinder(0.1, 0.03).setRotation(qx(Math.PI / 2))
        .setTranslation(tip.x - v.x * 0.115, tip.y - v.y * 0.115, DIMS.pinZ)
        .setFriction(0.0).setRestitution(0.0)
        .setCollisionGroups(cg(G.STATIC, G.PAWL)),
      'stop');
    pawls.push({ body, pivot, tip, angDeg });
  }

  // ---------------------------------------------------------------- VERTICAL SHAFT
  const S = DIMS.shaftPos;
  const shaft = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setTranslation(S.x, S.y, S.z)
      .setAngularDamping(0.4));
  if (DIMS.shaftInitAngle) shaft.setRotation(qy(DIMS.shaftInitAngle * DEG), true);
  const shaftF = cg(G.SHAFT, G.HAMMER | G.JACK);
  {
    const y0 = DIMS.shaftSpanY[0], y1 = DIMS.shaftSpanY[1];
    tag(world.createCollider(
      RAPIER.ColliderDesc.cylinder((y1 - y0) / 2, 0.04)
        .setTranslation(0, (y0 + y1) / 2 - S.y, 0).setDensity(250).setCollisionGroups(shaftF),
      shaft), 'shaft');
    // lantern pinions P1 (wheel height) and P2 (globe height) — no contact; gear constraints drive
    for (const cy of [0.0, 3.95]) {
      for (let i = 0; i < 4; i++) {
        const a = i * (Math.PI / 2) + 0.4;
        tag(world.createCollider(
          RAPIER.ColliderDesc.cylinder(0.36, 0.02)
            .setTranslation(0.183 * Math.cos(a), cy, 0.183 * Math.sin(a))
            .setDensity(150).setCollisionGroups(cg(G.SHAFT, NONE)),
          shaft), 'shaft');
      }
      for (const dy of [-0.38, 0.38]) {
        tag(world.createCollider(
          RAPIER.ColliderDesc.cylinder(0.018, 0.21)
            .setTranslation(0, cy + dy, 0).setDensity(200).setCollisionGroups(cg(G.SHAFT, NONE)),
          shaft), 'shaft');
      }
    }
    // cam disc + two pegs at different heights (H: hammer, J: jack)
    tag(world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.025, DIMS.camR)
        .setTranslation(0, DIMS.camY - S.y, 0).setDensity(350).setCollisionGroups(cg(G.SHAFT, NONE)),
      shaft), 'cam');
    const pegDefs = [
      { deg: DIMS.pegHAngle, y: 2.36, name: 'pegH' },
      { deg: DIMS.pegJAngle, y: 2.08, name: 'pegJ' },
    ];
    for (const pd of pegDefs) {
      const a = pd.deg * DEG;
      tag(world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.10, 0.034)
          .setTranslation(DIMS.camR * Math.cos(a), pd.y - S.y, DIMS.camR * Math.sin(a))
          .setFriction(0.05).setRestitution(0.0).setDensity(300)
          .setCollisionGroups(shaftF)
          .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
        shaft), pd.name);
    }
    // armillary carrier disc at top
    tag(world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.02, 0.3)
        .setTranslation(0, 8.85 - S.y, 0).setDensity(250).setCollisionGroups(cg(G.SHAFT, NONE)),
      shaft), 'shaft');
  }
  world.createImpulseJoint(
    RAPIER.JointData.revolute(
      { x: S.x, y: DIMS.shaftSpanY[0], z: S.z },
      { x: 0, y: DIMS.shaftSpanY[0] - S.y, z: 0 },
      { x: 0, y: 1, z: 0 }),
    frame, shaft, true);

  // ---------------------------------------------------------------- GLOBE
  const GC = DIMS.globeCenter;
  const globe = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setTranslation(GC.x, GC.y, GC.z)
      .setAngularDamping(0.3));
  tag(world.createCollider(
    RAPIER.ColliderDesc.ball(0.72).setDensity(16).setCollisionGroups(cg(G.GLOBE, NONE)),
    globe), 'globe');
  world.createImpulseJoint(
    RAPIER.JointData.revolute({ x: GC.x, y: GC.y, z: GC.z }, { x: 0, y: 0, z: 0 },
      { x: DIMS.globeAxis.x, y: DIMS.globeAxis.y, z: DIMS.globeAxis.z }),
    frame, globe, true);

  // ---------------------------------------------------------------- BELL
  const BP = DIMS.bellPivot;
  const bell = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setTranslation(BP.x, BP.y, BP.z)
      .setAngularDamping(1.6));
  const bellF = cg(G.BELL, G.HAMMER);
  tag(world.createCollider(
    RAPIER.ColliderDesc.cylinder(0.20, 0.135).setTranslation(0, -0.34, 0)
      .setDensity(320).setFriction(0.1).setRestitution(0.0)
      .setCollisionGroups(bellF).setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
    bell), 'bell');
  tag(world.createCollider(
    RAPIER.ColliderDesc.ball(0.145).setTranslation(0, -0.52, 0)
      .setDensity(320).setCollisionGroups(bellF).setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
    bell), 'bell');
  world.createImpulseJoint(
    RAPIER.JointData.revolute({ x: BP.x, y: BP.y, z: BP.z }, { x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }),
    frame, bell, true);

  // ---------------------------------------------------------------- HAMMER
  const HP = DIMS.hammerPivot;
  const hammer = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setTranslation(HP.x, HP.y, HP.z)
      .setAngularDamping(0.65));
  const hamF = cg(G.HAMMER, G.SHAFT | G.BELL);
  {
    tag(world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.028, 0.32, 0.028).setTranslation(0, -0.30, 0)
        .setDensity(250).setCollisionGroups(hamF),
      hammer), 'hammer');
    tag(world.createCollider(
      RAPIER.ColliderDesc.ball(0.078).setTranslation(0, -0.40, 0.09)
        .setDensity(850).setFriction(0.1).setRestitution(0.0)
        .setCollisionGroups(hamF).setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      hammer), 'hammerHead');
    // tail rod reaching the cam plane, then the follower plate
    tag(world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.02, 0.02, 0.26)
        .setTranslation(-0.27, -0.36, -0.14).setRotation(qy(1.05))
        .setDensity(120).setCollisionGroups(hamF),
      hammer), 'hammer');
    tag(world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.045, 0.07, 0.04)
        .setTranslation(-0.50, -0.36, -0.28)
        .setFriction(0.05).setRestitution(0.0).setDensity(120)
        .setCollisionGroups(hamF)
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      hammer), 'hammerPlate');
  }
  const hammerJoint = world.createImpulseJoint(
    RAPIER.JointData.revolute({ x: HP.x, y: HP.y, z: HP.z }, { x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }),
    frame, hammer, true);
  hammerJoint.setLimits([-0.55, 0.65]);

  // ---------------------------------------------------------------- JACK carriage
  const JP = DIMS.jackPos;
  const jack = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setTranslation(JP.x, JP.y, JP.z)
      .setAngularDamping(2.0).setLinearDamping(0.6));
  const jackF = cg(G.JACK, G.SHAFT);
  {
    tag(world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.14, 0.03, 0.20).setTranslation(0, 0, 0.10)
        .setDensity(200).setCollisionGroups(jackF),
      jack), 'jack');
    tag(world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.075, 0.15, 0.06).setTranslation(0, 0.20, 0.12)
        .setDensity(200).setCollisionGroups(cg(G.JACK, NONE)),
      jack), 'jack');
    tag(world.createCollider(
      RAPIER.ColliderDesc.ball(0.062).setTranslation(0, 0.42, 0.12)
        .setDensity(120).setCollisionGroups(cg(G.JACK, NONE)),
      jack), 'jack');
    // tail rod to follower plate at the cam's near side
    tag(world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.02, 0.02, 0.28)
        .setTranslation(0.14, -0.30, -0.14).setRotation(qy(-0.5))
        .setDensity(120).setCollisionGroups(jackF),
      jack), 'jack');
    tag(world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.035, 0.08, 0.05)
        .setTranslation(0.28, -0.34, -0.24)
        .setFriction(0.05).setRestitution(0.0).setDensity(120)
        .setCollisionGroups(jackF)
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      jack), 'jackPlate');
  }
  const jackJoint = world.createImpulseJoint(
    RAPIER.JointData.prismatic({ x: JP.x, y: JP.y, z: JP.z }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
    frame, jack, true);
  jackJoint.setLimits([-0.03, 0.46]);

  // ---------------------------------------------------------------- inertia calibration
  // measure effective inertia about an axis by applying a test torque impulse
  function measureInertia(body, axis) {
    const J = 0.4;
    const w0 = body.angvel();
    const d0 = w0.x * axis.x + w0.y * axis.y + w0.z * axis.z;
    body.applyTorqueImpulse({ x: axis.x * J, y: axis.y * J, z: axis.z * J }, true);
    const w1 = body.angvel();
    const d1 = w1.x * axis.x + w1.y * axis.y + w1.z * axis.z;
    body.applyTorqueImpulse({ x: -axis.x * J, y: -axis.y * J, z: -axis.z * J }, true);
    const dw = Math.abs(d1 - d0);
    return dw > 1e-6 ? J / dw : 50;
  }
  const ZAX = { x: 0, y: 0, z: 1 }, YAX = { x: 0, y: 1, z: 0 };
  const GAX = { x: DIMS.globeAxis.x, y: DIMS.globeAxis.y, z: DIMS.globeAxis.z };
  const I = {
    wheel: measureInertia(wheel, ZAX),
    shaft: measureInertia(shaft, YAX),
    globe: measureInertia(globe, GAX),
  };

  // gear pairs as velocity-ratio constraints enforced with torque impulses
  const gears = [
    { A: wheel, axA: ZAX, rA: 0.55, IA: I.wheel, B: shaft, axB: YAX, rB: 0.183, IB: I.shaft },
    { A: shaft, axA: YAX, rA: 0.183, IA: I.shaft, B: globe, axB: GAX, rB: 0.6405, IB: I.globe },
  ];
  function solveGears() {
    for (let it = 0; it < TUNE.gearIters; it++) {
      for (const g of gears) {
        const wA = g.A.angvel(), wB = g.B.angvel();
        const wa = wA.x * g.axA.x + wA.y * g.axA.y + wA.z * g.axA.z;
        const wb = wB.x * g.axB.x + wB.y * g.axB.y + wB.z * g.axB.z;
        const Cv = wa * g.rA + wb * g.rB;
        const lambda = -Cv / (g.rA * g.rA / g.IA + g.rB * g.rB / g.IB) * 0.9;
        g.A.applyTorqueImpulse({ x: g.axA.x * lambda * g.rA, y: g.axA.y * lambda * g.rA, z: g.axA.z * lambda * g.rA }, true);
        g.B.applyTorqueImpulse({ x: g.axB.x * lambda * g.rB, y: g.axB.y * lambda * g.rB, z: g.axB.z * lambda * g.rB }, true);
      }
    }
  }

  // ---------------------------------------------------------------- water drops
  const drops = [];
  let dropTimer = 0.4;
  // deterministic jitter so every run of the film plays identically
  let rngState = 1234567;
  const rand = () => ((rngState = (rngState * 1664525 + 1013904223) >>> 0) / 4294967296);
  function spawnDrop() {
    // aim the spout at whatever scoop is currently at the filling station
    // (the feed pipe alignment is a boundary condition, like in the real tower)
    const wq = wheel.rotation();
    const wang = 2 * Math.atan2(wq.z, wq.w) / DEG;
    let bestX = 0.93, bestD = 1e9;
    for (let i = 0; i < DIMS.nCups; i++) {
      const th = i * 36 + DIMS.cupOffsetDeg + wang;
      const d = Math.abs(th - 60);
      if (d < bestD) { bestD = d; bestX = 1.87 * Math.cos(th * DEG); }
    }
    const jx = (rand() - 0.5) * 0.08, jz = (rand() - 0.5) * 0.05;
    const b = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(bestX + jx, 4.92, jz)
        .setLinvel(0, -0.5, 0)
        .setCcdEnabled(true)
        .setLinearDamping(0.05).setAngularDamping(0.45));
    const c = RAPIER.ColliderDesc.ball(TUNE.dropRadius)
      .setDensity(TUNE.dropMass / (4 / 3 * Math.PI * Math.pow(TUNE.dropRadius, 3)))
      .setFriction(0.45).setRestitution(0.02)
      .setCollisionGroups(cg(G.DROP, G.WHEEL | G.STATIC | G.DROP));
    tag(world.createCollider(c, b), 'drop');
    drops.push({ body: b, collider: c, age: 0 });
  }
  function recycleDrops() {
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.age += DT;
      const p = d.body.translation();
      if (p.y < 0.42 || (p.y < 0.95 && p.x > 1.55) || d.age > 22) {
        world.removeRigidBody(d.body);
        tags.delete(d.collider.handle);
        drops.splice(i, 1);
      }
    }
  }

  // ---------------------------------------------------------------- events
  const eventQueue = new RAPIER.EventQueue(true);
  const listeners = { clack: [], bell: [], jack: [], plip: [], peg: [] };
  const on = (name, fn) => listeners[name].push(fn);
  const emit = (name, arg) => { for (const f of listeners[name]) f(arg); };
  let lastPlip = -10, lastBell = -10;

  function drainEvents(t) {
    eventQueue.drainCollisionEvents((h1, h2, started) => {
      if (!started) return;
      const t1 = tags.get(h1), t2 = tags.get(h2);
      if (DEBUG_EVENTS) console.log(`[evt] ${t1 ?? h1} x ${t2 ?? h2}`);
      if (!t1 || !t2) return;
      const has = (a, b) => (t1 === a && t2 === b) || (t1 === b && t2 === a);
      if (has('pawlTip0', 'pin') || has('pawlTip1', 'pin')) {
        emit('clack', { t, pawl: t1.startsWith('pawlTip') ? t1 : t2 });
      } else if (has('hammerHead', 'bell')) {
        if (t - lastBell > 1.6) { lastBell = t; emit('bell', { t }); }
      } else if (has('pegJ', 'jackPlate') || has('pegH', 'hammerPlate')) {
        emit('peg', { t, which: t1.startsWith('peg') ? t1 : t2 });
      } else if (has('drop', 'cup')) {
        if (t - lastPlip > 0.22) { lastPlip = t; emit('plip', { t }); }
      }
    });
  }

  // ---------------------------------------------------------------- main step
  let simTime = 0;
  function step() {
    dropTimer -= DT;
    if (dropTimer <= 0) { dropTimer += TUNE.dropInterval; if (drops.length < TUNE.maxDrops) spawnDrop(); }
    // jack carriage return spring (physical force along its rail)
    {
      const p = jack.translation();
      const v = jack.linvel();
      const F = -TUNE.jackSpringK * (p.z - DIMS.jackRest) - TUNE.jackSpringC * v.z;
      jack.applyImpulse({ x: 0, y: 0, z: F * DT }, true);
    }
    world.step(eventQueue);
    solveGears();
    drainEvents(simTime);
    recycleDrops();
    simTime += DT;
  }

  // pre-charge: the first scoop already holds some water when the film starts
  for (let i = 0; i < 18; i++) spawnDrop();

  return {
    world, step, on, tags,
    bodies: { wheel, pawls: pawls.map(p => p.body), shaft, globe, bell, hammer, jack },
    drops,
    get simTime() { return simTime; },
    set simTime(v) { simTime = v; },
    inertia: I,
    DIMS,
    RAPIER,
  };
}

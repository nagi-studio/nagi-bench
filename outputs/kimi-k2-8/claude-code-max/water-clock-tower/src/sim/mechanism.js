// 水运仪象台 — physics mechanism (shared by browser view and Node test harness).
// Every mechanical motion in the film comes out of this Rapier simulation:
// water mass -> wheel torque -> gravity escapement (anchor) -> gear train ->
// crown wheel -> vertical shaft -> armillary / globe; cam shaft -> jacks.
import RAPIER from '@dimforge/rapier3d-compat';

export const DT = 1 / 240; // fixed physics timestep (s)
export const G = 9.81;

// ---------------------------------------------------------------- layout ---
// Y up, Z toward viewer, X right (seen from the front). Units: meters.
// z-planes: prism .70 | pins/anchor .42 | buckets ±.25 | cams .15/.62/.90
//           A: G0a+G1a -.50 | B: G0c+G4a -.75 | C: G1b+G5a -.85 | D: G4b+G3 -1.00
export const L = {
  wheel: { x: 0, y: 3.0, z: 0 },          // water-wheel axle (axis Z)
  buckets: 24,
  bucketR: 1.2,
  bucketSize: [0.30, 0.26, 0.50],          // tangential, radial, axial
  bucketPhaseDeg: -6,                      // bucket 0 sits at the fill point at rest
  pinR: 1.08,
  pinRad: 0.05,
  pinZ: 0.42,
  pinLen: 0.26,
  pinPhaseDeg: -4,                         // pins rest at 86°/101° against the fingers
  restDiskR: 1.0,                          // finger rests on this disk between pins
  anchor: { x: 0, y: 4.58, z: 0.42 },      // escapement rocker pivot (axis Z)
  fillAngleDeg: 84,                        // bucket angle under the spout
  fillLoDeg: 76, fillHiDeg: 90,            // only fill a bucket just before TDC
  dumpLoDeg: 46,
  dumpHiDeg: 70,                           // spill zone past the crest
  flowRate: 6.5,                           // kg/s
  bucketCap: 17,
  dumpRate: 60,                            // kg/s while spilling
  // display train (to prism / armillary / globe)
  g0a: { teeth: 16, r: 0.44, z: -0.50 },     // on wheel
  g1a: { teeth: 36, r: 0.99, z: -0.50 },     // on S1  -> S1 = -0.444 x wheel
  g1w: { teeth: 12, r: 0.21, z: -0.90, depth: 0.14 }, // pinion on S1 -> S7
  g7a: { teeth: 24, r: 0.48, z: -0.90, module: 0.04 },  // on S7  -> S7 = +0.222 x wheel
  p7:  { teeth: 30, r: 0.60, z: -0.68, module: 0.04 },  // BIG pinion on S7 -> crown (shields G7a)
  crown: { pegs: 18, r: 0.36, x: -0.403, y: 5.94, z: -0.32 }, // face gear, axis Y -> S2
  s1: { x: 0, y: 4.442 },
  s7: { x: -0.403, y: 5.017 },
  // cam train (to the jacks)
  g0c: { teeth: 30, r: 0.825, z: -0.75 },  // on wheel
  g4a: { teeth: 12, r: 0.33, z: -0.75 },   // on S4  -> S4 = -2.5 x wheel
  g4b: { teeth: 24, r: 0.66, z: -1.00 },   // on S4
  g3:  { teeth: 10, r: 0.275, z: -1.00 },  // on S3  -> S3 = +6 x wheel
  s4: { x: 1.096, y: 3.399 },
  s3: { x: 1.260, y: 4.331 },
  camBase: 0.15,
  camLift: 0.27,
  rodX: 1.260,
  prism: { r: 0.42, len: 0.5, z: 0.87 },   // time drum on S1 front end
  bell: { x: 2.12, y: 5.55, z: 0.75 },
  bellPivot: { x: 2.12, y: 5.93, z: 0.75 },
  hammerBellPivot: { x: 1.85, y: 6.02, z: 0.75 },
  drum: { x: 2.18, y: 5.58, z: 0.15 },
  hammerDrumPivot: { x: 1.85, y: 6.02, z: 0.15 },
  platformRod: { x: 1.260, z: 0.90 },
  platform: { x: 0.88, y: 5.45, z: 0.90 },
};

const DEG = Math.PI / 180;
const TAU = Math.PI * 2;

// tooth profile (trapezoid teeth mesh cleanly; module = tooth size)
const TOOTH = { widthK: 0.40, tipK: 0.26, depth: 0.16 };

let RAPIER_READY = null;
export function initRapier() {
  if (!RAPIER_READY) RAPIER_READY = RAPIER.init();
  return RAPIER_READY;
}

function zAngle(q) {
  return Math.atan2(2 * (q.w * q.z + q.x * q.y), 1 - 2 * (q.y * q.y + q.z * q.z));
}
function yAngle(q) {
  return Math.atan2(2 * (q.w * q.y + q.x * q.z), 1 - 2 * (q.y * q.y + q.x * q.x));
}
function quatZ(a) { return { x: 0, y: 0, z: Math.sin(a / 2), w: Math.cos(a / 2) }; }
function quatX(a) { return { x: Math.sin(a / 2), y: 0, z: 0, w: Math.cos(a / 2) }; }
const norm = (a) => ((a % TAU) + TAU) % TAU;

// For an external gear pair: driver teeth N1 with tooth 0 at world angle th1,
// center-line direction lambda (gear1 -> gear2): a meshing angle for gear2.
function meshAngle(N1, th1, lambda, N2) {
  const a1 = lambda - th1;
  const b2 = (Math.PI - N1 * a1) / N2;
  return norm(lambda + Math.PI - b2);
}

// Pin gears (lantern-style): cylindrical pins on a root disk. Round-on-round
// contacts mesh smoothly in the solver (no straight-flank wedging).
function buildGear(world, body, { teeth, r, z, phase = 0, depth = TOOTH.depth, density = 120, module = 0.055 }) {
  const rPin = module * 0.52;
  const root = r - rPin - 0.012;
  world.createCollider(
    RAPIER.ColliderDesc.cylinder(depth / 2, root)
      .setRotation(quatX(Math.PI / 2)).setTranslation(0, 0, z).setDensity(density).setFriction(0.08), body);
  for (let k = 0; k < teeth; k++) {
    const a = phase + k * TAU / teeth;
    world.createCollider(
      RAPIER.ColliderDesc.cylinder(depth / 2, rPin)
        .setRotation(quatX(Math.PI / 2))
        .setTranslation(Math.cos(a) * r, Math.sin(a) * r, z)
        .setDensity(density).setFriction(0.08), body);
  }
}

function buildCam(world, body, { z, lobes, phase = 0, base = L.camBase, lift = L.camLift, riseDeg = 65, dropDeg = 22, thickness = 0.07 }) {
  world.createCollider(
    RAPIER.ColliderDesc.cylinder(thickness / 2, base)
      .setRotation(quatX(Math.PI / 2)).setTranslation(0, 0, z).setDensity(300).setFriction(0.1), body);
  for (let i = 0; i < lobes; i++) {
    const a0 = phase + i * TAU / lobes;
    const a1 = a0 + riseDeg * DEG;
    const a2 = a1 + dropDeg * DEG;
    const rTop = base + lift;
    const pts = [];
    const push = (r, a, zz) => pts.push(r * Math.cos(a), r * Math.sin(a), zz);
    for (const zz of [-thickness / 2, thickness / 2]) {
      push(base * 0.9, a0, zz);
      push(rTop, a1, zz);
      push(base * 0.9, a2, zz);
      push(base * 0.55, (a0 + a1) / 2, zz);
    }
    world.createCollider(
      RAPIER.ColliderDesc.convexHull(new Float32Array(pts))
        .setTranslation(0, 0, z).setDensity(300).setFriction(0.1), body);
  }
}

// tunables (adjusted via the test harness)
export const TUNE = {
  bobDensity: 340,      // counterweight mass -> release threshold
  fingerDensity: 700,   // heavier finger = slower, contact stays on the pin
  beamDensity: 500,
  rampTipRound: 0.055,  // rounded finger tip radius
};

// ------------------------------------------------------------------ build ---
export async function createSim() {
  await initRapier();
  const world = new RAPIER.World({ x: 0, y: -G, z: 0 });
  world.timestep = DT;
  world.numSolverIterations = 8;

  const events = new RAPIER.EventQueue(true);
  const meta = new Map();
  const tag = (collider, t) => { meta.set(collider.handle, t); return collider; };

  const frame = world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  world.createCollider(
    RAPIER.ColliderDesc.cuboid(14, 0.1, 14).setTranslation(0, -0.1, 0).setFriction(0.6), frame);

  // ==== water wheel (S0) ===================================================
  const wheel = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setCanSleep(false)
      .setTranslation(L.wheel.x, L.wheel.y, L.wheel.z)
      .setAngularDamping(0.18)
      .setCcdEnabled(true));
  world.createCollider(
    RAPIER.ColliderDesc.cylinder(0.70, 0.11).setRotation(quatX(Math.PI / 2)).setTranslation(0, 0, -0.20).setDensity(300), wheel);
  for (let i = 0; i < L.buckets; i++) {
    const a = (90 + L.bucketPhaseDeg + i * 360 / L.buckets) * DEG;
    world.createCollider(
      RAPIER.ColliderDesc.cylinder(L.bucketSize[2] / 2, 0.15)
        .setRotation(quatX(Math.PI / 2))
        .setTranslation(Math.cos(a) * L.bucketR, Math.sin(a) * L.bucketR, 0)
        .setDensity(42).setFriction(0.25), wheel);
    const pa = (90 + L.pinPhaseDeg + i * 360 / L.buckets) * DEG;
    const p = RAPIER.ColliderDesc.cylinder(L.pinLen / 2, L.pinRad)
      .setRotation(quatX(Math.PI / 2))
      .setTranslation(Math.cos(pa) * L.pinR, Math.sin(pa) * L.pinR, L.pinZ)
      .setMass(0.25).setFriction(0.05)
      .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
    tag(world.createCollider(p, wheel), 'pin');
  }
  buildGear(world, wheel, { teeth: L.g0a.teeth, r: L.g0a.r, z: L.g0a.z, phase: 0 });
  buildGear(world, wheel, { teeth: L.g0c.teeth, r: L.g0c.r, z: L.g0c.z, phase: 0 });
  // rest disk: the escapement finger rests on it between pins (vertical support,
  // so the counterweight produces no tangential recoil on the pins)
  world.createCollider(
    RAPIER.ColliderDesc.cylinder(0.06, L.restDiskR)
      .setRotation(quatX(Math.PI / 2)).setTranslation(0, 0, L.pinZ).setDensity(150).setFriction(0.1), wheel);
  const wheelJoint = world.createImpulseJoint(
    RAPIER.JointData.revolute(
      { x: L.wheel.x, y: L.wheel.y, z: L.wheel.z }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
    frame, wheel, true);

  // ==== escapement anchor (天衡) ===========================================
  const anchor = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setCanSleep(false)
      .setTranslation(L.anchor.x, L.anchor.y, L.anchor.z)
      .setAngularDamping(0.10)
      .setCcdEnabled(true));
  {
    const beam = RAPIER.ColliderDesc.cuboid(0.32, 0.042, 0.05)
      .setTranslation(0.03, 0, 0).setDensity(TUNE.beamDensity).setFriction(0.1);
    tag(world.createCollider(beam, anchor), 'beam');
    const bob = RAPIER.ColliderDesc.cuboid(0.075, 0.10, 0.065)
      .setTranslation(0.35, -0.03, 0).setDensity(TUNE.bobDensity).setFriction(0.2);
    tag(world.createCollider(bob, anchor), 'bob');
    // finger: vertical post whose flat bottom rests on the rest disk; a ramp on
    // its lower-left lets a pin cam it up and over (release)
    const fp = [
      [0.085, -0.03], [0.185, -0.03],
      [0.185, -0.575], [0.115, -0.575],
      [0.085, -0.470],
    ];
    const pts = [];
    for (const zz of [-0.045, 0.045]) for (const [px, py] of fp) pts.push(px, py, zz);
    const d = RAPIER.ColliderDesc.convexHull(new Float32Array(pts))
      .setDensity(TUNE.fingerDensity).setFriction(0.05)
      .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
    tag(world.createCollider(d, anchor), 'finger');
  }
  const anchorJoint = world.createImpulseJoint(
    RAPIER.JointData.revolute(
      { x: L.anchor.x, y: L.anchor.y, z: L.anchor.z }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
    frame, anchor, true);
  anchorJoint.setLimits(-0.05, 0.9);

  // ==== S1 display shaft: G1a + G1b + prism ================================
  const s1 = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setCanSleep(false)
      .setTranslation(L.s1.x, L.s1.y, 0)
      .setAngularDamping(0.08)
      .setCcdEnabled(true));
  world.createCollider(
    RAPIER.ColliderDesc.cylinder(1.10, 0.055).setRotation(quatX(Math.PI / 2)).setTranslation(0, 0, 0.05).setDensity(400), s1);
  {
    const a1 = meshAngle(L.g0a.teeth, 0, Math.PI / 2, L.g1a.teeth);
    buildGear(world, s1, { teeth: L.g1a.teeth, r: L.g1a.r, z: L.g1a.z, phase: a1, density: 90 });
    // wide pinion (drives S7); phase free — G7a is meshed against it below
    buildGear(world, s1, { teeth: L.g1w.teeth, r: L.g1w.r, z: L.g1w.z, phase: 0, depth: L.g1w.depth, density: 200 });
    const prism = RAPIER.ColliderDesc.cylinder(L.prism.len / 2, L.prism.r)
      .setRotation(quatX(Math.PI / 2)).setTranslation(0, 0, L.prism.z)
      .setMass(10).setFriction(0.3);
    tag(world.createCollider(prism, s1), 'prism');
  }
  world.createImpulseJoint(
    RAPIER.JointData.revolute({ x: L.s1.x, y: L.s1.y, z: 0 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
    frame, s1, true);

  // ==== S7 crown-drive shaft: G7a + big pinion P7 ==========================
  const s7 = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setCanSleep(false)
      .setTranslation(L.s7.x, L.s7.y, 0)
      .setAngularDamping(0.06)
      .setCcdEnabled(true));
  world.createCollider(
    RAPIER.ColliderDesc.cylinder(0.19, 0.045).setRotation(quatX(Math.PI / 2)).setTranslation(0, 0, -0.81).setDensity(400), s7);
  {
    const lambda = Math.atan2(L.s7.y - L.s1.y, L.s7.x - L.s1.x);
    const a7 = meshAngle(L.g1w.teeth, 0, lambda, L.g7a.teeth); // G1w tooth0 at world 0
    buildGear(world, s7, { teeth: L.g7a.teeth, r: L.g7a.r, z: L.g7a.z, phase: a7, depth: 0.14, density: 120, module: L.g7a.module });
    // P7: a tooth must point +Y at t=0 to meet the crown gap (teeth every 12°)
    const p7Phase = norm(Math.PI / 2) % (TAU / L.p7.teeth);
    buildGear(world, s7, { teeth: L.p7.teeth, r: L.p7.r, z: L.p7.z, phase: p7Phase, depth: 0.14, density: 200, module: L.p7.module });
  }
  world.createImpulseJoint(
    RAPIER.JointData.revolute({ x: L.s7.x, y: L.s7.y, z: 0 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
    frame, s7, true);

  // ==== S2 vertical shaft: crown + globe + armillary =======================
  const s2 = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setCanSleep(false)
      .setTranslation(L.crown.x, L.crown.y, L.crown.z)
      .setAngularDamping(0.12));
  {
    world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.045, 0.46).setTranslation(0, 0.10, 0).setDensity(150).setFriction(0.08), s2);
    const pegPitch = TAU / L.crown.pegs;
    const pegPhase = norm(-Math.PI / 2 - pegPitch / 2);
    for (let k = 0; k < L.crown.pegs; k++) {
      const a = pegPhase + k * pegPitch;
      const peg = RAPIER.ColliderDesc.cylinder(0.19, 0.032)
        .setTranslation(Math.cos(a) * L.crown.r, -0.13, Math.sin(a) * L.crown.r)
        .setDensity(500).setFriction(0.06);
      tag(world.createCollider(peg, s2), 'peg');
    }
    world.createCollider(
      RAPIER.ColliderDesc.cylinder(1.9, 0.05).setTranslation(0, 1.95, 0).setDensity(300), s2);
    const globe = RAPIER.ColliderDesc.ball(0.55).setTranslation(0, 2.40, 0).setDensity(160);
    tag(world.createCollider(globe, s2), 'globe');
    const arm = RAPIER.ColliderDesc.ball(0.85).setTranslation(0, 3.70, 0).setDensity(28);
    tag(world.createCollider(arm, s2), 'armillary');
  }
  world.createImpulseJoint(
    RAPIER.JointData.revolute({ x: L.crown.x, y: L.crown.y, z: L.crown.z }, { x: 0, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }),
    frame, s2, true);

  // ==== S4 counter shaft ====================================================
  const s4 = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setCanSleep(false)
      .setTranslation(L.s4.x, L.s4.y, 0)
      .setAngularDamping(0.04)
      .setCcdEnabled(true));
  {
    const lambda = Math.atan2(L.s4.y - L.wheel.y, L.s4.x - L.wheel.x);
    const a4 = meshAngle(L.g0c.teeth, 0, lambda, L.g4a.teeth);
    buildGear(world, s4, { teeth: L.g4a.teeth, r: L.g4a.r, z: L.g4a.z, phase: a4, depth: 0.14, density: 200 });
    world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.30, 0.05).setRotation(quatX(Math.PI / 2)).setTranslation(0, 0, -0.85).setDensity(400), s4);
    buildGear(world, s4, { teeth: L.g4b.teeth, r: L.g4b.r, z: L.g4b.z, phase: 0, depth: 0.14, density: 150 });
  }
  world.createImpulseJoint(
    RAPIER.JointData.revolute({ x: L.s4.x, y: L.s4.y, z: 0 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
    frame, s4, true);

  // ==== S3 cam shaft ========================================================
  const s3 = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setCanSleep(false)
      .setTranslation(L.s3.x, L.s3.y, 0)
      .setAngularDamping(0.025)
      .setCcdEnabled(true));
  {
    const lambda = Math.atan2(L.s3.y - L.s4.y, L.s3.x - L.s4.x);
    const a3 = meshAngle(L.g4b.teeth, 0, lambda, L.g3.teeth); // G4b tooth0 at world 0
    buildGear(world, s3, { teeth: L.g3.teeth, r: L.g3.r, z: L.g3.z, phase: a3, depth: 0.14, density: 200 });
    world.createCollider(
      RAPIER.ColliderDesc.cylinder(1.05, 0.045).setRotation(quatX(Math.PI / 2)).setTranslation(0, 0, -0.05).setDensity(400), s3);
    buildCam(world, s3, { z: 0.15, lobes: 4, phase: CAM_PHASE.drum * DEG, riseDeg: 80, dropDeg: 10, lift: 0.15 });
    buildCam(world, s3, { z: 0.75, lobes: 4, phase: CAM_PHASE.drum * DEG, riseDeg: 80, dropDeg: 10, lift: 0.15 });
    buildCam(world, s3, { z: 0.90, lobes: 4, phase: CAM_PHASE.drum * DEG, riseDeg: 80, dropDeg: 10, lift: 0.15 });
  }
  world.createImpulseJoint(
    RAPIER.JointData.revolute({ x: L.s3.x, y: L.s3.y, z: 0 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
    frame, s3, true);

  // ==== follower rods =======================================================
  const mkRod = (z, topY) => {
    const rod = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic().setCanSleep(false)
        .setTranslation(L.rodX, 0, z)
        .setLinearDamping(0.4).setAngularDamping(0.5).setCcdEnabled(true));
    const bottomY = L.s3.y + L.camBase + 0.05;
    const len = topY - bottomY;
    world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.024, len / 2, 0.024).setTranslation(0, bottomY + len / 2, 0).setDensity(50), rod);
    // flat-faced follower: contact normal stays vertical, no side-bind on the guide
    const pad = RAPIER.ColliderDesc.cuboid(0.09, 0.018, 0.06)
      .setTranslation(0, bottomY, 0).setDensity(200).setFriction(0.0);
    tag(world.createCollider(pad, rod), 'roller');
    world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.05, 0.025, 0.05).setTranslation(0, topY, 0).setDensity(200), rod);
    const j = world.createImpulseJoint(
      RAPIER.JointData.prismatic({ x: L.rodX, y: 0, z }, { x: 0, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }),
      frame, rod, true);
    j.setLimits(-0.02, 0.34);
    return { rod, topY };
  };
  const rodDrum = mkRod(0.15, L.hammerDrumPivot.y - 0.055);

  // ==== hammers =============================================================
  const mkHammer = (pivot, tagName) => {
    const h = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic().setCanSleep(false)
        .setTranslation(pivot.x, pivot.y, pivot.z)
        .setAngularDamping(0.06).setCcdEnabled(true));
    world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.28, 0.030, 0.030).setTranslation(-0.30, 0, 0).setDensity(140), h);
    world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.032, 0.36, 0.032).setTranslation(0, -0.36, 0).setDensity(140), h);
    const head = RAPIER.ColliderDesc.cuboid(0.055, 0.075, 0.055)
      .setTranslation(0.01, -0.75, 0).setDensity(700).setFriction(0.25).setRestitution(0.12)
      .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS | RAPIER.ActiveEvents.CONTACT_FORCE_EVENTS)
      .setContactForceEventThreshold(0.1);
    tag(world.createCollider(head, h), tagName);
    const j = world.createImpulseJoint(
      RAPIER.JointData.revolute({ x: pivot.x, y: pivot.y, z: pivot.z }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
      frame, h, true);
    j.setLimits(-0.75, 0.65);
    return h;
  };
  const hammerDrum = mkHammer(L.hammerDrumPivot, 'hammerDrum');

  // ==== bell ================================================================
  const bell = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setCanSleep(false)
      .setTranslation(L.bellPivot.x, L.bellPivot.y, L.bellPivot.z)
      .setAngularDamping(0.6));
  {
    const prof = [
      [0.03, -0.06], [0.14, -0.10], [0.20, -0.22], [0.235, -0.36], [0.24, -0.44], [0.19, -0.47], [0.05, -0.47],
    ];
    const pts = [];
    for (const [r, y] of prof) {
      for (let k = 0; k < 10; k++) {
        const a = k * TAU / 10;
        pts.push(Math.cos(a) * r, y, Math.sin(a) * r);
      }
    }
    const d = RAPIER.ColliderDesc.convexHull(new Float32Array(pts))
      .setMass(4.2).setFriction(0.3).setRestitution(0.15)
      .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS | RAPIER.ActiveEvents.CONTACT_FORCE_EVENTS)
      .setContactForceEventThreshold(1.5);
    tag(world.createCollider(d, bell), 'bell');
    const j = world.createImpulseJoint(
      RAPIER.JointData.revolute(
        { x: L.bellPivot.x, y: L.bellPivot.y, z: L.bellPivot.z }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
      frame, bell, true);
    j.setLimits(-0.5, 0.5);
  }

  // ==== drum (static) =======================================================
  {
    const drumBody = world.createRigidBody(
      RAPIER.RigidBodyDesc.fixed().setTranslation(L.drum.x, L.drum.y, L.drum.z));
    const d = RAPIER.ColliderDesc.cylinder(0.20, 0.33)
      .setRotation(quatZ(Math.PI / 2))
      .setFriction(0.4)
      .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS | RAPIER.ActiveEvents.CONTACT_FORCE_EVENTS)
      .setContactForceEventThreshold(0.1);
    tag(world.createCollider(d, drumBody), 'drum');
  }

  // ---------------------------------------------------------------- state ---
  const state = {
    time: 0,
    valveOpen: false,
    water: new Float64Array(L.buckets),
    fillIndex: -1,
    dumping: [],
    wheelAngle: 0, wheelVel: 0, anchorAngle: 0,
    s1Angle: 0, s2Angle: 0, s3Angle: 0, s4Angle: 0, s7Angle: 0,
    cum: { wheel: 0, s1: 0, s2: 0, s3: 0, s4: 0, s7: 0, anchor: 0 },
    moving: false,
  };

  const bodies = {
    frame, wheel, anchor, s1, s2, s3, s4, s7,
    rodDrum: rodDrum.rod,
    hammerDrum, bell,
    wheelJoint,
  };

  const bucketLocal = [];
  for (let i = 0; i < L.buckets; i++) {
    const a = (90 + L.bucketPhaseDeg + i * 360 / L.buckets) * DEG;
    bucketLocal.push([Math.cos(a) * L.bucketR, Math.sin(a) * L.bucketR]);
  }

  function updateWaterMass() {
    let m = 0, mx = 0, my = 0;
    for (let i = 0; i < L.buckets; i++) {
      const w = state.water[i];
      if (w > 0) { m += w; mx += w * bucketLocal[i][0]; my += w * bucketLocal[i][1]; }
    }
    if (m > 1e-6) {
      wheel.setAdditionalMassProperties(
        m, { x: mx / m, y: my / m, z: 0 },
        { x: m * 0.6, y: m * 0.6, z: m * L.bucketR * L.bucketR },
        { x: 0, y: 0, z: 0, w: 1 }, true);
    } else {
      wheel.setAdditionalMassProperties(0, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0, w: 1 }, true);
    }
  }

  const outEvents = [];
  function step() {
    outEvents.length = 0;
    state.time += DT;

    const wa = state.wheelAngle;
    if (state.valveOpen) {
      let best = -1, bestD = 1e9;
      for (let i = 0; i < L.buckets; i++) {
        const a = norm((90 + L.bucketPhaseDeg + i * 360 / L.buckets) * DEG + wa);
        // only fill a bucket sitting just before top-dead-center under the spout
        if (a < L.fillLoDeg * DEG || a > L.fillHiDeg * DEG) continue;
        const d = Math.abs(a - L.fillAngleDeg * DEG);
        if (d < bestD) { bestD = d; best = i; }
      }
      state.fillIndex = best;
      if (best >= 0 && state.water[best] < L.bucketCap) {
        state.water[best] = Math.min(L.bucketCap, state.water[best] + L.flowRate * DT);
      }
    } else state.fillIndex = -1;

    state.dumping.length = 0;
    for (let i = 0; i < L.buckets; i++) {
      if (state.water[i] <= 0) continue;
      const a = norm((90 + L.bucketPhaseDeg + i * 360 / L.buckets) * DEG + wa) / DEG;
      if ((a > L.dumpLoDeg && a < L.dumpHiDeg) || a > 92 || a < 20) {
        state.water[i] = Math.max(0, state.water[i] - L.dumpRate * DT);
        if (a > L.dumpLoDeg && a < L.dumpHiDeg) state.dumping.push(i);
        if (state.water[i] === 0) outEvents.push({ type: 'dumped', bucket: i });
      }
    }
    updateWaterMass();

    world.step(events);

    const q = wheel.rotation();
    const prevMoving = state.moving;
    const prev = {
      wheel: state.wheelAngle, s1: state.s1Angle, s2: state.s2Angle,
      s3: state.s3Angle, s4: state.s4Angle, s7: state.s7Angle, anchor: state.anchorAngle,
    };
    state.wheelAngle = zAngle(q);
    state.wheelVel = wheel.angvel().z;
    state.anchorAngle = zAngle(anchor.rotation());
    state.s1Angle = zAngle(s1.rotation());
    state.s2Angle = yAngle(s2.rotation());
    state.s3Angle = zAngle(s3.rotation());
    state.s4Angle = zAngle(s4.rotation());
    state.s7Angle = zAngle(s7.rotation());
    const unwrap = (now, before) => {
      let d = now - before;
      if (d > Math.PI) d -= TAU; else if (d < -Math.PI) d += TAU;
      return d;
    };
    state.cum.wheel += unwrap(state.wheelAngle, prev.wheel);
    state.cum.s1 += unwrap(state.s1Angle, prev.s1);
    state.cum.s2 += unwrap(state.s2Angle, prev.s2);
    state.cum.s3 += unwrap(state.s3Angle, prev.s3);
    state.cum.s4 += unwrap(state.s4Angle, prev.s4);
    state.cum.s7 += unwrap(state.s7Angle, prev.s7);
    state.cum.anchor += unwrap(state.anchorAngle, prev.anchor);
    state.moving = Math.abs(state.wheelVel) > 0.12;
    if (state.moving && !prevMoving) outEvents.push({ type: 'release', t: state.time });
    if (!state.moving && prevMoving) outEvents.push({ type: 'lock', t: state.time });

    events.drainCollisionEvents((h1, h2, started) => {
      if (!started) return;
      const t1 = meta.get(h1), t2 = meta.get(h2);
      const pair = (a, b) => (t1 === a && t2 === b) || (t1 === b && t2 === a);
      if (pair('pin', 'finger')) outEvents.push({ type: 'tick', t: state.time });
      if (pair('beam', 'seat')) outEvents.push({ type: 'clack', t: state.time });
      if (pair('proller', 'wedge')) outEvents.push({ type: 'platform', t: state.time });
      if (pair('hammerDrum', 'drum')) outEvents.push({ type: 'drumHit', t: state.time });
      if (pair('hammerBell', 'bell')) outEvents.push({ type: 'bellHit', t: state.time });
    });
    events.drainContactForceEvents((ev) => {
      const t1 = meta.get(ev.collider1()), t2 = meta.get(ev.collider2());
      const pair = (a, b) => (t1 === a && t2 === b) || (t1 === b && t2 === a);
      const f = ev.totalForceMagnitude();
      if (pair('hammerBell', 'bell')) outEvents.push({ type: 'bell', force: f, t: state.time });
      if (pair('hammerDrum', 'drum')) outEvents.push({ type: 'drum', force: f, t: state.time });
    });

    return outEvents;
  }

  return {
    world, bodies, state, step, meta,
    setValve(v) { state.valveOpen = v; },
    bucketWorld(i) {
      const a = (90 + L.bucketPhaseDeg + i * 360 / L.buckets) * DEG + state.wheelAngle;
      return {
        x: L.wheel.x + Math.cos(a) * L.bucketR,
        y: L.wheel.y + Math.sin(a) * L.bucketR,
        z: 0, angle: a,
      };
    },
  };
}

// cam phases (deg on S3) — tuned against the step rhythm in test/simtest.mjs
export const CAM_PHASE = { drum: 148, bell: 300, platform: 250 };

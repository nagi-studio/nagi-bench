/**
 * Mechanism.js — the physical heart of the film.
 *
 * Every mechanical pose in the film comes from a Rapier rigid-body world.
 * Nothing here writes a transform: we add forces, impulses, springs and
 * gravity, then advance the engine with a fixed timestep. The render layer
 * only copies rigidBody.rotation() / rigidBody.translation() into Three.js.
 *
 * Emergent power path:
 *   1. water collects in the bucket under the spout, adding real downward
 *      force at the bucket's current world position on 枢轮;
 *   2. 天衡 (a counter-weighted lever) holds 天关 in the wheel pegs until the
 *      bucket is heavy enough; when it tips, a crank-slider linkage drives
 *      the 天锁 blade down in front of the next peg;
 *   3. the blade stops the wheel after exactly one 10° pitch, while the
 *      emptied bucket is dumped; the counterweight re-seats 天关 for the next beat;
 *   4. the wheel's bevel gear train (天梯 → 天柱) turns the 浑仪, 浑象 and
 *      the five-lobed 报时凸轮轴 through velocity-level gear constraints;
 *   5. each cam lobe pushes a 木人 carriage along its prismatic slide; return
 *      springs pull it home. 河车 counter-rotates, scooping water back to 天池.
 */
import RAPIER from '@dimforge/rapier3d-compat';

export const DEG = Math.PI / 180;
const PI2 = Math.PI * 2;

const vec = (x, y, z) => ({ x, y, z });
const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const qAxis = (axis, angle) => {
  const s = Math.sin(angle / 2);
  return { x: axis[0] * s, y: axis[1] * s, z: axis[2] * s, w: Math.cos(angle / 2) };
};
const qRot = (q, v) => {
  // rotate vector v by quaternion q
  const ix = q.w * v.x + q.y * v.z - q.z * v.y;
  const iy = q.w * v.y + q.z * v.x - q.x * v.z;
  const iz = q.w * v.z + q.x * v.y - q.y * v.x;
  const iw = -q.x * v.x - q.y * v.y - q.z * v.z;
  return {
    x: ix * q.w + iw * -q.x + iy * -q.z - iz * -q.y,
    y: iy * q.w + iw * -q.y + iz * -q.x - ix * -q.z,
    z: iz * q.w + iw * -q.z + ix * -q.y - iy * -q.x,
  };
};

export const GROUP = {
  WHEEL: (0x0001 << 16) | 0x0003,
  ESCAPEMENT: (0x0002 << 16) | 0x0003,
  CAM: (0x0004 << 16) | 0x000c,
  PUPPET: (0x0008 << 16) | 0x000c,
  NONE: 0,
};

export const CFG = {
  gravity: -9.81,
  substep: 1 / 120,

  // 枢轮 — the great driving wheel (36 buckets + 36 pegs, 10° per step)
  wheel: {
    center: [-2.15, 3.0, -0.25],
    rimRadius: 1.38,
    bucketRadius: 1.46,
    pegRadius: 1.60,
    pegSize: 0.05,
    bucketCount: 36,
    stepAngle: 10 * DEG,
    // chosen so that at rest 天关 rests exactly against a peg
    initialAngle: -5.583 * DEG,
    mass: 20,
    inertia: [32, 32, 55],
    angularDamping: 0.35,
    fullWaterForce: 330, // N at a brim-full bucket (≈ 33.6 kg of water)
    fillRate: 1.55, // fraction / second under the spout
    spoutAngle: 45 * DEG,
    spoutWindow: 5.1 * DEG,
  },

  // 天衡 — counter-weighted rocker carrying 天关 (hook) and a crank pin
  lever: {
    pivot: [-2.5, 5.02, -0.25],
    restAngle: -0.06,
    limits: [-0.06, 0.24],
    hookLocal: [0.35, -0.36, 0],
    hookRadius: 0.06,
    counterweightLocal: [1.28, 0, 0],
    mass: 6.9,
    inertia: [0.2, 0.4, 1.8],
    angularDamping: 0.5,
    crankRadius: 0.45,
    crankAngle: 140 * DEG,
  },

  // 天锁 — sliding index blade, driven from 天衡 by a connecting rod
  // (crank-slider). Catches the next peg exactly one pitch downstream.
  latch: {
    x: -1.909,
    z: -0.25,
    // solved from the crank circle: pin B rises from B0 to B1 as 天衡 falls
    pinYRetracted: 6.006,
    bladeHalfWidth: 0.035,
    bladeHalfDepth: 0.075,
    bladeTopEngaged: 5.62,
    bladeBottomEngaged: 4.54,
    rodLength: 1.14,
    travel: 0.23, // pin drops by this much (upwards-negative prismatic coord)
  },

  // 天梯 — horizontal bevel shaft along X
  drive: {
    y: 3.0,
    z: -0.88,
    x0: -2.15,
    x1: 0.15,
    inertia: [2.4, 0.9, 0.9],
  },
  // 天柱 — vertical main shaft along Y
  shaft: {
    x: 0.15,
    z: -1.10,
    yBottom: 1.5,
    yTop: 11.0,
    inertia: [3.2, 1.4, 3.2],
  },

  globe: {
    center: [0.15, 7.55, 0.10],
    radius: 1.14,
    polarTilt: 35 * DEG,
    ratio: 0.46,
    inertia: [2.0, 2.0, 2.0],
  },
  armillary: {
    center: [0.15, 11.55, 0.0],
    radius: 1.36,
    polarTilt: 35 * DEG,
    ratio: 0.55,
    inertia: [2.6, 2.6, 2.6],
  },

  lift: {
    center: [-4.86, 2.58, -1.05],
    radius: 1.08,
    ratio: -1.0,
    inertia: [9, 9, 18],
    mass: 28,
  },

  // 报时凸轮轴 + 五层木人
  report: {
    x: 3.15,
    z: 0.98,
    pivotY: 3.18,
    floorStep: 0.80,
    floorsY: [1.58, 2.38, 3.18, 3.98, 4.78],
    camRatio: 7.2, // one 10° tooth of 枢轮 -> 72° of cam -> next floor
    baseRadius: 0.14,
    camHalfHeight: 0.14,
    lobeReach: 0.44,
    camInertia: [0.5, 1.6, 0.5],
    restZ: 1.389,
    travel: 0.30,
    springK: 125,
    springC: 15,
    mass: 2.2,
    types: ['drum', 'bell', 'chime', 'bell', 'drum'], // bottom -> top
    camInitialAngle: 0,
    // at t=0 the first lobe already bears on floor 0, so start it extended
    initialExt: [0.296, 0, 0, 0, 0],
  },
};

export class Mechanism {
  static async create() {
    await RAPIER.init();
    return new Mechanism();
  }

  constructor() {
    this.R = RAPIER;
    this.world = new RAPIER.World({ x: 0, y: CFG.gravity, z: 0 });
    this.world.timestep = CFG.substep;
    this.world.numSolverIterations = 8;
    this.anchor = this.world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
    this.events = [];
    this.time = 0;
    this.stepCount = 0;
    this.joints = {};
    this._bodies = {};
    this.gears = [];
    this.gearPhi = { wheel: 0, drive: 0, shaft: 0, cam: 0, globe: 0, arm: 0, lift: 0 };

    const W = CFG.wheel;
    this.buckets = Array.from({ length: W.bucketCount }, () => ({ fill: 0 }));
    this.buckets[5].fill = 0.05; // first bucket sits under the spout
    this.bucketUnderSpout = 5;
    this.ticks = 0;
    this.lastStepIndex = 0;
    this.puppetActive = [true, false, false, false, false];
    this.armPhase = CFG.report.types.map((_, i) => i * 1.37);
    this.telemetry = {
      thetaWheel: W.initialAngle,
      thetaDrive: 0,
      thetaCam: CFG.report.camInitialAngle,
      thetaShaft: 0,
      thetaArm: 0,
      thetaGlobe: 0,
      thetaLift: 0,
      thetaLever: CFG.lever.restAngle,
      latchTravel: 0,
      totalFill: 0,
      waterTorque: 0,
    };
    this._angleState = {
      wheel: { raw: null, value: W.initialAngle },
      drive: { raw: null, value: 0 },
      cam: { raw: null, value: CFG.report.camInitialAngle },
      shaft: { raw: null, value: 0 },
      arm: { raw: null, value: 0 },
      globe: { raw: null, value: 0 },
      lift: { raw: null, value: 0 },
    };
    this._build();
  }

  _revolute(name, pivot, axis, body, limits) {
    const jd = RAPIER.JointData.revolute(vec(pivot[0], pivot[1], pivot[2]), vec(0, 0, 0), vec(axis[0], axis[1], axis[2]));
    const joint = this.world.createImpulseJoint(jd, this.anchor, body, true);
    if (limits) joint.setLimits(limits[0], limits[1]);
    this.joints[name] = { axis: vec(axis[0], axis[1], axis[2]), joint };
    return joint;
  }

  _addGear(a, b, ratio) {
    this.gears.push({ a, b, ratio });
  }

  _build() {
    const { world } = this;

    /* ------------------------------ 枢轮 ------------------------------ */
    const W = CFG.wheel;
    this.wheel = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(...W.center)
        .setRotation(qAxis([0, 0, 1], W.initialAngle))
        .setLinearDamping(0.4)
        .setAngularDamping(W.angularDamping)
        .setAdditionalMassProperties(W.mass, vec(0, 0, 0), vec(...W.inertia), { x: 0, y: 0, z: 0, w: 1 })
        .setCanSleep(false),
    );
    for (let j = 0; j < W.bucketCount; j++) {
      const a = j * W.stepAngle;
      world.createCollider(
        RAPIER.ColliderDesc.ball(W.pegSize)
          .setTranslation(Math.cos(a) * W.pegRadius, Math.sin(a) * W.pegRadius, 0)
          .setDensity(0).setFriction(0.01).setRestitution(0)
          .setCollisionGroups(GROUP.WHEEL),
        this.wheel,
      );
    }
    this._revolute('wheel', W.center, [0, 0, 1], this.wheel);

    /* ------------------------------ 天衡 ------------------------------ */
    const L = CFG.lever;
    this.lever = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(...L.pivot)
        .setRotation(qAxis([0, 0, 1], L.restAngle))
        .setAngularDamping(L.angularDamping)
        .setAdditionalMassProperties(L.mass, vec(...L.counterweightLocal), vec(...L.inertia), { x: 0, y: 0, z: 0, w: 1 })
        .setCanSleep(false),
    );
    world.createCollider(
      RAPIER.ColliderDesc.ball(L.hookRadius)
        .setTranslation(...L.hookLocal)
        .setDensity(0).setFriction(0.01).setRestitution(0)
        .setCollisionGroups(GROUP.ESCAPEMENT),
      this.lever,
    );
    this._revolute('lever', L.pivot, [0, 0, 1], this.lever, L.limits);

    /* --------------------- 天锁 (crank-slider index blade) --------------------- */
    const LT = CFG.latch;
    this.crankLocal = [L.crankRadius * Math.cos(L.crankAngle), L.crankRadius * Math.sin(L.crankAngle), 0];
    const a0 = qRot(qAxis([0, 0, 1], L.restAngle), this.crankLocal);
    const A0 = [L.pivot[0] + a0.x, L.pivot[1] + a0.y];
    const dx0 = LT.x - A0[0];
    const B0y = LT.pinYRetracted; // solved offline from the linkage; kept as data
    const B1y = B0y - LT.travel;
    this.latchB0y = B0y;
    this.latchB1y = B1y;
    const pinB = B1y; // engaged at B1
    this.latch = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(LT.x, B0y, LT.z)
        .lockRotations()
        .setLinearDamping(1.5)
        .setGravityScale(0)
        .setAdditionalMassProperties(0.08, vec(0, 0, 0), vec(0.004, 0.004, 0.01), { x: 0, y: 0, z: 0, w: 1 })
        .setCanSleep(false),
    );
    const bladeCenterYLocal = (LT.bladeTopEngaged + LT.bladeBottomEngaged) / 2 - pinB;
    const bladeHalfH = (LT.bladeTopEngaged - LT.bladeBottomEngaged) / 2;
    world.createCollider(
      RAPIER.ColliderDesc.cuboid(LT.bladeHalfWidth, bladeHalfH, LT.bladeHalfDepth)
        .setTranslation(0, bladeCenterYLocal, 0)
        .setDensity(0).setFriction(0.01).setRestitution(0)
        .setCollisionGroups(GROUP.ESCAPEMENT),
      this.latch,
    );
    const latchJoint = world.createImpulseJoint(
      RAPIER.JointData.prismatic(vec(LT.x, B0y, LT.z), vec(0, 0, 0), vec(0, 1, 0)),
      this.anchor, this.latch, true,
    );
    latchJoint.setLimits(-LT.travel - 0.008, 0.008);
    this.joints.latch = { axis: vec(0, 1, 0), joint: latchJoint };

    // connecting rod between crank pin (on 天衡) and the blade (天锁)
    const len = Math.hypot(LT.x - A0[0], B0y - A0[1]);
    const rodAng = Math.atan2(B0y - A0[1], LT.x - A0[0]);
    this.rod = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation((A0[0] + LT.x) / 2, (A0[1] + B0y) / 2, LT.z)
        .setRotation(qAxis([0, 0, 1], rodAng))
        .setAngularDamping(0.1)
        .setGravityScale(0)
        .setAdditionalMassProperties(0.06, vec(0, 0, 0), vec(0.002, 0.002, 0.03), { x: 0, y: 0, z: 0, w: 1 })
        .setCanSleep(false),
    );
    world.createImpulseJoint(
      RAPIER.JointData.revolute(vec(this.crankLocal[0], this.crankLocal[1], 0), vec(-len / 2, 0, 0), vec(0, 0, 1)),
      this.lever, this.rod, true,
    );
    world.createImpulseJoint(
      RAPIER.JointData.revolute(vec(len / 2, 0, 0), vec(0, 0, 0), vec(0, 0, 1)),
      this.rod, this.latch, true,
    );
    this.latchRodLen = len;
    this.rodRestAngle = rodAng;

    /* --------------------------- 天梯 (X shaft) --------------------------- */
    const D = CFG.drive;
    this.drive = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(D.x0, D.y, D.z)
        .setAngularDamping(0.08)
        .setAdditionalMassProperties(4, vec(0, 0, 0), vec(...D.inertia), { x: 0, y: 0, z: 0, w: 1 })
        .setCanSleep(false),
    );
    this._revolute('drive', [D.x0, D.y, D.z], [1, 0, 0], this.drive);

    /* ------------------------------ 天柱 ------------------------------ */
    const S = CFG.shaft;
    this.shaft = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(S.x, 3.0, S.z)
        .setAngularDamping(0.08)
        .setAdditionalMassProperties(5, vec(0, 0, 0), vec(...S.inertia), { x: 0, y: 0, z: 0, w: 1 })
        .setCanSleep(false),
    );
    this._revolute('shaft', [S.x, 3.0, S.z], [0, 1, 0], this.shaft);

    /* ------------------------------ 河车 ------------------------------ */
    const LW = CFG.lift;
    this.lift = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(...LW.center)
        .setAngularDamping(0.12)
        .setAdditionalMassProperties(LW.mass, vec(0, 0, 0), vec(...LW.inertia), { x: 0, y: 0, z: 0, w: 1 })
        .setCanSleep(false),
    );
    this._revolute('lift', LW.center, [0, 0, 1], this.lift);

    /* ------------------------------ 浑象 / 浑仪 ------------------------------ */
    const G = CFG.globe, A = CFG.armillary;
    this.polarAxis = [0, Math.cos(G.polarTilt), -Math.sin(G.polarTilt)];
    this.globe = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(...G.center)
        .setAngularDamping(0.05)
        .setAdditionalMassProperties(8, vec(0, 0, 0), vec(...G.inertia), { x: 0, y: 0, z: 0, w: 1 })
        .setCanSleep(false),
    );
    this._revolute('globe', G.center, this.polarAxis, this.globe);
    this.arm = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(...A.center)
        .setAngularDamping(0.05)
        .setAdditionalMassProperties(8, vec(0, 0, 0), vec(...A.inertia), { x: 0, y: 0, z: 0, w: 1 })
        .setCanSleep(false),
    );
    this._revolute('arm', A.center, this.polarAxis, this.arm);

    /* ------------------------ 报时凸轮轴 + 木人 ------------------------ */
    const RP = CFG.report;
    this.cam = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(RP.x, RP.pivotY, RP.z)
        .setRotation(qAxis([0, 1, 0], RP.camInitialAngle))
        .setAngularDamping(0.2)
        .setAdditionalMassProperties(4, vec(0, 0, 0), vec(...RP.camInertia), { x: 0, y: 0, z: 0, w: 1 })
        .setCanSleep(false),
    );
    this._revolute('cam', [RP.x, RP.pivotY, RP.z], [0, 1, 0], this.cam);
    this.followers = [];
    this.arms = [];
    RP.floorsY.forEach((y, i) => {
      const localY = y - RP.pivotY;
      world.createCollider(
        RAPIER.ColliderDesc.cylinder(RP.camHalfHeight, RP.baseRadius)
          .setTranslation(0, localY, 0)
          .setDensity(0).setFriction(0.02).setRestitution(0)
          .setCollisionGroups(GROUP.CAM),
        this.cam,
      );
      // A cam profile extruded around Y: a narrow rounded lobe pointing at local angle -i*72°
      const lambda = -i * 72 * DEG;
      const d = [Math.sin(lambda), 0, Math.cos(lambda)];
      const t = [Math.cos(lambda), 0, -Math.sin(lambda)];
      const profile = [
        [0.075, 0.075], [0.23, 0.064], [0.345, 0.045], [0.415, 0.022],
      ];
      const pts = [];
      for (const hy of [-RP.camHalfHeight, RP.camHalfHeight]) {
        for (let side = -1; side <= 1; side += 2) {
          for (const [r, w] of profile) pts.push(r * d[0] + side * w * t[0], localY + hy, r * d[2] + side * w * t[2]);
        }
        pts.push(RP.lobeReach * d[0], localY + hy, RP.lobeReach * d[2]);
      }
      const hull = RAPIER.ColliderDesc.convexHull(new Float32Array(pts));
      if (hull) {
        hull.setDensity(0).setFriction(0.02).setRestitution(0).setCollisionGroups(GROUP.CAM);
        world.createCollider(hull, this.cam);
      }

      const restZ = RP.restZ;
      const initExt = RP.initialExt?.[i] ?? 0;
      const zInit = restZ + initExt;
      const body = world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic()
          .setTranslation(RP.x, y, zInit)
          .lockRotations()
          .setAdditionalMass(RP.mass)
          .setCanSleep(false),
      );
      world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.16, 0.15, 0.04)
          .setTranslation(0, -0.01, -0.225)
          .setDensity(0).setFriction(0.02).setRestitution(0).setCollisionGroups(GROUP.PUPPET),
        body,
      );
      const pj = world.createImpulseJoint(
        RAPIER.JointData.prismatic(vec(RP.x, y, zInit), vec(0, 0, 0), vec(0, 0, 1)),
        this.anchor, body, true,
      );
      pj.setLimits(-initExt, RP.travel - initExt + 0.004);
      this.followers.push(body);

      // articulated waving arm (hinge on the puppet carriage)
      const armBody = world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic()
          .setTranslation(RP.x - 0.20, y + 0.10, zInit + 0.05)
          .setAngularDamping(0.5)
          .setGravityScale(0)
          .setAdditionalMassProperties(0.22, vec(0.1, 0, 0), vec(0.008, 0.008, 0.04), { x: 0, y: 0, z: 0, w: 1 })
          .setCanSleep(false),
      );
      const ajd = RAPIER.JointData.revolute(vec(-0.20, 0.10, 0.05), vec(0, 0, 0), vec(0, 0, 1));
      const aj = world.createImpulseJoint(ajd, body, armBody, true);
      aj.setLimits(-1.3, 1.3);
      this.arms.push(armBody);
    });

    /* ------------------------------ 齿轮组 ------------------------------ */
    this._bodies = {
      wheel: this.wheel, drive: this.drive, shaft: this.shaft, cam: this.cam,
      globe: this.globe, arm: this.arm, lift: this.lift, lever: this.lever,
    };
    this._addGear('wheel', 'drive', -1.0);
    this._addGear('drive', 'shaft', 1.0);
    this._addGear('shaft', 'cam', RP.camRatio);
    this._addGear('shaft', 'globe', G.ratio);
    this._addGear('shaft', 'arm', A.ratio);
    this._addGear('wheel', 'lift', LW.ratio);

    // Rapier only refreshes mass after colliders exist; do it explicitly so
    // the first step already uses the designed inertias.
    for (const b of [this.wheel, this.lever, this.latch, this.rod, this.drive, this.shaft, this.lift, this.globe, this.arm, this.cam, ...this.followers, ...this.arms]) {
      b.recomputeMassPropertiesFromColliders();
    }
  }

  /* --------------------------- simulation --------------------------- */

  _invInertiaAlong(body, axis) {
    const m = body.effectiveWorldInvInertia();
    const ax = axis.x, ay = axis.y, az = axis.z;
    return ax * (m.m11 * ax + m.m12 * ay + m.m13 * az)
         + ay * (m.m21 * ax + m.m22 * ay + m.m23 * az)
         + az * (m.m31 * ax + m.m32 * ay + m.m33 * az);
  }

  _applyGear(gear, bias = 0) {
    const { a, b, ratio } = gear;
    const ja = this.joints[a], jb = this.joints[b];
    const bodyA = this._bodies[a], bodyB = this._bodies[b];
    const wa = bodyA.angvel(), wb = bodyB.angvel();
    const omegaA = dot(wa, ja.axis);
    const omegaB = dot(wb, jb.axis);
    // measured phase error of the ideal gear relation (b = ratio * a)
    const err = this.gearPhi[b] - ratio * this.gearPhi[a];
    // Baumgarte bias pulls the driven gear back onto the exact ratio
    let biasVel = bias * err / CFG.substep;
    const maxBias = 2.5; // rad/s cap keeps impulses gentle
    biasVel = clamp(biasVel, -maxBias, maxBias);
    const c = omegaB - ratio * omegaA + biasVel;
    if (Math.abs(c) < 1e-7) return;
    const invIa = this._invInertiaAlong(bodyA, ja.axis);
    const invIb = this._invInertiaAlong(bodyB, jb.axis);
    const denom = ratio * ratio * invIa + invIb;
    if (denom < 1e-9) return;
    const lambda = -c / denom;
    bodyA.applyTorqueImpulse(vec(ja.axis.x * -ratio * lambda, ja.axis.y * -ratio * lambda, ja.axis.z * -ratio * lambda), true);
    bodyB.applyTorqueImpulse(vec(jb.axis.x * lambda, jb.axis.y * lambda, jb.axis.z * lambda), true);
  }

  _angleZ(body) {
    const q = body.rotation();
    return 2 * Math.atan2(q.z, q.w);
  }

  _bucketLocal(j) {
    const a = j * CFG.wheel.stepAngle;
    return vec(Math.cos(a) * CFG.wheel.bucketRadius, Math.sin(a) * CFG.wheel.bucketRadius, 0);
  }

  _applyWaterForces() {
    const W = CFG.wheel;
    const c = this.wheel.translation();
    const q = this.wheel.rotation();
    let totalFill = 0, torque = 0;
    for (let j = 0; j < W.bucketCount; j++) {
      const f = this.buckets[j].fill;
      totalFill += f;
      if (f <= 0) continue;
      // the bucket's current world position, obtained by rotating its local
      // mount vector with the rigid body's own simulated orientation
      const rel = qRot(q, this._bucketLocal(j));
      const px = c.x + rel.x, py = c.y + rel.y;
      const F = -W.fullWaterForce * f;
      this.wheel.addForceAtPoint(vec(0, F, 0), vec(px, py, c.z + rel.z), true);
      torque += rel.x * F;
    }
    this.telemetry.totalFill = totalFill;
    this.telemetry.waterTorque = torque;
  }

  _applySprings() {
    const RP = CFG.report;
    for (let i = 0; i < this.followers.length; i++) {
      const b = this.followers[i];
      const t = b.translation();
      const v = b.linvel();
      const ext = t.z - RP.restZ;
      b.addForce(vec(0, 0, -RP.springK * ext - RP.springC * v.z), true);
    }
  }

  _applyArmActuation(dt) {
    const RP = CFG.report;
    for (let i = 0; i < this.arms.length; i++) {
      const arm = this.arms[i];
      const ext = this.followers[i].translation().z - RP.restZ;
      const out = clamp(ext / (RP.travel * 0.55), 0, 1);
      const qa = arm.rotation();
      const relAngle = 2 * Math.atan2(qa.z, qa.w);
      const omega = arm.angvel().z;
      this.armPhase[i] += dt * (5.2 + i * 0.28);
      // when a puppet is out, swing its tool arm in a lively striking rhythm
      const swing = 0.15 + 0.92 * Math.pow(0.5 + 0.5 * Math.sin(this.armPhase[i]), 1.6);
      const target = out > 0.15 ? 0.15 + swing * out : 0.10;
      const torque = (target - relAngle) * 18 - omega * 1.5;
      arm.applyTorqueImpulse(vec(0, 0, torque * dt), true);
    }
  }

  _updateWater(dt) {
    const W = CFG.wheel;
    const q = this.wheel.rotation();
    let under = -1;
    for (let j = 0; j < W.bucketCount; j++) {
      const rel = qRot(q, this._bucketLocal(j));
      let a = Math.atan2(rel.y, rel.x);
      if (a < 0) a += PI2;
      let d = Math.abs(a - W.spoutAngle);
      if (d > Math.PI) d = PI2 - d;
      const bucket = this.buckets[j];
      if (d < W.spoutWindow) {
        under = j;
        bucket.fill = Math.min(1, bucket.fill + W.fillRate * dt);
      } else if (bucket.fill > 0) {
        // tipped past the spout: the bucket dumps its water almost at once
        bucket.fill = Math.max(0, bucket.fill - 45 * dt);
      }
    }
    this.bucketUnderSpout = under;
  }

  _unwrappedAngle(key, body, axis) {
    const q = body.rotation();
    const v = dot(q, axis); // vector part of the quaternion projected on the joint axis
    // 2*atan2(v, w) spans (-2pi, 2pi); fold it to (-pi, pi] so that the
    // delta-unwrapping below sees at most a 2pi jump at the seam.
    let raw = 2 * Math.atan2(v, q.w);
    if (raw > Math.PI) raw -= PI2;
    else if (raw <= -Math.PI) raw += PI2;
    const st = this._angleState[key];
    if (st.raw === null) {
      // first evaluation: seed with the body's initial orientation, not a guess
      st.raw = raw;
      st.value = raw;
      return st.value;
    }
    let d = raw - st.raw;
    if (d > Math.PI) d -= PI2;
    else if (d < -Math.PI) d += PI2;
    st.value += d;
    st.raw = raw;
    return st.value;
  }

  _updateTelemetry(dt) {
    const W = CFG.wheel, RP = CFG.report;
    const qz = (q) => ({ x: 0, y: 0, z: 1 });
    const qx = { x: 1, y: 0, z: 0 };
    const qy = { x: 0, y: 1, z: 0 };
    const polar = vec(...this.polarAxis);
    const t = this.telemetry;
    const wheelAngle = this._unwrappedAngle('wheel', this.wheel, qz());
    // first call: _prevQuatAngle is initialAngle, returned raw angle may wrap;
    // use first-difference safely:
    t.thetaWheel = wheelAngle;
    t.thetaDrive = this._unwrappedAngle('drive', this.drive, qx);
    t.thetaShaft = this._unwrappedAngle('shaft', this.shaft, qy);
    t.thetaCam = this._unwrappedAngle('cam', this.cam, qy);
    t.thetaArm = this._unwrappedAngle('arm', this.arm, polar);
    t.thetaGlobe = this._unwrappedAngle('globe', this.globe, polar);
    t.thetaLift = this._unwrappedAngle('lift', this.lift, qz());
    t.thetaLever = this._angleZ(this.lever);
    t.latchTravel = this.latch.translation().y - this.latchB0y; // 0 = retracted, -travel = engaged
    const gp = this.gearPhi;
    gp.wheel = t.thetaWheel - W.initialAngle;
    gp.drive = t.thetaDrive;
    gp.shaft = t.thetaShaft;
    gp.cam = t.thetaCam - RP.camInitialAngle;
    gp.globe = t.thetaGlobe;
    gp.arm = t.thetaArm;
    gp.lift = t.thetaLift;
  }

  _detectEvents() {
    const W = CFG.wheel, RP = CFG.report;
    // one tick per 10° pitch of 枢轮
    const idx = Math.floor((W.initialAngle - this.telemetry.thetaWheel) / W.stepAngle + 0.5);
    if (idx > this.lastStepIndex) {
      const n = Math.min(3, idx - this.lastStepIndex);
      for (let k = 0; k < n; k++) {
        this.ticks += 1;
        this.events.push({ type: 'tick', index: this.ticks, time: this.time });
      }
      this.lastStepIndex = idx;
    }
    // 木人 emergence / retreat (hysteresis)
    for (let i = 0; i < this.followers.length; i++) {
      const ext = this.followers[i].translation().z - RP.restZ;
      const out = ext > RP.travel * 0.42;
      if (out && !this.puppetActive[i]) {
        this.puppetActive[i] = true;
        this.events.push({ type: 'puppetOut', floor: i, kind: RP.types[i], time: this.time });
      } else if (!out && this.puppetActive[i]) {
        this.puppetActive[i] = false;
        this.events.push({ type: 'puppetIn', floor: i, time: this.time });
      } else if (out) {
        // rising edge near start (floor 0 begins extended) handled below
      }
    }
  }

  step(dt = CFG.substep) {
    const h = dt;
    this.time += h;
    this.stepCount += 1;

    for (const b of [this.wheel, this.lever, this.latch, this.rod, this.drive, this.shaft, this.lift, this.globe, this.arm, this.cam, ...this.followers, ...this.arms]) {
      b.resetForces(false);
      b.resetTorques(false);
    }

    this._applyWaterForces();
    this._applySprings();
    this._applyArmActuation(h);

    // two Gauss-Seidel passes settle the torque chain before stepping
    for (let pass = 0; pass < 2; pass++) {
      for (const g of this.gears) this._applyGear(g, pass === 1 ? 0.35 : 0.0);
    }

    this.world.step();
    // post-step velocity projection keeps contact spikes from accumulating slip
    for (let pass = 0; pass < 2; pass++) {
      for (const g of this.gears) this._applyGear(g, 0.0);
    }
    this._updateTelemetry(h);
    this._updateWater(h);
    this._detectEvents();
  }

  drainEvents() {
    const out = this.events;
    this.events = [];
    return out;
  }

  bucketWorldAngle(j) {
    return this.telemetry.thetaWheel + j * CFG.wheel.stepAngle;
  }

  snapshot() {
    const RP = CFG.report;
    return {
      time: this.time,
      ticks: this.ticks,
      theta: this.telemetry,
      bucketFill: this.buckets.map((b) => b.fill),
      bucketUnderSpout: this.bucketUnderSpout,
      followerExt: this.followers.map((b) => b.translation().z - RP.restZ),
      bodies: {
        wheel: this.wheel, lever: this.lever, latch: this.latch, rod: this.rod,
        drive: this.drive, shaft: this.shaft, lift: this.lift, globe: this.globe,
        arm: this.arm, cam: this.cam, followers: this.followers, arms: this.arms,
      },
    };
  }
}

export default Mechanism;

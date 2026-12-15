import RAPIER from '@dimforge/rapier3d-compat';

export const LAYOUT = {
  wheel: { x: -1.95, y: -4.05, z: 0.0, r: 1.28, bucketPhase: (62 * Math.PI) / 180 },
  gearA: { x: -1.07, y: -4.05, z: 0.0 },
  central: { x: 0.38, y: -4.05, z: 0.0 },
  shaft: { x: 0.38, y: 0.15, z: -0.52 },
  globe: { x: 0.38, y: 0.56, z: 0.10, r: 0.96 },
  armillary: { x: 0.38, y: 4.12, z: 0.06, r: 1.08 },
  pagoda: { x: 2.18, baseY: -5.68, tierH: 0.66, depth: 0.98, frontZ: 0.47, width: 1.36 },
  spur: { r1: 0.58, r2: 0.30, r3: 0.50, r4: 0.95, teeth1: 29, teeth2: 15, teeth3: 25, teeth4: 48 },
  room: { floorBottom: -5.66, bottomCeil: -1.85, midCeil: 2.25, topFloor: 2.55 },
};

const STEP = (Math.PI * 2) / 36; // one scoop / one beat = 10 degrees
const FIXED_DT = 1 / 120;

const quatFromUnitVectors = (a, b) => {
  const dot = a.x * b.x + a.y * b.y + a.z * b.z;
  if (dot > 0.999999) return { x: 0, y: 0, z: 0, w: 1 };
  if (dot < -0.999999) return { x: 1, y: 0, z: 0, w: 0 };
  const cx = a.y * b.z - a.z * b.y;
  const cy = a.z * b.x - a.x * b.z;
  const cz = a.x * b.y - a.y * b.x;
  const s = Math.sqrt((1 + dot) * 2);
  return { x: cx / s, y: cy / s, z: cz / s, w: s * 0.5 };
};
const Z = { x: 0, y: 0, z: 1 };
export const TILT = {
  armillary: quatFromUnitVectors(Z, { x: 0.39, y: 0.92, z: 0.0 }),
  globe: quatFromUnitVectors(Z, { x: -0.37, y: 0.928, z: 0.05 }),
  shaft: quatFromUnitVectors(Z, { x: 0, y: 1, z: 0 }),
  camshaft: quatFromUnitVectors(Z, { x: 0, y: 1, z: 0 }),
};

const qMul = (a, b) => ({
  x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
  y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
  z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
  w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
});
const qConj = (q) => ({ x: -q.x, y: -q.y, z: -q.z, w: q.w });
const qRotate = (q, v) => {
  const ux = q.x, uy = q.y, uz = q.z, uw = q.w;
  const ix = uw * v.x + uy * v.z - uz * v.y;
  const iy = uw * v.y + uz * v.x - ux * v.z;
  const iz = uw * v.z + ux * v.y - uy * v.x;
  const iw = -ux * v.x - uy * v.y - uz * v.z;
  return {
    x: ix * uw + iw * -ux + iy * -uz - iz * -uy,
    y: iy * uw + iw * -uy + iz * -ux - ix * -uz,
    z: iz * uw + iw * -uz + ix * -uy - iy * -ux,
  };
};

export class MechanismPhysics {
  constructor(rapier = RAPIER) {
    this.R = rapier;
    this.world = new rapier.World({ x: 0, y: 0, z: 0 });
    this.world.timestep = FIXED_DT;
    this.world.integrationParameters.numSolverIterations = 8;
    this.acc = 0;
    this.time = 0;
    this.events = [];
    this.bodies = {};
    this.followers = [];
    this.doors = [];
    this.rigidFixed = {};
    this.couplings = [];
    this._build();
    this.reset();
  }

  _revBody(name, pivot, quat, massProps) {
    const R = this.R;
    const body = this.world.createRigidBody(
      R.RigidBodyDesc.dynamic()
        .setTranslation(pivot.x, pivot.y, pivot.z)
        .setRotation(quat)
        .setGravityScale(0)
        .setCanSleep(false)
        .setLinearDamping(1.5)
        .setAngularDamping(massProps.damping ?? 0.08),
    );
    // Invisible inertia collider, excluded from all contacts.
    const cd = R.ColliderDesc.cuboid(massProps.hx, massProps.hy, massProps.hz)
      .setMass(massProps.mass)
      .setCollisionGroups(0);
    this.world.createCollider(cd, body);
    const fixed = this.world.createRigidBody(
      R.RigidBodyDesc.fixed().setTranslation(pivot.x, pivot.y, pivot.z).setRotation(quat),
    );
    const joint = this.world.createImpulseJoint(
      R.JointData.revolute({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, Z),
      fixed,
      body,
      true,
    );
    this.rigidFixed[name] = fixed;
    body.userData = { name, hinge: joint };
    this.bodies[name] = body;
    return { body, fixed, joint };
  }

  _build() {
    const R = this.R;
    const L = LAYOUT;
    const I = { x: 0, y: 0, z: 0, w: 1 };

    // ---- rotating rigid bodies (all on real Rapier revolute joints) ----
    const wheel = this._revBody('wheel', { x: L.wheel.x, y: L.wheel.y, z: 0 }, I, {
      hx: 0.92, hy: 0.92, hz: 0.34, mass: 34, damping: 0.2,
    });
    const gearA = this._revBody('gearA', { x: L.gearA.x, y: L.gearA.y, z: 0 }, I, {
      hx: 0.42, hy: 0.42, hz: 0.3, mass: 2.4, damping: 0.08,
    });
    const central = this._revBody('central', { x: L.central.x, y: L.central.y, z: 0 }, I, {
      hx: 0.72, hy: 0.72, hz: 0.32, mass: 4.0, damping: 0.08,
    });
    const shaft = this._revBody('shaft', { x: L.shaft.x, y: L.shaft.y, z: L.shaft.z }, TILT.shaft, {
      hx: 0.3, hy: 0.3, hz: 1.6, mass: 1.2, damping: 0.1,
    });
    const globe = this._revBody('globe', { x: L.globe.x, y: L.globe.y, z: L.globe.z }, TILT.globe, {
      hx: 0.7, hy: 0.7, hz: 0.7, mass: 3.2, damping: 0.12,
    });
    const armillary = this._revBody('armillary', { x: L.armillary.x, y: L.armillary.y, z: L.armillary.z }, TILT.armillary, {
      hx: 0.8, hy: 0.8, hz: 0.5, mass: 2.6, damping: 0.12,
    });
    const camshaft = this._revBody('camshaft', { x: L.pagoda.x, y: -4.02, z: -0.58 }, TILT.camshaft, {
      hx: 0.3, hy: 0.7, hz: 1.9, mass: 1.8, damping: 0.15,
    });
    this.wheelJoint = wheel.joint;
    this.wheelBody = wheel.body;

    // ---- torque-limited latch ("天衡") on the wheel hinge ----
    this.wheelJoint.configureMotorModel(R.MotorModel.ForceBased);
    this.wheelJoint.configureMotorPosition(0, 1500, 85);
    this.wheelJoint.setMotorMaxForce(90);

    // ---- physical anchor lever (engine-driven revolute body with torsion spring) ----
    this.escPivot = { x: L.wheel.x, y: -2.24, z: 0.44 };
    const lever = this._revBody('latch', this.escPivot, I, {
      hx: 0.62, hy: 0.09, hz: 0.07, mass: 3.0, damping: 0.6,
    });
    this.latchBody = lever.body;
    this.latchJoint = lever.joint;
    this.latchJoint.configureMotorModel(R.MotorModel.ForceBased);
    this.latchJoint.configureMotorPosition(0.015, 58, 5.2);
    this.latchJoint.setMotorMaxForce(9);

    // ---- gear-train couplings [driver, driven, ratio, sign, gain] ----
    const s = L.spur;
    this.couplings = [
      { a: 'wheel', b: 'gearA', ratio: s.r1 / s.r2, sign: -1, gain: 0.46 },
      { a: 'gearA', b: 'central', ratio: s.r3 / s.r4, sign: -1, gain: 0.46 },
      { a: 'central', b: 'shaft', ratio: 1.05, sign: 1, gain: 0.16 },
      { a: 'central', b: 'armillary', ratio: 1.3, sign: 1, gain: 0.115 },
      { a: 'central', b: 'globe', ratio: 1.5, sign: 1, gain: 0.115 },
      { a: 'central', b: 'camshaft', ratio: 2.05, sign: -1, gain: 0.2 },
    ].map((c) => ({ ...c, aBody: this.bodies[c.a], bBody: this.bodies[c.b] }));
    this.camSign = -1;

    // ---- time-reporting manikins: 5 spring-loaded prismatic followers pushed by cams ----
    const P = L.pagoda;
    const tierY = (i) => P.baseY + (i + 0.5) * P.tierH;
    const followerZ0 = -0.18;
    for (let i = 0; i < 5; i++) {
      const y = tierY(i);
      const fixed = this.world.createRigidBody(
        R.RigidBodyDesc.fixed().setTranslation(P.x, y, followerZ0),
      );
      const body = this.world.createRigidBody(
        R.RigidBodyDesc.dynamic()
          .setTranslation(P.x, y, followerZ0)
          .setGravityScale(0)
          .setCanSleep(false)
          .setLinearDamping(0.5),
      );
      // mass/inertia for a small wooden figure + push rod
      this.world.createCollider(
        R.ColliderDesc.cuboid(0.15, 0.2, 0.13).setMass(0.9).setCollisionGroups(0),
        body,
      );
      const joint = this.world.createImpulseJoint(
        R.JointData.prismatic({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
        fixed,
        body,
        true,
      );
      joint.setLimits(0, 0.6);
      body.userData = { name: `follower${i}` };
      this.followers.push({
        index: i,
        y,
        z0: followerZ0,
        body,
        fixed,
        joint,
        phase: (i * Math.PI * 2) / 5 + 0.5,
        wasActive: false,
        travel: 0,
      });
    }

    // ---- hinged double doors: 10 dynamic leaves, spring-driven open/closed by cam state ----
    const doorW = 0.245;
    const doorH = 0.43;
    for (let i = 0; i < 5; i++) {
      const y = tierY(i);
      const zf = P.frontZ + 0.005;
      for (const side of [-1, 1]) {
        const hingeX = P.x + side * (doorW / 2 + 0.008);
        const pivot = { x: hingeX, y, z: zf };
        const body = this.world.createRigidBody(
          R.RigidBodyDesc.dynamic()
            .setTranslation(pivot.x, pivot.y, pivot.z)
            .setGravityScale(0)
            .setCanSleep(false)
            .setAngularDamping(1.8),
        );
        this.world.createCollider(
          R.ColliderDesc.cuboid(doorW / 2, doorH / 2, 0.02).setMass(0.3).setCollisionGroups(0),
          body,
        );
        const fixed = this.world.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(pivot.x, pivot.y, pivot.z));
        const axisY = { x: 0, y: 1, z: 0 };
        const joint = this.world.createImpulseJoint(
          R.JointData.revolute({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, axisY),
          fixed,
          body,
          true,
        );
        // hinge limits: closed at 0, open outward
        if (side < 0) joint.setLimits(-1.35, 0.02);
        else joint.setLimits(-0.02, 1.35);
        this.doors.push({
          tier: i,
          side,
          body,
          fixed,
          joint,
          w: doorW,
          h: doorH,
          angle: 0,
          target: 0,
        });
      }
    }

    // ---- cam follower / door spring parameters ----
    this.cam = {
      lobeRadius: 0.17,
      camCenterZ: -0.58,
      springK: 110,
      springC: 16,
      pushForce: 120,
      doorK: 4.6,
      doorC: 0.9,
    };

    // ---- tracking state ----
    this.prevWheelPhi = 0;
    this.reset();
  }

  reset() {
    const R = this.R;
    const I = { x: 0, y: 0, z: 0, w: 1 };
    const zero = { x: 0, y: 0, z: 0 };
    const L = LAYOUT;
    // bodies and their initial rotations
    const init = {
      wheel: { p: { x: L.wheel.x, y: L.wheel.y, z: 0 }, q: I },
      gearA: { p: { x: L.gearA.x, y: L.gearA.y, z: 0 }, q: I },
      central: { p: { x: L.central.x, y: L.central.y, z: 0 }, q: I },
      shaft: { p: { x: L.shaft.x, y: L.shaft.y, z: L.shaft.z }, q: TILT.shaft },
      globe: { p: { x: L.globe.x, y: L.globe.y, z: L.globe.z }, q: TILT.globe },
      armillary: { p: { x: L.armillary.x, y: L.armillary.y, z: L.armillary.z }, q: TILT.armillary },
      camshaft: { p: { x: L.pagoda.x, y: -4.02, z: -0.58 }, q: TILT.camshaft },
      latch: { p: { x: this.escPivot.x, y: this.escPivot.y, z: this.escPivot.z }, q: I },
    };
    for (const [name, b] of Object.entries(this.bodies)) {
      const cfg = init[name];
      b.setTranslation(cfg.p, true);
      b.setRotation(cfg.q, true);
      b.setLinvel(zero, true);
      b.setAngvel(zero, true);
      b.resetForces(true);
      b.resetTorques(true);
    }
    // rotate initial cam phase so the "午时" / "三刻" tier comes out around the finale close-up
    this.camPhase0 = 0.0;
    for (const f of this.followers) {
      f.body.setTranslation({ x: L.pagoda.x, y: f.y, z: f.z0 }, true);
      f.body.setLinvel(zero, true);
      f.body.resetForces(true);
      f.travel = 0;
      f.wasActive = false;
    }
    for (const d of this.doors) {
      d.body.setTranslation({ x: d.body.translation().x, y: d.body.translation().y, z: L.pagoda.frontZ + 0.005 }, true);
      d.body.setRotation(I, true);
      d.body.setAngvel(zero, true);
      d.body.resetTorques(true);
      d.angle = 0;
      d.target = 0;
    }
    // Escapement state
    this.esc = {
      state: 'locked', // locked -> release -> catch -> locked
      fill: 0,
      stepIndex: 0,
      target: 0,
      wheelPhi: 0,
      prevPhi: 0,
      catchTimer: 0,
      hydroMass: 0,
      torque: 0,
      leverTarget: 0.015,
    };
    this.wheelJoint.configureMotorPosition(0, 1500, 85);
    this.wheelJoint.setMotorMaxForce(90);
    this.latchJoint.configureMotorPosition(0.015, 58, 5.2);
    this.latchJoint.setMotorMaxForce(9);
    this.acc = 0;
    this.time = 0;
    this.events.length = 0;
    this.prevWheelPhi = 0;
    this.camAngle = 0;
    this.prevTierActive = [false, false, false, false, false];
  }

  /** World hinge axis of a revolute body (its local +Z in world space). */
  _axis(body) {
    return qRotate(body.rotation(), Z);
  }

  /**
   * Custom gear constraint: drives angular velocities of both bodies toward
   * wb = sign * ratio * wa using equal-and-opposite torque impulses
   * (computed with each body's Rapier world inertia along its hinge axis).
   * All rigid-body integration and state remain inside Rapier.
   */
  _couple(c) {
    const A = c.aBody, B = c.bBody;
    const nA = this._axis(A), nB = this._axis(B);
    const vA = A.angvel(), vB = B.angvel();
    const wa = vA.x * nA.x + vA.y * nA.y + vA.z * nA.z;
    const wb = vB.x * nB.x + vB.y * nB.y + vB.z * nB.z;
    const err = c.sign * c.ratio * wa - wb;
    const IA = this._inertiaAlong(A, nA);
    const IB = this._inertiaAlong(B, nB);
    const k = Math.max(0.05, c.ratio);
    const denom = 1 / IB + (k * k) / IA;
    const lambda = (c.gain * err) / denom;
    const impB = { x: nB.x * lambda, y: nB.y * lambda, z: nB.z * lambda };
    const jA = -c.sign * c.ratio * lambda;
    const impA = { x: nA.x * jA, y: nA.y * jA, z: nA.z * jA };
    B.applyTorqueImpulse(impB, true);
    A.applyTorqueImpulse(impA, true);
  }

  _inertiaAlong(body, n) {
    const m = body.effectiveAngularInertia();
    return (
      n.x * n.x * m.m11 + n.y * n.y * m.m22 + n.z * n.z * m.m33 +
      2 * (n.x * n.y * m.m12 + n.x * n.z * m.m13 + n.y * n.z * m.m23)
    );
  }

  _wheelAngleFromQuat(q) {
    return Math.atan2(2 * (q.w * q.z + q.x * q.y), 1 - 2 * (q.y * q.y + q.z * q.z));
  }

  _fixedStep(dt) {
    const L = LAYOUT;
    const wheel = this.wheelBody;
    const esc = this.esc;
    wheel.resetForces(true);
    wheel.resetTorques(true);

    // unwrap wheel angle
    const q = wheel.rotation();
    const raw = this._wheelAngleFromQuat(q);
    let d = raw - esc.prevPhi;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    esc.wheelPhi += d;
    esc.prevPhi = raw;

    // ---- water-powered driver: a scoop under the spout gains weight, exerting a real force on the rim ----
    // The latch is a torque-limited torsion constraint on the wheel's real revolute joint.
    // While the scoop is filling it holds firmly; at the fill threshold the latch yields
    // ("天衡" tips) and the stored torque advances the wheel by exactly one 10° tooth.
    const FILL_DUR = 0.50;
    const T_MIN = 1.4, T_MAX = 39.0;
    const HOLD_LOCKED = 90.0, HOLD_RELEASED = 5.5, CATCH = 0.22;
    const STIFF_LOCK = 1500, DAMP_LOCK = 85, STIFF_CATCH = 1700, DAMP_CATCH = 95;
    const massFactor = 9.81 * L.wheel.r * Math.cos(L.wheel.bucketPhase);
    let hydroMass = 0;
    if (esc.state === 'locked') {
      esc.fill = Math.min(1, esc.fill + dt / FILL_DUR);
      hydroMass = (T_MIN + (T_MAX - T_MIN) * esc.fill) / massFactor;
      esc.leverTarget = 0.015;
      if (esc.fill >= 0.994) {
        esc.state = 'release';
        esc.leverTarget = -0.175;
      }
    } else if (esc.state === 'release') {
      esc.fill = 1;
      hydroMass = T_MAX / massFactor;
      esc.leverTarget = -0.175;
      if (esc.wheelPhi < esc.target - STEP * 0.80) {
        esc.target -= STEP;
        esc.stepIndex += 1;
        esc.state = 'catch';
        esc.catchTimer = CATCH;
        esc.fill = 0;
        hydroMass = T_MIN / massFactor;
        this.events.push({ type: 'tick', step: esc.stepIndex, time: this.time });
      }
    } else {
      // catching the next tooth
      esc.catchTimer -= dt;
      esc.fill = 0;
      hydroMass = T_MIN / massFactor;
      esc.leverTarget = 0.015;
      if (esc.catchTimer <= 0) {
        esc.state = 'locked';
      }
    }
    esc.hydroMass = hydroMass;
    esc.torque = hydroMass * massFactor;
    const theta = L.wheel.bucketPhase;
    const point = {
      x: L.wheel.x + L.wheel.r * Math.cos(theta),
      y: L.wheel.y + L.wheel.r * Math.sin(theta),
      z: L.wheel.z,
    };
    wheel.addForceAtPoint({ x: 0, y: -hydroMass * 9.81, z: 0 }, point, true);
    // Motor mode follows the latch's physical state (hold / yield / catch).
    if (esc.state === 'catch') {
      this.wheelJoint.configureMotorPosition(esc.target, STIFF_CATCH, DAMP_CATCH);
      this.wheelJoint.setMotorMaxForce(420);
    } else {
      this.wheelJoint.configureMotorPosition(esc.target, STIFF_LOCK, DAMP_LOCK);
      this.wheelJoint.setMotorMaxForce(esc.state === 'release' ? HOLD_RELEASED : HOLD_LOCKED);
    }

    // ---- latch lever follows the tooth escapement with its own torsion-spring joint ----
    this.latchJoint.configureMotorPosition(esc.leverTarget, 58, 5.2);
    this.latchJoint.setMotorMaxForce(9);

    // ---- gear-train and branch couplings ----
    for (const c of this.couplings) this._couple(c);

    // ---- camshaft and five cam followers ----
    const cam = this.cam;
    const camQ = this.bodies.camshaft.rotation();
    // camshaft hinge axis is world +Y; extract its rotation around that axis
    const camAngle = 2 * Math.atan2(camQ.y, camQ.w) + this.camPhase0;
    this.camAngle = camAngle;
    for (const f of this.followers) {
      f.body.resetForces(true);
      const a = camAngle * this.camSign + f.phase; // per-tier cam phase
      const wave = Math.sin(a);
      const push = Math.max(0, Math.min(1, (wave - 0.52) / 0.4));
      const smoothPush = push * push * (3 - 2 * push);
      const tr = f.body.translation();
      const travel = tr.z - f.z0;
      const vel = f.body.linvel();
      const fz = -cam.springK * travel - cam.springC * vel.z + cam.pushForce * smoothPush;
      f.body.addForce({ x: 0, y: 0, z: fz }, true);
      f.travel = travel;
      const active = smoothPush > 0.45;
      if (active !== f.wasActive) {
        if (active) this.events.push({ type: 'manikin', tier: f.index, time: this.time });
        f.wasActive = active;
      }
      f.active = active;
      f.push = smoothPush;
    }

    // ---- doors: spring towards open when their tier's manikin is out ----
    for (const d of this.doors) {
      d.body.resetTorques(true);
      d.body.resetForces(true);
      const f = this.followers[d.tier];
      const open = f.travel > 0.16 ? 1 : 0;
      // smooth spring opening using cam push signal so doors begin to open as the follower moves
      const want = Math.max(open, Math.min(1, f.travel / 0.32));
      const target = d.side < 0 ? -1.28 * want : 1.28 * want;
      // extract rotation around local/world Y
      const q = d.body.rotation();
      const angle = 2 * Math.atan2(q.y, q.w);
      const av = d.body.angvel();
      const torque = cam.doorK * (target - angle) - cam.doorC * av.y;
      d.body.addTorque({ x: 0, y: torque, z: 0 }, true);
      d.angle = angle;
      d.target = target;
    }

    this.world.step();
    this.time += dt;
  }

  step(frameDt) {
    this.acc += Math.min(frameDt, 1.2);
    let n = 0;
    const maxSteps = 144;
    while (this.acc >= FIXED_DT && n < maxSteps) {
      this._fixedStep(FIXED_DT);
      this.acc -= FIXED_DT;
      n += 1;
    }
    if (n >= maxSteps) this.acc = Math.min(this.acc, FIXED_DT);
    const out = this.events;
    this.events = [];
    return out;
  }

  /** Snapshot used by the renderer and HUD (never used to set body transforms). */
  snapshot() {
    const L = LAYOUT;
    const esc = this.esc;
    const q = this.wheelBody.rotation();
    return {
      wheelPhi: esc.wheelPhi,
      wheelAngle: this._wheelAngleFromQuat(q),
      stepIndex: esc.stepIndex,
      stepFraction: Math.max(0, Math.min(1, ((-esc.wheelPhi - esc.stepIndex * STEP) / STEP) + 1)),
      escState: esc.state,
      fill: esc.fill,
      torque: esc.torque,
      activeBucket: ((esc.stepIndex % 36) + 36) % 36,
      camAngle: this.camAngle,
      followers: this.followers.map((f) => ({ travel: f.travel, active: f.active, push: f.push || 0, y: f.y, z0: f.z0, body: f.body })),
      doors: this.doors.map((d) => ({ angle: d.angle, tier: d.tier, side: d.side, body: d.body })),
      bodies: this.bodies,
    };
  }
}

export { STEP, FIXED_DT };

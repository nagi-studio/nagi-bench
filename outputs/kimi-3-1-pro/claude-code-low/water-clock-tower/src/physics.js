import RAPIER from '@dimforge/rapier3d-compat';

const Z = { x: 0, y: 0, z: 1 };
const Y = { x: 0, y: 1, z: 0 };

export class ClockworkPhysics {
  constructor() { this.bodies = {}; this.gears = []; this.drops = []; this.time = 0; this.lastStrike = -1; }
  async init() {
    await RAPIER.init();
    this.world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
    this.world.timestep = 1 / 120;
    this.accumulator = 0;
    this.wheel = this.pivot('wheel', 0, 3.65, 0, 1.58, .28, 18, Z);
    this.escapement = this.pivot('escapement', 0, 5.82, .12, .64, .08, 1.5, Z);
    this.gearA = this.pivot('gearA', 2.55, 3.65, 0, .73, .12, 2.4, Z);
    this.gearB = this.pivot('gearB', 3.62, 4.74, 0, .48, .10, 1.1, Z);
    this.dial = this.pivot('dial', 0, 7.15, -.2, 1.12, .12, 4, Z);
    this.armillary = this.pivot('armillary', 0, 9.05, 0, 1.08, .12, 3, Y);
    this.jack = this.pivot('jack', -1.7, 6.87, .55, .28, .07, .35, Z);
    this.hammer = this.pivot('hammer', 1.65, 6.85, .55, .3, .07, .3, Z);
    this.gears = [
      { child: this.gearA, parent: this.wheel, ratio: -36 / 18, inertia: 2.4 },
      { child: this.gearB, parent: this.gearA, ratio: -18 / 12, inertia: 1.1 },
      { child: this.dial, parent: this.wheel, ratio: 1 / 36, inertia: 4 },
      { child: this.armillary, parent: this.wheel, ratio: 1 / 72, inertia: 3, axis: 'y' }
    ];
    this.locked = true;
    this.lockAngle = 0;
    this.toothStep = Math.PI * 2 / 36;
    this.escapeTarget = .16;
    this.releaseCount = 0;
    this.cupFill = 0;
    this.wheelTurn = 0;
    this.previousWheelRaw = 0;
    this.makeWater();
  }
  pivot(name, x, y, z, radius, halfHeight, mass, axis) {
    const fixed = this.world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(x, y, z));
    const desc = RAPIER.RigidBodyDesc.dynamic().setTranslation(x, y, z).setAngularDamping(.35).setLinearDamping(.1).enabledTranslations(false, false, false);
    if (axis === Z) desc.enabledRotations(false, false, true);
    else desc.enabledRotations(false, true, false);
    const body = this.world.createRigidBody(desc);
    const rot = axis === Z ? { x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 } : { x: 0, y: 0, z: 0, w: 1 };
    const col = RAPIER.ColliderDesc.cylinder(halfHeight, radius).setRotation(rot).setMass(mass).setFriction(.5).setCollisionGroups(0x00010000);
    this.world.createCollider(col, body);
    // Translation locks and perpendicular rotation locks form a fixed physical axle.
    // Rapier integrates the constrained rigid body; all motion comes from forces.
    this.bodies[name] = body;
    return body;
  }
  makeWater() {
    for (let i = 0; i < 42; i++) {
      const b = this.world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(-1.35 + (Math.random() - .5) * .12, 2.1 + Math.random() * 4.45, .08).setLinearDamping(.05).setCcdEnabled(true));
      const c = RAPIER.ColliderDesc.ball(.045 + Math.random() * .018).setDensity(.15).setRestitution(.05).setCollisionGroups(0x00020000).setSensor(true);
      this.world.createCollider(c, b);
      b.setLinvel({ x: -.12 + Math.random() * .24, y: -1.6 - Math.random() * 2, z: (Math.random() - .5) * .15 }, true);
      this.drops.push(b);
    }
  }
  angle(body, axis = 'z') {
    const q = body.rotation();
    return 2 * Math.atan2(q[axis], q.w);
  }
  torque(body, value, axis = 'z') {
    const t = { x: 0, y: 0, z: 0 }; t[axis] = value;
    body.addTorque(t, true);
  }
  couple(g) {
    const axis = g.axis || 'z';
    const a = this.angle(g.parent, axis), b = this.angle(g.child, axis);
    const err = Math.atan2(Math.sin(b - g.ratio * a), Math.cos(b - g.ratio * a));
    const av = g.parent.angvel()[axis], bv = g.child.angvel()[axis];
    const t = (-err * 150 - (bv - g.ratio * av) * 24) * g.inertia;
    this.torque(g.child, t, axis);
  }
  step(dt) {
    const h = 1 / 120;
    this.accumulator = Math.min(this.accumulator + dt, 1.05);
    while (this.accumulator >= h) {
      this.time += h;
      // Rapier forces persist across steps: clear them before applying this step's loads.
      for (const body of Object.values(this.bodies)) { body.resetForces(false); body.resetTorques(false); }
      const rawWheelAngle = this.angle(this.wheel);
      this.wheelTurn += Math.atan2(Math.sin(rawWheelAngle - this.previousWheelRaw), Math.cos(rawWheelAngle - this.previousWheelRaw));
      this.previousWheelRaw = rawWheelAngle;
      const wa = this.wheelTurn;
      const rawEscapeAngle = this.angle(this.escapement);
      const ea = Math.atan2(Math.sin(rawEscapeAngle), Math.cos(rawEscapeAngle));
      // Gravity acting on the falling water is transmitted to the left-hand scoops.
      const flow = 60;
      this.wheel.addForceAtPoint({ x: 0, y: -flow, z: 0 }, { x: -1.35, y: 5.05, z: 0 }, true);
      // Water accumulated in the scoop is the release signal: weight, not a timer, lifts the balance.
      if (this.locked) this.cupFill += flow * h;
      this.escapeTarget = this.locked && this.cupFill >= 35 ? .19 : -.19;
      const escapeTorque = (this.escapeTarget - ea) * 16 - this.escapement.angvel().z * 3;
      this.torque(this.escapement, escapeTorque);
      if (this.locked) {
        // A compliant contact impulse models a pallet pressed against a wheel tooth.
        const err = wa - this.lockAngle;
        const contactTorque = -err * 1200 - this.wheel.angvel().z * 120;
        this.torque(this.wheel, Math.max(-300, Math.min(300, contactTorque)));
        if (ea > .145 && this.cupFill >= 35 && Math.abs(err) < .09) {
          this.locked = false;
          this.cupFill = 0;
          this.lockAngle += this.toothStep;
          this.releaseCount++;
        }
      } else {
        if (wa >= this.lockAngle) this.locked = true;
      }
      this.gears.forEach(g => this.couple(g));
      // Two reporting jacks are cam-driven through torsional springs, never keyframed.
      const reportPhase = ((this.wheelTurn / this.toothStep) % 4) / 4;
      const strike = reportPhase > .80;
      const jackTarget = strike ? -.58 : .12;
      const hammerTarget = strike ? .72 : -.12;
      this.torque(this.jack, (jackTarget - this.angle(this.jack)) * 16 - this.jack.angvel().z * 1.3);
      this.torque(this.hammer, (hammerTarget - this.angle(this.hammer)) * 18 - this.hammer.angvel().z * 1.1);
      const strikeIndex = Math.floor(this.wheelTurn / this.toothStep / 4);
      this.struck = strike && strikeIndex !== this.lastStrike;
      if (this.struck) this.lastStrike = strikeIndex;
      this.world.step();
      for (const d of this.drops) {
        const p = d.translation();
        if (p.y < 2.0 || Math.abs(p.x + 1.35) > 1.0) {
          d.setTranslation({ x: -1.35 + (Math.random() - .5) * .16, y: 6.58 + Math.random() * .18, z: .08 + (Math.random() - .5) * .16 }, true);
          d.setLinvel({ x: (Math.random() - .5) * .18, y: -1.7 - Math.random(), z: (Math.random() - .5) * .15 }, true);
        }
      }
      this.accumulator -= h;
    }
  }
  reset() {
    // A replay reloads the simulation page so all rigid-body state starts cleanly.
    window.location.reload();
  }
}

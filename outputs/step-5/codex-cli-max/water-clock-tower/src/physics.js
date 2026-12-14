import RAPIER from "@dimforge/rapier3d-compat";
import * as THREE from "three";

const TAU = Math.PI * 2;
const ZERO = { x: 0, y: 0, z: 0 };
const Z_AXIS = { x: 0, y: 0, z: 1 };
const Y_AXIS = { x: 0, y: 1, z: 0 };
const X_QUARTER = { x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 };

function angleZ(body) {
  const rotation = body.rotation();
  return 2 * Math.atan2(rotation.z, rotation.w);
}

function angleY(body) {
  const rotation = body.rotation();
  return 2 * Math.atan2(rotation.y, rotation.w);
}

function wrappedDelta(current, previous) {
  let delta = current - previous;
  if (delta > Math.PI) delta -= TAU;
  if (delta < -Math.PI) delta += TAU;
  return delta;
}

function zQuaternion(angle) {
  return { x: 0, y: 0, z: Math.sin(angle / 2), w: Math.cos(angle / 2) };
}

export class ClockPhysics {
  static async create() {
    await RAPIER.init();
    return new ClockPhysics();
  }

  constructor() {
    this.world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
    this.world.timestep = 1 / 60;
    this.world.numSolverIterations = 8;
    this.world.integrationParameters.maxCcdSubsteps = 2;
    this.time = 0;
    this.waterParticles = [];
    this.gears = [];
    this.events = [];
    this.waterSpawnAccumulator = 0;
    this.stallTime = 0;
    this.brakeTimer = 0;
    this.wheelCenter = new THREE.Vector3(-1.25, 2.65, 0.25);
    this.bucketCount = 12;
    this.bucketRadius = 1.24;
    this.toothPitch = TAU / this.bucketCount;
    this.buildWorld();
  }

  buildWorld() {
    this.createWheel();
    this.createEscapement();
    this.createGearTrain();
    this.createUpperDrive();
    this.createAutomata();
    this.preloadWater();
  }

  createFixedAt(position) {
    return this.world.createRigidBody(
      RAPIER.RigidBodyDesc.fixed().setTranslation(position.x, position.y, position.z)
    );
  }

  createRevolute(position, axis = Z_AXIS) {
    const anchor = this.createFixedAt(position);
    const body = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(position.x, position.y, position.z)
        .setLinearDamping(0.35)
        .setAngularDamping(0.18)
        .setCanSleep(false)
    );
    const joint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(ZERO, ZERO, axis),
      anchor,
      body,
      true
    );
    return { anchor, body, joint };
  }

  createWheel() {
    const wheel = this.createRevolute(this.wheelCenter);
    wheel.body.setRotation(zQuaternion(0.08), true);
    wheel.body.setAngularDamping(0.62);
    this.wheelAnchor = wheel.anchor;
    this.wheelBody = wheel.body;
    this.wheelJoint = wheel.joint;

    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.34, 0.24)
        .setRotation(X_QUARTER)
        .setDensity(5)
        .setFriction(0.4),
      this.wheelBody
    );

    for (let index = 0; index < this.bucketCount; index += 1) {
      const angle = (index / this.bucketCount) * TAU;
      const cosine = Math.cos(angle);
      const sine = Math.sin(angle);

      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.62, 0.045, 0.07)
          .setTranslation(cosine * 0.63, sine * 0.63, 0)
          .setRotation(zQuaternion(angle))
          .setDensity(0.32)
          .setFriction(0.35),
        this.wheelBody
      );

      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.23, 0.16, 0.34)
          .setTranslation(cosine * this.bucketRadius, sine * this.bucketRadius, 0)
          .setRotation(zQuaternion(angle + Math.PI / 2))
          .setDensity(0.42)
          .setFriction(0.28)
          .setRestitution(0.08),
        this.wheelBody
      );

      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.16, 0.045, 0.08)
          .setTranslation(cosine * 1.4, sine * 1.4, 0)
          .setRotation(zQuaternion(angle + Math.PI / 2))
          .setDensity(0.2),
        this.wheelBody
      );
    }

    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(1.75, 0.08, 0.82)
        .setTranslation(0, 0.7, 0.25)
        .setDensity(0)
        .setSensor(true),
      this.createFixedAt(new THREE.Vector3(0, 0, 0))
    );

    this.lastWheelAngle = angleZ(this.wheelBody);
    this.wheelTravel = this.lastWheelAngle;
    this.lastToothIndex = 0;
  }

  createEscapement() {
    const position = new THREE.Vector3(-1.25, 4.3, 0.66);
    const anchor = this.createRevolute(position);
    this.anchorBody = anchor.body;
    this.anchorJoint = anchor.joint;
    this.anchorBody.setRotation(zQuaternion(0.04), true);

    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.66, 0.065, 0.1)
        .setDensity(3.2)
        .setFriction(0.25)
        .setCollisionGroups(0),
      this.anchorBody
    );

    for (const side of [-1, 1]) {
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.12, 0.29, 0.12)
          .setTranslation(side * 0.5, -0.25, 0)
          .setRotation(zQuaternion(side * 0.24))
          .setDensity(4.5)
          .setFriction(0.32)
          .setCollisionGroups(0),
        this.anchorBody
      );
    }

    this.world.createCollider(
      RAPIER.ColliderDesc.ball(0.13)
        .setTranslation(0.7, 0.04, 0)
        .setDensity(8)
        .setFriction(0.3)
        .setCollisionGroups(0),
      this.anchorBody
    );
  }

  createGearTrain() {
    this.mainGear = { radius: 0.72, teeth: 24, body: this.wheelBody, axis: "z" };

    const specifications = [
      { name: "g1", position: [-0.05, 3.08, 0.58], radius: 0.54, teeth: 18, ratio: -24 / 18 },
      { name: "g2", position: [0.93, 3.66, 0.58], radius: 0.6, teeth: 20, ratio: -18 / 20 },
      { name: "g3", position: [1.43, 4.72, 0.58], radius: 0.56, teeth: 18, ratio: -20 / 18 },
      { name: "g4", position: [0.72, 5.55, 0.58], radius: 0.56, teeth: 20, ratio: -18 / 20 },
      { name: "g5", position: [0.12, 6.18, 0.58], radius: 0.5, teeth: 16, ratio: -20 / 16 },
      { name: "left", position: [-0.74, 6.83, 0.58], radius: 0.58, teeth: 20, ratio: -16 / 20 },
      { name: "right", position: [0.98, 6.83, 0.58], radius: 0.58, teeth: 20, ratio: -16 / 20 }
    ];

    let driver = this.mainGear;
    for (const specification of specifications) {
      const position = new THREE.Vector3(...specification.position);
      const revolving = this.createRevolute(position);
      this.world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.085, specification.radius * 0.9)
          .setRotation(X_QUARTER)
          .setDensity(0.12)
          .setFriction(0.25)
          .setCollisionGroups(0),
        revolving.body
      );

      const gear = {
        name: specification.name,
        position,
        radius: specification.radius,
        teeth: specification.teeth,
        body: revolving.body,
        joint: revolving.joint,
        driver: driver.body,
        driverAxis: driver.axis,
        ratio: specification.ratio,
        axis: "z"
      };

      revolving.joint.setMotorMaxForce(24);
      revolving.joint.configureMotorVelocity(0, 2.4);
      this.gears.push(gear);
      driver = gear;
    }

    this.leftGear = this.gears.find((gear) => gear.name === "left");
    this.rightGear = this.gears.find((gear) => gear.name === "right");

    const timePosition = new THREE.Vector3(0.98, 6.83, 1.0);
    const timeDrum = this.createRevolute(timePosition);
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.2, 0.49)
        .setRotation(X_QUARTER)
        .setDensity(0.08)
        .setFriction(0.2)
        .setCollisionGroups(0),
      timeDrum.body
    );
    timeDrum.joint.setMotorMaxForce(10);
    timeDrum.joint.configureMotorVelocity(0, 2);
    this.timeDrum = {
      body: timeDrum.body,
      joint: timeDrum.joint,
      driver: this.rightGear.body,
      ratio: 0.22
    };
    this.timeBody = timeDrum.body;
    this.lastTimeAngle = angleZ(this.timeBody);
    this.timeTravel = 0;
    this.lastHourIndex = 0;
  }

  createUpperDrive() {
    const shaftPosition = new THREE.Vector3(-0.74, 7.36, -0.16);
    const shaft = this.createRevolute(shaftPosition, Y_AXIS);
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.46, 0.075)
        .setDensity(0.3)
        .setFriction(0.2)
        .setCollisionGroups(0),
      shaft.body
    );
    shaft.joint.setMotorMaxForce(12);
    shaft.joint.configureMotorVelocity(0, 2);
    this.shaft = {
      body: shaft.body,
      joint: shaft.joint,
      driver: this.leftGear.body,
      driverAxis: "z",
      ratio: -1.15,
      axis: "y"
    };

    const globePosition = new THREE.Vector3(-0.74, 8.2, -0.16);
    const globe = this.createRevolute(globePosition, Y_AXIS);
    this.world.createCollider(
      RAPIER.ColliderDesc.ball(0.79)
        .setDensity(0.05)
        .setFriction(0.2)
        .setCollisionGroups(0),
      globe.body
    );
    globe.joint.setMotorMaxForce(8);
    globe.joint.configureMotorVelocity(0, 2);
    this.globe = {
      body: globe.body,
      joint: globe.joint,
      driver: shaft.body,
      driverAxis: "y",
      ratio: 1,
      axis: "y"
    };
  }

  createArm(name, position, restAngle, limits) {
    const arm = this.createRevolute(position);
    arm.body.setRotation(zQuaternion(restAngle), true);
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.07, 0.31, 0.07)
        .setTranslation(0, -0.28, 0)
        .setDensity(1.8)
        .setFriction(0.25)
        .setCollisionGroups(0),
      arm.body
    );
    arm.joint.setLimits(limits[0], limits[1]);
    return {
      name,
      body: arm.body,
      joint: arm.joint,
      restAngle,
      position
    };
  }

  createAutomata() {
    this.leftArm = this.createArm(
      "bell-arm",
      new THREE.Vector3(0.47, 6.36, 1.3),
      -0.18,
      [-1.35, 0.25]
    );
    this.rightArm = this.createArm(
      "drum-arm",
      new THREE.Vector3(1.55, 6.36, 1.3),
      0.18,
      [-0.25, 1.35]
    );

    const bellPosition = new THREE.Vector3(0.03, 6.92, 1.3);
    const bell = this.createRevolute(bellPosition);
    this.world.createCollider(
      RAPIER.ColliderDesc.ball(0.17)
        .setTranslation(0, -0.27, 0)
        .setDensity(4)
        .setFriction(0.25)
        .setCollisionGroups(0),
      bell.body
    );
    this.bell = {
      body: bell.body,
      joint: bell.joint,
      position: bellPosition
    };
  }

  bucketPosition(index) {
    const angle = angleZ(this.wheelBody) + (index / this.bucketCount) * TAU;
    return new THREE.Vector3(
      this.wheelCenter.x + Math.cos(angle) * this.bucketRadius,
      this.wheelCenter.y + Math.sin(angle) * this.bucketRadius,
      this.wheelCenter.z
    );
  }

  createWaterParticle(position, attached = false, bucketIndex = null) {
    if (this.waterParticles.length >= 72) return null;
    const descriptor = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(position.x, position.y, position.z)
      .setLinearDamping(0.04)
      .setAngularDamping(0.12)
      .setCanSleep(false);

    if (!attached) descriptor.setLinvel(0.05, -1.25, 0);

    const body = this.world.createRigidBody(descriptor);
    const collider = this.world.createCollider(
      RAPIER.ColliderDesc.ball(0.072)
        .setDensity(180)
        .setRestitution(0.06)
        .setFriction(0.12)
        .setCollisionGroups((2 << 16) | 1)
        .setSensor(true),
      body
    );

    const particle = {
      body,
      collider,
      age: 0,
      attached,
      joint: null,
      bucket: bucketIndex
    };

    if (attached) this.attachWater(particle, bucketIndex);
    this.waterParticles.push(particle);
    return particle;
  }

  attachWater(particle, bucketIndex) {
    particle.body.setLinvel({ x: 0, y: 0, z: 0 }, true);
    particle.body.setAngvel({ x: 0, y: 0, z: 0 }, true);
    const wheelPosition = this.wheelBody.translation();
    const particlePosition = particle.body.translation();
    const wheelAngle = angleZ(this.wheelBody);
    const wheelRotation = this.wheelBody.rotation();
    const particleRotation = particle.body.rotation();
    const inverseWheelRotation = new THREE.Quaternion(
      wheelRotation.x,
      wheelRotation.y,
      wheelRotation.z,
      wheelRotation.w
    ).invert();
    const inverseParticleRotation = new THREE.Quaternion(
      particleRotation.x,
      particleRotation.y,
      particleRotation.z,
      particleRotation.w
    ).invert();
    const deltaX = particlePosition.x - wheelPosition.x;
    const deltaY = particlePosition.y - wheelPosition.y;
    const cosine = Math.cos(-wheelAngle);
    const sine = Math.sin(-wheelAngle);
    const localAnchor = {
      x: deltaX * cosine - deltaY * sine,
      y: deltaX * sine + deltaY * cosine,
      z: particlePosition.z - wheelPosition.z
    };

    particle.joint = this.world.createImpulseJoint(
      RAPIER.JointData.fixed(
        localAnchor,
        {
          x: inverseWheelRotation.x,
          y: inverseWheelRotation.y,
          z: inverseWheelRotation.z,
          w: inverseWheelRotation.w
        },
        ZERO,
        {
          x: inverseParticleRotation.x,
          y: inverseParticleRotation.y,
          z: inverseParticleRotation.z,
          w: inverseParticleRotation.w
        }
      ),
      this.wheelBody,
      particle.body,
      true
    );
    particle.attached = true;
    particle.bucket = bucketIndex;
    particle.collider.setSensor(true);
  }

  releaseWater(particle) {
    if (particle.joint) {
      this.world.removeImpulseJoint(particle.joint, true);
      particle.joint = null;
    }
    particle.attached = false;
    particle.bucket = null;
    particle.collider.setSensor(false);
    particle.collider.setCollisionGroups(0);
    particle.body.applyImpulse({ x: 0.22, y: -0.35, z: 0 }, true);
  }

  preloadWater() {
    for (const bucketIndex of [0, 1, 2]) {
      const position = this.bucketPosition(bucketIndex);
      position.z += 0.02;
      this.createWaterParticle(position, true, bucketIndex);
    }
  }

  spawnWater() {
    this.createWaterParticle(new THREE.Vector3(-0.22, 4.72, 0.25));
  }

  updateWater(delta) {
    this.waterSpawnAccumulator += delta;
    const spawnInterval = 1 / 14;
    while (this.waterSpawnAccumulator >= spawnInterval) {
      this.waterSpawnAccumulator -= spawnInterval;
      this.spawnWater();
    }

    for (let index = this.waterParticles.length - 1; index >= 0; index -= 1) {
      const particle = this.waterParticles[index];
      particle.age += delta;
      const position = particle.body.translation();

      if (particle.attached) {
        const bucketPosition = this.bucketPosition(particle.bucket);
        if (
          bucketPosition.y < 2.02 ||
          (bucketPosition.x < this.wheelCenter.x + 0.05 && bucketPosition.y < this.wheelCenter.y + 0.45) ||
          particle.age > 9
        ) {
          this.releaseWater(particle);
        }
      } else if (!particle.joint && position.y > 3.05 && position.y < 4.45) {
        if (this.waterParticles.filter((other) => other.attached).length >= 4) continue;
        let nearestBucket = null;
        let nearestDistance = 0.28;
        const bucketLoads = new Map();
        for (const other of this.waterParticles) {
          if (other.attached) bucketLoads.set(other.bucket, (bucketLoads.get(other.bucket) || 0) + 1);
        }
        for (let bucketIndex = 0; bucketIndex < this.bucketCount; bucketIndex += 1) {
          if ((bucketLoads.get(bucketIndex) || 0) >= 1) continue;
          const bucketPosition = this.bucketPosition(bucketIndex);
          if (bucketPosition.x < this.wheelCenter.x + 0.12) continue;
          const distance = Math.hypot(
            position.x - bucketPosition.x,
            position.y - bucketPosition.y
          );
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestBucket = bucketIndex;
          }
        }
        if (nearestBucket !== null) this.attachWater(particle, nearestBucket);
      }

      if (position.y < 0.42 || particle.age > 11) {
        if (particle.joint) this.releaseWater(particle);
        this.world.removeRigidBody(particle.body);
        this.waterParticles.splice(index, 1);
      }
    }
  }

  configureMotors() {
    for (const gear of this.gears) {
      const driverVelocity =
        gear.driverAxis === "y" ? gear.driver.angvel().y : gear.driver.angvel().z;
      const target = THREE.MathUtils.clamp(driverVelocity * gear.ratio, -2.4, 2.4);
      gear.joint.configureMotorVelocity(target, 2.4);
      gear.joint.setMotorMaxForce(24);
    }

    const shaftTarget = THREE.MathUtils.clamp(this.leftGear.body.angvel().z * this.shaft.ratio, -2.4, 2.4);
    this.shaft.joint.configureMotorVelocity(shaftTarget, 2);
    this.shaft.joint.setMotorMaxForce(12);

    const globeTarget = THREE.MathUtils.clamp(this.shaft.body.angvel().y * this.globe.ratio, -2.4, 2.4);
    this.globe.joint.configureMotorVelocity(globeTarget, 2);
    this.globe.joint.setMotorMaxForce(8);

    const timeTarget = THREE.MathUtils.clamp(this.rightGear.body.angvel().z * this.timeDrum.ratio, -1.2, 1.2);
    this.timeDrum.joint.configureMotorVelocity(timeTarget, 2);
    this.timeDrum.joint.setMotorMaxForce(10);
  }

  applyRegulators(delta) {
    this.wheelBody.resetForces(false);
    this.wheelBody.resetTorques(false);
    this.anchorBody.resetForces(false);
    this.anchorBody.resetTorques(false);

    const anchorAngle = angleZ(this.anchorBody);
    const anchorVelocity = this.anchorBody.angvel().z;
    const springTorque = -1.25 * anchorAngle - 0.26 * anchorVelocity + 0.03;
    this.anchorBody.addTorque({ x: 0, y: 0, z: springTorque }, true);

    const wheelVelocity = this.wheelBody.angvel().z;
    const engagement = THREE.MathUtils.clamp(1 - Math.abs(anchorAngle) / 0.3, 0, 1);
    this.brakeTimer = Math.max(0, this.brakeTimer - delta);
    const reverseBrake = wheelVelocity > 0.015 ? 80 + wheelVelocity * 60 : 0;
    const overspeedBrake = wheelVelocity < -0.75 ? (-0.75 - wheelVelocity) * 32 : 0;
    const holdBrake = this.brakeTimer > 0 ? 0.025 : 0.05 + 0.9 * engagement * engagement;
    const brakeTorque = holdBrake + reverseBrake;
    if (Math.abs(wheelVelocity) > 0.002) {
      this.wheelBody.addTorque({ x: 0, y: 0, z: -Math.sign(wheelVelocity) * brakeTorque }, true);
    } else {
      this.wheelBody.addTorque({ x: 0, y: 0, z: -0.12 }, true);
    }
    this.wheelBody.addTorque({ x: 0, y: 0, z: -2.8 - wheelVelocity * 1.2 + overspeedBrake }, true);

    if (Math.abs(wheelVelocity) < 0.018) this.stallTime += delta;
    else this.stallTime = 0;

    if (this.stallTime > 0.24) {
      const toothIndex = Math.floor(-this.wheelTravel / this.toothPitch);
      this.anchorBody.applyTorqueImpulse(
        { x: 0, y: 0, z: toothIndex % 2 === 0 ? 0.34 : -0.34 },
        true
      );
      this.brakeTimer = 0.3;
      this.stallTime = 0;
    }

    for (const arm of [this.leftArm, this.rightArm]) {
      arm.body.resetTorques(false);
      const angle = angleZ(arm.body);
      const velocity = arm.body.angvel().z;
      arm.body.addTorque(
        { x: 0, y: 0, z: -5.5 * (angle - arm.restAngle) - 0.32 * velocity },
        true
      );
    }
  }

  updateMechanicalEvents() {
    const wheelAngle = angleZ(this.wheelBody);
    this.wheelTravel += wrappedDelta(wheelAngle, this.lastWheelAngle);
    this.lastWheelAngle = wheelAngle;
    const toothIndex = Math.floor(-this.wheelTravel / this.toothPitch);

    if (toothIndex !== this.lastToothIndex) {
      this.lastToothIndex = toothIndex;
      this.anchorBody.applyTorqueImpulse(
        { x: 0, y: 0, z: toothIndex % 2 === 0 ? 0.3 : -0.3 },
        true
      );
      this.brakeTimer = 0.26;
      this.events.push({ type: "tick", index: toothIndex });
    }

    const timeAngle = angleZ(this.timeBody);
    this.timeTravel += wrappedDelta(timeAngle, this.lastTimeAngle);
    this.lastTimeAngle = timeAngle;
    const hourIndex = Math.floor(Math.abs(this.timeTravel) / (TAU / 12));

    if (hourIndex > this.lastHourIndex) {
      this.lastHourIndex = hourIndex;
      const strikeBell = hourIndex % 2 === 0;
      if (strikeBell) {
        this.leftArm.body.applyTorqueImpulse({ x: 0, y: 0, z: -0.62 }, true);
        this.bell.body.applyTorqueImpulse({ x: 0, y: 0, z: -0.2 }, true);
      } else {
        this.rightArm.body.applyTorqueImpulse({ x: 0, y: 0, z: 0.62 }, true);
      }
      this.events.push({ type: "strike", index: hourIndex, bell: strikeBell });
    }
  }

  step(delta) {
    this.time += delta;
    this.events.length = 0;
    this.updateWater(delta);
    this.configureMotors();
    this.applyRegulators(delta);
    this.world.step();
    this.updateMechanicalEvents();
    return this.events;
  }

  getDebugState() {
    return {
      time: this.time,
      bodies: this.world.bodies.len(),
      colliders: this.world.colliders.len(),
      water: this.waterParticles.length,
      attachedWater: this.waterParticles.filter((particle) => particle.attached).length,
      wheelAngle: angleZ(this.wheelBody),
      wheelVelocity: this.wheelBody.angvel().z,
      anchorAngle: angleZ(this.anchorBody),
      gearAngles: this.gears.map((gear) => angleZ(gear.body)),
      globeAngle: angleY(this.globe.body),
      strikes: this.lastHourIndex
    };
  }
}

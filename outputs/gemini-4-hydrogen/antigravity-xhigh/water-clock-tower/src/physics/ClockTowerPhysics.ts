import RAPIER from "@dimforge/rapier3d-compat";

export interface BodyPose {
  x: number;
  y: number;
  z: number;
  qx: number;
  qy: number;
  qz: number;
  qw: number;
}

export interface PhysicsEvents {
  waterBucketSplashes: number;
  waterBasinSplashes: Array<{ x: number; y: number; z: number }>;
  latchClicks: number;
  pawlClicks: number;
  bellStrikes: number;
  drumStrikes: number;
  newTicks: number;
}

export interface PhysicsSnapshot {
  simTime: number;
  tickCount: number;
  wheelDeg: number;
  tianzhuDeg: number;
  globeDeg: number;
  armillaryDeg: number;
  wheelPose: BodyPose;
  bucketPoses: BodyPose[];
  tianquanPose: BodyPose;
  tianguanPose: BodyPose;
  overheadPose: BodyPose;
  rod1Pose: BodyPose;
  rod2Pose: BodyPose;
  gechaPose: BodyPose;
  dumpArmPose: BodyPose;
  interGearPose: BodyPose;
  tianzhuPose: BodyPose;
  bellHammerPose: BodyPose;
  bellPose: BodyPose;
  drumHammerPose: BodyPose;
  drumPose: BodyPose;
  subShaftPose: BodyPose;
  globePose: BodyPose;
  armillaryPose: BodyPose;
  droplets: Array<{ x: number; y: number; z: number }>;
}

const grp = (member: number, mask: number): number => ((member & 0xffff) << 16) | (mask & 0xffff);

function readPose(body: RAPIER.RigidBody): BodyPose {
  const t = body.translation();
  const r = body.rotation();
  return { x: t.x, y: t.y, z: t.z, qx: r.x, qy: r.y, qz: r.z, qw: r.w };
}

function getAngleZ(body: RAPIER.RigidBody): number {
  const r = body.rotation();
  return Math.atan2(2 * (r.w * r.z + r.x * r.y), 1 - 2 * (r.y * r.y + r.z * r.z));
}

function getAngleY(body: RAPIER.RigidBody): number {
  const r = body.rotation();
  return Math.atan2(2 * (r.w * r.y + r.x * r.z), 1 - 2 * (r.y * r.y + r.z * r.z));
}

export class ClockTowerPhysics {
  public static readonly FIXED_DT = 1 / 60;
  public static readonly WHEEL_POS = { x: 1.6, y: 2.6, z: 0.0 };
  public static readonly N_BUCKETS = 12;
  public static readonly WHEEL_R = 1.45;
  public static readonly PIN_R = 1.12;
  public static readonly SPOUT_POS = { x: 2.415, y: 4.22, z: 0.0 };

  private rapierReady = false;
  private world!: RAPIER.World;
  private eventQueue!: RAPIER.EventQueue;

  private wheelBody!: RAPIER.RigidBody;
  private buckets: RAPIER.RigidBody[] = [];
  private bucketFloorHandles = new Set<number>();
  private dropletHandles = new Set<number>();

  private tianquan!: RAPIER.RigidBody;
  private tianguan!: RAPIER.RigidBody;
  private tianguanLatchCol!: RAPIER.Collider;
  private gecha!: RAPIER.RigidBody;
  private gechaCol!: RAPIER.Collider;
  private overheadBeam!: RAPIER.RigidBody;
  private rod1!: RAPIER.RigidBody;
  private rod2!: RAPIER.RigidBody;
  private dumpArm!: RAPIER.RigidBody;

  private interGear!: RAPIER.RigidBody;
  private tianzhu!: RAPIER.RigidBody;
  private bellHammer!: RAPIER.RigidBody;
  private bellBody!: RAPIER.RigidBody;
  private drumHammer!: RAPIER.RigidBody;
  private drumBody!: RAPIER.RigidBody;
  private subShaft!: RAPIER.RigidBody;
  private globeBody!: RAPIER.RigidBody;
  private armillaryBody!: RAPIER.RigidBody;

  private wheelPinHandles = new Set<number>();
  private hammerHeadCol!: RAPIER.Collider;
  private bellCol!: RAPIER.Collider;
  private drumHeadCol!: RAPIER.Collider;
  private drumCol!: RAPIER.Collider;

  private droplets: RAPIER.RigidBody[] = [];
  private simTime = 0;
  private spawnTimer = 0;
  private tickCount = 0;

  private wheelTotal = 0;
  private prevWZ = 0;
  private tianzhuTotal = 0;
  private prevTY = 0;
  private globeTotal = 0;
  private prevGZ = 0;
  private armTotal = 0;
  private prevAY = 0;

  private lastBellTime = -10;
  private lastDrumTime = -10;
  private lastLatchTime = -10;
  private lastSplashSoundTime = -10;

  public async init(): Promise<void> {
    if (!this.rapierReady) {
      await RAPIER.init();
      this.rapierReady = true;
    }
    this.buildWorld();
  }

  public reset(): void {
    if (this.world) {
      this.world.free();
    }
    if (this.eventQueue) {
      this.eventQueue.free();
    }
    this.buildWorld();
  }

  private buildWorld(): void {
    this.world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
    this.world.integrationParameters.dt = ClockTowerPhysics.FIXED_DT;
    this.world.integrationParameters.numSolverIterations = 16;
    this.world.integrationParameters.numInternalPgsIterations = 2;
    this.eventQueue = new RAPIER.EventQueue(true);

    this.buckets = [];
    this.bucketFloorHandles.clear();
    this.dropletHandles.clear();
    this.wheelPinHandles.clear();
    this.droplets = [];

    this.simTime = 0;
    this.spawnTimer = 0;
    this.tickCount = 0;
    this.wheelTotal = 0;
    this.prevWZ = 0;
    this.tianzhuTotal = 0;
    this.prevTY = 0;
    this.globeTotal = 0;
    this.prevGZ = 0;
    this.armTotal = 0;
    this.prevAY = 0;
    this.lastBellTime = -10;
    this.lastDrumTime = -10;
    this.lastLatchTime = -10;
    this.lastSplashSoundTime = -10;

    const ground = this.world.createRigidBody(RAPIER.RigidBodyDesc.fixed());

    // ============================================================
    // 1. GREAT WATERWHEEL (枢轮)
    // ============================================================
    const WP = ClockTowerPhysics.WHEEL_POS;
    this.wheelBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(WP.x, WP.y, WP.z)
        .setAngularDamping(0.35)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.16, 1.15)
        .setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 })
        .setDensity(3.2)
        .setCollisionGroups(grp(0x0002, 0x0000)),
      this.wheelBody
    );

    for (let i = 0; i < ClockTowerPhysics.N_BUCKETS; i++) {
      const theta = (i * 2 * Math.PI) / ClockTowerPhysics.N_BUCKETS;
      const px = ClockTowerPhysics.PIN_R * Math.sin(theta);
      const py = ClockTowerPhysics.PIN_R * Math.cos(theta);
      const col = this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.08, 0.045)
          .setTranslation(px, py, 0.34)
          .setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 })
          .setFriction(0.005)
          .setRestitution(0.0)
          .setDensity(1.0)
          .setCollisionGroups(grp(0x0002, 0x0010))
          .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
        this.wheelBody
      );
      this.wheelPinHandles.add(col.handle);
    }

    // Rear spur pin-gear (z = -0.55, R = 0.80, 16 teeth)
    for (let i = 0; i < 16; i++) {
      const a = (i * 2 * Math.PI) / 16;
      this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.07, 0.068)
          .setTranslation(0.8 * Math.sin(a), 0.8 * Math.cos(a), -0.55)
          .setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 })
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.5)
          .setCollisionGroups(grp(0x0020, 0x0020)),
        this.wheelBody
      );
    }

    this.world.createImpulseJoint(
      RAPIER.JointData.revolute(WP, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
      ground,
      this.wheelBody,
      true
    );

    // ============================================================
    // 2. 12 PIVOTED SCOOP BUCKETS (受水壶)
    // ============================================================
    for (let i = 0; i < ClockTowerPhysics.N_BUCKETS; i++) {
      const theta = (i * 2 * Math.PI) / ClockTowerPhysics.N_BUCKETS;
      const bx = ClockTowerPhysics.WHEEL_R * Math.sin(theta);
      const by = ClockTowerPhysics.WHEEL_R * Math.cos(theta);

      const bBody = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic()
          .setTranslation(WP.x + bx, WP.y + by, 0.0)
          .setAngularDamping(3.5)
          .setLinearDamping(0.1)
          .setCanSleep(false)
      );

      const bGroup = grp(0x0004, 0x0008);
      const floorCol = this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.15, 0.02, 0.14)
          .setTranslation(0.1, -0.2, 0)
          .setDensity(0.5)
          .setFriction(0.01)
          .setCollisionGroups(bGroup)
          .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
        bBody
      );
      this.bucketFloorHandles.add(floorCol.handle);

      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.018, 0.075, 0.14)
          .setTranslation(-0.07, -0.14, 0)
          .setRotation({ x: 0, y: 0, z: 0.45, w: 0.893 })
          .setDensity(0.5)
          .setFriction(0.01)
          .setCollisionGroups(bGroup),
        bBody
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.02, 0.13, 0.14)
          .setTranslation(0.25, -0.09, 0)
          .setDensity(0.5)
          .setFriction(0.01)
          .setCollisionGroups(bGroup),
        bBody
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.15, 0.115, 0.018)
          .setTranslation(0.1, -0.1, 0.14)
          .setDensity(0.4)
          .setFriction(0.01)
          .setCollisionGroups(bGroup),
        bBody
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.15, 0.115, 0.018)
          .setTranslation(0.1, -0.1, -0.14)
          .setDensity(0.4)
          .setFriction(0.01)
          .setCollisionGroups(bGroup),
        bBody
      );
      // Counterbalance keel
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.06, 0.04, 0.07)
          .setTranslation(-0.02, -0.3, 0)
          .setDensity(18.0)
          .setCollisionGroups(grp(0x0004, 0x0000)),
        bBody
      );
      // Front-Z trigger pin -> Tianquan
      this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.05, 0.025)
          .setTranslation(0.18, -0.15, 0.21)
          .setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 })
          .setFriction(0.01)
          .setDensity(0.2)
          .setCollisionGroups(grp(0x0004, 0x0010)),
        bBody
      );
      // Rear-Z dump lug -> DumpArm
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(0.02, 0.065, 0.02)
          .setTranslation(0.22, 0.03, -0.21)
          .setFriction(0.004)
          .setDensity(0.1)
          .setCollisionGroups(grp(0x0004, 0x0001)),
        bBody
      );

      this.world.createImpulseJoint(
        RAPIER.JointData.revolute({ x: bx, y: by, z: 0 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
        this.wheelBody,
        bBody,
        true
      );
      this.buckets.push(bBody);
    }

    // Hinged Dump Arm (倾水杆)
    this.dumpArm = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(3.36, 1.94, -0.21)
        .setAngularDamping(0.4)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.24, 0.025, 0.03)
        .setTranslation(-0.24, 0, 0)
        .setDensity(1.5)
        .setFriction(0.003)
        .setCollisionGroups(grp(0x0001, 0x0004)),
      this.dumpArm
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.06, 0.03, 0.03)
        .setTranslation(0.16, 0, 0)
        .setDensity(950.0)
        .setCollisionGroups(grp(0x0001, 0x0000)),
      this.dumpArm
    );
    const dumpArmJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute({ x: 3.36, y: 1.94, z: -0.21 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
      ground,
      this.dumpArm,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    dumpArmJoint.setLimits(-0.02, 0.65);

    // ============================================================
    // 3. TIANHENG ESCAPEMENT (天权 + 权 + 天条 + 天衡梁 + 天关 + 格叉)
    // ============================================================
    const TQ_PIVOT = { x: 2.05, y: 3.655, z: 0.21 };
    this.tianquan = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(TQ_PIVOT.x, TQ_PIVOT.y, TQ_PIVOT.z)
        .setAngularDamping(0.08)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.24, 0.02, 0.05)
        .setTranslation(0.24, 0.0, 0)
        .setDensity(0.5)
        .setFriction(0.01)
        .setCollisionGroups(grp(0x0010, 0x0004)),
      this.tianquan
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.2, 0.02, 0.03)
        .setTranslation(-0.2, 0.0, 0)
        .setDensity(0.8)
        .setCollisionGroups(grp(0x0010, 0x0000)),
      this.tianquan
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.06, 0.055)
        .setTranslation(-0.36, -0.02, 0)
        .setDensity(11.0)
        .setCollisionGroups(grp(0x0010, 0x0000)),
      this.tianquan
    );
    const tqJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(TQ_PIVOT, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
      ground,
      this.tianquan,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    tqJoint.setLimits(-0.26, 0.01);

    const TG_PIVOT = { x: 0.85, y: 3.71, z: 0.48 };
    this.tianguan = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(TG_PIVOT.x, TG_PIVOT.y, TG_PIVOT.z)
        .setAngularDamping(0.05)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.45, 0.022, 0.025)
        .setTranslation(0.44, 0.0, 0)
        .setDensity(0.4)
        .setCollisionGroups(grp(0x0010, 0x0000)),
      this.tianguan
    );
    this.tianguanLatchCol = this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.032, 0.05, 0.08)
        .setTranslation(0.83, 0.02, -0.13)
        .setDensity(2.6)
        .setFriction(0.004)
        .setRestitution(0.0)
        .setCollisionGroups(grp(0x0010, 0x0002))
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      this.tianguan
    );
    const tgJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(TG_PIVOT, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
      ground,
      this.tianguan,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    tgJoint.setLimits(-0.02, 0.14);

    const OH_PIVOT = { x: 2.18, y: 4.35, z: 0.28 };
    this.overheadBeam = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(OH_PIVOT.x, OH_PIVOT.y, OH_PIVOT.z)
        .setAngularDamping(0.05)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.45, 0.022, 0.025)
        .setTranslation(-0.14, 0, 0)
        .setDensity(0.3)
        .setCollisionGroups(grp(0x0010, 0x0000)),
      this.overheadBeam
    );
    const ohJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(OH_PIVOT, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
      ground,
      this.overheadBeam,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    ohJoint.setLimits(-0.42, 0.03);

    this.rod1 = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic().setTranslation(2.45, 4.0, 0.245).setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.32, 0.012).setDensity(0.15).setCollisionGroups(grp(0x0010, 0x0000)),
      this.rod1
    );
    this.world.createImpulseJoint(
      RAPIER.JointData.spherical({ x: 0.4, y: 0, z: 0 }, { x: 0, y: -0.347, z: -0.035 }),
      this.tianquan,
      this.rod1,
      true
    );
    this.world.createImpulseJoint(
      RAPIER.JointData.spherical({ x: 0.27, y: 0, z: 0 }, { x: 0, y: 0.348, z: 0.035 }),
      this.overheadBeam,
      this.rod1,
      true
    );

    this.rod2 = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic().setTranslation(1.64, 4.03, 0.38).setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.28, 0.012).setDensity(0.15).setCollisionGroups(grp(0x0010, 0x0000)),
      this.rod2
    );
    this.world.createImpulseJoint(
      RAPIER.JointData.spherical({ x: -0.54, y: 0, z: 0 }, { x: 0, y: 0.32, z: -0.1 }),
      this.overheadBeam,
      this.rod2,
      true
    );
    this.world.createImpulseJoint(
      RAPIER.JointData.spherical({ x: 0.79, y: 0, z: 0 }, { x: 0, y: -0.32, z: 0.1 }),
      this.tianguan,
      this.rod2,
      true
    );

    const GECHA_PIVOT = { x: 0.74, y: 3.8, z: 0.34 };
    this.gecha = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(GECHA_PIVOT.x, GECHA_PIVOT.y, GECHA_PIVOT.z)
        .setAngularDamping(0.3)
        .setCanSleep(false)
    );
    this.gechaCol = this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.24, 0.022, 0.035)
        .setTranslation(0.2, -0.09, 0)
        .setRotation({ x: 0, y: 0, z: -0.21, w: 0.978 })
        .setDensity(0.4)
        .setFriction(0.005)
        .setRestitution(0.0)
        .setCollisionGroups(grp(0x0010, 0x0002))
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      this.gecha
    );
    const gechaJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(GECHA_PIVOT, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
      ground,
      this.gecha,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    gechaJoint.setLimits(-0.02, 0.65);

    // ============================================================
    // 4. INTERMEDIATE GEAR, TIANZHU, BELL/DRUM, CELESTIAL GLOBE & ARMILLARY SPHERE
    // ============================================================
    const INTER_POS = { x: 0.0, y: 2.6, z: -0.55 };
    this.interGear = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(INTER_POS.x, INTER_POS.y, INTER_POS.z)
        .setAngularDamping(0.2)
        .setCanSleep(false)
    );
    for (let i = 0; i < 16; i++) {
      const a = ((i + 0.5) * 2 * Math.PI) / 16;
      this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.07, 0.068)
          .setTranslation(0.8 * Math.sin(a), 0.8 * Math.cos(a), 0.0)
          .setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 })
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.3)
          .setCollisionGroups(grp(0x0020, 0x0020)),
        this.interGear
      );
    }
    for (let i = 0; i < 16; i++) {
      const a = (i * 2 * Math.PI) / 16;
      this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.06, 0.042)
          .setTranslation(0.55 * Math.sin(a), 0.55 * Math.cos(a), 0.08)
          .setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 })
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.25)
          .setCollisionGroups(grp(0x0020, 0x0020)),
        this.interGear
      );
    }
    this.world.createImpulseJoint(
      RAPIER.JointData.revolute(INTER_POS, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
      ground,
      this.interGear,
      true
    );

    const TIANZHU_POS = { x: 0.0, y: 2.05, z: 0.0 };
    this.tianzhu = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(TIANZHU_POS.x, TIANZHU_POS.y, TIANZHU_POS.z)
        .setAngularDamping(0.25)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(2.0, 0.08)
        .setTranslation(0, 2.0, 0)
        .setDensity(0.25)
        .setCollisionGroups(grp(0x0020, 0x0000)),
      this.tianzhu
    );
    // Lower horizontal pin-wheel (y=2.05)
    for (let i = 0; i < 16; i++) {
      const a = ((i + 0.5) * 2 * Math.PI) / 16;
      this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.07, 0.042)
          .setTranslation(0.48 * Math.sin(a), 0.0, 0.48 * Math.cos(a))
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.2)
          .setCollisionGroups(grp(0x0020, 0x0020)),
        this.tianzhu
      );
    }
    // 6 Bell Cam pins (y_local=2.63 -> y=4.68) + 6 Drum Cam pins staggered 30 deg (y_local=2.81 -> y=4.86)
    for (let i = 0; i < 6; i++) {
      const ab = ((i + 0.5) * 2 * Math.PI) / 6;
      this.world.createCollider(
        RAPIER.ColliderDesc.ball(0.028)
          .setTranslation(0.66 * Math.sin(ab), 2.63, 0.66 * Math.cos(ab))
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.15)
          .setCollisionGroups(grp(0x0020, 0x0040)),
        this.tianzhu
      );
      const ad = (i * 2 * Math.PI) / 6;
      this.world.createCollider(
        RAPIER.ColliderDesc.ball(0.028)
          .setTranslation(0.66 * Math.sin(ad), 2.81, 0.66 * Math.cos(ad))
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.15)
          .setCollisionGroups(grp(0x0020, 0x0040)),
        this.tianzhu
      );
    }
    // Upper Spur Gear (y=5.80) driving 副天柱 at x = -0.90
    for (let i = 0; i < 16; i++) {
      const a = (i * 2 * Math.PI) / 16;
      this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.06, 0.04)
          .setTranslation(0.45 * Math.sin(a), 3.75, 0.45 * Math.cos(a))
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.15)
          .setCollisionGroups(grp(0x0020, 0x0020)),
        this.tianzhu
      );
    }
    // Top Crown Gear (y=6.05) driving 浑象
    for (let i = 0; i < 16; i++) {
      const a = (i * 2 * Math.PI) / 16;
      this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.055, 0.036)
          .setTranslation(0.42 * Math.sin(a), 4.0, 0.42 * Math.cos(a))
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.15)
          .setCollisionGroups(grp(0x0020, 0x0020)),
        this.tianzhu
      );
    }
    this.world.createImpulseJoint(
      RAPIER.JointData.revolute(TIANZHU_POS, { x: 0, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }),
      ground,
      this.tianzhu,
      true
    );

    // Bell Hammer & Bronze Bell (Left side of Middle Pavilion)
    const HAMMER_PIVOT = { x: -0.66, y: 4.9, z: 0.05 };
    this.bellHammer = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(HAMMER_PIVOT.x, HAMMER_PIVOT.y, HAMMER_PIVOT.z)
        .setAngularDamping(2.8)
        .setCanSleep(false)
    );
    this.hammerHeadCol = this.world.createCollider(
      RAPIER.ColliderDesc.ball(0.038)
        .setTranslation(0, -0.22, 0)
        .setDensity(1.5)
        .setFriction(0.01)
        .setRestitution(0.08)
        .setCollisionGroups(grp(0x0040, 0x0020 | 0x0080))
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      this.bellHammer
    );
    const bhJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(HAMMER_PIVOT, { x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }),
      ground,
      this.bellHammer,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    bhJoint.setLimits(-1.15, 0.36);

    this.bellBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(-0.66, 4.92, -0.18)
        .setAngularDamping(6.0)
        .setCanSleep(false)
    );
    this.bellCol = this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.14, 0.11)
        .setTranslation(0, -0.22, 0)
        .setDensity(18.0)
        .setRestitution(0.04)
        .setCollisionGroups(grp(0x0080, 0x0040))
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      this.bellBody
    );
    const bellJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute({ x: -0.66, y: 4.92, z: -0.18 }, { x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }),
      ground,
      this.bellBody,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    bellJoint.setLimits(-0.12, 0.2);

    // Drum Hammer & Ceremonial Drum (Right side of Middle Pavilion)
    const DRUM_HAMMER_PIVOT = { x: 0.66, y: 5.08, z: -0.05 };
    this.drumHammer = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(DRUM_HAMMER_PIVOT.x, DRUM_HAMMER_PIVOT.y, DRUM_HAMMER_PIVOT.z)
        .setAngularDamping(2.8)
        .setCanSleep(false)
    );
    this.drumHeadCol = this.world.createCollider(
      RAPIER.ColliderDesc.ball(0.038)
        .setTranslation(0, -0.22, 0)
        .setDensity(1.5)
        .setFriction(0.01)
        .setRestitution(0.12)
        .setCollisionGroups(grp(0x0040, 0x0020 | 0x0080))
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      this.drumHammer
    );
    const dhJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(DRUM_HAMMER_PIVOT, { x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }),
      ground,
      this.drumHammer,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    dhJoint.setLimits(-0.36, 1.15);

    this.drumBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(0.66, 5.08, 0.18)
        .setAngularDamping(6.0)
        .setCanSleep(false)
    );
    this.drumCol = this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.11, 0.12)
        .setTranslation(0, -0.22, 0)
        .setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 })
        .setDensity(16.0)
        .setRestitution(0.05)
        .setCollisionGroups(grp(0x0080, 0x0040))
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      this.drumBody
    );
    const drumJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute({ x: 0.66, y: 5.08, z: 0.18 }, { x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }),
      ground,
      this.drumBody,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    drumJoint.setLimits(-0.2, 0.12);

    // Celestial Globe 浑象 (y=6.48, driven at z=-0.42 by 天柱 crown gear)
    this.globeBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(0.0, 6.48, 0.0)
        .setAngularDamping(0.35)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.ball(0.45).setDensity(0.15).setCollisionGroups(grp(0x0020, 0x0000)),
      this.globeBody
    );
    for (let i = 0; i < 16; i++) {
      const a = ((i + 0.5) * 2 * Math.PI) / 16;
      this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.055, 0.036)
          .setTranslation(0.43 * Math.sin(a), 0.43 * Math.cos(a), -0.42)
          .setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 })
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.15)
          .setCollisionGroups(grp(0x0020, 0x0020)),
        this.globeBody
      );
    }
    this.world.createImpulseJoint(
      RAPIER.JointData.revolute({ x: 0.0, y: 6.48, z: 0.0 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }),
      ground,
      this.globeBody,
      true
    );

    // Offset Upper Column 副天柱 (x = -0.90)
    this.subShaft = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(-0.9, 5.8, 0.0)
        .setAngularDamping(0.3)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(1.0, 0.05).setTranslation(0, 1.0, 0).setDensity(0.2).setCollisionGroups(grp(0x0020, 0x0000)),
      this.subShaft
    );
    for (let i = 0; i < 16; i++) {
      const a = ((i + 0.5) * 2 * Math.PI) / 16;
      this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.06, 0.04)
          .setTranslation(0.45 * Math.sin(a), 0.0, 0.45 * Math.cos(a))
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.15)
          .setCollisionGroups(grp(0x0020, 0x0020)),
        this.subShaft
      );
      this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.06, 0.04)
          .setTranslation(0.45 * Math.sin(a), 1.98, 0.45 * Math.cos(a))
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.15)
          .setCollisionGroups(grp(0x0020, 0x0020)),
        this.subShaft
      );
    }
    this.world.createImpulseJoint(
      RAPIER.JointData.revolute({ x: -0.9, y: 5.8, z: 0.0 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }),
      ground,
      this.subShaft,
      true
    );

    // Rooftop Armillary Sphere 浑仪 (y=7.78)
    this.armillaryBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(0.0, 7.78, 0.0)
        .setAngularDamping(0.35)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.ball(0.42).setTranslation(0, 0.42, 0).setDensity(0.15).setCollisionGroups(grp(0x0020, 0x0000)),
      this.armillaryBody
    );
    for (let i = 0; i < 16; i++) {
      const a = (i * 2 * Math.PI) / 16;
      this.world.createCollider(
        RAPIER.ColliderDesc.capsule(0.06, 0.04)
          .setTranslation(0.45 * Math.sin(a), 0.0, 0.45 * Math.cos(a))
          .setFriction(0.01)
          .setRestitution(0.0)
          .setDensity(0.15)
          .setCollisionGroups(grp(0x0020, 0x0020)),
        this.armillaryBody
      );
    }
    this.world.createImpulseJoint(
      RAPIER.JointData.revolute({ x: 0.0, y: 7.78, z: 0.0 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }),
      ground,
      this.armillaryBody,
      true
    );
  }

  public stepFixed(): PhysicsEvents {
    const dt = ClockTowerPhysics.FIXED_DT;
    this.simTime += dt;
    this.spawnTimer += dt;

    if (this.spawnTimer >= 0.18) {
      this.spawnTimer -= 0.18;
      const sp = ClockTowerPhysics.SPOUT_POS;
      const jitterX = (Math.sin(this.simTime * 17.3) * 0.5) * 0.012;
      const jitterZ = (Math.cos(this.simTime * 23.1) * 0.5) * 0.012;
      const drop = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic()
          .setTranslation(sp.x + jitterX, sp.y, sp.z + jitterZ)
          .setLinvel(0.0, -0.8, 0.0)
          .setLinearDamping(0.03)
      );
      const col = this.world.createCollider(
        RAPIER.ColliderDesc.ball(0.048)
          .setDensity(28.0)
          .setFriction(0.03)
          .setRestitution(0.02)
          .setCollisionGroups(grp(0x0008, 0x0004 | 0x0008))
          .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
        drop
      );
      this.dropletHandles.add(col.handle);
      this.droplets.push(drop);
    }

    this.world.step(this.eventQueue);

    const events: PhysicsEvents = {
      waterBucketSplashes: 0,
      waterBasinSplashes: [],
      latchClicks: 0,
      pawlClicks: 0,
      bellStrikes: 0,
      drumStrikes: 0,
      newTicks: 0,
    };

    // Recycle droplets entering lower catch basin (y <= 0.62)
    for (let i = this.droplets.length - 1; i >= 0; i--) {
      const pos = this.droplets[i].translation();
      if (pos.y < 0.62) {
        if (pos.x > 1.2 && pos.x < 3.4) {
          events.waterBasinSplashes.push({ x: pos.x, y: 0.62, z: pos.z });
        }
        const numCols = this.droplets[i].numColliders();
        for (let c = 0; c < numCols; c++) {
          this.dropletHandles.delete(this.droplets[i].collider(c).handle);
        }
        this.world.removeRigidBody(this.droplets[i]);
        this.droplets.splice(i, 1);
      }
    }

    // Track unwrapped rotations
    const wz = getAngleZ(this.wheelBody);
    let dz = wz - this.prevWZ;
    if (dz > Math.PI) dz -= 2 * Math.PI;
    if (dz < -Math.PI) dz += 2 * Math.PI;
    this.wheelTotal += dz;
    this.prevWZ = wz;

    const ty = getAngleY(this.tianzhu);
    let dy = ty - this.prevTY;
    if (dy > Math.PI) dy -= 2 * Math.PI;
    if (dy < -Math.PI) dy += 2 * Math.PI;
    this.tianzhuTotal += dy;
    this.prevTY = ty;

    const gz = getAngleZ(this.globeBody);
    let dgz = gz - this.prevGZ;
    if (dgz > Math.PI) dgz -= 2 * Math.PI;
    if (dgz < -Math.PI) dgz += 2 * Math.PI;
    this.globeTotal += dgz;
    this.prevGZ = gz;

    const ay = getAngleY(this.armillaryBody);
    let day = ay - this.prevAY;
    if (day > Math.PI) day -= 2 * Math.PI;
    if (day < -Math.PI) day += 2 * Math.PI;
    this.armTotal += day;
    this.prevAY = ay;

    const degWheel = (-this.wheelTotal * 180) / Math.PI;
    const stepIndex = Math.floor((degWheel + 5) / 30);
    if (stepIndex > this.tickCount) {
      events.newTicks = stepIndex - this.tickCount;
      this.tickCount = stepIndex;
    }

    this.eventQueue.drainCollisionEvents((h1, h2, started) => {
      if (!started) return;
      if (
        (h1 === this.hammerHeadCol.handle && h2 === this.bellCol.handle) ||
        (h2 === this.hammerHeadCol.handle && h1 === this.bellCol.handle)
      ) {
        if (this.simTime - this.lastBellTime > 0.65) {
          events.bellStrikes++;
          this.lastBellTime = this.simTime;
        }
      } else if (
        (h1 === this.drumHeadCol.handle && h2 === this.drumCol.handle) ||
        (h2 === this.drumHeadCol.handle && h1 === this.drumCol.handle)
      ) {
        if (this.simTime - this.lastDrumTime > 0.65) {
          events.drumStrikes++;
          this.lastDrumTime = this.simTime;
        }
      } else if (
        (h1 === this.tianguanLatchCol.handle && this.wheelPinHandles.has(h2)) ||
        (h2 === this.tianguanLatchCol.handle && this.wheelPinHandles.has(h1))
      ) {
        if (this.simTime - this.lastLatchTime > 0.25) {
          events.latchClicks++;
          this.lastLatchTime = this.simTime;
        }
      } else if (
        (h1 === this.gechaCol.handle && this.wheelPinHandles.has(h2)) ||
        (h2 === this.gechaCol.handle && this.wheelPinHandles.has(h1))
      ) {
        events.pawlClicks++;
      } else if (
        (this.bucketFloorHandles.has(h1) && this.dropletHandles.has(h2)) ||
        (this.bucketFloorHandles.has(h2) && this.dropletHandles.has(h1))
      ) {
        if (this.simTime - this.lastSplashSoundTime > 0.14) {
          events.waterBucketSplashes++;
          this.lastSplashSoundTime = this.simTime;
        }
      }
    });

    return events;
  }

  public getSnapshot(): PhysicsSnapshot {
    return {
      simTime: this.simTime,
      tickCount: this.tickCount,
      wheelDeg: (-this.wheelTotal * 180) / Math.PI,
      tianzhuDeg: (this.tianzhuTotal * 180) / Math.PI,
      globeDeg: (this.globeTotal * 180) / Math.PI,
      armillaryDeg: (this.armTotal * 180) / Math.PI,
      wheelPose: readPose(this.wheelBody),
      bucketPoses: this.buckets.map(readPose),
      tianquanPose: readPose(this.tianquan),
      tianguanPose: readPose(this.tianguan),
      overheadPose: readPose(this.overheadBeam),
      rod1Pose: readPose(this.rod1),
      rod2Pose: readPose(this.rod2),
      gechaPose: readPose(this.gecha),
      dumpArmPose: readPose(this.dumpArm),
      interGearPose: readPose(this.interGear),
      tianzhuPose: readPose(this.tianzhu),
      bellHammerPose: readPose(this.bellHammer),
      bellPose: readPose(this.bellBody),
      drumHammerPose: readPose(this.drumHammer),
      drumPose: readPose(this.drumBody),
      subShaftPose: readPose(this.subShaft),
      globePose: readPose(this.globeBody),
      armillaryPose: readPose(this.armillaryBody),
      droplets: this.droplets.map((d) => {
        const t = d.translation();
        return { x: t.x, y: t.y, z: t.z };
      }),
    };
  }
}

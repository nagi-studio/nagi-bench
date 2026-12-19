import RAPIER from "@dimforge/rapier3d-compat";
import {
  BACKSTOP_ANGLE,
  BASIN_FLOOR_Y,
  BASIN_TOP_Y,
  BELL_HAMMER_PIVOT_Y,
  BELL_HAMMER_PIVOT_Z,
  BELL_PIVOT_X,
  BELL_PIVOT_Y,
  BELL_PIVOT_Z,
  BUCKET_HALF_H,
  BUCKET_HALF_W,
  BUCKET_HALF_Z,
  BUCKET_OFFSET_X,
  BUCKET_TILT_MAX,
  BUCKET_TILT_MIN,
  BUCKET_WALL,
  CAM_RADIUS,
  CAM_Y,
  DRUM_HAMMER_PIVOT_Y,
  DRUM_HAMMER_PIVOT_Z,
  DRUM_X,
  DRUM_Y,
  DRUM_Z,
  GEAR_RADIUS,
  GEAR_TEETH,
  GLOBE_GEAR_Y,
  GLOBE_RADIUS,
  GLOBE_TILT_RAD,
  GLOBE_X,
  GLOBE_Y,
  GLOBE_Z,
  GRP,
  LOCK_SHOE_HALF_X,
  LOCK_SHOE_HALF_Y,
  LOCK_SHOE_HALF_Z,
  LOCK_Y_AT_REST,
  LOWER_CW_LOCAL_X,
  LOWER_LEVER_Z,
  LOWER_PAD_LOCAL_X,
  LOWER_PIVOT_X,
  LOWER_PIVOT_Y,
  LOWER_ROD_LOCAL_X,
  LUG_LOCAL_X,
  LUG_LOCAL_Y,
  LUG_RADIUS,
  LUG_WORLD_Z,
  N_BUCKETS,
  PEG_HALF_Z,
  PEG_HEIGHT,
  PEG_RADIUS,
  PEG_Z,
  PHYSICS_DT,
  PINION_Y,
  R_BUCKET_CENTER,
  R_HINGE,
  R_PEG,
  SHAFT_X,
  SHAFT_Z,
  SPOUT_X,
  SPOUT_Y,
  SPOUT_Z,
  STEP_ANGLE,
  UPPER_CW_LOCAL_X,
  UPPER_LEVER_Z,
  UPPER_LOCK_LOCAL_X,
  UPPER_PIVOT_X,
  UPPER_PIVOT_Y,
  UPPER_ROD_LOCAL_X,
  WATER_INTERVAL,
  WATER_MASS,
  WATER_RADIUS,
  WHEEL_X,
  WHEEL_Y,
  WHEEL_Z,
  cGroup,
} from "../config";

export type PhysicsEventKind =
  | "drop_splash"
  | "lock_catch"
  | "lever_trip"
  | "lever_reset"
  | "gear_tick"
  | "bell_strike"
  | "drum_strike";

export interface PhysicsEvent {
  kind: PhysicsEventKind;
  time: number;
  intensity: number;
  position: { x: number; y: number; z: number };
}

export interface BodyPose {
  x: number;
  y: number;
  z: number;
  qx: number;
  qy: number;
  qz: number;
  qw: number;
}

export interface WaterSnapshot {
  id: number;
  x: number;
  y: number;
  z: number;
  active: boolean;
  inBasin: boolean;
}

export interface ClockPhysicsSnapshot {
  time: number;
  wheelAngle: number;
  shaftAngle: number;
  lowerLeverAngle: number;
  upperLeverAngle: number;
  backstopAngle: number;
  bellAngle: number;
  bellHammerAngle: number;
  drumHammerAngle: number;
  globeAngle: number;
  cycleCount: number;
  activeShichen: number;
  bucketFillCount: number;
  wheel: BodyPose;
  buckets: BodyPose[];
  lowerLever: BodyPose;
  upperLever: BodyPose;
  tieRod: BodyPose;
  backstop: BodyPose;
  shaft: BodyPose;
  bell: BodyPose;
  bellHammer: BodyPose;
  drumHammer: BodyPose;
  globe: BodyPose;
  water: WaterSnapshot[];
  events: PhysicsEvent[];
}

interface WaterParticle {
  body: RAPIER.RigidBody;
  colliderHandle: number;
  active: boolean;
  age: number;
  inBasin: boolean;
  bucketCollided: boolean;
}

const MAX_WATER_PARTICLES = 240;

function readPose(body: RAPIER.RigidBody): BodyPose {
  const t = body.translation();
  const r = body.rotation();
  return { x: t.x, y: t.y, z: t.z, qx: r.x, qy: r.y, qz: r.z, qw: r.w };
}

function quatFromAxisAngle(ax: number, ay: number, az: number, angle: number) {
  const s = Math.sin(angle / 2);
  return { x: ax * s, y: ay * s, z: az * s, w: Math.cos(angle / 2) };
}

export class ClockPhysics {
  public world: RAPIER.World;
  public eventQueue: RAPIER.EventQueue;

  private groundBody: RAPIER.RigidBody;
  public wheelBody: RAPIER.RigidBody;
  public bucketBodies: RAPIER.RigidBody[] = [];
  public lowerLeverBody: RAPIER.RigidBody;
  public upperLeverBody: RAPIER.RigidBody;
  public tieRodBody: RAPIER.RigidBody;
  public backstopBody: RAPIER.RigidBody;
  public shaftBody: RAPIER.RigidBody;
  public bellBody: RAPIER.RigidBody;
  public bellHammerBody: RAPIER.RigidBody;
  public drumHammerBody: RAPIER.RigidBody;
  public globeBody: RAPIER.RigidBody;

  public lowerLeverJoint: RAPIER.RevoluteImpulseJoint;
  public upperLeverJoint: RAPIER.RevoluteImpulseJoint;
  public backstopJoint: RAPIER.RevoluteImpulseJoint;

  private lockColliderHandle = -1;
  private bellColliderHandle = -1;
  private drumColliderHandle = -1;
  private bellHammerHeadHandle = -1;
  private drumHammerHeadHandle = -1;
  private escPegHandles = new Set<number>();
  private bucketWallHandles = new Set<number>();

  private waterPool: WaterParticle[] = [];
  private waterCursor = 0;

  private simTime = 0;
  private nextWaterTime = 0.08;
  private seed = 108801;
  private lastCycleCount = 0;
  private lastGearStep = 0;
  private leverWasTripped = false;
  private lastEventTime = new Map<string, number>();
  private pendingEvents: PhysicsEvent[] = [];
  private cycleHistory: number[] = [];

  // Track exact globe axle frame so visual mesh matches collider frame identically
  public readonly globeGearAxisLocal = { x: 0, y: Math.cos(GLOBE_TILT_RAD), z: Math.sin(GLOBE_TILT_RAD) };
  public readonly globePivot: { x: number; y: number; z: number };

  private constructor(rapierWorld: RAPIER.World, queue: RAPIER.EventQueue) {
    this.world = rapierWorld;
    this.eventQueue = queue;

    // Tune solver for stiff crisp contacts & joints (authentic heavy mechanical feel)
    const ip = this.world.integrationParameters;
    ip.numSolverIterations = 12;
    ip.numInternalPgsIterations = 2;
    ip.normalizedAllowedLinearError = 0.0015;

    // 1. Static world ground & drain basin
    this.groundBody = this.world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
    const worldGroup = cGroup(GRP.WORLD, GRP.WATER);
    // Floor
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(12, 0.25, 12)
        .setTranslation(0, BASIN_FLOOR_Y - 0.25, 0)
        .setFriction(0.35)
        .setRestitution(0.05)
        .setCollisionGroups(worldGroup),
      this.groundBody
    );
    // Drain basin walls (catches water pouring out at 5-6 o'clock!)
    const basinWall = (x: number, y: number, z: number, hx: number, hy: number, hz: number) => {
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(hx, hy, hz)
          .setTranslation(x, y, z)
          .setFriction(0.2)
          .setRestitution(0.05)
          .setCollisionGroups(worldGroup),
        this.groundBody
      );
    };
    const bH = (BASIN_TOP_Y - BASIN_FLOOR_Y) * 0.5;
    const bMidY = BASIN_FLOOR_Y + bH;
    basinWall(WHEEL_X, bMidY, -1.05, 3.6, bH, 0.08);
    basinWall(WHEEL_X, bMidY, 1.05, 3.6, bH, 0.08);
    basinWall(WHEEL_X - 3.6, bMidY, 0, 0.08, bH, 1.1);
    basinWall(WHEEL_X + 3.6, bMidY, 0, 0.08, bH, 1.1);

    // 2. Great waterwheel (枢轮)
    this.wheelBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(WHEEL_X, WHEEL_Y, WHEEL_Z)
        .setAngularDamping(2.15)
        .setCanSleep(false)
    );
    // Heavy timber hub + rim inertia (excluded from colliding with world except via specific groups)
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.36, 0.42)
        .setRotation(quatFromAxisAngle(1, 0, 0, Math.PI / 2))
        .setMass(26)
        .setCollisionGroups(cGroup(0, 0)),
      this.wheelBody
    );
    // Distributed rim mass ring (light enough for snappy 0.45s ticks, heavy enough for authentic flywheel feel!)
    for (let i = 0; i < N_BUCKETS; i++) {
      const a = i * STEP_ANGLE;
      this.world.createCollider(
        RAPIER.ColliderDesc.ball(0.12)
          .setTranslation(Math.cos(a) * R_HINGE, Math.sin(a) * R_HINGE, 0)
          .setMass(0.75)
          .setCollisionGroups(cGroup(0, 0)),
        this.wheelBody
      );
    }

    // 12 escapement pegs (止轮牙) protruding radially at R_PEG in z = PEG_Z plane
    for (let i = 0; i < N_BUCKETS; i++) {
      // Peg aligned with bucket index so at wheelAngle=0, peg #3 sits at 12 o'clock (90 deg)
      const a = i * STEP_ANGLE;
      const px = Math.cos(a) * R_PEG;
      const py = Math.sin(a) * R_PEG;
      const q = quatFromAxisAngle(0, 0, 1, a);
      const pegCol = this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(PEG_HEIGHT * 0.5, PEG_RADIUS * 0.72, PEG_HALF_Z)
          .setTranslation(px, py, PEG_Z)
          .setRotation(q)
          .setMass(0.15)
          .setFriction(0.0)
          .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setRestitution(0.0)
          .setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setCollisionGroups(cGroup(GRP.ESC_PEG, GRP.LOCK | GRP.BACKSTOP))
          .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
        this.wheelBody
      );
      this.escPegHandles.add(pegCol.handle);
    }

    // Right-angle crown gear teeth (枢轴立轮) on back of wheel axle
    // Tooth spans z in [-0.85, -0.73] so strictly ONE tooth engages the pinion at any instant!
    for (let i = 0; i < GEAR_TEETH; i++) {
      const a = i * STEP_ANGLE;
      this.world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.06, 0.042)
          .setTranslation(Math.cos(a) * GEAR_RADIUS, Math.sin(a) * GEAR_RADIUS, -0.79)
          .setRotation(quatFromAxisAngle(1, 0, 0, Math.PI / 2))
          .setMass(0.18)
          .setFriction(0.02)
          .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setRestitution(0.0)
          .setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setCollisionGroups(cGroup(GRP.CROWN, GRP.PINION)),
        this.wheelBody
      );
    }

    // Wheel fixed revolute joint around Z
    this.world.createImpulseJoint(
      RAPIER.JointData.revolute(
        { x: WHEEL_X, y: WHEEL_Y, z: WHEEL_Z },
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 0, z: 1 }
      ),
      this.groundBody,
      this.wheelBody,
      true
    );

    // 3. 12 hinged buckets (受水壶) around the rim
    // CRITICAL: keep every bucketBody at rotation=0 (aligned with wheelBody's local frame) so joint limits
    // [-0.44, +0.02] work identically for ALL 12 buckets! Pre-rotate each bucket's local colliders by a = i * 30°!
    for (let i = 0; i < N_BUCKETS; i++) {
      const a = i * STEP_ANGLE;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const rotLocal = (lx: number, ly: number) => ({
        x: lx * ca - ly * sa,
        y: lx * sa + ly * ca,
      });
      const qLocal = quatFromAxisAngle(0, 0, 1, a);

      const hx = ca * R_HINGE;
      const hy = sa * R_HINGE;
      const bBody = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic()
          .setTranslation(WHEEL_X + hx, WHEEL_Y + hy, WHEEL_Z)
          .setAngularDamping(2.0)
          .setCanSleep(false)
      );

      const wallGrp = cGroup(GRP.BUCKET, GRP.WATER);
      const t = BUCKET_WALL;
      const cx = BUCKET_OFFSET_X;

      const addBox = (lx: number, ly: number, lz: number, hxB: number, hyB: number, hzB: number, mass: number, friction: number, activeEvents = false) => {
        const p = rotLocal(lx, ly);
        const cd = RAPIER.ColliderDesc.cuboid(hxB, hyB, hzB)
          .setTranslation(p.x, p.y, lz)
          .setRotation(qLocal)
          .setMass(mass)
          .setFriction(friction)
          .setRestitution(0.0)
          .setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setCollisionGroups(wallGrp);
        if (activeEvents) cd.setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
        return this.world.createCollider(cd, bBody);
      };

      // Bottom floor of bucket
      const floorCol = addBox(cx, -BUCKET_HALF_H, 0, BUCKET_HALF_W + t, t * 0.65, BUCKET_HALF_Z + t, 0.26, 0.22, true);
      this.bucketWallHandles.add(floorCol.handle);

      // Inner wall (closer to axle, tall lip)
      addBox(cx - BUCKET_HALF_W - t * 0.4, 0.12, 0, t * 0.55, BUCKET_HALF_H + 0.12, BUCKET_HALF_Z + t, 0.1, 0.15);

      // Outer wall (retains full load through -36°, pours out crisply at 5 o'clock so wheel stays silky & single-step!)
      addBox(cx + BUCKET_HALF_W + t * 0.4, 0.05, 0, t * 0.55, BUCKET_HALF_H + 0.06, BUCKET_HALF_Z + t, 0.1, 0.12);

      // Front & Back Z walls
      for (const sz of [-1, 1]) {
        addBox(cx, 0.10, sz * (BUCKET_HALF_Z + t * 0.4), BUCKET_HALF_W + t, BUCKET_HALF_H + 0.11, t * 0.55, 0.1, 0.15);
      }

      // Smooth brass trigger lug roller on front side (+Z), colliding ONLY with lower balance lever (枢衡)
      const lugP = rotLocal(LUG_LOCAL_X, LUG_LOCAL_Y);
      this.world.createCollider(
        RAPIER.ColliderDesc.ball(LUG_RADIUS)
          .setTranslation(lugP.x, lugP.y, LUG_WORLD_Z)
          .setMass(0.12)
          .setFriction(0.0)
          .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setRestitution(0.0)
          .setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setCollisionGroups(cGroup(GRP.LUG, GRP.LOWER_LEVER)),
        bBody
      );

      // Hinge joint attaching bucket to wheel rim (aligned 0° frames!)
      const bj = this.world.createImpulseJoint(
        RAPIER.JointData.revolute(
          { x: hx, y: hy, z: 0 },
          { x: 0, y: 0, z: 0 },
          { x: 0, y: 0, z: 1 }
        ),
        this.wheelBody,
        bBody,
        true
      ) as RAPIER.RevoluteImpulseJoint;
      bj.setLimits(BUCKET_TILT_MIN, BUCKET_TILT_MAX);
      this.bucketBodies.push(bBody);
    }

    // 4. Lower balance lever (枢衡) — pivoted at (LOWER_PIVOT_X, LOWER_PIVOT_Y, LOWER_LEVER_Z)
    this.lowerLeverBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(LOWER_PIVOT_X, LOWER_PIVOT_Y, LOWER_LEVER_Z)
        .setAngularDamping(7.2)
        .setCanSleep(false)
    );
    // Main lever beam (non-colliding structural mass)
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(1.06, 0.055, 0.055)
        .setTranslation(-0.14, 0, 0)
        .setMass(0.8)
        .setCollisionGroups(cGroup(0, 0)),
      this.lowerLeverBody
    );
    // Smooth brass roller pin on fork tip (top sits squarely under lug bottom y=3.455 when lowL=0°!)
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.09, 0.08)
        .setTranslation(LOWER_PAD_LOCAL_X, -0.085, 0)
        .setRotation(quatFromAxisAngle(1, 0, 0, Math.PI / 2))
        .setMass(0.25)
        .setFriction(0.0)
        .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
        .setRestitution(0.0)
        .setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Min)
        .setCollisionGroups(cGroup(GRP.LOWER_LEVER, GRP.LUG)),
      this.lowerLeverBody
    );
    // Bronze counterweight (权) calibrated for crisp, dead-steady single-tick ~5.0s escapement!
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.14, 0.16)
        .setTranslation(LOWER_CW_LOCAL_X, -0.08, 0)
        .setMass(5.9)
        .setCollisionGroups(cGroup(0, 0)),
      this.lowerLeverBody
    );
    this.lowerLeverJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(
        { x: LOWER_PIVOT_X, y: LOWER_PIVOT_Y, z: LOWER_LEVER_Z },
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 0, z: 1 }
      ),
      this.groundBody,
      this.lowerLeverBody,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    // 0 = level rest holding bucket up; +0.34 rad (~19.5°) = depressed triggering release
    this.lowerLeverJoint.setLimits(0.0, 0.34);

    // 5. Upper balance lever (天衡) — pivoted at (UPPER_PIVOT_X, UPPER_PIVOT_Y, UPPER_LEVER_Z)
    this.upperLeverBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(UPPER_PIVOT_X, UPPER_PIVOT_Y, UPPER_LEVER_Z)
        .setAngularDamping(1.6)
        .setCanSleep(false)
    );
    // Main upper beam spanning from tie-rod right arm to lock left arm
    const beamCenter = (UPPER_LOCK_LOCAL_X + UPPER_ROD_LOCAL_X) * 0.5;
    const beamHalf = (UPPER_ROD_LOCAL_X - UPPER_LOCK_LOCAL_X) * 0.5 + 0.08;
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(beamHalf, 0.06, 0.06)
        .setTranslation(beamCenter, 0, 0)
        .setMass(0.75)
        .setCollisionGroups(cGroup(0, 0)),
      this.upperLeverBody
    );
    // Subtle counterweight on left side of pivot so 天锁 drops firmly by gravity when released
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.10, 0.11)
        .setTranslation(UPPER_CW_LOCAL_X * -0.5, 0, 0)
        .setMass(0.45)
        .setCollisionGroups(cGroup(0, 0)),
      this.upperLeverBody
    );
    // 天锁 (Upper stop pawl shoe) placed just ahead of 12 o'clock peg
    const lockShoe = this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(LOCK_SHOE_HALF_X, LOCK_SHOE_HALF_Y, LOCK_SHOE_HALF_Z)
        .setTranslation(
          UPPER_LOCK_LOCAL_X + 0.092,
          LOCK_Y_AT_REST - UPPER_PIVOT_Y,
          PEG_Z - UPPER_LEVER_Z
        )
        .setMass(0.85)
        .setFriction(0.0)
        .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
        .setRestitution(0.0)
        .setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Min)
        .setCollisionGroups(cGroup(GRP.LOCK, GRP.ESC_PEG))
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      this.upperLeverBody
    );
    this.lockColliderHandle = lockShoe.handle;

    this.upperLeverJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(
        { x: UPPER_PIVOT_X, y: UPPER_PIVOT_Y, z: UPPER_LEVER_Z },
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 0, z: 1 }
      ),
      this.groundBody,
      this.upperLeverBody,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    // 0 = locked downward; -0.32 rad (~-18.3°) = 天锁 lifted ~0.65 m straight above peg!
    this.upperLeverJoint.setLimits(-0.32, 0.0);

    // 6. Vertical tie-rod (天关) linking lower lever pin to upper lever pin
    const rodLen = UPPER_PIVOT_Y - LOWER_PIVOT_Y;
    const rodX = LOWER_PIVOT_X + LOWER_ROD_LOCAL_X;
    this.tieRodBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(rodX, (LOWER_PIVOT_Y + UPPER_PIVOT_Y) * 0.5, LOWER_LEVER_Z)
        .setLinearDamping(0.8)
        .setAngularDamping(2.0)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(rodLen * 0.5, 0.032)
        .setMass(0.35)
        .setCollisionGroups(cGroup(0, 0)),
      this.tieRodBody
    );
    // Bottom pin (spherical so no redundant Z axial conflict)
    this.world.createImpulseJoint(
      RAPIER.JointData.revolute(
        { x: LOWER_ROD_LOCAL_X, y: 0, z: 0 },
        { x: 0, y: -rodLen * 0.5, z: 0 },
        { x: 0, y: 0, z: 1 }
      ),
      this.lowerLeverBody,
      this.tieRodBody,
      true
    );
    // Top slotted pin: lock LinY and LinZ so 100% of vertical pull/push transmits cleanly while LinX slides slightly (no 4-bar fighting!)
    this.world.createImpulseJoint(
      RAPIER.JointData.generic(
        { x: UPPER_ROD_LOCAL_X, y: 0, z: 0 },
        { x: 0, y: rodLen * 0.5, z: 0 },
        { x: 1, y: 0, z: 0 },
        RAPIER.JointAxesMask.LinY | RAPIER.JointAxesMask.LinZ
      ),
      this.upperLeverBody,
      this.tieRodBody,
      true
    );

    // 7. One-way backstop pawl (反掣) at ~135° in z = PEG_Z plane preventing backward bounce
    const bsR = R_PEG + 0.34;
    const bsPivotX = WHEEL_X + Math.cos(BACKSTOP_ANGLE) * bsR;
    const bsPivotY = WHEEL_Y + Math.sin(BACKSTOP_ANGLE) * bsR;
    this.backstopBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(bsPivotX, bsPivotY, PEG_Z)
        .setAngularDamping(2.4)
        .setCanSleep(false)
    );
    // Pawl tip trails clockwise tangent so clockwise pegs glide underneath & lift it cleanly,
    // while backward bounce jams it hard against its -0.02 stop!
    const toCenterAngle = BACKSTOP_ANGLE + Math.PI;
    const pawlDir = toCenterAngle + 1.05;
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.22, 0.032, 0.07)
        .setTranslation(Math.cos(pawlDir) * 0.25, Math.sin(pawlDir) * 0.25, 0)
        .setRotation(quatFromAxisAngle(0, 0, 1, pawlDir))
        .setMass(0.18)
        .setFriction(0.0)
        .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
        .setRestitution(0.0)
        .setCollisionGroups(cGroup(GRP.BACKSTOP, GRP.ESC_PEG)),
      this.backstopBody
    );
    this.backstopJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(
        { x: bsPivotX, y: bsPivotY, z: PEG_Z },
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 0, z: 1 }
      ),
      this.groundBody,
      this.backstopBody,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    // Allow pawl to lift UP/OUT (positive ω_z) freely when pegs pass clockwise; block inward/backward bounce!
    this.backstopJoint.setLimits(-0.02, 1.05);

    // 8. Vertical main drive shaft (天柱)
    this.shaftBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(SHAFT_X, 0, SHAFT_Z)
        .setAngularDamping(1.1)
        .setCanSleep(false)
    );
    // Shaft mass inertia
    this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(5.2, 0.14)
        .setTranslation(0, 6.0, 0)
        .setMass(9.0)
        .setCollisionGroups(cGroup(0, 0)),
      this.shaftBody
    );
    // Horizontal pinion wheel (平轮) meshing cleanly with strictly ONE bottom crown tooth!
    // Spans y in [2.35, 2.51]; neighbor teeth at ±30° sit 11cm behind crown in Z and 4cm below in Y!
    for (let i = 0; i < GEAR_TEETH; i++) {
      const a = i * STEP_ANGLE - (6 * Math.PI) / 180;
      const px = Math.sin(a) * GEAR_RADIUS;
      const pz = Math.cos(a) * GEAR_RADIUS;
      this.world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.08, 0.038)
          .setTranslation(px, PINION_Y, pz)
          .setMass(0.14)
          .setFriction(0.02)
          .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setRestitution(0.0)
          .setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setCollisionGroups(cGroup(GRP.PINION, GRP.CROWN)),
        this.shaftBody
      );
    }

    // 12 cam pins (拨齿) on 天柱 at CAM_Y — sleek wooden pegs alternating bell / drum every 30°!
    for (let i = 0; i < N_BUCKETS; i++) {
      const a = i * STEP_ANGLE + (15 * Math.PI) / 180;
      const isBellCam = i % 2 === 0;
      const cy = isBellCam ? CAM_Y - 0.12 : CAM_Y - 0.12;
      this.world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.08, 0.036)
          .setTranslation(Math.sin(a) * CAM_RADIUS, cy, Math.cos(a) * CAM_RADIUS)
          .setRotation(quatFromAxisAngle(0, 0, 1, 0))
          .setMass(0.04)
          .setFriction(0.02)
          .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setRestitution(0.0)
          .setCollisionGroups(cGroup(GRP.CAM, GRP.HAMMER)),
        this.shaftBody
      );
    }

    // Top gear pins on 天柱 at GLOBE_GEAR_Y driving celestial globe (浑象)
    const topGearR = 0.62;
    for (let i = 0; i < GEAR_TEETH; i++) {
      const a = i * STEP_ANGLE;
      this.world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.12, 0.042)
          .setTranslation(Math.sin(a) * topGearR, GLOBE_GEAR_Y, Math.cos(a) * topGearR)
          .setMass(0.05)
          .setFriction(0.05)
          .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setRestitution(0.0)
          .setCollisionGroups(cGroup(GRP.TOP_GEAR, GRP.GLOBE_GEAR)),
        this.shaftBody
      );
    }

    this.world.createImpulseJoint(
      RAPIER.JointData.revolute(
        { x: SHAFT_X, y: 0, z: SHAFT_Z },
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 1, z: 0 }
      ),
      this.groundBody,
      this.shaftBody,
      true
    );

    // 9. Hanging Bronze Bell (青铜大钟) — real swinging pendulum!
    this.bellBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(BELL_PIVOT_X, BELL_PIVOT_Y, BELL_PIVOT_Z)
        .setAngularDamping(1.35)
        .setCanSleep(false)
    );
    const bellCol = this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.36, 0.28)
        .setTranslation(0, -0.78, 0)
        .setMass(14.0)
        .setRestitution(0.45)
        .setCollisionGroups(cGroup(GRP.BELL, GRP.HAMMER))
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      this.bellBody
    );
    this.bellColliderHandle = bellCol.handle;
    const bellJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(
        { x: BELL_PIVOT_X, y: BELL_PIVOT_Y, z: BELL_PIVOT_Z },
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 0, z: 1 }
      ),
      this.groundBody,
      this.bellBody,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    bellJoint.setLimits(-0.4, 0.4);

    // Bell Hammer (击钟锤) — 5cm clear gap at rest, ZERO startup false ring; rings loudly on cam release!
    this.bellHammerBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(0.17, BELL_HAMMER_PIVOT_Y + 0.56, BELL_HAMMER_PIVOT_Z)
        .setAngularDamping(0.95)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.04, 0.18, 0.04)
        .setTranslation(-0.44, -0.58, -0.24)
        .setMass(0.03)
        .setFriction(0.01)
        .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
        .setCollisionGroups(cGroup(GRP.HAMMER, GRP.CAM)),
      this.bellHammerBody
    );
    const bhHead = this.world.createCollider(
      RAPIER.ColliderDesc.ball(0.088)
        .setTranslation(0.0, -0.46, 0.1)
        .setMass(0.45)
        .setRestitution(0.55)
        .setCollisionGroups(cGroup(GRP.HAMMER, GRP.BELL))
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      this.bellHammerBody
    );
    this.bellHammerHeadHandle = bhHead.handle;
    const bhJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(
        { x: 0.17, y: BELL_HAMMER_PIVOT_Y + 0.56, z: BELL_HAMMER_PIVOT_Z },
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 0, z: 1 }
      ),
      this.groundBody,
      this.bellHammerBody,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    bhJoint.setLimits(-0.85, 0.85);

    // 10. Drum & Drum Hammer (朱漆大鼓与鼓槌) — symmetric vertical pendulum beside left drum face (x=-2.16)
    const drumCol = this.world.createCollider(
      RAPIER.ColliderDesc.cylinder(0.26, 0.34)
        .setTranslation(DRUM_X, DRUM_Y, DRUM_Z)
        .setRotation(quatFromAxisAngle(0, 0, 1, Math.PI / 2))
        .setRestitution(0.45)
        .setCollisionGroups(cGroup(GRP.DRUM, GRP.HAMMER))
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      this.groundBody
    );
    this.drumColliderHandle = drumCol.handle;

    this.drumHammerBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(-1.97, DRUM_HAMMER_PIVOT_Y + 0.56, DRUM_HAMMER_PIVOT_Z)
        .setAngularDamping(0.95)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(0.04, 0.18, 0.04)
        .setTranslation(0.44, -0.58, -0.24)
        .setMass(0.03)
        .setFriction(0.01)
        .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
        .setCollisionGroups(cGroup(GRP.HAMMER, GRP.CAM)),
      this.drumHammerBody
    );
    const dhHead = this.world.createCollider(
      RAPIER.ColliderDesc.ball(0.088)
        .setTranslation(0.0, -0.46, 0.16)
        .setMass(0.45)
        .setRestitution(0.52)
        .setCollisionGroups(cGroup(GRP.HAMMER, GRP.DRUM))
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      this.drumHammerBody
    );
    this.drumHammerHeadHandle = dhHead.handle;
    const dhJoint = this.world.createImpulseJoint(
      RAPIER.JointData.revolute(
        { x: -1.97, y: DRUM_HAMMER_PIVOT_Y + 0.56, z: DRUM_HAMMER_PIVOT_Z },
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 0, z: 1 }
      ),
      this.groundBody,
      this.drumHammerBody,
      true
    ) as RAPIER.RevoluteImpulseJoint;
    dhJoint.setLimits(-0.85, 0.85);

    // 11. Celestial Globe (浑象) driven by real gear contact off 天柱 top gear!
    // Position the globe's crown gear tangentially above 天柱's top gear ring (radius 0.62)
    this.globePivot = { x: GLOBE_X, y: GLOBE_Y, z: GLOBE_Z };
    const globeTiltQ = quatFromAxisAngle(1, 0, 0, 0); // Use tilted joint axis directly for exact world alignment
    this.globeBody = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(this.globePivot.x, this.globePivot.y, this.globePivot.z)
        .setRotation(globeTiltQ)
        .setAngularDamping(1.8)
        .setCanSleep(false)
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.ball(GLOBE_RADIUS * 0.45)
        .setMass(3.2)
        .setCollisionGroups(cGroup(0, 0)),
      this.globeBody
    );
    // Vertical lantern ring on underside of globe meshing with topGear on 天柱
    // At world y = GLOBE_GEAR_Y (10.72), globe center is at y = 11.78 -> local offset y = -1.06
    for (let i = 0; i < GEAR_TEETH; i++) {
      const a = i * STEP_ANGLE - (10 * Math.PI) / 180;
      const gx = Math.sin(a) * topGearR;
      const gz = Math.cos(a) * topGearR;
      this.world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.14, 0.042)
          .setTranslation(gx, GLOBE_GEAR_Y - GLOBE_Y, gz)
          .setMass(0.04)
          .setFriction(0.05)
          .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setRestitution(0.0)
          .setCollisionGroups(cGroup(GRP.GLOBE_GEAR, GRP.TOP_GEAR)),
        this.globeBody
      );
    }
    this.world.createImpulseJoint(
      RAPIER.JointData.revolute(
        { x: this.globePivot.x, y: this.globePivot.y, z: this.globePivot.z },
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 1, z: 0 }
      ),
      this.groundBody,
      this.globeBody,
      true
    );

    // 12. Pre-allocate water droplet rigid-body pool (inactive parked far below ground)
    const waterGrp = cGroup(GRP.WATER, GRP.WORLD | GRP.BUCKET | GRP.WATER);
    for (let i = 0; i < MAX_WATER_PARTICLES; i++) {
      const wb = this.world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic()
          .setTranslation(0, -40 - i * 0.5, 0)
          .setGravityScale(0)
          .setLinearDamping(0.35)
          .setCanSleep(true)
      );
      wb.sleep();
      const wc = this.world.createCollider(
        RAPIER.ColliderDesc.ball(WATER_RADIUS)
          .setMass(WATER_MASS)
          .setFriction(0.18)
          .setRestitution(0.0)
          .setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Min)
          .setCollisionGroups(waterGrp)
          .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
        wb
      );
      this.waterPool.push({
        body: wb,
        colliderHandle: wc.handle,
        active: false,
        age: 0,
        inBasin: false,
        bucketCollided: false,
      });
    }

    // Seed bucket #-1 (index 11, at -30°) with water spheres so the wheel immediately feels alive & pours waterfall on Tick 1!
    const prefillAngle = -STEP_ANGLE;
    const pfX = WHEEL_X + Math.cos(prefillAngle) * R_BUCKET_CENTER;
    const pfY = WHEEL_Y + Math.sin(prefillAngle) * R_BUCKET_CENTER;
    for (let k = 0; k < 10; k++) {
      const ox = ((k % 3) - 1) * 0.14;
      const oy = Math.floor(k / 3) * 0.11 - 0.14;
      const oz = (k % 2 === 0 ? -1 : 1) * 0.09;
      this.spawnWaterAt(pfX + ox, pfY + oy, WHEEL_Z + oz, 0, -0.1, 0);
    }
    // Seed 5 droplets in the active bucket #0 so Cycle 1 fires nicely inside opening shot!
    const b0X = WHEEL_X + R_BUCKET_CENTER;
    const b0Y = WHEEL_Y;
    for (let k = 0; k < 5; k++) {
      this.spawnWaterAt(b0X + ((k % 3) - 1) * 0.13, b0Y - 0.14 + Math.floor(k / 3) * 0.12, WHEEL_Z + (k % 2 === 0 ? -0.09 : 0.09), 0, -0.1, 0);
    }
  }

  public static async create(): Promise<ClockPhysics> {
    await RAPIER.init();
    const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
    const queue = new RAPIER.EventQueue(true);
    return new ClockPhysics(world, queue);
  }

  private rand(): number {
    this.seed = (this.seed * 1664525 + 1013904223) >>> 0;
    return this.seed / 0xffffffff;
  }

  private emit(kind: PhysicsEventKind, intensity: number, x: number, y: number, z: number, cooldown = 0.06) {
    const prev = this.lastEventTime.get(kind) ?? -99;
    if (this.simTime - prev < cooldown) return;
    this.lastEventTime.set(kind, this.simTime);
    this.pendingEvents.push({
      kind,
      time: this.simTime,
      intensity: Math.max(0.05, Math.min(1.0, intensity)),
      position: { x, y, z },
    });
  }

  private spawnWaterAt(x: number, y: number, z: number, vx: number, vy: number, vz: number) {
    let idx = this.waterCursor;
    for (let tries = 0; tries < MAX_WATER_PARTICLES; tries++) {
      const candidate = (this.waterCursor + tries) % MAX_WATER_PARTICLES;
      if (!this.waterPool[candidate].active) {
        idx = candidate;
        break;
      }
    }
    const p = this.waterPool[idx];
    this.waterCursor = (idx + 1) % MAX_WATER_PARTICLES;
    p.active = true;
    p.age = 0;
    p.inBasin = false;
    p.bucketCollided = false;
    p.body.setGravityScale(1.0, true);
    p.body.setTranslation({ x, y, z }, true);
    p.body.setLinvel({ x: vx, y: vy, z: vz }, true);
    p.body.setAngvel({ x: 0, y: 0, z: 0 }, true);
    p.body.wakeUp();
  }

  private getZAngle(body: RAPIER.RigidBody): number {
    const r = body.rotation();
    return 2 * Math.atan2(r.z, r.w);
  }

  private getYAngle(body: RAPIER.RigidBody): number {
    const r = body.rotation();
    return 2 * Math.atan2(r.y, r.w);
  }

  public getWheelTotalAngle(): number {
    // Use continuous tracking via cycle or unwrapped atan2
    return this._unwrappedWheelAngle;
  }
  private _prevRawWheel = 0;
  private _unwrappedWheelAngle = 0;
  private _prevRawShaft = 0;
  private _unwrappedShaftAngle = 0;

  public step(dt = PHYSICS_DT): void {
    this.simTime += dt;

    // Continuous constant-head pouring from 天池 / 平水壶 spout
    if (this.simTime >= this.nextWaterTime) {
      this.nextWaterTime += WATER_INTERVAL;
      const jx = (this.rand() - 0.5) * 0.08;
      const jz = (this.rand() - 0.5) * 0.12;
      this.spawnWaterAt(SPOUT_X + jx, SPOUT_Y, SPOUT_Z + jz, -0.02 + jx * 0.3, -0.75, jz * 0.25);
    }

    // Step Rapier3D physics
    this.world.step(this.eventQueue);

    // Unwrap wheel & shaft rotation cleanly
    const rawW = this.getZAngle(this.wheelBody);
    let dW = rawW - this._prevRawWheel;
    if (dW > Math.PI) dW -= Math.PI * 2;
    if (dW < -Math.PI) dW += Math.PI * 2;
    this._unwrappedWheelAngle += dW;
    this._prevRawWheel = rawW;

    const rawS = this.getYAngle(this.shaftBody);
    let dS = rawS - this._prevRawShaft;
    if (dS > Math.PI) dS -= Math.PI * 2;
    if (dS < -Math.PI) dS += Math.PI * 2;
    this._unwrappedShaftAngle += dS;
    this._prevRawShaft = rawS;

    // Track discrete cycles purely from wheel physics displacement
    const cycles = Math.max(0, Math.floor((-this._unwrappedWheelAngle + 0.16) / STEP_ANGLE));
    if (cycles > this.lastCycleCount) {
      this.lastCycleCount = cycles;
      this.cycleHistory.push(this.simTime);
    }
    const gearSteps = Math.max(0, Math.floor((-this._unwrappedShaftAngle + 0.2) / STEP_ANGLE));
    if (gearSteps > this.lastGearStep) {
      this.lastGearStep = gearSteps;
      this.emit("gear_tick", 0.55, SHAFT_X, PINION_Y, SHAFT_Z + GEAR_RADIUS, 0.25);
    }

    // Detect lever trip / reset purely from joint angle
    const la = this.getZAngle(this.lowerLeverBody);
    if (!this.leverWasTripped && la > 0.1) {
      this.leverWasTripped = true;
      this.emit("lever_trip", 0.65, LOWER_PIVOT_X - 1.0, LOWER_PIVOT_Y, LOWER_LEVER_Z, 0.4);
    } else if (this.leverWasTripped && la < 0.04) {
      this.leverWasTripped = false;
      this.emit("lever_reset", 0.4, LOWER_PIVOT_X - 1.0, LOWER_PIVOT_Y, LOWER_LEVER_Z, 0.4);
    }

    // Drain Rapier collision event queue for authentic contact-driven audio!
    const handleToWater = new Map<number, WaterParticle>();
    for (const p of this.waterPool) {
      if (p.active) handleToWater.set(p.colliderHandle, p);
    }
    this.eventQueue.drainCollisionEvents((h1, h2, started) => {
      if (!started) return;
      // Escapement lock catch!
      if (
        (h1 === this.lockColliderHandle && this.escPegHandles.has(h2)) ||
        (h2 === this.lockColliderHandle && this.escPegHandles.has(h1))
      ) {
        const wSpeed = Math.abs(this.wheelBody.angvel().z);
        if (wSpeed > 0.12) {
          this.emit("lock_catch", Math.min(1, wSpeed * 0.9), WHEEL_X, LOCK_Y_AT_REST, 0, 0.35);
        }
      }
      // Bronze bell physical strike! (gate minor rebound chatter so only real cam strikes ring out!)
      if (
        (h1 === this.bellColliderHandle && h2 === this.bellHammerHeadHandle) ||
        (h2 === this.bellColliderHandle && h1 === this.bellHammerHeadHandle)
      ) {
        const speed = Math.abs(this.bellHammerBody.angvel().z);
        if (speed > 0.65) {
          this.emit("bell_strike", Math.min(1, 0.55 + speed * 0.25), BELL_PIVOT_X, BELL_PIVOT_Y - 0.78, BELL_PIVOT_Z, 2.2);
        }
      }
      // Drum physical strike!
      if (
        (h1 === this.drumColliderHandle && h2 === this.drumHammerHeadHandle) ||
        (h2 === this.drumColliderHandle && h1 === this.drumHammerHeadHandle)
      ) {
        const speed = Math.abs(this.drumHammerBody.angvel().z);
        if (speed > 0.65) {
          this.emit("drum_strike", Math.min(1, 0.55 + speed * 0.25), DRUM_X, DRUM_Y, DRUM_Z, 2.2);
        }
      }
      // Water droplet hitting bucket
      const wp = handleToWater.get(h1) ?? handleToWater.get(h2);
      if (wp && !wp.bucketCollided && (this.bucketWallHandles.has(h1) || this.bucketWallHandles.has(h2))) {
        wp.bucketCollided = true;
        const t = wp.body.translation();
        this.emit("drop_splash", 0.3 + this.rand() * 0.25, t.x, t.y, t.z, 0.18);
      }
    });

    // Update water droplet ages & recycle old basin droplets
    for (const p of this.waterPool) {
      if (!p.active) continue;
      p.age += dt;
      const t = p.body.translation();
      if (t.y < BASIN_TOP_Y + 0.12 && t.y > BASIN_FLOOR_Y - 0.2) {
        p.inBasin = true;
      }
      if (p.age > 16 || (p.inBasin && p.age > 5.5) || t.y < -2) {
        p.active = false;
        p.body.setGravityScale(0, false);
        p.body.setTranslation({ x: 0, y: -40, z: 0 }, false);
        p.body.setLinvel({ x: 0, y: 0, z: 0 }, false);
        p.body.sleep();
      }
    }
  }

  public getSnapshot(): ClockPhysicsSnapshot {
    const events = this.pendingEvents;
    this.pendingEvents = [];

    // Count water droplets currently inside the active 3 o'clock bucket zone
    let fillCount = 0;
    const fx = WHEEL_X + R_BUCKET_CENTER;
    const fy = WHEEL_Y;
    for (const p of this.waterPool) {
      if (!p.active) continue;
      const t = p.body.translation();
      if (Math.abs(t.x - fx) < 0.45 && Math.abs(t.y - fy) < 0.48 && Math.abs(t.z) < 0.4) {
        fillCount++;
      }
    }

    return {
      time: this.simTime,
      wheelAngle: this._unwrappedWheelAngle,
      shaftAngle: this._unwrappedShaftAngle,
      lowerLeverAngle: this.getZAngle(this.lowerLeverBody),
      upperLeverAngle: this.getZAngle(this.upperLeverBody),
      backstopAngle: this.getZAngle(this.backstopBody),
      bellAngle: this.getZAngle(this.bellBody),
      bellHammerAngle: this.getZAngle(this.bellHammerBody),
      drumHammerAngle: this.getZAngle(this.drumHammerBody),
      globeAngle: this.getYAngle(this.globeBody),
      cycleCount: this.lastCycleCount,
      activeShichen: this.lastCycleCount % N_BUCKETS,
      bucketFillCount: fillCount,
      wheel: readPose(this.wheelBody),
      buckets: this.bucketBodies.map(readPose),
      lowerLever: readPose(this.lowerLeverBody),
      upperLever: readPose(this.upperLeverBody),
      tieRod: readPose(this.tieRodBody),
      backstop: readPose(this.backstopBody),
      shaft: readPose(this.shaftBody),
      bell: readPose(this.bellBody),
      bellHammer: readPose(this.bellHammerBody),
      drumHammer: readPose(this.drumHammerBody),
      globe: readPose(this.globeBody),
      water: this.waterPool.map((p, idx) => {
        const t = p.body.translation();
        return { id: idx, x: t.x, y: t.y, z: t.z, active: p.active, inBasin: p.inBasin };
      }),
      events,
    };
  }

  public getCycleHistory(): number[] {
    return [...this.cycleHistory];
  }

  public dispose(): void {
    this.world.free();
    this.eventQueue.free();
  }
}

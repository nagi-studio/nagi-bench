// 水运仪象台的刚体动力学。全部机械运动只来自：重力、水的质量、碰撞接触、铰链、绳索约束。
// 这里没有任何对机构位置 / 角度的赋值，也没有马达。
import * as S from './spec.js';
const { WHEEL, SCOOP, FORK, BEAM, HOOK, PAWL, TANK, CROWN, SHAFT, JACK, ARM, ARMS, BEVEL, DT, G } = S;

const groups = (member, mask) => ((member << 16) | mask) >>> 0;
const B = {
  TIP: 1, HOOK: 2, PIN: 4, FORK: 8, CROWN: 16, LANT: 32, PINION: 64, COG: 128, PEG: 256, TAIL: 512,
  PEG2: 1024, TAIL2: 2048, BEV1: 4096, BEV2: 8192, HEAD: 0x4000, INST: 0x8000,
};
const v = (x, y, z) => ({ x, y, z });
const ident = () => ({ x: 0, y: 0, z: 0, w: 1 });
const quatFromY = (d) => { // 把 +y 转到单位向量 d
  const w = 1 + d[1];
  if (w < 1e-6) return { x: 1, y: 0, z: 0, w: 0 };
  const n = Math.hypot(d[2], d[0], w);
  return { x: d[2] / n, y: 0, z: -d[0] / n, w: w / n };
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/* 圆锥齿轮的齿：返回每根齿两端点（相对锥顶），物理与画面共用 */
export function bevelTeeth(axis, other, half, n, shift) {
  const u = [1, 0, 0], w = cross(axis, u);
  const d = axis.reduce((q, a, k) => q + a * other[k], 0), t = other.map((q, k) => q - d * axis[k]);
  const c0 = t.reduce((q, a, k) => q + a * w[k], 0), s0 = t.reduce((q, a, k) => q + a * u[k], 0);
  const base = Math.atan2(s0, c0), out = [];
  for (let i = 0; i < n; i++) {
    const a = base + ((i + shift) / n) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a);
    const e = [0, 1, 2].map((k) => axis[k] * Math.cos(half) + (u[k] * s + w[k] * c) * Math.sin(half));
    out.push([e.map((q) => q * BEVEL.d0), e.map((q) => q * BEVEL.d1)]);
  }
  return out;
}

/* ---------- 受水壶里的水：多边形截面内的水平液面 ---------- */
function clipBelow(poly, ux, uy, h) { // 保留 p·u <= h 的部分
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const da = a[0] * ux + a[1] * uy - h, db = b[0] * ux + b[1] * uy - h;
    if (da <= 0) out.push(a);
    if ((da < 0 && db > 0) || (da > 0 && db < 0)) {
      const t = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}
function areaCentroid(p) {
  let A = 0, cx = 0, cy = 0;
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length], k = a[0] * b[1] - b[0] * a[1];
    A += k; cx += (a[0] + b[0]) * k; cy += (a[1] + b[1]) * k;
  }
  return A > 1e-9 ? [A / 2, cx / (3 * A), cy / (3 * A)] : [0, 0.15, -0.1];
}
const DEPTH = SCOOP.halfZ * 2 * SCOOP.density;

export class ClockSim {
  constructor(RAPIER) {
    this.R = RAPIER;
    const w = (this.world = new RAPIER.World(v(0, -G, 0)));
    w.timestep = DT;
    w.numSolverIterations = 4;
    this.queue = new RAPIER.EventQueue(true);
    this.time = 0;
    this.events = [];
    this.last = {};
    this.tags = new Map();
    this.bodies = []; // {body, name, p0, q0, p1, q1} 供渲染插值
    this.ground = w.createRigidBody(RAPIER.RigidBodyDesc.fixed());
    this.build();
  }

  /* ---------- 建模小工具 ---------- */
  body(name, pos, { lockAxis, damping = 0, inertia, mass = 1 } = {}) {
    const d = this.R.RigidBodyDesc.dynamic().setTranslation(...pos).setAngularDamping(damping).setCanSleep(false);
    if (inertia) d.setAdditionalMassProperties(mass, v(0, 0, 0), v(...inertia), ident());
    const b = this.world.createRigidBody(d);
    if (lockAxis) { // 只允许绕固定轴转动（轴承）
      b.setEnabledTranslations(false, false, false, true);
      b.setEnabledRotations(false, lockAxis === 'y', lockAxis === 'z', true);
    }
    this.bodies.push({ body: b, name, p0: v(...pos), q0: ident(), p1: v(...pos), q1: ident() });
    this[name] = b;
    return b;
  }
  col(body, desc, member, mask, { mass = 0, friction = 0.05, rest = 0, tag } = {}) {
    desc.setCollisionGroups(groups(member, mask)).setMass(mass).setFriction(friction).setRestitution(rest)
      .setFrictionCombineRule(this.R.CoefficientCombineRule.Min);
    if (tag) desc.setActiveEvents(this.R.ActiveEvents.COLLISION_EVENTS);
    const c = this.world.createCollider(desc, body);
    if (tag) this.tags.set(c.handle, tag);
    return c;
  }
  rod(a, b, r) { // 端点 a→b 的胶囊
    const d = b.map((q, k) => q - a[k]), L = Math.hypot(...d);
    return this.R.ColliderDesc.capsule(L / 2 - r, r)
      .setTranslation((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)
      .setRotation(quatFromY(d.map((q) => q / L)));
  }
  hinge(b1, a1, b2, a2, axis, lim) {
    const j = this.world.createImpulseJoint(this.R.JointData.revolute(v(...a1), v(...a2), v(...axis)), b1, b2, true);
    if (lim) j.setLimits(lim[0], lim[1]);
    j.setContactsEnabled(false);
    return j;
  }
  rope(c, len) {
    c.len = len;
    this.world.createImpulseJoint(this.R.JointData.rope(len, v(...c.a1), v(...c.a2)), c.b1, c.b2, true);
    return c;
  }

  // 杠杆的静止托座：杆上一颗圆销搁在固定的圆销上（p 为杆上接触点，相对轴心）
  rest(body, pos, [x, y]) {
    const C = this.R.ColliderDesc, o = { mass: 0, friction: 0.1 };
    this.col(body, C.ball(0.015).setTranslation(x, y, 0), B.HEAD, B.INST, o);
    this.col(this.ground, C.ball(0.015).setTranslation(pos[0] + x, pos[1] + y - 0.03, pos[2]), B.INST, B.HEAD, o);
  }

  build() {
    const C = this.R.ColliderDesc, Z = [0, 0, 1], TAU = 2 * Math.PI;

    /* 枢轮：36 根辐梢 + 轴端的地毂（冠齿） */
    const wheel = this.body('wheel', [0, WHEEL.y, 0], { lockAxis: 'z', damping: 22, mass: 90, inertia: [90, 90, 90] });
    for (let i = 0; i < WHEEL.n; i++) {
      const a = Math.PI / 2 + i * WHEEL.pitch, c = Math.cos(a), s = Math.sin(a);
      this.col(wheel, this.rod([c * WHEEL.tipIn, s * WHEEL.tipIn, WHEEL.tipZ], [c * WHEEL.tipOut, s * WHEEL.tipOut, WHEEL.tipZ], WHEEL.tipRad), B.TIP, B.HOOK, { friction: 0.01, tag: 'tip' });
    }
    for (let i = 0; i < CROWN.n; i++) {
      const a = ((i + 0.5) / CROWN.n) * TAU + Math.PI / 2, x = Math.cos(a) * CROWN.r, y = Math.sin(a) * CROWN.r;
      this.col(wheel, this.rod([x, y, CROWN.z0], [x, y, CROWN.z1], CROWN.rad), B.CROWN, B.LANT);
    }

    /* 36 只受水壶，各自铰接在轮缘上，可独立下沉一个小角度 */
    this.scoops = [];
    for (let i = 0; i < WHEEL.n; i++) {
      const a0 = -i * WHEEL.pitch, c = Math.cos(a0), s = Math.sin(a0), hr = WHEEL.hingeR;
      const loc = (x, y, z) => [x * c - y * s, x * s + y * c, z];
      const b = this.body('scoop' + i, [c * hr, WHEEL.y + s * hr, 0], { damping: 3 });
      for (const z of [-1, 1]) {
        const h = SCOOP.pinHalf + 0.018;
        this.col(b, this.rod(loc(SCOOP.armX, 0, z * SCOOP.pinZ - h), loc(SCOOP.armX, 0, z * SCOOP.pinZ + h), SCOOP.pinRad), B.PIN, B.FORK, { tag: 'pin' });
      }
      this.hinge(wheel, [c * hr, s * hr, 0], b, [0, 0, 0], Z, [-SCOOP.droop, SCOOP.rise]);
      const cup = { body: b, i, water: 0, poly: null, ang: a0, a0, acc: 0 };
      this.setWater(cup, null);
      this.scoops.push(cup);
    }

    /* 枢衡：一端格叉托住受水壶，一端枢权配重 */
    const fork = this.body('fork', [FORK.px, FORK.py, 0], { damping: 0.4 });
    for (const z of [-1, 1]) {
      this.col(fork, C.cuboid(FORK.len / 2 - 0.08, FORK.halfT, 0.022).setTranslation(-FORK.len / 2 - 0.08, 0, z * FORK.prongZ), B.FORK, B.PIN, { mass: 0.15, friction: 0.03, tag: 'fork' });
    }
    this.col(fork, C.cuboid(0.09, 0.11, 0.13).setTranslation(FORK.cwX, FORK.cwY, 0), 0, 0, { mass: FORK.cwM });
    this.hinge(this.ground, [FORK.px, FORK.py, 0], fork, [0, 0, 0], Z, [0, FORK.max]);

    /* 天衡：右端由天条与格叉相连，左端吊着天关 */
    const beam = this.body('beam', [BEAM.px, BEAM.py, BEAM.z], { damping: 0.6 });
    this.col(beam, C.cuboid((BEAM.left + BEAM.right) / 2, 0.03, 0.03).setTranslation((BEAM.right - BEAM.left) / 2, 0, 0), 0, 0, { mass: 0.8 });
    this.col(beam, C.cuboid(0.06, 0.07, 0.07).setTranslation(0.5, 0, 0), 0, 0, { mass: 0.4 });
    this.hinge(this.ground, [BEAM.px, BEAM.py, BEAM.z], beam, [0, 0, 0], Z, [-0.8, 0]);

    /* 天关：靠自重落下的挡块，正对辐梢 */
    // 挡销为圆柱，接触点恒在销心高度；轴心比它高出 HOOK.e，形成“过死点”锁扣：
    // 平时水轮越压越紧，被天条提过死点后立即让开。
    const pinY = WHEEL.y + WHEEL.tipOut - WHEEL.tipRad - HOOK.bite;
    HOOK.py = pinY + HOOK.e;
    this.hookC = [WHEEL.tipRad + HOOK.r - HOOK.px, -HOOK.e];
    const hook = this.body('hook', [HOOK.px, HOOK.py, HOOK.z], { lockAxis: 'z', damping: 0.4, mass: 1, inertia: [HOOK.I, HOOK.I, HOOK.I] });
    this.col(hook, this.rod([...this.hookC, -0.07], [...this.hookC, 0.07], HOOK.r), B.HOOK, B.TIP, { friction: 0.01, tag: 'hook' });
    this.rest(hook, [HOOK.px, HOOK.py, HOOK.z], [-0.13, 0.05]);

    /* 天锁：棘爪，防止水轮反弹倒转 */
    let pawl;
    {
      const a = PAWL.ang, tr = WHEEL.tipOut - 0.05, n = [Math.sin(a), -Math.cos(a)]; // n：前进方向
      const tip = [Math.cos(a) * tr - n[0] * 0.045, WHEEL.y + Math.sin(a) * tr - n[1] * 0.045];
      const dir = [-n[0] * 0.93 + Math.cos(a) * 0.37, -n[1] * 0.93 + Math.sin(a) * 0.37];
      this.pawlPos = [tip[0] + dir[0] * PAWL.len, tip[1] + dir[1] * PAWL.len, WHEEL.tipZ];
      this.pawlTip = [-dir[0] * PAWL.len, -dir[1] * PAWL.len, 0];
      pawl = this.body('pawl', this.pawlPos, { lockAxis: 'z', damping: 1, mass: 1, inertia: [0.03, 0.03, 0.03] });
      this.col(pawl, this.rod([0, 0, 0], this.pawlTip, 0.02), B.HOOK, B.TIP, { friction: 0.01, tag: 'pawl' });
      this.rest(pawl, this.pawlPos, [this.pawlTip[0] * 0.5, this.pawlTip[1] * 0.5]);
    }

    // 天关、天锁直接承受水轮的冲击，用刚性轴承；其重心偏离轴心，故把重力写成绕轴的力矩
    this.offCenter = [[hook, 0.75, this.hookC[0], this.hookC[1]], [pawl, 0.4, this.pawlTip[0] * 0.6, this.pawlTip[1] * 0.6]];

    /* 天条：两段只能受拉、不能受压的链 */
    this.chainA = this.rope({ b1: fork, a1: [FORK.chainX, 0, FORK.chainZ], b2: beam, a2: [BEAM.right, 0, 0] },
      Math.hypot(BEAM.px + BEAM.right - FORK.px - FORK.chainX, BEAM.py - FORK.py, BEAM.z - FORK.chainZ) + FORK.slack);
    this.chainB = { b1: beam, a1: [-BEAM.left, 0, HOOK.z - BEAM.z], b2: hook, a2: [this.hookC[0], this.hookC[1] + 0.05, 0] };
    this.rope(this.chainB, Math.hypot(this.hookC[0] + HOOK.px, BEAM.py - HOOK.py - this.chainB.a2[1]) + 0.004);

    /* 天柱：下端灯笼齿轮接地毂，中段小齿轮带动机轮，上部两只锥齿轮 */
    const shaft = this.body('shaft', [0, 0, SHAFT.z], { lockAxis: 'y', damping: 6, mass: 40, inertia: [3, 3, 3] });
    for (let i = 0; i < SHAFT.lanternN; i++) {
      const a = (i / SHAFT.lanternN) * TAU, x = Math.sin(a) * SHAFT.r, z = Math.cos(a) * SHAFT.r; // 与啮合点对相位
      this.col(shaft, this.rod([-x, SHAFT.y0, -z], [-x, SHAFT.y1, -z], SHAFT.barRad), B.LANT, B.CROWN);
      this.col(shaft, this.rod([x, SHAFT.py0, z], [x, SHAFT.py1, z], SHAFT.pinRad), B.PINION, B.COG);
    }

    /* 昼夜机轮：36 枚木齿 + 两圈拨牙 */
    const jack = this.body('jack', [0, 0, JACK.z], { lockAxis: 'y', damping: 9, mass: 60, inertia: [14, 14, 14] });
    for (let i = 0; i < JACK.n; i++) {
      const a = ((i + 0.5) / JACK.n) * TAU, x = Math.sin(a), z = -Math.cos(a);
      this.col(jack, this.rod([x * JACK.in, JACK.y, z * JACK.in], [x * JACK.out, JACK.y, z * JACK.out], JACK.rad), B.COG, B.PINION);
    }
    const pegs = (n, r, member, mask, phase) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + phase, x = Math.sin(a) * r, z = Math.cos(a) * r;
        this.col(jack, this.rod([x, JACK.pegY0, z], [x, JACK.pegY1, z], JACK.pegRad), member, mask);
      }
    };
    pegs(JACK.drumN, JACK.drumR, B.PEG, B.TAIL, 0);
    pegs(JACK.hourN, JACK.hourR, B.PEG2, B.TAIL2, JACK.hourPhase);

    /* 三个报时木人：手臂与墙后的拨杆同轴，是一根刚性横轴；靠自重落下敲击 */
    this.arms = {};
    for (const A of ARMS) {
      const b = this.body('arm_' + A.key, [A.x, ARM.y, 0], { damping: A.damp }), hour = A.key !== 'drum';
      this.col(b, C.cuboid(0.012, 0.1, A.hz).setTranslation(0, -A.tail + 0.1, A.z), hour ? B.TAIL2 : B.TAIL, hour ? B.PEG2 : B.PEG, { mass: 0.12, friction: 0.03 });
      const hx = Math.cos(A.rest) * ARM.len, hy = Math.sin(A.rest) * ARM.len;
      this.col(b, C.ball(0.06).setTranslation(hx, hy, ARM.frontZ), B.HEAD, B.INST, { mass: ARM.head, friction: 0.2, rest: 0.25, tag: 'head' });
      // 摆锤：让手臂平时悬在鼓（钟）前一指处，落下时才冲过平衡点敲上去
      this.col(b, C.ball(0.07).setTranslation((-hx * (ARM.head + (A.key === 'ring' ? 0.35 : 0))) / ARM.bob, ARM.bobY, A.z + 0.2), 0, 0, { mass: ARM.bob });
      this.hinge(this.ground, [A.x, ARM.y, A.z], b, [0, 0, A.z], Z, [-0.4, 1.2]);
      this.arms[A.key] = { ...A, body: b, hx, hy };
    }
    const d = this.arms.drum, r = this.arms.ring, be = this.arms.bell;
    this.drumPos = [d.x + d.hx + 0.02, ARM.y + d.hy - 0.06 - 0.13 - 0.018, ARM.frontZ];
    this.col(this.world.createRigidBody(this.R.RigidBodyDesc.fixed()), C.cylinder(0.13, 0.19).setTranslation(...this.drumPos), B.INST, B.HEAD, { friction: 0.3, rest: 0.4, tag: 'drum' });
    const hand = [r.hx, r.hy, ARM.frontZ + 0.02];
    const hb = this.body('handbell', [r.x + hand[0], ARM.y + hand[1], hand[2]], { damping: 3 });
    this.col(hb, C.cone(0.07, 0.07).setTranslation(0, -0.13, 0), 0, 0, { mass: 0.35 });
    this.hinge(r.body, hand, hb, [0, 0, 0], Z, [-0.8, 0.8]);
    this.bellR = 0.17;
    this.bellPivot = [be.x + be.hx + 0.06 + this.bellR + 0.025, ARM.y + be.hy + 0.2, ARM.frontZ];
    const bell = this.body('bell', this.bellPivot, { damping: 0.35 });
    this.col(bell, C.cylinder(0.19, this.bellR).setTranslation(0, -0.27, 0), B.INST, B.HEAD, { mass: 7, friction: 0.1, rest: 0.3, tag: 'bell' });
    this.hinge(this.ground, this.bellPivot, bell, [0, 0, 0], Z, [-0.35, 0.35]);

    /* 浑象与浑仪：由天柱上端的锥齿轮带动，绕指向北极的斜轴转动 */
    for (const [name, D] of [['globe', S.GLOBE], ['armil', S.ARMIL]]) {
      const up = [0, D.shaftDir, 0], y = D.apex[1];
      for (const [p, q] of bevelTeeth(up, D.dir, BEVEL.a1, BEVEL.n1, 0)) this.col(shaft, this.rod([p[0], p[1] + y, p[2]], [q[0], q[1] + y, q[2]], BEVEL.rad), B.BEV1, B.BEV2);
      const b = this.body(name, D.apex, { damping: 5, mass: 5, inertia: [1.2, 1.2, 1.2] });
      for (const [p, q] of bevelTeeth(D.dir, up, BEVEL.a2, BEVEL.n2, 0.5)) this.col(b, this.rod(p, q, BEVEL.rad), B.BEV2, B.BEV1);
      this.hinge(this.ground, D.apex, b, [0, 0, 0], D.dir, null);
    }

    /* 水滴池：每滴都是有质量的刚体 */
    this.drops = [];
    this.free = [];
    for (let i = 0; i < 190; i++) {
      const b = this.world.createRigidBody(this.R.RigidBodyDesc.dynamic().setTranslation(0, -50, 0)
        .setAdditionalMassProperties(TANK.drop, v(0, 0, 0), v(1e-4, 1e-4, 1e-4), ident()).setEnabled(false).setCanSleep(false));
      const o = { body: b, on: false, m: 0, p0: v(0, -50, 0), p1: v(0, -50, 0), vel: v(0, 0, 0), age: 0, kind: 0 };
      this.drops.push(o);
      this.free.push(o);
    }
    this.emit = 0;
    this.seed = 7;
    this.splash = 0;
    // 开场时机器已在运行：下行一侧的壶里有水
    for (const s of this.scoops) if (s.i >= 1 && s.i <= 9) s.water = 9;
    this.scoops[0].water = 2;
  }

  zAngle(b) { const q = b.rotation(); return 2 * Math.atan2(q.z, q.w); }
  get wheelAngle() { return this.zAngle(this.wheel); }

  /* ---------- 水 ---------- */
  spawn(x, y, z, vx, vy, vz, m, kind) {
    const d = this.free.pop();
    if (!d) return;
    d.on = true; d.m = m; d.age = 0; d.kind = kind;
    d.body.setEnabled(true);
    d.body.setTranslation(v(x, y, z), true);
    d.body.setLinvel(v(vx, vy, vz), true);
    d.p0 = d.p1 = v(x, y, z);
    d.vel = v(vx, vy, vz);
  }
  kill(d) { d.on = false; d.body.setEnabled(false); this.free.push(d); }
  rnd() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647 - 0.5; }

  stepWater() {
    // 1. 平水壶出水：流量恒定
    this.emit += TANK.flow * DT;
    while (this.emit >= TANK.drop) {
      this.emit -= TANK.drop;
      const n = TANK.nozzle, r = () => this.rnd();
      this.spawn(n[0], n[1], n[2] + r() * 0.02, TANK.v[0] + r() * 0.05, TANK.v[1] + r() * 0.05, r() * 0.04, TANK.drop, 0);
    }
    // 2. 每只壶：高过壶唇的水倒出；剩余的水作为真实质量加在壶上
    for (const s of this.scoops) {
      const a = (s.ang = this.zAngle(s.body) + s.a0), c = (s.c = Math.cos(a)), sn = (s.s = Math.sin(a));
      const p = (s.pos = s.body.translation());
      if (s.water <= 0) { if (s.poly) this.setWater(s, null); continue; }
      const ux = sn, uy = c; // 世界竖直方向在壶内的分量
      const hOut = SCOOP.lipOut[0] * ux + SCOOP.lipOut[1] * uy, hIn = SCOOP.lipIn[0] * ux + SCOOP.lipIn[1] * uy;
      const lip = hOut < hIn ? SCOOP.lipOut : SCOOP.lipIn;
      const cap = c <= 0 ? 0 : areaCentroid(clipBelow(SCOOP.poly, ux, uy, Math.min(hOut, hIn)))[0] * DEPTH;
      if (s.water > cap) {
        s.acc += Math.min(s.water - cap, 26 * DT);
        while (s.water > 0 && (s.acc >= 0.1 || s.water < 0.1)) {
          const m = Math.min(0.1, s.water), lv = s.body.linvel(), out = lip === SCOOP.lipOut ? 0.3 : -0.3;
          this.spawn(p.x + lip[0] * c - lip[1] * sn, p.y + lip[0] * sn + lip[1] * c, this.rnd() * 0.28,
            lv.x + out * c + this.rnd() * 0.15, lv.y - 0.25, this.rnd() * 0.15, m, 1);
          s.water -= m;
          s.acc = Math.max(0, s.acc - m);
        }
        if (s.water <= 1e-6) { s.water = 0; s.acc = 0; this.setWater(s, null); continue; }
      }
      // 求截面积 = 水量的水平液面
      const A = s.water / DEPTH;
      let lo = -0.45, hi = 0.45, poly = SCOOP.poly, ac = null;
      for (let k = 0; k < 14; k++) {
        const h = (lo + hi) / 2;
        poly = clipBelow(SCOOP.poly, ux, uy, h);
        ac = areaCentroid(poly);
        if (ac[0] > A) hi = h; else lo = h;
      }
      this.setWater(s, poly, ac);
    }
    // 3. 水滴入壶 / 落池
    for (const d of this.drops) {
      if (!d.on) continue;
      const q = d.body.translation();
      d.age += DT;
      if (q.y < S.BASIN_Y) { this.kill(d); this.splash += d.m; continue; }
      if (d.kind === 1 && d.age < 0.4) continue;
      for (const s of this.scoops) {
        const dx = q.x - s.pos.x, dy = q.y - s.pos.y;
        if (s.c < 0.6 || dx * dx + dy * dy > 0.14) continue;
        const lx = dx * s.c + dy * s.s, ly = -dx * s.s + dy * s.c;
        const level = s.water > 0 ? -0.125 + 0.0131 * s.water : -0.11;
        if (lx > -0.02 && lx < 0.33 && ly > -0.115 && (ly < level + 0.03 || (lx < 0.07 && ly < 0.07))) { // 动量随质量一起交给受水壶
          s.body.applyImpulseAtPoint(v(d.vel.x * d.m, d.vel.y * d.m, 0), q, true);
          s.water += d.m;
          this.kill(d);
          break;
        }
      }
    }
  }
  setWater(s, poly, ac) { // 壶体自重 + 水的质量，重心随液面变化
    s.poly = poly;
    const m = SCOOP.mass, w = poly ? s.water : 0, M = m + w;
    const x = (m * 0.155 + (poly ? w * ac[1] : 0)) / M, y = (m * -0.03 + (poly ? w * ac[2] : 0)) / M;
    const c = Math.cos(s.a0), sn = Math.sin(s.a0);
    s.body.setAdditionalMassProperties(M, v(x * c - y * sn, x * sn + y * c, 0), v(M * 0.012, M * 0.012, M * 0.01), ident(), true);
  }

  /* ---------- 推进一步 ---------- */
  step() {
    this.stepWater();
    for (const [b, m, x, y] of this.offCenter) { // τ = r × mg
      const a = this.zAngle(b);
      b.resetTorques(true);
      b.addTorque(v(0, 0, -m * G * (x * Math.cos(a) - y * Math.sin(a))), true);
    }
    this.world.step(this.queue);
    this.time += DT;
    for (const e of this.bodies) { e.p0 = e.p1; e.q0 = e.q1; e.p1 = e.body.translation(); e.q1 = e.body.rotation(); }
    for (const d of this.drops) if (d.on) { d.p0 = d.p1; d.p1 = d.body.translation(); d.vel = d.body.linvel(); }
    this.queue.drainCollisionEvents((a, b, on) => {
      if (!on) return;
      const x = this.tags.get(a), y = this.tags.get(b), has = (n) => x === n || y === n;
      if (has('hook')) this.fire('lock');
      else if (has('pawl')) this.fire('pawl');
      else if (has('drum')) this.fire('drum', Math.abs(this.arm_drum.angvel().z));
      else if (has('bell')) this.fire('bell', Math.abs(this.arm_bell.angvel().z));
      else if (has('fork')) this.fire('pin');
    });
    // 手铃：摆动反向且幅度足够时发声
    const w = this.handbell.angvel().z - this.arm_ring.angvel().z;
    if (w * (this.hbw || 0) < 0 && this.hbPeak > 2.6) { this.fire('ring', this.hbPeak); this.hbPeak = 0; }
    this.hbw = w;
    this.hbPeak = Math.max(Math.abs(w), (this.hbPeak || 0) * 0.995);
  }
  fire(type, k = 1) {
    const gap = { drum: 0.3, bell: 0.8, lock: 0.3, pawl: 0.15, pin: 0.4, ring: 0.1 }[type];
    if (this.time - (this.last[type] ?? -9) < gap) return;
    this.last[type] = this.time;
    this.events.push({ type, t: this.time, k });
  }
  drain() { const e = this.events; this.events = []; return e; }
}

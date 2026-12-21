// 水运仪象台 —— 刚体物理。
// 这里没有任何关键帧，也没有马达：唯一的能量来源是从渴乌落进水斗的水（刚体水珠）的重量。
// 水重 → 斗沉 → 格叉 → 天条 → 天衡/天关 → 枢轮 → 齿轮 → 天柱 → 昼夜机轮 → 木人，
// 全部经由 Rapier 的接触与铰链约束逐级传递。
import { L, TAU, DEG, bevel } from './layout.js';

export const DT = 1 / 100;

const G = {
  WATER: 1, SCOOP: 2, SPIN: 4, FORK: 8, PEG: 16, GATE: 32, DRV: 64, DVN: 128,
  PIN: 256, TAIL: 512, MALLET: 1024, HIT: 2048, WALL: 4096,
};
const groups = (member, mask) => ((member << 16) | mask) >>> 0;
const W0 = { x: 0, y: 0, z: 0, w: 1 };
const v3 = (x, y, z) => ({ x, y, z });

export function quatAxis(ax, ay, az, a) {
  const s = Math.sin(a / 2);
  return { x: ax * s, y: ay * s, z: az * s, w: Math.cos(a / 2) };
}
// 把 +y 轴转到单位方向 d
export function quatFromY([x, y, z]) {
  const w = 1 + y;
  if (w < 1e-6) return { x: 1, y: 0, z: 0, w: 0 };
  const l = Math.hypot(z, x, w);
  return { x: z / l, y: 0, z: -x / l, w: w / l };
}

export const PARAM = {
  seed: 13,          // 水珠落点的随机种子（同一种子每次演出完全一致）
  flow: 26, feed: 25,         // 每秒水珠数
  ballMass: 0.15,
  poolMax: 320,
  scoopMass: 2.0,
  tailMass: 3.6, tailX: -0.16,
  droop: 25 * DEG,
  forkW: 5.2, forkWX: 0.50,
  beamM: 3000, wheelM: 2000, pawlOff: 0.004, iters: 4, gateOff: 0.041, addIter: 0, pawlM: 200, wheelI: 520, wheelDamp: 1.3,
  // 拨牙的角位置（度，自正南起，向东为正；机轮自东向西转）
  pinsBell: [112, 156, 200, 244, 288], pinsDrum: [73, 95, 117, 139, 161, 183, 205, 227, 249, 271, 293], pinsChime: [78, 122, 166, 210, 254],
};

export function createSim(R, opt = {}) {
  const P = { ...PARAM, ...opt };
  const world = new R.World(v3(0, -9.81, 0));
  world.timestep = DT;
  world.numSolverIterations = P.iters;
  const B = {};            // 具名刚体
  const J = {};
  const tag = new Map();   // collider handle -> 标签（用于碰撞声）
  const ground = world.createRigidBody(R.RigidBodyDesc.fixed());   // 轴承所在的台身
  const props = world.createRigidBody(R.RigidBodyDesc.fixed());    // 鼓、臂托等被敲击的固定件

  const dyn = (name, p, damp = 0) => {
    const d = R.RigidBodyDesc.dynamic().setTranslation(p[0], p[1], p[2]).setAngularDamping(damp).setCanSleep(false);
    return (B[name] = world.createRigidBody(d));
  };
  const mass = (b, m, com, I) => b.setAdditionalMassProperties(m, v3(...com), v3(...I), W0, true);
  const col = (desc, body, member, mask, o = {}) => {
    desc.setDensity(0).setFriction(o.fr ?? 0.05).setRestitution(o.re ?? 0).setCollisionGroups(groups(member, mask));
    if (o.p) desc.setTranslation(...o.p);
    if (o.q) desc.setRotation(o.q);
    if (o.ev) desc.setActiveEvents(R.ActiveEvents.COLLISION_EVENTS);
    const c = world.createCollider(desc, body);
    if (o.tag) tag.set(c.handle, o.tag);
    return c;
  };
  const revolute = (name, body, axis, anchor = [0, 0, 0], other = ground) => {
    const t = body.translation(), o = other.translation();
    const a = [t.x + anchor[0] - o.x, t.y + anchor[1] - o.y, t.z + anchor[2] - o.z];
    const jd = R.JointData.revolute(v3(...a), v3(...anchor), v3(...axis));
    const j = world.createImpulseJoint(jd, other, body, true);
    j.setContactsEnabled(false);
    return (J[name] = j);
  };

  const [wx, wy, wz] = L.WHEEL;
  const zA = L.ZA, zB = L.ZB;
  const alongZ = quatAxis(1, 0, 0, Math.PI / 2);

  // ============ 枢轮（轮、轴、止动销、端面齿轮为一体） ============
  const wheel = dyn('wheel', L.WHEEL, P.wheelDamp);
  mass(wheel, P.wheelM, [0, 0, 0], [P.wheelI / 2, P.wheelI / 2, P.wheelI]);
  revolute('wheel', wheel, [0, 0, 1]);
  for (let i = 0; i < L.N; i++) {
    const a = Math.PI / 2 + (i * TAU) / L.N;
    col(R.ColliderDesc.capsule(0.10, L.PEG_r), wheel, G.PEG, G.GATE, {
      p: [L.PEG_R * Math.cos(a), L.PEG_R * Math.sin(a), zB + 0.02], q: alongZ, fr: 0, tag: 'peg',
    });
  }
  for (let i = 0; i < L.G1.n; i++) {
    const a = -Math.PI / 2 + (i * TAU) / L.G1.n;
    col(R.ColliderDesc.capsule(0.09, L.G1.pr), wheel, G.DRV, G.DVN, {
      p: [L.G1.r * Math.cos(a), L.G1.r * Math.sin(a), L.G1.z - wz - 0.05], q: alongZ, fr: 0.02,
    });
  }

  // ============ 36 只水斗：各自铰接在轮缘，内侧带小配重 ============
  const scoops = [];
  const S = L.SCOOP;
  for (let i = 0; i < L.N; i++) {
    const a = (i * TAU) / L.N, ca = Math.cos(a), sa = Math.sin(a);
    const q = quatAxis(0, 0, 1, a);
    const loc = (x, y, z) => [x * ca - y * sa, x * sa + y * ca, z];
    const b = dyn('scoop' + i, [wx + L.HINGE_R * ca, wy + L.HINGE_R * sa, wz], 1.5);
    const m = P.scoopMass + P.tailMass;
    const cx = (P.scoopMass * 0.18 + P.tailMass * P.tailX) / m;
    mass(b, m, loc(cx, 0, 0), [0.12, 0.12, 0.14]);
    revolute('scoop' + i, b, [0, 0, 1], [0, 0, 0], wheel).setLimits(-P.droop, 0);
    const box = (hx, hy, hz, x, y, z) => col(R.ColliderDesc.cuboid(hx, hy, hz), b, G.SCOOP, G.WATER, { p: loc(x, y, z), q, fr: 0.1 });
    const mx = (S.x0 + S.x1) / 2, hx = (S.x1 - S.x0) / 2, my = (S.y0 + S.y1) / 2, hy = (S.y1 - S.y0) / 2;
    box(hx, S.t, S.hz, mx, S.y0, 0);
    box(S.t, hy, S.hz, S.x0, my, 0);
    box(S.t, hy, S.hz, S.x1, my, 0);
    box(hx, hy, S.t, mx, my, S.hz);
    box(hx, hy, S.t, mx, my, -S.hz);
    // 铁拨牙
    col(R.ColliderDesc.capsule(0.06, 0.014), b, G.SPIN, G.FORK, { p: loc(L.SPIN_X, 0, zA), q: alongZ, fr: 0, tag: 'spin', ev: true });
    scoops.push(b);
  }

  // ============ 格叉（下杠杆，外端挂枢权） ============
  const [fx, fy] = L.FORK_PIVOT;
  const fork = dyn('fork', [fx, fy, wz], 0.6);
  mass(fork, 2 + P.forkW, [(P.forkWX * P.forkW - 0.45 * 2) / (2 + P.forkW), 0.04, zB], [0.6, 1.6, 1.6]);
  revolute('fork', fork, [0, 0, 1], [0, 0, zB]).setLimits(0, 22 * DEG);
  {
    const len = 0.26, x = (P.tipX ?? L.FORK_TIP_X) + len / 2 - fx;
    col(R.ColliderDesc.roundCuboid(len / 2 - 0.012, 0.008, 0.12, 0.012), fork, G.FORK, G.SPIN, { p: [x, L.FORK_TOP_Y - 0.02 - fy, zA - 0.02], fr: 0, tag: 'fork' });
  }

  // ============ 天衡（上杠杆）与天关 ============
  const [bx, by] = L.BEAM_PIVOT;
  const beam = dyn('beam', [bx, by, wz], 0.6);
  mass(beam, P.beamM, [-0.02 * 5 / P.beamM, 0, zB], [0.5, 2.2, 2.2]);
  revolute('beam', beam, [0, 0, 1], [0, 0, zB]).setLimits(-14 * DEG, 0);
  let pawl;
  // 天关：闸面法线恰好指向天衡支点，于是锁紧力既顶不开它、也不会把它咬死
  const gy = wy + L.PEG_R, gAng = Math.atan2(by - gy, bx);
  const gate = { hw: 0.022, hh: 0.075, ang: gAng, off: P.gateOff };
  gate.x = (L.PEG_r + gate.hw) * Math.cos(gAng) - gate.off * Math.sin(gAng);
  gate.y = gy + (L.PEG_r + gate.hw) * Math.sin(gAng) + gate.off * Math.cos(gAng);
  col(R.ColliderDesc.cuboid(gate.hw, gate.hh, 0.10), beam, G.GATE, G.PEG, {
    p: [gate.x - bx, gate.y - by, zB], q: quatAxis(0, 0, 1, gAng), fr: 0, tag: 'gate', ev: true,
  });

  // ============ 右天锁：防倒转的棘爪，销过即落，挡住回弹 ============
  {
    const a = Math.PI / 2 + TAU / L.N, r = L.PEG_R;
    const d = [-Math.sin(a), Math.cos(a)], n = [Math.cos(a), Math.sin(a)];   // 倒转方向、径向
    const tip = [r * n[0] + d[0] * (L.PEG_r + P.pawlOff), r * n[1] + d[1] * (L.PEG_r + P.pawlOff)];
    const len = 0.62, rise = 0.07;
    const pv = [tip[0] + d[0] * len + n[0] * rise, tip[1] + d[1] * len + n[1] * rise];
    const b = dyn('pawl', [wx + pv[0], wy + pv[1], wz], 1);
    const dx = tip[0] - pv[0], dy = tip[1] - pv[1], ln = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
    mass(b, P.pawlM, [dx * 0.02, dy * 0.02, zB], [0.02, 0.06, 0.06]);
    revolute('pawl', b, [0, 0, 1], [0, 0, zB]).setLimits(0, 35 * DEG);
    col(R.ColliderDesc.cuboid(ln / 2, 0.017, 0.07), b, G.GATE, G.PEG, { p: [dx / 2, dy / 2, zB], q: quatAxis(0, 0, 1, ang), fr: 0 });
    pawl = { x: wx + pv[0], y: wy + pv[1], len: ln, ang };
  }

  if (P.addIter) beam.setAdditionalSolverIterations(P.addIter);
  // ============ 天条：把下杠杆与上杠杆连起来的拉杆 ============
  {
    const rx = L.ROD_X, y0 = 3.03, y1 = by, h = (y1 - y0) / 2;
    const rod = dyn('rod', [rx, (y0 + y1) / 2, wz + zB], 0.6);
    mass(rod, 1.2, [0, 0, 0], [0.32, 0.02, 0.32]);
    revolute('rodLo', rod, [0, 0, 1], [0, -h, 0], fork);
    revolute('rodHi', rod, [0, 0, 1], [0, h, 0], beam);
  }

  // ============ 天柱：贯穿全台的立轴 ============
  const shaft = dyn('shaft', [0, L.SHAFT_Y, L.SHAFT_Z], 7);
  mass(shaft, 80, [0, 0, 0], [60, 4, 60]);
  revolute('shaft', shaft, [0, 1, 0]);
  const lantern = (g, half, phase, member, mask) => {
    for (let i = 0; i < g.n; i++) {
      const a = phase + (i * TAU) / g.n;
      col(R.ColliderDesc.capsule(half, g.pr), shaft, member, mask, { p: [g.r * Math.sin(a), g.y - L.SHAFT_Y, g.r * Math.cos(a)], fr: 0.02 });
    }
  };
  lantern(L.G2, 0.09, Math.PI + Math.PI / L.G2.n, G.DVN, G.DRV);
  lantern(L.PIN, 0.07, 0, G.DRV, G.DVN);

  // 顶部两组锥齿轮：浑象、浑仪
  const { n1, n2, pr } = L.BEV;
  const sky = (name, center, I) => {
    const g = bevel(center);
    const b = dyn(name, center, 6);
    mass(b, 30, [0, 0, 0], [I, I, I]);
    revolute(name, b, g.axis);
    for (let i = 0; i < n1; i++) {
      const a = Math.PI + (i * TAU) / n1;           // a=π 指向 -z（啮合处）
      const d = [Math.sin(g.d1) * Math.sin(a), Math.cos(g.d1), Math.sin(g.d1) * Math.cos(a)];
      col(R.ColliderDesc.capsule(0.05, pr), shaft, G.DRV, G.DVN, { p: [d[0] * g.M, g.apexY - L.SHAFT_Y + d[1] * g.M, d[2] * g.M], q: quatFromY(d), fr: 0.02 });
    }
    for (let i = 0; i < n2; i++) {
      const a = ((i + 0.5) * TAU) / n2, c = Math.cos(a), s = Math.sin(a);
      const sd = Math.sin(g.d2), cd = Math.cos(g.d2);
      const d = [sd * s, cd * g.axis[1] + sd * c * g.e1[1], cd * g.axis[2] + sd * c * g.e1[2]];
      col(R.ColliderDesc.capsule(0.05, pr), b, G.DVN, G.DRV, { p: [d[0] * g.M - center[0], g.apexY + d[1] * g.M - center[1], d[2] * g.M - center[2]], q: quatFromY(d), fr: 0.02 });
    }
  };
  sky('globe', L.GLOBE, 1.6);
  sky('arm', L.ARM, 1.2);

  // ============ 昼夜机轮 ============
  const day = dyn('day', [0, L.PIN.y, L.DAY_Z], 7);
  mass(day, 120, [0, 0, 0], [90, 10, 90]);
  revolute('day', day, [0, 1, 0]);
  for (let i = 0; i < L.RING.n; i++) {
    const a = Math.PI + ((i + 0.5) * TAU) / L.RING.n;
    const d = [Math.sin(a), 0, Math.cos(a)], r = L.RING.r - 0.03;
    col(R.ColliderDesc.capsule(0.06, L.RING.pr), day, G.DVN, G.DRV, { p: [d[0] * r, 0, d[2] * r], q: quatFromY(d), fr: 0.02 });
  }
  // 拨牙：径向横销，角度即“时刻表”
  const pinAngles = { bell: P.pinsBell, drum: P.pinsDrum, chime: P.pinsChime };
  for (const s of L.STRIKERS) {
    for (const deg of pinAngles[s.name]) {
      const a = deg * DEG;
      const d = [Math.sin(a), 0, Math.cos(a)], r0 = 1.22, r1 = s.R - 0.018;
      col(R.ColliderDesc.capsule((r1 - r0) / 2, 0.018), day, G.PIN, G.TAIL, {
        p: [d[0] * (r0 + r1) / 2, s.row - L.PIN.y, d[2] * (r0 + r1) / 2], q: quatFromY(d), fr: 0.02,
      });
    }
    // 木人手臂：一根以肩为轴的杠杆，一头是槌，一头是垂在台下的拨尾
    const z = L.DAY_Z + s.zr, hy = L.HINGE_Y, A = L.ARM_LEN, mz = L.MALLET_Z;
    const b = dyn('arm_' + s.name, [s.x, hy, z], 0.8);
    const mM = 0.9, mT = 0.35;
    const lift = (s.lift ?? 0) * DEG, ax = -A * Math.cos(lift), ay = A * Math.sin(lift);
    mass(b, mM + mT, [(ax * mM) / (mM + mT), (ay * mM - 0.4 * mT) / (mM + mT), 0], [0.05, 0.1, 0.12]);
    revolute('arm_' + s.name, b, [0, 0, 1]).setLimits(-60 * DEG, (s.name === 'bell' ? 1 : 12) * DEG);
    const tl = hy - s.tip;
    col(R.ColliderDesc.cuboid(0.012, 0.13, 0.03), b, G.TAIL, G.PIN, { p: [0, -tl + 0.13, 0], fr: 0.02 });
    if (s.name === 'chime') {
      // 摇铃：臂端挂一只手铃，手臂落回臂托时铃身晃响
      col(R.ColliderDesc.cuboid(0.06, 0.02, 0.03), b, G.MALLET, G.HIT, { p: [-A + 0.1, 0, mz], tag: 'mal_chime', ev: true });
      col(R.ColliderDesc.cuboid(0.03, 0.02, 0.05), props, G.HIT, G.MALLET, { p: [s.x - A + 0.1, hy - 0.04, z + mz], tag: 'hit_chime' });
      const bell = dyn('handbell', [s.x - A, hy - 0.02, z + mz], 0.5);
      mass(bell, 0.12, [0, -0.09, 0], [0.0008, 0.0008, 0.0008]);
      revolute('handbell', bell, [0, 0, 1], [0, 0, 0], b);
    } else {
      col(R.ColliderDesc.ball(0.045), b, G.MALLET, G.HIT, { p: [ax, ay, mz], re: 0.25, tag: 'mal_' + s.name, ev: true });
      if (s.name === 'drum') {
        col(R.ColliderDesc.cylinder(0.12, 0.155), props, G.HIT, G.MALLET, { p: [s.x - A, hy - 0.045 - 0.12, z + mz], re: 0.25, tag: 'hit_drum' });
      } else {
        // 钟：可摆动的刚体，悬于钟架
        const bell = dyn('bell', [s.x + ax - 0.155, hy + ay + 0.20, z + mz], 0.35);
        mass(bell, 2.4, [0, -0.2, 0], [0.03, 0.03, 0.03]);
        revolute('bell', bell, [0, 0, 1]);
        col(R.ColliderDesc.cylinder(0.12, 0.10), bell, G.HIT, G.MALLET, { p: [0, -0.21, 0], re: 0.1, tag: 'hit_bell' });
      }
    }
  }

  // ============ 水 ============
  // 机坑四壁：把溅出的水收回退水壶
  const plate = (hx, hy, hz, p, q) => col(R.ColliderDesc.cuboid(hx, hy, hz), ground, G.WALL, G.WATER, { p, q, fr: 0.05 });
  plate(0.03, 0.9, 0.7, [2.42, 1.45, wz], quatAxis(0, 0, 1, -0.18));
  plate(0.03, 0.9, 0.7, [-2.42, 1.45, wz], quatAxis(0, 0, 1, 0.18));
  for (const s of [-1, 1]) plate(2.6, 1.1, 0.03, [0, 1.5, wz + s * 0.62], quatAxis(1, 0, 0, s * 0.12));

  const balls = [];
  let seed = P.seed;
  const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const hidden = v3(0, -50, 0), zero = v3(0, 0, 0);
  for (let i = 0; i < P.poolMax; i++) {
    const b = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(0, -50, 0).setCanSleep(false).setLinearDamping(0.15).setAngularDamping(3).setEnabled(false));
    world.createCollider(R.ColliderDesc.ball(L.BALL_R).setMass(P.ballMass).setFriction(0.02).setRestitution(0.05)
      .setCollisionGroups(groups(G.WATER, G.SCOOP | G.WATER | G.WALL)), b);
    balls.push({ body: b, live: false, age: 0, x: 0, y: -50, z: 0, px: 0, py: -50, pz: 0, vx: 0, vy: 0, vz: 0 });
  }
  const free = balls.map((_, i) => i).reverse();
  const spawn = (x, y, z, vx, vy, vz) => {
    if (!free.length) return;
    const b = balls[free.pop()];
    b.live = true; b.age = 0;
    b.body.setEnabled(true);
    b.body.setTranslation(v3(x, y, z), true);
    b.body.setLinvel(v3(vx, vy, vz), true);
    b.body.setAngvel(zero, true);
    b.x = b.px = x; b.y = b.py = y; b.z = b.pz = z;
  };
  const kill = (i) => {
    const b = balls[i];
    b.live = false; b.body.setTranslation(hidden, false); b.body.setEnabled(false);
    b.y = b.py = -50; free.push(i);
  };

  // 初始：受水一侧的水斗已盛水（机器早已在运行）
  const preload = (k, n) => {
    const a = -(k * TAU) / L.N, ca = Math.cos(a), sa = Math.sin(a);
    let c = 0;
    for (let layer = 0; layer < 6 && c < n; layer++)
      for (let ix = 0; ix < 4 && c < n; ix++)
        for (let iz = 0; iz < 4 && c < n; iz++, c++) {
          const x = L.HINGE_R + S.x0 + 0.05 + ix * 0.066, y = S.y0 + 0.05 + layer * 0.066, z = -0.105 + iz * 0.07;
          spawn(wx + x * ca - y * sa, wy + x * sa + y * ca, wz + z, 0, 0, 0);
        }
  };
  preload(0, P.pre0 ?? 10);
  for (let k = 1; k <= 6; k++) preload(k, 36 - k * 2);

  // —— 步进与事件 ——
  const queue = new R.EventQueue(true);
  const events = [];
  const T = {};            // 供渲染插值：p=上一步位姿，c=当前位姿
  const names = Object.keys(B);
  for (const n of names) {
    const t = B[n].translation(), r = B[n].rotation(), a = [t.x, t.y, t.z, r.x, r.y, r.z, r.w];
    T[n] = { p: a.slice(), c: a.slice() };
  }
  const st = { t: 0, steps: 0, ticks: 0, wheelAngle: 0, wheelW: 0, forkA: 0, beamA: 0, splash: 0, splashX: 0, splashZ: 0, live: 0 };
  const angZ = (b) => { const r = b.rotation(); return 2 * Math.atan2(r.z, r.w); };
  let acc = 0, acc2 = 0, moving = false, lastWheel = 0;
  const lastHit = {}, armW = { bell: 0, drum: 0, chime: 0 };
  const emit = (type, gap, v) => {
    if (st.t - (lastHit[type] ?? -9) > gap) { lastHit[type] = st.t; events.push({ t: st.t, type, v }); }
  };

  function step() {
    // 渴乌：恒定流量
    acc += P.flow * DT;
    while (acc >= 1) {
      acc -= 1;
      spawn(1.985 + rnd() * 0.02, wy + 0.262 + rnd() * 0.016, wz + (rnd() - 0.5) * 0.12, -1.25 + rnd() * 0.12, -0.25, (rnd() - 0.5) * 0.12);
    }
    for (const n in armW) armW[n] = Math.abs(B['arm_' + n].angvel().z);
    // 天池 → 平水壶：补水细流
    acc2 += P.feed * DT;
    if (acc2 >= 1) { acc2 -= 1; spawn(2.46 + (st.steps % 3) * 0.006, 4.29, wz - 0.12 + (st.steps % 5) * 0.003, 0, -0.9, 0); }
    world.step(queue);
    st.steps++; st.t = st.steps * DT;
    queue.drainCollisionEvents((h1, h2, on) => {
      if (!on) return;
      const a = tag.get(h1), b = tag.get(h2);
      if (!a || !b) return;
      const [k1, k2] = a < b ? [a, b] : [b, a];
      if (k1 === 'gate' && k2 === 'peg') emit('lock', 0.35, Math.abs(st.wheelW));
      else if (k1 === 'fork' && k2 === 'spin') emit('touch', 0.3, 1);
      else if (k1.startsWith('hit_')) {
        const n = k1.slice(4), w = armW[n];
        if (w > 0.7) emit(n, 0.5, w);
      }
    });
    for (const n of names) {
      const { p, c } = T[n], b = B[n], t = b.translation(), r = b.rotation();
      for (let i = 0; i < 7; i++) p[i] = c[i];
      const sg = r.x * p[3] + r.y * p[4] + r.z * p[5] + r.w * p[6] < 0 ? -1 : 1;
      c[0] = t.x; c[1] = t.y; c[2] = t.z; c[3] = r.x * sg; c[4] = r.y * sg; c[5] = r.z * sg; c[6] = r.w * sg;
    }
    st.wheelW = B.wheel.angvel().z;
    const wa = angZ(B.wheel);
    let dw = wa - lastWheel;
    if (dw > Math.PI) dw -= TAU; if (dw < -Math.PI) dw += TAU;
    st.wheelAngle += dw; lastWheel = wa;
    st.forkA = angZ(B.fork); st.beamA = angZ(B.beam);
    if (!moving && st.wheelW < -0.08) { moving = true; events.push({ t: st.t, type: 'go' }); }
    if (moving && Math.abs(st.wheelW) < 0.02) { moving = false; st.ticks++; events.push({ t: st.t, type: 'stop' }); }
    st.live = 0;
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      if (!b.live) continue;
      st.live++; b.age += DT;
      const t = b.body.translation(), v = b.body.linvel();
      b.px = b.x; b.py = b.y; b.pz = b.z;
      b.x = t.x; b.y = t.y; b.z = t.z; b.vx = v.x; b.vy = v.y; b.vz = v.z;
      if (t.y < L.SUMP_Y - 0.05) { st.splash++; st.splashX = t.x; st.splashZ = t.z; kill(i); }
      else if (Math.abs(t.x) > 4 || (t.x > 2.43 && t.y > 3.5 && t.y < 3.78)) kill(i);
    }
  }

  return { world, B, J, T, st, events, balls, scoops, gate, pawl, step, params: P, dispose() { queue.free(); world.free(); } };
}

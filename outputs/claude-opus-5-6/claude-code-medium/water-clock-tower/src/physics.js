// 水运仪象台的物理:全部机件都是 Rapier 刚体,只受重力、接触、铰链与绳约束作用。
// 没有马达、没有关键帧;唯一的能量来源是落进受水壶里的水的重量。
import RAPIER from '@dimforge/rapier3d-compat';
import * as L from './layout.js';
import { Water } from './water.js';
import { TUNE } from './tune.js';

export const DT = 1 / 240;
const G = 9.81;
const D2R = Math.PI / 180;

// 碰撞分组:每一对需要接触的机件独占一位
const B = { FORK: 1, STOP: 2, G1: 4, G2: 8, GLOBE: 16, JL: 32, JG: 64, JZ: 128, HIT: 256 };
const grp = (m, f = m) => ((m << 16) | f) >>> 0;
const qx = (a) => ({ x: Math.sin(a / 2), y: 0, z: 0, w: Math.cos(a / 2) });
const qy = (a) => ({ x: 0, y: Math.sin(a / 2), z: 0, w: Math.cos(a / 2) });
const qz = (a) => ({ x: 0, y: 0, z: Math.sin(a / 2), w: Math.cos(a / 2) });
const v3 = (x, y, z) => ({ x, y, z });

export async function initPhysics() { await RAPIER.init(); }

export class Machine {
  constructor() {
    const R = RAPIER;
    const w = (this.world = new R.World(v3(0, -G, 0)));
    w.timestep = DT;
    w.integrationParameters.numSolverIterations = TUNE.iters;
    w.integrationParameters.contact_natural_frequency = TUNE.freq;
    this.events = new R.EventQueue(true);
    this.tags = new Map();
    this.hits = [];           // 本步发生的撞击,供声音与画面使用
    this.time = 0;
    this.ticks = 0;
    this.armV = [0, 0, 0];
    this.ground = w.createRigidBody(R.RigidBodyDesc.fixed());
    this.buildWheel();
    this.buildEscapement();
    this.buildTrain();
    this.buildJacks();
    this.water = new Water(this);
    this.water.prime();
  }

  fixedAt(x, y, z, q) {
    const d = RAPIER.RigidBodyDesc.fixed().setTranslation(x, y, z);
    if (q) d.setRotation(q);
    return this.world.createRigidBody(d);
  }
  body(x, y, z, q, damp = 0) {
    const d = RAPIER.RigidBodyDesc.dynamic().setTranslation(x, y, z).setAngularDamping(damp).setCanSleep(false);
    if (q) d.setRotation(q);
    return this.world.createRigidBody(d);
  }
  col(desc, body, g, tag, rest = 0) {
    desc.setDensity(0).setFriction(0).setRestitution(rest).setCollisionGroups(g ? grp(g) : 0);
    if (tag) desc.setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
    const c = this.world.createCollider(desc, body);
    if (tag) this.tags.set(c.handle, tag);
    return c;
  }
  mass(body, m, com, I) {
    body.setAdditionalMassProperties(m, com, I, { x: 0, y: 0, z: 0, w: 1 }, true);
  }
  hinge(a, b, pa, pb, axis, lim) {
    const j = this.world.createImpulseJoint(RAPIER.JointData.revolute(pa, pb, axis), a, b, true);
    if (lim) j.setLimits(lim[0], lim[1]);
    return j;
  }

  buildWheel() {
    const C = RAPIER.ColliderDesc;
    // ω 沿 +x:前侧(+z)下行。阻尼代表水中阻力与轴承摩擦
    const W = (this.wheel = this.body(L.XW, L.YW, 0, null, TUNE.wheelDamp));
    this.mass(W, 220, v3(0, 0, 0), v3(420, 240, 240));
    this.hinge(this.ground, W, v3(L.XW, L.YW, 0), v3(0, 0, 0), v3(1, 0, 0));
    // 轮侧止销:天关每次挡住其中一根
    for (let i = 0; i < L.N_SCOOP; i++) {
      const [z, y] = L.polar(L.R_PIN, 89 * D2R + i * L.STEP);
      this.col(C.capsule(0.07, L.PIN_R).setTranslation(-0.3, y, z).setRotation(qz(Math.PI / 2)), W, B.STOP);
    }
    // 三十六只受水壶,各自铰接在轮缘
    this.scoops = [];
    for (let i = 0; i < L.N_SCOOP; i++) {
      const phi = L.PHI_FILL + i * L.STEP;
      const [z, y] = L.polar(L.R_HINGE, phi);
      const b = this.body(L.XW, L.YW + y, z, null, 3);
      const off = L.PHI_LEVEL - phi; // 壶局部系相对刚体的固定转角
      const [cz, cy] = L.rotZY(0.15, -0.08, off);
      this.mass(b, 2, v3(0, cy, cz), v3(0.05, 0.05, 0.05));
      const [lz, ly] = L.rotZY(L.LIP.z, L.LIP.y, off);
      this.col(C.cuboid(L.SCOOP_HALF_W, L.LIP.hy, L.LIP.hz).setTranslation(0, ly, lz).setRotation(qx(off)), b, B.FORK, 'lip');
      this.hinge(W, b, v3(0, y, z), v3(0, 0, 0), v3(1, 0, 0), [0, L.SAG]);
      this.scoops.push({ body: b, off, phi0: phi, water: 0 });
    }
    // 地毂:与枢轮同轴的立齿
    for (let i = 0; i < L.G1.n; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / L.G1.n;
      const [z, y] = L.polar(L.G1.r, a);
      this.col(C.capsule(0.09, L.G1.pin).setTranslation(L.XG - L.XW + 0.11, y, z).setRotation(qz(Math.PI / 2)), W, B.G1);
    }
  }

  buildEscapement() {
    const C = RAPIER.ColliderDesc;
    // 格叉 + 枢衡 + 枢权
    const [pz, py] = L.FORK_P;
    const F = (this.fork = this.body(L.XE, L.YW + py, pz, null, 1.2));
    this.mass(F, TUNE.forkM, v3(0, L.FORK_W[1], L.FORK_W[0]), v3(0.2, 0.2, 0.2));
    this.hinge(this.ground, F, v3(L.XE, L.YW + py, pz), v3(0, 0, 0), v3(1, 0, 0), [-TUNE.forkMax, 0]);
    const tz = L.FORK_TIP[0] - pz, ty = L.FORK_TIP[1] - py;
    this.col(C.capsule(0.2, 0.024).setTranslation(L.XW - L.XE, ty, tz).setRotation(qz(Math.PI / 2)), F, B.FORK, 'fork');
    // 天衡:一端是天关,一端挂天条
    const [bz, by] = L.BEAM_Q;
    const Bm = (this.beam = this.body(L.XE, L.YW + by, bz, null, 1.5));
    this.mass(Bm, TUNE.beamM, v3(0, -0.02, -TUNE.beamBias), v3(0.6, 0.4, 0.4));
    this.hinge(this.ground, Bm, v3(L.XE, L.YW + by, bz), v3(0, 0, 0), v3(1, 0, 0), [0, 0.14]);
    // 天关挡面垂直于"止销→支点"连线,锁止力恰好穿过支点,故极轻的拉力就能拔起
    const dz = bz - L.STOP_C[0], dy = by - L.STOP_C[1];
    // 略微偏开 selfLock,使轮子越推、天关扣得越紧,撞击时不会被弹起
    const ang = Math.atan2(dy, dz) - TUNE.selfLock;
    const t = 0.03, up = 0.075; // 半厚、半高
    const cz = -dz + (L.PIN_R + t) * Math.cos(ang), cy = -dy + (L.PIN_R + t) * Math.sin(ang);
    const dir = [-Math.sin(ang), Math.cos(ang)]; // 沿挡面向上
    this.stopTooth = { z: cz + dir[0] * (up - TUNE.bite), y: cy + dir[1] * (up - TUNE.bite), hz: t, hy: up, ang };
    this.col(C.cuboid(0.05, up, t).setTranslation(0, this.stopTooth.y, this.stopTooth.z).setRotation(qx(-ang)), Bm, B.STOP, 'stop');
    // 天条:只能受拉的绳约束
    const a1 = v3(0, L.FORK_ROPE[1], L.FORK_ROPE[0]), a2 = v3(0, L.BEAM_ROPE[1], L.BEAM_ROPE[0]);
    const d = Math.hypot(by + a2.y - py - a1.y, bz + a2.z - pz - a1.z);
    this.rope = this.world.createImpulseJoint(RAPIER.JointData.rope(d + TUNE.slack, a1, a2), F, Bm, true);
  }

  buildTrain() {
    const C = RAPIER.ColliderDesc;
    const yAxis = v3(0, 1, 0);
    const S = (this.shaft = this.body(L.X2, 0, 0, null, 6)); // 天柱
    this.mass(S, 30, v3(0, 4, 0), v3(20, 1.6, 20));
    this.hinge(this.ground, S, v3(L.X2, 4, 0), v3(0, 4, 0), yAxis);
    // 下轮:与地毂立齿啮合(笼式齿)
    const half = Math.PI / L.G1.n;
    for (let i = 0; i < L.G1.n; i++) {
      const a = Math.PI + half + (i * 2 * Math.PI) / L.G1.n;
      this.col(C.capsule(0.11, L.G1.pin).setTranslation(L.G1.r * Math.cos(a), L.Y_G1, L.G1.r * Math.sin(a)), S, B.G1);
    }
    // 中轮:拨动机轮
    for (let i = 0; i < L.G2.n; i++) {
      const a = L.MESH_A + (i * 2 * Math.PI) / L.G2.n;
      this.col(C.capsule(0.09, L.G2.bar).setTranslation(L.G2.r * Math.cos(a), L.Y_G2, L.G2.r * Math.sin(a)), S, B.G2);
    }
    // 机轮:一根立轴串起报时各层
    const J = (this.jack = this.body(L.XJ, 0, L.ZJ, null, TUNE.jackDamp));
    this.mass(J, 60, v3(0, 3, 0), v3(60, 18, 60));
    this.hinge(this.ground, J, v3(L.XJ, 3, L.ZJ), v3(0, 3, 0), yAxis);
    for (let i = 0; i < L.G3.n; i++) {
      const a = Math.PI + L.MESH_A + ((i + 0.5) * 2 * Math.PI) / L.G3.n;
      const r = L.G3.r - 0.015;
      this.col(C.capsule(0.05, L.G3.peg).setTranslation(r * Math.cos(a), L.Y_G2, r * Math.sin(a))
        .setRotation(quatYto(Math.cos(a), 0, Math.sin(a))), J, B.G2);
    }
    // 浑象:天柱顶端的小轮拨动它的赤道齿环(两轴相交,斜齿)
    const g = L.GLOBE, s = Math.sin(g.tilt), c = Math.cos(g.tilt);
    const ax = v3(0, s, -c);         // 北极轴:高 35°,指北(−z)
    const bx = v3(0, c, s);          // 赤道面内与 x 垂直的方向
    this.globePos = v3(L.X2, L.Y_GP + g.ring * bx.y, -L.GP.r + g.ring * bx.z);
    const E = (this.globe = this.body(this.globePos.x, this.globePos.y, this.globePos.z, null, 8));
    this.mass(E, 25, v3(0, 0, 0), v3(5, 5, 5));
    this.hinge(this.ground, E, this.globePos, v3(0, 0, 0), ax);
    this.globeAxis = ax;
    this.globeB = bx;
    for (let i = 0; i < g.n; i++) {
      const a = ((i + 0.5) * 2 * Math.PI) / g.n, ca = -Math.cos(a), sa = Math.sin(a);
      const d = v3(sa, ca * bx.y, ca * bx.z), r = g.ring - 0.01;
      this.col(C.capsule(0.05, 0.019).setTranslation(d.x * r, d.y * r, d.z * r).setRotation(quatYto(d.x, d.y, d.z)), E, B.GLOBE);
    }
    for (let i = 0; i < L.GP.n; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / L.GP.n;
      const r = L.GP.r - 0.02;
      this.col(C.capsule(0.055, 0.018).setTranslation(r * Math.cos(a), L.Y_GP, r * Math.sin(a))
        .setRotation(quatYto(Math.cos(a), 0, Math.sin(a))), S, B.GLOBE);
    }
  }

  buildJacks() {
    const C = RAPIER.ColliderDesc, J = this.jack;
    const bits = [B.JL, B.JG, B.JZ];
    this.pegs = [[], [], []];
    const addPeg = (k, deg) => {
      // 机轮转过 deg 时,拨牙恰好走到该木人正后方(转角绕 +y 使方位角 ψ 增大)
      const jk = L.JACKS[k], psi = jk.psi - deg * D2R, top = L.Y_SH - jk.tail + jk.bite;
      const x = jk.track * Math.sin(psi), z = jk.track * Math.cos(psi);
      this.pegs[k].push({ x, y: top, z, psi });
      this.col(C.capsule(0.025, L.PEG_R).setTranslation(x, top - 0.025 - L.PEG_R, z), J, bits[k]);
    };
    // 机轮一昼夜一周:15° = 半个时辰。时初摇铃,时正扣钟,其间逢刻击鼓(拨牙数按片长简化)
    this.pegPhase = L.PEG_PHASE;
    for (let h = 0; h < 24; h++) {
      const d = h * 15 + this.pegPhase;
      addPeg(h % 2 === 0 ? 0 : 2, d);
      for (let q = 1; q < 3; q++) addPeg(1, d + q * 5);
    }
    const hit = B.HIT;
    this.arms = L.JACKS.map((jk, k) => {
      const sx = L.XJ + L.R_JACK * Math.sin(jk.psi), sz = L.ZJ + L.R_JACK * Math.cos(jk.psi);
      const q = qy(jk.psi);
      const post = this.fixedAt(sx, L.Y_SH, sz, q);
      const b = this.body(sx, L.Y_SH, sz, q, TUNE.armDamp);
      this.mass(b, 0.5, v3(0.22, 0, 0.1), v3(TUNE.armI, TUNE.armI, TUNE.armI));
      this.hinge(post, b, v3(0, 0, 0), v3(0, 0, 0), v3(0, 0, 1), [-0.9, 1.3]);
      const tz = jk.track - L.R_JACK;
      this.col(C.cuboid(0.005, jk.tail / 2 - 0.004, 0.022).setTranslation(0, -jk.tail / 2 - 0.004, tz), b, bits[k]);
      const arm = { body: b, post, key: jk.key };
      if (jk.key === 'gu') {
        this.col(C.ball(0.045).setTranslation(0.33, -0.03, 0.12), b, hit, 'mallet', 0.25);
        this.col(C.cylinder(0.02, 0.17).setTranslation(0.36, -0.095, 0.12), post, hit, 'drum', 0.25);
      } else if (jk.key === 'zhong') {
        // 锤落在钟肩上;钟自身也铰接,会被敲得摆动
        this.col(C.ball(0.04).setTranslation(0.3, -0.02, 0.12), b, hit, 'hammer', 0.2);
        const p = toWorld(sx, L.Y_SH, sz, jk.psi, 0.36, -0.075, 0.12);
        const bell = this.body(p[0], p[1], p[2], q, 1.2);
        this.mass(bell, 5, v3(0, -0.2, 0), v3(0.1, 0.1, 0.1));
        this.hinge(post, bell, v3(0.36, -0.075, 0.12), v3(0, 0, 0), v3(0, 0, 1), [-0.4, 0.4]);
        this.col(C.cylinder(0.014, 0.1).setTranslation(0, 0, 0), bell, hit, 'bell', 0.2);
        arm.bell = bell;
      } else {
        // 摇铃:手臂落在托木上弹跳,手中的铃铰接在腕上随之摆动
        this.col(C.ball(0.03).setTranslation(0.2, -0.02, 0.0), b, hit, 'wrist', 0.62);
        this.col(C.cuboid(0.05, 0.012, 0.05).setTranslation(0.2, -0.065, 0.0), post, hit, 'rest', 0.62);
        const p = toWorld(sx, L.Y_SH, sz, jk.psi, 0.32, 0, 0.12);
        const hb = this.body(p[0], p[1], p[2], q, 1.0);
        this.mass(hb, 0.12, v3(0, -0.09, 0), v3(0.0006, 0.0006, 0.0006));
        this.hinge(b, hb, v3(0.32, 0, 0.12), v3(0, 0, 0), v3(0, 0, 1), [-1.1, 1.1]);
        arm.hand = hb;
      }
      return arm;
    });
  }

  step() {
    this.hits.length = 0;
    this.water.step(DT);
    this.world.step(this.events);
    this.time += DT;
    this.events.drainCollisionEvents((h1, h2, started) => {
      if (!started) return;
      const t = this.tags.get(h1), u = this.tags.get(h2);
      const is = (n) => t === n || u === n;
      if (is('stop')) { this.ticks++; this.hits.push({ kind: 'tick', v: 1 }); }
      else if (is('fork') && is('lip')) this.hits.push({ kind: 'fork', v: 0.5 });
      else {
        const k = is('drum') ? 1 : is('bell') ? 2 : is('rest') ? 0 : -1;
        if (k >= 0 && this.armV[k] > 0.5) this.hits.push({ kind: L.JACKS[k].key, v: this.armV[k] });
      }
    });
    for (let k = 0; k < 3; k++) { const w = this.arms[k].body.angvel(); this.armV[k] = Math.hypot(w.x, w.y, w.z); }
  }

  // —— 读数(只读,供字幕高亮与自检)——
  angX(b) { const q = b.rotation(); return 2 * Math.atan2(q.x, q.w); }
  angY(b) { const q = b.rotation(); return 2 * Math.atan2(q.y, q.w); }
  forkDip() { return -this.angX(this.fork); }
  stopLift() { return this.angX(this.beam); }
  dispose() { this.world.free(); this.events.free(); }
}

export function toWorld(sx, sy, sz, psi, lx, ly, lz) {
  const c = Math.cos(psi), s = Math.sin(psi);
  return [sx + lx * c + lz * s, sy + ly, sz - lx * s + lz * c];
}
export function quatYto(x, y, z) {
  // 把 +y 转到方向 (x,y,z)
  if (y < -0.9999) return { x: 1, y: 0, z: 0, w: 0 };
  const w = 1 + y, l = Math.hypot(z, x, w);
  return { x: z / l, y: 0, z: -x / l, w: w / l };
}

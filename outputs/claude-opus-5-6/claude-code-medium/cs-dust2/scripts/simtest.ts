/** 无头测试：地图连通性、规则、AI 对战与卡死统计。运行：npm test */
import { HOLDS, ROUTES, SPAWNS, ZONES, MAP_D, MAP_W, siteCenter } from '../src/sim/map';
import { dist2D, dist3D, v3, copy } from '../src/sim/math';
import { canStand } from '../src/sim/physics';
import { rayActor } from '../src/sim/hitbox';
import { RULES, Sim, TICK } from '../src/sim/sim';
import { emptyCommand, type MatchConfig } from '../src/sim/types';
import { WEAPONS, ZONE_MULT, computeDamage } from '../src/sim/weapons';

let failed = 0;
const seenPass = new Set<string>();
const check = (name: string, ok: boolean, info: unknown = '') => {
  if (!ok) failed++;
  else if (seenPass.has(name)) return;
  else seenPass.add(name);
  console.log((ok ? 'PASS ' : 'FAIL ') + name, info);
};
const cfg = (o: Partial<MatchConfig> = {}): MatchConfig =>
  ({ mode: 'match', team: 'atk', difficulty: 'normal', pistolArmor: 0, spectate: true, ...o });

/** 用法：simtest [unit|ai|all]，两部分互不依赖，可并行运行；ROUNDS 控制 AI 回合数 */
const part = process.argv[2] ?? 'all';
if (part !== 'ai') unit();
if (part !== 'unit') ai();
if (failed) { console.log(failed + ' FAILED'); process.exit(1); }
console.log('ALL PASS');

function unit() {
// ---------- 地图 ----------
const t0 = performance.now();
const s = new Sim(cfg());
console.log('init ms', Math.round(performance.now() - t0), 'nav nodes', s.nav.x.length, 'reachable', s.nav.reachable.length);
for (const z of ZONES) {
  const c = v3((z.x0 + z.x1) / 2, z.id === 'gantry' ? 2.4 : 0, (z.z0 + z.z1) / 2);
  const p = s.nav.findPath(SPAWNS.atk[0], c), q = s.nav.findPath(SPAWNS.def[0], c);
  const e = p?.[p.length - 1];
  check('连通 ' + z.name, !!p && !!q && !!e && dist2D(e, c) < 4);
}
for (const [k, l] of Object.entries(HOLDS)) l.forEach((h, i) => check(`架枪点 ${k}${i}`, dist3D(s.nav.point(s.nav.nearest(h.at)), h.at) < 0.8));
for (const [k, l] of Object.entries(ROUTES)) l.flat().forEach((h, i) => {
  if (dist3D(s.nav.point(s.nav.nearest(h)), h) > 0.8) check(`路径点 ${k}${i}`, false, h);
});
for (const t of ['atk', 'def'] as const) check('出生点 ' + t, SPAWNS[t].every((p) => canStand(s.world, p, 1.8)));
const eye = (p: { x: number; y: number; z: number }) => v3(p.x, 1.6, p.z);
check('出生点互不可见', !SPAWNS.atk.some((a) => SPAWNS.def.some((b) => s.world.clear(eye(a), eye(b)))));

// ---------- 武器 ----------
check('爆头=2×胸部', ZONE_MULT.head === 2 * ZONE_MULT.chest);
check('护甲减伤', computeDamage(WEAPONS.harrow, 'chest', 0, 100, true).hp < computeDamage(WEAPONS.harrow, 'chest', 0, 0, false).hp);
check('狙击躯干一枪致命', (['head', 'chest', 'stomach', 'arm'] as const).every((z) => computeDamage(WEAPONS.longcall, z, 60, 100, true).hp >= 100));
{
  const a = s.actors[0]; const keep = copy(a.pos); a.pos = v3(50, 0, 40); a.yaw = 0;
  const at = (y: number, x = 0) => rayActor(v3(50 + x, y, 30), v3(0, 0, 1), a, 50)?.zone;
  check('命中分区', at(1.7) === 'head' && at(1.35) === 'chest' && at(1.0) === 'stomach' && at(0.4, 0.1) === 'leg' && at(1.3, 0.28) === 'arm', [at(1.7), at(1.35), at(1.0), at(0.4, 0.1), at(1.3, 0.28)]);
  a.pos = keep;
}

// ---------- 物理：随机乱走不得穿墙 / 掉出地图 ----------
{
  const w = new Sim(cfg({ spectate: false }));
  const me = w.actors[0];
  let bad = 0;
  for (let run = 0; run < 60; run++) {
    const n = w.nav.reachable[Math.floor(Math.random() * w.nav.reachable.length)];
    me.pos = w.nav.point(n); me.vel = v3();
    if (!canStand(w.world, me.pos, 1.8)) continue; // 台阶边缘节点不能直接放置
    let yaw = Math.random() * 7;
    for (let i = 0; i < 640; i++) {
      w.phase = 'live'; w.phaseTime = 50; me.hp = 100; me.alive = true;
      if (i % 90 === 0) yaw = Math.random() * 7;
      const c = emptyCommand(yaw, 0); c.forward = 1; c.right = Math.sin(i / 20); c.jump = i % 40 === 0; c.crouch = i % 200 > 170;
      (w as unknown as { stepActor(a: unknown, c: unknown, d: number): void }).stepActor(me, c, TICK);
      const p = me.pos;
      const ok = p.y > -0.01 && p.y < 5.4 && p.x > 3.9 && p.x < MAP_W - 1.9 && p.z > 5.9 && p.z < MAP_D - 3.9 && canStand(w.world, v3(p.x, p.y + 0.002, p.z), me.height - 0.01);
      if (!ok) { if (!bad) console.log('  first bad', p, me.height); bad++; }
    }
  }
  check('随机乱走不穿墙', bad === 0, bad);
}

// ---------- 规则 ----------
// 重复多次：拆包曾因起跳惯性偶发中断
for (let rep = 0; rep < 30; rep++) {
  const w = new Sim(cfg({ spectate: false, mode: 'pistol' }));
  check('手枪局无主武器', w.actors.every((a) => !a.weapons.primary && a.armor === 0 && a.weapons.secondary!.id === (a.team === 'atk' ? 'minnow' : 'hush')));
  const me = w.actors[0];
  while (w.phase === 'freeze') w.step(TICK, emptyCommand());
  for (const a of w.actors) if (a !== me && a.id !== 5) { a.alive = false; }
  w.bomb.carrier = 0; w.bomb.status = 'carried';
  me.pos = siteCenter('B'); me.pos.x -= 4;
  w.actors[5].pos = v3(8, 0, 9);
  const e = emptyCommand(); e.use = true;
  for (let i = 0; i < 64 * 3.4; i++) { w.actors[5].pos = v3(8, 0, 9); w.step(TICK, e); }
  check('玩家安放', w.phase === 'planted' && w.bomb.site === 'B');
  me.alive = false; w.step(TICK, null);
  check('已下包后攻方全灭不结算', (w.phase as string) === 'planted');
  w.actors[5].pos = copy(w.bomb.pos); w.bomb.timer = 20;
  for (let i = 0; i < 64 * 9; i++) w.step(TICK, null);
  check('AI 拆除 → 守方胜', w.winner === 'def' && w.winReason === 'defuse', w.winReason);
}
{
  const w = new Sim(cfg({ spectate: false }));
  while (w.phase === 'freeze') w.step(TICK, emptyCommand());
  const carrier = w.actors.find((a) => a.id !== 0 && a.team === 'atk')!;
  w.bomb.carrier = carrier.id;
  w.applyDamage(carrier, w.actors[5], 'harrow', 'head', 200, 0, v3());
  check('持包者阵亡掉包', w.bomb.status === 'dropped');
  const mate = w.actors.find((a) => a.alive && a.team === 'atk' && a.id !== 0)!;
  mate.pos = copy(w.bomb.pos); w.step(TICK, emptyCommand());
  check('队友拾包', w.bomb.status === 'carried' && w.bomb.carrier !== carrier.id);
  w.applyDamage(w.actors[0], w.actors[5], 'harrow', 'head', 200, 0, v3());
  check('接管队友', w.takeOver(mate.id) && w.controlledId === mate.id);
}

}

// ---------- AI 对战 ----------
function ai() {
const N = Number(process.env.ROUNDS ?? 40);
const stats: Record<string, number> = {};
const inc = (k: string, n = 1) => { stats[k] = (stats[k] ?? 0) + n; };
let stuck = 0, samples = 0, rounds = 0, ticks = 0, maxStep = 0;
const start = performance.now();
while (rounds < N) {
  const w = new Sim(cfg({ mode: rounds % 2 ? 'match' : 'rifle' }));
  const last = w.actors.map((a) => ({ p: copy(a.pos), t: 0 }));
  while (w.phase !== 'match' && rounds < N) {
    const b = performance.now();
    w.step(TICK, null); ticks++;
    maxStep = Math.max(maxStep, performance.now() - b);
    if (ticks % 64 === 0 && (w.phase === 'live' || w.phase === 'planted')) {
      w.actors.forEach((a, i) => {
        if (!a.alive) return;
        samples++;
        const st = w.bots[i].state;
        const moving = ['advance', 'retrieve', 'retake', 'search'].includes(st);
        if (moving && w.phaseTime < RULES.round - 4 && dist2D(last[i].p, a.pos) < 0.4) {
          if (++last[i].t >= 3) { stuck++; if (last[i].t === 3) console.log('  stuck', st, a.team, a.pos); }
        } else last[i].t = 0;
        last[i].p = copy(a.pos);
        if (!canStand(w.world, v3(a.pos.x, a.pos.y + 0.002, a.pos.z), a.height - 0.01)) inc('inWall');
      });
    }
    for (const e of w.events) {
      if (e.type === 'roundEnd') { rounds++; inc(`win:${e.winner}:${e.reason}`); inc('dur', w.phaseTime); }
      if (e.type === 'planted') inc('planted');
      if (e.type === 'defused') inc('defused');
      if (e.type === 'kill') { inc('kills'); if (e.headshot) inc('hs'); }
      if (e.type === 'shot') inc('shots');
    }
    w.events.length = 0;
  }
}
const ms = performance.now() - start;
console.log(stats, { stuck, samples, rounds, usPerTick: Math.round((ms / ticks) * 1000), maxStepMs: Math.round(maxStep), avgRoundSec: Math.round(ticks * TICK / rounds) });
check('AI 不嵌墙', !stats.inWall);
check('AI 卡死率 <0.5%', stuck / samples < 0.005, stuck);
check('有下包', (stats.planted ?? 0) > 0);
}

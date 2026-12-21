// 无头回归测试：不启动浏览器，直接在 Node 里跑权威模拟。
//   npm run test:sim                     全部分段；AI 对局按种子分片到多个进程并行
//   npm run test:sim -- 24               指定对局总数
//   node scripts/simtest.mjs --only=map,physics,weapons,rules   只跑某些分段
import { build } from 'esbuild';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const opt = (k) => args.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const only = opt('only')?.split(',');
const want = (k) => !only || only.includes(k);
const shard = opt('shard')?.split('/').map(Number); // 内部使用：第 i/n 片，输出 JSON

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = mkdtempSync(path.join(tmpdir(), 'saltline-'));
const out = path.join(dir, 'sim.mjs');
await build({
  stdin: {
    contents: `
      export { GameSim, TICK, TIMES } from './src/sim/world';
      export { ROUTES, HOLD, POSTPLANT, RETAKE, PLANT_SPOTS } from './src/sim/ai/tactics';
      export * from './src/sim/weapons';
      export { rayBody } from './src/sim/hitbox';
      export { emptyCmd } from './src/sim/types';
      export { dirFromAngles } from './src/core/math';
    `,
    resolveDir: root,
    loader: 'ts',
  },
  bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error',
});
const S = await import(pathToFileURL(out).href);
rmSync(dir, { recursive: true, force: true });

let failed = 0;
const check = (name, ok, extra = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${extra ? '  ' + extra : ''}`);
};
const cfg = (o = {}) => ({ playerTeam: 'T', mode: 'standard', difficulty: 'normal', pistolArmor: false, roundsToWin: 8, seed: 1, ...o });
const run = (sim, sec, cmd) => { for (let i = 0; i < sec * 64; i++) sim.step(typeof cmd === 'function' ? cmd(i) : cmd ?? null); };

// ------------------------------------------------------------------ 地图
if (!shard && want('map')) {
  console.log('\n[地图]');
  const s = new S.GameSim(cfg({ spectate: true }));
  const zones = {};
  for (let i = 0; i < s.nav.h.length; i++) if (s.nav.walkable(i)) { const z = s.level.zoneAt(s.nav.cx(i), s.nav.cz(i)); if (z) (zones[z] ??= i); }
  const need = ['t_spawn', 'ct_spawn', 'a_long', 'a_site', 'mid', 'mid_doors', 'catwalk', 'b_tunnel', 'b_site'];
  check('8 个必备区域 + 中门全部可达', need.every((z) => zones[z] !== undefined), need.filter((z) => zones[z] === undefined).join());
  const len = (p) => { let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i].x - p[i - 1].x, p[i].z - p[i - 1].z); return l; };
  const leg = (name, pts) => {
    let ok = true, total = 0;
    for (let i = 1; i < pts.length; i++) { const p = s.nav.findPath(pts[i - 1].x, pts[i - 1].z, pts[i].x, pts[i].z); if (!p) ok = false; else total += len(p); }
    check(`连通：${name}`, ok, `${total.toFixed(0)}m`);
  };
  const T = { x: 8, z: 42 }, CT = { x: 97, z: 43 }, A = { x: 78, z: 21 }, B = { x: 72, z: 70 };
  leg('T → A大 → A点', [T, { x: 50, z: 10 }, A]);
  leg('T → 中门 → 中路 → CT', [T, { x: 47, z: 40 }, { x: 60, z: 39 }, CT]);
  leg('中路外场 → 猫道 → A点', [{ x: 36, z: 40 }, { x: 60, z: 30 }, A]);
  leg('T → B洞 → B点', [T, { x: 32, z: 63 }, { x: 60, z: 65 }, B]);
  leg('中路 → B小 → B点', [{ x: 60, z: 39 }, { x: 66, z: 50 }, B]);
  leg('中路外场 → 中洞连廊 → B洞', [{ x: 36, z: 40 }, { x: 35.5, z: 52 }, { x: 32, z: 63 }]);
  leg('CT → A点', [CT, A]);
  leg('CT → B后街 → B点', [CT, { x: 93, z: 55 }, B]);
  const spots = [...Object.values(S.ROUTES).flat(), ...Object.values(S.HOLD).flat(), ...Object.values(S.POSTPLANT).flat(), ...Object.values(S.RETAKE).flat(), ...Object.values(S.PLANT_SPOTS).flat(), ...s.level.spawns.T, ...s.level.spawns.CT];
  const bad = spots.filter((p) => !s.nav.walkable(s.nav.idx(p.x, p.z)));
  check('战术点位都站得住人', bad.length === 0, JSON.stringify(bad.map((p) => [p.x, p.z])));
  const badPlant = ['A', 'B'].flatMap((k) => S.PLANT_SPOTS[k].filter((p) => s.level.siteAt(p.x, p.z) !== k));
  check('下包点在包点范围内', badPlant.length === 0);
}

// ------------------------------------------------------------------ 物理：随机乱走不穿墙
if (!shard && want('physics')) {
  console.log('\n[物理]');
  const s = new S.GameSim(cfg({ seed: 7 }));
  run(s, 6.2);
  let inside = 0, oob = 0;
  const me = s.actors[s.homeId];
  const c = S.emptyCmd();
  let seed = 9;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const cells = []; for (let i = 0; i < s.nav.h.length; i++) if (s.nav.walkable(i)) cells.push(i);
  for (let k = 0; k < 400; k++) {
    const i = cells[Math.floor(rnd() * cells.length)];
    me.pos.x = s.nav.cx(i); me.pos.z = s.nav.cz(i); me.pos.y = s.nav.h[i]; me.vel.x = me.vel.y = me.vel.z = 0; me.grounded = true; me.crouch = 0; me.alive = true; me.hp = 100;
    s.round.phase = 'live'; s.round.phaseEnd = s.time + 99;
    c.yaw = rnd() * 6.28;
    for (let j = 0; j < 100; j++) {
      c.f = 1; c.s = rnd() < 0.5 ? 1 : -1; c.jump = rnd() < 0.05; c.crouch = rnd() < 0.1; c.yaw += (rnd() - 0.5) * 0.3;
      me.hp = 100; me.alive = true;
      s.step(c);
      const h = 1.78 - 0.5 * me.crouch;
      if (s.world.overlaps(me.pos.x - 0.315, me.pos.y + 0.03, me.pos.z - 0.315, me.pos.x + 0.315, me.pos.y + h - 0.03, me.pos.z + 0.315)) inside++;
      const t = s.level.tile(me.pos.x, me.pos.z);
      if (!t || (t.solid && me.pos.y < 5) || me.pos.y < -1.2) oob++;
    }
  }
  check('4 万步随机冲撞：从未嵌入墙体', inside === 0, `inside=${inside}`);
  check('4 万步随机冲撞：从未越界', oob === 0, `oob=${oob}`);
}

// ------------------------------------------------------------------ 武器
if (!shard && want('weapons')) {
  console.log('\n[武器]');
  const W = S.WEAPONS;
  const d = (id, part, armor = 0, helmet = false) => S.computeDamage(W[id], part, 0, armor, helmet).hp;
  check('爆头恰为身体两倍', Object.keys(W).filter((k) => k !== 'knife').every((k) => d(k, 'head') === d(k, 'chest') * 2));
  check('五个分区伤害各不相同', new Set(['head', 'chest', 'stomach', 'arm', 'leg'].map((p) => d('ak47', p))).size === 5);
  check('伤害排序 AK > M4 > 沙鹰 > USP/Glock', d('ak47', 'chest') > d('m4a4', 'chest') && d('m4a4', 'chest') > d('deagle', 'chest') && d('deagle', 'chest') > d('usp', 'chest') && d('usp', 'chest') > d('glock', 'chest'));
  check('AWP 任何部位一枪致命（满甲）', ['head', 'chest', 'stomach', 'arm', 'leg'].every((p) => d('awp', p, 100, true) >= 100));
  check('护甲减伤', d('ak47', 'chest', 100, true) < d('ak47', 'chest'));
  check('射速 M4 > AK > 沙鹰 > AWP', W.m4a4.rpm > W.ak47.rpm && W.ak47.rpm > W.deagle.rpm && W.deagle.rpm > W.awp.rpm);
  // 实际扫射 10 发的后坐力
  const spray = (id) => {
    const s = new S.GameSim(cfg({ mode: 'rifle', seed: 3 }));
    s.setLoadout(id, null); run(s, 7.2);
    const me = s.actors[s.homeId]; const c = S.emptyCmd(); c.yaw = me.yaw; c.fire = true;
    let p = 0, sp = 0; while (me.shots < 10) { s.step(c); p = Math.max(p, me.punch.p); sp = Math.max(sp, s.spreadOf(me)); }
    return { p: (p * 57.3).toFixed(1), sp: (sp * 57.3).toFixed(2), n: p };
  };
  const a = spray('ak47'), m = spray('m4a4');
  check('AK 后坐力明显大于 M4', a.n > m.n * 2, `AK 上扬 ${a.p}° 扩散 ${a.sp}° | M4 上扬 ${m.p}° 扩散 ${m.sp}°`);
  // 分区判定
  const body = { pos: { x: 0, y: 0, z: -10 }, yaw: 0.4, crouch: 0 };
  const at = (x, y) => S.rayBody({ x, y, z: 0 }, { x: 0, y: 0, z: -1 }, body, 50)?.part;
  check('射线命中正确分区', at(0, 1.64) === 'head' && at(0, 1.3) === 'chest' && at(0, 0.98) === 'stomach' && at(0.1, 0.4) === 'leg' && at(0, 1.95) === undefined, [at(0, 1.64), at(0, 1.3), at(0, 0.98), at(0.1, 0.4)].join());
}

// ------------------------------------------------------------------ 规则：玩家亲手下包 / 拆包 / 接管
if (!shard && want('rules')) {
  console.log('\n[规则]');
  const s = new S.GameSim(cfg({ seed: 5 }));
  const me = s.actors[s.homeId];
  check('手枪局：全员只有默认手枪、无主武器', s.actors.every((a) => !a.inv.primary && a.inv.secondary.id === S.DEFAULT_PISTOL[a.team] && a.armor === 0));
  run(s, 6.2);
  // 只留玩家与一名 CT，避免干扰
  const cts = s.actors.filter((a) => a.team === 'CT');
  s.actors.forEach((a) => { a.hasBomb = false; });
  me.hasBomb = true; s.bomb.mode = 'carried'; s.bomb.carrier = me.id;
  for (const a of s.actors) if (a !== me && a !== cts[0]) a.alive = false;
  cts[0].pos.x = 97; cts[0].pos.z = 47;
  Object.assign(me.pos, { x: 72, z: 70, y: 0 });
  const c = S.emptyCmd(); c.use = true;
  let t = 0; while (s.bomb.mode === 'carried' && t < 10) { s.step(c); t += 1 / 64; }
  check('玩家在 B 点按住使用键完成下包', s.bomb.mode === 'planted' && s.bomb.site === 'B', `${t.toFixed(1)}s`);
  me.alive = false; // T 全灭但包已下，回合不应结束
  let rounds = s.round.phase; let k = 0;
  while (s.round.phase === 'live' && k++ < 64 * 60) s.step(null);
  check('T 全灭且包已下：回合继续，AI CT 前往拆除并获胜', rounds === 'live' && s.round.winner === 'CT' && s.round.reason === 'defuse', `${s.round.winner}/${s.round.reason}`);
}
if (!shard && want('rules')) {
  const s = new S.GameSim(cfg({ seed: 11 }));
  const me = s.actors[s.homeId]; run(s, 6.2);
  s.actors.forEach((a) => { a.hasBomb = false; }); me.hasBomb = true; s.bomb.carrier = me.id;
  for (const a of s.actors) if (a.team === 'CT' && a.id !== 9) a.alive = false;
  Object.assign(s.actors[9].pos, { x: 97, z: 39 });
  s.actors[9].vel.x = 0;
  Object.assign(me.pos, { x: 78.3, z: 21.5, y: 2 });
  const c = S.emptyCmd(); c.use = true;
  let g = 0; while (s.bomb.mode === 'carried' && g++ < 640) { me.hp = 100; s.step(c); }
  const planted = s.bomb.mode === 'planted';
  s.bomb.explodeAt = s.time + 0.5; const n = s.score.T; run(s, 0.7, null);
  check('C4 爆炸 → T 胜', planted && s.round.winner === 'T' && s.round.reason === 'explosion' && s.score.T === n + 1);
}
if (!shard && want('rules')) {
  const s = new S.GameSim(cfg({ seed: 21 }));
  const me = s.actors[s.homeId]; run(s, 6.2);
  s.actors.forEach((a) => { a.hasBomb = false; }); me.hasBomb = true; s.bomb.mode = 'carried'; s.bomb.carrier = me.id;
  s.kill(me, s.actors[7], 'usp', true);
  check('持包者阵亡 → C4 掉落', s.bomb.mode === 'dropped');
  const mate = s.actors.find((a) => a.team === 'T' && a.alive);
  check('接管存活队友', s.takeOver(mate.id) && s.controlledId === mate.id);
  check('不能接管敌人', !s.takeOver(7));
  let k = 0; while (s.bomb.mode === 'dropped' && k++ < 64 * 20) s.step(null);
  check('其他 T 捡起 C4', s.bomb.mode === 'carried', `carrier=${s.bomb.carrier}`);
  for (let i = 0; i < 64 * 200 && s.round.no === 1; i++) s.step(null);
  check('新回合归还本体', s.controlledId === s.homeId && s.actors[s.homeId].alive);
}

// ------------------------------------------------------------------ 全 AI 对局统计
const N = Number(args.find((a) => /^\d+$/.test(a)) ?? 12);

/** 跑种子 100+i, 100+i+n, … 的对局并返回可累加的计数 */
function playMatches(i, n) {
  const c = {};
  const inc = (k, v = 1) => { c[k] = (c[k] ?? 0) + v; };
  const notes = [];
  for (let g = i; g < N; g += n) {
    const s = new S.GameSim(cfg({ spectate: true, seed: 100 + g, difficulty: ['easy', 'normal', 'hard'][g % 3] }));
    const still = s.actors.map(() => ({ x: 0, z: 0, t: 0 }));
    const t0 = performance.now();
    let guard = 0;
    while (s.round.phase !== 'matchEnd' && guard++ < 64 * 60 * 60) {
      s.step(null);
      inc('ticks');
      if (s.round.phase === 'live') inc('live');
      if (s.tick % 16 === 0) for (const a of s.actors) if (a.alive) {
        if (s.world.overlaps(a.pos.x - 0.31, a.pos.y + 0.03, a.pos.z - 0.31, a.pos.x + 0.31, a.pos.y + 1.2, a.pos.z + 0.31)) inc('embedded');
        const b = s.bots[a.id];
        inc('st.' + b.state); inc('samples');
        const q = still[a.id];
        if (['route', 'hunt', 'retrieve', 'defuse'].includes(b.state) && !b.cmd.use && Math.hypot(q.x - a.pos.x, q.z - a.pos.z) < 0.5) {
          q.t += 0.25;
          if (q.t === 4) { inc('still'); notes.push(`${a.team} ${b.state} @${a.pos.x.toFixed(1)},${a.pos.z.toFixed(1)}`); }
        } else { q.x = a.pos.x; q.z = a.pos.z; q.t = 0; }
      }
      for (const e of s.drain()) {
        if (e.t === 'kill') { inc('kills'); if (e.head) inc('head'); inc('w.' + e.weapon); }
        if (e.t === 'bomb' && e.k === 'planted') { inc('plants'); inc('site.' + s.bomb.site); }
        if (e.t === 'bomb' && e.k === 'drop') inc('drops');
        if (e.t === 'round' && e.k === 'end') { inc('rounds'); inc('win.' + e.winner); inc('why.' + e.reason); }
      }
    }
    inc('ms', performance.now() - t0);
    inc('stuck', s.bots.reduce((k, b) => k + b.stuckCount, 0));
  }
  return { c, notes };
}

if (shard) {
  console.log(JSON.stringify(playMatches(shard[0], shard[1])));
  process.exit(0);
}

if (want('match')) {
  const jobs = Math.max(1, Math.min(N, Number(opt('jobs') ?? availableParallelism() - 1)));
  console.log(`\n[AI 对局] ${N} 场，${jobs} 个进程并行`);
  const parts = await Promise.all(Array.from({ length: jobs }, (_, i) => new Promise((ok, bad) => {
    const p = spawn(process.execPath, [fileURLToPath(import.meta.url), `--shard=${i}/${jobs}`, String(N)], { stdio: ['ignore', 'pipe', 'inherit'] });
    let o = '';
    p.stdout.on('data', (d) => (o += d));
    p.on('close', (code) => (code ? bad(new Error(`分片 ${i} 退出码 ${code}`)) : ok(JSON.parse(o))));
  })));
  const c = {};
  for (const p of parts) for (const k in p.c) c[k] = (c[k] ?? 0) + p.c[k];
  const n = (k) => c[k] ?? 0;
  const group = (pre, f = (v) => v) => Object.fromEntries(Object.keys(c).filter((k) => k.startsWith(pre)).map((k) => [k.slice(pre.length), f(c[k])]));
  console.log(`  回合 ${n('rounds')}  胜场 T ${n('win.T')} / CT ${n('win.CT')}  胜因`, group('why.'));
  console.log(`  下包 ${n('plants')} (A ${n('site.A')} / B ${n('site.B')})  掉包 ${n('drops')}  击杀/回合 ${(n('kills') / n('rounds')).toFixed(1)}  爆头率 ${((n('head') / n('kills')) * 100).toFixed(0)}%  平均时长 ${(n('live') / 64 / n('rounds')).toFixed(0)}s`);
  console.log('  武器击杀', group('w.'));
  console.log('  状态占比', JSON.stringify(group('st.', (v) => ((v / n('samples')) * 100).toFixed(1) + '%')));
  console.log(`  卡顿修正/回合 ${(n('stuck') / n('rounds')).toFixed(2)}  单步均值 ${(n('ms') / n('ticks')).toFixed(3)}ms`);
  check('AI 从未嵌入墙体', !n('embedded'), `${n('embedded')}`);
  check('AI 没有 4 秒以上的原地卡死', !n('still'), parts.flatMap((p) => p.notes).join('; '));
  check('歼灭 / 爆炸 / 拆包三种胜因都出现过', !!n('why.elimination') && !!n('why.explosion') && !!n('why.defuse'));
  const t = n('win.T') / n('rounds');
  check('双方胜率均衡 (30%~70%)', t > 0.3 && t < 0.7, `T ${(t * 100).toFixed(0)}%`);
  check('两个包点都会被进攻', n('site.A') > 0 && n('site.B') > 0);
}
console.log(failed ? `\n${failed} 项未通过` : '\n全部通过');
process.exit(failed ? 1 : 0);

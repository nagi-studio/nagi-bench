/** 无头测试：地图连通性、伤害规则、以及全 AI 对战统计。运行：npm test */
import { Game, RULES, type Mode } from '../src/sim/game';
import { HOLDS, PLANT_SPOTS, ROUTES, SPAWNS, ZONES } from '../src/sim/layout';
import { dist2D, v3, type V3 } from '../src/sim/math';
import { RADIUS } from '../src/sim/actor';

/** 参数：rules | match | pistol | rifle，由 test.mjs 并行启动 */
const part = process.argv[2] ?? 'rules';
let failed = 0;
const check = (name: string, ok: boolean, extra = '') => { if (!ok) failed++; console.log(ok ? '  ok  ' : ' FAIL ', name, extra); };

const g = new Game();
const base = { team: 'T' as const, mode: 'match' as Mode, difficulty: 'normal' as const, pistolArmor: false, pistolHeavy: false };

function rules() {
console.log('— 连通性');
const t0 = SPAWNS.T[0];
const len = (p: V3[] | null) => (p ? p.slice(1).reduce((s, q, i) => s + dist2D(q, p[i]), 0) : NaN);
const pts: [string, V3][] = [
  ...SPAWNS.T.map((p, i) => [`T${i}`, p] as [string, V3]), ...SPAWNS.CT.map((p, i) => [`CT${i}`, p] as [string, V3]),
  ...(['A', 'B', 'M'] as const).flatMap(k => HOLDS[k].map((h, i) => [`hold${k}${i}`, h.pos] as [string, V3])),
  ...(['A', 'B'] as const).flatMap(k => PLANT_SPOTS[k].map((p, i) => [`plant${k}${i}`, p] as [string, V3])),
  ...(['A', 'B'] as const).flatMap(k => Object.entries(ROUTES[k]).flatMap(([n, r]) => r.map((p, i) => [`${n}${i}`, p] as [string, V3]))),
];
for (const [n, p] of pts) {
  const okCell = g.nav.walkable(p.x, p.z), a = g.nav.find(t0, p), b = g.nav.find(p, t0);
  if (!okCell || !a || !b) check(n, false, `walkable=${okCell} to=${!!a} back=${!!b}`);
}
check('所有关键点位可站立且双向可达', failed === 0, `(${pts.length} 个)`);
for (const z of ZONES) {
  let n = 0, r = 0;
  for (let x = z.x0; x < z.x1; x++) for (let y = z.z0; y < z.z1; y++) if (g.nav.walkable(x, y)) { n++; if (g.nav.find(t0, v3(x + 0.5, g.nav.h[y * 96 + x], y + 0.5))) r++; }
  check(`区域 ${z.name}`, n > 0 && n === r, `${r}/${n} 格可达`);
}
const mid = v3(75.5, 0, 38.5);
console.log('  路程(m): T→A', len(g.nav.find(t0, PLANT_SPOTS.A[0])).toFixed(0), 'T→B', len(g.nav.find(t0, PLANT_SPOTS.B[0])).toFixed(0),
  'CT→A', len(g.nav.find(mid, PLANT_SPOTS.A[0])).toFixed(0), 'CT→B', len(g.nav.find(mid, PLANT_SPOTS.B[0])).toFixed(0));

console.log('— 伤害规则');
{
  g.start({ ...base, mode: 'rifle' }); g.phase = 'live';
  const [a, b] = [g.actors[0], g.actors[5]];
  const hit = (group: 'head' | 'chest', armor: number) => { b.hp = 1000; b.alive = true; b.armor = armor; b.helmet = armor > 0; g.damage(b, a, 38 * (group === 'head' ? 2 : 1), group, 'x', false, 0.78); return 1000 - b.hp; };
  const [c0, h0, c1] = [hit('chest', 0), hit('head', 0), hit('chest', 100)];
  check('爆头 = 2× 身体', h0 === 2 * c0, `${c0} / ${h0}`);
  check('护甲减伤', c1 < c0, `${c0} → ${c1}`);
}


console.log('— 回合规则');
{
  const step = (s: Game, sec: number) => { for (let i = 0; i < sec * 64; i++) s.tick(RULES.tick); };
  /** 去掉 AI 干扰的场景：只留指定角色 */
  const scene = () => {
    const s = new Game(); s.start({ ...base, mode: 'pistol' });
    for (const a of s.actors) a.brain.update = () => undefined;
    check('手枪局配置', s.actors.every(a => !a.slots.primary && a.armor === 0 && a.slots.secondary));
    step(s, RULES.freeze + 0.1);
    const ends: string[] = []; s.on(e => { if (e.t === 'end') ends.push(`${e.winner}:${e.reason}`); });
    const me = s.actors[0];
    s.actors.forEach(a => { a.hasBomb = a === me; }); s.bomb.carrier = 0;
    return { s, me, ends };
  };
  const plant = (s: Game) => { const me = s.actors[0]; me.pos = { ...PLANT_SPOTS.A[0] }; me.intent.use = true; step(s, RULES.plant + 0.1); me.intent.use = false; };
  let k = scene(); k.me.intent.use = true; step(k.s, 4); check('点外不能下包', k.s.bomb.mode === 'carried');
  k = scene(); plant(k.s); check('A 点下包', k.s.bomb.mode === 'planted' && k.s.bomb.site === 'A');
  step(k.s, RULES.fuse + 0.1); check('C4 爆炸 → T 胜', k.ends[0] === 'T:bomb', k.ends.join());
  k = scene(); plant(k.s);
  const d = k.s.actors[5]; d.pos = { ...k.s.bomb.pos }; d.intent.use = true; step(k.s, RULES.defuse + 0.1);
  check('拆包 → CT 胜', k.ends[0] === 'CT:defuse', k.ends.join());
  k = scene(); plant(k.s); k.s.actors.slice(0, 5).forEach(a => k.s.damage(a, k.s.actors[5], 999, 'chest', 'x', false)); step(k.s, 1);
  check('下包后 T 全灭，回合继续', k.ends.length === 0);
  k = scene(); k.s.actors.slice(5).forEach(a => k.s.damage(a, k.me, 999, 'chest', 'x', false)); step(k.s, 0.1);
  check('CT 全灭 → T 胜', k.ends[0] === 'T:elim', k.ends.join());
  k = scene(); step(k.s, RULES.round + 0.2); check('超时未下包 → CT 胜', k.ends[0] === 'CT:time', k.ends.join());
  k = scene(); k.s.damage(k.me, k.s.actors[5], 999, 'chest', 'x', false);
  check('持包者阵亡掉包', k.s.bomb.mode === 'dropped');
  const m = k.s.actors[1]; m.pos = { ...k.s.bomb.pos }; step(k.s, 0.1); check('队友拾取', m.hasBomb);
  step(k.s, 1.5); check('阵亡后观战并可接管', k.s.canTakeover && k.s.takeover() && k.s.controlled !== 0 && k.s.me.alive && !k.s.isBot(k.s.me));
}
}

function run(cfg: typeof base & { mode: Mode }, matches: number) {
  const stat = { rounds: 0, T: 0, CT: 0, elim: 0, bomb: 0, defuse: 0, time: 0, plants: 0, drops: 0, picks: 0, kills: 0, heads: 0, stuck: 0, inWall: 0, moving: 0, dur: 0 };
  let ms = 0, ticks = 0;
  for (let m = 0; m < matches; m++) {
    const s = new Game(); s.autopilot = true;
    let liveAt = 0;
    s.on(e => {
      if (e.t === 'live') liveAt = s.time;
      if (e.t === 'end') { stat.rounds++; stat[e.winner]++; stat[e.reason]++; stat.dur += s.time - liveAt; }
      if (e.t === 'planted') stat.plants++;
      if (e.t === 'bombDrop') stat.drops++;
      if (e.t === 'bombPick') stat.picks++;
      if (e.t === 'kill') { stat.kills++; if (e.head) stat.heads++; }
    });
    s.start(cfg);
    const last = s.actors.map(a => ({ p: { ...a.pos }, t: 0, want: 0 }));
    const st = performance.now();
    for (let i = 0; s.phase !== 'over' && i < 64 * 60 * 40; i++) {
      s.tick(RULES.tick); ticks++;
      s.actors.forEach((a, k) => {
        if (!a.alive) return;
        if (!s.world.isFree({ ...a.pos, y: a.pos.y + 0.01 }, RADIUS - 0.02, 1.2)) stat.inWall++;
        const q = last[k];
        if (Math.hypot(a.intent.fwd, a.intent.side) > 0.5 && a.brain.state !== 'engage') q.want++;
        if (i % 192 === 0) {
          if (q.want > 170) { stat.moving++; if (dist2D(a.pos, q.p) < 0.8) { stat.stuck++; if (stat.stuck < 6) console.log('   stuck', a.name, a.brain.state, a.pos); } }
          q.p = { ...a.pos }; q.want = 0;
        }
      });
    }
    ms += performance.now() - st;
  }
  console.log(' ', cfg.mode, cfg.difficulty, JSON.stringify({ ...stat, dur: +(stat.dur / stat.rounds).toFixed(1) }), `每 tick ${(ms / ticks).toFixed(3)}ms`);
  return stat;
}
if (part === 'rules') rules();
else {
  const mode = part as Mode;
  const s = run({ ...base, mode }, 4);
  check(`${mode}: 无人卡进墙体`, s.inWall === 0);
  check(`${mode}: 卡住率 < 1%`, s.stuck / Math.max(1, s.moving) < 0.01, `${s.stuck}/${s.moving}`);
  check(`${mode}: 有下包且双方都能获胜`, s.plants > 0 && s.T > 0 && s.CT > 0);
}
console.log(`[${part}]`, failed ? `${failed} 项失败` : '通过');
process.exit(failed ? 1 : 0);

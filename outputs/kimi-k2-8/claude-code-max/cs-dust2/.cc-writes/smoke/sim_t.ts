// 无头整局模拟：用 three/DOM stub 实例化 Game，快进多个回合，
// 验证 AI 移动/交战/下包/回合流转无异常、坐标无 NaN。

const magic: any = new Proxy(function () {}, {
  get(t, k) {
    if (k === Symbol.toPrimitive) return () => 0;
    if (k === 'then') return undefined;
    return magic;
  },
  set() { return true; },
  apply() { return magic; },
  construct() { return magic; },
});

(globalThis as any).window = {
  innerWidth: 1920,
  innerHeight: 1080,
  devicePixelRatio: 1,
  addEventListener() {},
  removeEventListener() {},
};
(globalThis as any).document = {
  createElement: () => ({ width: 0, height: 0, getContext: () => magic, style: {} }),
  addEventListener() {},
  removeEventListener() {},
  pointerLockElement: null,
};
(globalThis as any).requestAnimationFrame = () => 0;
(globalThis as any).cancelAnimationFrame = () => {};

const { Game } = await import('./src/game/game.ts');
const { hudStore } = await import('./src/game/store.ts');

let pass = 0, fail = 0;
const ok = (c: boolean, m: string) => { if (c) pass++; else { fail++; console.error('FAIL:', m); } };

const game: any = new Game({ addEventListener() {}, removeEventListener() {}, requestPointerLock() {} } as any, 'CT');

const roundEnds: string[] = [];
const origOnRoundEnd = game.round.events.onRoundEnd.bind(game.round.events);
game.round.events.onRoundEnd = (w: any, r: any) => { roundEnds.push(`${w}:${r}`); origOnRoundEnd(w, r); };

// 快进：最多模拟 8 分钟游戏时间
const dt = 1 / 60;
let plantedSeen = false;
let killSeen = false;
let maxT = 480;
let steps = Math.floor(maxT / dt);
let nanFail = false;
let moved = new Set<number>();
const startPos = game.entities.map((e: any) => ({ x: e.pos.x, z: e.pos.z }));

for (let i = 0; i < steps; i++) {
  game.update(dt);
  if (i % 600 === 0) {
    for (const e of game.entities) {
      if (Number.isNaN(e.pos.x) || Number.isNaN(e.pos.y) || Number.isNaN(e.pos.z)) nanFail = true;
    }
  }
  const s = hudStore.get();
  if (s.bombState === 'planted') plantedSeen = true;
  if (s.killfeed.length > 0) killSeen = true;
  if (s.phase === 'matchEnd') break;
}

for (let k = 0; k < game.entities.length; k++) {
  const e = game.entities[k];
  if (Math.hypot(e.pos.x - startPos[k].x, e.pos.z - startPos[k].z) > 5) moved.add(k);
}

const s = hudStore.get();
console.log('rounds played:', s.ctScore + s.tScore, 'score:', s.ctScore, ':', s.tScore);
console.log('round ends:', roundEnds.join(', '));
console.log('entities moved:', moved.size, '/ 10');

ok(!nanFail, '坐标不应出现 NaN');
ok(moved.size >= 8, `至少 8 个实体应发生移动 (${moved.size})`);
ok(roundEnds.length >= 2, `应完成至少 2 个回合 (${roundEnds.length})`);
ok(killSeen, '应发生击杀（AI 交战）');
ok(plantedSeen, '应至少发生一次下包');

// 玩家接管逻辑冒烟：杀死玩家 -> 观战 -> 接管
if (s.phase !== 'matchEnd') {
  const player = game.player;
  game.applyDamage(player, 999, null, 'ak47', false);
  ok(!player.alive, '玩家应死亡');
  for (let i = 0; i < 600; i++) game.update(dt); // 10s：死亡镜头 + 观战
  game.cycleSpectate();
  ok(game.spectateTarget !== null || game.entities.filter((e: any) => e.alive && e.team === player.team).length === 0,
    '应有观战目标');
  if (game.spectateTarget) {
    game.takeover();
    ok(game.player.isPlayer && game.player.alive, '接管后应操控存活 bot');
  }
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail > 0 ? 1 : 0);

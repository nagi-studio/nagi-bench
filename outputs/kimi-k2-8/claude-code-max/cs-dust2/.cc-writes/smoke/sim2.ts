// 场景测试：玩家下包/拆包、CT bot 拆包、C4 掉落拾取、接管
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
(globalThis as any).window = { innerWidth: 1920, innerHeight: 1080, devicePixelRatio: 1, addEventListener() {}, removeEventListener() {} };
(globalThis as any).document = { createElement: () => ({ width: 0, height: 0, getContext: () => magic, style: {} }), addEventListener() {}, removeEventListener() {}, pointerLockElement: null };
(globalThis as any).requestAnimationFrame = () => 0;
(globalThis as any).cancelAnimationFrame = () => {};

const { Game } = await import('./src/game/game.ts');
let pass = 0, fail = 0;
const ok = (c: boolean, m: string) => { if (c) pass++; else { fail++; console.error('FAIL:', m); } };
const dt = 1 / 60;

// ---- 场景1：玩家(T) 下包 -> C4 倒计时 -> 爆炸 T 胜
{
  const game: any = new Game({ addEventListener() {}, removeEventListener() {}, requestPointerLock() {} } as any, 'T');
  // 跳过冻结
  for (let i = 0; i < 200; i++) game.update(dt);
  const p = game.player;
  // 把包给玩家并传送到 A 点
  if (game.bomb.carrier) game.bomb.carrier.hasBomb = false;
  game.bomb.carrier = p;
  p.hasBomb = true;
  p.pos.x = 39; p.pos.z = -9; p.pos.y = 0;
  // 把所有敌人移到远处防止干扰
  for (const e of game.entities) if (e.team === 'CT') { e.pos.x = -50; e.pos.z = -45; }
  game.keys.add('KeyE');
  let planted = false;
  for (let i = 0; i < 60 * 8; i++) {
    game.update(dt);
    p.pos.x = 39; p.pos.z = -9; // 保持不动
    if (game.bomb.planted) { planted = true; break; }
  }
  ok(planted, '玩家应按 E 在 A 点完成下包');
  game.keys.delete('KeyE');
  // 快进到爆炸
  for (let i = 0; i < 60 * 40 && game.round.phase === 'live'; i++) game.update(dt);
  ok(game.round.lastReason === 'bomb_exploded', `炸弹应爆炸 (got ${game.round.lastReason})`);
  ok(game.round.tScore === 1, 'T 应得一分');
}

// ---- 场景2：玩家(CT) 拆包
{
  const game: any = new Game({ addEventListener() {}, removeEventListener() {}, requestPointerLock() {} } as any, 'CT');
  for (let i = 0; i < 200; i++) game.update(dt);
  // 让一个 T bot 直接下包
  const t = game.entities.find((e: any) => e.team === 'T' && !e.isPlayer);
  if (game.bomb.carrier) game.bomb.carrier.hasBomb = false;
  game.bomb.carrier = t; t.hasBomb = true;
  t.pos.x = 39; t.pos.z = -9;
  game.plantBomb(t);
  ok(game.bomb.planted, 'T bot 下包应成功');
  // 玩家拆包
  const p = game.player;
  p.pos.x = 39.5; p.pos.z = -9; p.pos.y = 0;
  for (const e of game.entities) if (e.team === 'T') { e.pos.x = 0; e.pos.z = 48; }
  game.keys.add('KeyE');
  let defused = false;
  for (let i = 0; i < 60 * 10; i++) {
    game.update(dt);
    p.pos.x = 39.5; p.pos.z = -9;
    if (!game.bomb.planted) { defused = true; break; }
  }
  ok(defused, '玩家应按 E 完成拆包');
  ok(game.round.lastReason === 'bomb_defused', `应为拆包胜 (got ${game.round.lastReason})`);
  ok(game.round.ctScore === 1, 'CT 应得一分');
}

// ---- 场景3：CT bot 自主拆包
{
  const game: any = new Game({ addEventListener() {}, removeEventListener() {}, requestPointerLock() {} } as any, 'CT');
  for (let i = 0; i < 200; i++) game.update(dt);
  const t = game.entities.find((e: any) => e.team === 'T' && !e.isPlayer);
  if (game.bomb.carrier) game.bomb.carrier.hasBomb = false;
  game.bomb.carrier = t; t.hasBomb = true;
  t.pos.x = 39; t.pos.z = -9;
  game.plantBomb(t);
  // T 全部撤到远处，CT bot 自由回防；玩家挂机远离
  for (const e of game.entities) if (e.team === 'T') { e.pos.x = 0; e.pos.z = 48; }
  game.player.pos.x = -5; game.player.pos.z = -45;
  let defused = false;
  for (let i = 0; i < 60 * 34; i++) {
    game.update(dt);
    if (!game.bomb.planted) { defused = true; break; }
  }
  ok(defused, 'CT bot 应自主回防并完成拆包');
  ok(game.round.lastReason === 'bomb_defused', `CT bot 拆包胜 (got ${game.round.lastReason})`);
}

// ---- 场景4：C4 掉落与拾取
{
  const game: any = new Game({ addEventListener() {}, removeEventListener() {}, requestPointerLock() {} } as any, 'CT');
  for (let i = 0; i < 200; i++) game.update(dt);
  const carrier = game.bomb.carrier;
  ok(carrier && carrier.hasBomb, '回合开始应有 T 携带 C4');
  // 杀死携带者
  game.applyDamage(carrier, 999, null, 'ak47', false);
  ok(game.bomb.dropped !== null && game.bomb.carrier === null, '携带者死亡后 C4 应掉落');
  // 等待某个 T bot 捡包
  let picked = false;
  for (let i = 0; i < 60 * 40; i++) {
    game.update(dt);
    if (game.bomb.carrier) { picked = true; break; }
  }
  ok(picked, '其他 T bot 应捡起掉落的 C4');
}

// ---- 场景5：歼灭胜负
{
  const game: any = new Game({ addEventListener() {}, removeEventListener() {}, requestPointerLock() {} } as any, 'CT');
  for (let i = 0; i < 200; i++) game.update(dt);
  for (const e of game.entities) if (e.team === 'T') game.applyDamage(e, 999, null, 'ak47', false);
  ok(game.round.ctScore === 1 && game.round.lastReason === 'elimination', 'T 全灭且未下包 CT 应胜');
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail > 0 ? 1 : 0);

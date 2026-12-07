// 诊断2：botFire 调用/命中统计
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
const game: any = new Game({ addEventListener() {}, removeEventListener() {}, requestPointerLock() {} } as any, 'CT');
const dt = 1 / 60;

let fireCalls = 0, fireOk = 0, blocked = 0, cooldownSkip = 0;
const origBotFire = game.botFire.bind(game);
game.botFire = (bot: any, aim: any) => {
  fireCalls++;
  const w = (bot.primary && bot.slot === 'primary') ? bot.primary : bot.secondary;
  if (w.cooldown > 0 || w.reloading > 0 || w.mag <= 0) cooldownSkip++;
  const r = origBotFire(bot, aim);
  if (r) fireOk++; else blocked++;
  return r;
};
let hits = 0;
const origDmg = game.applyDamage.bind(game);
game.applyDamage = (v: any, d: number, a: any, w: string, h: boolean) => { hits++; origDmg(v, d, a, w, h); };

for (let i = 0; i < 60 * 60; i++) game.update(dt);
console.log({ fireCalls, fireOk, blocked, cooldownSkip, hits });
const hp = game.entities.map((e: any) => `${e.name}:${e.hp.toFixed(0)}${e.alive ? '' : '(dead)'}`);
console.log(hp.join(' '));

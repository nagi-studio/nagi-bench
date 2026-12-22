/**
 * 浏览器冒烟测试 + 截图（由 smoke.mjs 启动）。
 * 用手动泵帧替换 requestAnimationFrame：只渲染需要的帧，在无 GPU 的机器上也能快速、确定地运行。
 */
import { createRequire } from 'node:module';
import { createServer, preview } from 'vite';

const { chromium } = createRequire(import.meta.url)(process.env.PW);
const OUT = process.env.OUT, port = +process.argv[2], groups = process.argv.slice(3);
// DEV=1 时走开发服务器，顺带验证 StrictMode 双挂载
const server = process.env.DEV ? await (await createServer({ server: { port } })).listen() : await preview({ preview: { port } });
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
page.setDefaultTimeout(60000);
const errors = [];
let bad = 0;
const check = (n, ok, x = '') => { if (!ok) bad++; console.log(ok ? '  ok  ' : ' FAIL ', n, x); };
page.on('pageerror', e => errors.push(String(e)));
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text().slice(0, 300)); });
await page.addInitScript(() => {
  let q = [], id = 0, t = 0;
  window.requestAnimationFrame = f => { q.push([++id, f]); return id; };
  window.cancelAnimationFrame = i => { q = q.filter(x => x[0] !== i); };
  window.__pump = (n, ms) => { for (let i = 0; i < n; i++) { t += ms; const c = q; q = []; for (const [, f] of c) f(t); } };
});
await page.goto(`http://localhost:${port}/?debug`);
await page.waitForFunction('!!window.__engine', null, { polling: 100 });
const pump = (n = 2, ms = 16) => page.evaluate(([a, b]) => window.__pump(a, b), [n, ms]);
const shot = async (n, frames = 3) => { await pump(frames, 40); await page.screenshot({ path: `${OUT}/${n}.png` }); };
/** 直接推进模拟（不渲染） */
const sim = s => page.evaluate(x => { const g = window.__engine.game; for (let i = 0; i < x * 64; i++) g.tick(1 / 64); }, s);
const setup = async cfg => {
  await page.evaluate(c => { const u = window.__ui; u.set({ settings: { ...u.get().settings, high: true, ...c } }); window.__engine.applySettings(); window.__engine.start(); }, cfg);
  await page.evaluate(() => {
    const g = window.__engine.game;
    for (const a of g.actors) a.brain.update = () => undefined;
    while (g.phase === 'freeze') g.tick(1 / 64);
    window.__ui.set({ showBuy: false, banner: null });
  });
};
const look = (x, y, z, yaw, pitch = 0) => page.evaluate(p => {
  const a = window.__engine.game.me; a.pos = { x: p[0], y: p[1], z: p[2] }; a.prev = { ...a.pos }; a.yaw = p[3]; a.pitch = p[4]; a.vel = { x: 0, y: 0, z: 0 };
}, [x, y, z, yaw, pitch]);
const E = -Math.PI / 2;

const G = {
  async ui() {
    await shot('menu', 1);
    await page.click('text=进入对局');
    await shot('freeze');
    await sim(5.2);
    const st = () => page.evaluate(() => { const g = window.__engine.game, a = g.me; return { x: a.pos.x, z: a.pos.z, yaw: a.yaw, mag: a.weapon.mag, phase: g.phase, bots: g.actors.slice(1).map(b => b.pos.x) }; });
    const a = await st();
    await page.keyboard.down('KeyW'); await page.mouse.move(500, 300); await page.mouse.move(560, 310); await pump(6, 50);
    await page.mouse.down(); await pump(2, 50); await page.mouse.up(); await page.keyboard.up('KeyW');
    const b = await st();
    check('进入 live', a.phase === 'live'); check('WASD 移动', Math.hypot(b.x - a.x, b.z - a.z) > 0.4); check('鼠标转视角', a.yaw !== b.yaw);
    check('左键开火扣弹', b.mag < a.mag, `${a.mag} → ${b.mag}`); check('AI 在行动', b.bots.some((x, i) => Math.abs(x - a.bots[i]) > 0.3));
    await page.keyboard.press('KeyR'); await pump(2, 50); check('换弹', await page.evaluate(() => window.__engine.game.me.reloading));
    await page.keyboard.down('Tab'); await shot('score'); await page.keyboard.up('Tab');
    await page.keyboard.press('KeyP'); await shot('pause'); check('暂停', await page.evaluate(() => window.__ui.get().paused));
    check('音频已启动', await page.evaluate(() => window.__engine.sfx.ctx.state === 'running'));
  },
  async mapA() { await tour(0); },
  async mapB() { await tour(5); },
};
async function tour(from) {
    await setup({ mode: 'rifle' });
    for (const [n, ...p] of [['tspawn', 5, 1.2, 44, -1.0], ['mid', 25, 0, 38, E], ['gate', 47, 0, 38, E], ['cat', 40, 2, 45.5, E], ['long', 14, 0, 62, E],
      ['asite', 69, 1.6, 64, -1.15], ['tunnel', 13, 0, 10.5, E], ['bsite', 57, 0, 20, -1.1], ['ctspawn', 89, 0, 43, 1.0]].slice(from, from ? 9 : 5)) { await look(...p); await shot(`map_${n}`, 1); }
}
Object.assign(G, {
  async people() {
    await setup({ mode: 'rifle' });
    await page.evaluate(() => {
      const g = window.__engine.game, put = (i, x, z, yaw, o = {}) => { const a = g.actors[i]; Object.assign(a, o); a.pos = { x, y: 0, z }; a.prev = { ...a.pos }; a.yaw = yaw; };
      put(1, 29, 37.3, 1.9); put(2, 29.2, 38.6, 1.2); put(5, 29.1, 40, 1.9); put(6, 29.3, 41.2, 1.1);
      put(3, 32, 36.3, 1.6); g.actors[3].intent.crouch = true; put(7, 32, 39.5, 3.0); put(8, 32, 41.4, 1.57);
    });
    await look(25.8, 0, 39.2, E, -0.08); await shot('people', 6);
    await look(27.4, 0, 39.3, E, -0.05); await shot('people_close');
    await page.evaluate(() => { const g = window.__engine.game; g.damage(g.actors[5], g.me, 500, 'head', 'KR-7 热风', true); g.damage(g.actors[2], g.actors[7], 500, 'chest', 'VX-4 翠鸟', false); });
    await sim(1); await shot('people_dead');
  },
  async guns() {
    await setup({ mode: 'rifle' }); await look(25, 0, 38, E);
    for (const w of ['kr7', 'vx4', 'lr90']) {
      await page.evaluate(id => { const g = window.__engine.game; g.phase = 'freeze'; g.phaseEnd = g.time + 99; g.setLoadout(id, 'basilisk'); g.phase = 'live'; g.phaseEnd = g.time + 99; }, w);
      await sim(1.2); await shot(`gun_${w}`);
    }
    await page.evaluate(() => { const e = window.__engine; e.game.setScope(e.game.me, true); }); await shot('gun_scope', 12);
    for (const s of ['secondary', 'melee']) { await page.evaluate(x => { const g = window.__engine.game; g.selectSlot(g.me, x); }, s); await sim(1); await shot(`gun_${s}`); }
    await page.evaluate(() => { const g = window.__engine.game; g.phase = 'freeze'; g.phaseEnd = g.time + 99; g.setLoadout('kr7', 'basilisk'); g.phase = 'live'; g.phaseEnd = g.time + 99; g.me.weapon.mag = 3; g.me.intent.reload = true; });
    await sim(1.0); await shot('gun_reload');
  },
  async bomb() {
    await setup({ mode: 'match', team: 'T' });
    await page.evaluate(() => { const g = window.__engine.game; g.damage(g.me, g.actors[5], 999, 'chest', '测试', false); });
    await shot('deathcam', 1); await sim(1.5);
    await shot('spectate'); await page.keyboard.press('KeyF'); await shot('takeover', 2);
    check('接管队友', await page.evaluate(() => window.__engine.game.controlled !== 0 && window.__engine.game.me.alive));
    await page.evaluate(() => {
      const g = window.__engine.game, p = g.me; g.actors.forEach(a => { a.hasBomb = false; }); p.hasBomb = true;
      g.bomb.mode = 'carried'; g.bomb.carrier = p.id; p.pos = { x: 75.5, y: 1.6, z: 57.5 }; p.prev = { ...p.pos }; p.pitch = -0.3;
    });
    await page.keyboard.down('KeyE'); await pump(8, 100); await shot('planting'); await page.evaluate(() => { window.__engine.game.me.actionT = 2.9; }); await pump(6, 100); await page.keyboard.up('KeyE');
    check('E 键下包', await page.evaluate(() => window.__engine.game.bomb.mode === 'planted'));
    await look(70, 1.6, 62, -0.9, -0.1); await shot('planted');
    await page.evaluate(() => { const g = window.__engine.game; g.bomb.explodeAt = g.time + 0.02; }); await shot('explode', 4);
    check('爆炸 → 攻方得分', await page.evaluate(() => window.__engine.game.score.T === 1));
  },
});
for (const g of groups) { console.log(`— ${g}`); await G[g](); }
check('浏览器控制台无报错', errors.length === 0, errors.slice(0, 5).join('\n'));
await browser.close(); await server.close(); process.exit(bad ? 1 : 0);

// 浏览器冒烟测试 + 截图。用法：node scripts/shots.mjs <url> <outDir> <playwright 模块路径> [场景...]
// 需要本机已有 playwright；仅供开发自检，不是项目依赖。
const [url, out, pwPath, ...only] = process.argv.slice(2);
const pw = await import(pwPath);
const { chromium } = pw.default ?? pw;
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
// 无 GPU 环境下软件渲染很慢：动态场景用小窗口 + 流畅画质，静态截图停掉渲染循环逐张手动渲染
const dynamic = only.includes('play') || only.includes('auto');
const page = await browser.newPage({ viewport: dynamic ? { width: 1000, height: 562 } : { width: 1100, height: 620 } });
if (dynamic) await page.addInitScript(() => localStorage.setItem('saltgate.settings', JSON.stringify({ quality: 'low' })));
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror ' + e.stack));
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ' ' + m.text()); });
const want = (n) => !only.length || only.includes(n);

await page.goto(url + '/?debug');
await page.waitForSelector('.menu');
if (want('menu')) await page.screenshot({ path: out + '/menu.png' });

const views = {
  spawnT: [12, 0, 47, 0.2, -1.4, 0], long: [32, 0, 12, 0, -1.57, 0], siteA: [76, 0, 13, 0, -1.45, 0.02], mid: [33, 0, 43, 0, -1.57, 0],
  gantry: [44, 2.4, 31, 0, -1.6, -0.02], tunnel: [28, 0, 71, 0, -1.57, 0], siteB: [64, 0, 70, 0, -1.6, 0], spawnCT: [86, 0, 52, 0, -0.6, 0],
};
const start = async (label) => {
  await page.click('text=' + label);
  await page.waitForFunction(() => window.__engine && window.__engine.sim);
  if (!dynamic) await page.evaluate(() => { window.__engine.frame = () => {}; });
};

if (Object.keys(views).some(want)) {
  await start('开始对局');
  for (const [n, [x, y, z, , yaw, pitch]] of Object.entries(views)) {
    if (!want(n)) continue;
    await page.evaluate(([x, y, z, yaw, pitch]) => {
      const e = window.__engine, a = e.sim.actors[0];
      e.paused = true; e.hud.set({ paused: false });
      a.pos = { x, y, z }; a.prev = { x, y, z }; e.yaw = yaw; e.pitch = pitch;
      e.publish(); e.render(0.05);
    }, [x, y, z, yaw, pitch]);
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${out}/${n}.png` });
  }
}

if (want('chars') || want('weapons')) {
  if (!Object.keys(views).some(want)) await start('开始对局');
  if (want('chars')) {
    await page.evaluate(() => {
      const e = window.__engine, s = e.sim;
      e.paused = true; e.hud.set({ paused: false });
      const me = s.actors[0];
      me.pos = { x: 24, y: 0, z: 40 }; me.prev = { ...me.pos }; e.yaw = -1.57; e.pitch = -0.06;
      s.actors.slice(1).forEach((a, i) => {
        a.pos = { x: 28.2, y: 0, z: 38.2 + i * 0.62 }; a.prev = { ...a.pos };
        a.yaw = [1.57, 0.4, 2.6, 3.8, 1.57, 0.4, 2.6, 1.57, 1.57][i];
        a.crouching = i === 8; a.vel = { x: i % 3 === 1 ? 4 : 0, y: 0, z: 0 };
        a.slot = i === 3 || i === 7 ? 'secondary' : 'primary';
        if (!a.weapons.primary) a.weapons.primary = { id: a.team === 'atk' ? 'harrow' : 'lancet', ammo: 30, reserve: 90 };
      });
      for (let i = 0; i < 12; i++) e.render(0.05);
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: out + '/chars.png' });
  }
  if (want('weapons')) {
    for (const id of ['harrow', 'lancet', 'longcall', 'minnow', 'hush', 'anvil', 'knife']) {
      await page.evaluate((id) => {
        const e = window.__engine, a = e.sim.actors[0];
        e.paused = true; e.hud.set({ paused: false });
        a.pos = { x: 33, y: 0, z: 40 }; a.prev = { ...a.pos }; e.yaw = -1.57; e.pitch = 0;
        a.weapons.primary = { id, ammo: 5, reserve: 30 }; a.slot = 'primary'; a.drawing = 0;
        e.publish(); e.render(0.05);
      }, id);
      await page.waitForTimeout(150);
      await page.screenshot({ path: `${out}/w_${id}.png`, clip: { x: 520, y: 300, width: 480, height: 420 } });
    }
    await page.evaluate(() => {
      const e = window.__engine, a = e.sim.actors[0];
      a.weapons.primary.id = 'longcall'; a.scope = 1; e.publish(); for (let i = 0; i < 9; i++) e.render(0.05);
    });
    await page.waitForTimeout(300);
    await page.screenshot({ path: out + '/scope.png' });
  }
}

if (want('play')) {
  // 真实键鼠流程：走路、开枪、换弹、换武器、阵亡、接管
  if (!(await page.$('.menu'))) { await page.reload(); await page.waitForSelector('.menu'); }
  await start('开始对局');
  const st = () => page.evaluate(() => {
    const e = window.__engine, s = e.sim, a = s.actors[s.controlledId], w = a.weapons[a.slot];
    return { locked: e.input.locked, fallback: e.input.fallback, paused: e.paused, phase: s.phase, t: +s.time.toFixed(2), x: +a.pos.x.toFixed(2), z: +a.pos.z.toFixed(2), yaw: +e.yaw.toFixed(2), w: w.id, ammo: w.ammo, rel: +a.reloading.toFixed(2), ctl: s.controlledId, audio: e.synth.ctx?.state };
  });
  console.log('start', await st());
  await page.evaluate(() => { const e = window.__engine; e.sim.phaseTime = 0.05; e.sim.actors.forEach((a) => { if (a.team === 'def') a.hp = 9999; }); });
  await page.waitForFunction(() => window.__engine.sim.phase === 'live');
  await page.evaluate(() => { const a = window.__engine.sim.actors[0]; a.pos = { x: 12, y: 0, z: 52 }; });
  await page.keyboard.down('KeyW'); await page.waitForTimeout(1200); await page.keyboard.up('KeyW');
  console.log('walk W', await st());
  await page.mouse.move(640, 360); await page.mouse.move(720, 360, { steps: 4 });
  console.log('mouse', await st());
  for (let i = 0; i < 3; i++) { await page.mouse.down(); await page.waitForTimeout(260); await page.mouse.up(); await page.waitForTimeout(120); }
  console.log('fire', await st());
  await page.screenshot({ path: out + '/play1.png' });
  await page.keyboard.press('KeyR'); await page.waitForTimeout(300);
  console.log('reload', await st());
  await page.keyboard.press('Digit3'); await page.waitForTimeout(300);
  console.log('knife', await st());
  await page.evaluate(() => { const s = window.__engine.sim; s.applyDamage(s.actors[0], s.actors[6], 'hush', 'head', 500, 0, { ...s.actors[0].pos }); });
  await page.waitForFunction(() => window.__engine.hud.get().canTakeOver, null, { timeout: 40000 });
  await page.screenshot({ path: out + '/spec.png' });
  await page.keyboard.press('KeyF'); await page.waitForTimeout(500);
  console.log('takeover', await st());
  await page.screenshot({ path: out + '/takeover.png' });
  // 暂停 → 立刻继续：必须重新获得真正的指针锁定，而不是退化模式
  await page.evaluate(() => document.exitPointerLock());
  await page.click('.overlay >> text=继续');
  await page.waitForFunction(() => !window.__engine.paused, null, { timeout: 8000 });
  console.log('resume', await st());
  // 退出再开局，确认引擎可重复创建销毁
  await page.evaluate(() => document.exitPointerLock());
  await page.click('text=退出对局');
  await page.waitForSelector('.menu');
  console.log('canvas left', await page.evaluate(() => document.querySelectorAll('canvas').length));
  await page.click('text=白闸 · 防守');
  await start('开始对局');
  await page.waitForTimeout(500);
  console.log('second match', await page.evaluate(() => ({ team: window.__engine.sim.actors[0].team, w: window.__engine.sim.actors[0].weapons.secondary.id })));
}

if (want('auto')) {
  if (!(await page.$('.menu'))) { await page.reload(); await page.waitForSelector('.menu'); }
  await start('观看 AI 对战');
  // 用固定步长快进到下包，再截图
  const r = await page.evaluate(() => {
    const e = window.__engine; const seen = {};
    for (let i = 0; i < 20 * 420 && e.sim.phase !== 'planted'; i++) { e.advance(0.05); seen[e.sim.phase] = 1; }
    for (let i = 0; i < 50; i++) e.advance(0.05);
    const t = performance.now(); for (let i = 0; i < 5; i++) e.render(0.016);
    return { seen, phase: e.sim.phase, round: e.sim.round, renderMs: (performance.now() - t) / 5, calls: e.renderer.info.render.calls, tris: e.renderer.info.render.triangles };
  });
  console.log('auto', JSON.stringify(r));
  await page.waitForTimeout(500);
  await page.screenshot({ path: out + '/auto.png' });
  await page.evaluate(() => { const e = window.__engine; const b = e.sim.bomb; if (b.status === 'planted') { b.timer = 0.05; } for (let i = 0; i < 6; i++) e.advance(0.05); });
  await page.waitForTimeout(300);
  await page.screenshot({ path: out + '/boom.png' });
  const m = await page.evaluate(() => { const e = window.__engine; for (let i = 0; i < 20 * 2400 && e.sim.phase !== 'match'; i++) e.advance(0.05); return { phase: e.sim.phase, score: e.sim.score, round: e.sim.round }; });
  console.log('match', JSON.stringify(m));
  await page.waitForTimeout(500);
  await page.screenshot({ path: out + '/match.png' });
}
console.log('errors', errors.length, [...new Set(errors)].slice(0, 8).join('\n'));
await browser.close();
process.exit(errors.some((e) => e.startsWith('pageerror')) ? 1 : 0);

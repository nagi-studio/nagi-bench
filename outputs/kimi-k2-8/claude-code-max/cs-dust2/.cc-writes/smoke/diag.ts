// 诊断：AI 状态分布 / T 与包点距离 / 视野判定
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
const { MAP } = await import('./src/game/map/layout.ts');
const { segmentClear } = await import('./src/game/physics.ts');

const game: any = new Game({ addEventListener() {}, removeEventListener() {}, requestPointerLock() {} } as any, 'CT');
const dt = 1 / 60;

// 直接测试视野：把一个 T bot 和一个 CT bot 面对面放在中门两侧空地
const t = game.entities.find((e: any) => e.team === 'T' && !e.isPlayer);
const c = game.entities.find((e: any) => e.team === 'CT' && !e.isPlayer);
t.pos.x = 0; t.pos.z = 10; t.pos.y = 0; t.yaw = 0; // 朝北
c.pos.x = 0; c.pos.z = -2; c.pos.y = 0; c.yaw = Math.PI; // 朝南
const clear = segmentClear({ x: 0, y: 1.62, z: 10 }, { x: 0, y: 1.25, z: -2 }, game.worldBoxes);
console.log('LOS mid clear:', clear);
const brain = game.brains.get(t.id);
console.log('visibleEnemy from T:', brain.visibleEnemy()?.name ?? 'none');

// 恢复模拟，观察 T bot 行为
game.resetRound();
for (let sec = 0; sec <= 90; sec++) {
  for (let i = 0; i < 60; i++) game.update(dt);
  if (sec % 10 === 0) {
    const ts = game.entities.filter((e: any) => e.team === 'T' && !e.isPlayer);
    const infos = ts.map((e: any) => {
      const b = game.brains.get(e.id);
      const dA = Math.hypot(e.pos.x - 39, e.pos.z + 9).toFixed(0);
      const dB = Math.hypot(e.pos.x + 43, e.pos.z + 10).toFixed(0);
      return `${e.name}[${b['state']}]@(${e.pos.x.toFixed(0)},${e.pos.z.toFixed(0)}) dA=${dA} dB=${dB} path=${b['path'].length} wpIdx=${b['waypointIdx']}/${b['waypoints'].length} hasBomb=${e.hasBomb}`;
    });
    console.log(`t=${sec}s phase=${game.round.phase}`, '\n  ' + infos.join('\n  '));
  }
}

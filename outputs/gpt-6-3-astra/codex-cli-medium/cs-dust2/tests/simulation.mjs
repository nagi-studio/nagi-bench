import assert from "node:assert/strict";
import { createServer } from "vite";
const server = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
try {
  const { Game } = await server.ssrLoadModule("/src/game.ts");
  const { sites, solid, route, clear } =
    await server.ssrLoadModule("/src/map.ts");
  let seed = 601;
  Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const game = (side = "T", pistol = false) =>
    new Game({ side, pistol, primary: 0, eagle: false });
  const sim = (g, n) => {
    for (let j = 0; j < n && !g.reason; j++) g.update(1 / 60);
  };
  const pistol = game("T", true);
  assert.equal(pistol.actors.length, 10);
  for (const a of pistol.actors) {
    assert.ok(!solid(a.x, a.z));
    assert.equal(a.armor, 0);
    assert.equal(a.guns[0], null);
    assert.equal(a.gun.id, a.team === "T" ? 3 : 4);
  }
  for (const p of [
    ...sites,
    { x: 0, z: -26 },
    { x: 0, z: -3 },
    { x: -26, z: 4 },
    { x: 12, z: 5 },
    { x: 24, z: 15 },
  ]) {
    const path = route(pistol.me, p);
    assert.ok(path.length);
    assert.ok(
      path.every((node, i) => clear(i ? path[i - 1] : pistol.me, node, 0.34)),
    );
    assert.deepEqual(path.at(-1), { x: p.x, z: p.z });
  }
  const g = game();
  g.ai = () => {};
  g.shoot(g.me);
  assert.equal(g.me.gun.ammo, 29);
  g.reload(g.me);
  sim(g, 140);
  assert.equal(g.me.gun.ammo, 30);
  g.keys.add("KeyW");
  sim(g, 350);
  assert.ok(g.me.z >= 4.34 && g.me.z < 4.5);
  assert.equal(g.visible(g.me, g.actors[5], false), false);
  g.keys.clear();
  const victim = g.actors[5];
  Object.assign(victim, { x: 0, z: 7, armor: 0 });
  Object.assign(g.me, { x: 0, z: 10, pitch: 0 });
  g.shoot(g.me);
  assert.equal(victim.hp, 24);
  g.me.hp = 0;
  g.take();
  assert.equal(g.me.id, 1);
  const plant = game();
  plant.ai = () => {};
  plant.carrier = plant.me;
  Object.assign(plant.me, { x: 25, z: -11 });
  plant.keys.add("KeyE");
  sim(plant, 182);
  assert.ok(plant.planted);
  plant.actors.slice(0, 5).forEach((a) => (a.hp = 0));
  sim(plant, 2120);
  assert.equal(plant.reason, "C4 已引爆");
  const ct = game("CT");
  ct.ai = () => {};
  ct.planted = true;
  ct.carrier = null;
  ct.bomb = { x: ct.me.x, z: ct.me.z };
  ct.keys.add("KeyE");
  sim(ct, 120);
  ct.keys.clear();
  sim(ct, 1);
  assert.equal(ct.me.progress, 0);
  ct.keys.add("KeyE");
  sim(ct, 305);
  assert.equal(ct.reason, "C4 已拆除");
  const drop = game("CT");
  drop.ai = () => {};
  const carrier = drop.carrier;
  Object.assign(carrier, { x: 0, z: -23, hp: 1 });
  drop.shoot(drop.me);
  assert.equal(drop.carrier, null);
  Object.assign(drop.actors[1], drop.bomb);
  sim(drop, 1);
  assert.equal(drop.carrier, drop.actors[1]);
  for (let round = 1; round <= 2; round++) {
    const auto = game("CT");
    auto.round = round;
    auto.reset();
    auto.me.hp = 0;
    sim(auto, 60 * 147);
    assert.ok(auto.reason && auto.reason !== "回合超时");
    for (const a of auto.actors) assert.ok(!solid(a.x, a.z));
    console.log(auto.target.name, auto.reason, Math.round(auto.time) + "s");
  }
  console.log("Simulation checks passed");
} finally {
  await server.close();
}

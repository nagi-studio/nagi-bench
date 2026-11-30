import { GameEngine } from '../src/game/engine.ts';
import { findPath } from '../src/game/navigation.ts';
import { ROUTES, SPAWNS, BOMB_SITES } from '../src/game/map.ts';

const checks = [
  ['T → A大', SPAWNS.T[0], ROUTES.long[1]],
  ['A大 → A点', ROUTES.long[1], BOMB_SITES.A.center],
  ['T → 中门', SPAWNS.T[0], { x: 0, y: 0, z: 0 }],
  ['中门 → 猫道', { x: 0, y: 0, z: -8 }, ROUTES.cat[2]],
  ['猫道 → A点', ROUTES.cat[2], BOMB_SITES.A.center],
  ['T → B洞', SPAWNS.T[0], ROUTES.tunnels[1]],
  ['B洞 → B点', ROUTES.tunnels[1], BOMB_SITES.B.center],
  ['CT → A点', SPAWNS.CT[0], BOMB_SITES.A.center],
  ['CT → B点', SPAWNS.CT[0], BOMB_SITES.B.center],
];
let failed = false;
for (const [name, from, to] of checks) {
  const path = findPath(from, to);
  console.log(`${path.length ? 'PASS' : 'FAIL'} ${name}: ${path.length} path nodes`);
  if (!path.length) failed = true;
}
const engine = new GameEngine('T', true);
const initial = engine.actors.map((a) => ({ ...a.position }));
let shots = 0;
let rounds = 0;
let plants = 0;
for (let tick = 0; tick < 60 * 150; tick++) {
  engine.update(1 / 60);
  for (const event of engine.drainEvents()) {
    if (event.type === 'shot') shots++;
    if (event.type === 'round') rounds++;
    if (event.type === 'plant' && engine.bomb.planted) plants++;
  }
}
const moved = engine.actors.filter((a, i) => Math.hypot(a.position.x - initial[i].x, a.position.z - initial[i].z) > 3).length;
console.log(JSON.stringify({ shots, rounds, plants, moved, round: engine.round, scoreT: engine.scoreT, scoreCT: engine.scoreCT, actors: engine.actors.map((a) => ({ name: a.name, state: a.ai.state, x: +a.position.x.toFixed(1), z: +a.position.z.toFixed(1), alive: a.alive })) }, null, 2));
if (shots === 0 || rounds === 0 || moved < 5) failed = true;
if (failed) process.exitCode = 1;

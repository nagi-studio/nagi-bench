import assert from 'node:assert/strict';
import { GameEngine } from '../src/game/engine.ts';
import { BOMB_SITES } from '../src/game/map.ts';
import { moveActor, rayWorldDistance } from '../src/game/physics.ts';
import { WEAPONS } from '../src/game/weapons.ts';

function liveEngine(team = 'T') {
  const engine = new GameEngine(team, true);
  for (let i = 0; i < 310; i++) engine.update(1 / 60);
  engine.updateAI = () => {};
  engine.drainEvents();
  return engine;
}

// Weapon and hit-zone invariants.
assert.equal(WEAPONS.ak.damage > WEAPONS.m4.damage, true);
assert.equal(WEAPONS.m4.fireInterval < WEAPONS.ak.fireInterval, true);
assert.equal(WEAPONS.awp.damage >= 100, true);
for (const weapon of Object.values(WEAPONS)) assert.equal(weapon.headMultiplier, 2);
{
  const e = liveEngine();
  const attacker = e.actors[0];
  const victim = e.actors[5];
  e.applyDamage(attacker, victim, 30, 'chest', 1, 'm4');
  assert.equal(victim.health, 70);
  victim.health = 100;
  e.applyDamage(attacker, victim, 30, 'head', 1, 'm4');
  assert.equal(victim.health, 40);
  victim.health = 100; victim.armor = 100;
  e.applyDamage(attacker, victim, 30, 'chest', 0.7, 'm4');
  assert.equal(victim.health > 70, true);
  assert.equal(victim.armor < 100, true);
}

// Solid geometry stops both actors and shots; open mid doors remain traversable.
{
  const d = rayWorldDistance({ x: 10, y: 1.6, z: 7 }, { x: 1, y: 0, z: 0 }, 100);
  assert.ok(Math.abs(d - 10.5) < 0.01, `long wall should intercept ray, got ${d}`);
  const e = liveEngine();
  const actor = e.controlled;
  actor.position = { x: 19, y: 0, z: 7 };
  moveActor(actor, 5, 0);
  assert.ok(actor.position.x <= 20.15, `actor crossed long wall: ${actor.position.x}`);
  actor.position = { x: 0, y: 0, z: 5 };
  moveActor(actor, 0, -7);
  assert.ok(actor.position.z < -1.9, 'open mid doors should be traversable');
}

// Dropped C4 is picked up by a living T.
{
  const e = liveEngine();
  const carrier = e.actors[e.bomb.carrierId];
  const recipient = e.actors.find((a) => a.team === 'T' && a.id !== carrier.id);
  e.kill(e.actors[5], carrier, 'usp', false);
  assert.equal(e.bomb.dropped, true);
  recipient.position = { ...e.bomb.position };
  e.update(1 / 60);
  assert.equal(e.bomb.carrierId, recipient.id);
  assert.equal(e.bomb.dropped, false);
}

// AI carrier plants; AI CT then defuses and wins.
{
  const e = liveEngine();
  const carrier = e.actors.find((a) => a.team === 'T' && !a.isPlayer);
  e.bomb.carrierId = carrier.id;
  carrier.position = { ...BOMB_SITES.A.center };
  carrier.ai.state = 'plant';
  for (let i = 0; i < 220; i++) { carrier.ai.state = 'plant'; carrier.ai.targetId = null; e.update(1 / 60); }
  assert.equal(e.bomb.planted, true, 'AI should plant C4');
  assert.equal(e.bomb.site, 'A');
  const ct = e.actors.find((a) => a.team === 'CT');
  ct.position = { ...e.bomb.position };
  for (let i = 0; i < 330; i++) { ct.ai.state = 'defuse'; ct.ai.targetId = null; e.update(1 / 60); }
  assert.equal(e.phase, 'ended');
  assert.equal(e.winner, 'CT');
  assert.match(e.endReason, /拆除/);
}

// Player plant interaction and post-death bot takeover.
{
  const e = liveEngine('T');
  const player = e.controlled;
  e.bomb.carrierId = player.id;
  player.position = { ...BOMB_SITES.B.center };
  player.velocity.x = 0; player.velocity.z = 0;
  e.input.interact = true;
  for (let i = 0; i < 210; i++) e.update(1 / 60);
  assert.equal(e.bomb.planted, true);
  assert.equal(e.bomb.site, 'B');
  e.input.interact = false;
  e.kill(e.actors[5], player, 'usp', false);
  e.cycleSpectate();
  e.takeover();
  assert.equal(e.controlled.alive, true);
  assert.equal(e.controlled.isPlayer, true);
}

console.log('PASS: weapons, hit zones, armor, occlusion, C4 drop/pickup/plant/defuse, takeover');

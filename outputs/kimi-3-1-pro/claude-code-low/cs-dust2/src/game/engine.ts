import { BOMB_SITES, BOT_NAMES, ROUTES, SPAWNS, bombSiteAt } from './map';
import { findPath } from './navigation';
import { hasLineOfSight, integrateVertical, moveActor, rayWorldDistance, segmentBoxFraction } from './physics';
import type { WorldBox } from './map';
import type {
  Actor, AIState, BombState, GameEvent, GameSnapshot, HitZone, InputState, KillfeedItem,
  PlantAction, Team, Vec3, WeaponId, WeaponSlot,
} from './types';
import { WEAPONS, slotFor } from './weapons';

const EYE_HEIGHT = 1.59;
const PLAYER_SPEED = 5.2;
const BOT_SPEED = 3.75;
const ROUND_TIME = 115;
const FREEZE_TIME = 5;
const BOMB_TIME = 40;
const PLANT_TIME = 3.2;
const DEFUSE_TIME = 5;

const cloneVec = (v: Vec3): Vec3 => ({ x: v.x, y: v.y, z: v.z });
const distance2D = (a: Vec3, b: Vec3) => Math.hypot(a.x - b.x, a.z - b.z);
const angleDelta = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
const forward = (yaw: number): Vec3 => ({ x: -Math.sin(yaw), y: 0, z: -Math.cos(yaw) });

export class GameEngine {
  actors: Actor[] = [];
  bomb: BombState = this.freshBomb();
  phase: GameSnapshot['phase'] = 'freeze';
  round = 0;
  roundTime = ROUND_TIME;
  freezeTime = FREEZE_TIME;
  scoreT = 0;
  scoreCT = 0;
  winner: Team | null = null;
  endReason = '';
  time = 0;
  controlledId = 0;
  spectatedId = 0;
  playerTeam: Team;
  input: InputState = { forward: false, back: false, left: false, right: false, jump: false, fire: false, altFire: false, interact: false, walk: false };
  killfeed: KillfeedItem[] = [];
  events: GameEvent[] = [];
  scoped = false;
  buyOpen = false;
  message = '';
  action: PlantAction | null = null;
  onSnapshot: ((snapshot: GameSnapshot) => void) | null = null;
  private endedAt = 0;
  private notifyClock = 0;
  private eventId = 0;
  private semiReady = true;
  private previousScoped = false;
  private targetSite: 'A' | 'B' = 'A';
  private firstRound: boolean;

  constructor(playerTeam: Team, pistolRound = true) {
    this.playerTeam = playerTeam;
    this.firstRound = pistolRound;
    this.createActors();
    this.startRound();
  }

  private freshBomb(): BombState {
    return {
      carrierId: null, position: { x: 0, y: 0, z: 0 }, dropped: false, planted: false,
      site: null, plantStart: 0, explodeAt: 0, defuseProgress: 0, defuserId: null, nextBeep: 0,
    };
  }

  private createActors() {
    let id = 0;
    for (const team of ['T', 'CT'] as const) {
      for (let i = 0; i < 5; i++) {
        const isPlayer = team === this.playerTeam && i === 0;
        const actor: Actor = {
          id, name: isPlayer ? 'YOU' : BOT_NAMES[team][i], team, isPlayer,
          position: cloneVec(SPAWNS[team][i]), velocity: { x: 0, y: 0, z: 0 },
          yaw: team === 'T' ? 0 : Math.PI, pitch: 0, radius: 0.36, height: 1.8,
          health: 100, armor: 0, alive: true, grounded: true, money: 800,
          kills: 0, deaths: 0, inventory: { melee: 'knife' }, ammo: {}, equipped: 'secondary',
          nextShot: 0, reloadEnd: 0, reloading: false, recoil: 0, footstepClock: 0, deathTime: 0,
          ai: {
            state: 'idle', path: [], pathIndex: 0, nextThink: Math.random() * 0.2,
            nextPath: 0, targetId: null, reactionAt: 0, route: [], routeIndex: 0,
            strafe: Math.random() > 0.5 ? 1 : -1, stuckTime: 0,
            lastPosition: cloneVec(SPAWNS[team][i]), plantBias: Math.random(),
          },
        };
        this.actors.push(actor);
        if (isPlayer) { this.controlledId = id; this.spectatedId = id; }
        id++;
      }
    }
  }

  private startRound() {
    this.round++;
    this.phase = 'freeze';
    this.freezeTime = FREEZE_TIME;
    this.roundTime = ROUND_TIME;
    this.winner = null;
    this.endReason = '';
    this.message = this.round === 1 && this.firstRound ? '手枪局 · 保护队友，控制区域' : '准备阶段 · 按 B 购买装备';
    this.targetSite = Math.random() > 0.48 ? 'A' : 'B';
    this.bomb = this.freshBomb();
    this.action = null;
    this.scoped = false;
    this.buyOpen = false;
    for (const actor of this.actors) {
      const index = actor.id % 5;
      actor.position = cloneVec(SPAWNS[actor.team][index]);
      actor.velocity = { x: 0, y: 0, z: 0 };
      actor.yaw = actor.team === 'T' ? 0 : Math.PI;
      actor.pitch = 0;
      actor.health = 100;
      actor.armor = this.round === 1 && this.firstRound ? 0 : actor.armor > 0 ? Math.max(actor.armor, 50) : 0;
      actor.alive = true;
      actor.reloading = false;
      actor.recoil = 0;
      actor.inventory = { secondary: actor.team === 'T' ? 'glock' : 'usp', melee: 'knife' };
      actor.ammo = {};
      this.giveAmmo(actor, actor.inventory.secondary!);
      actor.equipped = 'secondary';
      actor.ai.path = [];
      actor.ai.pathIndex = 0;
      actor.ai.targetId = null;
      actor.ai.routeIndex = 0;
      actor.ai.route = this.routeFor(actor);
      actor.ai.nextThink = this.time + Math.random() * 0.2;
      actor.ai.nextPath = 0;
      actor.ai.state = 'advance';
      actor.ai.lastPosition = cloneVec(actor.position);
      if (!actor.isPlayer && this.round > 1) this.autoBuy(actor);
    }
    const carriers = this.actors.filter((a) => a.team === 'T');
    const carrier = carriers[Math.floor(Math.random() * carriers.length)];
    this.bomb.carrierId = carrier.id;
    this.bomb.position = cloneVec(carrier.position);
    this.notify();
  }

  private routeFor(actor: Actor): Vec3[] {
    const index = actor.id % 5;
    if (actor.team === 'T') {
      if (this.targetSite === 'B') return [ROUTES.tunnels, ROUTES.mid, ROUTES.tunnels, ROUTES.cat, ROUTES.tunnels][index].map(cloneVec);
      return [ROUTES.long, ROUTES.cat, ROUTES.long, ROUTES.mid, ROUTES.long][index].map(cloneVec);
    }
    return [ROUTES.ctA, ROUTES.ctB, ROUTES.ctMid, ROUTES.ctA, ROUTES.ctB][index].map(cloneVec);
  }

  private giveAmmo(actor: Actor, id: WeaponId) {
    const spec = WEAPONS[id];
    actor.ammo[id] = { mag: spec.magazine, reserve: spec.reserve };
  }

  private autoBuy(actor: Actor) {
    if (actor.money >= 650) { actor.money -= 650; actor.armor = 100; }
    const primary: WeaponId = actor.team === 'T' ? 'ak' : 'm4';
    const useAwp = actor.id % 5 === 3 && actor.money >= WEAPONS.awp.price + 650;
    const choice = useAwp ? 'awp' : primary;
    if (actor.money >= WEAPONS[choice].price) {
      actor.money -= WEAPONS[choice].price;
      actor.inventory.primary = choice;
      this.giveAmmo(actor, choice);
      actor.equipped = 'primary';
    }
  }

  get controlled(): Actor { return this.actors[this.controlledId]; }
  get viewActor(): Actor {
    const controlled = this.controlled;
    if (controlled.alive) return controlled;
    const spectated = this.actors[this.spectatedId];
    return spectated?.alive && spectated.team === this.playerTeam ? spectated : this.firstLivingTeammate() ?? controlled;
  }

  private firstLivingTeammate() {
    return this.actors.find((a) => a.alive && a.team === this.playerTeam);
  }

  rotate(dx: number, dy: number) {
    const actor = this.controlled;
    if (!actor.alive || this.phase !== 'live') return;
    const sensitivity = this.scoped ? 0.00085 : 0.0021;
    actor.yaw -= dx * sensitivity;
    actor.pitch = Math.max(-1.48, Math.min(1.48, actor.pitch - dy * sensitivity));
  }

  update(dt: number) {
    this.time += dt;
    this.notifyClock += dt;
    if (this.phase === 'ended') {
      this.updateEffects(dt);
      if (this.time - this.endedAt >= 5) this.startRound();
      return;
    }
    if (this.phase === 'freeze') {
      this.freezeTime -= dt;
      if (this.freezeTime <= 0) {
        this.phase = 'live';
        this.buyOpen = false;
        this.message = this.bomb.carrierId === this.controlledId ? '你携带 C4 · 前往包点按住 E 安放' : '行动开始';
        this.notify();
      }
      if (this.notifyClock >= 0.1) this.notify();
      return;
    }

    this.roundTime -= dt;
    if (this.roundTime <= 0 && !this.bomb.planted) {
      this.endRound('CT', '时间耗尽 · 炸弹未安放');
      return;
    }
    this.updatePlayer(dt);
    for (const actor of this.actors) {
      if (!actor.alive || actor.isPlayer) continue;
      this.updateAI(actor, dt);
    }
    this.updateActors(dt);
    this.updateBomb(dt);
    this.updateEffects(dt);
    this.checkElimination();
    if (this.notifyClock >= 0.1) this.notify();
  }

  private updateEffects(dt: number) {
    for (const actor of this.actors) {
      actor.recoil = Math.max(0, actor.recoil - dt * 3.4);
      if (actor.reloading && this.time >= actor.reloadEnd) {
        const id = actor.inventory[actor.equipped];
        if (id) {
          const ammo = actor.ammo[id]!;
          const needed = WEAPONS[id].magazine - ammo.mag;
          const moved = Math.min(needed, ammo.reserve);
          ammo.mag += moved;
          ammo.reserve -= moved;
        }
        actor.reloading = false;
      }
    }
    this.killfeed = this.killfeed.filter((k) => this.time - k.time < 6);
  }

  private updatePlayer(dt: number) {
    const actor = this.controlled;
    if (!actor.alive) { this.input.fire = false; this.updateScope(false); return; }
    const f = forward(actor.yaw);
    const right = { x: Math.cos(actor.yaw), z: -Math.sin(actor.yaw) };
    let mx = (this.input.right ? 1 : 0) - (this.input.left ? 1 : 0);
    let mz = (this.input.forward ? 1 : 0) - (this.input.back ? 1 : 0);
    const len = Math.hypot(mx, mz) || 1;
    mx /= len; mz /= len;
    const speed = PLAYER_SPEED * (this.input.walk ? 0.48 : 1) * (this.scoped ? 0.52 : 1);
    actor.velocity.x = (right.x * mx + f.x * mz) * speed;
    actor.velocity.z = (right.z * mx + f.z * mz) * speed;
    moveActor(actor, actor.velocity.x * dt, actor.velocity.z * dt);
    if (this.input.jump && actor.grounded && !this.scoped) {
      actor.velocity.y = 7.1;
      actor.grounded = false;
    }
    this.input.jump = false;
    this.updateScope(this.input.altFire && actor.inventory[actor.equipped] === 'awp');
    if (this.input.fire && (WEAPONS[actor.inventory[actor.equipped]!].automatic || this.semiReady)) {
      this.shoot(actor, false);
      this.semiReady = false;
    }
    if (!this.input.fire) this.semiReady = true;
  }

  private updateScope(value: boolean) {
    this.scoped = value;
    if (value !== this.previousScoped) {
      this.events.push({ type: 'scope', actorId: this.controlledId });
      this.previousScoped = value;
    }
  }

  private updateActors(dt: number) {
    for (const actor of this.actors) {
      if (!actor.alive) continue;
      integrateVertical(actor, dt);
      const horizontalSpeed = Math.hypot(actor.velocity.x, actor.velocity.z);
      if (actor.grounded && horizontalSpeed > 0.6) {
        actor.footstepClock -= dt * horizontalSpeed;
        if (actor.footstepClock <= 0) {
          actor.footstepClock = 2.25;
          this.events.push({ type: 'step', actorId: actor.id, position: cloneVec(actor.position) });
        }
      }
    }
  }

  private setAIState(actor: Actor, state: AIState) { actor.ai.state = state; }

  private updateAI(actor: Actor, dt: number) {
    if (this.time >= actor.ai.nextThink) {
      actor.ai.nextThink = this.time + 0.11 + Math.random() * 0.08;
      const visible = this.findVisibleEnemy(actor);
      if (visible) {
        if (actor.ai.targetId !== visible.id) actor.ai.reactionAt = this.time + 0.22 + Math.random() * 0.42;
        actor.ai.targetId = visible.id;
      } else {
        actor.ai.targetId = null;
      }
    }
    const target = actor.ai.targetId === null ? null : this.actors[actor.ai.targetId];
    if (target?.alive && hasLineOfSight(this.eye(actor), this.eye(target))) {
      this.setAIState(actor, 'engage');
      this.aimAt(actor, { x: target.position.x, y: target.position.y + 1.25, z: target.position.z });
      const d = distance2D(actor.position, target.position);
      const f = forward(actor.yaw);
      const right = { x: Math.cos(actor.yaw), z: -Math.sin(actor.yaw) };
      const advance = d > 20 ? 0.7 : d < 5 ? -0.5 : 0;
      const strafe = d < 28 ? actor.ai.strafe * 0.58 : 0;
      if (Math.random() < dt * 0.8) actor.ai.strafe *= -1;
      actor.velocity.x = (f.x * advance + right.x * strafe) * BOT_SPEED;
      actor.velocity.z = (f.z * advance + right.z * strafe) * BOT_SPEED;
      moveActor(actor, actor.velocity.x * dt, actor.velocity.z * dt);
      if (this.time >= actor.ai.reactionAt) this.shoot(actor, true);
      return;
    }
    actor.ai.targetId = null;
    actor.velocity.x = 0;
    actor.velocity.z = 0;

    let destination: Vec3 | null = null;
    if (this.bomb.planted) {
      destination = this.bomb.position;
      if (actor.team === 'CT' && distance2D(actor.position, this.bomb.position) < 1.75) {
        this.setAIState(actor, 'defuse');
        return;
      }
      this.setAIState(actor, actor.team === 'CT' ? 'defuse' : 'guard');
      if (actor.team === 'T' && distance2D(actor.position, this.bomb.position) < 7) return;
    } else if (this.bomb.dropped && actor.team === 'T') {
      destination = this.bomb.position;
      this.setAIState(actor, 'retrieve');
    } else if (actor.team === 'T' && this.bomb.carrierId === actor.id) {
      const site = BOMB_SITES[this.targetSite];
      destination = cloneVec(site.center);
      if (bombSiteAt(actor.position)) {
        this.setAIState(actor, 'plant');
        return;
      }
      this.setAIState(actor, 'plant');
    } else {
      const route = actor.ai.route;
      if (route.length) {
        destination = route[Math.min(actor.ai.routeIndex, route.length - 1)];
        if (distance2D(actor.position, destination) < 1.4 && actor.ai.routeIndex < route.length - 1) {
          actor.ai.routeIndex++;
          destination = route[actor.ai.routeIndex];
          actor.ai.nextPath = 0;
        }
      }
      this.setAIState(actor, actor.ai.routeIndex >= actor.ai.route.length - 1 ? 'guard' : 'advance');
    }
    if (!destination) return;
    this.navigate(actor, destination, dt);
  }

  private navigate(actor: Actor, destination: Vec3, dt: number) {
    if (this.time >= actor.ai.nextPath || actor.ai.pathIndex >= actor.ai.path.length) {
      actor.ai.path = findPath(actor.position, destination);
      actor.ai.pathIndex = 0;
      actor.ai.nextPath = this.time + 1.1 + Math.random() * 0.45;
    }
    let waypoint = actor.ai.path[actor.ai.pathIndex];
    while (waypoint && distance2D(actor.position, waypoint) < 0.75) {
      actor.ai.pathIndex++;
      waypoint = actor.ai.path[actor.ai.pathIndex];
    }
    if (!waypoint) return;
    const dx = waypoint.x - actor.position.x;
    const dz = waypoint.z - actor.position.z;
    const length = Math.hypot(dx, dz) || 1;
    let vx = dx / length;
    let vz = dz / length;
    // Lightweight local reciprocal-style separation; global routing remains static A*.
    for (const other of this.actors) {
      if (other === actor || !other.alive) continue;
      const d = distance2D(actor.position, other.position);
      if (d > 0.01 && d < 1.15) {
        vx += (actor.position.x - other.position.x) / d * (1.15 - d) * 1.3;
        vz += (actor.position.z - other.position.z) / d * (1.15 - d) * 1.3;
      }
    }
    const vl = Math.hypot(vx, vz) || 1;
    actor.velocity.x = vx / vl * BOT_SPEED;
    actor.velocity.z = vz / vl * BOT_SPEED;
    const desiredYaw = Math.atan2(-actor.velocity.x, -actor.velocity.z);
    actor.yaw += angleDelta(actor.yaw, desiredYaw) * Math.min(1, dt * 9);
    moveActor(actor, actor.velocity.x * dt, actor.velocity.z * dt);
    if (distance2D(actor.position, actor.ai.lastPosition) < 0.025) actor.ai.stuckTime += dt;
    else { actor.ai.stuckTime = 0; actor.ai.lastPosition = cloneVec(actor.position); }
    if (actor.ai.stuckTime > 0.7) {
      actor.ai.nextPath = 0;
      actor.ai.path = [];
      actor.ai.stuckTime = 0;
      actor.position.x += (Math.random() - 0.5) * 0.12;
      actor.position.z += (Math.random() - 0.5) * 0.12;
    }
  }

  private findVisibleEnemy(actor: Actor): Actor | null {
    let best: Actor | null = null;
    let bestDistance = Infinity;
    const f = forward(actor.yaw);
    for (const candidate of this.actors) {
      if (!candidate.alive || candidate.team === actor.team) continue;
      const d = distance2D(actor.position, candidate.position);
      if (d > 62 || d >= bestDistance) continue;
      const dx = (candidate.position.x - actor.position.x) / (d || 1);
      const dz = (candidate.position.z - actor.position.z) / (d || 1);
      if (d > 2.2 && dx * f.x + dz * f.z < 0.05) continue;
      if (!hasLineOfSight(this.eye(actor), { x: candidate.position.x, y: candidate.position.y + 1.25, z: candidate.position.z })) continue;
      best = candidate;
      bestDistance = d;
    }
    return best;
  }

  private aimAt(actor: Actor, point: Vec3) {
    const eye = this.eye(actor);
    const dx = point.x - eye.x;
    const dz = point.z - eye.z;
    actor.yaw = Math.atan2(-dx, -dz);
    actor.pitch = Math.atan2(point.y - eye.y, Math.hypot(dx, dz));
  }

  private eye(actor: Actor): Vec3 { return { x: actor.position.x, y: actor.position.y + EYE_HEIGHT, z: actor.position.z }; }

  private shoot(actor: Actor, ai: boolean) {
    if (this.phase !== 'live' || actor.reloading || this.time < actor.nextShot) return;
    const id = actor.inventory[actor.equipped];
    if (!id) return;
    const spec = WEAPONS[id];
    const ammo = actor.ammo[id];
    if (id !== 'knife') {
      if (!ammo || ammo.mag <= 0) { this.reload(actor); return; }
      ammo.mag--;
    }
    actor.nextShot = this.time + spec.fireInterval * (ai ? 1.05 + Math.random() * 0.22 : 1);
    actor.recoil = Math.min(4, actor.recoil + spec.recoil * 30);
    if (!ai) actor.pitch = Math.min(1.48, actor.pitch + spec.recoil * (0.75 + Math.random() * 0.5));
    const moving = Math.hypot(actor.velocity.x, actor.velocity.z);
    let spread = spec.spread + spec.moveSpread * Math.min(1, moving / PLAYER_SPEED) + actor.recoil * 0.0025;
    if (id === 'awp' && actor.isPlayer && this.scoped) spread = 0.00015;
    if (ai) spread += 0.006 + Math.min(0.017, distanceToNearestEnemy(actor, this.actors) / 3000);
    const cp = Math.cos(actor.pitch);
    const direction = {
      x: -Math.sin(actor.yaw) * cp + (Math.random() - 0.5) * spread,
      y: Math.sin(actor.pitch) + (Math.random() - 0.5) * spread,
      z: -Math.cos(actor.yaw) * cp + (Math.random() - 0.5) * spread,
    };
    const dl = Math.hypot(direction.x, direction.y, direction.z);
    direction.x /= dl; direction.y /= dl; direction.z /= dl;
    const origin = this.eye(actor);
    this.events.push({ type: 'shot', actorId: actor.id, weapon: id, position: cloneVec(origin) });
    const worldDistance = rayWorldDistance(origin, direction, spec.range);
    let closestDistance = worldDistance;
    let victim: Actor | null = null;
    let zone: HitZone | null = null;
    for (const candidate of this.actors) {
      if (!candidate.alive || candidate.id === actor.id) continue;
      const hit = this.rayActor(origin, direction, closestDistance, candidate);
      if (hit && hit.distance < closestDistance) {
        closestDistance = hit.distance;
        victim = candidate;
        zone = hit.zone;
      }
    }
    const impact = {
      x: origin.x + direction.x * closestDistance,
      y: origin.y + direction.y * closestDistance,
      z: origin.z + direction.z * closestDistance,
    };
    if (victim && zone) {
      if (victim.team !== actor.team) this.applyDamage(actor, victim, spec.damage, zone, spec.armorPenetration, id);
    } else {
      this.events.push({ type: 'impact', position: impact, color: '#d8bd8c' });
    }
    if (id !== 'knife' && ammo?.mag === 0 && ammo.reserve > 0 && ai) actor.nextShot = this.time + 0.15;
  }

  private rayActor(origin: Vec3, direction: Vec3, maxDistance: number, actor: Actor): { zone: HitZone; distance: number } | null {
    const p = actor.position;
    const right = { x: Math.cos(actor.yaw), z: -Math.sin(actor.yaw) };
    const zones: { zone: HitZone; center: Vec3; half: Vec3 }[] = [
      { zone: 'head', center: { x: p.x, y: p.y + 1.68, z: p.z }, half: { x: 0.19, y: 0.2, z: 0.19 } },
      { zone: 'chest', center: { x: p.x, y: p.y + 1.3, z: p.z }, half: { x: 0.28, y: 0.24, z: 0.19 } },
      { zone: 'abdomen', center: { x: p.x, y: p.y + 0.96, z: p.z }, half: { x: 0.25, y: 0.17, z: 0.18 } },
      { zone: 'arms', center: { x: p.x + right.x * 0.35, y: p.y + 1.25, z: p.z + right.z * 0.35 }, half: { x: 0.14, y: 0.31, z: 0.14 } },
      { zone: 'arms', center: { x: p.x - right.x * 0.35, y: p.y + 1.25, z: p.z - right.z * 0.35 }, half: { x: 0.14, y: 0.31, z: 0.14 } },
      { zone: 'legs', center: { x: p.x + right.x * 0.14, y: p.y + 0.43, z: p.z + right.z * 0.14 }, half: { x: 0.14, y: 0.43, z: 0.15 } },
      { zone: 'legs', center: { x: p.x - right.x * 0.14, y: p.y + 0.43, z: p.z - right.z * 0.14 }, half: { x: 0.14, y: 0.43, z: 0.15 } },
    ];
    let best: { zone: HitZone; distance: number } | null = null;
    const end = { x: origin.x + direction.x * maxDistance, y: origin.y + direction.y * maxDistance, z: origin.z + direction.z * maxDistance };
    for (const item of zones) {
      const b: WorldBox = {
        id: 'hitbox', kind: 'trim',
        min: { x: item.center.x - item.half.x, y: item.center.y - item.half.y, z: item.center.z - item.half.z },
        max: { x: item.center.x + item.half.x, y: item.center.y + item.half.y, z: item.center.z + item.half.z },
      };
      const t = segmentBoxFraction(origin, end, b);
      if (t !== null && (!best || t * maxDistance < best.distance)) best = { zone: item.zone, distance: t * maxDistance };
    }
    return best;
  }

  private applyDamage(attacker: Actor, victim: Actor, base: number, zone: HitZone, penetration: number, weapon: WeaponId) {
    const multiplier = zone === 'head' ? 2 : zone === 'abdomen' ? 1.1 : zone === 'arms' ? 0.8 : zone === 'legs' ? 0.75 : 1;
    let damage = base * multiplier;
    if (victim.armor > 0 && zone !== 'legs') {
      damage *= 1 - (1 - penetration) * 0.58;
      victim.armor = Math.max(0, victim.armor - base * 0.42);
    }
    victim.health = Math.max(0, victim.health - Math.round(damage));
    this.events.push({ type: 'hit', actorId: attacker.id, position: { x: victim.position.x, y: victim.position.y + 1.2, z: victim.position.z }, headshot: zone === 'head' });
    if (victim.health <= 0) this.kill(attacker, victim, weapon, zone === 'head');
  }

  private kill(killer: Actor, victim: Actor, weapon: WeaponId, headshot: boolean) {
    if (!victim.alive) return;
    victim.alive = false;
    victim.deaths++;
    victim.deathTime = this.time;
    victim.velocity = { x: 0, y: 0, z: 0 };
    killer.kills++;
    killer.money += 300;
    this.killfeed.unshift({ id: this.eventId++, killer: killer.name, killerTeam: killer.team, victim: victim.name, victimTeam: victim.team, weapon: WEAPONS[weapon].shortName, headshot, time: this.time });
    this.events.push({ type: 'kill', actorId: killer.id, headshot });
    if (this.bomb.carrierId === victim.id) {
      this.bomb.carrierId = null;
      this.bomb.dropped = true;
      this.bomb.position = { x: victim.position.x, y: 0.12, z: victim.position.z };
      this.action = null;
      this.message = victim.team === this.playerTeam ? 'C4 已掉落' : '敌方炸弹携带者已阵亡';
    }
    if (victim.id === this.controlledId) {
      this.scoped = false;
      this.spectatedId = this.firstLivingTeammate()?.id ?? victim.id;
      this.message = '你已阵亡 · Q 切换队友 / E 接管';
    }
  }

  reload(actor = this.controlled) {
    if (!actor.alive || actor.reloading || this.phase !== 'live') return;
    const id = actor.inventory[actor.equipped];
    if (!id || id === 'knife') return;
    const ammo = actor.ammo[id]!;
    if (ammo.mag >= WEAPONS[id].magazine || ammo.reserve <= 0) return;
    actor.reloading = true;
    actor.reloadEnd = this.time + WEAPONS[id].reloadTime;
    this.events.push({ type: 'reload', actorId: actor.id, weapon: id });
    if (actor.isPlayer) this.updateScope(false);
    this.notify();
  }

  switchSlot(slot: WeaponSlot) {
    const actor = this.controlled;
    if (!actor.alive || !actor.inventory[slot] || actor.equipped === slot) return;
    actor.equipped = slot;
    actor.reloading = false;
    actor.nextShot = this.time + 0.35;
    this.updateScope(false);
    this.events.push({ type: 'reload', actorId: actor.id, weapon: actor.inventory[slot] });
    this.notify();
  }

  cycleWeapon(direction: number) {
    const slots = (['primary', 'secondary', 'melee'] as const).filter((s) => this.controlled.inventory[s]);
    const current = slots.indexOf(this.controlled.equipped);
    this.switchSlot(slots[(current + direction + slots.length) % slots.length]);
  }

  private updateBomb(dt: number) {
    const carrier = this.bomb.carrierId === null ? null : this.actors[this.bomb.carrierId];
    if (carrier?.alive && !this.bomb.planted) {
      this.bomb.position = { x: carrier.position.x, y: carrier.position.y + 0.65, z: carrier.position.z };
    }
    if (this.bomb.dropped && !this.bomb.planted) {
      for (const actor of this.actors) {
        if (actor.alive && actor.team === 'T' && distance2D(actor.position, this.bomb.position) < 1.25) {
          this.bomb.carrierId = actor.id;
          this.bomb.dropped = false;
          this.message = actor.isPlayer ? '你已拾取 C4' : `${actor.name} 拾取了 C4`;
          break;
        }
      }
    }
    if (this.bomb.planted) {
      if (this.time >= this.bomb.nextBeep) {
        const remaining = this.bomb.explodeAt - this.time;
        this.events.push({ type: 'beep', position: cloneVec(this.bomb.position) });
        this.bomb.nextBeep = this.time + Math.max(0.12, Math.min(1, remaining / 15));
      }
      if (this.time >= this.bomb.explodeAt) {
        this.events.push({ type: 'explosion', position: cloneVec(this.bomb.position) });
        for (const actor of this.actors) {
          if (!actor.alive) continue;
          const d = distance2D(actor.position, this.bomb.position);
          if (d < 20) {
            actor.health = Math.max(0, actor.health - Math.round((1 - d / 20) * 240));
            if (actor.health === 0) this.kill(actor, actor, 'knife', false);
          }
        }
        this.endRound('T', `C4 在 ${this.bomb.site} 点引爆`);
        return;
      }
    }
    this.updateAction(dt);
  }

  private updateAction(dt: number) {
    let actor: Actor | null = null;
    let kind: 'plant' | 'defuse' | null = null;
    if (this.bomb.planted) {
      let best = 1.85;
      for (const candidate of this.actors) {
        if (!candidate.alive || candidate.team !== 'CT') continue;
        const d = distance2D(candidate.position, this.bomb.position);
        const wants = candidate.isPlayer ? this.input.interact : candidate.ai.state === 'defuse' && candidate.ai.targetId === null;
        if (wants && d < best) { best = d; actor = candidate; kind = 'defuse'; }
      }
    } else {
      const c = this.bomb.carrierId === null ? null : this.actors[this.bomb.carrierId];
      if (c?.alive && bombSiteAt(c.position)) {
        const wants = c.isPlayer ? this.input.interact : c.ai.state === 'plant' && c.ai.targetId === null;
        const still = c.isPlayer ? Math.hypot(c.velocity.x, c.velocity.z) < 0.3 : true;
        if (wants && still) { actor = c; kind = 'plant'; }
      }
    }
    if (!actor || !kind) {
      this.action = null;
      this.bomb.defuseProgress = 0;
      this.bomb.defuserId = null;
      return;
    }
    if (!this.action || this.action.actorId !== actor.id || this.action.kind !== kind) {
      this.action = { actorId: actor.id, kind, progress: 0, duration: kind === 'plant' ? PLANT_TIME : DEFUSE_TIME };
      if (kind === 'plant') this.bomb.plantStart = this.time;
      this.events.push({ type: kind, actorId: actor.id, position: cloneVec(this.bomb.position) });
    }
    this.action.progress += dt;
    if (kind === 'defuse') {
      this.bomb.defuseProgress = this.action.progress / DEFUSE_TIME;
      this.bomb.defuserId = actor.id;
    }
    if (this.action.progress < this.action.duration) return;
    if (kind === 'plant') {
      const site = bombSiteAt(actor.position)!;
      this.bomb.planted = true;
      this.bomb.dropped = false;
      this.bomb.carrierId = null;
      this.bomb.site = site;
      this.bomb.position = { x: actor.position.x, y: 0.08, z: actor.position.z };
      this.bomb.explodeAt = this.time + BOMB_TIME;
      this.bomb.nextBeep = this.time;
      this.roundTime = BOMB_TIME;
      this.message = `C4 已安放于 ${site} 点`;
      this.events.push({ type: 'plant', actorId: actor.id, position: cloneVec(this.bomb.position) });
      this.notify();
    } else {
      this.events.push({ type: 'defuse', actorId: actor.id, position: cloneVec(this.bomb.position) });
      this.endRound('CT', `${actor.name} 拆除了 C4`);
    }
    this.action = null;
  }

  private checkElimination() {
    if (this.phase !== 'live') return;
    const aliveT = this.actors.some((a) => a.alive && a.team === 'T');
    const aliveCT = this.actors.some((a) => a.alive && a.team === 'CT');
    if (!aliveCT) this.endRound('T', '敌方阵营已清空');
    else if (!aliveT && !this.bomb.planted) this.endRound('CT', '进攻方已清空');
  }

  private endRound(winner: Team, reason: string) {
    if (this.phase === 'ended') return;
    this.phase = 'ended';
    this.winner = winner;
    this.endReason = reason;
    this.endedAt = this.time;
    this.action = null;
    this.scoped = false;
    if (winner === 'T') this.scoreT++; else this.scoreCT++;
    for (const actor of this.actors) {
      actor.money = Math.min(16000, actor.money + (actor.team === winner ? 3250 : 1900));
      actor.velocity.x = 0; actor.velocity.z = 0;
    }
    this.events.push({ type: 'round' });
    this.notify();
  }

  cycleSpectate() {
    if (this.controlled.alive) return;
    const living = this.actors.filter((a) => a.alive && a.team === this.playerTeam);
    if (!living.length) return;
    const index = living.findIndex((a) => a.id === this.spectatedId);
    this.spectatedId = living[(index + 1) % living.length].id;
    this.notify();
  }

  takeover() {
    if (this.controlled.alive) return;
    const target = this.actors[this.spectatedId];
    if (!target?.alive || target.team !== this.playerTeam) return;
    target.isPlayer = true;
    this.controlled.isPlayer = false;
    this.controlledId = target.id;
    this.message = `已接管 ${target.name}`;
    this.notify();
  }

  toggleBuy() {
    if (this.phase !== 'freeze') return;
    this.buyOpen = !this.buyOpen;
    this.notify();
  }

  buy(id: WeaponId | 'armor') {
    const actor = this.controlled;
    if (this.phase !== 'freeze' || !actor.alive) return;
    if (id === 'armor') {
      if (actor.money >= 650 && actor.armor < 100) { actor.money -= 650; actor.armor = 100; }
    } else {
      const spec = WEAPONS[id];
      if (id === 'knife' || actor.money < spec.price) return;
      if (spec.slot === 'primary' && this.round === 1 && this.firstRound) return;
      actor.money -= spec.price;
      actor.inventory[spec.slot] = id;
      this.giveAmmo(actor, id);
      actor.equipped = spec.slot;
    }
    this.notify();
  }

  getInteraction(): { text: string; progress: number } {
    const actor = this.controlled;
    if (!actor.alive || this.phase !== 'live') return { text: '', progress: 0 };
    if (this.action?.actorId === actor.id) {
      return { text: this.action.kind === 'plant' ? '正在安放 C4' : '正在拆除 C4', progress: this.action.progress / this.action.duration };
    }
    if (this.bomb.planted && actor.team === 'CT' && distance2D(actor.position, this.bomb.position) < 1.85) return { text: '按住 E 拆包', progress: 0 };
    if (!this.bomb.planted && this.bomb.carrierId === actor.id && bombSiteAt(actor.position)) return { text: '按住 E 安放 C4', progress: 0 };
    return { text: '', progress: 0 };
  }

  isVisibleToPlayer(actor: Actor): boolean {
    if (actor.team === this.playerTeam) return true;
    return this.actors.some((friendly) => {
      if (!friendly.alive || friendly.team !== this.playerTeam) return false;
      const d = distance2D(friendly.position, actor.position);
      if (d >= 60) return false;
      const f = forward(friendly.yaw);
      const dot = (actor.position.x - friendly.position.x) / (d || 1) * f.x + (actor.position.z - friendly.position.z) / (d || 1) * f.z;
      return (d < 2.2 || dot > 0.05) && hasLineOfSight(this.eye(friendly), this.eye(actor));
    });
  }

  getSnapshot(): GameSnapshot {
    const view = this.viewActor;
    const id = view.inventory[view.equipped] ?? null;
    const ammo = id ? view.ammo[id] : null;
    const interaction = this.getInteraction();
    return {
      phase: this.phase, round: this.round, roundTime: this.bomb.planted ? Math.max(0, this.bomb.explodeAt - this.time) : Math.max(0, this.roundTime),
      freezeTime: Math.max(0, this.freezeTime), team: this.playerTeam, controlledId: this.controlledId, spectatedId: this.spectatedId,
      scoreT: this.scoreT, scoreCT: this.scoreCT, killfeed: [...this.killfeed], bomb: { ...this.bomb, position: cloneVec(this.bomb.position) },
      winner: this.winner, endReason: this.endReason, paused: false, scoped: this.scoped,
      crosshair: 7 + view.recoil * 4 + Math.hypot(view.velocity.x, view.velocity.z) * 1.2,
      interaction: interaction.text, interactionProgress: interaction.progress, buyOpen: this.buyOpen,
      canBuy: this.phase === 'freeze', message: this.message,
      actors: this.actors.map((a) => ({
        id: a.id, name: a.name, team: a.team, isPlayer: a.isPlayer, alive: a.alive,
        health: a.health, armor: a.armor, kills: a.kills, deaths: a.deaths, money: a.money,
        weapon: a.inventory[a.equipped] ?? null, mag: a.id === view.id ? ammo?.mag ?? 0 : 0,
        reserve: a.id === view.id ? ammo?.reserve ?? 0 : 0, reloading: a.reloading,
        aiState: a.ai.state, hasBomb: this.bomb.carrierId === a.id,
        x: a.position.x, z: a.position.z, yaw: a.yaw, visible: this.isVisibleToPlayer(a),
      })),
    };
  }

  private notify() {
    this.notifyClock = 0;
    this.onSnapshot?.(this.getSnapshot());
  }

  drainEvents(): GameEvent[] {
    const result = this.events;
    this.events = [];
    return result;
  }
}

function distanceToNearestEnemy(actor: Actor, actors: Actor[]) {
  let d = 50;
  for (const other of actors) if (other.alive && other.team !== actor.team) d = Math.min(d, distance2D(actor.position, other.position));
  return d;
}

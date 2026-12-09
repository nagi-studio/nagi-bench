import { BotBrain, SKILLS } from './ai/BotBrain';
import { TeamBrain } from './ai/TeamBrain';
import { DT, PHYSICS, PLAYER } from './config';
import { Character } from './entities/Character';
import type { GameEvent } from './events';
import { CollisionWorld } from './map/Collision';
import { buildMap } from './map/MapBuilder';
import type { BuiltMap } from './map/MapBuilder';
import { NavGrid } from './map/NavGrid';
import { Rng, approach, forwardX, forwardZ, lerp } from './math';
import { RoundManager } from './round/RoundManager';
import { clearEdges, emptyInput } from './types';
import type { Difficulty, HitZone, InputFrame, RoundMode, Team, Vec3, WeaponId } from './types';
import { WEAPONS, defaultPlayerLoadout, makeWeapon, rollLoadout } from './weapons/weapons';
import type { Loadout } from './weapons/weapons';
import { WeaponSystem } from './weapons/WeaponSystem';

export interface GameSettings {
  playerTeam: Team;
  mode: RoundMode;
  difficulty: Difficulty;
  /** Fixed seed for reproducible simulations (tests). */
  seed?: number;
  /** Let a bot drive the player's character too (all-bot matches). */
  autoPilot?: boolean;
  /** Reuse an already built map / collision world / nav grid (they are immutable). */
  world?: SharedWorld;
}

/** Static level data. Building it costs ~80 ms, so matches share one instance. */
export interface SharedWorld {
  map: BuiltMap;
  world: CollisionWorld;
  nav: NavGrid;
}

export function createSharedWorld(): SharedWorld {
  const map = buildMap();
  const world = new CollisionWorld(map.boxes, map.bounds);
  return { map, world, nav: new NavGrid(map, world) };
}

const NAMES: Record<Team, string[]> = {
  t: ['Viktor', 'Kobra', 'Raven', 'Jackal', 'Sable'],
  ct: ['Rook', 'Viper', 'Ghost', 'Maverick', 'Echo'],
};

const eye: Vec3 = { x: 0, y: 0, z: 0 };

/**
 * The whole simulation. Pure logic: no DOM, no three.js. Advance it with `step()` at a
 * fixed 64 Hz and drain `events` from the outside. The renderer, the audio engine and
 * the React HUD are all read-only consumers of this object.
 */
export class Game {
  readonly map: BuiltMap;
  readonly world: CollisionWorld;
  readonly nav: NavGrid;
  readonly characters: Character[] = [];
  readonly bots: BotBrain[] = [];
  readonly teamBrains: Record<Team, TeamBrain>;
  readonly weapons: WeaponSystem;
  readonly round: RoundManager;
  readonly rng: Rng;
  /** Id of the character that belongs to the human player. */
  readonly playerId = 0;
  /** Teammate currently being spectated while the player is dead, -1 otherwise. */
  spectateId = -1;
  tick = 0;
  time = 0;

  /** Outgoing event queue. Subsystems push; outside consumers call `drainEvents()`. */
  events: GameEvent[] = [];
  private eventsSpare: GameEvent[] = [];
  private readonly brains = new Map<number, BotBrain>();
  private readonly playerInput: InputFrame = emptyInput();
  /** Buy-menu choices remembered for later rifle rounds. */
  private playerChoice: Partial<Loadout> = {};

  constructor(readonly settings: GameSettings) {
    this.rng = new Rng(settings.seed ?? ((Date.now() ^ (Math.random() * 0x7fffffff)) >>> 0));
    if (settings.world) {
      this.map = settings.world.map;
      this.world = settings.world.world;
      this.nav = settings.world.nav;
    } else {
      this.map = buildMap();
      this.world = new CollisionWorld(this.map.boxes, this.map.bounds);
      this.nav = new NavGrid(this.map, this.world);
    }

    // Tactical points are authored by hand: pull them onto walkable cells.
    const snap = (p: { x: number; z: number }): void => {
      const v = this.nav.snap(p.x, p.z);
      p.x = v.x;
      p.z = v.z;
    };
    this.map.ctPosts.forEach(snap);
    this.map.tGuards.forEach(snap);
    Object.values(this.map.ctRally).forEach((r) => r.forEach(snap));
    snap(this.map.plantSpots.A);
    snap(this.map.plantSpots.B);
    Object.values(this.map.routes).forEach((r) => r.forEach(snap));

    const mine = settings.playerTeam;
    const theirs: Team = mine === 't' ? 'ct' : 't';
    this.characters.push(new Character(0, '你', mine, true));
    for (let i = 1; i <= 4; i++) this.characters.push(new Character(i, NAMES[mine][i - 1], mine, false));
    for (let i = 5; i <= 9; i++) this.characters.push(new Character(i, NAMES[theirs][i - 5], theirs, false));

    const skill = SKILLS[settings.difficulty];
    for (const c of this.characters) {
      if (c.isPlayerSlot && !settings.autoPilot) continue;
      const brain = new BotBrain(this, c, skill);
      this.bots.push(brain);
      this.brains.set(c.id, brain);
    }
    this.teamBrains = { t: new TeamBrain(this, 't'), ct: new TeamBrain(this, 'ct') };
    this.weapons = new WeaponSystem(this);
    this.round = new RoundManager(this);
    this.round.startRound();
  }

  // ── Events ────────────────────────────────────────────────────────────────
  /** Hand the events produced since the last call to the caller. */
  drainEvents(): GameEvent[] {
    const out = this.events;
    this.events = this.eventsSpare;
    this.eventsSpare = out;
    this.events.length = 0;
    return out;
  }

  /** Loud sound that nearby enemy bots react to. */
  emitNoise(x: number, z: number, radius: number, source: Character): void {
    for (const b of this.bots) {
      if (b.char.team === source.team || !b.char.alive) continue;
      const dx = b.char.pos.x - x;
      const dz = b.char.pos.z - z;
      if (dx * dx + dz * dz < radius * radius) b.hear(x, z);
    }
  }

  // ── Round setup ───────────────────────────────────────────────────────────
  applyLoadout(c: Character): void {
    let lo: Loadout;
    if (c.isPlayerSlot && !this.settings.autoPilot) {
      lo = defaultPlayerLoadout(c.team, this.settings.mode);
      if (this.settings.mode === 'rifle') {
        const ch = this.playerChoice;
        const ok = (id: WeaponId | null | undefined): id is WeaponId =>
          !!id && (WEAPONS[id].team === 'any' || WEAPONS[id].team === c.team) && WEAPONS[id].slot === 'primary';
        const okSecondary = (id: WeaponId | null | undefined): id is WeaponId =>
          !!id && (WEAPONS[id].team === 'any' || WEAPONS[id].team === c.team) && WEAPONS[id].slot === 'secondary';
        if (ok(ch.primary)) lo.primary = ch.primary;
        if (okSecondary(ch.secondary)) lo.secondary = ch.secondary;
      }
    } else {
      lo = rollLoadout(c.team, this.settings.mode, () => this.rng.next());
    }
    c.primary = lo.primary ? makeWeapon(lo.primary) : null;
    c.secondary = makeWeapon(lo.secondary);
    c.armor = lo.armor;
    c.helmet = lo.helmet;
    c.activeSlot = c.preferredSlot();
  }

  onRoundStart(): void {
    for (const c of this.characters) c.controlledByPlayer = c.isPlayerSlot && !this.settings.autoPilot;
    this.spectateId = -1;
    for (const b of this.bots) b.reset();
    this.teamBrains.t.onRoundStart();
    this.teamBrains.ct.onRoundStart();
  }

  restartMatch(): void {
    this.round.restartMatch();
  }

  // ── Player control ────────────────────────────────────────────────────────
  /** Feed the human player's input for the next tick. */
  setPlayerInput(frame: InputFrame): void {
    Object.assign(this.playerInput, frame);
  }

  /** Character the human is driving right now (own, or a taken-over bot). */
  controlled(): Character | null {
    for (const c of this.characters) if (c.controlledByPlayer && c.alive) return c;
    return null;
  }

  /** Character whose eyes the camera should use. */
  viewCharacter(): Character | null {
    const c = this.controlled();
    if (c) return c;
    if (this.spectateId >= 0) {
      const s = this.characters[this.spectateId];
      if (s.alive) return s;
    }
    return null;
  }

  /** True while the player has no living character of their own. */
  get playerDead(): boolean {
    return !this.characters[this.playerId].alive;
  }

  spectateNext(dir = 1): void {
    const me = this.characters[this.playerId];
    if (me.alive || this.controlled()) return;
    const mates = this.characters.filter((c) => c.team === me.team && c.alive);
    if (!mates.length) {
      this.spectateId = -1;
      return;
    }
    const idx = mates.findIndex((c) => c.id === this.spectateId);
    this.spectateId = mates[(idx + dir + mates.length) % mates.length].id;
  }

  /** Take over the bot currently being spectated. */
  takeOver(): boolean {
    const me = this.characters[this.playerId];
    if (me.alive || this.controlled()) return false;
    const s = this.spectateId >= 0 ? this.characters[this.spectateId] : null;
    if (!s || !s.alive || s.team !== me.team) return false;
    s.controlledByPlayer = true;
    this.spectateId = -1;
    this.events.push({ type: 'takeover', id: s.id });
    return true;
  }

  /** Buy menu: replace the weapon in its slot. Only during buy time in rifle rounds. */
  buy(id: WeaponId): boolean {
    const c = this.controlled();
    if (!c || !this.round.canBuy || this.settings.mode !== 'rifle') return false;
    const def = WEAPONS[id];
    if (def.kind === 'knife' || (def.team !== 'any' && def.team !== c.team)) return false;
    if (def.slot === 'primary') c.primary = makeWeapon(id);
    else c.secondary = makeWeapon(id);
    c.activeSlot = def.slot;
    c.pendingSlot = null;
    c.switchTimer = 0;
    c.reloadTimer = 0;
    c.scopeLevel = 0;
    c.scopeResume = 0;
    if (def.slot === 'primary') this.playerChoice.primary = id;
    else this.playerChoice.secondary = id;
    return true;
  }

  private applyPlayerInput(): void {
    const c = this.controlled();
    const inp = this.playerInput;
    if (c) {
      Object.assign(c.input, inp);
    } else if (this.playerDead) {
      if (inp.firePressed) this.spectateNext(1);
      if (inp.usePressed) this.takeOver();
    }
    clearEdges(inp);
  }

  private onPlayerDeath(victim: Character): void {
    victim.controlledByPlayer = false;
    this.spectateId = -1;
    this.spectateNext(1);
  }

  // ── Simulation step ───────────────────────────────────────────────────────
  step(): void {
    if (this.round.phase === 'matchOver') return;
    this.tick++;
    this.time = this.tick * DT;

    this.applyPlayerInput();
    this.teamBrains.t.update(DT);
    this.teamBrains.ct.update(DT);
    for (const b of this.bots) b.think(DT);

    const frozen = this.round.phase !== 'live';
    for (const c of this.characters) {
      c.prevPos.x = c.pos.x;
      c.prevPos.y = c.pos.y;
      c.prevPos.z = c.pos.z;
      c.prevYaw = c.yaw;
      c.prevPitch = c.pitch;
      if (!c.alive) continue;
      if (frozen) {
        c.vel.x = 0;
        c.vel.z = 0;
      } else {
        this.moveCharacter(c, DT);
      }
      this.weapons.update(c, DT, frozen);
    }
    this.separate();
    this.round.update(DT);
    this.updateVisibility();
    this.safetyChecks();
  }

  private moveCharacter(c: Character, dt: number): void {
    const inp = c.input;
    const locked = c.plantProgress > 0 || c.defusing;
    let f = locked ? 0 : inp.forward;
    let r = locked ? 0 : inp.right;
    const il = Math.hypot(f, r);
    if (il > 1) {
      f /= il;
      r /= il;
    }
    const fx = forwardX(c.yaw);
    const fz = forwardZ(c.yaw);
    let wx = fx * f - fz * r;
    let wz = fz * f + fx * r;
    const wl = Math.hypot(wx, wz);
    if (wl > 1e-6) {
      wx /= wl;
      wz /= wl;
    }

    // Crouch: standing back up needs head room.
    let wantCrouch = inp.crouch;
    if (!wantCrouch && c.crouchAmount > 0 && c.height < PLAYER.height - 0.01) {
      if (this.world.overlapsBody(c.pos.x, c.pos.y + c.height, c.pos.z, c.halfWidth - 0.02, PLAYER.height - c.height)) {
        wantCrouch = true;
      }
    }
    c.crouchAmount = approach(c.crouchAmount, wantCrouch ? 1 : 0, dt * 6);
    c.height = lerp(PLAYER.height, PLAYER.crouchHeight, c.crouchAmount);

    let maxSpeed = c.moveSpeed();
    if (inp.walk) maxSpeed *= PHYSICS.walkFactor;
    maxSpeed *= lerp(1, PHYSICS.crouchFactor, c.crouchAmount);

    if (c.onGround) {
      const speed = Math.hypot(c.vel.x, c.vel.z);
      if (speed > 1e-4) {
        const control = Math.max(speed, PHYSICS.stopSpeed);
        const scale = Math.max(0, speed - control * PHYSICS.friction * dt) / speed;
        c.vel.x *= scale;
        c.vel.z *= scale;
      }
      if (wl > 1e-6) this.accelerate(c, wx, wz, maxSpeed, PHYSICS.accelerate, dt);
      if (inp.jump && !locked) {
        c.vel.y = PHYSICS.jumpSpeed;
        c.onGround = false;
        this.events.push({ type: 'jump', id: c.id });
      }
    } else if (wl > 1e-6) {
      this.accelerate(c, wx, wz, Math.min(maxSpeed, PHYSICS.airWishSpeedCap), PHYSICS.airAccelerate, dt);
    }

    c.vel.y -= PHYSICS.gravity * dt;
    const wasOnGround = c.onGround;
    const fallSpeed = -c.vel.y;
    this.world.move(c, c.vel.x * dt, c.vel.z * dt, dt);
    if (!wasOnGround && c.onGround && fallSpeed > 4) this.events.push({ type: 'land', id: c.id, speed: fallSpeed });

    const speed2D = Math.hypot(c.vel.x, c.vel.z);
    c.walkPhase += speed2D * dt * 2.2;
    if (c.onGround && speed2D > 0.5) {
      c.stepDist += speed2D * dt;
      const loud = speed2D > maxSpeed * 0.7 && c.crouchAmount < 0.5;
      if (c.stepDist > (loud ? 2.3 : 1.7)) {
        c.stepDist = 0;
        this.events.push({ type: 'footstep', id: c.id, x: c.pos.x, y: c.pos.y, z: c.pos.z, run: loud });
      }
    }
  }

  private accelerate(c: Character, wx: number, wz: number, wishSpeed: number, accel: number, dt: number): void {
    const current = c.vel.x * wx + c.vel.z * wz;
    const add = wishSpeed - current;
    if (add <= 0) return;
    const a = Math.min(accel * dt * wishSpeed, add);
    c.vel.x += wx * a;
    c.vel.z += wz * a;
  }

  /** Soft character-vs-character collision so bodies do not overlap. */
  private separate(): void {
    const cs = this.characters;
    for (let i = 0; i < cs.length; i++) {
      const a = cs[i];
      if (!a.alive) continue;
      for (let j = i + 1; j < cs.length; j++) {
        const b = cs[j];
        if (!b.alive || Math.abs(a.pos.y - b.pos.y) > 1.6) continue;
        const dx = b.pos.x - a.pos.x;
        const dz = b.pos.z - a.pos.z;
        const d2 = dx * dx + dz * dz;
        if (d2 >= 0.64 || d2 < 1e-8) continue;
        const d = Math.sqrt(d2);
        const push = (0.8 - d) * 0.25;
        const nx = dx / d;
        const nz = dz / d;
        this.world.move(a, -nx * push, -nz * push, 0);
        this.world.move(b, nx * push, nz * push, 0);
      }
    }
  }

  // ── Damage ────────────────────────────────────────────────────────────────
  damage(
    victim: Character,
    attacker: Character | null,
    amount: number,
    zone: HitZone,
    weapon: WeaponId | 'c4',
    wallbang: boolean,
    x: number,
    y: number,
    z: number,
  ): void {
    if (!victim.alive || this.round.phase !== 'live') return;
    let dmg = amount;
    const pen = weapon === 'c4' ? 1 : WEAPONS[weapon].armorPen;
    if (victim.armor > 0 && (zone !== 'head' || victim.helmet)) {
      const through = dmg * pen;
      victim.armor = Math.max(0, victim.armor - (dmg - through) * 0.5);
      dmg = through;
      if (victim.armor <= 0) victim.helmet = false;
    }
    victim.hp -= dmg;
    victim.lastHurtTime = this.time;
    if (attacker) victim.lastHurtBy = attacker.id;
    const killed = victim.hp <= 0;
    this.events.push({
      type: 'hit',
      shooter: attacker ? attacker.id : -1,
      victim: victim.id,
      zone,
      damage: dmg,
      killed,
      x,
      y,
      z,
      wallbang,
    });
    if (killed) {
      this.kill(victim, attacker, weapon, zone === 'head' && weapon !== 'c4' && weapon !== 'knife', wallbang);
    } else if (attacker) {
      this.brains.get(victim.id)?.onHurt(attacker);
    }
  }

  private kill(
    victim: Character,
    attacker: Character | null,
    weapon: WeaponId | 'c4',
    headshot: boolean,
    wallbang: boolean,
  ): void {
    victim.hp = 0;
    victim.alive = false;
    victim.deaths++;
    victim.deathTime = this.time;
    victim.vel.x = victim.vel.y = victim.vel.z = 0;
    victim.scopeLevel = 0;
    victim.scopeResume = 0;
    victim.reloadTimer = 0;
    victim.plantProgress = 0;
    victim.defusing = false;
    victim.punchPitch = victim.punchYaw = 0;
    if (attacker && attacker !== victim) attacker.kills++;
    if (attacker) {
      victim.deathFromX = victim.pos.x - attacker.pos.x;
      victim.deathFromZ = victim.pos.z - attacker.pos.z;
    } else {
      victim.deathFromX = 0;
      victim.deathFromZ = 0;
    }
    this.events.push({ type: 'kill', killer: attacker ? attacker.id : -1, victim: victim.id, weapon, headshot, wallbang });
    if (victim.hasBomb) this.round.dropBomb(victim);
    if (victim.controlledByPlayer || victim.id === this.playerId) this.onPlayerDeath(victim);
  }

  // ── Housekeeping ──────────────────────────────────────────────────────────
  /** Marks which enemies the player's team can currently see (drives the minimap). */
  private updateVisibility(): void {
    if (this.tick % 8 !== 0) return;
    const team = this.characters[this.playerId].team;
    for (const e of this.characters) {
      if (e.team === team || !e.alive) continue;
      let seen = false;
      for (const m of this.characters) {
        if (m.team !== team || !m.alive) continue;
        const dx = e.pos.x - m.pos.x;
        const dz = e.pos.z - m.pos.z;
        const d = Math.hypot(dx, dz);
        if (d > 90) continue;
        const facing = d > 0.01 ? (dx * forwardX(m.yaw) + dz * forwardZ(m.yaw)) / d : 1;
        if (facing < 0.5 && d > 2.5) continue;
        m.eye(eye);
        if (
          !this.world.segmentBlocked(eye.x, eye.y, eye.z, e.pos.x, e.pos.y + e.eyeHeight(), e.pos.z) ||
          !this.world.segmentBlocked(eye.x, eye.y, eye.z, e.pos.x, e.pos.y + 1.0, e.pos.z)
        ) {
          seen = true;
          break;
        }
      }
      if (seen) e.spottedUntil = this.time + 1.5;
    }
  }

  /** Last line of defence: never leave a character inside geometry or below the map. */
  private safetyChecks(): void {
    for (const c of this.characters) {
      if (!c.alive) continue;
      if ((this.tick + c.id * 7) % 32 !== 0) continue;
      if (c.pos.y < -30) {
        const sp = this.map.spawns[c.team][0];
        c.pos.x = sp.x;
        c.pos.y = sp.y;
        c.pos.z = sp.z;
        c.vel.x = c.vel.y = c.vel.z = 0;
        continue;
      }
      const hw = c.halfWidth - 0.03;
      if (!this.world.overlapsBody(c.pos.x, c.pos.y + 0.05, c.pos.z, hw, c.height - 0.1)) continue;
      search: for (let ring = 1; ring <= 6; ring++) {
        const rad = ring * 0.25;
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          const x = c.pos.x + Math.cos(a) * rad;
          const z = c.pos.z + Math.sin(a) * rad;
          const y = this.world.groundAt(x, z, c.pos.y + PLAYER.stepHeight);
          if (y === -Infinity) continue;
          if (!this.world.overlapsBody(x, y + 0.05, z, hw, c.height - 0.1)) {
            c.pos.x = x;
            c.pos.y = y;
            c.pos.z = z;
            break search;
          }
        }
      }
    }
  }
}

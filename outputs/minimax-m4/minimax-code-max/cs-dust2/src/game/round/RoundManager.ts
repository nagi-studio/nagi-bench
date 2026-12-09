import { ROUND } from '../config';
import type { Character } from '../entities/Character';
import type { RoundEndReason } from '../events';
import type { Game } from '../Game';
import { clamp, dist2D, lerp } from '../math';
import type { Phase, SiteId, Team, Vec3 } from '../types';

export type BombState = 'carried' | 'dropped' | 'planted' | 'defused' | 'exploded';

export interface Bomb {
  state: BombState;
  carrierId: number;
  planterId: number;
  pos: Vec3;
  site: SiteId | null;
  /** Seconds until detonation (planted only). */
  timer: number;
  beepTimer: number;
  defuserId: number;
  defuseProgress: number;
  droppedAt: number;
}

/**
 * Round state machine and C4 rules.
 *
 *   freeze → live → over → (next round | matchOver)
 *
 * T wins by eliminating all CTs or by detonating the bomb. CT wins by eliminating all Ts
 * before a plant, by running out the clock, or by defusing.
 */
export class RoundManager {
  phase: Phase = 'freeze';
  round = 0;
  score: Record<Team, number> = { t: 0, ct: 0 };
  /** Countdown shown on the HUD: freeze time, round clock or bomb timer. */
  timeLeft: number = ROUND.freezeTime;
  /** Seconds since the current round started (freeze included). */
  elapsed = 0;
  roundTimeLeft: number = ROUND.roundTime;
  lastWinner: Team | null = null;
  lastReason: RoundEndReason | null = null;
  matchWinner: Team | null = null;
  readonly bomb: Bomb = {
    state: 'carried',
    carrierId: -1,
    planterId: -1,
    pos: { x: 0, y: 0, z: 0 },
    site: null,
    timer: 0,
    beepTimer: 0,
    defuserId: -1,
    defuseProgress: 0,
    droppedAt: 0,
  };

  constructor(private readonly game: Game) {}

  get canBuy(): boolean {
    return this.phase !== 'over' && this.phase !== 'matchOver' && this.elapsed < ROUND.buyTime;
  }

  startRound(): void {
    const g = this.game;
    this.round++;
    this.phase = 'freeze';
    this.timeLeft = ROUND.freezeTime;
    this.roundTimeLeft = ROUND.roundTime;
    this.elapsed = 0;
    this.lastWinner = null;
    this.lastReason = null;

    const ts = g.characters.filter((c) => c.team === 't');
    const carrier = g.rng.pick(ts);
    const b = this.bomb;
    b.state = 'carried';
    b.carrierId = carrier.id;
    b.planterId = -1;
    b.site = null;
    b.timer = 0;
    b.beepTimer = 0;
    b.defuserId = -1;
    b.defuseProgress = 0;

    const slot: Record<Team, number> = { t: 0, ct: 0 };
    for (const c of g.characters) {
      const sp = g.map.spawns[c.team][slot[c.team]++ % 5];
      c.resetForRound(sp.x, sp.y, sp.z, sp.yaw);
      g.applyLoadout(c);
      c.hasBomb = c === carrier;
    }
    g.onRoundStart();
    g.events.push({ type: 'roundStart', round: this.round });
  }

  restartMatch(): void {
    this.score.t = 0;
    this.score.ct = 0;
    this.round = 0;
    this.matchWinner = null;
    this.startRound();
  }

  update(dt: number): void {
    const g = this.game;
    this.elapsed += dt;

    if (this.phase === 'freeze') {
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) {
        this.phase = 'live';
        this.timeLeft = this.roundTimeLeft;
        g.events.push({ type: 'roundLive' });
      }
      return;
    }

    if (this.phase === 'over') {
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) {
        if (this.matchWinner) {
          this.phase = 'matchOver';
          g.events.push({ type: 'matchEnd', winner: this.matchWinner });
        } else {
          this.startRound();
        }
      }
      return;
    }
    if (this.phase !== 'live') return;

    this.roundTimeLeft -= dt;
    this.updateBomb(dt);
    if (this.phase !== 'live') return;
    this.timeLeft = this.bomb.state === 'planted' ? this.bomb.timer : this.roundTimeLeft;

    let aliveT = 0;
    let aliveCT = 0;
    for (const c of g.characters) {
      if (!c.alive) continue;
      if (c.team === 't') aliveT++;
      else aliveCT++;
    }
    if (aliveCT === 0) this.end('t', 'elimination');
    else if (aliveT === 0 && this.bomb.state !== 'planted') this.end('ct', 'elimination');
    else if (this.bomb.state !== 'planted' && this.roundTimeLeft <= 0) this.end('ct', 'time');
  }

  private updateBomb(dt: number): void {
    const g = this.game;
    const b = this.bomb;

    if (b.state === 'carried') {
      const carrier = g.characters[b.carrierId];
      if (carrier && carrier.alive) {
        b.pos.x = carrier.pos.x;
        b.pos.y = carrier.pos.y;
        b.pos.z = carrier.pos.z;
      }
      for (const t of g.characters) {
        if (!t.alive || !t.hasBomb) continue;
        const site = g.map.siteAt(t.pos.x, t.pos.z);
        const wants =
          site !== null && t.onGround && t.pendingSlot === null && (t.input.use || (t.activeSlot === 'c4' && t.input.fire));
        if (wants) {
          if (t.plantProgress === 0) {
            t.plantProgress = 1e-4;
            g.events.push({ type: 'plantStart', id: t.id });
          }
          t.plantProgress += dt;
          if (t.plantProgress >= ROUND.plantTime) this.plant(t, site!);
        } else if (t.plantProgress > 0) {
          t.plantProgress = 0;
          g.events.push({ type: 'plantCancel', id: t.id });
        }
      }
      return;
    }

    if (b.state === 'dropped') {
      if (g.time - b.droppedAt < 0.5) return;
      for (const t of g.characters) {
        if (!t.alive || t.team !== 't') continue;
        if (dist2D(t.pos.x, t.pos.z, b.pos.x, b.pos.z) < ROUND.pickupRange && Math.abs(t.pos.y - b.pos.y) < 1.4) {
          b.state = 'carried';
          b.carrierId = t.id;
          t.hasBomb = true;
          g.events.push({ type: 'bombPickup', id: t.id });
          break;
        }
      }
      return;
    }

    if (b.state === 'planted') {
      b.timer -= dt;
      b.beepTimer -= dt;
      if (b.beepTimer <= 0) {
        const urgency = 1 - clamp(b.timer / ROUND.bombTime, 0, 1);
        b.beepTimer = lerp(1.0, 0.11, urgency);
        g.events.push({ type: 'bombBeep', x: b.pos.x, y: b.pos.y, z: b.pos.z, urgency });
      }
      this.updateDefuse(dt);
      if (this.phase === 'live' && b.timer <= 0) this.explode();
    }
  }

  private plant(t: Character, site: SiteId): void {
    const g = this.game;
    const b = this.bomb;
    b.state = 'planted';
    b.carrierId = -1;
    b.planterId = t.id;
    b.site = site;
    b.pos.x = t.pos.x;
    b.pos.y = t.pos.y;
    b.pos.z = t.pos.z;
    b.timer = ROUND.bombTime;
    b.beepTimer = 0;
    b.defuserId = -1;
    b.defuseProgress = 0;
    t.hasBomb = false;
    t.plantProgress = 0;
    if (t.activeSlot === 'c4') t.activeSlot = t.preferredSlot();
    this.timeLeft = b.timer;
    g.events.push({ type: 'planted', id: t.id, site, x: b.pos.x, y: b.pos.y, z: b.pos.z });
  }

  private updateDefuse(dt: number): void {
    const g = this.game;
    const b = this.bomb;
    let defuser = b.defuserId >= 0 ? g.characters[b.defuserId] : null;
    if (
      defuser &&
      (!defuser.alive ||
        !defuser.input.use ||
        dist2D(defuser.pos.x, defuser.pos.z, b.pos.x, b.pos.z) > ROUND.plantRange + 0.4 ||
        Math.abs(defuser.pos.y - b.pos.y) > 1.5)
    ) {
      defuser.defusing = false;
      b.defuserId = -1;
      b.defuseProgress = 0;
      g.events.push({ type: 'defuseCancel', id: defuser.id });
      defuser = null;
    }
    if (!defuser) {
      for (const c of g.characters) {
        if (!c.alive || c.team !== 'ct' || !c.input.use) continue;
        if (dist2D(c.pos.x, c.pos.z, b.pos.x, b.pos.z) > ROUND.plantRange || Math.abs(c.pos.y - b.pos.y) > 1.5) continue;
        b.defuserId = c.id;
        b.defuseProgress = 0;
        c.defusing = true;
        defuser = c;
        g.events.push({ type: 'defuseStart', id: c.id });
        break;
      }
    }
    if (defuser) {
      b.defuseProgress += dt;
      if (b.defuseProgress >= ROUND.defuseTime) {
        b.state = 'defused';
        defuser.defusing = false;
        b.defuserId = -1;
        g.events.push({ type: 'defused', id: defuser.id });
        this.end('ct', 'defuse');
      }
    }
  }

  private explode(): void {
    const g = this.game;
    const b = this.bomb;
    b.state = 'exploded';
    g.events.push({ type: 'explosion', x: b.pos.x, y: b.pos.y, z: b.pos.z });
    const bx = b.pos.x;
    const by = b.pos.y + 0.4;
    const bz = b.pos.z;
    for (const c of g.characters) {
      if (!c.alive) continue;
      const cy = c.pos.y + 1.0;
      const d = Math.hypot(c.pos.x - bx, cy - by, c.pos.z - bz);
      if (d >= ROUND.bombRadius) continue;
      const blocked = g.world.segmentBlocked(bx, by, bz, c.pos.x, cy, c.pos.z);
      const dmg = ROUND.bombDamage * (1 - d / ROUND.bombRadius) * (blocked ? 0.2 : 1);
      if (dmg > 0.5) g.damage(c, null, dmg, 'chest', 'c4', false, c.pos.x, cy, c.pos.z);
    }
    this.end('t', 'bomb');
  }

  /** Called when the carrier dies. */
  dropBomb(victim: Character): void {
    const g = this.game;
    const b = this.bomb;
    b.state = 'dropped';
    b.carrierId = -1;
    b.pos.x = victim.pos.x;
    b.pos.z = victim.pos.z;
    b.pos.y = g.world.groundAt(victim.pos.x, victim.pos.z, victim.pos.y + 0.3);
    b.droppedAt = g.time;
    victim.hasBomb = false;
    victim.plantProgress = 0;
    g.events.push({ type: 'bombDrop', x: b.pos.x, y: b.pos.y, z: b.pos.z });
  }

  private end(winner: Team, reason: RoundEndReason): void {
    if (this.phase !== 'live') return;
    const g = this.game;
    this.phase = 'over';
    this.timeLeft = ROUND.roundEndDelay;
    this.score[winner]++;
    this.lastWinner = winner;
    this.lastReason = reason;
    if (this.score[winner] >= ROUND.winTarget) this.matchWinner = winner;
    g.events.push({ type: 'roundEnd', winner, reason });
  }
}

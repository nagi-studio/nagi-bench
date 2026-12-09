import type { Game } from '../Game';
import type { TacticalPoint } from '../map/dust2';
import { dist2D } from '../math';
import type { AreaId, SiteId, Team, Vec3 } from '../types';
import type { BotBrain } from './BotBrain';

const clone = (v: Vec3): Vec3 => ({ x: v.x, y: v.y, z: v.z });

/**
 * Team-level tactics. Decides where everybody goes, reacts to the bomb state and to
 * what the team has seen. Individual bots only carry out the task they are given.
 */
export class TeamBrain {
  /** Bomb site the T side is executing on. */
  site: SiteId = 'A';
  private timer = 0;
  private postPlant = false;
  private rotateSite: SiteId | null = null;
  private rotateTimer = 0;
  private grouped = false;
  private retakeSite: SiteId | null = null;
  private retakeTimer = 0;
  private pushed = false;
  private readonly occupied = new Map<string, BotBrain>();

  constructor(
    private readonly game: Game,
    readonly team: Team,
  ) {}

  private squad(): BotBrain[] {
    return this.game.bots.filter((b) => b.char.team === this.team && b.char.alive && !b.char.controlledByPlayer);
  }

  private point(p: TacticalPoint): Vec3 {
    return { x: p.x, y: this.game.map.floorHeight(p.x, p.z), z: p.z };
  }

  private look(p: TacticalPoint): Vec3 | null {
    if (!p.look) return null;
    return { x: p.look[0], y: this.game.map.floorHeight(p.look[0], p.look[1]), z: p.look[1] };
  }

  onRoundStart(): void {
    this.timer = 0;
    this.postPlant = false;
    this.retakeSite = null;
    this.rotateSite = null;
    this.occupied.clear();
    if (this.team === 't') this.planT();
    else this.planCT();
  }

  update(dt: number): void {
    this.timer -= dt;
    if (this.timer > 0) return;
    this.timer = 0.5;
    if (this.game.round.phase !== 'live') return;
    if (this.team === 't') this.updateT();
    else this.updateCT();
  }

  // ── T side ────────────────────────────────────────────────────────────────
  private planT(): void {
    const g = this.game;
    const rng = g.rng;
    const squad = this.squad();
    // Mostly 3-2 splits so both sites are pressured; the occasional five-man rush.
    const strat = rng.pick(['A_SPLIT', 'B_SPLIT', 'A_SPLIT', 'B_SPLIT', 'A_SPLIT', 'B_SPLIT', 'A_LONG', 'B_RUSH', 'MID_A', 'MID_B'] as const);
    this.site = strat === 'B_RUSH' || strat === 'MID_B' || strat === 'B_SPLIT' ? 'B' : 'A';
    const routeOf = (i: number): string => {
      switch (strat) {
        case 'A_SPLIT':
          return i % 2 === 0 ? 'A_LONG' : 'MID_A';
        case 'B_SPLIT':
          return i % 2 === 0 ? 'B_RUSH' : 'MID_B';
        default:
          return strat;
      }
    };
    const guards = rng.shuffle(g.map.tGuards.filter((p) => p.site === this.site));
    squad.forEach((b, i) => {
      const route = g.map.routes[routeOf(i)] ?? null;
      if (b.char.hasBomb) {
        b.setTask({ kind: 'plant', dest: clone(g.map.plantSpots[this.site]), look: null, route, pursue: false });
      } else {
        const p = guards[i % guards.length];
        b.setTask({ kind: 'hold', dest: this.point(p), look: this.look(p), route, pursue: false });
      }
    });
  }

  private updateT(): void {
    const g = this.game;
    const bomb = g.round.bomb;
    const squad = this.squad();
    if (bomb.state === 'dropped') {
      let fetcher: BotBrain | null = null;
      let bd = Infinity;
      for (const b of squad) {
        if (b.task?.kind === 'fetch') return; // somebody is already on it
        const d = dist2D(b.char.pos.x, b.char.pos.z, bomb.pos.x, bomb.pos.z);
        if (d < bd) {
          bd = d;
          fetcher = b;
        }
      }
      fetcher?.setTask({ kind: 'fetch', dest: clone(bomb.pos), look: null, route: null, pursue: false });
    } else if (bomb.state === 'carried') {
      for (const b of squad) {
        if (!b.char.hasBomb || b.task?.kind === 'plant') continue;
        // Short on time: go for whichever site is closer instead of the original plan.
        let site = this.site;
        if (g.round.timeLeft < 30) {
          const a = g.map.plantSpots.A;
          const bb = g.map.plantSpots.B;
          site =
            dist2D(b.char.pos.x, b.char.pos.z, a.x, a.z) < dist2D(b.char.pos.x, b.char.pos.z, bb.x, bb.z) ? 'A' : 'B';
        }
        b.setTask({ kind: 'plant', dest: clone(g.map.plantSpots[site]), look: null, route: b.task?.route ?? null, pursue: false });
      }
    } else if (bomb.state === 'planted') {
      if (bomb.defuserId >= 0) {
        // Someone is on the bomb: everybody collapses on it.
        for (const b of squad) {
          if (b.task?.kind === 'hunt' && dist2D(b.task.dest.x, b.task.dest.z, bomb.pos.x, bomb.pos.z) < 2) continue;
          b.setTask({ kind: 'hunt', dest: clone(bomb.pos), look: clone(bomb.pos), route: null, pursue: true });
        }
      } else if (!this.postPlant) {
        this.postPlant = true;
        const site = bomb.site ?? this.site;
        const spots = g.map.tGuards
          .filter((p) => p.site === site)
          .sort((a, b) => dist2D(a.x, a.z, bomb.pos.x, bomb.pos.z) - dist2D(b.x, b.z, bomb.pos.x, bomb.pos.z));
        squad.forEach((b, i) => {
          const p = spots[i % spots.length];
          b.setTask({ kind: 'hold', dest: this.point(p), look: this.look(p), route: null, pursue: true });
        });
      }
    }
  }

  // ── CT side ───────────────────────────────────────────────────────────────
  private planCT(): void {
    const g = this.game;
    const rng = g.rng;
    const squad = rng.shuffle(this.squad().slice());
    const setup = ['a_long', 'a_short', 'b_tunnels', 'b_doors', 'mid'];
    const chosen = g.map.ctPosts.filter((p) => setup.includes(p.id));
    // With fewer than five bots (a human is playing) thin the setup but keep one per area.
    while (chosen.length > squad.length) {
      const removable = chosen.filter((p) => chosen.filter((q) => (q.site ?? 'MID') === (p.site ?? 'MID')).length > 1);
      chosen.splice(chosen.indexOf(rng.pick(removable)), 1);
    }
    squad.forEach((b, i) => {
      const p = chosen[i];
      this.occupied.set(p.id, b);
      b.postId = p.id;
      b.setTask({ kind: 'hold', dest: this.point(p), look: this.look(p), route: null, pursue: false });
    });
  }

  private updateCT(): void {
    const g = this.game;
    const bomb = g.round.bomb;
    const squad = this.squad();

    if (bomb.state === 'planted') {
      this.retake(squad);
      return;
    }

    // Intelligence: what has the team seen in the last few seconds?
    const count: Record<AreaId, number> = { A: 0, B: 0, MID: 0 };
    let carrierArea: AreaId | null = null;
    const note = (id: number, x: number, z: number): void => {
      const e = g.characters[id];
      const f = g.map.floorAt(x, z);
      if (!e.alive || !f) return;
      count[f.area]++;
      if (e.hasBomb) carrierArea = f.area;
    };
    for (const b of squad) {
      for (const [id, m] of b.memory) if (g.time - m.time <= 4) note(id, m.x, m.z);
    }
    if (g.characters[g.playerId].team === this.team) {
      for (const e of g.characters) if (e.team !== this.team && e.alive && e.spottedUntil > g.time) note(e.id, e.pos.x, e.pos.z);
    }

    const seen = carrierArea as AreaId | null;
    const hot: AreaId | null = seen ?? (count.A >= 2 ? 'A' : count.B >= 2 ? 'B' : null);
    // Sightings in mid alone are not enough to commit to a site.
    if (!hot || hot === 'MID') return;
    const prefix = hot.toLowerCase();
    // Everybody collapses on the hot site except one anchor left behind at the other one.
    const anchors = squad.filter((b) => !b.postId.startsWith(prefix) && !b.postId.startsWith('mid'));
    const anchor = anchors.length > 1 ? anchors[anchors.length - 1] : null;
    const rotators = squad.filter((b) => !b.postId.startsWith(prefix) && b !== anchor);
    if (this.rotateSite !== hot) {
      this.rotateSite = hot;
      this.rotateTimer = 0;
      this.grouped = false;
    }
    if (!this.grouped) {
      // Reinforcements meet up on the CT side first: trickling in one by one is how
      // rounds are lost.
      this.rotateTimer += 0.5;
      const rally = g.map.ctRally[hot];
      let near = 0;
      for (const b of rotators) if (dist2D(b.char.pos.x, b.char.pos.z, rally[0].x, rally[0].z) < 9) near++;
      if (rotators.length <= 1 || near >= Math.min(2, rotators.length) || this.rotateTimer > 7) {
        this.grouped = true;
      } else {
        rotators.forEach((b, i) => {
          const spot = rally[i % rally.length];
          if (b.task?.kind === 'hold' && dist2D(b.task.dest.x, b.task.dest.z, spot.x, spot.z) < 1) return;
          b.setTask({ kind: 'hold', dest: clone(spot), look: clone(g.map.plantSpots[hot]), route: null, pursue: true });
        });
        return;
      }
    }
    for (const b of rotators) {
      const post = g.map.ctPosts.find((p) => p.site === hot && !this.occupied.has(p.id));
      if (!post) break;
      this.occupied.delete(b.postId);
      this.occupied.set(post.id, b);
      b.postId = post.id;
      b.setTask({ kind: 'hold', dest: this.point(post), look: this.look(post), route: null, pursue: false });
    }
  }

  /** Bomb is down: regroup on the CT side of the site, then push in together. */
  private retake(squad: BotBrain[]): void {
    const g = this.game;
    const bomb = g.round.bomb;
    const site = bomb.site ?? 'A';
    if (this.retakeSite !== site) {
      this.retakeSite = site;
      this.retakeTimer = 0;
      this.pushed = false;
    }
    if (!this.pushed) {
      this.retakeTimer += 0.5;
      const rally = g.map.ctRally[site];
      let near = 0;
      for (const b of squad) {
        if (dist2D(b.char.pos.x, b.char.pos.z, rally[0].x, rally[0].z) < 9) near++;
      }
      if (squad.length <= 1 || near >= Math.min(2, squad.length) || this.retakeTimer > 9) {
        this.pushed = true;
      } else {
        squad.forEach((b, i) => {
          const spot = rally[i % rally.length];
          if (b.task?.kind === 'hold' && dist2D(b.task.dest.x, b.task.dest.z, spot.x, spot.z) < 1) return;
          b.setTask({ kind: 'hold', dest: clone(spot), look: clone(bomb.pos), route: null, pursue: true });
        });
        return;
      }
    }
    let defuser: BotBrain | null = null;
    if (bomb.defuserId >= 0) defuser = g.bots.find((b) => b.char.id === bomb.defuserId) ?? null;
    else {
      let bd = Infinity;
      for (const b of squad) {
        const d = dist2D(b.char.pos.x, b.char.pos.z, bomb.pos.x, bomb.pos.z);
        if (d < bd) {
          bd = d;
          defuser = b;
        }
      }
    }
    const posts = g.map.ctPosts.filter((p) => p.site === site);
    let k = 0;
    for (const b of squad) {
      if (b === defuser) {
        if (b.task?.kind !== 'defuse') b.setTask({ kind: 'defuse', dest: clone(bomb.pos), look: null, route: null, pursue: false });
      } else if (b.task?.kind !== 'hunt' || dist2D(b.task.dest.x, b.task.dest.z, bomb.pos.x, bomb.pos.z) > 16) {
        const p = posts[k++ % posts.length];
        b.setTask({ kind: 'hunt', dest: this.point(p), look: clone(bomb.pos), route: null, pursue: true });
      }
    }
  }
}

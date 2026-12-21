import { clamp, dirFromAngles, dist2D, dist3D, lerp, Rng, v3, wrapAngle, yawTo, type V3 } from '../core/math';
import { CollisionWorld } from '../map/collision';
import { Level, type SiteId } from '../map/level';
import { NavGrid } from '../map/nav';
import { Bot } from './ai/bot';
import { HOLD, TeamPlan } from './ai/tactics';
import { CROUCH_H, EYE_CROUCH, EYE_STAND, HALF_W, rayBody, STAND_H } from './hitbox';
import { moveActor, moveHorizontal } from './movement';
import {
  emptyCmd, type Actor, type Bomb, type Cmd, type MatchConfig, type Round, type SimEvent, type Team, type WinReason,
} from './types';
import {
  computeDamage, DEFAULT_PISTOL, DEFAULT_RIFLE, newWeapon, WEAPONS, type HitPart, type Slot, type WeaponId,
} from './weapons';

export const TICK = 1 / 64;
export const TIMES = {
  freeze: 6, round: 115, over: 5.5, bomb: 40, plant: 3.2, defuse: 10, defuseKit: 5,
};
const LOADOUT_WINDOW = 12;
const NAMES: Record<Team, string[]> = {
  T: ['灰鸥', '断缆', '老礁', '火漆', '夜潮'],
  CT: ['灯塔', '石锚', '北舷', '白汐', '罗经'],
};

/**
 * 权威模拟：固定 64Hz，不依赖 DOM / three / React。
 * 渲染层读取 actors / bomb / round 的当前值并在 prev→pos 间插值；一次性事件从 drain() 取走。
 */
export class GameSim {
  readonly level = new Level();
  readonly world = new CollisionWorld(this.level.boxes, this.level.W, this.level.D);
  readonly nav = new NavGrid(this.world, this.level.W, this.level.D, { x: 8.2, z: 42.2, y: 1 });
  readonly rng: Rng;
  readonly plan = new TeamPlan();
  actors: Actor[] = [];
  bots: Bot[] = [];
  bomb: Bomb = GameSim.newBomb();
  round: Round = { no: 0, phase: 'freeze', phaseEnd: 0, pistol: true, winner: null, reason: null };
  score: Record<Team, number> = { T: 0, CT: 0 };
  /** 比赛胜方；平局为 null（仅 matchEnd 有意义） */
  matchWinner: Team | null = null;
  time = 0;
  tick = 0;
  /** 真人的“本体”与当前操控对象（接管 bot 后两者不同） */
  homeId = -1;
  controlledId = -1;
  private events: SimEvent[] = [];
  private vis = new Uint8Array(100);
  private liveAt = 0;

  constructor(readonly cfg: MatchConfig) {
    this.rng = new Rng(cfg.seed);
    let id = 0;
    for (const team of ['T', 'CT'] as Team[])
      for (let i = 0; i < 5; i++) {
        const human = !cfg.spectate && team === cfg.playerTeam && i === 0;
        if (human) this.homeId = id;
        this.actors.push(this.makeActor(id++, human ? '你' : NAMES[team][i], team, i));
      }
    this.bots = this.actors.map((a) => new Bot(this, a, new Rng(cfg.seed * 31 + a.id * 977 + 5)));
    this.startRound();
  }

  private static newBomb(): Bomb {
    return {
      mode: 'none', carrier: -1, pos: v3(), site: null, explodeAt: 0, nextBeep: 0, planter: -1, plantProgress: 0,
      defuser: -1, defuseProgress: 0, noPickupBy: -1, noPickupUntil: 0,
    };
  }

  private makeActor(id: number, name: string, team: Team, variant: number): Actor {
    return {
      id, name, team, variant, alive: true, hp: 100, armor: 0, helmet: false, kit: false,
      pos: v3(), prev: v3(), vel: v3(), yaw: 0, pitch: 0, prevYaw: 0, prevPitch: 0, grounded: true, crouch: 0, airTime: 0, stepDist: 0,
      inv: { primary: null, secondary: null, melee: newWeapon('knife') }, slot: 'secondary', lastSlot: 'melee',
      nextFire: 0, reloadEnd: 0, drawEnd: 0, bloom: 0, punch: { p: 0, y: 0 }, shots: 0, lastShot: -9, scope: 0, rescope: 0, prevAlt: false, prevFire: false,
      hasBomb: false, kills: 0, deaths: 0, assists: 0, damagedBy: new Map(), diedAt: -99, deathDir: 0, spottedUntil: -1,
      prefPrimary: null, prefSecondary: null,
    };
  }

  // ================================================================= 查询
  emit(e: SimEvent) {
    this.events.push(e);
  }
  drain(): SimEvent[] {
    const e = this.events;
    this.events = [];
    return e;
  }
  isHuman(id: number) {
    return id === this.controlledId;
  }
  eyeHeight(a: Actor) {
    return lerp(EYE_STAND, EYE_CROUCH, a.crouch);
  }
  eye(a: Actor): V3 {
    return { x: a.pos.x, y: a.pos.y + this.eyeHeight(a), z: a.pos.z };
  }
  aliveCount(t: Team) {
    let n = 0;
    for (const a of this.actors) if (a.team === t && a.alive) n++;
    return n;
  }
  canSee(a: number, b: number) {
    return this.vis[a * 10 + b] === 1;
  }
  weapon(a: Actor) {
    return a.inv[a.slot]!;
  }
  /** 距某点最近的存活 bot（真人不计入，避免 AI 干等玩家） */
  nearestBot(team: Team, p: V3): number {
    let best = -1;
    let bd = Infinity;
    for (const a of this.actors) {
      if (a.team !== team || !a.alive || this.isHuman(a.id)) continue;
      const d = dist2D(a.pos, p) + Math.abs(a.pos.y - p.y) * 2;
      if (d < bd) {
        bd = d;
        best = a.id;
      }
    }
    return best;
  }
  get canChangeLoadout() {
    if (this.round.pistol || this.homeId < 0) return false;
    const a = this.actors[this.homeId];
    return a.alive && this.controlledId === this.homeId &&
      (this.round.phase === 'freeze' || (this.round.phase === 'live' && this.time - this.liveAt < LOADOUT_WINDOW));
  }

  // ================================================================= 回合流程
  private isPistolRound(no: number) {
    if (this.cfg.mode === 'pistol') return true;
    if (this.cfg.mode === 'rifle') return false;
    return no === 1 || no === this.cfg.roundsToWin; // 上下半场首回合
  }

  private startRound() {
    const r = this.round;
    r.no++;
    if (r.no === this.cfg.roundsToWin) this.swapSides();
    r.phase = 'freeze';
    r.phaseEnd = this.time + TIMES.freeze;
    r.pistol = this.isPistolRound(r.no);
    r.winner = null;
    r.reason = null;
    this.controlledId = this.homeId;
    this.bomb = GameSim.newBomb();
    this.vis.fill(0);

    const slots = {
      T: this.rng.shuffle(this.level.spawns.T.slice()),
      CT: this.rng.shuffle(this.level.spawns.CT.slice()),
    };
    const awp: Record<Team, number> = { T: -1, CT: -1 };
    for (const t of ['T', 'CT'] as Team[]) {
      const pool = this.actors.filter((a) => a.team === t && a.id !== this.homeId);
      if (this.rng.chance(0.65)) awp[t] = this.rng.pick(pool).id;
    }
    for (const a of this.actors) {
      const sp = slots[a.team].pop()!;
      a.pos = v3(sp.x, this.level.floorAt(sp.x, sp.z), sp.z);
      a.prev = { ...a.pos };
      a.vel = v3();
      a.yaw = a.prevYaw = yawTo(sp.lx - sp.x, sp.lz - sp.z);
      a.pitch = a.prevPitch = 0;
      a.alive = true;
      a.hp = 100;
      a.grounded = true;
      a.crouch = a.airTime = a.stepDist = 0;
      a.bloom = a.shots = a.scope = a.rescope = a.reloadEnd = a.nextFire = 0;
      a.punch = { p: 0, y: 0 };
      a.hasBomb = false;
      a.damagedBy.clear();
      a.spottedUntil = -1;
      a.prevAlt = a.prevFire = true;
      this.equip(a, awp[a.team] === a.id);
    }
    // C4 交给随机一名 T
    const ts = this.actors.filter((a) => a.team === 'T');
    const carrier = this.rng.pick(ts);
    carrier.hasBomb = true;
    this.bomb.mode = 'carried';
    this.bomb.carrier = carrier.id;
    this.bomb.pos = { ...carrier.pos };
    this.plan.roll(this.actors, carrier.id, this.rng);
    this.bots.forEach((b) => b.reset());
    this.emit({ t: 'round', k: 'freeze', winner: null, reason: null });
  }

  /** 手枪局：只有默认手枪；长枪局：全甲 + 主武器 */
  private equip(a: Actor, awp: boolean) {
    const pistol = this.round.pistol;
    if (pistol) {
      a.inv = { primary: null, secondary: newWeapon(DEFAULT_PISTOL[a.team]), melee: newWeapon('knife') };
      a.armor = this.cfg.pistolArmor ? 100 : 0;
      a.helmet = false;
      a.kit = false;
      a.slot = 'secondary';
    } else {
      const pri = a.prefPrimary ?? (awp ? 'awp' : DEFAULT_RIFLE[a.team]);
      a.inv = { primary: newWeapon(pri), secondary: newWeapon(a.prefSecondary ?? DEFAULT_PISTOL[a.team]), melee: newWeapon('knife') };
      a.armor = 100;
      a.helmet = true;
      a.kit = a.team === 'CT';
      a.slot = 'primary';
    }
    a.lastSlot = 'melee';
    a.drawEnd = this.time + 0.5;
  }

  setLoadout(primary: WeaponId | null, secondary: WeaponId | null) {
    const a = this.actors[this.homeId];
    if (!a) return;
    if (primary) a.prefPrimary = primary;
    if (secondary) a.prefSecondary = secondary;
    if (!this.canChangeLoadout) return;
    if (primary) a.inv.primary = newWeapon(primary);
    if (secondary) a.inv.secondary = newWeapon(secondary);
    this.switchSlot(a, primary ? 'primary' : 'secondary', true);
  }

  private swapSides() {
    for (const a of this.actors) {
      a.team = a.team === 'T' ? 'CT' : 'T';
      a.prefPrimary = a.prefSecondary = null;
    }
    this.score = { T: this.score.CT, CT: this.score.T };
    this.emit({ t: 'round', k: 'halftime', winner: null, reason: null });
  }

  private endRound(winner: Team, reason: WinReason) {
    const r = this.round;
    if (r.phase !== 'live') return;
    r.phase = 'over';
    r.phaseEnd = this.time + TIMES.over;
    r.winner = winner;
    r.reason = reason;
    this.score[winner]++;
    this.emit({ t: 'round', k: 'end', winner, reason });
  }

  private updatePhase() {
    const r = this.round;
    if (r.phase === 'freeze' && this.time >= r.phaseEnd) {
      r.phase = 'live';
      this.liveAt = this.time;
      r.phaseEnd = this.time + TIMES.round;
      this.emit({ t: 'round', k: 'live', winner: null, reason: null });
      const ig = this.actors.find((a) => a.team === 'T' && a.hasBomb);
      this.emit({ t: 'radio', team: 'T', id: ig?.id ?? 0, text: `战术：${this.plan.t.name}` });
    } else if (r.phase === 'live') {
      if (this.bomb.mode !== 'planted' && this.time >= r.phaseEnd) this.endRound('CT', 'time');
    } else if (r.phase === 'over' && this.time >= r.phaseEnd) {
      const need = this.cfg.roundsToWin;
      const maxRounds = (need - 1) * 2;
      if (this.score.T >= need || this.score.CT >= need || r.no >= maxRounds) {
        r.phase = 'matchEnd';
        this.matchWinner = this.score.T === this.score.CT ? null : this.score.T > this.score.CT ? 'T' : 'CT';
        this.emit({ t: 'round', k: 'match', winner: this.matchWinner, reason: null });
      } else this.startRound();
    }
  }

  private checkElimination() {
    if (this.round.phase !== 'live') return;
    if (this.aliveCount('CT') === 0) this.endRound('T', 'elimination');
    else if (this.aliveCount('T') === 0 && this.bomb.mode !== 'planted') this.endRound('CT', 'elimination');
  }

  // ================================================================= 主步进
  step(playerCmd: Cmd | null) {
    const dt = TICK;
    this.time += dt;
    this.tick++;
    for (const a of this.actors) {
      a.prev.x = a.pos.x;
      a.prev.y = a.pos.y;
      a.prev.z = a.pos.z;
      a.prevYaw = a.yaw;
      a.prevPitch = a.pitch;
    }
    this.updatePhase();
    if (this.round.phase === 'matchEnd') return;
    this.updateVision();
    this.updateRotation();
    for (const a of this.actors) {
      if (!a.alive) continue;
      const human = this.isHuman(a.id);
      const cmd = human ? playerCmd ?? IDLE : this.bots[a.id].think(dt);
      this.applyCmd(a, cmd, dt, human);
    }
    this.separate();
    this.updateBomb(dt);
  }

  private applyCmd(a: Actor, cmd: Cmd, dt: number, human: boolean) {
    const frozen = this.round.phase === 'freeze';
    if (human && cmd === IDLE) {
      // 无输入时保持朝向
    } else {
      a.yaw = wrapAngle(cmd.yaw);
      a.pitch = clamp(cmd.pitch, -1.55, 1.55);
    }
    const busy = this.bomb.planter === a.id || this.bomb.defuser === a.id;
    const w = this.weapon(a);
    const def = WEAPONS[w.id];
    const speed = a.scope > 0 && def.scope ? def.scope.moveSpeed : def.moveSpeed;
    const mv = moveActor(this.world, a, cmd, speed, frozen || busy, dt);

    // 脚步
    const v = Math.hypot(a.vel.x, a.vel.z);
    if (mv.jumped) {
      this.emit({ t: 'jump', id: a.id, pos: { ...a.pos } });
      this.noise(a, 10);
    }
    if (mv.landed) {
      this.emit({ t: 'land', id: a.id, pos: { ...a.pos } });
      this.noise(a, 13);
    }
    if (a.grounded && v > 0.5) {
      a.stepDist += v * dt;
      const quiet = v < 3;
      if (a.stepDist > (quiet ? 1.5 : 2.1)) {
        a.stepDist = 0;
        if (!quiet) {
          this.emit({ t: 'step', id: a.id, pos: { ...a.pos }, hard: true });
          this.noise(a, 13);
        }
      }
    }

    // 恢复
    a.punch.p *= Math.exp(-def.recoil.recover * dt);
    a.punch.y *= Math.exp(-def.recoil.recover * dt);
    a.bloom *= Math.exp(-def.spread.recover * dt);
    if (this.time - a.lastShot > 0.35) a.shots = 0;

    // 切枪
    if (cmd.slot && cmd.slot !== a.slot && a.inv[cmd.slot]) this.switchSlot(a, cmd.slot);

    // 换弹
    if (a.reloadEnd > 0 && this.time >= a.reloadEnd) {
      const need = Math.min(def.mag - w.ammo, w.reserve);
      w.ammo += need;
      w.reserve -= need;
      a.reloadEnd = 0;
    }
    if (cmd.reload) this.tryReload(a);

    // 开镜
    if (def.scope) {
      if (a.rescope > 0 && this.time >= a.nextFire && a.reloadEnd === 0) {
        a.scope = a.rescope;
        a.rescope = 0;
      }
      if (cmd.alt && !a.prevAlt && a.reloadEnd === 0 && this.time >= a.drawEnd) {
        if (a.rescope > 0) a.rescope = 0;
        else {
          a.scope = (a.scope + 1) % (def.scope.fov.length + 1);
          this.emit({ t: 'scope', id: a.id, level: a.scope });
        }
      }
    }
    a.prevAlt = cmd.alt;

    if (cmd.dropBomb && a.hasBomb && !busy) this.dropBomb(a, true);
    if (cmd.fire && !frozen && !busy) this.tryFire(a, human);
    a.prevFire = cmd.fire;
    this.updateUse(a, cmd.use && !frozen, dt);
  }

  private switchSlot(a: Actor, slot: Slot, force = false) {
    if (!force && slot === a.slot) return;
    if (slot !== a.slot) a.lastSlot = a.slot;
    a.slot = slot;
    a.reloadEnd = 0;
    a.scope = a.rescope = 0;
    a.bloom = a.shots = 0;
    const id = a.inv[slot]!.id;
    a.drawEnd = this.time + WEAPONS[id].draw;
    a.nextFire = Math.max(a.nextFire > this.time + 2 ? this.time : a.nextFire, a.drawEnd);
    this.emit({ t: 'draw', id: a.id, weapon: id });
  }

  private tryReload(a: Actor) {
    const w = this.weapon(a);
    const def = WEAPONS[w.id];
    if (!def.mag || a.reloadEnd > 0 || w.ammo >= def.mag || w.reserve <= 0 || this.time < a.drawEnd) return;
    a.reloadEnd = this.time + def.reload;
    a.scope = a.rescope = 0;
    this.emit({ t: 'reload', id: a.id, weapon: w.id });
  }

  /** 当前总扩散半角（rad）；准星与弹道共用同一个数 */
  spreadOf(a: Actor): number {
    const def = WEAPONS[this.weapon(a).id];
    const s = def.spread;
    const base = a.scope > 0 && def.scope ? def.scope.spread : s.base;
    const v = Math.hypot(a.vel.x, a.vel.z);
    const mv = clamp((v - 1.2) / Math.max(0.1, def.moveSpeed - 1.2), 0, 1);
    const crouch = lerp(1, s.crouchMul, a.crouch);
    return (base + a.bloom) * crouch + mv * s.move + (a.grounded ? 0 : s.air);
  }

  private tryFire(a: Actor, human: boolean) {
    const w = this.weapon(a);
    const def = WEAPONS[w.id];
    if (this.time < a.nextFire || this.time < a.drawEnd || a.reloadEnd > 0) return;
    if (human && !def.auto && a.prevFire) return;
    if (def.slot === 'melee') return this.stab(a);
    if (w.ammo <= 0) {
      if (human && !a.prevFire) this.emit({ t: 'dry', id: a.id });
      this.tryReload(a);
      return;
    }
    w.ammo--;
    a.nextFire = this.time + 60 / def.rpm;
    a.lastShot = this.time;
    a.shots++;

    const spread = this.spreadOf(a);
    const ang = this.rng.next() * Math.PI * 2;
    const rad = Math.sqrt(this.rng.next()) * spread;
    const yaw = a.yaw + a.punch.y + Math.cos(ang) * rad;
    const pitch = a.pitch + a.punch.p + Math.sin(ang) * rad;
    const o = this.eye(a);
    const d = dirFromAngles(yaw, pitch);

    // 后坐力：前几发陡升，随后转为左右横摆
    const ramp = clamp(0.55 + a.shots * 0.12, 0, 1.15);
    a.punch.p = Math.min(a.punch.p + def.recoil.up * ramp, 0.2);
    a.punch.y += (Math.sin(a.shots * 0.62 + 0.6) * 0.75 + this.rng.gauss() * 0.5) * def.recoil.side * (a.shots > 3 ? 1 : 0.4);
    a.bloom = Math.min(def.spread.max, a.bloom + def.spread.shot);
    if (a.scope > 0) {
      a.rescope = a.scope;
      a.scope = 0;
    }

    // 命中：先世界后人体
    const wall = this.world.raycast(o.x, o.y, o.z, d.x, d.y, d.z, def.range);
    let maxT = wall ? wall.t : def.range;
    const surface = wall ? this.world.mats[wall.box] : null;
    const n = wall ? v3(wall.nx, wall.ny, wall.nz) : null;
    let victim: Actor | null = null;
    let part: HitPart = 'chest';
    for (const e of this.actors) {
      if (e.team === a.team || !e.alive) continue;
      const h = rayBody(o, d, e, maxT);
      if (h) {
        maxT = h.t;
        part = h.part;
        victim = e;
      }
    }
    const to = v3(o.x + d.x * maxT, o.y + d.y * maxT, o.z + d.z * maxT);
    this.emit({ t: 'shot', id: a.id, weapon: w.id, from: o, to, surface: victim ? null : surface, n: victim ? null : n });
    this.noise(a, w.id === 'usp' ? 22 : 45);
    if (victim) this.damage(a, victim, w.id, part, maxT, to, o);
  }

  private stab(a: Actor) {
    const def = WEAPONS.knife;
    a.nextFire = this.time + 60 / def.rpm;
    a.lastShot = this.time;
    a.shots++;
    const o = this.eye(a);
    const f = dirFromAngles(a.yaw, a.pitch);
    let best: Actor | null = null;
    let bd = def.range;
    for (const e of this.actors) {
      if (e.team === a.team || !e.alive) continue;
      const c = v3(e.pos.x, e.pos.y + 1.2 * (1 - e.crouch * 0.28), e.pos.z);
      const d = dist3D(o, c);
      if (d >= bd) continue;
      const dot = ((c.x - o.x) * f.x + (c.y - o.y) * f.y + (c.z - o.z) * f.z) / d;
      if (dot > 0.72 && this.world.clear(o, c)) {
        best = e;
        bd = d;
      }
    }
    this.emit({ t: 'swing', id: a.id, hit: !!best, pos: o });
    if (best) {
      // 背刺致命
      const ef = dirFromAngles(best.yaw, 0);
      const back = ef.x * f.x + ef.z * f.z > 0.55;
      this.damage(a, best, 'knife', 'chest', 0, v3(best.pos.x, best.pos.y + 1.3, best.pos.z), o, back ? 5 : 1);
    }
  }

  private damage(from: Actor, to: Actor, weapon: WeaponId, part: HitPart, distance: number, pos: V3, origin: V3, mul = 1) {
    if (this.round.phase === 'freeze') return;
    const r = computeDamage(WEAPONS[weapon], part, distance, to.armor, to.helmet);
    const hp = Math.round(r.hp * mul);
    const dealt = Math.min(to.hp, hp);
    to.hp -= dealt;
    to.armor = Math.max(0, to.armor - r.armor);
    to.damagedBy.set(from.id, (to.damagedBy.get(from.id) ?? 0) + dealt);
    // 受击减速
    to.vel.x *= 0.7;
    to.vel.z *= 0.7;
    this.emit({ t: 'hit', attacker: from.id, victim: to.id, part, dmg: dealt, armored: r.armor > 0, pos, from: origin });
    if (!this.isHuman(to.id)) this.bots[to.id].hear(from.pos, 4);
    if (to.hp <= 0) this.kill(to, from, weapon, part === 'head');
  }

  private kill(a: Actor, by: Actor | null, weapon: WeaponId | 'c4', head: boolean) {
    a.alive = false;
    a.hp = 0;
    a.deaths++;
    a.diedAt = this.time;
    a.deathDir = by ? wrapAngle(yawTo(by.pos.x - a.pos.x, by.pos.z - a.pos.z) - a.yaw) : 0;
    a.scope = a.rescope = a.reloadEnd = 0;
    let assist = -1;
    if (by) {
      by.kills++;
      let bd = 40;
      a.damagedBy.forEach((d, id) => {
        if (id !== by.id && d >= bd) {
          bd = d;
          assist = id;
        }
      });
      if (assist >= 0) this.actors[assist].assists++;
    }
    if (a.hasBomb) this.dropBomb(a, false);
    if (this.bomb.planter === a.id) this.stopPlant();
    if (this.bomb.defuser === a.id) this.stopDefuse();
    this.emit({ t: 'kill', attacker: by ? by.id : -1, victim: a.id, assist, weapon, head });
    this.checkElimination();
  }

  /** 阵亡后接管一名存活的 bot 队友 */
  takeOver(id: number): boolean {
    const me = this.actors[this.controlledId];
    const a = this.actors[id];
    if (!me || me.alive || !a || !a.alive || a.team !== me.team || this.round.phase !== 'live') return false;
    this.controlledId = id;
    a.prevAlt = a.prevFire = true;
    if (this.bomb.planter === id) this.stopPlant();
    if (this.bomb.defuser === id) this.stopDefuse();
    this.emit({ t: 'takeover', id });
    return true;
  }

  // ================================================================= C4
  private dropBomb(a: Actor, thrown: boolean) {
    a.hasBomb = false;
    const b = this.bomb;
    b.mode = 'dropped';
    b.carrier = -1;
    let x = a.pos.x;
    let z = a.pos.z;
    if (thrown) {
      const f = dirFromAngles(a.yaw, 0);
      const hit = this.world.raycast(x, a.pos.y + 0.8, z, f.x, 0, f.z, 2);
      const d = hit ? Math.max(0, hit.t - 0.35) : 1.8;
      x += f.x * d;
      z += f.z * d;
    }
    const s = this.world.support(x, z, 0.15, a.pos.y + 0.6);
    b.pos = v3(x, Number.isFinite(s) ? s : a.pos.y, z);
    b.noPickupBy = thrown ? a.id : -1;
    b.noPickupUntil = this.time + 1.5;
    this.stopPlant();
    this.emit({ t: 'bomb', k: 'drop', pos: { ...b.pos }, id: a.id });
  }

  private stopPlant() {
    this.bomb.planter = -1;
    this.bomb.plantProgress = 0;
  }
  private stopDefuse() {
    if (this.bomb.defuser >= 0) this.emit({ t: 'bomb', k: 'defuseStop', pos: { ...this.bomb.pos }, id: this.bomb.defuser });
    this.bomb.defuser = -1;
    this.bomb.defuseProgress = 0;
  }

  canPlant(a: Actor): SiteId | null {
    if (!a.alive || !a.hasBomb || !a.grounded || this.round.phase !== 'live') return null;
    const site = this.level.siteAt(a.pos.x, a.pos.z);
    // 不允许站在箱子上下包
    return site && Math.abs(a.pos.y - this.level.floorAt(a.pos.x, a.pos.z)) < 0.2 ? site : null;
  }
  canDefuse(a: Actor): boolean {
    return a.alive && a.team === 'CT' && this.bomb.mode === 'planted' && this.round.phase === 'live' && a.grounded && dist3D(a.pos, this.bomb.pos) < 1.6;
  }

  private updateUse(a: Actor, use: boolean, dt: number) {
    const b = this.bomb;
    if (a.team === 'T') {
      const site = use ? this.canPlant(a) : null;
      if (site) {
        if (b.planter !== a.id) {
          b.planter = a.id;
          b.plantProgress = 0;
          this.emit({ t: 'bomb', k: 'plantStart', pos: { ...a.pos }, id: a.id });
        }
        const before = Math.floor(b.plantProgress * 7);
        b.plantProgress += dt / TIMES.plant;
        if (Math.floor(b.plantProgress * 7) > before) this.emit({ t: 'bomb', k: 'plantTick', pos: { ...a.pos }, id: a.id });
        if (b.plantProgress >= 1) {
          a.hasBomb = false;
          b.mode = 'planted';
          b.carrier = -1;
          b.site = site;
          b.pos = { ...a.pos };
          b.explodeAt = this.time + TIMES.bomb;
          b.nextBeep = this.time + 1;
          this.stopPlant();
          this.emit({ t: 'bomb', k: 'planted', pos: { ...b.pos }, id: a.id });
          this.bots.forEach((bot) => bot.relocate());
        }
      } else if (b.planter === a.id) this.stopPlant();
    } else {
      const ok = use && this.canDefuse(a) && (b.defuser === a.id || b.defuser < 0);
      if (ok) {
        if (b.defuser !== a.id) {
          b.defuser = a.id;
          b.defuseProgress = 0;
          this.emit({ t: 'bomb', k: 'defuseStart', pos: { ...b.pos }, id: a.id });
        }
        b.defuseProgress += dt / (a.kit ? TIMES.defuseKit : TIMES.defuse);
        if (b.defuseProgress >= 1) {
          b.mode = 'defused';
          b.defuser = -1;
          this.emit({ t: 'bomb', k: 'defused', pos: { ...b.pos }, id: a.id });
          this.endRound('CT', 'defuse');
        }
      } else if (b.defuser === a.id) this.stopDefuse();
    }
  }

  private updateBomb(_dt: number) {
    const b = this.bomb;
    if (b.mode === 'carried') {
      b.pos = { ...this.actors[b.carrier].pos };
    } else if (b.mode === 'dropped' && this.round.phase === 'live') {
      for (const a of this.actors) {
        if (a.team !== 'T' || !a.alive || dist3D(a.pos, b.pos) > 1.1) continue;
        if (a.id === b.noPickupBy && this.time < b.noPickupUntil) continue;
        a.hasBomb = true;
        b.mode = 'carried';
        b.carrier = a.id;
        this.emit({ t: 'bomb', k: 'pickup', pos: { ...b.pos }, id: a.id });
        break;
      }
    } else if (b.mode === 'planted') {
      if (this.time >= b.nextBeep && this.time < b.explodeAt) {
        const left = (b.explodeAt - this.time) / TIMES.bomb;
        b.nextBeep = this.time + lerp(0.13, 1.05, Math.pow(left, 0.8));
        this.emit({ t: 'bomb', k: 'beep', pos: { ...b.pos }, id: -1 });
      }
      if (this.time >= b.explodeAt && this.round.phase === 'live') this.explode();
    }
    // 真人持包时根据其位置调整全队目标
    if (b.mode === 'carried' && this.isHuman(b.carrier) && this.tick % 64 === 0) {
      const other: SiteId = this.plan.t.site === 'A' ? 'B' : 'A';
      const zone = this.level.zoneAt(b.pos.x, b.pos.z);
      const near = other === 'A' ? zone === 'a_site' || (zone === 'a_long' && b.pos.x > 40) : zone === 'b_site' || (zone === 'b_tunnel' && b.pos.x > 36);
      if (near) {
        this.plan.switchSite(other);
        this.emit({ t: 'radio', team: 'T', id: b.carrier, text: `跟我转 ${other} 点！` });
        this.bots.forEach((bot) => !this.isHuman(bot.me.id) && bot.me.team === 'T' && bot.resume());
      }
    }
  }

  private explode() {
    const b = this.bomb;
    b.mode = 'exploded';
    this.stopDefuse();
    this.emit({ t: 'bomb', k: 'explode', pos: { ...b.pos }, id: b.planter });
    this.endRound('T', 'explosion'); // 先结算再计伤害，避免“全灭”覆盖胜因
    for (const a of this.actors) {
      if (!a.alive) continue;
      const d = dist3D(a.pos, b.pos);
      if (d > 26) continue;
      const dmg = Math.round(420 * Math.pow(1 - d / 26, 1.6));
      a.hp -= dmg;
      if (a.hp <= 0) this.kill(a, null, 'c4', false);
    }
  }

  // ================================================================= 视野 / 听觉 / 情报
  private updateVision() {
    // 每 tick 只更新两名角色，10 人约 12Hz
    for (let k = 0; k < 2; k++) {
      const i = (this.tick * 2 + k) % 10;
      const a = this.actors[i];
      for (const e of this.actors) {
        if (e.team === a.team) continue;
        const see = a.alive && e.alive && this.checkSight(a, e);
        this.vis[i * 10 + e.id] = see ? 1 : 0;
        if (see) e.spottedUntil = this.time + 1.2;
      }
    }
  }

  private checkSight(a: Actor, e: Actor): boolean {
    const dx = e.pos.x - a.pos.x;
    const dz = e.pos.z - a.pos.z;
    const d = Math.hypot(dx, dz);
    if (d > 95) return false;
    const ang = Math.abs(wrapAngle(yawTo(dx, dz) - a.yaw));
    const half = a.scope > 0 ? 0.35 : 1.0; // 约 114° 视野
    if (d > 1.8 && ang > half) return false;
    const eye = this.eye(a);
    const k = lerp(1, CROUCH_H / STAND_H, e.crouch);
    if (this.world.clear(eye, v3(e.pos.x, e.pos.y + 1.62 * k, e.pos.z))) return true;
    return this.world.clear(eye, v3(e.pos.x, e.pos.y + 1.15 * k, e.pos.z));
  }

  private noise(src: Actor, radius: number) {
    for (const a of this.actors) {
      if (a.team === src.team || !a.alive || this.isHuman(a.id)) continue;
      const d = dist2D(a.pos, src.pos);
      if (d < radius) this.bots[a.id].hear(src.pos, d);
    }
  }

  /** CT 指挥：目击 ≥2 名 T（或看到 C4）集中在某点时调人支援 */
  private updateRotation() {
    if (this.tick % 48 !== 0 || this.round.phase !== 'live' || this.bomb.mode === 'planted') return;
    if (this.time - this.plan.rotatedAt < 7) return;
    const seen = { A: 0, B: 0 };
    for (const e of this.actors) {
      if (e.team !== 'T' || !e.alive || e.spottedUntil < this.time) continue;
      const w = e.hasBomb ? 2 : 1;
      if (e.pos.z < 28 && e.pos.x > 40) seen.A += w;
      else if (e.pos.z > 52 && e.pos.x > 38) seen.B += w;
    }
    const hot = seen.A >= 2 ? 'A' : seen.B >= 2 ? 'B' : null;
    if (!hot) return;
    const movers = this.actors.filter((a) => a.team === 'CT' && a.alive && this.plan.ct.get(a.id)?.area !== hot);
    if (movers.length <= 1) return;
    this.plan.rotatedAt = this.time;
    movers.sort((p, q) => (this.plan.ct.get(p.id)!.area === 'mid' ? 0 : 1) - (this.plan.ct.get(q.id)!.area === 'mid' ? 0 : 1));
    for (const m of movers.slice(0, movers.length - 1)) {
      this.plan.ct.set(m.id, { area: hot, spot: this.rng.int(HOLD[hot].length) });
      this.bots[m.id].relocate();
    }
    this.emit({ t: 'radio', team: 'CT', id: movers[0].id, text: `${hot} 点遭到进攻，支援！` });
  }

  /** 角色间软推挤（仍走碰撞，不会把人推进墙） */
  private separate() {
    const min = HALF_W * 2 + 0.04;
    for (let i = 0; i < 10; i++)
      for (let j = i + 1; j < 10; j++) {
        const a = this.actors[i];
        const b = this.actors[j];
        if (!a.alive || !b.alive || Math.abs(a.pos.y - b.pos.y) > 1.5) continue;
        let dx = b.pos.x - a.pos.x;
        let dz = b.pos.z - a.pos.z;
        let d = Math.hypot(dx, dz);
        if (d >= min) continue;
        if (d < 1e-3) {
          dx = 1;
          dz = 0.3;
          d = 1;
        }
        const push = Math.min(0.03, (min - Math.min(d, min)) * 0.25);
        // 带一点切向分量，迎面相遇时能互相绕开
        const px = (dx / d) * push - (dz / d) * push * 0.5;
        const pz = (dz / d) * push + (dx / d) * push * 0.5;
        const keep = (q: Actor, x: number, z: number) => {
          const vx = q.vel.x;
          const vz = q.vel.z;
          moveHorizontal(this.world, q, x, z);
          q.vel.x = vx;
          q.vel.z = vz;
        };
        keep(a, -px, -pz);
        keep(b, px, pz);
      }
  }
}

const IDLE: Cmd = emptyCmd();

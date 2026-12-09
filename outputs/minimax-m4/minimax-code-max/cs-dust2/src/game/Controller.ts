import { Vector3 } from 'three';
import { AudioEngine } from './audio/AudioEngine';
import type { Pos } from './audio/AudioEngine';
import { CAMERA, DT, ROUND } from './config';
import type { GameEvent } from './events';
import { createSharedWorld, Game } from './Game';
import type { SharedWorld } from './Game';
import { Input } from './input/Input';
import type { LookDelta } from './input/Input';
import { clamp } from './math';
import { GameRenderer } from './render/Renderer';
import { emptyInput } from './types';
import type { InputFrame, Slot, Team, WeaponId } from './types';
import { buyOptions as weaponsFor } from './weapons/weapons';
import type { WeaponDef } from './weapons/weapons';
import { hud, saveSettings } from '../ui/store';
import type { Banner, BuyOption, HudState, KillFeedEntry, ScoreRow, Settings, SlotInfo } from '../ui/store';

/** The killfeed shows the weapon's English name, as in Counter-Strike. */
const KILL_NAMES: Record<WeaponId | 'c4', string> = {
  ak47: 'AK-47',
  m4a4: 'M4A4',
  awp: 'AWP',
  glock: 'Glock-18',
  usp: 'USP-S',
  deagle: 'Desert Eagle',
  knife: 'Knife',
  c4: 'C4',
};

const SLOT_KEYS: Record<Slot, string> = { primary: '1', secondary: '2', melee: '3', c4: '4' };
const SLOT_NAMES: Record<Slot, string> = { primary: '主武器', secondary: '副武器', melee: '近战', c4: 'C4' };
const SLOTS: Slot[] = ['primary', 'secondary', 'melee', 'c4'];

const FEED_LIFETIME = 7000;
const MAX_FEED = 5;

/**
 * Glue between the simulation and everything that presents it.
 *
 * - advances `Game` at a fixed 64 Hz with the player's input,
 * - drains the simulation's events once per frame and fans them out to the renderer,
 *   the audio engine and the HUD store,
 * - owns the pointer-lock / pause / menu lifecycle.
 *
 * React only ever talks to this object through the HUD store and a few commands.
 */
export class GameController {
  readonly renderer: GameRenderer;
  readonly audio = new AudioEngine();
  readonly input: Input;
  /** Simulation currently being stepped and drawn (a bot-only demo behind the menus). */
  game: Game;

  private readonly world: SharedWorld = createSharedWorld();
  private readonly resizeObserver: ResizeObserver;
  private readonly noLock: boolean;
  private demo = true;
  private running = false;
  private paused = false;
  private raf = 0;
  private last = 0;
  private acc = 0;
  private readonly frame: InputFrame = emptyInput();
  private readonly look: LookDelta = { yaw: 0, pitch: 0 };
  private settings: Settings = hud.get().settings;
  private buyList: WeaponDef[] = [];

  private feed: (KillFeedEntry & { expires: number })[] = [];
  private feedSeq = 0;
  private banner: (Banner & { expires: number }) | null = null;
  private bannerSeq = 0;
  private hitSeq = 0;
  private hitHead = false;
  private hitKill = false;
  private hurtSeq = 0;
  private hurtAngle = 0;
  private hudTimer = 0;
  private hudDirty = true;
  private hudJson = '';
  private fps = 0;
  private fpsFrames = 0;
  private fpsTime = 0;
  private buyOpen = false;
  private scoreboardOpen = false;
  private lockHint = '';
  /** A pointer-lock request is in flight: the match starts (or resumes) when the browser grants it. */
  private starting = false;
  private startTimer = 0;
  /** Id of the character the human is (or was last) driving. */
  private humanId = 0;

  constructor(private readonly container: HTMLElement) {
    const q = new URLSearchParams(window.location.search);
    this.noLock = q.has('nolock');
    this.renderer = new GameRenderer(container);
    this.input = new Input(container, {
      onKey: (code, down) => this.onKey(code, down),
      onLockChange: (locked) => this.onLockChange(locked),
    });
    this.applySettings();
    this.game = this.makeDemo();
    this.renderer.setGame(this.game);
    this.resizeObserver = new ResizeObserver(() => this.renderer.resize(container.clientWidth, container.clientHeight));
    this.resizeObserver.observe(container);
    this.renderer.resize(container.clientWidth, container.clientHeight);
    if (import.meta.env.DEV || q.has('debug')) {
      (window as unknown as { __dust2: unknown }).__dust2 = { controller: this, hud };
    }
  }

  /** Start the frame loop. The menu demo runs until a match is started. */
  start(): void {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.loop);
  }

  dispose(): void {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.input.exitLock();
    this.resizeObserver.disconnect();
    this.input.dispose();
    this.audio.stopAll();
    this.renderer.dispose();
  }

  // ── Commands from the UI ────────────────────────────────────────────────────

  /** Begin a new 5v5 match with the current settings. */
  startMatch(): void {
    if (this.starting) return; // the first click is still waiting for the pointer lock
    const s = this.settings;
    this.audio.unlock();
    this.demo = false;
    this.game = new Game({ playerTeam: s.team, mode: s.mode, difficulty: s.difficulty, world: this.world });
    this.renderer.setGame(this.game);
    this.buyList = weaponsFor(s.team);
    this.resetUi();
    this.audio.stopAll();
    this.audio.startAmbient();
    this.paused = true;
    if (this.noLock) {
      this.input.locked = true;
      this.setPlaying();
    } else {
      this.beginLock();
    }
  }

  /** "Play again" after a match, or "restart" from the pause menu. */
  restartMatch(): void {
    if (this.demo || this.starting) return;
    this.game.restartMatch();
    this.resetUi();
    if (this.noLock) {
      this.input.locked = true;
      this.setPlaying();
    } else {
      this.beginLock();
    }
  }

  /** Leave the pause menu: the game continues once the pointer is locked again. */
  resume(): void {
    if (this.demo || this.starting) return;
    if (this.noLock) this.setPlaying();
    else this.beginLock();
  }

  toMenu(): void {
    this.starting = false;
    window.clearTimeout(this.startTimer);
    this.input.exitLock();
    this.input.enabled = false;
    this.input.locked = false;
    this.audio.stopAll();
    this.audio.resume();
    this.demo = true;
    this.paused = false;
    this.game = this.makeDemo();
    this.renderer.setGame(this.game);
    this.resetUi();
    this.setLockHint('');
    hud.set({ screen: 'menu' });
  }

  updateSettings(patch: Partial<Settings>): void {
    this.settings = { ...this.settings, ...patch };
    saveSettings(this.settings);
    this.applySettings();
    hud.set({ settings: this.settings });
  }

  buy(id: WeaponId): void {
    if (this.demo) return;
    if (this.game.buy(id)) this.audio.ui();
    this.hudDirty = true;
  }

  // ── Lifecycle helpers ───────────────────────────────────────────────────────

  private makeDemo(): Game {
    return new Game({ playerTeam: 't', mode: 'rifle', difficulty: 'normal', autoPilot: true, world: this.world });
  }

  private applySettings(): void {
    this.input.sensitivity = this.settings.sensitivity;
    this.audio.setVolume(this.settings.volume);
    this.renderer.setQuality(this.settings.quality);
  }

  private resetUi(): void {
    this.feed = [];
    this.banner = null;
    this.buyOpen = false;
    this.scoreboardOpen = false;
    this.humanId = this.game.playerId;
    this.hudDirty = true;
    this.acc = 0;
  }

  private setLockHint(text: string): void {
    this.lockHint = text;
    hud.set({ lockHint: text });
  }

  private setPlaying(): void {
    this.paused = false;
    this.input.enabled = true;
    this.audio.resume();
    this.setLockHint('');
    hud.set({ screen: 'playing' });
    this.hudDirty = true;
  }

  private pause(): void {
    this.paused = true;
    this.input.enabled = false;
    this.input.release();
    this.buyOpen = false;
    this.scoreboardOpen = false;
    this.audio.suspend();
    hud.set({ screen: 'paused', buyOpen: false, scoreboardOpen: false });
    this.hudDirty = true;
  }

  /**
   * Ask for the pointer lock. The match starts (or resumes) the moment the browser grants
   * it; until then the current screen stays up, so a fast lock never flashes the pause
   * menu. A refusal or a missing answer falls back to the pause menu with a hint.
   */
  private beginLock(): void {
    this.starting = true;
    this.paused = true;
    this.input.enabled = false;
    this.input.release();
    this.setLockHint('');
    window.clearTimeout(this.startTimer);
    this.startTimer = window.setTimeout(() => {
      if (!this.starting) return;
      this.starting = false;
      hud.set({ screen: 'paused' });
      this.setLockHint('点击"继续游戏"锁定鼠标并回到战场');
    }, 1500);
    this.input.requestLock();
  }

  private endLockRequest(): void {
    this.starting = false;
    window.clearTimeout(this.startTimer);
  }

  private onLockChange(locked: boolean): void {
    if (this.demo) {
      // A lock that was granted after "back to menu" would hide the cursor in the menu.
      if (locked) this.input.exitLock();
      return;
    }
    if (locked) {
      this.endLockRequest();
      this.setPlaying();
      return;
    }
    if (this.starting) {
      // The browser refused the lock we were waiting for (no user gesture, cooldown after Esc, ...).
      this.endLockRequest();
      hud.set({ screen: 'paused' });
      this.setLockHint('鼠标锁定失败，请稍等一秒后再点击');
      return;
    }
    if (hud.get().screen === 'playing') this.pause();
  }

  private onKey(code: string, down: boolean): boolean {
    if (this.demo) return false;
    const screen = hud.get().screen;
    if (screen === 'matchOver') return false;
    if (code === 'Tab') {
      this.scoreboardOpen = down && screen === 'playing';
      this.hudDirty = true;
      return true;
    }
    if (!down) return false;
    if (code === 'Escape') {
      if (this.buyOpen) {
        this.buyOpen = false;
        this.hudDirty = true;
        return true;
      }
      if (this.noLock && screen === 'playing') this.pause();
      return false;
    }
    if (code === 'KeyP' && screen === 'playing') {
      if (this.noLock) this.pause();
      else this.input.exitLock();
      return true;
    }
    if (screen !== 'playing') return false;
    if (code === 'KeyB') {
      if (this.game.round.canBuy && this.settings.mode === 'rifle') {
        this.buyOpen = !this.buyOpen;
        this.hudDirty = true;
      }
      return true;
    }
    if (this.buyOpen && /^Digit[1-9]$/.test(code)) {
      const opt = this.buyList[Number(code.slice(5)) - 1];
      if (opt) this.buy(opt.id);
      return true;
    }
    return false;
  }

  // ── Main loop ───────────────────────────────────────────────────────────────

  private readonly loop = (now: number): void => {
    if (!this.running) return;
    const raw = Math.max(0, (now - this.last) / 1000);
    const dt = Math.min(0.1, raw);
    this.last = now;
    const t0 = performance.now();
    if (!this.paused && !this.demo) this.renderer.adaptResolution(raw);

    if (!this.paused) {
      this.applyLook();
      this.acc += dt;
      let steps = 0;
      while (this.acc >= DT && steps < 6) {
        this.simTick();
        this.acc -= DT;
        steps++;
      }
      if (steps === 6) this.acc = 0; // too far behind: drop the backlog instead of spiralling
    }
    const t1 = performance.now();

    const events = this.game.drainEvents();
    for (let i = 0; i < events.length; i++) this.onEvent(events[i]);
    const t2 = performance.now();

    this.renderer.render(this.game, this.paused ? 1 : this.acc / DT, this.paused ? 0 : dt, this.demo);
    const cam = this.renderer.camera;
    cam.getWorldDirection(this.lookVec);
    this.audio.updateListener(cam.position.x, cam.position.y, cam.position.z, this.lookVec.x, this.lookVec.y, this.lookVec.z);
    const t3 = performance.now();
    this.syncHud(dt, raw, now);
    const t4 = performance.now();

    const p = this.profile;
    p.frames++;
    p.sim += t1 - t0;
    p.events += t2 - t1;
    p.render += t3 - t2;
    p.hud += t4 - t3;

    this.raf = requestAnimationFrame(this.loop);
  };

  /** Accumulated milliseconds per frame section. Divide by `frames`, then zero it. */
  readonly profile = { frames: 0, sim: 0, events: 0, render: 0, hud: 0 };

  private readonly lookVec = new Vector3();

  /** Debug / tests: run the simulation ahead without waiting for real time. */
  advance(seconds: number): void {
    const n = Math.round(seconds / DT);
    for (let i = 0; i < n && !this.demo; i++) {
      this.simTick();
      const events = this.game.drainEvents();
      for (let k = 0; k < events.length; k++) this.onEvent(events[k]);
    }
    this.hudDirty = true;
  }

  private simTick(): void {
    if (!this.demo) {
      const c = this.game.controlled();
      if (c) this.humanId = c.id;
      this.input.sample(this.frame, c ? c.lastSlot : null);
      this.game.setPlayerInput(this.frame);
    }
    this.game.step();
    if (!this.demo) this.input.endTick();
  }

  private applyLook(): void {
    this.input.consumeLook(this.look);
    if (this.demo) return;
    const c = this.game.controlled();
    if (!c) return;
    const zoom = c.scopeLevel > 0 ? CAMERA.scopeFov[c.scopeLevel - 1] / CAMERA.fov : 1;
    c.yaw += this.look.yaw * zoom;
    c.pitch = clamp(c.pitch + this.look.pitch * zoom, -1.55, 1.55);
  }

  // ── Events ──────────────────────────────────────────────────────────────────

  private at(id: number): Pos {
    const c = this.game.characters[id];
    return { x: c.pos.x, y: c.pos.y + 1.4, z: c.pos.z };
  }

  private setBanner(title: string, subtitle: string, tone: Banner['tone'], ms: number): void {
    this.banner = { id: ++this.bannerSeq, title, subtitle, tone, expires: performance.now() + ms };
    this.hudDirty = true;
  }

  private onEvent(e: GameEvent): void {
    this.renderer.handle(e, this.game);
    if (this.demo) return;
    const g = this.game;
    const a = this.audio;
    const viewId = g.viewCharacter()?.id ?? -1;
    const me = g.characters[this.humanId];
    const myTeam = g.characters[g.playerId].team;

    switch (e.type) {
      case 'shot':
        a.shot(e.weapon, e.shooter === viewId ? null : this.at(e.shooter));
        break;
      case 'hit':
        if (e.shooter === this.humanId) {
          a.hitmarker(e.zone === 'head');
          this.hitSeq++;
          this.hitHead = e.zone === 'head';
          this.hitKill = e.killed;
          this.hudDirty = true;
        }
        if (e.victim === this.humanId && e.shooter >= 0) {
          const s = g.characters[e.shooter];
          const dx = s.pos.x - me.pos.x;
          const dz = s.pos.z - me.pos.z;
          const fwd = dx * -Math.sin(me.yaw) + dz * -Math.cos(me.yaw);
          const right = dx * Math.cos(me.yaw) + dz * -Math.sin(me.yaw);
          this.hurtSeq++;
          this.hurtAngle = Math.atan2(right, fwd);
          a.hurt();
          this.hudDirty = true;
        }
        break;
      case 'kill': {
        const killer = e.killer >= 0 ? g.characters[e.killer] : null;
        const victim = g.characters[e.victim];
        const mine = e.killer === this.humanId ? 'killer' : e.victim === this.humanId ? 'victim' : null;
        if (mine === 'killer') a.kill();
        this.feed.push({
          id: ++this.feedSeq,
          killer: killer ? killer.name : '',
          killerTeam: killer ? killer.team : victim.team,
          victim: victim.name,
          victimTeam: victim.team,
          weapon: KILL_NAMES[e.weapon],
          headshot: e.headshot,
          wallbang: e.wallbang,
          mine,
          expires: performance.now() + FEED_LIFETIME,
        });
        if (this.feed.length > MAX_FEED) this.feed.shift();
        this.hudDirty = true;
        break;
      }
      case 'footstep':
        a.footstep(e.id === viewId ? null : { x: e.x, y: e.y, z: e.z }, e.run, g.characters[e.id].team !== myTeam);
        break;
      case 'jump':
        a.jump(e.id === viewId ? null : this.at(e.id));
        break;
      case 'land':
        a.land(e.id === viewId ? null : this.at(e.id), e.speed);
        break;
      case 'reload':
        a.reload(e.weapon, e.duration, e.id === viewId ? null : this.at(e.id));
        break;
      case 'dryfire':
        a.dryfire(e.id === viewId ? null : this.at(e.id));
        break;
      case 'switch':
        a.switchWeapon(e.id === viewId ? null : this.at(e.id));
        break;
      case 'scope':
        a.scope(e.level, e.id === viewId);
        break;
      case 'knife':
        a.knife(e.stab, e.hit, e.id === viewId ? null : this.at(e.id));
        break;
      case 'bombDrop':
        a.bombDrop({ x: e.x, y: e.y, z: e.z });
        break;
      case 'bombPickup':
        a.bombPickup(e.id === viewId ? null : this.at(e.id));
        break;
      case 'plantStart':
        a.plantStart(e.id === viewId ? null : this.at(e.id), ROUND.plantTime);
        break;
      case 'plantCancel':
        a.plantCancel();
        break;
      case 'planted':
        a.planted({ x: e.x, y: e.y, z: e.z });
        this.setBanner('C4 已安放', `${e.site} 点 · ${ROUND.bombTime} 秒后爆炸`, 'warn', 3200);
        break;
      case 'bombBeep':
        a.bombBeep({ x: e.x, y: e.y, z: e.z }, e.urgency);
        break;
      case 'defuseStart':
        a.defuseStart(this.at(e.id), ROUND.defuseTime);
        break;
      case 'defuseCancel':
        a.defuseCancel();
        break;
      case 'defused':
        a.defused();
        break;
      case 'explosion':
        a.explosion({ x: e.x, y: e.y, z: e.z });
        break;
      case 'roundStart': {
        this.humanId = g.playerId;
        this.buyOpen = false;
        const role = myTeam === 't' ? '进攻方 · 把 C4 安放到 A 点或 B 点' : '防守方 · 阻止安放或拆除 C4';
        const mode = this.settings.mode === 'pistol' ? '手枪局' : '长枪局';
        this.setBanner(`第 ${e.round} 回合 · ${mode}`, role, myTeam, 4200);
        break;
      }
      case 'roundLive':
        this.banner = null;
        a.roundLive();
        this.hudDirty = true;
        break;
      case 'roundEnd': {
        const won = e.winner === myTeam;
        const reason =
          e.reason === 'bomb'
            ? 'C4 爆炸'
            : e.reason === 'defuse'
              ? 'C4 已被拆除'
              : e.reason === 'time'
                ? '时间耗尽'
                : e.winner === 't'
                  ? 'CT 被全歼'
                  : 'T 被全歼';
        a.roundEnd(won);
        this.setBanner(won ? '回合胜利' : '回合失败', `${reason} · ${g.round.score.t} : ${g.round.score.ct}`, e.winner, ROUND.roundEndDelay * 1000 - 300);
        break;
      }
      case 'matchEnd': {
        const won = e.winner === myTeam;
        a.matchEnd(won);
        this.buyOpen = false;
        this.scoreboardOpen = false;
        this.input.enabled = false;
        this.input.exitLock();
        this.banner = null;
        hud.set({ screen: 'matchOver', matchWinner: e.winner });
        this.hudDirty = true;
        break;
      }
      case 'takeover':
        this.humanId = e.id;
        this.setBanner(`接管 ${g.characters[e.id].name}`, '你现在操控这名队友', myTeam, 1800);
        break;
      default:
        break;
    }
  }

  // ── HUD ─────────────────────────────────────────────────────────────────────

  private syncHud(dt: number, raw: number, now: number): void {
    this.fpsFrames++;
    this.fpsTime += raw;
    if (this.fpsTime >= 0.5) {
      this.fps = Math.round(this.fpsFrames / this.fpsTime);
      this.fpsFrames = 0;
      this.fpsTime = 0;
      this.hudDirty = true;
    }
    this.hudTimer -= dt;
    if (!this.hudDirty && this.hudTimer > 0) return;
    this.hudTimer = 1 / 15;
    this.hudDirty = false;

    const g = this.game;
    const r = g.round;
    const player = g.characters[g.playerId];
    const c = this.demo ? null : g.viewCharacter();
    const w = c ? c.activeWeapon() : null;
    let aliveT = 0;
    let aliveCT = 0;
    for (const ch of g.characters) {
      if (!ch.alive) continue;
      if (ch.team === 't') aliveT++;
      else aliveCT++;
    }

    const slots: SlotInfo[] = [];
    if (c) {
      for (const slot of SLOTS) {
        if (!c.hasSlot(slot)) continue;
        const wi = c.weaponIn(slot);
        slots.push({ slot, key: SLOT_KEYS[slot], name: wi ? wi.def.name : 'C4', active: (c.pendingSlot ?? c.activeSlot) === slot });
      }
    }

    let progress = 0;
    let progressKind: HudState['progressKind'] = null;
    if (c && c.plantProgress > 0) {
      progress = c.plantProgress / ROUND.plantTime;
      progressKind = 'plant';
    } else if (r.bomb.state === 'planted' && r.bomb.defuserId >= 0) {
      progress = r.bomb.defuseProgress / ROUND.defuseTime;
      progressKind = 'defuse';
    }

    let hint = '';
    if (c && r.phase !== 'over') {
      const site = g.map.siteAt(c.pos.x, c.pos.z);
      const bombDist = Math.hypot(c.pos.x - r.bomb.pos.x, c.pos.z - r.bomb.pos.z);
      if (r.phase === 'freeze') hint = this.settings.mode === 'rifle' && r.canBuy ? '准备阶段 · 按 B 购买武器' : '准备阶段 · 即将开始';
      else if (c.defusing) hint = '正在拆除 C4 · 松开 E 会中断';
      else if (c.plantProgress > 0) hint = '正在安放 C4 · 松开 E 会中断';
      else if (c.hasBomb && site) hint = `已进入 ${site} 点 · 按住 E 安放 C4`;
      else if (c.hasBomb) hint = '你携带 C4 · 前往 A 点或 B 点安放';
      else if (c.team === 'ct' && r.bomb.state === 'planted' && bombDist < ROUND.plantRange) hint = '按住 E 拆除 C4';
      else if (c.team === 'ct' && r.bomb.state === 'planted') hint = `C4 已在 ${r.bomb.site} 点安放 · 前往拆除`;
      else if (c.team === 't' && r.bomb.state === 'dropped') hint = 'C4 已掉落 · 去把它捡起来';
      else if (r.canBuy && this.settings.mode === 'rifle' && !this.buyOpen) hint = '按 B 打开购买菜单';
    }

    let spectating: HudState['spectating'] = null;
    if (!this.demo && !player.alive && !g.controlled()) {
      const mates = g.characters.filter((x) => x.team === player.team && x.alive);
      const s = g.spectateId >= 0 ? g.characters[g.spectateId] : null;
      spectating = { name: s ? s.name : '', index: s ? mates.indexOf(s) + 1 : 0, count: mates.length };
    }

    const teamOrder = (t: Team): number => (t === 't' ? 0 : 1);
    const rows: ScoreRow[] = g.characters
      .map((ch) => ({ id: ch.id, name: ch.name, team: ch.team, kills: ch.kills, deaths: ch.deaths, alive: ch.alive, isPlayer: ch.id === this.humanId }))
      .sort((p, q) => teamOrder(p.team) - teamOrder(q.team) || q.kills - p.kills || p.id - q.id);

    if (this.feed.length && this.feed[0].expires <= now) {
      this.feed = this.feed.filter((f) => f.expires > now);
    }
    if (this.banner && this.banner.expires <= now) this.banner = null;

    const buyOptions: BuyOption[] = this.buyList.map((d) => {
      const owned = !!c && ((d.slot === 'primary' && c.primary?.def.id === d.id) || (d.slot === 'secondary' && c.secondary?.def.id === d.id));
      return {
        id: d.id,
        name: d.name,
        description: d.description,
        kind: SLOT_NAMES[d.slot],
        damage: d.damage,
        rpm: d.rpm,
        magSize: d.magSize,
        power: clamp(d.damage / 115, 0.1, 1),
        fireRate: clamp(d.rpm / 700, 0.08, 1),
        control: clamp(1 - d.recoil.vertical / (3.4 * (Math.PI / 180)), 0.08, 1),
        owned,
      };
    });

    const next: HudState = {
      ...hud.get(),
      screen: hud.get().screen,
      scoreboardOpen: this.scoreboardOpen,
      buyOpen: this.buyOpen,
      canBuy: !this.demo && r.canBuy && this.settings.mode === 'rifle',
      buyOptions,
      lockHint: this.lockHint,
      alive: !!c && c.alive,
      hp: c ? Math.max(0, Math.ceil(c.hp)) : 0,
      armor: c ? Math.ceil(c.armor) : 0,
      helmet: !!c && c.helmet,
      weaponName: c ? (w ? w.def.name : 'C4') : '',
      ammo: w ? w.ammo : 0,
      reserve: w ? w.reserve : 0,
      magSize: w ? w.def.magSize : 0,
      reloading: c && c.reloadTimer > 0 && c.reloadDuration > 0 ? 1 - c.reloadTimer / c.reloadDuration : -1,
      slots,
      scoped: c ? c.scopeLevel : 0,
      zone: c ? (g.map.floorAt(c.pos.x, c.pos.z)?.zone ?? '') : '',
      phase: r.phase,
      round: r.round,
      timeLeft: Math.max(0, Math.ceil(r.timeLeft)),
      scoreT: r.score.t,
      scoreCT: r.score.ct,
      aliveT,
      aliveCT,
      bombState: r.bomb.state,
      bombSite: r.bomb.site,
      progress: clamp(progress, 0, 1),
      progressKind,
      hint,
      banner: this.banner,
      feed: this.feed,
      spectating,
      rows,
      hitSeq: this.hitSeq,
      hitHead: this.hitHead,
      hitKill: this.hitKill,
      hurtSeq: this.hurtSeq,
      hurtAngle: this.hurtAngle,
      fps: this.fps,
    };
    const json = JSON.stringify(next);
    if (json !== this.hudJson) {
      this.hudJson = json;
      hud.set(next);
    }
  }
}

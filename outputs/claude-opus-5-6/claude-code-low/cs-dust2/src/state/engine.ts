import { Sfx } from '../audio/sfx';
import { Renderer } from '../render/renderer';
import { Game, GameEvent, RULES } from '../sim/game';
import { zoneAt } from '../sim/layout';
import { angDiff, clamp, yawTo } from '../sim/math';
import { Slot, WeaponId } from '../sim/weapons';
import { Input } from './input';
import { ui } from './store';

const SLOTS: Slot[] = ['primary', 'secondary', 'melee'];
const REASON = { elim: '敌方全员出局', bomb: 'C4 已引爆', defuse: 'C4 已拆除', time: '时间耗尽' } as const;

/**
 * 引擎：唯一持有 Game / Renderer / Sfx / Input 的对象。
 *   rAF → 固定 64Hz 物理步 → 插值渲染 → 15Hz 发布 HUD 快照到 store
 * React 只负责创建/销毁它以及订阅 store，从不驱动帧。
 */
export class Engine {
  readonly game = new Game();
  readonly renderer: Renderer;
  readonly sfx: Sfx;
  readonly input: Input;
  private raf = 0;
  private last = 0;
  private acc = 0;
  private hudAt = 0;
  private seq = 0;
  private bannerUntil = 0;
  private ro: ResizeObserver;

  constructor(private canvas: HTMLCanvasElement) {
    this.game.on(e => this.onEvent(e));
    this.renderer = new Renderer(canvas, this.game);
    this.sfx = new Sfx(this.game);
    this.input = new Input(canvas, {
      active: () => ui.get().screen === 'game' && !ui.get().paused,
      look: (dx, dy) => this.look(dx, dy),
      key: c => this.key(c),
      wheel: d => this.wheel(d),
      lock: on => { if (!on && ui.get().screen === 'game') ui.set({ paused: true, showScore: false, showBuy: false }); },
    });
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas.parentElement!);
    this.applySettings(); this.resize();
    this.raf = requestAnimationFrame(this.frame);
  }
  private resize() { const p = this.canvas.parentElement!; this.renderer.resize(p.clientWidth, p.clientHeight); }
  dispose() { cancelAnimationFrame(this.raf); this.ro.disconnect(); this.input.dispose(); this.sfx.dispose(); this.renderer.dispose(); }

  // ───────────── 供 UI 调用 ─────────────
  applySettings() { const s = ui.get().settings; this.sfx.setVolume(s.volume); this.renderer.setQuality(s.high); this.resize(); }
  start() {
    this.sfx.unlock();
    ui.set({ screen: 'game', paused: false, feed: [], hit: null, hurt: null });
    this.game.start(ui.get().settings);
    this.acc = 0; this.publish(true);
    void this.input.lock();
  }
  resume() { this.sfx.unlock(); this.input.clear(); ui.set({ paused: false }); void this.input.lock(); }
  toMenu() { this.game.phase = 'idle'; this.input.unlock(); ui.set({ screen: 'menu', paused: false }); }

  // ───────────── 输入 ─────────────
  private look(dx: number, dy: number) {
    const a = this.game.me;
    if (!a?.alive || Math.abs(dx) > 600 || Math.abs(dy) > 600) return; // 丢弃部分浏览器的锁定跳变
    const k = 0.0021 * ui.get().settings.sens * (a.scoped ? 0.24 : 1);
    a.yaw -= dx * k;
    a.pitch = clamp(a.pitch - dy * k, -1.54, 1.54);
    this.renderer.vm.look(dx, dy);
  }
  private wheel(d: number) {
    const a = this.game.me;
    if (!a?.alive) { this.game.cycleSpectate(d); return; }
    const own = SLOTS.filter(s => a.slots[s]);
    this.game.selectSlot(a, own[(own.indexOf(a.slot) + d + own.length) % own.length]);
  }
  private key(c: string) {
    const g = this.game, a = g.me;
    if (c === 'Tab') { ui.set({ showScore: true }); return; }
    if (c === '-Tab') { ui.set({ showScore: false }); return; }
    if (c === 'KeyP' || c === 'Escape') { if (this.input.locked) this.input.unlock(); else ui.set({ paused: true }); return; }
    if (c === 'KeyB') { ui.set({ showBuy: !ui.get().showBuy && g.canBuy }); return; }
    if (!a.alive) {
      if (c === 'Mouse0' || c === 'Mouse2') g.cycleSpectate(c === 'Mouse0' ? 1 : -1);
      if (c === 'KeyF' && g.takeover()) this.banner(`已接管 ${g.me.name}`, '你现在操控这名队友', 'info', 2);
      return;
    }
    if (ui.get().showBuy && /^Digit[1-6]$/.test(c)) {
      const n = +c[5], { primary, secondary } = g.loadout;
      const P: WeaponId[] = ['kr7', 'vx4', 'lr90'], S: WeaponId[] = ['wren', 'hush', 'basilisk'];
      g.setLoadout(n < 4 ? P[n - 1] : primary, n > 3 ? S[n - 4] : secondary);
      return;
    }
    if (/^Digit[1-3]$/.test(c)) g.selectSlot(a, SLOTS[+c[5] - 1]);
    if (c === 'KeyQ') g.selectSlot(a, a.lastSlot);
    if (c === 'KeyG') g.dropBomb(a);
  }
  private applyInput() {
    const a = this.game.me, i = a.intent, on = (...c: string[]) => this.input.on(...c);
    this.input.sample();
    if (!a.alive) return;
    i.fwd = +on('KeyW', 'ArrowUp') - +on('KeyS', 'ArrowDown');
    i.side = +on('KeyD', 'ArrowRight') - +on('KeyA', 'ArrowLeft');
    i.jump = on('Space'); i.crouch = on('ControlLeft', 'KeyC'); i.walk = on('ShiftLeft');
    i.use = on('KeyE'); i.reload = on('KeyR'); i.fire = on('Mouse0'); i.alt = on('Mouse2');
  }

  // ───────────── 帧循环 ─────────────
  private frame = (t: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(0.1, (t - this.last) / 1000 || 0);
    this.last = t;
    const s = ui.get(), g = this.game;
    if (s.screen === 'menu' || g.phase === 'idle') { this.renderer.frameMenu(t / 1000, dt); return; }
    if (!s.paused && s.screen === 'game') {
      this.acc += dt;
      while (this.acc >= RULES.tick) { this.applyInput(); g.tick(RULES.tick); this.acc -= RULES.tick; }
      if (g.phase === 'over') { ui.set({ screen: 'over' }); this.input.unlock(); }
    }
    this.renderer.frame(this.acc / RULES.tick, s.paused ? 0 : dt);
    this.hudAt += dt;
    if (this.hudAt > 1 / 15) { this.hudAt = 0; this.publish(false); }
  };

  /** 把模拟状态压平成 UI 快照 */
  private publish(force: boolean) {
    const g = this.game, v = g.view, me = g.me, w = v.weapon, b = g.bomb, now = g.time, s = ui.get();
    const live = g.phase === 'live', site = g.canPlant(me);
    let hint = '';
    if (me.alive && live && !me.action) {
      if (site) hint = '按住 E 安放 C4';
      else if (g.canDefuse(me)) hint = '按住 E 拆除 C4';
      else if (me.hasBomb) hint = '你携带着 C4：前往 A 点或 B 点（G 丢弃）';
    }
    ui.set({
      phase: g.phase, round: g.round, pistol: g.pistol, clock: Math.max(0, Math.ceil(g.phaseEnd - now)),
      scoreT: g.score.T, scoreCT: g.score.CT, aliveT: g.alive('T').length, aliveCT: g.alive('CT').length,
      hp: Math.max(0, Math.round(v.hp)), armor: v.armor, helmet: v.helmet, team: v.team, bodyTeam: g.body.team, alive: me.alive,
      weapon: w.def.id, mag: w.mag, reserve: w.reserve, magMax: w.def.mag, slot: v.slot,
      primary: v.slots.primary?.def.id ?? null, secondary: v.slots.secondary?.def.id ?? null,
      reload: v.reloading ? clamp((now - v.reloadStart) / (v.reloadEnd - v.reloadStart), 0, 1) : 0,
      zone: zoneAt(v.pos)?.name ?? '', hasBomb: v.hasBomb, bombMode: b.mode, bombLeft: b.mode === 'planted' ? Math.ceil(b.explodeAt - now) : 0,
      action: v.action, actionT: v.action ? v.actionT / (v.action === 'plant' ? RULES.plant : RULES.defuse) : 0, hint,
      specName: me.alive || v === me ? '' : v.name, takenOver: me.alive && g.controlled !== g.meId ? me.name : '', canTake: g.canTakeover,
      buyPrimary: g.loadout.primary, buySecondary: g.loadout.secondary, canBuy: g.canBuy,
      showBuy: s.showBuy && g.canBuy,
      feed: s.feed.some(f => now - f.at > 6) ? s.feed.filter(f => now - f.at <= 6) : s.feed,
      banner: s.banner && now > this.bannerUntil ? null : s.banner,
    });
    if (force || s.showScore || g.phase === 'over') {
      ui.set({ rows: g.actors.map(a => ({ id: a.id, name: a.name, team: a.team, kills: a.kills, deaths: a.deaths, alive: a.alive, bomb: a.hasBomb && a.team === g.body.team, you: a.id === g.meId })) });
    }
  }
  private banner(title: string, sub: string, tone: 'T' | 'CT' | 'info', dur: number) {
    this.bannerUntil = this.game.time + dur;
    ui.set({ banner: { id: ++this.seq, title, sub, tone } });
  }

  private onEvent(e: GameEvent) {
    const g = this.game;
    switch (e.t) {
      case 'kill': {
        const k = g.actors[e.by], v = g.actors[e.id];
        ui.set({ feed: [...ui.get().feed, { id: ++this.seq, killer: e.by === e.id ? '' : k.name, victim: v.name, kt: k.team, vt: v.team, weapon: e.weapon, head: e.head, mine: e.by === g.controlled || e.id === g.meId, at: g.time }].slice(-6) });
        if (e.by === g.controlled && e.id !== e.by) ui.set({ hit: { n: ++this.seq, group: e.head ? 'head' : 'chest', kill: true } });
        break;
      }
      case 'hit':
        if (e.by === g.controlled && e.id !== e.by) ui.set({ hit: { n: ++this.seq, group: e.group, kill: false } });
        if (e.id === g.controlled && e.by !== e.id) {
          const a = g.me; ui.set({ hurt: { n: ++this.seq, angle: angDiff(yawTo(a.pos, g.actors[e.by].pos), a.yaw) } });
        }
        break;
      case 'round': {
        ui.set({ feed: [], hurt: null, hit: null, showBuy: !e.pistol, winner: null });
        const t = g.body.team === 'T' ? '攻方 · 余烬商队' : '守方 · 铜绿卫';
        const half = e.n === RULES.half + 1 ? '攻守互换 — ' : '';
        this.banner(e.pistol ? `第 ${e.n} 回合 · 手枪局` : `第 ${e.n} 回合`, `${half}${t}${g.body.hasBomb ? ' — C4 在你手上' : ''}`, g.body.team, 4);
        break;
      }
      case 'planted': this.banner('C4 已安放', `${g.bomb.site} 点 · ${RULES.fuse} 秒后引爆`, 'T', 3); break;
      case 'bombPick': if (e.id === g.controlled) this.banner('你拾取了 C4', '', 'info', 2); break;
      case 'end':
        ui.set({ winner: e.winner, endReason: e.reason });
        this.banner(e.winner === g.body.team ? '回合胜利' : '回合失利', `${e.winner === 'T' ? '攻方' : '守方'}获胜 — ${REASON[e.reason]}`, e.winner, RULES.post);
        break;
      default: break;
    }
  }
}

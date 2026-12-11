import { Match, hold, type Config } from './game/match'
import { Synth } from './game/audio'
import { place, point, clamp } from './game/world'
import { Display } from './view/render'

export type Panel = 'gear' | 'help' | 'settings' | 'none'
export type Phase = 'ready' | 'live' | 'pause'
export const snapshot = (game: Match) => {
  const a = game.me,
    b = game.bomb
  return {
    place: place(a),
    name: a.name,
    cam: a.id,
    eye: point(a.x, a.z),
    yaw: a.yaw,
    round: game.round,
    clock: Math.max(0, b.site ? b.timer : game.remaining),
    actors: game.actors.map((p) => ({
      name: p.name,
      x: p.x,
      z: p.z,
      id: p.id,
      team: p.team,
      alive: p.alive,
      hp: Math.ceil(p.hp),
      seen: p.seen > 0,
      last: p.lastSeen,
      kills: p.kills,
      deaths: p.deaths,
    })),
    armor: Math.ceil(a.armor),
    hp: Math.ceil(a.hp),
    spread: a.spread * 470 + a.speed * 1.04,
    items: a.items.map((s) => s?.id || null),
    slot: a.slot,
    gun: a.gun,
    id: a.item.id,
    ammo: a.item.ammo,
    reserve: a.item.reserve,
    reload: a.reload / a.gun.reload || 0,
    zoom: game.zoom,
    score: { ...game.score },
    feed: game.feed.slice(),
    carrier: b.carrier,
    site: b.site,
    bomb: point(game.bombPos.x, game.bombPos.z),
    config: game.config,
    pistol: game.pistol,
    action: a.action || game.canAct(a),
    progress: a.action ? a.progress / hold[a.action] : 0,
    hit: game.hit,
    head: game.critical,
    hurt: game.hurt,
    angle: game.hurtAngle,
    observing: !game.player.alive,
    canTake: !game.player.alive && a.alive,
    winner: game.result?.winner,
    reason: game.result?.reason,
    next: game.result ? Math.ceil(game.result.end - game.time) : 0,
  }
}
export type Hud = ReturnType<typeof snapshot>
export class Engine {
  game = new Match()
  audio = new Synth()
  display: Display
  phase: Phase = 'ready'
  panel: Panel = 'none'
  heldTab = false
  sensitivity = 1
  fallback = false
  locking = false
  raf = 0
  last = 0
  debt = 0
  lastSnapshot = 0
  slow = 0
  canvas: HTMLCanvasElement
  notify: () => void
  private abort = new AbortController()
  constructor(canvas: HTMLCanvasElement, tags: HTMLElement, notify: () => void) {
    this.canvas = canvas
    this.notify = notify
    this.display = new Display(canvas, tags)
    this.game.sound = (name, p) => this.audio.play(name, this.game.me, p)
    const opts = { signal: this.abort.signal }
    window.addEventListener(
      'resize',
      () => {
        this.display.resize()
        this.draw()
      },
      opts
    )
    document.addEventListener(
      'pointerlockchange',
      () => {
        this.locking = false
        if (document.pointerLockElement === canvas) this.fallback = false
        else if (this.phase === 'live') this.pause()
      },
      opts
    )
    document.addEventListener('pointerlockerror', () => this.unlockFallback(), opts)
    window.addEventListener(
      'blur',
      () => {
        if (this.phase === 'live') this.pause()
      },
      opts
    )
    window.addEventListener('contextmenu', (e) => e.preventDefault(), opts)
    window.addEventListener('keydown', this.keyDown, opts)
    window.addEventListener(
      'keyup',
      (e) => {
        this.game.keys.delete(e.code)
        if (e.code === 'Tab') {
          this.heldTab = false
          notify()
        }
      },
      opts
    )
    window.addEventListener(
      'mousemove',
      (e) => {
        if (this.phase !== 'live') return
        const k = this.sensitivity * (this.game.zoom ? 0.00077 : 0.0022)
        this.game.look(e.movementX * k, e.movementY * k)
      },
      opts
    )
    window.addEventListener(
      'mousedown',
      (e) => {
        if (this.phase !== 'live') return
        if (e.button === 0) {
          if (this.game.player.alive) {
            this.game.shoot = true
            this.game.fire(this.game.player)
          } else this.game.observe()
        }
        if (e.button === 2) this.game.toggleScope()
      },
      opts
    )
    window.addEventListener(
      'mouseup',
      (e) => {
        if (e.button === 0) this.game.shoot = false
      },
      opts
    )
    window.addEventListener(
      'wheel',
      (e) => {
        if (this.phase !== 'live') return
        const a = this.game.player
        let i = a.slot
        do {
          i = (i + (e.deltaY > 0 ? 1 : 2)) % 3
        } while (!a.items[i])
        this.game.select(i)
      },
      opts
    )
    this.draw()
  }
  private keyDown = (e: KeyboardEvent) => {
    if (e.repeat) return
    const key = e.code,
      g = this.game
    if (['Tab', 'Space', 'KeyB', 'KeyH'].includes(key)) e.preventDefault()
    if (key === 'Escape') {
      if (this.panel !== 'none') this.menu('none')
      else if (this.phase === 'live') this.pause()
      return
    }
    if (key === 'KeyB' || key === 'KeyH') {
      const next = key === 'KeyB' ? 'gear' : 'help'
      this.menu(this.panel === next ? 'none' : next)
      return
    }
    if (this.panel !== 'none') return
    if (key === 'Tab') {
      this.heldTab = true
      this.notify()
      return
    }
    if (this.phase !== 'live') {
      if (key === 'Enter' || key === 'Space') this.start()
      return
    }
    g.keys.add(key)
    if (key === 'Space') g.jump = true
    if (key === 'KeyR') g.reload(g.player)
    if (key === 'KeyF') g.possess()
    if (key === 'KeyQ') {
      if (!g.player.alive) g.observe()
      else g.select(g.player.slot === 0 ? 1 : g.player.items[0] ? 0 : g.player.slot === 1 ? 2 : 1)
    }
    if (/^Digit[123]$/.test(key)) g.select(Number(key[5]) - 1)
  }
  private unlockFallback() {
    if (this.phase === 'live') {
      this.fallback = true
      this.locking = false
      this.notify()
    }
  }
  start() {
    if (this.phase === 'live') return
    this.audio.wake()
    this.audio.play('start', this.game.me)
    this.phase = 'live'
    this.panel = 'none'
    this.heldTab = false
    this.last = performance.now()
    this.fallback = false
    this.locking = true
    try {
      const request = this.canvas.requestPointerLock()
      request?.catch(() => this.unlockFallback())
    } catch {
      this.unlockFallback()
    }
    this.notify()
    this.raf = requestAnimationFrame(this.tick)
  }
  private pause() {
    this.phase = 'pause'
    this.heldTab = false
    this.locking = false
    this.game.clearInput()
    this.debt = 0
    if (document.pointerLockElement) document.exitPointerLock()
    cancelAnimationFrame(this.raf)
    this.draw()
    this.notify()
  }
  menu(p: Panel) {
    if (this.phase === 'live') this.pause()
    this.panel = p
    this.heldTab = false
    this.notify()
  }
  configure(config: Config) {
    this.game.reset(config)
    this.phase = 'ready'
    this.panel = 'none'
    this.display.resize()
    this.draw()
    this.notify()
  }
  private draw() {
    this.display.draw(this.game, this.phase === 'ready')
  }
  // Rendering runs independently of fixed 60 Hz world steps. React only receives snapshots.
  private tick = (now: number) => {
    if (this.phase !== 'live') return
    const elapsed = Math.max(0, (now - this.last) * 0.001)
    this.last = now
    this.debt += Math.min(elapsed, 0.25)
    while (this.debt >= 1 / 60) {
      this.game.update(1 / 60)
      this.debt -= 1 / 60
    }
    if (elapsed > 0.044 && ++this.slow === 7) {
      const r = this.display.renderer
      r.setPixelRatio(Math.min(r.getPixelRatio(), elapsed > 0.095 ? 0.58 : 0.84))
    }
    this.draw()
    if (now - this.lastSnapshot > 32) {
      this.lastSnapshot = now
      this.notify()
    }
    this.raf = requestAnimationFrame(this.tick)
  }
  dispose() {
    this.abort.abort()
    cancelAnimationFrame(this.raf)
    if (document.pointerLockElement === this.canvas) document.exitPointerLock()
    this.display.dispose()
    this.audio.dispose()
  }
}

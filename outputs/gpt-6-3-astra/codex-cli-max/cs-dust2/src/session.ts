import { defaults, type Settings, type Slot } from './game/gear'
import { controls, Simulation, STEP } from './game/simulation'
import { Sound } from './game/audio'
import { Renderer } from './view/renderer'
import { radar } from './ui/radar'

export type Modal = 'options' | 'loadout' | 'help' | null
export class Session {
  sim = new Simulation(defaults)
  screen: 'ready' | 'running' | 'paused' = 'ready'
  modal: Modal = null
  tab = false
  error = ''
  fallback = false
  private audio = new Sound()
  private view?: Renderer
  private canvas?: HTMLCanvasElement
  private map?: (sim: Simulation) => void
  private frameId = 0
  private then = 0
  private accumulator = 0
  private uiTime = 0
  private dirty = true
  private version = 0
  private listeners = new Set<() => void>()
  subscribe = (fn: () => void) => {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }
  snapshot = () => this.version
  emit = () => {
    this.version++
    this.listeners.forEach((fn) => fn())
  }
  private bind() {
    this.sim.effect = (e) => {
      if (e.kind === 'sound') this.audio.play(e, this.sim.player)
      else this.view?.effect(e, this.sim.playerId)
    }
  }
  mount(canvas: HTMLCanvasElement, map: HTMLCanvasElement, labels: HTMLElement) {
    this.canvas = canvas
    try {
      this.view = new Renderer(canvas, labels)
    } catch (e) {
      this.error = '无法启动 3D 画面，请使用支持 WebGL 2 的浏览器并开启硬件加速。'
      console.error(e)
      this.emit()
      return
    }
    this.map = radar(map)
    this.bind()
    window.addEventListener('resize', this.resize)
    window.addEventListener('keydown', this.keyDown)
    window.addEventListener('keyup', this.keyUp)
    window.addEventListener('blur', this.blur)
    document.addEventListener('pointerlockchange', this.lockChange)
    document.addEventListener('pointerlockerror', this.lockError)
    document.addEventListener('mousemove', this.look)
    document.addEventListener('mousedown', this.down)
    document.addEventListener('mouseup', this.up)
    document.addEventListener('wheel', this.wheel, { passive: false })
    document.addEventListener('contextmenu', this.noMenu)
    this.frameId = requestAnimationFrame(this.frame)
    return () => {
      cancelAnimationFrame(this.frameId)
      window.removeEventListener('resize', this.resize)
      window.removeEventListener('keydown', this.keyDown)
      window.removeEventListener('keyup', this.keyUp)
      window.removeEventListener('blur', this.blur)
      document.removeEventListener('pointerlockchange', this.lockChange)
      document.removeEventListener('pointerlockerror', this.lockError)
      document.removeEventListener('mousemove', this.look)
      document.removeEventListener('mousedown', this.down)
      document.removeEventListener('mouseup', this.up)
      document.removeEventListener('wheel', this.wheel)
      document.removeEventListener('contextmenu', this.noMenu)
      this.view?.dispose()
      this.audio.dispose()
    }
  }
  private resize = () => {
    this.dirty = true
    this.view?.resize()
  }
  private frame = (now: number) => {
    this.frameId = requestAnimationFrame(this.frame)
    const dt = this.then ? Math.min((now - this.then) / 1000, 0.25) : 0
    this.then = now
    if (this.screen === 'running') {
      this.view?.measure(dt)
      this.accumulator += dt
      while (this.accumulator >= STEP) {
        this.sim.update()
        this.accumulator -= STEP
      }
      this.uiTime += dt
      if (this.uiTime > 1 / 30) {
        this.uiTime = 0
        this.map?.(this.sim)
        this.emit()
      }
      this.dirty = true
    }
    if (this.dirty) {
      this.view?.render(this.sim, dt, this.screen !== 'running')
      if (this.screen !== 'running') this.map?.(this.sim)
      this.dirty = false
    }
  }
  private noMenu = (e: MouseEvent) => e.preventDefault()
  private keyDown = (e: KeyboardEvent) => {
    const s = this.sim,
      k = e.code
    if (k === 'Escape') {
      if (this.modal) this.show(null)
      else if (this.screen === 'running') this.pause()
      return
    }
    if (this.modal) return
    if (k === 'Tab') {
      e.preventDefault()
      this.tab = true
      this.emit()
      return
    }
    if (e.repeat) return
    if (k === 'KeyB') {
      this.show('loadout')
      return
    }
    if (k === 'KeyH') {
      this.show('help')
      return
    }
    if (k === 'KeyM') {
      this.mute()
      return
    }
    if (k === 'Enter' && this.screen !== 'running') {
      e.preventDefault()
      this.start()
      return
    }
    if (this.screen !== 'running') return
    if (k === 'KeyP') {
      this.pause()
      return
    }
    s.input.keys.add(k)
    if (k === 'Space') {
      e.preventDefault()
      if (s.player.alive) s.input.jump = true
      else s.takeOver()
    } else if (k === 'KeyR') s.reload()
    else if (k === 'KeyG') s.drop()
    else if (k === 'KeyE') s.input.action = true
    else if (k === 'KeyQ') s.cycle(-1)
    else if (['Digit1', 'Digit2', 'Digit3'].includes(k)) {
      const n = (Number(k.at(-1)) - 1) as Slot
      if (s.player.bag[n] && s.player.slot !== n) {
        s.player.select(n)
        s.sound('swap')
      }
    }
  }
  private keyUp = (e: KeyboardEvent) => {
    this.sim.input.keys.delete(e.code)
    if (e.code === 'KeyE') this.sim.input.action = false
    if (e.code === 'Tab') {
      this.tab = false
      this.emit()
    }
  }
  private look = (e: MouseEvent) => {
    if (this.screen === 'running' && (document.pointerLockElement || this.fallback))
      this.sim.look(e.movementX, e.movementY)
  }
  private down = (e: MouseEvent) => {
    if (this.screen !== 'running') return
    if (e.button === 0) {
      this.sim.input.firing = this.sim.input.click = true
      if (!this.sim.player.alive) this.sim.takeOver()
    }
    if (e.button === 2) this.sim.scope()
  }
  private up = (e: MouseEvent) => {
    if (e.button === 0) this.sim.input.firing = false
  }
  private wheel = (e: WheelEvent) => {
    if (this.screen !== 'running') return
    e.preventDefault()
    this.sim.cycle(e.deltaY > 0 ? 1 : -1)
  }
  private lockError = () => {
    if (this.screen !== 'running') return
    this.fallback = true
    this.sim.message('鼠标未锁定 · 移动鼠标转向，按 P 暂停')
  }
  private lockChange = () => {
    if (!document.pointerLockElement && this.screen === 'running' && !this.fallback) this.pause()
  }
  private blur = () => {
    this.tab = false
    if (this.screen === 'running') this.pause()
    else this.emit()
  }
  start = () => {
    if (this.error || !this.canvas) return
    this.audio.volume = this.sim.settings.volume
    this.audio.enable()
    this.modal = null
    this.screen = 'running'
    this.fallback = false
    this.then = 0
    this.accumulator = 0
    this.sim.input = controls()
    this.emit()
    try {
      if (this.canvas.requestPointerLock) this.canvas.requestPointerLock()?.catch(this.lockError)
      else this.lockError()
    } catch {
      this.lockError()
    }
  }
  pause = () => {
    this.dirty = true
    this.screen = 'paused'
    this.sim.input = controls()
    this.tab = false
    this.audio.silence()
    if (document.pointerLockElement) document.exitPointerLock()
    this.emit()
  }
  show = (m: Modal) => {
    if (this.screen === 'running') this.pause()
    this.modal = m
    this.tab = false
    this.emit()
  }
  configure = (s: Settings) => {
    this.sim = new Simulation(s)
    this.bind()
    this.screen = 'ready'
    this.modal = null
    this.dirty = true
    this.emit()
  }
  preferences = (n: Partial<Settings>) => {
    Object.assign(this.sim.settings, n)
    this.audio.volume = this.sim.settings.volume
    this.emit()
  }
  mute = () => this.preferences({ volume: this.sim.settings.volume ? 0 : 0.58 })
}

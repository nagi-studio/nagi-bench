import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState, useReducer } from 'react'
import { Game, input } from './game.ts'
import { View } from './view.ts'
import { Synth } from './audio.ts'
import { Menu } from './Menu.tsx'
import { Hud } from './Hud.tsx'
import { Icon } from './icons.tsx'
import './style.css'

type Mode = 'ready' | 'play' | 'pause'
function App() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [runtime] = useState(() => ({
    game: new Game(),
    view: undefined as View | undefined,
    synth: new Synth(),
    mode: 'ready' as Mode,
    menu: false,
    dirty: true,
  }))
  const [, update] = useReducer((n) => n + 1, 0)
  const { game, mode, menu, synth } = runtime
  function setMode(mode: Mode) {
    runtime.mode = mode
    runtime.game.input = input()
    runtime.dirty = true
    if (mode !== 'play') {
      if (document.pointerLockElement) document.exitPointerLock()
      if (synth.ctx) void synth.ctx.suspend()
    }
    update()
  }
  function settings() {
    if (runtime.mode === 'play') setMode('pause')
    runtime.menu = !runtime.menu
    update()
  }
  function toggleMute() {
    synth.mute(!synth.muted)
    update()
  }
  function start() {
    if (!runtime.view || runtime.menu || runtime.mode === 'play') return
    if (runtime.mode === 'ready') runtime.game.me.pitch = 0
    synth.start()
    synth.play('start', 0.68)
    setMode('play')
    // Some embedded browsers block pointer lock. Mouse movement still works there.
    try {
      canvas.current?.requestPointerLock()?.catch(() => {})
    } catch {}
  }
  useEffect(() => {
    const el = canvas.current!,
      v = new View(el)
    runtime.view = v
    let last = performance.now(),
      frame = 0,
      acc = 0,
      hud = 0
    const dt = 1 / 60
    function loop(now: number) {
      const g = runtime.game,
        active = runtime.mode === 'play'
      if (active) {
        v.adapt(now - last)
        acc += Math.min(0.2, Math.max(0, (now - last) / 1000))
        while (acc >= dt) {
          g.tick(dt)
          acc -= dt
        }
      }
      last = now
      if (active || runtime.dirty) {
        v.draw(g)
        if (runtime.dirty || now - hud > 32) {
          hud = now
          update()
        }
        runtime.dirty = false
      }
      frame = requestAnimationFrame(loop)
    }
    game.sound = synth.play
    loop(last)
    const abort = new AbortController()
    function on<K extends keyof WindowEventMap>(name: K, fn: (e: WindowEventMap[K]) => void) {
      window.addEventListener(name, fn, { signal: abort.signal })
    }
    on('resize', () => {
      v.resize()
      runtime.dirty = true
    })
    on('blur', () => {
      if (runtime.mode === 'play') setMode('pause')
    })
    on('contextmenu', (e) => e.preventDefault())
    on('keydown', (e) => {
      if (e.repeat) return
      const g = runtime.game,
        k = e.code
      if (k === 'KeyM') toggleMute()
      if (k === 'KeyB') {
        settings()
        return
      }
      if (k === 'Escape') {
        if (runtime.menu) settings()
        else if (runtime.mode === 'play') setMode('pause')
        return
      }
      if (runtime.mode !== 'play') {
        if (k === 'Enter' && e.target === document.body) start()
        return
      }
      g.input.keys.add(k)
      if (k === 'Space') e.preventDefault()
      if (k === 'KeyR') g.reload()
      if (k === 'KeyQ') g.take()
      if (['Digit1', 'Digit2', 'Digit3'].includes(k)) g.switch(Number(k[5]) - 1)
    })
    on('keyup', (e) => runtime.game.input.keys.delete(e.code))
    on('mousemove', (e) => {
      const g = runtime.game,
        a = g.me
      if (!a.hp || runtime.mode !== 'play' || g.winner) return
      const f = g.settings.sensitivity * (a.scope ? 0.00069 : 0.0021)
      a.yaw += e.movementX * f
      a.pitch = Math.max(-1.47, Math.min(1.47, a.pitch - e.movementY * f))
    })
    on('mousedown', (e) => {
      if (runtime.mode !== 'play') return
      const g = runtime.game
      if (e.button === 0) g.input.tap = g.input.firing = true
      if (e.button === 2) g.zoom()
    })
    on('mouseup', (e) => {
      if (!e.button) runtime.game.input.firing = false
    })
    on('wheel', (e) => {
      if (runtime.mode !== 'play') return
      const g = runtime.game
      let slot = g.me.slot
      do slot = (slot + (e.deltaY > 0 ? 1 : 2)) % 3
      while (!g.me.guns[slot])
      g.switch(slot)
    })
    document.addEventListener(
      'pointerlockchange',
      () => {
        if (!document.pointerLockElement && runtime.mode === 'play') setMode('pause')
      },
      { signal: abort.signal },
    )
    return () => {
      abort.abort()
      cancelAnimationFrame(frame)
      v.dispose()
      void synth.ctx?.close()
    }
  }, [])
  return (
    <main className={mode}>
      <canvas className="scene" ref={canvas} onClick={start} />
      <Hud g={game} view={runtime.view} playing={mode === 'play'} />
      {mode !== 'play' && (
        <>
          <div className="tools">
            <button title={synth.muted ? '开启声音 (M)' : '静音 (M)'} onClick={toggleMute}>
              <Icon name={synth.muted ? 'mute' : 'sound'} size={21} />
            </button>
            <button title="对战设置 (B)" onClick={settings}>
              <Icon name="gear" size={21} />
            </button>
          </div>
          <section className="launch">
            <div className="buttons">
              <button className="start" onClick={start}>
                <Icon name="play" size={21} />
                {mode === 'ready' ? '点击开始战斗' : '继续战斗'}
              </button>
              <button className="config" onClick={settings}>
                <Icon name="case" size={22} />
                装备配置
              </button>
            </div>
            <div className="guide">
              <span>
                <kbd>WASD</kbd> 移动
              </span>
              <span>
                <kbd>空格</kbd> 跳跃
              </span>
              <span>
                <kbd>R</kbd> 换弹
              </span>
              <span>
                <kbd>E</kbd> 安放 / 拆除
              </span>
              <span>
                <kbd>ESC</kbd> 暂停
              </span>
            </div>
          </section>
        </>
      )}
      {menu && (
        <Menu
          paused={mode === 'pause'}
          settings={game.settings}
          close={settings}
          apply={(s) => {
            runtime.game = new Game(s)
            runtime.game.sound = synth.play
            runtime.menu = false
            setMode('ready')
          }}
        />
      )}
    </main>
  )
}
createRoot(document.querySelector('#root')!).render(<App />)

import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Game, guns } from './game'
import { walls, sites } from './map'
import { createView } from './view'
import { unlock, sound } from './audio'
import './style.css'

function radar(c: CanvasRenderingContext2D, g: Game) {
  c.setTransform(5, 0, 0, 5, 192, 192)
  c.fillStyle = '#566369'
  c.fillRect(-39, -39, 78, 78)
  c.fillStyle = '#152029'
  for (const w of walls) c.fillRect(w.x - w.w / 2, w.z - w.d / 2, w.w, w.d)
  c.font = 'bold 5px Arial'
  c.textAlign = 'center'
  sites.forEach((p, i) => {
    c.fillStyle = '#ffbf55'
    c.fillText(i ? 'B' : 'A', p.x, p.z + 1.5)
  })
  for (const p of g.units) {
    if (!p.hp || (p.team !== g.team && p.seen <= g.time)) continue
    c.save()
    c.translate(p.x, p.z)
    c.rotate(-p.yaw)
    c.fillStyle =
      p === g.me ? '#fff' : p.team === g.team ? '#4be2d3' : '#ff5651'
    c.beginPath()
    if (p === g.me) {
      c.moveTo(0, -3.5)
      c.lineTo(2.4, 2)
      c.lineTo(0, 1)
      c.lineTo(-2.4, 2)
    } else c.arc(0, 0, 1.42, 0, 7)
    c.fill()
    c.restore()
  }
  c.strokeStyle = '#ffbe41'
  c.lineWidth = 0.8
  c.strokeRect(g.bomb.x - 2, g.bomb.z - 2, 4, 4)
}
function App() {
  const game = useRef<Game>()
  if (!game.current) game.current = new Game()
  const g = game.current
  const world = useRef<HTMLCanvasElement>(null),
    map = useRef<HTMLCanvasElement>(null)
  const [, render] = useState(0)
  const [team, setTeam] = useState(0),
    [kit, setKit] = useState(0)
  const [started, start] = useState(false)
  useEffect(() => {
    const canvas = world.current!,
      view = createView(canvas),
      c = map.current!.getContext('2d')!
    const events = new AbortController()
    function on<K extends keyof DocumentEventMap>(
      name: K,
      fn: (e: DocumentEventMap[K]) => void,
    ) {
      document.addEventListener(name, fn, { signal: events.signal })
    }
    on('pointerlockchange', () => {
      g.active = document.pointerLockElement === canvas
      g.keys.clear()
      g.fire = false
      render((v) => v + 1)
    })
    on('mousemove', (e) => {
      if (!g.active || !g.me.hp) return
      const rate = g.zoom ? 0.00065 : 0.0022
      g.me.yaw -= e.movementX * rate
      g.me.pitch = Math.max(
        -1.48,
        Math.min(1.48, g.me.pitch - e.movementY * rate),
      )
    })
    on('mousedown', (e) => {
      if (!g.active) return
      if (e.button === 0) {
        g.fire = true
        if (g.me.hp && !g.end && !g.me.use) g.shoot(g.me)
      }
      if (e.button === 2 && g.me.index === 2 && g.me.hp && !g.me.reload) {
        g.zoom = !g.zoom
        sound('zoom')
      }
    })
    on('contextmenu', (e) => e.preventDefault())
    on('mouseup', (e) => {
      if (!e.button) g.fire = false
    })
    on('keydown', (e) => {
      if (!g.active) return
      g.keys.add(e.code)
      if ('123'.includes(e.key)) g.switch(+e.key - 1)
      if (e.code === 'KeyF') g.takeover()
    })
    on('keyup', (e) => g.keys.delete(e.code))
    let dirty = true
    window.addEventListener('resize', () => (dirty = true), {
      signal: events.signal,
    })
    let id = 0,
      last = performance.now(),
      acc = 0,
      ui = 0
    function frame(t: number) {
      const dt = Math.min(0.12, (t - last) / 1000)
      last = t
      if (g.active) {
        acc += dt
        while (acc >= 1 / 60) {
          g.tick(1 / 60)
          acc -= 1 / 60
        }
      }
      if ((g.active || dirty) && t - ui > 33) {
        radar(c, g)
        render((v) => v + 1)
        ui = t
      }
      if (g.active || dirty) {
        view.draw(g)
        dirty = false
      }
      id = requestAnimationFrame(frame)
    }
    id = requestAnimationFrame(frame)
    return () => {
      events.abort()
      cancelAnimationFrame(id)
      view.dispose()
    }
  }, [])
  function deploy(reset: boolean) {
    unlock()
    if (reset) {
      g.round = 0
      g.score = [0, 0]
      g.team = team
      g.primary = kit === 0 ? -1 : kit === 4 ? team : kit - 1
      g.side = kit === 4 ? 5 : team + 3
      g.reset()
      start(true)
    }
    world.current!.requestPointerLock()
  }
  const p = g.me,
    clock = Math.max(0, Math.ceil(g.left)),
    pad = (n: number) => String(n).padStart(2, '0')
  const gap = 5 + p.heat * 120
  const area =
    p.z > 26
      ? 'T 出生点'
      : p.z < -25
        ? 'CT 出生点'
        : p.x < -12
          ? p.z < -12
            ? 'B 点'
            : 'B 洞'
          : p.x > 14
            ? p.z < -10
              ? 'A 点'
              : 'A 大道'
            : p.x > 6
              ? '猫道'
              : '中门'
  return (
    <>
      <canvas ref={world} />
      <main>
        <aside>
          <canvas ref={map} width="384" height="384" />
          <strong>{area}</strong>
        </aside>
        <header>
          {[0, 1].map((i) => (
            <div key={i} className={i ? 'ct' : 't'}>
              <b>
                {i ? 'CT' : 'T'}　{g.score[i]}
              </b>
              <span>
                {g.units
                  .filter((u) => u.team === i)
                  .map((u) => (
                    <i key={u.id} style={{ opacity: u.hp ? 1 : 0.18 }} />
                  ))}
              </span>
            </div>
          ))}
          <section style={{ color: g.planted ? '#ff6456' : '' }}>
            <small>{g.planted ? 'C4 已安放' : 'ROUND ' + pad(g.round)}</small>
            {pad(Math.floor(clock / 60))}:{pad(clock % 60)}
          </section>
        </header>
        <article>
          {g.feed.slice(0, 5).map((f, i) => (
            <div key={i} style={{ color: f.team ? '#91d8ff' : '#ffc463' }}>
              {f.msg}
            </div>
          ))}
        </article>
        {g.zoom ? (
          <div className="scope" />
        ) : (
          <div className="cross">
            {[0, 90, 180, 270].map((a) => (
              <i
                key={a}
                style={{
                  transform: 'rotate(' + a + 'deg) translateY(' + gap + 'px)',
                }}
              />
            ))}
          </div>
        )}
        {g.hit > 0 && <div className="hit">×</div>}
        {g.hurt > 0 && <div className="hurt" />}
        <footer>
          <div>
            <em>✚</em> {p.hp} <span>◈ {Math.ceil(p.armor)}</span>
          </div>
          <small>
            {p === g.carrier ? '▣  携带 C4　' : ''}
            {p.team ? 'CT' : 'T'}　/　{p.name.toUpperCase()}
          </small>
          <div>
            <small>{p.reload > 0 ? '正在换弹' : p.gun.name}</small>{' '}
            {p.index === 6 ? '∞' : p.ammo[p.index]}{' '}
            <span>/ {p.index === 6 ? '—' : p.gun.mag}</span>
          </div>
        </footer>
        {g.active && (
          <div className="notice">
            {g.end ||
              (!p.hp
                ? '已阵亡　按 F 接管队友'
                : g.canUse(p)
                  ? '长按 E ' +
                    (g.planted ? '拆除' : '安放') +
                    ' C4　' +
                    Math.floor((p.use / (g.planted ? 5 : 3)) * 100) +
                    '%'
                  : '')}
          </div>
        )}
        {!g.active && (
          <nav>
            <div className="title">
              <b>SIROCCO</b>　风蚀城 <small> /　5 V 5　·　爆破模式</small>
            </div>
            <div className="row">
              <button className={!team ? 'sel' : ''} onClick={() => setTeam(0)}>
                T 进攻
              </button>
              <button className={team ? 'sel' : ''} onClick={() => setTeam(1)}>
                CT 防守
              </button>
              <select value={kit} onChange={(e) => setKit(+e.target.value)}>
                {[
                  '手枪局',
                  ...guns.slice(0, 3).map((w) => w.name),
                  '步枪 + 沙鹰',
                ].map((s, i) => (
                  <option key={s} value={i}>
                    {s}
                  </option>
                ))}
              </select>
              <button className="go" onClick={() => deploy(true)}>
                {started ? '重新开局' : '开始对战'}　 →
              </button>
              {started && (
                <button className="go" onClick={() => deploy(false)}>
                  继续
                </button>
              )}
            </div>
            <small>
              WASD 移动　空格 跳跃　左键 开火　右键 开镜　1–3 切换　R 换弹　E
              安拆　ESC 暂停
            </small>
          </nav>
        )}
      </main>
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)

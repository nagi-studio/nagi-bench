import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { Session } from './session'
import type { Simulation } from './game/simulation'
import { location } from './game/arena'
import { gear, type Team } from './game/gear'
import { Icon, Gun } from './ui/icons'
import { Modal, Board } from './ui/menus'
import './style.css'

function clock(time: number) {
  const t = Math.ceil(time)
  return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0')
}
function Score({ sim }: { sim: Simulation }) {
  const side = (team: Team) => (
    <div className={'team ' + team}>
      <div className="units">
        {sim.actors
          .filter((a) => a.team === team)
          .map((a) => (
            <span key={a.id} className={a.alive ? '' : 'dead'}>
              <Icon name="unit" size={18} />
            </span>
          ))}
      </div>
      <div className="emblem">
        <Icon name={team} size={27} />
      </div>
      <b>{sim.score[team]}</b>
    </div>
  )
  const planted = sim.bomb.state === 'planted'
  const time = planted ? sim.bomb.timer : sim.time
  return (
    <div className="score">
      {side('T')}
      <div className={'timer ' + (planted || time <= 10 ? 'danger' : '')}>
        <b>
          {planted && <Icon name="c4" size={20} />}
          {clock(time)}
        </b>
        <span>{planted ? sim.bomb.site + ' 点 · C4' : '回合 ' + String(sim.round).padStart(2, '0')}</span>
      </div>
      {side('CT')}
    </div>
  )
}
function Vitals({ sim: { player: a } }: { sim: Simulation }) {
  return (
    <div className="vitals">
      <div className={a.hp <= 25 ? 'critical' : ''}>
        <div>
          <Icon name="hp" size={26} />
          <b>{a.hp}</b>
        </div>
        <i>
          <span style={{ width: a.hp + '%' }} />
        </i>
      </div>
      <div>
        <div>
          <Icon name="armor" size={25} />
          <b>{a.armor}</b>
        </div>
        <i>
          <span style={{ width: a.armor + '%' }} />
        </i>
      </div>
    </div>
  )
}
function Ammo({ sim: { player: a } }: { sim: Simulation }) {
  return (
    <div className="ammo">
      <div className="slots">
        {a.bag.map(
          (w, i) =>
            w && (
              <div key={i} className={a.slot === i ? 'picked' : ''}>
                {i === a.slot && <b>{gear[w.key].name}</b>}
                <Gun id={w.key} />
                <kbd>{i + 1}</kbd>
              </div>
            )
        )}
      </div>
      <div className="readout">
        {a.slot !== 2 ? (
          <>
            <b className={a.current.rounds < 5 ? 'low' : ''}>{a.current.rounds}</b>
            <span>/</span>
            <strong>{a.current.stock}</strong>
            <Icon name="bullet" size={22} />
          </>
        ) : (
          <strong>近战</strong>
        )}
      </div>
    </div>
  )
}
function Feedback({ sim }: { sim: Simulation }) {
  const a = sim.player,
    b = sim.bomb
  const taking = b.by === a.id
  const action = a.reload
    ? '换弹中'
    : taking || sim.canInteract
      ? a.team === 'T'
        ? '安放 C4'
        : '拆除 C4'
      : ''
  const canTake = sim.live(a.team).length > 0
  return (
    <>
      {a.hurt > 0 && a.alive && (
        <>
          <div className="hurt" style={{ opacity: a.hurt * 1.8 }} />
          <i
            className="hitDir"
            style={{ transform: 'translate(-50%,-50%) rotate(' + sim.hitAngle + 'rad)' }}
          />
        </>
      )}
      {a.scoped && (
        <div className="scope">
          <div />
        </div>
      )}
      {a.alive && !a.scoped && (
        <div className="cross">
          {[0, 90, 180, 270].map((n) => (
            <i
              key={n}
              style={{
                transform:
                  'rotate(' +
                  n +
                  'deg) translateY(-' +
                  (5 + a.spread * 530 + a.speed * 0.53 + (a.grounded ? 0 : 6)) +
                  'px)'
              }}
            />
          ))}
        </div>
      )}
      {sim.hitMark > 0 && (
        <div className={'cross mark ' + (sim.killMark ? 'lethal' : '')}>
          {[45, 135, 225, 315].map((n) => (
            <i key={n} style={{ transform: 'rotate(' + n + 'deg) translateY(-12px)' }} />
          ))}
        </div>
      )}
      <div className="feed">
        {sim.feed.map((k, i) => (
          <div key={i} className={k.mine ? 'mine' : ''}>
            <b className={k.team}>{k.who}</b>
            <Gun id={k.weapon} />
            {k.head && <Icon name="skull" size={16} />}
            <b className={k.team === 'T' ? 'CT' : 'T'}>{k.victim}</b>
          </div>
        ))}
      </div>
      {sim.blast > 0 && <div className="blast" style={{ opacity: sim.blast }} />}
      {sim.winner ? (
        <div className="result">
          <small>{sim.reason}</small>
          <h1 className={sim.winner}>{sim.winner === 'T' ? '进攻方' : '防守方'}胜利</h1>
          <span>{Math.ceil(sim.endIn)} 秒后进入下一回合</span>
        </div>
      ) : !a.alive ? (
        <div className="result">
          <small>已阵亡</small>
          {canTake ? (
            <>
              <h2>
                <kbd>Space</kbd> 接管队友
              </h2>
              <span>{Math.max(1, Math.ceil(2.8 - sim.deathTime))} 秒后自动接管</span>
            </>
          ) : (
            <h2>等待回合结束</h2>
          )}
        </div>
      ) : (
        <>
          <div className="objective">
            {sim.tipTime > 0 && <div>{sim.tip}</div>}
            {sim.killMark > 0 && (
              <div className="kill">
                <Icon name="skull" /> 击杀
              </div>
            )}
            {action && (
              <div>
                {!a.reload && !taking && (
                  <>
                    长按 <kbd>E</kbd>
                  </>
                )}
                {action}
                {(taking || !!a.reload) && (
                  <i
                    style={{
                      width:
                        (taking ? b.progress / sim.actionLength : 1 - a.reload / a.spec.reload) * 100 + '%'
                    }}
                  />
                )}
              </div>
            )}
            {!action && a.slot !== 2 && !a.current.rounds && (
              <div>
                {a.current.stock ? (
                  <>
                    <kbd>R</kbd> 换弹
                  </>
                ) : (
                  '弹药耗尽'
                )}
              </div>
            )}
          </div>
          {b.owner === a.id && (
            <div className="carrying">
              <Icon name="c4" /> 携带 C4
            </div>
          )}
        </>
      )}
    </>
  )
}
function App() {
  const [s] = useState(() => new Session())
  useSyncExternalStore(s.subscribe, s.snapshot)
  const world = useRef<HTMLCanvasElement>(null),
    map = useRef<HTMLCanvasElement>(null),
    labels = useRef<HTMLDivElement>(null)
  useEffect(() => s.mount(world.current!, map.current!, labels.current!), [s])
  const sim = s.sim,
    active = s.screen === 'running',
    paused = s.screen === 'paused'
  return (
    <main className={active ? 'playing' : ''}>
      <canvas id="world" ref={world} />
      <div className="shading" />
      <div className="tags" ref={labels}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i}>
            <b />
            <i />
          </div>
        ))}
      </div>
      <div className="radarCluster">
        <div className="radar">
          <canvas ref={map} />
          <i>N</i>
        </div>
        <div className="location">
          <Icon name="pin" size={16} />
          {location(sim.player)}
        </div>
      </div>
      <Score sim={sim} />
      <Vitals sim={sim} />
      <Ammo sim={sim} />
      <Feedback sim={sim} />
      {!active && (
        <>
          <div className="utilities">
            <div className="mode">
              <Icon name="target" size={18} />
              5V5 爆破
              <span />
              落日要塞
            </div>
            <button title="音效 (M)" aria-label="切换音效" onClick={s.mute}>
              <Icon name={sim.settings.volume ? 'audio' : 'mute'} size={21} />
            </button>
            <button title="游戏设置" aria-label="游戏设置" onClick={() => s.show('options')}>
              <Icon name="prefs" size={22} />
            </button>
          </div>
          {!s.error ? (
            <div className="startMenu">
              {sim.pistol && !paused && <small>手枪局</small>}
              {paused && <small>游戏已暂停</small>}
              <button className="start" onClick={s.start}>
                <Icon name="play" size={22} />
                {paused ? '继续战斗' : '开始战斗'}
              </button>
              <div className="shortcuts">
                <button onClick={() => s.show('loadout')}>
                  <kbd>B</kbd>对局配置
                </button>
                <span />
                <button onClick={() => s.show('help')}>
                  <kbd>H</kbd>操作说明
                </button>
              </div>
            </div>
          ) : (
            <div className="result">{s.error}</div>
          )}
        </>
      )}
      <Modal session={s} />
      {s.tab && <Board session={s} />}
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<App />)

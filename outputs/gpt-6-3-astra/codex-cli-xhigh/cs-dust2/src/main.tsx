import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import { Engine, snapshot, type Hud } from './engine'
import { arsenal, type Primary, type Secondary, type Weapon } from './game/gear'
import type { Config } from './game/match'
import type { Team } from './game/world'
import { Crest, Icon, Silhouette } from './icons'
import { Radar } from './Radar'
import './styles.css'

const pad = (n: number) => String(n).padStart(2, '0')
const teamName = (team: Team) => (team === 'CT' ? '防守方' : '进攻方')
function Score({ hud: h }: { hud: Hud }) {
  const seconds = Math.ceil(h.clock)
  function side(team: Team) {
    const n = h.actors.filter((a) => a.team === team && a.alive).length
    return (
      <div className={'score-side ' + team}>
        <Crest side={team} />
        <div className="lives">
          {Array.from({ length: 5 }, (_, i) => (
            <i key={i} className={i < n ? '' : 'out'} />
          ))}
        </div>
        <strong>{h.score[team]}</strong>
      </div>
    )
  }
  return (
    <div className="score">
      {side('CT')}
      <div className={'clock ' + (h.site || seconds <= 10 ? 'urgent' : '')}>
        <strong>
          {pad(Math.floor(seconds / 60))}:{pad(seconds % 60)}
        </strong>
        <span>{h.site ? h.site + ' 点已安放' : h.pistol ? '手枪局' : '第 ' + pad(h.round) + ' 回合'}</span>
      </div>
      {side('T')}
    </div>
  )
}
function Vitals({ hud: h }: { hud: Hud }) {
  return (
    <>
      <div className="vitals">
        {(['plus', 'shield'] as const).map((k, i) => (
          <div key={k} className={i ? 'armour' : h.hp < 31 ? 'danger' : ''}>
            <div>
              <Icon name={k} size={i ? 29 : 28} />
              <strong>{i ? h.armor : h.hp}</strong>
            </div>
            <div className="bar">
              <i style={{ width: (i ? h.armor : h.hp) + '%' }} />
            </div>
          </div>
        ))}
      </div>
      <div className="inventory">
        {h.items.map(
          (w, i) =>
            w && (
              <div className={i === h.slot ? 'selected' : ''} key={w}>
                <Silhouette id={w} />
                <span>{i + 1}</span>
              </div>
            )
        )}
        {h.carrier === h.cam && (
          <div className="carry">
            <Icon name="bomb" size={20} /> C4
          </div>
        )}
      </div>
      <div className={'ammo ' + (!h.ammo && h.slot !== 2 ? 'empty' : '')}>
        <div className="weapon-name">{h.gun.name}</div>
        {h.slot !== 2 && (
          <div className="count">
            <Icon name="bullet" size={25} />
            <strong>{pad(h.ammo)}</strong>
            <i /> <b>{h.reserve}</b>
          </div>
        )}
      </div>
    </>
  )
}
function Aim({ hud: h }: { hud: Hud }) {
  return (
    <>
      {h.zoom ? (
        <div className="scope">
          <div>
            <i />
            <b />
          </div>
        </div>
      ) : (
        <div className="cross" style={{ '--spread': 4 + h.spread + 'px' } as CSSProperties}>
          {[0, 1, 2, 3].map((i) => (
            <i key={i} style={{ transform: 'rotate(' + i * 90 + 'deg) translateY(var(--spread))' }} />
          ))}
          <b />
        </div>
      )}
      {h.hurt > 0 && (
        <div className="hurt" style={{ opacity: h.hurt * 2.9 }}>
          <i style={{ transform: 'rotate(' + h.angle + 'rad)' }} />
        </div>
      )}
      {h.hit > 0 && <div className={'hit ' + (h.head ? 'critical' : '')}>×</div>}
      {h.reason === 'C4 已引爆' && h.next >= 5 && <div className="burst" />}
      {h.reload > 0 ? (
        <div className="progress">
          换弹中
          <progress value={1 - h.reload} />
        </div>
      ) : h.action && !h.observing ? (
        <div className="progress">
          {h.progress === 0 && (
            <>
              站定并按住 <kbd>E</kbd>{' '}
            </>
          )}
          {h.action === 'defuse' ? '拆除' : '安放'} C4
          {h.progress > 0 && <progress value={h.progress} />}
        </div>
      ) : !h.ammo && h.slot !== 2 && !h.observing ? (
        <div className="progress">
          <kbd>R</kbd> 换弹
        </div>
      ) : null}
    </>
  )
}
function Board({ hud: h }: { hud: Hud }) {
  return (
    <div className="board">
      <div className="kicker">日耀港　 /　5V5 爆破</div>
      {(['CT', 'T'] as const).map((t) => (
        <section key={t} className={t}>
          <h3>
            <Crest side={t} />
            {teamName(t)}　{h.score[t]}
            <small>击杀　　阵亡</small>
          </h3>
          {h.actors
            .filter((a) => a.team === t)
            .map((a) => (
              <div key={a.id} className={a.id === h.cam ? 'you' : ''}>
                <span>
                  {a.name} {a.id === h.cam && ' · 当前视角'} {!a.alive && ' ×'}
                </span>
                <b>{a.kills}</b>
                <b>{a.deaths}</b>
              </div>
            ))}
        </section>
      ))}
    </div>
  )
}
function Loadout({ engine: e }: { engine: Engine }) {
  const [c, set] = useState<Config>({ ...e.game.config })
  function side(s: Team) {
    set({ ...c, side: s, primary: s === 'CT' ? 'vector' : 'surge', secondary: s === 'CT' ? 'ice' : 'spark' })
  }
  function gear(w: Weapon) {
    const data = arsenal[w],
      primary = data.slot === 0
    return (
      <button
        key={w}
        className={(primary ? c.primary : c.secondary) === w ? 'on' : ''}
        onClick={() => set(primary ? { ...c, primary: w as Primary } : { ...c, secondary: w as Secondary })}
      >
        <Silhouette id={w} />
        <b>{data.name}</b>
        <small>
          {data.type} · {data.mag} 发
        </small>
      </button>
    )
  }
  return (
    <div className="loadout">
      <div className="row">
        {(['CT', 'T'] as const).map((t) => (
          <button key={t} onClick={() => side(t)} className={c.side === t ? 'on' : ''}>
            <Crest side={t} />
            {t} · {teamName(t)}
          </button>
        ))}
      </div>
      <div className="row format">
        <button onClick={() => set({ ...c, pistol: false })} className={!c.pistol ? 'on' : ''}>
          全装开局
        </button>
        <button onClick={() => set({ ...c, pistol: true })} className={c.pistol ? 'on' : ''}>
          手枪局开局
        </button>
      </div>
      <p>
        {c.pistol
          ? '首回合全员仅携阵营手枪与近战，无护甲。以下配置从第二回合生效。'
          : '每回合可使用所选主副武器、近战和 100 点护甲。'}
      </p>
      <h4>主武器</h4>
      <div className="row cards">{(['vector', 'surge', 'prism'] as Weapon[]).map(gear)}</div>
      <h4>副武器</h4>
      <div className="row cards">{(['ice', 'spark', 'comet'] as Weapon[]).map(gear)}</div>
      <button className="cta" onClick={() => e.configure(c)}>
        {e.phase === 'ready' ? '确认装备' : '重开比赛并应用'}
      </button>
    </div>
  )
}
function Settings({ engine: e }: { engine: Engine }) {
  const [v, setV] = useState(e.audio.volume),
    [s, setS] = useState(e.sensitivity)
  return (
    <div className="settings">
      <label>
        音效音量 <b>{Math.round(v * 100)}%</b>
        <input
          type="range"
          min="0"
          max="1"
          step=".01"
          value={v}
          onChange={(ev) => {
            const n = +ev.target.value
            setV(n)
            e.audio.setVolume(n)
          }}
        />
      </label>
      <label>
        鼠标灵敏度 <b>{s.toFixed(2)}</b>
        <input
          type="range"
          min=".25"
          max="2.5"
          step=".05"
          value={s}
          onChange={(ev) => {
            const n = +ev.target.value
            setS(n)
            e.sensitivity = n
          }}
        />
      </label>
      <button className="cta" onClick={() => e.menu('none')}>
        完成
      </button>
    </div>
  )
}
function Dialog({ engine: e }: { engine: Engine }) {
  const title = e.panel === 'gear' ? '阵营与装备' : e.panel === 'help' ? '操作说明' : '游戏设置'
  return (
    <div className="overlay" onClick={() => e.menu('none')}>
      <div className="dialog" role="dialog" aria-label={title} onClick={(ev) => ev.stopPropagation()}>
        <button className="close" aria-label="关闭" onClick={() => e.menu('none')}>
          <Icon name="close" />
        </button>
        <div className="kicker">日耀港　 /　5V5 爆破</div>
        <h2>{title}</h2>
        {e.panel === 'gear' ? (
          <Loadout engine={e} />
        ) : e.panel === 'settings' ? (
          <Settings engine={e} />
        ) : (
          <div className="help">
            <p>
              进攻方携带 C4 进入 A 或 B 区，站定后持续按住 E 安放。防守方须在倒计时结束前靠近并按住 E
              拆除。掉落的 C4 可由进攻方靠近拾取。
            </p>
            {[
              ['W A S D', '移动'],
              ['空格 / Shift', '跳跃 / 慢走'],
              ['鼠标左键', '开火或近战'],
              ['鼠标右键', '狙击镜开关'],
              ['1 / 2 / 3', '主武器 / 副武器 / 近战'],
              ['Q / 滚轮', '切换武器'],
              ['R', '换弹'],
              ['长按 E', '安放 3 秒 / 拆除 5 秒'],
              ['阵亡后 Q / F', '观战切换 / 接管队友'],
              ['Tab', '查看战绩'],
              ['B / H', '装备 / 操作说明'],
              ['Esc', '暂停并释放鼠标'],
            ].map(([k, v]) => (
              <div key={k}>
                <kbd>{k}</kbd>
                <span>{v}</span>
              </div>
            ))}
            <button className="cta" onClick={() => e.menu('none')}>
              知道了
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
function Interface({ engine: e, hud: h }: { engine: Engine; hud: Hud }) {
  const live = e.phase === 'live',
    ready = e.phase === 'ready'
  const [volume, setVolume] = useState(0.57)
  const muted = e.audio.volume === 0
  return (
    <div className={'hud ' + (live ? 'live' : 'ready')}>
      <div className="vignette" />
      <Aim hud={h} />
      <Radar hud={h} />
      <Score hud={h} />
      <Vitals hud={h} />
      <div className="feed">
        {h.feed.map((k, i) => (
          <div key={i}>
            <b className={k.side}>{k.name}</b>
            <Silhouette id={k.id} />
            {k.head && <Icon name="head" size={16} />}
            <b className={k.side === 'T' ? 'CT' : 'T'}>{k.other}</b>
          </div>
        ))}
      </div>
      {!live && (
        <>
          <div className="tools">
            <button
              title={muted ? '打开声音' : '静音'}
              aria-label={muted ? '打开声音' : '静音'}
              onClick={() => {
                if (!muted) setVolume(e.audio.volume)
                e.audio.setVolume(muted ? volume : 0)
                e.notify()
              }}
            >
              <Icon name={muted ? 'mute' : 'sound'} size={21} />
            </button>
            <button aria-label="操作说明" title="操作说明 (H)" onClick={() => e.menu('help')}>
              <Icon name="help" />
            </button>
            <button aria-label="游戏设置" title="游戏设置" onClick={() => e.menu('settings')}>
              <Icon name="gear" />
            </button>
          </div>
          <div className="start">
            <button className="cta play" onClick={() => e.start()}>
              <Icon name="play" size={23} />
              {ready ? '开始战斗' : '继续战斗'}
              <i />
            </button>
            <div className="quick">
              <button onClick={() => e.menu('gear')}>
                <kbd>B</kbd> 选择装备
              </button>
              <button onClick={() => e.menu('help')}>
                <kbd>H</kbd> 操作说明
              </button>
            </div>
          </div>
        </>
      )}
      {live && e.fallback && <div className="fallback">鼠标未锁定 · 移动鼠标转向 · Esc 暂停</div>}
      {live && !h.winner && h.observing && (
        <div className="observe">
          {h.canTake ? (
            <>
              <strong>观战　{h.name}</strong>
              <kbd>Q</kbd> 切换队友　 <kbd>F</kbd> 接管
            </>
          ) : (
            '等待回合结束'
          )}
        </div>
      )}
      {h.winner && (
        <div className={'result ' + h.winner}>
          <Crest side={h.winner} />
          <strong>{teamName(h.winner)}胜利</strong>
          <p>
            {h.reason}　 ·　 {h.next} 秒后进入下一回合
          </p>
        </div>
      )}
      {live && !h.winner && h.carrier === h.cam && !h.action && (
        <div className="objective">携带 C4　 ·　 前往 A 或 B 点安放</div>
      )}
      {e.heldTab && <Board hud={h} />}
      {e.panel !== 'none' && <Dialog engine={e} />}
    </div>
  )
}

function App() {
  const canvas = useRef<HTMLCanvasElement>(null),
    tags = useRef<HTMLDivElement>(null),
    engine = useRef<Engine>()
  const [hud, setHud] = useState<Hud>(),
    [failed, error] = useState(false)
  useEffect(() => {
    let e: Engine
    try {
      e = new Engine(canvas.current!, tags.current!, () => setHud(snapshot(e.game)))
      engine.current = e
      e.notify()
    } catch (reason) {
      console.error(reason)
      error(true)
      return
    }
    return () => e.dispose()
  }, [])
  return (
    <>
      <canvas
        ref={canvas}
        onClick={() => {
          const e = engine.current
          if (e?.panel === 'none') e.start()
        }}
      />
      <div ref={tags} className="tags" />
      {engine.current && hud ? (
        <Interface engine={engine.current} hud={hud} />
      ) : (
        <div className="loading">
          {failed ? '场景加载失败，请确认浏览器支持 WebGL 2 并启用硬件加速。' : '正在构建日耀港…'}
        </div>
      )}
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)

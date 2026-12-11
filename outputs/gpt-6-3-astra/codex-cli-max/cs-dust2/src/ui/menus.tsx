import { useState } from 'react'
import type { Session } from '../session'
import { gear, rifle, starter, type Settings, type Team } from '../game/gear'
import { Gun, Icon } from './icons'

const help = [
  ['W A S D', '移动'],
  ['Space', '跳跃 / 阵亡后接管'],
  ['Shift', '静步'],
  ['鼠标移动', '转动视角'],
  ['左键', '开火 / 挥刀'],
  ['右键', 'AWP 开镜'],
  ['1 2 3', '主武器 / 副武器 / 刀'],
  ['滚轮 / Q', '切换武器'],
  ['R', '换弹'],
  ['长按 E', '安放 / 拆除 C4'],
  ['G', '放下 C4'],
  ['Tab', '查看战绩'],
  ['B', '对局配置'],
  ['M', '静音 / 恢复声音'],
  ['Esc / P', '暂停'],
  ['H', '操作说明']
]
function Setup({ session: s }: { session: Session }) {
  const [cfg, set] = useState<Settings>({ ...s.sim.settings })
  const change = (values: Partial<Settings>) => set({ ...cfg, ...values })
  const team = (t: Team) => change({ team: t, primary: rifle(t), secondary: starter(t) })
  const pistol = cfg.pistolRound
  return (
    <>
      <div className="optionsRow">
        <div>
          <h4>选择阵营</h4>
          <div className="choices">
            {(['T', 'CT'] as const).map((t) => (
              <button key={t} className={t === cfg.team ? 'chosen' : ''} onClick={() => team(t)}>
                <Icon name={t} />
                {t === 'T' ? 'T 进攻' : 'CT 防守'}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h4>首回合</h4>
          <div className="choices">
            <button className={!pistol ? 'chosen' : ''} onClick={() => change({ pistolRound: false })}>
              全装备
            </button>
            <button className={pistol ? 'chosen' : ''} onClick={() => change({ pistolRound: true })}>
              手枪局
            </button>
          </div>
        </div>
      </div>
      {pistol && <p className="hint">首回合全员只配默认手枪和刀，无护甲。第二回合启用下方装备。</p>}
      <h4>主武器</h4>
      <div className="choices arsenal">
        {(['ak', 'm4', 'awp'] as const).map((id) => (
          <button
            key={id}
            className={id === cfg.primary ? 'chosen' : ''}
            onClick={() => change({ primary: id })}
          >
            <Gun id={id} />
            <b>{gear[id].name}</b>
            <small>
              {id === 'ak' ? '高伤害 · 强后坐力' : id === 'm4' ? '高射速 · 低后坐力' : '单发 · 变焦瞄准'}
            </small>
          </button>
        ))}
      </div>
      <h4>副武器</h4>
      <div className="choices sidearms">
        {(['glock', 'usp', 'eagle'] as const).map((id) => (
          <button
            key={id}
            className={id === cfg.secondary ? 'chosen' : ''}
            onClick={() => change({ secondary: id })}
          >
            <Gun id={id} />
            {gear[id].name}
          </button>
        ))}
      </div>
      {cfg.team === 'T' && (
        <div className="line">
          <b>
            <Icon name="c4" /> 开局由我携带 C4
          </b>
          <button
            role="switch"
            aria-label="开局由我携带 C4"
            aria-checked={cfg.carry}
            onClick={() => change({ carry: !cfg.carry })}
          >
            <i />
          </button>
        </div>
      )}
      <div className="submitRow">
        <span>{s.screen === 'paused' ? '新对局会重置比分' : '5v5　/　落日要塞'}</span>
        <button className="confirm" onClick={() => s.configure(cfg)}>
          <Icon name="check" />
          {s.screen === 'paused' ? '重开对局' : '应用配置'}
        </button>
      </div>
    </>
  )
}
function Prefs({ session: s }: { session: Session }) {
  const { volume, sensitivity } = s.sim.settings
  return (
    <>
      <div className="line">
        <b>
          <Icon name="target" /> 鼠标灵敏度
        </b>
        <output>{sensitivity.toFixed(2)}</output>
      </div>
      <input
        aria-label="鼠标灵敏度"
        type="range"
        min=".25"
        max="2.5"
        step=".05"
        value={sensitivity}
        onChange={(e) => s.preferences({ sensitivity: +e.target.value })}
      />
      <div className="line">
        <b>
          <Icon name="audio" /> 音效音量
        </b>
        <output>{Math.round(volume * 100)}%</output>
      </div>
      <input
        aria-label="音效音量"
        type="range"
        min="0"
        max="1"
        step=".01"
        value={volume}
        onChange={(e) => s.preferences({ volume: +e.target.value })}
      />
      <div className="submitRow">
        <button className="ghost" onClick={() => s.preferences({ volume: 0.58, sensitivity: 1 })}>
          恢复默认
        </button>
        <button className="confirm" onClick={() => s.show(null)}>
          完成
        </button>
      </div>
    </>
  )
}
export function Modal({ session: s }: { session: Session }) {
  if (!s.modal) return null
  return (
    <section className="veil" onClick={() => s.show(null)}>
      <div className="dialog" role="dialog" aria-modal onClick={(e) => e.stopPropagation()}>
        <header>
          <h2>{s.modal === 'loadout' ? '对局配置' : s.modal === 'options' ? '游戏设置' : '操作说明'}</h2>
          <button className="close" aria-label="关闭" onClick={() => s.show(null)}>
            <Icon name="close" size={24} />
          </button>
        </header>
        {s.modal === 'loadout' ? (
          <Setup session={s} />
        ) : s.modal === 'options' ? (
          <Prefs session={s} />
        ) : (
          <>
            <p className="hint">
              T 进攻 A 或 B 点并安放 C4。CT 守住两点，或在倒计时结束前拆除 C4。走近掉落的 C4 可自动拾取。
            </p>
            <div className="help">
              {help.map(([k, v]) => (
                <div key={k}>
                  <kbd>{k}</kbd>
                  {v}
                </div>
              ))}
            </div>
            <p className="legend">
              <i /> 自己 <i /> 友方 <i /> 已发现的敌人 <em /> C4
            </p>
          </>
        )}
      </div>
    </section>
  )
}
export function Board({ session: { sim } }: { session: Session }) {
  return (
    <div className="veil">
      <div className="dialog board">
        <header>
          <h2>战绩</h2>落日要塞　/　5v5 爆破
        </header>
        {(['T', 'CT'] as const).map((t) => (
          <section key={t} className={t}>
            <div>
              <b>
                <Icon name={t} /> {t === 'T' ? '进攻方' : '防守方'}　{sim.score[t]}
              </b>
              <span>生命</span>
              <span>击杀</span>
              <span>死亡</span>
            </div>
            {sim.actors
              .filter((a) => a.team === t)
              .map((a) => (
                <div key={a.id} className={a === sim.player ? 'isMe' : ''}>
                  <b>
                    {a.name}
                    {a === sim.player ? '  ·  你' : ''}
                    {a.id === sim.bomb.owner && <Icon name="c4" size={16} />}
                  </b>
                  <span>{a.hp || '—'}</span>
                  <span>{a.kills}</span>
                  <span>{a.deaths}</span>
                </div>
              ))}
          </section>
        ))}
      </div>
    </div>
  )
}

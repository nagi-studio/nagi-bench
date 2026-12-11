import { useState } from 'react'
import { specs, type Settings } from './weapons.ts'
import { Icon, Silhouette } from './icons.tsx'

export function Menu({
  settings,
  apply,
  close,
  paused,
}: {
  settings: Settings
  apply: (v: Settings) => void
  close: () => void
  paused: boolean
}) {
  const [s, set] = useState({ ...settings })
  return (
    <div className="overlay" onClick={close}>
      <section className="dialog" onClick={(e) => e.stopPropagation()}>
        <header>
          对战设置{' '}
          <button onClick={close} aria-label="关闭">
            ×
          </button>
        </header>
        <label>阵营</label>
        <section className="options">
          {(['T', 'CT'] as const).map((side) => (
            <button
              key={side}
              className={side === s.side ? 'active' : ''}
              onClick={() => set({ ...s, side, secondary: side === 'T' ? 'glock' : 'usp' })}
            >
              <Icon name={side} />
              {side === 'T' ? 'T · 进攻方' : 'CT · 防守方'}
            </button>
          ))}
        </section>
        <label>开局模式</label>
        <section className="options">
          {['全装备', '手枪局'].map((text, i) => (
            <button
              key={i}
              className={s.pistol === !!i ? 'active' : ''}
              onClick={() => set({ ...s, pistol: !!i })}
            >
              {text}
            </button>
          ))}
        </section>
        <label>主武器 {s.pistol ? '· 次回合生效' : ''}</label>
        <section className="options">
          {(['ak', 'm4', 'awp'] as const).map((primary) => (
            <button
              key={primary}
              className={s.primary === primary ? 'active' : ''}
              onClick={() => set({ ...s, primary })}
            >
              <Silhouette id={primary} />
              {specs[primary].name}
            </button>
          ))}
        </section>
        <label>副武器 {s.pistol ? '· 首回合使用阵营默认手枪，无护甲' : ''}</label>
        <section className="options">
          {(['glock', 'usp', 'deagle'] as const).map((secondary) => (
            <button
              key={secondary}
              className={s.secondary === secondary ? 'active' : ''}
              onClick={() => set({ ...s, secondary })}
            >
              {specs[secondary].name}
            </button>
          ))}
        </section>
        <label>鼠标灵敏度　{s.sensitivity.toFixed(1)}×</label>
        <input
          aria-label="鼠标灵敏度"
          type="range"
          min=".2"
          max="3"
          step=".1"
          value={s.sensitivity}
          onChange={(e) => set({ ...s, sensitivity: Number(e.target.value) })}
        />
        <p>
          WASD 移动　空格跳跃　Shift 慢走　鼠标左键攻击　右键开镜
          <br />1 / 2 / 3 切换装备　R 换弹　长按 E 安放或拆除　Q 接管队友
          <br />
          Esc 暂停　M 静音　B 对战设置
        </p>
        <button className="confirm" onClick={() => apply(s)}>
          {paused ? '应用并重新开局' : '应用设置'}
        </button>
      </section>
    </div>
  )
}

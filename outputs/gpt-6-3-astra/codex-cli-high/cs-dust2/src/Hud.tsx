import { useLayoutEffect, useRef } from 'react'
import { Game, PLANT, DEFUSE } from './game.ts'
import { location, dist, wall } from './map.ts'
import { specs, type Side } from './weapons.ts'
import { radar } from './radar.ts'
import type { View } from './view.ts'
import { Icon, Silhouette } from './icons.tsx'
import { vec } from './geometry.ts'

const timer = (v: number) => Math.floor(v / 60) + ':' + String(Math.ceil(v) % 60).padStart(2, '0')
function Team({ side, g }: { side: Side; g: Game }) {
  return (
    <div className={'team ' + side}>
      <Icon name={side} size={34} />
      <b>{g.score[side]}</b>
      <section>
        {g.players
          .filter((p) => p.side === side)
          .map((p) => (
            <i key={p.id} style={{ opacity: p.hp ? 1 : 0.14 }} />
          ))}
      </section>
    </div>
  )
}
export function Hud({ g, view, playing }: { g: Game; view?: View; playing: boolean }) {
  const map = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    radar(map.current!, g)
  })
  const a = g.me,
    gun = a.gun,
    spec = specs[gun.id],
    scope = a.scope && !!a.hp
  const hp = a.hp,
    gap = 5 + Math.min(46, a.bloom * 320) + a.pace * 0.65
  const waiting = !g.winner && !hp && g.players.some((b) => b.hp && b.side === a.side)
  const working = g.worker === a.id,
    carry = g.carrier === a.id
  return (
    <>
      <div className="vignette" />
      {scope && (
        <div className="scope">
          <div />
        </div>
      )}
      {g.hurt > 0 && <div className="wound" style={{ opacity: g.hurt * 2.2 }} />}
      {g.explosion > 0 && <div className="boom" style={{ opacity: g.explosion }} />}
      <div className="radar">
        <canvas ref={map} width="400" height="400" />
        <div>
          <Icon name="pin" size={17} />
          {location(a)}
        </div>
      </div>
      <div className="score">
        <Team side="T" g={g} />
        <div className={'clock ' + (g.planted || g.time < 16 ? 'alert' : '')}>
          {timer(Math.max(0, Math.ceil(g.planted ? g.fuse : g.time)))}
        </div>
        <Team side="CT" g={g} />
        <div className="round">
          {g.planted
            ? 'C4 已安放'
            : g.settings.pistol
              ? '手枪局'
              : '回合 ' + String(g.round).padStart(2, '0')}
        </div>
      </div>
      {view &&
        g.players.map((p) => {
          if (!p.hp || p === a || p.side !== a.side || dist(p, a) > 23) return null
          const d = vec(p.x, p.y + 2.17, p.z).project(view.cam)
          if (d.z >= 1 || d.z < 0 || Math.abs(d.x) > 0.96 || Math.abs(d.y) > 0.88) return null
          if (wall({ x: a.x, y: a.y + 1.6, z: a.z, dx: p.x - a.x, dz: p.z - a.z, dy: p.y - a.y }, 1) < 1)
            return null
          return (
            <div
              key={p.id}
              className={'tag ' + a.side}
              style={{ left: (d.x + 1) * 50 + '%', top: (1 - d.y) * 50 + '%' }}
            >
              {g.carrier === p.id && <Icon name="case" size={15} />}
              {p.name}
              <i />
            </div>
          )
        })}
      <div className="feed">
        {g.feed.map((f) => (
          <div key={f.victim.id}>
            <strong className={f.killer.side}>{f.killer.name}</strong>
            <Silhouette id={f.gun} />
            {f.head && <Icon name="skull" size={15} />}
            <strong className={f.victim.side}>{f.victim.name}</strong>
          </div>
        ))}
      </div>
      {!scope && hp > 0 && (
        <div className="cross">
          {[0, 90, 180, 270].map((deg) => (
            <b key={deg} style={{ transform: 'rotate(' + deg + 'deg) translateY(-' + gap + 'px)' }} />
          ))}
        </div>
      )}
      {g.marked > 0 && (
        <div className="mark">
          {[45, 135, 225, 315].map((deg) => (
            <b key={deg} style={{ transform: 'rotate(' + deg + 'deg) translateY(-12px)' }} />
          ))}
        </div>
      )}
      {g.frag > 0 && (
        <div className="frag">
          <Icon name="skull" size={33} />
        </div>
      )}
      <div className="vitals">
        <div className={hp < 30 ? 'alert' : ''}>
          <Icon name="plus" size={30} />
          {hp}
          <i>
            <b style={{ width: hp + '%' }} />
          </i>
        </div>
        <div>
          <Icon name="shield" size={29} />
          {a.armor}
          <i>
            <b style={{ width: a.armor + '%' }} />
          </i>
        </div>
      </div>
      <div className="weapons">
        {carry && (
          <div className="carry">
            <Icon name="case" size={20} /> C4
          </div>
        )}
        <div className="weapon">
          <Silhouette id={gun.id} />
          <span>{spec.name}</span>
        </div>
        {gun.id !== 'knife' && (
          <div className="ammo">
            <Icon name="ammo" size={23} />
            <b className={gun.ammo <= 4 ? 'alert' : ''}>{gun.ammo}</b>
            <i>/</i>
            {gun.reserve}
          </div>
        )}
      </div>
      {playing && (
        <div className="notice">
          {g.winner ? (
            <div className="victory">
              <b className={g.winner}>{g.winner === 'T' ? '进攻方' : '防守方'}胜利</b>
              {g.reason} · {Math.ceil(g.delay)} 秒后开始下一回合
            </div>
          ) : !hp ? (
            <div>
              你已阵亡　
              {waiting ? (
                <>
                  <kbd>Q</kbd> 接管队友
                </>
              ) : (
                '等待回合结束'
              )}
            </div>
          ) : working ? (
            <div>
              {g.planted ? '正在拆除' : '正在安放'} C4
              <progress value={g.progress} max={g.planted ? DEFUSE : PLANT} />
            </div>
          ) : g.canWork(a) ? (
            <div>
              站定并长按 <kbd>E</kbd> {g.planted ? '拆除' : '安放'} C4
            </div>
          ) : a.reload > 0 ? (
            <div>
              正在换弹
              <progress max={spec.reload} value={spec.reload - a.reload} />
            </div>
          ) : !gun.ammo && gun.id !== 'knife' ? (
            <div>{gun.reserve ? '按 R 换弹' : '弹药耗尽 · 切换武器'}</div>
          ) : null}
        </div>
      )}
    </>
  )
}

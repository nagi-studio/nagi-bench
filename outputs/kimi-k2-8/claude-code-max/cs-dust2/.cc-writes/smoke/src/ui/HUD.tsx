import { useEffect, useRef, useState } from 'react';
import { useSyncExternalStore } from 'react';
import { hudStore } from '../game/store.ts';

function fmtTime(t: number): string {
  const s = Math.max(0, Math.ceil(t));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function HUD(props: { onRestart: () => void }): JSX.Element {
  const s = useSyncExternalStore(hudStore.subscribe, hudStore.get);

  // 命中 / 受伤动画触发
  const [hitKey, setHitKey] = useState(0);
  const [dmgKey, setDmgKey] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const prev = useRef({ hit: 0, dmg: 0, flash: 0 });
  useEffect(() => {
    if (s.hitCount !== prev.current.hit) {
      prev.current.hit = s.hitCount;
      setHitKey((k) => k + 1);
    }
    if (s.damageCount !== prev.current.dmg) {
      prev.current.dmg = s.damageCount;
      setDmgKey((k) => k + 1);
    }
    if (s.flashCount !== prev.current.flash) {
      prev.current.flash = s.flashCount;
      setFlashKey((k) => k + 1);
    }
  }, [s.hitCount, s.damageCount, s.flashCount]);

  const bombPlanted = s.bombState === 'planted';
  const timerText = bombPlanted ? fmtTime(s.bombTimer) : fmtTime(s.roundTime);
  const gap = Math.min(60, s.spreadPx);

  return (
    <div className="hud">
      {/* 顶部：比分 / 时间 / 回合 */}
      <div className="topbar">
        <span className="score ct">{s.ctScore}</span>
        <span className="alive ct">CT {s.ctAlive}</span>
        <div className={`timer ${bombPlanted ? 'bomb' : ''} ${s.roundTime < 15 && !bombPlanted ? 'low' : ''}`}>
          {s.phase === 'freeze' ? `准备 ${Math.ceil(s.roundTime)}` : timerText}
        </div>
        <span className="alive t">T {s.tAlive}</span>
        <span className="score t">{s.tScore}</span>
      </div>
      <div className="roundinfo">
        第 {s.roundNumber} 回合{s.isPistolRound ? ' · 手枪局' : ''}
        {s.bombState === 'dropped' && <span className="bombhint"> · C4 已掉落</span>}
        {s.isCarrier && <span className="bombhint"> · 你携带 C4</span>}
      </div>

      {/* 十字准星 */}
      {s.phase !== 'menu' && !s.dead && !s.scoped && (
        <div className="crosshair">
          <div className="ch-line ch-t" style={{ transform: `translate(-50%, ${-gap - 7}px)` }} />
          <div className="ch-line ch-b" style={{ transform: `translate(-50%, ${gap}px)` }} />
          <div className="ch-line ch-l" style={{ transform: `translate(${-gap - 7}px, -50%)` }} />
          <div className="ch-line ch-r" style={{ transform: `translate(${gap}px, -50%)` }} />
          <div className="ch-dot" />
        </div>
      )}

      {/* 命中反馈 */}
      {hitKey > 0 && <div key={hitKey} className="hitmarker" />}
      {/* 受伤红晕 */}
      {dmgKey > 0 && <div key={dmgKey} className="damage-vignette" />}
      {/* 爆炸白屏 */}
      {flashKey > 0 && <div key={flashKey} className="white-flash" />}

      {/* AWP 瞄准镜遮罩 */}
      {s.scoped && (
        <div className="scope">
          <div className="scope-circle" />
          <div className="scope-h" />
          <div className="scope-v" />
        </div>
      )}

      {/* 击杀播报 */}
      <div className="killfeed">
        {s.killfeed.map((k) => (
          <div key={k.id} className="kf-row">
            <span className={k.killerTeam === 'CT' ? 'kf-ct' : 'kf-t'}>{k.killer}</span>
            <span className="kf-weapon">
              [{k.weapon}
              {k.headshot ? ' · 爆头' : ''}]
            </span>
            <span className={k.victimTeam === 'CT' ? 'kf-ct' : 'kf-t'}>{k.victim}</span>
          </div>
        ))}
      </div>

      {/* 生命 / 护甲 */}
      <div className="vitals">
        <div className="vital-row">
          <span className="vital-icon">✚</span>
          <div className="bar">
            <div className="bar-fill hp" style={{ width: `${s.hp}%` }} />
          </div>
          <span className="vital-num">{s.hp}</span>
        </div>
        <div className="vital-row">
          <span className="vital-icon">🛡</span>
          <div className="bar">
            <div className="bar-fill armor" style={{ width: `${s.armor}%` }} />
          </div>
          <span className="vital-num">{s.armor}</span>
        </div>
      </div>

      {/* 弹药 */}
      <div className="ammo">
        <div className="weapon-name">{s.weaponName}</div>
        {s.mag >= 0 ? (
          <div className="ammo-nums">
            <span className={`mag ${s.mag === 0 ? 'empty' : ''}`}>{s.mag}</span>
            <span className="reserve">/ {s.reserve}</span>
          </div>
        ) : (
          <div className="ammo-nums"><span className="reserve">—</span></div>
        )}
        {s.reloading && <div className="reloading">换弹中…</div>}
        <div className="slots">
          <span className={s.slot === 'primary' ? 'slot active' : 'slot'}>1</span>
          <span className={s.slot === 'secondary' ? 'slot active' : 'slot'}>2</span>
          <span className={s.slot === 'melee' ? 'slot active' : 'slot'}>3</span>
        </div>
      </div>

      {/* 下包 / 拆包进度 */}
      {s.plantProgress >= 0 && (
        <div className="channel">
          <div className="channel-label">安放 C4…</div>
          <div className="channel-bar"><div style={{ width: `${s.plantProgress * 100}%` }} /></div>
        </div>
      )}
      {s.defuseProgress >= 0 && (
        <div className="channel">
          <div className="channel-label">拆除 C4…</div>
          <div className="channel-bar defuse"><div style={{ width: `${s.defuseProgress * 100}%` }} /></div>
        </div>
      )}

      {/* 中央横幅 */}
      {s.banner && (
        <div className={`banner ${s.banner.tone}`}>
          <div className="banner-title">{s.banner.title}</div>
          <div className="banner-sub">{s.banner.sub}</div>
        </div>
      )}

      {/* 提示 */}
      {s.hint && <div className="hint">{s.hint}</div>}

      {/* 观战条 */}
      {s.dead && s.spectateName && (
        <div className="spectate">
          观战：<b>{s.spectateName}</b> · 点击切换 · F 接管操控
        </div>
      )}

      {/* 记分板 */}
      {s.showScoreboard && (
        <div className="scoreboard">
          <table>
            <thead>
              <tr><th>选手</th><th>阵营</th><th>击杀</th><th>死亡</th><th>HP</th></tr>
            </thead>
            <tbody>
              {s.scoreboard.map((r, i) => (
                <tr key={i} className={`${r.team === 'CT' ? 'sb-ct' : 'sb-t'} ${r.isPlayer ? 'sb-me' : ''} ${r.alive ? '' : 'sb-dead'}`}>
                  <td>{r.name}{r.hasBomb ? ' 💣' : ''}</td>
                  <td>{r.team}</td>
                  <td>{r.kills}</td>
                  <td>{r.deaths}</td>
                  <td>{r.alive ? r.hp : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 比赛结束 */}
      {s.phase === 'matchEnd' && (
        <div className="matchend">
          <div className={`banner-title ${s.matchWinner === 'CT' ? 'kf-ct' : 'kf-t'}`}>
            {s.matchWinner === 'CT' ? 'CT' : 'T'} 阵营赢得比赛
          </div>
          <div className="banner-sub">最终比分 {s.ctScore} : {s.tScore}</div>
          <button className="btn" onClick={props.onRestart}>重新开始比赛</button>
        </div>
      )}
    </div>
  );
}

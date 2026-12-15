import type { GameEngine } from '../game/engine';
import type { HudSnapshot } from '../game/types';

export function PauseOverlay({ engine }: { engine: GameEngine }): JSX.Element {
  return (
    <div className="modal-backdrop pause-backdrop">
      <div className="pause-modal glass-strong">
        <div className="pause-kicker">OPERATION PAUSED</div>
        <div className="pause-title">行动暂停</div>
        <div className="pause-sub">鼠标已释放，对局计时与 AI 已冻结。</div>
        <button type="button" className="deploy-btn pause-resume" onClick={() => engine.resume()}>
          <span className="db-main">继续行动</span>
          <span className="db-sub">RESUME OPERATION</span>
          <span className="db-arrow">→</span>
        </button>
        <div className="pause-grid">
          <div><kbd>W A S D</kbd><span>移动</span></div>
          <div><kbd>鼠标</kbd><span>瞄准</span></div>
          <div><kbd>左键</kbd><span>开火</span></div>
          <div><kbd>右键</kbd><span>AWP 开镜</span></div>
          <div><kbd>R</kbd><span>换弹</span></div>
          <div><kbd>1 2 3</kbd><span>切换武器</span></div>
          <div><kbd>E</kbd><span>安放 / 拆除 / 接管</span></div>
          <div><kbd>空格</kbd><span>跳跃 / 切换观战</span></div>
          <div><kbd>B</kbd><span>全装局购买阶段调整装备</span></div>
          <div><kbd>M</kbd><span>静音</span></div>
        </div>
        <div className="pause-note">点击「继续行动」后浏览器会重新锁定鼠标；按 Esc 可随时释放。</div>
      </div>
    </div>
  );
}

export function MatchEndOverlay({ engine, snapshot }: { engine: GameEngine; snapshot: HudSnapshot }): JSX.Element {
  const won = snapshot.matchWinner === snapshot.team;
  const sorted = [...snapshot.players].sort((a, b) =>
    b.kills - a.kills || a.deaths - b.deaths || b.damage - a.damage || a.id - b.id);
  const mvp = sorted[0];
  return (
    <div className={`modal-backdrop matchend-backdrop ${won ? 'is-win' : 'is-lose'}`}>
      <div className="matchend-panel glass-strong">
        <div className="me-kicker">MATCH COMPLETE <i>//</i> DUST2</div>
        <div className="me-title">{won ? '胜利' : '失败'}</div>
        <div className="me-en">{won ? 'VICTORY' : 'DEFEAT'}</div>
        <div className="me-sub">
          {snapshot.matchWinner === 'T' ? '恐怖分子' : '反恐精英'}以 {Math.max(snapshot.scoreT, snapshot.scoreCT)} : {Math.min(snapshot.scoreT, snapshot.scoreCT)} 赢得比赛
          <span> · 你的阵营：{snapshot.team === 'T' ? '恐怖分子' : '反恐精英'}</span>
        </div>
        <div className="me-score">
          <div className="me-side me-t"><span>T</span><b>{snapshot.scoreT}</b></div>
          <div className="me-score-mid"><i /><em>FINAL</em><i /></div>
          <div className="me-side me-ct"><b>{snapshot.scoreCT}</b><span>CT</span></div>
        </div>
        <div className="me-lastround">决胜回合：{snapshot.lastRound.detail || '—'}{mvp ? ` · MVP：${mvp.name}（${mvp.kills} 击杀）` : ''}</div>
        <div className="me-table-wrap">
          <table className="me-table">
            <thead>
              <tr><th>阵营</th><th>代号</th><th>击杀</th><th>爆头</th><th>阵亡</th><th>伤害</th></tr>
            </thead>
            <tbody>
              {sorted.map((p) => (
                <tr key={p.id} className={`${p.team === snapshot.team ? 'is-mine' : ''} ${p.controlled ? 'is-you' : ''}`}>
                  <td><span className={`me-team team-bg-${p.team}`}>{p.team}</span></td>
                  <td className="me-name">
                    {p.name}
                    {p.controlled && <em>{p.isHumanSlot ? '你' : '接管'}</em>}
                    {p.isHumanSlot && !p.controlled && <em className="is-orig">原角色</em>}
                  </td>
                  <td>{p.kills}</td>
                  <td>{p.headshots}</td>
                  <td>{p.deaths}</td>
                  <td>{Math.round(p.damage)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="me-actions">
          <button type="button" className="buy-btn ghost" onClick={() => engine.returnToMenu()}>返回主菜单</button>
          <button type="button" className="buy-btn primary" onClick={() => engine.startMatch(engine.getConfig())}>
            <span>再来一局</span><i>同配置重开</i><b>→</b>
          </button>
        </div>
      </div>
    </div>
  );
}

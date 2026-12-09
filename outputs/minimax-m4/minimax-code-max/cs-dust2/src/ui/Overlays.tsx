import type { BuyOption, ScoreRow } from './store';

function TeamTable({ title, score, rows }: { title: string; score: number; rows: ScoreRow[] }) {
  return (
    <table className={`sb-team ${title.toLowerCase()}`}>
      <thead>
        <tr>
          <th className="sb-title" colSpan={4}>
            <span>{title}</span>
            <b>{score}</b>
          </th>
        </tr>
        <tr>
          <th>选手</th>
          <th>击杀</th>
          <th>阵亡</th>
          <th>状态</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id} className={`${r.isPlayer ? 'me' : ''} ${r.alive ? '' : 'dead'}`}>
            <td className="sb-name">{r.name}</td>
            <td>{r.kills}</td>
            <td>{r.deaths}</td>
            <td>{r.alive ? '存活' : '阵亡'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Scoreboard({ rows, scoreT, scoreCT, inline }: { rows: ScoreRow[]; scoreT: number; scoreCT: number; inline?: boolean }) {
  return (
    <div className={`scoreboard ${inline ? 'inline' : ''}`}>
      <TeamTable title="T" score={scoreT} rows={rows.filter((r) => r.team === 't')} />
      <TeamTable title="CT" score={scoreCT} rows={rows.filter((r) => r.team === 'ct')} />
    </div>
  );
}

function Bar({ label, value, text }: { label: string; value: number; text: string }) {
  return (
    <div className="buy-bar">
      <span>{label}</span>
      <i>
        <b style={{ width: `${Math.round(value * 100)}%` }} />
      </i>
      <em>{text}</em>
    </div>
  );
}

export function BuyMenu({ options, canBuy, onBuy }: { options: BuyOption[]; canBuy: boolean; onBuy: (id: BuyOption['id']) => void }) {
  return (
    <div className="buymenu">
      <h3>
        购买菜单
        <small>按数字键购买 · B 或 Esc 关闭 · 本原型没有经济系统，武器免费</small>
      </h3>
      <div className="buy-list">
        {options.map((o, i) => (
          <button key={o.id} type="button" className={`buy-item ${o.owned ? 'owned' : ''}`} onClick={() => onBuy(o.id)}>
            <kbd>{i + 1}</kbd>
            <div className="buy-main">
              <b>
                {o.name}
                {o.owned && <em>已装备</em>}
              </b>
              <span>
                {o.kind} · {o.description}
              </span>
            </div>
            <div className="buy-stats">
              <Bar label="威力" value={o.power} text={String(o.damage)} />
              <Bar label="射速" value={o.fireRate} text={String(o.rpm)} />
              <Bar label="稳定" value={o.control} text={String(Math.round(o.control * 100))} />
            </div>
            <div className="buy-mag">
              <b>{o.magSize}</b>
              <span>弹匣</span>
            </div>
          </button>
        ))}
      </div>
      {!canBuy && <p className="buy-note">购买时间已结束</p>}
    </div>
  );
}

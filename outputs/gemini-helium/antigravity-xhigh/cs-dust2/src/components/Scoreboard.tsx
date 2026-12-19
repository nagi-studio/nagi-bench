import React from 'react';
import { HudSnapshot } from '../game/types';

interface ScoreboardProps {
  snap: HudSnapshot;
}

export const Scoreboard: React.FC<ScoreboardProps> = ({ snap }) => {
  const ts = snap.scoreboard.filter((r) => r.team === 'T').sort((a, b) => b.kills - a.kills);
  const cts = snap.scoreboard.filter((r) => r.team === 'CT').sort((a, b) => b.kills - a.kills);

  const renderTable = (rows: typeof ts, team: 'T' | 'CT') => (
    <div className={`sb-team sb-${team.toLowerCase()}`}>
      <div className="sb-team-header">
        <span>{team === 'T' ? 'T — 进攻方 (TERRORISTS)' : 'CT — 防守方 (COUNTER-TERRORISTS)'}</span>
        <span className="sb-team-score">{team === 'T' ? snap.tScore : snap.ctScore}</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>玩家</th>
            <th>状态</th>
            <th>武器</th>
            <th>K</th>
            <th>D</th>
            <th>资金</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className={`${r.isPlayer ? 'sb-me' : ''} ${r.isAlive ? '' : 'sb-dead'}`}>
              <td>
                {r.name} {r.hasBomb && <span className="sb-c4">C4</span>}
              </td>
              <td>{r.isAlive ? `${r.hp} HP` : '阵亡'}</td>
              <td>{r.weapon}</td>
              <td>{r.kills}</td>
              <td>{r.deaths}</td>
              <td>${r.cash}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="sb-backdrop">
      <div className="sb-panel">
        <div className="sb-top">
          <span>DUST2 5v5 · 第 {snap.roundNumber} 回合</span>
          <span>{snap.isPistolRound ? '手枪局' : '常规局'}</span>
        </div>
        {renderTable(ts, 'T')}
        {renderTable(cts, 'CT')}
      </div>
    </div>
  );
};

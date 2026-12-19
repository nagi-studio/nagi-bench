import React from 'react';
import type { HudSnapshot } from '../types/game';

export const Scoreboard: React.FC<{ hud: HudSnapshot }> = ({ hud }) => {
  const ctRows = hud.scoreboard.filter((r) => r.team === 'CT');
  const tRows = hud.scoreboard.filter((r) => r.team === 'T');

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(6, 10, 16, 0.62)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 25,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: 640,
          background: 'rgba(15, 23, 42, 0.94)',
          border: '1px solid rgba(148, 163, 184, 0.3)',
          borderRadius: 10,
          padding: 18,
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 12,
            fontSize: 15,
            fontWeight: 800,
          }}
        >
          <span style={{ color: '#38bdf8' }}>COUNTER-TERRORISTS ({hud.ctScore})</span>
          <span style={{ color: '#94a3b8' }}>DE_DUST2 • ROUND {hud.roundNumber}</span>
          <span style={{ color: '#fbbf24' }}>TERRORISTS ({hud.tScore})</span>
        </div>

        <TeamTable title="CT" color="#38bdf8" rows={ctRows} />
        <div style={{ height: 12 }} />
        <TeamTable title="T" color="#fbbf24" rows={tRows} />
      </div>
    </div>
  );
};

const TeamTable: React.FC<{
  title: string;
  color: string;
  rows: HudSnapshot['scoreboard'];
}> = ({ title, color, rows }) => (
  <div style={{ border: '1px solid rgba(148, 163, 184, 0.16)', borderRadius: 6, overflow: 'hidden' }}>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 80px 80px 50px 50px 80px',
        padding: '6px 12px',
        fontSize: 11,
        fontWeight: 700,
        color,
        background: 'rgba(30, 41, 59, 0.85)',
      }}
    >
      <span>{title} 队员</span>
      <span>状态</span>
      <span>主战武器</span>
      <span>击杀</span>
      <span>阵亡</span>
      <span style={{ textAlign: 'right' }}>资金</span>
    </div>
    {rows.map((r) => (
      <div
        key={r.id}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 80px 80px 50px 50px 80px',
          padding: '6px 12px',
          fontSize: 12,
          background: r.isHuman ? 'rgba(56, 189, 248, 0.12)' : 'rgba(15, 23, 42, 0.7)',
          borderTop: '1px solid rgba(148, 163, 184, 0.1)',
          color: r.alive ? '#f8fafc' : '#64748b',
        }}
      >
        <span style={{ fontWeight: r.isHuman ? 800 : 600 }}>
          {r.name} {r.hasC4 ? '💣' : ''}
        </span>
        <span>{r.alive ? '存活' : '阵亡'}</span>
        <span>{r.weaponName}</span>
        <span>{r.kills}</span>
        <span>{r.deaths}</span>
        <span style={{ textAlign: 'right', color: '#4ade80' }}>${r.money}</span>
      </div>
    ))}
  </div>
);

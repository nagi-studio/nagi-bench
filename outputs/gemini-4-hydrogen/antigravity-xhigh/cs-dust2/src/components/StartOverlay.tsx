import React, { useState } from 'react';
import type { HudSnapshot, Team } from '../types/game';

interface StartOverlayProps {
  hud: HudSnapshot;
  onStartMatch: (team: Team, fullBuy: boolean) => void;
  onResume: () => void;
  onRestart: () => void;
  onSensitivityChange: (val: number) => void;
}

export const StartOverlay: React.FC<StartOverlayProps> = ({
  hud,
  onStartMatch,
  onResume,
  onRestart,
  onSensitivityChange,
}) => {
  const [selectedTeam, setSelectedTeam] = useState<Team>(hud.playerTeam);
  const [fullBuyMode, setFullBuyMode] = useState(false);

  const isPause = hud.matchStarted && hud.pauseMenuOpen;

  if (hud.matchStarted && !hud.pauseMenuOpen) {
    if (!hud.pointerLocked && !hud.buyMenuOpen) {
      return (
        <div
          className="interactive"
          onClick={onResume}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(6, 10, 16, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 28,
          }}
        >
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1px solid rgba(56, 189, 248, 0.45)',
              borderRadius: 10,
              padding: '16px 28px',
              fontSize: 15,
              fontWeight: 700,
              color: '#f8fafc',
            }}
          >
            点击画面锁定鼠标准星并继续游玩
          </div>
        </div>
      );
    }
    return null;
  }

  return (
    <div
      className="interactive"
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(7, 11, 18, 0.82)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 40,
      }}
    >
      <div
        style={{
          width: 620,
          maxWidth: '94vw',
          background: 'rgba(15, 23, 42, 0.96)',
          border: '1px solid rgba(148, 163, 184, 0.28)',
          borderRadius: 14,
          padding: 28,
          boxShadow: '0 24px 64px rgba(0,0,0,0.7)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#fbbf24', letterSpacing: '0.14em' }}>
              THREE.JS + REACT + WEB AUDIO PROCEDURAL FPS
            </div>
            <h1 style={{ margin: '4px 0 0', fontSize: 28, fontWeight: 900, letterSpacing: '0.02em' }}>
              DE_DUST2 // 5v5 战术对抗
            </h1>
          </div>
          {isPause && (
            <button
              onClick={onResume}
              style={{
                background: '#0284c7',
                border: 'none',
                color: '#fff',
                borderRadius: 8,
                padding: '9px 18px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              返回战斗
            </button>
          )}
        </div>

        {/* Team Selection */}
        <div style={{ marginTop: 18 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 8 }}>
            选择阵营 (5v5)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button
              onClick={() => setSelectedTeam('CT')}
              style={{
                padding: '12px 14px',
                borderRadius: 8,
                border:
                  selectedTeam === 'CT'
                    ? '2px solid #38bdf8'
                    : '1px solid rgba(148, 163, 184, 0.25)',
                background:
                  selectedTeam === 'CT' ? 'rgba(56, 189, 248, 0.16)' : 'rgba(30, 41, 59, 0.7)',
                color: '#f8fafc',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontWeight: 800, color: '#38bdf8', fontSize: 15 }}>
                CT 反恐精英 (防守方)
              </div>
              <div style={{ fontSize: 11, color: '#cbd5e1', marginTop: 3 }}>
                默认 USP-S / 解锁 M4A4 • 守点与拆除 C4
              </div>
            </button>

            <button
              onClick={() => setSelectedTeam('T')}
              style={{
                padding: '12px 14px',
                borderRadius: 8,
                border:
                  selectedTeam === 'T'
                    ? '2px solid #fbbf24'
                    : '1px solid rgba(148, 163, 184, 0.25)',
                background:
                  selectedTeam === 'T' ? 'rgba(251, 191, 36, 0.16)' : 'rgba(30, 41, 59, 0.7)',
                color: '#f8fafc',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontWeight: 800, color: '#fbbf24', fontSize: 15 }}>
                T 恐怖分子 (进攻方)
              </div>
              <div style={{ fontSize: 11, color: '#cbd5e1', marginTop: 3 }}>
                默认 Glock-18 / 解锁 AK-47 • 突破并安放 C4
              </div>
            </button>
          </div>
        </div>

        {/* Mode Selection */}
        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 8 }}>
            开局模式
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button
              onClick={() => setFullBuyMode(false)}
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                border: !fullBuyMode
                  ? '2px solid #4ade80'
                  : '1px solid rgba(148, 163, 184, 0.25)',
                background: !fullBuyMode ? 'rgba(74, 222, 128, 0.14)' : 'rgba(30, 41, 59, 0.65)',
                color: '#f8fafc',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 13 }}>标准竞技（首回合手枪局）</div>
              <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>
                R1 全员默认手枪 + 防弹衣，R2+ 购买步枪/AWP
              </div>
            </button>
            <button
              onClick={() => setFullBuyMode(true)}
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                border: fullBuyMode
                  ? '2px solid #4ade80'
                  : '1px solid rgba(148, 163, 184, 0.25)',
                background: fullBuyMode ? 'rgba(74, 222, 128, 0.14)' : 'rgba(30, 41, 59, 0.65)',
                color: '#f8fafc',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 13 }}>满配对抗（直接全武器）</div>
              <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>
                首回合直接开放 AK / M4 / AWP / 沙鹰 购买
              </div>
            </button>
          </div>
        </div>

        {/* Sensitivity Slider */}
        <div
          style={{
            marginTop: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(30, 41, 59, 0.6)',
            padding: '10px 14px',
            borderRadius: 8,
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 700, color: '#cbd5e1' }}>
            鼠标灵敏度 ({hud.sensitivity.toFixed(2)})
          </span>
          <input
            type="range"
            min={0.25}
            max={2.5}
            step={0.05}
            value={hud.sensitivity}
            onChange={(e) => onSensitivityChange(Number(e.target.value))}
            style={{ width: 220, accentColor: '#38bdf8' }}
          />
        </div>

        {/* Controls Grid */}
        <div
          style={{
            marginTop: 14,
            padding: '10px 14px',
            borderRadius: 8,
            background: 'rgba(2, 6, 23, 0.5)',
            border: '1px solid rgba(148, 163, 184, 0.15)',
            fontSize: 11,
            color: '#cbd5e1',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5px 14px',
          }}
        >
          <span>WASD / Space / Shift / Ctrl: 移动 / 跳 / 静步 / 蹲</span>
          <span>左键 / 右键: 开火 / AWP 两级开镜</span>
          <span>1 / 2 / 3 / 4 / Q: 切换武器与 C4</span>
          <span>R / B / Tab: 换弹 / 商店 / 战绩表</span>
          <span>E: 安放或拆除 C4 炸弹</span>
          <span>F: 阵亡观战时接管存活队友 AI</span>
        </div>

        <div style={{ marginTop: 18, display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          {isPause && (
            <button
              onClick={onRestart}
              style={{
                background: 'rgba(51, 65, 85, 0.9)',
                border: '1px solid rgba(148, 163, 184, 0.35)',
                color: '#f8fafc',
                borderRadius: 8,
                padding: '11px 18px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              重新开始当前对局
            </button>
          )}
          <button
            onClick={() => onStartMatch(selectedTeam, fullBuyMode)}
            style={{
              background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
              border: 'none',
              color: '#fff',
              borderRadius: 8,
              padding: '11px 26px',
              fontSize: 15,
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(234, 88, 12, 0.35)',
            }}
          >
            {isPause ? '应用设置并重开对局' : '进入 Dust2 战场'}
          </button>
        </div>
      </div>
    </div>
  );
};

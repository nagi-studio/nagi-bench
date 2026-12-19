import React from 'react';
import { HudSnapshot } from '../game/types';
import { Minimap } from './Minimap';
import { ScopeOverlay } from './ScopeOverlay';

interface HudProps {
  snap: HudSnapshot;
  onToggleBuy: () => void;
  onToggleMute: () => void;
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, '0')}`;
}

export const Hud: React.FC<HudProps> = ({ snap, onToggleBuy, onToggleMute }) => {
  const isPlanted = snap.phase === 'BOMB_PLANTED';
  const showCrosshair = snap.scopeLevel === 0 && !snap.isSpectating && snap.phase !== 'ROUND_END';
  const gap = Math.round(snap.crosshairSpreadPx);

  return (
    <div className="hud-root">
      {/* Screen-edge damage vignette */}
      {snap.damageFlashAlpha > 0.01 && (
        <div
          className="damage-vignette"
          style={{ opacity: snap.damageFlashAlpha }}
        />
      )}

      {/* Subtle kill confirmation edge pulse */}
      {snap.killFlashAlpha > 0.02 && (
        <div
          className="kill-vignette"
          style={{ opacity: snap.killFlashAlpha * 0.45 }}
        />
      )}

      {/* AWP 2D sniper scope overlay */}
      {(snap.scopeLevel === 1 || snap.scopeLevel === 2) && !snap.isSpectating && (
        <ScopeOverlay zoomLevel={snap.scopeLevel} />
      )}

      {/* Directional damage arcs around center */}
      {snap.damageArcs.map((arc) => (
        <div
          key={arc.id}
          className="damage-arc-container"
          style={{
            transform: `translate(-50%, -50%) rotate(${-arc.angleRad}rad)`,
            opacity: arc.alpha,
          }}
        >
          <div className="damage-arc" />
        </div>
      ))}

      {/* Dynamic tactical crosshair + hitmarker */}
      {showCrosshair && (
        <div className="crosshair-wrap">
          <span className="ch-line ch-top" style={{ bottom: gap }} />
          <span className="ch-line ch-bottom" style={{ top: gap }} />
          <span className="ch-line ch-left" style={{ right: gap }} />
          <span className="ch-line ch-right" style={{ left: gap }} />
          <span className="ch-dot" />

          {snap.hitMarkerAlpha > 0.02 && (
            <div
              className={`hitmarker ${snap.hitMarkerHeadshot ? 'headshot' : ''}`}
              style={{ opacity: snap.hitMarkerAlpha }}
            >
              <span className="hm-bar hm-1" />
              <span className="hm-bar hm-2" />
              <span className="hm-bar hm-3" />
              <span className="hm-bar hm-4" />
            </div>
          )}
        </div>
      )}

      {/* Top-Left: Dust2 Minimap */}
      <Minimap
        actors={snap.minimapActors}
        soundPings={snap.soundPings}
        bomb={snap.bomb}
        playerTeam={snap.playerTeam}
        callout={snap.callout}
      />

      {/* Top-Center: Score & Round Clock */}
      <div className="top-bar">
        <div className={`score-side score-t ${snap.playerTeam === 'T' ? 'is-me' : ''}`}>
          <div className="alive-pips">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={`pip pip-t ${i < snap.tAlive ? 'alive' : 'dead'}`} />
            ))}
          </div>
          <span className="team-tag">T</span>
          <span className="team-score">{snap.tScore}</span>
        </div>

        <div className={`round-center ${isPlanted ? 'bomb-active' : ''}`}>
          <div className="round-clock">
            {isPlanted ? `C4 ${formatClock(snap.roundTimeLeft)}` : formatClock(snap.roundTimeLeft)}
          </div>
          <div className="round-sub">
            {snap.isPistolRound
              ? '第 1 回合 · 手枪局'
              : snap.phase === 'FREEZE'
              ? `第 ${snap.roundNumber} 回合 · 准备`
              : isPlanted
              ? '炸弹已安放！'
              : `第 ${snap.roundNumber} 回合`}
          </div>
        </div>

        <div className={`score-side score-ct ${snap.playerTeam === 'CT' ? 'is-me' : ''}`}>
          <span className="team-score">{snap.ctScore}</span>
          <span className="team-tag">CT</span>
          <div className="alive-pips">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={`pip pip-ct ${i < snap.ctAlive ? 'alive' : 'dead'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Top-Right: Real-time Killfeed & Audio toggle */}
      <div className="top-right">
        <div className="quick-actions">
          <button className="hud-chip" onClick={onToggleBuy} title="购买/切换局势 [B]">
            [B] 武器商店
          </button>
          <button className="hud-chip" onClick={onToggleMute} title="静音开关 [M]">
            {snap.muted ? '🔇 静音' : '🔊 音效'}
          </button>
        </div>

        <div className="killfeed">
          {snap.killfeed.map((k) => (
            <div key={k.id} className="kill-row">
              <span className={k.killerTeam === 'T' ? 'kf-t' : 'kf-ct'}>{k.killerName}</span>
              <span className="kf-weapon">
                [{k.weaponName}]
                {k.wallbang && <span className="kf-wb"> 穿门</span>}
                {k.headshot && <span className="kf-hs"> 爆头</span>}
              </span>
              <span className={k.victimTeam === 'T' ? 'kf-t' : 'kf-ct'}>{k.victimName}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Center Contextual Prompts (Plant / Defuse / Progress / Round End) */}
      {(snap.canPlant || snap.canDefuse) && snap.actionProgress === 0 && (
        <div className="context-prompt">
          {snap.canPlant ? '按住 [E] 在当前包点安放 C4' : '按住 [E] 拆除已安放的 C4'}
        </div>
      )}

      {snap.actionProgress > 0 && (
        <div className="progress-card">
          <div className="progress-label">{snap.actionLabel}</div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${Math.min(100, snap.actionProgress * 100)}%` }} />
          </div>
        </div>
      )}

      {snap.reloading && snap.actionProgress === 0 && (
        <div className="reload-pill">
          换弹中...
          <div className="reload-bar">
            <div className="reload-bar-fill" style={{ width: `${snap.reloadProgress * 100}%` }} />
          </div>
        </div>
      )}

      {/* Spectate / Bot Takeover Banner */}
      {snap.isSpectating && snap.phase !== 'ROUND_END' && (
        <div className="spectate-banner">
          <div className="spec-title">
            {snap.spectateTargetAlive ? `正在观战队友：${snap.controllingName}` : '全员已阵亡，等待回合结算'}
          </div>
          {snap.canTakeOver && (
            <div className="spec-hints">
              <span><strong>[E]</strong> 接管该队友操控</span>
              <span><strong>左键 / 右键 / 空格</strong> 切换观战视角</span>
            </div>
          )}
        </div>
      )}

      {/* Round End Banner */}
      {snap.phase === 'ROUND_END' && snap.roundWinner && (
        <div className={`round-end-banner ${snap.roundWinner === 'T' ? 'win-t' : 'win-ct'}`}>
          <div className="re-title">
            {snap.roundWinner === 'T' ? 'T 阵营胜利' : 'CT 阵营胜利'}
          </div>
          <div className="re-reason">{snap.roundEndReason}</div>
        </div>
      )}

      {/* Bottom-Left: HP / Armor / Cash */}
      <div className="hud-bottom-left">
        <div className="vitals-row">
          <div className="vital-box">
            <span className="vital-icon hp-icon">+</span>
            <span className={`vital-val ${snap.hp <= 30 ? 'low' : ''}`}>{snap.hp}</span>
          </div>
          <div className="vital-box">
            <span className="vital-icon ap-icon">{snap.hasHelmet ? '⛨' : '⛊'}</span>
            <span className="vital-val">{snap.armor}</span>
          </div>
        </div>
        <div className="cash-badge">${snap.cash.toLocaleString()}</div>
      </div>

      {/* Bottom-Right: Weapon Slots & Dynamic Ammo */}
      <div className="hud-bottom-right">
        <div className="slots-strip">
          {snap.slots.map((s) => (
            <div key={s.slot} className={`slot-pill ${s.slot === snap.activeSlot ? 'active' : ''}`}>
              <span className="slot-key">{s.slot}</span>
              <span className="slot-name">{s.name}</span>
            </div>
          ))}
        </div>

        <div className="ammo-panel">
          <div className="weapon-label">{snap.activeWeaponName}</div>
          {snap.activeWeapon === 'knife' || snap.activeWeapon === 'c4' ? (
            <div className="ammo-val-special">{snap.activeWeapon === 'c4' ? '炸药就绪' : '近战'}</div>
          ) : (
            <div className="ammo-numbers">
              <span className={`ammo-mag ${snap.ammoInMag === 0 ? 'empty' : ''}`}>{snap.ammoInMag}</span>
              <span className="ammo-sep">/</span>
              <span className="ammo-res">{snap.reserveAmmo}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import type { HudSnapshot } from '../types/game';
import { Minimap } from './Minimap';

interface HUDProps {
  hud: HudSnapshot;
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

export const HUD: React.FC<HUDProps> = ({ hud }) => {
  const isCT = hud.viewedTeam === 'CT';
  const accentColor = isCT ? '#38bdf8' : '#fbbf24';
  const scoped = hud.scopeLevel > 0;
  const gap = Math.round(hud.crosshairSpread);

  return (
    <div className="hud-layer">
      {/* AWP 2D SNIPER SCOPE OVERLAY */}
      {scoped && !hud.isDead && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at center, transparent 27%, rgba(5, 7, 10, 0.97) 29.5%, rgba(0, 0, 0, 0.99) 100%)',
          }}
        >
          {/* Horizontal crosshair line */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              right: 0,
              height: 1.5,
              background: 'rgba(10, 12, 16, 0.92)',
              transform: 'translateY(-50%)',
            }}
          />
          {/* Vertical crosshair line */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: 1.5,
              background: 'rgba(10, 12, 16, 0.92)',
              transform: 'translateX(-50%)',
            }}
          />
          {/* Red center laser dot */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 4,
              height: 4,
              borderRadius: '50%',
              background: '#ef4444',
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 6px #ef4444',
            }}
          />
          {/* Zoom Indicator */}
          <div
            style={{
              position: 'absolute',
              top: '54%',
              left: '54%',
              fontSize: 12,
              fontWeight: 700,
              color: 'rgba(226, 232, 240, 0.75)',
              letterSpacing: '0.08em',
            }}
          >
            {hud.scopeLevel === 2 ? '6.0x' : '2.5x'}
          </div>
        </div>
      )}

      {/* DYNAMIC CROSSHAIR (Hidden when scoped or in menus) */}
      {!scoped && hud.pointerLocked && !hud.buyMenuOpen && !hud.pauseMenuOpen && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          {/* Center dot */}
          <div
            style={{
              position: 'absolute',
              left: -1,
              top: -1,
              width: 2,
              height: 2,
              background: '#4ade80',
              boxShadow: '0 0 2px #000',
            }}
          />
          {/* Top */}
          <div
            style={{
              position: 'absolute',
              left: -1,
              bottom: gap,
              width: 2,
              height: 8,
              background: '#4ade80',
              boxShadow: '0 0 2px rgba(0,0,0,0.9)',
            }}
          />
          {/* Bottom */}
          <div
            style={{
              position: 'absolute',
              left: -1,
              top: gap,
              width: 2,
              height: 8,
              background: '#4ade80',
              boxShadow: '0 0 2px rgba(0,0,0,0.9)',
            }}
          />
          {/* Left */}
          <div
            style={{
              position: 'absolute',
              right: gap,
              top: -1,
              width: 8,
              height: 2,
              background: '#4ade80',
              boxShadow: '0 0 2px rgba(0,0,0,0.9)',
            }}
          />
          {/* Right */}
          <div
            style={{
              position: 'absolute',
              left: gap,
              top: -1,
              width: 8,
              height: 2,
              background: '#4ade80',
              boxShadow: '0 0 2px rgba(0,0,0,0.9)',
            }}
          />
        </div>
      )}

      {/* HITMARKER */}
      {hud.hitmarker && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 26,
            height: 26,
            transform: 'translate(-50%, -50%) rotate(45deg)',
          }}
        >
          {[0, 90, 180, 270].map((deg) => (
            <div
              key={deg}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: hud.hitmarker?.headshot ? 3 : 2,
                height: hud.hitmarker?.kill ? 9 : 7,
                background:
                  hud.hitmarker?.headshot || hud.hitmarker?.kill ? '#ef4444' : '#f8fafc',
                transformOrigin: 'center',
                transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-8px)`,
                boxShadow: '0 0 4px rgba(0,0,0,0.85)',
              }}
            />
          ))}
        </div>
      )}

      {/* DAMAGE DIRECTION INDICATORS */}
      {hud.damageIndicators.map((d) => (
        <div
          key={d.id}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 220,
            height: 220,
            transform: `translate(-50%, -50%) rotate(${-d.fromAngle}rad)`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 44,
              height: 10,
              borderRadius: 6,
              background: 'linear-gradient(180deg, rgba(239,68,68,0.92), rgba(239,68,68,0))',
            }}
          />
        </div>
      ))}

      {/* MINIMAP */}
      <Minimap hud={hud} />

      {/* TOP CENTER MATCH SCOREBOARD & CLOCK */}
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(10, 15, 22, 0.85)',
            border: '1px solid rgba(148, 163, 184, 0.25)',
            borderRadius: 8,
            padding: '6px 14px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.45)',
          }}
        >
          {/* CT alive pips */}
          <div style={{ display: 'flex', gap: 4 }}>
            {hud.ctPlayersAlive.map((alive, i) => (
              <div
                key={i}
                style={{
                  width: 9,
                  height: 16,
                  borderRadius: 2,
                  background: alive ? '#38bdf8' : 'rgba(56, 189, 248, 0.18)',
                  border: '1px solid rgba(56, 189, 248, 0.5)',
                }}
              />
            ))}
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: '#38bdf8',
              minWidth: 26,
              textAlign: 'center',
            }}
          >
            {hud.ctScore}
          </div>

          {/* Center Clock / C4 Timer */}
          <div
            style={{
              minWidth: 92,
              textAlign: 'center',
              padding: '2px 10px',
              borderRadius: 6,
              background:
                hud.c4.state === 'planted'
                  ? 'rgba(220, 38, 38, 0.28)'
                  : 'rgba(30, 41, 59, 0.75)',
              border:
                hud.c4.state === 'planted'
                  ? '1px solid rgba(239, 68, 68, 0.75)'
                  : '1px solid rgba(148, 163, 184, 0.2)',
            }}
          >
            {hud.c4.state === 'planted' ? (
              <div className="pulse-fast" style={{ color: '#fca5a5', fontWeight: 800, fontSize: 16 }}>
                C4 {hud.c4.bombTimer.toFixed(1)}s
              </div>
            ) : (
              <div style={{ fontWeight: 800, fontSize: 18, color: '#f8fafc', fontVariantNumeric: 'tabular-nums' }}>
                {formatClock(hud.phaseTimer)}
              </div>
            )}
            <div style={{ fontSize: 10, color: '#94a3b8', letterSpacing: '0.06em' }}>
              R{hud.roundNumber} {hud.isPistolRound ? '• 手枪局' : ''}
            </div>
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: '#fbbf24',
              minWidth: 26,
              textAlign: 'center',
            }}
          >
            {hud.tScore}
          </div>

          {/* T alive pips */}
          <div style={{ display: 'flex', gap: 4 }}>
            {hud.tPlayersAlive.map((alive, i) => (
              <div
                key={i}
                style={{
                  width: 9,
                  height: 16,
                  borderRadius: 2,
                  background: alive ? '#fbbf24' : 'rgba(251, 191, 36, 0.18)',
                  border: '1px solid rgba(251, 191, 36, 0.5)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Round / Bomb Announcement */}
        {hud.announcement && (
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1px solid rgba(251, 191, 36, 0.45)',
              borderRadius: 6,
              padding: '6px 16px',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.05em',
              color: '#fef3c7',
              boxShadow: '0 4px 14px rgba(0,0,0,0.45)',
            }}
          >
            {hud.announcement}
          </div>
        )}
      </div>

      {/* TOP RIGHT KILLFEED */}
      <div
        style={{
          position: 'absolute',
          top: 14,
          right: 14,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 5,
        }}
      >
        {hud.killfeed.map((k) => (
          <div
            key={k.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(10, 15, 22, 0.82)',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: 5,
              padding: '4px 10px',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <span style={{ color: k.killerTeam === 'CT' ? '#38bdf8' : '#fbbf24' }}>
              {k.killerName}
            </span>
            <span
              style={{
                color: '#cbd5e1',
                background: 'rgba(51, 65, 85, 0.7)',
                padding: '1px 6px',
                borderRadius: 3,
                fontSize: 11,
              }}
            >
              {k.weaponShort}
            </span>
            {k.headshot && (
              <span
                style={{
                  color: '#f87171',
                  fontWeight: 800,
                  fontSize: 11,
                }}
              >
                HS
              </span>
            )}
            <span style={{ color: k.victimTeam === 'CT' ? '#38bdf8' : '#fbbf24' }}>
              {k.victimName}
            </span>
          </div>
        ))}
      </div>

      {/* CONTEXTUAL PROMPTS: PLANT / DEFUSE / BUY / SPECTATE */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 124,
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
      >
        {/* Planting Progress */}
        {hud.c4.state === 'planting' && (
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid #f59e0b',
              borderRadius: 6,
              padding: '8px 16px',
              width: 240,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: '#fcd34d', marginBottom: 6 }}>
              正在安放 C4 ({hud.c4.site} 点)...
            </div>
            <div style={{ height: 6, background: '#1e293b', borderRadius: 3, overflow: 'hidden' }}>
              <div
                style={{
                  width: `${Math.round(hud.c4.plantProgress * 100)}%`,
                  height: '100%',
                  background: '#f59e0b',
                }}
              />
            </div>
          </div>
        )}

        {/* Defusing Progress */}
        {hud.c4.defuseProgress > 0 && (
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid #38bdf8',
              borderRadius: 6,
              padding: '8px 16px',
              width: 240,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: '#7dd3fc', marginBottom: 6 }}>
              正在拆除 C4...
            </div>
            <div style={{ height: 6, background: '#1e293b', borderRadius: 3, overflow: 'hidden' }}>
              <div
                style={{
                  width: `${Math.round(hud.c4.defuseProgress * 100)}%`,
                  height: '100%',
                  background: '#38bdf8',
                }}
              />
            </div>
          </div>
        )}

        {/* Action Hints */}
        {hud.canPlantC4 && hud.c4.state !== 'planting' && (
          <div
            style={{
              background: 'rgba(180, 83, 9, 0.85)',
              border: '1px solid #fbbf24',
              borderRadius: 6,
              padding: '5px 14px',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            按住 [E] 在 {hud.plantSiteLabel} 点安放 C4
          </div>
        )}

        {hud.canDefuseC4 && hud.c4.defuseProgress === 0 && (
          <div
            style={{
              background: 'rgba(3, 105, 161, 0.88)',
              border: '1px solid #38bdf8',
              borderRadius: 6,
              padding: '5px 14px',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            按住 [E] 拆除 C4
          </div>
        )}

        {hud.humanAlive && hud.inBuyZone && !hud.buyMenuOpen && (
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.78)',
              border: '1px solid rgba(148, 163, 184, 0.3)',
              borderRadius: 5,
              padding: '4px 12px',
              fontSize: 11,
              color: '#cbd5e1',
            }}
          >
            处于购买区 • 按 [B] 打开武器商店
          </div>
        )}

        {/* Spectate & Bot Takeover Banner */}
        {hud.isDead && (
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.9)',
              border: `1px solid ${accentColor}`,
              borderRadius: 8,
              padding: '8px 18px',
              textAlign: 'center',
              boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, color: '#f8fafc' }}>
              已阵亡 — 正在观战队友: <span style={{ color: accentColor }}>{hud.viewedName}</span>
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>
              左/右键切换队友视角 {hud.canTakeOverBot ? ' • 按 [F] 接管该角色操控' : ''}
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM LEFT: HEALTH / ARMOR / MONEY */}
      <div
        style={{
          position: 'absolute',
          left: 16,
          bottom: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          background: 'rgba(10, 15, 22, 0.85)',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          borderRadius: 8,
          padding: '10px 16px',
          minWidth: 270,
        }}
      >
        <div>
          <div style={{ fontSize: 10, color: '#94a3b8', letterSpacing: '0.08em' }}>HP</div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 800,
              lineHeight: 1.05,
              color: hud.hp > 50 ? '#f8fafc' : hud.hp > 25 ? '#fbbf24' : '#ef4444',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {hud.hp}
          </div>
        </div>

        <div style={{ width: 1, height: 34, background: 'rgba(148, 163, 184, 0.2)' }} />

        <div>
          <div style={{ fontSize: 10, color: '#94a3b8', letterSpacing: '0.08em' }}>
            {hud.hasHelmet ? '护甲+头盔' : '防弹衣'}
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              lineHeight: 1.1,
              color: hud.armor > 0 ? '#7dd3fc' : '#64748b',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {hud.armor}
          </div>
        </div>

        <div style={{ width: 1, height: 34, background: 'rgba(148, 163, 184, 0.2)' }} />

        <div>
          <div style={{ fontSize: 10, color: '#94a3b8', letterSpacing: '0.08em' }}>资金</div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: '#4ade80',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            ${hud.money}
          </div>
        </div>
      </div>

      {/* BOTTOM RIGHT: AMMO & WEAPON SLOTS */}
      <div
        style={{
          position: 'absolute',
          right: 16,
          bottom: 16,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 8,
        }}
      >
        {/* Weapon Slot Bar */}
        <div style={{ display: 'flex', gap: 6 }}>
          {hud.primaryName && (
            <SlotBadge num="1" label={hud.primaryName} active={hud.activeSlot === 'primary'} accent={accentColor} />
          )}
          {hud.secondaryName && (
            <SlotBadge num="2" label={hud.secondaryName} active={hud.activeSlot === 'secondary'} accent={accentColor} />
          )}
          <SlotBadge num="3" label="Knife" active={hud.activeSlot === 'melee'} accent={accentColor} />
          {hud.hasC4 && (
            <SlotBadge num="4" label="C4" active={hud.activeSlot === 'c4'} accent="#ef4444" />
          )}
        </div>

        {/* Ammo Readout */}
        <div
          style={{
            background: 'rgba(10, 15, 22, 0.85)',
            border: '1px solid rgba(148, 163, 184, 0.25)',
            borderRadius: 8,
            padding: '10px 18px',
            minWidth: 220,
            textAlign: 'right',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, color: accentColor, letterSpacing: '0.05em' }}>
            {hud.weaponName}
          </div>
          {hud.reloading ? (
            <div style={{ marginTop: 6 }}>
              <div style={{ fontSize: 12, color: '#fbbf24', fontWeight: 700, marginBottom: 4 }}>
                换弹中...
              </div>
              <div style={{ height: 5, background: '#1e293b', borderRadius: 3, overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${Math.round(hud.reloadProgress * 100)}%`,
                    height: '100%',
                    background: '#fbbf24',
                  }}
                />
              </div>
            </div>
          ) : hud.activeSlot === 'melee' || hud.activeSlot === 'c4' ? (
            <div style={{ fontSize: 22, fontWeight: 700, color: '#94a3b8', marginTop: 2 }}>
              {hud.activeSlot === 'c4' ? 'PLANT [E]' : 'MELEE'}
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'flex-end', gap: 6 }}>
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  color: hud.ammoInMag <= 5 ? '#ef4444' : '#f8fafc',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {hud.ammoInMag}
              </span>
              <span style={{ fontSize: 16, fontWeight: 600, color: '#94a3b8' }}>
                / {hud.ammoReserve}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SlotBadge: React.FC<{ num: string; label: string; active: boolean; accent: string }> = ({
  num,
  label,
  active,
  accent,
}) => (
  <div
    style={{
      padding: '4px 10px',
      borderRadius: 5,
      fontSize: 11,
      fontWeight: 700,
      background: active ? 'rgba(30, 41, 59, 0.96)' : 'rgba(10, 15, 22, 0.72)',
      border: active ? `1px solid ${accent}` : '1px solid rgba(148, 163, 184, 0.2)',
      color: active ? '#f8fafc' : '#94a3b8',
    }}
  >
    [{num}] {label}
  </div>
);

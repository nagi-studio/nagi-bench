import React from 'react';
import { ECONOMY } from '../engine/constants';
import { BUYABLE_WEAPONS, WEAPONS } from '../engine/weapons';
import type { HudSnapshot, WeaponId } from '../types/game';

interface BuyMenuProps {
  hud: HudSnapshot;
  onBuyWeapon: (id: WeaponId) => void;
  onBuyArmor: (withHelmet: boolean) => void;
  onClose: () => void;
}

export const BuyMenu: React.FC<BuyMenuProps> = ({
  hud,
  onBuyWeapon,
  onBuyArmor,
  onClose,
}) => {
  const canBuyHere = hud.inBuyZone && hud.humanAlive;

  return (
    <div
      className="interactive"
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(6, 10, 16, 0.72)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 30,
      }}
    >
      <div
        style={{
          width: 680,
          maxWidth: '94vw',
          background: 'rgba(15, 23, 42, 0.96)',
          border: '1px solid rgba(148, 163, 184, 0.28)',
          borderRadius: 12,
          padding: 24,
          boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
            borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
            paddingBottom: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, color: '#f8fafc' }}>
              战术装备商店 (BUY MENU)
            </div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>
              {hud.isPistolRound
                ? '手枪局规则：首回合仅开放手枪与防弹衣，步枪/AWP/头盔第 2 回合起解锁'
                : canBuyHere
                  ? '点击武器立即装备 • 再次按 [B] 或 [Esc] 返回战场'
                  : '已离开购买区或已超过购买时间'}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#4ade80' }}>${hud.money}</div>
            <button
              onClick={onClose}
              style={{
                marginTop: 4,
                background: 'rgba(51, 65, 85, 0.8)',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                color: '#f8fafc',
                borderRadius: 6,
                padding: '4px 12px',
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              关闭 [B]
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {BUYABLE_WEAPONS.map((id) => {
            const spec = WEAPONS[id];
            const wrongTeam = spec.teamRestriction && spec.teamRestriction !== hud.playerTeam;
            const lockedPistolRound = hud.isPistolRound && spec.slot === 'primary';
            const noMoney = hud.money < spec.price;
            const disabled = Boolean(wrongTeam || lockedPistolRound || noMoney || !canBuyHere);

            return (
              <button
                key={id}
                disabled={disabled}
                onClick={() => onBuyWeapon(id)}
                style={{
                  textAlign: 'left',
                  padding: '12px 14px',
                  borderRadius: 8,
                  background: disabled ? 'rgba(30, 41, 59, 0.45)' : 'rgba(30, 41, 59, 0.9)',
                  border: disabled
                    ? '1px solid rgba(71, 85, 105, 0.35)'
                    : '1px solid rgba(56, 189, 248, 0.4)',
                  color: disabled ? '#64748b' : '#f8fafc',
                  cursor: disabled ? 'not-allowed' : 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{spec.name}</span>
                  <span style={{ fontWeight: 700, color: noMoney ? '#ef4444' : '#4ade80' }}>
                    ${spec.price}
                  </span>
                </div>
                <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 6 }}>
                  伤害 {spec.baseDamage} • 弹匣 {spec.magSize} •{' '}
                  {spec.slot === 'primary' ? '主武器' : '副武器'}
                </div>
                {wrongTeam && (
                  <div style={{ fontSize: 10, color: '#f59e0b', marginTop: 4 }}>
                    仅限 {spec.teamRestriction} 阵营
                  </div>
                )}
                {lockedPistolRound && (
                  <div style={{ fontSize: 10, color: '#f59e0b', marginTop: 4 }}>
                    手枪局不可购买主武器
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button
            disabled={!canBuyHere || hud.money < ECONOMY.KEVLAR_PRICE || hud.armor >= 100}
            onClick={() => onBuyArmor(false)}
            style={{
              padding: '10px 14px',
              borderRadius: 8,
              background: 'rgba(30, 41, 59, 0.85)',
              border: '1px solid rgba(148, 163, 184, 0.35)',
              color: '#f8fafc',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: 700,
              opacity: !canBuyHere || hud.money < ECONOMY.KEVLAR_PRICE || hud.armor >= 100 ? 0.45 : 1,
            }}
          >
            <span>防弹衣 (Kevlar)</span>
            <span style={{ color: '#4ade80' }}>${ECONOMY.KEVLAR_PRICE}</span>
          </button>

          <button
            disabled={!canBuyHere || hud.isPistolRound || hud.money < ECONOMY.KEVLAR_HELMET_PRICE || (hud.armor >= 100 && hud.hasHelmet)}
            onClick={() => onBuyArmor(true)}
            style={{
              padding: '10px 14px',
              borderRadius: 8,
              background: 'rgba(30, 41, 59, 0.85)',
              border: '1px solid rgba(148, 163, 184, 0.35)',
              color: '#f8fafc',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: 700,
              opacity:
                !canBuyHere ||
                hud.isPistolRound ||
                hud.money < ECONOMY.KEVLAR_HELMET_PRICE ||
                (hud.armor >= 100 && hud.hasHelmet)
                  ? 0.45
                  : 1,
            }}
          >
            <span>防弹衣 + 头盔 {hud.isPistolRound ? '(手枪局禁用)' : ''}</span>
            <span style={{ color: '#4ade80' }}>${ECONOMY.KEVLAR_HELMET_PRICE}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

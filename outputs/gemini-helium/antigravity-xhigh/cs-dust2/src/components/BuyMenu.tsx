import React from 'react';
import { HudSnapshot, MatchMode, WeaponId } from '../game/types';
import { BUY_CATALOG } from '../game/weapons';

interface BuyMenuProps {
  snap: HudSnapshot;
  onBuy: (itemId: WeaponId | 'kevlar' | 'helmet') => void;
  onSwitchMode: (mode: MatchMode) => void;
  onClose: () => void;
}

export const BuyMenu: React.FC<BuyMenuProps> = ({ snap, onBuy, onSwitchMode, onClose }) => {
  const primaries = BUY_CATALOG.filter((x) => x.category === 'primary');
  const secondaries = BUY_CATALOG.filter((x) => x.category === 'secondary');
  const gear = BUY_CATALOG.filter((x) => x.category === 'gear');

  const renderItem = (item: (typeof BUY_CATALOG)[number]) => {
    const canAfford = snap.roundMode === 'fullbuy' || snap.cash >= item.price;
    return (
      <button
        key={item.id}
        className={`buy-item ${canAfford ? '' : 'disabled'}`}
        onClick={() => onBuy(item.id)}
        disabled={!canAfford}
      >
        <div className="buy-item-head">
          <span className="buy-item-name">{item.name}</span>
          <span className="buy-item-price">{snap.roundMode === 'fullbuy' ? '免费试用' : `$${item.price}`}</span>
        </div>
        <div className="buy-item-desc">{item.desc}</div>
      </button>
    );
  };

  return (
    <div className="overlay-backdrop">
      <div className="buy-panel">
        <div className="buy-header">
          <div>
            <h2>战术军械库</h2>
            <p className="buy-sub">当前资金: <strong>${snap.cash}</strong> · 阵营: {snap.playerTeam}</p>
          </div>
          <div className="buy-mode-switch">
            <button
              className={`mode-btn ${snap.isPistolRound ? 'active' : ''}`}
              onClick={() => onSwitchMode('pistol')}
            >
              重开手枪局 (R1)
            </button>
            <button
              className={`mode-btn ${snap.roundMode === 'fullbuy' ? 'active' : ''}`}
              onClick={() => onSwitchMode('fullbuy')}
            >
              进入全枪局 (AK/M4/AWP)
            </button>
          </div>
        </div>

        <div className="buy-grid">
          <div className="buy-col">
            <h3>主武器 (槽位 1)</h3>
            {primaries.map(renderItem)}
          </div>
          <div className="buy-col">
            <h3>副武器 / 手枪 (槽位 2)</h3>
            {secondaries.map(renderItem)}
          </div>
          <div className="buy-col">
            <h3>防具装备</h3>
            {gear.map(renderItem)}
          </div>
        </div>

        <div className="buy-footer">
          <span className="hint-text">提示：全枪局下可随时免费切换 AK-47 / M4A4 / AWP / 沙鹰 体验手感</span>
          <button className="btn-primary" onClick={onClose}>
            返回战场 [B / ESC]
          </button>
        </div>
      </div>
    </div>
  );
};

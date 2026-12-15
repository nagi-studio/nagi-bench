import { useState } from 'react';
import type { GameEngine } from '../game/engine';
import { WEAPONS } from '../game/weapons';
import type { HudSnapshot, PrimaryPref, SidearmPref, WeaponId } from '../game/types';

interface Props {
  engine: GameEngine;
  snapshot: HudSnapshot;
}

function fmt(sec: number): string {
  const s = Math.max(0, Math.ceil(sec));
  return `00:${String(s).padStart(2, '0')}`;
}

function StatRow({ label, value, ratio, accent }: { label: string; value: string; ratio: number; accent?: string }): JSX.Element {
  return (
    <div className="buy-stat">
      <span className="bs-label">{label}</span>
      <div className="bs-bar"><i style={{ width: `${Math.max(3, Math.min(100, ratio * 100))}%`, background: accent }} /></div>
      <span className="bs-val">{value}</span>
    </div>
  );
}

function OptionCard(props: {
  selected: boolean;
  onClick: () => void;
  id: WeaponId;
  tag: string;
  desc: string;
  badge?: string;
}): JSX.Element {
  const { selected, onClick, id, tag, desc, badge } = props;
  const d = WEAPONS[id];
  const rpm = Math.round(60 / d.fireInterval);
  return (
    <button type="button" className={`buy-option ${selected ? 'is-selected' : ''}`} onClick={onClick}>
      <div className="bo-head">
        <span className="bo-tag">{tag}</span>
        {badge && <span className="bo-badge">{badge}</span>}
        <span className="bo-radio" />
      </div>
      <div className="bo-name">{d.name}</div>
      <div className="bo-desc">{desc}</div>
      <div className="bo-stats">
        <StatRow label="伤害" value={`${d.damage}`} ratio={d.damage / 115} />
        <StatRow label="射速" value={`${rpm} rpm`} ratio={rpm / 700} />
        <StatRow label="弹匣" value={`${d.magazine} 发`} ratio={d.magazine / 30} />
        <StatRow label="可控" value={d.recoilPitch < 0.7 ? '极佳' : d.recoilPitch < 1.1 ? '中等' : '困难'} ratio={Math.max(0.12, 1 - d.recoilPitch / 3)} accent={d.recoilPitch > 1 ? '#ff8f4a' : '#6fd6a0'} />
      </div>
    </button>
  );
}

export function BuyMenu({ engine, snapshot }: Props): JSX.Element {
  const buy = snapshot.buy;
  const [primary, setPrimary] = useState<PrimaryPref>(buy.primary);
  const [sidearm, setSidearm] = useState<SidearmPref>(buy.sidearm);
  const team = buy.team;
  const defaultPrimary: WeaponId = team === 'T' ? 'ak47' : 'm4a4';
  const defaultSidearm: WeaponId = team === 'T' ? 'glock' : 'usp';

  const pickPrimary = (p: PrimaryPref): void => {
    setPrimary(p);
    engine.audio.choose();
  };
  const pickSidearm = (p: SidearmPref): void => {
    setSidearm(p);
    engine.audio.choose();
  };
  const confirm = (): void => {
    engine.applyBuy(primary, sidearm);
    engine.closeBuyAndResume();
  };
  const cancel = (): void => {
    engine.closeBuyAndResume();
  };

  return (
    <div className="modal-backdrop buy-backdrop">
      <div className="buy-modal glass-strong">
        <div className="buy-head">
          <div>
            <div className="buy-kicker">BUY PHASE <i>//</i> {team === 'T' ? 'TERRORISTS' : 'COUNTER-TERRORISTS'}</div>
            <div className="buy-title">装备配置</div>
          </div>
          <div className="buy-timer">
            <span>购买阶段剩余</span>
            <b>{fmt(snapshot.freezeTimeLeft)}</b>
          </div>
        </div>
        <div className="buy-info">
          <span className="buy-info-dot" />
          全装局自由配置 · 本次选择将保存并应用于后续全装局回合 · 手枪局固定默认手枪
        </div>

        <div className="buy-section">
          <div className="buy-sec-head"><span>主武器</span><em>PRIMARY</em></div>
          <div className="buy-grid">
            <OptionCard
              selected={primary === 'default'}
              onClick={() => pickPrimary('default')}
              id={defaultPrimary}
              tag={team === 'T' ? 'AK-47 · T 默认' : 'M4A4 · CT 默认'}
              desc={defaultPrimary === 'ak47' ? '36 点高伤害、后坐力剧烈的经典进攻步枪。爆头 72，是 T 方突破与压枪的必修课。' : '34 点中等伤害、低后坐力、高射速的稳健步枪，适合中远距离压枪与点射。'}
            />
            <OptionCard
              selected={primary === 'awp'}
              onClick={() => pickPrimary('awp')}
              id="awp"
              tag="AWP · 狙击步枪"
              badge="右键开镜"
              desc="单发致命（115），射速极低。开镜后 3D 视野拉近并显现瞄准镜，移动时散布急剧增大。"
            />
          </div>
        </div>

        <div className="buy-section">
          <div className="buy-sec-head"><span>副武器</span><em>SIDEARM</em></div>
          <div className="buy-grid">
            <OptionCard
              selected={sidearm === 'default'}
              onClick={() => pickSidearm('default')}
              id={defaultSidearm}
              tag={team === 'T' ? 'Glock-18 · 默认' : 'USP · 默认'}
              desc={defaultSidearm === 'glock' ? '18 点伤害、20 发大弹匣，手感轻快，手枪局的 T 方标配。' : '24 点伤害、12 发弹匣，精度出色、后坐力极低，手枪局的 CT 方标配。'}
            />
            <OptionCard
              selected={sidearm === 'deagle'}
              onClick={() => pickSidearm('deagle')}
              id="deagle"
              tag="沙漠之鹰 · 手炮"
              badge="7 发弹匣"
              desc="30 点单发伤害：高于 Glock / USP，低于 M4A4 / AK-47；仅 7 发弹匣、后坐力大，爆头 60。"
            />
          </div>
        </div>

        <div className="buy-foot">
          <button type="button" className="buy-btn ghost" onClick={cancel}>取消并返回</button>
          <button type="button" className="buy-btn primary" onClick={confirm}>
            <span>确认配置</span>
            <i>并返回战斗</i>
            <b>→</b>
          </button>
        </div>
        <div className="buy-hint">返回后冻结时间将继续，鼠标会被重新锁定</div>
      </div>
    </div>
  );
}

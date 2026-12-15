import { useState } from 'react';
import type { GameEngine } from '../game/engine';
import { WEAPONS } from '../game/weapons';
import type { PrimaryPref, SidearmPref, Team, WeaponId } from '../game/types';

interface Props {
  engine: GameEngine;
}

const CONTROL_ITEMS: { keys: string; label: string }[] = [
  { keys: 'W A S D', label: '移动' },
  { keys: '鼠标', label: '转动视角' },
  { keys: '左键', label: '开火 / 挥刀' },
  { keys: '右键', label: 'AWP 开镜' },
  { keys: 'R', label: '换弹' },
  { keys: '1 / 2 / 3', label: '主武器 / 副武器 / 近战' },
  { keys: 'E', label: '安放 / 拆除 C4 · 接管队友' },
  { keys: '空格', label: '跳跃 · 切换观战队友' },
  { keys: 'B', label: '购买阶段调整装备' },
  { keys: 'Esc', label: '暂停 / 释放鼠标' },
  { keys: 'M', label: '静音' },
];

function controlLabel(defId: WeaponId): string {
  const d = WEAPONS[defId];
  if (d.kind === 'sniper') return '高后坐';
  if (d.kind === 'pistol') return d.id === 'deagle' ? '高后坐' : d.id === 'glock' ? '低后坐' : '极低后坐';
  return d.recoilPitch > 0.8 ? '高后坐' : '低后坐';
}

function WeaponCard(props: {
  selected: boolean;
  onClick: () => void;
  id: WeaponId;
  tag: string;
  tagline: string;
  badge?: string;
}): JSX.Element {
  const { id, selected, onClick, tag, tagline, badge } = props;
  const d = WEAPONS[id];
  const rpm = Math.round(60 / d.fireInterval);
  return (
    <button type="button" className={`weapon-card ${selected ? 'is-selected' : ''}`} onClick={onClick}>
      <div className="wc-top">
        <span className="wc-tag">{tag}</span>
        {badge && <span className="wc-badge">{badge}</span>}
      </div>
      <div className="wc-name">{d.name}</div>
      <div className="wc-tagline">{tagline}</div>
      <div className="wc-stats">
        <span><i>伤害</i><b>{d.damage}</b></span>
        <span><i>射速</i><b>{rpm}</b></span>
        <span><i>弹匣</i><b>{d.magazine}</b></span>
        <span><i>后坐</i><b>{controlLabel(id)}</b></span>
      </div>
    </button>
  );
}

export function StartMenu({ engine }: Props): JSX.Element {
  const [team, setTeam] = useState<Team>('CT');
  const [pistol, setPistol] = useState(true);
  const [primary, setPrimary] = useState<PrimaryPref>('default');
  const [sidearm, setSidearm] = useState<SidearmPref>('default');

  const defaultPrimary: WeaponId = team === 'T' ? 'ak47' : 'm4a4';
  const defaultSidearm: WeaponId = team === 'T' ? 'glock' : 'usp';

  const start = (): void => {
    engine.startMatch({ team, firstRoundPistol: pistol, primaryPref: primary, sidearmPref: sidearm });
  };

  return (
    <div className="menu-overlay">
      <div className="menu-bg-grid" />
      <div className="menu-left">
        <div className="menu-brand">
          <div className="brand-kicker"><span className="brand-rule" />TACTICAL OPERATIONS <i>//</i> 5V5 BOMB DEFUSAL</div>
          <h1 className="brand-title" aria-label="DUST2">
            <span className="bt-dust">DUST</span><span className="bt-two">2</span>
          </h1>
          <div className="brand-sub">STRIKE PROTOCOL <span>·</span> 沙城行动</div>
          <p className="brand-desc">
            空降经典 Dust2 核心战区。你将以第一人称率领 4 名 AI 队友，与 5 名 AI 敌人展开
            5v5 回合制对抗——抢占包点、安放或拆除 C4，先赢下 8 个回合的一方获胜。
          </p>
        </div>

        <div className="menu-mapcard glass">
          <div className="mc-head"><span>作战区域</span><b>DUST2 // CORE LAYOUT</b></div>
          <div className="mc-tags">
            {['T 出生点', 'A 大', 'A 点', '中门', '猫道', 'B 洞', 'B 点', 'CT 出生点'].map((z) => (
              <span key={z} className={`mc-tag ${z === 'A 点' || z === 'B 点' ? 'is-site' : ''}`}>{z}</span>
            ))}
          </div>
          <div className="mc-note">
            <span className="mc-dot" />全部区域按 Dust2 走位连通 · 中门双扇门体可穿过 · 全图物理碰撞与 A* 寻路网格
          </div>
        </div>

        <div className="menu-controls">
          <div className="controls-head"><span>操作指南</span><b>CONTROLS</b></div>
          <div className="controls-grid">
            {CONTROL_ITEMS.map((c) => (
              <div key={c.keys} className="ctrl-item">
                <kbd>{c.keys}</kbd>
                <span>{c.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="menu-foot">
          <span>程序化生成地图 / 角色 / 武器 / 音效</span>
          <span className="foot-sep">·</span>
          <span>无外部资产</span>
          <span className="foot-sep">·</span>
          <span>React 18 + TypeScript + three.js</span>
        </div>
      </div>

      <div className="menu-right">
        <div className="deploy-panel glass-strong">
          <div className="dp-head">
            <div>
              <div className="dp-kicker">DEPLOYMENT</div>
              <div className="dp-title">行动部署</div>
            </div>
            <div className="dp-status"><span className="live-dot" />READY</div>
          </div>

          <div className="dp-section">
            <div className="dp-label"><span>01</span>选择阵营</div>
            <div className="team-pick">
              <button type="button" className={`team-card tc-T ${team === 'T' ? 'is-selected' : ''}`} onClick={() => setTeam('T')}>
                <div className="tc-top"><span className="tc-letter">T</span><span className="tc-check" /></div>
                <div className="tc-name">恐怖分子</div>
                <div className="tc-en">TERRORISTS</div>
                <div className="tc-desc">携带 C4 进攻 A / B 包点，安放炸弹并拖到引爆。</div>
                <div className="tc-loadout">默认 AK-47 · Glock-18</div>
              </button>
              <button type="button" className={`team-card tc-CT ${team === 'CT' ? 'is-selected' : ''}`} onClick={() => setTeam('CT')}>
                <div className="tc-top"><span className="tc-letter">CT</span><span className="tc-check" /></div>
                <div className="tc-name">反恐精英</div>
                <div className="tc-en">COUNTER-TERRORISTS</div>
                <div className="tc-desc">布防包点、拦截进攻，在 C4 引爆前完成拆除。</div>
                <div className="tc-loadout">默认 M4A4 · USP</div>
              </button>
            </div>
          </div>

          <div className="dp-section">
            <div className="dp-label"><span>02</span>首回合形态</div>
            <div className="mode-pick">
              <button type="button" className={`mode-btn ${pistol ? 'is-selected' : ''}`} onClick={() => setPistol(true)}>
                <b>手枪局</b><span>标准第一回合 · 仅默认手枪 · 无护甲</span>
              </button>
              <button type="button" className={`mode-btn ${!pistol ? 'is-selected' : ''}`} onClick={() => setPistol(false)}>
                <b>全装局</b><span>首回合即携带主武器与全甲</span>
              </button>
            </div>
            <div className="mode-note">第 2 回合起自动切换为全装局；手枪局中无法购买或更换武器。</div>
          </div>

          <div className="dp-section">
            <div className="dp-label"><span>03</span>全装局配置 <em>手枪局不生效</em></div>
            <div className="loadout-pick">
              <WeaponCard
                selected={primary === 'default'}
                onClick={() => setPrimary('default')}
                id={defaultPrimary}
                tag="主武器"
                badge={team === 'T' ? 'T 默认' : 'CT 默认'}
                tagline={defaultPrimary === 'ak47' ? '一枪爆头 · 弹道狂野，压枪是必修课。' : '射速快、后坐力低，稳健全距离步枪。'}
              />
              <WeaponCard
                selected={primary === 'awp'}
                onClick={() => setPrimary('awp')}
                id="awp"
                tag="主武器"
                badge="右键开镜"
                tagline="单发致命 · 拉栓极慢，开镜后几乎零散布。"
              />
            </div>
            <div className="loadout-pick two">
              <WeaponCard
                selected={sidearm === 'default'}
                onClick={() => setSidearm('default')}
                id={defaultSidearm}
                tag="副武器"
                tagline={defaultSidearm === 'glock' ? '20 发弹匣的 T 方默认手枪。' : '精准低后坐的 CT 方默认手枪。'}
              />
              <WeaponCard
                selected={sidearm === 'deagle'}
                onClick={() => setSidearm('deagle')}
                id="deagle"
                tag="副武器"
                badge="7 发弹匣"
                tagline="单发伤害高于手枪、低于步枪 · 弹匣仅 7 发。"
              />
            </div>
          </div>

          <button type="button" className="deploy-btn" onClick={start}>
            <span className="db-main">开始行动</span>
            <span className="db-sub">DEPLOY TO DUST2</span>
            <span className="db-arrow">→</span>
          </button>
          <div className="dp-hint">点击后鼠标将被锁定 · 建议使用 Chrome / Edge 桌面浏览器 · 全屏体验更佳</div>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import type { CSSProperties } from 'react';
import type { HudSnapshot, SlotHud, WeaponSlot } from '../game/types';
import { Minimap } from './Minimap';
import { IconArmor, IconBomb, IconCrosshair, IconHeadshot, IconHealth, IconPin } from './icons';

const TEAM_NAME: Record<'T' | 'CT', string> = { T: '恐怖分子', CT: '反恐精英' };
const TEAM_ABBR: Record<'T' | 'CT', string> = { T: 'T', CT: 'CT' };

function fmtTime(sec: number): string {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

const AliveDots: React.FC<{ alive: number; total?: number; side: 't' | 'ct' }> = ({ alive, total = 5, side }) => (
  <span className={`alive-dots ${side}`} title={`存活 ${alive}/${total}`}>
    {Array.from({ length: total }).map((_, i) => (
      <i key={i} className={i < alive ? 'on' : 'off'} />
    ))}
  </span>
);

const TopBar: React.FC<{ snapshot: HudSnapshot }> = ({ snapshot }) => {
  const planted = snapshot.c4Status === 'planted';
  const freeze = snapshot.phase === 'freeze';
  const roundEnd = snapshot.phase === 'roundEnd';
  const clockText = roundEnd ? '—' : fmtTime(snapshot.phaseTime);
  return (
    <div className="topbar-wrap">
      <div className={`scorebar ${planted ? 'bomb-planted' : ''}`}>
        <div className="score-side t">
          <div className="team-emblem">T</div>
          <div className="team-meta">
            <span className="team-name">恐怖分子</span>
            <AliveDots alive={snapshot.aliveT} side="t" />
          </div>
          <span className="team-score">{snapshot.scoreT}</span>
        </div>

        <div className={`clock-box ${planted ? 'danger' : freeze ? 'freeze' : ''}`}>
          <div className="clock-main">
            {planted && <IconBomb size={19} className="clock-bomb-icon" />}
            <span className="clock-value">{clockText}</span>
          </div>
          <div className="clock-label">
            {roundEnd ? '回合结束' : planted ? 'C4 已安放' : freeze ? '准备阶段' : '进行中'}
          </div>
        </div>

        <div className="score-side ct">
          <span className="team-score">{snapshot.scoreCT}</span>
          <div className="team-meta right">
            <span className="team-name">反恐精英</span>
            <AliveDots alive={snapshot.aliveCT} side="ct" />
          </div>
          <div className="team-emblem">CT</div>
        </div>
      </div>
      <div className="round-meta">
        <span>第 {snapshot.round} 回合</span>
        <i className="sep" />
        <span>先胜 {snapshot.winsNeeded} 回合</span>
        {snapshot.roundIsPistol && snapshot.phase !== 'menu' && (
          <>
            <i className="sep" />
            <span className="pistol-tag">手枪局</span>
          </>
        )}
        {snapshot.defusing && snapshot.defusingByMate && (
          <>
            <i className="sep" />
            <span className="defuse-tag">队友拆除中 {Math.round(snapshot.defuseProgress * 100)}%</span>
          </>
        )}
        {snapshot.defusing && snapshot.player.team === 'T' && (
          <>
            <i className="sep" />
            <span className="enemy-defuse-tag">敌人拆除中 {Math.round(snapshot.defuseProgress * 100)}%</span>
          </>
        )}
      </div>
    </div>
  );
};

const RadarPanel: React.FC<{ snapshot: HudSnapshot }> = ({ snapshot }) => {
  const radar = snapshot.radar;
  const c4Visible = radar.c4.status === 'carried' || radar.c4.status === 'dropped' || radar.c4.status === 'planted';
  return (
    <div className="panel radar-panel">
      <div className="radar-head">
        <div className="radar-title">
          <span className="eyebrow">DUST II</span>
          <span className="eyebrow-dim">/ 实时雷达</span>
        </div>
        <div className="callout-chip">
          <IconPin size={13} />
          <span>{snapshot.callout}</span>
        </div>
      </div>
      <div className="radar-canvas-wrap">
        <Minimap snapshot={snapshot} size={216} />
        <div className="radar-corner tl" />
        <div className="radar-corner tr" />
        <div className="radar-corner bl" />
        <div className="radar-corner br" />
      </div>
      <div className="radar-legend">
        <span><i className="lg-dot self" />自己</span>
        <span><i className="lg-dot ally" />队友</span>
        <span><i className="lg-dot enemy" />已发现敌人</span>
        {c4Visible && <span><i className="lg-dot c4" />C4</span>}
      </div>
      <div className="objective-row">
        <span className="obj-tag">{snapshot.player.team === 'T' ? 'T 目标' : 'CT 目标'}</span>
        <span className="obj-text">{snapshot.objective || '—'}</span>
      </div>
    </div>
  );
};

const KillFeed: React.FC<{ snapshot: HudSnapshot }> = ({ snapshot }) => {
  if (snapshot.killfeed.length === 0) return null;
  return (
    <div className="killfeed">
      {snapshot.killfeed.map((k) => (
        <div key={k.id} className={`kf-row ${k.playerInvolved ? 'involved' : ''} ${k.playerIsKiller ? 'mine' : ''}`}>
          <span className={`kf-name ${k.killerTeam ? k.killerTeam.toLowerCase() : 'world'}`}>{k.killerName}</span>
          <span className="kf-weapon" title={k.weaponLabel}>
            {k.headshot && <IconHeadshot size={13} className="kf-hs" />}
            <span>{k.weaponLabel}</span>
          </span>
          <span className={`kf-name ${k.victimTeam.toLowerCase()}`}>{k.victimName}</span>
        </div>
      ))}
    </div>
  );
};

const slotKey = (slot: WeaponSlot): string => (slot === 'primary' ? '1' : slot === 'secondary' ? '2' : '3');
const weaponCatLabel = (cat: string): string => (cat === 'sniper' ? '狙击步枪' : cat === 'rifle' ? '突击步枪' : cat === 'pistol' ? '手枪' : '近战');

const WeaponPanel: React.FC<{ snapshot: HudSnapshot }> = ({ snapshot }) => {
  const p = snapshot.player;
  const isMelee = p.weaponCategory === 'melee';
  const lowAmmo = !isMelee && p.mag <= Math.ceil(p.magSize * 0.2);
  const empty = !isMelee && p.mag === 0;
  return (
    <div className={`panel weapon-panel ${p.reloading ? 'is-reloading' : ''}`}>
      <div className="weapon-head">
        <span className="weapon-cat">{weaponCatLabel(p.weaponCategory)}</span>
        <span className="weapon-name">{p.weaponName}</span>
      </div>
      {isMelee ? (
        <div className="ammo-melee">
          <span className="blade-mark">近战</span>
          <span className="ammo-melee-sub">左键挥砍 · 右键重刺</span>
        </div>
      ) : (
        <>
          <div className="ammo-row">
            <span className={`ammo-mag ${empty ? 'empty' : lowAmmo ? 'low' : ''}`}>{p.mag}</span>
            <span className="ammo-slash">/</span>
            <span className="ammo-reserve">{p.reserve}</span>
            <span className="ammo-unit">弹药</span>
          </div>
          <div className="ammo-bar">
            <i style={{ width: `${p.magSize > 0 ? Math.min(100, (p.mag / p.magSize) * 100) : 0}%` }} />
          </div>
        </>
      )}
      <div className="slot-row">
        {p.slots.map((s: SlotHud) => (
          <div key={s.id ?? s.slot} className={`slot-chip ${s.active ? 'active' : ''}`}>
            <span className="slot-key">{slotKey(s.slot)}</span>
            <span className="slot-name">{s.shortName}</span>
            {s.slot !== 'melee' && <span className="slot-ammo">{s.mag}</span>}
          </div>
        ))}
      </div>
      {p.reloading && (
        <div className="reload-flag">
          <span>换弹中</span>
          <div className="mini-track"><i style={{ width: `${Math.round(p.reloadProgress * 100)}%` }} /></div>
          <span className="mono">{Math.round(p.reloadProgress * 100)}%</span>
        </div>
      )}
      {!p.reloading && empty && p.reserve > 0 && <div className="reload-flag warn"><span>弹匣已空 · 按 R 换弹</span></div>}
      {!p.reloading && empty && p.reserve === 0 && <div className="reload-flag danger"><span>弹药耗尽 · 切换武器</span></div>}
      {!p.reloading && !empty && lowAmmo && <div className="reload-flag warn"><span>弹药不足 · 按 R 换弹</span></div>}
      {p.hasBomb && (
        <div className="c4-badge">
          <IconBomb size={14} />
          <span>已携带 C4</span>
        </div>
      )}
    </div>
  );
};

const Vitals: React.FC<{ snapshot: HudSnapshot }> = ({ snapshot }) => {
  const p = snapshot.player;
  const low = p.health <= 30;
  return (
    <div className={`panel vitals ${low ? 'critical' : ''}`}>
      <div className="vital-row">
        <div className="vital-block health">
          <div className="vital-icon"><IconHealth size={18} /></div>
          <div className="vital-main">
            <div className="vital-num-row">
              <span className="vital-value">{p.health}</span>
              <span className="vital-unit">生命</span>
            </div>
            <div className="vital-bar"><i style={{ width: `${Math.max(0, Math.min(100, p.health))}%` }} /></div>
          </div>
        </div>
        <div className="vital-sep" />
        <div className={`vital-block armor ${p.armor <= 0 ? 'no-armor' : ''}`}>
          <div className="vital-icon"><IconArmor size={18} /></div>
          <div className="vital-main">
            <div className="vital-num-row">
              <span className="vital-value">{p.armor}</span>
              <span className="vital-unit">护甲</span>
            </div>
            <div className="vital-bar"><i style={{ width: `${Math.max(0, Math.min(100, p.armor))}%` }} /></div>
          </div>
        </div>
      </div>
      <div className="identity-row">
        <span className="id-team">{TEAM_ABBR[p.team]}</span>
        <span className="id-name">{p.name}</span>
        {p.isTakeover && <span className="mini-badge">接管队友</span>}
        {p.hasBomb && <span className="mini-badge c4"><IconBomb size={12} /> C4</span>}
      </div>
    </div>
  );
};

const ScopeOverlay: React.FC = () => (
  <div className="scope-overlay" aria-hidden="true">
    <div className="scope-lens">
      <div className="scope-tint" />
      <div className="scope-line-h" />
      <div className="scope-line-v" />
      <div className="scope-dot" />
      <div className="scope-ticks">
        <i /><i /><i /><i /><i /><i />
      </div>
      <div className="scope-range">
        <span>2</span><span>4</span><span>6</span><span>8</span>
      </div>
      <div className="scope-watermark">AWP · 6×</div>
    </div>
  </div>
);

const Crosshair: React.FC<{ gap: number; visible: boolean }> = ({ gap, visible }) => {
  if (!visible) return null;
  return (
    <div className="crosshair" style={{ '--gap': `${gap}px` } as CSSProperties}>
      <span className="ch-dot" />
      <span className="ch-line ch-top" />
      <span className="ch-line ch-bottom" />
      <span className="ch-line ch-left" />
      <span className="ch-line ch-right" />
    </div>
  );
};

const HitMarker: React.FC<{ seq: number; kind: 'hit' | 'head' | 'kill' }> = ({ seq, kind }) => {
  if (seq <= 0) return null;
  return (
    <div key={seq} className={`hitmarker ${kind}`}>
      <i className="hm-line l1" />
      <i className="hm-line l2" />
      <i className="hm-line l3" />
      <i className="hm-line l4" />
    </div>
  );
};

const PromptBox: React.FC<{ snapshot: HudSnapshot }> = ({ snapshot }) => {
  const prompt = snapshot.player.prompt;
  if (!prompt) return null;
  const pct = Math.round(prompt.progress * 100);
  return (
    <div className={`prompt-box ${prompt.type}`}>
      <span className="keycap">E</span>
      <div className="prompt-content">
        <span className="prompt-text">{prompt.text}</span>
        {prompt.showProgress && (
          <div className="prompt-progress-row">
            <div className="progress-track"><i style={{ width: `${pct}%` }} /></div>
            <span className="mono">{pct}%</span>
          </div>
        )}
      </div>
    </div>
  );
};

const BombActionBanner: React.FC<{ snapshot: HudSnapshot }> = ({ snapshot }) => {
  const defusingMate = snapshot.defusing && snapshot.defusingByMate;
  const enemyDefusing = snapshot.defusing && snapshot.player.team === 'T';
  const plantingMate =
    snapshot.c4Status === 'carried' &&
    snapshot.plantProgress > 0 &&
    !(snapshot.player.prompt && snapshot.player.prompt.type === 'plant' && snapshot.player.prompt.showProgress);
  if (!defusingMate && !enemyDefusing && !plantingMate) return null;
  const mode = defusingMate ? 'defuse' : enemyDefusing ? 'enemy' : 'plant';
  const title = defusingMate ? '队友正在拆除 C4' : enemyDefusing ? '敌人正在拆除 C4！' : 'C4 正在安放中';
  const pct = Math.round((defusingMate || enemyDefusing ? snapshot.defuseProgress : snapshot.plantProgress) * 100);
  return (
    <div className={`bomb-action ${mode}`}>
      {defusingMate || enemyDefusing ? <IconBomb size={16} /> : <IconCrosshair size={15} />}
      <div className="bomb-action-main">
        <div className="bomb-action-row">
          <span>{title}</span>
          <span className="mono">{pct}%</span>
        </div>
        <div className="progress-track"><i style={{ width: `${pct}%` }} /></div>
      </div>
    </div>
  );
};

export const Hud: React.FC<{ snapshot: HudSnapshot }> = ({ snapshot }) => {
  const p = snapshot.player;
  const teamClass = p.team === 'T' ? 'team-t' : 'team-ct';
  const inGame = snapshot.phase === 'freeze' || snapshot.phase === 'live';
  const showCrosshair = p.alive && !p.scoped && (inGame || snapshot.phase === 'roundEnd');
  const deathLabel = p.spectating ? '观战中' : '你已阵亡';
  const deathSub = p.spectating
    ? '队友已全部阵亡 · 等待回合结算'
    : `正在接管存活队友… ${Math.max(0, 1.35 - snapshot.deathTimer).toFixed(1)}s`;
  const hurtStyle = { '--hurt': `${Math.max(0.25, Math.min(1, p.health / 100))}` } as CSSProperties;
  void hurtStyle;

  return (
    <div className={`hud ${teamClass} phase-${snapshot.phase}`}>
      {p.scoped && <ScopeOverlay />}

      {snapshot.hurt.seq > 0 && (
        <div key={`hv-${snapshot.hurt.seq}`} className="hurt-vignette">
          <div className="hurt-arc-rot" style={{ transform: `rotate(${snapshot.hurt.angle}rad)` }}>
            <span className="hurt-arc" />
          </div>
        </div>
      )}

      <TopBar snapshot={snapshot} />

      <div className="hud-left">
        <RadarPanel snapshot={snapshot} />
      </div>

      <div className="hud-right">
        <KillFeed snapshot={snapshot} />
      </div>

      <div className="hud-bottom-left">
        <Vitals snapshot={snapshot} />
      </div>

      <div className="hud-bottom-right">
        <WeaponPanel snapshot={snapshot} />
      </div>

      {/* Crosshair & combat feedback layer */}
      <Crosshair gap={p.spreadPx} visible={showCrosshair} />
      <HitMarker seq={snapshot.hitMarker.seq} kind={snapshot.hitMarker.kind} />

      {p.reloading && p.alive && (
        <div className="reload-center">
          <span>换弹中</span>
          <div className="progress-track"><i style={{ width: `${Math.round(p.reloadProgress * 100)}%` }} /></div>
        </div>
      )}

      <BombActionBanner snapshot={snapshot} />
      <PromptBox snapshot={snapshot} />

      {!p.alive && snapshot.phase === 'live' && (
        <div className="death-banner">
          <div className="death-title">{deathLabel}</div>
          <div className="death-sub">{deathSub}</div>
        </div>
      )}

      {snapshot.banner && snapshot.phase !== 'roundEnd' && (
        <div
          key={snapshot.banner.id}
          className={`banner banner-${snapshot.banner.kind} tone-${snapshot.banner.tone}`}
          style={{ animationDuration: `${snapshot.banner.duration}s` }}
        >
          <div className="banner-title">{snapshot.banner.title}</div>
          {snapshot.banner.subtitle && <div className="banner-sub">{snapshot.banner.subtitle}</div>}
        </div>
      )}

      {snapshot.showPointerHint && (
        <div className="pointer-hint">
          <span className="mouse-glyph" />
          点击画面锁定鼠标，获得完整第一人称控制
        </div>
      )}

      {snapshot.settings.muted && <div className="mute-indicator">已静音 · 按 M 恢复</div>}

      {snapshot.phase === 'freeze' && p.alive && (
        <div className="freeze-hint">
          <span className="keycap sm">B</span> 调整装备
          <i className="sep" />
          <span className="keycap sm">1</span>
          <span className="keycap sm">2</span>
          <span className="keycap sm">3</span> 切换武器
          <i className="sep" />
          <span>准备阶段结束后开始行动</span>
        </div>
      )}
    </div>
  );
};

export { TEAM_NAME, fmtTime };

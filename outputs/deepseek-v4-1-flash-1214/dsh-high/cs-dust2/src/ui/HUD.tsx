import type { CSSProperties } from 'react';
import type { HudSnapshot, PlayerSummary, Team, WeaponSlot, WeaponState } from '../game/types';
import { Minimap } from './Minimap';

// ---------------------------------------------------------------------------
// Small inline SVG icons (no external assets)
// ---------------------------------------------------------------------------
function IconHealth(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" className="ico"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="currentColor" /></svg>
  );
}
function IconShield(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" className="ico"><path d="M12 2 4 5v6c0 5 3.4 9.2 8 11 4.6-1.8 8-6 8-11V5l-8-3zm0 2.3 6 2.3v4.6c0 3.9-2.6 7.2-6 8.7-3.4-1.5-6-4.8-6-8.7V6.6l6-2.3z" fill="currentColor" /></svg>
  );
}
function IconBomb(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" className="ico"><path d="M9 3h6v2h-2v2.2a7 7 0 1 1-2 0V5H9V3zm3 6.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zm0 2.6 2.1 1.5-.8 2.5-2.6-.1-1-2.4L12 12.1z" fill="currentColor" /></svg>
  );
}
function IconHeadshot(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" className="ico"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="2" fill="currentColor" /><path d="M12 1.8v5M12 17.2v5M1.8 12h5M17.2 12h5" stroke="currentColor" strokeWidth="1.8" /></svg>
  );
}
function IconSkull(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" className="ico"><path d="M12 2a8 8 0 0 0-8 8c0 2.8 1.4 5 3.6 6.4V20a1 1 0 0 0 1 1h1.9v-2.5h1v2.5h1v-2.5h1V21h1.9a1 1 0 0 0 1-1v-3.6C18.6 15 20 12.8 20 10a8 8 0 0 0-8-8zm-3.1 9.6a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4zm6.2 0a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4zM12 14l-1.3 2.4h2.6L12 14z" fill="currentColor" /></svg>
  );
}
function IconArrow(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" className="ico"><path d="M4 11h12.2l-4.6-4.6L13 5l7 7-7 7-1.4-1.4 4.6-4.6H4v-2z" fill="currentColor" /></svg>
  );
}

function fmtClock(sec: number): string {
  const s = Math.max(0, Math.ceil(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function fmtOne(sec: number): string {
  return Math.max(0, sec).toFixed(1);
}

const TEAM_LABEL: Record<Team, string> = { T: '恐怖分子', CT: '反恐精英' };

// ---------------------------------------------------------------------------
// Crosshair + hit marker + scope overlay
// ---------------------------------------------------------------------------
function Crosshair({ snapshot }: { snapshot: HudSnapshot }): JSX.Element {
  const c = snapshot.control;
  const style = { '--gap': `${c.crosshairGap.toFixed(1)}px` } as CSSProperties;
  return (
    <div className="crosshair-layer" aria-hidden="true">
      <div className={`crosshair ${c.crosshairHidden ? 'is-hidden' : ''}`} style={style}>
        <span className="ch-line ch-top" />
        <span className="ch-line ch-bottom" />
        <span className="ch-line ch-left" />
        <span className="ch-line ch-right" />
        <span className="ch-dot" />
      </div>
      {snapshot.hitMarker && (
        <div
          key={snapshot.hitMarker.id}
          className={`hitmarker ${snapshot.hitMarker.kill ? 'is-kill' : ''} ${snapshot.hitMarker.headshot ? 'is-head' : ''}`}
        >
          <span className="hm-line hm-1" /><span className="hm-line hm-2" />
          <span className="hm-line hm-3" /><span className="hm-line hm-4" />
        </div>
      )}
    </div>
  );
}

function ScopeOverlay({ snapshot }: { snapshot: HudSnapshot }): JSX.Element {
  const opacity = Math.max(0, Math.min(1, snapshot.scopeAmount));
  return (
    <div className={`scope-overlay ${opacity > 0.9 ? 'is-full' : ''}`} style={{ opacity }} aria-hidden="true">
      <div className="scope-vignette" />
      <div className="scope-lens">
        <div className="scope-h" />
        <div className="scope-v" />
        <div className="scope-dot" />
        <div className="scope-tick t1" /><div className="scope-tick t2" /><div className="scope-tick t3" /><div className="scope-tick t4" />
        <div className="scope-post p1" /><div className="scope-post p2" /><div className="scope-post p3" /><div className="scope-post p4" />
        <div className="scope-mil m1" /><div className="scope-mil m2" /><div className="scope-mil m3" /><div className="scope-mil m4" />
        <div className="scope-mil m5" /><div className="scope-mil m6" /><div className="scope-mil m7" /><div className="scope-mil m8" />
        <div className="scope-label">AWP // 6.0×</div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Score bar
// ---------------------------------------------------------------------------
function ScoreBar({ snapshot }: { snapshot: HudSnapshot }): JSX.Element {
  const { phase, team } = snapshot;
  let clock = fmtClock(snapshot.roundTimeLeft);
  let label = '进行中';
  let clockClass = '';
  if (phase === 'freeze') {
    clock = fmtClock(snapshot.freezeTimeLeft);
    label = '购买阶段';
    clockClass = 'is-freeze';
  } else if (phase === 'planted') {
    clock = fmtClock(snapshot.bombTimeLeft);
    label = 'C4 倒计时';
    clockClass = 'is-bomb';
  } else if (phase === 'roundEnd') {
    clock = fmtClock(snapshot.roundEndTimeLeft);
    label = '回合结束';
    clockClass = 'is-end';
  } else if (phase === 'matchEnd') {
    clock = '--:--';
    label = '比赛结束';
  }
  const side = (t: Team): string => `score-side side-${t} ${team === t ? 'is-mine' : ''}`;
  return (
    <div className="scorebar-wrap">
      <div className="scorebar glass-strong">
        <div className={side('T')}>
          <div className="side-meta"><span className="side-letter">T</span><span className="side-name">恐怖分子</span></div>
          <div className="side-score">{snapshot.scoreT}</div>
        </div>
        <div className={`clock-block ${clockClass}`}>
          <div className="clock">{clock}</div>
          <div className="clock-label">{label}</div>
        </div>
        <div className={side('CT')}>
          <div className="side-score">{snapshot.scoreCT}</div>
          <div className="side-meta"><span className="side-name">反恐精英</span><span className="side-letter">CT</span></div>
        </div>
      </div>
      <div className="match-strip">
        <span>ROUND {snapshot.roundNumber}</span>
        <i />
        <span>先胜 {snapshot.targetScore} 回合</span>
        {snapshot.isPistolRound && <><i /><b className="pistol-tag">手枪局</b></>}
        {phase === 'live' && snapshot.bomb.state === 'planted' && <><i /><b className="bomb-tag">C4 已安放</b></>}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Killfeed
// ---------------------------------------------------------------------------
function KillFeed({ snapshot }: { snapshot: HudSnapshot }): JSX.Element {
  const items = [...snapshot.killfeed].reverse().slice(0, 5);
  return (
    <div className="killfeed">
      {items.map((k) => (
        <div key={k.id} className="kf-row">
          <span className={`kf-name kf-${k.killerTeam} ${k.killerName === '你' ? 'is-you' : ''}`}>{k.killerName}</span>
          <span className="kf-weapon">
            {k.headshot && <span className="kf-hs" title="爆头"><IconHeadshot /></span>}
            <span className="kf-weapon-txt">{k.weaponName}</span>
          </span>
          <span className={`kf-name kf-${k.victimTeam} ${k.victimName === '你' ? 'is-you' : ''}`}>{k.victimName}</span>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Team roster under the minimap
// ---------------------------------------------------------------------------
function TeamRoster({ snapshot }: { snapshot: HudSnapshot }): JSX.Element {
  const roster = snapshot.players.filter((p) => p.team === snapshot.team).sort((a, b) => a.id - b.id);
  const alive = roster.filter((p) => p.alive).length;
  return (
    <div className="roster glass">
      <div className="roster-head">
        <span className={`team-chip chip-${snapshot.team}`}>{snapshot.team === 'CT' ? '反恐精英' : '恐怖分子'} · 小队</span>
        <span className="roster-alive">{alive}/5 存活</span>
      </div>
      {roster.map((p) => {
        const hp = Math.max(0, Math.min(100, p.health));
        const isYou = p.controlled;
        return (
          <div key={p.id} className={`roster-row team-${p.team} ${!p.alive ? 'is-dead' : ''} ${isYou ? 'is-you' : ''}`}>
            <span className="rr-bullet" />
            <span className="rr-name">
              {p.name}
              {isYou && <em>{p.isHumanSlot ? '你' : '接管'}</em>}
              {p.hasBomb && <span className="rr-bomb" title="携带 C4"><IconBomb /></span>}
            </span>
            <span className="rr-weapon">{p.weaponName}</span>
            <span className="rr-hp">{p.alive ? hp : '—'}</span>
            <span className="rr-bar"><i style={{ width: `${p.alive ? hp : 0}%` }} /></span>
          </div>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Vitals (health + armour)
// ---------------------------------------------------------------------------
function Vitals({ snapshot }: { snapshot: HudSnapshot }): JSX.Element {
  const c = snapshot.control;
  const active = snapshot.players.find((p) => p.id === snapshot.activeActorId);
  const hp = Math.max(0, Math.min(100, c.health));
  const ar = Math.max(0, Math.min(100, c.armor));
  const hpLevel = hp > 60 ? 'ok' : hp > 30 ? 'warn' : 'danger';
  return (
    <div className={`vitals glass-strong ${!c.alive ? 'is-dead' : ''}`}>
      <div className="vitals-id">
        <span className={`team-dot dot-${snapshot.team}`} />
        <span className="vi-name">{active ? (active.isHumanSlot ? '你 · 指挥官' : active.name) : '—'}</span>
        <span className={`vi-team team-text-${snapshot.team}`}>{snapshot.team === 'CT' ? 'CT' : 'T'}</span>
        {snapshot.isSpectating && <span className="vi-spec">观战中</span>}
      </div>
      <div className={`vital-row hp-${hpLevel}`}>
        <span className="vital-ico"><IconHealth /></span>
        <div className="vital-main">
          <div className="vital-num"><b>{c.alive ? hp : 0}</b><span>生命</span></div>
          <div className="vital-bar"><i style={{ width: `${c.alive ? hp : 0}%` }} /></div>
        </div>
      </div>
      <div className="vital-row armor-row">
        <span className="vital-ico"><IconShield /></span>
        <div className="vital-main">
          <div className="vital-num"><b>{ar}</b><span>护甲</span></div>
          <div className="vital-bar armor"><i style={{ width: `${ar}%` }} /></div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Ammo panel + weapon slots + C4 status
// ---------------------------------------------------------------------------
const SLOT_NAME: Record<WeaponSlot, string> = { primary: '主武器', secondary: '副武器', melee: '近战' };
const SLOT_KEY: Record<WeaponSlot, string> = { primary: '1', secondary: '2', melee: '3' };

function slotValue(state: WeaponState | null, slot: WeaponSlot): string {
  if (!state) return '未装备';
  if (slot === 'melee') return '就绪';
  return `${state.ammo} / ${state.reserve}`;
}

function bombLine(snapshot: HudSnapshot): { cls: string; label: string; value: string } {
  const b = snapshot.bomb;
  switch (b.state) {
    case 'carried':
      return { cls: 'carried', label: 'C4', value: b.carrierName === '你' ? '已携带' : `携带者 ${b.carrierName}` };
    case 'dropped':
      return { cls: 'dropped', label: 'C4', value: `掉落${b.site ? ` · ${b.site} 区` : ''}` };
    case 'planted':
      return { cls: 'planted', label: 'C4', value: `已安放 · ${fmtOne(b.timeLeft)}s` };
    case 'defused':
      return { cls: 'defused', label: 'C4', value: '已拆除' };
    case 'exploded':
      return { cls: 'exploded', label: 'C4', value: '已引爆' };
    default:
      return { cls: 'idle', label: 'C4', value: '未出场' };
  }
}

function AmmoPanel({ snapshot }: { snapshot: HudSnapshot }): JSX.Element {
  const c = snapshot.control;
  const bomb = bombLine(snapshot);
  const isMelee = c.melee;
  return (
    <div className="ammo-panel glass-strong">
      <div className="ammo-header">
        <span className={`ammo-slot-tag slot-${snapshot.weapons.slot}`}>{SLOT_NAME[snapshot.weapons.slot]}</span>
        <span className="ammo-weapon">{c.weaponName}</span>
      </div>
      <div className="ammo-main">
        {isMelee ? (
          <div className="ammo-melee"><b>近战</b><span>军刀</span></div>
        ) : (
          <div className="ammo-count">
            <b className={`mag ${c.ammoMag === 0 ? 'is-empty' : c.ammoMag <= 5 ? 'is-low' : ''}`}>{c.ammoMag}</b>
            <span className="slash">/</span>
            <span className="reserve">{c.ammoReserve}</span>
          </div>
        )}
      </div>
      <div className="reload-wrap">
        {c.reloading ? (
          <>
            <div className="reload-label"><span>换弹中</span><span>{Math.round(c.reloadProgress * 100)}%</span></div>
            <div className="reload-bar"><i style={{ width: `${c.reloadProgress * 100}%` }} /></div>
          </>
        ) : (
          <div className="reload-hint">{[c.weaponSlot === 'melee' ? '左键 挥砍' : '左键 射击', 'R 换弹'].join('  ·  ')}</div>
        )}
      </div>
      <div className="slot-list">
        {(['primary', 'secondary', 'melee'] as WeaponSlot[]).map((slot) => {
          const w = snapshot.weapons[slot];
          const active = snapshot.weapons.slot === slot;
          return (
            <div key={slot} className={`slot-row ${active ? 'is-active' : ''} ${!w ? 'is-empty-slot' : ''}`}>
              <span className="slot-key">{SLOT_KEY[slot]}</span>
              <span className="slot-type">{SLOT_NAME[slot]}</span>
              <span className="slot-gun">{w ? (w.id === 'knife' ? '军刀' : snapshotWeaponName(w.id)) : '—'}</span>
              <span className="slot-ammo">{slotValue(w, slot)}</span>
            </div>
          );
        })}
      </div>
      <div className={`c4-chip c4-${bomb.cls}`}>
        <span className="c4-ico"><IconBomb /></span>
        <span className="c4-label">{bomb.label}</span>
        <span className="c4-value">{bomb.value}</span>
      </div>
    </div>
  );
}

function snapshotWeaponName(id: string): string {
  switch (id) {
    case 'ak47': return 'AK-47';
    case 'm4a4': return 'M4A4';
    case 'awp': return 'AWP';
    case 'glock': return 'Glock-18';
    case 'usp': return 'USP';
    case 'deagle': return '沙鹰';
    default: return id;
  }
}

// ---------------------------------------------------------------------------
// Announcement, prompts, action progress, spectate card, round summary
// ---------------------------------------------------------------------------
function AnnouncementBanner({ snapshot }: { snapshot: HudSnapshot }): JSX.Element | null {
  const a = snapshot.announcement;
  if (!a) return null;
  if (snapshot.phase === 'roundEnd' || snapshot.phase === 'matchEnd') return null;
  return (
    <div key={a.id} className={`announcement tone-${a.tone}`}>
      <div className="ann-title">{a.text}</div>
      {a.sub && <div className="ann-sub">{a.sub}</div>}
    </div>
  );
}

function ActionProgress({ snapshot }: { snapshot: HudSnapshot }): JSX.Element | null {
  const c = snapshot.control;
  if (c.action === 'none') return null;
  if (snapshot.phase !== 'live' && snapshot.phase !== 'planted') return null;
  const label = c.action === 'planting' ? '安放 C4' : '拆除 C4';
  const pct = Math.max(0, Math.min(100, c.actionProgress * 100));
  return (
    <div className={`action-progress ${c.action}`}>
      <div className="ap-head"><span>{label}</span><b>{Math.round(pct)}%</b></div>
      <div className="ap-bar"><i style={{ width: `${pct}%` }} /></div>
      <div className="ap-hint">按住 <kbd>E</kbd> 直到完成</div>
    </div>
  );
}

function Prompt({ snapshot }: { snapshot: HudSnapshot }): JSX.Element | null {
  if (!snapshot.prompt) return null;
  if (snapshot.phase === 'roundEnd' || snapshot.phase === 'matchEnd') return null;
  return (
    <div className={`prompt-pill ${snapshot.prompt.includes('E') ? 'has-key' : ''}`}>
      <span className="prompt-mark" />
      <span>{snapshot.prompt}</span>
    </div>
  );
}

function SpectateCard({ snapshot }: { snapshot: HudSnapshot }): JSX.Element | null {
  const info = snapshot.spectateInfo;
  if (!info || !info.active) return null;
  if (snapshot.phase !== 'live' && snapshot.phase !== 'planted') return null;
  const hasMate = info.candidateCount > 0;
  return (
    <div className="spectate-card glass-strong">
      <div className="spec-top">
        <span className="spec-skull"><IconSkull /></span>
        <div>
          <div className="spec-title">你已阵亡</div>
          <div className="spec-sub">
            {hasMate ? <>正在观战 <b>{info.spectatingName}</b> · 队友 {info.candidateIndex + 1}/{info.candidateCount}</> : '小队已无存活队友'}
          </div>
        </div>
      </div>
      {hasMate ? (
        <>
          <div className="spec-keys">
            <span><kbd>空格</kbd> 切换队友</span>
            <span><kbd>E</kbd> 立即接管</span>
          </div>
          <div className="spec-auto">
            <span>自动接管</span>
            <div className="spec-auto-bar"><i style={{ width: `${Math.max(0, Math.min(100, ((2.8 - Math.min(2.8, info.takeoverIn)) / 2.8) * 100))}%` }} /></div>
            <b>{fmtOne(info.takeoverIn)}s</b>
          </div>
        </>
      ) : (
        <div className="spec-keys"><span>等待本回合结束…</span></div>
      )}
    </div>
  );
}

function RoundSummary({ snapshot }: { snapshot: HudSnapshot }): JSX.Element | null {
  if (snapshot.phase !== 'roundEnd' || !snapshot.roundWinner) return null;
  const w = snapshot.roundWinner;
  const mine = w === snapshot.team;
  return (
    <div key={`summary-${snapshot.roundNumber}`} className={`round-summary rs-${w}`}>
      <div className="rs-kicker">ROUND {snapshot.roundNumber} · COMPLETE</div>
      <div className="rs-title">{w === 'T' ? 'T 方获胜' : 'CT 方获胜'}</div>
      <div className="rs-reason">{snapshot.roundDetail}</div>
      <div className="rs-score">
        <span className="rs-t">T {snapshot.scoreT}</span>
        <i />
        <span className="rs-ct">{snapshot.scoreCT} CT</span>
      </div>
      <div className={`rs-mine ${mine ? 'win' : 'lose'}`}>{mine ? '你的阵营拿下本回合' : '你的阵营失利'}</div>
      <div className="rs-next">
        {snapshot.matchWinner ? '比赛结束 · 即将进入结算' : `下一回合 ${Math.max(0, Math.ceil(snapshot.roundEndTimeLeft))} 秒后开始`}
      </div>
    </div>
  );
}

function FlashOverlays({ snapshot }: { snapshot: HudSnapshot }): JSX.Element {
  const dmg = Math.max(0, Math.min(1, (snapshot.damageFlashUntil - snapshot.now) / 0.38));
  const exp = Math.max(0, Math.min(1, (snapshot.explosionFlashUntil - snapshot.now) / 1.35));
  const low = snapshot.control.alive && snapshot.control.health > 0 && snapshot.control.health < 35
    && (snapshot.phase === 'live' || snapshot.phase === 'planted');
  return (
    <>
      <div className="flash-damage" style={{ opacity: dmg * 0.8 }} />
      <div className="flash-explosion" style={{ opacity: Math.pow(exp, 1.6) * 0.9 }} />
      <div className={`low-health-vignette ${low ? 'is-on' : ''}`} />
    </>
  );
}

// ---------------------------------------------------------------------------
// Main HUD
// ---------------------------------------------------------------------------
export function HUD({ snapshot }: { snapshot: HudSnapshot }): JSX.Element {
  return (
    <div className={`hud-layer phase-${snapshot.phase} ${snapshot.paused ? 'is-paused' : ''}`}>
      <FlashOverlays snapshot={snapshot} />
      <ScopeOverlay snapshot={snapshot} />

      <div className="hud-corner tl" />
      <div className="hud-corner tr" />
      <div className="hud-corner bl" />
      <div className="hud-corner br" />

      <div className="hud-left">
        <div className="radar-panel glass">
          <div className="radar-head">
            <span className="radar-title">DUST2 <i>//</i> 战术雷达</span>
            <span className="radar-live"><span className="live-dot" />LIVE</span>
          </div>
          <div className="radar-map-frame">
            <Minimap snapshot={snapshot} />
            <div className="radar-scan" />
          </div>
          <div className="radar-foot">
            <span className="rf-label">当前位置</span>
            <span className="rf-zone">{snapshot.control.zoneName}</span>
            <span className="rf-count"><b className="team-text-T">{snapshot.aliveT}</b> T · <b className="team-text-CT">{snapshot.aliveCT}</b> CT</span>
          </div>
        </div>
        <TeamRoster snapshot={snapshot} />
      </div>

      <ScoreBar snapshot={snapshot} />
      <KillFeed snapshot={snapshot} />
      <AnnouncementBanner snapshot={snapshot} />
      <Crosshair snapshot={snapshot} />
      <SpectateCard snapshot={snapshot} />
      <ActionProgress snapshot={snapshot} />
      <Prompt snapshot={snapshot} />
      <RoundSummary snapshot={snapshot} />
      <Vitals snapshot={snapshot} />
      <AmmoPanel snapshot={snapshot} />
    </div>
  );
}

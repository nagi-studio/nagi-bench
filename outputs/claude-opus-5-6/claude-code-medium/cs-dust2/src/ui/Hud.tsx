import { useEffect, useRef } from 'react';
import { BUY_LIST, type Engine } from '../game/engine';
import { TEAM_NAME, type Team, type WinReason } from '../sim/types';
import { WEAPONS } from '../sim/weapons';
import { useHud, type HudStore, type RosterEntry } from '../state/store';
import { HeadshotIcon, WeaponIcon } from './icons';
import { Minimap } from './Minimap';

const REASON: Record<WinReason, string> = {
  elimination: '敌方已被全歼', explosion: 'C4 已引爆', defuse: 'C4 已被拆除', timeout: '时间耗尽，盐港守住了',
};
const fmt = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;

/** 准星 / 瞄准镜 / 命中反馈 / 受击方向：逐帧直写样式，不触发 React 渲染 */
function Reticle({ engine }: { engine: Engine }) {
  const cross = useRef<HTMLDivElement>(null);
  const scope = useRef<HTMLDivElement>(null);
  const hit = useRef<HTMLDivElement>(null);
  const hurt = useRef<HTMLDivElement>(null);
  const vign = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => engine.onFrame((f) => {
    const c = cross.current!;
    c.style.opacity = f.crosshair && !f.view.using ? '1' : '0';
    c.style.setProperty('--gap', `${(3 + f.gap).toFixed(1)}px`);
    scope.current!.style.display = f.scope ? 'block' : 'none';
    if (f.scope) scope.current!.style.setProperty('--blur', `${Math.min(7, Math.max(0, f.gap - 4) * 0.05).toFixed(2)}px`);
    const h = hit.current!;
    const dur = f.hitKill ? 0.45 : 0.22;
    h.style.opacity = f.hitAge < dur ? String(1 - f.hitAge / dur) : '0';
    h.style.color = f.hitKill ? '#ff5147' : f.hitHead ? '#ffd23f' : '#ffffff';
    h.style.transform = `translate(-50%,-50%) rotate(45deg) scale(${f.hitKill ? 1.35 : 1})`;
    const o = f.hurtAge < 1 ? 1 - f.hurtAge : 0;
    hurt.current!.style.opacity = String(o);
    hurt.current!.style.transform = `translate(-50%,-50%) rotate(${(-f.hurtAngle * 57.3).toFixed(1)}deg)`;
    vign.current!.style.opacity = String(Math.max(o * 0.8, f.view.alive && f.view.hp < 30 ? 0.4 : 0));
    bar.current!.style.width = `${Math.min(100, f.useProgress * 100)}%`;
    bar.current!.parentElement!.style.display = f.useProgress > 0 ? 'block' : 'none';
  }), [engine]);
  return (
    <>
      <div ref={vign} className="vignette" />
      <div ref={scope} className="scope"><i /><b /><em /></div>
      <div ref={cross} className="cross"><i /><i /><i /><i /></div>
      <div ref={hit} className="hitmark"><i /><i /><i /><i /></div>
      <div ref={hurt} className="hurtdir"><i /></div>
      <div className="usebar"><div ref={bar} /></div>
    </>
  );
}

function Pips({ roster, team }: { roster: RosterEntry[]; team: Team }) {
  return (
    <div className={`pips ${team}`}>
      {roster.filter((r) => r.team === team).map((r) => (
        <span key={r.id} className={r.alive ? 'on' : ''} title={r.name}>{r.alive ? r.name : '×'}</span>
      ))}
    </div>
  );
}

function TopBar({ store }: { store: HudStore }) {
  const s = useHud(store, (x) => x);
  const planted = s.phase === 'planted';
  return (
    <div className="topbar">
      <Pips roster={s.roster} team="atk" />
      <div className="score atk"><small>{TEAM_NAME.atk}</small>{s.scoreAtk}</div>
      <div className={`clock ${planted || (s.phase === 'live' && s.time <= 10) ? 'hot' : ''}`}>
        <strong>{planted ? `C4 · ${s.bombSite}` : s.phase === 'over' ? '—' : fmt(s.time)}</strong>
        <small>{s.phase === 'freeze' ? '准备阶段' : `第 ${s.round} 回合`}{s.pistol ? ' · 手枪局' : ''}</small>
      </div>
      <div className="score def">{s.scoreDef}<small>{TEAM_NAME.def}</small></div>
      <Pips roster={s.roster} team="def" />
    </div>
  );
}

function Killfeed({ store }: { store: HudStore }) {
  const kills = useHud(store, (x) => x.kills);
  return (
    <div className="killfeed">
      {kills.map((k) => (
        <div key={k.key} className={k.mine ? 'mine' : ''}>
          {k.attacker && <b className={k.attackerTeam}>{k.attacker}</b>}
          <WeaponIcon id={k.weapon} size={44} />
          {k.headshot && <span className="hs"><HeadshotIcon /></span>}
          <b className={k.victimTeam}>{k.victim}</b>
        </div>
      ))}
    </div>
  );
}

function Vitals({ store }: { store: HudStore }) {
  const hp = useHud(store, (x) => x.hp), armor = useHud(store, (x) => x.armor), helmet = useHud(store, (x) => x.helmet);
  return (
    <div className="vitals panel">
      <div className={hp < 30 ? 'low' : ''}><label>生命</label><strong>{hp}</strong><div className="bar"><i style={{ width: `${hp}%` }} /></div></div>
      <div><label>护甲{helmet ? ' + 头盔' : ''}</label><strong>{armor}</strong><div className="bar armor"><i style={{ width: `${armor}%` }} /></div></div>
    </div>
  );
}

function Ammo({ store }: { store: HudStore }) {
  const s = useHud(store, (x) => x);
  const w = WEAPONS[s.weapon];
  return (
    <div className="ammo panel">
      <div className="slots">
        {s.slots.map((id, i) => id && (
          <span key={i} className={s.weapon === id ? 'on' : ''}><kbd>{i + 1}</kbd><WeaponIcon id={id} size={40} /></span>
        ))}
        {s.hasBomb && <span className="c4"><WeaponIcon id="c4" size={34} />C4</span>}
      </div>
      <div className="count">
        <em>{w.name}</em>
        {w.mag > 0 && <div className={s.ammo <= w.mag * 0.2 ? 'low' : ''}><strong>{s.ammo}</strong><span>/ {s.reserve}</span></div>}
      </div>
      {w.mag > 0 && (
        <div className={`rounds ${s.reloading ? 'reloading' : ''}`} style={{ '--reload': `${w.reloadTime}s` } as React.CSSProperties}>
          {Array.from({ length: w.mag }, (_, i) => <i key={i} className={i < s.ammo ? 'on' : ''} />)}
        </div>
      )}
    </div>
  );
}

function Center({ store }: { store: HudStore }) {
  const s = useHud(store, (x) => x);
  return (
    <>
      {s.phase === 'freeze' && !s.paused && (
        <div className="banner">
          <h2>{s.pistol ? '手枪局' : `第 ${s.round} 回合`}</h2>
          <p className={s.myTeam}>{s.myTeam === 'atk' ? '锈潮（进攻）：在 A 或 B 点安放 C4' : '白闸（防守）：阻止安放或拆除 C4'}</p>
          {!s.pistol && !s.buyOpen && <p><kbd>B</kbd> 更换武器</p>}
        </div>
      )}
      {s.phase === 'over' && s.winner && (
        <div className={`banner result ${s.winner}`}><h2>{TEAM_NAME[s.winner]} 获胜</h2><p>{s.reason && REASON[s.reason]}</p></div>
      )}
      {s.notice && <div className="notice">{s.notice}</div>}
      {s.use && <div className="usetext">{s.use === 'plant' ? '正在安放 C4…' : '正在拆除 C4…'}</div>}
      {s.prompt && <div className="prompt">{s.prompt}</div>}
      {s.controlling && <div className="spec small">正在操控队友 · {s.controlling}</div>}
      {s.spectating && (
        <div className="spec"><b>观战 · {s.spectating}</b><span>左 / 右键切换{s.canTakeOver && <> · <kbd>F</kbd> 接管操控</>}</span></div>
      )}
    </>
  );
}

function BuyPanel({ engine }: { engine: Engine }) {
  const open = useHud(engine.hud, (x) => x.buyOpen), pistol = useHud(engine.hud, (x) => x.pistol), slots = useHud(engine.hud, (x) => x.slots);
  if (!open) return null;
  return (
    <div className="buy panel">
      <h3>装备选择 <small>按数字键 · B 关闭</small></h3>
      {pistol ? <p>手枪局：全员仅携带阵营默认手枪。</p> : BUY_LIST.map((id, i) => (
        <div key={id} className={slots.includes(id) ? 'on' : ''}>
          <kbd>{i + 1}</kbd><WeaponIcon id={id} size={52} /><b>{WEAPONS[id].name}</b><span>{WEAPONS[id].role}</span>
        </div>
      ))}
    </div>
  );
}

export function Scoreboard({ store, final }: { store: HudStore; final?: boolean }) {
  const s = useHud(store, (x) => x);
  if (!s.scoreboard && !final) return null;
  return (
    <div className={`scoreboard panel ${final ? 'final' : ''}`}>
      {(['atk', 'def'] as Team[]).map((t) => (
        <table key={t} className={t}>
          <thead><tr><th>{TEAM_NAME[t]} · {t === 'atk' ? s.scoreAtk : s.scoreDef}</th><th>击杀</th><th>阵亡</th></tr></thead>
          <tbody>
            {s.roster.filter((r) => r.team === t).sort((a, b) => b.kills - a.kills).map((r) => (
              <tr key={r.id} className={`${r.me ? 'me' : ''} ${r.alive ? '' : 'dead'}`}><td>{r.name}{r.bomb ? ' ◆C4' : ''}</td><td>{r.kills}</td><td>{r.deaths}</td></tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
}

export function Hud({ engine }: { engine: Engine }) {
  const zone = useHud(engine.hud, (x) => x.zone);
  return (
    <div className="hud">
      <Reticle engine={engine} />
      <div className="mapbox"><Minimap engine={engine} /><span>{zone}</span></div>
      <TopBar store={engine.hud} />
      <Killfeed store={engine.hud} />
      <Vitals store={engine.hud} />
      <Ammo store={engine.hud} />
      <Center store={engine.hud} />
      <BuyPanel engine={engine} />
      <Scoreboard store={engine.hud} />
    </div>
  );
}

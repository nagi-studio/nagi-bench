import { useEffect, useState, type CSSProperties } from 'react';
import type { GameEngine } from '../game/engine';
import { WEAPONS } from '../game/weapons';
import type { GameSnapshot, Team, WeaponId } from '../game/types';
import { Minimap } from './Minimap';

function formatTime(seconds: number) {
  const m = Math.floor(Math.max(0, seconds) / 60);
  const s = Math.floor(Math.max(0, seconds) % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function WeaponArt({ id }: { id: WeaponId }) {
  if (id === 'knife') return <span className="weapon-art knife-art">╱</span>;
  return (
    <svg className="weapon-art" viewBox="0 0 180 54" aria-hidden="true">
      {id === 'awp' ? <>
        <path d="M8 27h28l13-7h65v5h48v5h-48v5H84l-8 12H61l5-13H38L26 42H8z" />
        <rect x="62" y="10" width="42" height="7" rx="3" /><path d="M70 17v6m25-6v6" />
      </> : id === 'glock' || id === 'usp' || id === 'deagle' ? <>
        <path d="M42 14h91v13H86l-8 23H57l7-23H42z" /><path d="M133 17h22v7h-22z" />
      </> : <>
        <path d="M5 24h27l13-7h57v5h53v5h-53v6H80l-9 15H53l7-16H33L18 45H5z" />
        <path d="M102 22h35v-5H96v5zm-58 8h19l-4 15H46z" />
      </>}
    </svg>
  );
}

export function HUD({ snapshot, engine }: { snapshot: GameSnapshot; engine: GameEngine | null }) {
  const [scoreboard, setScoreboard] = useState(false);
  useEffect(() => {
    const down = (event: KeyboardEvent) => { if (event.code === 'Tab') setScoreboard(true); };
    const up = (event: KeyboardEvent) => { if (event.code === 'Tab') setScoreboard(false); };
    window.addEventListener('keydown', down); window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);
  const controlled = snapshot.actors.find((actor) => actor.id === snapshot.controlledId) ?? snapshot.actors[0];
  const team = controlled?.team ?? 'T';
  const spec = controlled ? WEAPONS[controlled.weapon] : WEAPONS.glock;
  const mates = snapshot.actors.filter((actor) => actor.team === team);
  const enemies = snapshot.actors.filter((actor) => actor.team !== team);
  const aliveMates = mates.filter((actor) => actor.alive).length;
  const aliveEnemies = enemies.filter((actor) => actor.alive).length;
  const lowHealth = controlled && controlled.health <= 30;
  const crosshairGap = 6 + Math.min(22, snapshot.crosshairSpread * 240);

  return (
    <div className={`hud ${lowHealth ? 'low-health' : ''}`}>
      <div className="minimap-panel hud-panel">
        <div className="panel-caption"><span>DE_DUST2</span><span className="live-dot">LIVE</span></div>
        <Minimap snapshot={snapshot} />
        <div className="minimap-legend"><span><i className="dot self" />YOU</span><span><i className="dot ally" />SQUAD</span><span><i className="dot enemy" />CONTACT</span><span><i className="bomb-dot" />C4</span></div>
      </div>

      <div className="match-bar hud-panel">
        <div className={`team-score ${team === 'T' ? 'active' : ''}`}><span className="team-tag">T</span><strong>{snapshot.score.T}</strong><small>{snapshot.actors.filter((a) => a.team === 'T' && a.alive).length} ALIVE</small></div>
        <div className="round-clock">
          <div className="round-label">ROUND {snapshot.round} / {snapshot.maxRounds}</div>
          <div className={`clock ${snapshot.bomb.state === 'planted' ? 'bomb-clock' : ''}`}>{snapshot.bomb.state === 'planted' ? formatTime(snapshot.bombTimer) : formatTime(snapshot.roundTime)}</div>
          <div className="phase-label">{snapshot.phase === 'buy' ? `BUY ${snapshot.buyTime}` : snapshot.phase.toUpperCase()}</div>
        </div>
        <div className={`team-score ${team === 'CT' ? 'active' : ''}`}><span className="team-tag">CT</span><strong>{snapshot.score.CT}</strong><small>{snapshot.actors.filter((a) => a.team === 'CT' && a.alive).length} ALIVE</small></div>
      </div>

      <div className="killfeed">
        {snapshot.killfeed.map((kill) => (
          <div className="kill-row" key={kill.id}>
            <span className={`kill-name ${kill.killerTeam.toLowerCase()}`}>{kill.killer}</span>
            <span className="kill-weapon">{kill.headshot && <b>⌖</b>}{kill.weapon}</span>
            <span className={`kill-name ${kill.victimTeam.toLowerCase()}`}>{kill.victim}</span>
          </div>
        ))}
      </div>

      {snapshot.message && <div className={`event-banner ${snapshot.phase === 'ended' ? 'result' : ''}`}><strong>{snapshot.message}</strong><span>{snapshot.submessage}</span></div>}

      {!snapshot.scope && <div className="crosshair" style={{ '--gap': `${crosshairGap}px` } as CSSProperties}><i /><i /><i /><i /><b /></div>}
      {snapshot.hitMarker < 0.2 && <div className="hit-marker"><i /><i /><i /><i /></div>}
      {snapshot.damageFlash < 0.5 && <div className="damage-vignette" style={{ opacity: 1 - snapshot.damageFlash * 2 }} />}
      {snapshot.scope === 1 && <div className="scope-overlay"><div className="scope-circle"><i className="scope-h" /><i className="scope-v" /><i className="scope-range r1" /><i className="scope-range r2" /><b /></div></div>}

      {snapshot.interactLabel && <div className="interaction"><span>{snapshot.interactLabel}</span><div><i style={{ width: `${Math.min(100, snapshot.interactProgress * 100)}%` }} /></div></div>}

      <div className="vitals hud-panel">
        <div className="vital-icon health-icon">+</div>
        <div className="vital-number"><strong>{controlled?.health ?? 0}</strong><span>HEALTH</span></div>
        <div className="vital-divider" />
        <div className="vital-icon armor-icon">◇</div>
        <div className="vital-number"><strong>{controlled?.armor ?? 0}</strong><span>ARMOR</span></div>
        <div className="squad-strip">{mates.map((mate) => <i key={mate.id} className={`${mate.alive ? '' : 'dead'} ${mate.controlled ? 'you' : ''}`} title={mate.name} />)}</div>
      </div>

      <div className="ammo-panel hud-panel">
        <div className="weapon-info"><span>{spec.slot.toUpperCase()}</span><strong>{spec.name}</strong></div>
        <WeaponArt id={controlled?.weapon ?? 'glock'} />
        <div className={`ammo-count ${(controlled?.ammo ?? 0) <= 5 ? 'low' : ''}`}><strong>{controlled?.ammo ?? 0}</strong><span>/ {controlled?.reserve ?? 0}</span></div>
        {controlled?.reloading && <div className="reload-label">RELOADING<span>...</span></div>}
        {controlled?.hasBomb && <div className="carrier-label">◆ C4 CARRIER</div>}
      </div>

      <div className="hud-footer"><span><kbd>WASD</kbd> MOVE</span><span><kbd>R</kbd> RELOAD</span><span><kbd>E</kbd> INTERACT</span><span><kbd>B</kbd> BUY</span><span><kbd>TAB</kbd> SQUAD / SCORE</span><span className="fps">{snapshot.fps} FPS</span></div>

      {snapshot.spectating && controlled?.alive && <div className="spectate-strip"><span>SQUAD CAM // <b>{controlled.name}</b></span><button onClick={() => engine?.spectateNext()}>TAB · NEXT</button><button onClick={() => engine?.takeControl()}>TAKE CONTROL</button></div>}

      {scoreboard && <div className="scoreboard-backdrop"><div className="scoreboard"><div className="scoreboard-title">MATCH CONTROL <span>DE_DUST2 · 5V5</span></div><div className="score-columns">{[team, team === 'T' ? 'CT' : 'T'].map((side) => <div key={side} className={`score-team ${side.toLowerCase()}`}><h3>{side} <span>{snapshot.score[side as Team]}</span></h3><div className="score-head"><span>OPERATOR</span><span>K</span><span>D</span><span>STATUS</span></div>{snapshot.actors.filter((a) => a.team === side).sort((a, b) => a.id - b.id).map((actor) => <div className={`score-row ${actor.controlled ? 'controlled' : ''}`} key={actor.id}><span>{actor.name}{actor.controlled ? ' ◂' : ''}</span><b>{actor.kills}</b><b>{actor.deaths}</b><em className={actor.alive ? 'alive' : 'dead'}>{actor.alive ? 'ALIVE' : 'DOWN'}</em></div>)}</div>)}</div><div className="scoreboard-footer">{aliveMates} SQUAD ALIVE · {aliveEnemies} HOSTILES REMAINING</div></div></div>}
    </div>
  );
}

export function BuyMenu({ snapshot, engine }: { snapshot: GameSnapshot; engine: GameEngine | null }) {
  const items: Array<{ id: WeaponId | 'armor'; name: string; tag: string; detail: string }> = [
    { id: 'ak47', name: 'AK-47', tag: 'RIFLE', detail: '36 DMG · HIGH RECOIL' },
    { id: 'm4a4', name: 'M4A4', tag: 'RIFLE', detail: '30 DMG · 900 RPM' },
    { id: 'awp', name: 'AWP', tag: 'SNIPER', detail: 'ONE SHOT · SCOPE' },
    { id: 'deagle', name: 'DESERT EAGLE', tag: 'PISTOL', detail: '35 DMG · 7 ROUNDS' },
    { id: 'armor', name: 'KEVLAR + HELMET', tag: 'ARMOR', detail: '100 ARMOR' },
  ];
  return <div className="modal-backdrop buy-backdrop"><div className="buy-menu"><div className="buy-header"><div><span>PROTOCOL QUARTERMASTER</span><h2>SELECT LOADOUT</h2></div><button className="close-button" onClick={() => engine?.closeBuy()}>ESC ×</button></div><p>Prototype loadouts are free. Purchase closes the menu and returns you to the round.</p><div className="buy-grid">{items.map((item) => <button key={item.id} className="buy-item" onClick={() => engine?.buy(item.id)}><span>{item.tag}</span><strong>{item.name}</strong><small>{item.detail}</small><b>EQUIP →</b></button>)}</div><div className="buy-note">ROUND {snapshot.round} · BUY WINDOW · {snapshot.buyTime}s</div></div></div>;
}

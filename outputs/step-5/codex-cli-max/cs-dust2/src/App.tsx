import { useEffect, useRef, useState } from 'react';
import { GameEngine } from './game/engine';
import { WEAPONS } from './game/weapons';
import type { HUDState, MatchMode, Team, WeaponId } from './game/types';

declare global {
  interface Window {
    __DUST2__?: GameEngine;
  }
}

function formatTime(seconds: number): string {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function Minimap({ hud }: { hud: HUDState }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const size = canvas.width;
    const padding = 16;
    const scaleX = (size - padding * 2) / 104;
    const scaleZ = (size - padding * 2) / 108;
    const mapX = (x: number) => padding + (x + 52) * scaleX;
    const mapZ = (z: number) => padding + (z + 54) * scaleZ;

    context.clearRect(0, 0, size, size);
    context.fillStyle = 'rgba(13, 18, 18, 0.91)';
    context.fillRect(0, 0, size, size);
    context.fillStyle = 'rgba(190, 161, 108, 0.09)';
    context.fillRect(mapX(-49), mapZ(-51), 98 * scaleX, 102 * scaleZ);

    context.strokeStyle = 'rgba(211, 183, 128, 0.12)';
    context.lineWidth = 1;
    for (let position = -40; position <= 40; position += 10) {
      context.beginPath();
      context.moveTo(mapX(position), mapZ(-50));
      context.lineTo(mapX(position), mapZ(50));
      context.stroke();
      context.beginPath();
      context.moveTo(mapX(-48), mapZ(position));
      context.lineTo(mapX(48), mapZ(position));
      context.stroke();
    }

    context.fillStyle = 'rgba(213, 181, 123, 0.48)';
    for (const wall of hud.radarWalls) {
      context.fillRect(
        mapX(wall.x - wall.width / 2),
        mapZ(wall.z - wall.depth / 2),
        Math.max(1.5, wall.width * scaleX),
        Math.max(1.5, wall.depth * scaleZ),
      );
    }

    context.strokeStyle = 'rgba(100, 177, 204, 0.75)';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(mapX(-3.5), mapZ(-27));
    context.lineTo(mapX(3.5), mapZ(-27));
    context.stroke();

    for (const [label, x, z] of [
      ['A', 37, -35],
      ['B', -37, -17],
    ] as const) {
      context.strokeStyle = 'rgba(238, 157, 78, 0.7)';
      context.lineWidth = 2;
      context.beginPath();
      context.arc(mapX(x), mapZ(z), 13, 0, Math.PI * 2);
      context.stroke();
      context.fillStyle = 'rgba(245, 184, 111, 0.86)';
      context.font = 'bold 15px Arial';
      context.textAlign = 'center';
      context.fillText(label, mapX(x), mapZ(z) + 5);
    }

    if (hud.bombPosition) {
      const pulse = 5 + (Math.sin(Date.now() / 140) + 1) * 2;
      context.fillStyle = hud.bombState === 'planted' ? '#ff663d' : '#f3bb62';
      context.strokeStyle = '#fff1ce';
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(mapX(hud.bombPosition.x), mapZ(hud.bombPosition.z), pulse, 0, Math.PI * 2);
      context.fill();
      context.stroke();
    }

    for (const actor of hud.radarActors) {
      if (!actor.alive) continue;
      if (actor.team !== hud.playerTeam && !actor.visible) continue;
      const x = mapX(actor.x);
      const z = mapZ(actor.z);
      if (actor.controlled) {
        context.save();
        context.translate(x, z);
        context.rotate(-actor.yaw);
        context.fillStyle = 'rgba(255,255,255,0.12)';
        context.beginPath();
        context.moveTo(0, 0);
        context.arc(0, 0, 35, -Math.PI / 2 - 0.48, -Math.PI / 2 + 0.48);
        context.closePath();
        context.fill();
        context.fillStyle = '#ffffff';
        context.beginPath();
        context.moveTo(0, -7);
        context.lineTo(5, 5);
        context.lineTo(0, 2.5);
        context.lineTo(-5, 5);
        context.closePath();
        context.fill();
        context.restore();
      } else {
        context.fillStyle = actor.team === hud.playerTeam ? '#63c7e8' : '#ff6652';
        context.beginPath();
        context.arc(x, z, actor.team === hud.playerTeam ? 4 : 3.6, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = 'rgba(0,0,0,0.6)';
        context.lineWidth = 1;
        context.stroke();
      }
    }

    context.fillStyle = 'rgba(230,219,190,0.5)';
    context.font = '10px Arial';
    context.textAlign = 'left';
    context.fillText('N', size - 24, 22);
    context.strokeStyle = 'rgba(230,219,190,0.5)';
    context.beginPath();
    context.moveTo(size - 20, 28);
    context.lineTo(size - 20, 42);
    context.stroke();
  }, [hud]);

  return (
    <div className="minimap-panel">
      <div className="minimap-title">
        <span>DUST II</span>
        <span className="minimap-live">LIVE</span>
      </div>
      <canvas ref={canvasRef} width={500} height={500} className="minimap-canvas" />
      <div className="minimap-legend">
        <span><i className="dot self" />你</span>
        <span><i className="dot ally" />队友</span>
        <span><i className="dot enemy" />可见敌人</span>
      </div>
    </div>
  );
}

function StartMenu({
  team,
  mode,
  setTeam,
  setMode,
  onStart,
}: {
  team: Team;
  mode: MatchMode;
  setTeam: (team: Team) => void;
  setMode: (mode: MatchMode) => void;
  onStart: () => void;
}) {
  return (
    <div className="start-screen">
      <div className="start-vignette" />
      <section className="start-panel">
        <div className="eyebrow"><span /> PROCEDURAL TACTICAL FPS</div>
        <h1>DUST<span>II</span></h1>
        <p className="start-subtitle">无外部资产 · 全程序化 3D 战场</p>

        <div className="menu-section">
          <div className="menu-label">选择阵营</div>
          <div className="segmented">
            <button className={team === 'CT' ? 'selected ct' : ''} onClick={() => setTeam('CT')}>
              <b>CT</b><span>反恐精英</span>
            </button>
            <button className={team === 'T' ? 'selected t' : ''} onClick={() => setTeam('T')}>
              <b>T</b><span>恐怖分子</span>
            </button>
          </div>
        </div>

        <div className="menu-section">
          <div className="menu-label">对战模式</div>
          <div className="mode-list">
            <button className={mode === 'pistol' ? 'mode-card selected' : 'mode-card'} onClick={() => setMode('pistol')}>
              <span className="mode-index">01</span>
              <span><b>标准 5v5</b><small>手枪局开局 · 经济购买 · 先赢 5 回合</small></span>
              <i />
            </button>
            <button className={mode === 'full' ? 'mode-card selected' : 'mode-card'} onClick={() => setMode('full')}>
              <span className="mode-index">02</span>
              <span><b>全武器测试</b><small>即时步枪 · 按 B 购买 AWP / 沙鹰</small></span>
              <i />
            </button>
          </div>
        </div>

        <button className="start-button" onClick={onStart}>
          <span>进入战场</span>
          <kbd>ENTER</kbd>
        </button>

        <div className="controls-grid">
          <span><kbd>WASD</kbd> 移动</span>
          <span><kbd>SPACE</kbd> 跳跃</span>
          <span><kbd>LMB</kbd> 开火</span>
          <span><kbd>RMB</kbd> AWP 开镜</span>
          <span><kbd>R</kbd> 换弹</span>
          <span><kbd>1 2 3</kbd> 切枪</span>
          <span><kbd>E</kbd> 下包 / 拆包</span>
          <span><kbd>B</kbd> 购买菜单</span>
        </div>
      </section>
      <div className="start-footer">
        <span>REACT 18</span><span>TYPESCRIPT</span><span>THREE.JS</span><span>WEB AUDIO</span>
      </div>
    </div>
  );
}

function Crosshair({ hud }: { hud: HUDState }) {
  if (!hud.alive || hud.scoped || hud.buyOpen) return null;
  const gap = 7 + hud.spread * 210;
  const length = 7 + hud.spread * 24;
  return (
    <div className="crosshair" style={{ '--gap': `${gap}px`, '--length': `${length}px` } as React.CSSProperties}>
      <span className="crosshair-top" />
      <span className="crosshair-right" />
      <span className="crosshair-bottom" />
      <span className="crosshair-left" />
      <i />
    </div>
  );
}

function ScopeOverlay() {
  return (
    <div className="scope-overlay">
      <div className="scope-circle">
        <div className="scope-line horizontal" />
        <div className="scope-line vertical" />
        <div className="scope-range">AWP // 8×</div>
      </div>
    </div>
  );
}

function BuyMenu({ hud, engine }: { hud: HUDState; engine: GameEngine }) {
  const primary: WeaponId[] = ['ak47', 'm4a4', 'awp'];
  const secondary: WeaponId[] = ['glock', 'usp', 'deagle'];
  const locked = hud.mode === 'pistol' && hud.round === 1;
  const card = (id: WeaponId) => {
    const weapon = WEAPONS[id];
    const disabled = locked || hud.credits < weapon.cost;
    return (
      <button key={id} className="buy-card" disabled={disabled} onClick={() => engine.buyWeapon(id)}>
        <span className="buy-card-name">{weapon.name}</span>
        <span className="buy-card-stats">
          <i>DMG {weapon.damage}</i><i>RPM {weapon.rpm}</i><i>MAG {weapon.magazine}</i>
        </span>
        <span className="buy-card-price">${weapon.cost.toLocaleString()}</span>
      </button>
    );
  };

  return (
    <div className="modal-layer buy-layer">
      <section className="buy-menu">
        <header>
          <div><span className="eyebrow">EQUIPMENT</span><h2>购买装备</h2></div>
          <div className="buy-balance"><small>可用余额</small><b>${hud.credits.toLocaleString()}</b></div>
          <button className="close-button" onClick={() => engine.closeBuyMenu()}>ESC / B</button>
        </header>
        {locked && <div className="buy-warning">手枪局锁定：本回合无法购买主武器</div>}
        <div className="buy-columns">
          <div><h3>主武器</h3>{primary.map(card)}</div>
          <div><h3>副武器</h3>{secondary.map(card)}</div>
          <div><h3>护具</h3>
            <button className="buy-card armor-card" disabled={locked || hud.credits < 1000} onClick={() => engine.buyArmor()}>
              <span className="buy-card-name">护甲 + 头盔</span>
              <span className="buy-card-stats"><i>ARMOR 100</i><i>HELMET</i></span>
              <span className="buy-card-price">$1,000</span>
            </button>
            <div className="buy-tip">
              <b>战术提示</b>
              <p>AWP 单发致命，右键开镜；沙鹰伤害高但弹匣仅 7 发。</p>
              <p>手枪局结束后进入购买阶段，胜方奖励更多资金。</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Scoreboard({ hud }: { hud: HUDState }) {
  return (
    <div className="modal-layer scoreboard-layer">
      <section className="scoreboard">
        <header><span>DUST II // 5V5</span><b>{hud.scoreCT} : {hud.scoreT}</b><span>ROUND {hud.round}</span></header>
        {(['CT', 'T'] as Team[]).map((team) => (
          <div className={`score-team ${team.toLowerCase()}`} key={team}>
            <div className="score-team-title">{team === 'CT' ? '反恐精英' : '恐怖分子'}<span>{hud.teamRoster.filter((actor) => actor.team === team && actor.alive).length} 存活</span></div>
            {hud.teamRoster.filter((actor) => actor.team === team).map((actor) => (
              <div className={`score-row ${actor.alive ? '' : 'dead'}`} key={actor.id}>
                <span>{actor.controlled ? '▸ ' : ''}{actor.name}</span><b>{actor.kills}</b><b>{actor.deaths}</b><i>{actor.alive ? 'ALIVE' : 'DOWN'}</i>
              </div>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}

function HUD({ hud, engine, muted, setMuted }: { hud: HUDState; engine: GameEngine; muted: boolean; setMuted: () => void }) {
  const playerTeamAlive = hud.teamRoster.filter((actor) => actor.team === hud.playerTeam && actor.alive).length;
  const enemyAlive = hud.teamRoster.filter((actor) => actor.team !== hud.playerTeam && actor.alive).length;
  return (
    <div className="hud">
      <Minimap hud={hud} />

      <div className="match-bar">
        <div className="team-score ct"><span>CT</span><b>{hud.scoreCT}</b></div>
        <div className="round-clock">
          <small>ROUND {hud.round} // FIRST TO 5</small>
          <b className={hud.roundTime < 20 ? 'urgent' : ''}>{hud.bombState === 'planted' ? formatTime(hud.bombTimer) : formatTime(hud.roundTime)}</b>
          <span>{hud.bombState === 'planted' ? `C4 PLANTED // ${hud.bombSite}` : hud.mode === 'pistol' && hud.round === 1 ? 'PISTOL ROUND' : 'LIVE ROUND'}</span>
        </div>
        <div className="team-score t"><b>{hud.scoreT}</b><span>T</span></div>
      </div>

      <div className="killfeed">
        {hud.killfeed.map((entry) => (
          <div className="killfeed-row" key={entry.id}>
            <span className={entry.killerTeam === 'CT' ? 'ct-text' : 't-text'}>{entry.killer}</span>
            <span className="kill-weapon">{entry.headshot ? '⌖' : '▸'} {WEAPONS[entry.weapon].name}</span>
            <span className={entry.victimTeam === 'CT' ? 'ct-text' : 't-text'}>{entry.victim}</span>
          </div>
        ))}
      </div>

      <div className="team-status">
        <span className="ct-text">CT {hud.scoreCT === 0 ? 5 - hud.teamRoster.filter((a) => a.team === 'CT' && !a.alive).length : hud.teamRoster.filter((a) => a.team === 'CT' && a.alive).length}</span>
        <i />
        <span className="t-text">T {hud.teamRoster.filter((a) => a.team === 'T' && a.alive).length}</span>
      </div>

      <Crosshair hud={hud} />
      {hud.scoped && <ScopeOverlay />}
      {hud.hitMarker > 0 && <div className={`hitmarker ${hud.hitMarker > 0.18 ? 'headshot' : ''}`}>×</div>}
      {hud.damageFlash > 0 && <div className="damage-vignette" style={{ opacity: Math.min(0.85, hud.damageFlash * 2.4) }} />}

      {hud.interaction && (
        <div className="interaction">
          <span><kbd>E</kbd>{hud.interaction}</span>
          <div><i style={{ width: `${Math.min(100, hud.interactionProgress * 100)}%` }} /></div>
        </div>
      )}

      {hud.notification && <div className="notification">{hud.notification}</div>}

      {!hud.alive && hud.phase === 'playing' && (
        <div className="spectator-panel">
          <span>SPECTATING</span>
          <b>{hud.spectatingName ?? '等待回合结束'}</b>
          <small><kbd>Q</kbd> 切换队友 <kbd>SPACE</kbd> 接管操控</small>
        </div>
      )}

      <div className={`vitals ${hud.health <= 30 ? 'critical' : ''}`}>
        <div className="vital-icon">+</div>
        <div className="vital-numbers">
          <div><b>{hud.health}</b><span>HP</span></div>
          <div className="armor-number"><b>{hud.armor}</b><span>{hud.helmet ? 'ARMOR + HELMET' : 'ARMOR'}</span></div>
        </div>
        <div className="vital-bars"><i style={{ width: `${hud.health}%` }} /><em style={{ width: `${hud.armor}%` }} /></div>
      </div>

      <div className="weapon-slots">
        {hud.slots.map((slot, index) => (
          <div className={`weapon-slot ${slot.active ? 'active' : ''} ${slot.weapon ? '' : 'empty'}`} key={slot.slot}>
            <kbd>{index + 1}</kbd>
            <span>{slot.weapon ? WEAPONS[slot.weapon].name : slot.slot === 'primary' ? '无主武器' : '—'}</span>
          </div>
        ))}
      </div>

      <div className="ammo-panel">
        <div className="ammo-weapon">{hud.weaponName}<span>{hud.weapon === 'knife' ? 'MELEE' : hud.weapon === 'awp' ? 'BOLT ACTION' : 'AUTO / SEMI'}</span></div>
        <div className="ammo-count"><b>{String(hud.ammo).padStart(2, '0')}</b><span>/ {hud.reserve}</span></div>
        {hud.reloading && <div className="reload-bar"><i style={{ width: `${hud.reloadProgress * 100}%` }} /><span>RELOADING</span></div>}
      </div>

      <div className="bottom-meta">
        <span>${hud.credits.toLocaleString()}</span>
        <span>{hud.kills} K / {hud.deaths} D</span>
        <span>{playerTeamAlive} ALLIES · {enemyAlive} ENEMIES</span>
      </div>

      <button className="mute-button" onClick={setMuted}>{muted ? 'SOUND OFF' : 'SOUND ON'}</button>

      {hud.phase === 'playing' && hud.alive && !hud.pointerLocked && !hud.buyOpen && (
        <button className="resume-button" onClick={() => engine.requestPointerLock()}>
          <b>点击画面继续</b><span>鼠标将被锁定 · ESC 释放</span>
        </button>
      )}

      {hud.phase === 'roundOver' && hud.roundResult && (
        <div className="modal-layer round-layer">
          <section className={`round-result ${hud.roundResult.winner === 'CT' ? 'ct' : 't'}`}>
            <span>{hud.roundResult.winner === hud.playerTeam ? 'VICTORY' : 'DEFEAT'}</span>
            <h2>{hud.roundResult.winner} 获胜</h2>
            <p>{hud.roundResult.reason}</p>
            <div className="round-score"><b>{hud.scoreCT}</b><i>:</i><b>{hud.scoreT}</b></div>
            <small>5 秒后自动进入下一回合</small>
            <button onClick={() => engine.toggleBuyMenu()}>购买装备 <kbd>B</kbd></button>
          </section>
        </div>
      )}

      {hud.phase === 'matchOver' && (
        <div className="modal-layer match-layer">
          <section className="match-result">
            <span>MATCH COMPLETE</span>
            <h2>{hud.matchWinner} 赢得比赛</h2>
            <div className="round-score"><b>{hud.scoreCT}</b><i>:</i><b>{hud.scoreT}</b></div>
            <button onClick={() => engine.restartMatch()}>再来一局</button>
            <button className="secondary" onClick={() => engine.returnToMenu()}>返回主菜单</button>
          </section>
        </div>
      )}

      {hud.buyOpen && <BuyMenu hud={hud} engine={engine} />}
      {hud.scoreboardOpen && <Scoreboard hud={hud} />}
    </div>
  );
}

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const [hud, setHud] = useState<HUDState | null>(null);
  const [team, setTeam] = useState<Team>('CT');
  const [mode, setMode] = useState<MatchMode>('pistol');
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const engine = new GameEngine(containerRef.current, setHud);
    engineRef.current = engine;
    if (import.meta.env.DEV) window.__DUST2__ = engine;
    return () => {
      if (window.__DUST2__ === engine) delete window.__DUST2__;
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleEnter = (event: KeyboardEvent) => {
      if (event.code === 'Enter' && hud?.phase === 'menu') engineRef.current?.startMatch(team, mode);
    };
    window.addEventListener('keydown', handleEnter);
    return () => window.removeEventListener('keydown', handleEnter);
  }, [hud?.phase, team, mode]);

  const toggleMute = () => {
    setMuted((current) => {
      engineRef.current?.setMuted(!current);
      return !current;
    });
  };

  return (
    <main className="app">
      <div ref={containerRef} className="viewport" />
      {hud?.phase === 'menu' && (
        <StartMenu team={team} mode={mode} setTeam={setTeam} setMode={setMode} onStart={() => engineRef.current?.startMatch(team, mode)} />
      )}
      {hud && hud.phase !== 'menu' && engineRef.current && (
        <HUD hud={hud} engine={engineRef.current} muted={muted} setMuted={toggleMute} />
      )}
      {!hud && <div className="loading">正在生成程序化战场…</div>}
    </main>
  );
}

import { useRef, useState } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { BuyMenu, HUD } from './components/HUD';
import type { GameEngine } from './game/engine';
import type { GameSnapshot, Team } from './game/types';

export default function App() {
  const engineRef = useRef<GameEngine | null>(null);
  const [snapshot, setSnapshot] = useState<GameSnapshot | null>(null);
  const [team, setTeam] = useState<Team>('T');

  const start = () => engineRef.current?.start(team);
  const inGame = snapshot?.status === 'playing';

  return (
    <main className="game-shell">
      <GameCanvas engineRef={engineRef} onSnapshot={setSnapshot} />
      {!snapshot && <div className="loading-screen"><div className="loading-mark">D2</div><span>GENERATING DUST II...</span></div>}
      {snapshot && !inGame && <div className="menu-screen">
        <div className="menu-grid" />
        <header className="menu-top"><div className="brand-mark">D2<span>//</span></div><div className="build-tag">TACTICAL PROTOTYPE <b>v1.0</b></div></header>
        <section className="menu-hero">
          <div className="eyebrow"><i /> PROCEDURAL 3D · 5V5 · NO EXTERNAL ASSETS</div>
          <h1>DUST <em>II</em><span>PROTOCOL</span></h1>
          <p>经典三角道战区，程序化重建。选择阵营，进入一场完整的攻防轮换。</p>
          <div className="side-select">
            <button className={team === 'T' ? 'selected' : ''} onClick={() => setTeam('T')}><span className="side-letter">T</span><div><strong>TERRORIST</strong><small>AK-47 · GLOCK-18 · C4 CARRIER</small></div><i>✓</i></button>
            <button className={team === 'CT' ? 'selected' : ''} onClick={() => setTeam('CT')}><span className="side-letter">CT</span><div><strong>COUNTER-TERRORIST</strong><small>M4A4 · USP-S · DEFUSE</small></div><i>✓</i></button>
          </div>
          <button className="deploy-button" onClick={start} disabled={!engineRef.current}><span>DEPLOY TO DUST II</span><b>→</b></button>
          <div className="menu-meta"><span>01 PISTOL ROUND</span><span>09 ROUND MATCH</span><span>10 COMBATANTS</span></div>
        </section>
        <aside className="controls-card">
          <div className="controls-title">FIELD MANUAL <span>操作指南</span></div>
          <div><kbd>W A S D</kbd><span>移动 / MOVE</span></div>
          <div><kbd>MOUSE</kbd><span>视角 / AIM</span></div>
          <div><kbd>LMB</kbd><span>开火 / FIRE</span></div>
          <div><kbd>RMB</kbd><span>AWP 开镜 / SCOPE</span></div>
          <div><kbd>SPACE</kbd><span>跳跃 / JUMP</span></div>
          <div><kbd>R</kbd><span>换弹 / RELOAD</span></div>
          <div><kbd>E</kbd><span>下包 / 拆包</span></div>
          <div><kbd>1 2 3</kbd><span>主武 / 副武 / 刀</span></div>
          <div><kbd>B</kbd><span>购买界面 / BUY</span></div>
          <div><kbd>TAB</kbd><span>计分板 / 切换队友</span></div>
          <p>点击 DEPLOY 后浏览器将锁定鼠标。按 ESC 可暂停并释放鼠标。</p>
        </aside>
        <footer className="menu-footer"><span>THREE.JS + REACT + TYPESCRIPT</span><span>ALL GEOMETRY & AUDIO GENERATED IN CODE</span></footer>
      </div>}

      {snapshot && inGame && <HUD snapshot={snapshot} engine={engineRef.current} />}
      {snapshot?.buyOpen && <BuyMenu snapshot={snapshot} engine={engineRef.current} />}
      {snapshot && inGame && snapshot.paused && !snapshot.buyOpen && <div className="modal-backdrop pause-backdrop"><div className="pause-card"><span>SIMULATION PAUSED</span><h2>TAKE A BREATH.</h2><p>鼠标已释放。继续后重新锁定指针。</p><button className="deploy-button" onClick={() => engineRef.current?.resume()}><span>RESUME OPERATION</span><b>→</b></button><small>ESC · POINTER LOCK RELEASED</small></div></div>}
      {snapshot && inGame && snapshot.phase === 'ended' && <div className={`round-result ${snapshot.message.startsWith('T') ? 't-win' : 'ct-win'}`}><span>ROUND {snapshot.round} COMPLETE</span><strong>{snapshot.message}</strong><p>{snapshot.roundResult}</p><div className="result-score"><b>{snapshot.score.T}</b><i>—</i><b>{snapshot.score.CT}</b></div><small>NEXT ROUND INCOMING</small></div>}
      {snapshot && inGame && snapshot.phase === 'matchEnd' && <div className="modal-backdrop"><div className="pause-card match-end"><span>OPERATION COMPLETE</span><h2>{snapshot.message}</h2><div className="result-score"><b>{snapshot.score.T}</b><i>—</i><b>{snapshot.score.CT}</b></div><button className="deploy-button" onClick={start}><span>PLAY AGAIN</span><b>↻</b></button></div></div>}
    </main>
  );
}

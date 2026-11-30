import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Game } from './game/Game';
import type { GameSnapshot, Team } from './game/types';
import { WEAPONS } from './game/weapons';
import { Minimap } from './components/Minimap';

function formatTime(time: number) {
  const seconds = Math.max(0, Math.ceil(time));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function StartScreen({ onStart }: { onStart: (team: Team, pistol: boolean) => void }) {
  const [team, setTeam] = useState<Team>('T');
  const [pistol, setPistol] = useState(true);
  return (
    <main className="start-screen">
      <div className="start-grid" />
      <section className="start-card">
        <div className="eyebrow">PROCEDURAL COMBAT EXPERIMENT // 01</div>
        <h1>DUST<span>//</span>PROTOCOL</h1>
        <p className="subtitle">无外部资产的 5V5 战术射击原型</p>
        <div className="start-divider"><span>部署配置</span></div>
        <label className="field-label">选择阵营</label>
        <div className="team-picker">
          <button className={team === 'T' ? 'selected t' : ''} onClick={() => setTeam('T')}>
            <span className="team-icon">T</span><span><b>进攻方</b><small>携带 C4 · 突破包点</small></span>
          </button>
          <button className={team === 'CT' ? 'selected ct' : ''} onClick={() => setTeam('CT')}>
            <span className="team-icon">CT</span><span><b>防守方</b><small>阻止安放 · 拆除 C4</small></span>
          </button>
        </div>
        <label className="pistol-toggle">
          <input type="checkbox" checked={pistol} onChange={(e) => setPistol(e.target.checked)} />
          <span className="toggle-track"><i /></span>
          <span><b>标准手枪局开局</b><small>首回合仅默认手枪 · 无护甲 · $800</small></span>
        </label>
        <button className="deploy-button" onClick={() => onStart(team, pistol)}><span>进入战场</span><kbd>CLICK TO DEPLOY</kbd></button>
        <div className="controls-grid">
          <span><kbd>WASD</kbd> 移动</span><span><kbd>鼠标</kbd> 瞄准 / 射击</span>
          <span><kbd>SPACE</kbd> 跳跃</span><span><kbd>1 / 2 / 3</kbd> 切换武器</span>
          <span><kbd>R</kbd> 换弹</span><span><kbd>右键</kbd> AWP 开镜</span>
          <span><kbd>E</kbd> 安放 / 拆除</span><span><kbd>B</kbd> 准备阶段购买</span>
        </div>
        <footer>THREE.JS × REACT × WEB AUDIO <span>·</span> 全部模型、地图与声音由代码生成</footer>
      </section>
      <aside className="start-side">
        <div className="side-index">02<br /><span>MAP</span></div>
        <h2>DUST II</h2><p>核心战区复刻</p>
        <ul><li>A 大 / A 点</li><li>中门 / 猫道</li><li>B 洞 / B 点</li><li>T / CT 出生点</li></ul>
      </aside>
    </main>
  );
}

function Crosshair({ gap }: { gap: number }) {
  return <div className="crosshair" style={{ '--gap': `${Math.min(30, gap)}px` } as CSSProperties}><i className="ch-top" /><i className="ch-right" /><i className="ch-bottom" /><i className="ch-left" /><b /></div>;
}

function Scope() {
  return <div className="scope-overlay"><div className="scope-lens"><i className="scope-h" /><i className="scope-v" /><i className="scope-center" /><span className="scope-range">× 3.1<br />AWP OPTICAL</span></div></div>;
}

function HUD({ snapshot, game, feedback }: { snapshot: GameSnapshot; game: Game; feedback: string }) {
  const viewedId = snapshot.actors.find((a) => a.isPlayer)?.alive ? snapshot.controlledId : snapshot.spectatedId;
  const viewed = snapshot.actors.find((a) => a.id === viewedId) ?? snapshot.actors[snapshot.controlledId];
  const player = snapshot.actors[snapshot.controlledId];
  const aliveT = snapshot.actors.filter((a) => a.team === 'T' && a.alive).length;
  const aliveCT = snapshot.actors.filter((a) => a.team === 'CT' && a.alive).length;
  const weapon = viewed.weapon ? WEAPONS[viewed.weapon] : null;
  const primary = viewed.id === player.id;
  return (
    <div className="hud">
      <div className="top-score">
        <div className="score-team t"><span>TERRORISTS</span><b>{snapshot.scoreT}</b><small>{aliveT} 存活</small></div>
        <div className="round-clock"><small>ROUND {String(snapshot.round).padStart(2, '0')}</small><strong className={snapshot.bomb.planted ? 'danger' : ''}>{formatTime(snapshot.roundTime)}</strong><span>{snapshot.phase === 'freeze' ? `准备 ${Math.ceil(snapshot.freezeTime)}s` : snapshot.bomb.planted ? `C4 · ${snapshot.bomb.site} SITE` : snapshot.phase === 'ended' ? '回合结束' : '行动中'}</span></div>
        <div className="score-team ct"><b>{snapshot.scoreCT}</b><span>COUNTER-TERRORISTS</span><small>{aliveCT} 存活</small></div>
      </div>
      <Minimap snapshot={snapshot} />
      <div className="killfeed">{snapshot.killfeed.map((k) => <div key={k.id} className="kill-row"><span className={k.killerTeam.toLowerCase()}>{k.killer}</span><b>{k.headshot ? '⌖' : ''} {k.weapon}</b><span className={k.victimTeam.toLowerCase()}>{k.victim}</span></div>)}</div>
      {!snapshot.scoped && <Crosshair gap={snapshot.crosshair} />}
      {snapshot.scoped && <Scope />}
      {feedback && <div className={`hit-marker ${feedback}`}><i /><i /><i /><i />{feedback === 'kill' && <span>击杀确认</span>}</div>}
      <div className="status-panel">
        <div className="operator-tag"><span className={snapshot.team.toLowerCase()}>{snapshot.team}</span><div><b>{viewed.name}</b><small>{viewed.alive ? primary ? '作战中' : '队友视角' : '阵亡'}</small></div></div>
        <div className="vital"><span>HP</span><strong>{viewed.health}</strong><div className="vital-bar"><i style={{ width: `${viewed.health}%` }} /></div></div>
        <div className="armor"><span>◆</span><strong>{viewed.armor}</strong><small>ARMOR</small></div>
      </div>
      <div className="ammo-panel">
        <div className="weapon-label"><span>{weapon?.name ?? 'UNARMED'}</span><small>{viewed.reloading ? 'RELOADING...' : weapon?.automatic ? 'FULL AUTO' : viewed.weapon === 'awp' ? 'BOLT ACTION' : 'SEMI AUTO'}</small></div>
        {viewed.weapon !== 'knife' ? <div className="ammo-count"><strong>{viewed.mag}</strong><span>/ {viewed.reserve}</span></div> : <div className="ammo-count knife">∞</div>}
        <div className="weapon-slots"><span className={weapon?.slot === 'primary' ? 'active' : ''}>1 PRIMARY</span><span className={weapon?.slot === 'secondary' ? 'active' : ''}>2 SIDEARM</span><span className={weapon?.slot === 'melee' ? 'active' : ''}>3 MELEE</span></div>
      </div>
      {snapshot.interaction && <div className="interaction"><div><span>{snapshot.interaction}</span><kbd>E</kbd></div>{snapshot.interactionProgress > 0 && <div className="action-track"><i style={{ width: `${snapshot.interactionProgress * 100}%` }} /></div>}</div>}
      {!player.alive && <div className="spectate-bar"><span>观察 <b>{viewed.name}</b></span><button onClick={() => game.engine.cycleSpectate()}><kbd>Q</kbd> 切换队友</button><button onClick={() => game.engine.takeover()}><kbd>E</kbd> 接管 BOT</button></div>}
      {snapshot.message && <div className="game-message">{snapshot.message}</div>}
      {snapshot.buyOpen && snapshot.canBuy && <div className="buy-menu">
        <div className="buy-title"><span>装备采购</span><small>$ {player.money} · B 关闭</small></div>
        <button onClick={() => game.engine.buy(snapshot.team === 'T' ? 'ak' : 'm4')}><kbd>1</kbd><span>{snapshot.team === 'T' ? 'AK-47' : 'M4A4'}<small>主武器</small></span><b>$ {snapshot.team === 'T' ? 2700 : 2900}</b></button>
        <button onClick={() => game.engine.buy('awp')}><kbd>2</kbd><span>AWP<small>狙击步枪</small></span><b>$ 4750</b></button>
        <button onClick={() => game.engine.buy('deagle')}><kbd>3</kbd><span>DESERT EAGLE<small>大威力手枪</small></span><b>$ 700</b></button>
        <button onClick={() => game.engine.buy('armor')}><kbd>4</kbd><span>防弹衣<small>100 护甲</small></span><b>$ 650</b></button>
        {snapshot.round === 1 && <p>手枪局不可购买主武器 · 可购买沙鹰与护甲</p>}
      </div>}
      {snapshot.phase === 'ended' && <div className="round-result"><small>ROUND {snapshot.round} COMPLETE</small><h2 className={snapshot.winner?.toLowerCase()}>{snapshot.winner} 阵营胜利</h2><p>{snapshot.endReason}</p><span>下一回合即将开始</span></div>}
    </div>
  );
}

export default function App() {
  const [config, setConfig] = useState<{ team: Team; pistol: boolean } | null>(null);
  const [snapshot, setSnapshot] = useState<GameSnapshot | null>(null);
  const [feedback, setFeedback] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Game | null>(null);
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!config || !containerRef.current) return;
    const game = new Game(containerRef.current, config.team, config.pistol);
    gameRef.current = game;
    game.onSnapshot = setSnapshot;
    game.refresh();
    game.onFeedback = (kind) => {
      setFeedback(kind);
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
      feedbackTimer.current = setTimeout(() => setFeedback(''), kind === 'kill' ? 650 : 160);
    };
    return () => {
      game.dispose(); gameRef.current = null;
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    };
  }, [config]);

  if (!config) return <StartScreen onStart={(team, pistol) => setConfig({ team, pistol })} />;
  return (
    <main className="game-root">
      <div ref={containerRef} className="canvas-host" />
      {snapshot && gameRef.current && <HUD snapshot={snapshot} game={gameRef.current} feedback={feedback} />}
      {snapshot?.paused && <div className="pause-overlay">
        <div className="pause-card"><div className="eyebrow">SIMULATION PAUSED</div><h2>{snapshot.round === 1 && snapshot.phase === 'freeze' ? '部署就绪' : '战术暂停'}</h2><p>点击进入并锁定鼠标。按 ESC 可随时释放鼠标。</p>
          <button className="deploy-button" onClick={() => gameRef.current?.requestPlay()}>点击继续作战</button>
          <div className="pause-help"><span>WASD 移动</span><span>左键开火</span><span>R 换弹</span><span>B 购买</span></div>
          <button className="text-button" onClick={() => { setConfig(null); setSnapshot(null); }}>返回部署界面</button>
        </div>
      </div>}
    </main>
  );
}

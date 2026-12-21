import { memo, useEffect, useRef } from 'react';
import { TEAM_NAME, type Game } from '../engine/game';
import { store, useUI, type Hud, type PlayerRow } from '../engine/store';
import { WEAPONS, type Team, type WeaponId } from '../sim/weapons';
import { HeadIcon, WeaponIcon } from './icons';
import { Minimap } from './Minimap';

/** 准星：逐帧直接改 CSS 变量，不经过 React */
function Crosshair({ game }: { game: Game }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    let shown = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const g = game.crosshairGap();
      shown += (g - shown) * 0.45;
      ref.current?.style.setProperty('--gap', `${Math.min(140, 3 + shown).toFixed(1)}px`);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [game]);
  return (
    <div className="crosshair" ref={ref}>
      <i /><i /><i /><i />
      <b />
    </div>
  );
}

function Scope() {
  return (
    <div className="scope" data-testid="scope">
      <div className="scope-glass">
        <svg viewBox="-100 -100 200 200" aria-hidden="true">
          <path d="M-100 0H-34M34 0H100M0 34V100" stroke="#050a0c" strokeWidth="2.6" />
          <path d="M-34 0H34M0-100V34" stroke="#050a0c" strokeWidth="0.55" />
          {[10, 20, 30].map((v) => (
            <path key={v} d={`M${v}-2v4M${-v}-2v4M-2 ${v}h4`} stroke="#050a0c" strokeWidth="0.55" />
          ))}
          <circle r="0.9" fill="#ff5a3c" />
        </svg>
      </div>
    </div>
  );
}

const Pips = ({ rows, side }: { rows: PlayerRow[]; side: Team }) => (
  <div className={`pips ${side}`}>
    {rows.map((p) => (
      <span key={p.id} className={`${p.alive ? 'on' : 'off'}${p.you ? ' you' : ''}`} title={p.name}>
        {p.name.slice(-1)}
        <em style={{ transform: `scaleX(${p.hp / 100})` }} />
      </span>
    ))}
  </div>
);

function TopBar({ hud }: { hud: Hud }) {
  const mm = Math.floor(hud.clock / 60);
  const ss = String(hud.clock % 60).padStart(2, '0');
  const low = hud.phase === 'live' && !hud.bombClock && hud.clock <= 15;
  return (
    <div className="topbar">
      <Pips rows={hud.players.filter((p) => p.team === 'T')} side="T" />
      <div className="score T">{hud.score.T}</div>
      <div className={`clock${low || hud.bombClock ? ' low' : ''}`}>
        {hud.bombClock ? <WeaponIcon id="c4" className="clock-bomb" /> : `${mm}:${ss}`}
        <small>{hud.phase === 'freeze' ? '准备' : hud.bombClock ? `${hud.bombSite} 点` : hud.pistol ? '手枪局' : `第 ${hud.roundNo} 回合`}</small>
      </div>
      <div className="score CT">{hud.score.CT}</div>
      <Pips rows={hud.players.filter((p) => p.team === 'CT')} side="CT" />
    </div>
  );
}

const Killfeed = memo(function Killfeed() {
  const feed = useUI((s) => s.feed);
  return (
    <ul className="killfeed" data-testid="killfeed">
      {feed.map((f) => (
        <li key={f.key} className={f.mine ? 'mine' : ''}>
          {f.attacker && <span className={f.attackerTeam}>{f.attacker}</span>}
          {f.assist && <span className={`${f.attackerTeam} assist`}>+ {f.assist}</span>}
          <WeaponIcon id={f.weapon} />
          {f.head && <HeadIcon />}
          <span className={f.victimTeam}>{f.victim}</span>
        </li>
      ))}
    </ul>
  );
});

function Vitals({ hud }: { hud: Hud }) {
  const v = hud.view;
  return (
    <div className={`vitals${v.hp <= 25 ? ' critical' : ''}`}>
      <div className="stat hp">
        <label>生命</label>
        <strong data-testid="hp">{v.hp}</strong>
        <div className="bar"><i style={{ transform: `scaleX(${v.hp / 100})` }} /></div>
      </div>
      <div className="stat armor">
        <label>护甲{v.helmet && v.armor > 0 ? ' + 头盔' : ''}</label>
        <strong data-testid="armor">{v.armor}</strong>
        <div className="bar"><i style={{ transform: `scaleX(${v.armor / 100})` }} /></div>
      </div>
    </div>
  );
}

function AmmoPanel({ hud }: { hud: Hud }) {
  const w = hud.weapon;
  const low = w.mag > 0 && w.ammo <= w.mag * 0.25;
  return (
    <div className="ammo">
      <div className="slots">
        {hud.slots.map((s, i) => (
          <span key={s.slot} className={s.slot === w.slot ? 'cur' : ''}>
            <WeaponIcon id={s.id} />
            <kbd>{s.slot === 'primary' ? 1 : s.slot === 'secondary' ? 2 : 3}</kbd>
            <i hidden>{i}</i>
          </span>
        ))}
        {hud.hasBomb && <span className="c4"><WeaponIcon id="c4" /><kbd>E</kbd></span>}
      </div>
      <div className="ammo-main">
        <span className="wname">{w.name}</span>
        {w.mag > 0 ? (
          <div className={`count${low ? ' low' : ''}`}>
            <strong data-testid="ammo">{w.ammo}</strong>
            <span>/ {w.reserve}</span>
          </div>
        ) : (
          <div className="count"><strong>—</strong></div>
        )}
        {w.mag > 0 && (
          <div className="rounds">
            {w.reloading > 0 ? (
              <i className="reload" style={{ transform: `scaleX(${w.reloading})` }} />
            ) : (
              Array.from({ length: w.mag }, (_, i) => <b key={i} className={i < w.ammo ? 'on' : ''} />)
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Center({ hud }: { hud: Hud }) {
  const p = hud.progress;
  const banner = useUI((s) => s.banner);
  return (
    <>
      {banner && (
        <div key={banner.key} className={`banner ${banner.tone}`}>
          <strong>{banner.title}</strong>
          <span>{banner.sub}</span>
        </div>
      )}
      {p && (
        <div className={`progress ${p.kind}`} data-testid="progress">
          <label>{p.kind === 'plant' ? '安放 C4' : '拆除 C4'}<b>{((1 - p.value) * p.total).toFixed(1)}s</b></label>
          <div><i style={{ transform: `scaleX(${p.value})` }} /></div>
        </div>
      )}
      {!p && hud.prompt && <div className="prompt">{hud.prompt}</div>}
    </>
  );
}

function HitFeedback() {
  const hit = useUI((s) => s.hit);
  const hurt = useUI((s) => s.hurt);
  return (
    <>
      {hit && <div key={hit.key} className={`hitmark ${hit.kind}`}><i /><i /><i /><i /></div>}
      {hurt.map((h) => (
        <div key={h.key} className="hurt-dir" style={{ transform: `rotate(${h.angle}rad)`, opacity: Math.min(1, 0.45 + h.amount / 60) }}><i /></div>
      ))}
      {hurt.length > 0 && <div key={hurt[hurt.length - 1].key} className="hurt-flash" />}
    </>
  );
}

function Scoreboard({ hud }: { hud: Hud }) {
  return (
    <div className="board panel">
      {(['T', 'CT'] as Team[]).map((t) => (
        <table key={t} className={t}>
          <caption><b>{TEAM_NAME[t]}</b><span>{t === 'T' ? '进攻' : '防守'}</span><em>{hud.score[t]}</em></caption>
          <thead><tr><th>队员</th><th>击杀</th><th>死亡</th><th>助攻</th></tr></thead>
          <tbody>
            {hud.players.filter((p) => p.team === t).sort((a, b) => b.kills - a.kills || a.deaths - b.deaths).map((p) => (
              <tr key={p.id} className={`${p.alive ? '' : 'dead'}${p.you ? ' you' : ''}`}>
                <td>{p.name}{p.bomb && <WeaponIcon id="c4" />}</td><td>{p.kills}</td><td>{p.deaths}</td><td>{p.assists}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
}

const PRIMARY: { id: WeaponId; note: string }[] = [
  { id: 'ak47', note: '伤害高，后坐力猛' },
  { id: 'm4a4', note: '射速高，好控制' },
  { id: 'awp', note: '一枪致命，右键开镜' },
];
const SECONDARY: { id: WeaponId; note: string }[] = [
  { id: 'glock', note: '20 发弹匣' },
  { id: 'usp', note: '消音，精准' },
  { id: 'deagle', note: '7 发，威力大' },
];

function Loadout({ game, hud }: { game: Game; hud: Hud }) {
  const has = (id: WeaponId) => hud.slots.some((s) => s.id === id);
  const card = (o: { id: WeaponId; note: string }, primary: boolean) => {
    const d = WEAPONS[o.id];
    return (
      <button key={o.id} className={has(o.id) ? 'sel' : ''} onClick={() => game.setLoadout(primary ? o.id : null, primary ? null : o.id)}>
        <WeaponIcon id={o.id} />
        <b>{d.name}</b>
        <span>{o.note}</span>
        <dl>
          <dt>伤害</dt><dd><i style={{ transform: `scaleX(${Math.min(1, d.damage / 60)})` }} /></dd>
          <dt>射速</dt><dd><i style={{ transform: `scaleX(${d.rpm / 800})` }} /></dd>
        </dl>
      </button>
    );
  };
  return (
    <div className="loadout panel" onContextMenu={(e) => e.preventDefault()}>
      <header><h2>选择武器</h2><button className="ghost" onClick={() => game.toggleLoadout(false)}>完成（B）</button></header>
      <h3>主武器</h3>
      <div className="cards">{PRIMARY.map((o) => card(o, true))}</div>
      <h3>副武器</h3>
      <div className="cards">{SECONDARY.map((o) => card(o, false))}</div>
    </div>
  );
}

export function HudLayer({ game }: { game: Game }) {
  const hud = useUI((s) => s.hud);
  const radio = useUI((s) => s.radio);
  const board = useUI((s) => s.scoreboard);
  const loadout = useUI((s) => s.loadout);
  const screen = useUI((s) => s.screen);
  if (!hud) return null;
  const scoped = hud.scope > 0;
  const playing = screen === 'game';
  return (
    <div className={`hud ${hud.team}`} data-testid="hud" onContextMenu={(e) => e.preventDefault()}>
      {scoped && <Scope />}
      {!scoped && hud.view.alive && hud.weapon.id !== 'awp' && !hud.progress && <Crosshair game={game} />}
      <HitFeedback />
      <div className="corner tl">
        <Minimap game={game} />
        <div className="zone">{hud.zone}</div>
        <ul className="radio">{radio.map((r) => <li key={r.key}><b>{r.who}</b>{r.text}</li>)}</ul>
      </div>
      <TopBar hud={hud} />
      <Killfeed />
      <Center hud={hud} />
      {hud.spectating && (
        <div className="spectate">
          <span>正在观看</span><strong>{hud.view.name}</strong>
          {hud.canTakeOver && <p><kbd>F</kbd> 接管操控　<kbd>左键</kbd><kbd>右键</kbd> 切换队友</p>}
        </div>
      )}
      {hud.view.alive && <Vitals hud={hud} />}
      {hud.view.alive && <AmmoPanel hud={hud} />}
      {hud.canLoadout && !loadout && playing && <div className="hint-buy"><kbd>B</kbd> 选择武器</div>}
      {board && <Scoreboard hud={hud} />}
      {loadout && playing && <Loadout game={game} hud={hud} />}
      {playing && !loadout && <LockHint game={game} />}
    </div>
  );
}

/** 指针未锁定时提示点击画面 */
function LockHint({ game }: { game: Game }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const id = window.setInterval(() => {
      if (ref.current) ref.current.hidden = game.input.locked || game.input.fallback || store.get().screen !== 'game';
    }, 250);
    return () => window.clearInterval(id);
  }, [game]);
  return <button ref={ref} hidden className="lockhint" onClick={() => void game.input.lock()}>点击画面以控制视角</button>;
}

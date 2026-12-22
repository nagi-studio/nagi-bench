import { useEffect, useRef } from 'react';
import { BASE_FOV } from '../render/renderer';
import { PRIMARIES, SIDEARMS, WEAPONS } from '../sim/weapons';
import type { Engine } from '../state/engine';
import { ui } from '../state/store';
import { Minimap } from './Minimap';

/** 准星与瞄准镜：高频数据绕过 React，直接在 rAF 里写样式 */
function Aim({ engine }: { engine: Engine }) {
  const cross = useRef<HTMLDivElement>(null), scope = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const g = engine.game, v = g.view, c = cross.current, s = scope.current;
      if (!v || !c || !s) return;
      s.style.display = v.scoped && v.alive ? 'block' : 'none';
      c.style.display = !v.alive || v.weapon.def.scope ? 'none' : 'block';
      const px = (Math.tan(v.spread()) / Math.tan((BASE_FOV * Math.PI) / 360)) * (window.innerHeight / 2);
      c.style.setProperty('--gap', `${Math.min(140, 3 + px).toFixed(1)}px`);
      s.style.setProperty('--blur', `${Math.min(7, v.speed2D * 1.6).toFixed(1)}px`);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [engine]);
  return <>
    <div ref={scope} className="scope" style={{ display: 'none' }}><i className="h" /><i className="v" /><i className="ring" /></div>
    <div ref={cross} className="cross"><i /><i /><i /><i /><b /></div>
  </>;
}

function HitMarks() {
  const hit = ui.use(s => s.hit), hurt = ui.use(s => s.hurt);
  return <>
    {hit && <svg key={`h${hit.n}`} className={`hitmark ${hit.kill ? 'kill' : hit.group === 'head' ? 'head' : ''}`} viewBox="-20 -20 40 40"><path d="M-15-15-6-6M15-15 6-6M-15 15-6 6M15 15 6 6" /></svg>}
    {hurt && <div key={`d${hurt.n}`} className="hurt"><i style={{ transform: `rotate(${-hurt.angle}rad)` }} /></div>}
  </>;
}

const mmss = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
function TopBar() {
  const s = ui.use(x => x.scoreT), c = ui.use(x => x.scoreCT), at = ui.use(x => x.aliveT), ac = ui.use(x => x.aliveCT);
  const clock = ui.use(x => x.clock), phase = ui.use(x => x.phase), bomb = ui.use(x => x.bombMode), left = ui.use(x => x.bombLeft), mine = ui.use(x => x.bodyTeam);
  const planted = bomb === 'planted' && phase === 'live';
  const Pips = ({ n, t }: { n: number; t: 'T' | 'CT' }) => <span className={`pips ${t}`}>{[0, 1, 2, 3, 4].map(i => <i key={i} className={i < n ? 'on' : ''} />)}</span>;
  return (
    <div className="top">
      <div className={`team T ${mine === 'T' ? 'mine' : ''}`}><Pips n={at} t="T" /><span>攻方</span><b>{s}</b></div>
      <div className={`clock ${planted ? 'bomb' : phase === 'live' && clock <= 10 ? 'low' : ''}`}>{planted ? <><small>C4</small>{left}</> : phase === 'post' ? '—' : mmss(clock)}{phase === 'freeze' && <em>准备阶段</em>}</div>
      <div className={`team CT ${mine === 'CT' ? 'mine' : ''}`}><b>{c}</b><span>守方</span><Pips n={ac} t="CT" /></div>
    </div>
  );
}
function Feed() {
  const feed = ui.use(s => s.feed);
  return <ul className="feed" aria-live="polite">{feed.map(f => (
    <li key={f.id} className={f.mine ? 'mine' : ''}>{f.killer && <span className={f.kt}>{f.killer}</span>}<em>{f.weapon}</em>{f.head && <strong>爆头</strong>}<span className={f.vt}>{f.victim}</span></li>
  ))}</ul>;
}
function Vitals() {
  const hp = ui.use(s => s.hp), ar = ui.use(s => s.armor), h = ui.use(s => s.helmet);
  return (
    <div className={`vitals ${hp <= 25 ? 'low' : ''}`}>
      <div><small>生命</small><b>{hp}</b><u><i style={{ width: `${hp}%` }} /></u></div>
      <div className="ar"><small>护甲{h && ar > 0 ? '+盔' : ''}</small><b>{ar}</b><u><i style={{ width: `${ar}%` }} /></u></div>
    </div>
  );
}
function Ammo() {
  const id = ui.use(s => s.weapon), mag = ui.use(s => s.mag), res = ui.use(s => s.reserve), max = ui.use(s => s.magMax), slot = ui.use(s => s.slot);
  const p = ui.use(s => s.primary), sec = ui.use(s => s.secondary), rl = ui.use(s => s.reload), bomb = ui.use(s => s.hasBomb);
  const melee = slot === 'melee';
  return (
    <div className="ammo">
      <ol>
        {p && <li className={slot === 'primary' ? 'on' : ''}><kbd>1</kbd>{WEAPONS[p].name}</li>}
        {sec && <li className={slot === 'secondary' ? 'on' : ''}><kbd>2</kbd>{WEAPONS[sec].name}</li>}
        <li className={melee ? 'on' : ''}><kbd>3</kbd>{WEAPONS.fang.name}</li>
        {bomb && <li className="c4"><kbd>E</kbd>C4</li>}
      </ol>
      <div className={`count ${!melee && mag <= max * 0.25 ? 'low' : ''}`}>
        <small>{WEAPONS[id].role}</small>
        {melee ? <b>—</b> : <><b>{mag}</b><span>/ {res}</span></>}
        {!melee && <div className="rounds" aria-hidden>{Array.from({ length: max }, (_, i) => <i key={i} className={i < mag ? 'on' : ''} />)}</div>}
        {rl > 0 && <div className="reload"><i style={{ width: `${rl * 100}%` }} />换弹中</div>}
      </div>
    </div>
  );
}
function Center() {
  const banner = ui.use(s => s.banner), hint = ui.use(s => s.hint), act = ui.use(s => s.action), t = ui.use(s => s.actionT);
  const spec = ui.use(s => s.specName), take = ui.use(s => s.canTake), taken = ui.use(s => s.takenOver), team = ui.use(s => s.team);
  return <>
    {banner && <div key={banner.id} className={`banner ${banner.tone}`}><h2>{banner.title}</h2>{banner.sub && <p>{banner.sub}</p>}</div>}
    {act ? <div className="progress"><span>{act === 'plant' ? '正在安放 C4' : '正在拆除 C4'}</span><u><i style={{ width: `${t * 100}%` }} /></u></div> : hint && <div className="hint">{hint}</div>}
    {spec && <div className="spec"><span>观战 <b className={team}>{spec}</b></span><small>左键 / 右键切换视角{take && <> · <kbd>F</kbd> 接管操控</>}</small></div>}
    {taken && <div className="taken">正在操控 {taken}</div>}
  </>;
}
function Buy() {
  const show = ui.use(s => s.showBuy), p = ui.use(s => s.buyPrimary), s2 = ui.use(s => s.buySecondary), sec = ui.use(s => s.secondary);
  if (!show) return null;
  const item = (id: (typeof PRIMARIES)[number], n: number, on: boolean) => {
    const d = WEAPONS[id];
    return <li key={id} className={on ? 'on' : ''}><kbd>{n}</kbd><b>{d.name}</b><small>{d.role}</small><span>伤害 {d.damage} · {d.rpm} 发/分 · {d.mag} 发</span></li>;
  };
  return <div className="buy panel"><h3>开局配装 <small>按数字键选择，B 关闭</small></h3><ul>{PRIMARIES.map((w, i) => item(w, i + 1, w === p))}</ul><ul>{SIDEARMS.map((w, i) => item(w, i + 4, w === (s2 ?? sec)))}</ul></div>;
}
export function Scoreboard({ bare = false }: { bare?: boolean }) {
  const rows = ui.use(s => s.rows), t = ui.use(s => s.scoreT), c = ui.use(s => s.scoreCT);
  return (
    <div className={`score ${bare ? '' : 'panel float'}`}>
      {(['T', 'CT'] as const).map(k => (
        <table key={k} className={k}>
          <thead><tr><th>{k === 'T' ? '余烬商队 · 攻方' : '铜绿卫 · 守方'} <b>{k === 'T' ? t : c}</b></th><th>击杀</th><th>阵亡</th></tr></thead>
          <tbody>{rows.filter(r => r.team === k).sort((a, b) => b.kills - a.kills || a.deaths - b.deaths).map(r => <tr key={r.id} className={`${r.alive ? '' : 'dead'} ${r.you ? 'you' : ''}`}><td>{r.name}{r.bomb && <em>C4</em>}</td><td>{r.kills}</td><td>{r.deaths}</td></tr>)}</tbody>
        </table>
      ))}
    </div>
  );
}
export function Hud({ engine }: { engine: Engine }) {
  const zone = ui.use(s => s.zone), score = ui.use(s => s.showScore), pistol = ui.use(s => s.pistol), round = ui.use(s => s.round);
  return (
    <div className="hud">
      <Aim engine={engine} /><HitMarks />
      <div className="map"><Minimap engine={engine} /><div><b>{zone}</b><span>第 {round} 回合{pistol ? ' · 手枪局' : ''}</span></div></div>
      <TopBar /><Feed /><Center /><Vitals /><Ammo /><Buy />
      {score && <Scoreboard />}
    </div>
  );
}

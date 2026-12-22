import type { ReactNode } from 'react';
import type { Engine } from '../state/engine';
import { UIState, ui } from '../state/store';
import { Scoreboard } from './Hud';

type S = UIState['settings'];
const patch = (engine: Engine, p: Partial<S>) => { ui.set({ settings: { ...ui.get().settings, ...p } }); engine.applySettings(); };

function Choice<K extends keyof S>({ engine, k, label, options }: { engine: Engine; k: K; label: string; options: [S[K], string, string?][] }) {
  const cur = ui.use(s => s.settings[k]);
  return (
    <fieldset className="choice">
      <legend>{label}</legend>
      <div>{options.map(([v, t, d]) => (
        <button key={String(v)} type="button" aria-pressed={cur === v} onClick={() => patch(engine, { [k]: v } as Partial<S>)}><b>{t}</b>{d && <small>{d}</small>}</button>
      ))}</div>
    </fieldset>
  );
}
function Sliders({ engine }: { engine: Engine }) {
  const s = ui.use(x => x.settings);
  return (
    <div className="sliders">
      <label>鼠标灵敏度 <output>{s.sens.toFixed(2)}</output><input type="range" min="0.2" max="3" step="0.05" value={s.sens} onChange={e => patch(engine, { sens: +e.target.value })} /></label>
      <label>音量 <output>{Math.round(s.volume * 100)}</output><input type="range" min="0" max="1" step="0.05" value={s.volume} onChange={e => patch(engine, { volume: +e.target.value })} /></label>
      <label className="check"><input type="checkbox" checked={s.high} onChange={e => patch(engine, { high: e.target.checked })} />高画质（阴影与完整分辨率）</label>
    </div>
  );
}
const KEYS: [string, string][] = [
  ['W A S D', '移动'], ['空格', '跳跃'], ['Ctrl / C', '下蹲'], ['Shift', '静步'], ['左键', '开火'], ['右键', '开镜 / 重击'], ['R', '换弹'],
  ['1 2 3 / 滚轮', '切枪'], ['Q', '上一把'], ['E 按住', '下包 / 拆包'], ['G', '丢弃 C4'], ['B', '开局配装'], ['Tab', '计分板'], ['F', '阵亡后接管队友'], ['Esc / P', '暂停'],
];
const Keys = () => <dl className="keys">{KEYS.map(([k, d]) => <div key={k}><dt>{k}</dt><dd>{d}</dd></div>)}</dl>;
const Shell = ({ children }: { children: ReactNode }) => <div className="overlay">{children}</div>;

export function Menu({ engine }: { engine: Engine }) {
  const mode = ui.use(s => s.settings.mode);
  return (
    <Shell>
      <main className="panel menu">
        <header><h1>藏红花之门</h1><p>Saffron Gate — 5v5 爆破攻防</p></header>
        <Choice engine={engine} k="team" label="阵营" options={[['T', '余烬商队', '攻方：安放 C4'], ['CT', '铜绿卫', '守方：拆除 C4']]} />
        <Choice engine={engine} k="mode" label="模式" options={[['match', '标准比赛', '手枪局开局，先赢 8 回合'], ['pistol', '纯手枪局', '每回合只有手枪'], ['rifle', '长枪局', '满甲自选主武器']]} />
        <Choice engine={engine} k="difficulty" label="AI 难度" options={[['easy', '新手'], ['normal', '普通'], ['hard', '老练']]} />
        {mode !== 'rifle' && <div className="pair">
          <Choice engine={engine} k="pistolArmor" label="手枪局护甲" options={[[false, '无甲'], [true, '轻甲 50']]} />
          <Choice engine={engine} k="pistolHeavy" label="手枪局配枪" options={[[false, '阵营默认'], [true, '全员蛇怪']]} />
        </div>}
        <button className="primary" type="button" onClick={() => engine.start()}>进入对局</button>
        <Sliders engine={engine} />
      </main>
      <aside className="panel side"><h2>操作</h2><Keys /></aside>
    </Shell>
  );
}
export function Pause({ engine }: { engine: Engine }) {
  return (
    <Shell>
      <main className="panel menu">
        <header><h1>已暂停</h1></header>
        <button className="primary" type="button" onClick={() => engine.resume()}>继续对局</button>
        <Sliders engine={engine} />
        <button className="ghost" type="button" onClick={() => engine.toMenu()}>退出到主菜单</button>
      </main>
      <aside className="panel side"><h2>操作</h2><Keys /></aside>
    </Shell>
  );
}
export function GameOver({ engine }: { engine: Engine }) {
  const t = ui.use(s => s.scoreT), c = ui.use(s => s.scoreCT), team = ui.use(s => s.bodyTeam);
  const [mine, theirs] = team === 'T' ? [t, c] : [c, t];
  return (
    <Shell>
      <main className="panel over">
        <header><h1>{mine > theirs ? '比赛胜利' : '比赛失利'}</h1><p className="final">{mine} : {theirs}</p></header>
        <Scoreboard bare />
        <div className="row"><button className="primary" type="button" onClick={() => engine.start()}>再来一场</button><button className="ghost" type="button" onClick={() => engine.toMenu()}>主菜单</button></div>
      </main>
    </Shell>
  );
}

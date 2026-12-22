import { useCallback, useEffect, useRef, useState } from 'react';
import { Synth } from './audio/synth';
import { Engine } from './game/engine';
import { TEAM_NAME, type MatchConfig } from './sim/types';
import { loadSettings, saveSettings, useHud, type Settings } from './state/store';
import { Hud, Scoreboard } from './ui/Hud';

const synth = new Synth();

function Choice<T extends string | number>({ label, value, options, onChange }: {
  label: string; value: T; options: [T, string][]; onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <div className="choice">
        {options.map(([v, t]) => (
          <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{t}</button>
        ))}
      </div>
    </fieldset>
  );
}

function SettingsForm({ value, onChange }: { value: Settings; onChange: (s: Settings) => void }) {
  return (
    <div className="settings">
      <label>灵敏度 <output>{value.sensitivity.toFixed(2)}</output>
        <input type="range" min={0.2} max={3} step={0.05} value={value.sensitivity} onChange={(e) => onChange({ ...value, sensitivity: +e.target.value })} /></label>
      <label>音量 <output>{Math.round(value.volume * 100)}%</output>
        <input type="range" min={0} max={1} step={0.05} value={value.volume} onChange={(e) => onChange({ ...value, volume: +e.target.value })} /></label>
      <label>视野 <output>{value.fov}°</output>
        <input type="range" min={65} max={95} step={1} value={value.fov} onChange={(e) => onChange({ ...value, fov: +e.target.value })} /></label>
      <Choice label="画质" value={value.quality} options={[['high', '高（阴影）'], ['low', '流畅']]} onChange={(quality) => onChange({ ...value, quality })} />
    </div>
  );
}

const KEYS: [string, string][] = [
  ['W A S D', '移动'], ['空格', '跳跃'], ['C', '下蹲'], ['Shift', '静步'], ['左键', '开火'], ['右键', '狙击开镜（两档）'],
  ['R', '换弹'], ['1 2 3 / 滚轮 / Q', '切换武器'], ['E 按住', '安放 / 拆除 C4'], ['G', '丢下 C4'], ['B', '准备阶段换装'], ['Tab', '计分板'], ['F', '阵亡后接管队友'],
];

function Keys() {
  return <dl className="keys">{KEYS.map(([k, t]) => <div key={k}><dt>{k}</dt><dd>{t}</dd></div>)}</dl>;
}

function Menu({ onStart, settings, setSettings }: { onStart: (c: MatchConfig) => void; settings: Settings; setSettings: (s: Settings) => void }) {
  const [c, setC] = useState<MatchConfig>({ mode: 'match', team: 'atk', difficulty: 'normal', pistolArmor: 0, spectate: false });
  return (
    <main className="menu">
      <header>
        <h1>盐闸<span>SALTGATE</span></h1>
        <p>5v5 爆破对抗。锈潮要炸开盐港，白闸要守住它。</p>
      </header>
      <section className="setup">
        <Choice label="模式" value={c.mode} onChange={(mode) => setC({ ...c, mode })}
          options={[['match', '完整对局'], ['pistol', '手枪局'], ['rifle', '步枪局']]} />
        <p className="hint">{{ match: '首回合与换边后首回合为手枪局，先胜 8 回合获胜。', pistol: '每回合全员只带阵营默认手枪。', rifle: '跳过手枪局，每回合全甲全枪。' }[c.mode]}</p>
        <Choice label="阵营" value={c.team} onChange={(team) => setC({ ...c, team })} options={[['atk', '锈潮 · 进攻'], ['def', '白闸 · 防守']]} />
        <Choice label="AI 难度" value={c.difficulty} onChange={(difficulty) => setC({ ...c, difficulty })} options={[['easy', '新手'], ['normal', '标准'], ['hard', '老练']]} />
        {c.mode !== 'rifle' && (
          <Choice label="手枪局护甲" value={c.pistolArmor} onChange={(pistolArmor) => setC({ ...c, pistolArmor })} options={[[0, '无护甲'], [50, '轻甲 50（无头盔）']]} />
        )}
        <div className="go">
          <button className="primary" onClick={() => onStart(c)}>开始对局</button>
          <button onClick={() => onStart({ ...c, spectate: true })}>观看 AI 对战</button>
        </div>
      </section>
      <aside><Keys /><SettingsForm value={settings} onChange={setSettings} /></aside>
    </main>
  );
}

function PauseLayer({ engine, onExit, settings, setSettings }: { engine: Engine; onExit: () => void; settings: Settings; setSettings: (s: Settings) => void }) {
  const paused = useHud(engine.hud, (s) => s.paused), over = useHud(engine.hud, (s) => s.matchWinner), team = useHud(engine.hud, (s) => s.myTeam);
  if (over) {
    const title = over === 'draw' ? '平局' : engine.sim.config.spectate ? `${TEAM_NAME[over]} 赢得对局` : over === team ? '胜利' : '战败';
    return <div className="overlay"><h2>{title}</h2><Scoreboard store={engine.hud} final /><button className="primary" onClick={onExit}>返回菜单</button></div>;
  }
  if (!paused) return null;
  return (
    <div className="overlay">
      <h2>已暂停</h2>
      <div className="go"><button className="primary" onClick={() => engine.resume()}>继续</button><button onClick={onExit}>退出对局</button></div>
      <SettingsForm value={settings} onChange={setSettings} />
      <Keys />
    </div>
  );
}

function Game({ config, settings, setSettings, onExit }: { config: MatchConfig; settings: Settings; setSettings: (s: Settings) => void; onExit: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const [engine, setEngine] = useState<Engine | null>(null);
  const [error, setError] = useState('');
  const initial = useRef(settings);
  // 引擎生命周期与该组件严格绑定；React 不参与逐帧更新
  useEffect(() => {
    let e: Engine;
    try { e = new Engine(host.current!, config, initial.current, synth); }
    catch (err) { setError(String(err)); return; }
    setEngine(e);
    e.start();
    if (new URLSearchParams(location.search).has('debug')) (window as unknown as { __engine: Engine }).__engine = e;
    return () => { e.dispose(); setEngine(null); };
  }, [config]);
  useEffect(() => { engine?.applySettings(settings); }, [engine, settings]);
  return (
    <div className="game">
      <div ref={host} className="viewport" />
      {engine && <Hud engine={engine} />}
      {engine && <PauseLayer engine={engine} onExit={onExit} settings={settings} setSettings={setSettings} />}
      {error && <div className="overlay"><h2>无法启动 WebGL</h2><p>请开启浏览器硬件加速后重试。{error}</p><button onClick={onExit}>返回</button></div>}
    </div>
  );
}

export function App() {
  const [config, setConfig] = useState<MatchConfig | null>(null);
  const [settings, set] = useState(loadSettings);
  const setSettings = useCallback((s: Settings) => { set(s); saveSettings(s); }, []);
  const exit = useCallback(() => setConfig(null), []);
  return config
    ? <Game config={config} settings={settings} setSettings={setSettings} onExit={exit} />
    : <Menu onStart={(c) => { synth.unlock(); setConfig(c); }} settings={settings} setSettings={setSettings} />;
}

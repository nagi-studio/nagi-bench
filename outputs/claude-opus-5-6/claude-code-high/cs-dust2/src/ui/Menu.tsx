import type { ReactNode } from 'react';
import { TEAM_NAME, type Game } from '../engine/game';
import { store, useUI, type UIState } from '../engine/store';

const setCfg = (p: Partial<UIState['config']>) => store.set({ config: { ...store.get().config, ...p } });

function Seg<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="field" role="radiogroup" aria-label={label}>
      <label>{label}</label>
      <div className="seg">
        {options.map(([v, t]) => (
          <button key={String(v)} role="radio" aria-checked={v === value} className={v === value ? 'on' : ''} onClick={() => onChange(v)}>{t}</button>
        ))}
      </div>
    </div>
  );
}

function SettingsFields({ game }: { game: Game }) {
  const s = useUI((u) => u.settings);
  const set = (p: Partial<typeof s>) => store.set({ settings: { ...store.get().settings, ...p } });
  return (
    <>
      <div className="field">
        <label htmlFor="sens">鼠标灵敏度</label>
        <input id="sens" type="range" min={0.2} max={3} step={0.05} value={s.sens} onChange={(e) => set({ sens: +e.target.value })} />
        <output>{s.sens.toFixed(2)}</output>
      </div>
      <div className="field">
        <label htmlFor="vol">音量</label>
        <input id="vol" type="range" min={0} max={1} step={0.05} value={s.volume} onChange={(e) => { set({ volume: +e.target.value }); game.audio.setVolume(+e.target.value); }} />
        <output>{Math.round(s.volume * 100)}</output>
      </div>
      <Seg label="画质" value={s.quality} onChange={(quality) => { set({ quality }); game.renderer.setQuality(quality); }} options={[['high', '高'], ['low', '低（核显推荐）']]} />
    </>
  );
}

const KEYS: [ReactNode, string][] = [
  [<><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></>, '移动'],
  [<><kbd>空格</kbd></>, '跳跃'],
  [<><kbd>Shift</kbd></>, '静步'],
  [<><kbd>C</kbd></>, '下蹲'],
  [<><kbd>左键</kbd></>, '开火'],
  [<><kbd>右键</kbd></>, 'AWP 开镜'],
  [<><kbd>R</kbd></>, '换弹'],
  [<><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd> 滚轮 <kbd>Q</kbd></>, '切换武器'],
  [<><kbd>E</kbd> 按住</>, '安放 / 拆除 C4'],
  [<><kbd>G</kbd></>, '丢下 C4'],
  [<><kbd>B</kbd></>, '选择武器'],
  [<><kbd>F</kbd></>, '阵亡后接管队友'],
  [<><kbd>Tab</kbd></>, '记分板'],
  [<><kbd>Esc</kbd></>, '暂停'],
];
const Keys = () => <dl className="keys">{KEYS.map(([k, t]) => <div key={t}><dt>{k}</dt><dd>{t}</dd></div>)}</dl>;

export function Menu({ game }: { game: Game }) {
  const c = useUI((s) => s.config);
  return (
    <main className="menu">
      <div className="menu-col">
        <h1>盐线<small>SALTLINE</small></h1>
        <div className="sides" role="radiogroup" aria-label="阵营">
          {(['T', 'CT'] as const).map((t) => (
            <button key={t} role="radio" aria-checked={c.playerTeam === t} className={`${t}${c.playerTeam === t ? ' on' : ''}`} onClick={() => setCfg({ playerTeam: t })}>
              <b>{TEAM_NAME[t]}</b>
              <span>{t === 'T' ? 'T · 进攻，安放 C4' : 'CT · 防守，拆除 C4'}</span>
            </button>
          ))}
        </div>
        <Seg label="模式" value={c.mode} onChange={(mode) => setCfg({ mode })} options={[['standard', '标准赛'], ['pistol', '只打手枪局'], ['rifle', '只打长枪局']]} />
        <p className="note">
          {c.mode === 'standard' ? '上下半场第一回合为手枪局，其余回合自选武器。' : c.mode === 'pistol' ? '每回合只有默认手枪和近战刀。' : '每回合满护甲，自选武器。'}
        </p>
        {c.mode !== 'rifle' && (
          <Seg label="手枪局护甲" value={c.pistolArmor ? 1 : 0} onChange={(v) => setCfg({ pistolArmor: v === 1 })} options={[[0, '无护甲'], [1, '轻型护甲']]} />
        )}
        <Seg label="AI 难度" value={c.difficulty} onChange={(difficulty) => setCfg({ difficulty })} options={[['easy', '简单'], ['normal', '普通'], ['hard', '困难']]} />
        <Seg label="获胜回合" value={c.roundsToWin} onChange={(roundsToWin) => setCfg({ roundsToWin })} options={[[4, '4'], [8, '8'], [13, '13']]} />
        <SettingsFields game={game} />
        <button className="go" onClick={() => game.start()}>开始对战</button>
      </div>
      <aside><h2>操作</h2><Keys /></aside>
    </main>
  );
}

export function Paused({ game }: { game: Game }) {
  return (
    <div className="overlay">
      <div className="panel dialog">
        <h2>已暂停</h2>
        <SettingsFields game={game} />
        <Keys />
        <div className="row">
          <button className="go" onClick={() => game.resume()}>继续</button>
          <button className="ghost" onClick={() => game.quit()}>退出对局</button>
        </div>
      </div>
    </div>
  );
}

export function MatchEnd({ game }: { game: Game }) {
  const hud = useUI((s) => s.hud);
  const w = useUI((s) => s.matchWinner);
  if (!hud) return null;
  const me = hud.players.find((p) => p.you);
  return (
    <div className="overlay">
      <div className="panel dialog">
        <h2 className={w ?? ''}>{w === null ? '平局' : w === hud.team ? '你们赢了' : '你们输了'}</h2>
        <p className="final"><b className="T">{hud.score.T}</b> : <b className="CT">{hud.score.CT}</b></p>
        {me && <p className="note">你的战绩：{me.kills} 击杀 / {me.deaths} 死亡 / {me.assists} 助攻</p>}
        <div className="row">
          <button className="go" onClick={() => game.start()}>再来一场</button>
          <button className="ghost" onClick={() => game.quit()}>返回菜单</button>
        </div>
      </div>
    </div>
  );
}

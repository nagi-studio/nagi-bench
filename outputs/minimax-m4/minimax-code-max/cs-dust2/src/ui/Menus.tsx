import type { ReactNode } from 'react';
import type { GameController } from '../game/Controller';
import type { Difficulty, RoundMode, Team } from '../game/types';
import type { Quality } from '../game/render/Renderer';
import { Scoreboard } from './Overlays';
import { useHud } from './store';
import type { Settings } from './store';

interface Option<T extends string> {
  value: T;
  label: string;
}

function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: Option<T>[]; onChange: (v: T) => void }) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <div className="seg">
        {options.map((o) => (
          <button key={o.value} type="button" className={o.value === value ? 'on' : ''} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className="slider">
        <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
        <output>{format(value)}</output>
      </span>
    </label>
  );
}

const TEAM_OPTIONS: Option<Team>[] = [
  { value: 't', label: 'T · 进攻' },
  { value: 'ct', label: 'CT · 防守' },
];
const MODE_OPTIONS: Option<RoundMode>[] = [
  { value: 'pistol', label: '手枪局' },
  { value: 'rifle', label: '长枪局' },
];
const DIFFICULTY_OPTIONS: Option<Difficulty>[] = [
  { value: 'easy', label: '简单' },
  { value: 'normal', label: '普通' },
  { value: 'hard', label: '困难' },
];
const QUALITY_OPTIONS: Option<Quality>[] = [
  { value: 'low', label: '低' },
  { value: 'medium', label: '中' },
  { value: 'high', label: '高' },
];

const CONTROLS: [string, string][] = [
  ['W A S D', '移动'],
  ['空格', '跳跃'],
  ['C / Ctrl', '下蹲'],
  ['Shift', '静步（脚步声更小）'],
  ['鼠标左键', '开火 · 轻刀'],
  ['鼠标右键', 'AWP 开镜 · 重刀'],
  ['R', '换弹'],
  ['1 2 3 4', '主武器 / 副武器 / 刀 / C4'],
  ['Q · 滚轮', '上一把武器 · 循环切换'],
  ['E', '安放 / 拆除 C4 · 接管队友'],
  ['B', '购买菜单（长枪局）'],
  ['Tab', '计分板'],
  ['Esc / P', '暂停'],
];

function ControlsHelp() {
  return (
    <div className="help">
      <h3>操作</h3>
      <dl>
        {CONTROLS.map(([key, what]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{what}</dd>
          </div>
        ))}
      </dl>
      <p className="note">浏览器里 Ctrl+W 会关闭标签页，习惯用 Ctrl 下蹲的话请改用 C。</p>
    </div>
  );
}

function Tuning({ controller, settings }: { controller: GameController; settings: Settings }) {
  return (
    <>
      <Slider label="鼠标灵敏度" value={settings.sensitivity} min={0.3} max={6} step={0.1} format={(v) => v.toFixed(1)} onChange={(v) => controller.updateSettings({ sensitivity: v })} />
      <Slider label="音量" value={settings.volume} min={0} max={1} step={0.05} format={(v) => `${Math.round(v * 100)}%`} onChange={(v) => controller.updateSettings({ volume: v })} />
      <Choice label="画质" value={settings.quality} options={QUALITY_OPTIONS} onChange={(v) => controller.updateSettings({ quality: v })} />
    </>
  );
}

function Card({ children, narrow }: { children: ReactNode; narrow?: boolean }) {
  return (
    <div className="menu">
      <div className={`menu-card ${narrow ? 'narrow' : ''}`}>{children}</div>
    </div>
  );
}

export function MainMenu({ controller }: { controller: GameController }) {
  const { settings } = useHud();
  return (
    <Card>
      <header className="menu-head">
        <h1>
          DUST<span>2</span>
        </h1>
        <p>5v5 战术射击原型 · React + TypeScript + three.js · 地图、角色、武器与音效全部由代码生成</p>
      </header>
      <div className="menu-grid">
        <div className="menu-col">
          <Choice label="阵营" value={settings.team} options={TEAM_OPTIONS} onChange={(v) => controller.updateSettings({ team: v })} />
          <Choice label="模式" value={settings.mode} options={MODE_OPTIONS} onChange={(v) => controller.updateSettings({ mode: v })} />
          <Choice label="难度" value={settings.difficulty} options={DIFFICULTY_OPTIONS} onChange={(v) => controller.updateSettings({ difficulty: v })} />
          <Tuning controller={controller} settings={settings} />
          <p className="note">
            {settings.mode === 'pistol'
              ? '手枪局：全员只有默认手枪（Glock / USP）与 100 护甲，没有主武器。'
              : '长枪局：T 用 AK-47、CT 用 M4A4，可购买 AWP 与沙漠之鹰；开局 14 秒内按 B 更换武器。'}
          </p>
        </div>
        <div className="menu-col">
          <ControlsHelp />
        </div>
      </div>
      <div className="menu-actions">
        <button type="button" className="btn primary" onClick={() => controller.startMatch()}>
          开始对战
        </button>
      </div>
    </Card>
  );
}

export function PauseMenu({ controller }: { controller: GameController }) {
  const s = useHud();
  return (
    <Card>
      <header className="menu-head small">
        <h2>已暂停</h2>
        <p>{s.lockHint || '点击"继续游戏"回到战场'}</p>
      </header>
      <div className="menu-grid">
        <div className="menu-col">
          <Tuning controller={controller} settings={s.settings} />
          <div className="menu-actions column">
            <button type="button" className="btn primary" onClick={() => controller.resume()}>
              继续游戏
            </button>
            <button type="button" className="btn" onClick={() => controller.restartMatch()}>
              重新开始比赛
            </button>
            <button type="button" className="btn" onClick={() => controller.toMenu()}>
              返回主菜单
            </button>
          </div>
        </div>
        <div className="menu-col">
          <ControlsHelp />
        </div>
      </div>
    </Card>
  );
}

export function MatchOver({ controller }: { controller: GameController }) {
  const s = useHud();
  const won = s.matchWinner === s.settings.team;
  return (
    <Card narrow>
      <header className="menu-head small">
        <h2 className={won ? 'win' : 'lose'}>{won ? '比赛胜利' : '比赛失败'}</h2>
        <p className="final">
          <span className="t">{s.scoreT}</span> : <span className="ct">{s.scoreCT}</span>
        </p>
      </header>
      <Scoreboard rows={s.rows} scoreT={s.scoreT} scoreCT={s.scoreCT} inline />
      <div className="menu-actions">
        <button type="button" className="btn primary" onClick={() => controller.restartMatch()}>
          再来一局
        </button>
        <button type="button" className="btn" onClick={() => controller.toMenu()}>
          返回主菜单
        </button>
      </div>
    </Card>
  );
}

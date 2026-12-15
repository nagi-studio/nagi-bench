import React, { useState } from 'react';
import type { GameEngine } from '../game/GameEngine';
import type { Difficulty, StartMode, Team } from '../game/types';
import { IconCheck } from './icons';

const CONTROLS: { keys: string[]; label: string }[] = [
  { keys: ['W', 'A', 'S', 'D'], label: '移动' },
  { keys: ['鼠标'], label: '转向 / 瞄准' },
  { keys: ['左键'], label: '开火 / 挥砍' },
  { keys: ['右键'], label: 'AWP 开镜 / 重刺' },
  { keys: ['R'], label: '换弹' },
  { keys: ['E'], label: '下包 / 拆包 / 拾包' },
  { keys: ['1', '2', '3'], label: '主武器 / 副武器 / 近战' },
  { keys: ['Shift'], label: '静步' },
  { keys: ['Space'], label: '跳跃' },
  { keys: ['B'], label: '准备阶段配装' },
  { keys: ['Esc'], label: '暂停 / 释放鼠标' },
];

const MODES: { id: StartMode; title: string; tag: string; desc: string; bullets: string[] }[] = [
  {
    id: 'pistol',
    title: '标准对局',
    tag: '手枪局开局',
    desc: '第 1 回合为经典手枪局，之后自动进入全装回合。',
    bullets: ['第 1 回合：仅默认手枪 + 军刀，无护甲', '第 2 回合起：主武器 + 默认手枪 + 100 护甲'],
  },
  {
    id: 'full',
    title: '全装开局',
    tag: '自由配装',
    desc: '第 1 回合即配发步枪与护甲，自由体验全部武器。',
    bullets: ['每回合均可按 B 重新选择主武器 / 手枪', '可选用 AK-47 / M4A4 / AWP / 沙漠之鹰'],
  },
];

export const MenuScreen: React.FC<{ engine: GameEngine }> = ({ engine }) => {
  const [team, setTeam] = useState<Team>('T');
  const [mode, setMode] = useState<StartMode>('pistol');
  const [difficulty, setDifficulty] = useState<Difficulty>(() => engine.getSnapshot().settings.difficulty);

  const start = () => {
    engine.startMatch({ team, startMode: mode, difficulty, winRounds: 8 });
  };

  return (
    <div className="menu-screen">
      <div className="menu-shade" />
      <div className="menu-content">
        <div className="menu-eyebrow">
          <span className="eyebrow-line" />
          TACTICAL FPS PROTOTYPE <span className="dim">//</span> 5V5 CORE MAP
        </div>
        <h1 className="menu-title">
          DUST <span className="title-roman">II</span>
        </h1>
        <div className="menu-subtitle">炙热沙城 · 核心区域 5v5 战术射击</div>
        <p className="menu-desc">
          完全由代码生成的第一人称射击原型：程序化 Dust2 核心区域、类人型角色、可扩展武器数据系统、
          C4 炸弹回合、5v5 状态机 AI 与 Web Audio 合成音效。
        </p>

        <div className="menu-section">
          <div className="section-label">
            <span className="step-no">01</span> 选择阵营
          </div>
          <div className="team-grid">
            <button className={`team-card t ${team === 'T' ? 'selected' : ''}`} onClick={() => setTeam('T')}>
              <div className="team-card-top">
                <div className="team-badge">T</div>
                <div>
                  <div className="team-card-name">恐怖分子</div>
                  <div className="team-card-en">TERRORISTS · 进攻方</div>
                </div>
                <div className="select-mark">{team === 'T' && <IconCheck size={16} />}</div>
              </div>
              <div className="team-card-desc">在 A 点或 B 点安放 C4 并守住倒计时；或全歼反恐精英。</div>
              <div className="team-card-tags">
                <span>默认手枪 Glock-18</span>
                <span>全装 AK-47</span>
                <span>初始携带 C4</span>
              </div>
            </button>
            <button className={`team-card ct ${team === 'CT' ? 'selected' : ''}`} onClick={() => setTeam('CT')}>
              <div className="team-card-top">
                <div className="team-badge">CT</div>
                <div>
                  <div className="team-card-name">反恐精英</div>
                  <div className="team-card-en">COUNTER-TERRORISTS · 防守方</div>
                </div>
                <div className="select-mark">{team === 'CT' && <IconCheck size={16} />}</div>
              </div>
              <div className="team-card-desc">防守包点、阻止 C4 安放，或在爆炸前完成拆除。</div>
              <div className="team-card-tags">
                <span>默认手枪 USP-S</span>
                <span>全装 M4A4</span>
                <span>快速拆除装置</span>
              </div>
            </button>
          </div>
        </div>

        <div className="menu-section">
          <div className="section-label">
            <span className="step-no">02</span> 对局模式与 AI 难度
          </div>
          <div className="mode-row">
            {MODES.map((m) => (
              <button key={m.id} className={`mode-card ${mode === m.id ? 'selected' : ''}`} onClick={() => setMode(m.id)}>
                <div className="mode-card-head">
                  <span className="mode-title">{m.title}</span>
                  <span className="mode-tag">{m.tag}</span>
                </div>
                <div className="mode-desc">{m.desc}</div>
                <ul>
                  {m.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </button>
            ))}
          </div>
          <div className="difficulty-row">
            <span className="diff-label">AI 强度</span>
            {(['easy', 'normal', 'hard'] as Difficulty[]).map((d) => (
              <button key={d} className={`pill-btn ${difficulty === d ? 'active' : ''}`} onClick={() => setDifficulty(d)}>
                {d === 'easy' ? '简单' : d === 'normal' ? '普通' : '困难'}
              </button>
            ))}
            <span className="diff-note">枪法 / 反应 / 战术节奏随难度变化</span>
          </div>
        </div>

        <div className="menu-actions">
          <button className={`start-btn ${team === 'T' ? 't' : 'ct'}`} onClick={start}>
            <span className="start-btn-main">进入战场</span>
            <span className="start-btn-sub">
              5v5 · 先胜 8 回合 · 点击后锁定鼠标
            </span>
            <span className="start-arrow">→</span>
          </button>
          <div className="start-note">
            建议使用桌面浏览器并佩戴耳机 · 部署后按 <span className="keycap sm">Esc</span> 可释放鼠标
          </div>
        </div>

        <div className="menu-controls">
          {CONTROLS.map((c) => (
            <div key={c.label} className="ctrl-item">
              <span className="ctrl-keys">
                {c.keys.map((k) => (
                  <span key={k} className="keycap sm">{k}</span>
                ))}
              </span>
              <span className="ctrl-label">{c.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="menu-side-card">
        <div className="side-eyebrow">MAP OVERVIEW</div>
        <div className="side-title">DUST II · 核心区域</div>
        <div className="side-grid">
          <span>T 出生点</span>
          <span>CT 出生点</span>
          <span>A 大</span>
          <span>A 点</span>
          <span>中门（可穿过）</span>
          <span>猫道</span>
          <span>B 洞</span>
          <span>B 点</span>
        </div>
        <div className="side-divider" />
        <div className="side-eyebrow">HIT ZONES</div>
        <div className="hit-zone-bars">
          <div><span>头部</span><i style={{ width: '100%' }} /><b>×2.0</b></div>
          <div><span>胸部</span><i style={{ width: '50%' }} /><b>×1.0</b></div>
          <div><span>腹部</span><i style={{ width: '42.5%' }} /><b>×0.85</b></div>
          <div><span>手臂</span><i style={{ width: '37.5%' }} /><b>×0.75</b></div>
          <div><span>腿部</span><i style={{ width: '35%' }} /><b>×0.70</b></div>
        </div>
        <div className="side-foot">爆头伤害为胸部的 2 倍 · 护甲按穿透减伤</div>
      </div>

      <div className="menu-footer">
        <span>PROCEDURAL WORLD · NO EXTERNAL TEXTURES / MODELS / AUDIO</span>
        <span>REACT 18 + TYPESCRIPT + THREE.JS</span>
      </div>
    </div>
  );
};

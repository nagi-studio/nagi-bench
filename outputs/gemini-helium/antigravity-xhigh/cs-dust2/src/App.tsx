import React, { useEffect, useRef, useState } from 'react';
import { BuyMenu } from './components/BuyMenu';
import { Hud } from './components/Hud';
import { Scoreboard } from './components/Scoreboard';
import { Dust2Engine } from './game/engine';
import { HudSnapshot, MatchMode, Team } from './game/types';

export const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<Dust2Engine | null>(null);
  const [snap, setSnap] = useState<HudSnapshot | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<Team>('T');
  const [selectedMode, setSelectedMode] = useState<MatchMode>('pistol');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const engine = new Dust2Engine(el, (nextSnap) => {
      setSnap(nextSnap);
    });
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const handleStart = () => {
    engineRef.current?.startMatch(selectedTeam, selectedMode);
  };

  return (
    <div className="app-shell">
      <div ref={containerRef} className="viewport-canvas" />

      {/* Main Menu Overlay over live sunlit Dust2 orbit */}
      {snap && snap.phase === 'MENU' && (
        <div className="menu-overlay">
          <div className="menu-card">
            <div className="menu-eyebrow">PROCEDURAL 3D TACTICAL FPS · WEBGL / THREE.JS</div>
            <h1 className="menu-title">DUST2 <span>5v5</span></h1>
            <p className="menu-desc">
              全代码程序化复刻经典沙二核心区域（T点 · CT点 · A大 · A点 · 中门 · 猫道 · B洞 · B点），
              支持手枪局、C4 下包/拆包、Hitbox 爆头判定、10 人自主 AI 对战与 Web Audio 合成音效。
            </p>

            <div className="selector-group">
              <div className="selector-label">选择阵营</div>
              <div className="selector-row">
                <button
                  className={`select-btn team-t ${selectedTeam === 'T' ? 'active' : ''}`}
                  onClick={() => setSelectedTeam('T')}
                >
                  <strong>T 进攻方</strong>
                  <span>持包突点 / Glock-18</span>
                </button>
                <button
                  className={`select-btn team-ct ${selectedTeam === 'CT' ? 'active' : ''}`}
                  onClick={() => setSelectedTeam('CT')}
                >
                  <strong>CT 防守方</strong>
                  <span>架点拆包 / USP-S</span>
                </button>
              </div>
            </div>

            <div className="selector-group">
              <div className="selector-label">开局模式</div>
              <div className="selector-row">
                <button
                  className={`select-btn ${selectedMode === 'pistol' ? 'active' : ''}`}
                  onClick={() => setSelectedMode('pistol')}
                >
                  <strong>手枪局开局 (R1)</strong>
                  <span>标准 CS 第一回合，仅默认手枪</span>
                </button>
                <button
                  className={`select-btn ${selectedMode === 'fullbuy' ? 'active' : ''}`}
                  onClick={() => setSelectedMode('fullbuy')}
                >
                  <strong>全枪局体验</strong>
                  <span>AK-47 / M4A4 / AWP / 沙鹰</span>
                </button>
              </div>
            </div>

            <button className="btn-start" onClick={handleStart}>
              进入战场
            </button>

            <div className="controls-grid">
              <span><b>WASD</b> 移动</span>
              <span><b>空格</b> 跳跃</span>
              <span><b>C / Ctrl</b> 蹲下</span>
              <span><b>Shift</b> 静步</span>
              <span><b>左键</b> 开火</span>
              <span><b>右键</b> AWP 开镜 / 重刀</span>
              <span><b>R</b> 换弹</span>
              <span><b>1-4 / 滚轮</b> 切枪</span>
              <span><b>E</b> 安放 / 拆包 / 接管队友</span>
              <span><b>B</b> 军械库</span>
              <span><b>Tab</b> 战绩板</span>
              <span><b>M</b> 静音</span>
            </div>
          </div>
        </div>
      )}

      {/* Active In-Game HUD */}
      {snap && snap.phase !== 'MENU' && (
        <Hud
          snap={snap}
          onToggleBuy={() => engineRef.current?.toggleBuyMenu()}
          onToggleMute={() => engineRef.current?.toggleMute()}
        />
      )}

      {/* Buy Menu */}
      {snap && snap.phase !== 'MENU' && snap.buyMenuOpen && (
        <BuyMenu
          snap={snap}
          onBuy={(id) => engineRef.current?.buyItem(id)}
          onSwitchMode={(mode) => engineRef.current?.switchRoundMode(mode)}
          onClose={() => engineRef.current?.toggleBuyMenu()}
        />
      )}

      {/* Pause Overlay (when pointer lock released) */}
      {snap && snap.phase !== 'MENU' && snap.paused && !snap.buyMenuOpen && (
        <div className="overlay-backdrop">
          <div className="pause-card">
            <h2>已暂停</h2>
            <p className="pause-sub">点击继续锁定鼠标并回到 Dust2 战场</p>
            <div className="pause-actions">
              <button className="btn-primary" onClick={() => engineRef.current?.resumeGame()}>
                继续游戏
              </button>
              <button className="btn-secondary" onClick={() => engineRef.current?.toggleBuyMenu()}>
                军械库 / 切换模式 [B]
              </button>
              <button className="btn-secondary" onClick={() => engineRef.current?.returnToMenu()}>
                返回主菜单
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scoreboard Overlay */}
      {snap && snap.phase !== 'MENU' && snap.scoreboardOpen && (
        <Scoreboard snap={snap} />
      )}
    </div>
  );
};

export default App;

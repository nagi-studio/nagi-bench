import React from 'react';
import type { GameEngine } from '../game/GameEngine';
import type { Difficulty, HudSnapshot, Team, WeaponDef, WeaponId } from '../game/types';
import { WEAPONS, TEAM_DEFAULT_PISTOL, TEAM_PRIMARY_CHOICES } from '../game/weapons/weapons';
import { IconBomb, IconCheck, IconLock, IconSkull } from './icons';

const TEAM_FULL: Record<Team, string> = { T: '恐怖分子', CT: '反恐精英' };
const TEAM_EN: Record<Team, string> = { T: 'TERRORISTS', CT: 'COUNTER-TERRORISTS' };

// ---------------------------------------------------------------------------
// Pause menu
// ---------------------------------------------------------------------------

export const PauseMenu: React.FC<{ engine: GameEngine; snapshot: HudSnapshot }> = ({ engine, snapshot }) => {
  const s = snapshot.settings;
  return (
    <div className="modal-backdrop">
      <div className="modal-panel pause-panel">
        <div className="modal-eyebrow">TACTICAL PAUSE // 战局暂停</div>
        <div className="pause-head">
          <div>
            <h2 className="modal-title">行动暂停</h2>
            <div className="pause-sub">
              第 {snapshot.round} 回合 · {snapshot.roundIsPistol ? '手枪局' : '全装局'} · 先胜 {snapshot.winsNeeded} 回合
            </div>
          </div>
          <div className="pause-score">
            <div className="ps-side t">
              <span className="ps-tag">T</span>
              <span className="ps-num">{snapshot.scoreT}</span>
            </div>
            <span className="ps-colon">:</span>
            <div className="ps-side ct">
              <span className="ps-num">{snapshot.scoreCT}</span>
              <span className="ps-tag">CT</span>
            </div>
          </div>
        </div>

        <div className="pause-actions">
          <button className="btn primary" onClick={() => engine.resumeFromPause()} autoFocus>
            继续战斗
            <span className="btn-sub">重新锁定鼠标</span>
          </button>
          <button className="btn" onClick={() => engine.restartMatch()}>
            重新开始比赛
          </button>
          <button className="btn ghost" onClick={() => engine.returnToMenu()}>
            返回主菜单
          </button>
        </div>

        <div className="pause-settings">
          <div className="settings-title">操作与音频设置</div>
          <label className="setting-row">
            <span className="setting-label">鼠标灵敏度</span>
            <input
              type="range"
              min={0.3}
              max={2.6}
              step={0.05}
              value={s.sensitivity}
              onChange={(e) => engine.setSensitivity(parseFloat(e.target.value))}
            />
            <span className="setting-value">{s.sensitivity.toFixed(2)}</span>
          </label>
          <label className="setting-row">
            <span className="setting-label">主音量</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={s.volume}
              onChange={(e) => engine.setVolume(parseFloat(e.target.value))}
            />
            <span className="setting-value">{Math.round(s.volume * 100)}%</span>
          </label>
          <div className="setting-row">
            <span className="setting-label">音效</span>
            <div className="diff-group">
              <button className={`pill-btn ${s.muted ? '' : 'active'}`} onClick={() => { if (s.muted) engine.toggleMute(); }}>
                开启
              </button>
              <button className={`pill-btn ${s.muted ? 'active' : ''}`} onClick={() => { if (!s.muted) engine.toggleMute(); }}>
                静音
              </button>
            </div>
            <span className="setting-value" />
          </div>
          <div className="setting-row">
            <span className="setting-label">AI 强度</span>
            <div className="diff-group">
              {(['easy', 'normal', 'hard'] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  className={`pill-btn ${s.difficulty === d ? 'active' : ''}`}
                  onClick={() => engine.setDifficulty(d)}
                >
                  {d === 'easy' ? '简单' : d === 'normal' ? '普通' : '困难'}
                </button>
              ))}
            </div>
            <span className="setting-value" />
          </div>
        </div>

        <div className="pause-controls">
          <span><b>WASD</b> 移动</span>
          <span><b>Space</b> 跳跃</span>
          <span><b>Shift</b> 静步</span>
          <span><b>左键</b> 开火</span>
          <span><b>右键</b> 开镜 / 重刺</span>
          <span><b>R</b> 换弹</span>
          <span><b>E</b> 下包 / 拆包 / 拾包</span>
          <span><b>1 2 3 / Q</b> 切换武器</span>
          <span><b>B</b> 准备阶段配装</span>
          <span><b>M</b> 静音</span>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Loadout / buy-style panel (free choice in freeze phase, full-buy rounds)
// ---------------------------------------------------------------------------

const WeaponStat: React.FC<{ def: WeaponDef }> = ({ def }) => (
  <div className="w-stats">
    <span><em>伤害</em><b>{def.damage}</b></span>
    <span><em>射速</em><b>{def.rpm}</b></span>
    <span><em>弹匣</em><b>{def.magazine}</b></span>
    <span><em>后坐</em><b>{def.recoilPitch.toFixed(1)}°</b></span>
  </div>
);

const WeaponOption: React.FC<{
  def: WeaponDef | null;
  selected: boolean;
  onClick: () => void;
  emptyLabel?: string;
}> = ({ def, selected, onClick, emptyLabel }) => (
  <button className={`weapon-option ${selected ? 'selected' : ''}`} onClick={onClick}>
    <div className="wo-head">
      <div className="wo-title">
        <span className="wo-name">{def ? def.name : emptyLabel ?? '无'}</span>
        <span className="wo-cat">{def ? (def.category === 'sniper' ? '狙击步枪' : def.category === 'rifle' ? '突击步枪' : '手枪') : '空槽位'}</span>
      </div>
      <span className="wo-check">{selected && <IconCheck size={15} />}</span>
    </div>
    {def ? (
      <>
        <div className="wo-desc">{def.description}</div>
        <WeaponStat def={def} />
      </>
    ) : (
      <div className="wo-desc">仅携带副武器与军刀行动，移动速度更快。</div>
    )}
  </button>
);

export const LoadoutPanel: React.FC<{ engine: GameEngine; snapshot: HudSnapshot }> = ({ engine, snapshot }) => {
  const team = snapshot.player.team;
  const locked = snapshot.roundIsPistol;
  const primaryNow = snapshot.player.slots.find((s) => s.slot === 'primary')?.id ?? null;
  const secondaryNow = snapshot.player.slots.find((s) => s.slot === 'secondary')?.id ?? TEAM_DEFAULT_PISTOL[team];
  const primaryIds: (WeaponId | null)[] = [...TEAM_PRIMARY_CHOICES[team], null];
  const secondaryIds: WeaponId[] = [TEAM_DEFAULT_PISTOL[team], 'deagle'];

  return (
    <div className="modal-backdrop">
      <div className="modal-panel loadout-panel">
        <div className="modal-eyebrow">LOADOUT // 准备阶段装备配置</div>
        <div className="loadout-head">
          <div>
            <h2 className="modal-title">{locked ? '手枪局装备锁定' : '选择你的装备'}</h2>
            <div className="pause-sub">
              {locked
                ? '标准手枪局规则：全员仅配备默认手枪与军刀，无主武器，护甲为 0。'
                : `${TEAM_FULL[team]} · 全装回合免费配装 · 护甲 100 已配发`}
            </div>
          </div>
          <div className={`loadout-team-badge ${team === 'T' ? 't' : 'ct'}`}>
            <span>{team}</span>
            <div>
              <b>{TEAM_FULL[team]}</b>
              <em>{TEAM_EN[team]}</em>
            </div>
          </div>
        </div>

        {locked ? (
          <div className="loadout-locked">
            <IconLock size={30} />
            <div className="ll-title">手枪局固定配置</div>
            <div className="ll-items">
              <span className="ll-item"><b>副武器</b>{WEAPONS[TEAM_DEFAULT_PISTOL[team]].name}</span>
              <span className="ll-item"><b>近战</b>战术军刀</span>
              <span className="ll-item"><b>护甲</b>0（无护甲）</span>
              <span className="ll-item"><b>主武器</b>无</span>
            </div>
            <p>这是标准 CS 第一回合形态；下一回合起自动进入全装配置，可在准备阶段重新打开此面板更换 AK-47 / M4A4 / AWP / 沙漠之鹰。</p>
          </div>
        ) : (
          <div className="loadout-grid">
            <div className="loadout-col">
              <div className="loadout-col-title">
                <span className="slot-key big">1</span> 主武器
                <span className="col-note">按 1 切换</span>
              </div>
              <div className="weapon-options">
                {primaryIds.map((id) => (
                  <WeaponOption
                    key={id ?? 'none'}
                    def={id ? WEAPONS[id] : null}
                    emptyLabel="不携带主武器"
                    selected={primaryNow === id}
                    onClick={() => engine.applyLoadout({ primary: id })}
                  />
                ))}
              </div>
            </div>
            <div className="loadout-col">
              <div className="loadout-col-title">
                <span className="slot-key big">2</span> 副武器
                <span className="col-note">按 2 切换</span>
              </div>
              <div className="weapon-options">
                {secondaryIds.map((id) => (
                  <WeaponOption
                    key={id}
                    def={WEAPONS[id]}
                    selected={secondaryNow === id}
                    onClick={() => engine.applyLoadout({ secondary: id })}
                  />
                ))}
              </div>
              <div className="loadout-col-title" style={{ marginTop: 14 }}>
                <span className="slot-key big">3</span> 近战与护甲
              </div>
              <div className="loadout-fixed-row">
                <div className="fixed-chip"><b>战术军刀</b><span>左键挥砍 / 右键重刺</span></div>
                <div className="fixed-chip"><b>护甲 100</b><span>按护甲穿透减伤</span></div>
              </div>
            </div>
          </div>
        )}

        <div className="loadout-footer">
          <span className="loadout-note">
            {locked ? '准备阶段结束后关闭面板开始行动' : '点击卡片即可立即更换 · 当前装备会同步到角色与 HUD'}
          </span>
          <button className="btn primary compact" onClick={() => engine.closeLoadout()}>
            完成配置 · 返回战斗 <span className="keycap sm">B</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Round end overlay
// ---------------------------------------------------------------------------

export const RoundEndOverlay: React.FC<{ snapshot: HudSnapshot }> = ({ snapshot }) => {
  const r = snapshot.roundResult;
  if (!r) return null;
  const matchPoint = r.scoreT >= snapshot.winsNeeded || r.scoreCT >= snapshot.winsNeeded;
  return (
    <div className={`round-end-overlay ${r.playerWon ? 'won' : 'lost'} winner-${r.winner.toLowerCase()}`}>
      <div className="round-end-card" key={`${snapshot.round}-${r.winner}`}>
        <div className="re-eyebrow">ROUND {snapshot.round} COMPLETE // 回合结束</div>
        <div className={`re-winner ${r.winner === 'T' ? 't' : 'ct'}`}>
          <span className="re-winner-tag">{r.winner}</span>
          <span className="re-winner-name">{TEAM_FULL[r.winner]}获胜</span>
        </div>
        <div className="re-reason">{r.reason}</div>
        <div className="re-score">
          <div className={`re-score-side ${r.winner === 'T' ? 'win' : ''}`}>
            <span>T</span>
            <b>{r.scoreT}</b>
          </div>
          <span className="re-colon">:</span>
          <div className={`re-score-side ${r.winner === 'CT' ? 'win' : ''}`}>
            <b>{r.scoreCT}</b>
            <span>CT</span>
          </div>
        </div>
        <div className="re-player-result">{r.playerWon ? '你的阵营赢下本回合' : '对方赢下本回合'}</div>
        <div className="re-next">
          {matchPoint ? (
            <span className="re-next-label">比赛即将结算…</span>
          ) : (
            <>
              <span className="re-next-label">下一回合</span>
              <div className="re-next-bar"><i style={{ width: `${Math.max(0, Math.min(100, (snapshot.phaseTime / 4.6) * 100))}%` }} /></div>
              <span className="mono">{Math.max(0, snapshot.phaseTime).toFixed(1)}s</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Match end screen
// ---------------------------------------------------------------------------

export const MatchEndScreen: React.FC<{ engine: GameEngine; snapshot: HudSnapshot }> = ({ engine, snapshot }) => {
  const m = snapshot.matchResult;
  if (!m) return null;
  const won = m.playerWon;
  const diffLabel = snapshot.settings.difficulty === 'easy' ? '简单' : snapshot.settings.difficulty === 'normal' ? '普通' : '困难';
  return (
    <div className={`match-end-screen ${won ? 'won' : 'lost'}`}>
      <div className="match-end-panel">
        <div className="modal-eyebrow">MATCH COMPLETE // 5V5 DUST II</div>
        <div className="me-result">{won ? '胜利' : '失败'}</div>
        <div className="me-sub">
          {TEAM_FULL[m.winner]}赢得比赛 · {snapshot.config.team === 'T' ? '恐怖分子' : '反恐精英'}阵营
        </div>
        <div className="me-scoreboard">
          <div className={`me-team t ${m.winner === 'T' ? 'winner' : ''}`}>
            <div className="me-team-tag">T</div>
            <div className="me-team-name">恐怖分子</div>
            <div className="me-team-score">{m.scoreT}</div>
            {m.winner === 'T' && <div className="me-win-tag">WINNER</div>}
          </div>
          <div className="me-vs">VS</div>
          <div className={`me-team ct ${m.winner === 'CT' ? 'winner' : ''}`}>
            <div className="me-team-tag">CT</div>
            <div className="me-team-name">反恐精英</div>
            <div className="me-team-score">{m.scoreCT}</div>
            {m.winner === 'CT' && <div className="me-win-tag">WINNER</div>}
          </div>
        </div>

        <div className="me-stats">
          <div className="me-stat">
            <span className="me-stat-label">击杀</span>
            <b>{snapshot.stats.kills}</b>
          </div>
          <div className="me-stat">
            <span className="me-stat-label">阵亡</span>
            <b>{snapshot.stats.deaths}</b>
          </div>
          <div className="me-stat">
            <span className="me-stat-label">爆头</span>
            <b>{snapshot.stats.headshots}</b>
          </div>
          <div className="me-stat">
            <span className="me-stat-label">回合胜利</span>
            <b>{snapshot.stats.roundsWon}</b>
          </div>
        </div>

        <div className="me-meta">
          共 {snapshot.round} 回合 · 先胜 {snapshot.winsNeeded} 回合 · 起始模式：{snapshot.config.startMode === 'pistol' ? '手枪局开局' : '全装开局'} · AI：{diffLabel}
        </div>

        <div className="me-actions">
          <button className="btn primary" onClick={() => engine.restartMatch()}>
            再来一局
          </button>
          <button className="btn ghost" onClick={() => engine.returnToMenu()}>
            返回主菜单
          </button>
        </div>
        <div className="me-foot">
          <IconSkull size={14} /> 所有角色、武器、地图与音效均由代码实时生成
        </div>
      </div>
    </div>
  );
};

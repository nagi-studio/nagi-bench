import { useEffect, useRef } from 'react';
import type { GameController } from '../game/Controller';
import { Minimap } from './Minimap';
import { MainMenu, MatchOver, PauseMenu } from './Menus';
import { BuyMenu, Scoreboard } from './Overlays';
import { uiScale } from './scale';
import { useHud } from './store';
import type { HudState, KillFeedEntry, SlotInfo } from './store';

const SHOW_FPS = import.meta.env.DEV || window.location.search.includes('debug');

function fmtTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function IconPlus() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="currentColor" />
    </svg>
  );
}

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z" fill="currentColor" />
    </svg>
  );
}

function IconHeadshot() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8" cy="8" r="1.8" fill="currentColor" />
      <path d="M8 0v4M8 12v4M0 8h4M12 8h4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/**
 * Dynamic crosshair: the gap follows the weapon's real inaccuracy cone, projected
 * through the current field of view, so it opens up when running, jumping or spraying.
 */
function Crosshair({ controller }: { controller: GameController }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const draw = (): void => {
      raf = requestAnimationFrame(draw);
      const el = ref.current;
      if (!el) return;
      const g = controller.game;
      const c = g.viewCharacter();
      const w = c ? c.activeWeapon() : null;
      const show = !!c && c.alive && c.scopeLevel === 0 && w !== null;
      el.style.display = show ? '' : 'none';
      if (!show || !c || !w) return;
      const spread = w.def.kind === 'knife' ? 0.003 : g.weapons.spread(c);
      const half = (controller.renderer.camera.fov * Math.PI) / 360;
      const px = (Math.tan(spread) / Math.tan(half)) * (window.innerHeight / 2);
      el.style.setProperty('--gap', `${((3 + px) / uiScale()).toFixed(1)}px`);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [controller]);
  return (
    <div className="crosshair" ref={ref}>
      <i className="ch t" />
      <i className="ch b" />
      <i className="ch l" />
      <i className="ch r" />
    </div>
  );
}

/** 2D overlay of the AWP scope. The 3D zoom itself is the camera's field of view. */
function ScopeOverlay({ level }: { level: number }) {
  if (level <= 0) return null;
  return (
    <div className="scope">
      <i className="scope-h" />
      <i className="scope-v" />
      <div className="scope-ring" />
    </div>
  );
}

function TopBar({ s }: { s: HudState }) {
  const planted = s.bombState === 'planted';
  const pips = (n: number) => Array.from({ length: 5 }, (_, i) => <i key={i} className={`pip ${i < n ? 'on' : ''}`} />);
  return (
    <div className="topbar">
      <div className="tb-team t">
        <span className="tb-pips">{pips(s.aliveT)}</span>
        <span className="tb-score">{s.scoreT}</span>
        <span className="tb-name">T</span>
      </div>
      <div className={`tb-clock ${planted ? 'bomb' : ''}`}>
        <span className="tb-round">{s.phase === 'freeze' ? '准备阶段' : planted ? 'C4 已安放' : `第 ${s.round} 回合`}</span>
        <span className="tb-time">{fmtTime(s.timeLeft)}</span>
      </div>
      <div className="tb-team ct">
        <span className="tb-name">CT</span>
        <span className="tb-score">{s.scoreCT}</span>
        <span className="tb-pips">{pips(s.aliveCT)}</span>
      </div>
    </div>
  );
}

function Killfeed({ feed }: { feed: KillFeedEntry[] }) {
  return (
    <div className="killfeed">
      {feed.map((k) => (
        <div key={k.id} className={`kf-item ${k.mine ? 'mine' : ''}`}>
          {k.killer && <span className={`kf-name ${k.killerTeam}`}>{k.killer}</span>}
          <span className="kf-weapon">
            {k.weapon}
            {k.wallbang && <em className="kf-tag">穿墙</em>}
            {k.headshot && <IconHeadshot />}
          </span>
          <span className={`kf-name ${k.victimTeam}`}>{k.victim}</span>
        </div>
      ))}
    </div>
  );
}

function Vitals({ s }: { s: HudState }) {
  return (
    <div className="vitals">
      <div className={`vital hp ${s.hp <= 25 ? 'low' : ''}`}>
        <IconPlus />
        <b>{s.hp}</b>
        <span className="bar">
          <i style={{ width: `${s.hp}%` }} />
        </span>
      </div>
      <div className="vital armor">
        <IconShield />
        <b>{s.armor}</b>
        {s.helmet && <span className="helmet">头盔</span>}
      </div>
    </div>
  );
}

function AmmoPanel({ s }: { s: HudState }) {
  const holdingC4 = s.weaponName === 'C4';
  const low = !holdingC4 && s.magSize > 0 && s.ammo <= Math.max(1, Math.floor(s.magSize * 0.2));
  return (
    <div className="ammo">
      <div className="slots">
        {s.slots.map((slot: SlotInfo) => (
          <div key={slot.slot} className={`slot ${slot.active ? 'active' : ''}`}>
            <span>{slot.name}</span>
            <kbd>{slot.key}</kbd>
          </div>
        ))}
      </div>
      {s.reloading >= 0 && (
        <div className="reload">
          <i style={{ width: `${Math.round(s.reloading * 100)}%` }} />
        </div>
      )}
      <div className="ammo-main">
        {holdingC4 ? (
          <span className="ammo-cur c4">C4</span>
        ) : (
          <>
            <span className={`ammo-cur ${low ? 'low' : ''}`}>{s.ammo}</span>
            <span className="ammo-res">/ {s.reserve}</span>
          </>
        )}
      </div>
      <div className="ammo-name">{s.weaponName}</div>
    </div>
  );
}

function CenterInfo({ s }: { s: HudState }) {
  if (!s.hint && !s.progressKind) return null;
  return (
    <div className="center-info">
      {s.hint && <div className="hint">{s.hint}</div>}
      {s.progressKind && (
        <div className={`progress ${s.progressKind}`}>
          <i style={{ width: `${Math.round(s.progress * 100)}%` }} />
        </div>
      )}
    </div>
  );
}

function SpectateBar({ s }: { s: HudState }) {
  if (!s.spectating) return null;
  const sp = s.spectating;
  return (
    <div className="spectate">
      <span className="spectate-title">你已阵亡</span>
      {sp.count > 0 ? (
        <>
          <span>
            观战 <b>{sp.name}</b>（{sp.index}/{sp.count}）
          </span>
          <span className="keys">
            <kbd>左键</kbd> 下一位
          </span>
          <span className="keys">
            <kbd>E</kbd> 接管
          </span>
        </>
      ) : (
        <span>没有存活的队友</span>
      )}
    </div>
  );
}

/** Hit marker, damage direction arc and the red vignette. Keyed so CSS replays each time. */
function Feedback({ s }: { s: HudState }) {
  return (
    <>
      {s.hitSeq > 0 && (
        <div key={s.hitSeq} className={`hitmarker ${s.hitHead ? 'head' : ''} ${s.hitKill ? 'kill' : ''}`}>
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
      {s.hurtSeq > 0 && <div key={`a${s.hurtSeq}`} className="hurt-arc" style={{ transform: `rotate(${s.hurtAngle}rad)` }} />}
      {s.hurtSeq > 0 && <div key={`v${s.hurtSeq}`} className="hurt-vignette" />}
      {s.alive && s.hp <= 25 && <div className="lowhp" />}
    </>
  );
}

/** The whole 2D layer. It renders the screen the HUD store reports. */
export function Hud({ controller }: { controller: GameController }) {
  const s = useHud();
  const inMatch = s.screen === 'playing' || s.screen === 'paused';
  return (
    <div className={`hud ${s.screen}`}>
      {/* The scope mask is sized in viewport units, so it stays outside the scaled layer. */}
      {inMatch && <ScopeOverlay level={s.scoped} />}
      <div className="hud-scale">
        {s.screen === 'menu' && <MainMenu controller={controller} />}
        {inMatch && (
          <>
            <div className="world-ui">
              <Minimap controller={controller} zone={s.zone} />
              <TopBar s={s} />
              <Killfeed feed={s.feed} />
              {s.screen === 'playing' && (
                <>
                  <Feedback s={s} />
                  <Crosshair controller={controller} />
                  {s.alive && <Vitals s={s} />}
                  {s.alive && <AmmoPanel s={s} />}
                  <CenterInfo s={s} />
                </>
              )}
              {s.banner && (
                <div key={s.banner.id} className={`banner ${s.banner.tone}`}>
                  <h2>{s.banner.title}</h2>
                  <p>{s.banner.subtitle}</p>
                </div>
              )}
              <SpectateBar s={s} />
            </div>
            {s.buyOpen && <BuyMenu options={s.buyOptions} canBuy={s.canBuy} onBuy={(id) => controller.buy(id)} />}
            {s.scoreboardOpen && <Scoreboard rows={s.rows} scoreT={s.scoreT} scoreCT={s.scoreCT} />}
          </>
        )}
        {s.screen === 'paused' && <PauseMenu controller={controller} />}
        {s.screen === 'matchOver' && <MatchOver controller={controller} />}
        {SHOW_FPS && s.fps > 0 && <div className="fps">{s.fps} FPS</div>}
      </div>
    </div>
  );
}

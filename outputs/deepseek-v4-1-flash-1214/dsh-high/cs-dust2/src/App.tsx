import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { GameEngine } from './game/engine';
import { HUD } from './ui/HUD';
import { StartMenu } from './ui/StartMenu';
import { BuyMenu } from './ui/BuyMenu';
import { MatchEndOverlay, PauseOverlay } from './ui/Overlays';

export default function App(): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const [engine, setEngine] = useState<GameEngine | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const e = new GameEngine(el);
    setEngine(e);
    return () => {
      setEngine(null);
      e.destroy();
    };
  }, []);

  const subscribe = useCallback(
    (cb: () => void): (() => void) => (engine ? engine.subscribe(cb) : () => undefined),
    [engine],
  );
  const getSnapshot = useCallback(() => (engine ? engine.getSnapshot() : null), [engine]);
  const snap = useSyncExternalStore(subscribe, getSnapshot, () => null);

  return (
    <div className="game-root">
      <div className="game-viewport" ref={containerRef} />
      {!snap && (
        <div className="loading-screen">
          <div className="loading-mark">DUST2</div>
          <div className="loading-sub">正在构筑战区…</div>
        </div>
      )}
      {engine && snap && (
        <>
          {snap.phase !== 'menu' && snap.phase !== 'matchEnd' && <HUD snapshot={snap} />}
          {snap.phase === 'menu' && <StartMenu engine={engine} />}
          {snap.phase === 'matchEnd' && <MatchEndOverlay engine={engine} snapshot={snap} />}
          {snap.modal === 'buy' && <BuyMenu engine={engine} snapshot={snap} />}
          {snap.pauseMenu && <PauseOverlay engine={engine} />}
        </>
      )}
    </div>
  );
}

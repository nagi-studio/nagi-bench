import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Game } from './game/game.ts';
import { hudStore } from './game/store.ts';
import type { Team } from './game/types.ts';
import HUD from './ui/HUD.tsx';
import Minimap from './ui/Minimap.tsx';
import StartScreen from './ui/StartScreen.tsx';

export default function App(): JSX.Element {
  const [team, setTeam] = useState<Team | null>(null);
  const [session, setSession] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<Game | null>(null);
  const pointerLocked = useSyncExternalStore(hudStore.subscribe, hudStore.get).pointerLocked;
  const phase = useSyncExternalStore(hudStore.subscribe, hudStore.get).phase;

  useEffect(() => {
    if (!team || !canvasRef.current) return;
    const game = new Game(canvasRef.current, team);
    gameRef.current = game;
    return () => {
      game.dispose();
      gameRef.current = null;
    };
  }, [team, session]);

  if (!team) {
    return <StartScreen onPick={(t) => setTeam(t)} />;
  }

  return (
    <div className="game-root">
      <canvas ref={canvasRef} className="game-canvas" />
      <HUD onRestart={() => gameRef.current?.restartMatch()} />
      <Minimap />
      {!pointerLocked && phase !== 'matchEnd' && (
        <div className="lock-overlay" onClick={() => canvasRef.current?.requestPointerLock()}>
          <div>点击锁定鼠标开始游戏</div>
        </div>
      )}
      <button
        className="quit-btn"
        title="返回主菜单"
        onClick={() => {
          setTeam(null);
          setSession((s) => s + 1);
        }}
      >
        ✕
      </button>
    </div>
  );
}

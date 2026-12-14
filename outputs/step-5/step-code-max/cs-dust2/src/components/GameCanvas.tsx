import { useEffect, useRef, type MutableRefObject } from 'react';
import { GameEngine } from '../game/engine';
import type { GameSnapshot } from '../game/types';

interface Props {
  engineRef: MutableRefObject<GameEngine | null>;
  onSnapshot: (snapshot: GameSnapshot) => void;
}

export function GameCanvas({ engineRef, onSnapshot }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const callbackRef = useRef(onSnapshot);
  callbackRef.current = onSnapshot;

  useEffect(() => {
    if (!canvasRef.current) return;
    const engine = new GameEngine(canvasRef.current, {
      onSnapshot: (snapshot) => callbackRef.current(snapshot),
      onPointerLock: () => undefined,
    });
    engineRef.current = engine;
    (window as unknown as { __dust2?: GameEngine }).__dust2 = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
      delete (window as unknown as { __dust2?: GameEngine }).__dust2;
    };
  }, [engineRef]);

  return <canvas ref={canvasRef} className="game-canvas" aria-label="Dust II 3D game world" />;
}

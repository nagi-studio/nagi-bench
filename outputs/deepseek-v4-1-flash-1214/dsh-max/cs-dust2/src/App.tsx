import React, { useEffect, useRef, useState } from 'react';
import { GameEngine } from './game/GameEngine';
import { GameUI } from './ui/GameUI';

export const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [engine, setEngine] = useState<GameEngine | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const eng = new GameEngine(container);
    setEngine(eng);
    return () => {
      eng.dispose();
      setEngine(null);
    };
  }, []);

  return (
    <div className="app-root">
      <div ref={containerRef} className="game-root" />
      {engine && <GameUI engine={engine} />}
    </div>
  );
};

export default App;

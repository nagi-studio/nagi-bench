import React, { useEffect, useRef, useState } from 'react';
import { BuyMenu } from './components/BuyMenu';
import { HUD } from './components/HUD';
import { Scoreboard } from './components/Scoreboard';
import { StartOverlay } from './components/StartOverlay';
import { GameEngine } from './engine/GameEngine';
import type { HudSnapshot, Team, WeaponId } from './types/game';

export const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const [hud, setHud] = useState<HudSnapshot | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const engine = new GameEngine(el, (snapshot) => {
      setHud(snapshot);
    });
    engineRef.current = engine;

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const handleStartMatch = (team: Team, fullBuy: boolean) => {
    engineRef.current?.startMatch(team, fullBuy);
  };

  const handleBuyWeapon = (id: WeaponId) => {
    engineRef.current?.buyWeapon(id);
  };

  const handleBuyArmor = (withHelmet: boolean) => {
    engineRef.current?.buyArmor(withHelmet);
  };

  return (
    <div className="game-root">
      <div ref={containerRef} className="viewport-canvas" />

      {hud && hud.matchStarted && <HUD hud={hud} />}

      {hud && hud.buyMenuOpen && (
        <BuyMenu
          hud={hud}
          onBuyWeapon={handleBuyWeapon}
          onBuyArmor={handleBuyArmor}
          onClose={() => engineRef.current?.toggleBuyMenu(false)}
        />
      )}

      {hud && hud.scoreboardOpen && hud.matchStarted && <Scoreboard hud={hud} />}

      {hud && (
        <StartOverlay
          hud={hud}
          onStartMatch={handleStartMatch}
          onResume={() => engineRef.current?.resumeGame()}
          onRestart={() => engineRef.current?.restartMatch()}
          onSensitivityChange={(val) => engineRef.current?.setSensitivity(val)}
        />
      )}
    </div>
  );
};

export default App;

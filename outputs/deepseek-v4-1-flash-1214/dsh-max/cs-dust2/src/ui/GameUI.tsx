import React, { useSyncExternalStore } from 'react';
import type { GameEngine } from '../game/GameEngine';
import { Hud } from './Hud';
import { MenuScreen } from './MenuScreen';
import { LoadoutPanel, MatchEndScreen, PauseMenu, RoundEndOverlay } from './Overlays';

export const GameUI: React.FC<{ engine: GameEngine }> = ({ engine }) => {
  const snapshot = useSyncExternalStore(engine.subscribe, engine.getSnapshot, engine.getSnapshot);

  if (snapshot.screen === 'menu') {
    return <MenuScreen engine={engine} />;
  }

  return (
    <div className="ui-layer">
      {snapshot.screen !== 'matchEnd' && <Hud snapshot={snapshot} />}
      {snapshot.phase === 'roundEnd' && snapshot.roundResult && snapshot.screen !== 'matchEnd' && (
        <RoundEndOverlay snapshot={snapshot} />
      )}
      {snapshot.screen === 'paused' && <PauseMenu engine={engine} snapshot={snapshot} />}
      {snapshot.screen === 'loadout' && <LoadoutPanel engine={engine} snapshot={snapshot} />}
      {snapshot.screen === 'matchEnd' && (
        <MatchEndScreen engine={engine} snapshot={snapshot} />
      )}
    </div>
  );
};

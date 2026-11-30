import { MAP_ZONES, WORLD_BOXES } from '../game/map';
import type { GameSnapshot } from '../game/types';

export function Minimap({ snapshot }: { snapshot: GameSnapshot }) {
  const viewed = snapshot.actors.find((a) => a.id === (snapshot.actors.find((p) => p.isPlayer)?.alive ? snapshot.controlledId : snapshot.spectatedId));
  const c4 = snapshot.bomb.position;
  return (
    <div className="minimap-shell">
      <div className="minimap-header"><span>TACTICAL MAP</span><span className="map-live">● LIVE</span></div>
      <svg className="minimap" viewBox="-39 -42 78 84" role="img" aria-label="Dust2 实时战术小地图">
        <rect x="-39" y="-42" width="78" height="84" fill="#111a18" />
        {MAP_ZONES.map((zone) => (
          <g key={zone.name}>
            <rect x={zone.minX} y={zone.minZ} width={zone.maxX - zone.minX} height={zone.maxZ - zone.minZ} fill={zone.name === 'A' || zone.name === 'B' ? '#354238' : '#28332e'} stroke="#516055" strokeWidth="0.15" />
            <text x={(zone.minX + zone.maxX) / 2} y={(zone.minZ + zone.maxZ) / 2} fill="#819084" fontSize={zone.name === 'A' || zone.name === 'B' ? 3 : 1.65} fontWeight="800" textAnchor="middle" transform={`rotate(0 ${(zone.minX + zone.maxX) / 2} ${(zone.minZ + zone.maxZ) / 2})`}>{zone.label}</text>
          </g>
        ))}
        {WORLD_BOXES.filter((b) => b.kind !== 'trim').map((b) => (
          <rect key={b.id} x={b.min.x} y={b.min.z} width={b.max.x - b.min.x} height={b.max.z - b.min.z} fill={b.kind === 'crate' ? '#a78b5a' : b.kind === 'door' ? '#b38550' : '#829080'} opacity={b.kind === 'crate' ? 0.8 : 0.9} />
        ))}
        {(snapshot.bomb.dropped || snapshot.bomb.planted || snapshot.bomb.carrierId !== null) && (
          <g transform={`translate(${c4.x} ${c4.z})`} className={snapshot.bomb.planted ? 'c4-marker planted' : 'c4-marker'}>
            <rect x="-1.25" y="-1.25" width="2.5" height="2.5" rx="0.3" fill="#f1b64b" stroke="#fff2c0" strokeWidth="0.25" />
            <text x="0" y="0.65" textAnchor="middle" fontSize="1.55" fontWeight="900" fill="#1a1a12">C4</text>
          </g>
        )}
        {snapshot.actors.filter((a) => a.alive && a.visible).map((actor) => {
          const friendly = actor.team === snapshot.team;
          const isView = viewed?.id === actor.id;
          return (
            <g key={actor.id} transform={`translate(${actor.x} ${actor.z}) rotate(${-actor.yaw * 180 / Math.PI})`}>
              {isView && <circle r="2.25" fill="none" stroke="#ffffff" strokeWidth="0.28" opacity="0.7" />}
              <path d="M 0 -1.55 L 1.1 1.15 L 0 0.7 L -1.1 1.15 Z" fill={friendly ? '#6bd8f5' : '#f16653'} stroke="#13201d" strokeWidth="0.2" />
            </g>
          );
        })}
      </svg>
      <div className="minimap-legend"><span><i className="friendly-dot" />队友</span><span><i className="enemy-dot" />可见敌人</span><span><i className="bomb-dot" />C4</span></div>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import type { GameController } from '../game/Controller';
import { SITES } from '../game/map/dust2';
import type { BuiltMap } from '../game/map/MapBuilder';
import type { SiteId, Team } from '../game/types';
import { uiScale } from './scale';

/** CSS pixels per metre. The map is 98 m x 84 m, so the canvas is 245 x 210 px. */
const SCALE = 2.5;
const TEAM_COLOR: Record<Team, string> = { t: '#f2b84b', ct: '#6db8ff' };
const ENEMY_COLOR = '#ff4a36';

/** Floor tint by height: low ground is darker than the raised sites. */
function floorShade(h: number): string {
  const t = Math.min(1, Math.max(0, (h + 1.6) / 4.6));
  return `rgb(${Math.round(118 + t * 86)},${Math.round(108 + t * 80)},${Math.round(88 + t * 62)})`;
}

/** The part of the minimap that never changes, drawn once per map. */
function buildBase(map: BuiltMap, dpr: number): HTMLCanvasElement {
  const w = (map.bounds.x2 - map.bounds.x1) * SCALE;
  const h = (map.bounds.z2 - map.bounds.z1) * SCALE;
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(w * dpr);
  canvas.height = Math.ceil(h * dpr);
  const ctx = canvas.getContext('2d')!;
  ctx.scale(dpr, dpr);
  const X = (x: number): number => (x - map.bounds.x1) * SCALE;
  const Z = (z: number): number => (z - map.bounds.z1) * SCALE;

  // Solid building mass.
  ctx.fillStyle = 'rgba(14,16,20,0.9)';
  ctx.fillRect(0, 0, w, h);
  // Walkable ground.
  for (const f of map.floors) {
    ctx.fillStyle = floorShade(f.ramp ? (f.ramp.h0 + f.ramp.h1) / 2 : f.h);
    ctx.fillRect(X(f.x1), Z(f.z1), (f.x2 - f.x1) * SCALE, (f.z2 - f.z1) * SCALE);
  }
  for (const b of map.boxes) {
    const bw = (b.maxX - b.minX) * SCALE;
    const bh = (b.maxZ - b.minZ) * SCALE;
    if (b.kind === 'prop') {
      ctx.fillStyle = 'rgba(46,40,32,0.78)';
      ctx.fillRect(X(b.minX), Z(b.minZ), bw, bh);
    } else if (b.kind === 'door') {
      ctx.fillStyle = 'rgba(92,58,30,0.95)';
      ctx.fillRect(X(b.minX) - 0.5, Z(b.minZ) - 0.5, bw + 1, bh + 1);
    } else if (b.kind === 'roof') {
      // Roofed areas (the tunnels) read as "indoors".
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.fillRect(X(b.minX), Z(b.minZ), bw, bh);
    }
  }
  // Bomb sites.
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const id of ['A', 'B'] as SiteId[]) {
    const s = SITES[id];
    ctx.strokeStyle = 'rgba(255,96,64,0.85)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 2]);
    ctx.strokeRect(X(s.x1) + 0.5, Z(s.z1) + 0.5, (s.x2 - s.x1) * SCALE - 1, (s.z2 - s.z1) * SCALE - 1);
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,120,90,0.95)';
    ctx.fillText(id, X((s.x1 + s.x2) / 2), Z((s.z1 + s.z2) / 2));
  }
  // Spawn markers.
  ctx.font = 'bold 9px sans-serif';
  for (const team of ['t', 'ct'] as Team[]) {
    const sp = map.spawns[team];
    const cx = sp.reduce((a, p) => a + p.x, 0) / sp.length;
    const cz = sp.reduce((a, p) => a + p.z, 0) / sp.length;
    ctx.fillStyle = TEAM_COLOR[team];
    ctx.fillText(team.toUpperCase(), X(cx), Z(cz) + (team === 't' ? 8 : -8));
  }
  return canvas;
}

/**
 * Always-on radar: the Dust2 outline with the viewer, their team, enemies the team can
 * currently see and the C4. Redrawn every animation frame straight from the simulation.
 */
export function Minimap({ controller, zone }: { controller: GameController; zone: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let dpr = 0;
    let base: HTMLCanvasElement | null = null;
    let baseMap: BuiltMap | null = null;
    let raf = 0;

    const draw = (): void => {
      raf = requestAnimationFrame(draw);
      const g = controller.game;
      // The backing store follows the device pixel ratio and the HUD scale, so the radar
      // stays sharp when the layer is scaled up.
      const want = Math.min(3, (window.devicePixelRatio || 1) * uiScale());
      if (baseMap !== g.map || Math.abs(want - dpr) > 0.01) {
        dpr = want;
        base = buildBase(g.map, dpr);
        baseMap = g.map;
        canvas.width = base.width;
        canvas.height = base.height;
      }
      if (!base) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(base, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const X = (x: number): number => (x - g.map.bounds.x1) * SCALE;
      const Z = (z: number): number => (z - g.map.bounds.z1) * SCALE;

      const myTeam = g.characters[g.playerId].team;
      const viewer = g.viewCharacter();
      const bomb = g.round.bomb;
      const blink = Math.floor(performance.now() / 260) % 2 === 0;

      // C4: Ts always know where it is; CTs only once it is planted.
      if (bomb.state === 'planted' || (myTeam === 't' && (bomb.state === 'dropped' || bomb.state === 'carried'))) {
        const carrier = bomb.state === 'carried' ? g.characters[bomb.carrierId] : null;
        const bx = X(carrier ? carrier.pos.x : bomb.pos.x);
        const bz = Z(carrier ? carrier.pos.z : bomb.pos.z);
        if (bomb.state === 'carried' || blink) {
          ctx.save();
          ctx.translate(bx, bz);
          ctx.rotate(Math.PI / 4);
          ctx.fillStyle = bomb.state === 'planted' ? ENEMY_COLOR : '#ff9a2e';
          ctx.strokeStyle = '#1a1208';
          ctx.lineWidth = 1;
          const r = bomb.state === 'carried' ? 2.6 : 3.6;
          ctx.fillRect(-r, -r, r * 2, r * 2);
          ctx.strokeRect(-r, -r, r * 2, r * 2);
          ctx.restore();
        }
      }

      for (const c of g.characters) {
        if (c === viewer) continue;
        const mate = c.team === myTeam;
        const x = X(c.pos.x);
        const z = Z(c.pos.z);
        if (!c.alive) {
          if (mate) {
            ctx.strokeStyle = 'rgba(255,255,255,0.45)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(x - 2.5, z - 2.5);
            ctx.lineTo(x + 2.5, z + 2.5);
            ctx.moveTo(x + 2.5, z - 2.5);
            ctx.lineTo(x - 2.5, z + 2.5);
            ctx.stroke();
          }
          continue;
        }
        if (!mate) {
          const left = c.spottedUntil - g.time;
          if (left <= 0) continue;
          ctx.globalAlpha = Math.min(1, left / 0.6);
          ctx.fillStyle = ENEMY_COLOR;
          ctx.beginPath();
          ctx.arc(x, z, 3.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = TEAM_COLOR[c.team];
          ctx.strokeStyle = 'rgba(0,0,0,0.7)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(x, z, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      if (viewer && viewer.alive) {
        const x = X(viewer.pos.x);
        const z = Z(viewer.pos.z);
        const a = Math.atan2(-Math.cos(viewer.yaw), -Math.sin(viewer.yaw));
        ctx.save();
        ctx.translate(x, z);
        ctx.rotate(a);
        // View cone.
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 34, -0.62, 0.62);
        ctx.closePath();
        ctx.fill();
        // Arrow head.
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = 'rgba(0,0,0,0.85)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(6.5, 0);
        ctx.lineTo(-4, 4);
        ctx.lineTo(-2, 0);
        ctx.lineTo(-4, -4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [controller]);

  const w = (controller.game.map.bounds.x2 - controller.game.map.bounds.x1) * SCALE;
  const h = (controller.game.map.bounds.z2 - controller.game.map.bounds.z1) * SCALE;
  return (
    <div className="minimap">
      <canvas ref={ref} style={{ width: w, height: h }} />
      <div className="zone">{zone || ' '}</div>
    </div>
  );
}

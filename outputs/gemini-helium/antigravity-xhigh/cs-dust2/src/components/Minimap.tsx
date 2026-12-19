import React, { useEffect, useRef } from 'react';
import { DUST2_MAP } from '../game/mapData';
import { BombState, MinimapActor, SoundPing, Team } from '../game/types';

interface MinimapProps {
  actors: MinimapActor[];
  soundPings: SoundPing[];
  bomb: BombState;
  playerTeam: Team;
  callout: string;
}

const SIZE = 216;
const PAD = 10;
const WORLD_MIN_X = -46;
const WORLD_MAX_X = 48;
const WORLD_MIN_Z = -44;
const WORLD_MAX_Z = 48;
const WORLD_SPAN = Math.max(WORLD_MAX_X - WORLD_MIN_X, WORLD_MAX_Z - WORLD_MIN_Z);
const SCALE = (SIZE - PAD * 2) / WORLD_SPAN;

const toPx = (wx: number, wz: number): [number, number] => [
  PAD + (wx - WORLD_MIN_X) * SCALE,
  PAD + (wz - WORLD_MIN_Z) * SCALE,
];

let staticBgCanvas: HTMLCanvasElement | null = null;

function buildStaticMinimap(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = SIZE;
  c.height = SIZE;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = 'rgba(14, 18, 22, 0.92)';
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Subtle tactical grid
  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= SIZE; i += 27) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, SIZE); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(SIZE, i); ctx.stroke();
  }

  // Floors
  for (const f of DUST2_MAP.floors) {
    const [x0, y0] = toPx(f.xMin, f.zMin);
    const [x1, y1] = toPx(f.xMax, f.zMax);
    ctx.fillStyle =
      f.material === 'tunnel'
        ? 'rgba(116, 102, 86, 0.72)'
        : f.material === 'stone'
        ? 'rgba(154, 146, 128, 0.72)'
        : 'rgba(196, 174, 134, 0.78)';
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  }

  // Ramps
  for (const r of DUST2_MAP.ramps) {
    const [x0, y0] = toPx(r.xMin, r.zMin);
    const [x1, y1] = toPx(r.xMax, r.zMax);
    ctx.fillStyle = 'rgba(222, 200, 152, 0.82)';
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  }

  // Solid walls & crates (non-decorative)
  for (const b of DUST2_MAP.solids) {
    if (b.decorative) continue;
    // Skip overhead tunnel ceilings so corridors remain visible on radar!
    if (b.yMin >= 3.2) continue;
    const [x0, y0] = toPx(b.xMin, b.zMin);
    const [x1, y1] = toPx(b.xMax, b.zMax);
    ctx.fillStyle =
      b.material === 'crate' || b.material === 'wood' || b.material === 'metal'
        ? 'rgba(84, 72, 56, 0.92)'
        : 'rgba(30, 34, 38, 0.96)';
    ctx.fillRect(x0, y0, Math.max(1, x1 - x0), Math.max(1, y1 - y0));
  }

  // Angled wooden doors (Mid / Long / B Doors)
  ctx.fillStyle = '#c88c4b';
  for (const ob of DUST2_MAP.orientedBoxes) {
    const [cx, cy] = toPx(ob.cx, ob.cz);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-ob.yaw);
    ctx.fillRect(-ob.halfX * SCALE, -Math.max(1.2, ob.halfZ * SCALE), ob.halfX * 2 * SCALE, Math.max(2.4, ob.halfZ * 2 * SCALE));
    ctx.restore();
  }

  // Bomb Site highlights
  for (const s of DUST2_MAP.bombSites) {
    const [x0, y0] = toPx(s.xMin, s.zMin);
    const [x1, y1] = toPx(s.xMax, s.zMax);
    ctx.fillStyle = 'rgba(220, 56, 44, 0.25)';
    ctx.strokeStyle = 'rgba(240, 74, 62, 0.85)';
    ctx.lineWidth = 1.2;
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
  }

  // Region labels
  ctx.font = 'bold 9px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const r of DUST2_MAP.callouts) {
    if (!r.minimapLabel) continue;
    const [cx, cy] = toPx((r.xMin + r.xMax) / 2, (r.zMin + r.zMax) / 2);
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillText(r.minimapLabel, cx + 1, cy + 1);
    ctx.fillStyle = r.minimapLabel === 'A' || r.minimapLabel === 'B' ? '#ff7d70' : '#f2ede0';
    ctx.fillText(r.minimapLabel, cx, cy);
  }

  return c;
}

export const Minimap: React.FC<MinimapProps> = ({ actors, soundPings, bomb, playerTeam, callout }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!staticBgCanvas) {
      staticBgCanvas = buildStaticMinimap();
    }

    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.drawImage(staticBgCanvas, 0, 0);

    // Gunshot acoustic pulse rings
    const now = performance.now();
    for (const p of soundPings) {
      const [px, py] = toPx(p.x, p.z);
      ctx.beginPath();
      ctx.arc(px, py, 5 + ((now / 120) % 5), 0, Math.PI * 2);
      ctx.strokeStyle = p.team === playerTeam ? 'rgba(130, 215, 255, 0.35)' : 'rgba(255, 110, 90, 0.52)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Bomb dropped / planted icon
    if (bomb.status === 'dropped' || bomb.status === 'planted') {
      const [bx, by] = toPx(bomb.x, bomb.z);
      const pulse = Math.sin(now / (bomb.status === 'planted' ? 140 : 280)) > 0;
      ctx.fillStyle = bomb.status === 'planted' ? (pulse ? '#ff3030' : '#ff9f43') : '#ffd54a';
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.rect(bx - 4.5, by - 4.5, 9, 9);
      ctx.fill();
      ctx.stroke();
    }

    // Combatants
    for (const a of actors) {
      const [ax, ay] = toPx(a.x, a.z);
      ctx.save();
      ctx.globalAlpha = a.alpha;

      if (a.isPlayer) {
        // Vision cone
        ctx.translate(ax, ay);
        ctx.rotate(-a.yaw);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 24, -Math.PI / 2 - 0.55, -Math.PI / 2 + 0.55);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 248, 200, 0.22)';
        ctx.fill();

        // Crisp player directional chevron
        ctx.fillStyle = '#fff58f';
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(4.5, 4.5);
        ctx.lineTo(0, 2);
        ctx.lineTo(-4.5, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (a.team === playerTeam) {
        ctx.fillStyle = a.team === 'CT' ? '#4db8ff' : '#f5b041';
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ax, ay, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (a.hasBomb) {
          ctx.strokeStyle = '#ffdf4d';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(ax, ay, 6.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        // Spotted enemy X / dot
        ctx.fillStyle = '#ff3b30';
        ctx.strokeStyle = '#220000';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ax, ay, 4.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    }
  }, [actors, soundPings, bomb, playerTeam]);

  return (
    <div className="minimap-wrap">
      <div className="minimap-frame">
        <canvas ref={canvasRef} width={SIZE} height={SIZE} className="minimap-canvas" />
      </div>
      <div className="minimap-callout">
        <span className="callout-dot" />
        <span>{callout || 'Dust2'}</span>
      </div>
    </div>
  );
};

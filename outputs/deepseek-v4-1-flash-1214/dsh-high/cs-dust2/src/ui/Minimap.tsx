import { useEffect, useMemo, useRef } from 'react';
import { CRATES, WALKABLE_RECTS, WORLD } from '../game/mapData';
import { MapGrid } from '../game/mapGrid';
import type { FloorStyle, HudSnapshot, PlayerSummary } from '../game/types';

// ---------------------------------------------------------------------------
// Tactical radar: static Dust2 outline rendered once, live markers every snapshot.
// ---------------------------------------------------------------------------
const MAP_W = 512;
const MAP_H = Math.round((MAP_W * (WORLD.maxZ - WORLD.minZ)) / (WORLD.maxX - WORLD.minX));

const FLOOR_COLORS: Record<FloorStyle, string> = {
  sand: '#a58f6e', site: '#b79867', long: '#b29a73', mid: '#9b968c', catwalk: '#8f795b',
  tunnel: '#66625b', spawnT: '#b28c64', spawnCT: '#6f8297', corridor: '#a18d70',
};

let staticMapCache: HTMLCanvasElement | null = null;

function buildStaticMap(): HTMLCanvasElement {
  if (staticMapCache) return staticMapCache;
  const grid = new MapGrid();
  const c = document.createElement('canvas');
  c.width = MAP_W;
  c.height = MAP_H;
  const ctx = c.getContext('2d')!;
  const sx = MAP_W / (WORLD.maxX - WORLD.minX);
  const sz = MAP_H / (WORLD.maxZ - WORLD.minZ);
  const px = (x: number): number => (x - WORLD.minX) * sx;
  const pz = (z: number): number => (z - WORLD.minZ) * sz;

  // backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, MAP_H);
  bg.addColorStop(0, '#131517');
  bg.addColorStop(1, '#0c0e10');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, MAP_W, MAP_H);

  // wall silhouette
  ctx.fillStyle = '#292622';
  for (const w of grid.wallCells) {
    const x = (w.ix * 2 + 0.5) * (MAP_W / 62) - 0.5;
    const y = (w.iz * 2 + 0.5) * (MAP_H / 53) - 0.5;
    ctx.fillRect(x, y, MAP_W / 62 + 1.2, MAP_H / 53 + 1.2);
  }

  // floor cells
  for (const f of grid.floorCells) {
    const x = px(WORLD.minX + f.ix * 2);
    const y = pz(WORLD.minZ + f.iz * 2);
    ctx.fillStyle = FLOOR_COLORS[f.style];
    ctx.fillRect(x, y, 2 * sx + 0.5, 2 * sz + 0.5);
  }

  // subtle grid overlay
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 62; i += 4) {
    const x = (i / 62) * MAP_W;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, MAP_H); ctx.stroke();
  }
  for (let i = 0; i <= 53; i += 4) {
    const y = (i / 53) * MAP_H;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(MAP_W, y); ctx.stroke();
  }

  // walkable outline glow: stroke edges of floor rectangles lightly
  ctx.strokeStyle = 'rgba(255, 223, 170, 0.16)';
  ctx.lineWidth = 1.5;
  for (const r of WALKABLE_RECTS) {
    ctx.strokeRect(px(r.x1) + 1, pz(r.z1) + 1, (r.x2 - r.x1) * sx - 2, (r.z2 - r.z1) * sz - 2);
  }

  // crates
  for (const cr of CRATES) {
    const x = px(cr.x - cr.sx);
    const y = pz(cr.z - cr.sz);
    const w = cr.sx * 2 * sx;
    const h = cr.sz * 2 * sz;
    ctx.fillStyle = cr.style === 'metal' ? '#3d4745' : '#4a3a29';
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.strokeStyle = 'rgba(255, 213, 150, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  }

  // mid door line
  const doorY = pz(6);
  ctx.strokeStyle = 'rgba(255, 188, 92, 0.8)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(px(-6.4), doorY);
  ctx.lineTo(px(-3.2), doorY);
  ctx.moveTo(px(3.2), doorY);
  ctx.lineTo(px(6.4), doorY);
  ctx.stroke();

  // callout letters
  const label = (text: string, x: number, z: number, color: string, size: number): void => {
    ctx.font = `900 ${size}px "Arial Black", "DejaVu Sans", "Liberation Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(12, 10, 8, 0.75)';
    ctx.strokeText(text, px(x), pz(z));
    ctx.fillStyle = color;
    ctx.fillText(text, px(x), pz(z));
  };
  label('A', -38, -35, '#ffb35c', 40);
  label('B', -38, 36, '#ffb35c', 40);
  label('T', 52, 3, '#ffb35c', 24);
  label('CT', -44, 1, '#8bc4ff', 20);
  label('MID', 0, 14, 'rgba(255,244,220,0.62)', 14);
  label('LONG', 8, -38, 'rgba(255,244,220,0.55)', 13);
  label('TUN', 20, 35, 'rgba(255,244,220,0.5)', 13);

  // border frame
  ctx.strokeStyle = 'rgba(255, 191, 107, 0.32)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, MAP_W - 4, MAP_H - 4);

  staticMapCache = c;
  return c;
}

interface Props {
  snapshot: HudSnapshot;
}

export function Minimap({ snapshot }: Props): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const staticMap = useMemo(() => buildStaticMap(), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cssW = canvas.clientWidth || 236;
    const cssH = (cssW * MAP_H) / MAP_W;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const bw = Math.round(cssW * dpr);
    const bh = Math.round(cssH * dpr);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    const ctx = canvas.getContext('2d')!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(staticMap, 0, 0, cssW, cssH);

    const sx = cssW / (WORLD.maxX - WORLD.minX);
    const sz = cssH / (WORLD.maxZ - WORLD.minZ);
    const X = (x: number): number => (x - WORLD.minX) * sx;
    const Z = (z: number): number => (z - WORLD.minZ) * sz;

    const teamColor = snapshot.team === 'CT' ? '#5db4ff' : '#ffb054';
    const active = snapshot.players.find((p) => p.id === snapshot.activeActorId) ?? null;
    const showSelf = !!active && active.alive;

    // --- C4 marker ---------------------------------------------------------
    const bomb = snapshot.bomb;
    if (bomb.state !== 'none' && bomb.state !== 'exploded' && bomb.state !== 'defused') {
      const t = snapshot.now;
      const planted = bomb.state === 'planted';
      const pulse = 0.5 + 0.5 * Math.sin(t * (planted ? 8 : 3.2));
      const bx = X(bomb.x);
      const bz = Z(bomb.z);
      ctx.save();
      if (planted) {
        ctx.strokeStyle = `rgba(255, 65, 48, ${0.35 + pulse * 0.55})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bx, bz, 9 + pulse * 6, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.translate(bx, bz);
      ctx.rotate(Math.PI / 4);
      const s = 4.6 + (planted ? pulse * 1.0 : 0);
      ctx.fillStyle = planted ? '#ff4b3a' : '#ffd24a';
      ctx.shadowColor = planted ? '#ff4b3a' : '#ffd24a';
      ctx.shadowBlur = 10;
      ctx.fillRect(-s, -s, s * 2, s * 2);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#1a1208';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(-s, -s, s * 2, s * 2);
      ctx.restore();
      if (planted) {
        ctx.fillStyle = '#ffd7a0';
        ctx.font = '700 8px "Arial Narrow", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('C4', bx, bz - 13);
      }
    }

    // --- helper to draw an arrow marker -----------------------------------
    const drawMarker = (p: PlayerSummary, color: string, radius: number, isSelf: boolean): void => {
      const px = X(p.x);
      const pz = Z(p.z);
      // world forward = (-sin yaw, -cos yaw); canvas x = world x, canvas y = world z
      const angle = Math.atan2(-Math.cos(p.yaw), -Math.sin(p.yaw));
      ctx.save();
      ctx.translate(px, pz);
      // rotating view cone for the player / spectated teammate
      if (isSelf) {
        ctx.save();
        ctx.rotate(angle);
        const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, 46);
        grad.addColorStop(0, 'rgba(255,255,255,0.30)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 46, -0.62, 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.32)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(Math.cos(-0.62) * 46, Math.sin(-0.62) * 46);
        ctx.moveTo(0, 0); ctx.lineTo(Math.cos(0.62) * 46, Math.sin(0.62) * 46);
        ctx.stroke();
        ctx.restore();
      }
      ctx.rotate(angle);
      if (isSelf) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;
      }
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(radius * 1.7, 0);
      ctx.lineTo(-radius, radius * 1.0);
      ctx.lineTo(-radius * 0.45, 0);
      ctx.lineTo(-radius, -radius * 1.0);
      ctx.closePath();
      ctx.fill();
      if (isSelf) {
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.restore();
    };

    // --- teammates ---------------------------------------------------------
    for (const p of snapshot.players) {
      if (!p.alive || p.team !== snapshot.team) continue;
      if (showSelf && p.id === active!.id) continue;
      drawMarker(p, teamColor, 4.2, false);
    }

    // --- spotted enemies ---------------------------------------------------
    for (const p of snapshot.players) {
      if (!p.alive || p.team === snapshot.team || !p.spotted) continue;
      const px = X(p.x);
      const pz = Z(p.z);
      const pulse = 0.5 + 0.5 * Math.sin(snapshot.now * 7 + p.id);
      ctx.strokeStyle = `rgba(255, 74, 62, ${0.35 + pulse * 0.45})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(px, pz, 7.5 + pulse * 2.5, 0, Math.PI * 2);
      ctx.stroke();
      drawMarker(p, '#ff4a3e', 4.4, false);
    }

    // --- self / active -----------------------------------------------------
    if (showSelf && active) {
      const sc = active.team === 'CT' ? '#8fd0ff' : '#ffc274';
      drawMarker(active, '#f8f5ee', 5.6, true);
      // small team-coloured core in the centre
      const px = X(active.x);
      const pz = Z(active.z);
      ctx.fillStyle = sc;
      ctx.beginPath();
      ctx.arc(px, pz, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [snapshot, staticMap]);

  return (
    <canvas
      ref={canvasRef}
      className="minimap-canvas"
      aria-label="Dust2 战术小地图"
    />
  );
}

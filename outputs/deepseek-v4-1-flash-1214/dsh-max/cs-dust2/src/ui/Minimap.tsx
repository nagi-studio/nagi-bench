import React, { useEffect, useMemo, useRef } from 'react';
import { Dust2Map } from '../game/map/Dust2Map';
import { MAP_LABELS, PLANT_ZONES, ZONE_INFO } from '../game/map/dust2Data';
import type { HudSnapshot, Team } from '../game/types';

const PX = 5;

function buildBaseCanvas(map: Dust2Map, w: number, h: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0c0e11';
  ctx.fillRect(0, 0, w, h);

  // subtle dot grid backdrop
  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  for (let y = 0; y < h; y += PX * 4) {
    for (let x = 0; x < w; x += PX * 4) ctx.fillRect(x, y, 1.2, 1.2);
  }

  // Wall cells adjacent to walkable floor -> dark outline block layer
  for (let iz = 0; iz < map.H; iz++) {
    for (let ix = 0; ix < map.W; ix++) {
      const id = ix + iz * map.W;
      if (map.floor[id]) continue;
      const adj =
        map.isFloorCell(ix + 1, iz) || map.isFloorCell(ix - 1, iz) || map.isFloorCell(ix, iz + 1) || map.isFloorCell(ix, iz - 1);
      if (!adj) continue;
      ctx.fillStyle = '#33271a';
      ctx.fillRect(ix * PX, iz * PX, PX, PX);
    }
  }

  // Walkable cells colored by zone
  for (let iz = 0; iz < map.H; iz++) {
    for (let ix = 0; ix < map.W; ix++) {
      const id = ix + iz * map.W;
      if (!map.floor[id]) continue;
      const zone = map.zoneGrid[id];
      ctx.fillStyle = zone ? ZONE_INFO[zone].radarColor : '#b39060';
      ctx.fillRect(ix * PX, iz * PX, PX + 0.4, PX + 0.4);
      if ((ix + iz) % 2 === 0) {
        ctx.fillStyle = 'rgba(40, 26, 12, 0.055)';
        ctx.fillRect(ix * PX, iz * PX, PX, PX);
      }
    }
  }

  // Soft highlight along top edges for a bit of depth
  ctx.strokeStyle = 'rgba(255, 240, 205, 0.18)';
  ctx.lineWidth = 1;
  for (let iz = 0; iz < map.H; iz++) {
    for (let ix = 0; ix < map.W; ix++) {
      if (!map.isFloorCell(ix, iz)) continue;
      if (!map.isFloorCell(ix, iz - 1)) {
        ctx.beginPath();
        ctx.moveTo(ix * PX, iz * PX + 0.5);
        ctx.lineTo((ix + 1) * PX, iz * PX + 0.5);
        ctx.stroke();
      }
    }
  }

  // Boundary ink lines
  ctx.strokeStyle = '#21180f';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'square';
  for (let iz = 0; iz < map.H; iz++) {
    for (let ix = 0; ix < map.W; ix++) {
      if (!map.isFloorCell(ix, iz)) continue;
      const x = ix * PX;
      const y = iz * PX;
      ctx.beginPath();
      if (!map.isFloorCell(ix, iz - 1)) {
        ctx.moveTo(x, y);
        ctx.lineTo(x + PX, y);
      }
      if (!map.isFloorCell(ix, iz + 1)) {
        ctx.moveTo(x, y + PX);
        ctx.lineTo(x + PX, y + PX);
      }
      if (!map.isFloorCell(ix - 1, iz)) {
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + PX);
      }
      if (!map.isFloorCell(ix + 1, iz)) {
        ctx.moveTo(x + PX, y);
        ctx.lineTo(x + PX, y + PX);
      }
      ctx.stroke();
    }
  }

  const tx = (wx: number) => ((wx - map.minX) / map.W) * w;
  const tz = (wz: number) => ((wz - map.minZ) / map.H) * h;

  // Bombsite plant-zone markers (dashed)
  (['A', 'B'] as const).forEach((site) => {
    const pz = PLANT_ZONES[site];
    const x0 = tx(pz.x0);
    const y0 = tz(pz.z0);
    const rw = tx(pz.x1) - x0;
    const rh = tz(pz.z1) - y0;
    ctx.fillStyle = 'rgba(255, 132, 40, 0.10)';
    ctx.fillRect(x0, y0, rw, rh);
    ctx.strokeStyle = 'rgba(255, 170, 70, 0.8)';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([7, 5]);
    ctx.strokeRect(x0, y0, rw, rh);
    ctx.setLineDash([]);
  });

  // Labels
  for (const label of MAP_LABELS) {
    const x = tx(label.x);
    const y = tz(label.z);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (label.size === 'big') {
      ctx.font = `900 ${PX * 7.2}px "Arial Black", Impact, "Segoe UI", sans-serif`;
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255, 238, 205, 0.42)';
      ctx.strokeText(label.text, x, y + 2);
      ctx.fillStyle = 'rgba(122, 30, 14, 0.78)';
      ctx.fillText(label.text, x, y + 2);
    } else {
      ctx.font = `800 ${PX * 3.15}px "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif`;
      ctx.lineWidth = 4;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(22, 14, 8, 0.92)';
      ctx.strokeText(label.text, x, y);
      ctx.fillStyle = 'rgba(255, 247, 230, 0.96)';
      ctx.fillText(label.text, x, y);
    }
  }
  return canvas;
}

const TEAM_RADAR: Record<Team, string> = { T: '#ffb347', CT: '#56c8ff' };

export const Minimap: React.FC<{ snapshot: HudSnapshot; size?: number }> = ({ snapshot, size = 214 }) => {
  const map = useMemo(() => new Dust2Map(), []);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const baseRef = useRef<HTMLCanvasElement | null>(null);
  const w = map.W * PX;
  const h = map.H * PX;
  const cssH = (size * map.H) / map.W;

  useEffect(() => {
    if (!baseRef.current) baseRef.current = buildBaseCanvas(map, w, h);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(baseRef.current, 0, 0);

    const tx = (x: number) => ((x - map.minX) / map.W) * w;
    const tz = (z: number) => ((z - map.minZ) / map.H) * h;
    const teamColor = TEAM_RADAR[snapshot.player.team];
    const radar = snapshot.radar;
    const now = performance.now() / 1000;

    // --- Self FOV cone (only while alive) -----------------------------------
    if (radar.self.alive) {
      const sx = tx(radar.self.x);
      const sy = tz(radar.self.z);
      const fx = -Math.sin(radar.self.yaw);
      const fz = -Math.cos(radar.self.yaw);
      const angle = Math.atan2(fx, -fz);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(angle);
      const cone = ctx.createRadialGradient(0, 0, 4, 0, 0, 56);
      cone.addColorStop(0, 'rgba(255,255,255,0.24)');
      cone.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 56, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // --- Teammates -----------------------------------------------------------
    for (const m of radar.mates) {
      const x = tx(m.x);
      const y = tz(m.z);
      ctx.beginPath();
      ctx.arc(x, y, 6.4, 0, Math.PI * 2);
      ctx.fillStyle = '#111418';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 4.8, 0, Math.PI * 2);
      ctx.fillStyle = teamColor;
      ctx.fill();
      if (m.hasBomb) {
        ctx.beginPath();
        ctx.arc(x, y, 9.5, 0, Math.PI * 2);
        ctx.strokeStyle = '#ff7a33';
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }
    }

    // --- Spotted enemies -----------------------------------------------------
    for (const e of radar.enemies) {
      const x = tx(e.x);
      const y = tz(e.z);
      const pulse = 8.4 + Math.sin(now * 9) * 1.2;
      ctx.beginPath();
      ctx.arc(x, y, pulse, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 72, 60, 0.22)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 6.2, 0, Math.PI * 2);
      ctx.fillStyle = '#101214';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 4.6, 0, Math.PI * 2);
      ctx.fillStyle = '#ff4f43';
      ctx.fill();
    }

    // --- C4 marker -----------------------------------------------------------
    const c4 = radar.c4;
    if (c4.status === 'carried' || c4.status === 'dropped' || c4.status === 'planted') {
      const cx = tx(c4.x);
      const cy = tz(c4.z);
      const urgent = c4.planted ? 0.65 + 0.35 * Math.sin(now * 10) : 0.6 + 0.4 * Math.sin(now * 5);
      if (c4.planted || c4.dropped) {
        const ringR = c4.planted ? 12 + ((now * 22) % 14) : 10;
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 116, 48, ${c4.planted ? 0.65 * (1 - ((now * 22) % 14) / 14) : 0.45})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      const s = c4.carried ? 5.2 : 6.2;
      ctx.fillStyle = '#1a130d';
      ctx.fillRect(-s - 2, -s - 2, s * 2 + 4, s * 2 + 4);
      ctx.fillStyle = `rgba(255, 136, 48, ${urgent})`;
      ctx.fillRect(-s, -s, s * 2, s * 2);
      ctx.fillStyle = '#2a170b';
      ctx.fillRect(-s * 0.42, -s * 0.42, s * 0.84, s * 0.84);
      ctx.restore();
      if (c4.planted || c4.dropped) {
        ctx.font = '700 12px "Arial Black", Arial, sans-serif';
        ctx.textAlign = 'left';
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(12, 8, 5, 0.9)';
        ctx.strokeText('C4', cx + 10, cy - 7);
        ctx.fillStyle = '#ffd08a';
        ctx.fillText('C4', cx + 10, cy - 7);
      }
    }

    // --- Self arrow ----------------------------------------------------------
    const sx = tx(radar.self.x);
    const sy = tz(radar.self.z);
    if (radar.self.alive) {
      const fx = -Math.sin(radar.self.yaw);
      const fz = -Math.cos(radar.self.yaw);
      const angle = Math.atan2(fx, -fz);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(angle);
      // glow
      ctx.shadowColor = teamColor;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(0, -12.5);
      ctx.lineTo(8.2, 8.4);
      ctx.lineTo(0, 4.8);
      ctx.lineTo(-8.2, 8.4);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = teamColor;
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.strokeStyle = '#d7d7d7';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-7, -7);
      ctx.lineTo(7, 7);
      ctx.moveTo(7, -7);
      ctx.lineTo(-7, 7);
      ctx.stroke();
      ctx.restore();
    }

    // Subtle inner border vignette
    const vg = ctx.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0, 'rgba(0,0,0,0.18)');
    vg.addColorStop(0.18, 'rgba(0,0,0,0)');
    vg.addColorStop(0.85, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.24)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);
  }, [snapshot, map, w, h]);

  return (
    <canvas
      ref={canvasRef}
      width={w}
      height={h}
      className="minimap-canvas"
      style={{ width: `${size}px`, height: `${cssH}px` }}
      aria-label="Dust2 小地图"
    />
  );
};

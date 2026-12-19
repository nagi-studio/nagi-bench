import React, { useEffect, useMemo, useRef } from 'react';
import { createDust2MapData } from '../engine/map/dust2Data';
import type { HudSnapshot } from '../types/game';

interface MinimapProps {
  hud: HudSnapshot;
}

const SIZE = 196;
const MAP_MIN_X = -43;
const MAP_MAX_X = 45;
const MAP_MIN_Z = -47;
const MAP_MAX_Z = 41;

function worldToCanvas(wx: number, wz: number): [number, number] {
  const pad = 10;
  const usable = SIZE - pad * 2;
  const nx = (wx - MAP_MIN_X) / (MAP_MAX_X - MAP_MIN_X);
  const nz = (wz - MAP_MIN_Z) / (MAP_MAX_Z - MAP_MIN_Z);
  return [pad + nx * usable, pad + nz * usable];
}

export const Minimap: React.FC<MinimapProps> = ({ hud }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Pre-render static Dust2 floorplan onto an offscreen canvas once
  const bgCanvas = useMemo(() => {
    const off = document.createElement('canvas');
    off.width = SIZE * 2;
    off.height = SIZE * 2;
    const ctx = off.getContext('2d');
    if (!ctx) return null;
    ctx.scale(2, 2);

    ctx.fillStyle = '#0e141b';
    ctx.fillRect(0, 0, SIZE, SIZE);

    const mapData = createDust2MapData();
    const scaleX = (SIZE - 20) / (MAP_MAX_X - MAP_MIN_X);
    const scaleZ = (SIZE - 20) / (MAP_MAX_Z - MAP_MIN_Z);

    const drawRect = (minX: number, minZ: number, maxX: number, maxZ: number, fill: string) => {
      const [x0, z0] = worldToCanvas(minX, minZ);
      ctx.fillStyle = fill;
      ctx.fillRect(x0, z0, (maxX - minX) * scaleX, (maxZ - minZ) * scaleZ);
    };

    // Walkable floors
    for (const b of mapData.boxes) {
      if (b.id === 'bedrock') continue;
      const h = b.maxY - b.minY;
      if (b.material === 'sand_floor' || b.material === 'dark_stone' || b.material === 'pit_floor') {
        if (h > 3.5 && b.minY >= 0) continue; // skip ceilings/walls
        if (b.minY > 3.5) continue; // skip roofs
        const color =
          b.material === 'pit_floor'
            ? '#333b42'
            : b.material === 'dark_stone'
              ? '#3d3c39'
              : '#564d3e';
        drawRect(b.minX, b.minZ, b.maxX, b.maxZ, color);
      } else if (b.id === 'deck_catwalk' || b.id === 'deck_a_short' || b.id === 'deck_a_site' || b.id === 'floor_b_plat') {
        drawRect(b.minX, b.minZ, b.maxX, b.maxZ, '#6d614d');
      }
    }

    // Ramps
    for (const r of mapData.ramps) {
      drawRect(r.minX, r.minZ, r.maxX, r.maxZ, '#6a5d48');
    }

    // Walls & Crates (only solid obstacles at player height)
    for (const b of mapData.boxes) {
      if (b.id === 'bedrock' || b.blocksMovement === false) continue;
      if (b.minY > 3.2) continue; // ignore lintels/roofs so corridors stay visible
      const h = b.maxY - b.minY;
      if (
        b.id.startsWith('floor_') ||
        b.id.startsWith('deck_') ||
        b.id === 'b_win_sill' ||
        b.id === 'pit_west_lip'
      ) {
        continue;
      }
      if (h < 0.8) continue;

      if (b.material === 'door_wood') {
        const cx = (b.minX + b.maxX) * 0.5;
        const cz = (b.minZ + b.maxZ) * 0.5;
        const [px, pz] = worldToCanvas(cx, cz);
        ctx.save();
        ctx.translate(px, pz);
        ctx.rotate(-(b.yaw ?? 0));
        ctx.fillStyle = '#b47438';
        ctx.fillRect(
          -((b.maxX - b.minX) * scaleX) / 2,
          -((b.maxZ - b.minZ) * scaleZ) / 2,
          (b.maxX - b.minX) * scaleX,
          (b.maxZ - b.minZ) * scaleZ
        );
        ctx.restore();
      } else if (b.material === 'crate_wood' || b.material === 'crate_metal') {
        drawRect(
          b.minX,
          b.minZ,
          b.maxX,
          b.maxZ,
          b.material === 'crate_metal' ? '#32637c' : '#8e6539'
        );
      } else {
        drawRect(b.minX, b.minZ, b.maxX, b.maxZ, '#19212b');
      }
    }

    // Plant Zones A & B
    for (const pz of mapData.plantZones) {
      const [x0, z0] = worldToCanvas(pz.minX, pz.minZ);
      const w = (pz.maxX - pz.minX) * scaleX;
      const d = (pz.maxZ - pz.minZ) * scaleZ;
      ctx.fillStyle = 'rgba(220, 65, 50, 0.25)';
      ctx.fillRect(x0, z0, w, d);
      ctx.strokeStyle = 'rgba(235, 90, 65, 0.85)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x0, z0, w, d);
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pz.site, x0 + w / 2, z0 + d / 2);
    }

    return off;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, SIZE * 2, SIZE * 2);
    ctx.save();
    ctx.scale(2, 2);

    if (bgCanvas) {
      ctx.drawImage(bgCanvas, 0, 0, SIZE, SIZE);
    }

    // Draw C4 if visible on radar
    if (hud.c4.visibleOnRadar) {
      const [cx, cz] = worldToCanvas(hud.c4.x, hud.c4.z);
      if (hud.c4.state === 'planted') {
        ctx.beginPath();
        ctx.arc(cx, cz, 7, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.fillStyle = hud.c4.state === 'planted' ? '#ef4444' : '#facc15';
      ctx.fillRect(cx - 3.5, cz - 3.5, 7, 7);
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 1;
      ctx.strokeRect(cx - 3.5, cz - 3.5, 7, 7);
    }

    // Draw actors
    for (const m of hud.minimapActors) {
      if (!m.spotted && m.team !== hud.playerTeam) continue;
      const [px, pz] = worldToCanvas(m.x, m.z);

      if (!m.alive) {
        if (m.team === hud.playerTeam) {
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(px - 3, pz - 3);
          ctx.lineTo(px + 3, pz + 3);
          ctx.moveTo(px + 3, pz - 3);
          ctx.lineTo(px - 3, pz + 3);
          ctx.stroke();
        }
        continue;
      }

      const fwdX = -Math.sin(m.yaw);
      const fwdZ = -Math.cos(m.yaw);
      const angle = Math.atan2(fwdZ, fwdX);

      if (m.isViewed) {
        // Draw FOV cone for viewed player
        ctx.save();
        ctx.translate(px, pz);
        ctx.rotate(angle);
        const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, 26);
        grad.addColorStop(0, 'rgba(74, 222, 128, 0.45)');
        grad.addColorStop(1, 'rgba(74, 222, 128, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 26, -0.52, 0.52);
        ctx.closePath();
        ctx.fill();

        // Player arrow
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.moveTo(6, 0);
        ctx.lineTo(-4, -3.8);
        ctx.lineTo(-2.5, 0);
        ctx.lineTo(-4, 3.8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else if (m.team === hud.playerTeam) {
        ctx.save();
        ctx.translate(px, pz);
        ctx.rotate(angle);
        ctx.fillStyle = m.team === 'CT' ? '#38bdf8' : '#fbbf24';
        ctx.beginPath();
        ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1;
        ctx.stroke();
        // Facing nose
        ctx.fillRect(2.5, -1, 3, 2);
        ctx.restore();
      } else {
        // Spotted Enemy
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(px, pz, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fecaca';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    ctx.restore();
  }, [bgCanvas, hud]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 14,
        left: 14,
        width: SIZE,
        background: 'rgba(10, 15, 22, 0.84)',
        border: '1px solid rgba(148, 163, 184, 0.25)',
        borderRadius: 8,
        overflow: 'hidden',
        boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
      }}
    >
      <canvas
        ref={canvasRef}
        width={SIZE * 2}
        height={SIZE * 2}
        style={{ width: SIZE, height: SIZE, display: 'block' }}
      />
      <div
        style={{
          padding: '4px 8px',
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.03em',
          color: '#cbd5e1',
          background: 'rgba(15, 23, 42, 0.92)',
          borderTop: '1px solid rgba(148, 163, 184, 0.16)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span>{hud.currentAreaName}</span>
        <span style={{ color: '#94a3b8', fontSize: 10 }}>DE_DUST2</span>
      </div>
    </div>
  );
};

import { useEffect, useRef } from 'react';
import type { GameSnapshot } from '../game/types';

const WALLS: Array<[number, number, number, number]> = [
  [-44, -40, 88, 1], [-44, 40, 88, 1], [-44, 0, 1, 80], [44, 0, 1, 80],
  [-12, 15, 1, 14], [-12, 34, 1, 12], [12, 15, 1, 14], [12, 34, 1, 12],
  [-5, 13.5, 1, 17], [5, 13.5, 1, 17], [-5, -0.5, 1, 7], [5, -0.5, 1, 7],
  [-5, -18, 1, 12], [5, -18, 1, 12], [-5, -24, 1, 6], [5, -24, 1, 6],
  [18, -10.2, 26, 1], [18, -2.8, 26, 1], [6, -6.5, 1, 7.5],
  [21, -15.5, 8, 1], [31.5, -15.5, 1, 1], [42.5, -15.5, 3, 1],
  [15, -31.8, 6, 1], [34.5, -31.8, 19, 1], [17, -22.5, 1, 18],
  [-14, -22.2, 18, 1], [-14, -12.2, 18, 1], [-33, -9, 22, 1], [-42, -16.5, 1, 15],
  [-22, -24, 1, 6], [-22, -11.5, 1, 3], [-37, -27, 14, 1], [-21, -27, 2, 1],
  [-27, 5.5, 1, 27], [-27, 31, 1, 10], [-40.5, 5.5, 1, 31], [-38.5, 21, 5, 1],
  [-29, 21, 4, 1], [-34, 28, 13, 1], [-20, 24.5, 16, 1], [-40, -13.5, 8, 1], [-27, -13.5, 1, 5],
  [31, 3, 1, 26], [31, 31, 1, 10], [40.5, 5, 1, 32], [23, 28, 18, 1],
  [-5, -34.5, 1, 7], [-5, -26.5, 1, 3], [5, -34.5, 1, 7], [5, -26.5, 1, 3],
  [10, -31, 10, 1], [-10, -31, 10, 1], [-27, -31, 10, 1], [27, -31, 10, 1],
];

export function Minimap({ snapshot }: { snapshot: GameSnapshot }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const width = canvas.width, height = canvas.height;
    const scale = 2.45, ox = 12, oy = 10;
    const px = (x: number) => ox + (x + 44) * scale;
    const py = (z: number) => oy + (z + 40) * scale;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#151814'; ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#252820'; ctx.fillRect(px(-44), py(-40), 88 * scale, 80 * scale);
    ctx.fillStyle = 'rgba(190,78,39,.17)'; ctx.fillRect(px(19), py(-31), 23 * scale, 16 * scale);
    ctx.fillStyle = 'rgba(62,119,160,.17)'; ctx.fillRect(px(-42), py(-26), 20 * scale, 16 * scale);
    ctx.strokeStyle = '#484a3d'; ctx.lineWidth = 1;
    ctx.strokeRect(px(-44), py(-40), 88 * scale, 80 * scale);
    ctx.fillStyle = '#77715b';
    for (const [x, z, w, d] of WALLS) ctx.fillRect(px(x - w / 2), py(z - d / 2), Math.max(1, w * scale), Math.max(1, d * scale));
    ctx.strokeStyle = '#a6814f'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px(-4.1), py(4.2)); ctx.lineTo(px(4.1), py(4.2)); ctx.stroke();
    ctx.font = '700 10px Arial'; ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(224,133,76,.8)'; ctx.fillText('A', px(31), py(-23));
    ctx.fillStyle = 'rgba(104,171,214,.85)'; ctx.fillText('B', px(-33), py(-18));
    ctx.fillStyle = 'rgba(230,220,190,.38)'; ctx.font = '700 8px Arial';
    ctx.fillText('MID', px(0), py(-1)); ctx.fillText('LONG', px(36), py(9));
    ctx.fillText('TUN', px(-34), py(11)); ctx.fillText('T', px(0), py(32)); ctx.fillText('CT', px(0), py(-34));

    for (const actor of snapshot.actors) {
      if (!actor.alive || !actor.visible) continue;
      const isSelf = actor.controlled;
      ctx.save(); ctx.translate(px(actor.x), py(actor.z));
      if (isSelf) {
        ctx.rotate(-actor.yaw);
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(4.5, 5); ctx.lineTo(0, 3); ctx.lineTo(-4.5, 5); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#171914'; ctx.lineWidth = 1.5; ctx.stroke();
      } else {
        ctx.fillStyle = actor.team === snapshot.actors[snapshot.controlledId]?.team ? '#63c7d8' : '#ef6551';
        ctx.beginPath(); ctx.arc(0, 0, 3.1, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#111510'; ctx.lineWidth = 1; ctx.stroke();
      }
      ctx.restore();
      if (actor.hasBomb) { ctx.fillStyle = '#ffc14f'; ctx.fillRect(px(actor.x) + 5, py(actor.z) - 7, 5, 4); }
    }
    if (snapshot.bomb.state === 'dropped' || snapshot.bomb.state === 'planted') {
      const x = px(snapshot.bomb.x), y = py(snapshot.bomb.z);
      ctx.fillStyle = snapshot.bomb.state === 'planted' ? '#ff5c35' : '#ffc14f';
      ctx.fillRect(x - 4, y - 3, 8, 6);
      ctx.strokeStyle = '#fff2c7'; ctx.lineWidth = 1; ctx.strokeRect(x - 4, y - 3, 8, 6);
      if (snapshot.bomb.state === 'planted') {
        ctx.strokeStyle = `rgba(255,92,53,${0.35 + Math.sin(Date.now() / 120) * 0.25})`;
        ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.stroke();
      }
    }
    ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, width - 1, height - 1);
  }, [snapshot]);
  return <canvas ref={ref} width={240} height={212} className="minimap-canvas" aria-label="Dust II minimap" />;
}

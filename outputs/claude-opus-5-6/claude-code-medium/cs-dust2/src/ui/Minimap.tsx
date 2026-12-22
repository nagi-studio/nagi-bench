import { useEffect, useRef } from 'react';
import type { Engine, FrameInfo } from '../game/engine';
import { MAP_D, MAP_W, PLANT, ZONES, type ZoneId } from '../sim/map';

const PX = 2.35;
const PAD = 6;
const W = MAP_W * PX + PAD * 2, H = MAP_D * PX + PAD * 2;
const X = (x: number) => x * PX + PAD;
const TINT: Record<ZoneId, string> = {
  atkSpawn: '#7a5a48', defSpawn: '#3d6670', long: '#6f7478', siteA: '#806c60', mid: '#767a7c',
  gantry: '#8d8f86', tunnel: '#565d62', siteB: '#5b727a', link: '#686e72',
};
const COLOR = { atk: '#ff9a4d', def: '#6fe3f0' };

/** 俯视底图只画一次，动态点位每 50ms 重绘 */
function drawBase(e: Engine): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = W * 2; c.height = H * 2;
  const g = c.getContext('2d')!;
  g.scale(2, 2);
  g.fillStyle = 'rgba(236,230,216,0.9)';
  for (const z of ZONES) g.fillRect(X(z.x0) - 1.4, X(z.z0) - 1.4, (z.x1 - z.x0) * PX + 2.8, (z.z1 - z.z0) * PX + 2.8);
  for (const z of ZONES) { g.fillStyle = TINT[z.id]; g.fillRect(X(z.x0), X(z.z0), (z.x1 - z.x0) * PX, (z.z1 - z.z0) * PX); }
  for (const b of e.sim.world.boxes) {
    if (b.mat === 'ground' || b.mat === 'wall' || b.mat === 'brick' || b.mat === 'roof' || b.y0 > 3) continue;
    const low = b.y1 - Math.max(0, b.y0) < 0.6 || (b.x1 - b.x0) * (b.z1 - b.z0) > 60;
    g.fillStyle = b.mat === 'door' ? '#e2b95a' : low ? 'rgba(236,230,216,0.13)' : 'rgba(24,28,30,0.62)';
    g.fillRect(X(b.x0), X(b.z0), Math.max(1, (b.x1 - b.x0) * PX), Math.max(1, (b.z1 - b.z0) * PX));
  }
  g.font = '900 17px "Arial Black", sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const s of ['A', 'B'] as const) {
    const r = PLANT[s];
    g.fillStyle = s === 'A' ? 'rgba(255,140,80,0.28)' : 'rgba(110,220,235,0.25)';
    g.fillRect(X(r.x0), X(r.z0), (r.x1 - r.x0) * PX, (r.z1 - r.z0) * PX);
    g.fillStyle = '#fff6e6';
    g.fillText(s, X((r.x0 + r.x1) / 2), X((r.z0 + r.z1) / 2));
  }
  return c;
}

export function Minimap({ engine }: { engine: Engine }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const base = drawBase(engine);
    const g = ref.current!.getContext('2d')!;
    let wait = 0;
    return engine.onFrame((f: FrameInfo) => {
      wait -= f.dt;
      if (wait > 0) return;
      wait = 0.05;
      const { sim, view } = f;
      g.setTransform(2, 0, 0, 2, 0, 0);
      g.clearRect(0, 0, W, H);
      g.drawImage(base, 0, 0, W, H);
      const b = sim.bomb;
      const all = sim.config.spectate;
      for (const a of sim.actors) {
        const mate = a.team === view.team;
        if (!a.alive) {
          if (!mate && !all) continue;
          g.strokeStyle = COLOR[a.team]; g.globalAlpha = 0.55; g.lineWidth = 1.5;
          const x = X(a.pos.x), y = X(a.pos.z);
          g.beginPath(); g.moveTo(x - 3, y - 3); g.lineTo(x + 3, y + 3); g.moveTo(x + 3, y - 3); g.lineTo(x - 3, y + 3); g.stroke();
          g.globalAlpha = 1;
          continue;
        }
        let px = a.pos.x, pz = a.pos.z, alpha = 1;
        if (!mate && !all) {
          // 仅显示被己方任一队员看见的敌人；丢失视野后停在最后位置并淡出
          const i = sim.brains[view.team].intel.get(a.id);
          const age = i ? sim.time - i.time : 99;
          if (!i || age > 2.5) continue;
          if (age > 0.3) { px = i.pos.x; pz = i.pos.z; alpha = 1 - (age - 0.3) / 2.2; }
        }
        g.globalAlpha = alpha;
        const x = X(px), y = X(pz);
        if (mate || all) {
          g.save(); g.translate(x, y); g.rotate(-a.yaw);
          if (a === view) {
            const s = g.createLinearGradient(0, 0, 0, -26);
            s.addColorStop(0, 'rgba(255,255,255,0.45)'); s.addColorStop(1, 'rgba(255,255,255,0)');
            g.fillStyle = s; g.beginPath(); g.moveTo(0, 0); g.lineTo(-16, -26); g.lineTo(16, -26); g.fill();
          }
          g.fillStyle = a === view ? '#ffffff' : COLOR[a.team];
          g.strokeStyle = '#14181a'; g.lineWidth = 1;
          g.beginPath(); g.moveTo(0, -5.8); g.lineTo(4.2, 4.2); g.lineTo(0, 2.2); g.lineTo(-4.2, 4.2); g.closePath(); g.fill(); g.stroke();
          g.restore();
        } else {
          g.fillStyle = '#ff3b4e'; g.strokeStyle = '#fff'; g.lineWidth = 1.2;
          g.beginPath(); g.arc(x, y, 3.8, 0, 7); g.fill(); g.stroke();
        }
        g.globalAlpha = 1;
      }
      // 攻方始终知道 C4 位置；守方只在 C4 掉落或安放后可见
      const show = b.status === 'planted' || b.status === 'defused' || b.status === 'dropped' || (b.status === 'carried' && (view.team === 'atk' || all));
      if (show) {
        const x = X(b.pos.x), y = X(b.pos.z);
        if (b.status === 'planted') {
          const p = (sim.time * 1.6) % 1;
          g.strokeStyle = `rgba(255,70,60,${1 - p})`; g.lineWidth = 2;
          g.beginPath(); g.arc(x, y, 4 + p * 11, 0, 7); g.stroke();
        }
        g.fillStyle = b.status === 'planted' ? '#ff4a3d' : b.status === 'defused' ? '#7dffb0' : '#ffd23f';
        g.strokeStyle = '#14181a'; g.lineWidth = 1;
        const o = b.status === 'carried' ? 5 : 0;
        g.fillRect(x - 3.5 + o, y - 2.5 + o, 7, 5); g.strokeRect(x - 3.5 + o, y - 2.5 + o, 7, 5);
      }
    });
  }, [engine]);
  return <canvas ref={ref} className="minimap" width={W * 2} height={H * 2} style={{ width: W, height: H }} />;
}

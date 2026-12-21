import { useEffect, useRef } from 'react';
import type { Game } from '../engine/game';
import { D, W, type Level } from '../map/level';

const COL = { T: '#ff7a55', CT: '#3fd6d4', me: '#ffffff', enemy: '#ff3b3b', bomb: '#ffd23f' };

/** 从关卡瓦片直接画俯视底图：高度决定明度，墙缘描边 */
function paintBase(level: Level, k: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = W * k;
  c.height = D * k;
  const g = c.getContext('2d')!;
  for (let z = 0; z < D; z++)
    for (let x = 0; x < W; x++) {
      const t = level.tile(x, z)!;
      if (t.solid) continue;
      const v = Math.round(92 + t.h * 24 - (t.ceil ? 26 : 0));
      g.fillStyle = `rgb(${v},${v + 14},${v + 20})`;
      g.fillRect(x * k, z * k, k + 0.5, k + 0.5);
    }
  g.fillStyle = 'rgba(12,28,34,0.55)';
  for (const b of level.boxes) if (b.kind === 'prop') g.fillRect(b.min[0] * k, b.min[2] * k, (b.max[0] - b.min[0]) * k, (b.max[2] - b.min[2]) * k);
  // 描边
  g.strokeStyle = 'rgba(243,239,230,0.85)';
  g.lineWidth = 1.6;
  g.beginPath();
  const solid = (x: number, z: number) => level.tile(x, z)?.solid ?? true;
  for (let z = 0; z < D; z++)
    for (let x = 0; x < W; x++) {
      if (solid(x, z)) continue;
      if (solid(x - 1, z)) { g.moveTo(x * k, z * k); g.lineTo(x * k, (z + 1) * k); }
      if (solid(x + 1, z)) { g.moveTo((x + 1) * k, z * k); g.lineTo((x + 1) * k, (z + 1) * k); }
      if (solid(x, z - 1)) { g.moveTo(x * k, z * k); g.lineTo((x + 1) * k, z * k); }
      if (solid(x, z + 1)) { g.moveTo(x * k, (z + 1) * k); g.lineTo((x + 1) * k, (z + 1) * k); }
    }
  g.stroke();
  for (const id of ['A', 'B'] as const) {
    const r = level.sites[id];
    g.fillStyle = 'rgba(255,122,85,0.22)';
    g.fillRect(r.x0 * k, r.z0 * k, (r.x1 - r.x0) * k, (r.z1 - r.z0) * k);
    g.strokeStyle = 'rgba(255,150,115,0.9)';
    g.setLineDash([5, 4]);
    g.strokeRect(r.x0 * k, r.z0 * k, (r.x1 - r.x0) * k, (r.z1 - r.z0) * k);
    g.setLineDash([]);
    g.fillStyle = '#ffe9df';
    g.font = `800 ${8 * k}px Arial, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(id, ((r.x0 + r.x1) / 2) * k, ((r.z0 + r.z1) / 2) * k);
  }
  return c;
}

export function Minimap({ game }: { game: Game }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const g = cv.getContext('2d')!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cw = cv.clientWidth;
    const k = (cw * dpr) / W;
    cv.width = Math.round(W * k);
    cv.height = Math.round(D * k);
    const base = paintBase(game.sim.level, 4);
    let raf = 0;
    let n = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (n++ % 2) return;
      const { sim, viewState } = game;
      const me = sim.actors[sim.controlledId];
      if (!me) return;
      g.clearRect(0, 0, cv.width, cv.height);
      g.drawImage(base, 0, 0, cv.width, cv.height);
      const s = dpr;
      // 视野扇形
      const v = sim.actors[viewState.viewId] ?? me;
      const yawOf = (id: number) => (id === viewState.viewId && viewState.yaw !== null ? viewState.yaw : sim.actors[id].yaw);
      if (v.alive) {
        const a = -Math.PI / 2 - yawOf(v.id);
        const x = v.pos.x * k;
        const y = v.pos.z * k;
        const r = 26 * s;
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, 'rgba(255,255,255,0.4)');
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr;
        g.beginPath();
        g.moveTo(x, y);
        g.arc(x, y, r, a - 0.68, a + 0.68);
        g.fill();
      }
      const b = sim.bomb;
      const showBomb =
        b.mode === 'planted' || b.mode === 'defused' ||
        (b.mode === 'dropped' && (me.team === 'T' || sim.actors.some((a) => a.team === 'CT' && a.alive && sim.world.clear(sim.eye(a), { x: b.pos.x, y: b.pos.y + 0.3, z: b.pos.z }))));
      for (const a of sim.actors) {
        const mate = a.team === me.team;
        const x = a.pos.x * k;
        const y = a.pos.z * k;
        if (!a.alive) {
          if (!mate) continue;
          g.strokeStyle = COL[a.team];
          g.globalAlpha = 0.6;
          g.lineWidth = 1.6 * s;
          g.beginPath();
          g.moveTo(x - 3 * s, y - 3 * s);
          g.lineTo(x + 3 * s, y + 3 * s);
          g.moveTo(x + 3 * s, y - 3 * s);
          g.lineTo(x - 3 * s, y + 3 * s);
          g.stroke();
          g.globalAlpha = 1;
          continue;
        }
        if (!mate) {
          // 只有己方看见过的敌人才上图，随时间淡出
          const left = a.spottedUntil - sim.time;
          if (left <= 0) continue;
          g.globalAlpha = Math.min(1, left * 1.6);
          g.fillStyle = COL.enemy;
          g.beginPath();
          g.moveTo(x, y - 5 * s);
          g.lineTo(x + 5 * s, y);
          g.lineTo(x, y + 5 * s);
          g.lineTo(x - 5 * s, y);
          g.fill();
          g.globalAlpha = 1;
          continue;
        }
        const self = a.id === v.id;
        g.save();
        g.translate(x, y);
        g.rotate(-yawOf(a.id));
        const q = (self ? 6 : 4.6) * s;
        g.fillStyle = self ? COL.me : COL[a.team];
        g.strokeStyle = '#0c1c22';
        g.lineWidth = 1.4 * s;
        g.beginPath();
        g.moveTo(0, -q * 1.25);
        g.lineTo(q * 0.85, q * 0.8);
        g.lineTo(0, q * 0.35);
        g.lineTo(-q * 0.85, q * 0.8);
        g.closePath();
        g.stroke();
        g.fill();
        g.restore();
        if (a.hasBomb) {
          g.fillStyle = COL.bomb;
          g.fillRect(x + 4 * s, y - 7 * s, 5 * s, 5 * s);
        }
      }
      if (showBomb) {
        const x = b.pos.x * k;
        const y = b.pos.z * k;
        const pulse = b.mode === 'planted' ? 0.5 + 0.5 * Math.sin(performance.now() / 120) : 0.4;
        if (b.mode !== 'defused') {
          g.strokeStyle = `rgba(255,90,60,${pulse})`;
          g.lineWidth = 2 * s;
          g.beginPath();
          g.arc(x, y, (6 + pulse * 5) * s, 0, 7);
          g.stroke();
        }
        g.fillStyle = b.mode === 'defused' ? COL.CT : COL.bomb;
        g.strokeStyle = '#0c1c22';
        g.lineWidth = 1.4 * s;
        g.fillRect(x - 4 * s, y - 3 * s, 8 * s, 6 * s);
        g.strokeRect(x - 4 * s, y - 3 * s, 8 * s, 6 * s);
      }
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [game]);
  return <canvas ref={ref} className="minimap" aria-label="小地图" />;
}

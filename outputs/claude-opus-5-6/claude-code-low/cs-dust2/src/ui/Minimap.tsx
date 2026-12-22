import { useEffect, useRef } from 'react';
import { BOMB_SITES, MAP_D, MAP_W, ZONES, boxes, floorAt } from '../sim/layout';
import type { Engine } from '../state/engine';

const S = 2.75, W = MAP_W * S, H = MAP_D * S;
const TEAM = { T: '#ff9a4d', CT: '#4fd6c2' };

/** 静态底图：由同一份高度场绘制，只画一次 */
function base(dpr: number) {
  const cv = document.createElement('canvas');
  cv.width = W * dpr; cv.height = H * dpr;
  const c = cv.getContext('2d')!; c.scale(dpr, dpr);
  for (let z = 0; z < MAP_D; z++) for (let x = 0; x < MAP_W; x++) {
    const f = floorAt(x, z);
    if (Number.isNaN(f)) continue;
    const v = 92 + f * 34;
    c.fillStyle = `rgb(${v},${v + 4},${v + 12})`; c.fillRect(x * S, z * S, S + 0.4, S + 0.4);
    c.fillStyle = 'rgba(255,240,215,0.75)'; // 墙沿描边
    if (Number.isNaN(floorAt(x - 1, z))) c.fillRect(x * S, z * S, 0.8, S);
    if (Number.isNaN(floorAt(x + 1, z))) c.fillRect((x + 1) * S - 0.8, z * S, 0.8, S);
    if (Number.isNaN(floorAt(x, z - 1))) c.fillRect(x * S, z * S, S, 0.8);
    if (Number.isNaN(floorAt(x, z + 1))) c.fillRect(x * S, (z + 1) * S - 0.8, S, 0.8);
  }
  for (const b of boxes) {
    if (b.kind === 'roof') { c.fillStyle = 'rgba(15,22,32,0.42)'; }
    else if (b.kind === 'gate') { c.fillStyle = '#e8b04a'; }
    else if (b.kind === 'crate' || b.kind === 'sack' || b.kind === 'vat') { c.fillStyle = 'rgba(30,36,48,0.85)'; }
    else continue;
    c.fillRect(b.x0 * S, b.z0 * S, Math.max(1.5, (b.x1 - b.x0) * S), (b.z1 - b.z0) * S);
  }
  c.lineWidth = 1;
  for (const k of ['A', 'B'] as const) { const q = BOMB_SITES[k]; c.strokeStyle = k === 'A' ? '#ff6d96' : '#6db4ff'; c.setLineDash([4, 3]); c.strokeRect(q.x0 * S, q.z0 * S, (q.x1 - q.x0) * S, (q.z1 - q.z0) * S); }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  for (const z of ZONES) {
    if (!z.label) continue;
    const big = z.label === 'A' || z.label === 'B';
    c.font = `700 ${big ? 24 : 10}px system-ui, sans-serif`; c.fillStyle = big ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.78)';
    c.fillText(z.label, ((z.x0 + z.x1) / 2) * S, (z.id === 'long' ? 62.5 : z.id === 'tunnel' ? 11 : (z.z0 + z.z1) / 2) * S);
  }
  return cv;
}

export function Minimap({ engine }: { engine: Engine }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, dpr = Math.min(2, window.devicePixelRatio || 1), bg = base(dpr);
    cv.width = W * dpr; cv.height = H * dpr;
    const c = cv.getContext('2d')!;
    let raf = 0, skip = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (skip++ % 2) return;
      const g = engine.game;
      if (!g.actors.length) return;
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.drawImage(bg, 0, 0); c.scale(dpr, dpr);
      const team = g.body.team;
      for (const a of g.actors) {
        const x = a.pos.x * S, y = a.pos.z * S, mate = a.team === team, me = a === g.view;
        const age = g.time - a.lastSeenByEnemy;
        if (!mate && (age > 1.6 || !a.alive)) continue;
        c.save(); c.translate(x, y);
        if (!a.alive) { c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-3, -3); c.lineTo(3, 3); c.moveTo(3, -3); c.lineTo(-3, 3); c.stroke(); c.restore(); continue; }
        if (!mate) { c.globalAlpha = age < 0.4 ? 1 : 1.6 - age; c.fillStyle = '#ff3b3b'; c.beginPath(); c.arc(0, 0, 4.2, 0, 7); c.fill(); c.strokeStyle = '#2b0505'; c.stroke(); c.restore(); continue; }
        c.rotate(-a.yaw);
        if (me) { c.fillStyle = 'rgba(255,255,255,0.14)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 34, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62); c.fill(); }
        c.fillStyle = me ? '#ffffff' : TEAM[a.team]; c.strokeStyle = '#10151c'; c.lineWidth = 1;
        const r = me ? 6 : 4.8; c.beginPath(); c.moveTo(0, -r); c.lineTo(r * 0.72, r * 0.75); c.lineTo(0, r * 0.35); c.lineTo(-r * 0.72, r * 0.75); c.closePath(); c.fill(); c.stroke();
        c.restore();
      }
      const b = g.bomb;
      if (b.mode === 'planted' || (b.mode !== 'exploded' && b.mode !== 'defused' && (team === 'T' || b.mode === 'dropped'))) {
        const x = b.pos.x * S, y = b.pos.z * S, on = b.mode !== 'planted' || Math.sin(g.time * 9) > -0.2;
        if (b.mode === 'planted') { c.strokeStyle = `rgba(255,70,50,${0.8 - (g.time % 1) * 0.8})`; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 4 + (g.time % 1) * 14, 0, 7); c.stroke(); }
        const off = b.mode === 'carried' ? 6 : 0;
        c.fillStyle = on ? '#ffcf3d' : '#ff4632'; c.strokeStyle = '#1b1204'; c.lineWidth = 1;
        c.fillRect(x - 4 + off, y - 3 - off, 8, 6); c.strokeRect(x - 4 + off, y - 3 - off, 8, 6);
      }
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [engine]);
  return <canvas ref={ref} className="minimap" style={{ width: W, height: H }} aria-label="小地图" />;
}

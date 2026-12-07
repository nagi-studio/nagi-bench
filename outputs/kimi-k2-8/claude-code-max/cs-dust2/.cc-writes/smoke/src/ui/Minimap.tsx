import { useEffect, useRef } from 'react';
import { useSyncExternalStore } from 'react';
import { MAP, GRID } from '../game/map/layout.ts';
import { hudStore } from '../game/store.ts';
import type { MiniDot } from '../game/store.ts';

const SCALE = 2.1;
const W = GRID.w * SCALE;
const H = GRID.h * SCALE;

function toMap(x: number, z: number): [number, number] {
  return [(x - GRID.ox) * SCALE, (z - GRID.oz) * SCALE];
}

function drawBase(ctx: CanvasRenderingContext2D): void {
  ctx.fillStyle = '#1c1a16';
  ctx.fillRect(0, 0, W, H);
  // 可走地面
  ctx.fillStyle = '#3d382c';
  const { w, h } = GRID;
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      if (MAP.floorWalk[j * w + i]) {
        ctx.fillRect(i * SCALE, j * SCALE, SCALE, SCALE);
      }
    }
  }
  // 墙体
  ctx.fillStyle = '#8f8265';
  for (const wl of MAP.walls) {
    const [x1, z1] = toMap(wl.minX, wl.minZ);
    const [x2, z2] = toMap(wl.maxX, wl.maxZ);
    ctx.fillRect(x1, z1, Math.max(1, x2 - x1), Math.max(1, z2 - z1));
  }
  // 包点字母
  ctx.fillStyle = '#d05038';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const [ax, az] = toMap(39, -9);
  ctx.fillText('A', ax, az);
  const [bx, bz] = toMap(-43, -10);
  ctx.fillText('B', bx, bz);
}

function drawDot(ctx: CanvasRenderingContext2D, d: MiniDot, selfTeam: string): void {
  const [x, y] = toMap(d.x, d.z);
  if (d.kind === 'self') {
    // 自己：白色箭头
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-d.yaw);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(3.6, 4);
    ctx.lineTo(-3.6, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    return;
  }
  if (d.kind === 'mate') {
    ctx.fillStyle = selfTeam === 'CT' ? '#5aa2e8' : '#e8b45a';
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  if (d.kind === 'enemy') {
    ctx.fillStyle = '#e04838';
    ctx.beginPath();
    ctx.arc(x, y, 3.2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  // 炸弹
  ctx.fillStyle = d.kind === 'bombPlanted' ? '#ff3020' : '#ff9030';
  ctx.fillRect(x - 3, y - 3, 6, 6);
  if (d.kind === 'bombPlanted') {
    ctx.strokeStyle = '#ff8070';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x - 5, y - 5, 10, 10);
  }
}

export default function Minimap(): JSX.Element {
  const snap = useSyncExternalStore(hudStore.subscribe, hudStore.get);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const baseRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!baseRef.current) {
      const base = document.createElement('canvas');
      base.width = W;
      base.height = H;
      drawBase(base.getContext('2d')!);
      baseRef.current = base;
    }
  }, []);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d')!;
    ctx.clearRect(0, 0, W, H);
    if (baseRef.current) ctx.drawImage(baseRef.current, 0, 0);
    for (const d of snap.miniDots) drawDot(ctx, d, snap.playerTeam);
    drawDot(ctx, { x: snap.playerX, z: snap.playerZ, yaw: snap.playerYaw, kind: 'self' }, snap.playerTeam);
  }, [snap]);

  return (
    <div className="minimap">
      <canvas ref={canvasRef} width={W} height={H} />
    </div>
  );
}

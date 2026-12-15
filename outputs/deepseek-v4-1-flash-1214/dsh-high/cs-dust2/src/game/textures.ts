import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Procedural textures painted on <canvas> at runtime. No image assets.
// ---------------------------------------------------------------------------
function canvasTex(size: number, draw: (ctx: CanvasRenderingContext2D, s: number) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function grain(ctx: CanvasRenderingContext2D, s: number, base: [number, number, number], amount: number): void {
  const img = ctx.getImageData(0, 0, s, s);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * amount;
    const n2 = (Math.random() - 0.5) * amount * 0.6;
    d[i] = Math.max(0, Math.min(255, base[0] + n));
    d[i + 1] = Math.max(0, Math.min(255, base[1] + n + n2 * 0.25));
    d[i + 2] = Math.max(0, Math.min(255, base[2] + n2));
  }
  ctx.putImageData(img, 0, 0);
}

function specks(ctx: CanvasRenderingContext2D, s: number, count: number, alpha: number, light = false): void {
  for (let i = 0; i < count; i++) {
    const x = Math.random() * s;
    const y = Math.random() * s;
    const r = Math.random() * 2.2 + 0.4;
    ctx.fillStyle = light ? `rgba(255,244,214,${alpha * Math.random()})` : `rgba(38,28,16,${alpha * Math.random()})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function scratches(ctx: CanvasRenderingContext2D, s: number, count: number, alpha: number, light = true): void {
  ctx.lineWidth = 1;
  for (let i = 0; i < count; i++) {
    const x = Math.random() * s;
    const y = Math.random() * s;
    const len = 8 + Math.random() * 34;
    const a = Math.random() * Math.PI;
    ctx.strokeStyle = light ? `rgba(255,240,210,${alpha * Math.random()})` : `rgba(20,14,8,${alpha * Math.random()})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
}

function drawSandFloor(ctx: CanvasRenderingContext2D, s: number, base: [number, number, number], lineColor: string, tile = 128): void {
  ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
  ctx.fillRect(0, 0, s, s);
  grain(ctx, s, base, 26);
  // soft blotches
  for (let i = 0; i < 14; i++) {
    const x = Math.random() * s;
    const y = Math.random() * s;
    const r = 14 + Math.random() * 42;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = Math.random() > 0.5;
    g.addColorStop(0, dark ? 'rgba(70,52,28,0.10)' : 'rgba(255,236,190,0.10)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // paving joints
  ctx.lineWidth = 2;
  for (let p = 0; p <= s; p += tile) {
    ctx.strokeStyle = lineColor;
    ctx.beginPath();
    ctx.moveTo(0, p + 1);
    ctx.lineTo(s, p + 1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(p + 1, 0);
    ctx.lineTo(p + 1, s);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,236,200,0.14)';
    ctx.beginPath();
    ctx.moveTo(0, p + 3);
    ctx.lineTo(s, p + 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(p + 3, 0);
    ctx.lineTo(p + 3, s);
    ctx.stroke();
  }
  specks(ctx, s, 220, 0.22);
  scratches(ctx, s, 26, 0.1);
  // hairline cracks
  ctx.strokeStyle = 'rgba(70,52,30,0.25)';
  ctx.lineWidth = 1;
  for (let c = 0; c < 3; c++) {
    let x = Math.random() * s;
    let y = Math.random() * s;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let k = 0; k < 7; k++) {
      x += (Math.random() - 0.5) * 26;
      y += Math.random() * 14;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function drawSandstoneWall(ctx: CanvasRenderingContext2D, s: number): void {
  const base: [number, number, number] = [190, 162, 114];
  ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
  ctx.fillRect(0, 0, s, s);
  grain(ctx, s, base, 22);
  const courses = 8;
  const ch = s / courses;
  ctx.lineWidth = 2;
  for (let r = 0; r < courses; r++) {
    const y = r * ch;
    // per-brick subtle tint
    const bricks = 3;
    const bw = s / bricks;
    for (let b = 0; b < bricks; b++) {
      const shade = (Math.random() - 0.5) * 26;
      ctx.fillStyle = shade > 0 ? `rgba(255,235,190,${shade / 255})` : `rgba(60,40,20,${-shade / 255})`;
      const off = (r % 2) * (bw / 2);
      for (let k = -1; k <= 1; k++) {
        ctx.fillRect(b * bw + off + k * s, y + 1, bw - 2, ch - 2);
      }
    }
    // horizontal mortar
    ctx.strokeStyle = 'rgba(74,55,32,0.55)';
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(s, y);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,238,200,0.2)';
    ctx.beginPath();
    ctx.moveTo(0, y + 3);
    ctx.lineTo(s, y + 3);
    ctx.stroke();
    // vertical mortar
    const off = (r % 2) * (s / 6);
    ctx.strokeStyle = 'rgba(74,55,32,0.45)';
    for (let x = off; x < s; x += s / 3) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + ch);
      ctx.stroke();
    }
  }
  // wind erosion & stains
  for (let i = 0; i < 10; i++) {
    const x = Math.random() * s;
    const y = Math.random() * s;
    const g = ctx.createLinearGradient(0, y, 0, y + 70);
    g.addColorStop(0, 'rgba(86,62,34,0.16)');
    g.addColorStop(1, 'rgba(86,62,34,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 10 + Math.random() * 22, 70);
  }
  specks(ctx, s, 160, 0.2);
  scratches(ctx, s, 22, 0.12, false);
}

function drawWoodCrate(ctx: CanvasRenderingContext2D, s: number): void {
  const base: [number, number, number] = [150, 103, 55];
  ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
  ctx.fillRect(0, 0, s, s);
  grain(ctx, s, base, 16);
  const planks = 4;
  const pw = s / planks;
  for (let p = 0; p < planks; p++) {
    const x = p * pw;
    const tint = (Math.random() - 0.5) * 30;
    ctx.fillStyle = tint > 0 ? `rgba(255,210,140,${tint / 255})` : `rgba(40,22,8,${-tint / 255})`;
    ctx.fillRect(x + 2, 0, pw - 4, s);
    // grain streaks
    for (let k = 0; k < 10; k++) {
      ctx.strokeStyle = `rgba(${Math.random() > 0.5 ? '60,34,12' : '220,170,100'},${0.08 + Math.random() * 0.14})`;
      ctx.lineWidth = 1 + Math.random();
      const gx = x + 4 + Math.random() * (pw - 8);
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.bezierCurveTo(gx + (Math.random() - 0.5) * 14, s * 0.33, gx + (Math.random() - 0.5) * 14, s * 0.66, gx + (Math.random() - 0.5) * 8, s);
      ctx.stroke();
    }
    // plank gap
    ctx.fillStyle = 'rgba(30,18,8,0.6)';
    ctx.fillRect(x, 0, 2.5, s);
    // nails
    for (const ny of [18, s - 18]) {
      ctx.fillStyle = 'rgba(40,36,32,0.8)';
      ctx.beginPath();
      ctx.arc(x + pw / 2, ny, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(200,190,170,0.5)';
      ctx.beginPath();
      ctx.arc(x + pw / 2 - 1, ny - 1, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // frame beams
  const beam = 22;
  ctx.fillStyle = 'rgba(104,68,34,0.95)';
  ctx.fillRect(0, 0, s, beam);
  ctx.fillRect(0, s - beam, s, beam);
  ctx.fillRect(0, 0, beam, s);
  ctx.fillRect(s - beam, 0, beam, s);
  ctx.strokeStyle = 'rgba(36,20,8,0.75)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, s - 3, s - 3);
  ctx.strokeStyle = 'rgba(255,220,160,0.2)';
  ctx.lineWidth = 2;
  ctx.strokeRect(beam, beam, s - beam * 2, s - beam * 2);
  // diagonal brace on top/bottom
  ctx.strokeStyle = 'rgba(96,62,30,0.85)';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(beam, s - beam);
  ctx.lineTo(s - beam, beam);
  ctx.stroke();
  // stencil mark
  ctx.fillStyle = 'rgba(40,24,10,0.5)';
  ctx.font = `bold ${Math.floor(s * 0.2)}px monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('D2', s / 2, s / 2);
  for (const [nx, ny] of [[beam / 2, beam / 2], [s - beam / 2, beam / 2], [beam / 2, s - beam / 2], [s - beam / 2, s - beam / 2]]) {
    ctx.fillStyle = 'rgba(30,28,26,0.9)';
    ctx.beginPath();
    ctx.arc(nx, ny, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(210,200,180,0.5)';
    ctx.beginPath();
    ctx.arc(nx - 1.2, ny - 1.2, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawMetalCrate(ctx: CanvasRenderingContext2D, s: number): void {
  const base: [number, number, number] = [92, 104, 96];
  ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
  ctx.fillRect(0, 0, s, s);
  grain(ctx, s, base, 14);
  // brushed lines
  for (let i = 0; i < 70; i++) {
    const y = Math.random() * s;
    ctx.strokeStyle = `rgba(${Math.random() > 0.5 ? '200,215,205' : '30,38,34'},${0.05 + Math.random() * 0.1})`;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(s, y + (Math.random() - 0.5) * 4);
    ctx.stroke();
  }
  // panels
  ctx.strokeStyle = 'rgba(25,32,28,0.8)';
  ctx.lineWidth = 5;
  ctx.strokeRect(10, 10, s - 20, s - 20);
  ctx.strokeStyle = 'rgba(210,225,215,0.2)';
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, s - 32, s - 32);
  ctx.beginPath();
  ctx.moveTo(s / 2, 14);
  ctx.lineTo(s / 2, s - 14);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(14, s / 2);
  ctx.lineTo(s - 14, s / 2);
  ctx.stroke();
  // hazard stripe
  ctx.save();
  ctx.beginPath();
  ctx.rect(24, s * 0.42, s - 48, 24);
  ctx.clip();
  for (let x = -s; x < s * 2; x += 26) {
    ctx.fillStyle = 'rgba(226,178,58,0.75)';
    ctx.beginPath();
    ctx.moveTo(x, s * 0.42);
    ctx.lineTo(x + 14, s * 0.42);
    ctx.lineTo(x + 34, s * 0.42 + 24);
    ctx.lineTo(x + 20, s * 0.42 + 24);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // rivets
  for (const [rx, ry] of [[24, 24], [s - 24, 24], [24, s - 24], [s - 24, s - 24], [s / 2, 24], [s / 2, s - 24]]) {
    ctx.fillStyle = 'rgba(20,26,22,0.9)';
    ctx.beginPath();
    ctx.arc(rx, ry, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(210,220,215,0.55)';
    ctx.beginPath();
    ctx.arc(rx - 1.5, ry - 1.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  scratches(ctx, s, 34, 0.2, true);
  scratches(ctx, s, 22, 0.25, false);
}

function drawTunnelFloor(ctx: CanvasRenderingContext2D, s: number): void {
  drawSandFloor(ctx, s, [128, 113, 94], 'rgba(36,28,20,0.55)', 64);
  // rough stones
  for (let i = 0; i < 26; i++) {
    const x = Math.random() * s;
    const y = Math.random() * s;
    const w = 18 + Math.random() * 44;
    const h = 12 + Math.random() * 26;
    ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '70,60,48' : '166,148,122'},${0.12 + Math.random() * 0.1})`;
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, h / 2, Math.random() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

export interface TexturePack {
  sand: THREE.CanvasTexture;
  spawn: THREE.CanvasTexture;
  site: THREE.CanvasTexture;
  catwalk: THREE.CanvasTexture;
  tunnel: THREE.CanvasTexture;
  wall: THREE.CanvasTexture;
  wallDark: THREE.CanvasTexture;
  wood: THREE.CanvasTexture;
  metal: THREE.CanvasTexture;
  siteDecalA: THREE.CanvasTexture;
  siteDecalB: THREE.CanvasTexture;
}

export function createTextures(): TexturePack {
  const sand = canvasTex(256, (ctx, s) => drawSandFloor(ctx, s, [192, 162, 112], 'rgba(92,70,40,0.5)', 128));
  const spawn = canvasTex(256, (ctx, s) => drawSandFloor(ctx, s, [170, 148, 116], 'rgba(74,58,38,0.5)', 128));
  const site = canvasTex(256, (ctx, s) => drawSandFloor(ctx, s, [200, 174, 132], 'rgba(104,80,48,0.55)', 128));
  // catwalk = weathered wooden planks over the map (top-down view of boards)
  const catwalk = canvasTex(256, (ctx, s) => {
    const base: [number, number, number] = [136, 112, 80];
    ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
    ctx.fillRect(0, 0, s, s);
    grain(ctx, s, base, 20);
    for (let y = 0; y < s; y += 32) {
      ctx.fillStyle = 'rgba(36,24,12,0.7)';
      ctx.fillRect(0, y, s, 2.5);
      ctx.fillStyle = 'rgba(255,226,180,0.12)';
      ctx.fillRect(0, y + 3, s, 1.5);
      for (let x = (y / 32) % 2 === 0 ? 20 : 84; x < s; x += 128) {
        ctx.fillStyle = 'rgba(32,24,16,0.7)';
        ctx.beginPath();
        ctx.arc(x, y + 16, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    for (let i = 0; i < 30; i++) {
      const x = Math.random() * s;
      const y = Math.random() * s;
      ctx.strokeStyle = `rgba(50,30,12,${0.1 + Math.random() * 0.15})`;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 20 + Math.random() * 50, y + (Math.random() - 0.5) * 4);
      ctx.stroke();
    }
  });
  const tunnel = canvasTex(256, (ctx, s) => drawTunnelFloor(ctx, s));
  const wall = canvasTex(256, (ctx, s) => drawSandstoneWall(ctx, s));
  const wallDark = canvasTex(256, (ctx, s) => {
    drawSandstoneWall(ctx, s);
    ctx.fillStyle = 'rgba(46,36,26,0.3)';
    ctx.fillRect(0, 0, s, s);
  });
  const wood = canvasTex(256, (ctx, s) => drawWoodCrate(ctx, s));
  const metal = canvasTex(256, (ctx, s) => drawMetalCrate(ctx, s));
  const decal = (letter: string): THREE.CanvasTexture => canvasTex(256, (ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    ctx.translate(s / 2, s / 2);
    // broken stencil ring
    ctx.strokeStyle = 'rgba(232,108,44,0.88)';
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0.16, Math.PI * 2 - 0.3);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(240,190,90,0.8)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 78, -0.6, Math.PI * 0.9);
    ctx.stroke();
    ctx.fillStyle = 'rgba(232,108,44,0.92)';
    ctx.font = '900 138px "Arial Black", "DejaVu Sans", "Liberation Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, 0, 8);
    // paint wear
    ctx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 100;
      ctx.fillStyle = `rgba(0,0,0,${0.25 + Math.random() * 0.35})`;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 1 + Math.random() * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  const siteDecalA = decal('A');
  const siteDecalB = decal('B');
  for (const t of [sand, spawn, site, catwalk, tunnel, wall, wallDark, wood, metal]) {
    t.repeat.set(1, 1);
  }
  return { sand, spawn, site, catwalk, tunnel, wall, wallDark, wood, metal, siteDecalA, siteDecalB };
}

import * as THREE from 'three';
import { SurfaceMaterial } from './types';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function addNoise(ctx: CanvasRenderingContext2D, w: number, h: number, alpha: number, warm = true) {
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < (w * h) / 6; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const s = 1 + rand() * 3;
    const bright = rand() > 0.5;
    if (warm) {
      ctx.fillStyle = bright
        ? `rgba(255,244,218,${alpha * rand()})`
        : `rgba(74,56,36,${alpha * rand()})`;
    } else {
      ctx.fillStyle = bright
        ? `rgba(220,224,230,${alpha * rand()})`
        : `rgba(28,32,38,${alpha * rand()})`;
    }
    ctx.fillRect(x, y, s, s);
  }
}

function createSandWallTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#dfc79b');
  grad.addColorStop(0.65, '#d1b382');
  grad.addColorStop(1, '#ae8f62');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle horizontal sandstone masonry bands
  ctx.strokeStyle = 'rgba(110, 82, 48, 0.22)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
    const offset = (y / 64) % 2 === 0 ? 0 : 64;
    for (let x = offset; x < 512; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 64);
      ctx.stroke();
    }
  }

  // Lower wall weathering band
  const grime = ctx.createLinearGradient(0, 390, 0, 512);
  grime.addColorStop(0, 'rgba(90,68,42,0)');
  grime.addColorStop(1, 'rgba(72,54,32,0.34)');
  ctx.fillStyle = grime;
  ctx.fillRect(0, 390, 512, 122);

  // Decorative subtle plaster cracks
  ctx.strokeStyle = 'rgba(78,58,36,0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(110, 210);
  ctx.lineTo(132, 240);
  ctx.lineTo(126, 285);
  ctx.stroke();

  addNoise(ctx, 512, 512, 0.14, true);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSandGroundTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#c8aa7a';
  ctx.fillRect(0, 0, 512, 512);

  // Paved desert tile seams
  ctx.strokeStyle = 'rgba(116,90,56,0.24)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Slight tonal tile variation
  const tints = ['rgba(255,240,205,0.08)', 'rgba(130,96,54,0.09)', 'rgba(215,180,126,0.07)'];
  for (let r = 0; r < 4; r++) {
    for (let col = 0; col < 4; col++) {
      ctx.fillStyle = tints[(r * 3 + col) % tints.length];
      ctx.fillRect(col * 128 + 2, r * 128 + 2, 124, 124);
    }
  }

  // Subtle dusty wind streaks
  ctx.fillStyle = 'rgba(235,212,168,0.16)';
  for (let i = 0; i < 8; i++) {
    ctx.fillRect(0, (i * 67) % 512, 512, 14);
  }

  addNoise(ctx, 512, 512, 0.19, true);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStoneTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#aba08b';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(65,58,48,0.34)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
    const off = (y / 32) % 2 === 0 ? 0 : 32;
    for (let x = off; x < 256; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 32);
      ctx.stroke();
    }
  }
  addNoise(ctx, 256, 256, 0.16, true);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTunnelTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#75685a';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(35,30,24,0.45)';
  ctx.lineWidth = 3;
  for (let y = 0; y < 256; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
    const off = (y / 48) % 2 === 0 ? 0 : 42;
    for (let x = off; x < 256; x += 84) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 48);
      ctx.stroke();
    }
  }
  addNoise(ctx, 256, 256, 0.22, false);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWoodDoorTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 512);
  ctx.fillStyle = '#7f5434';
  ctx.fillRect(0, 0, 256, 512);

  // Vertical wooden planks
  const planks = 6;
  const pw = 256 / planks;
  for (let i = 0; i < planks; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#855837' : '#734a2d';
    ctx.fillRect(i * pw, 0, pw - 2, 512);
    ctx.fillStyle = 'rgba(34,20,10,0.65)';
    ctx.fillRect((i + 1) * pw - 2, 0, 2, 512);
  }

  // Iron cross braces & bolts (iconic Dust2 Mid Doors!)
  ctx.fillStyle = '#383d40';
  ctx.fillRect(0, 80, 256, 26);
  ctx.fillRect(0, 244, 256, 26);
  ctx.fillRect(0, 410, 256, 26);
  // Diagonal brace
  ctx.strokeStyle = '#3a322c';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(14, 100);
  ctx.lineTo(242, 420);
  ctx.stroke();

  // Rivets
  ctx.fillStyle = '#5f676c';
  for (const ry of [93, 257, 423]) {
    for (let rx = 20; rx < 256; rx += 42) {
      ctx.beginPath();
      ctx.arc(rx, ry, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  addNoise(ctx, 256, 512, 0.14, true);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCrateTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  // Iconic Dust2 olive-green military crate
  ctx.fillStyle = '#5c6b4e';
  ctx.fillRect(0, 0, 256, 256);

  // Heavy bevel border
  ctx.strokeStyle = '#3c4732';
  ctx.lineWidth = 22;
  ctx.strokeRect(11, 11, 234, 234);

  // Cross planks
  ctx.strokeStyle = '#48563c';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(22, 22);
  ctx.lineTo(234, 234);
  ctx.moveTo(234, 22);
  ctx.lineTo(22, 234);
  ctx.stroke();

  // Center stencil stripes
  ctx.fillStyle = 'rgba(222,202,140,0.45)';
  ctx.fillRect(70, 112, 116, 10);
  ctx.fillRect(70, 134, 68, 8);

  // Corner metal brackets
  ctx.fillStyle = '#2f3430';
  for (const [bx, by] of [[0, 0], [228, 0], [0, 228], [228, 228]]) {
    ctx.fillRect(bx, by, 28, 28);
  }
  addNoise(ctx, 256, 256, 0.14, false);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWoodCrateTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#b48752';
  ctx.fillRect(0, 0, 256, 256);

  // Horizontal planks
  ctx.strokeStyle = 'rgba(72,46,20,0.55)';
  ctx.lineWidth = 3;
  for (let y = 32; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  // Framing planks
  ctx.strokeStyle = '#8b6236';
  ctx.lineWidth = 22;
  ctx.strokeRect(11, 11, 234, 234);

  // Diagonal support
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(22, 234);
  ctx.lineTo(234, 22);
  ctx.stroke();

  addNoise(ctx, 256, 256, 0.12, true);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMetalTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#476078'; // classic Dust2 blue-box tone!
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#2d4152';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 242, 242);

  // Corrugation ribs
  for (let x = 28; x < 240; x += 28) {
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(x, 16, 8, 224);
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(x + 8, 16, 8, 224);
  }
  addNoise(ctx, 256, 256, 0.14, false);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBombSiteMarkTexture(label: 'A' | 'B'): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);

  // Red dashed perimeter
  ctx.strokeStyle = 'rgba(206, 46, 36, 0.86)';
  ctx.lineWidth = 18;
  ctx.setLineDash([42, 22]);
  ctx.strokeRect(24, 24, 464, 464);

  // Corner hazard ticks
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(206, 46, 36, 0.2)';
  ctx.fillRect(42, 42, 428, 428);

  // Giant stenciled site letter
  ctx.fillStyle = 'rgba(218, 48, 36, 0.9)';
  ctx.font = 'bold 280px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 256, 266);

  // Sub-label
  ctx.font = 'bold 40px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(255, 244, 210, 0.85)';
  ctx.fillText('BOMBSITE', 256, 412);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSiteWallSignTexture(text: string, sub?: string): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#d4b888';
  ctx.fillRect(0, 0, 256, 256);
  addNoise(ctx, 256, 256, 0.14, true);

  ctx.strokeStyle = '#9e2620';
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, 220, 220);

  ctx.fillStyle = '#a8221b';
  ctx.font = 'bold 124px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, sub ? 112 : 132);

  if (sub) {
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.fillStyle = '#6c1f1a';
    ctx.fillText(sub, 128, 198);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface MaterialBank {
  wall: Record<SurfaceMaterial, THREE.MeshStandardMaterial>;
  floor: Record<SurfaceMaterial, THREE.MeshStandardMaterial>;
  baseTextures: Record<string, THREE.CanvasTexture>;
}

let cachedBank: MaterialBank | null = null;

export function getMaterialBank(): MaterialBank {
  if (cachedBank) return cachedBank;

  const sandWall = createSandWallTexture();
  const sandGround = createSandGroundTexture();
  const stone = createStoneTexture();
  const tunnel = createTunnelTexture();
  const wood = createWoodDoorTexture();
  const crate = createCrateTexture();
  const woodCrate = createWoodCrateTexture();
  const metal = createMetalTexture();

  const makeMat = (
    tex: THREE.CanvasTexture,
    roughness: number,
    metalness = 0.04,
    color = 0xffffff
  ) =>
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness,
      metalness,
      color,
    });

  cachedBank = {
    baseTextures: { sandWall, sandGround, stone, tunnel, wood, crate, woodCrate, metal },
    wall: {
      sand: makeMat(sandWall, 0.92),
      stone: makeMat(stone, 0.88),
      wood: makeMat(wood, 0.82),
      crate: makeMat(crate, 0.8),
      metal: makeMat(metal, 0.45, 0.48),
      tunnel: makeMat(tunnel, 0.94, 0.02, 0xd8cec2),
      site: makeMat(sandWall, 0.9),
    },
    floor: {
      sand: makeMat(sandGround, 0.94),
      stone: makeMat(stone, 0.88),
      wood: makeMat(woodCrate, 0.82),
      crate: makeMat(crate, 0.82),
      metal: makeMat(metal, 0.5, 0.45),
      tunnel: makeMat(tunnel, 0.95),
      site: makeMat(sandGround, 0.92, 0.02, 0xead8b5),
    },
  };
  return cachedBank;
}

/**
 * Create a cloned texture scaled cleanly in world meters so textures never stretch.
 */
export function cloneRepeatMaterial(
  base: THREE.MeshStandardMaterial,
  repeatX: number,
  repeatY: number
): THREE.MeshStandardMaterial {
  const mat = base.clone();
  if (base.map) {
    const tex = base.map.clone();
    tex.needsUpdate = true;
    tex.repeat.set(Math.max(1, repeatX), Math.max(1, repeatY));
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    mat.map = tex;
  }
  return mat;
}

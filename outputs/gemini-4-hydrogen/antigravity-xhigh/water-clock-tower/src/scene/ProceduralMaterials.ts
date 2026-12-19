import * as THREE from "three";

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

export function createWoodTexture(baseHex = "#9f6b3d", grainHex = "#6d4220"): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = grainHex;
  ctx.globalAlpha = 0.25;
  for (let i = 0; i < 65; i++) {
    const y = (i / 65) * 256;
    ctx.lineWidth = 1 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 256; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.04 + i) * 3.5);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createStoneTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = "#5b626c";
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 600; i++) {
    const x = (i * 73) % 256;
    const y = (i * 139) % 256;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.06)";
    ctx.fillRect(x, y, 3, 3);
  }

  ctx.strokeStyle = "rgba(30,34,40,0.35)";
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
    const offset = ((y / 64) % 2) * 64;
    for (let x = offset; x < 256; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 64);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRoofTileTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = "#26303d";
  ctx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 16) {
    const grad = ctx.createLinearGradient(x, 0, x + 16, 0);
    grad.addColorStop(0, "#1c242e");
    grad.addColorStop(0.5, "#3a495c");
    grad.addColorStop(1, "#1a212b");
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, 16, 256);
  }
  ctx.strokeStyle = "rgba(15, 19, 25, 0.5)";
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCelestialGlobeTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 256);
  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, "#0b152c");
  bg.addColorStop(0.5, "#152b54");
  bg.addColorStop(1, "#0b152c");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle Milky Way ribbon
  ctx.fillStyle = "rgba(120, 168, 240, 0.14)";
  ctx.beginPath();
  for (let x = 0; x <= 512; x += 16) {
    const y = 128 + Math.sin((x / 512) * Math.PI * 2) * 52;
    if (x === 0) ctx.moveTo(x, y - 22);
    else ctx.lineTo(x, y - 22);
  }
  for (let x = 512; x >= 0; x -= 16) {
    const y = 128 + Math.sin((x / 512) * Math.PI * 2) * 52;
    ctx.lineTo(x, y + 22);
  }
  ctx.closePath();
  ctx.fill();

  // Golden celestial grid lines (equator & meridians)
  ctx.strokeStyle = "rgba(232, 188, 102, 0.35)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, 128);
  ctx.lineTo(512, 128);
  ctx.stroke();
  for (let x = 0; x < 512; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  // Ecliptic sine wave
  ctx.strokeStyle = "rgba(244, 152, 92, 0.65)";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let x = 0; x <= 512; x += 8) {
    const y = 128 + Math.sin((x / 512) * Math.PI * 2) * 44;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Constellation stars & lines
  const stars: Array<[number, number, number]> = [];
  for (let i = 0; i < 140; i++) {
    const sx = ((i * 97 + 23) % 500) + 6;
    const sy = ((i * 61 + 19) % 216) + 20;
    const r = i % 7 === 0 ? 2.8 : i % 3 === 0 ? 1.9 : 1.1;
    stars.push([sx, sy, r]);
  }
  ctx.strokeStyle = "rgba(248, 224, 156, 0.45)";
  ctx.lineWidth = 1.0;
  for (let i = 0; i < stars.length - 1; i += 3) {
    const [x1, y1] = stars[i];
    const [x2, y2] = stars[i + 1];
    if (Math.hypot(x2 - x1, y2 - y1) < 85) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }
  for (const [sx, sy, r] of stars) {
    ctx.fillStyle = r > 2.2 ? "#ffe8a3" : "#d8ebff";
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createShichenPlaqueTexture(char: string): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128, 192);
  ctx.fillStyle = "#8a1f19";
  ctx.fillRect(0, 0, 128, 192);

  ctx.strokeStyle = "#e6b85c";
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 112, 176);

  ctx.fillStyle = "#f9dfa0";
  ctx.font = 'bold 76px "Songti SC", "Noto Serif SC", "STSong", serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(char, 64, 98);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface MaterialPalette {
  cedar: THREE.MeshStandardMaterial;
  darkWood: THREE.MeshStandardMaterial;
  lacquerRed: THREE.MeshStandardMaterial;
  bronze: THREE.MeshStandardMaterial;
  brightGold: THREE.MeshStandardMaterial;
  stone: THREE.MeshStandardMaterial;
  roofTile: THREE.MeshStandardMaterial;
  water: THREE.MeshPhysicalMaterial;
  waterTank: THREE.MeshPhysicalMaterial;
  globe: THREE.MeshStandardMaterial;
  drumSkin: THREE.MeshStandardMaterial;
  lanternGlow: THREE.MeshStandardMaterial;
  puppetRobe: THREE.MeshStandardMaterial;
  puppetHead: THREE.MeshStandardMaterial;
}

export function createPalette(): MaterialPalette {
  const woodTex = createWoodTexture("#a9703f", "#683e1c");
  const darkWoodTex = createWoodTexture("#6e4627", "#3f2411");
  const stoneTex = createStoneTexture();
  const roofTex = createRoofTileTexture();
  const globeTex = createCelestialGlobeTexture();

  return {
    cedar: new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.65,
      metalness: 0.05,
    }),
    darkWood: new THREE.MeshStandardMaterial({
      map: darkWoodTex,
      roughness: 0.72,
      metalness: 0.06,
    }),
    lacquerRed: new THREE.MeshStandardMaterial({
      color: 0x9b2720,
      roughness: 0.36,
      metalness: 0.08,
    }),
    bronze: new THREE.MeshStandardMaterial({
      color: 0xc99645,
      roughness: 0.34,
      metalness: 0.82,
    }),
    brightGold: new THREE.MeshStandardMaterial({
      color: 0xefc368,
      roughness: 0.28,
      metalness: 0.86,
    }),
    stone: new THREE.MeshStandardMaterial({
      map: stoneTex,
      roughness: 0.85,
      metalness: 0.04,
    }),
    roofTile: new THREE.MeshStandardMaterial({
      map: roofTex,
      roughness: 0.55,
      metalness: 0.15,
    }),
    water: new THREE.MeshPhysicalMaterial({
      color: 0x57d0f6,
      emissive: 0x16536d,
      emissiveIntensity: 0.5,
      roughness: 0.12,
      metalness: 0.05,
      transmission: 0.35,
      transparent: true,
      opacity: 0.9,
    }),
    waterTank: new THREE.MeshPhysicalMaterial({
      color: 0x45b7dc,
      emissive: 0x104055,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      transparent: true,
      opacity: 0.78,
    }),
    globe: new THREE.MeshStandardMaterial({
      map: globeTex,
      emissive: 0x16294b,
      emissiveIntensity: 0.32,
      roughness: 0.45,
      metalness: 0.25,
    }),
    drumSkin: new THREE.MeshStandardMaterial({
      color: 0xe6d4af,
      roughness: 0.68,
      metalness: 0.02,
    }),
    lanternGlow: new THREE.MeshStandardMaterial({
      color: 0xffd27d,
      emissive: 0xff9f3b,
      emissiveIntensity: 1.4,
      roughness: 0.4,
    }),
    puppetRobe: new THREE.MeshStandardMaterial({
      color: 0x265f6b,
      roughness: 0.55,
      metalness: 0.06,
    }),
    puppetHead: new THREE.MeshStandardMaterial({
      color: 0xe3b892,
      roughness: 0.6,
      metalness: 0.02,
    }),
  };
}

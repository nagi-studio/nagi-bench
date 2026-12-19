import * as THREE from "three";
import { SHICHEN_NAMES } from "../config";

function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  return [c, ctx];
}

function finishTexture(c: HTMLCanvasElement, repeatX = 1, repeatY = 1, isColor = true): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export interface ProceduralTextureSet {
  woodMap: THREE.CanvasTexture;
  woodBump: THREE.CanvasTexture;
  darkWoodMap: THREE.CanvasTexture;
  lacquerMap: THREE.CanvasTexture;
  bronzeMap: THREE.CanvasTexture;
  bronzeBump: THREE.CanvasTexture;
  stoneMap: THREE.CanvasTexture;
  stoneBump: THREE.CanvasTexture;
  celadonMap: THREE.CanvasTexture;
  roofTileMap: THREE.CanvasTexture;
  roofTileBump: THREE.CanvasTexture;
  starMap: THREE.CanvasTexture;
  drumSkin: THREE.CanvasTexture;
  glowSprite: THREE.CanvasTexture;
  plaqueMap: THREE.CanvasTexture;
  shichenMaps: THREE.CanvasTexture[];
  dispose: () => void;
}

export function createProceduralTextures(): ProceduralTextureSet {
  const all: THREE.Texture[] = [];
  const track = <T extends THREE.Texture>(t: T): T => {
    all.push(t);
    return t;
  };

  // 1. Aged Cedar Wood + Bump
  const [wc, wctx] = makeCanvas(512, 512);
  const [wbc, wbctx] = makeCanvas(512, 512);
  const wrng = seededRandom(1088);
  wctx.fillStyle = "#6c432a";
  wctx.fillRect(0, 0, 512, 512);
  wbctx.fillStyle = "#808080";
  wbctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.045) * 0.5 + Math.sin(y * 0.13) * 0.3;
    const tone = Math.round(wave * 14 + (wrng() - 0.5) * 14);
    wctx.fillStyle = `rgb(${108 + tone},${66 + Math.round(tone * 0.7)},${40 + Math.round(tone * 0.5)})`;
    wctx.fillRect(0, y, 512, 2);
    const bVal = Math.max(0, Math.min(255, 128 + tone * 2));
    wbctx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    wbctx.fillRect(0, y, 512, 2);
  }
  // Fine horizontal fibers & occasional plank seam
  for (let i = 0; i < 420; i++) {
    const y = wrng() * 512;
    const alpha = 0.05 + wrng() * 0.12;
    wctx.fillStyle = wrng() > 0.5 ? `rgba(38,20,10,${alpha})` : `rgba(155,105,65,${alpha * 0.7})`;
    wctx.fillRect(0, y, 512, 1 + wrng() * 1.5);
  }
  wctx.fillStyle = "rgba(28,14,7,0.45)";
  wbctx.fillStyle = "#222222";
  for (const py of [128, 256, 384]) {
    wctx.fillRect(0, py, 512, 2);
    wbctx.fillRect(0, py, 512, 3);
  }
  const woodMap = track(finishTexture(wc, 1, 1, true));
  const woodBump = track(finishTexture(wbc, 1, 1, false));

  // 2. Darker Structural Timber
  const [dwc, dwctx] = makeCanvas(512, 512);
  dwctx.drawImage(wc, 0, 0);
  dwctx.fillStyle = "rgba(26,14,8,0.44)";
  dwctx.fillRect(0, 0, 512, 512);
  const darkWoodMap = track(finishTexture(dwc, 1, 1, true));

  // 3. Song Cinnabar Lacquer
  const [lc, lctx] = makeCanvas(256, 256);
  const lrng = seededRandom(2019);
  lctx.fillStyle = "#983124";
  lctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 240; i++) {
    const x = lrng() * 256;
    lctx.fillStyle = lrng() > 0.5 ? "rgba(65,14,10,0.12)" : "rgba(182,66,46,0.10)";
    lctx.fillRect(x, 0, 1 + lrng() * 2, 256);
  }
  const lacquerMap = track(finishTexture(lc, 1, 1, true));

  // 4. Aged Antique Bronze + Bump
  const [bc, bctx] = makeCanvas(256, 256);
  const [bbc, bbctx] = makeCanvas(256, 256);
  const brng = seededRandom(3088);
  bctx.fillStyle = "#b08446";
  bctx.fillRect(0, 0, 256, 256);
  bbctx.fillStyle = "#808080";
  bbctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    const x = brng() * 256;
    const y = brng() * 256;
    const w = 12 + brng() * 38;
    const c = brng();
    if (c < 0.14) {
      bctx.fillStyle = `rgba(76,120,104,${0.08 + brng() * 0.12})`; // subtle verdigris patina
    } else if (c < 0.55) {
      bctx.fillStyle = `rgba(60,40,18,${0.06 + brng() * 0.1})`;
    } else {
      bctx.fillStyle = `rgba(220,182,110,${0.08 + brng() * 0.12})`;
    }
    bctx.fillRect(x, y, w, 1 + brng() * 1.4);
    const bv = Math.round(110 + brng() * 45);
    bbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bbctx.fillRect(x, y, w, 1.5);
  }
  const bronzeMap = track(finishTexture(bc, 1, 1, true));
  const bronzeBump = track(finishTexture(bbc, 1, 1, false));

  // 5. Bluestone Courtyard Paving + Bump
  const [sc, sctx] = makeCanvas(512, 512);
  const [sbc, sbctx] = makeCanvas(512, 512);
  const srng = seededRandom(4099);
  sctx.fillStyle = "#485058";
  sctx.fillRect(0, 0, 512, 512);
  sbctx.fillStyle = "#303030";
  sbctx.fillRect(0, 0, 512, 512);
  const rows = 4;
  const cols = 4;
  const bw = 512 / cols;
  const bh = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (bw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const bx = c * bw + off;
      const by = r * bh;
      const shade = Math.round((srng() - 0.5) * 18);
      sctx.fillStyle = `rgb(${98 + shade},${106 + shade},${114 + shade})`;
      sctx.fillRect(bx + 3, by + 3, bw - 6, bh - 6);
      sbctx.fillStyle = `rgb(${168 + shade},${168 + shade},${168 + shade})`;
      sbctx.fillRect(bx + 3, by + 3, bw - 6, bh - 6);
      for (let n = 0; n < 30; n++) {
        const nx = bx + 4 + srng() * (bw - 8);
        const ny = by + 4 + srng() * (bh - 8);
        sctx.fillStyle = srng() > 0.5 ? "rgba(210,220,230,0.06)" : "rgba(20,25,30,0.08)";
        sctx.fillRect(nx, ny, 3 + srng() * 8, 2 + srng() * 5);
      }
    }
  }
  const stoneMap = track(finishTexture(sc, 6, 6, true));
  const stoneBump = track(finishTexture(sbc, 6, 6, false));

  // 6. Ru-ware Celadon Glaze with delicate crackle (冰裂纹)
  const [cc, cctx] = makeCanvas(256, 256);
  const crng = seededRandom(5511);
  cctx.fillStyle = "#769f9a";
  cctx.fillRect(0, 0, 256, 256);
  cctx.strokeStyle = "rgba(42,60,56,0.22)";
  cctx.lineWidth = 0.8;
  for (let i = 0; i < 65; i++) {
    let x = crng() * 256;
    let y = crng() * 256;
    cctx.beginPath();
    cctx.moveTo(x, y);
    for (let s = 0; s < 4; s++) {
      x += (crng() - 0.5) * 44;
      y += (crng() - 0.5) * 44;
      cctx.lineTo(x, y);
    }
    cctx.stroke();
  }
  const celadonMap = track(finishTexture(cc, 1, 1, true));

  // 7. Curved Ceramic Roof Tiles (筒瓦)
  const [rc, rctx] = makeCanvas(512, 256);
  const [rbc, rbctx] = makeCanvas(512, 256);
  const nCols = 16;
  const colW = 512 / nCols;
  for (let i = 0; i < nCols; i++) {
    const x = i * colW;
    const g = rctx.createLinearGradient(x, 0, x + colW, 0);
    g.addColorStop(0, "#1f2a31");
    g.addColorStop(0.28, "#3e515c");
    g.addColorStop(0.5, "#506774");
    g.addColorStop(0.75, "#31414b");
    g.addColorStop(1, "#192228");
    rctx.fillStyle = g;
    rctx.fillRect(x, 0, colW, 256);

    const gb = rbctx.createLinearGradient(x, 0, x + colW, 0);
    gb.addColorStop(0, "#303030");
    gb.addColorStop(0.5, "#f0f0f0");
    gb.addColorStop(1, "#303030");
    rbctx.fillStyle = gb;
    rbctx.fillRect(x, 0, colW, 256);
  }
  rctx.fillStyle = "rgba(12,18,22,0.5)";
  for (let y = 32; y < 256; y += 44) {
    rctx.fillRect(0, y, 512, 3);
    rbctx.fillStyle = "#202020";
    rbctx.fillRect(0, y, 512, 4);
  }
  const roofTileMap = track(finishTexture(rc, 2, 1, true));
  const roofTileBump = track(finishTexture(rbc, 2, 1, false));

  // 8. Celestial Globe Star Map (浑象二十八宿星图)
  const [stc, stctx] = makeCanvas(1024, 512);
  const strng = seededRandom(10889);
  const sg = stctx.createLinearGradient(0, 0, 0, 512);
  sg.addColorStop(0, "#0b1426");
  sg.addColorStop(0.5, "#142646");
  sg.addColorStop(1, "#0b1426");
  stctx.fillStyle = sg;
  stctx.fillRect(0, 0, 1024, 512);

  // Subtle golden Milky Way band
  stctx.save();
  stctx.beginPath();
  for (let x = 0; x <= 1024; x += 8) {
    const y = 256 + Math.sin((x / 1024) * Math.PI * 2 + 0.6) * 95;
    if (x === 0) stctx.moveTo(x, y);
    else stctx.lineTo(x, y);
  }
  stctx.strokeStyle = "rgba(170,198,235,0.16)";
  stctx.lineWidth = 54;
  stctx.stroke();
  stctx.strokeStyle = "rgba(235,214,158,0.10)";
  stctx.lineWidth = 22;
  stctx.stroke();
  stctx.restore();

  // 28 Lunar Mansion meridians (二十八宿经线)
  stctx.strokeStyle = "rgba(214,174,98,0.38)";
  stctx.lineWidth = 1.2;
  for (let i = 0; i < 28; i++) {
    const x = (i / 28) * 1024;
    stctx.beginPath();
    stctx.moveTo(x, 0);
    stctx.lineTo(x, 512);
    stctx.stroke();
  }
  // Equator (赤道 - bright gold) & Tropics
  stctx.strokeStyle = "rgba(238,196,108,0.85)";
  stctx.lineWidth = 3;
  stctx.beginPath();
  stctx.moveTo(0, 256);
  stctx.lineTo(1024, 256);
  stctx.stroke();

  stctx.strokeStyle = "rgba(210,164,90,0.45)";
  stctx.lineWidth = 1.6;
  for (const ty of [148, 364]) {
    stctx.beginPath();
    stctx.moveTo(0, ty);
    stctx.lineTo(1024, ty);
    stctx.stroke();
  }

  // Ecliptic (黄道 - vermilion gold sinusoid)
  stctx.strokeStyle = "rgba(222,98,74,0.82)";
  stctx.lineWidth = 2.8;
  stctx.beginPath();
  for (let x = 0; x <= 1024; x += 4) {
    const y = 256 + Math.sin((x / 1024) * Math.PI * 2) * 86;
    if (x === 0) stctx.moveTo(x, y);
    else stctx.lineTo(x, y);
  }
  stctx.stroke();

  // Constellations (asterisms connected with fine gold lines + glowing stars)
  const stars: Array<[number, number, number]> = [];
  for (let i = 0; i < 360; i++) {
    const sx = strng() * 1024;
    const sy = 22 + strng() * 468;
    const sr = 1.0 + Math.pow(strng(), 3) * 4.2;
    stars.push([sx, sy, sr]);
  }
  stctx.strokeStyle = "rgba(255,228,158,0.34)";
  stctx.lineWidth = 1;
  for (let i = 0; i < stars.length - 1; i += 4) {
    const a = stars[i];
    const b = stars[(i + 1) % stars.length];
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 90) {
      stctx.beginPath();
      stctx.moveTo(a[0], a[1]);
      stctx.lineTo(b[0], b[1]);
      stctx.stroke();
    }
  }
  for (const [sx, sy, sr] of stars) {
    const rg = stctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 2.2);
    rg.addColorStop(0, "rgba(255,244,200,1)");
    rg.addColorStop(0.45, "rgba(232,190,104,0.85)");
    rg.addColorStop(1, "rgba(232,190,104,0)");
    stctx.fillStyle = rg;
    stctx.beginPath();
    stctx.arc(sx, sy, sr * 2.2, 0, Math.PI * 2);
    stctx.fill();
  }
  const starMap = track(finishTexture(stc, 1, 1, true));
  starMap.wrapT = THREE.ClampToEdgeWrapping;

  // 9. Drumhead Parchment (大鼓鼓面)
  const [dc, dctx] = makeCanvas(512, 512);
  const dg = dctx.createRadialGradient(256, 256, 24, 256, 256, 250);
  dg.addColorStop(0, "#f2e1bc");
  dg.addColorStop(0.75, "#ddc290");
  dg.addColorStop(1, "#aa8954");
  dctx.fillStyle = dg;
  dctx.fillRect(0, 0, 512, 512);

  dctx.strokeStyle = "#8f2c20";
  dctx.lineWidth = 10;
  dctx.beginPath();
  dctx.arc(256, 256, 210, 0, Math.PI * 2);
  dctx.stroke();
  dctx.strokeStyle = "#3a2518";
  dctx.lineWidth = 4;
  dctx.beginPath();
  dctx.arc(256, 256, 184, 0, Math.PI * 2);
  dctx.stroke();

  // Traditional swirling triple-tomoe / cloud emblem
  for (let i = 0; i < 3; i++) {
    dctx.save();
    dctx.translate(256, 256);
    dctx.rotate((i * Math.PI * 2) / 3);
    dctx.fillStyle = i % 2 === 0 ? "#8e2d20" : "#2d241c";
    dctx.beginPath();
    dctx.arc(0, -56, 48, 0, Math.PI * 2);
    dctx.fill();
    dctx.fillStyle = "#ead4a6";
    dctx.beginPath();
    dctx.arc(16, -68, 18, 0, Math.PI * 2);
    dctx.fill();
    dctx.restore();
  }
  const drumSkin = track(finishTexture(dc, 1, 1, true));

  // 10. Soft Warm Lantern Glow Sprite
  const [gc, gctx] = makeCanvas(128, 128);
  const gg = gctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  gg.addColorStop(0, "rgba(255,232,175,0.95)");
  gg.addColorStop(0.28, "rgba(255,184,96,0.45)");
  gg.addColorStop(0.65, "rgba(220,120,45,0.12)");
  gg.addColorStop(1, "rgba(220,120,45,0)");
  gctx.fillStyle = gg;
  gctx.fillRect(0, 0, 128, 128);
  const glowSprite = track(finishTexture(gc, 1, 1, true));
  glowSprite.wrapS = THREE.ClampToEdgeWrapping;
  glowSprite.wrapT = THREE.ClampToEdgeWrapping;

  // 11. Tower Name Plaque (水运仪象台)
  const [pc, pctx] = makeCanvas(512, 160);
  pctx.fillStyle = "#1c1816";
  pctx.fillRect(0, 0, 512, 160);
  pctx.strokeStyle = "#d4ab5a";
  pctx.lineWidth = 10;
  pctx.strokeRect(10, 10, 492, 140);
  pctx.strokeStyle = "#8a682e";
  pctx.lineWidth = 3;
  pctx.strokeRect(22, 22, 468, 116);
  pctx.fillStyle = "#e8c474";
  pctx.font = 'bold 68px "Noto Serif CJK SC", "AR PL UMing TW MBE", serif';
  pctx.textAlign = "center";
  pctx.textBaseline = "middle";
  pctx.fillText("水運儀象臺", 256, 82);
  const plaqueMap = track(finishTexture(pc, 1, 1, true));
  plaqueMap.wrapS = THREE.ClampToEdgeWrapping;
  plaqueMap.wrapT = THREE.ClampToEdgeWrapping;

  // 12. 12 Shichen Wooden Tablets (司辰木牌)
  const shichenMaps: THREE.CanvasTexture[] = SHICHEN_NAMES.map((ch, idx) => {
    const [tc, tctx] = makeCanvas(160, 256);
    const isDay = idx >= 3 && idx <= 8;
    tctx.fillStyle = isDay ? "#a33326" : "#1d2e4c";
    tctx.fillRect(0, 0, 160, 256);
    tctx.strokeStyle = "#e6bf6e";
    tctx.lineWidth = 8;
    tctx.strokeRect(8, 8, 144, 240);
    tctx.strokeStyle = "rgba(230,191,110,0.45)";
    tctx.lineWidth = 2;
    tctx.strokeRect(18, 18, 124, 220);
    tctx.fillStyle = "#f7e09e";
    tctx.font = 'bold 92px "Noto Serif CJK SC", "AR PL UKai CN", serif';
    tctx.textAlign = "center";
    tctx.textBaseline = "middle";
    tctx.fillText(ch, 80, 108);
    tctx.font = 'bold 34px "Noto Serif CJK SC", serif';
    tctx.fillText("時", 80, 198);
    const tm = track(finishTexture(tc, 1, 1, true));
    tm.wrapS = THREE.ClampToEdgeWrapping;
    tm.wrapT = THREE.ClampToEdgeWrapping;
    return tm;
  });

  return {
    woodMap,
    woodBump,
    darkWoodMap,
    lacquerMap,
    bronzeMap,
    bronzeBump,
    stoneMap,
    stoneBump,
    celadonMap,
    roofTileMap,
    roofTileBump,
    starMap,
    drumSkin,
    glowSprite,
    plaqueMap,
    shichenMaps,
    dispose: () => {
      for (const t of all) t.dispose();
    },
  };
}

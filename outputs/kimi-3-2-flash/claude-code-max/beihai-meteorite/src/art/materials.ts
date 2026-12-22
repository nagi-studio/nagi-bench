import * as THREE from "three";

export interface DynTexture {
  tex: THREE.CanvasTexture;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  update: () => void;
}

export function makeTexture(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  nearest = true,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = !nearest;
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = nearest ? THREE.NearestFilter : THREE.LinearFilter;
  tex.minFilter = nearest ? THREE.NearestFilter : THREE.LinearMipmapLinearFilter;
  if (nearest) tex.generateMipmaps = false;
  return tex;
}

export function repeatTex(tex: THREE.CanvasTexture, rx: number, ry: number): THREE.CanvasTexture {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  return tex;
}

function prng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexRgb(h: string): [number, number, number] {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function vary(hex: string, delta: number): string {
  const [r, g, b] = hexRgb(hex);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + delta)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

// ---------------- Architecture & surface textures ----------------

export function makeGreyBrickTexture(): THREE.CanvasTexture {
  return makeTexture(256, 256, (ctx, w, h) => {
    const r = prng(101);
    ctx.fillStyle = "#777b80";
    ctx.fillRect(0, 0, w, h);
    const bw = 32, bh = 16;
    for (let row = 0; row < h / bh; row++) {
      const off = row % 2 === 0 ? 0 : bw / 2;
      for (let col = -1; col < w / bw + 1; col++) {
        const x = col * bw + off, y = row * bh;
        const base = 84 + Math.floor(r() * 24);
        ctx.fillStyle = `rgb(${base - 3},${base},${base + 5})`;
        ctx.fillRect(x + 1, y + 1, bw - 2, bh - 2);
        // weathering speckles
        for (let k = 0; k < 8; k++) {
          ctx.fillStyle = r() > 0.5 ? "rgba(30,32,36,0.16)" : "rgba(200,205,210,0.12)";
          ctx.fillRect(x + 2 + Math.floor(r() * (bw - 4)), y + 2 + Math.floor(r() * (bh - 4)), 2, 2);
        }
      }
    }
  });
}

export function makePavingTexture(): THREE.CanvasTexture {
  return makeTexture(256, 256, (ctx, w, h) => {
    const r = prng(202);
    ctx.fillStyle = "#4b4e52";
    ctx.fillRect(0, 0, w, h);
    const s = 64;
    for (let y = 0; y < h; y += s) {
      for (let x = 0; x < w; x += s) {
        const v = 72 + Math.floor(r() * 18);
        ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
        ctx.fillRect(x + 2, y + 2, s - 4, s - 4);
        ctx.fillStyle = "rgba(25,28,30,0.18)";
        ctx.fillRect(x + 2, y + s - 6, s - 4, 4);
      }
    }
  });
}

export function makeRedDoorTexture(): THREE.CanvasTexture {
  return makeTexture(256, 512, (ctx, w, h) => {
    const r = prng(303);
    ctx.fillStyle = "#6e241b";
    ctx.fillRect(0, 0, w, h);
    for (let p = 0; p < 6; p++) {
      ctx.fillStyle = p % 2 === 0 ? "#772a20" : "#692119";
      ctx.fillRect(p * (w / 6) + 1, 0, w / 6 - 2, h);
      ctx.fillStyle = "rgba(30,8,5,0.35)";
      ctx.fillRect(p * (w / 6), 0, 2, h);
    }
    // peeling paint / wood grain streaks
    for (let i = 0; i < 140; i++) {
      ctx.fillStyle = r() > 0.5 ? "rgba(35,12,8,0.22)" : "rgba(150,70,48,0.2)";
      ctx.fillRect(Math.floor(r() * w), Math.floor(r() * h), 2, 8 + Math.floor(r() * 40));
    }
    // brass door studs (5 rows x 3 cols)
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 3; col++) {
        const cx = 36 + col * 44, cy = 60 + row * 42;
        ctx.fillStyle = "#8f6b2a";
        ctx.fillRect(cx - 7, cy - 7, 14, 14);
        ctx.fillStyle = "#c79c45";
        ctx.fillRect(cx - 5, cy - 6, 9, 9);
        ctx.fillStyle = "#e3c272";
        ctx.fillRect(cx - 4, cy - 5, 4, 4);
      }
    }
  });
}

export function makeWoodTexture(base = "#5b3d25", dark = "#3e2917"): THREE.CanvasTexture {
  return makeTexture(256, 256, (ctx, w, h) => {
    const r = prng(404);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = i % 2 === 0 ? dark : vary(base, 14);
      ctx.globalAlpha = 0.28 + r() * 0.25;
      const y = Math.floor(r() * h);
      ctx.fillRect(0, y, w, 1 + Math.floor(r() * 3));
    }
    ctx.globalAlpha = 1;
  });
}

export function makeConcreteTexture(): THREE.CanvasTexture {
  return makeTexture(256, 256, (ctx, w, h) => {
    const r = prng(505);
    ctx.fillStyle = "#565b60";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2400; i++) {
      ctx.fillStyle = r() > 0.5 ? "rgba(20,22,25,0.12)" : "rgba(180,185,190,0.1)";
      ctx.fillRect(Math.floor(r() * w), Math.floor(r() * h), 2 + Math.floor(r() * 4), 2 + Math.floor(r() * 3));
    }
    // damp stains dripping from top
    for (let i = 0; i < 8; i++) {
      const x = Math.floor(r() * w);
      const g = ctx.createLinearGradient(0, 0, 0, 120 + r() * 80);
      g.addColorStop(0, "rgba(24,28,32,0.35)");
      g.addColorStop(1, "rgba(24,28,32,0)");
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, 6 + r() * 18, 200);
    }
  });
}

export function makeVelvetTexture(base = "#1f2d27"): THREE.CanvasTexture {
  return makeTexture(64, 64, (ctx, w, h) => {
    const r = prng(606);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.12)";
      ctx.fillRect(Math.floor(r() * w), Math.floor(r() * h), 1, 2);
    }
  });
}

export function makeBrushedMetalTexture(): THREE.CanvasTexture {
  return makeTexture(128, 128, (ctx, w, h) => {
    const r = prng(707);
    ctx.fillStyle = "#5b636b";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 200; i++) {
      ctx.fillStyle = r() > 0.5 ? "rgba(210,220,230,0.08)" : "rgba(20,25,30,0.1)";
      ctx.fillRect(0, Math.floor(r() * h), w, 1);
    }
  });
}

export function makeLabelTexture(text: string, sub = ""): THREE.CanvasTexture {
  return makeTexture(256, 96, (ctx, w, h) => {
    ctx.fillStyle = "#e7e0cd";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#8c826a";
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = "#2b2822";
    ctx.font = 'bold 28px "Noto Serif CJK SC", "Songti SC", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, w / 2, sub ? 34 : h / 2);
    if (sub) {
      ctx.fillStyle = "#635c4d";
      ctx.font = '20px "Noto Sans CJK SC", sans-serif';
      ctx.fillText(sub, w / 2, 68);
    }
  });
}

export function makePlaqueTexture(line1: string, line2: string): THREE.CanvasTexture {
  return makeTexture(512, 192, (ctx, w, h) => {
    ctx.fillStyle = "#161b26";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#4f6c8c";
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = "#e8eef6";
    ctx.textAlign = "center";
    ctx.font = 'bold 46px "Noto Sans CJK SC", sans-serif';
    ctx.fillText(line1, w / 2, 82);
    ctx.fillStyle = "#8fb4e8";
    ctx.font = '26px "Noto Sans CJK SC", sans-serif';
    ctx.fillText(line2, w / 2, 138);
  });
}

// ---------------- Dynamic screens ----------------

/** Hutong public news screen: changes slide with absolute time. */
export function makeNewsScreen(): DynTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  let lastPhase = -1;

  const draw = (phase: number) => {
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = "#0c1d38";
    ctx.fillRect(0, 0, w, h);
    // grid lines (sci-fi broadcast look)
    ctx.strokeStyle = "rgba(80,150,230,0.12)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    // top news banner
    ctx.fillStyle = "#c8322b";
    ctx.fillRect(0, 0, 210, 64);
    ctx.fillStyle = "#fff";
    ctx.font = 'bold 38px "Noto Sans CJK SC", sans-serif';
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText("太空新闻", 28, 34);
    ctx.fillStyle = "#8bbcf0";
    ctx.font = '24px "Noto Sans CJK SC", sans-serif';
    ctx.textAlign = "right";
    ctx.fillText("CNSA · 联合航天网  20:14", w - 32, 34);

    // right-side illustration: blocky Earth arc + space elevator tower & ring station
    ctx.save();
    ctx.translate(770, 290);
    // blocky earth
    ctx.fillStyle = "#1f5c99";
    ctx.beginPath(); ctx.arc(0, 190, 210, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#3d8b5c";
    ctx.fillRect(-120, 10, 60, 28); ctx.fillRect(-40, -6, 80, 22); ctx.fillRect(60, 14, 70, 26);
    ctx.fillStyle = "rgba(255,140,70,0.35)";
    ctx.fillRect(-210, 26, 420, 14);
    // elevator tether
    ctx.strokeStyle = "#b9d8ff";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -190); ctx.stroke();
    // wheel station
    ctx.fillStyle = "#d5e2f0";
    ctx.fillRect(-70, -208, 140, 14); ctx.fillRect(-70, -190, 140, 12);
    ctx.fillRect(-70, -206, 16, 28); ctx.fillRect(54, -206, 16, 28);
    ctx.fillRect(-8, -212, 16, 40);
    // shipyard truss skeleton
    ctx.strokeStyle = "#6f8db0";
    ctx.lineWidth = 3;
    for (let k = 0; k < 6; k++) {
      ctx.strokeRect(100 + k * 16, -230 + k * 4, 16, 70);
    }
    ctx.restore();

    // headlines on left
    ctx.textAlign = "left";
    const headlines = [
      ["太空电梯全线贯通", "可控核聚变并网，世界重燃信心", "船坞尚未建起：通往舰队的路还很长"],
      ["恒星际舰队路线之争", "工质推进  VS  无工质辐射推进", "航天界高层争论持续升温"],
      ["无工质辐射推进", "被部分专家视为唯一出路", "资源与技术深渊：仍需一个世纪"],
    ];
    const [title, sub, foot] = headlines[Math.max(0, Math.min(2, phase))];
    ctx.fillStyle = "#eef5ff";
    ctx.font = 'bold 62px "Noto Serif CJK SC", "Songti SC", serif';
    ctx.fillText(title, 44, 170);
    ctx.fillStyle = "#7fc2ff";
    ctx.fillRect(44, 205, 90, 6);
    ctx.font = '34px "Noto Sans CJK SC", sans-serif';
    ctx.fillStyle = "#cfe3fa";
    ctx.fillText(sub, 44, 272);

    // lower-third ticker bar
    ctx.fillStyle = "rgba(14,36,68,0.95)";
    ctx.fillRect(0, 424, w, 88);
    ctx.fillStyle = "#d8b04c";
    ctx.fillRect(0, 424, 12, 88);
    ctx.fillStyle = "#eef3fa";
    ctx.font = '32px "Noto Sans CJK SC", sans-serif';
    ctx.fillText(foot, 36, 470);

    tex.needsUpdate = true;
  };

  return {
    tex, canvas, ctx,
    update() { draw(lastPhase < 0 ? 0 : lastPhase); },
  } as DynTexture & { _setPhase?: (p: number) => void };
}

/** Helper returning object with explicit setPhase method. */
export interface NewsScreen extends DynTexture {
  setPhase: (phase: number) => void;
}

export function createNewsScreen(): NewsScreen {
  const base = makeNewsScreen() as NewsScreen;
  // rebuild with proper phase setter
  const canvas = document.createElement("canvas");
  canvas.width = 1024; canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  let lastPhase = -1;
  const setPhase = (phase: number) => {
    const p = Math.max(0, Math.min(2, phase | 0));
    if (p === lastPhase) return;
    lastPhase = p;
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = "#0c1e3a"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(90,160,240,0.12)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.fillStyle = "#c8322b"; ctx.fillRect(0, 0, 210, 64);
    ctx.fillStyle = "#fff"; ctx.font = 'bold 38px "Noto Sans CJK SC", sans-serif';
    ctx.textBaseline = "middle"; ctx.textAlign = "left";
    ctx.fillText("太空新闻", 26, 34);
    ctx.fillStyle = "#8bbcf0"; ctx.font = '24px "Noto Sans CJK SC", sans-serif';
    ctx.textAlign = "right";
    ctx.fillText("联合航天网  20:14", w - 32, 34);

    // voxel-style Earth horizon illustration (blue ocean arc, cyan atmosphere rim, cloud streaks, sunset band)
    ctx.save();
    ctx.translate(770, 300);
    ctx.fillStyle = "#155098";
    ctx.beginPath(); ctx.arc(0, 190, 210, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#2c7cc4";
    ctx.fillRect(-185, 22, 370, 30);
    ctx.fillStyle = "#3f8c5a";
    ctx.fillRect(-120, 12, 55, 22); ctx.fillRect(-35, -4, 76, 20); ctx.fillRect(62, 16, 62, 20);
    ctx.fillStyle = "rgba(240,248,255,0.55)";
    ctx.fillRect(-150, 42, 90, 8); ctx.fillRect(20, 52, 110, 8);
    ctx.fillStyle = "rgba(255,140,60,0.85)";
    ctx.fillRect(-210, 2, 420, 9);
    ctx.strokeStyle = "#5be0ff";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 190, 210, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.strokeStyle = "#b9d8ff"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, -192); ctx.stroke();
    ctx.fillStyle = "#d5e2f0";
    ctx.fillRect(-70, -208, 140, 14); ctx.fillRect(-70, -190, 140, 12);
    ctx.fillRect(-70, -206, 16, 28); ctx.fillRect(54, -206, 16, 28);
    ctx.fillRect(-8, -212, 16, 40);
    ctx.strokeStyle = "#6f8db0"; ctx.lineWidth = 3;
    for (let k = 0; k < 6; k++) ctx.strokeRect(100 + k * 16, -230 + k * 4, 16, 70);
    ctx.restore();

    const headlines = [
      ["太空电梯全线贯通", "聚变并网，世界重燃信心", "通往恒星际舰队：船坞尚未建起"],
      ["恒星际飞船路线之争", "工质推进  VS  无工质辐射推进", "航天界高层争论持续升温"],
      ["无工质辐射推进", "被部分专家视为唯一出路", "技术深渊：准备或需一个世纪"],
    ];
    const [title, sub, foot] = headlines[p];
    ctx.textAlign = "left";
    ctx.fillStyle = "#eef5ff";
    ctx.font = 'bold 60px "Noto Serif CJK SC", "Songti SC", serif';
    ctx.fillText(title, 40, 168);
    ctx.fillStyle = "#7fc2ff"; ctx.fillRect(44, 202, 96, 6);
    ctx.font = '34px "Noto Sans CJK SC", sans-serif'; ctx.fillStyle = "#cfe3fa";
    ctx.fillText(sub, 44, 270);
    ctx.fillStyle = "rgba(14,36,68,0.95)"; ctx.fillRect(0, 424, w, 88);
    ctx.fillStyle = "#d8b04c"; ctx.fillRect(0, 424, 12, 88);
    ctx.fillStyle = "#eef3fa"; ctx.font = '32px "Noto Sans CJK SC", sans-serif';
    ctx.fillText(foot, 36, 470);
    tex.needsUpdate = true;
  };
  setPhase(0);
  return {
    tex, canvas, ctx,
    update: () => setPhase(lastPhase < 0 ? 0 : lastPhase),
    setPhase,
  };
}

/** CNC machine telemetry screen with live piece count 0..36. */
export interface CncScreen extends DynTexture {
  setState: (count: number, cutting: boolean) => void;
}
export function createCncScreen(): CncScreen {
  const canvas = document.createElement("canvas");
  canvas.width = 512; canvas.height = 384;
  const ctx = canvas.getContext("2d")!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  let lastCount = -1, lastCut = false;
  const setState = (count: number, cutting: boolean) => {
    const c = Math.max(0, Math.min(36, Math.round(count)));
    if (c === lastCount && cutting === lastCut) return;
    lastCount = c; lastCut = cutting;
    ctx.fillStyle = "#07131d";
    ctx.fillRect(0, 0, 512, 384);
    ctx.strokeStyle = "#1e4c68"; ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 500, 372);
    ctx.fillStyle = "#48d8ff";
    ctx.font = 'bold 30px "Noto Sans Mono", monospace, sans-serif';
    ctx.fillText("CNC-7  STONE LATHE", 28, 52);
    ctx.fillStyle = cutting ? "#ffae42" : "#48e890";
    ctx.font = 'bold 26px "Noto Sans CJK SC", sans-serif';
    ctx.fillText(cutting ? "状态：切割进给中" : c >= 36 ? "状态：批次完成" : "状态：待机", 28, 96);
    // parameter readouts
    ctx.font = '26px "Noto Sans Mono", monospace, sans-serif';
    ctx.fillStyle = "#9edcf5";
    ctx.fillText("Φ 8.50 mm   L  7.50 mm", 28, 146);
    ctx.fillText("RPM 12400   Fe-Ni Alloy", 28, 184);
    // big piece counter
    ctx.font = 'bold 118px "Noto Sans Mono", monospace';
    ctx.fillStyle = cutting ? "#8ef0ff" : "#7bf0b0";
    ctx.fillText(`${String(c).padStart(2, "0")}`, 28, 310);
    ctx.font = 'bold 44px "Noto Sans Mono", monospace';
    ctx.fillStyle = "#5aa4c4";
    ctx.fillText("/ 36", 205, 308);
    // progress bar
    ctx.fillStyle = "#102a3c"; ctx.fillRect(28, 334, 456, 22);
    ctx.fillStyle = "#35b8e8"; ctx.fillRect(28, 334, Math.round(456 * c / 36), 22);
    tex.needsUpdate = true;
  };
  setState(0, false);
  return { tex, canvas, ctx, update: () => setState(lastCount, lastCut), setState };
}

/** Red-header military document for the flashback. */
export function makeOfficialDocTexture(): THREE.CanvasTexture {
  return makeTexture(512, 704, (ctx, w, h) => {
    ctx.fillStyle = "#efe9d8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#b82222";
    ctx.font = 'bold 44px "Noto Serif CJK SC", "Songti SC", serif';
    ctx.textAlign = "center";
    ctx.fillText("太空军政治部文件", w / 2, 78);
    ctx.fillStyle = "#6b5f4c";
    ctx.font = '20px "Noto Sans CJK SC", sans-serif';
    ctx.fillText("太军政字〔2037〕第 14 号", w / 2, 116);
    ctx.fillStyle = "#b82222";
    ctx.fillRect(28, 136, w - 56, 5);
    ctx.fillStyle = "#26221c";
    ctx.font = 'bold 32px "Noto Serif CJK SC", "Songti SC", serif';
    ctx.fillText("太空军政工干部", w / 2, 202);
    ctx.fillText("增援未来计划实施批复", w / 2, 246);
    // text lines (abstract grey ink bars mimicking body copy)
    const r = prng(1234);
    for (let row = 0; row < 13; row++) {
      const len = row === 12 ? 200 : w - 96 - Math.floor(r() * 30);
      ctx.fillStyle = "#4b453a";
      ctx.fillRect(48, 296 + row * 25, len, 5);
    }
    // red seal (drawn flat on paper texture)
    ctx.strokeStyle = "rgba(190,30,30,0.82)";
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(330, 560, 64, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "rgba(190,30,30,0.82)";
    ctx.font = 'bold 28px serif';
    ctx.fillText("★", 330, 570);
    ctx.font = 'bold 16px "Noto Sans CJK SC", sans-serif';
    ctx.fillText("太空军政治部", 330, 608);
    ctx.fillStyle = "#3c372f";
    ctx.font = '22px "Noto Sans CJK SC", sans-serif';
    ctx.fillText("二〇三七年六月", 88, 600);
  });
}

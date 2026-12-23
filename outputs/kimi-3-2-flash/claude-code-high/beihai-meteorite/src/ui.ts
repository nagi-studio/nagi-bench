export interface OverlayState {
  exposure: number;
  titleAlpha: number;
  caption: string;
  captionAlpha: number;
  scopeAlpha: number;
  scopeZoomLabel: string;
  scopeRangeLabel: string;
  microAlpha: number;
  fadeBlack: number;
  endAlpha: number;
}

/**
 * DOM/SVG cinematic overlays (titles, location captions, optical scope reticle,
 * microscope eyepiece, fades & end credits). Speech subtitles are NOT handled
 * here — they come exclusively from voiceCues via mountCinematicControls.
 */
export class FilmOverlays {
  readonly root: HTMLDivElement;
  private titleBox: HTMLDivElement;
  private capBox: HTMLDivElement;
  private scopeSvg: SVGSVGElement;
  private scopeZoomText: SVGTextElement;
  private scopeRangeText: SVGTextElement;
  private microSvg: SVGSVGElement;
  private fadeDiv: HTMLDivElement;
  private endDiv: HTMLDivElement;
  private w = 1280;
  private h = 720;

  constructor(container: HTMLElement) {
    this.root = document.createElement("div");
    this.root.className = "meteor-overlay-root";
    this.root.innerHTML = `
      <style>
        .meteor-overlay-root { position: absolute; inset: 0; z-index: 12; pointer-events: none; overflow: hidden;
          font-family: "Noto Serif CJK SC", "Songti SC", "SimSun", Georgia, serif; }
        .mt-title { position: absolute; left: 50%; top: 37%; transform: translate(-50%, -50%);
          text-align: center; color: #f2ede2; opacity: 0; }
        .mt-title-main { font-size: clamp(44px, 6.8vw, 96px); font-weight: 600; letter-spacing: 0.38em;
          text-indent: 0.38em; text-shadow: 0 4px 32px rgba(0,0,0,0.9); }
        .mt-title-rule { width: 180px; height: 1px; margin: 18px auto 14px; background: linear-gradient(90deg, transparent, #d8b16a, transparent); }
        .mt-title-sub { font-size: clamp(12px, 1.15vw, 17px); letter-spacing: 0.52em; text-indent: 0.52em; color: #d8cbb0; opacity: 0.85; }
        .mt-caption { position: absolute; left: 3.6vw; top: 4.6vh; padding-left: 12px; border-left: 3px solid #d6ab5d;
          color: rgba(238,234,224,0.9); font-size: clamp(13px, 1.2vw, 19px); letter-spacing: 0.14em;
          text-shadow: 0 2px 8px rgba(0,0,0,0.9); opacity: 0; font-family: "Noto Sans CJK SC", system-ui, sans-serif; }
        .mt-fade { position: absolute; inset: 0; background: #000; opacity: 0; }
        .mt-end { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
          color: #e9e3d6; opacity: 0; text-align: center; }
        .mt-end-title { font-size: clamp(28px, 3.4vw, 48px); letter-spacing: 0.42em; text-indent: 0.42em; margin-bottom: 22px; }
        .mt-end-line { font-size: clamp(12px, 1.1vw, 16px); color: #b8b0a0; letter-spacing: 0.18em; margin-top: 8px;
          font-family: "Noto Sans CJK SC", system-ui, sans-serif; }
      </style>
      <div class="mt-fade"></div>
      <div class="mt-title">
        <div class="mt-title-main">陨石雨</div>
        <div class="mt-title-rule"></div>
        <div class="mt-title-sub">据刘慈欣《三体II：黑暗森林》改编</div>
      </div>
      <div class="mt-caption"></div>
      <div class="mt-end">
        <div class="mt-end-title">陨石雨</div>
        <div class="mt-end-line">原著 刘慈欣《三体II：黑暗森林》</div>
        <div class="mt-end-line">全部画面与声音由程序实时生成</div>
      </div>`;
    container.appendChild(this.root);
    this.fadeDiv = this.root.querySelector(".mt-fade")!;
    this.titleBox = this.root.querySelector(".mt-title")!;
    this.capBox = this.root.querySelector(".mt-caption")!;
    this.endDiv = this.root.querySelector(".mt-end")!;

    // SVG scope overlay
    this.scopeSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    this.scopeSvg.setAttribute("style", "position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none");
    this.scopeSvg.innerHTML = `
      <path class="sc-mask" fill="#000" fill-rule="evenodd" d="" />
      <circle class="sc-ring" fill="none" stroke="#1d2229" stroke-width="3" />
      <g class="sc-reticle" stroke="#0b0e12" stroke-width="1.3" opacity="0.95">
        <line class="rl-h" x1="0" y1="0" x2="0" y2="0" />
        <line class="rl-v" x1="0" y1="0" x2="0" y2="0" />
        <line class="rl-hl" stroke-width="4" stroke="#0b0e12" x1="0" y1="0" x2="0" y2="0" />
        <line class="rl-hr" stroke-width="4" stroke="#0b0e12" x1="0" y1="0" x2="0" y2="0" />
        <line class="rl-vt" stroke-width="4" stroke="#0b0e12" x1="0" y1="0" x2="0" y2="0" />
        <line class="rl-vb" stroke-width="4" stroke="#0b0e12" x1="0" y1="0" x2="0" y2="0" />
      </g>
      <g class="sc-dots" fill="#0b0e12"></g>
      <g class="sc-text" fill="#9ec4d8" opacity="0.72" font-family="ui-monospace, monospace" font-size="13">
        <text class="sc-zoom" x="0" y="0"></text>
        <text class="sc-range" x="0" y="0"></text>
      </g>`;
    this.root.appendChild(this.scopeSvg);
    this.scopeZoomText = this.scopeSvg.querySelector(".sc-zoom")!;
    this.scopeRangeText = this.scopeSvg.querySelector(".sc-range")!;

    // SVG microscope overlay
    this.microSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    this.microSvg.setAttribute("style", "position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none");
    this.microSvg.innerHTML = `
      <path class="mc-mask" fill="#020304" fill-rule="evenodd" d="" />
      <circle class="mc-rim" fill="none" stroke="#26303a" stroke-width="5" />
      <g stroke="#1d262e" stroke-width="1" opacity="0.5">
        <line class="mc-h" x1="0" y1="0" x2="0" y2="0" />
        <line class="mc-v" x1="0" y1="0" x2="0" y2="0" />
      </g>
      <text class="mc-label" fill="#d9e6ef" opacity="0.85" font-size="14" font-family="ui-monospace, monospace">400× · 火星无球粒陨石</text>`;
    this.root.appendChild(this.microSvg);
  }

  private svgSize(): void {
    const parent = this.root.parentElement;
    const w = parent ? parent.clientWidth || window.innerWidth : window.innerWidth;
    const h = parent ? parent.clientHeight || window.innerHeight : window.innerHeight;
    if (w === this.w && h === this.h) return;
    this.w = Math.max(1, w);
    this.h = Math.max(1, h);
    const vb = `0 0 ${this.w} ${this.h}`;
    this.scopeSvg.setAttribute("viewBox", vb);
    this.microSvg.setAttribute("viewBox", vb);
  }

  update(s: OverlayState): void {
    this.svgSize();
    const { w, h } = this;
    this.titleBox.style.opacity = s.titleAlpha.toFixed(3);
    this.titleBox.style.transform = `translate(-50%, calc(-50% - ${((1 - s.titleAlpha) * 8).toFixed(2)}px))`;
    this.capBox.textContent = s.caption;
    this.capBox.style.opacity = s.captionAlpha.toFixed(3);

    // Scope SVG
    if (s.scopeAlpha > 0.005) {
      this.scopeSvg.style.opacity = s.scopeAlpha.toFixed(3);
      const cx = w / 2;
      const cy = h * 0.5;
      const r = Math.min(w, h) * 0.415;
      const d = `M0,0 H${w} V${h} H0 Z M${cx + r},${cy} A${r},${r} 0 1,0 ${cx - r},${cy} A${r},${r} 0 1,0 ${cx + r},${cy} Z`;
      this.scopeSvg.querySelector(".sc-mask")!.setAttribute("d", d);
      const ring = this.scopeSvg.querySelector(".sc-ring") as SVGCircleElement;
      ring.setAttribute("cx", String(cx)); ring.setAttribute("cy", String(cy)); ring.setAttribute("r", String(r));
      const setLine = (sel: string, x1: number, y1: number, x2: number, y2: number) => {
        const l = this.scopeSvg.querySelector(sel) as SVGLineElement;
        l.setAttribute("x1", String(x1)); l.setAttribute("y1", String(y1));
        l.setAttribute("x2", String(x2)); l.setAttribute("y2", String(y2));
      };
      const inner = r * 0.72;
      setLine(".rl-h", cx - r, cy, cx + r, cy);
      setLine(".rl-v", cx, cy - r, cx, cy + r);
      setLine(".rl-hl", cx - r, cy, cx - inner, cy);
      setLine(".rl-hr", cx + inner, cy, cx + r, cy);
      setLine(".rl-vt", cx, cy - r, cx, cy - inner);
      setLine(".rl-vb", cx, cy + inner, cx, cy + r);
      // Mil-dots along crosshair
      const dotsG = this.scopeSvg.querySelector(".sc-dots") as SVGGElement;
      let html = "";
      for (let k = -5; k <= 5; k++) {
        if (k === 0) continue;
        const step = r * 0.085;
        for (const [dx, dy] of [[k * step, 0], [0, k * step]]) {
          const px = cx + dx;
          const py = cy + dy;
          if (Math.hypot(px - cx, py - cy) < inner - 8) html += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="1.6" />`;
        }
      }
      dotsG.innerHTML = html;
      this.scopeZoomText.setAttribute("x", String(cx - r * 0.66));
      this.scopeZoomText.setAttribute("y", String(cy + r * 0.62));
      this.scopeZoomText.textContent = s.scopeZoomLabel;
      this.scopeRangeText.setAttribute("x", String(cx + r * 0.36));
      this.scopeRangeText.setAttribute("y", String(cy + r * 0.62));
      this.scopeRangeText.textContent = s.scopeRangeLabel;
    } else {
      this.scopeSvg.style.opacity = "0";
    }

    // Microscope SVG
    if (s.microAlpha > 0.005) {
      this.microSvg.style.opacity = s.microAlpha.toFixed(3);
      const cx = w / 2;
      const cy = h * 0.5;
      const r = Math.min(w, h) * 0.4;
      const d = `M0,0 H${w} V${h} H0 Z M${cx + r},${cy} A${r},${r} 0 1,0 ${cx - r},${cy} A${r},${r} 0 1,0 ${cx + r},${cy} Z`;
      this.microSvg.querySelector(".mc-mask")!.setAttribute("d", d);
      const rim = this.microSvg.querySelector(".mc-rim") as SVGCircleElement;
      rim.setAttribute("cx", String(cx)); rim.setAttribute("cy", String(cy)); rim.setAttribute("r", String(r));
      this.microSvg.querySelector(".mc-label")!.setAttribute("x", String(cx - r * 0.45));
      this.microSvg.querySelector(".mc-label")!.setAttribute("y", String(cy + r * 0.82));
    } else {
      this.microSvg.style.opacity = "0";
    }

    this.fadeDiv.style.opacity = s.fadeBlack.toFixed(3);
    this.endDiv.style.opacity = s.endAlpha.toFixed(3);
  }
}

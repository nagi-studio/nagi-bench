import { fadeEnvelope, segmentProgress, smoothstep } from "@agentbench/cinematic-player";
import { BULLET_FLIGHT_START, BULLET_IMPACT_START, FILM_DURATION } from "../config";

export interface OverlayElements {
  fade: HTMLElement;
  titleCard: HTMLElement;
  endCard: HTMLElement;
  scopeOverlay: HTMLElement;
  scopeLabel: HTMLElement;
  scopeDist: HTMLElement;
  scopeFlight: HTMLElement;
  locationTag: HTMLElement;
}

export function getOverlayElements(): OverlayElements {
  return {
    fade: document.querySelector<HTMLElement>("#cine-fade")!,
    titleCard: document.querySelector<HTMLElement>("#title-card")!,
    endCard: document.querySelector<HTMLElement>("#end-card")!,
    scopeOverlay: document.querySelector<HTMLElement>("#scope-overlay")!,
    scopeLabel: document.querySelector<HTMLElement>("#scope-label")!,
    scopeDist: document.querySelector<HTMLElement>("#scope-dist")!,
    scopeFlight: document.querySelector<HTMLElement>("#scope-flight")!,
    locationTag: document.querySelector<HTMLElement>("#location-tag")!,
  };
}

interface LocationStamp {
  start: number;
  end: number;
  text: string;
}

const LOCATION_STAMPS: LocationStamp[] = [
  { start: 16.0, end: 21.8, text: "北京 · 胡同深处四合院" },
  { start: 31.3, end: 36.6, text: "同步轨道 · 未完成的太空船坞" },
  { start: 98.4, end: 103.8, text: "太空军研究所 · 模型车间 · 夜间" },
  { start: 124.5, end: 129.6, text: "隐蔽地下室" },
  { start: 158.8, end: 164.8, text: "同步轨道 · 距黄河空间站 5.0 KM" },
  { start: 174.3, end: 179.4, text: "一号基地 · 舱室" },
];

/**
 * Pure function of absolute film time — deterministic under play, pause, and seek.
 */
export function updateOverlays(ui: OverlayElements, time: number): void {
  // Opening poster title card visible cleanly at t=0, fades smoothly out 5.8..8.2s
  const titleAlpha = time <= 5.6 ? 1 : 1 - smoothstep(segmentProgress(time, 5.6, 8.2));
  ui.titleCard.style.opacity = titleAlpha.toFixed(3);
  ui.titleCard.style.display = titleAlpha > 0.005 ? "block" : "none";

  // Match cuts & chapter black dips
  let black = 0;
  // Cold open match-cut blink
  black = Math.max(black, fadeEnvelope(time, 15.15, 16.05, 0.25, 0.35));
  // Flash into dock & back
  black = Math.max(black, fadeEnvelope(time, 30.8, 31.35, 0.2, 0.2));
  black = Math.max(black, fadeEnvelope(time, 38.25, 38.75, 0.2, 0.2));
  // Courtyard -> CNC Workshop
  black = Math.max(black, fadeEnvelope(time, 97.4, 98.45, 0.5, 0.35));
  // Workshop breaker off -> Basement
  black = Math.max(black, fadeEnvelope(time, 123.3, 124.45, 0.45, 0.35));
  // Basement bulb snap -> Orbit blinding reveal
  black = Math.max(black, fadeEnvelope(time, 157.3, 158.45, 0.45, 0.35));
  // Final fade to void black for credits
  black = Math.max(black, smoothstep(segmentProgress(time, 312.6, 314.8)));
  ui.fade.style.opacity = Math.min(1, black).toFixed(3);

  // Scope reticle overlay active cleanly on optical telephoto POV shots
  const scopeA = fadeEnvelope(time, 198.0, 229.0, 0.3, 0.3);
  const scopeB = fadeEnvelope(time, 266.0, 271.2, 0.22, 0.22);
  const scopeC = fadeEnvelope(time, 274.2, 278.4, 0.22, 0.22);
  const scopeD = fadeEnvelope(time, 289.2, 297.6, 0.25, 0.35);
  const scopeAlpha = Math.max(scopeA, scopeB, scopeC, scopeD);
  ui.scopeOverlay.style.opacity = scopeAlpha.toFixed(3);
  if (scopeAlpha > 0.01) {
    if (time >= 213.0 && time < 229.0) {
      ui.scopeLabel.textContent = "OPT · 40×";
      ui.scopeDist.textContent = "RNG 5.00 KM";
    } else if (time >= 266.0 && time < 278.4) {
      ui.scopeLabel.textContent = "OPT · 32×";
      ui.scopeDist.textContent = "V0 500 M/S";
    } else {
      ui.scopeLabel.textContent = "OPT · 16×";
      ui.scopeDist.textContent = "RNG 5.00 KM";
    }

    if (time >= BULLET_FLIGHT_START && time <= BULLET_IMPACT_START + 0.5) {
      const elapsed = Math.min(10.0, Math.max(0, time - BULLET_FLIGHT_START));
      ui.scopeFlight.textContent = elapsed >= 10.0
        ? "IMPACT · 10.0 S"
        : `FLIGHT ${elapsed.toFixed(1)} / 10.0 S`;
    } else {
      ui.scopeFlight.textContent = "";
    }
  }

  // Location stamps
  let activeStamp: string | null = null;
  let stampAlpha = 0;
  for (const s of LOCATION_STAMPS) {
    if (time >= s.start && time <= s.end) {
      activeStamp = s.text;
      stampAlpha = fadeEnvelope(time, s.start, s.end, 0.45, 0.55);
      break;
    }
  }
  if (activeStamp) {
    ui.locationTag.textContent = activeStamp;
    ui.locationTag.style.opacity = stampAlpha.toFixed(3);
  } else {
    ui.locationTag.style.opacity = "0";
  }

  // End credits card
  const endAlpha = smoothstep(segmentProgress(time, 313.8, 315.4))
    * (time >= FILM_DURATION - 0.01 ? 1 : 1);
  ui.endCard.style.opacity = endAlpha.toFixed(3);
  ui.endCard.style.display = endAlpha > 0.005 ? "flex" : "none";
}

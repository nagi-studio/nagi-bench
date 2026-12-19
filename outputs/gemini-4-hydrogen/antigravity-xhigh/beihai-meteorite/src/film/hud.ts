import { fadeEnvelope } from "@agentbench/cinematic-player";

export interface HudElements {
  fadeOverlay: HTMLElement;
  scopeOverlay: HTMLElement;
  scopeReadout: HTMLElement;
  titleOverlay: HTMLElement;
  titleKicker: HTMLElement;
  titleMain: HTMLElement;
  titleSub: HTMLElement;
}

export function queryHudElements(): HudElements {
  return {
    fadeOverlay: document.getElementById("fade-overlay")!,
    scopeOverlay: document.getElementById("scope-overlay")!,
    scopeReadout: document.getElementById("scope-readout")!,
    titleOverlay: document.getElementById("title-overlay")!,
    titleKicker: document.getElementById("title-kicker")!,
    titleMain: document.getElementById("title-main")!,
    titleSub: document.getElementById("title-sub")!,
  };
}

function transitionDip(time: number, center: number, halfWidth: number): number {
  const dist = Math.abs(time - center);
  if (dist >= halfWidth) return 0;
  return Math.cos((dist / halfWidth) * (Math.PI * 0.5));
}

export function updateHud(
  hud: HudElements,
  time: number,
  scopeActive: boolean,
  scopeText: string,
): void {
  // Keep t = 0 bright and legible for the opening frame before Play is pressed!
  let fade = 0;
  fade = Math.max(fade, transitionDip(time, 13.9, 0.5));
  fade = Math.max(fade, transitionDip(time, 19.0, 0.55));
  fade = Math.max(fade, transitionDip(time, 76.0, 0.45));
  fade = Math.max(fade, transitionDip(time, 120.0, 0.45));
  if (time >= 243.5) {
    fade = Math.max(fade, Math.min(0.92, (time - 243.5) / 1.8));
  }
  hud.fadeOverlay.style.opacity = fade.toFixed(3);

  hud.scopeOverlay.style.opacity = scopeActive ? "1" : "0";
  if (scopeActive) {
    hud.scopeReadout.textContent = scopeText;
  }

  // Title cards
  const introTitleEnv = fadeEnvelope(time, 14.3, 18.6, 0.7, 0.7);
  const outroTitleEnv = fadeEnvelope(time, 244.4, 251.8, 1.0, 0.8);

  if (introTitleEnv > 0.01) {
    hud.titleOverlay.style.opacity = introTitleEnv.toFixed(3);
    hud.titleKicker.textContent = "THREE-BODY · DARK FOREST";
    hud.titleMain.textContent = "陨 石 雨";
    hud.titleSub.textContent = "同步轨道 · 距黄河空间站五公里";
  } else if (outroTitleEnv > 0.01) {
    hud.titleOverlay.style.opacity = outroTitleEnv.toFixed(3);
    hud.titleKicker.textContent = "改编自刘慈欣《三体II：黑暗森林》";
    hud.titleMain.textContent = "全 剧 终";
    hud.titleSub.textContent = "章北海 · 致未来航向星海的人";
  } else {
    hud.titleOverlay.style.opacity = "0";
  }
}

import { clamp01, easeInOut, lerp, smooth } from "./art";

interface OverlayEls {
  fade: HTMLElement;
  scope: HTMLElement;
  scopeMode: HTMLElement;
  scopeLeft: HTMLElement;
  scopeLeftValue: HTMLElement;
  scopeRight: HTMLElement | null;
  scopeRightValue: HTMLElement;
  chapter: HTMLElement;
  chapterAct: HTMLElement;
  chapterTitle: HTMLElement;
  chapterSub: HTMLElement;
  titleOpen: HTMLElement;
  titleClose: HTMLElement;
}

let els: OverlayEls | null = null;

function ensureEls(): OverlayEls | null {
  if (els) return els;
  if (typeof document === "undefined") return null;
  const get = (id: string) => document.getElementById(id);
  const fade = get("fade");
  const scope = get("scope");
  const scopeMode = get("scope-mode-label");
  const scopeLeft = get("scope-left");
  const scopeLeftValue = get("scope-left-value");
  const scopeRightValue = get("scope-right-value");
  const chapter = get("chapter");
  const chapterAct = get("chapter-act");
  const chapterTitle = get("chapter-title");
  const chapterSub = get("chapter-sub");
  const titleOpen = get("title-open");
  const titleClose = get("title-close");
  if (!fade || !scope || !scopeMode || !scopeLeft || !scopeLeftValue || !scopeRightValue || !chapter || !chapterAct || !chapterTitle || !chapterSub || !titleOpen || !titleClose) {
    return null;
  }
  els = {
    fade,
    scope,
    scopeMode,
    scopeLeft,
    scopeLeftValue,
    scopeRight: null,
    scopeRightValue,
    chapter,
    chapterAct,
    chapterTitle,
    chapterSub,
    titleOpen,
    titleClose,
  };
  return els;
}

function inOutEnvelope(t: number, start: number, end: number, fadeIn: number, fadeOut: number): number {
  if (t <= start || t >= end) return 0;
  const a = smooth(clamp01((t - start) / Math.max(0.001, fadeIn)));
  const b = smooth(clamp01((end - t) / Math.max(0.001, fadeOut)));
  return Math.min(a, b);
}

interface ChapterDef {
  start: number;
  end: number;
  act: string;
  title: string;
  sub: string;
}

const CHAPTERS: ChapterDef[] = [
  { start: 13.0, end: 75.0, act: "第一幕", title: "陨石收藏者", sub: "北京 · 胡同深处" },
  { start: 75.0, end: 103.0, act: "第二幕", title: "增援未来", sub: "太空军研究所 · 深夜" },
  { start: 103.0, end: 131.0, act: "第三幕", title: "三十六段", sub: "模型制作车间 · 无人" },
  { start: 131.0, end: 166.0, act: "第四幕", title: "地下室的枪声", sub: "北京 · 某处地下室" },
  { start: 166.0, end: 279.0, act: "第五幕", title: "黄河站日落", sub: "同步轨道 · 距地面三万六千公里" },
  { start: 279.0, end: 305.0, act: "第六幕", title: "星尘", sub: "黑暗森林 · 危机纪元" },
];

function fadeAmount(t: number): number {
  let a = 0;
  // opening: the starfield is already visible on the first frame, then settles out of dusk
  if (t < 1.8) a = Math.max(a, 0.42 * (1 - smooth(clamp01(t / 1.8))));
  // title -> hutong
  if (t >= 12.15 && t < 13.0) a = Math.max(a, smooth(clamp01((t - 12.15) / 0.85)));
  if (t >= 13.0 && t < 14.0) a = Math.max(a, 1 - smooth(clamp01((t - 13.0) / 1.0)));
  // act break before orbit
  if (t >= 165.35 && t < 166.0) a = Math.max(a, smooth(clamp01((t - 165.35) / 0.65)));
  if (t >= 166.0 && t < 166.85) a = Math.max(a, 1 - smooth(clamp01((t - 166.0) / 0.85)));
  // final fade
  if (t >= 314.0) a = Math.max(a, smooth(clamp01((t - 314.0) / 3.4)));
  return clamp01(a);
}

function scopeState(t: number): { opacity: number; mode: "search" | "aim" | "impact"; targets: boolean; label: string; left: string; leftValue: string; rightValue: string } {
  // shot 16: target search, 219 - 232
  if (t >= 219.0 && t <= 232.05) {
    const opacity = Math.min(smooth(clamp01((t - 219.0) / 0.35)), 1 - smooth(clamp01((t - 231.8) / 0.25)));
    const aimed = t >= 226.6;
    return {
      opacity,
      mode: aimed ? "aim" : "search",
      targets: t >= 221.4,
      label: aimed ? "目标锁定" : "光学搜索",
      left: "距离",
      leftValue: "10.0 KM",
      rightValue: aimed ? "T−" + Math.max(0, 252 - t).toFixed(1) + "s" : "T+" + (t - 219).toFixed(1) + "s",
    };
  }
  // shot 18: aim, 243 - 252
  if (t >= 243.0 && t <= 252.05) {
    const opacity = Math.min(smooth(clamp01((t - 243.0) / 0.3)), 1 - smooth(clamp01((t - 251.8) / 0.25)));
    return {
      opacity,
      mode: "aim",
      targets: true,
      label: "目标锁定",
      left: "弹道",
      leftValue: "真空 · 无风偏",
      rightValue: "T−" + Math.max(0, 252 - t).toFixed(1) + "s",
    };
  }
  // shot 20: impact observation, 262 - 279
  if (t >= 262.0 && t <= 279.05) {
    const opacity = Math.min(smooth(clamp01((t - 262.0) / 0.18)), 1 - smooth(clamp01((t - 278.5) / 0.5)));
    return {
      opacity,
      mode: "impact",
      targets: false,
      label: "着弹观察",
      left: "飞行时间",
      leftValue: "10.0 S",
      rightValue: "T+" + Math.max(0, t - 252).toFixed(1) + "s",
    };
  }
  return { opacity: 0, mode: "search", targets: false, label: "", left: "", leftValue: "", rightValue: "" };
}

let lastScopeMode = "";

export function updateOverlays(t: number): void {
  const e = ensureEls();
  if (!e) return;

  // fade
  e.fade.style.opacity = fadeAmount(t).toFixed(4);

  // chapters
  let chapterShown = false;
  for (const ch of CHAPTERS) {
    if (t >= ch.start && t <= ch.end) {
      const env = inOutEnvelope(t, ch.start, ch.end + 0.01, 1.4, 1.6);
      if (e.chapterAct.textContent !== ch.act) e.chapterAct.textContent = ch.act;
      if (e.chapterTitle.textContent !== ch.title) e.chapterTitle.textContent = ch.title;
      if (e.chapterSub.textContent !== ch.sub) e.chapterSub.textContent = ch.sub;
      e.chapter.style.opacity = env.toFixed(3);
      e.chapter.style.transform = `translateX(${(1 - env) * -10}px)`;
      chapterShown = true;
      break;
    }
  }
  if (!chapterShown) e.chapter.style.opacity = "0";

  // opening title
  if (t >= 2.15 && t <= 11.95) {
    const env = inOutEnvelope(t, 2.15, 11.95, 1.75, 1.9);
    e.titleOpen.style.opacity = env.toFixed(3);
    const scale = lerp(1.035, 1.0, easeInOut(clamp01((t - 2.15) / 9.8)));
    e.titleOpen.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(4)})`;
  } else {
    e.titleOpen.style.opacity = "0";
  }

  // closing title
  if (t >= 306.4 && t <= 315.4) {
    const env = inOutEnvelope(t, 306.4, 315.4, 2.6, 1.4);
    e.titleClose.style.opacity = env.toFixed(3);
    const scale = lerp(1.02, 1.0, easeInOut(clamp01((t - 306.4) / 7.5)));
    e.titleClose.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(4)})`;
  } else {
    e.titleClose.style.opacity = "0";
  }

  // optical scope
  const scope = scopeState(t);
  e.scope.style.opacity = scope.opacity.toFixed(3);
  e.scope.classList.toggle("visible", scope.opacity > 0.01);
  e.scope.classList.toggle("targets", scope.targets);
  e.scope.dataset.mode = scope.mode;
  if (scope.opacity > 0.01) {
    if (lastScopeMode !== scope.mode) {
      lastScopeMode = scope.mode;
      // retrigger impact kick animation by forcing a frame with the new mode
      e.scope.dataset.mode = scope.mode;
    }
    if (e.scopeMode.textContent !== scope.label) e.scopeMode.textContent = scope.label;
    if (e.scopeLeft.textContent !== scope.left) e.scopeLeft.textContent = scope.left;
    if (e.scopeLeftValue.textContent !== scope.leftValue) e.scopeLeftValue.textContent = scope.leftValue;
    if (e.scopeRightValue.textContent !== scope.rightValue) e.scopeRightValue.textContent = scope.rightValue;
  }
}

export function hideOverlaysForFrame(): void {
  const e = ensureEls();
  if (!e) return;
  e.fade.style.opacity = "1";
  e.titleOpen.style.opacity = "0";
  e.titleClose.style.opacity = "0";
  e.chapter.style.opacity = "0";
  e.scope.style.opacity = "0";
}

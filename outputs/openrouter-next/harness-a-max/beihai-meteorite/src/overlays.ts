import { T } from "./timeline";

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smooth(u: number): number {
  const x = clamp01(u);
  return x * x * (3 - 2 * x);
}

function envelope(t: number, start: number, end: number, fadeIn: number, fadeOut: number): number {
  if (t < start || t > end) return 0;
  const a = fadeIn > 0 ? smooth((t - start) / fadeIn) : 1;
  const b = fadeOut > 0 ? 1 - smooth((t - (end - fadeOut)) / fadeOut) : 1;
  return Math.min(a, b);
}

interface StampSpan {
  start: number;
  end: number;
  text: string;
}

const STAMPS: StampSpan[] = [
  { start: 10.3, end: 14.9, text: "北京 · 胡同深处" },
  { start: 173.5, end: 177.8, text: "太空军研究所 · 模型车间" },
  { start: 195.65, end: 199.5, text: "隐秘地下室" },
  { start: 231.55, end: 236.4, text: "同步轨道 · 黄河站外" },
  { start: 239.65, end: 243.8, text: "一号基地 · 舱室" },
];

export interface OverlayState {
  title: number;
  endCard: number;
  scope: number;
  fade: number;
  stampText: string;
  stampOpacity: number;
  scopeDx: number;
  scopeDy: number;
  vignette: number;
}

export function computeOverlays(t: number): OverlayState {
  const title = envelope(t, 4.75, 9.35, 0.75, 1.05);
  const endCard = envelope(t, 343.4, 347.4, 0.95, 0.85);

  const scopeWindows: Array<[number, number]> = [
    [T.spaceHatchOutStart + 2.0, T.spaceFormStart],
    [T.spaceScopeStart, T.spaceGloveStart],
    [T.spaceReload2End, T.spaceFlightStart],
    [T.spaceImpactEnd, T.spaceLipEnd],
  ];
  let scope = 0;
  for (const [s, e] of scopeWindows) scope = Math.max(scope, envelope(t, s, e, 0.24, 0.24));

  let fade = 0;
  // brief dip through black between Act I and office chapter
  const roomCut = T.roomEnd;
  if (Math.abs(t - roomCut) < 0.42) fade = Math.max(fade, 1 - Math.abs(t - roomCut) / 0.42);
  // final fade into end card black
  if (t >= 341.6 && t <= 344.4) fade = Math.max(fade, smooth((t - 341.6) / 2.8));
  else if (t > 344.4) fade = 1;

  let stampText = "";
  let stampOpacity = 0;
  for (const s of STAMPS) {
    const op = envelope(t, s.start, s.end, 0.45, 0.45);
    if (op > 0) {
      stampText = s.text;
      stampOpacity = op;
    }
  }

  const scopeDx = scope > 0 ? Math.sin(t * 1.35) * 3.2 + Math.sin(t * 0.53) * 2.1 : 0;
  const scopeDy = scope > 0 ? Math.cos(t * 1.12) * 2.8 + Math.sin(t * 0.61) * 1.6 : 0;
  const vignette = 0.42 + scope * 0.3;

  return { title, endCard, scope, fade, stampText, stampOpacity, scopeDx, scopeDy, vignette };
}

export function mountOverlayDriver(): (time: number) => void {
  const title = document.getElementById("title-card")!;
  const endCard = document.getElementById("end-card")!;
  const scope = document.getElementById("scope-overlay")!;
  const scopeSvg = scope.querySelector<HTMLElement>(".scope-svg")!;
  const fade = document.getElementById("fade-layer")!;
  const stamp = document.getElementById("stamp")!;
  const stampText = stamp.querySelector<HTMLElement>(".stamp-text")!;
  const vignette = document.getElementById("vignette")!;

  let lastStamp = "";
  return (time: number) => {
    const s = computeOverlays(time);
    title.style.opacity = s.title.toFixed(3);
    endCard.style.opacity = s.endCard.toFixed(3);
    scope.style.opacity = s.scope.toFixed(3);
    scopeSvg.style.transform = `translate(calc(-50% + ${s.scopeDx.toFixed(2)}px), calc(-50% + ${s.scopeDy.toFixed(2)}px))`;
    fade.style.opacity = s.fade.toFixed(3);
    vignette.style.opacity = (s.vignette / 0.45).toFixed(3);
    if (s.stampText !== lastStamp) {
      stampText.textContent = s.stampText;
      lastStamp = s.stampText;
    }
    stamp.style.opacity = s.stampOpacity.toFixed(3);
  };
}

/**
 * The 2D layer is authored for a 1920x1080 viewport and scaled as a whole to the window
 * (CSS `transform: scale(var(--ui))`), so panels keep their proportions at any size and
 * never start to overlap on small windows.
 */
const DESIGN_W = 1920;
const DESIGN_H = 1080;
const MIN = 0.6;
const MAX = 2;

let current = 1;
const listeners = new Set<() => void>();

function compute(): number {
  const s = Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H);
  return Math.min(MAX, Math.max(MIN, s));
}

/** Current scale factor (1 on a 1080p window). */
export function uiScale(): number {
  return current;
}

/** Called whenever the window size changes the scale. */
export function watchUiScale(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** Publish `--ui` on the root element and keep it up to date. Call once at start-up. */
export function installUiScale(): void {
  const apply = (force: boolean): void => {
    const next = compute();
    if (!force && Math.abs(next - current) < 1e-3) return;
    current = next;
    document.documentElement.style.setProperty('--ui', next.toFixed(4));
    for (const fn of listeners) fn();
  };
  apply(true);
  window.addEventListener('resize', () => apply(false));
}

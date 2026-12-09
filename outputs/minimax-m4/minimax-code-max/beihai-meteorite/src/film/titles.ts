import { ramp } from "../stage/units";

/**
 * Title cards and the end credit, drawn over the picture as plain DOM text.
 * Opacity is a pure function of film time.
 */
export function createTitles(root: HTMLElement): (time: number) => void {
  root.innerHTML = `
    <div class="card" data-card="open">
      <div class="zh">陨石</div>
      <div class="en">METEORITE</div>
    </div>
    <div class="card" data-card="end">
      <div class="zh">陨石雨</div>
      <div class="en">A METEORITE SHOWER</div>
    </div>
    <div class="credit" data-card="credit">
      <div>改编自 刘慈欣《三体II·黑暗森林》</div>
      <div>Three.js 程序化体素短片 · 画面与声音全部由代码生成</div>
    </div>`;
  const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-card]"));

  const opacity = (card: string, t: number): number => {
    switch (card) {
      case "open":
        return Math.min(ramp(t, 20.2, 21.3), 1 - ramp(t, 23.4, 24.4));
      case "end":
        return Math.min(ramp(t, 333.8, 335.2), 1 - ramp(t, 338.4, 339.6));
      case "credit":
        return Math.min(ramp(t, 335.8, 337.0), 1 - ramp(t, 338.4, 339.6));
      default:
        return 0;
    }
  };

  return (time: number) => {
    for (const el of cards) el.style.opacity = opacity(el.dataset.card ?? "", time).toFixed(3);
  };
}

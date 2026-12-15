import * as THREE from "three";

export interface TitleState {
  opacity: number;
  kicker?: string;
  main?: string;
  sub?: string;
  credit?: string;
  chapter?: boolean;
}

export interface ScopeTargetRow {
  label: string;
  status: string;
  locked: boolean;
}

export interface ScopeBracket {
  world: THREE.Vector3;
  camera: THREE.Camera;
  label: string;
  sub?: string;
  visible?: boolean;
  locked?: boolean;
  flash?: boolean;
  scale?: number;
}

export interface ScopeState {
  visible: boolean;
  mode?: string;
  sub?: string;
  state?: string;
  clock?: string;
  extra?: string;
  timer?: string;
  timerLabel?: string;
  targets?: ScopeTargetRow[];
  brackets?: ScopeBracket[];
  status?: string;
  timecode?: string;
}

/** DOM cinema overlays: title, scope HUD, credits, location tags, fades. Subtitles belong to the runtime controls. */
export class FilmOverlay {
  private fade: HTMLElement;
  private locationTag: HTMLElement;
  private locationText: HTMLElement;
  private titleLayer: HTMLElement;
  private titleKicker: HTMLElement;
  private titleMain: HTMLElement;
  private titleSub: HTMLElement;
  private titleCredit: HTMLElement;
  private creditsLayer: HTMLElement;
  private creditsInner: HTMLElement;
  private scopeLayer: HTMLElement;
  private scopeMode: HTMLElement;
  private scopeSub: HTMLElement;
  private scopeState: HTMLElement;
  private scopeClock: HTMLElement;
  private scopeExtra: HTMLElement;
  private scopeTimer: HTMLElement;
  private scopeTimerLabel: HTMLElement;
  private scopeTargets: HTMLElement;
  private scopeStatus: HTMLElement;
  private scopeBrackets: HTMLElement;
  private startHint: HTMLElement;
  private bracketEls: HTMLElement[] = [];

  constructor() {
    const q = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
    this.fade = q("fade-layer");
    this.locationTag = q("location-tag");
    this.locationText = q("location-text");
    this.titleLayer = q("title-layer");
    this.titleKicker = q("title-kicker");
    this.titleMain = q("title-main");
    this.titleSub = q("title-sub");
    this.titleCredit = q("title-credit");
    this.creditsLayer = q("credits-layer");
    this.creditsInner = this.creditsLayer.querySelector(".credits-inner") as HTMLElement;
    this.scopeLayer = q("scope-layer");
    this.scopeMode = q("scope-mode");
    this.scopeSub = q("scope-sub");
    this.scopeState = q("scope-state");
    this.scopeClock = q("scope-clock");
    this.scopeExtra = q("scope-extra");
    this.scopeTimer = q("scope-timer");
    this.scopeTimerLabel = q("scope-timer-label");
    this.scopeTargets = q("scope-targets");
    this.scopeStatus = q("scope-status");
    this.scopeBrackets = q("scope-brackets");
    this.startHint = q("start-hint");

    for (let i = 0; i < 6; i++) {
      const el = document.createElement("div");
      el.className = "scope-bracket";
      el.innerHTML = `<i></i><i></i><i></i><i></i><b></b><em></em>`;
      this.scopeBrackets.appendChild(el);
      this.bracketEls.push(el);
    }
  }

  setFade(opacity: number): void {
    const v = Math.max(0, Math.min(1, opacity));
    this.fade.style.opacity = String(v);
    this.fade.style.display = v <= 0.002 ? "none" : "block";
  }

  setLocation(text: string, opacity: number): void {
    if (this.locationText.textContent !== text) this.locationText.textContent = text;
    const v = Math.max(0, Math.min(1, opacity));
    this.locationTag.style.opacity = String(v);
    this.locationTag.style.display = v <= 0.002 ? "none" : "flex";
  }

  setTitle(state: TitleState | null): void {
    if (!state || state.opacity <= 0.002) {
      this.titleLayer.style.opacity = "0";
      this.titleLayer.style.display = "none";
      return;
    }
    this.titleLayer.style.display = "flex";
    this.titleLayer.classList.toggle("chapter", Boolean(state.chapter));
    this.titleLayer.style.opacity = String(Math.max(0, Math.min(1, state.opacity)));
    if (state.kicker !== undefined) this.titleKicker.textContent = state.kicker;
    if (state.main !== undefined) this.titleMain.textContent = state.main;
    if (state.sub !== undefined) this.titleSub.textContent = state.sub;
    if (state.credit !== undefined) this.titleCredit.textContent = state.credit;
  }

  setCredits(opacity: number, scroll = 0): void {
    const v = Math.max(0, Math.min(1, opacity));
    this.creditsLayer.style.opacity = String(v);
    this.creditsLayer.style.display = v <= 0.002 ? "none" : "flex";
    this.creditsInner.style.transform = `translateY(${(-scroll * 14).toFixed(2)}px)`;
  }

  setStartHint(visible: boolean): void {
    this.startHint.style.opacity = visible ? "1" : "0";
    this.startHint.style.display = visible ? "block" : "none";
  }

  updateScope(state: ScopeState | null): void {
    if (!state || !state.visible) {
      this.scopeLayer.classList.remove("active");
      return;
    }
    this.scopeLayer.classList.add("active");
    if (state.mode !== undefined) this.scopeMode.textContent = state.mode;
    if (state.sub !== undefined) this.scopeSub.textContent = state.sub;
    if (state.state !== undefined) this.scopeState.textContent = state.state;
    if (state.clock !== undefined) this.scopeClock.textContent = state.clock;
    if (state.extra !== undefined) this.scopeExtra.textContent = state.extra;
    this.scopeTimer.textContent = state.timer ?? "";
    this.scopeTimerLabel.textContent = state.timerLabel ?? "";
    if (state.status !== undefined) this.scopeStatus.textContent = state.status;

    // target list
    if (state.targets && state.targets.length) {
      this.scopeTargets.classList.add("visible");
      const html = state.targets
        .map(
          (t) =>
            `<div class="scope-target-row${t.locked ? " locked" : ""}"><span>${t.label}</span><span>${t.status}</span></div>`,
        )
        .join("");
      if (this.scopeTargets.dataset.html !== html) {
        this.scopeTargets.innerHTML = html;
        this.scopeTargets.dataset.html = html;
      }
    } else {
      this.scopeTargets.classList.remove("visible");
    }

    const brackets = state.brackets ?? [];
    const v = new THREE.Vector3();
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < this.bracketEls.length; i++) {
      const el = this.bracketEls[i];
      const b = brackets[i];
      if (!b) {
        el.classList.remove("visible");
        continue;
      }
      b.camera.updateMatrixWorld();
      v.copy(b.world).project(b.camera);
      const onScreen = v.z < 1 && Math.abs(v.x) < 1.25 && Math.abs(v.y) < 1.25;
      if (b.visible === false || !onScreen) {
        el.classList.remove("visible");
        continue;
      }
      const px = (v.x * 0.5 + 0.5) * w;
      const py = (-v.y * 0.5 + 0.5) * h;
      el.classList.add("visible");
      el.classList.toggle("locked", Boolean(b.locked));
      el.classList.toggle("flash", Boolean(b.flash));
      const sc = b.scale ?? 1;
      el.style.left = `${px.toFixed(1)}px`;
      el.style.top = `${py.toFixed(1)}px`;
      el.style.width = `${Math.round(62 * sc)}px`;
      el.style.height = `${Math.round(62 * sc)}px`;
      const bEl = el.children[4] as HTMLElement;
      const emEl = el.children[5] as HTMLElement;
      if (bEl.textContent !== b.label) bEl.textContent = b.label;
      if (emEl.textContent !== (b.sub ?? "")) emEl.textContent = b.sub ?? "";
    }
  }
}

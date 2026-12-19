import * as THREE from "three";
import { PhysicsSnapshot } from "../physics/ClockTowerPhysics";
import { CausalStage } from "../scene/TowerVisuals";

export interface CameraKeyframe {
  time: number;
  pos: THREE.Vector3;
  target: THREE.Vector3;
}

export interface SubtitleCue {
  start: number;
  end: number;
  step: string;
  text: string;
  stageLabel: string;
  stage: CausalStage;
}

export interface CalloutSpec {
  id: string;
  name: string;
  sub: string;
  start: number;
  end: number;
  getWorldPos: (snap: PhysicsSnapshot) => THREE.Vector3;
}

const KEYFRAMES: CameraKeyframe[] = [
  { time: 0.0, pos: new THREE.Vector3(5.6, 5.2, 11.2), target: new THREE.Vector3(0.95, 4.35, 0.0) },
  { time: 4.0, pos: new THREE.Vector3(4.6, 4.4, 8.6), target: new THREE.Vector3(1.4, 4.05, 0.0) },
  { time: 5.5, pos: new THREE.Vector3(2.55, 3.72, 3.75), target: new THREE.Vector3(1.98, 3.58, 0.1) },
  { time: 11.2, pos: new THREE.Vector3(2.35, 3.58, 3.65), target: new THREE.Vector3(1.88, 3.45, 0.1) },
  { time: 12.6, pos: new THREE.Vector3(1.15, 2.75, 3.65), target: new THREE.Vector3(0.58, 2.52, -0.22) },
  { time: 16.8, pos: new THREE.Vector3(0.95, 2.88, 3.55), target: new THREE.Vector3(0.42, 2.55, -0.22) },
  { time: 18.2, pos: new THREE.Vector3(0.28, 4.92, 3.65), target: new THREE.Vector3(-0.05, 4.82, 0.15) },
  { time: 23.8, pos: new THREE.Vector3(-0.22, 4.95, 3.62), target: new THREE.Vector3(-0.05, 4.82, 0.15) },
  { time: 25.0, pos: new THREE.Vector3(1.65, 7.65, 3.85), target: new THREE.Vector3(-0.18, 7.05, 0.0) },
  { time: 27.6, pos: new THREE.Vector3(1.85, 7.9, 4.25), target: new THREE.Vector3(-0.15, 7.15, 0.0) },
  { time: 29.2, pos: new THREE.Vector3(5.3, 5.1, 10.6), target: new THREE.Vector3(0.95, 4.28, 0.0) },
  { time: 33.0, pos: new THREE.Vector3(4.9, 5.15, 10.7), target: new THREE.Vector3(0.95, 4.28, 0.0) },
];

const SUBTITLES: SubtitleCue[] = [
  {
    start: 0.0,
    end: 3.1,
    step: "北宋 · 水运仪象台",
    text: "全塔仅靠上方水流驱动，就能精确报时并带动星象运转",
    stageLabel: "全塔总览",
    stage: "overview",
  },
  {
    start: 3.1,
    end: 5.0,
    step: "总览 · 因果链条",
    text: "水从高处稳定流下，如何一步步变成“滴答”报时？",
    stageLabel: "全塔总览",
    stage: "overview",
  },
  {
    start: 5.0,
    end: 8.2,
    step: "第一步 · 恒流注水",
    text: "① 平水壶利用溢流保持水位恒定，水流均匀落入受水壶",
    stageLabel: "恒流注水",
    stage: "water",
  },
  {
    start: 8.2,
    end: 12.0,
    step: "第二步 · 天衡擒纵",
    text: "② 水满压下「天权」拉动「天关」，放行枢轮转过一格后再锁死",
    stageLabel: "天衡擒纵",
    stage: "escapement",
  },
  {
    start: 12.0,
    end: 17.5,
    step: "第三步 · 齿轮传力",
    text: "③ 枢轮每进一格，轮轴齿轮便咬合推动中央「天柱」向上旋转",
    stageLabel: "齿轮传力",
    stage: "gears",
  },
  {
    start: 17.5,
    end: 21.0,
    step: "第四步 · 木偶现身",
    text: "④ 天柱带动「昼夜机轮」转动，依次将捧牌报时木偶推至门前",
    stageLabel: "木阁报时",
    stage: "timekeeping",
  },
  {
    start: 21.0,
    end: 24.5,
    step: "第五步 · 击钟敲鼓",
    text: "⑤ 轮缘拨销拨动撞锤——物理敲响铜钟与报刻鼓，完成按时报时",
    stageLabel: "木阁报时",
    stage: "timekeeping",
  },
  {
    start: 24.5,
    end: 28.2,
    step: "第六步 · 天象同步",
    text: "⑥ 顶端「浑象」与「浑仪」同受天柱驱动，实时同步周天星象",
    stageLabel: "浑象浑仪",
    stage: "astronomy",
  },
  {
    start: 28.2,
    end: 999,
    step: "完整原理 · 一目了然",
    text: "恒流注水 → 天衡擒纵 → 齿轮传力 → 钟鼓报时：九百年前的全自动机械钟",
    stageLabel: "全塔回望",
    stage: "overview",
  },
];

const CALLOUTS: CalloutSpec[] = [
  {
    id: "pingshuihu",
    name: "平水壶",
    sub: "稳压恒流注水",
    start: 4.8,
    end: 9.0,
    getWorldPos: () => new THREE.Vector3(2.82, 4.78, 0.15),
  },
  {
    id: "shoushuihu",
    name: "受水壶",
    sub: "蓄水积重下沉",
    start: 5.0,
    end: 11.8,
    getWorldPos: () => new THREE.Vector3(2.55, 3.92, 0.18),
  },
  {
    id: "tianquan",
    name: "天权与权",
    sub: "称重杠杆触发",
    start: 7.5,
    end: 11.8,
    getWorldPos: (s) => new THREE.Vector3(s.tianquanPose.x - 0.35, s.tianquanPose.y + 0.08, s.tianquanPose.z + 0.06),
  },
  {
    id: "tianguan",
    name: "天关锁舌",
    sub: "抬起解锁 · 回落锁止",
    start: 8.0,
    end: 11.8,
    getWorldPos: (s) => new THREE.Vector3(s.tianguanPose.x + 0.82, s.tianguanPose.y + 0.1, s.tianguanPose.z - 0.08),
  },
  {
    id: "shulun",
    name: "枢轮",
    sub: "步进主动力轮",
    start: 11.8,
    end: 15.5,
    getWorldPos: () => new THREE.Vector3(1.6, 3.42, 0.25),
  },
  {
    id: "gears",
    name: "啮合齿轮组",
    sub: "90° 变向传力",
    start: 12.2,
    end: 17.3,
    getWorldPos: () => new THREE.Vector3(0.45, 2.52, -0.35),
  },
  {
    id: "tianzhu",
    name: "天柱",
    sub: "贯穿全塔主轴",
    start: 13.0,
    end: 17.3,
    getWorldPos: () => new THREE.Vector3(0.0, 3.25, 0.12),
  },
  {
    id: "carousel",
    name: "昼夜机轮 · 司辰木偶",
    sub: "轮流现身报时",
    start: 17.6,
    end: 24.3,
    getWorldPos: () => new THREE.Vector3(0.0, 4.98, 0.65),
  },
  {
    id: "bell",
    name: "报时铜钟",
    sub: "撞锤物理击鸣",
    start: 20.0,
    end: 24.3,
    getWorldPos: (s) => new THREE.Vector3(s.bellPose.x, s.bellPose.y - 0.06, s.bellPose.z),
  },
  {
    id: "drum",
    name: "报刻鼓",
    sub: "交替敲击报刻",
    start: 20.0,
    end: 24.3,
    getWorldPos: (s) => new THREE.Vector3(s.drumPose.x, s.drumPose.y - 0.06, s.drumPose.z),
  },
  {
    id: "globe",
    name: "浑象",
    sub: "星象天球同步旋转",
    start: 24.6,
    end: 28.1,
    getWorldPos: () => new THREE.Vector3(0.0, 6.95, 0.2),
  },
  {
    id: "armillary",
    name: "浑仪",
    sub: "屋顶天文观测仪",
    start: 24.8,
    end: 28.1,
    getWorldPos: () => new THREE.Vector3(0.0, 8.85, 0.1),
  },
];

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

export class FilmDirector {
  public static readonly DURATION = 32.0;

  private readonly titleEl: HTMLElement;
  private readonly stageLabelEl: HTMLElement;
  private readonly tickCounterEl: HTMLElement;
  private readonly subtitleBoxEl: HTMLElement;
  private readonly subtitleStepEl: HTMLElement;
  private readonly subtitleTextEl: HTMLElement;
  private readonly timelineFillEl: HTMLElement;
  private readonly calloutLayerEl: HTMLElement;

  private calloutDom = new Map<string, HTMLElement>();
  private currentLookAt = new THREE.Vector3(0.95, 4.35, 0.0);
  private projVec = new THREE.Vector3();

  constructor() {
    this.titleEl = document.getElementById("title-card")!;
    this.stageLabelEl = document.getElementById("stage-label")!;
    this.tickCounterEl = document.getElementById("tick-counter")!;
    this.subtitleBoxEl = document.getElementById("subtitle-box")!;
    this.subtitleStepEl = document.getElementById("subtitle-step")!;
    this.subtitleTextEl = document.getElementById("subtitle-text")!;
    this.timelineFillEl = document.getElementById("timeline-fill")!;
    this.calloutLayerEl = document.getElementById("callout-layer")!;

    for (const c of CALLOUTS) {
      const el = document.createElement("div");
      el.className = "callout-tag";
      el.innerHTML = `
        <div class="callout-card">
          <div class="callout-name">${c.name}</div>
          <div class="callout-sub">${c.sub}</div>
        </div>
        <div class="callout-stem"></div>
        <div class="callout-dot"></div>
      `;
      this.calloutLayerEl.appendChild(el);
      this.calloutDom.set(c.id, el);
    }
  }

  public update(
    simTime: number,
    snap: PhysicsSnapshot,
    camera: THREE.PerspectiveCamera,
    viewportW: number,
    viewportH: number
  ): CausalStage {
    // 1. Title Card fade out smoothly after 3.3s
    if (simTime < 3.3) {
      this.titleEl.classList.remove("hidden");
    } else {
      this.titleEl.classList.add("hidden");
    }

    // 2. Camera interpolation across keyframes + subtle cinematic drift after 32s
    const camTime = Math.min(simTime, 33.0);
    let k0 = KEYFRAMES[0];
    let k1 = KEYFRAMES[KEYFRAMES.length - 1];
    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      if (camTime >= KEYFRAMES[i].time && camTime <= KEYFRAMES[i + 1].time) {
        k0 = KEYFRAMES[i];
        k1 = KEYFRAMES[i + 1];
        break;
      }
    }
    const span = Math.max(0.0001, k1.time - k0.time);
    const alpha = smoothstep(THREE.MathUtils.clamp((camTime - k0.time) / span, 0, 1));
    camera.position.lerpVectors(k0.pos, k1.pos, alpha);
    this.currentLookAt.lerpVectors(k0.target, k1.target, alpha);

    if (simTime > 32.0) {
      const drift = Math.sin((simTime - 32.0) * 0.28) * 0.65;
      camera.position.x += drift;
    }
    camera.lookAt(this.currentLookAt);

    // 3. Subtitles & Stage Label
    const cue = SUBTITLES.find((s) => simTime >= s.start && simTime < s.end) ?? SUBTITLES[SUBTITLES.length - 1];
    this.subtitleStepEl.textContent = cue.step;
    this.subtitleTextEl.textContent = cue.text;
    this.subtitleBoxEl.classList.remove("empty");
    this.stageLabelEl.textContent = cue.stageLabel;
    this.tickCounterEl.textContent = `擒纵 ${snap.tickCount} 响 · 枢轮 ${Math.round(snap.wheelDeg)}°`;

    // 4. Progress bar (clamped to 100% at 32s)
    const pct = THREE.MathUtils.clamp((simTime / FilmDirector.DURATION) * 100, 0, 100);
    this.timelineFillEl.style.width = `${pct.toFixed(2)}%`;

    // 5. Project 3D callouts to screen coordinates
    for (const c of CALLOUTS) {
      const el = this.calloutDom.get(c.id)!;
      if (simTime >= c.start && simTime <= c.end) {
        const wp = c.getWorldPos(snap);
        this.projVec.copy(wp).project(camera);
        if (this.projVec.z < 1) {
          const sx = (this.projVec.x * 0.5 + 0.5) * viewportW;
          const sy = (-this.projVec.y * 0.5 + 0.5) * viewportH;
          el.style.left = `${sx.toFixed(1)}px`;
          el.style.top = `${sy.toFixed(1)}px`;
          el.classList.add("visible");
        } else {
          el.classList.remove("visible");
        }
      } else {
        el.classList.remove("visible");
      }
    }

    return cue.stage;
  }
}

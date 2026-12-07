// ============================================================================
// film.js — camera direction, subtitles, part labels. (Cameras and text are
// allowed to be scripted; the machinery is all physics.)
// Film time == physics simulation time, so picture and machine never desync.
// ============================================================================
import * as THREE from 'three';

export const FILM_DURATION = 34.5;

// camera shots: [t0, t1, posFrom, posTo, lookFrom, lookTo]
const SHOTS = [
  { t: [-1, 3.8], p0: [11.8, 7.9, 14.8], p1: [10.2, 7.1, 13.2], l0: [0, 4.6, 0], l1: [0, 4.5, 0] },
  { t: [3.8, 8.8], p0: [3.5, 6.4, 7.0], p1: [2.3, 5.7, 5.7], l0: [-1.15, 5.1, 0.15], l1: [0.85, 4.75, 0.1] },
  { t: [8.8, 13.2], p0: [-3.65, 5.0, 3.35], p1: [-2.75, 4.62, 2.8], l0: [-0.9, 4.5, 0.26], l1: [-0.85, 4.38, 0.26] },
  { t: [13.2, 15.5], p0: [-2.5, 4.6, 2.9], p1: [-4.1, 5.3, 4.7], l0: [-0.85, 4.38, 0.26], l1: [-0.55, 4.2, 0.2] },
  { t: [15.5, 21.5], p0: [2.7, 3.7, 4.3], p1: [1.5, 6.6, 5.0], l0: [0.1, 3.3, 0.55], l1: [-0.75, 6.95, 0.62] },
  { t: [21.5, 25.5], p0: [1.1, 2.8, 4.7], p1: [0.15, 2.6, 4.2], l0: [-0.35, 2.5, 1.1], l1: [-0.5, 2.5, 1.13] },
  { t: [25.5, 28.8], p0: [1.35, 2.6, 4.35], p1: [2.3, 2.95, 5.1], l0: [0.62, 2.5, 1.2], l1: [0.62, 2.6, 1.25] },
  { t: [28.8, 37.5], p0: [2.9, 3.5, 5.5], p1: [-11.8, 8.4, 14.8], l0: [0.4, 2.8, 1.0], l1: [0, 5.2, 0] },
];

const SUBS = [
  { t: [4.0, 8.6], html: '高处的水经过「平水壶」保持水位恒定，以均匀的流速注入巨轮边缘的水斗' },
  { t: [9.0, 13.0], html: '斗中积水渐满渐重——重量攒够，才压开秤杆做的锁扣' },
  { t: [13.3, 15.3], html: '每满一斗，巨轮只走一格——这就是「擒纵机构」，机械钟表的心脏' },
  { t: [15.7, 19.3], html: '均匀的脚步沿齿轮一路传上高台，驱动浑象与天同步' },
  { t: [19.5, 21.4], html: '斗转星移间，时辰悄然而至' },
  { t: [21.6, 25.0], html: '时辰一到，机关拨动——木人自门中现身' },
  { t: [25.3, 28.4], html: '击钟报时，分毫不差' },
  { t: [29.0, 32.8], html: '以水之力，测天之时' },
];

// part labels: which anchors are visible during which window
const LABEL_WINDOWS = [
  { t: [4.0, 8.6], ids: ['tank', 'scoop'] },
  { t: [9.0, 15.3], ids: ['escapement', 'scoop'] },
  { t: [15.7, 21.4], ids: ['gear', 'globe'] },
  { t: [21.6, 28.4], ids: ['jack', 'bell'] },
  { t: [29.0, 32.8], ids: ['armillary'] },
];

const LABEL_TEXT = {
  tank: '平水壶 · 水位恒定',
  scoop: '水斗',
  escapement: '天衡 · 擒纵机构',
  gear: '齿轮传动',
  globe: '浑象',
  armillary: '浑仪',
  jack: '报时木人',
  bell: '钟',
};

const smooth = (x) => x * x * (3 - 2 * x);

export class Film {
  constructor(camera, anchors) {
    this.camera = camera;
    this.anchors = anchors;
    this.subEl = document.getElementById('subtitle');
    this.titleCard = document.getElementById('title-card');
    this.endCard = document.getElementById('end-card');
    this.replayBtn = document.getElementById('replay');
    this.labelsRoot = document.getElementById('labels');
    this.labelEls = {};
    for (const id of Object.keys(LABEL_TEXT)) {
      const el = document.createElement('div');
      el.className = 'part-label';
      el.textContent = LABEL_TEXT[id];
      this.labelsRoot.appendChild(el);
      this.labelEls[id] = el;
    }
    this._curSub = null;
    this._v = new THREE.Vector3();
    this._p = new THREE.Vector3();
    this._l = new THREE.Vector3();
  }

  update(t) {
    // ---- camera
    let shot = SHOTS[SHOTS.length - 1];
    for (const s of SHOTS) if (t >= s.t[0] && t < s.t[1]) { shot = s; break; }
    const span = shot.t[1] - shot.t[0];
    const k = smooth(Math.min(1, Math.max(0, (t - shot.t[0]) / span)));
    this._p.set(
      shot.p0[0] + (shot.p1[0] - shot.p0[0]) * k,
      shot.p0[1] + (shot.p1[1] - shot.p0[1]) * k,
      shot.p0[2] + (shot.p1[2] - shot.p0[2]) * k);
    this._l.set(
      shot.l0[0] + (shot.l1[0] - shot.l0[0]) * k,
      shot.l0[1] + (shot.l1[1] - shot.l0[1]) * k,
      shot.l0[2] + (shot.l1[2] - shot.l0[2]) * k);
    // subtle breathing
    const bx = Math.sin(t * 0.5) * 0.05, by = Math.cos(t * 0.38) * 0.04;
    this.camera.position.set(this._p.x + bx, this._p.y + by, this._p.z);
    this.camera.lookAt(this._l);

    // ---- subtitle
    let sub = null;
    for (const s of SUBS) if (t >= s.t[0] && t < s.t[1]) { sub = s; break; }
    if (sub !== this._curSub) {
      this._curSub = sub;
      if (sub) {
        this.subEl.innerHTML = sub.html;
        this.subEl.classList.add('show');
      } else {
        this.subEl.classList.remove('show');
      }
    }

    // ---- labels
    const active = new Set();
    for (const w of LABEL_WINDOWS) {
      if (t >= w.t[0] && t < w.t[1]) for (const id of w.ids) active.add(id);
    }
    for (const id of Object.keys(this.labelEls)) {
      const el = this.labelEls[id];
      if (!active.has(id)) { el.classList.remove('show'); continue; }
      this._v.copy(this.anchors[id]).project(this.camera);
      const behind = this._v.z > 1;
      if (behind) { el.classList.remove('show'); continue; }
      const x = (this._v.x * 0.5 + 0.5) * 100;
      const y = (-this._v.y * 0.5 + 0.5) * 100;
      el.style.left = x.toFixed(2) + '%';
      el.style.top = y.toFixed(2) + '%';
      el.classList.add('show');
    }

    // ---- cards
    this.titleCard.classList.toggle('show', t >= 0.7 && t < 3.7);
    this.endCard.classList.toggle('show', t >= 32.4);
    this.replayBtn.classList.toggle('show', t >= 33.4);
  }
}

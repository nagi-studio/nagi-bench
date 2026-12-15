/**
 * ui.js — typography and 2D overlays: opening title, section cards,
 * subtitles, 3D-anchored callouts, active puppet report tag, HUD and end card.
 */
import * as THREE from 'three';
import {
  DURATION, SUBTITLES, SECTION_CARDS, CALLOUTS, CHAPTERS,
  activeSubtitle, activeSection, activeCallouts, cutWipe, openingTitleOpacity,
  activeSubtitle as _as, REPORT_KINDS, FLOOR_NAMES,
} from './timeline.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (t, a, b) => {
  const x = clamp((t - a) / (b - a), 0, 1);
  return x * x * (3 - 2 * x);
};
const fmtTime = (t) => {
  const s = Math.max(0, Math.floor(t));
  return `00:${String(s).padStart(2, '0')}`;
};

export class UI {
  constructor({ stage, audio, onEnableAudio, onToggleSound, onReplay }) {
    this.stage = stage;
    this.audio = audio;
    this.audioStarted = false;
    this.$ = (id) => document.getElementById(id);

    this.titleCard = this.$('titleCard');
    this.sectionCard = this.$('sectionCard');
    this.scNum = this.$('scNum'); this.scTitle = this.$('scTitle'); this.scSub = this.$('scSub');
    this.subtitle = this.$('subtitle'); this.subText = this.$('subText');
    this.inkWipe = this.$('ink-wipe');
    this.endCard = this.$('endCard');
    this.audioHint = this.$('audioHint');
    this.reportTag = this.$('reportTag');
    this.rtGlyph = this.$('rtGlyph'); this.rtFloor = this.$('rtFloor'); this.rtAction = this.$('rtAction');
    this.progressFill = this.$('progressFill'); this.progressHead = this.$('progressHead');
    this.timecode = this.$('timecode'); this.chapterNow = this.$('chapterNow');
    this.soundBtn = this.$('soundBtn'); this.soundLabel = this.$('soundLabel'); this.soundIcon = this.$('soundIcon');
    this.endSoundBtn = this.$('endSoundBtn'); this.replayBtn = this.$('replayBtn');
    this.chaptersEl = this.$('chapters'); this.chapterTicks = this.$('chapterTicks');

    // chapter chip elements
    this.chapterEls = CHAPTERS.map((c, i) => {
      const el = document.createElement('div');
      el.className = 'chapter';
      const num = ['序', '壹', '贰', '叁', '肆', '终'][i] || '';
      el.innerHTML = `<i>${num}</i><span>${c.label}</span>`;
      this.chaptersEl.appendChild(el);
      const tick = document.createElement('span');
      tick.style.left = `${(c.start / DURATION) * 100}%`;
      tick.title = c.label;
      this.chapterTicks.appendChild(tick);
      return el;
    });

    // build callout DOM
    this.callouts = CALLOUTS.map((c) => {
      const el = document.createElement('div');
      el.className = `callout tone-${c.tone || 'g'}`;
      el.innerHTML = `<div class="callout-line"></div><div class="callout-dot"></div>
        <div class="callout-tag"><span class="ct-title">${c.title}</span><span class="ct-sub">${c.sub || ''}</span></div>`;
      this.$('labels').appendChild(el);
      return { def: c, el, line: el.querySelector('.callout-line'), tag: el.querySelector('.callout-tag'), w: 0, h: 0, lastTitle: c.title + c.sub };
    });
    // measure after next layout; also measured lazily in update
    this._project = new THREE.Vector3();
    this._subKey = '';
    this._sectionKey = '';
    this._reportKey = '';

    // bindings
    this.soundBtn.addEventListener('click', (e) => { e.stopPropagation(); onToggleSound(); });
    this.endSoundBtn.addEventListener('click', (e) => { e.stopPropagation(); onToggleSound(); });
    this.replayBtn.addEventListener('click', (e) => { e.stopPropagation(); onReplay(); });
    this.progressWrap = this.$('progressWrap');
  }

  setAudioState(started, muted) {
    this.audioStarted = started;
    this.soundBtn.classList.toggle('muted', muted || !started);
    this.soundLabel.textContent = !started ? '开启声音' : (muted ? '已静音' : '声音开');
    this.soundIcon.textContent = (!started || muted) ? '♪' : '♫';
    this.endSoundBtn.textContent = (!started || muted) ? '♪ 开启声音' : '♪ 关闭声音';
  }

  _projectPoint(world, camera, W, H) {
    const v = this._project.copy(world).project(camera);
    if (v.z < -1 || v.z > 1) return null;
    return { x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, ndcX: v.x, ndcY: v.y };
  }

  _updateCallouts(t, camera, W, H) {
    const active = activeCallouts(t);
    for (const c of this.callouts) {
      const d = c.def;
      if (!active.includes(d)) {
        if (c.el.style.opacity !== '0') c.el.style.opacity = '0';
        continue;
      }
      const world = this.stage.anchorPosition(d.anchor);
      if (!world) { c.el.style.opacity = '0'; continue; }
      const p = this._projectPoint(world, camera, W, H);
      const fade = Math.min(smooth(t, d.start, d.start + 0.38), 1 - smooth(t, d.end - 0.35, d.end));
      if (!p || p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) {
        c.el.style.opacity = '0'; continue;
      }
      if (!c.w) { c.w = c.tag.offsetWidth || 150; c.h = c.tag.offsetHeight || 48; }
      const tagW = c.w, tagH = c.h;
      let tagL, tagT;
      if (d.align === 'left') { tagL = p.x + d.dx; tagT = p.y + d.dy - tagH / 2; }
      else if (d.align === 'right') { tagL = p.x + d.dx - tagW; tagT = p.y + d.dy - tagH / 2; }
      else { tagL = p.x + d.dx - tagW / 2; tagT = p.y + d.dy - tagH / 2; }
      const minX = 14, maxX = W - tagW - 14, minY = 88, maxY = H - 176 - tagH;
      tagL = clamp(tagL, minX, Math.max(minX, maxX));
      tagT = clamp(tagT, minY, Math.max(minY, maxY));
      c.tag.style.left = `${tagL - p.x}px`;
      c.tag.style.top = `${tagT - p.y}px`;
      // connect anchor dot to the nearest point on the tag
      const endX = d.align === 'right' ? tagL + tagW - p.x : d.align === 'center' ? tagL + tagW * 0.5 - p.x : tagL - p.x;
      const endY = tagT + Math.min(tagH * 0.5, Math.max(10, p.y + d.dy - tagT)) - p.y;
      const dx = endX, dy = endY;
      const len = Math.hypot(dx, dy);
      c.line.style.width = `${Math.max(6, len)}px`;
      c.line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
      c.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      c.el.style.opacity = String(clamp(fade, 0, 1));
    }
  }

  _updateReportTag(t, camera, W, H, reportInfo) {
    const show = Math.min(smooth(t, 22.55, 22.9), 1 - smooth(t, 26.05, 26.35));
    if (show <= 0 || !reportInfo) {
      if (this.reportTag.style.opacity !== '0') this.reportTag.style.opacity = '0';
      return;
    }
    const kind = REPORT_KINDS[reportInfo.kind] || REPORT_KINDS.bell;
    const key = `${reportInfo.floor}:${reportInfo.kind}`;
    if (key !== this._reportKey) {
      this._reportKey = key;
      this.rtGlyph.textContent = kind.glyph;
      this.rtFloor.textContent = FLOOR_NAMES[reportInfo.floor] || '';
      this.rtAction.textContent = kind.action;
    }
    const world = new THREE.Vector3(3.15, 1.58 + 0.80 * reportInfo.floor + 0.05, CFG_reportZ());
    const p = this._projectPoint(world, camera, W, H);
    if (!p) { this.reportTag.style.opacity = '0'; return; }
    const tagW = this.reportTag.offsetWidth || 170;
    const x = clamp(p.x + 44, 40, W - tagW - 18);
    const y = clamp(p.y - 62, 82, H - 210);
    this.reportTag.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    this.reportTag.style.opacity = String(show);
  }

  update(t, reportInfo) {
    const camera = this.stage.camera;
    const W = window.innerWidth, H = window.innerHeight;
    // ink wash over camera cuts
    this.inkWipe.style.opacity = String(cutWipe(t) * 0.78);

    // opening title
    const ot = openingTitleOpacity(t);
    this.titleCard.style.opacity = String(ot);
    this.titleCard.style.transform = `translateY(calc(-52% + ${(1 - ot) * 14}px))`;
    this.titleCard.style.visibility = ot <= 0.001 ? 'hidden' : 'visible';

    // section card
    const sec = activeSection(t);
    if (sec) {
      const key = sec.num + sec.title;
      if (key !== this._sectionKey) {
        this._sectionKey = key;
        this.scNum.textContent = sec.num; this.scTitle.textContent = sec.title; this.scSub.textContent = sec.sub;
      }
      this.sectionCard.classList.add('show');
    } else {
      this.sectionCard.classList.remove('show');
    }

    // subtitle
    const sub = activeSubtitle(t);
    if (sub) {
      const key = `${sub.start}:${sub.end}`;
      if (key !== this._subKey) {
        this._subKey = key;
        this.subText.textContent = sub.text;
        this.subtitle.classList.toggle('quote', !!sub.quote);
      }
      this.subtitle.classList.add('show');
    } else {
      this.subtitle.classList.remove('show');
      if (this._subKey) this._subKey = '';
    }

    // callouts & tags
    this._updateCallouts(t, camera, W, H);
    this._updateReportTag(t, camera, W, H, reportInfo);

    // end card
    const endShow = t >= 28.85;
    this.endCard.classList.toggle('show', endShow);

    // audio hint
    const hint = !this.audioStarted && t > 0.6 && !endShow;
    this.audioHint.classList.toggle('show', hint);

    // HUD
    const pct = clamp(t / DURATION, 0, 1) * 100;
    this.progressFill.style.width = `${pct}%`;
    this.progressHead.style.left = `${pct}%`;
    this.timecode.textContent = `${fmtTime(t)} / 00:30`;
    let ci = 0;
    for (let i = 0; i < CHAPTERS.length; i++) if (t >= CHAPTERS[i].start) ci = i;
    this.chapterNow.textContent = CHAPTERS[ci].label;
    this.chapterEls.forEach((el, i) => {
      el.classList.toggle('active', i === ci);
      el.classList.toggle('done', i < ci);
    });
  }
}

function CFG_reportZ() { return 1.72; }

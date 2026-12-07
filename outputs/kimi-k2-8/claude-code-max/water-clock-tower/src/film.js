// Film timeline: keyframed cinematic camera + subtitle/callout overlays.
import * as THREE from 'three';

const CAM = [
  { t: 0.0, pos: [12.5, 8.6, 16.8], look: [0, 5.9, 0] },
  { t: 3.4, pos: [10.2, 7.2, 14.2], look: [0, 5.4, 0] },
  { t: 6.4, pos: [3.3, 4.5, 4.8], look: [-0.1, 4.15, 0.35] },
  { t: 9.2, pos: [-3.9, 4.4, 5.4], look: [0.2, 4.0, 0.15] },
  { t: 12.6, pos: [-3.8, 4.9, 4.6], look: [0.6, 4.0, -0.5] },
  { t: 15.6, pos: [3.6, 10.6, 6.2], look: [-0.4, 10.6, -0.3] },
  { t: 18.6, pos: [3.0, 11.8, 5.4], look: [-0.4, 10.9, -0.3] },
  { t: 21.6, pos: [3.9, 6.4, 4.8], look: [1.9, 5.7, 0.3] },
  { t: 25.6, pos: [5.2, 4.6, 7.0], look: [0.2, 4.3, 0.4] },
  { t: 28.5, pos: [8.0, 7.2, 12.0], look: [0, 5.6, 0] },
  { t: 30.0, pos: [9.2, 7.6, 13.6], look: [0, 5.8, 0] },
];

const SUBS = [
  { t0: 0.4, t1: 3.6, zh: '水运仪象台 · 北宋 苏颂', en: '公元1088年 · 开封 —— 一座用水驱动的天文钟' },
  { t0: 3.9, t1: 6.3, zh: '水从平水壶缓缓注入受水壶', en: '水积少成多，壶渐重' },
  { t0: 6.5, t1: 9.2, zh: '水满则重，压动擒纵——天衡释放，枢轮转过一斗', en: '重力扳动天衡，枢轮进一步' },
  { t0: 9.4, t1: 12.0, zh: '随即壶水倾出，天衡回落锁止', en: '一步一停，把连续水流变成均匀转动' },
  { t0: 12.3, t1: 15.0, zh: '枢轮轴带动齿轮组，逐级传动', en: '大大小小的齿轮互相咬合' },
  { t0: 15.2, t1: 18.0, zh: '立轴直通楼顶，驱动浑仪与浑象旋转', en: '模拟天象，与日月经行相应' },
  { t0: 18.3, t1: 21.0, zh: '另一路齿轮驱动报时木人', en: '凸轮抬起木人的手臂' },
  { t0: 21.3, t1: 24.5, zh: '每过一刻，击鼓报时', en: '水轮不息，报时不辍' },
  { t0: 25.0, t1: 27.6, zh: '水轮 → 擒纵 → 齿轮 → 浑仪与木人', en: '环环相扣，各司其职' },
  { t0: 27.9, t1: 30.5, zh: '比欧洲的机械钟早了三百多年', en: '水运仪象台 —— 世界上最早的天文钟之一' },
];

function smooth(t) { return t * t * (3 - 2 * t); }

export function createFilm(camera) {
  // subtitle DOM
  const sub = document.createElement('div');
  sub.id = 'subtitle';
  document.body.appendChild(sub);

  const pos = new THREE.Vector3(), look = new THREE.Vector3();
  let lastDrift = 0;

  function update(simTime) {
    // camera interpolation
    let i = 0;
    while (i < CAM.length - 2 && simTime > CAM[i + 1].t) i++;
    const a = CAM[i], b = CAM[i + 1];
    const f = smooth(Math.min(1, Math.max(0, (simTime - a.t) / (b.t - a.t))));
    pos.set(
      a.pos[0] + (b.pos[0] - a.pos[0]) * f,
      a.pos[1] + (b.pos[1] - a.pos[1]) * f,
      a.pos[2] + (b.pos[2] - a.pos[2]) * f
    );
    look.set(
      a.look[0] + (b.look[0] - a.look[0]) * f,
      a.look[1] + (b.look[1] - a.look[1]) * f,
      a.look[2] + (b.look[2] - a.look[2]) * f
    );
    // subtle handheld drift
    lastDrift += 0.004;
    pos.x += Math.sin(lastDrift * 1.7) * 0.05;
    pos.y += Math.cos(lastDrift * 1.3) * 0.04;
    camera.position.copy(pos);
    camera.lookAt(look);

    // subtitles
    let html = '';
    for (const s of SUBS) {
      if (simTime >= s.t0 && simTime <= s.t1) {
        const inA = Math.min(1, (simTime - s.t0) / 0.4);
        const outA = Math.min(1, (s.t1 - simTime) / 0.4);
        const alpha = Math.min(inA, outA);
        html = `<div class="zh" style="opacity:${alpha}">${s.zh}</div><div class="en" style="opacity:${alpha * 0.9}">${s.en}</div>`;
        break;
      }
    }
    if (sub._last !== html) { sub.innerHTML = html; sub._last = html; }
  }

  return { update };
}

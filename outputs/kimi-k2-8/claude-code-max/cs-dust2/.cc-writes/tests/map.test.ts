// 地图连通性与物理逻辑测试（Node 直接运行）
import { MAP, terrainHeight, GRID } from '/workspace/src/game/map/layout.ts';
import { findPath, navLineClear } from '/workspace/src/game/map/navgrid.ts';
import { boxFromCenter, rayBox, raycastBoxes, segmentClear, moveBody, groundHeightAt, rayEntityHitboxes } from '/workspace/src/game/physics.ts';
import { HITBOXES } from '/workspace/src/game/config.ts';

let pass = 0, fail = 0;
function ok(cond: boolean, msg: string) {
  if (cond) { pass++; } else { fail++; console.error('FAIL:', msg); }
}

// 1. 关键区域连通性
const routes: [string, number, number, number, number][] = [
  ['T spawn -> A site', 0, 45, 40, -10],
  ['T spawn -> B site', 0, 45, -44, -12],
  ['T spawn -> mid', 0, 45, 0, 10],
  ['T spawn -> catwalk', 0, 45, 21, 5],
  ['CT spawn -> A site', 14, -44, 40, -10],
  ['CT spawn -> B site', 14, -44, -44, -12],
  ['CT spawn -> mid (connector)', 14, -44, 0, 10],
  ['B site -> A site', -44, -12, 40, -10],
  ['mid -> long A', 0, 10, 46, 20],
  ['catwalk -> A site (drop route nav)', 21, 5, 40, -10],
];
for (const [name, sx, sz, tx, tz] of routes) {
  const p = findPath(sx, sz, tx, tz);
  ok(p !== null && p.length >= 1, `${name} 应可达 (got ${p ? p.length : 'null'})`);
  if (p) {
    const end = p[p.length - 1];
    ok(Math.hypot(end.x - tx, end.z - tz) < 3, `${name} 终点应接近目标`);
  }
}

// 2. 墙体阻隔：T 家到 CT 家直线必被挡
{
  const clear = segmentClear({ x: 0, y: 1.6, z: 45 }, { x: 14, y: 1.6, z: -44 }, MAP.walls.map(w => ({ ...w })));
  ok(!clear, 'T家到CT家视线应被墙阻挡');
}

// 3. 地形高度：猫道 2.6，中路 0，楼梯中间值
{
  ok(Math.abs(terrainHeight(21, 5) - 2.6) < 0.01, `猫道高度应为2.6 (got ${terrainHeight(21, 5)})`);
  ok(Math.abs(terrainHeight(0, 10)) < 0.01, '中路高度应为0');
  const h = terrainHeight(12, 6);
  ok(h > 0.5 && h < 2.2, `楼梯中间高度应渐变 (got ${h})`);
}

// 4. 门缝可走：中门缝隙 (0, 22)，长门缝隙 (46, 32)
{
  const p1 = findPath(0, 26, 0, 18);
  ok(p1 !== null, '中门门缝应可通过');
  ok(p1 !== null && p1.length <= 3, `中门应为直达短路径而非绕路 (len=${p1?.length})`);
  ok(navLineClear(0, 26, 0, 18), '中门门缝应可直线通过');
  const p2 = findPath(46, 36, 46, 28);
  ok(p2 !== null, '长门门缝应可通过');
  ok(navLineClear(46, 36, 46, 28), '长门门缝应可直线通过');
}

// 5. 门体挡视线
{
  const boxes = MAP.obstacles.filter(o => o.kind === 'door').map(o => boxFromCenter(o.x, o.y, o.z, o.w, o.h, o.d));
  const clear = segmentClear({ x: -4, y: 1.6, z: 24 }, { x: -4, y: 1.6, z: 20 }, boxes);
  ok(!clear, '中门门体应阻挡视线');
  const clearGap = segmentClear({ x: 0, y: 1.6, z: 24 }, { x: 0, y: 1.6, z: 20 }, boxes);
  ok(clearGap, '中门缝隙不挡视线');
}

// 6. 移动与碰撞：往墙里走会被挡
{
  const boxes = MAP.walls.map(w => ({ ...w }));
  const st = { pos: { x: 0, y: 0, z: 10 }, vy: 0, grounded: true };
  // 向西走 20m（中路 x 范围 -8..8，x=-8 处有墙）
  for (let k = 0; k < 600; k++) moveBody(st, -5, 0, 1 / 60, boxes);
  ok(st.pos.x > -8.6, `应被中路西墙挡住 (x=${st.pos.x.toFixed(2)})`);
  ok(st.pos.y >= -0.01, '不应穿透地面');
}

// 7. 爬楼梯上猫道
{
  const boxes = MAP.walls.map(w => ({ ...w }));
  const st = { pos: { x: 7, y: 0, z: 6 }, vy: 0, grounded: true };
  for (let k = 0; k < 1200 && st.pos.x < 22; k++) moveBody(st, 3, 0, 1 / 60, boxes);
  ok(st.pos.y > 2.4, `应能沿楼梯爬上猫道 (y=${st.pos.y.toFixed(2)}, x=${st.pos.x.toFixed(2)})`);
}

// 8. 从猫道跳落到 A 点
{
  const boxes = MAP.walls.map(w => ({ ...w }));
  const st = { pos: { x: 25, y: 2.6, z: 3 }, vy: 0, grounded: true };
  for (let k = 0; k < 600; k++) moveBody(st, 3, 0, 1 / 60, boxes);
  ok(st.pos.y < 0.1 && st.pos.x > 26, `应从猫道落入A点 (x=${st.pos.x.toFixed(2)}, y=${st.pos.y.toFixed(2)})`);
}

// 9. 不能从地面直接爬上猫道侧沿（高差限制）
{
  const boxes = MAP.walls.map(w => ({ ...w }));
  const st = { pos: { x: 28, y: 0, z: 5 }, vy: 0, grounded: true };
  for (let k = 0; k < 300; k++) moveBody(st, -3, 0, 1 / 60, boxes);
  ok(st.pos.y < 0.2, `不应从地面直接爬上2.6m高台 (y=${st.pos.y.toFixed(2)})`);
}

// 10. hitbox 检测：正面命中头部
{
  const feet = { x: 0, y: 0, z: 0 };
  const hit = rayEntityHitboxes({ x: 0, y: 1.66, z: 5 }, { x: 0, y: 0, z: -1 }, 50, feet, 0, HITBOXES);
  ok(hit !== null && hit.part === 'head', `正面平射应命中头部 (got ${hit?.part})`);
  const hitLeg = rayEntityHitboxes({ x: 0.1, y: 0.4, z: 5 }, { x: 0, y: 0, z: -1 }, 50, feet, 0, HITBOXES);
  ok(hitLeg !== null && (hitLeg.part === 'legL' || hitLeg.part === 'legR'), `低射应命中腿部 (got ${hitLeg?.part})`);
  // 旋转 180 度后，从背后射仍应命中
  const hitBack = rayEntityHitboxes({ x: 0, y: 1.3, z: -5 }, { x: 0, y: 0, z: 1 }, 50, feet, Math.PI, HITBOXES);
  ok(hitBack !== null, '背面射击应命中');
}

// 11. 弹道被墙阻挡
{
  const boxes = MAP.walls.map(w => ({ ...w }));
  const hit = raycastBoxes({ x: 0, y: 1.6, z: 30 }, { x: 0, y: 0, z: 1 }, 100, boxes);
  ok(hit !== null, '向 T 家方向射击应命中墙体');
  ok(hit!.t < 30, `墙应在 30m 内 (t=${hit!.t.toFixed(1)})`);
}

// 12. 路径不穿墙：T->A 全程逐段 navLineClear
{
  const p = findPath(0, 45, 40, -10)!;
  let allClear = true;
  for (let k = 1; k < p.length; k++) {
    if (!navLineClear(p[k - 1].x, p[k - 1].z, p[k].x, p[k].z)) allClear = false;
  }
  ok(allClear, '平滑后的路径每段都应可达');
}

console.log(`\n${pass} passed, ${fail} failed`);
if (fail > 0) process.exit(1);

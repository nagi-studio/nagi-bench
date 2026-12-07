// Headless physics verification for the water-driven clock mechanism.
// Runs the sim in Node, logs the escapement rhythm, gear ratios, jack events,
// and dumps SVG frames of the escapement so geometry can be inspected visually.
import { createSim, DT, L } from '../src/sim/mechanism.js';
import { mkdirSync, writeFileSync } from 'node:fs';

const DEG = Math.PI / 180;
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args.splice(i, 2)[1] : d; };
const T_END = Number(opt('t', 35));
const SVG = args.includes('--svg');
const SVG_T0 = Number(opt('svgt0', 3.0));
const SVG_T1 = Number(opt('svgt1', 8.0));

const sim = await createSim();

if (args.includes('--geartest')) {
  // drive the wheel with a joint motor at constant speed, measure driven ratios
  sim.bodies.anchor.setEnabled(false);
  const W = 0.35; // rad/s
  sim.bodies.wheelJoint.configureMotorVelocity(-W, 1e5);
  // let it settle, then measure over a window (cumulative unwrapped angles)
  for (let i = 0; i < 240 * 3; i++) sim.step();
  const c0 = { ...sim.state.cum };
  const t0 = sim.state.time;
  while (sim.state.time < t0 + 8) sim.step();
  const c1 = sim.state.cum, dt = sim.state.time - t0;
  const rate = (k) => (c1[k] - c0[k]) / dt;
  const rw = rate('wheel');
  console.log(`wheel rate: ${rw.toFixed(4)} rad/s (motor -${W})`);
  console.log(`s1/wheel: ${(rate('s1') / rw).toFixed(3)} (want ${(-16 / 36).toFixed(3)})`);
  console.log(`s4/wheel: ${(rate('s4') / rw).toFixed(3)} (want ${(-30 / 12).toFixed(3)})`);
  console.log(`s3/wheel: ${(rate('s3') / rw).toFixed(3)} (want ${((30 / 12) * (24 / 10)).toFixed(3)})`);
  console.log(`s7/wheel: ${(rate('s7') / rw).toFixed(3)} (want ${((16 / 36) * (12 / 30)).toFixed(3)})`);
  console.log(`s2/wheel: ${(rate('s2') / rw).toFixed(3)} (want ~${((16 / 36) * (12 / 30) * (20 / 18)).toFixed(3)} sign TBD)`);
  process.exit(0);
}

sim.setValve(true);

const steps = [];       // release events
const locks = [];
let bells = 0, drums = 0, ticks = 0, clacks = 0;
let maxPen = 0;
let svgFrames = 0;

mkdirSync(new URL('./frames', import.meta.url).pathname, { recursive: true });

function dumpSVG(sim, t) {
  const s = sim.state;
  const W = 760, H = 760, cx = W / 2, cy = H / 2 + 60, scale = 95;
  const X = (x) => cx + x * scale;
  const Y = (y) => cy - (y - 2.2) * scale;
  let el = '';
  // wheel circle + buckets + pins
  const wa = s.wheelAngle;
  el += `<circle cx="${X(L.wheel.x)}" cy="${Y(L.wheel.y)}" r="${L.bucketR * scale}" fill="none" stroke="#999" stroke-width="1"/>`;
  el += `<circle cx="${X(L.wheel.x)}" cy="${Y(L.wheel.y)}" r="${L.pinR * scale}" fill="none" stroke="#ccc" stroke-width="1"/>`;
  for (let i = 0; i < L.buckets; i++) {
    const a = (90 + L.bucketPhaseDeg + i * 360 / L.buckets) * DEG + wa;
    const bx = L.wheel.x + Math.cos(a) * L.bucketR, by = L.wheel.y + Math.sin(a) * L.bucketR;
    const w = sim.state.water[i];
    el += `<rect x="${X(bx) - 8}" y="${Y(by) - 8}" width="16" height="16" fill="${w > 0.1 ? '#39f' : 'none'}" stroke="#579" transform="rotate(${-a / DEG + 90} ${X(bx)} ${Y(by)})"/>`;
    const pa = (90 + L.pinPhaseDeg + i * 360 / L.buckets) * DEG + wa;
    el += `<circle cx="${X(L.wheel.x + Math.cos(pa) * L.pinR)}" cy="${Y(L.wheel.y + Math.sin(pa) * L.pinR)}" r="${L.pinRad * scale}" fill="#a80"/>`;
  }
  // anchor: transform local polys by anchor body transform
  const aa = s.anchorAngle;
  const ca = Math.cos(aa), sa = Math.sin(aa);
  const tr = (px, py) => [L.anchor.x + px * ca - py * sa, L.anchor.y + px * sa + py * ca];
  const poly = (pts, color) => {
    const p = pts.map(([px, py]) => { const [wx, wy] = tr(px, py); return `${X(wx)},${Y(wy)}`; }).join(' ');
    el += `<polygon points="${p}" fill="none" stroke="${color}" stroke-width="2"/>`;
  };
  poly([[-0.29, 0.042], [0.35, 0.042], [0.35, -0.042], [-0.29, -0.042]], '#333'); // beam
  poly([[0.275, 0.07], [0.425, 0.07], [0.425, -0.13], [0.275, -0.13]], '#a33'); // bob
  for (const x0 of [0.14, -0.14]) {
    poly([[x0 - 0.080, -0.03], [x0 + 0.080, -0.03], [x0 + 0.066, -0.576], [x0 - 0.063, -0.423]], '#060');
  }
  el += `<circle cx="${X(L.anchor.x)}" cy="${Y(L.anchor.y)}" r="4" fill="#000"/>`;
  // fill/dump zone markers
  for (const [deg, c] of [[L.fillAngleDeg, '#0a0'], [L.dumpLoDeg, '#f80'], [L.dumpHiDeg, '#f80']]) {
    const a = deg * DEG;
    el += `<line x1="${X(L.wheel.x)}" y1="${Y(L.wheel.y)}" x2="${X(L.wheel.x + Math.cos(a) * 1.45)}" y2="${Y(L.wheel.y + Math.sin(a) * 1.45)}" stroke="${c}" stroke-width="1" stroke-dasharray="4 3"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="#fff"/>${el}<text x="12" y="20" font-size="14">t=${t.toFixed(2)}s wheel=${(s.wheelAngle / DEG).toFixed(1)}° anchor=${(s.anchorAngle / DEG).toFixed(1)}° ω=${s.wheelVel.toFixed(2)}</text></svg>`;
  writeFileSync(new URL(`./frames/f${String(svgFrames++).padStart(4, '0')}.svg`, import.meta.url).pathname, svg);
}

let lastLog = -1;
let prevAngle = 0;
let maxStepJump = 0;
const t0 = Date.now();
let nanFail = false;

while (sim.state.time < T_END) {
  const evs = sim.step();
  const s = sim.state;
  for (const e of evs) {
    if (e.type === 'release') steps.push(e.t);
    if (e.type === 'lock') locks.push(e.t);
    if (e.type === 'bell') bells++;
    if (e.type === 'drum') drums++;
    if (e.type === 'tick') ticks++;
    if (e.type === 'clack') clacks++;
  }
  if (Number.isNaN(s.wheelAngle) || Number.isNaN(s.anchorAngle)) { nanFail = true; break; }
  // detect per-step rotation jumps (runaway detection)
  const jump = Math.abs(s.wheelAngle - prevAngle);
  if (jump > maxStepJump) maxStepJump = jump;
  prevAngle = s.wheelAngle;

  if (SVG && s.time >= SVG_T0 && s.time <= SVG_T1 && Math.round(s.time / DT) % 12 === 0) dumpSVG(sim, s.time);
  if (s.time - lastLog >= 1.0) {
    lastLog = s.time;
    const wsum = [...s.water].reduce((a, b) => a + b, 0);
    console.log(
      `t=${s.time.toFixed(1).padStart(5)} wheel=${(s.wheelAngle / DEG).toFixed(1).padStart(8)}° ` +
      `anchor=${(s.anchorAngle / DEG).toFixed(1).padStart(6)}° s1=${(s.s1Angle / DEG).toFixed(1).padStart(7)}° ` +
      `s3=${(s.s3Angle / DEG).toFixed(1).padStart(8)}° water=${wsum.toFixed(1).padStart(5)}kg ` +
      `fill#${s.fillIndex} ${s.moving ? 'MOVING' : 'locked'}`
    );
  }
}

console.log('\n================ RESULTS ================');
console.log(`simulated ${sim.state.time.toFixed(1)}s in ${((Date.now() - t0) / 1000).toFixed(1)}s wall`);
if (nanFail) { console.log('!! NaN detected — physics blew up'); process.exit(1); }
console.log(`releases: ${steps.length}`);
if (steps.length > 1) {
  const intervals = steps.slice(1).map((t, i) => t - steps[i]);
  console.log(`step times: ${steps.map((t) => t.toFixed(2)).join(', ')}`);
  console.log(`intervals:  ${intervals.map((t) => t.toFixed(2)).join(', ')}`);
}
console.log(`wheel total: ${(sim.state.wheelAngle / DEG).toFixed(1)}°  (${(sim.state.wheelAngle / DEG / 15).toFixed(2)} steps of 15°)`);
console.log(`ratios: s1/wheel=${(sim.state.s1Angle / sim.state.wheelAngle).toFixed(3)} (want -0.4)  s3/wheel=${(sim.state.s3Angle / sim.state.wheelAngle).toFixed(3)} (want 6)  s2/wheel=${(sim.state.s2Angle / sim.state.wheelAngle).toFixed(3)} (want -0.2667)`);
console.log(`events: bell=${bells} drum=${drums} tick=${ticks} clack=${clacks}`);
console.log(`anchor rest angle: ${(sim.state.anchorAngle / DEG).toFixed(2)}°`);

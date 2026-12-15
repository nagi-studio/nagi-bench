import { Mechanism, CFG, DEG } from '../src/sim/Mechanism.js';
const m = await Mechanism.create();
for (let i=0;i<Math.round(3.2/CFG.substep);i++) {
  m.step();
  if (i>330 && i%6===0 && i<460) {
    const t=m.telemetry; const ws=m.shaft.angvel().y, wc=m.cam.angvel().y, ww=m.wheel.angvel().z;
    console.log(`t=${m.time.toFixed(2)} ww=${ww.toFixed(3)} ws=${ws.toFixed(3)} wc=${wc.toFixed(3)} ratio_c_s=${(wc/ws).toFixed(2)} phiW=${(m.gearPhi.wheel/DEG).toFixed(1)} phiS=${(m.gearPhi.shaft/DEG).toFixed(1)} phiC=${(m.gearPhi.cam/DEG).toFixed(1)} telCam=${(t.thetaCam/DEG).toFixed(1)} telS=${(t.thetaShaft/DEG).toFixed(1)}`);
  }
}

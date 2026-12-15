import { Mechanism, CFG, DEG } from '../src/sim/Mechanism.js';
const m = await Mechanism.create();
let prevCam=0, prevW=0, prevS=0;
for (let i=0;i<Math.round(12/CFG.substep);i++) {
  m.step();
  const t=m.telemetry;
  if (t.thetaCam < prevCam - 0.05) console.log(`CAM DROP t=${m.time.toFixed(3)} cam ${ (prevCam/DEG).toFixed(1)} -> ${(t.thetaCam/DEG).toFixed(1)} shaft ${(prevS/DEG).toFixed(1)} -> ${(t.thetaShaft/DEG).toFixed(1)} wc=${m.cam.angvel().y.toFixed(2)} ws=${m.shaft.angvel().y.toFixed(2)} state=${JSON.stringify(m._angleState.cam)}`);
  if (i%120===0) console.log(`t=${m.time.toFixed(1)} cam=${(t.thetaCam/DEG).toFixed(1)} shaft=${(t.thetaShaft/DEG).toFixed(1)} wheel=${(t.thetaWheel/DEG).toFixed(1)} gearPhi cam=${(m.gearPhi.cam/DEG).toFixed(1)} shaft=${(m.gearPhi.shaft/DEG).toFixed(1)}`);
  prevCam=t.thetaCam; prevS=t.thetaShaft; prevW=t.thetaWheel;
}

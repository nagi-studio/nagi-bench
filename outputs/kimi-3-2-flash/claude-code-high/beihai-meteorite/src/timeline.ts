/**
 * Master timeline constants shared by voice cues, sound cues, and shots.
 * All times in seconds. Total duration 352 s (5:52), under the 360 s hard limit.
 */

export const DURATION = 352;

function seq(start: number, step: number, count: number): number[] {
  return Array.from({ length: count }, (_, i) => +(start + i * step).toFixed(4));
}

const t1Shots = seq(282.9, 0.23, 10);
const t2Shots = seq(287.0, 0.2, 10);
const t3Shots = seq(289.8, 0.2, 10);

export const T = {
  // Prologue (0 - 10)
  prologueFlashes: [1.2, 1.32, 1.44, 1.56, 1.68, 1.8, 2.3, 2.42, 2.54, 2.66, 3.2, 3.32, 3.44, 4.1, 4.22],

  // Briefing (10 - 38.8)

  // Hutong arrival (38.8 - 44)
  knocks: [42.4, 42.72],
  doorOpens: 43.1,

  // Collector interior (44 - 138)
  safeSpin: 84.0,
  safeOpen: 84.8,
  cabinetOpen: 105.35,
  threeBlocks: 110.2,
  payTap: 117.3,
  wrapCloth: 135.3,

  // Basement (160.5 - 189)
  pulls: [162.7, 163.25, 163.8, 164.35, 165.4, 165.95, 166.5, 167.05],
  glues: [168.3, 168.65, 169.0, 169.35, 169.7, 170.05],
  magLoadTest: 172.4,
  magInTest: 173.9,
  slideTest: 174.3,
  testShots: [175.2, 175.68, 176.16, 176.64],
  knifeCut: 181.3,
  gravel: 185.35,
  bulbOff: 187.55,

  // Space void (189 - 245.5)
  suitSunTurn: 232.0,
  scopeRaiseSpace: 243.6,

  // Hatch & group photo (245.5 - 259)
  scopeZoomClick: 247.4,
  hatchGreen: 250.0,
  hatchSlideStart: 250.8,
  hatchSlideEnd: 252.4,
  visorClear: 258.2,

  // Glove, weapon assembly, aim (259 - 282.5)
  scopeRelease: 259.0,
  gloveRing: 261.2,
  gloveOff: 262.5,
  sunHandTurn: 262.9,
  drawGun: 264.5,
  scopeMount: 266.8,
  scopeMountAim: 267.5,

  // 30 shots (282.5 - 292.5)
  t1Shots,
  mag1Out: 285.4,
  mag2In: 286.3,
  t2Shots,
  mag2Out: 289.05,
  mag3In: 289.6,
  t3Shots,
  allSpaceShots: [...t1Shots, ...t2Shots, ...t3Shots].sort((a, b) => a - b),

  // Flight & impact
  flightStart: 291.8,
  impactTime: 312.2,
  bigPlumeTime: 313.0,
  visorCrackTime: 313.6,
  bloodSprayTime: 313.9,
  screamFaceTime: 317.2,
  lipReadTime: 320.4,
  panicPuffStart: 321.4,
  fullRetreat: 324.2,
  hatchCloseStart: 329.6,
  hatchCloseEnd: 331.4,
  hatchRed: 330.0,

  // Escape & ending
  zbhIgnite: 328.5,
  zbhVisorClear: 329.2,
  fadeOutStart: 347.2,
  fadeBlack: 349.2,
};

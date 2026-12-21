/** Times shared by picture and sound. Seconds on the master timeline. */

export const DURATION = 356;

const run = (start: number, n: number, step: number) => Array.from({ length: n }, (_, i) => +(start + i * step).toFixed(3));

/** Basement test: four rounds. */
export const TEST_SHOTS = [190.6, 191.75, 192.95, 194.15] as const;

/** Orbit: three magazines of ten. The last four are aimed at nobody in particular. */
export const CLIP_1 = run(270.0, 10, 0.29);
export const CLIP_2 = run(275.5, 10, 0.27);
export const CLIP_3 = [...run(281.0, 6, 0.27), 284.3, 284.68, 285.02, 285.4];
export const VOLLEY = [...CLIP_1, ...CLIP_2, ...CLIP_3];

/** Ten seconds of flight, then the photograph. */
export const FLIGHT_START = 288;
export const IMPACT = 298;

export const STONES_DOWN = [86.6, 87.8, 89.0] as const;
export const DOOR_SHUT = 114.4;
export const TRAY_START = 153.0;
export const TRAY_END = 159.4;
export const pieceTime = (i: number) => TRAY_START + (TRAY_END - TRAY_START) * Math.pow((i + 0.2) / 36, 0.72);
export const LIGHTS_OUT = 166.8;
export const PULL = 170.6;
export const SEAT = 175.6;
export const CLIP_IN = 184.2;
export const RACK = 186.0;
export const CRUMBLE = 201.0;
export const UNIT_SET = 210.6;
export const GREEN = 224.3;
export const HATCH_OPEN = 225.0;
export const GLOVE_OFF = 249.8;
export const GUN_OUT = 253.6;
export const SCOPE_SNAP = 256.6;
export const RADIO_OFF = 259.4;
export const RELOAD_1 = [273.3, 274.7] as const;
export const RELOAD_2 = [278.9, 280.2] as const;
export const BURN = 328.6;
export const LAMP_OFF = 344.9;

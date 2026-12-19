export const FILM_DURATION = 252;

export interface ShotWindow {
  id: string;
  start: number;
  end: number;
}

export const SHOT_WINDOWS = {
  coldOpen: { id: "shot-01-cold-open", start: 0, end: 8.5 },
  coldFlash: { id: "shot-02-cold-flash", start: 8.5, end: 14.0 },
  title: { id: "shot-03-title", start: 14.0, end: 19.0 },
  courtyardEnter: { id: "shot-04-courtyard-enter", start: 19.0, end: 28.0 },
  museumBanter: { id: "shot-05-museum-banter", start: 28.0, end: 44.0 },
  marsStone: { id: "shot-06-mars-stone", start: 44.0, end: 55.5 },
  ironStones: { id: "shot-07-iron-stones", start: 55.5, end: 76.0 },
  latheWorkshop: { id: "shot-08-lathe-workshop", start: 76.0, end: 93.0 },
  basementCraft: { id: "shot-09-basement-craft", start: 93.0, end: 106.0 },
  basementTest: { id: "shot-10-basement-test", start: 106.0, end: 120.0 },
  base1Transponder: { id: "shot-11-base1-transponder", start: 120.0, end: 129.0 },
  orbitScale: { id: "shot-12-orbit-scale", start: 129.0, end: 143.0 },
  voidSolitude: { id: "shot-13-void-solitude", start: 143.0, end: 160.0 },
  stationEgress: { id: "shot-14-station-egress", start: 160.0, end: 176.0 },
  gloveAndArm: { id: "shot-15-glove-and-arm", start: 176.0, end: 194.0 },
  vacuumBarrage: { id: "shot-16-vacuum-barrage", start: 194.0, end: 206.0 },
  bulletFlight: { id: "shot-17-bullet-flight", start: 206.0, end: 217.0 },
  impactChaos: { id: "shot-18-impact-chaos", start: 217.0, end: 234.0 },
  epilogue: { id: "shot-19-epilogue", start: 234.0, end: 252.0 },
} as const satisfies Record<string, ShotWindow>;

/** Exact timestamps of the 4 test rounds fired in the concrete basement. */
export const BASEMENT_SHOT_TIMES: readonly number[] = [108.4, 109.15, 109.9, 110.65];

/** Exact timestamps of the 30 vacuum rounds across 3 magazines (10 + 10 + 10). */
export const VACUUM_FIRE_TIMES: readonly number[] = [
  // Magazine 1 -> Target 1 (195.4 - 197.02)
  195.4, 195.58, 195.76, 195.94, 196.12, 196.3, 196.48, 196.66, 196.84, 197.02,
  // Magazine 2 -> Target 2 (198.2 - 199.82)
  198.2, 198.38, 198.56, 198.74, 198.92, 199.1, 199.28, 199.46, 199.64, 199.82,
  // Magazine 3 -> Target 3 + slight collateral drift (201.0 - 202.62)
  201.0, 201.18, 201.36, 201.54, 201.72, 201.9, 202.08, 202.26, 202.44, 202.62,
];

export const MAG_SWAP_TIMES: readonly number[] = [197.5, 200.3];

export const IMPACT_BURST_TIMES = {
  target1Vapor: 217.5,
  thrusterBlowout: 219.1,
  visorCrackBlood: 220.6,
} as const;

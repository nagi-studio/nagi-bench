export const FILM_DURATION = 352;

export const T = {
  // Act 0 prologue
  prologueEnd: 11,
  // Act I: the courtyard house (warmth of the mortal world)
  hutongStart: 11,
  hutongEnd: 26,
  museumStart: 26,
  museumEnd: 39,
  soldiersStart: 39,
  soldiersEnd: 69,
  teaDebateStart: 69,
  teaDebateEnd: 90,
  safeMeteoriteStart: 90,
  safeMeteoriteEnd: 111,
  ironPickStart: 111,
  ironPickEnd: 125.4,
  dealStart: 125.4,
  dealEnd: 147,
  flashbackStart: 147,
  flashbackEnd: 155.4,
  departSiheyuanStart: 155.4,
  departSiheyuanEnd: 158,
  // Act II: forging the bullets
  workshopCutStart: 158,
  workshopCutEnd: 173,
  workshopCleanStart: 173,
  workshopCleanEnd: 183,
  basementBuildStart: 183,
  basementBuildEnd: 196.5,
  basementFireStart: 196.5,
  basementFireEnd: 206,
  basementTestStart: 206,
  basementTestEnd: 219,
  // Act III: deep space
  spaceArrivalStart: 219,
  spaceArrivalEnd: 232,
  spaceTrackerStart: 232,
  spaceTrackerEnd: 243.5,
  spaceFloatStart: 243.5,
  spaceFloatEnd: 261,
  sunsetLineupStart: 261,
  sunsetLineupEnd: 278,
  gearUpStart: 278,
  gearUpEnd: 292,
  shootStart: 292,
  shootEnd: 304,
  impactStart: 302, // overlaps slightly for continuous impact sequence (see shot design)
  impactEnd: 320,
  departSpaceStart: 320,
  departSpaceEnd: 338.5,
  creditsStart: 338.5,
  end: 352,
} as const;

// Exact ballistic constants used by visuals and sound:
export const FIRST_SHOT_T = 292.2;
export const SHOT_INTERVAL = 0.115;
export const MAG1_START = FIRST_SHOT_T; // group 1: t0 .. t0+9*interval
export const MAG1_END = MAG1_START + 9 * SHOT_INTERVAL; // 293.235
export const RELOAD1_START = 293.3;
export const RELOAD1_END = 293.95;
export const MAG2_START = 293.95;
export const MAG2_END = MAG2_START + 9 * SHOT_INTERVAL; // 294.985
export const RELOAD2_START = 295.05;
export const RELOAD2_END = 295.7;
export const MAG3_START = 295.7;
export const MAG3_END = MAG3_START + 9 * SHOT_INTERVAL; // 296.735
export const BULLET_FLIGHT_TIME = 10.0;
// Arrival windows (target i receives rounds from group i at their fire times + 10s)
export const IMPACT1_T = MAG1_START + BULLET_FLIGHT_TIME; // 302.2
export const IMPACT2_T = MAG2_START + BULLET_FLIGHT_TIME; // 303.95
export const IMPACT3_T = MAG3_START + BULLET_FLIGHT_TIME; // 305.7

export const VAC_SHOT_TIMES: number[] = (() => {
  const arr: number[] = [];
  for (let i = 0; i < 10; i++) arr.push(MAG1_START + i * (0.11));
  for (let i = 0; i < 10; i++) arr.push(MAG2_START + i * (0.11));
  for (let i = 0; i < 10; i++) arr.push(MAG3_START + i * (0.115));
  return arr.sort((a, b) => a - b);
})();

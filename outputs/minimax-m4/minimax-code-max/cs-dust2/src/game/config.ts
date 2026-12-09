/**
 * Global simulation constants.
 *
 * Units: metres, seconds, radians. Angles follow the three.js camera convention:
 * yaw = 0 looks toward -Z (north on the map), positive yaw turns left (counter-clockwise
 * seen from above), positive pitch looks up.
 */

export const TICK_RATE = 64;
export const DT = 1 / TICK_RATE;

export const PLAYER = {
  halfWidth: 0.4,
  height: 1.83,
  crouchHeight: 1.38,
  eyeHeight: 1.63,
  crouchEyeHeight: 1.17,
  /** Maximum ledge that is walked up without jumping. */
  stepHeight: 0.45,
  /** While airborne only this much of a ledge can be "clipped" onto. */
  airStep: 0.02,
} as const;

export const PHYSICS = {
  gravity: 20.32,
  jumpSpeed: 7.67,
  friction: 5.2,
  stopSpeed: 2.0,
  accelerate: 5.5,
  airAccelerate: 12,
  airWishSpeedCap: 0.76,
  walkFactor: 0.52,
  crouchFactor: 0.34,
} as const;

export const ROUND = {
  freezeTime: 5,
  roundTime: 115,
  bombTime: 40,
  plantTime: 3.2,
  defuseTime: 10,
  roundEndDelay: 6,
  winTarget: 8,
  /** Seconds from round start (freeze included) during which the buy menu works. */
  buyTime: 14,
  bombRadius: 13,
  bombDamage: 500,
  plantRange: 1.6,
  pickupRange: 1.1,
} as const;

export const CAMERA = {
  fov: 73.74,
  /** Vertical FOV of the two AWP zoom levels. */
  scopeFov: [30.5, 7.5],
  viewmodelFov: 58,
} as const;

export const TEAM_NAMES: Record<'t' | 'ct', string> = { t: 'T', ct: 'CT' };

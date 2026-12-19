export const FILM_DURATION = 34.0;
export const PHYSICS_DT = 1 / 120;
export const MAX_FRAME_DT = 0.25;

// Single source of truth for dimensions & coordinates (meters, Y-up)
export const N_BUCKETS = 12;
export const STEP_ANGLE = (Math.PI * 2) / N_BUCKETS; // 30 deg

// Main waterwheel (枢轮) center & radii
export const WHEEL_X = -0.9;
export const WHEEL_Y = 3.55;
export const WHEEL_Z = 0.0;
export const R_RIM = 2.15;
export const R_HINGE = 2.15;
export const R_BUCKET_ARM = 0.46; // hinge pin to bucket center
export const R_BUCKET_CENTER = R_HINGE + R_BUCKET_ARM; // 2.61 m
export const R_PEG = 3.06; // escapement teeth (止轮牙) protruding cleanly past rim at z = +0.44
export const PEG_HALF_Z = 0.08;
export const PEG_RADIUS = 0.05;
export const PEG_HEIGHT = 0.16; // radial overhang
export const PEG_Z = 0.40; // clear of buckets (z in [-0.33, 0.33]) and lugs (z = 0.56)

// Bucket inner dimensions (in bucket local frame, origin at hinge pin)
// Bucket cavity centered at (+R_BUCKET_ARM, +0.02, 0)
export const BUCKET_OFFSET_X = R_BUCKET_ARM;
export const BUCKET_HALF_W = 0.34; // X half-width (inner)
export const BUCKET_HALF_H = 0.28; // Y half-depth
export const BUCKET_HALF_Z = 0.30; // Z half-depth
export const BUCKET_WALL = 0.036;
export const BUCKET_TILT_MIN = -0.44; // ~-25 deg downward tilt relative to wheel (decisive lever stroke, holds water!)
export const BUCKET_TILT_MAX = 0.02;

// Trigger lug on bucket front face (same Y as hinge pin -> almost pure vertical stroke, tiny 5cm drift!)
export const LUG_LOCAL_X = R_BUCKET_ARM + 0.14; // 0.60 m from hinge -> world x = 1.85 at 3 o'clock
export const LUG_LOCAL_Y = -0.02;
export const LUG_WORLD_Z = 0.56;
export const LUG_RADIUS = 0.075;

// Constant-head reservoir (天池 / 平水壶) & pouring spout
export const TANK_X = 3.25;
export const TANK_Y = 5.45;
export const TANK_Z = 0.0;
export const SPOUT_X = WHEEL_X + R_BUCKET_CENTER + 0.04; // cleanly clears 2 o'clock bucket & hits center of 3 o'clock bucket!
export const SPOUT_Y = 4.18;
export const SPOUT_Z = 0.0;

// Water sphere properties
export const WATER_RADIUS = 0.068;
export const WATER_MASS = 0.38; // kg per droplet
export const WATER_INTERVAL = 0.22; // s per droplet (~4.5 droplets/s)

// Drain basin (退水池)
export const BASIN_Y = 0.52;
export const BASIN_FLOOR_Y = 0.52;
export const BASIN_TOP_Y = 1.18;

// Escapement levers in z = LUG_WORLD_Z plane (0.54)
// Lower balance lever (枢衡): left roller under 3 o'clock lug, right side counterweight (权)
// At rest (lowL=0°), lug center is (1.85, 3.53, r=0.075) -> bottom y = 3.455
export const LOWER_LEVER_Z = LUG_WORLD_Z;
export const LOWER_PIVOT_X = 2.95;
export const LOWER_PIVOT_Y = 3.46;
export const LOWER_PAD_LOCAL_X = -1.11; // roller center at world x = 1.84 (right under lug at x = 1.85!)
export const LOWER_ROD_LOCAL_X = -0.97; // tie-rod pin at x = 1.98 (clear of wheel!)
export const LOWER_CW_LOCAL_X = 0.88;   // counterweight at x = 3.83
export const LOWER_PAD_TOP_OFFSET = 0.0;

// Upper balance lever (天衡): right side connects to tie-rod 天关, left side carries 天锁 over 12 o'clock
export const UPPER_LEVER_Z = LUG_WORLD_Z;
export const UPPER_PIVOT_X = 1.18;
export const UPPER_PIVOT_Y = 6.66;
export const UPPER_ROD_LOCAL_X = LOWER_PIVOT_X + LOWER_ROD_LOCAL_X - UPPER_PIVOT_X; // 0.80 -> world x = 1.98
export const UPPER_LOCK_LOCAL_X = WHEEL_X - UPPER_PIVOT_X; // -2.08 -> world x = -0.90 (12 o'clock)
export const UPPER_CW_LOCAL_X = 0.62;

// Upper lock shoe (天锁) hangs from UPPER_LOCK_LOCAL_X down onto peg ring at z = PEG_Z
// Peg ring at 12 o'clock: world x = WHEEL_X = -0.90, y = WHEEL_Y + R_PEG = 6.61 (top = 6.69)
export const LOCK_Y_AT_REST = WHEEL_Y + R_PEG + 0.02;
export const LOCK_SHOE_HALF_X = 0.055;
export const LOCK_SHOE_HALF_Y = 0.10;
export const LOCK_SHOE_HALF_Z = 0.10;

// Backstop pawl (反掣) prevents wheel bounce-back after lock catch
export const BACKSTOP_ANGLE = Math.PI * 0.75; // 135 deg (10:30 o'clock)

// Right-angle lantern gear train: wheel crown gear -> vertical main shaft (天柱) pinion
export const SHAFT_X = WHEEL_X; // -0.90
export const SHAFT_Z = -1.96;
export const SHAFT_Y_MIN = 0.65;
export const SHAFT_Y_MAX = 11.45;
export const GEAR_RADIUS = 1.12;
export const GEAR_TEETH = 12;
export const CROWN_Z = -0.84; // WHEEL_Z - 0.84; crown pegs protrude toward -Z into SHAFT_Z + GEAR_RADIUS (-0.84)
export const PINION_Y = WHEEL_Y - GEAR_RADIUS; // 2.43 m (exact tangent mesh!)

// Time-telling pavilion (报时木阁)
export const PAVILION_FLOOR_Y = 7.42;
export const PUPPET_WHEEL_Y = 8.42;
export const PUPPET_RADIUS = 1.12;

// Bronze bell (青铜大钟) & Crimson drum (朱漆大鼓)
export const BELL_PIVOT_X = 0.62;
export const BELL_PIVOT_Y = 9.38;
export const BELL_PIVOT_Z = -1.22;
export const BELL_HAMMER_PIVOT_X = -0.02;
export const BELL_HAMMER_PIVOT_Y = 8.38;
export const BELL_HAMMER_PIVOT_Z = -1.32;

export const DRUM_X = -2.42;
export const DRUM_Y = 8.42;
export const DRUM_Z = -1.16;
export const DRUM_HAMMER_PIVOT_X = -1.78;
export const DRUM_HAMMER_PIVOT_Y = 8.38;
export const DRUM_HAMMER_PIVOT_Z = -1.32;

export const CAM_Y = 8.38;
export const CAM_RADIUS = 0.76;

// Celestial globe (浑象) pavilion
export const GLOBE_GEAR_Y = 10.72;
export const GLOBE_X = SHAFT_X;
export const GLOBE_Y = 11.78;
export const GLOBE_Z = SHAFT_Z;
export const GLOBE_RADIUS = 0.86;
export const GLOBE_TILT_RAD = (35 * Math.PI) / 180; // Kaifeng latitude ~34.8 deg N

// Top terrace armillary sphere (浑仪)
export const TERRACE_Y = 12.95;
export const ARMILLARY_X = SHAFT_X;
export const ARMILLARY_Y = 14.28;
export const ARMILLARY_Z = SHAFT_Z;

// 12 Earthly Branches (十二时辰)
export const SHICHEN_NAMES = [
  "子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥",
];

// Collision bitmasks (membership << 16 | filter)
export const GRP = {
  WORLD:       0x0001,
  WATER:       0x0002,
  BUCKET:      0x0004,
  LUG:         0x0008,
  LOWER_LEVER: 0x0010,
  ESC_PEG:     0x0020,
  LOCK:        0x0040,
  BACKSTOP:    0x0080,
  CROWN:       0x0100,
  PINION:      0x0200,
  CAM:         0x0400,
  HAMMER:      0x0800,
  BELL:        0x1000,
  DRUM:        0x2000,
  TOP_GEAR:    0x4000,
  GLOBE_GEAR:  0x8000,
} as const;

export function cGroup(membership: number, filter: number): number {
  return ((membership & 0xffff) << 16) | (filter & 0xffff);
}

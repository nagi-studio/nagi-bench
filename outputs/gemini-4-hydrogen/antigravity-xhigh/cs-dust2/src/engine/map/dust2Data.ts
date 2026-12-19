import type { AreaLabel, MapBox, MapMaterialType, MapRamp, PlantZone, Vec3 } from '../../types/game';

export interface Dust2MapData {
  boxes: MapBox[];
  ramps: MapRamp[];
  plantZones: PlantZone[];
  tSpawns: Vec3[];
  ctSpawns: Vec3[];
  areaLabels: AreaLabel[];
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
}

let boxCounter = 0;
function box(
  minX: number,
  minY: number,
  minZ: number,
  maxX: number,
  maxY: number,
  maxZ: number,
  material: MapMaterialType,
  opts?: {
    id?: string;
    yaw?: number;
    blocksMovement?: boolean;
    blocksSight?: boolean;
    blocksBullets?: boolean;
  }
): MapBox {
  boxCounter += 1;
  return {
    id: opts?.id ?? `box_${boxCounter}`,
    minX,
    minY,
    minZ,
    maxX,
    maxY,
    maxZ,
    yaw: opts?.yaw,
    material,
    blocksMovement: opts?.blocksMovement ?? true,
    blocksSight: opts?.blocksSight ?? true,
    blocksBullets: opts?.blocksBullets ?? true,
  };
}

let rampCounter = 0;
function ramp(
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number,
  yMin: number,
  yMax: number,
  axis: 'x' | 'z',
  highAtMax: boolean,
  material: MapMaterialType,
  id?: string
): MapRamp {
  rampCounter += 1;
  return {
    id: id ?? `ramp_${rampCounter}`,
    minX,
    maxX,
    minZ,
    maxZ,
    yMin,
    yMax,
    axis,
    highAtMax,
    material,
  };
}

export function createDust2MapData(): Dust2MapData {
  boxCounter = 0;
  rampCounter = 0;

  const boxes: MapBox[] = [];
  const ramps: MapRamp[] = [];

  // =========================================================
  // 1. FLOOR SLABS & ELEVATION ZONES
  // =========================================================
  // Continuous bedrock base so nothing floats or leaks
  boxes.push(box(-44, -2.6, -47, 46, -1.25, 42, 'concrete', { id: 'bedrock' }));

  // T Spawn elevated terrace (y = 2.0)
  boxes.push(box(-20, -1.3, 24, 20, 2.0, 40, 'sand_floor', { id: 'floor_t_spawn' }));

  // Suicide / T-to-Mid Ramp (Z: 12..24, y: 0.0 -> 2.0)
  ramps.push(ramp(-4, 4, 12, 24, 0.0, 2.0, 'z', true, 'sand_floor', 'ramp_suicide'));

  // T-to-B Ramp (X: -27..-20, Z: 24..35, y: 0.5 -> 2.0)
  ramps.push(ramp(-27, -20, 24, 35, 0.5, 2.0, 'x', true, 'sand_floor', 'ramp_t_to_b'));

  // Outside B Tunnels floor (y = 0.5)
  boxes.push(box(-41, -1.3, 14, -24, 0.5, 36, 'sand_floor', { id: 'floor_outside_b' }));

  // Upper B Tunnels south/mid floor (y = 0.5)
  boxes.push(box(-41, -1.3, -4, -23, 0.5, 14, 'dark_stone', { id: 'floor_upper_tun' }));
  // Upper B Tunnels -> B Site ramp (Z: -14..-4, y: 0.5 -> 1.0)
  ramps.push(ramp(-40, -24, -14, -4, 0.5, 1.0, 'z', false, 'dark_stone', 'ramp_upper_b_entry'));

  // Lower B Tunnels ramp (X: -24..-8, Z: -3..5, y: 0.0 -> 0.5)
  ramps.push(ramp(-24, -8, -3, 5, 0.0, 0.5, 'x', false, 'dark_stone', 'ramp_lower_tun'));

  // B Site floor (y = 1.0)
  boxes.push(box(-42, -1.3, -43, -15.5, 1.0, -14, 'sand_floor', { id: 'floor_b_site' }));
  // B Site back platform (y = 1.6) + ramp
  boxes.push(box(-42, 1.0, -43, -35, 1.6, -26, 'concrete', { id: 'floor_b_plat' }));
  ramps.push(ramp(-35, -31.5, -39, -28, 1.0, 1.6, 'x', false, 'concrete', 'ramp_b_plat'));

  // B Doors ramp (CT Mid X: -11 -> B Site X: -15.5, y: 0.0 -> 1.0)
  ramps.push(ramp(-15.5, -11, -29, -22, 0.0, 1.0, 'x', false, 'sand_floor', 'ramp_b_doors'));

  // B Window ramps & sill (walkable/jumpable through Z: -37..-31)
  ramps.push(ramp(-19.5, -16.5, -37, -31, 1.0, 1.5, 'x', true, 'concrete', 'ramp_b_win_inside'));
  boxes.push(box(-16.5, 1.0, -37, -15.5, 1.5, -31, 'concrete', { id: 'b_win_sill' }));
  ramps.push(ramp(-15.5, -10.5, -37, -31, 0.0, 1.5, 'x', false, 'concrete', 'ramp_b_win_outside'));

  // Mid, CT Mid, CT Spawn, CT Cross floor (y = 0.0)
  boxes.push(box(-15.5, -1.3, -46, 35, 0.0, 14, 'sand_floor', { id: 'floor_mid_ct' }));

  // T-to-Long Ramp (X: 20..27, Z: 21..27, y: 0.0 -> 2.0)
  ramps.push(ramp(20, 27, 21, 27, 0.0, 2.0, 'x', false, 'sand_floor', 'ramp_t_to_long'));

  // Outside Long & Long Doors floor (y = 0.0)
  boxes.push(box(24, -1.3, 4, 44, 0.0, 30, 'sand_floor', { id: 'floor_outside_long' }));

  // Long A corridor floor west & north of Pit (y = 0.0)
  boxes.push(box(24, -1.3, -46, 35, 0.0, 4, 'sand_floor', { id: 'floor_long_west' }));
  boxes.push(box(35, -1.3, -46, 44, 0.0, -11, 'sand_floor', { id: 'floor_long_north' }));

  // Pit Ramp (Z: -11..-6, y: -1.2 -> 0.0) & Pit Floor (y = -1.2)
  ramps.push(ramp(35, 44, -11, -6, -1.2, 0.0, 'z', false, 'pit_floor', 'ramp_pit'));
  boxes.push(box(35, -2.5, -6, 44, -1.2, 4, 'pit_floor', { id: 'floor_pit' }));

  // Catwalk / A Short (y = 2.6)
  ramps.push(ramp(6.5, 13.5, -16, -5, 0.0, 2.6, 'z', false, 'sand_floor', 'ramp_catwalk'));
  boxes.push(box(6.5, 0.0, -31, 13.5, 2.6, -16, 'sandstone', { id: 'deck_catwalk' }));
  boxes.push(box(13.5, 0.0, -31, 21.5, 2.6, -23, 'sandstone', { id: 'deck_a_short' }));

  // A Site Plateau (y = 2.6)
  boxes.push(box(21.5, 0.0, -39, 34.5, 2.6, -23, 'sand_floor', { id: 'deck_a_site' }));
  // CT-to-A Ramp / Elevator (X: 15.5..21.5, Z: -39..-32.5, y: 0.0 -> 2.6)
  ramps.push(ramp(15.5, 21.5, -39, -32.5, 0.0, 2.6, 'x', true, 'concrete', 'ramp_ct_to_a'));
  // A Ramp (Long A -> A Site, X: 34.5..39.5, Z: -35..-24, y: 0.0 -> 2.6)
  ramps.push(ramp(34.5, 39.5, -35, -24, 0.0, 2.6, 'x', false, 'sand_floor', 'ramp_a_long'));

  // =========================================================
  // 2. OUTER PERIMETER WALLS (Sealed Bounds)
  // =========================================================
  boxes.push(box(-43, -1.3, -47, 45, 7.0, -45, 'sandstone', { id: 'wall_north_outer' }));
  boxes.push(box(43.5, -1.3, -47, 45.5, 7.0, 31, 'sandstone', { id: 'wall_east_outer' }));
  boxes.push(box(20, -1.3, 28.5, 45.5, 7.0, 31, 'sandstone', { id: 'wall_se_outer' }));
  boxes.push(box(-28, -1.3, 38.5, 22, 7.0, 40.5, 'sandstone', { id: 'wall_south_outer' }));
  boxes.push(box(-41, -1.3, 34.5, -25, 7.0, 38.5, 'sandstone', { id: 'wall_sw_outer' }));
  boxes.push(box(-42.5, -1.3, -47, -40.5, 7.0, 36.5, 'sandstone', { id: 'wall_west_outer' }));

  // =========================================================
  // 3. T SPAWN & SUICIDE / OUTSIDE B / OUTSIDE LONG WALLS
  // =========================================================
  // T Spawn flanking walls framing Suicide Ramp (-4..4)
  boxes.push(box(-20, 2.0, 20, -4, 6.8, 24.5, 'sandstone', { id: 'wall_t_left_mid' }));
  boxes.push(box(4, 2.0, 20, 20, 6.8, 24.5, 'sandstone', { id: 'wall_t_right_mid' }));
  // T Spawn decorative archway lintel above Suicide
  boxes.push(box(-4.5, 5.2, 22.5, 4.5, 6.8, 24.5, 'brick_trim', { id: 't_suicide_arch' }));

  // Close gap between T-to-B ramp (Z: 24..35) and Suicide (X: -4..4)
  boxes.push(box(-24, -1.3, 14, -4, 6.2, 24, 'sandstone', { id: 'block_t_mid_west' }));
  // Close gap between T-to-Long ramp (Z: 21..27) and Suicide/Top Mid
  boxes.push(box(4, -1.3, 14, 24, 6.2, 21, 'sandstone', { id: 'block_t_mid_east' }));
  // Seal south-east corner under T Spawn -> Outside Long
  boxes.push(box(19, -1.3, 27, 25, 6.2, 40, 'sandstone', { id: 'block_t_se_corner' }));
  // Seal south-west corner under T Spawn -> Outside B
  boxes.push(box(-26, -1.3, 35, -19, 6.2, 40, 'sandstone', { id: 'block_t_sw_corner' }));

  // T Spawn cover crates
  boxes.push(box(-12, 2.0, 31, -9.5, 3.4, 33.5, 'crate_wood', { id: 't_crate_1' }));
  boxes.push(box(8.5, 2.0, 30.5, 11, 3.8, 33, 'crate_wood', { id: 't_crate_2' }));

  // =========================================================
  // 4. B TUNNELS (UPPER & LOWER)
  // =========================================================
  // Upper B Tunnels South entrance wall (opening X: -36..-28)
  boxes.push(box(-41, 0.5, 13.2, -36, 6.0, 15.0, 'dark_stone', { id: 'tun_south_left' }));
  boxes.push(box(-28, 0.5, 13.2, -23, 6.0, 15.0, 'dark_stone', { id: 'tun_south_right' }));
  boxes.push(box(-36, 4.4, 13.2, -28, 6.0, 15.0, 'brick_trim', { id: 'tun_south_lintel' }));

  // Upper B Tunnels East wall (separating from Mid, with Lower Tunnels opening at Z: -3..5)
  boxes.push(box(-24.2, 0.5, 5.0, -22.8, 6.0, 14.0, 'dark_stone', { id: 'tun_east_south' }));
  boxes.push(box(-24.2, 0.5, -14.0, -22.8, 6.0, -3.0, 'dark_stone', { id: 'tun_east_north' }));
  // Arch lintel over Lower Tunnels entrance
  boxes.push(box(-24.2, 4.2, -3.0, -22.8, 6.0, 5.0, 'brick_trim', { id: 'tun_lower_lintel' }));

  // Upper B Tunnels Roof
  boxes.push(box(-41, 4.6, -14, -23, 6.2, 14.5, 'dark_stone', { id: 'tun_upper_roof' }));

  // Upper B Tunnels Interior Pillar & Crates
  boxes.push(box(-33.2, 0.5, 1.5, -30.8, 4.6, 4.0, 'dark_stone', { id: 'tun_pillar' }));
  boxes.push(box(-38.5, 0.5, 6.5, -36.5, 2.0, 8.8, 'crate_wood', { id: 'tun_crate_1' }));
  boxes.push(box(-27.2, 0.5, -7.5, -25.0, 2.1, -5.0, 'crate_wood', { id: 'tun_crate_2' }));

  // Lower B Tunnels Side Walls & Roof (X: -23.5..-8, Z: -3..5)
  boxes.push(box(-23.5, 0.0, 5.0, -8.0, 6.0, 14.0, 'sandstone', { id: 'lower_tun_south_block' }));
  boxes.push(box(-23.5, 0.0, -14.0, -8.0, 6.0, -3.0, 'sandstone', { id: 'lower_tun_north_block' }));
  boxes.push(box(-23.5, 4.0, -3.0, -8.0, 6.0, 5.0, 'dark_stone', { id: 'lower_tun_roof' }));

  // =========================================================
  // 5. B SITE (Walls, Doors, Window, Cover Boxes)
  // =========================================================
  // South wall separating B Site from Upper Tunnels (opening X: -36..-27)
  boxes.push(box(-41, 1.0, -15.0, -36, 6.2, -13.5, 'sandstone', { id: 'b_south_west' }));
  boxes.push(box(-27, 1.0, -15.0, -15.5, 6.2, -13.5, 'sandstone', { id: 'b_south_east' }));
  boxes.push(box(-36, 4.5, -15.0, -27, 6.2, -13.5, 'brick_trim', { id: 'b_tun_exit_lintel' }));

  // East wall separating B Site from CT Mid (X: -16.5..-15.5)
  // Leaves B Doors opening Z: -29..-22, and B Window opening Z: -37..-31
  boxes.push(box(-16.5, 0.0, -22.0, -15.5, 6.2, -13.5, 'sandstone', { id: 'b_east_south' }));
  boxes.push(box(-16.5, 0.0, -31.0, -15.5, 6.2, -29.0, 'sandstone', { id: 'b_east_mid' }));
  boxes.push(box(-16.5, 0.0, -45.5, -15.5, 6.2, -37.0, 'sandstone', { id: 'b_east_north' }));
  // Lintels above B Doors & B Window
  boxes.push(box(-16.5, 3.8, -29.0, -15.5, 6.2, -22.0, 'brick_trim', { id: 'b_doors_lintel' }));
  boxes.push(box(-16.5, 3.8, -37.0, -15.5, 6.2, -31.0, 'brick_trim', { id: 'b_window_lintel' }));

  // B Doors leaves (walkable gap Z: -27.2..-23.8 = 3.4m)
  boxes.push(box(-16.4, 1.0, -23.8, -15.8, 3.8, -22.0, 'door_wood', { id: 'b_door_south', yaw: 0.2 }));
  boxes.push(box(-16.4, 1.0, -29.0, -15.8, 3.8, -27.2, 'door_wood', { id: 'b_door_north', yaw: -0.2 }));

  // B Site iconic cover boxes & Car/Closet block
  // Double stack near Plant B
  boxes.push(box(-28.5, 1.0, -24.5, -26.0, 3.1, -22.0, 'crate_wood', { id: 'b_double_box' }));
  boxes.push(box(-26.0, 1.0, -24.0, -24.4, 2.2, -22.4, 'crate_wood', { id: 'b_step_box' }));
  // Center/Big box
  boxes.push(box(-26.0, 1.0, -33.8, -23.6, 2.8, -31.4, 'crate_metal', { id: 'b_big_box' }));
  // Car / Closet corner cover (SE B Site)
  boxes.push(box(-21.5, 1.0, -19.5, -18.0, 2.3, -17.2, 'crate_metal', { id: 'b_car_body' }));
  boxes.push(box(-20.8, 2.3, -19.2, -18.8, 3.0, -17.5, 'crate_metal', { id: 'b_car_cab' }));
  // Back site box on platform
  boxes.push(box(-39.5, 1.6, -39.5, -36.8, 3.2, -36.8, 'crate_wood', { id: 'b_plat_box' }));

  // =========================================================
  // 6. MID & MID DOORS (中门)
  // =========================================================
  // Mid East wall south of Catwalk ramp (separating Top Mid from Outside Long)
  boxes.push(box(7.5, 0.0, -5.0, 15.2, 6.2, 14.0, 'sandstone', { id: 'mid_east_wall' }));
  // Solid block east of Top Mid / behind Catwalk up to Long Doors
  boxes.push(box(15.2, 0.0, -16.0, 24.0, 6.2, 14.0, 'sandstone', { id: 'mid_long_divider' }));

  // Mid Doors dividing wall across Z: -21.2..-19.2
  boxes.push(box(-15.5, 0.0, -21.2, -6.0, 6.2, -19.2, 'sandstone', { id: 'mid_doors_wall_w' }));
  boxes.push(box(4.5, 0.0, -21.2, 6.5, 6.2, -19.2, 'sandstone', { id: 'mid_doors_wall_e' }));
  // Overhead archway above Mid Doors
  boxes.push(box(-6.0, 3.8, -21.2, 4.5, 6.2, -19.2, 'brick_trim', { id: 'mid_doors_lintel' }));

  // Traversable Angled Mid Doors Leaves! Walkable center opening X: -1.65..+1.65 (3.3m)
  boxes.push(box(-6.0, 0.0, -20.8, -1.65, 3.8, -19.5, 'door_wood', { id: 'mid_door_left', yaw: -0.2 }));
  boxes.push(box(1.65, 0.0, -20.6, 4.5, 3.8, -19.3, 'door_wood', { id: 'mid_door_right', yaw: 0.2 }));

  // Xbox (Top Mid jumping/cover crate next to Catwalk ramp)
  boxes.push(box(1.6, 0.0, -13.5, 4.2, 1.35, -10.9, 'crate_wood', { id: 'mid_xbox' }));
  // Top Mid left palm/corner cover
  boxes.push(box(-6.2, 0.0, 2.0, -4.0, 1.45, 4.2, 'crate_wood', { id: 'mid_palm_box' }));
  // CT Mid cover box
  boxes.push(box(-8.2, 0.0, -31.2, -5.9, 1.5, -28.9, 'crate_wood', { id: 'ct_mid_box' }));

  // =========================================================
  // 7. CATWALK / A SHORT (猫道)
  // =========================================================
  // East wall along Catwalk (X: 13.5..14.8, Z: -23..-5)
  boxes.push(box(13.5, 0.0, -23.0, 15.2, 6.5, -5.0, 'sandstone', { id: 'catwalk_east_wall' }));
  // Waist-high parapet on Catwalk West side overlooking CT Mid (Y: 2.6..3.55)
  boxes.push(box(6.5, 2.6, -31.0, 7.2, 3.55, -16.0, 'brick_trim', { id: 'catwalk_parapet' }));
  // North parapet along A Short overlooking CT Spawn (Y: 2.6..3.6)
  boxes.push(box(7.2, 2.6, -31.0, 21.5, 3.6, -30.2, 'brick_trim', { id: 'ashort_north_parapet' }));
  // South wall of A Short (Z: -23..-21.5, X: 13.5..21.5)
  boxes.push(box(13.5, 0.0, -23.0, 21.5, 6.5, -21.5, 'sandstone', { id: 'ashort_south_wall' }));
  // Small cover box on A Short corner
  boxes.push(box(17.5, 2.6, -25.4, 19.3, 3.85, -23.4, 'crate_wood', { id: 'ashort_box' }));

  // =========================================================
  // 8. LONG DOORS & A LONG (A大)
  // =========================================================
  // Seal between Mid-Long divider (X=24) and East outer wall (X=44) along Z: 4..14 via Long Doors Building
  // West wall of Long Doors building
  boxes.push(box(23.5, 0.0, 4.0, 25.0, 6.2, 14.0, 'sandstone', { id: 'long_doors_west_wall' }));
  // East wall from Long Doors to East perimeter (sealing off bypass)
  boxes.push(box(36.0, 0.0, 4.0, 44.0, 6.2, 14.5, 'sandstone', { id: 'long_doors_east_block' }));
  // South wall of Long Doors (opening X: 25.5..31.0 = 5.5m wide)
  boxes.push(box(25.0, 0.0, 12.8, 25.8, 6.2, 14.2, 'sandstone', { id: 'long_doors_s_l' }));
  boxes.push(box(31.0, 0.0, 12.8, 36.0, 6.2, 14.2, 'sandstone', { id: 'long_doors_s_r' }));
  boxes.push(box(25.5, 4.0, 12.8, 31.0, 6.2, 14.2, 'brick_trim', { id: 'long_doors_s_lintel' }));
  // North wall of Long Doors (opening X: 29.5..35.0 = 5.5m wide)
  boxes.push(box(25.0, 0.0, 3.8, 29.5, 6.2, 5.2, 'sandstone', { id: 'long_doors_n_l' }));
  boxes.push(box(35.0, 0.0, 3.8, 36.0, 6.2, 5.2, 'sandstone', { id: 'long_doors_n_r' }));
  boxes.push(box(29.5, 4.0, 3.8, 35.0, 6.2, 5.2, 'brick_trim', { id: 'long_doors_n_lintel' }));
  // Roof over Long Doors room
  boxes.push(box(24.0, 4.6, 4.0, 36.5, 6.2, 14.2, 'sandstone', { id: 'long_doors_roof' }));
  // Inside Long Doors crate
  boxes.push(box(32.5, 0.0, 8.2, 34.8, 1.45, 10.6, 'crate_wood', { id: 'long_doors_crate' }));

  // Long A West wall (separating Long A from Catwalk/A Short, X: 21.5..25.5, Z: -23..4)
  boxes.push(box(21.5, 0.0, -23.0, 25.5, 6.4, 4.0, 'sandstone', { id: 'long_a_west_building' }));

  // Long A Blue Container & Corner cover boxes
  boxes.push(box(25.5, 0.0, -4.5, 28.5, 2.2, -0.5, 'crate_metal', { id: 'long_blue_box' }));
  boxes.push(box(25.5, 0.0, -14.5, 27.8, 1.65, -12.0, 'crate_wood', { id: 'long_corner_crate' }));
  // Long A Car / Cross cover near A Cross (X: 36.5..40.5, Z: -43.5..-40.8)
  boxes.push(box(36.5, 0.0, -43.2, 40.5, 1.5, -40.8, 'crate_metal', { id: 'long_car_cover' }));
  // Pit edge barrier lip at East/South side
  boxes.push(box(34.5, -1.2, -6.0, 35.2, 0.0, 4.0, 'concrete', { id: 'pit_west_lip' }));

  // =========================================================
  // 9. A SITE (A点) & CT SPAWN DETAILS
  // =========================================================
  // South parapet/wall of A Site
  boxes.push(box(21.5, 2.6, -23.6, 34.5, 4.2, -22.8, 'brick_trim', { id: 'a_south_parapet' }));
  // North-East Goose corner wall
  boxes.push(box(31.5, 2.6, -39.2, 34.5, 5.2, -38.4, 'sandstone', { id: 'a_goose_north_wall' }));
  boxes.push(box(33.7, 2.6, -39.2, 34.5, 5.2, -35.2, 'sandstone', { id: 'a_goose_east_wall' }));
  // A Site iconic crates (double stack & single box)
  boxes.push(box(27.0, 2.6, -33.2, 29.2, 4.6, -31.0, 'crate_wood', { id: 'a_double_box' }));
  boxes.push(box(25.2, 2.6, -32.8, 27.0, 3.65, -31.2, 'crate_wood', { id: 'a_step_box' }));
  boxes.push(box(24.2, 2.6, -37.0, 26.4, 3.85, -34.8, 'crate_wood', { id: 'a_ninja_box' }));

  // CT Spawn cover crates & pillars
  boxes.push(box(4.5, 0.0, -40.5, 6.8, 1.55, -38.2, 'crate_wood', { id: 'ct_spawn_crate_1' }));
  boxes.push(box(12.2, 0.0, -35.5, 14.4, 1.75, -33.2, 'crate_wood', { id: 'ct_elevator_box' }));

  // =========================================================
  // 10. PLANT ZONES (A & B)
  // =========================================================
  const plantZones: PlantZone[] = [
    {
      site: 'A',
      minX: 23.5,
      maxX: 32.5,
      minZ: -37.5,
      maxZ: -27.5,
      y: 2.6,
      center: { x: 28.0, y: 2.6, z: -32.5 },
    },
    {
      site: 'B',
      minX: -33.5,
      maxX: -24.5,
      minZ: -34.0,
      maxZ: -25.0,
      y: 1.0,
      center: { x: -29.0, y: 1.0, z: -29.5 },
    },
  ];

  // Visual floor pads for Plant Zones (non-blocking thin overlays)
  boxes.push(
    box(23.5, 2.58, -37.5, 32.5, 2.615, -27.5, 'plant_zone_a', {
      id: 'plant_pad_a',
      blocksMovement: false,
      blocksSight: false,
      blocksBullets: false,
    })
  );
  boxes.push(
    box(-33.5, 0.98, -34.0, -24.5, 1.015, -25.0, 'plant_zone_b', {
      id: 'plant_pad_b',
      blocksMovement: false,
      blocksSight: false,
      blocksBullets: false,
    })
  );

  // =========================================================
  // 11. TEAM SPAWN POSITIONS (5 per team)
  // =========================================================
  const tSpawns: Vec3[] = [
    { x: -6.5, y: 2.0, z: 32.5 },
    { x: -3.0, y: 2.0, z: 34.0 },
    { x: 0.5, y: 2.0, z: 32.0 },
    { x: 4.0, y: 2.0, z: 34.0 },
    { x: 7.5, y: 2.0, z: 32.5 },
  ];

  const ctSpawns: Vec3[] = [
    { x: 7.0, y: 0.0, z: -42.5 },
    { x: 10.5, y: 0.0, z: -41.0 },
    { x: 14.0, y: 0.0, z: -42.5 },
    { x: 17.5, y: 0.0, z: -41.0 },
    { x: 20.5, y: 0.0, z: -42.5 },
  ];

  // =========================================================
  // 12. AREA LABELS (For HUD & Minimap)
  // =========================================================
  const areaLabels: AreaLabel[] = [
    { name: 'T Spawn', cnName: 'T 出生点', x: 0, z: 32 },
    { name: 'CT Spawn', cnName: 'CT 出生点', x: 12, z: -39 },
    { name: 'A Site', cnName: 'A 点', x: 28, z: -32 },
    { name: 'B Site', cnName: 'B 点', x: -29, z: -29 },
    { name: 'Mid', cnName: '中路', x: -1, z: -5 },
    { name: 'Mid Doors', cnName: '中门', x: 0, z: -20 },
    { name: 'Catwalk', cnName: '猫道', x: 10, z: -22 },
    { name: 'A Short', cnName: 'A 小', x: 17, z: -27 },
    { name: 'A Long', cnName: 'A 大', x: 34, z: -12 },
    { name: 'Pit', cnName: 'A 大坑', x: 39, z: -1 },
    { name: 'Long Doors', cnName: 'A 大门', x: 30, z: 9 },
    { name: 'Upper Tunnels', cnName: 'B 洞上层', x: -32, z: 2 },
    { name: 'Lower Tunnels', cnName: 'B 洞下层', x: -16, z: 1 },
    { name: 'CT Mid', cnName: 'CT 中路', x: -6, z: -31 },
  ];

  return {
    boxes,
    ramps,
    plantZones,
    tSpawns,
    ctSpawns,
    areaLabels,
    bounds: { minX: -43, maxX: 45, minZ: -47, maxZ: 41 },
  };
}

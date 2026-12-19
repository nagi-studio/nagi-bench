import {
  BombSiteZone,
  CalloutRegion,
  FloorSlab,
  LightPoint,
  OrientedBox,
  RampSlab,
  SolidBox,
  Vec3,
} from './types';

export interface Dust2MapData {
  bounds: { xMin: number; xMax: number; zMin: number; zMax: number };
  floors: FloorSlab[];
  ramps: RampSlab[];
  solids: SolidBox[];
  orientedBoxes: OrientedBox[];
  bombSites: BombSiteZone[];
  callouts: CalloutRegion[];
  tSpawns: Vec3[];
  ctSpawns: Vec3[];
  lights: LightPoint[];
  // Key tactical waypoints used by AI & validation
  waypoints: Record<string, Vec3>;
}

/**
 * Single source of truth for the Dust2 playable world.
 * Coordinate system:
 *   +X = East (A Long / A Site)
 *   -X = West (B Tunnels / B Site)
 *   +Z = South (T Spawn)
 *   -Z = North (CT Spawn / A Site / B Site)
 *   +Y = Up (meters)
 *
 * Every region requested is fully built and connected:
 *   T Spawn, CT Spawn, A Long (+ Long Doors + Pit + A Ramp),
 *   A Site (+ Goose + Boxes), Mid Doors (angled passable double doors!),
 *   Catwalk / Short A (+ Xbox), B Tunnels (Upper + Lower connecting to Mid!),
 *   B Site (+ Platform + B Doors + B Window).
 */
export function buildDust2Map(): Dust2MapData {
  const floors: FloorSlab[] = [
    // T Spawn (elevated overlooking Mid!)
    { id: 't_spawn', xMin: -20, xMax: 20, zMin: 32, zMax: 46, y: 2.0, material: 'sand', label: 'T Spawn' },

    // Top Mid & wings
    { id: 'top_mid', xMin: -20, xMax: 20, zMin: 14, zMax: 26, y: 0.0, material: 'sand', label: 'Top Mid' },
    { id: 'top_mid_sw', xMin: -20, xMax: -5, zMin: 26, zMax: 32, y: 0.0, material: 'sand' },
    { id: 'top_mid_se', xMin: 5, xMax: 20, zMin: 26, zMax: 32, y: 0.0, material: 'sand' },

    // Mid lane (south of Mid Doors)
    { id: 'mid', xMin: -8, xMax: 8, zMin: -8, zMax: 14, y: 0.0, material: 'sand', label: 'Mid' },

    // CT Mid (north of Mid Doors)
    { id: 'ct_mid', xMin: -10, xMax: 10, zMin: -24, zMax: -8, y: 0.0, material: 'stone', label: 'CT Mid' },

    // CT Spawn
    { id: 'ct_spawn', xMin: -12, xMax: 12, zMin: -42, zMax: -24, y: 0.0, material: 'stone', label: 'CT Spawn' },

    // Catwalk / Short A (elevated Y=2.0 along East edge of Mid)
    { id: 'catwalk_entry', xMin: 8, xMax: 20, zMin: 8, zMax: 14, y: 0.0, material: 'sand' },
    { id: 'catwalk', xMin: 8, xMax: 15, zMin: -26, zMax: 0, y: 2.0, material: 'stone', label: 'Catwalk' },
    { id: 'short_a', xMin: 15, xMax: 20, zMin: -26, zMax: -18, y: 2.0, material: 'stone', label: 'Short A' },

    // A Site (elevated Y=2.0)
    { id: 'a_site', xMin: 20, xMax: 44, zMin: -38, zMax: -18, y: 2.0, material: 'site', label: 'A Site' },

    // Outside Long (east of T Spawn)
    { id: 'outside_long_n', xMin: 20, xMax: 42, zMin: 22, zMax: 32, y: 0.0, material: 'sand' },
    { id: 'outside_long_s', xMin: 26, xMax: 42, zMin: 32, zMax: 42, y: 0.0, material: 'sand' },

    // Long Doors room (roofed double door building)
    { id: 'long_doors', xMin: 26, xMax: 38, zMin: 15, zMax: 22, y: 0.0, material: 'tunnel', label: 'Long Doors' },

    // A Long corridor & Pit
    { id: 'a_long_main', xMin: 26, xMax: 46, zMin: -12, zMax: 2, y: 0.0, material: 'sand', label: 'A Long' },
    { id: 'a_long_south', xMin: 26, xMax: 38, zMin: 2, zMax: 15, y: 0.0, material: 'sand' },
    { id: 'a_long_pit', xMin: 38, xMax: 46, zMin: 5, zMax: 14, y: -0.7, material: 'sand', label: 'Pit' },

    // Outside B Tunnels (west of T Spawn)
    { id: 'outside_tunnels_n', xMin: -40, xMax: -20, zMin: 20, zMax: 32, y: 0.0, material: 'sand' },
    { id: 'outside_tunnels_s', xMin: -40, xMax: -26, zMin: 32, zMax: 42, y: 0.0, material: 'sand' },

    // Upper B Tunnels (roofed dark stone tunnel)
    { id: 'upper_tunnels', xMin: -40, xMax: -22, zMin: -6, zMax: 20, y: 0.0, material: 'tunnel', label: 'B Tunnels' },

    // Lower B Tunnels (sub-level connector to Mid)
    { id: 'lower_tunnels', xMin: -18, xMax: -12, zMin: -4, zMax: 6, y: -0.8, material: 'tunnel', label: 'Lower Tunnels' },

    // B Site
    { id: 'b_site', xMin: -44, xMax: -22, zMin: -38, zMax: -6, y: 0.0, material: 'site', label: 'B Site' },
    { id: 'b_site_plat', xMin: -44, xMax: -36, zMin: -38, zMax: -26, y: 1.2, material: 'stone', label: 'B Plat' },

    // CT to B Connector (reaches south to B Window at Z=-13!)
    { id: 'ct_b_conn', xMin: -22, xMax: -10, zMin: -32, zMax: -13, y: 0.0, material: 'stone', label: 'B Mid' },
  ];

  const ramps: RampSlab[] = [
    // T Spawn Center Ramp (Suicide) -> Top Mid
    { id: 't_center_ramp', xMin: -5, xMax: 5, zMin: 26, zMax: 32, axis: 'z', yStart: 0.0, yEnd: 2.0, material: 'stone' },
    // T Spawn East Ramp -> Outside Long
    { id: 't_east_ramp', xMin: 20, xMax: 26, zMin: 32, zMax: 42, axis: 'x', yStart: 2.0, yEnd: 0.0, material: 'stone' },
    // T Spawn West Ramp -> Outside B Tunnels
    { id: 't_west_ramp', xMin: -26, xMax: -20, zMin: 32, zMax: 42, axis: 'x', yStart: 0.0, yEnd: 2.0, material: 'stone' },
    // Catwalk Stairs (Top Mid -> Catwalk Y=2.0)
    { id: 'catwalk_stairs', xMin: 8, xMax: 15, zMin: 0, zMax: 8, axis: 'z', yStart: 2.0, yEnd: 0.0, material: 'stone' },
    // A Ramp (A Long -> A Site)
    { id: 'a_ramp', xMin: 28, xMax: 44, zMin: -18, zMax: -12, axis: 'z', yStart: 2.0, yEnd: 0.0, material: 'stone' },
    // CT Spawn -> A Site Ramp
    { id: 'ct_a_ramp', xMin: 12, xMax: 20, zMin: -36, zMax: -28, axis: 'x', yStart: 0.0, yEnd: 2.0, material: 'stone' },
    // Pit Ramp (A Long -> Pit)
    { id: 'pit_ramp', xMin: 38, xMax: 46, zMin: 2, zMax: 5, axis: 'z', yStart: 0.0, yEnd: -0.7, material: 'sand' },
    // Lower Tunnels West Ramp (Upper Tunnels -> Lower Tunnels)
    { id: 'lower_ramp_w', xMin: -22, xMax: -18, zMin: 0, zMax: 6, axis: 'x', yStart: 0.0, yEnd: -0.8, material: 'tunnel' },
    // Lower Tunnels East Ramp (Lower Tunnels -> Mid)
    { id: 'lower_ramp_e', xMin: -12, xMax: -8, zMin: -2, zMax: 4, axis: 'x', yStart: -0.8, yEnd: 0.0, material: 'tunnel' },
    // B Site Platform Ramp
    { id: 'b_plat_ramp', xMin: -44, xMax: -38, zMin: -26, zMax: -21, axis: 'z', yStart: 1.2, yEnd: 0.0, material: 'stone' },
  ];

  const solids: SolidBox[] = [];
  const wall = (
    xMin: number,
    xMax: number,
    yMin: number,
    yMax: number,
    zMin: number,
    zMax: number,
    material: SolidBox['material'] = 'sand',
    extra?: Partial<SolidBox>
  ) => {
    solids.push({ xMin, xMax, yMin, yMax, zMin, zMax, material, castShadow: true, ...extra });
  };

  // ==================== OUTER PERIMETER WALLS ====================
  // T Spawn South/Back Wall + Iconic T Spawn terrace awning
  wall(-22, 22, 0, 11, 46, 48, 'sand');
  wall(-22, -20, 0, 11, 42, 48, 'sand');
  wall(20, 22, 0, 11, 42, 48, 'sand');
  wall(-18, 18, 5.8, 6.4, 41, 46, 'wood', { decorative: true }); // T spawn shade pergola

  // Low T Spawn overlooking Mid parapets (leave Suicide center X=-5..5 wide open!)
  wall(-20, -5, 2.0, 2.95, 31.4, 32.1, 'stone');
  wall(5, 20, 2.0, 2.95, 31.4, 32.1, 'stone');

  // Outside Long outer walls
  wall(20, 44, 0, 10, 42, 44, 'sand');
  wall(42, 44, 0, 10, 22, 44, 'sand');
  wall(38, 46, 0, 10, 20, 22, 'sand'); // seals east side of Long Doors wall

  // A Long outer walls
  wall(46, 48, -1, 11, -18, 20, 'sand');
  wall(38, 48, 0, 10, 14, 20, 'sand'); // seals south of Pit
  wall(26, 28, 0, 10, -18, -12, 'sand'); // narrows A Ramp west edge cleanly
  wall(44, 46, 0, 11, -18, -12, 'sand'); // seals A Ramp east edge flush with A Site
  wall(44, 48, 0, 11, -40, -18, 'sand'); // east wall A Site

  // Pit inner retaining edge (forces entry from north ramp at Z=2..5)
  wall(37.6, 38.2, -0.7, 0.9, 5, 14, 'stone');

  // Solid building mass between Catwalk/Mid and A Long
  wall(15, 26, 0, 9.5, -18, 14, 'sand');
  wall(20, 26, 0, 9.5, 14, 22, 'sand'); // separates Top Mid north edge from Long Doors room

  // Wait: verify Top Mid -> Outside Long passage!
  // Outside Long N is X=20..42, Z=22..32. Top Mid is X=-20..20, Z=14..26.
  // So X=20, Z=22..32 is COMPLETELY OPEN! Keep wall(20, 26, ...) strictly at Z=14..22!

  // A Site outer North & West walls
  wall(20, 48, 0, 11, -40, -38, 'sand');
  wall(12, 20, 0, 11, -38, -36, 'sand'); // north side of CT->A ramp
  wall(12, 20, 0, 7.2, -28, -26, 'sand'); // divider between CT->A ramp and Short A!
  wall(10, 12, 0, 11, -44, -36, 'sand'); // east side of CT Spawn north
  wall(12, 20, 0, 11, -44, -38, 'sand'); // extra seal behind CT->A

  // CT Spawn outer North Wall
  wall(-14, 14, 0, 11, -44, -42, 'sand');
  wall(-24, -12, 0, 11, -34, -32, 'sand'); // north side of CT->B connector
  wall(-14, -12, 0, 11, -44, -32, 'sand'); // west wall of CT Spawn north alcove

  // B Site outer walls
  wall(-46, -22, 0, 11, -40, -38, 'sand'); // north wall B Site
  wall(-24, -22, 0, 11, -40, -32, 'sand'); // east seal north of B Doors
  wall(-46, -44, 0, 12, -40, -6, 'sand'); // west wall B Site

  // B Tunnels outer walls
  wall(-42, -40, 0, 10, -6, 42, 'sand'); // west wall Upper Tunnels + Outside Tunnels
  wall(-42, -20, 0, 10, 42, 44, 'sand'); // south wall Outside Tunnels

  // ==================== LONG DOORS (A门) ====================
  // Roofed room: X=26..38, Z=15..22, Y=0..5.2
  // South wall (Z=21.2..22.2) with doorway X=29.5..34.5
  wall(26, 29.5, 0, 6.2, 21.1, 22.1, 'sand');
  wall(34.5, 38, 0, 6.2, 21.1, 22.1, 'sand');
  wall(29.5, 34.5, 4.2, 6.2, 21.1, 22.1, 'sand'); // lintel

  // North wall (Z=14.8..15.8) with doorway X=29.5..34.5
  wall(26, 29.5, 0, 6.2, 14.8, 15.8, 'sand');
  wall(34.5, 38, 0, 6.2, 14.8, 15.8, 'sand');
  wall(29.5, 34.5, 4.2, 6.2, 14.8, 15.8, 'sand'); // lintel

  // Roof of Long Doors house
  wall(26, 38, 4.8, 5.8, 14.8, 22.1, 'tunnel');

  // ==================== MID DOORS (中门) ====================
  // Stone wall spanning X=-10..8, Z=-8..-6.2 with massive archway X=-4.5..4.5, Y=0..5.0
  wall(-10, -4.5, 0, 9.0, -8.0, -6.2, 'sand');
  wall(4.5, 8.0, 0, 9.0, -8.0, -6.2, 'sand');
  wall(-4.5, 4.5, 4.8, 9.0, -8.0, -6.2, 'sand'); // archway lintel
  // Decorative sandstone pillars framing Mid Doors
  wall(-5.0, -4.4, 0, 5.2, -8.3, -5.9, 'stone');
  wall(4.4, 5.0, 0, 5.2, -8.3, -5.9, 'stone');

  // CT Mid to CT Spawn overhead bridge/arch (classic Dust2 cross archway)
  wall(-10, 10, 5.0, 8.2, -25.0, -23.6, 'sand');
  wall(-10, -7.5, 0, 5.0, -25.0, -23.6, 'stone'); // left arch pillar
  wall(7.5, 10.0, 0, 5.0, -25.0, -23.6, 'stone'); // right arch pillar

  // ==================== CATWALK / SHORT A (猫道) ====================
  // Supporting base wall under Catwalk slab & Mid east side (Catwalk X=8..15, Z=-26..0, Y=2.0)
  // Low parapet facing Mid & CT Mid so player/AI can see & shoot down into Mid!
  wall(7.8, 8.35, 2.0, 2.85, -23.5, 0.0, 'stone');
  // Small corner cover at Short A overlooking A Site & Mid
  wall(14.6, 15.2, 2.0, 2.85, -18.2, -16.8, 'stone');
  // Wall sealing east side of Mid stairs opening Z=8..14? No, keep Z=8..14 open so Top Mid enters Catwalk stairs!
  // Seal gap between Catwalk (X=8..15, Z=-26..0) and CT->A divider (Z=-28..-26):
  wall(8.0, 12.2, 2.0, 2.95, -26.2, -25.6, 'stone'); // parapet above CT Mid looking toward CT Spawn!
  // Solid wall sealing under Catwalk west face from X=7.9..8.4, Y=0..2.0 (keeps Mid crisp & blocks walking under)
  wall(7.9, 8.4, 0, 2.0, -24.0, 0.0, 'stone');
  wall(14.5, 15.2, 0, 2.0, 0.0, 8.0, 'stone'); // east flank under Catwalk stairs

  // ==================== UPPER & LOWER B TUNNELS (B洞) ====================
  // South entry wall of Upper Tunnels (Z=19.2..20.2) — doorway X=-36..-28
  wall(-40, -36, 0, 7.5, 19.2, 20.2, 'sand');
  wall(-28, -22, 0, 7.5, 19.2, 20.2, 'sand');
  wall(-36, -28, 3.9, 7.5, 19.2, 20.2, 'sand'); // lintel

  // North exit wall of Upper Tunnels into B Site (Z=-6.8..-5.8) — doorway X=-35..-27
  wall(-44, -35, 0, 8.5, -6.8, -5.8, 'sand');
  wall(-27, -22, 0, 8.5, -6.8, -5.8, 'sand');
  wall(-35, -27, 4.0, 8.5, -6.8, -5.8, 'sand'); // lintel

  // East wall of Upper Tunnels (X=-22.5..-21.5) — Lower Tunnels doorway Z=0..6!
  wall(-22.6, -21.5, 0, 7.5, -6.0, 0.0, 'tunnel');
  wall(-22.6, -21.5, 0, 7.5, 6.0, 20.0, 'tunnel');
  wall(-22.6, -21.5, 3.6, 7.5, 0.0, 6.0, 'tunnel');

  // Ceiling roof over Upper B Tunnels (with vaulted architectural arches inside!)
  wall(-40, -22, 4.6, 5.8, -6.0, 20.0, 'tunnel');
  // Internal stone ribs / arch beams (decorative overhead clearance >= 4.0m)
  wall(-40, -22, 4.0, 4.6, 13.5, 14.3, 'stone', { decorative: true });
  wall(-40, -22, 4.0, 4.6, 6.2, 7.0, 'stone', { decorative: true });
  wall(-40, -22, 4.0, 4.6, -1.0, -0.2, 'stone', { decorative: true });

  // Solid building mass north of Top Mid / south of Lower Tunnels
  wall(-22, -8, 0, 8.0, 6.0, 14.0, 'sand');

  // Solid building mass between Lower Tunnels (Z=-4..6) and CT->B Connector (Z=-32..-13)
  wall(-22, -10, 0, 8.5, -13.0, -4.0, 'sand');
  wall(-12, -8, 0, 8.5, -6.2, -2.0, 'sand'); // aligns Lower Tunnels east exit Z=-2..4 cleanly into Mid!
  wall(-12, -8, 0, 8.5, 4.0, 6.0, 'sand'); // seals Lower Tunnels east ramp south edge

  // Lower Tunnels low ceiling & side walls (classic tight Dust2 tunnel!)
  wall(-22, -8, 3.5, 5.8, -4.0, 6.0, 'tunnel');
  wall(-22, -18, 0, 3.5, -4.0, 0.0, 'tunnel'); // narrows west ramp entry to Z=0..6
  wall(-10.5, -9.5, 0, 8.5, -13.0, -8.0, 'sand'); // seals CT Mid west side south of CT->B connector

  // Mid West wall separating Mid from Top Mid side
  wall(-22, -20, 0, 8.0, 14.0, 20.0, 'sand'); // frames Outside Tunnels east edge

  // ==================== B SITE DOORS & WINDOW ====================
  // Dividing wall along X=-22 between B Site (west) and CT->B Connector (east)
  // B Doors opening: Z=-28..-22 (passable with angled wooden doors!)
  // B Window opening: Z=-18..-13 (sill Y=0..1.05, open Y=1.05..3.45, header Y=3.45..8.5!)
  wall(-22.8, -21.6, 0, 8.5, -32.0, -28.0, 'sand');
  wall(-22.8, -21.6, 4.2, 8.5, -28.0, -22.0, 'sand'); // B Doors lintel
  wall(-22.8, -21.6, 0, 8.5, -22.0, -18.0, 'sand');
  wall(-22.8, -21.6, 0, 1.05, -18.0, -13.0, 'stone'); // B Window sill
  wall(-22.8, -21.6, 3.45, 8.5, -18.0, -13.0, 'sand'); // B Window lintel

  // Step crates at both sides of B Window so players can vault right through!
  wall(-24.4, -22.8, 0, 0.55, -16.8, -14.2, 'crate');
  wall(-21.6, -20.0, 0, 0.55, -16.8, -14.2, 'crate');

  // ==================== TACTICAL COVER CRATES & PROPS ====================
  // T Spawn crates
  wall(-12.5, -10.5, 2.0, 3.3, 40.0, 42.0, 'crate');
  wall(10.5, 12.8, 2.0, 3.3, 39.5, 41.5, 'crate');
  wall(12.8, 14.3, 2.0, 2.9, 39.8, 41.3, 'wood');

  // Top Mid & Mid Xbox (jumpable step-up onto Catwalk!)
  wall(3.0, 5.8, 0.0, 1.25, 1.5, 4.3, 'crate'); // iconic Xbox
  wall(5.8, 7.2, 0.0, 0.65, 2.8, 4.3, 'wood');  // step box for easy hop
  wall(-4.8, -2.8, 0.0, 1.1, 17.5, 19.5, 'crate'); // Top Mid cover

  // CT Mid cover crate
  wall(-5.2, -3.2, 0.0, 1.25, -16.5, -14.5, 'crate');
  wall(2.2, 4.2, 0.0, 1.15, -19.5, -17.5, 'wood');

  // CT Spawn tactical crates
  wall(-3.8, -1.6, 0.0, 1.35, -34.5, -32.3, 'crate');
  wall(3.5, 5.5, 0.0, 1.1, -36.5, -34.5, 'wood');

  // Long Doors interior corner cover ("Blue Box")
  wall(26.2, 28.2, 0.0, 1.45, 16.5, 18.5, 'metal');

  // A Long Car/Corner cover & Pit crate
  wall(26.4, 29.0, 0.0, 1.3, -2.5, 0.8, 'metal');
  wall(41.8, 44.2, -0.7, 0.55, 10.5, 12.8, 'crate');
  wall(34.5, 36.8, 0.0, 1.2, 8.2, 10.4, 'wood'); // Outside A Long corner crate

  // A Site iconic boxes (triple stack + default + ninja + Goose corner!)
  wall(29.2, 31.8, 2.0, 3.65, -30.2, -27.6, 'crate'); // Main center tall crate
  wall(31.8, 33.8, 2.0, 2.95, -30.0, -28.0, 'wood');  // Side crate
  wall(25.2, 27.2, 2.0, 3.3, -26.8, -24.8, 'crate');  // Default plant box
  wall(39.0, 41.2, 2.0, 3.25, -24.0, -21.8, 'crate'); // A Ramp ninja box
  wall(41.5, 43.8, 2.0, 3.5, -37.2, -35.0, 'wood');   // Goose corner box

  // Upper B Tunnels iconic center pillar / crates
  wall(-34.2, -31.8, 0.0, 4.0, 6.2, 8.6, 'stone'); // Structural tunnel pillar
  wall(-26.0, -23.8, 0.0, 1.3, 12.8, 15.0, 'crate');

  // B Site iconic boxes (double stack, car/big box, tunnel exit box, plat box)
  wall(-34.2, -31.4, 0.0, 1.85, -21.5, -18.7, 'crate'); // B Double stack
  wall(-31.4, -29.8, 0.0, 0.95, -20.8, -19.2, 'wood');  // Step crate
  wall(-28.4, -25.4, 0.0, 1.55, -34.0, -31.0, 'metal'); // B Back "Big Box" / car cover
  wall(-39.6, -37.0, 0.0, 1.25, -12.6, -10.2, 'crate'); // Tunnel exit box
  wall(-43.6, -41.4, 1.2, 2.5, -34.5, -32.2, 'wood');   // Plat corner box

  // ==================== DISTANT SKYLINE SILHOUETTES (decorative) ====================
  // Gives authentic sunlit Moroccan/Middle-Eastern Dust2 skyline framing outside playable area
  wall(-62, -46, 0, 18, -56, -24, 'sand', { decorative: true });
  wall(-56, -26, 0, 16, -62, -46, 'sand', { decorative: true });
  wall(18, 52, 0, 20, -64, -46, 'sand', { decorative: true });
  wall(50, 66, 0, 17, -42, 16, 'sand', { decorative: true });
  wall(-24, 16, 0, 22, -66, -48, 'sand', { decorative: true });
  wall(-12, -6, 0, 31, -60, -54, 'sand', { decorative: true }); // minaret tower
  wall(-11.2, -6.8, 31, 34, -59.2, -54.8, 'stone', { decorative: true }); // tower cap
  wall(28, 35, 0, 26, -58, -51, 'sand', { decorative: true }); // east tower
  wall(-58, -48, 0, 14, 10, 48, 'sand', { decorative: true });
  wall(48, 62, 0, 15, 16, 48, 'sand', { decorative: true });
  wall(-42, 42, 0, 16, 52, 66, 'sand', { decorative: true });

  // ==================== ANGLED WOODEN DOORS (OBB, PENETRABLE!) ====================
  const orientedBoxes: OrientedBox[] = [
    // Iconic Mid Doors (中门): two angled massive wooden doors inside archway X=-4.5..4.5, Z=-7.1
    // Clear walkable center gap between them is ~2.6m (X=-1.3..+1.3)!
    {
      id: 'mid_door_left',
      cx: -3.05,
      cy: 2.3,
      cz: -7.05,
      halfX: 1.75,
      halfY: 2.3,
      halfZ: 0.16,
      yaw: 0.34, // tilted inward like real Dust2 Mid Doors!
      material: 'wood',
      penetrable: true,
    },
    {
      id: 'mid_door_right',
      cx: 3.05,
      cy: 2.3,
      cz: -7.05,
      halfX: 1.75,
      halfY: 2.3,
      halfZ: 0.16,
      yaw: -0.34,
      material: 'wood',
      penetrable: true,
    },

    // Long Doors angled wooden door leaves (flanking south & north doorways X=29.5..34.5)
    {
      id: 'long_door_s_left',
      cx: 29.8,
      cy: 2.0,
      cz: 20.5,
      halfX: 0.14,
      halfY: 2.0,
      halfZ: 1.05,
      yaw: -0.45,
      material: 'wood',
      penetrable: true,
    },
    {
      id: 'long_door_s_right',
      cx: 34.2,
      cy: 2.0,
      cz: 20.5,
      halfX: 0.14,
      halfY: 2.0,
      halfZ: 1.05,
      yaw: 0.45,
      material: 'wood',
      penetrable: true,
    },
    {
      id: 'long_door_n_left',
      cx: 29.8,
      cy: 2.0,
      cz: 16.4,
      halfX: 0.14,
      halfY: 2.0,
      halfZ: 1.05,
      yaw: 0.45,
      material: 'wood',
      penetrable: true,
    },
    {
      id: 'long_door_n_right',
      cx: 34.2,
      cy: 2.0,
      cz: 16.4,
      halfX: 0.14,
      halfY: 2.0,
      halfZ: 1.05,
      yaw: -0.45,
      material: 'wood',
      penetrable: true,
    },

    // B Site Doors angled wooden door leaves (opening X=-22, Z=-28..-22)
    {
      id: 'b_door_north',
      cx: -23.0,
      cy: 2.0,
      cz: -27.4,
      halfX: 1.05,
      halfY: 2.0,
      halfZ: 0.14,
      yaw: -0.35,
      material: 'wood',
      penetrable: true,
    },
    {
      id: 'b_door_south',
      cx: -23.0,
      cy: 2.0,
      cz: -22.6,
      halfX: 1.05,
      halfY: 2.0,
      halfZ: 0.14,
      yaw: 0.35,
      material: 'wood',
      penetrable: true,
    },
  ];

  // ==================== BOMB SITES ====================
  const bombSites: BombSiteZone[] = [
    { id: 'A', name: 'A 点', xMin: 23.0, xMax: 41.5, zMin: -36.5, zMax: -20.5, y: 2.0 },
    { id: 'B', name: 'B 点', xMin: -40.5, xMax: -25.5, zMin: -31.5, zMax: -13.0, y: 0.0 },
  ];

  // ==================== CALLOUT REGIONS ====================
  const callouts: CalloutRegion[] = [
    { id: 't_spawn', name: 'T 出生点', xMin: -20, xMax: 20, zMin: 32, zMax: 46, yHint: 2.0, minimapLabel: 'T' },
    { id: 'ct_spawn', name: 'CT 出生点', xMin: -12, xMax: 12, zMin: -42, zMax: -24, yHint: 0.0, minimapLabel: 'CT' },
    { id: 'a_site', name: 'A 点', xMin: 20, xMax: 44, zMin: -38, zMax: -18, yHint: 2.0, minimapLabel: 'A' },
    { id: 'b_site', name: 'B 点', xMin: -44, xMax: -22, zMin: -38, zMax: -6, yHint: 0.0, minimapLabel: 'B' },
    { id: 'a_long', name: 'A 大', xMin: 26, xMax: 46, zMin: -18, zMax: 15, yHint: 0.0, minimapLabel: 'A大' },
    { id: 'long_doors', name: 'A 门', xMin: 26, xMax: 38, zMin: 15, zMax: 22, yHint: 0.0 },
    { id: 'outside_long', name: 'A 大外', xMin: 20, xMax: 42, zMin: 22, zMax: 42, yHint: 0.0 },
    { id: 'catwalk', name: '猫道 (A小)', xMin: 8, xMax: 20, zMin: -26, zMax: 8, yHint: 2.0, minimapLabel: '猫道' },
    { id: 'mid_doors', name: '中门', xMin: -8, xMax: 8, zMin: -9, zMax: -5, yHint: 0.0, minimapLabel: '中门' },
    { id: 'ct_mid', name: 'CT 中路', xMin: -10, xMax: 10, zMin: -24, zMax: -8, yHint: 0.0 },
    { id: 'mid', name: '中路', xMin: -8, xMax: 8, zMin: -5, zMax: 14, yHint: 0.0 },
    { id: 'top_mid', name: '中路上口', xMin: -20, xMax: 20, zMin: 14, zMax: 32, yHint: 0.0 },
    { id: 'upper_tunnels', name: 'B 洞上层', xMin: -40, xMax: -22, zMin: -6, zMax: 20, yHint: 0.0, minimapLabel: 'B洞' },
    { id: 'lower_tunnels', name: 'B 洞下层', xMin: -22, xMax: -8, zMin: -4, zMax: 6, yHint: -0.8 },
    { id: 'outside_tunnels', name: 'B 洞外', xMin: -40, xMax: -20, zMin: 20, zMax: 42, yHint: 0.0 },
    { id: 'ct_b_conn', name: 'B 中转', xMin: -22, xMax: -10, zMin: -32, zMax: -13, yHint: 0.0 },
  ];

  // ==================== SPAWN POINTS ====================
  const tSpawns: Vec3[] = [
    { x: 0.0, y: 2.0, z: 37.5 },
    { x: -5.5, y: 2.0, z: 38.0 },
    { x: 5.5, y: 2.0, z: 38.0 },
    { x: -10.5, y: 2.0, z: 36.5 },
    { x: 10.5, y: 2.0, z: 36.5 },
  ];

  const ctSpawns: Vec3[] = [
    { x: 0.0, y: 0.0, z: -38.5 },
    { x: -5.5, y: 0.0, z: -37.5 },
    { x: 5.5, y: 0.0, z: -37.5 },
    { x: -8.0, y: 0.0, z: -31.5 },
    { x: 8.0, y: 0.0, z: -31.5 },
  ];

  // ==================== ATMOSPHERIC INTERIOR POINT LIGHTS ====================
  const lights: LightPoint[] = [
    { x: -31, y: 3.7, z: 12, color: 0xffd298, intensity: 14, distance: 18 },
    { x: -31, y: 3.7, z: 1, color: 0xffd298, intensity: 14, distance: 18 },
    { x: -15, y: 2.8, z: 1, color: 0xffc680, intensity: 11, distance: 15 },
    { x: 32, y: 4.1, z: 18.5, color: 0xffdda8, intensity: 12, distance: 16 },
  ];

  // ==================== KEY TACTICAL WAYPOINTS ====================
  const waypoints: Record<string, Vec3> = {
    t_spawn: { x: 0, y: 2.0, z: 37 },
    ct_spawn: { x: 0, y: 0.0, z: -36 },
    outside_long: { x: 32, y: 0.0, z: 27 },
    long_doors: { x: 32, y: 0.0, z: 18.5 },
    a_long: { x: 34, y: 0.0, z: -2 },
    a_long_pit: { x: 42, y: -0.7, z: 8.5 },
    a_ramp: { x: 35, y: 1.0, z: -15 },
    a_site: { x: 35, y: 2.0, z: -28 },
    a_plant: { x: 27.6, y: 2.0, z: -28.0 },
    top_mid: { x: 0, y: 0.0, z: 20 },
    mid: { x: 0, y: 0.0, z: 3 },
    mid_doors: { x: 0, y: 0.0, z: -7.0 },
    ct_mid: { x: 0, y: 0.0, z: -16 },
    catwalk_base: { x: 11.5, y: 0.0, z: 10.5 },
    catwalk: { x: 11.5, y: 2.0, z: -12 },
    short_a: { x: 17.5, y: 2.0, z: -22 },
    outside_tunnels: { x: -31, y: 0.0, z: 26 },
    upper_tunnels: { x: -31, y: 0.0, z: 11 },
    lower_tunnels: { x: -15, y: -0.8, z: 1 },
    b_site: { x: -34, y: 0.0, z: -24 },
    b_plant: { x: -35.8, y: 0.0, z: -19.8 },
    b_plat: { x: -41, y: 1.2, z: -30 },
    b_doors: { x: -22, y: 0.0, z: -25 },
    ct_b_conn: { x: -16, y: 0.0, z: -25 },
    ct_a_ramp: { x: 16, y: 1.0, z: -32 },
  };

  return {
    bounds: { xMin: -48, xMax: 48, zMin: -48, zMax: 48 },
    floors,
    ramps,
    solids,
    orientedBoxes,
    bombSites,
    callouts,
    tSpawns,
    ctSpawns,
    lights,
    waypoints,
  };
}

export const DUST2_MAP: Dust2MapData = buildDust2Map();

export function getCalloutAt(x: number, y: number, z: number): string {
  let best = '中路';
  let bestScore = Infinity;
  for (const r of DUST2_MAP.callouts) {
    if (x >= r.xMin && x <= r.xMax && z >= r.zMin && z <= r.zMax) {
      const score = Math.abs(y - r.yHint);
      if (score < bestScore) {
        bestScore = score;
        best = r.name;
      }
    }
  }
  return best;
}

export function getBombSiteAt(x: number, y: number, z: number): 'A' | 'B' | null {
  for (const s of DUST2_MAP.bombSites) {
    if (x >= s.xMin && x <= s.xMax && z >= s.zMin && z <= s.zMax && Math.abs(y - s.y) < 1.35) {
      return s.id;
    }
  }
  return null;
}

export function getSurfaceAt(x: number, y: number, z: number): FloorSlab['material'] {
  let bestY = -Infinity;
  let mat: FloorSlab['material'] = 'sand';
  for (const f of DUST2_MAP.floors) {
    if (x >= f.xMin && x <= f.xMax && z >= f.zMin && z <= f.zMax && f.y <= y + 0.65 && f.y > bestY) {
      bestY = f.y;
      mat = f.material;
    }
  }
  for (const r of DUST2_MAP.ramps) {
    if (x >= r.xMin && x <= r.xMax && z >= r.zMin && z <= r.zMax) {
      const t =
        r.axis === 'x'
          ? (x - r.xMin) / (r.xMax - r.xMin)
          : (z - r.zMin) / (r.zMax - r.zMin);
      const ry = r.yStart + (r.yEnd - r.yStart) * t;
      if (ry <= y + 0.65 && ry > bestY) {
        bestY = ry;
        mat = r.material;
      }
    }
  }
  return mat;
}

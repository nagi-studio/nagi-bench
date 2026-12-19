import type { SoundCue } from "@agentbench/cinematic-player";
import { T, FILM_DURATION } from "./timeline";
import { voiceCues } from "./voiceCues";

const list: SoundCue[] = [];

function add(
  id: string,
  sound: string,
  start: number,
  end: number,
  options: { gain?: number; group?: string; sustain?: boolean } = {},
): void {
  const cue: SoundCue = {
    id,
    kind: "sound",
    sound,
    start: Math.max(0, Number(start.toFixed(3))),
    end: Math.min(FILM_DURATION, Number(end.toFixed(3))),
    group: options.group ?? "sfx",
    gain: options.gain ?? 1,
    sustain: options.sustain ?? false,
  };
  if (cue.end <= cue.start) throw new Error(`Invalid sound cue range ${id}`);
  list.push(cue);
}

add("sfx-door-knocks", "door_knock", T.knocks[0], T.knocks[1] + 1.0, { group: "sfx", gain: 0.9 });
add("sfx-door-open", "wood_door", 14.3, 16.6, { group: "sfx", gain: 0.85 });
add("sfx-tea-pour", "tea_pour", T.teaPourStart, T.teaPourEnd + 0.4, { group: "sfx", gain: 0.85 });
add("sfx-safe-dial", "safe_dial", T.safeSpinStart, T.safeDoorOpen, { group: "sfx", gain: 0.85 });
add("sfx-safe-hinge", "safe_hinge", T.safeDoorOpen, T.safeDoorOpen + 1.8, { group: "sfx", gain: 0.9 });

// Atmospheric beds and procedural score (sustained, offset-aware on resume/seek)
add("amb-prologue-void", "space_stillness", 0, 10.8, { group: "ambience", gain: 0.7, sustain: true });
add("score-prologue", "score_prologue", 0.2, 10.8, { group: "music", gain: 0.85, sustain: true });
add("amb-hutong-wind", "hutong_wind", 9.4, 15.9, { group: "ambience", gain: 0.85, sustain: true });
add("amb-room-warm", "room_tone_warm", 14.9, 157.2, { group: "ambience", gain: 0.85, sustain: true });
add("score-warm-tea", "score_warm", 15.0, 78.2, { group: "music", gain: 0.8, sustain: true });
add("score-mars-iron", "score_curious", 77.0, 157.0, { group: "music", gain: 0.75, sustain: true });

add("amb-office", "office_room", 156.1, 168.8, { group: "ambience", gain: 0.8, sustain: true });
add("score-office", "score_office", 156.2, 168.8, { group: "music", gain: 0.8, sustain: true });
add("score-orbit-rise", "score_orbit_rise", 167.5, 174.2, { group: "music", gain: 0.95, sustain: true });

add("amb-workshop", "workshop_hall", 173.0, 195.9, { group: "ambience", gain: 0.8, sustain: true });
add("sfx-cnc-power", "cnc_power", T.workshopStart + 0.45, T.workshopStart + 2.8, { gain: 0.85 });
add("sfx-lathe-run", "lathe_run", T.workshopStart + 1.3, T.workshopCleanStart + 0.15, { group: "sfx", gain: 0.62, sustain: true });
add("sfx-cnc-cut", "cnc_cut_loop", T.workshopWideEnd, T.workshopTrayStart + 0.2, { group: "sfx", gain: 0.78, sustain: true });
add("sfx-tray-36", "cnc_36_ticks", T.trayDrops[0] - 0.05, T.trayDrops[35] + 0.5, { group: "sfx", gain: 0.85 });
add("sfx-swarf-sweep", "swarf_sweep", T.workshopCleanStart + 0.2, T.workshopCleanStart + 3.3, { group: "sfx", gain: 0.85 });
add("sfx-tool-remove", "ratchet_tool", T.workshopCleanStart + 3.4, T.workshopCleanStart + 6.1, { group: "sfx", gain: 0.85 });
add("sfx-workshop-light-off", "switch_clunk", T.workshopCleanEnd - 0.9, T.workshopCleanEnd - 0.2, { group: "sfx", gain: 0.8 });

add("amb-basement", "basement_room", T.basementStart - 0.3, T.spaceStart + 0.4, { group: "ambience", gain: 0.85, sustain: true });
T.plierPulls.forEach((t, i) => add(`sfx-pliers-${i}`, "pliers_pull", t, t + 0.62, { group: "sfx", gain: 0.85 }));
T.glueRows.forEach((t, i) => add(`sfx-glue-${i}`, "glue_press", t - 0.65, t + 0.32, { group: "sfx", gain: 0.78 }));
T.bsMagClicks.forEach((t, i) => add(`sfx-bs-magclick-${i}`, "mag_load_click", t, t + 0.24, { group: "sfx", gain: 0.85 }));
add("sfx-bs-mag-in", "mag_in", T.bsMagIn, T.bsMagIn + 0.5, { group: "sfx", gain: 0.9 });
add("sfx-bs-slide-rack", "slide_rack", T.bsSlideRack, T.bsSlideRack + 0.65, { group: "sfx", gain: 0.95 });
T.bsShots.forEach((t, i) =>
  add(`sfx-bs-shot-${i}`, "basement_gunshot", t, t + 4.2, { group: "sfx", gain: 0.88 }),
);
add("sfx-bs-tinnitus", "tinnitus", T.bsShots[3] + 0.08, T.bsShots[3] + 4.7, { group: "suit", gain: 0.75 });
add("sfx-cloth-open", "cloth_open", T.basementBeefOpen, T.basementBeefOpen + 1.3, { group: "sfx", gain: 0.8 });
add("sfx-knife-cut", "knife_cut", T.basementBeefOpen + 1.35, T.basementBeefOpen + 2.6, { group: "sfx", gain: 0.7 });

// Holographic/foley beats in room that sync to acting
add("sfx-cup-clink-set", "cup_clink", T.v["v04"]!.s - 1.0, T.v["v04"]!.s - 0.4, { group: "sfx", gain: 0.7 });
add("sfx-mars-case-tick", "cup_clink", T.safeDoorOpen + 0.45, T.safeDoorOpen + 1.0, { group: "sfx", gain: 0.45 });

// Space beds, suit interior and suit-conducted mechanics
add("sfx-suit-life", "suit_life", T.spaceStart - 0.25, FILM_DURATION, { group: "suit", gain: 0.78, sustain: true });
add("amb-locator-cabin", "locator_bed", T.spaceLocatorStart - 0.2, T.spaceSolitudeStart + 0.2, { group: "ambience", gain: 0.85, sustain: true });
add("score-void", "score_void", T.spaceStart - 0.3, T.spaceRingStart + 0.6, { group: "music", gain: 0.85, sustain: true });
add("score-ring", "score_ring", T.spaceRingStart - 0.2, T.spaceFormStart + 0.8, { group: "music", gain: 0.95, sustain: true });
add("score-dread", "score_dread", T.spaceScopeStart - 0.4, T.v["v43"]!.e - 0.6, { group: "music", gain: 0.85, sustain: true });

for (const v of voiceCues) {
  if (v.kind === "radio") {
    add(`radio-ptt-${v.id}`, "radio_ptt", Math.max(0, v.start - 0.12), v.start + 0.32, { group: "radio", gain: 0.55 });
  }
}
add("radio-hatch-green", "airlock_telemetry", T.spaceHatchGreen, T.spaceHatchGreen + 1.3, { group: "radio", gain: 0.7 });

add("suit-glove-seal", "glove_seal", T.spaceGloveStart + 2.55, T.spaceGloveStart + 3.3, { group: "suit", gain: 0.8 });
add("suit-magnet-snap", "magnetic_snap", T.scopeMountTime, T.scopeMountTime + 0.45, { group: "suit", gain: 0.85 });
add("suit-init-mag", "mag_in", T.initMagIn, T.initMagIn + 0.5, { group: "suit", gain: 0.85 });
T.reloads.forEach((r, i) => {
  add(`suit-reload-out-${i}`, "mag_out", r.out, r.out + 0.4, { group: "suit", gain: 0.85 });
  add(`suit-reload-in-${i}`, "mag_in", r.in, r.in + 0.45, { group: "suit", gain: 0.85 });
  add(`suit-reload-rack-${i}`, "slide_rack", r.rack, r.rack + 0.5, { group: "suit", gain: 0.85 });
});
T.allSpaceShots.forEach((t, i) =>
  add(`suit-space-shot-${i}`, "space_shot_thud", t, t + 0.3, { group: "suit", gain: 0.85 }),
);
add("suit-slide-lock", "slide_lock", T.spaceLastShot + 0.02, T.spaceLastShot + 0.3, { group: "suit", gain: 0.75 });

add("suit-heartbeat", "suit_heartbeat", T.spaceScopeStart, T.spaceDepartStart + 8.0, { group: "suit", gain: 0.9, sustain: true });
add("suit-breath-intake", "breath_intake", T.spaceImpactStart + 0.03, T.spaceImpactStart + 0.75, { group: "suit", gain: 0.8 });

// Flight riser that drops to silence a split second before the silent impacts
add("score-flight-riser", "score_flight_riser", T.spaceFlightStart - 0.15, T.spaceImpactStart - 0.12, {
  group: "music",
  gain: 0.85,
  sustain: true,
});

add("radio-alarm", "station_alarm_radio", T.spacePanicStart - 0.1, T.spaceHatchClose + 0.4, {
  group: "radio",
  gain: 0.5,
  sustain: true,
});
add("score-end", "score_end", T.spaceHatchClose - 0.3, FILM_DURATION - 0.2, { group: "music", gain: 0.85, sustain: true });
add("suit-thruster-depart", "suit_thruster", T.thrustStart, FILM_DURATION - 0.4, { group: "suit", gain: 0.72, sustain: true });

export const soundCues: SoundCue[] = list;

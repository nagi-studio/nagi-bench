import type { SoundCue } from "@agentbench/cinematic-player";
import { voiceCues } from "./voice";
import {
  FILM_DURATION,
  MAG1_START, RELOAD1_START, RELOAD1_END, MAG2_START, RELOAD2_START, RELOAD2_END, MAG3_START, VAC_SHOT_TIMES,
  T,
} from "./timeline";

/**
 * Every non-speech sound cue on the master timeline.
 * Ambience loops use sustain:true so pause/resume and seeking keep them alive;
 * one-shot impacts / foley only fire when played forward across their start.
 */
export const soundCues: SoundCue[] = [];
let seq = 0;

function add(
  sound: string,
  start: number,
  end: number,
  opts: { gain?: number; sustain?: boolean; group?: string } = {},
): void {
  const id = `sfx-${String(++seq).padStart(4, "0")}-${sound}`;
  if (end <= start || start < 0 || end > FILM_DURATION) {
    throw new Error(`Invalid sound cue range for ${sound}: ${start}..${end}`);
  }
  const cue: SoundCue = {
    id,
    kind: "sound",
    sound,
    group: opts.group ?? "sfx",
    gain: opts.gain ?? 1,
    sustain: opts.sustain ?? false,
    start,
    end,
  };
  soundCues.push(cue);
}

// ============================================================================
// PROLOGUE (0 - 11)
// ============================================================================
add("chime_stone", 0.4, 7.6, { gain: 0.85 });
add("pad_warm", 0.0, 26.0, { gain: 0.9, sustain: true, group: "music" });
add("tea_pour", 7.6, 10.8, { gain: 0.55 }); // unseen pour bridging into courtyard morning/evening

// ============================================================================
// ACT I: HUTONG & SIHEYUAN (11 - 158)
// ============================================================================
add("amb_siheyuan", 11.0, 26.2, { gain: 1.0, sustain: true, group: "amb" });
add("amb_siheyuan", 155.4, 158.0, { gain: 0.8, sustain: true, group: "amb" });

// hutong courtyard door push, creak, close behind him (shuts out the news)
add("wood_door", 23.6, 27.4, { gain: 0.85 });

// warm interior beds + small radio guzheng
add("amb_siheyuan", 26.0, 147.0, { gain: 0.62, sustain: true, group: "amb" });
add("radio_guzheng", 26.0, 90.0, { gain: 0.85, sustain: true, group: "amb" });
add("radio_guzheng", 106.5, 146.8, { gain: 0.65, sustain: true, group: "amb" });
add("pad_warm", 26.2, 63.0, { gain: 0.75, sustain: true, group: "music" });
add("pad_warm", 125.0, 147.0, { gain: 0.7, sustain: true, group: "music" });

// pouring tea, placing cups on table
add("tea_pour", 29.2, 31.8, { gain: 0.9 });
add("ceramic_cup", 31.9, 32.5, { gain: 0.85 });
add("ceramic_cup", 36.4, 37.0, { gain: 0.75 });
add("tea_pour", 74.8, 76.8, { gain: 0.6 }); // another cup poured during tea talk

// safe opening & placement of Mars meteorite
add("safe_open", 90.2, 94.4, { gain: 0.95 });
add("ceramic_cup", 91.8, 92.4, { gain: 0.4 });

// picking out iron meteorites onto velvet cloth (stone clinks — reuse light ceramic/metal tap low gain)
add("ceramic_cup", 112.4, 112.9, { gain: 0.42 });
add("ceramic_cup", 118.4, 118.9, { gain: 0.5 });
add("ceramic_cup", 122.9, 123.4, { gain: 0.62 });

// phone payment beep / tap on counter
add("radio_onoff", 130.5, 130.8, { gain: 0.55 });

// flashback military office: heavy official seal stamp on "批准"
add("wood_stamp", 154.2, 155.4, { gain: 0.9 });

// Depart siheyuan door closes softly into night
add("wood_door", 155.6, 159.2, { gain: 0.5 });

// ============================================================================
// ACT II: WORKSHOP (158 - 183)
// ============================================================================
add("amb_workshop", 158.0, 183.0, { gain: 1.0, sustain: true, group: "amb" });
add("pad_cold", 158.0, 195.0, { gain: 0.9, sustain: true, group: "music" });

// CNC cutting cycle loop, spin-up, cutting screech
add("cnc_machine_loop", 159.2, 172.8, { gain: 1.0, sustain: true, group: "sfx" });

// cut rods dropping & 36 segments arranged into tray (bursts of precise clinks)
add("metal_rods_drop", 163.4, 166.4, { gain: 0.85 });
add("metal_rods_drop", 167.4, 170.2, { gain: 0.7 });
add("metal_rods_drop", 170.5, 173.2, { gain: 0.6 });

// cleaning: brush debris into vial, ratchet off special tool, wipe table
add("brush_debris", 173.6, 177.8, { gain: 0.95 });
add("ratchet_tool", 177.8, 181.6, { gain: 0.85 });
add("brush_debris", 181.4, 184.6, { gain: 0.5 }); // tail wiped into fade

// ============================================================================
// BASEMENT (183 - 219)
// ============================================================================
add("amb_basement", 183.0, 196.5, { gain: 1.0, sustain: true, group: "amb" });
add("amb_basement", 204.6, 218.6, { gain: 1.0, sustain: true, group: "amb" });

add("pliers_pull", 184.2, 188.0, { gain: 0.9 });
add("glue_press", 189.0, 192.8, { gain: 0.9 });
add("mag_load_rack", 193.2, 198.8, { gain: 0.95 }); // mag clicks 193.2..194.5, mag-in ~196.1, rack ~197.2 — shift earlier to align visuals!
// align mag clicks / mag-in / slide rack to land before shots at 198.6
const magRackCue = soundCues[soundCues.length - 1];
magRackCue.start = 192.7;
magRackCue.end = 197.9;

// FIVE deafening basement shots, 0.26s apart: 198.6 .. 199.64 — cues last long enough for full reverb tail
export const BASEMENT_SHOT_TIMES = [198.6, 198.86, 199.12, 199.38, 199.64];
BASEMENT_SHOT_TIMES.forEach((t, i) => {
  add("gunshot_basement", t, t + 2.2, { gain: i === 0 ? 0.95 : 0.86 });
});

// ear protection ringing after the shots + heartbeat coming back
add("ear_ring", 200.0, 205.8, { gain: 0.85 });

// cutting cloth & beef, tweezers + stone gravel in palm
add("knife_cut_meat", 206.1, 210.4, { gain: 0.85 });
// placing remaining 32 rounds in ammo box, lid close, latches, door slam to black
add("ammo_case_close", 211.2, 219.0, { gain: 0.95 });

// ============================================================================
// ACT III: SPACE (219 - 352)
// VACUUM RULE: no external gunshots, impacts, explosions, wind, or room reverb.
// Only suit-interior breath/heartbeat, bone-conducted vibrations, helmet RF radio,
// and non-diegetic score.
// ============================================================================
add("pad_space", 219.0, 278.0, { gain: 0.95, sustain: true, group: "music" });

// breath beds (sustain so seeking inside them resumes breath cleanly)
add("suit_breath", 220.5, 242.0, { gain: 0.85, sustain: true, group: "suit" });
add("suit_breath", 243.5, 261.0, { gain: 0.72, sustain: true, group: "suit" });
add("suit_breath", 261.0, 285.0, { gain: 0.7, sustain: true, group: "suit" });
add("suit_breath_fast", 285.0, 292.0, { gain: 0.85, sustain: true, group: "suit" });
add("suit_breath_fast", 292.0, 307.5, { gain: 0.95, sustain: true, group: "suit" });
add("suit_breath", 307.5, 320.0, { gain: 0.8, sustain: true, group: "suit" });
add("suit_breath", 320.0, 338.0, { gain: 0.65, sustain: true, group: "suit" });

// suit heartbeat accents (body-interior)
add("suit_heartbeat", 244.0, 249.8, { gain: 0.55 });
add("suit_heartbeat", 290.6, 296.4, { gain: 0.9 }); // pounding heart during 30 silent shots
add("suit_heartbeat", 296.8, 302.4, { gain: 1.0 }); // ten-second countdown pulse
add("suit_heartbeat", 305.0, 311.0, { gain: 0.75 });

// tracker insert room tone (base interior, brief diegetic flashback — allowed, it's inside base room)
add("amb_basement", 232.0, 233.0, { gain: 0.25 });

// radio line PTT chimes & squelches synced to every radio voice cue!
for (const v of voiceCues) {
  if (v.kind === "radio") {
    // ptt click-on right before subtitle appears, and click-off at end
    add("radio_onoff", Math.max(0, v.start - 0.18), v.start + 0.05, { gain: 0.8 });
    add("radio_onoff", Math.max(0, v.end - 0.04), Math.min(FILM_DURATION, v.end + 0.15), { gain: 0.55 });
  }
}

// radio beds for lineup radio chatter (RF only, very light static in helmet)
add("radio_bed_loop", 266.5, 276.5, { gain: 0.42, sustain: true, group: "radio" });
add("radio_chatter_bed", 268.0, 275.8, { gain: 0.5 });

// glove removal ring twist (bone-conducted metallic muffled friction)
add("glove_ring_remove", 278.3, 282.2, { gain: 0.95 });
add("suit_magnet_attach", 286.75, 287.35, { gain: 0.95 });

// ===== SILENT SHOOTING: 30 rounds fired, ZERO airborne gunshots! =====
// Each shot only produces a bone-conducted recoil impulse in his glove (suit_vib_pistol).
// We schedule grouped bursts of suit_vib_pistol cues (unique ids, overlapping fine).
for (const t of VAC_SHOT_TIMES) {
  add("suit_vib_pistol", t, t + 0.35, { gain: 0.92 });
}
// two reloads (suit-contact muffled clicks)
add("suit_mag_change", RELOAD1_START - 0.05, RELOAD1_END + 0.35, { gain: 1.0 });
add("suit_mag_change", RELOAD2_START - 0.05, RELOAD2_END + 0.35, { gain: 1.0 });

// photographer radio while bullets fly — his words over silent death flight
add("radio_bed_loop", 297.6, 302.2, { gain: 0.32, sustain: true, group: "radio" });

// ===== IMPACTS: seen, not heard! Only his suit interior + radio chaos =====
// No impact sound effects at all. The horror is the silence outside.
// His breath catches, heartbeat spikes (already covered by suit_breath_fast till 307.5)
add("radio_alarm", 304.6, 307.2, { gain: 0.95 }); // emergency carrier alarm bursts into helmet radio
add("radio_bed_loop", 304.2, 321.0, { gain: 0.7, sustain: true, group: "radio" });
add("radio_chatter_bed", 305.2, 318.5, { gain: 1.2 }); // non-vocal PTT clicks, squelches, static chaos
add("radio_alarm", 309.0, 311.6, { gain: 0.85 });
add("radio_alarm", 313.5, 316.0, { gain: 0.55 });
add("pad_cold", 307.5, 340.0, { gain: 0.65, sustain: true, group: "music" });

// his own thruster firing at the end — only low-frequency backpack conduction!
add("suit_thruster_loop", 322.0, 338.0, { gain: 0.85, sustain: true, group: "suit" });
add("pad_solemn", 329.0, 347.5, { gain: 0.95, sustain: true, group: "music" });

// closing celestial chime echoing the prologue (首尾呼应)
add("chime_stone", 335.0, 342.2, { gain: 0.75 });
add("chime_stone", 344.5, 351.8, { gain: 0.55 });

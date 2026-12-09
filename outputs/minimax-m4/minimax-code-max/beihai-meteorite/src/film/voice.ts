import type { VoiceCue } from "@agentbench/cinematic-player";
import { voiceCues } from "./voice-cues";

const SPOKEN = voiceCues.filter((cue) => cue.kind === "dialogue" || cue.kind === "chatter");
const SILENT = /[，。？！…、：；\s「」]/;

/**
 * Is `speaker` mid-syllable at film time `t`? The mouth opens and closes along the
 * text of the subtitle, so lip movement and caption stay in step without any audio.
 */
export function talkOpen(speaker: string, t: number): boolean {
  for (const cue of SPOKEN as VoiceCue[]) {
    if (cue.speaker !== speaker || t < cue.start || t > cue.end) continue;
    const text = cue.text;
    const i = Math.min(text.length - 1, Math.floor(((t - cue.start) / (cue.end - cue.start)) * text.length));
    return !SILENT.test(text[i]!) && i % 2 === 0;
  }
  return false;
}

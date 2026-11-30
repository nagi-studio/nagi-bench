import { voiceCues } from "./src/voices";
import { soundCues } from "./src/audio";
const ids = new Set<string>();
for (const cue of [...voiceCues, ...soundCues]) {
  if (ids.has(cue.id)) throw new Error(`duplicate ${cue.id}`);
  ids.add(cue.id);
  if (cue.start < 0 || cue.end > 342 || cue.end <= cue.start) throw new Error(`range ${cue.id}`);
}
for (const cue of voiceCues) {
  if (Object.keys(cue).sort().join(",") !== "delivery,end,id,kind,speaker,start,text") throw new Error(`voice schema ${cue.id}`);
}
console.log(`timeline OK: ${voiceCues.length} voice cues, ${soundCues.length} sound cues, duration 342s`);

import type { Shot } from "@agentbench/cinematic-player";
import type { FilmContext } from "../world/context";
import { buildAct0And1Shots } from "./act0_1";
import { buildAct2Shots } from "./act2";
import { buildAct3Shots } from "./act3";
import { FILM_DURATION } from "../cues/timeline";

export function buildAllShots(): Shot<FilmContext>[] {
  const shots = [
    ...buildAct0And1Shots(),
    ...buildAct2Shots(),
    ...buildAct3Shots(),
  ].sort((a, b) => a.start - b.start);

  // Verify exact contiguous coverage [0, FILM_DURATION] with no gaps or overlaps
  let cursor = 0;
  for (const s of shots) {
    if (Math.abs(s.start - cursor) > 1e-6) {
      throw new Error(`Shot timeline gap/overlap at ${s.id}: expected start ${cursor}, got ${s.start}`);
    }
    if (s.end <= s.start) throw new Error(`Invalid shot duration ${s.id}`);
    cursor = s.end;
  }
  if (Math.abs(cursor - FILM_DURATION) > 1e-6) {
    throw new Error(`Shots end at ${cursor} instead of film duration ${FILM_DURATION}`);
  }
  return shots;
}

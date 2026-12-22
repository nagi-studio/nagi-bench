import type { Shot } from "@agentbench/cinematic-player";
import { FILM_DURATION } from "./timeline";
import type { FilmContext } from "./context";
import { buildEarthShots } from "./shotsEarth";
import { buildSpaceShots } from "./shotsSpace";

export function createShots(): Shot<FilmContext>[] {
  const shots = [...buildEarthShots(), ...buildSpaceShots()].sort((a, b) => a.start - b.start);
  if (shots.length === 0) throw new Error("No shots authored");
  if (Math.abs(shots[0]!.start - 0) > 1e-6) throw new Error(`First shot must start at 0, got ${shots[0]!.start}`);
  for (let i = 0; i < shots.length; i++) {
    const s = shots[i]!;
    if (s.end <= s.start) throw new Error(`Shot ${s.id} has non-positive duration`);
    if (s.end > FILM_DURATION + 1e-6) throw new Error(`Shot ${s.id} exceeds film duration`);
    if (i > 0 && Math.abs(s.start - shots[i - 1]!.end) > 1e-5) {
      throw new Error(`Shot gap/overlap between ${shots[i - 1]!.id} (${shots[i - 1]!.end}) and ${s.id} (${s.start})`);
    }
  }
  const last = shots[shots.length - 1]!;
  if (Math.abs(last.end - FILM_DURATION) > 1e-6) throw new Error(`Last shot ends at ${last.end}, expected ${FILM_DURATION}`);
  return shots;
}

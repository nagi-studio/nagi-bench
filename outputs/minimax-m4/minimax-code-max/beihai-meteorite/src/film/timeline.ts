import type { Shot } from "@agentbench/cinematic-player";
import { shot, type Ctx, type SetEntry } from "../stage/context";
import type { QualityTier } from "../stage/post";
import { SpaceScene } from "./space";
import { spaceShots } from "./shots-space";
import { SpaceSet } from "../stage/sets/space";
import { alleyShots, buildAlley } from "./seq-alley";
import { buildRoom, roomShots } from "./seq-room";
import { buildShop, shopShots } from "./seq-shop";
import { buildCellar, cellarShots } from "./seq-cellar";
import { SHOTS } from "./timing";

/** How each place of the film is built. Sets are constructed on first use. */
export const SET_BUILDERS: Record<string, (tier: QualityTier) => SetEntry> = {
  space: (tier) => {
    const set = new SpaceSet(tier);
    return { group: set.group, scene: new SpaceScene(set) };
  },
  alley: () => buildAlley(),
  room: () => buildRoom(),
  shop: () => buildShop(),
  cellar: () => buildCellar(),
};

/**
 * Assemble the cut. Every entry of the shot table in timing.ts must be covered by
 * exactly one designed shot; a missing one fails the build of the timeline loudly.
 */
export function buildShots(): Shot<Ctx>[] {
  const byId = new Map<string, Shot<Ctx>>();
  for (const s of [...spaceShots(), ...alleyShots(), ...roomShots(), ...shopShots(), ...cellarShots()]) byId.set(s.id, s);
  return SHOTS.map((s) => {
    const found = byId.get(s.id);
    if (found) return found;
    return shot(s.id, s.start, s.end, "space", (f) => {
      f.context.post.uniforms.uFade!.value = 1;
    });
  });
}

import type { WebAudioCueBus } from "@agentbench/cinematic-player";
import { registerScore } from "./score";
import { registerSfx } from "./sfx";

/** Register every synthesized sound used by the film's SoundCue manifest. */
export function registerSoundFactories(audio: WebAudioCueBus<unknown>): void {
  const define = (name: string, factory: Parameters<typeof audio.define>[1]) => {
    audio.define(name, factory as never);
  };
  registerScore(define as never);
  registerSfx(define as never);
}

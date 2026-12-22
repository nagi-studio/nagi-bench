import type { SoundFactory, WebAudioCueBus } from "@agentbench/cinematic-player";
import { sfxFactories } from "./audioSfx";
import { scoreFactories } from "./audioScore";

export const GROUP_GAINS: Record<string, number> = {
  music: 0.62,
  ambience: 0.8,
  sfx: 0.92,
  suit: 0.86,
  radio: 0.82,
};

export interface AudioGate {
  suppressTransient: boolean;
}

export function registerAllSounds<C>(audio: WebAudioCueBus<C>, gate: AudioGate): Set<string> {
  const all: Record<string, SoundFactory> = { ...sfxFactories, ...scoreFactories };
  const names = new Set<string>();
  for (const [name, factory] of Object.entries(all)) {
    const wrapped: SoundFactory = (fctx) => {
      if (gate.suppressTransient && !fctx.cue.sustain) return undefined;
      return factory(fctx);
    };
    audio.define(name, wrapped);
    names.add(name);
  }
  return names;
}

export function applyGroupGains<C>(audio: WebAudioCueBus<C>): void {
  for (const [group, gain] of Object.entries(GROUP_GAINS)) {
    audio.setGroupGain(group, gain);
  }
}

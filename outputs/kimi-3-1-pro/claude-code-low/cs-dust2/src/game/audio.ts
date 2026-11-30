import type { GameEvent, WeaponId } from './types';

export class SynthAudio {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  resume() {
    if (!this.context) {
      this.context = new AudioContext();
      this.master = this.context.createGain();
      this.master.gain.value = 0.48;
      this.master.connect(this.context.destination);
      this.noiseBuffer = this.context.createBuffer(1, this.context.sampleRate * 2, this.context.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        last = last * 0.72 + white * 0.28;
        data[i] = last;
      }
    }
    void this.context.resume();
  }

  private output(volume: number) {
    if (!this.context || !this.master) return null;
    const gain = this.context.createGain();
    gain.gain.value = volume;
    gain.connect(this.master);
    return gain;
  }

  private noise(start: number, duration: number, volume: number, frequency: number, q = 0.7) {
    if (!this.context || !this.noiseBuffer) return;
    const out = this.output(volume);
    if (!out) return;
    const source = this.context.createBufferSource();
    source.buffer = this.noiseBuffer;
    const filter = this.context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(frequency, start);
    filter.frequency.exponentialRampToValueAtTime(Math.max(90, frequency * 0.22), start + duration);
    filter.Q.value = q;
    out.gain.setValueAtTime(volume, start);
    out.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter).connect(out);
    source.start(start, Math.random());
    source.stop(start + duration + 0.02);
  }

  private tone(start: number, frequency: number, duration: number, volume: number, type: OscillatorType = 'sine', endFrequency?: number) {
    if (!this.context) return;
    const out = this.output(volume);
    if (!out) return;
    const osc = this.context.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);
    if (endFrequency) osc.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
    out.gain.setValueAtTime(volume, start);
    out.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(out);
    osc.start(start);
    osc.stop(start + duration + 0.01);
  }

  private gun(id: WeaponId, volume: number) {
    if (!this.context) return;
    const t = this.context.currentTime;
    if (id === 'knife') {
      this.noise(t, 0.12, volume * 0.2, 1800);
      this.tone(t, 180, 0.08, volume * 0.12, 'sawtooth', 70);
    } else if (id === 'ak') {
      this.noise(t, 0.23, volume * 0.82, 4300);
      this.tone(t, 125, 0.15, volume * 0.7, 'square', 52);
      this.noise(t + 0.03, 0.3, volume * 0.16, 850);
    } else if (id === 'm4') {
      this.noise(t, 0.16, volume * 0.68, 5900);
      this.tone(t, 155, 0.1, volume * 0.5, 'square', 68);
    } else if (id === 'awp') {
      this.noise(t, 0.65, volume, 3600);
      this.tone(t, 82, 0.42, volume * 0.85, 'sawtooth', 32);
      this.noise(t + 0.08, 0.8, volume * 0.24, 620);
    } else if (id === 'deagle') {
      this.noise(t, 0.3, volume * 0.85, 4100);
      this.tone(t, 105, 0.22, volume * 0.7, 'square', 45);
    } else {
      const usp = id === 'usp';
      this.noise(t, usp ? 0.1 : 0.14, volume * (usp ? 0.34 : 0.53), usp ? 2500 : 5200);
      this.tone(t, usp ? 210 : 175, 0.08, volume * 0.35, 'square', 90);
    }
  }

  play(event: GameEvent, distance = 0, local = false) {
    if (!this.context || this.context.state !== 'running') return;
    const attenuation = local ? 1 : Math.max(0.04, 1 / (1 + distance * 0.075));
    const t = this.context.currentTime;
    switch (event.type) {
      case 'shot': if (event.weapon) this.gun(event.weapon, attenuation); break;
      case 'reload':
        this.noise(t, 0.04, 0.17 * attenuation, 5000);
        this.tone(t + 0.18, 520, 0.035, 0.1 * attenuation, 'square');
        this.noise(t + 0.62, 0.055, 0.15 * attenuation, 3500);
        this.tone(t + 0.85, 340, 0.05, 0.12 * attenuation, 'square');
        break;
      case 'step': this.noise(t, 0.075, 0.12 * attenuation, 540 + Math.random() * 250); break;
      case 'scope':
        this.tone(t, 850, 0.045, 0.1, 'square', 440);
        this.noise(t, 0.055, 0.09, 3200);
        break;
      case 'hit':
        this.tone(t, event.headshot ? 1450 : 980, 0.055, 0.17, 'square', 680);
        break;
      case 'kill':
        this.tone(t, 520, 0.09, 0.16, 'sine');
        this.tone(t + 0.08, event.headshot ? 1040 : 780, 0.15, 0.18, 'sine');
        break;
      case 'plant':
        this.tone(t, 440, 0.08, 0.2, 'square');
        this.tone(t + 0.12, 660, 0.08, 0.2, 'square');
        break;
      case 'defuse':
        this.tone(t, 740, 0.12, 0.2, 'sine');
        this.tone(t + 0.13, 990, 0.25, 0.2, 'sine');
        break;
      case 'beep': this.tone(t, 1120, 0.065, 0.18 * attenuation, 'square'); break;
      case 'explosion':
        this.noise(t, 1.8, 1.2, 2100);
        this.tone(t, 64, 1.4, 1.1, 'sawtooth', 24);
        this.noise(t + 0.1, 2.4, 0.5, 380);
        break;
      case 'round':
        this.tone(t, 330, 0.16, 0.12, 'sine');
        this.tone(t + 0.16, 495, 0.25, 0.13, 'sine');
        break;
      case 'impact': break;
    }
  }

  dispose() { void this.context?.close(); this.context = null; }
}

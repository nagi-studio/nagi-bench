import type { WeaponId } from './types';

export class ProceduralAudio {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;

  async unlock(): Promise<void> {
    if (!this.context) {
      this.context = new AudioContext();
      this.master = this.context.createGain();
      this.master.gain.value = this.muted ? 0 : 0.42;
      this.master.connect(this.context.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.context);
    }
    if (this.context.state === 'suspended') await this.context.resume();
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.42, this.context.currentTime, 0.02);
    }
  }

  private createNoiseBuffer(context: AudioContext): AudioBuffer {
    const length = context.sampleRate * 2;
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let index = 0; index < length; index += 1) channel[index] = Math.random() * 2 - 1;
    return buffer;
  }

  private noise(
    duration: number,
    volume: number,
    filterFrequency: number,
    filterType: BiquadFilterType = 'lowpass',
    delay = 0,
  ): void {
    if (!this.context || !this.master || !this.noiseBuffer) return;
    const now = this.context.currentTime + delay;
    const source = this.context.createBufferSource();
    source.buffer = this.noiseBuffer;
    const filter = this.context.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFrequency, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(80, filterFrequency * 0.28), now + duration);
    const gain = this.context.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    source.start(now, Math.random());
    source.stop(now + duration + 0.02);
  }

  private tone(
    frequency: number,
    endFrequency: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
    delay = 0,
  ): void {
    if (!this.context || !this.master) return;
    const now = this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), now + duration);
    const gain = this.context.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  }

  shot(weapon: WeaponId, distance = 0): void {
    const attenuation = 1 / (1 + distance * 0.075);
    if (weapon === 'ak47') {
      this.noise(0.16, 0.85 * attenuation, 2400);
      this.tone(145, 48, 0.14, 0.6 * attenuation, 'sawtooth');
      this.noise(0.28, 0.16 * attenuation, 850, 'lowpass', 0.025);
    } else if (weapon === 'm4a4') {
      this.noise(0.11, 0.64 * attenuation, 3600);
      this.tone(210, 75, 0.09, 0.36 * attenuation, 'square');
      this.noise(0.2, 0.1 * attenuation, 1200, 'lowpass', 0.018);
    } else if (weapon === 'awp') {
      this.noise(0.42, 1 * attenuation, 1800);
      this.tone(105, 28, 0.38, 0.85 * attenuation, 'sawtooth');
      this.noise(0.65, 0.24 * attenuation, 600, 'lowpass', 0.05);
    } else if (weapon === 'deagle') {
      this.noise(0.18, 0.75 * attenuation, 2900);
      this.tone(180, 55, 0.15, 0.55 * attenuation, 'square');
    } else if (weapon === 'knife') {
      this.noise(0.12, 0.28, 5200, 'bandpass');
      this.tone(700, 180, 0.09, 0.08, 'triangle');
    } else {
      this.noise(0.09, 0.45 * attenuation, 3400);
      this.tone(260, 95, 0.07, 0.25 * attenuation, 'square');
    }
  }

  reload(): void {
    this.noise(0.045, 0.22, 2600, 'bandpass');
    this.noise(0.06, 0.26, 1800, 'bandpass', 0.28);
    this.tone(430, 260, 0.04, 0.06, 'square', 0.62);
    this.noise(0.05, 0.2, 3200, 'bandpass', 0.68);
  }

  footstep(sprinting: boolean): void {
    this.noise(sprinting ? 0.11 : 0.08, sprinting ? 0.15 : 0.09, 620, 'lowpass');
    this.tone(85, 45, 0.06, 0.035, 'sine');
  }

  scope(): void {
    this.tone(920, 420, 0.08, 0.07, 'triangle');
    this.noise(0.04, 0.1, 4200, 'bandpass', 0.03);
  }

  hit(headshot = false): void {
    this.tone(headshot ? 1450 : 980, headshot ? 900 : 620, 0.055, 0.13, 'square');
  }

  kill(): void {
    this.tone(660, 660, 0.08, 0.11, 'triangle');
    this.tone(990, 990, 0.12, 0.11, 'triangle', 0.075);
  }

  plant(): void {
    this.tone(520, 520, 0.08, 0.13, 'square');
    this.tone(760, 760, 0.1, 0.12, 'square', 0.11);
    this.noise(0.06, 0.18, 2200, 'bandpass', 0.2);
  }

  defuseTick(): void {
    this.tone(1200, 1200, 0.025, 0.045, 'sine');
  }

  defused(): void {
    this.tone(880, 880, 0.1, 0.13, 'sine');
    this.tone(1320, 1320, 0.18, 0.13, 'sine', 0.1);
  }

  bombBeep(urgent: boolean): void {
    this.tone(urgent ? 1350 : 980, urgent ? 1200 : 880, urgent ? 0.075 : 0.1, urgent ? 0.18 : 0.11, 'square');
  }

  explosion(): void {
    this.noise(1.5, 1.2, 1200);
    this.tone(90, 20, 1.1, 0.9, 'sawtooth');
    this.noise(1.8, 0.35, 380, 'lowpass', 0.08);
  }

  door(): void {
    this.noise(0.55, 0.055, 500, 'bandpass');
    this.tone(120, 80, 0.5, 0.025, 'sawtooth');
  }

  empty(): void {
    this.tone(340, 220, 0.025, 0.055, 'square');
  }

  roundEnd(win: boolean): void {
    const notes = win ? [440, 554, 659] : [392, 330, 262];
    notes.forEach((note, index) => this.tone(note, note, 0.24, 0.1, 'triangle', index * 0.14));
  }

  dispose(): void {
    void this.context?.close();
    this.context = null;
    this.master = null;
    this.noiseBuffer = null;
  }
}

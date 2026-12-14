import type { WeaponSpec } from './types';

export class GameAudio {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;

  unlock() {
    if (!this.context) {
      this.context = new AudioContext();
      this.master = this.context.createGain();
      this.master.gain.value = 0.34;
      this.master.connect(this.context.destination);
      const length = this.context.sampleRate * 2;
      this.noise = this.context.createBuffer(1, length, this.context.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.context.state === 'suspended') void this.context.resume();
  }

  private tone(frequency: number, duration: number, volume: number, type: OscillatorType = 'sine', endFrequency?: number, delay = 0) {
    if (!this.context || !this.master) return;
    const now = this.context.currentTime + delay;
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    osc.type = type; osc.frequency.setValueAtTime(frequency, now);
    if (endFrequency) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain); gain.connect(this.master); osc.start(now); osc.stop(now + duration + 0.02);
  }

  private burst(duration: number, volume: number, cutoff: number, delay = 0, highpass = 30) {
    if (!this.context || !this.master || !this.noise) return;
    const now = this.context.currentTime + delay;
    const source = this.context.createBufferSource(); source.buffer = this.noise;
    const filter = this.context.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = cutoff;
    const hp = this.context.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = highpass;
    const gain = this.context.createGain();
    gain.gain.setValueAtTime(volume, now); gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    source.connect(filter); filter.connect(hp); hp.connect(gain); gain.connect(this.master);
    source.start(now, Math.random()); source.stop(now + duration + 0.02);
  }

  shot(spec: WeaponSpec, distant = false) {
    this.unlock();
    const volume = distant ? 0.11 : 0.42;
    if (spec.sound === 'rifle') {
      this.burst(0.16, volume, 3800); this.tone(145, 0.13, volume * 0.75, 'sawtooth', 48);
      this.burst(0.32, volume * 0.18, 900, 0.035, 100);
    } else if (spec.sound === 'm4') {
      this.burst(0.105, volume * 0.85, 5200); this.tone(210, 0.085, volume * 0.5, 'square', 75);
    } else if (spec.sound === 'sniper') {
      this.burst(0.34, volume * 1.2, 4600); this.tone(92, 0.36, volume, 'sawtooth', 28);
      this.burst(0.7, volume * 0.22, 700, 0.05, 50);
    } else if (spec.sound === 'heavyPistol') {
      this.burst(0.18, volume * 0.9, 3300); this.tone(175, 0.14, volume * 0.65, 'square', 52);
    } else if (spec.sound === 'pistol') {
      this.burst(0.085, volume * 0.65, 4100); this.tone(260, 0.07, volume * 0.35, 'square', 95);
    } else {
      this.burst(0.12, volume * 0.35, 1700, 0, 500); this.tone(520, 0.08, 0.035, 'triangle', 220);
    }
  }

  reload() { this.unlock(); this.burst(0.06, 0.13, 2600, 0, 900); this.burst(0.08, 0.15, 1900, 0.42, 500); this.tone(330, 0.04, 0.035, 'square', 180, 0.82); }
  footstep(running: boolean) { this.unlock(); this.burst(0.065, running ? 0.085 : 0.05, 620, 0, 80); }
  scope() { this.unlock(); this.tone(1100, 0.055, 0.05, 'square', 650); this.burst(0.05, 0.04, 3200, 0.04, 900); }
  hit(headshot = false) { this.unlock(); this.tone(headshot ? 1450 : 950, 0.055, 0.075, 'sine', headshot ? 900 : 650); }
  kill() { this.unlock(); this.tone(660, 0.08, 0.055, 'triangle'); this.tone(990, 0.12, 0.05, 'triangle', undefined, 0.07); }
  hurt() { this.unlock(); this.burst(0.12, 0.11, 500, 0, 45); this.tone(90, 0.16, 0.08, 'sine', 45); }
  plant() { this.unlock(); this.tone(520, 0.08, 0.06, 'square'); this.tone(720, 0.09, 0.055, 'square', undefined, 0.13); this.burst(0.07, 0.06, 1500, 0.3, 300); }
  defuse() { this.unlock(); for (let i = 0; i < 5; i++) this.tone(420 + i * 45, 0.045, 0.035, 'square', undefined, i * 0.11); }
  beep(urgent = false) { this.unlock(); this.tone(urgent ? 1250 : 880, 0.065, urgent ? 0.08 : 0.045, 'square'); }
  explode() { this.unlock(); this.burst(1.5, 0.9, 1200, 0, 20); this.tone(70, 1.2, 0.8, 'sawtooth', 20); this.burst(0.7, 0.4, 4200, 0.03, 80); }
  round(win: boolean) { this.unlock(); const notes = win ? [440, 554, 659] : [330, 277, 220]; notes.forEach((n, i) => this.tone(n, 0.28, 0.065, 'triangle', undefined, i * 0.14)); }
  ui() { this.unlock(); this.tone(540, 0.045, 0.025, 'sine', 720); }
  dispose() { if (this.context) void this.context.close(); this.context = null; this.master = null; this.noise = null; }
}

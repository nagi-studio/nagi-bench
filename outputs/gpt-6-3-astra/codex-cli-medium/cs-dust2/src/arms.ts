function spec(
  name: string,
  cap: number,
  damage: number,
  interval: number,
  kick: number,
  spread: number,
  reload: number,
  frequency: number,
) {
  return { name, cap, damage, interval, kick, spread, reload, frequency };
}
export const arms = [
  spec("AK-47", 30, 38, 0.108, 0.027, 0.009, 2.2, 145),
  spec("M4A4", 30, 32, 0.082, 0.012, 0.005, 2, 210),
  spec("AWP", 5, 160, 1.55, 0.055, 0.016, 3, 74),
  spec("Glock", 20, 20, 0.17, 0.012, 0.005, 1.6, 330),
  spec("USP", 12, 24, 0.19, 0.013, 0.004, 1.55, 425),
  spec("Desert Eagle", 7, 30, 0.32, 0.031, 0.009, 2, 170),
  spec("战术刀", 0, 65, 0.48, 0, 0, 0, 850),
];
export const load = (id: number) => ({
  id,
  ammo: arms[id].cap,
  reserve: arms[id].cap * 4,
});
export class Sound {
  ctx?: AudioContext;
  buffer?: AudioBuffer;
  start() {
    if (!this.ctx) {
      let c = (this.ctx = new AudioContext());
      this.buffer = c.createBuffer(1, c.sampleRate, c.sampleRate);
      const data = this.buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    void this.ctx.resume();
  }
  play(event: string | number, v = 1) {
    const c = this.ctx;
    if (!c || v < 0.02) return;
    const pulse = (
      f: number,
      d: number,
      g: number,
      noise = false,
      delay = 0,
    ) => {
      const t = c.currentTime + delay,
        gain = c.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(v * g, t + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + d);
      gain.connect(c.destination);
      if (noise) {
        const s = c.createBufferSource(),
          filter = c.createBiquadFilter();
        s.buffer = this.buffer!;
        filter.frequency.value = f;
        s.connect(filter).connect(gain);
        s.start(t);
        s.stop(t + d);
      } else {
        const s = c.createOscillator();
        s.frequency.setValueAtTime(f, t);
        s.frequency.exponentialRampToValueAtTime(f * 0.42, t + d);
        s.connect(gain);
        s.start(t);
        s.stop(t + d);
      }
    };
    if (typeof event === "number") {
      let f = arms[event].frequency,
        d = event === 2 ? 0.86 : event < 3 ? 0.32 : 0.17;
      pulse(f * 15, d, 0.65, true);
      if (event !== 6) pulse(f, d * 0.76, 0.26);
    } else
      switch (event) {
        case "step":
          pulse(490, 0.14, 0.23, true);
          break;
        case "scope":
          pulse(1250, 0.09, 0.09);
          pulse(5300, 0.11, 0.2, true);
          break;
        case "reload":
          pulse(3600, 0.17, 0.33, true);
          pulse(1550, 0.16, 0.4, true, 0.46);
          pulse(4500, 0.13, 0.29, true, 0.68);
          break;
        case "hit":
          pulse(920, 0.07, 0.13);
          break;
        case "kill":
          pulse(1180, 0.15, 0.13);
          pulse(1760, 0.22, 0.15, false, 0.08);
          break;
        case "plant":
          pulse(1150, 0.25, 0.17);
          pulse(1450, 0.2, 0.2, false, 0.23);
          break;
        case "beep":
          pulse(1800, 0.12, 0.11);
          break;
        case "defuse":
          pulse(1800, 0.4, 0.2);
          pulse(700, 0.7, 0.25, false, 0.25);
          break;
        case "boom":
          pulse(100, 0.96, 0.55);
          pulse(1400, 1, 0.95, true);
          pulse(360, 1, 0.64, true, 0.38);
      }
  }
}

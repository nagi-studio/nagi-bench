import type { Sound } from './game.ts'
// Short filtered noise bursts and pitched envelopes. No samples or network requests.
export class Synth {
  ctx?: AudioContext
  master?: GainNode
  buffer?: AudioBuffer
  muted = false
  start() {
    if (!this.ctx) {
      const c = (this.ctx = new AudioContext())
      this.master = c.createGain()
      const compressor = c.createDynamicsCompressor()
      this.master.connect(compressor).connect(c.destination)
      this.master.gain.value = this.muted ? 0 : 0.58
      this.buffer = c.createBuffer(1, Math.floor(c.sampleRate * 1.6), c.sampleRate)
      const a = this.buffer.getChannelData(0)
      for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1
    }
    void this.ctx.resume()
  }
  mute(value: boolean) {
    this.muted = value
    if (this.master) this.master.gain.value = value ? 0 : 0.58
  }
  play = (sound: Sound, volume: number) => {
    const c = this.ctx
    if (!c || this.muted) return
    function hit(
      bus: GainNode,
      start: number,
      end: number,
      len: number,
      gain: number,
      delay = 0,
      noise = false,
    ) {
      if (!c) return
      const t = c.currentTime + delay,
        amp = c.createGain()
      amp.gain.setValueAtTime(0.00001, t)
      amp.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain * volume), t + 0.005)
      amp.gain.exponentialRampToValueAtTime(0.00001, t + len)
      amp.connect(bus)
      if (noise) {
        const src = c.createBufferSource(),
          filter = c.createBiquadFilter()
        src.buffer = busBuffer
        filter.type = 'lowpass'
        filter.frequency.setValueAtTime(start, t)
        filter.frequency.exponentialRampToValueAtTime(end, t + len)
        src.connect(filter).connect(amp)
        src.start(t)
        src.stop(t + len)
      } else {
        const osc = c.createOscillator()
        osc.frequency.setValueAtTime(start, t)
        osc.frequency.exponentialRampToValueAtTime(end, t + len)
        osc.connect(amp)
        osc.start(t)
        osc.stop(t + len)
      }
    }
    const busBuffer = this.buffer!,
      bus = this.master!
    const tone = (f: number, end: number, d: number, v: number, t = 0) => hit(bus, f, end, d, v, t)
    const noise = (f: number, d: number, v: number, t = 0) => hit(bus, f, 210, d, v, t, true)
    switch (sound) {
      case 'step':
        noise(970, 0.21, 0.49)
        tone(103, 51, 0.13, 0.16)
        break
      case 'hit':
        noise(4400, 0.085, 0.57)
        tone(880, 465, 0.13, 0.18)
        break
      case 'kill':
        tone(700, 970, 0.17, 0.24)
        tone(1318, 1568, 0.36, 0.22, 0.07)
        break
      case 'beep':
        tone(1650, 1600, 0.21, 0.33)
        break
      case 'plant':
        tone(750, 750, 0.19, 0.25)
        tone(970, 970, 0.26, 0.18, 0.13)
        noise(1200, 0.21, 0.32)
        break
      case 'defuse':
        for (let i = 0; i < 4; i++) tone(1170 - i * 156, 1170 - i * 156, 0.36, 0.18, i * 0.12)
        break
      case 'boom':
        noise(5900, 1.55, 2)
        noise(760, 1.48, 2, 0.17)
        tone(128, 29, 1.45, 1.4)
        break
      case 'knife':
        noise(3100, 0.32, 0.42)
        break
      case 'reload':
        noise(4000, 0.22, 0.6)
        noise(1700, 0.23, 0.68, 0.46)
        noise(6000, 0.23, 0.49, 1.29)
        tone(320, 148, 0.12, 0.17, 1.32)
        break
      case 'scope':
        noise(4100, 0.11, 0.36)
        tone(820, 235, 0.112, 0.26)
        break
      case 'swap':
      case 'drop':
      case 'start':
        noise(2300, 0.29, 0.37)
        noise(4800, 0.09, 0.35, 0.125)
        break
      default: {
        const [f, d, bass] = {
          ak: [5100, 0.49, 134],
          m4: [6700, 0.31, 178],
          awp: [3800, 1.19, 95],
          usp: [1500, 0.23, 266],
          glock: [4300, 0.25, 219],
          deagle: [3500, 0.39, 155],
        }[sound]
        noise(f, d, 1.2)
        tone(bass, 38, d, 0.71)
        noise(980, d * 1.22, 0.72, 0.047)
        noise(7400, 0.082, 0.39)
      }
    }
  }
}

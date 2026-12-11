import type { Noise } from './match'
import { clamp, dist, type Point } from './world'
import type { Actor } from './match'
export class Synth {
  ctx?: AudioContext
  buffer?: AudioBuffer
  out?: GainNode
  volume = 0.57
  wake() {
    if (!window.AudioContext) return
    if (!this.ctx) {
      const ctx = (this.ctx = new AudioContext())
      this.buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
      const arr = this.buffer.getChannelData(0)
      for (let i = 0; i < arr.length; i++) arr[i] = Math.random() * 2 - 1
      this.out = ctx.createGain()
      this.out.gain.value = this.volume
      const limiter = ctx.createDynamicsCompressor()
      this.out.connect(limiter)
      limiter.connect(ctx.destination)
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
  }
  setVolume(v: number) {
    this.volume = v
    if (this.out) this.out.gain.value = v
  }
  play(name: Noise, listener: Actor, src?: Point) {
    const ctx = this.ctx
    if (!ctx || !this.out || !this.volume) return
    const d = src ? dist(src, listener) : 0
    const amp = name === 'explode' ? 1 : 1 / (1 + d * (name === 'step' ? 0.67 : 0.22))
    if (amp < 0.055) return
    const pan = ctx.createStereoPanner()
    if (d && src)
      pan.pan.value = clamp(
        ((src.x - listener.x) * Math.cos(listener.yaw) + (src.z - listener.z) * Math.sin(listener.yaw)) / d,
        -0.92,
        0.92
      )
    pan.connect(this.out)
    const now = ctx.currentTime
    const envelope = (input: AudioNode, start: number, len: number, gain: number) => {
      const vol = ctx.createGain()
      vol.gain.setValueAtTime(0.0001, start)
      vol.gain.exponentialRampToValueAtTime(gain * amp, start + 0.003)
      vol.gain.exponentialRampToValueAtTime(0.0001, start + len)
      input.connect(vol)
      vol.connect(pan)
    }
    const tone = (
      a: number,
      b: number,
      len: number,
      gain: number,
      delay = 0,
      wave: OscillatorType = 'sine'
    ) => {
      const osc = ctx.createOscillator(),
        t = now + delay
      osc.type = wave
      osc.frequency.setValueAtTime(a, t)
      osc.frequency.exponentialRampToValueAtTime(b, t + len)
      envelope(osc, t, len, gain)
      osc.start(t)
      osc.stop(t + len)
    }
    const noise = (hz: number, len: number, gain: number, delay = 0) => {
      const src = ctx.createBufferSource(),
        t = now + delay,
        filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(hz, t)
      filter.frequency.exponentialRampToValueAtTime(hz * 0.13, t + len)
      src.buffer = this.buffer!
      src.connect(filter)
      envelope(filter, t, len, gain)
      src.start(t, Math.random() * 0.14)
      src.stop(t + len)
    }
    switch (name) {
      case 'surge':
        noise(4800, 0.33, 0.97)
        tone(208, 41, 0.28, 0.81, 0, 'triangle')
        break
      case 'vector':
        noise(6800, 0.18, 0.75)
        tone(363, 83, 0.17, 0.51, 0, 'triangle')
        break
      case 'prism':
        noise(7100, 0.62, 1.1)
        noise(1400, 0.8, 0.73, 0.09)
        tone(181, 23, 0.61, 0.95)
        tone(1120, 290, 0.4, 0.22)
        break
      case 'spark':
        noise(5200, 0.18, 0.54)
        tone(560, 119, 0.115, 0.47)
        break
      case 'ice':
        noise(2200, 0.19, 0.55)
        tone(710, 143, 0.12, 0.41)
        break
      case 'comet':
        noise(5400, 0.28, 0.79)
        tone(311, 64, 0.21, 0.62)
        break
      case 'edge':
        noise(1290, 0.21, 0.48)
        tone(408, 103, 0.17, 0.09)
        break
      case 'reload':
        noise(3200, 0.26, 0.36)
        noise(4700, 0.22, 0.47, 0.61)
        tone(420, 116, 0.11, 0.24, 0.72, 'triangle')
        break
      case 'scope':
        tone(1470, 460, 0.11, 0.15)
        noise(5300, 0.08, 0.19)
        break
      case 'step':
        noise(640 + Math.random() * 390, 0.22, 0.47)
        tone(108, 38, 0.14, 0.12)
        break
      case 'hit':
        tone(1260, 720, 0.09, 0.29)
        tone(1920, 1510, 0.075, 0.21)
        break
      case 'damage':
        noise(920, 0.38, 0.83)
        tone(128, 42, 0.22, 0.34)
        break
      case 'kill':
        tone(660, 1200, 0.16, 0.31)
        tone(1560, 1760, 0.22, 0.29, 0.063)
        break
      case 'plant':
      case 'defuse':
        for (let i = 0; i < 6; i++)
          tone(name === 'plant' ? 660 + i * 125 : 1370 - i * 110, 800, 0.16, 0.24, i * 0.21)
        break
      case 'beep':
        tone(1140, 1140, 0.24, 0.33)
        break
      case 'explode':
        noise(6800, 1.75, 1.47)
        tone(120, 21, 1.64, 1.5)
        noise(580, 1.64, 1.4, 0.18)
        break
      case 'pickup':
      case 'start':
        tone(440, 720, 0.15, 0.16)
        tone(880, 920, 0.21, 0.15, 0.095)
        break
      case 'swap':
        noise(2500, 0.155, 0.25)
        break
    }
  }
  dispose() {
    void this.ctx?.close()
  }
}

import { dist } from './arena'
import { angle, face, type Actor } from './actors'
import type { Effect } from './simulation'
import type { Weapon } from './gear'

// Layered envelopes share one locally generated white-noise buffer.
const shots: Record<Exclude<Weapon, 'knife'>, [number, number, number, number]> = {
  ak: [137, 0.32, 1680, 0.73],
  m4: [193, 0.19, 2980, 0.56],
  awp: [78, 0.72, 940, 0.99],
  usp: [318, 0.13, 1180, 0.42],
  glock: [229, 0.176, 3860, 0.47],
  eagle: [114, 0.35, 2380, 0.66]
}
export class Sound {
  context?: AudioContext
  private noise?: AudioBuffer
  private out?: GainNode
  volume = 0.58
  enable() {
    if (!window.AudioContext) return
    if (!this.context) {
      const c = (this.context = new AudioContext())
      this.noise = c.createBuffer(1, c.sampleRate, c.sampleRate)
      const data = this.noise.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
      this.out = c.createGain()
      const limit = c.createDynamicsCompressor()
      limit.threshold.value = -15
      limit.ratio.value = 6
      this.out.connect(limit).connect(c.destination)
    }
    void this.context.resume()
  }
  silence() {
    if (this.context?.state === 'running') void this.context.suspend()
  }
  dispose() {
    void this.context?.close()
  }
  play(e: Extract<Effect, { kind: 'sound' }>, listener: Actor) {
    const c = this.context
    if (!c || !this.out || !this.noise || !this.volume) return
    const { cue: k, pos, local } = e
    const d = dist(pos, listener)
    if (!local && k === 'step' && d > 15) return
    const spatial = !local && !['defuse', 'plant', 'blast'].includes(k)
    const pan = c.createStereoPanner()
    pan.pan.value = spatial ? Math.sin(angle(listener.yaw - face(listener, pos))) * 0.83 : 0
    const level = c.createGain()
    level.gain.value = this.volume * (spatial ? Math.min(0.6, 5 / (d + 3)) : 1)
    pan.connect(level).connect(this.out)
    const tone = (
      start: number,
      end: number,
      len: number,
      gain: number,
      delay = 0,
      type: OscillatorType = 'sine'
    ) => {
      const s = c.createOscillator(),
        v = c.createGain(),
        t = c.currentTime + delay
      s.type = type
      s.frequency.setValueAtTime(start, t)
      s.frequency.exponentialRampToValueAtTime(end, t + len)
      v.gain.setValueAtTime(0.0001, t)
      v.gain.exponentialRampToValueAtTime(gain, t + 0.005)
      v.gain.exponentialRampToValueAtTime(0.0001, t + len)
      s.connect(v).connect(pan)
      s.start(t)
      s.stop(t + len + 0.01)
    }
    const noise = (freq: number, len: number, gain: number, delay = 0) => {
      const s = c.createBufferSource(),
        v = c.createGain(),
        f = c.createBiquadFilter(),
        t = c.currentTime + delay
      s.buffer = this.noise!
      s.loop = true
      f.type = 'lowpass'
      f.frequency.setValueAtTime(freq, t)
      f.frequency.exponentialRampToValueAtTime(Math.max(50, freq * 0.18), t + len)
      v.gain.setValueAtTime(gain, t)
      v.gain.exponentialRampToValueAtTime(0.0001, t + len)
      s.connect(f).connect(v).connect(pan)
      s.start(t, Math.random() * 0.5)
      s.stop(t + len + 0.01)
    }
    switch (k) {
      case 'step':
      case 'jump':
        noise(660 + Math.random() * 360, 0.19, k === 'jump' ? 0.4 : 0.21)
        tone(99, 39, 0.12, 0.07)
        break
      case 'knife':
        noise(3300, 0.27, 0.52)
        tone(615, 81, 0.19, 0.12)
        break
      case 'reload':
        for (const w of [0, 0.16, 0.83, 1.11, 1.24]) {
          noise(4800, 0.114, 0.31, w)
          tone(702, 168, 0.072, 0.071, w, 'triangle')
        }
        break
      case 'zoom':
      case 'pickup':
      case 'swap':
        noise(3800, 0.079, 0.23)
        tone(k === 'zoom' ? 1240 : 780, 350, 0.112, 0.083, 0.021, 'triangle')
        break
      case 'hit':
        tone(1260, 616, 0.109, 0.2)
        noise(6700, 0.084, 0.18)
        break
      case 'kill':
        tone(920, 640, 0.18, 0.18)
        tone(1350, 1580, 0.23, 0.21, 0.059)
        break
      case 'beep':
        tone(1420, 1380, 0.159, 0.26)
        break
      case 'plant':
      case 'defuse':
        ;[0, 1, 2].forEach((i) => tone(590 + (k === 'plant' ? 2 - i : i) * 322, 830, 0.22, 0.24, i * 0.102))
        break
      case 'blast':
        noise(1870, 2.7, 1.54)
        tone(148, 21, 2.06, 0.92)
        noise(341, 3.5, 1.8, 0.12)
        break
      case 'win':
      case 'loss':
      case 'start':
        ;(k === 'win' ? [440, 554, 660, 880] : k === 'loss' ? [380, 332, 221] : [520, 780]).forEach((n, i) =>
          tone(n, n, 0.45, 0.107, 0.137 * i, 'triangle')
        )
        break
      default: {
        const [f, len, filter, amp] = shots[k]
        noise(filter * 2.14, len, amp * 1.84)
        noise(filter * 0.43, len * 1.6, amp * 1.13, 0.027)
        tone(f * 1.51, f * 0.28, len, amp * 0.72, 0, 'triangle')
        tone(f * 0.8, 38, len * 1.2, amp * 0.39)
        noise(6300, 0.072, amp * 0.37, 0.043)
      }
    }
  }
}

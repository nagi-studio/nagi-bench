let ctx: AudioContext
export function unlock() {
  ctx ??= new AudioContext()
  void ctx.resume()
}
const tones: Record<string, number[]> = {
  step: [86, 0.09, 0.8],
  reload: [750, 0.12, 0.7],
  zoom: [1150, 0.07, 0.45],
  hit: [510, 0.07, 0.12],
  kill: [1320, 0.18, 0],
  plant: [780, 0.32, 0.2],
  disarm: [1630, 0.55, 0.1],
  boom: [69, 2, 1],
  beep: [1130, 0.09, 0],
}
export function sound(name: string | number, gain = 1) {
  if (!ctx) return
  const [freq, len, noise] =
    typeof name === 'number'
      ? [name, name === 75 ? 0.65 : 0.12 + 12 / name, 0.8]
      : tones[name]
  const n = Math.floor(ctx.sampleRate * len),
    buffer = ctx.createBuffer(1, n, ctx.sampleRate),
    a = buffer.getChannelData(0)
  let phase = 0,
    s = 0
  for (let i = 0; i < n; i++) {
    const t = i / n
    phase += (6.283 * freq * (1 - 0.65 * t)) / ctx.sampleRate
    s = s * 0.62 + Math.random() - 0.5
    a[i] =
      gain *
      0.43 *
      Math.exp(-5 * t) *
      (noise * s + (1 - noise * 0.78) * Math.sin(phase))
  }
  const src = ctx.createBufferSource()
  src.buffer = buffer
  src.connect(ctx.destination)
  src.start()
}

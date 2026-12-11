import { blocks, sites, SITE_RADIUS, rampSections } from '../game/arena'
import type { Simulation } from '../game/simulation'

const size = 500
const x = (n: number) => size / 2 + n * 6.045
const z = (n: number) => size / 2 + n * 6.045
function backdrop() {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  g.fillStyle = 'rgba(158,191,211,.11)'
  for (let i = 0; i < 500; i += 42) {
    g.fillRect(i, 0, 1.4, 500)
    g.fillRect(0, i, 500, 1.4)
  }
  const map = document.createElement('canvas')
  map.width = map.height = size
  const a = map.getContext('2d')!
  function rect(b: { x0: number; x1: number; z0: number; z1: number }) {
    a.fillRect(x(b.x0), z(b.z0), x(b.x1) - x(b.x0), z(b.z1) - z(b.z0))
  }
  a.fillStyle = '#85929a'
  rect({ x0: -31, x1: 31, z0: -28, z1: 28 })
  a.globalCompositeOperation = 'destination-out'
  for (const b of blocks) if (b.kind === 'house') rect(b)
  a.globalCompositeOperation = 'source-atop'
  a.fillStyle = '#5d7584'
  for (const r of rampSections) rect(r)
  for (const b of blocks) {
    if (b.kind === 'roof') {
      a.fillStyle = '#657880'
      rect(b)
    } else if (b.kind !== 'arch' && b.kind !== 'house') {
      a.fillStyle = '#404d54'
      rect(b)
    }
  }
  g.shadowColor = 'rgba(196,220,233,.6)'
  g.shadowBlur = 3
  g.drawImage(map, 0, 0)
  g.shadowBlur = 0
  for (const [k, s] of Object.entries(sites)) {
    const r = SITE_RADIUS * 6.3
    g.fillStyle = 'rgba(254,182,61,.45)'
    g.strokeStyle = '#ffd77d'
    g.lineWidth = 2
    g.fillRect(x(s.x) - r, z(s.z) - r, r * 2, r * 2)
    g.strokeRect(x(s.x) - r, z(s.z) - r, r * 2, r * 2)
    g.font = '900 43px Arial,"Liberation Sans","DejaVu Sans",sans-serif'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillStyle = '#ffdb69'
    g.lineWidth = 5
    g.strokeStyle = '#604727'
    g.strokeText(k, x(s.x), z(s.z) + 3)
    g.fillText(k, x(s.x), z(s.z) + 3)
  }
  return c
}
export function radar(canvas: HTMLCanvasElement) {
  const base = backdrop(),
    g = canvas.getContext('2d')!
  canvas.width = canvas.height = size
  return (sim: Simulation) => {
    g.clearRect(0, 0, size, size)
    g.drawImage(base, 0, 0)
    const me = sim.player,
      b = sim.bomb
    for (const a of [...sim.actors.filter((t) => t !== me), me]) {
      if (!a.alive || (!a.seen && a.team !== me.team)) continue
      const self = a === me
      g.save()
      g.translate(x(a.x), z(a.z))
      g.rotate(-a.yaw)
      if (self) {
        const glow = g.createRadialGradient(0, 0, 6, 0, 0, 106)
        glow.addColorStop(0, 'rgba(121,255,233,.61)')
        glow.addColorStop(1, 'rgba(121,255,233,0)')
        g.fillStyle = glow
        g.beginPath()
        g.moveTo(0, 0)
        g.arc(0, 0, 106, -2.51, -0.63)
        g.fill()
      }
      g.lineWidth = 4
      g.strokeStyle = '#15232b'
      g.fillStyle = self ? '#edfff8' : a.team === me.team ? '#53eada' : '#ff5a57'
      g.beginPath()
      if (self) {
        g.moveTo(0, -21)
        g.lineTo(16, 14)
        g.lineTo(0, 9)
        g.lineTo(-16, 14)
        g.closePath()
      } else {
        g.arc(0, 0, 10, 0, 2 * Math.PI)
      }
      g.stroke()
      g.fill()
      g.restore()
    }
    if (b.state === 'exploded' || b.state === 'safe') return
    const at = sim.pos
    g.save()
    g.translate(x(at.x) + (b.state === 'held' ? 15 : 0), z(at.z) - (b.state === 'held' ? 11 : 0))
    g.fillStyle = b.state === 'planted' ? '#ff6756' : '#ffc348'
    g.strokeStyle = '#3e2910'
    g.lineWidth = 3.4
    g.fillRect(-9, -10, 18, 20)
    g.strokeRect(-9, -10, 18, 20)
    g.fillStyle = '#4c3516'
    g.fillRect(-5, -5, 10, 4)
    g.restore()
  }
}

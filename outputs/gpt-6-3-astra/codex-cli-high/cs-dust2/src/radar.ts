import { blocks, boxes, gates, sites } from './map.ts'
import type { Game } from './game.ts'

export function radar(el: HTMLCanvasElement, game: Game) {
  const ctx = el.getContext('2d')!,
    a = game.me
  ctx.save()
  ctx.clearRect(0, 0, 400, 400)
  ctx.translate(200, 200)
  const circle = (x: number, z: number, r: number, color: string) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, z, r, 0, Math.PI * 2)
    ctx.fill()
  }
  circle(0, 0, 195, 'rgba(14,23,32,.86)')
  ctx.lineWidth = 2
  ctx.strokeStyle = '#ffffff98'
  ctx.stroke()
  ctx.clip()
  ctx.strokeStyle = '#ffffff0d'
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath()
    ctx.moveTo(i * 32, -200)
    ctx.lineTo(i * 32, 200)
    ctx.moveTo(-200, i * 32)
    ctx.lineTo(200, i * 32)
    ctx.stroke()
  }
  for (let i = 0; i < 72; i++) {
    ctx.fillStyle = i % 9 === 0 ? '#ffca55' : '#eef6ff75'
    ctx.fillRect(-1, 181 + (i % 9 ? 5 : 0), 2, i % 9 ? 5 : 10)
    ctx.rotate(Math.PI / 36)
  }
  ctx.textAlign = 'center'
  ctx.fillStyle = 'white'
  ctx.font = 'bold 21px Arial'
  ctx.fillText('N', 0, -153)
  ctx.scale(4.17, 4.17)
  ctx.fillStyle = '#84919a'
  ctx.fillRect(-34, -31, 68, 62)
  for (const b of blocks) {
    if (b.low > 0 || b.x1 < -34 || b.x2 > 34 || b.z1 < -31 || b.z2 > 31) continue
    ctx.fillStyle = '#232d36'
    ctx.fillRect(b.x1, b.z1, b.x2 - b.x1, b.z2 - b.z1)
  }
  ctx.lineWidth = 0.39
  ctx.strokeStyle = '#dfe8ee'
  ctx.strokeRect(-34, -31, 68, 62)
  for (const b of boxes)
    if (!b.low) {
      ctx.fillStyle = '#454f54'
      ctx.fillRect(b.x1, b.z1, b.x2 - b.x1, b.z2 - b.z1)
    }
  for (const { r, z, depth } of gates)
    for (const s of [-1, 1]) {
      ctx.strokeStyle = '#283443'
      ctx.lineWidth = 0.7
      ctx.beginPath()
      ctx.moveTo(s * r, z)
      ctx.lineTo(s * (r - 0.93), z + depth)
      ctx.stroke()
    }
  for (const p of sites) {
    circle(p.x, p.z, 5.36, '#744b22dc')
    ctx.font = 'bold 8px Arial'
    ctx.fillStyle = '#ffd36a'
    ctx.fillText(p.name, p.x, p.z + 2.8)
  }
  const seen = game.spotted
  ctx.save()
  ctx.translate(a.x, a.z)
  ctx.rotate(a.yaw)
  const light = ctx.createRadialGradient(0, 0, 1, 0, 0, 18)
  light.addColorStop(0, '#fffbd3aa')
  light.addColorStop(1, '#fffbd300')
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.arc(0, 0, 18, -2.31, -0.83)
  ctx.fillStyle = light
  ctx.fill()
  ctx.restore()
  for (const p of game.players)
    if (p.hp && p !== a && (p.side === a.side || seen.has(p.id))) {
      circle(p.x, p.z, 1.73, '#1b2026')
      circle(p.x, p.z, 1.24, p.side !== a.side ? '#ff5146' : a.side === 'T' ? '#ffc451' : '#63c6ff')
    }
  if (a.hp) {
    ctx.save()
    ctx.translate(a.x, a.z)
    ctx.rotate(a.yaw)
    ctx.fillStyle = '#fff'
    ctx.beginPath()
    ctx.moveTo(0, -3.1)
    ctx.lineTo(2.4, 2.62)
    ctx.lineTo(0, 1.66)
    ctx.lineTo(-2.4, 2.62)
    ctx.closePath()
    ctx.lineWidth = 0.68
    ctx.strokeStyle = '#101519'
    ctx.stroke()
    ctx.fill()
    ctx.restore()
  }
  if (game.carrier === a.id) {
    ctx.lineWidth = 0.5
    ctx.strokeStyle = '#ffd154'
    ctx.beginPath()
    ctx.arc(a.x, a.z, 3.6, 0, Math.PI * 2)
    ctx.stroke()
  } else {
    const { x, z } = game.bomb
    ctx.fillStyle = game.planted ? '#ff3636' : '#ffe479'
    ctx.fillRect(x - 1.5, z - 1.5, 3, 3)
    ctx.lineWidth = 0.5
    ctx.strokeStyle = '#48220a'
    ctx.strokeRect(x - 1.5, z - 1.5, 3, 3)
  }
  ctx.restore()
}

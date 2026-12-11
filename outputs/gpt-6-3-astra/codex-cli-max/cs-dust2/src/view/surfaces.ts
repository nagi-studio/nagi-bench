import * as T from 'three'
import { canvasMap, flatMaterial, random } from './shapes'
const rng = random(89)
function grain(c: CanvasRenderingContext2D, level: number) {
  const { width: w, height: h } = c.canvas
  const im = c.getImageData(0, 0, w, h),
    d = im.data
  for (let i = 0; i < d.length; i += 4) {
    const l = (rng() + rng() - 1) * level
    d[i] += l
    d[i + 1] += l
    d[i + 2] += l
  }
  c.putImageData(im, 0, 0)
}
export function surfaces() {
  const wall = canvasMap(
    512,
    512,
    (c) => {
      c.fillStyle = '#f5f3ed'
      c.fillRect(0, 0, 512, 512)
      for (let i = 0; i < 1300; i++) {
        const x = rng() * 512,
          y = rng() * 512,
          w = rng() ** 3 * 80 + 2
        c.fillStyle = i % 2 ? 'rgba(163,125,97,.051)' : 'rgba(255,255,255,.35)'
        c.beginPath()
        for (let j = 0; j < 8; j++) {
          const a = (j * Math.PI) / 4,
            r = w * (0.23 + rng() * 0.48)
          c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.64)
        }
        c.fill()
      }
      for (let i = 0; i < 950; i++) {
        const x = rng() * 512,
          y = rng() * 512
        c.fillStyle = 'rgba(129,88,61,.16)'
        c.fillRect(x, y, rng() * 3 + 1, rng() * 2 + 0.5)
      }
      grain(c, 13)
    },
    true
  )
  const plaster = (color: number) => new T.MeshLambertMaterial({ map: wall, color })
  const ground = canvasMap(
    1024,
    1024,
    (c) => {
      c.fillStyle = '#ba9372'
      c.fillRect(0, 0, 1024, 1024)
      for (let j = 0; j < 10; j++) {
        const y = j * 102.4
        for (let i = -1; i < 6; i++) {
          const x = ((i + (j % 2) * 0.5) * 1024) / 6
          const v = Math.floor(rng() * 13)
          c.fillStyle = 'rgb(' + (226 + v) + ',' + (194 + v) + ',' + (153 + v) + ')'
          c.beginPath()
          c.moveTo(x + 1, y + 2 + rng() * 3)
          c.lineTo(x + 4, y + 1)
          c.lineTo(x + 163, y + 0.5)
          c.lineTo(x + 170, y + 2)
          c.lineTo(x + 170, y + 101)
          c.lineTo(x + 3, y + 102)
          c.lineTo(x + 1, y + 97)
          c.fill()
          c.fillStyle = 'rgba(255,239,189,.46)'
          c.fillRect(x + 3, y + 2, 164, 2)
        }
      }
      for (let i = 0; i < 4500; i++) {
        const x = rng() * 1024,
          y = rng() * 1024,
          w = rng() ** 5 * 110 + 1
        c.fillStyle = i % 2 ? 'rgba(151,96,65,.043)' : 'rgba(255,231,189,.134)'
        c.beginPath()
        c.ellipse(x, y, w, w * 0.48, rng() * 0.8, 0, 7)
        c.fill()
      }
      for (let i = 0; i < 4400; i++) {
        const x = rng() * 1024,
          y = rng() * 1024
        c.fillStyle = 'rgba(128,91,51,.26)'
        c.fillRect(x, y, rng() * 4, rng() * 2)
      }
      grain(c, 17)
    },
    true
  )
  const board = canvasMap(
    256,
    256,
    (c) => {
      c.fillStyle = '#e8c097'
      c.fillRect(0, 0, 256, 256)
      for (let i = 0; i < 600; i++) {
        c.fillStyle = rng() > 0.5 ? 'rgba(99,53,18,.12)' : 'rgba(252,220,165,.18)'
        c.fillRect(rng() * 256, rng() * 256, rng() * 3, rng() ** 2 * 170)
      }
      grain(c, 12)
    },
    true
  )
  const ornament = canvasMap(
    256,
    256,
    (c) => {
      c.fillStyle = '#136573'
      c.fillRect(0, 0, 256, 256)
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++) {
          c.save()
          c.translate(i * 128, j * 128)
          c.lineWidth = 6
          c.strokeStyle = '#efce86'
          for (let k = 0; k < 2; k++) {
            c.rotate(Math.PI / 4)
            c.strokeRect(-42, -42, 84, 84)
          }
          c.fillStyle = '#59b3af'
          c.fillRect(-23, -23, 46, 46)
          c.restore()
        }
    },
    true
  )
  const grime = flatMaterial(
    canvasMap(8, 128, (c) => {
      const f = c.createLinearGradient(0, 0, 0, 128)
      f.addColorStop(0, 'rgba(65,33,19,0)')
      f.addColorStop(0.85, 'rgba(68,35,22,.2)')
      f.addColorStop(1, 'rgba(70,35,22,.46)')
      c.fillStyle = f
      c.fillRect(0, 0, 8, 128)
    }),
    true
  )
  return {
    walls: [0xf0c695, 0xe1a677, 0xffe0b1, 0xeeb481].map(plaster),
    trim: plaster(0xffe3bb),
    blue: plaster(0x4599a7),
    teal: plaster(0x246e80),
    road: new T.MeshLambertMaterial({ map: ground }),
    grime,
    wood: [0xc08350, 0xa56943, 0xc99260, 0x925139, 0xe5ad6f].map(
      (color) => new T.MeshLambertMaterial({ map: board, color })
    ),
    tile: new T.MeshLambertMaterial({ map: ornament })
  }
}
export function spray(letter: 'A' | 'B', arrow: number) {
  return flatMaterial(
    canvasMap(512, 512, (c) => {
      c.translate(256, 256)
      c.rotate((letter === 'A' ? 1 : -1) * 0.06)
      c.fillStyle = c.strokeStyle = letter === 'A' ? '#c4371c' : '#b93c24'
      c.lineJoin = 'round'
      c.lineCap = 'square'
      c.lineWidth = 32
      c.beginPath()
      if (letter === 'A') {
        c.moveTo(-102, 68)
        c.lineTo(-2, -181)
        c.lineTo(105, 65)
        c.moveTo(-84, -6)
        c.lineTo(82, -18)
      } else {
        c.moveTo(-79, 69)
        c.lineTo(-74, -162)
        c.bezierCurveTo(134, -214, 112, -65, -35, -54)
        c.bezierCurveTo(149, -80, 156, 56, -78, 68)
      }
      c.stroke()
      if (arrow) {
        c.scale(arrow, 1)
        c.lineWidth = 28
        c.beginPath()
        c.moveTo(-156, 160)
        c.lineTo(153, 147)
        c.lineTo(70, 100)
        c.moveTo(153, 147)
        c.lineTo(85, 207)
        c.stroke()
      }
      c.resetTransform()
      for (let i = 0; i < 3500; i++) c.clearRect(rng() * 512, rng() * 512, rng() * 4, rng() * 2)
    })
  )
}

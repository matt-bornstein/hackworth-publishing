import { MeshStandardMaterial, RepeatWrapping } from 'three'
import { canvasMap, material, random } from '../../../world/workshop'
import { stock } from '../materials'

export type Paper = 'night' | 'day' | 'parents' | 'passage' | 'bath' | 'memory'
type Brush = CanvasRenderingContext2D
const tau = 2 * Math.PI

function willow(c: Brush, x: number, y: number, angle: number, scale: number, colour: string) {
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.scale(scale, scale)
  c.fillStyle = colour
  c.beginPath()
  c.moveTo(0, 0)
  c.bezierCurveTo(-11, -18, -13, -51, 13, -72)
  c.bezierCurveTo(21, -47, 29, -28, 0, 0)
  c.fill()
  c.strokeStyle = '#f0dbab85'
  c.lineWidth = 1.24
  c.beginPath()
  c.moveTo(.5, 1)
  c.quadraticCurveTo(10, -25, 12, -69)
  for (let j = 1; j <= 4; ++j) {
    c.moveTo(1.2 * j + 4, -10 * j)
    c.lineTo(-8 + j * 2, -13 * j - 4)
    c.moveTo(1.2 * j + 4, -10 * j)
    c.lineTo(18, -13 * j - 8)
  }
  c.stroke()
  c.restore()
}

function swallow(c: Brush, x: number, y: number, side: number) {
  c.save()
  c.translate(x, y)
  c.scale(side, 1)
  c.rotate(-.23)
  c.fillStyle = '#263f4d'
  c.beginPath()
  c.moveTo(-66, 43)
  c.quadraticCurveTo(-42, 19, -37, 5)
  c.bezierCurveTo(-53, -29, -39, -58, 2, -87)
  c.quadraticCurveTo(-23, -57, 4, -17)
  c.bezierCurveTo(23, -25, 33, -29, 44, -15)
  c.lineTo(58, -11)
  c.lineTo(42, -9)
  c.quadraticCurveTo(42, -3, 23, 5)
  c.bezierCurveTo(15, 41, -7, 54, -38, 63)
  c.quadraticCurveTo(-12, 35, -15, 11)
  c.lineTo(-81, 8)
  c.lineTo(-39, 18)
  c.closePath()
  c.fill()
  c.fillStyle = '#f4d6aa'
  c.beginPath()
  c.moveTo(-32, 4)
  c.quadraticCurveTo(-8, -12, 30, -12)
  c.quadraticCurveTo(15, 11, -32, 4)
  c.fill()
  c.fillStyle = '#b25334'
  c.beginPath()
  c.ellipse(30, -9, 11, 6, -.52, 0, tau)
  c.fill()
  c.fillStyle = '#e8d6ab'
  c.beginPath()
  c.arc(34, -17, 1.9, 0, tau)
  c.fill()
  c.lineWidth = 1.42
  c.strokeStyle = '#d9cbae7c'
  for (let i = 0; i < 4; ++i) {
    c.beginPath()
    c.moveTo(-33 + i * 7, 1 - i * 3)
    c.quadraticCurveTo(-48 + i * 6, -30, -9 - i * 2, -75 + i * 10)
    c.moveTo(20 - i * 7, 6)
    c.quadraticCurveTo(15 - i * 5, 37, -32 + i * 5, 59 - i * 6)
    c.stroke()
  }
  c.restore()
}

function flower(c: Brush, x: number, y: number, bud: string) {
  c.save()
  c.translate(x, y)
  for (let j = 0; j < 8; ++j) {
    c.rotate(tau / 8)
    c.fillStyle = bud
    c.beginPath()
    c.ellipse(0, 12, 5, 13, .2, 0, tau)
    c.fill()
    c.fillStyle = '#fff6d695'
    c.beginPath()
    c.ellipse(0, 10, 1.7, 7, .1, 0, tau)
    c.fill()
  }
  c.fillStyle = '#b68846'
  c.beginPath()
  c.arc(0, 0, 7, 0, tau)
  c.fill()
  c.restore()
}

const colours: Record<Paper, string[]> = {
  night:   ['#d6d8c3', '#819986', '#486e71', '#b76849'],
  day:     ['#ebd8af', '#9a9a6c', '#688074', '#9d5260'],
  parents: ['#d4bfa5', '#996956', '#876048', '#ebd6af'],
  passage: ['#9daca3', '#627577', '#486260', '#bf955e'],
  bath:    ['#e5e0cc', '#b9c7c1', '#8bafaa', '#f6eed4'],
  memory:  ['#938596', '#675e78', '#36334d', '#cabcad'],
}

/** A half-drop block print. Repeat the edge-crossing cuts whole on the
 * adjoining strip so the stems continue around doorways and above them. */
function print(c: Brush, paper: Paper) {
  const [ground, sage, dark, bud] = colours[paper]
  const rng = random(1903)
  c.fillStyle = ground
  c.fillRect(0, 0, 768, 768)
  for (let i = -1; i <= 3; ++i) {
    for (let j = -1; j <= 2; ++j) {
      c.save()
      c.translate(i * 384, j * 384 + (i % 2) * 192)
      for (const k of [-1, 1]) {
        c.save()
        c.scale(k, 1)
        c.strokeStyle = sage
        c.lineWidth = 3.2
        c.beginPath()
        c.moveTo(0, -5)
        c.bezierCurveTo(52, -46, 182, -35, 176, -127)
        c.bezierCurveTo(171, -212, 37, -171, 74, -105)
        c.bezierCurveTo(101, -56, 146, -98, 125, -122)
        c.stroke()
        c.lineWidth = 1.6
        c.strokeStyle = dark
        c.beginPath()
        c.moveTo(114, -52)
        c.bezierCurveTo(65, -38, 15, -65, 3, -128)
        c.quadraticCurveTo(-3, -204, 62, -231)
        c.stroke()
        for (const [x, y, a, scale] of [[48, -32, 1.89, .89], [69, -47, -.97, .68],
          [13, -91, .58, .87], [119, -184, -.63, .73], [159, -156, .072, .718], [65, -119, .026, .55]]) {
          willow(c, x, y, a, scale, x < 54 ? dark : sage)
        }
        flower(c, 119, -122, bud)
        c.restore()
      }
      if (paper === 'night' || paper === 'day') swallow(c, 0, -276, i % 2 ? 1 : -1)
      else flower(c, 0, -255, bud)
      flower(c, 0, -4, bud)
      c.restore()
    }
  }
  for (let i = 0; i < 16400; i++) {
    c.fillStyle = i % 2 ? '#4827090f' : '#fffde119'
    c.fillRect(rng() * 768, rng() * 768, .45 + rng(), .91 + rng() * 3.6)
  }
}

export function wallpaper(paper: Paper) {
  return material(`No. 14 · block print ${paper}`, () => {
    const map = canvasMap(768, 768, c => print(c, paper))
    map.name = `Woodblock · ${paper}`
    map.wrapS = map.wrapT = RepeatWrapping
    map.repeat.setScalar(paper === 'night' || paper === 'day' ? 1.27 : 1.61)
    const { normalMap, roughnessMap, aoMap } = stock('plaster', 0xffffff, 1.18)
    return new MeshStandardMaterial({
      name: `wallpaper · ${paper}`, map, normalMap, roughnessMap, aoMap, roughness: .86, vertexColors: true,
    })
  }) as MeshStandardMaterial
}

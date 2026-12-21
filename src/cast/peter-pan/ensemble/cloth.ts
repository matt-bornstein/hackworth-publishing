import { RepeatWrapping, SRGBColorSpace, type DataTexture } from 'three'
import { byte, field, plate, seed } from '../../amontillado/dermis/plate'
import { bell, colour, ease, fade, mix, Piece, tau, type Print } from '../../fitting/pattern'
import type { Shoes } from '../../fitting/shoes'
import { tailor, type Legs, type Suit, type Top } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { finishSuit, needle } from '../company/atelier'
import { layer } from '../leads/motion'
import type { Sitter } from './studies'

const { abs, sin, cos, PI, floor, max } = Math
type Bolt = 'chalk stripe' | 'windowpane' | 'herringbone' | 'hopsack' | 'salt duck'
type Stock = Bolt | 'cloth' | 'satin' | 'damask'
const yardage = new Map<Bolt, DataTexture>()

// The charts cut by Piece represent 1.2 m. This repeat is 96 mm, with
// 12 mm chalk stripes, a 24 mm check, and broken herringbone ribs. Use
// the common micro-normal for the yarn twist under the woven pigment.
function bolt(stock: Bolt) {
  const previous = yardage.get(stock)
  if (previous) return previous.clone()
  const random = seed(198), noise = field(random)
  const n = 512, data = new Uint8Array(n * n * 4)
  const slub = Float32Array.from({ length: n }, () => random() - .5)
  const line = (u: number) => abs(u - Math.round(u))
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = 4 * (y * n + x), u = x / n, v = y / n, a = u * tau, b = v * tau
    const cloud = noise(u, v, 9) + .49 * noise(u, v, 37), twist = .25 * cos(17 * a + 5 * b)
    const warp = sin(89 * a + twist), weft = cos(89 * b + .31 * sin(6 * a))
    const rib = sin(32 * (a + b) + .74 * cloud), grit = random() - .5
    let value = .903 + .044 * cloud + .087 * grit + .062 * (slub[x] + slub[y])
    let warm = .01
    switch (stock) {
      case 'chalk stripe': {
        const chalk = line(8 * u + .006 * cloud)
        value += .042 * (warp + weft) - .107 * ease(.031, .052, chalk) + .084 * bell(chalk, .147, .018)
        break
      }
      case 'windowpane': {
        const check = (z: number) => .21 * bell(line(4 * z), 0, .034) + .09 * bell(line(4 * z), .117, .014)
        value += .038 * (warp + weft) + .031 * rib - check(u) - check(v)
        warm += .051 * (cos(4 * a) + cos(4 * b))
        break
      }
      case 'herringbone': {
        const zigzag = line(8 * u) * tau * 4
        value += .044 * (warp + weft) + .074 * cos(zigzag + 32 * b) + .04 * sin(8 * a)
        break
      }
      case 'hopsack': {
        const over = (floor(128 * u) + floor(128 * v)) % 2
        value += .106 * (over ? warp : weft) + .037 * cos(128 * (a + b))
        break
      }
      case 'salt duck': {
        const wear = max(0, .34 - noise(u, v, 31, 4)) * (.48 + .92 * grit)
        value += .06 * (warp + weft) - .27 * wear + .091 * cloud
        warm -= .084 * wear
        break
      }
    }
    data.set([byte(value + warm), byte(value), byte(value - warm), 255], i)
  }
  const map = plate('Barrie · ' + stock, data, n)
  map.wrapS = map.wrapT = RepeatWrapping
  map.repeat.setScalar(12.5)
  map.colorSpace = SRGBColorSpace
  yardage.set(stock, map)
  return map.clone()
}

type Pattern = Omit<Top, 'arm' | 'frame'> & {
  stock: Stock
  trousers: Print
  trouserStock?: Bolt
  boot?: Legs['boot']
  crease?: number
  legRelief?: Legs['relief']
  shoes: [last: Shoes['last'], upper: number, edge: number, size?: number, wear?: number]
}

// The seam is turned in first. Each little run of topstitching then
// dives below the fold and comes out again. Even the thread at the back
// of the sleeve shares the elbow correction with the surrounding cloth.
function stitching(s: Suit) {
  const { top, body, hem } = s
  const thread = new Piece()
  const material = colour(top.dye, 1.9, .47), edge = fade(material, 1.43)
  for (const { side, at } of s.arms) {
    const seam = (t: number) => side * (2.67 + .34 * sin(PI * t))
    const wool = colour(top.sleeve ?? top.dye, PI, .54, side)
    thread.cord(fade(wool, .62), 1.64, t => at(seam(t), mix(.157, .986, t), .91), 49)
    needle(thread, fade(wool, 1.46), 71, (u, rise, x) =>
      at(seam(u) + .05 + x * .012, mix(.174, .949, u), 1.3 + rise))
    const cap = (t: number) => .218 + .067 * sin(t * tau)
    thread.cord(fade(wool, .62), 1.64, t => at(tau * t, cap(t), 1.21), 40)
  }
  const n = top.fall ? 128 : 80
  thread.cord(fade(material, .73), 1.86, t => body(tau * t, hem + .013, .98), n)
  needle(thread, edge, n * 2, (u, lift, k) => body(tau * u, hem + .021 + .0015 * k, .76 + lift))
  for (const k of [-1, 1]) {
    const line = (u: number, lift = 0) =>
      body(k * (2.37 - .17 * sin(PI * u)), mix(hem, .871, u), lift)
    thread.cord(fade(material, .61), 1.47, t => line(t, 1), n)
    needle(thread, edge, n, (u, lift) => line(u, lift + 1.67))
  }
  layer(s.f, 'Back seams and pick stitches', thread, 'cloth', 'coat', .71, false)
}

export function sew(f: PortraitFit, sitter: Sitter, pattern: Pattern, dress: (s: Suit) => void) {
  const [seat, waist, ribs, depth, back, calf] = sitter.frame
  const [ankle, knee, thigh] = sitter.leg
  const [last, upper, edge, size, mud] = pattern.shoes
  const skirt = !!pattern.fall
  const suit = tailor(f, {
    ...pattern, arm: sitter.arm,
    frame: [
      [seat, .65 * depth + .216 * seat, back * (skirt ? 1.15 : 1.02)],
      [waist, .35 * depth + .475 * waist, .86 * back + .052 * waist],
      [ribs, depth, back],
      [sitter.body[1] + (skirt ? 8 : 4), depth * (skirt ? .74 : .82), back * .91],
    ],
  }, {
    dye: pattern.trousers, width: [ankle, calf, knee, thigh], boot: pattern.boot,
    relief: pattern.legRelief, crease: pattern.crease, ripple: pattern.crumple,
  }, { last, upper, edge, sole: 0x281f21, size, mud })
  dress(suit)
  stitching(suit)
  const { stock, trouserStock } = pattern
  const plain = stock === 'satin' || stock === 'damask' || stock === 'cloth'
  finishSuit(suit, plain ? stock : 'cloth', stock === 'salt duck' ? .92 : .58)
  if (!plain) f.fabric.material.map = bolt(stock)
  if (trouserStock) f.trim.material.map = bolt(trouserStock)
}

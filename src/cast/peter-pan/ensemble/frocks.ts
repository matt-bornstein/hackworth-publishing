import { bell, blend, fade, mix, Piece, sides, tau, v, type Dye } from '../../fitting/pattern'
import { band, button, cuffs, inset, knotted, piping, placket, revers, roll, welt, type Edge } from '../../fitting/seams'
import type { Suit } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { bead, braid, brass, fasten, milk, needle, pewter } from '../company/atelier'
import { layer } from '../leads/motion'
import { sew } from './cloth'
import type { Sitter } from './studies'

const { cos, sin, PI } = Math
const ink = 0x292534, pearl = 0xf4dfb7
const puff = (lift: number) => (a: number, t: number, side: number) =>
  (lift + 4.2 * cos(9 * a - t * 3 * side)) * bell(t, .282, .089) + 2.3 * sin(a * 8) * bell(t, .802, .075)

// A full sweep of scalloped drapery. The lower edge is free of the skirt;
// its little turned lining, cord and tucks share both legs' skin weights.
function flounce(s: Suit, h: number, drop: number, dye: Dye, edge: Dye, repeats: number) {
  const piece = new Piece()
  const pin = (u: number, t: number, lift = 0) => {
    const a = u * tau, gathering = cos(repeats * a + .83 * sin(6 * a))
    const pleat = cos(2 * repeats * a - t * 2 + .46 * cos(4 * a))
    const length = drop * (.93 + .071 * gathering)
    return s.body(a, h - length * t, 3.8 + lift + t * (11 + 3.63 * gathering + 3.1 * pleat))
  }
  const n = 10 * repeats
  piece.patch(n, 12, (u, t) => [pin(u, t), fade(dye, .89 + .082 * cos(n * .2 * tau * u - t * 2))])
  piece.patch(n, 2, (u, t) => [pin(u, 1 - .09 * t, -5 * t), fade(dye, .7)])
  piece.cord(edge, 1.81, u => pin(u, 1), n)
  piece.cord(fade(edge, 1.34), .79, u => pin(u, .858, .49), n, 4)
  needle(piece, edge, n, (u, lift) => pin(u, .12, lift), .57)
  layer(s.f, 'Gathered flounce', piece, 'satin', 'coat', .58, false)
}

// A continuous line of bobbin lace with real openings. The two gimp
// threads interlace by changing depth; return each picot into its seam.
function lace(s: Suit, dye: Dye, n: number, h: (a: number) => number, depth: number, span: number) {
  const piece = new Piece()
  for (const k of sides) {
    piece.cord(fade(dye, 1 + k * .14), .82, t => {
      const a = t * tau
      return s.body(a, h(a) + k * span * sin(n * a), depth + k * 1.09 * cos(n * a))
    }, 12 * n, 5)
  }
  for (let i = 0; i < n; i++) {
    const a = tau * i / n
    piece.cord(dye, .78, t => {
      const x = a + (t - .5) * .72 * tau / n
      return s.body(x, h(x) + span * (1 + .76 * sin(PI * t)), depth - 1.76 * sin(PI * t))
    }, 8, 4)
  }
  layer(s.f, 'Interlaced gimp and picots', piece, 'satin', 'coat', .36, false)
}

// Their caps are both white; the two uniforms differ below them too.
// The outdoor apron is large enough to protect the skirt. The shorter
// parlour cut has a round bib and fluted straps across a dark bodice.
function apron(s: Suit, outdoor: boolean) {
  const cotton = new Piece(), thread = new Piece(), { body, hem } = s
  const dye = outdoor ? 0xd5e2db : 0xf0e9d8, border = outdoor ? 0x46647a : 0xd7cbb6
  const skirt = (u: number, t: number, d = 0) => {
    const w = 2 * u - 1
    const h = mix(hem + (outdoor ? .166 : .31) + (outdoor ? .14 : .41) * w ** 6, .267, t)
    const a = w * (outdoor ? 1.38 : 1.17) * (.88 + .12 * t)
    const gathers = cos(16 * a - .61 * sin(3 * t + a))
    return body(a, h, 9 + d + (1 - t) * 7.6 + (1 - .6 * t) * 4.1 * gathers)
  }
  cotton.patch(54, 63, (u, t) => [skirt(u, t), fade(dye, .944 + .046 * cos(38 * u - 3 * t))])
  for (const k of [0, 1]) {
    cotton.patch(3, 63, (u, t) => [skirt(k, t, -5 * u), fade(dye, .61)])
    cotton.cord(border, 1.67, t => skirt(k, t), 63)
    needle(thread, milk, 132, (t, lift) => skirt(k ? .994 : .006, t, lift), .61)
  }
  cotton.cord(border, 1.85, u => skirt(u, 0), 54)
  for (const t of [.046, .067, .088]) cotton.cord(dye, 2.14, u => skirt(u, t, .55), 54)
  const bib = (u: number, t: number, d = 0) => {
    const w = 2 * u - 1, corner = outdoor ? .017 : .138
    return body(w * (.45 + .18 * t), mix(.273, .784 - corner * (1 - w * w), t),
      5.1 + d + 2.11 * cos(w * 21) * sin(PI * t))
  }
  cotton.patch(26, 23, (u, t) => [bib(u, t), dye])
  cotton.cord(border, 1.42, t => bib(t, 1), 26)
  for (const k of sides) {
    const forward = (w: number): Edge =>
      [[k * (.414 + w), .268], [k * (.575 + w), .756], [k * (1.13 + w), .976]]
    const back = (w: number): Edge =>
      [[PI + k * (.629 + w), .268], [PI - k * w, .544], [k * (-.61 - w) + PI, .977]]
    for (const path of [forward, back]) {
      inset(cotton, body, dye, path(-.092), path(.092), 8, 6, 24)
      welt(cotton, body, border, path(.092), 1.22, 9, 27)
    }
    if (!outdoor) {
      cotton.patch(9, 62, (u, t) => {
        const a = (.514 + t * .21 + .396 * t ** 3 + .136 * u) * k
        return [body(a, .351 + .607 * t, 8.7 + u * (14 + 6 * cos(17 * tau * t))), fade(dye, .88 + .104 * cos(17 * tau * t))]
      })
    }
  }
  band(cotton, body, .231, .313, dye, 13)
  for (const k of sides) {
    const left: Edge = [[PI + k * .17, -.019], [PI + k * .079, .284]]
    const right: Edge = [[PI + k * .433, -.081], [PI + k * .16, .28]]
    inset(cotton, body, dye, left, right, 14, 9, 19, 4, 'flap')
    welt(cotton, body, border, left, 1.14, 15)
  }
  layer(s.f, outdoor ? 'Garden apron and crossed tapes' : 'Parlour apron and frilled braces', cotton, 'cloth', 'coat')
  layer(s.f, 'Apron topstitching', thread, 'cloth', 'coat', .43, false)
  cuffs(s, dye, border, outdoor ? .09 : .14)
  roll(s, dye, 14, 5, 3)
}

function necklace(s: Suit) {
  const cord = new Piece(), mount = new Piece()
  const h = (a: number) => .895 - .153 * cos(a) ** 2
  cord.cord(0xba935f, 1.06, t => s.body((2 * t - 1) * 1.44, h((2 * t - 1) * 1.44), 8), 48)
  for (let i = -22; i <= 22; i++) {
    const a = i * .064, r = 2.97 + 1.73 * cos(a)
    bead(cord, s.body(a, h(a), 8), v(r, r, r), blend(pearl, milk, .54 + .43 * sin(7 * i)), 5)
  }
  const axis = v(0, .17, 1)
  mount.stud(s.body(0, .717, 9), axis, 13.3, brass, 5)
  bead(mount, s.body(0, .717, 14), v(8, 11, 5), 0x305355)
  layer(s.f, 'Graduated seed pearls', cord, 'satin', 'coat', .04, false)
  layer(s.f, 'Gold and chalcedony drop', mount, 'filigree', 'coat', 0)
}

function collar(s: Suit, stripe: number, wide: boolean) {
  const edge = (a: number) => .83 - (wide ? .183 : .074) * cos(a) ** 4
  const ribbon = new Piece(), n = wide ? 80 : 68
  ribbon.patch(n, 13, (u, t) => {
    const a = tau * u
    return [s.body(a, mix(edge(a), .994, t), 10 + 5 * sin(t * PI)), milk]
  })
  for (const h of [.018, .037]) ribbon.cord(stripe, 1.94, u => s.body(tau * u, edge(tau * u) + h, 12), n)
  ribbon.cord(stripe, 1.55, u => s.body(tau * u, edge(tau * u), 10), n)
  layer(s.f, wide ? 'Deep sailor collar' : 'Round school collar', ribbon, 'cloth', 'coat')
  for (const k of sides) {
    const edge = (x: number): Edge => [[k * (.151 + x), .511 + x * k * .35], [k * (.06 + .6 * x), .742]]
    inset(s.coat, s.body, stripe, edge(-.082), edge(.082), 17, 7, 16, 4)
  }
  button(s.metal, s.body, 0, .731, pewter, 9.24, 19)
}

export function frock(f: PortraitFit, who: Sitter) {
  switch (who.person) {
    case 'nurse':
      return sew(f, who, {
        name: 'Slate serge walking dress', stock: 'herringbone', dye: 0x516879,
        fall: [101, 266, 211, 14, 11], neck: [76, 77, 12], trousers: ink,
        armRelief: puff(6), shoes: ['chelsea', 0x50362c, 0x8c684a, .94, .21],
      }, s => {
        apron(s, true)
        piping(s, 0x283850, s.hem + .077)
      })
    case 'hostess':
      return sew(f, who, {
        name: 'Mulberry figured dinner silk', stock: 'damask', dye: 0x7c374f,
        fall: [74, 326, 239, 18, 15], neck: [87, 78, 8], armRelief: puff(13),
        hemline: a => 16 * cos(a), trousers: 0x492433, shoes: ['rosette', 0x4c2839, 0xb48b57, .922],
      }, s => {
        band(s.coat, s.body, .207, .328, 0x512139, 8)
        roll(s, 0x8e4e67, 24, 6, 6)
        lace(s, pearl, 47, () => .893, 5.7, .013)
        necklace(s)
        for (const { at } of s.arms) braid(s.coat, at, .793, .18, 0x542b43, 0xcba362, 40, 5, 12)
        flounce(s, s.hem + .329, .296, 0x713249, 0xb08057, 22)
      })
    case 'maid':
      return sew(f, who, {
        name: 'No. 27 black merino', stock: 'cloth', dye: 0x332e36, fall: [117, 252, 186, 17, 9],
        armRelief: puff(4), neck: [69, 73, 9], trousers: 0x312b34,
        shoes: ['oxford', 0x29232c, 0x514445, .937],
      }, s => {
        placket(s, ink, 0, .57, .931)
        fasten(s, 0, .679, .912, 4, milk, 4.7)
        apron(s, false)
        lace(s, milk, 36, () => .911, 7, .01)
      })
    case 'lady':
      return sew(f, who, {
        name: 'Mallard walking suit', stock: 'herringbone', dye: 0x2d5856, sleeve: 0x335f5c,
        neck: [72, 74, 14], fall: [94, 291, 213, 11, 12], trousers: 0x363836,
        armRelief: puff(9), shoes: ['spat', 0x393032, 0xb7a17e, .922],
      }, s => {
        revers(s, 0xeedcc4, 0x254344, .476, .91, 0xa6824c)
        roll(s, 0xe3d2b9, 16, 7, 5)
        button(s.metal, s.body, 0, .836, brass, 11.42, 13)
        fasten(s, 0, .312, .47, 4, brass, 5.21)
        knotted(s, .179, 0x193a3d, 0xb19360, .98, .468)
        for (const { at } of s.arms) braid(s.coat, at, .871, .114, 0x294244, 0xbe9a67, 36, 4.6, 9)
        lace(s, 0xb89e71, 61, a => s.hem + .163 + .031 * cos(a * 9), 5.4, .016)
        piping(s, 0x152a2c, s.hem + .093, 3.14)
      })
    case 'pupil':
      return sew(f, who, {
        name: 'Worsted plum school frock', stock: 'windowpane', dye: 0x805062, fall: [329, 231, 164, 15, 11],
        armRelief: puff(7), trousers: 0x3c303c, shoes: ['court', 0x372631, 0x965957, .919, .1],
      }, s => {
        collar(s, 0x773647, false)
        cuffs(s, milk, 0x642942)
        band(s.coat, s.body, .226, .314, 0x633049)
        fasten(s, 0, .342, .493, 3, pearl, 5.01)
        flounce(s, s.hem + .193, .16, 0x733b53, 0xae786c, 17)
      })
    case 'girl':
      return sew(f, who, {
        name: 'Rose sailor frock', stock: 'cloth', dye: 0xad5b59, fall: [287, 248, 182, 20, 8],
        neck: [72, 68, 8], armRelief: puff(10), trousers: 0x332d3c, shoes: ['derby', 0x512326, 0x8f674c, .925, .127],
      }, s => {
        collar(s, 0x273654, true)
        cuffs(s, milk, 0x334362)
        knotted(s, .21, 0x263a55, 0xdbd4c0, -.727, .344)
        for (const h of [.088, .114, .14]) piping(s, 0xf6e8cc, s.hem + h)
      })
    default: throw new Error(`No frock for ${who.person}`)
  }
}

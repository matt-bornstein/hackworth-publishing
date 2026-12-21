import { seed } from '../../amontillado/dermis/plate'
import { blend, ease, fade, mix, Piece, sides, tau, v, type Field, type Pin } from '../../fitting/pattern'
import { band } from '../../fitting/seams'
import type { Outfit } from './garments'
import { layer } from './motion'

const { cos, sin, PI, abs } = Math
type Position = (w: number, t: number, d?: number) => Pin

// The toothed lamina curls away from the veins. On partly skeletonised
// leaves the flesh has fallen away in quite irregular patches. At the
// exposed edges the reticulation really is open, over an opaque undercoat.
function blade(sheet: Piece, ribs: Piece, at: Position, ink: number, open: boolean, phase: number) {
  const bone = blend(ink, 0xe0c38c, open ? .76 : .48)
  const colour = (w: number, t: number) => {
    const burnish = .7 + .21 * sin(PI * t) + .084 * w + .066 * cos(27 * t + 4 * w)
    const mottling = sin(17 * t + phase) * cos(9 * w + 4 * t)
    return blend(fade(ink, burnish), 0xbb8641, .074 * mottling ** 2 + .16 * t ** 4)
  }
  sheet.patch(10, 16, (u, t) => {
    const decay = .62 + .23 * sin(13.8 * t + phase) + .116 * cos(26 * t + phase)
    const w = (2 * u - 1) * (open ? decay * (1 - .62 * t * t) : 1)
    return [at(w, t), colour(w, t)]
  })
  ribs.cord(bone, .99, t => at(0, t, .69), 19, 6)
  for (const k of sides) {
    // Recurving laterals, short connecting veins and a continuous,
    // broken-colour margin with the same bend as the underlying cloth.
    ribs.cord(fade(bone, .78), .44, t => at(k, t, .13), 18, 5)
    const cross = (i: number, u: number, offset = 0) => {
      const root = .064 + .153 * i
      return at(k * u, root + u * (.132 + .071 * (1 - u)) + offset, .44)
    }
    for (let j = 0; j < 6; j++) {
      ribs.cord(fade(bone, 1.12 - .043 * j), .53 - j * .029, t => cross(j, t), 7, 4)
      if (j === 5) continue
      for (const h of open ? [.38, .69] : [.54]) {
        ribs.cord(bone, .27, t => cross(j, h + t * .247 + .021 * sin(t * 11 + phase), .153 * t), 4, 4)
      }
    }
  }
}

function amber(p: Piece, at: Pin, r: number, red: boolean) {
  const { bind } = at
  const berry = red ? 0x783248 : 0xcf7f2a
  // Form a tear of resin, or a near-round berry with a pinched calyx.
  // No collapsed poles: the tiny end facets sit inside the socket.
  p.patch(13, 9, (u, t) => {
    const a = tau * u, h = (t - .5) * 3.04
    const dent = red ? 1 + .086 * cos(a * 6) * t : 1 - .27 * t
    const x = r * cos(h) * sin(a) * dent, z = r * cos(h) * cos(a) * dent
    const y = r * sin(h) * (red ? 1 : 1.68)
    return [{ p: at.p.clone().add(v(x, y, z)), bind }, fade(berry, .66 + .38 * t + .18 * cos(3 * a))]
  })
}

function garland(s: Outfit, red: boolean) {
  const { f, body } = s
  const wicker = new Piece(), fruit = new Piece()
  const ink = red ? 0x6a6541 : 0x997046
  band(wicker, body, .217, .308, red ? 0x384a36 : 0x704926, 8)
  // Four continuously interwoven strips of bast with individual
  // strands passing in front of and behind the neighbouring strips.
  for (let j = 0; j < 4; j++) {
    const strand = (t: number, w: number, offset = 0) => {
      const a = tau * t, shift = a * 14 + j * PI * .5
      const h = .26 + .032 * sin(shift) + .009 * w
      return body(a, h, 14 + 3.26 * sin(2 * shift) + .84 * (1 - w * w) + offset)
    }
    wicker.patch(207, 4, (u, t) => [strand(u, t * 2 - 1), fade(ink, .92 + .11 * sin(PI * t + j))])
    for (const k of sides) wicker.cord(fade(ink, 1.36), .91, u => strand(u, k, .36), 211, 5)
  }
  for (let j = 0; j < 18; j++) {
    const a = j * tau / 18
    const pos = (u: number, t: number, d = 0) => body(a + .061 * u, .264 - .057 * t, 19 + d)
    if (red) {
      for (const k of [-1, 0, 1]) {
        const h = k ? .76 : 1.12
        wicker.cord(0x7b733d, .83, t => pos(k * t, h * t, -7 + t * 8), 7, 5)
        amber(fruit, pos(k, h, 1.7), .0061, true)
      }
    } else {
      const start = pos(0, .34)
      amber(fruit, start, .0045, false)
      wicker.cord(0xc9a669, .84, t => pos(.54 * sin(t * tau), .41 + .21 * cos(t * tau), .41), 19, 5)
    }
  }
  layer(f, 'Plaited bast girdle', wicker, 'cloth', 'coat')
  const drops = layer(f, red ? 'Blackberry clusters' : 'Amber sap', fruit, 'satin', 'coat', .19)
  drops.material.setValues({ roughness: red ? .43 : .22, clearcoat: .74, clearcoatRoughness: .13 })
}

export function leaves(s: Outfit) {
  const { f, arms, body, hem } = s
  const wendy = s.sitter.person === 'wendy'
  const random = seed(wendy ? 311 : 673)
  const palette = wendy ? [0x577454, 0x71834e, 0x46624a, 0x8f8a54, 0x355946] :
    [0x606d3b, 0x758540, 0x536739, 0x95813b, 0x485d3a, 0x96703b]
  const sheets = new Piece(), sap = new Piece()
  const spiral = (at: Field, row: number, n: number, h: number, length: number, sleeve = false) => {
    const ribs = new Piece()
    for (let j = 0; j < n; j++) {
      const open = !wendy && (j + row) % 3 !== 1
      const a = tau * (j + .49 * row + .17 * random()) / n
      const spread = PI / n * (1.01 + .22 * random()), drift = (.92 - 1.81 * random()) * spread
      const reach = length * (.93 + .18 * random()), phase = tau * random()
      const start = h + .037 * (random() - .5)
      const lift = 8 + 5.1 * random()
      const pin: Position = (w, t, d = 0) => {
        const margin = .025 + .972 * sin(PI * (t ** .84)) ** .77
        const toothed = 1 + abs(w) * .058 * cos(12 * PI * t + phase)
        const angle = a + w * spread * margin * toothed + drift * t + .027 * sin(7 * t + phase)
        const turn = w * sin(PI * t) * .0087
        const y = start + reach * t + turn
        const arch = 6.8 * (1 - w * w) * sin(PI * t)
        const curl = 2.03 * w * sin(t * 7 + phase) + 8.7 * t ** 4
        const depth = mix(2.27, lift + 2.83 * sin(phase), ease(0, .24, t)) + arch + curl
        const pin = at(angle, y, d + depth * (sleeve ? .63 : 1))
        // A dry tip peels away; at the hem there is no supporting fabric
        // beneath the last open cells of the skeleton.
        pin.p.y += .0062 * cos(phase + 5 * t) * t * t
        return pin
      }
      const ink = palette[Math.floor(random() * palette.length)]
      blade(sheets, ribs, pin, ink, open, phase)
      if (!wendy && j % 2 === 0) amber(sap, pin(.013, .87, 2.3), .0028 + .0012 * random(), false)
    }
    const label = wendy ? 'Myrtle ribs' : 'Skeleton veins'
    const m = layer(f, `${label} · ${row}`, ribs, 'satin', 'coat', .41)
    m.material.setValues({ roughness: .66, sheen: .14 })
  }
  if (wendy) {
    spiral(body, 1, 15, .837, -.208)
    spiral(body, 2, 18, .234, -.249)
    spiral(body, 3, 24, hem + .242, -.27)
  } else {
    for (let row = 0; row < 4; row++) {
      const start = .846 - .253 * row
      spiral(body, row, row ? 13 : 12, start, row === 3 ? -.322 : -.316)
    }
    for (const { at, side } of arms) spiral(at, side > 0 ? 4 : 5, 8, .189, .214, true)
    const drops = layer(f, 'Tree juice on the midribs', sap, 'satin', 'coat', .26)
    drops.material.setValues({ roughness: .16, clearcoat: .94, clearcoatRoughness: .12 })
  }
  const m = layer(f, wendy ? 'Woven myrtle leaves' : 'Reticulated alder leaves', sheets, 'satin', 'coat', .48)
  m.material.setValues({ roughness: .59, sheen: .17, clearcoat: .18, clearcoatRoughness: .22 })
  garland(s, wendy)
}

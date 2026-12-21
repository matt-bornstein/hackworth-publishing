import { bell, blend, ease, fade, mix, Piece, sides, tau, type Dye, type Field } from '../../fitting/pattern'
import { band, belt, button, crossover, inset, knotted, piping, placket, pocket, revers, roll, welt,
  type Edge } from '../../fitting/seams'
import type { Suit } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { braid, brass, eyelets, fasten, flax, needle, pewter } from '../company/atelier'
import { layer } from '../leads/motion'
import { sew } from './cloth'
import type { Sitter } from './studies'

const { sin, cos, PI } = Math
const pitch = 0x382b2b, rope = 0xc2a472

// A crude repair laid into one sleeve or leg, with a turned corner,
// overcast edges and a few mismatched crosses pulled through both plies.
function mend(s: Suit, leg: boolean, a: number, h: number, cloth: number) {
  const patch = new Piece()
  const at = leg ? s.legs[1].at : s.arms[0].at
  function point(u: number, t: number, depth = 0) {
    const cut = t + .124 * u - .23 * ease(.73, 1, u) * ease(.8, 1, t)
    const x = a + (u - .5) * 1.04 + .13 * (t - .5)
    return at(x, h + (cut - .5) * .124, depth + 3.73 + 1.26 * sin(12 * u + 4 * t))
  }
  patch.patch(17, 13, (u, t) => [point(u, t), fade(cloth, .91 + .07 * cos(19 * u - t))])
  for (const k of [0, 1]) {
    patch.patch(1, 13, (u, t) => [point(k, t, -6 * u), fade(cloth, .63)])
    patch.patch(17, 1, (u, t) => [point(u, k, -6 * t), fade(cloth, .6)])
    needle(patch, rope, 16, (u, z, d) => point(u, .031 + .94 * k + d * .016, z), .68)
    needle(patch, rope, 18, (u, z, d) => point(.032 + .94 * k + d * .016, u, z), .68)
  }
  for (let i = 0; i < 5; i++) for (const k of sides) {
    patch.cord(0x82654b, .94, t => point(.23 + i * .128 + .13 * k * (t - .5),
      .34 + .19 * t + .04 * sin(i), 1.53 * sin(t * PI)), 7, 5)
  }
  layer(s.f, leg ? 'Canvas knee repair' : 'Overcast sleeve patch', patch, 'cloth', leg ? 'leg' : 'coat')
}

// Raised strands in a rope-and-loop fastening. Each toggle passes
// through a real opening on the opposite side of the placket.
function toggles(s: Suit, low: number, high: number, count: number, cord: number, toggle: number) {
  const loops = new Piece(), pins = new Piece()
  for (let i = 0; i < count; i++) {
    const h = mix(low, high, i / (count - 1)), a = .065 + .047 * sin(i * 4)
    for (const k of sides) {
      const tie = (t: number, u: number) => {
        const x = a + k * (.049 + .327 * sin(PI * t))
        return s.body(x, h + .018 * sin(t * tau) + u * .0027 * cos(39 * t), 12 + u * 1.78 * sin(39 * t))
      }
      for (const u of sides) loops.cord(fade(cord, .87 + u * .13), 1.71, t => tie(t, u), 62, 5)
      button(loops, s.body, a + .376 * k, h, cord, 4.97, 12)
    }
    pins.cord(toggle, 5.28, t => s.body(a + .34 * (t - .5), h - .046 * (t - .5),
      14.86 + 2 * sin(PI * t)), 16, 9)
    for (const k of sides) {
      const x = a + k * .169
      pins.cord(fade(toggle, .72), 4.41, t => s.body(x + k * t * .009, h - .023 * k, 14.45), 2, 8)
    }
  }
  layer(s.f, 'Twisted loop closures', loops, 'cloth', 'coat', .76, false)
  layer(s.f, 'Polished toggles', pins, 'calf', 'coat')
}

// A contrasting folded kerchief over a *closed* shirt. The two hands
// have different ties and neither is given another pirate's insignia.
function kerchief(s: Suit, dye: number, left: boolean) {
  const cloth = new Piece()
  const k = left ? 1 : -1
  for (const side of sides) {
    const panel = (t: number, u: number) => {
      const a = mix(.134 * k, PI * side, t)
      const h = .728 + .249 * ease(0, .51, t) - .16 * ease(.66, 1, t)
      return s.body(a, h - u * (.071 + .091 * t), 18 + 6 * sin(2 * tau * u + 3 * t) + 2.61 * side)
    }
    cloth.patch(46, 13, (t, u) => [panel(t, u), fade(dye, .93 + .08 * sin(4 * t + 14 * u))])
    for (const u of [0, 1]) cloth.cord(fade(dye, 1.64), 1.64, t => panel(t, u), 46)
    const end = (u: number): Edge => [
      [k * .17 + side * .236 + .11 * u, .44 + .073 * side + .026 * u],
      [k * .143 + side * .096 + .081 * u, .578 + .036 * side],
      [k * .127 + .084 * u, .712],
    ]
    inset(cloth, s.body, dye, end(-1), end(1), 21 + 2.1 * side, 7, 22, 5, 'flap')
    welt(cloth, s.body, fade(dye, 1.52), end(side), 1.62, 22)
  }
  cloth.patch(16, 12, (u, t) => [s.body(k * .12 + .23 * (u - .5), .637 + .085 * t,
    20 + 15 * sin(PI * u) * sin(PI * t)), fade(dye, .87 + .17 * sin(13 * u + 6 * t))])
  layer(s.f, 'Folded salt-stiff neckerchief', cloth, 'cloth', 'coat', .85)
}

export function deck(f: PortraitFit, who: Sitter) {
  if (who.person === 'sailor') {
    sew(f, who, {
      name: 'Russet slop jacket', stock: 'salt duck', length: 86, crumple: 1.58,
      dye: (a, h) => blend(0x994c38, 0xc29a69, .17 * sin(12 * a - 3 * h) ** 6 + .17 * ease(.16, -.06, h)),
      neck: [87, 78, 7], hemline: a => 19 * sin(a + 1) - 23 * cos(2 * a),
      trousers: 0x555355, trouserStock: 'hopsack', crease: .12, boot: [.289, pitch, 0x704734],
      legRelief: (a, t) => (14 + 3.98 * cos(a * 7)) * bell(t, .38, .092),
      shoes: ['buskin', 0x422821, 0x684531, 1.012, .39],
    }, s => {
      revers(s, 0xd5c19c, 0x693433, .321, .74)
      for (const { at, side } of s.arms) {
        braid(s.coat, at, .747, .204, 0x523430, 0xa47848, 36, 5)
        for (let j = 0; j < 3; j++) button(s.metal, at, side * 1.44, .778 + .065 * j, brass, 6.39, 7)
      }
      for (const { at } of s.legs) band(s.trousers, at, .23, .309, 0x5e3b2e, 6.3, 36)
      kerchief(s, 0x283c47, false)
      fasten(s, .187, .258, .613, 5, brass, 7.23)
      belt(s, .081, .123, pitch, 0xc49152, -.294)
      pocket(s, 1.067, .102, .548, .18, 0x884635, 0x6b352d, brass, -.034)
      mend(s, false, 1.19, .383, 0x794036)
    })
  } else {
    sew(f, who, {
      name: 'Ochre linen waistcoat', stock: 'hopsack', length: 49, crumple: 1.31,
      neck: [77, 73, 19], dye: 0xb08041,
      sleeve: (a, t) => blend(0xbcb6a4, 0x51636b, .76 * cos(12 * a + .64 * t) ** 4),
      armRelief: (a, t) => (8 + 4 * sin(7 * a)) * bell(t, .751, .12),
      trousers: 0x454e56, trouserStock: 'salt duck', crease: .03,
      shoes: ['deck', 0x503631, 0x906948, 1.096, .32],
    }, s => {
      placket(s, 0x6c4729, 0, -.056, .896)
      fasten(s, 0, .293, .711, 6, pewter, 7.4, 9)
      kerchief(s, 0x71362f, true)
      knotted(s, .114, 0x413447, rope, .76, .213)
      for (const { at } of s.arms) {
        band(s.coat, at, .852, .968, 0xd4c6a8, 3.87, 36)
        welt(s.coat, at, 0x5d666b, [[-2.37, .191], [-2.49, .793]], 1.91)
      }
      mend(s, true, .17, .467, 0x646564)
    })
  }
}

/** A close sleeve guard rather than a rigid shell over the wrist. The
 * laces are split into two strands around each loop and the top binding
 * flares clear of the sleeve; hands remain available for the action. */
function bracer(s: Suit, at: Field, side: number, hide: number, cord: number, count: number) {
  const hidework = new Piece(), thread = new Piece()
  const front = side * -.86
  const leather = (a: number, t: number, d = 0) =>
    at(a, mix(.626 + .064 * cos(a), .932, t), 6 + d + 2.64 * cos(t * 13 + .92 * sin(a)))
  hidework.patch(42, 16, (u, t) => [leather(front + .086 + (tau - .172) * u, t), fade(hide, .91 + .071 * cos(13 * t))])
  for (const k of sides) {
    const a = front + k * .09
    hidework.cord(fade(hide, 1.43), 2, t => leather(a, t), 18)
    for (let i = 0; i < count; i++) {
      const h = .112 + .74 * i / (count - 1)
      const pin = leather(front + k * .24, h)
      hidework.stud(pin, leather(front + k * .24, h, 1).p.sub(pin.p), 3.79, 0xba9260, 1.88, true)
      if (i) thread.cord(cord, 1.26, t => leather(front + k * .24 * (2 * t - 1),
        h - .74 * (1 - t) / (count - 1), 1 + (4 + k * 1.38) * sin(t * PI)), 12, 5)
    }
  }
  for (const t of [0, 1]) hidework.cord(cord, 1.93, u => leather(tau * u, t), 48)
  layer(s.f, 'Laced forearm guard', hidework, 'calf', 'coat', .47)
  layer(s.f, 'Crossed waxed laces', thread, 'cloth', 'coat')
}

function gaiters(s: Suit, hide: number, edge: number, count: number) {
  const leather = new Piece(), stitches = new Piece()
  for (const { at, side } of s.legs) {
    const point = (u: number, t: number, d = 0) => {
      const a = u * tau - PI
      return at(a, .014 + (.319 + .032 * cos(a - .68 * side)) * t, 3.3 + 1.46 * sin(24 * t + a) + d)
    }
    leather.patch(48, 24, (u, t) => [point(u, t), fade(hide, .88 + .081 * sin(23 * t + tau * u))])
    for (const t of [0, 1]) {
      leather.cord(edge, 1.88, u => point(u, t), 52)
      needle(stitches, flax, 51, (u, lift) => point(u, t ? .973 : .031, lift))
    }
    for (const k of sides) {
      leather.cord(edge, 1.29, t => point(.027 * k, t, .82), 26)
      for (let i = 0; i < count; i++) {
        const h = .11 + .78 * i / count
        stitches.cord(edge, 1.68, t => point(.038 * k * (2 * t - 1), h + t * .78 / count,
          2 + (3.51 + k) * sin(t * PI)), 11, 5)
      }
    }
  }
  layer(s.f, 'Soft leather gaiters', leather, 'calf', 'leg')
  layer(s.f, 'Back lacing and welt stitches', stitches, 'cloth', 'leg', .58, false)
}

// Two staggered rows of heat-trapping cells. Quilting follows the armhole
// but stops short of both sleeves, so a raised hand never pulls it apart.
function quilt(s: Suit, dye: Dye, rows: number, columns: number) {
  const cloth = new Piece()
  for (let j = 0; j < rows; j++) for (let i = 0; i < columns; i++) {
    const a = tau * (i + .5 * (j % 2)) / columns, y = .371 + .439 * j / (rows - 1)
    const width = .47 * tau / columns, depth = .418 / (rows - 1)
    const at = (u: number, t: number) => {
      const padding = sin(PI * t) * sin(PI * u)
      return s.body(a + width * (u - t), y + depth * (u + t - 1), 2.13 + padding * 9.6)
    }
    cloth.patch(8, 8, (u, t) => [at(u, t), fade(dye, .73 + .21 * sin(PI * u) * sin(PI * t) + .05 * cos(i * 7 + j))])
    for (const k of [0, 1]) cloth.cord(fade(dye, 1.26), 1.07, t => at(k, t), 8, 4)
  }
  layer(s.f, 'Bias-cut quilted yoke', cloth, 'cloth', 'coat', .84, false)
}

// IV–VII and X–XIII. The separate blankets used for the watch belong
// to the action. The permanent costumes are working clothes throughout.
export function watch(f: PortraitFit, who: Sitter) {
  const fit = (s: Suit, hide: number, edge: number, laces: number, k: number) => {
    gaiters(s, hide, edge, laces + 2)
    for (const { at, side } of s.arms) {
      if (side === k) bracer(s, at, side, hide, edge, laces)
      else braid(s.coat, at, .84, .121, hide, edge, 37, 4.92, laces + 2)
    }
    piping(s, edge, s.hem + .039)
  }
  switch (who.person) {
    case 'guard':
      return sew(f, who, {
        name: 'Spruce overlap tunic', stock: 'herringbone', dye: 0x355e4e, sleeve: 0x465d54,
        length: 207, neck: [76, 75, 13], hemline: a => 37 * sin(a) - 12 * cos(3 * a),
        trousers: 0x383a33, crease: .19, shoes: ['wrap', 0x63432c, 0xb47d49, 1.03, .28],
      }, s => {
        crossover(s, 0x27453f, 0xb58a54, .274, .268, -1)
        knotted(s, .148, 0x785239, flax, -.867, .304)
        fit(s, 0x60452f, 0xb48e5e, 6, 1)
      })
    case 'guard2':
      return sew(f, who, {
        name: 'Cinnamon quilted jerkin', stock: 'hopsack', dye: 0x78442d, sleeve: 0x4b4433,
        length: 232, neck: [87, 81, 24], crumple: .62,
        trousers: 0x3e3631, crease: .1, shoes: ['wrap', 0x462c25, 0x855238, 1.092, .35],
      }, s => {
        quilt(s, 0x895638, 4, 14)
        roll(s, 0x343c38, 24, 9, 4)
        toggles(s, .409, .788, 4, 0xceab75, 0x6b3a28)
        belt(s, .122, .109, 0x432a22, brass, .613)
        fit(s, 0x492b22, 0x948365, 7, -1)
      })
    case 'guard3':
      return sew(f, who, {
        name: 'Indigo trail jacket', stock: 'cloth', dye: 0x33445e, sleeve: 0x65634c, length: 92,
        armRelief: (a, t) => 4 * sin(10 * a - t) * bell(t, .723, .24),
        trousers: 0x434639, crease: .23, shoes: ['wrap', 0x695344, 0xb19676, .94, .21],
      }, s => {
        placket(s, 0x24374e, 0, .418, .97, .163)
        eyelets(s, .118, .451, .916, 6, 0xbfa479, pewter, 9)
        for (const k of sides) pocket(s, k * .876, .352, .612, .24, 0x263649, 0x344961, pewter, k * .034)
        braid(s.coat, s.body, .008, .082, 0x695138, flax, 72, 6, 21)
        fit(s, 0x735844, 0xb39973, 5, 1)
      })
    case 'guard4':
      return sew(f, who, {
        name: 'Madder-red side fastening', stock: 'herringbone', dye: 0x864337, sleeve: 0x603332,
        length: 174, neck: [76, 73, 18], hemline: a => -53 * sin(2 * a + .3),
        trousers: 0x343845, crease: .1, shoes: ['wrap', 0x51362b, 0xbe8a58, 1.01, .42],
      }, s => {
        const edge = (k: number): Edge => [
          [.49 + .083 * k, s.hem], [.54 + .1 * k, .66], [-.086 + .129 * k, .819], [-.68 + .16 * k, .994],
        ]
        inset(s.coat, s.body, 0x4c3132, edge(-1), edge(1), 6, 9, 43)
        welt(s.coat, s.body, 0xc29160, edge(1), 1.64, 7, 54)
        fasten(s, .529, .341, .652, 4, brass, 6.18, 11)
        roll(s, 0x513b38, 21, 7, 4)
        belt(s, .163, .093, 0x5f3f31, pewter)
        fit(s, 0x4e332a, 0xcd9364, 8, -1)
      })
    default: throw new Error(`No watch uniform for ${who.person}`)
  }
}

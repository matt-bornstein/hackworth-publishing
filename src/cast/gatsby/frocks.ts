import { finish, tailor, type Suit } from '../fitting/wardrobe'
import { bell, blend, ease, fade, sides, tau, type Dye, type Print } from '../fitting/pattern'
import {
  band, belt, button, buttons, cuffs, inset, knotted, piping, placket, revers, welt, type Edge,
} from '../fitting/seams'
import type { Shoes } from '../fitting/shoes'
import { brass, pearl, silver } from './details'
import type { Outfit } from './sitting'
import { boots, collar, fur, row } from './tailoring'

const { sin, cos, PI } = Math
type Style = 'tea' | 'sailor' | 'middy' | 'sun' | 'blouse' | 'chemise' | 'opera' | 'tiered' |
  'tunic' | 'habit' | 'suit' | 'walking' | 'cloche' | 'apron' | 'house' | 'church' | 'winter' | 'knit'
type Options = {
  waist?: number
  blouse?: number
  hem?: (a: number) => number
  dye?: Print
  sleeve?: Print
  fold?: number
  shine?: number
  sole?: Partial<Shoes>
  silk?: number
  skin?: number
  hemstitch?: number
  boot?: number
  fur?: number
  pleat?: number
  detail?: (s: Suit) => void
}
type Fall = NonNullable<Parameters<typeof tailor>[1]['fall']>

/** Pendant rows shaped on the bodice; hand-strung, including the clasp at
 * the back. None of these strings are Daisy's transferable bridal pearls. */
export function strand(s: Suit, drop: number, tint: Dye, radius = 4.2, length = 32) {
  const path = (u: number) => {
    const a = tau * u
    const h = .983 - drop * ((1 + cos(a)) / 2) ** 5
    return s.body(a, h, 11 + radius)
  }
  s.coat.cord(fade(tint, .7), radius * .36, path, 72)
  for (let i = 0; i < length; i++) {
    const u = i / length
    // A closer spacing on the steep, long chains.
    const a = u - .073 * sin(tau * u)
    const at = path(a)
    s.coat.stud(at, s.body(a * tau, .94, 22).p.sub(s.body(a * tau, .94, 21).p), radius,
      i * 2 === length ? brass : tint, radius)
  }
}

export function rosette(s: Suit, a: number, y: number, ink: Dye, center: Dye, diameter = .31) {
  for (let i = 0; i < 8; i++) {
    s.coat.patch(4, 5, (u, t) => {
      const theta = tau * (i + u * 1.28) / 8
      const r = diameter * (.13 + .39 * t + .11 * sin(PI * u))
      return [s.body(a + r * cos(theta), y + r * .304 * sin(theta), 11 + 8 * sin(PI * t) + 7 * t * sin(PI * u)),
        fade(ink, .81 + .38 * sin(PI * u))]
    })
  }
  button(s.coat, s.body, a, y, center, diameter * 21, 18)
}

export function tier(s: Suit, y: number, rise: number, shade: Dye, seam: Dye, scallops: number, bias = 0) {
  const point = (a: number, t: number) => {
    const ripple = cos(scallops * a + 2 * t)
    const bottom = y + bias * sin(a) + .019 * ripple
    const lift = 4 + (1 - t) * (16 + 3 * ripple) + 3 * sin(PI * t)
    return s.body(a, bottom + rise * t, lift)
  }
  s.coat.patch(96, 8, (u, t) => [
    point(tau * u, t), fade(shade, .95 + .093 * sin(tau * scallops * u) - .15 * t ** 5),
  ])
  s.coat.cord(seam, 2.11, t => point(t * tau, 0), 96)
}

function bib(s: Suit, base: Dye, edge: Dye) {
  const { body, coat, hem } = s
  const lo = hem + .085
  inset(coat, body, base, [[-1.216, lo], [-.929, .238]], [[1.216, lo], [.929, .238]], 9, 35, 23, 4)
  welt(coat, body, edge, [[-1.16, lo + .026], [1.16, lo + .026]], 2.33, 13, 41)
  inset(coat, body, base, [[-.534, .246], [-.75, .762]], [[.534, .246], [.75, .762]], 7, 19, 15)
  for (const k of sides) {
    inset(coat, body, base, [[.624 * k, .695], [1.255 * k, .958]], [[.881 * k, .692], [1.565 * k, .921]], 8)
    welt(coat, body, edge, [[.59 * k, .265], [.738 * k, .765], [1.255 * k, .958]], 1.87, 10)
  }
  band(coat, body, .205, .286, base, 12)
}

// Radial points give either a V collar or the shallower curved opening
// of a dinner dress. Continue the chain of folded flounces over the seam.
function yoke(s: Suit, deep: boolean, cloth: Dye, trim: Dye) {
  const neck = (a: number, t: number) => {
    const cut = deep ? .275 * ease(1, 0, Math.abs(a)) : .114 * cos(a)
    const tucks = cos(21 * a)
    return s.body(a, .925 - cut + .013 * tucks + t * .058, 4.1 + tucks + 3.6 * sin(t * PI))
  }
  s.coat.patch(80, 5, (u, t) => [neck((u - .5) * tau, t), fade(cloth, .87 + .16 * sin(PI * t))])
  s.coat.cord(trim, 1.66, t => neck((t - .5) * tau, 0), 96)
}

export function bracelets(s: Suit, shades: number[], count: number, k = 0) {
  for (const { at, side } of s.arms) {
    if (k && side !== k) continue
    for (let j = 0; j < count; j++) {
      const ink = shades[j % shades.length]
      const path = (u: number) => at(u * tau, .964 - .025 * j + .005 * cos(u * tau + j), 5.34)
      s.hide.cord(ink, j % 2 ? 4.9 : 3.4, path, 28, 8)
      for (let i = 0; i < 8; i++) {
        const p = path(i / 8)
        s.metal.stud(p, path(i / 8).p.sub(at(tau * i / 8, .964 - .025 * j).p), 2.78, pearl, 4.61)
      }
    }
  }
}

export function frock(name: string, style: Style, colours: [fabric: number, trim: number, facing: number],
  fall: Fall, opt: Options = {}): Outfit {
  return (f, { frame, arm, leg }) => {
    const [base, trim, facing] = colours
    const { blouse = base, shine = .24, fold = 1, pleat = 0, boot, skin, silk = 0x997058 } = opt
    const night = style === 'opera' || style === 'tiered' || style === 'chemise'
    const winter = style === 'winter', apron = style === 'apron', suit = style === 'suit' || style === 'habit'
    const top = opt.dye ?? ((_, h) => h < (opt.waist ?? .147) ? base : blouse)
    const gauze = skin !== undefined
    const short = gauze && style !== 'chemise'
    const sleeve = opt.sleeve ?? (gauze
      ? ((a, t) => t > (short ? .492 : .319) ? blend(skin, base, .068 + .031 * cos(7 * a)) : blouse) : blouse)
    const hem = opt.hemstitch ?? trim
    const s = tailor(f, {
      name, dye: top, sleeve, frame, fall, arm, hemline: opt.hem, crumple: fold,
      neck: [winter ? 89 : 76, winter ? 83 : 66, winter ? 22 : night ? 2 : 13],
      relief: (a, h) => pleat * sin(26 * a + h) * ease(.66, .102, h) +
        3.87 * sin(16 * a + 2 * h) * bell(h, .469, .211) * fold,
      armRelief: (a, t) => (gauze ? 1.95 : 4) * sin(9 * a - 4 * t) * bell(t, .3, .19) +
        (short ? 8 * bell(t, .44, .05) : 0),
      finish: [night ? .566 : .741, shine, night ? .334 : .573],
    }, {
      dye: silk, width: leg, ripple: .226, crease: 0,
      boot: boot ? [.372, boot, trim] : undefined,
    }, {
      last: boot ? 'chelsea' : night ? 'rosette' : 'court', edge: trim,
      upper: boot ?? facing, sole: 0x392726, size: .945, ...opt.sole,
    })
    const { body, coat } = s
    if (boot) boots(s, boot, .372, style === 'habit')
    const y = opt.waist ?? (night ? .035 : suit ? .2 : .181)
    if (night || style === 'sun') {
      yoke(s, style === 'opera', facing, trim)
      if (style === 'tiered') {
        tier(s, s.hem + .113, .234, base, trim, 13)
        tier(s, s.hem + .315, .306, facing, trim, 16, .068)
      }
      if (style === 'chemise') band(coat, body, y, y + .072, facing, 6, 96)
      else knotted(s, y, facing, trim, -.921, .39)
    } else if (winter || suit || style === 'cloche') {
      revers(s, blouse, facing, .487, 1.11)
      placket(s, base, -.32, s.hem + .03, .46)
      for (const k of sides) {
        buttons(s, k * .273, -.21, .41, 4, trim, 8.23)
        welt(coat, body, facing, [[k * .693, .071], [k * 1.059, .184]], 4.5)
      }
      if (winter) fur(s, opt.fur ?? trim, .676)
      else belt(s, y, .086, facing, trim)
    } else if (style === 'house' || apron) {
      collar(s, facing)
      if (apron) bib(s, facing, trim)
      else {
        placket(s, trim, -.053, .07, .943)
        buttons(s, -.049, .35, .889, 6, facing, 5.23)
        knotted(s, y, facing, trim, 2.96, .29)
      }
    } else if (style === 'blouse' || style === 'walking' || style === 'knit') {
      collar(s, blouse)
      placket(s, blouse, 0, y + .052, .93)
      buttons(s, .018, y + .136, .863, 5, trim, 5.56)
      belt(s, y, .084, facing, trim, -.227)
    } else if (style === 'sailor' || style === 'middy') {
      const neck = (k: number, width: number): Edge => [
        [k * (.038 + width), .598], [k * (.49 + width), .761], [k * (.94 + width), .989],
      ]
      for (const k of sides) {
        inset(coat, body, facing, neck(k, -.056), neck(k, .24), 6, 7, 12)
        for (const x of [0, .127]) welt(coat, body, trim, neck(k, x), 2.03, 11)
      }
      inset(coat, body, facing, [[1.645, .662], [1.397, .927]], [[4.638, .662], [4.886, .927]], 4, 36, 10)
      band(coat, body, y, y + .088, facing)
      row(s, y + .027, trim, 2, 6)
    } else {
      yoke(s, style === 'tunic', facing, trim)
      if (style === 'tunic') band(coat, body, y, y + .092, facing)
      else knotted(s, y, facing, trim, .918, .29)
    }
    for (const k of sides) {
      welt(coat, body, fade(base, .691), [[k * 1.943, s.hem + .033],
        [k * 2.427, y], [k * 1.893, .805]], 1.13, 1.37, 37)
    }
    if (gauze) for (const { at } of s.arms) {
      const end = short ? .497 : .324
      band(coat, at, end - .05, end, facing, 3, 32)
    }
    else cuffs(s, facing, trim, suit || winter ? .116 : .067)
    piping(s, hem, s.hem + .023, 2.1)
    if (style === 'knit' || style === 'walking' || style === 'sailor') {
      piping(s, trim, s.hem + .057, 3.3)
      piping(s, facing, s.hem + .081, 2.3)
    }
    if (style === 'church') strand(s, .262, silver, 3.7)
    if (style === 'opera') rosette(s, -.78, y + .05, facing, brass)
    opt.detail?.(s)
    finish(s)
  }
}

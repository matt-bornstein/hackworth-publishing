import { finish, tailor, type Suit } from '../fitting/wardrobe'
import {
  bell, blend, ease, fade, mix, sides, tau, v, type Dye, type Field, type Print,
} from '../fitting/pattern'
import { band, belt, button, buttons, cuffs, inset, piping, placket, pocket, revers, tie, welt,
  type Edge } from '../fitting/seams'
import type { Shoes } from '../fitting/shoes'
import { Cut } from '../fitting/cut'
import { bead, brass, jet, pearl, silver } from './details'
import type { Outfit } from './sitting'

const { abs, cos, PI, sin } = Math
export const linen = 0xf1e4c9, white = 0xfff7e4, navy = 0x283345, patent = 0x241e22, tan = 0x976034
type Style = 'sack' | 'reefer' | 'sport' | 'lounge' | 'tails' | 'dinner' | 'vest' | 'shirt' |
  'riding' | 'duster' | 'ulster' | 'bellhop' | 'livery' | 'navy' | 'police' | 'army' | 'work' | 'soutane'
type Cloth = [coat: number, trousers: number, shirt: number, neckwear: number]
type Detail = (s: Suit) => void
type Options = {
  dye?: Print
  sleeve?: Print
  leg?: Print
  facing?: number
  welt?: number
  gusset?: number
  clasp?: number
  shoe?: Partial<Shoes>
  length?: number
  boot?: number
  knickerbockers?: boolean
  lapel?: number
  double?: boolean
  bow?: boolean
  split?: number
  stripe?: number
  width?: number
  rumple?: number
  wet?: boolean
}

export function chalk(ink: number, light: number, repeats = 18, strength = .21): Print {
  return (a, h) => blend(ink, light, strength * cos(a * repeats + .31 * sin(7 * h)) ** 8)
}

export function check(warp: number, weft: number, over: number, n: number): Print {
  return (a, h) => {
    const u = cos(n * a), v = cos(3.27 * n * h)
    return blend(blend(warp, weft, .49 + .23 * (u + v)), over, .62 * (u ** 14 + v ** 14))
  }
}

export function foulard(s: Suit, fabric: Dye, trim: Dye, spread = .46) {
  for (const k of sides) {
    const point = (u: number): Edge => [
      [k * .035, .914 + u * .019], [k * .209, .917 + u * .051],
      [k * spread, .932 + u * .037],
    ]
    inset(s.coat, s.body, fabric, point(-1), point(1), 17, 8, 9, 9)
    welt(s.coat, s.body, trim, point(1), 1.32, 18, 12)
  }
  inset(s.coat, s.body, fabric, [[-.086, .876], [-.105, .952]], [[.095, .879], [.081, .956]], 21, 8, 7, 7)
}

// Two folded shirt points still show above the revers of a suit.
export function collar(s: Suit, ink: Dye, open = false) {
  for (const k of sides) {
    const left: Edge = [[k * (open ? .42 : .259), .822], [k * .381, .903], [k * .68, .992]]
    const right: Edge = [[k * (open ? .52 : .316), .822], [k * .686, .926], [k * .945, .992]]
    inset(s.coat, s.body, ink, left, right, 14, 7, 9, 5)
    welt(s.coat, s.body, fade(ink, .79), left, 1.17, 15)
  }
}

export function kerchief(s: Suit, colour: Dye, a = .77, facing: Dye = navy) {
  const { coat, body } = s
  for (let i = -1; i <= 1; i++) {
    const x = a + i * .09
    inset(coat, body, colour, [[x - .108, .604], [x - .071, .682 - .021 * abs(i)]],
      [[x + .108, .61], [x + .032, .694 - .012 * abs(i)]], 6 + i, 5, 5, 3)
  }
  inset(coat, body, facing, [[a - .254, .568], [a - .263, .614]],
    [[a + .217, .579], [a + .216, .627]], 10, 10, 5)
  welt(coat, body, fade(facing, 1.35), [[a - .262, .613], [a + .217, .626]], 1.54, 12, 11)
}

/** A wristwatch follows the pronating side of the cuff. */
export function watch(s: Suit, left = true, casework: Dye = brass) {
  const at = s.arms[left ? 1 : 0].at, a = left ? -1.27 : 1.27
  band(s.hide, at, .91, .941, 0x553325, 8, 34)
  button(s.metal, at, a, .924, casework, 15, 14)
  button(s.metal, at, a, .924, 0xffefc5, 11.5, 20)
  for (const hour of [0, 1.9]) s.metal.cord(0x251417, .88, t =>
    at(a + .171 * t * sin(hour), .924 + .014 * t * cos(hour), 25), 4, 4)
}

export function ribbon(s: Suit, a: number, h: number, ink: number, badge: number) {
  inset(s.coat, s.body, ink, [[a - .069, h - .071], [a - .071, h]],
    [[a + .069, h - .071], [a + .071, h]], 8, 4, 5)
  button(s.metal, s.body, a, h - .081, badge, 13, 12)
}

// Laced boot tops and the piped leather seam at the back of the calf.
export function boots(s: Suit, leather: number, top: number, lace: boolean) {
  for (const { at } of s.legs) {
    const seam = fade(leather, 1.6)
    s.trousers.cord(seam, 1.74, u => at(PI, u * (top - .01), 1), 22)
    if (lace) for (let j = 0; j < 6; j++) {
      const h = top - .031 - j * .016
      for (const k of sides) {
        button(s.metal, at, .19 * k, h, 0x9b774b, 3.03, j < 2 ? 8 : 3)
        if (j) s.trousers.cord(seam, 1.49,
          u => at(.19 * k * (1 - 2 * u), h + .016 * u, (j < 3 ? 9 : 5) + sin(PI * u)), 6)
      }
    }
  }
}

function stripe(s: Suit, ink: Dye) {
  for (const { at } of s.legs) {
    inset(s.trousers, at, ink, [[1.462, .011], [1.462, .841]],
      [[1.675, .011], [1.675, .841]], 1, 4, 44, .97)
  }
}

export function fur(s: Suit, colour: Dye, open = .73) {
  const { coat, body } = s
  for (const k of sides) {
    const path = (a: number, t: number) => {
      const b = mix(.345, PI + .06, t) * k
      const h = mix(open, .966, ease(0, .49, t)) + .07 * cos(a)
      const pin = body(b, h, 14 + 26 * sin(a) + 2 * sin(42 * t))
      return pin
    }
    coat.patch(13, 44, (u, t) => [path(tau * u, t), fade(colour, .91 + .11 * sin(112 * t + 3 * cos(tau * u)))])
    for (let j = 0; j < 46; j++) {
      const b = (j + .45) / 46
      coat.cord(fade(colour, 1.1 + .31 * cos(13.54 * j)), 2.1, t => {
        const pin = path(.32 + .96 * t, b + .014 * t)
        pin.p.y -= t * .015
        return pin
      }, 4, 4)
    }
  }
}

/** Custom block for a single or double-breasted American sack suit, a
 * cutaway, work clothes, service or uniform. The person sets the measures;
 * the pattern adds ease for winter layers and cuts at the proper height. */
export function jacket(name: string, style: Style, cloth: Cloth, opt: Options = {}, detail?: Detail): Outfit {
  return (f, { frame, arm, leg }) => {
    const [wool, trouser, shirt, tieInk] = cloth
    const rider = style === 'riding', official = style === 'police' || style === 'army'
    const uniform = official || style === 'bellhop' || style === 'livery' || style === 'navy'
    const over = style === 'ulster' || style === 'duster' || style === 'soutane'
    const evening = style === 'dinner' || style === 'tails', suit = !over && !uniform
    const noCoat = style === 'vest' || style === 'shirt'
    const open = style === 'work' || style === 'shirt'
    const double = opt.double ?? (style === 'reefer' || style === 'livery' || style === 'navy' || style === 'ulster')
    const fit = opt.rumple ?? (uniform ? .54 : evening ? .37 : over ? .84 : 1)
    const lapel = opt.facing ?? wool, pipingInk = opt.welt ?? fade(wool, .58)
    const pin = opt.clasp ?? (uniform ? brass : evening ? jet : 0x493328)
    const leather = opt.boot ?? (rider ? 0x49291c : official ? 0x392a21 : 0)
    const sole = leather || (evening ? patent : style === 'sport' ? tan : 0x432c22)
    const pad = over ? 16 : double ? 6 : noCoat ? -5 : 0
    const boot = rider ? .379 : .354
    const garment: Parameters<typeof tailor>[1] = {
      name, dye: opt.dye ?? wool, sleeve: opt.sleeve ?? (style === 'vest' ? shirt : undefined),
      frame: frame.map(([width, front, back], i) =>
        [width + pad, front + pad + (i === 2 && double ? 6 : 0), back + pad]) as typeof frame,
      arm: arm.map(n => n + pad * .61) as typeof arm,
      length: opt.length ?? (noCoat ? 13 : rider ? 134 : uniform ? 117 : evening ? 76 : 89),
      neck: [over ? 94 : official ? 75 : 81, over ? 87 : 72, over ? 21 : uniform ? 24 : 15],
      hemline: a => (style === 'tails' ? -224 * ease(-.02, -.76, cos(a)) + 64 * cos(a) :
        noCoat ? -14 * cos(3 * a) : 12 * cos(a)) + 3 * fit * sin(5 * a),
      crumple: fit,
      relief: (a, h) => fit * 2.5 * sin(7 * a - 3 * h) * bell(h, .38, .174) +
        (opt.gusset ?? 0) * bell(abs(a), 1.47, .32) * bell(h, .3, .23),
      finish: opt.wet ? [.52, .36, .45] : evening ? [.63, .29, .32] : over ? [.82, .17, .73] : [.755, .19, .49],
    }
    if (over) garment.fall = [opt.length ?? (style === 'duster' ? 309 : 417),
      frame[0][0] + 91, frame[0][1] + 42, style === 'ulster' ? 8 : 12, 6]
    const s = tailor(f, garment, {
      width: leg, dye: opt.leg ?? trouser, crease: evening ? 4.28 : uniform ? 3.7 : 2.9, ripple: fit,
      boot: leather ? [boot, leather, fade(leather, 1.55).getHex()] : undefined,
      relief: (a, t) => opt.knickerbockers ? (33 + 5 * sin(9 * a)) * bell(t, .42, .087) * ease(.316, .4, t) :
        rider || official ? (rider ? 28 : 19) * bell(t, .51, .105) * ease(-.51, .21, sin(a)) :
          evening ? 1.64 * cos(2 * a) : 0,
    }, {
      last: leather ? 'chelsea' : evening || style === 'lounge' ? 'oxford' : 'derby',
      upper: sole, edge: fade(sole, 1.52).getHex(), sole: 0x261c1b, ...opt.shoe,
    })
    const { body, coat } = s
    const split = opt.split ?? (double ? .463 : evening ? .317 : style === 'vest' ? .62 : .438)
    if (official || style === 'bellhop') {
      band(coat, body, .918, .992, lapel, 6)
      row(s, .981, pipingInk, 1.7, 7)
      for (const k of sides) {
        inset(coat, body, lapel, [[k * 1.36, .812], [k * .91, .94]],
          [[k * 1.815, .84], [k * 1.42, .952]], 6, 8, 10)
        button(s.metal, body, k * 1.315, .914, pin)
        if (official) pocket(s, k * .622, .698, .581, .185, wool, lapel, pin, k * .01)
      }
    } else if (open) {
      collar(s, shirt, true)
      placket(s, shirt, -.014, .09, .88, .064)
      buttons(s, .006, .119, .795, 6, pin, 5)
    } else if (style === 'soutane') {
      band(coat, body, .928, .997, shirt)
      placket(s, wool, 0, s.hem + .03, .92)
      buttons(s, 0, .11, .874, 8, lapel, 6)
    } else {
      revers(s, shirt, lapel, split, opt.lapel ?? (evening ? 1.01 : uniform ? .78 : .892), pipingInk)
      collar(s, shirt)
      if (evening || opt.bow) {
        foulard(s, tieInk, fade(tieInk, 1.54))
        buttons(s, 0, split + .082, .742, 3, pin, 4.78, 12)
      } else {
        tie(s, tieInk, split + .009, opt.width ?? .146, -.022 * fit)
      }
      if (suit && !noCoat && !rider) kerchief(s, shirt, .796, wool)
    }
    if (!open && style !== 'soutane') {
      const fasten = official || style === 'bellhop' ? .87 : split - .018
      const start = over ? -.245 : uniform ? .005 : .091
      const count = official || over ? 5 : noCoat ? 5 : evening ? 1 : double || rider ? 3 : 2
      placket(s, wool, double ? .416 : -.004, s.hem + .02, fasten, .048)
      for (const a of double ? [-.292, .293] : [.013]) {
        buttons(s, a, count === 1 ? fasten : start, fasten, count, pin, uniform || over ? 9.67 : 8.2)
      }
    }
    for (const k of sides) {
      const side: Edge = [[k * 2.16, s.hem + .016], [k * 2.493, .282], [k * 2.12, .794]]
      welt(coat, body, pipingInk, side, 1.34, 1.7, over ? 36 : 23)
      if (over || official || style === 'sport' || style === 'work' || rider) {
        pocket(s, k * .897, over ? .195 : .107, .6, over ? .271 : .147, wool, lapel,
          evening || over ? undefined : pin, k * .027)
      } else if (!noCoat) {
        welt(coat, body, lapel, [[k * .55, .084], [k * 1.074, .127]], 5.03, 3.6)
      }
    }
    if (official || rider) belt(s, .213, .074, leather || 0x553127, pin)
    cuffs(s, uniform ? lapel : shirt, uniform ? pipingInk : undefined, noCoat || uniform ? .094 : .043)
    if (!noCoat) for (const { side, at } of s.arms) {
      for (let j = 0; j < (evening ? 4 : 3); j++) button(s.metal, at, -side * 1.583,
        .923 - j * .024, pin, 4.76, 4.2)
    }
    if (over) piping(s, pipingInk, s.hem + .036)
    if (leather) boots(s, leather, boot, rider)
    if (evening || opt.stripe) stripe(s, opt.stripe ?? lapel)
    detail?.(s)
    finish(s)
    if (evening || rider) s.f.jewels.material.clearcoat = .58
  }
}

export function row(s: Suit, h: number, ink: Dye, size: number, lift: number, at: Field = s.body) {
  s.coat.cord(ink, size, t => at(t * tau, h, lift), s.top.fall ? 96 : 64, 5)
}

export function watchChain(s: Suit, colour: Dye = brass) {
  const { body, coat } = s
  const anchor = (t: number) => body(.031 + .791 * t, .31 - .166 * sin(t * PI), 11 + 9 * sin(PI * t))
  coat.cord(colour, 1.96, anchor, 34)
  for (let j = 0; j < 26; j++) {
    const { p, bind } = anchor((j + .5) / 26)
    // Each fine link has the same skin weights as the chain beneath it.
    coat.stud({ p, bind }, v(0, 0, 1), j % 2 ? 2.52 : 2.2, colour, 1.53, true)
  }
}

export function molars(s: Suit) {
  // Pearl-coloured enamel with a division between the four cusps.
  const enamel = new Cut()
  for (const { side, at } of s.arms) {
    const a = -side * 1.69
    button(s.metal, at, a, .968, silver, 8, 8)
    for (const k of sides) for (const j of sides) {
      const { p, bind } = at(a + .061 * k, .968 + .0051 * j, 13)
      if (typeof bind === 'object' && 'left' in bind) continue
      bead(enamel, pearl, bind, p, .0061, .0045, .0043)
    }
  }
  s.f.stitch('Molar cuff links', enamel, { roughness: .293, clearcoat: .29 })
}

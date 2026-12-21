import { stitch } from '../../amontillado/loom'
import { bell, blend, ease, fade, mix, mm, Piece, sides, tau, v, type Dye } from '../../fitting/pattern'
import { band, button, crossover, inset, roll } from '../../fitting/seams'
import type { Suit } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { bead, bow, braid, brass, breeze, eyelets, finishSuit, flax, garment, milk, needle, pewter, yarn } from './atelier'
import { shoes } from './cobbler'
import { cinch, cuff, pattern, seams } from './sewing'
import type { Fitting, Islander } from './studies'

const { abs, cos, sin, PI } = Math

// A local material culture suggested by the island itself: dyed wool,
// worked hide, flax, pearl shell and a little salvaged copper. Neither
// ceremonial insignia nor dress attributed to a real-world community.
type Palette = [
  cloth: number, shade: number, border: number, hide: number, wrap: number,
  facing: number, drop: number, slope: number, bars: number,
]
const dyes: Record<Islander, Palette> = {
  lily:     [0x214e58, 0x192f41, 0xc68247, 0x7a432a, 0x355e77, 0x99c2b5, 256, -.36, 8],
  panther:  [0x7c5533, 0x443b2a, 0x294b50, 0x412b22, 0x6f3822, 0xbc9256, 172, -.63, 13],
  leanWolf: [0x394351, 0x4d382f, 0xa27243, 0x503825, 0x48594b, 0xc1ad80, 132, .51, 7],
  scout:    [0x916039, 0x3a3132, 0x456456, 0x594537, 0x483838, 0xc9a974, 86, -.72, 9],
  sentinel: [0x48382d, 0x24343a, 0xb37949, 0x51382d, 0x2c4b4e, 0xc5a171, 212, .33, 11],
}

// Fold a travelling blanket back on itself, leaving the shoulder of the
// working arm free. Weave the two borders into the actual irregular edge
// and tie off every second pair of threads. Weights come from the tunic.
function blanket(s: Suit, id: Islander) {
  const [, shade, border, , wrap, facing, , sign, bars] = dyes[id]
  const side = Math.sign(sign), panel = new Piece(), threads = new Piece()
  const reach = id === 'lily' ? .887 : id === 'scout' ? .553 : id === 'panther' ? 1.173 : .834
  const field = (u: number, t: number, over = 0) => {
    // Start at the throat and spread across the back below both elbows.
    // Above the elbows the wrap is folded inboard of the arm sockets.
    const sideWidth = .53 + .43 * ease(.39, .73, t)
    const a = PI + side * (sideWidth * (u * 2 - 1) + 1.12 * (1 - t) ** 2)
    const fall = reach * (.83 + .144 * sin(PI * u) + .046 * sin(3 * PI * u + sign))
    const h = .942 - t * fall - .093 * u
    const roll = cos(31 * u + 2 * sin(3 * t) + sign)
    const pinch = 7.4 * sin(26 * t + 6.1 * u) * bell(t, .285, .185)
    const pin = s.body(a, h, 19 + t * 26 + pinch + 8.1 * roll + over)
    pin.p.z -= .037 * t * t
    return pin
  }
  for (const k of [0, -4]) panel.patch(56, 48, (u, t) => {
    const stripe = ease(.083, .034, abs(t - .812))
    const crease = .83 + .104 * cos(31 * u + 2 * sin(3 * t)) + .051 * sin(76 * t + u)
    return [field(u, t, k), fade(blend(k ? shade : wrap, border, .62 * stripe), k ? .77 : crease)]
  })
  for (const u of [0, 1]) {
    panel.patch(3, 48, (w, t) => [field(u, t, -4 * w), shade])
    threads.cord(facing, 2.71, t => field(u, t), 48, 6)
    needle(threads, flax, 58, (t, d) => field(u ? .982 : .018, t, d + 1))
  }
  for (const t of [0, 1]) {
    panel.patch(56, 3, (u, w) => [field(u, t, -4 * w), shade])
    threads.cord(facing, 2.81, u => field(u, t), 56)
  }
  for (const h of [.739, .754, .88, .89, .957]) threads.cord(facing, 1.21, u => field(u, h, 1.42), 74)
  for (let j = 0; j < bars; j++) for (const k of sides) for (let r = -1; r <= 1; r++) {
    threads.cord(r ? facing : flax, .94, t =>
      field((j + t) / bars, .816 + k * .034 * sin(PI * t) + r * .004, 2.1), 15, 4)
  }
  for (let j = 0; j < 67; j++) {
    const root = (j + .5) / 67
    for (const k of sides) threads.cord(k === 1 ? facing : border, 1.18, t => {
      const q = field(root + k * (.006 * (1 - t) + .0029 * cos(19 * t)), 1, 1.29 * k * sin(19 * t))
      q.p.y -= t * (.033 + .006 * cos(j * 13))
      q.p.z -= .004 * sin(6 * t + j)
      return q
    }, 11, 5)
  }
  const body = garment(s, 'Travelling blanket', panel, yarn(s.f, 'cloth', .84), 'Fabric')
  const fringe = garment(s, 'Woven border and fringe', threads, yarn(s.f, 'cloth', .85))
  for (const part of [body, fringe]) breeze(part, (p, forward) => {
    const drop = ease(s.f.p.neck.y - .117, s.f.p.hips.y - .049, p.y)
    if (forward) {
      p.z -= drop * .089
      p.y += drop * .036
    } else p.x += drop * .052
  })
}

// A shoulder-fastened diagonal, constructed over a separate turn-under.
// The closure tells whose wrap it is from across the clearing; the nacre
// inlays, patina and double track of stitching reward closer inspection.
function clasp(s: Suit, id: Islander) {
  const [, , border, hide, wrap, facing, , slope, bars] = dyes[id]
  const strip = new Piece(), shell = new Piece(), copper = new Piece()
  const direction = Math.sign(slope)
  const at = (w: number, t: number, lift = 0) => {
    const a = direction * mix(.43, 2.24, t) + w * (.23 - .089 * t)
    const h = .699 + .24 * sin(PI * t * .94) + t * .018
    return s.body(a, h, lift + 18 + 6.7 * cos(PI * w) + 2.16 * sin(14 * t + w))
  }
  strip.patch(17, 48, (u, t) => [at(u * 2 - 1, t), fade(wrap, .87 + .091 * sin(15 * u + 2.3 * t))])
  for (const side of sides) {
    strip.patch(2, 48, (u, t) => [at(side, t, -15 * u), hide])
    strip.cord(facing, 1.74, t => at(side, t), 51)
    needle(strip, flax, 43, (t, lift) => at(side * .86, t, lift))
  }
  const pin = s.body(.43 * direction, .713, 26)
  const front = v(.43 * direction, 0, 1).normalize(), right = v(front.z, 0, -front.x)
  const point = (x: number, y: number, depth: number) => {
    const p = pin.p.clone().addScaledVector(right, mm * x).addScaledVector(front, mm * depth)
    p.y += mm * y
    return { p, bind: pin.bind }
  }
  const r = id === 'lily' ? 23.6 : id === 'sentinel' ? 21 : 17.4
  copper.stud(pin, front, r, 0xb26b40, 5.1)
  for (const k of sides) copper.cord(k === 1 ? brass : 0x69948a, .9, u =>
    point(r * .81 * sin(tau * u), r * .81 * cos(tau * u), 4.49 + .96 * k), 47)
  for (let j = 0; j < bars; j++) {
    const a = tau * j / bars
    shell.patch(8, 7, (u, t) => {
      const w = 2 * u - 1
      const b = a + w * (.06 + .18 * sin(PI * t)), tooth = r * (.15 + .57 * t)
      return [point(tooth * sin(b), tooth * cos(b), 5.67 + (1 - w * w) * 1.33 + .33 * sin(17 * t)),
        blend(facing, milk, .51 + .39 * cos(a * 3 + 8 * t))]
    })
    copper.stud(point(r * .871 * sin(a), r * .871 * cos(a), 4.1), front, 1.78, brass, 1.4)
  }
  shell.stud(point(0, 0, 5.3), front, 4.9, border, 3.42)
  stitch(s.f, 'Folded shoulder cloth', strip, yarn(s.f, 'cloth', .79))
  stitch(s.f, 'Hammered copper clasp', copper, yarn(s.f, 'filigree'))
  stitch(s.f, 'Shell inset', shell, { ...yarn(s.f, 'satin', .09), iridescence: .44,
    iridescenceThicknessMinimum: 120, iridescenceThicknessMaximum: 360, roughness: .37, clearcoat: .32 })
}

function lily(s: Suit, edging: Dye) {
  const thread = new Piece(), buckles = new Piece()
  // A pair of lapped, vented swimming panels over the leggings. The
  // current catches only the free pointed ends, never the narrow waist.
  const tails = new Piece()
  for (const k of sides) {
    const panel = (u: number, t: number) => {
      const a = k * mix(-.024 + .38 * t, 1.34 - .26 * t, u)
      const h = .301 - t * (.718 + .186 * sin(PI * u))
      const q = s.body(a, h, 13 + 6 * t * sin(17 * u + 4 * t) + 2.7 * k)
      q.p.z += .016 * t ** 2
      return q
    }
    tails.patch(32, 46, (u, t) => [panel(u, t), fade(0x315968, .91 + .12 * sin(16 * u + t))])
    for (const u of [0, 1]) tails.cord(edging, 2.37, t => panel(u, t), 52)
    tails.cord(flax, 2.73, u => panel(u, 1), 44)
    const at = (u: number, d: number) => s.body(k * u * .72, .599 + .286 * u ** 1.41, 13 + d)
    thread.cord(0x6a4530, 1.34, u => at(u, 0), 36)
    for (let j = 1; j <= 18; j++) {
      const point = at(j / 18, 1.31), hue = j % 4 === 1 ? milk : j % 3 ? edging : 0x3b8582
      bead(buckles, point, v(4.72, 6.81, 4.62), hue, 7)
    }
  }
  const hem = garment(s, 'Lagoon tunic · overlapping vents', tails, yarn(s.f, 'cloth', .86), 'Fabric')
  breeze(hem, (p, forward) => {
    const free = ease(s.f.p.hips.y + .036, s.f.p.hips.y - .34, p.y)
    if (forward) p.z += free * .06
    else p.x += .044 * free
  })
  stitch(s.f, 'Double necklace cord', thread, yarn(s.f, 'cloth', .68))
  stitch(s.f, 'Sea glass and shell beads', buckles, { ...yarn(s.f, 'satin', .11), clearcoat: .35, roughness: .27 })
}

function tackle(s: Suit, id: Exclude<Islander, 'lily'>) {
  const [, shade, , hide, , facing] = dyes[id]
  const loops = new Piece()
  if (id === 'panther') {
    // Recover the weight and hindrance in the procession from a set of
    // useful rope loops and coils; there are no human remains on the belt.
    for (let j = 0; j < 9; j++) {
      const a = .14 + j * .264
      for (let k = 0; k < 3; k++) loops.cord(k === 1 ? facing : hide, 2.15, u =>
        s.body(a + .164 * sin(tau * u) + .012 * cos(74 * u + k * tau / 3),
          .11 + .141 * cos(tau * u) - .064 * sin(j) * sin(PI * u),
          21 + 2.42 * sin(74 * u + k * tau / 3) + 6 * sin(PI * u)), 77, 5)
      button(loops, s.body, a, .239, brass, 5.84, 22)
    }
  } else if (id === 'leanWolf') {
    for (const k of sides) for (let j = 0; j < 4; j++) loops.cord(facing, 1.39, t => {
      const h = .337 + t * .49
      const a = k * (.31 + .19 * t + .091 * sin(15 * t + j))
      return s.body(a, h, 4.87 + 1.44 * cos(15 * t + j))
    }, 53)
  } else {
    const a = id === 'scout' ? .69 : -.76
    inset(loops, s.body, hide, [[a - .16, -.026], [a - .296, .047], [a - .277, .213]],
      [[a + .16, -.026], [a + .298, .047], [a + .29, .213]], 14, 17, 21, 26, 'mouth')
    inset(loops, s.body, shade, [[a - .14, .06], [a - .28, .235]], [[a + .14, .06], [a + .28, .235]],
      34, 17, 14, 8, 'flap')
    button(loops, s.body, a, .076, facing, 6.19, 39)
    needle(loops, flax, 28, (u, d) => s.body(a + .33 * (u - .5), .067, 35 + d))
  }
  garment(s, id === 'panther' ? 'Carrying coils' : id === 'leanWolf' ? 'Plaited breast seams' : 'Field pouch',
    loops, yarn(s.f, 'calf', .53))
}

export function island(f: PortraitFit, fitting: Fitting, id: Islander) {
  const [cloth, shade, edge, hide, , facing, length, slope, bars] = dyes[id]
  const leader = id === 'lily'
  const s = pattern(f, fitting, {
    name: fitting.sitter.name + ' · brushed wool', length, allowance: leader ? 8 : 11, crumple: .74,
    dye(a, h) {
      const shade = .86 + .072 * sin(7 * a + h * 11) + .06 * cos(21 * a - h * 4)
      return blend(fade(cloth, shade), facing, .19 * bell(h, .59 + .08 * cos(a * 2), .036))
    },
    sleeve: (a, t) => blend(cloth, shade, .088 + .26 * sin(53 * t) ** 4 + .08 * sin(7 * a)),
    relief: (a, h) => 4.17 * cos(12 * a + 7 * h) * bell(h, .21, .25) + 6.8 * sin(9 * a) * ease(.31, -.34, h),
    hemline: a => 14 * sin(4 * a + slope) + 22 * cos(2 * a) - 8 * sin(7 * a),
    pants: (a, h) => h > .371 ? fade(shade, .92 + .08 * cos(9 * a - 4 * h)) : hide,
    crease: .21,
  })
  roll(s, shade, 16, 9, 3)
  if (leader) {
    lily(s, edge)
    bow(s, 'Woven tie', -.46, .23, .27, .31, edge, flax, 23)
  } else {
    if (id === 'scout' || id === 'leanWolf') crossover(s, shade, edge, .22, .203, Math.sign(slope))
    else eyelets(s, .101, .492, .877, id === 'sentinel' ? 7 : 5, flax, pewter, 7)
    tackle(s, id)
  }
  cinch(s, .162, .103, hide, brass, -.45 * slope, leader ? 18 : 11)
  const gaiters = new Piece()
  for (const { at, side } of s.legs) {
    braid(gaiters, at, .337, .059, edge, facing, 43, 3.63, bars)
    for (let i = 0; i < 3; i++) gaiters.cord(i === 1 ? facing : hide, 1.69, u =>
      at(u * 4 * tau, .067 + u * .23 + .006 * sin(3 * u * tau + side) + .0067 * i, 3.1), 161, 5)
    band(s.trousers, at, .014, .085, hide, 3.91, 42)
  }
  stitch(f, 'Wrapped gaiters', gaiters, yarn(f, 'calf', .61))
  blanket(s, id)
  clasp(s, id)
  seams(s, facing, shade)
  cuff(s, hide, edge, brass, leader ? .121 : .088, 3.9)
  shoes(s, fitting, 'shore', hide, facing)
  finishSuit(s, 'cloth', .69)
}

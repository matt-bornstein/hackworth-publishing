import { stitch } from '../../amontillado/loom'
import { bell, blend, ease, fade, mix, Piece, sides, tau, v, type Dye } from '../../fitting/pattern'
import { band, button, inset, piping, pocket, revers, tie, welt } from '../../fitting/seams'
import type { Suit } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { bead, bow, brass, breeze, fasten, finishSuit, flax, garment, milk, needle, pewter, yarn } from './atelier'
import { shoes } from './cobbler'
import { headwear } from './millinery'
import { apron, collar, cuff, pattern, seams } from './sewing'
import type { Boy, Fitting } from './studies'

const { sin, cos, PI } = Math
const black = 0x242129, paper = 0xf7f3e7

export function liza(f: PortraitFit, fitting: Fitting) {
  const cooking = fitting.look === 'pudding'
  const cloth = 0x39434c, navy = 0x202d3a
  const s = pattern(f, fitting, {
    name: 'Liza · blue-grey stuff', fall: [142, 295, 231, 19, 14], allowance: 7, crumple: .63,
    dye(a, h) {
      const slub = .88 + .091 * cos(19 * a + 1.24 * h) + .06 * sin(11 * a + 7 * h)
      return blend(fade(cloth, slub), navy, .56 * bell(h, .3, .05))
    },
    armRelief: (a, t) => 8.73 * bell(t, .287, .098) * (1 + .62 * sin(9 * a + 5 * t)),
    hemline: a => 5.3 * cos(9 * a) - 11 * cos(a) - 4.6 * sin(3 * a),
    pants: navy,
  })
  const cotton = cooking ? 0xe6d9bc : paper
  apron(s, cotton, 0xd0c7b2, true)
  bow(s, 'Liza · starched apron strings', PI, .299, .48, .62, cotton, 0xdad2bd, 22)
  collar(s, milk, cotton, .105, 21)
  cuff(s, cotton, 0xe4d4b8, milk, cooking ? .142 : .09, cooking ? 7.17 : 2.91)
  for (const h of [.035, .051, .083, .149]) piping(s, navy, s.hem + h, 2.3)
  seams(s, fade(cloth, 1.36), navy)
  const trim = new Piece()
  for (const k of sides) {
    const a = k * .166
    inset(trim, s.body, cotton, [[a - .037, .726], [k * .31 - .055, .966]],
      [[a + .037, .726], [k * .31 + .055, .966]], 12, 9, 21, 3)
    trim.cord(milk, 1.46, t => s.body(k * (.166 + .144 * t), .731 + .21 * t, 16), 21)
  }
  // A tiny brass key sewn on a tape; the bow is open and its stem has
  // two wards. It lives on the apron rather than in a hand.
  const key = new Piece()
  trim.cord(navy, 2.47, t => s.body(.871 + .079 * t, .312 - t * .166, 19 + 2 * sin(7 * t)), 17)
  key.cord(brass, 1.62, t => s.body(.944 + .076 * cos(t * tau), .133 + .022 * sin(t * tau), 22), 25, 7)
  key.cord(brass, 2.04, t => s.body(.944, .113 - t * .077, 22), 14, 7)
  for (const h of [.049, .061]) key.cord(brass, 1.71, t => s.body(.941 + .048 * t, h, 22), 7)
  garment(s, 'Pinafore · lace and key tape', trim, yarn(f, 'cloth', .74))
  garment(s, 'Wash-stand key', key, yarn(f, 'filigree'))
  headwear(f, fitting, 'mob', cotton, milk, .51)
  shoes(s, fitting, 'button', 0x312421, 0x6a4c39)
  finishSuit(s, 'cloth', .67, 'calf', true)
}

function judge(f: PortraitFit, fitting: Fitting) {
  const velvet = 0x322931, red = 0x81252f
  const s = pattern(f, fitting, {
    name: 'Tootles · bench gown', fall: [219, 273, 202, 14, 9.82], crumple: .78, neck: [81, 79, 16],
    dye: (a, h) => fade(black, .98 + .148 * sin(14 * a + h * 2.3) + .061 * cos(5 * a - h * 11)),
    sleeve: velvet,
    armRelief: (a, h) => 19 * ease(.54, .86, h) * (1 + .61 * sin(9 * a + 2 * h)),
    pants: 0x322f34,
  })
  const panels = new Piece()
  for (const k of sides) {
    const border = (u: number, t: number, lift = 0) => {
      const h = mix(s.hem + .027, .976, t)
      const a = k * (.172 + .383 * u + .217 * t ** 6 + .168 * (1 - t) ** 3)
      return s.body(a, h, 9 + lift + 2.41 * sin(8 * u + h * 4))
    }
    panels.patch(12, 73, (u, t) => [border(u, t), blend(red, velvet, .61 + .22 * sin(12 * u))])
    for (const u of [0, 1]) {
      panels.cord(fade(red, .94), 2.34, t => border(u, t), 77)
      needle(panels, fade(red, 1.39), 81, (t, d) => border(u ? .917 : .083, t, d))
    }
    const tabs = new Piece()
    const point = (u: number, t: number) => s.body(k * (.006 + .259 * u + .053 * t),
      .931 - .29 * t + .013 * u, 23 + 11 * t + 2 * cos(4 * u + 6 * t))
    tabs.patch(12, 24, (u, t) => [point(u, t), fade(paper, .87 + .071 * sin(11 * u + t))])
    for (const u of [0, 1]) tabs.cord(milk, 1.4, t => point(u, t), 24)
    tabs.cord(milk, 1.47, u => point(u, 1), 12)
    const band = stitch(f, k < 0 ? 'Right court band' : 'Left court band', tabs, yarn(f, 'satin', .39))
    breeze(band, (p, forward) => {
      const drop = ease(f.p.neck.y - .074, f.p.neck.y - .221, p.y)
      if (forward) p.z += .043 * drop
      else p.x += .018 * drop
    })
  }
  garment(s, 'Figured judicial facings', panels, yarn(f, 'damask', .31), 'Fabric')
  band(s.coat, s.body, .919, .997, paper, 12, 72)
  cuff(s, black, red, pewter, .159, 9.1)
  seams(s, 0x715855, black)
  shoes(s, fitting, 'buckle', 0x251d1b, 0x62483b)
  finishSuit(s, 'cloth', .59, 'calf', true)
}

type Clerk = Exclude<Boy, 'tootles'>
// Four commuters and a very grand Slightly. Vary single- and double-
// breasted fronts, lapel width, watch chain, cutaway, cuffs and trouser cut.
const city: Record<Clerk, [cloth: number, waistcoat: number, tie: number, length: number,
  split: number, turned: number, buttons: number]> = {
  nibs: [0x263750, 0x4b5663, 0xa7533d, 97, .456, .87, 3],
  slightly: [0x232531, 0x76684e, 0x47334d, 194, .347, 1.03, 2],
  curly: [0x584239, 0x604e44, 0x335046, 83, .59, .765, 4],
  twin1: [0x34433f, 0x675d4c, 0x4d6364, 112, .528, .84, 3],
  twin2: [0x464450, 0x674c47, 0x83483c, 104, .486, .93, 2],
}

function watch(s: Suit, tint: Dye, double: boolean) {
  const metal = new Piece(), drops = double ? [-1, 1] : [1]
  for (const k of drops) {
    for (let j = 0; j < 21; j++) {
      const anchor = (j + .5) / 21
      const h = .374 - .098 * sin(anchor * PI)
      const turn = -.081 * cos(anchor * PI)
      metal.cord(tint, .84, u => {
        const q = .028 * cos(u * tau), w = sin(u * tau)
        return s.body(k * (.743 * anchor + q), h + turn * q + (j % 2 ? 0 : .005 * w), 19 + (j % 2 ? 2.78 * w : 0))
      }, 14, 5)
    }
    button(metal, s.body, k * .748, .376, brass, 5.73, 17)
  }
  const ring = s.body(.047, .332, 23)
  bead(metal, ring, v(6.5, 9.7, 3), tint, 9)
  garment(s, 'Waistcoat chain and fob', metal, yarn(s.f, 'filigree'), 'Jewels')
}

export function town(f: PortraitFit, fitting: Fitting, id: Boy) {
  if (id === 'tootles') return judge(f, fitting)
  const [cloth, waistcoat, cravat, length, lapel, width, buttons] = city[id]
  const lord = id === 'slightly', double = lord || id === 'nibs' || id === 'twin2'
  const s = pattern(f, fitting, {
    name: fitting.sitter.name + (lord ? ' · morning coat' : ' · City worsted'), length,
    dye: (a, h) => blend(cloth, paper, .019 * cos(31 * a - h) ** 16), crumple: .61,
    hemline: a => (lord ? 198 : 39) * bell(a, 0, .84) - (lord ? 117 : 9) * cos(a - PI),
    pants: (a, h) => fade(lord ? 0x5e5d64 : cloth, .97 + .1 * sin(17 * a + .1 * cos(7 * h))),
    crease: lord ? 4.11 : 2.98,
  })
  const vest = new Piece()
  inset(vest, s.body, waistcoat, [[-.25, -.023], [-.316, .47], [-.081, .791]],
    [[.25, -.023], [.316, .47], [.081, .791]], 4, 16, 32, 1.7)
  for (const k of sides) {
    welt(vest, s.body, fade(waistcoat, 1.52), [[k * .341, .061], [k * .346, .528], [k * .31, .65]], 1.8, 4.9)
    pocket(s, k * 1.03, .278, .569, .167, fade(cloth, 1.21), cloth, 0x493225, .033 * k)
    if (double) fasten(s, k * .417, .126, lapel - .035, buttons, 0x8b6f4b, 8.38)
  }
  fasten(s, -.018, .034, lapel - .031, buttons + 2, lord ? brass : 0xab9170, 5, 9)
  garment(s, 'Figured waistcoat', vest, yarn(f, lord ? 'damask' : 'satin', .36), 'Fabric')
  revers(s, paper, fade(cloth, 1.35), lapel, width)
  if (id === 'curly') bow(s, 'Spotted bow tie', 0, .906, .38, .079, cravat, flax, 23)
  else tie(s, cravat, lapel + .039, lord ? .21 : .141, id === 'twin2' ? .071 : -.041)
  if (lord || id === 'nibs' || id === 'twin1') watch(s, lord ? brass : pewter, lord)
  pocket(s, .692, .716, .381, .148, cloth, fade(cloth, 1.13))
  if (lord) {
    const flower = new Piece()
    for (let j = 0; j < 17; j++) flower.patch(9, 8, (u, t) => {
      const a = j * 2.39996 + (u - .5) * (.56 + .83 * t)
      const r = (j * .027 + .58) * (.018 + t) * .16
      return [s.body(.732 + r * cos(a), .806 + .314 * r * sin(a), 16 + 14 * sin(2.4 * t) + 3 * cos(7 * u)),
        fade(0xefdbca, .63 + .36 * t)]
    })
    stitch(f, 'Ivory carnation', flower, yarn(f, 'satin', .17))
  }
  seams(s, fade(cloth, 1.77), fade(cloth, .7))
  cuff(s, cloth, fade(cloth, 1.37), 0x775743, double ? .108 : .081, 1.7)
  shoes(s, fitting, lord ? 'button' : 'oxford', id === 'curly' ? 0x5b3524 : 0x282328, 0x4b392e)
  finishSuit(s, 'cloth', .61)
}

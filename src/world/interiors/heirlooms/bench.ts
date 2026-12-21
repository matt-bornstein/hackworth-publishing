import { brass, bronze, ebony, gilt, ivory, mahogany, rosewood, satinwood, tone, type Paint } from '../../../furniture/finishes'
import { front, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { group } from '../../workshop'
import { place } from '../curios'
import { craft, darkWood, enamel, fabric, flat } from '../studio'

export type Model = (m: Workshop) => void
const { sin, cos } = Math
export const jade = enamel(0x265d55)
export const oxblood = enamel(0x772f23)
export const cord = fabric(0x42342b)

/** A freestanding arrangement owns one oriented footprint, no matter how
 * many small things sit in or on it. Match the height of the pile carpet. */
export function exhibit(s: Stage, name: string, [x, z, yaw]: P, w: number, d: number, draw: Model) {
  const base = place(s, x, z, w, d, yaw)
  base.name = name
  const carpet = ['parlor', 'salon', 'crimson', 'lunch'].includes(s.id) ? [4, 2.7]
    : ['tea', 'reunion', 'preparations', 'shirts'].includes(s.id) ? [3.07, 2.04] : [0, 0]
  const model = craft(base, name, draw)
  if (Math.abs(x) < carpet[0] && Math.abs(z + .1) < carpet[1]) model.position.y = .01
  return base
}

/** Accessories placed on an existing surface, with no new obstacle. */
export function accent(s: Stage, name: string, [x, y, z]: P, yaw: number, draw: Model) {
  const base = group(s.fixed, x, y, z, yaw)
  base.name = name
  craft(base, name, draw)
}

/** Demilune feet, tapered reeded legs and cross-banded top. */
export function stand(m: Workshop, w: number, d: number, h: number, finish = mahogany) {
  m.block(finish, [0, h - .027, 0], [w, .054, d], .009, .051)
  m.outline(brass, [0, h - .017, 0], oval(w, d, .051), .005, 7)
  m.outline(satinwood, [0, h, 0], oval(w - .053, d - .053, .036), .003)
  for (const k of signs) {
    const a = w / 2 - .082, b = d / 2 - .082
    m.block(darkWood, [0, h - .092, k * b], [a * 2, .081, .038], .005)
    m.block(rosewood, [k * a, h - .092, 0], [.038, .081, b * 2], .005)
    m.block(gilt, [0, h - .115, k * (b + .019)], [a * 2, .006, .003])
    for (const j of signs) {
      const x = k * a, z = j * b
      m.turn(finish, [x, 0, z], [[.013,.027],[.034,.037],[.047,.024],[.083,.029],
        [.119,.026],[.144,.037],[.183,.033],[.2,.042],[.241,.026]], 18)
      m.flutes(finish, [x, 0, z], 10, [[.22,.03,0],[.265,.023,.003],
        [h-.205,.038,.005],[h-.171,.042,0]], .18)
      m.turn(finish, [x, 0, z], [[h-.192,.039],[h-.161,.053],[h-.134,.041],[h-.053,.046]], 20)
      for (const [y, r] of [[.01,.03],[.19,.041],[h-.171,.052]]) m.disc(brass, [x,y,z], r, .016, 16)
    }
  }
}

/** Reeds change from over to under at each upright. */
export function basket(m: Workshop, p: P, r: number, h: number, handle = true) {
  const straw = flat(0xc39555), willow = flat(0x946537)
  m.at(p, [0,0,0], () => {
    m.turn(willow, [0,0,0], [[0,r*.74],[h*.22,r*.813],[h*.92,r*.968],
      [h*.98,r*.966],[h*.92,r*.939],[.024,r*.705]], 36, .734)
    radial(24, a => {
      const point = (v: number): P => [r * (.74 + .26*v) * sin(a), h*v, r * (.74 + .26*v) * .734 * cos(a)]
      m.rod(willow, point(.01), point(1), .007)
    })
    const n = Math.max(6, Math.round(h / .015))
    for (let j = 0; j < n; j++) {
      const t = (j + .5) / n
      m.tube(tone(straw, .84 + .113*cos(j*8)), sequence(96, i => {
        const a = i * tau / 96, bound = r * (.741 + .26*t) + .0065*cos(12*a + j*pi)
        return [bound*sin(a), h*t, bound*.734*cos(a)]
      }), .007, 5, 0, true)
    }
    m.outline(straw, [0,h,0], ring(r, 48, r*.734), .015, 9)
    if (handle) m.tube(willow, sequence(41, i => {
      const a = i * pi / 40
      return [-r*cos(a), h+r*.967*sin(a), .004]
    }), .019, 12, 0, false, .034)
  })
}

/** A dial in a vertical face. The minute ticks, indices and pair of blued
 * hands are separate parts; the hand settings belong to the individual visit. */
export function dial(m: Workshop, p: P, r: number, hour: number, minutes: number) {
  m.at(p, front, () => {
    m.turn(bronze, [0,0,0], [[-r*.18,r],[0,r],[.032*r,.943*r],[.046*r,.891*r]], 64)
    m.disc(ivory, [0,.056*r,0], .889*r, r*.024, 64)
    m.hoop(gilt, [0,.045*r,0], r*.941, r*.043, 64, 8)
    m.hoop(brass, [0,.076*r,0], r*.608, r*.011, 54)
    radial(60, (a, i) => {
      m.at([0,0,0], [0,-a,0], () => {
        m.block(ebony, [0,r*.074,-r*.812], [r*(i%5 ? .014 : .031),r*.01,r*(i%5 ? .044 : .103)])
        if (i%5) return
        m.bead(brass, [0,r*.073,-r*.696], [r*.026,r*.009,r*.046], 10)
      })
    })
    for (const [a, length, y] of [[(hour+minutes/60)*pi/6,.528,.1],[minutes*pi/30,.732,.158]]) {
      m.at([0,r*y,0], [0,-a,0], () => {
        m.rod(ebony, [0,0,r*.141], [0,0,-length*r], r*.033, r*.009)
        m.hoop(ebony, [0,0,-length*r*.69], .054*r, .016*r, 18)
      })
    }
    m.bead(gilt, [0,.177*r,0], .054*r, 12, 6)
  })
}

/** Hand-stitched footwear with stacked soles, toe seams and a heel. */
export function shoes(m: Workshop, p: P, tall: boolean, leather: Paint = enamel(0x573321)) {
  for (const k of signs) m.at([p[0]+.092*k,p[1],p[2]+k*.022], [0,.141*k,0], () => {
    m.block(ebony, [0,.017,-.057], [.093,.034,.109], .008, .023)
    m.block(ebony, [0,.038,.043], [.119,.024,.284], .008, .051)
    m.bead(leather, [0,.068,.059], [.061,.05,.127], 24, 10)
    m.bead(leather, [0,.088,-.011], [.069,.077,.078], 20, 9)
    const h = tall ? .483 : .143
    m.turn(leather, [0,0,-.037], [[.043,.051],[.084,.067],[tall ? .133 : .095,.061],[h*.734,.056],
      [h*.89,.073],[h,.078],[h,.067],[h-.044,.064,.39]], 24, 1.12)
    m.outline(tall ? satinwood : brass, [0,h-.012,-.037], ring(.077,28,.087), .005)
    m.tube(tone(leather,1.69), sequence(17, i => {
      const a = pi*i/16
      return [.055*cos(a),.068+.044*sin(a),.118-.019*sin(a)]
    }), .0028)
    if (!tall) for (let i=0; i<5; i++) {
      m.rod(ivory, [-.028,.141-i*.005,.031+i*.008], [.028,.138-i*.005,.035+i*.008], .0016)
    }
  })
}

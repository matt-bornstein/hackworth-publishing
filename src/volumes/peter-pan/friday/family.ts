import { Euler, Quaternion, type Group, type Mesh, type MeshPhysicalMaterial, type Object3D, type Vector3 } from 'three'
import { sequence } from '../../../furniture/workshop'
import { ease, hold, peak, point, vec, type Direction, type Performer } from '../direction'
import { half, nurse, reach, type Nursery } from '../firsts/room'
import { prop } from '../props'
import { ink, work } from '../props/bench'
import { basin, dish } from './draught'
import { tumbler } from './grasp'

export type Nurse = ReturnType<typeof nurse>
export type Family = ReturnType<typeof family>
export type Dose = ReturnType<typeof doses>
type Subject = Performer | Vector3 | Object3D
export const up = () => vec(0, 1, 0)
export const down = () => vec(0, -1, 0)
export const rotation = (pitch: number, yaw: number, roll = 0) =>
  new Quaternion().setFromEuler(new Euler(pitch, yaw, roll, 'YXZ'))

/** The eyes go first, just before a question or change of speaker.
 * The transition is in breaths, not fractions of a long/short paragraph. */
export function gaze(d: Direction, p: number, a: Performer, from: Subject, ...marks: [number, Subject][]) {
  const t = d.phase(p)
  for (const [at, to] of marks) {
    const u = ease(t - d.phase(at), -.19, .23)
    if (u < 1) {
      a.watch(from, 1 - u)
      if (u) a.watch(to, u)
      return
    }
    from = to
  }
  a.watch(from)
}

export function family(d: Direction, n: Nursery) {
  const father = d.actor('georgeEvening', .36, .1, -.96)
  const mother = d.actor('maryEvening', -.75, .55)
  const michael = d.actor('michael', -.27, 1.03, -half)
  const wendy = d.actor('wendy', -.43, .36, 1.59)
  const john = d.actor('john', 1.01, .86, -2.09)
  const bowl = dish(d.s)
  bowl.root.rotation.y = -half
  n.window(0, 0, 1)
  n.nights(0, 0, 0)
  n.gas(.65)
  n.fire(.93)
  return { d, n, father, mother, wendy, michael, john, bowl }
}

/** Keep the two treatments quite distinct. Michael's is amber and barely
 * fills a teaspoon. His father's white mixture stays behind the glass even
 * at the height of the conjuring trick. The spoon can change hands, but
 * the bowl of it must always be face-up on the approach. */
export function doses({ d }: Family) {
  const spoon = prop(d.s, 'spoon'), glass = prop(d.s, 'glass')
  spoon.name = 'Michael’s spoon'
  glass.name = 'Father’s measuring glass'
  // Graduations fired into the high points of two opposite facets.
  work(glass, 'Half-drachm graduations', 'enamel', m => {
    for (const side of [-1, 1]) for (let i = 0; i < 16; i++) {
      const y = -30 + 4 * i, u = (y + 40) / 79
      m.tube(ink(0x40364c), sequence(15, j => {
        const a = (j - 7) * (i % 4 === 0 ? .033 : i % 2 === 0 ? .019 : .012)
        const r = 28.49 + u * 4.18 + Math.sin(Math.PI * u)**.66 * (.5 + .5 * Math.cos(16 * a)) * 1.25
        return [r * Math.sin(a), y, side * r * Math.cos(a)]
      }), i % 4 === 0 ? .51 : .32, 5)
    }
  })
  const bottle = prop(d.s, 'bottle')
  bottle.name = 'The bottle nobody lost'
  bottle.position.set(-4.79, .953, -.79)
  tincture(bottle, 0xfff2d3, .94)
  bottle.userData.fill(.28)
  return { spoon, glass, bottle }
}

export function tincture(bottle: Group, tint: number, opacity: number) {
  const liquid = (bottle.getObjectByName('liquid') as Mesh).material as MeshPhysicalMaterial
  liquid.color.setHex(tint)
  liquid.opacity = opacity
}

/** The cavity solver clips to the world waterplane. Work in the frame of
 * apparent gravity while braking; when the glass stops, a damped remnant
 * of the wave still climbs alternate sides. No volume is lost. */
export function meniscus(glass: Group, t: number, amount: number, slosh: number) {
  const q = glass.quaternion.clone()
  glass.quaternion.premultiply(rotation(slosh * Math.sin(12.4 * t), 0, .68 * slosh * Math.cos(9.2 * t)))
  glass.userData.fill(amount, t)
  glass.quaternion.copy(q)
}

export const spoonRest = (a: Performer) => a.local(-.159, 1.18, .33)
export const glassRest = (a: Performer) => a.local(-.214, 1.16, .323)
export const offered = vec(-.083, 1.055, .343)
export const crock = vec(-1.254, .047, 3.017)

export function spoonAtJaw(spoon: Group, nana: Nurse) {
  spoon.position.copy(point(nana.jaw))
  spoon.rotation.set(-half, nana.root.rotation.y + Math.PI, 0, 'YXZ')
}

/** Wendy offers the glass on her right palm, the other hand steadying it
 * low down. George's right hand comes in above hers on the opposite side.
 * Only after the thumb has closed does the weight leave the little palm. */
export function passGlass({ wendy: w, father: g }: Family, glass: Group, p: number, t: number) {
  const rest = w.local(.007, 1.164 + .016 * Math.sin(6.3 * t), .348)
  const at = rest.lerp(offered, ease(p, 61.04, 61.81))
  const support = 1 - ease(p, 62.142, 62.271), cradle = 1 - ease(p, 61.886, 62.08)
  const take = ease(p, 61.58, 62.116)
  const rush = (1 - ease(p, 61, 61.88)) * ease(p, 60.32, 60.53)
  glass.rotation.set(.081 * rush * Math.sin(9.1 * t), -.34, .066 * rush * Math.sin(6 * t), 'YXZ')
  const under = w.hand('right', at.clone().add(vec(0, -.052, 0)), support, .22, .13, up())
  w.hand('left', at.clone().add(vec(-.017, -.026, -.024)), cradle, .43, .31, vec(.3, 0, 1))
  if (p < 62.13) {
    const grip = under.add(vec(0, .052, 0))
    tumbler(g, glass, grip.clone().add(vec(.06 * (1 - take), 0, 0)), take, .009)
    glass.position.copy(grip)
  } else {
    const lift = ease(p, 62.13, 62.34)
    glass.position.copy(tumbler(g, glass, at.lerp(glassRest(g), lift), 1, .009))
  }
  meniscus(glass, t, 1, .19 * rush + .065 * peak(p, 62.14, 62.21, 62.35))
}

/** Mary cups BOTH sides, then brings her nose to the inside of the lip.
 * She never drinks. The bowl stays right way up through her discovery. */
export function smell({ mother: m, bowl }: Family, p: number, t: number) {
  const grip = hold(p, 86.42, 86.553, 87.098, 87.179)
  const sniff = hold(p, 86.557, 86.64, 86.719, 86.806)
  const recoil = peak(p, 86.695, 86.757, 86.85)
  const mouth = m.at('lips', 0, .032, .017).add(vec(-.106, -.091, 0))
  const held = m.at('chest', 0, -.132, .31)
  const position = reach(p, [86.556, basin], [86.64, mouth], [86.719, mouth],
    [86.816, held], [86.985, held], [87.098, basin])
  position.y += .009 * sniff * Math.sin(12 * t) - .034 * recoil
  bowl.root.position.copy(position)
  for (const k of [-1, 1]) {
    const mark = point(bowl.root, k * .133, .046, 0)
    m.hand(k < 0 ? 'right' : 'left', mark, grip, .44, .21, vec(0, .57, k))
  }
}

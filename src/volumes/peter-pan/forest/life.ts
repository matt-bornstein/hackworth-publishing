import { Group, MathUtils } from 'three'
import { tone } from '../../../furniture/finishes'
import { pi, sequence, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, random, spark } from '../../../world/workshop'
import type { Visit } from '../story'
import { at, phase } from '../time'
import type { Site } from './layout'
import { amber, make, milk, skin } from './woodcraft'

const { cos, sin } = Math

// A hawkmoth in the wood at dusk; a pair of bright forewings and
// swallowtails in the spring. The fold, eyespots and veins move together.
function imago(late: boolean) {
  const body = new Group()
  const dark = skin(0x352c35)
  make(body, 'Clubbed antennae and abdomen', m => {
    m.bead(dark, [0, 0, 0], [.006, .005, .029], 12, 9)
    m.bead(skin(0x886944), [0, .002, .012], [.007, .007, .011], 14, 7)
    m.bead(dark, [0, .004, .024], .006)
    for (const k of [-1, 1]) {
      m.bead(skin(0x42637a), [k * .0041, .006, .027], .0023)
      const tip: P = [.012 * k, .018, .049]
      m.tube(dark, [[0, .005, .024], [.01 * k, .017, .038], tip], [.00067, .00034, .00042], 5, 8)
      m.bead(dark, tip, .0012)
      for (let j = 0; j < 3; j++) {
        const z = -.012 + .01 * j
        m.tube(dark, [[.004 * k, 0, z], [.009 * k, -.005, z], [.009 * k, -.012, z + .006]], .00063, 5)
      }
    }
    if (late) m.bead(tone(amber, 2.9), [0, -.001, -.019], [.004, .004, .009], 12, 8)
  })
  for (const sign of [-1, 1]) {
    const wing = group(body, .003 * sign, 0, 0)
    wing.name = sign < 0 ? 'port wing' : 'starboard wing'
    make(wing, 'Scalloped wing · margins and eyes', m => {
      for (const fore of [false, true]) {
        const at = (u: number, t: number, relief = 0): P => {
          const scallop = .0027 * sin(31 * u) * t ** 5
          const edge = fore ? .074 - .04 * (1 - u) ** 2 - .009 * u ** 5 : .044 - .011 * cos(u * 6.71)
          const tip = (fore ? .06 : -.055 - (late ? 0 : .027 * (1 - u) ** 11)) - .053 * (1 - u) * (fore ? 1 : -1)
          const z = (u - .5) * .017 + (fore ? .012 : -.008)
          return [sign * (t * edge + scallop), .005 * sin(t * pi) + .003 * t * (u - .5) + relief,
            z + (tip - z) * t]
        }
        const field = milk(late ? (fore ? 0xf8e4ab : 0xd49464) : fore ? 0x31ade7 : 0x31538a)
        m.patch(field, 32, 9, (u, v) => [...at(u, v), .96 + .26 * sin(u * 19), u, v])
        m.patch(milk(0x282337), 32, 2, (u, v) => [...at(u, .88 + .12 * v, .00017), 1, u, v])
        for (let j = 0; j <= 7; j++) {
          m.tube(dark, sequence(9, n => at(j / 7, n / 8, .00029)), [.00061, .00019], 4)
        }
        const p = at(.64, .68, .00037)
        m.bead(dark, p, [.006, .00076, .005], 12)
        m.bead(skin(fore ? 0xffcb67 : 0xfff8d7), [p[0], p[1] + .00073, p[2]], [.0033, .00056, .003], 11)
      }
    })
  }
  return body
}

export function life(s: Stage, v: Visit, site: Site) {
  // A light fall has already passed. Leave the motionless avenue in XIII
  // to Peter, the swallow and the silent crocodile.
  if (site === 'shore') return
  const rng = random(1711)
  const model = imago(s.late)
  const banks = site === 'canopy' ? [[-4, .21], [3.24, 5.35], [-7, -1.46], [6.87, -.53]]
    : [[11.21, -9.93], [-13.31, 9.49], [13.09, 10.63], [-3.31, -2.62], [4.06, 3.46]]
  const moths = banks.flatMap(([x, z], i) => Array.from({ length: i === 0 ? 5 : 3 }, (_, j) => {
    const body = model.clone()
    body.name = s.late ? 'Hawkmoth · pools of light' : 'Swallowtail · above the windfall'
    const y = i === 0 && site !== 'canopy' ? -.23 : s.heightAt(x, z)
    body.scale.setScalar(.66 + .49 * rng())
    s.live.add(body)
    const left = body.getObjectByName('port wing')!, right = body.getObjectByName('starboard wing')!
    const halo = s.late && j !== 1 ? spark(body, 0, 0, -.02, 0xffcf64, .169, .47) : null
    const glow = s.late && i === 0 && j === 0 ? s.lightAt(x, y, z, 0xffce72, .093, .75) : null
    const start = rng() * 43, pace = .71 + .49 * rng(), reach = .43 + .65 * rng()
    return (time: number) => {
      const t = time * pace + start
      const hover = MathUtils.smoothstep(cos(.61 * t), -.57, .8)
      body.position.set(x + reach * sin(t), y + .51 + .34 * sin(1.4 * t) + .81 * hover, z + reach * .54 * sin(2 * t))
      body.rotation.set(-.38 * cos(1.4 * t), Math.atan2(cos(t), 1.08 * cos(2 * t)), .19 * cos(3 * t), 'YXZ')
      left.rotation.z = -.39 - .88 * sin(65 * t) * (.64 + .36 * hover)
      right.rotation.z = -left.rotation.z
      const shimmer = .76 + .22 * cos(5.1 * t)
      halo?.scale.setScalar(.163 * shimmer)
      if (glow) {
        glow.position.copy(body.position)
        glow.intensity = .091 * shimmer
      }
    }
  }))
  const still = v.beat === 'answer' ? phase(6, at(6, 120, 'still as the children')) : Infinity
  const wake = v.beat === 'cane' ? phase(5, at(5, 1, 'woke into life')) : 0
  s.script!.details.push((time) => {
    const t = Math.max(wake, Math.min(time, still))
    for (const move of moths) move(t)
  })
}

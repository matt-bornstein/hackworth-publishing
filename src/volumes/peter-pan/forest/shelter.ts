import { Vector3 as V, type Matrix4 } from 'three'
import { tone } from '../../../furniture/finishes'
import { front, pi, radial, sequence, tau, type P, type Workshop } from '../../../furniture/workshop'
import { OldGrowth } from '../../../world/botany/bark'
import { Growth, leaves, plant, radial as polar, spiral } from '../../../world/botany/growth'
import { leaf, pleated } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { group, random, spark } from '../../../world/workshop'
import { shelter } from './layout'
import { amber, fibre, frame, grain, make, moss, origin, rind, skin, willow, wood } from './woodcraft'

const { cos, max, sin } = Math

// Tootles' kindling. Slivers of amber sap cling to the last cut in each
// branch. A few peeled sticks on the top are just the size for whistles.
function store(m: Workshop) {
  const rng = random(557)
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6 - j; i++) {
    const x = .104 * (i - 2.5 + j * .5), y = .046 + j * .087
    const cut = -.36 - .12 * rng()
    m.tube(j > 3 ? willow : rind, [[x, y, cut], [x + .017, y, -.11], [x, y + .016, .36]],
      [.053, .055, .048], 13, 11)
    m.at([x, y, cut], front, () => {
      m.disc(wood, origin, .051, .002)
      for (const r of [.017, .027, .038]) m.hoop(tone(willow, .72), [0, -.001, 0], r, .0015, 14, 4)
      if (j < 4) m.bead(skin(0x9d3215), [.016, -.005, .02], [.006, .004, .014])
    })
  }
  for (const z of [-.211, .13]) {
    m.tube(fibre, [[-.32, 0, z], [-.18, .32, z], [0, .462, z], [.16, .36, z], [.32, 0, z]], .011, 9, 28, false, .056)
  }
}

/** A fallen giant caught by its twin. These are roots, not an artificial
 * door frame; the little trunk is approached beneath their natural arch. */
export function holloway(s: Stage, winter: boolean) {
  const { x, z } = shelter, y = s.heightAt(x, z)
  const haunt = group(s.fixed, x, y, z)
  haunt.name = 'The windthrow · Tootles’ cache'
  const rng = random(563), roots = new OldGrowth(921, 0xebe3cc)
  const ferns = new Growth(p => max(0, p.y - 2.31) * .047)
  for (const side of [-1, 1]) {
    const path = [new V(1.64 * side, -.19, -.06), new V(1.69 * side, .67, .03),
      new V(1.73 * side, 1.22, -.14), new V(1.51 * side, 1.98, -.09),
      new V(1.07 * side, 2.45, -.17), new V(.41 * side, 2.72, .07),
      new V(-.415 * side, 2.84 + .19 * side, -.03), new V(-1.74 * side, 2.65, .16)]
    roots.bough(path, [.41, .38, .31, .29, .275, .19, .138, .048], 0)
    s.block(x + side * 1.67, z, .91, 1.14)
    for (let i = 0; i < 12; i++) {
      const k = i % 5 + 1
      const a = spiral * i
      const p = path[k]
      const q = p.clone().add(polar(a, .82, .64))
      const tip = q.clone().add(polar(a + .37, .34, .36))
      const fork = [p, p.clone().lerp(q, .5).add(polar(a - 1.91, .13, .09)), q, tip]
      // Nothing hangs into the entrance below head height.
      if (k < 3) for (const part of fork.slice(1)) part.x = side * (1.64 + rng() * .27)
      roots.bough(fork, [.089, .072, .041, .012], 1)
      for (let j = 0; j < 8; j++) {
        const color = winter ? 0xafb9a6 : j % 2 ? 0x709047 : 0x99aa53
        leaf(ferns, 'oak', q.clone().lerp(tip, j / 7), polar(j * spiral, .25, .16 * sin(j)), .084, color, i)
      }
    }
    for (let i = 0; i < 55; i++) {
      const t = i / 55
      const p = path[4].clone().lerp(path[5], t)
      p.z -= .14 * (1 + sin(i))
      p.y += .171
      pleated(ferns, p, polar(i * spiral, .35 + rng() * .57, -.187 + .74 * rng()), .062,
        .19 + .18 * rng(), winter ? 0xc9ccaf : 0x669749, 2, .86 * sin(i))
    }
    make(haunt, 'Kindling bound under the roots', store, [frame(1.09 * side, 0, -.53, -.16 * side)])
    s.block(x + 1.09 * side, z - .55, .79, 1.03)
  }
  plant(haunt, roots.finish('A span of exposed root'), grain('bark'))
  plant(haunt, ferns.finish('The green crest of the windthrow'), leaves())
  make(haunt, 'A screen of dry sticks and fern seed', m => {
    for (let i = 0; i < 21; i++) {
      const x = (i - 10) * .141, h = 2.22 + .38 * cos(x * 2.9)
      m.tube(rind, [[x, -.061, 1.09], [x + .04, h * .6, 1.131], [x - .081, h, 1.07]],
        [.055, .036, .024], 9, 13)
    }
    for (let i = 0; i < 28; i++) {
      m.tube(i % 3 ? willow : rind, sequence(83, j => [
        (j - 41) * .036, i * .068 + .04 * sin(j / 17 + i), 1.106 + .079 * cos(j * pi / 4 + i * pi),
      ]), .026, 6)
    }
    for (const side of [-1, 1]) m.at([side * 1.33, 1.78, -.169], [0, side, 0], () => {
      m.bead(amber, origin, [.047, .081, .048], 16, 9)
      radial(9, a => m.tube(willow, [[0, -.127, 0], [.064 * sin(a), -.014, .064 * cos(a)], [0, .136, 0]], .006, 5, 13))
      m.rod(rind, [0, .12, 0], [.18 * side, .23, .068], .013)
    })
  })
  s.block(x, z + 1.14, 3.16, .36)
  for (const side of [-1, 1]) spark(haunt, side * 1.33, 1.78, -.17, 0xffbf54, .68, .23)
  s.lightAt(x - 1.33, y + 1.78, z - .21, 0xffca70, .96, 3.24)
}

// A small place to gather the fruit and berries that go into Wendy's
// first frock. Branches carry fruit right down to a child's hand.
export function mulberry(s: Stage) {
  const x = 13.81, z = 11.91
  const grove = group(s.fixed, x, s.heightAt(x, z), z)
  grove.name = 'The dye tree · fruit and a gathering basket'
  const stem = new OldGrowth(634, 0xf8d9aa)
  const sprigs = new Growth(p => max(0, p.y - .74) * .013), rng = random(3572)
  const trusses: Matrix4[] = []
  stem.bough([new V(0, -.33, 0), new V(.089, .76, 0), new V(-.12, 1.54, .04), new V(.04, 2.54, 0)],
    [.54, .31, .267, .137], 0)
  for (let i = 0; i < 22; i++) {
    const a = i * spiral, h = 1.26 + .077 * i
    const q = polar(a, 1.21 + .46 * rng(), h + .69)
    const tip = q.clone().add(polar(a + .31, .46, i < 6 ? -.84 : .33))
    const arm = [new V(.021, h - .63, 0), polar(a - .21, .614, h + .52), q, tip]
    stem.bough(arm, [.121, .086, .041, .021], 1)
    for (let k = 0; k < 7; k++) {
      const joint = arm[1].clone().lerp(q, k / 6)
      const end = joint.clone().add(polar(a + (k % 2 ? 1 : -1), .61, .39 * rng()))
      sprigs.sweep([joint, end], [.024, .006], 6, 0x6b4421)
      for (let j = 0; j < 12; j++) {
        const bud = joint.clone().lerp(end, j / 11)
        leaf(sprigs, 'rose', bud, polar(a + j * spiral, .244, .17 * sin(j)), .082,
          j % 3 ? 0x6c8838 : 0x91983a, rng() * tau)
      }
      if (k % 3 === 0) trusses.push(frame(end.x, end.y, end.z, a, .6 + .58 * rng()))
    }
    if (i < 6) {
      trusses.push(frame(tip.x, tip.y, tip.z, a))
      s.block(x + tip.x, z + tip.z, .48, .43)
    }
  }
  s.block(x, z, 1.22, 1.18)
  plant(grove, stem.finish('Mulberry · drooping forks'), grain('bark'))
  plant(grove, sprigs.finish('Mulberry · saw-toothed tips'), leaves())
  make(grove, 'Clusters of ripe and unripe berries', m => {
    m.tube(rind, [[0, 0, 0], [.01, -.081, .033], [.028, -.194, .04]], [.007, .004, .002], 5, 9)
    for (let j = 0; j < 21; j++) {
      const a = j * spiral, r = .018 + .021 * sin(j * pi / 19)
      const p: P = [.02 + r * sin(a), -.083 - j * .006, .04 + r * cos(a)]
      m.bead(skin(j < 4 ? 0xcf4a30 : j % 3 ? 0x462341 : 0x741f30), p, [.016, .019, .016], 8, 5)
    }
  }, trusses)
  const basket = group(s.fixed, x - 1.55, s.heightAt(x - 1.55, z + 1.47), z + 1.47)
  make(basket, 'The dye tree · a full basket', m => {
    m.turn(willow, origin, [[0, .18], [.29, .273], [.33, .26]], 26, 1, false)
    m.bead(moss, [0, .27, 0], [.242, .079, .242], 32, 9)
    for (let i = 0; i < 16; i++) m.hoop(rind, [0, i * .019, 0], .183 + .0059 * i, .008, 44)
    m.tube(fibre, sequence(28, i => [.262 * cos(i * pi / 27), .29 + .38 * sin(i * pi / 27), 0]), .019, 8, 0, false, .053)
    for (let i = 0; i < 83; i++) {
      const a = i * spiral, r = .228 * Math.sqrt(i / 83)
      m.bead(skin(i % 3 ? 0x732533 : 0x371c38), [r * sin(a), .37 - .83 * r * r, r * cos(a)], .026, 9)
    }
  })
  s.block(basket.position.x, basket.position.z, .56, .55)
}

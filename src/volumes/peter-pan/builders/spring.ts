import { radial, sequence, tau } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { prop } from '../props'
import { bronze, flax, ink, joint, mark, oak, work } from '../props/bench'
import { east, home, necklace, north, path } from './people'

const { sin, cos, PI } = Math

/** The flexible head stays flat on the threshold even as the shaft tips
 * through the two hands. The knot, not the centre of the broom, is the
 * pivot; the bottom row of splayed twigs describes the path of the leaves. */
function broom(d:Direction) {
  const brush = joint(d.s.live, 'The spring broom')
  const stem = joint(brush, 'Broom · hazel handle', 0, .191)
  const dice = random(1765)
  work(brush, 'Spring broom · broomcorn and split rush', 'oak', m => {
    const shades = [ink(0xe6bb73), ink(0xd2a450), ink(0xae793d), ink(0xc49865)]
    radial(219, (a, i) => {
      const u = Math.sqrt(dice())
      const b = a + .14 * dice()
      m.tube(shades[i % shades.length], sequence(7, j => {
        const f = j / 6
        return [(18 + 103 * f ** 1.43) * sin(b) * u + 4 * sin(a + f * 4.1),
          213 - f * (207 + dice() * 6), (18 + 29 * f) * cos(b) * u]
      }), [2.1, 2.45, 1.04], 6)
    })
  })
  work(brush, 'Spring broom · two lashings', 'cloth', m => {
    for (const y of [127, 169]) {
      const wire = y > 150 ? ink(0x6e3229) : flax
      m.tube(wire, sequence(192, j => {
        const h = y + j * .088, t = (213 - h) / 207
        return [(21 + 103 * t ** 1.43) * sin(tau * j / 32), h, (20 + 29 * t) * cos(tau * j / 32)]
      }), 2.23, 8, 0, false, 18)
    }
  })
  work(stem, 'Spring broom · shaped hazel', 'oak', m => {
    m.turn(oak, [0, 0, 0], [[-18, 14], [-6, 16], [56, 14], [264, 13], [620, 11], [901, 12],
      [931, 14], [946, 18], [960, 17], [971, 8], [973, 0]], 28)
    for (let i = 0; i < 18; i++) m.bead(ink(0x60382c), [12 * sin(i * 6.7), 72 + i * 41, 12 * cos(i * 6.7)],
      [1.7, 6, 1.7], 9, 6)
  })
  work(stem, 'Spring broom · ferrule and tack', 'brass', m => {
    m.turn(bronze, [0, 0, 0], [[0, 17], [4, 18], [9, 17], [37, 16], [41, 18], [45, 15]], 32)
    m.bead(bronze, [0, 21, 16], 3.4, 16, 7)
  })
  return {
    brush, stem,
    low:mark(stem, 'Lower grip', 0, .616, 0),
    high:mark(stem, 'Upper grip', 0, .84, 0),
  }
}

export function spring(d:Direction) {
  const wendy = d.actor('wendySpring', .31, 1.6, -1.32)
  const peter = d.actor('peter', -.88, 1.64, 1.81)
  const acorn = necklace(d, wendy)
  const { brush, stem, low, high } = broom(d)
  const cloth = prop(d.s, 'handkerchief')
  d.s.view(-.02, 4.88, -.11, 1.54, 1.02)
  d.follow(wendy)
  d.cue(65, 'An unchanged boy, a taller Wendy and the very same house, this time high among the nests.')
  const ache = d.word(65, 'pained', 'She touches a much remembered piece of brass. He is already at the window.')
  const year = d.word(65, 'past year', 'A long look at the old knocker, while Peter brushes at a smudge.')
  const yesterday = d.word(65, 'yesterday', 'She opens one hand as if to ask. For him there is no interval to explain.')
  const long = d.word(65, 'long year', 'Wendy pulls down the hem that used to reach her knees.')
  const wait = d.word(65, 'waiting', 'Her hands come to rest. Peter catches the toggle and waits for her to look up.')
  const same = d.word(65, 'exactly', 'Lift the leaves and rise with them. She cannot help following him with her eyes.')
  const spell = d.word(65, 'fascinating', 'An extravagant flick of the duster. The two faces break into smiles together.')
  const lovely = d.word(65, 'lovely', 'Catch the handle lower down with the free hand; gather the first drift.')
  const clean = d.word(65, 'spring cleaning', 'A sharp left stroke, then reach back for the ones that got away.')
  const house = d.word(65, 'little house', 'Send last year’s leaves out through the open door. Peter dusts the fanlight.')
  const tops = d.word(65, 'tree tops', 'The last handful spins off towards the nests. Wendy follows it, laughing.')
  const h = home(d, p => ({ door:1, fire:.23, smoke:.12, blinds:1 - ease(p, wait, spell) }))
  const gather = mix(spell, lovely, .5)
  const back = mix(clean, house, .57)
  const sweep = (p:number) => path(p,
    [65, vec(.46, 0, 1.94)], [wait, vec(.36, 0, 1.86)],
    [gather, vec(.34, .021, 1.59)], [lovely, vec(.29, 0, 1.72)], [clean, vec(-.29, 0, 1.92)],
    [back, vec(.34, .017, 1.79)], [house, vec(-.11, 0, 2.16)], [tops, vec(-.37, 0, 2.43)],
    [66, vec(-.36, 0, 2.47)])
  const dust = sequence(11, j => {
    const leaf = prop(d.s, 'leaf')
    leaf.name = `Last year’s leaf · ${j + 1}`
    leaf.scale.setScalar(.54 + .34 * sin(7 * j) ** 2)
    const first = j < 5
    const hit = first ? mix(lovely, clean, .12 + .17 * j) : mix(back, house, .075 + .16 * (j - 5))
    const leave = first ? clean : house
    const start = sweep(hit).add(vec(-.029 + .024 * sin(j * 2.46), .014, .022 * sin(j * 7)))
    const drift = vec(-1.61 - .81 * sin(j * 1.8), .016, 2.86 + .69 * cos(1.16 * j))
    return { leaf, hit, start, leave, drift }
  })
  d.block(p => {
    const u = hold(p, long, wait, spell, gather)
    wendy.route(p, [year, .31, 1.6, -1.32], [wait, .29, 1.54, -1.41], [gather, .089, 1.29, -.31],
      [clean, .1, 1.49, -.13], [back, .09, 1.53, .17], [house, .12, 1.7, -.39], [tops, -.054, 2.03, -.67])
    wendy.mood.grief = .63 * hold(p, 65, ache, wait, spell)
    wendy.mood.tears = .44 * peak(p, year, long, spell)
    wendy.mood.smile = .74 * ease(p, same, lovely)
    wendy.mood.tilt = .22 * peak(p, wait, same, spell)
    wendy.mood.bend = .26 * u + .27 * peak(p, lovely, clean, back) + .29 * ease(p, back, house)
    wendy.mood.twist = -.3 * peak(p, lovely, clean, back) + .31 * peak(p, clean, back, house)
    wendy.watch(h.sole, hold(p, ache, year, yesterday, long))
    wendy.watch(peter, hold(p, long, wait, spell, lovely))
    wendy.watch(sweep(p), hold(p, spell, lovely, house, tops))
    wendy.watch(vec(-1.75, .67, 2.77), ease(p, house, tops))

    peter.route(p, [ache, -.88, 1.64, 1.81], [year, -.87, 1.64, north],
      [long, -.87, 1.64, north], [wait, -.83, 1.61, north],
      [spell, -.83, 1.61, north, .46], [gather, -.87, 1.83, 1.25, .39, .21, .29],
      [clean, -.52, 1.78, 2.44, .98], [house, -.14, 1.57, north, 1.21],
      [tops, -.74, 1.92, 1.72, .66, .11, -.23])
    peter.fly(ease(p, wait, same), .41)
    peter.mood.smile = .32 + .49 * ease(p, wait, spell)
    peter.mood.brow = .46 * peak(p, long, wait, spell)
    peter.watch(wendy, peak(p, long, wait, same) + hold(p, same, spell, gather, clean) + ease(p, house, tops))
    peter.watch(h.pulls[0], hold(p, ache, year, same, spell))
    peter.watch(vec(0, 2.2, 1.19), peak(p, lovely, clean, tops))
    brush.position.copy(sweep(p))
    // Pivot towards the centre of her own chest, even on the long
    // backhand stroke when one shoulder is nearly behind the other.
    const axis = wendy.local(.052, 1.25, .19).sub(point(stem))
    stem.quaternion.setFromUnitVectors(vec(0, 1, 0), axis.normalize())
    dust.forEach(({ leaf, start, hit, leave, drift }, i) => {
      const fly = ramp(p, leave, tops + .0028 * i)
      const bend = ease(p, hit, leave)
      leaf.position.copy(start).lerp(sweep(p).add(vec(-.086, .018, .018 * cos(i))), bend)
      if (p > leave) leaf.position.copy(sweep(leave)).add(vec(-.086, .018, .018 * cos(i)))
      leaf.position.lerp(drift, fly)
      leaf.position.y += (.21 + .58 * sin(i + 8) ** 2) * sin(PI * fly)
      leaf.rotation.set(east + 2 * PI * fly, i + 7 * fly, .62 * sin(PI * fly), 'YXZ')
    })
  })
  d.contact(p => {
    wendy.hand('left', point(high), 1, .92)
    wendy.hand('right', point(acorn), peak(p, 65, ache, yesterday), .47)
    wendy.hand('right', wendy.local(-.21, 1.08, .43), peak(p, year, yesterday, long), .17, .23, vec(0, 1, 0))
    wendy.hand('right', wendy.at('thighR', -.022, -.209, .093), peak(p, yesterday, long, same), .76)
    wendy.hand('right', point(low), ease(p, spell, lovely), .91)
    peter.hand('right', point(h.pulls[0]), hold(p, long, wait, spell, gather), .81)
    const wipe = path(p, [year, vec(-1.18, .93, 1.34)], [yesterday, vec(-1.02, .94, 1.34)],
      [wait, vec(-1.22, .97, 1.33)], [spell, vec(-1.12, 1.54, 1.42)],
      [gather, vec(-.74, 1.67, 2.06)], [clean, vec(-.39, 2.05, 1.49)],
      [house, vec(-.23, 2.25, 1.26)], [tops, vec(-.66, 1.71, 1.64)])
    cloth.position.copy(peter.hand('left', wipe, 1, .78))
    cloth.rotation.set(.12 + .56 * peak(p, spell, gather, clean), peter.yaw, -.47 * peak(p, year, yesterday, wait))
  })
}

import { Euler, Group, Quaternion } from 'three'
import { ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { foot } from '../procession/steps'
import { prop } from '../props'
import { unpin } from './caps'
import { provisions } from './carry'
import { builders, east, home, north, path, sleeper, temples, west, type Place } from './people'
import { chorus, foreman } from './song'

const { sin, cos, PI } = Math
export const company:Place[] = [
  [-1.93, 2.24, 1.98], [-1.26, 2.54, 2.13], [1.21, 2.52, -2.28], [1.87, 3.14, -2.26],
  [-.58, 3, 2.64], [.61, 3, -2.65], [1.87, 2.09, -1.88], [-1.91, 3.09, 2.08],
]
export const doorstep:Place = [-.128, 1.69, north]

export function knocker(d:Direction) {
  const { crew, peter, tootles, nibs, john } = builders(d)
  sleeper(d)
  provisions(d)
  const hat = prop(d.s, 'topper')
  const crown = hat.getObjectByName('crown')!
  // Let the monogrammed panel turn over on the grass, independent of
  // the brim going up to the roof. Neither piece is duplicated.
  d.s.live.add(crown)
  const focus = new Group()
  d.s.live.add(focus)
  d.s.view(-.05, 5.67, .16, 1.7, 1.44)
  d.guide(peter)
  d.guide(focus, 'John’s Sunday hat', true)
  d.cue(111, 'Turn their song into his order: a circular flourish presents the singers to themselves.')
  const claim = d.word(111, 'his own', 'A self-satisfied thumb to the chest. The boys exchange looks.')
  const inspect = d.word(111, 'beautiful', 'Approach the new windows. Trace one of the rose sprays upwards.')
  const cosy = d.word(111, 'cosy', 'Peer through the yellow leaves for Wendy; shade the eyes with both hands.')
  const hidden = d.word(111, 'no longer', 'The face has vanished. The answer now has to come through the door.')
  const stride = d.word(111, 'strode', 'From end to end of the front wall, all eyes following the inspector.')
  const orders = d.word(111, 'ordering', 'A backward point at a crooked blind. Have Nibs put it right.')
  const eyes = d.word(111, 'eagle eyes', 'Turn on the spot. Bring one eye level with the empty door.')
  const done = d.word(111, 'finished', 'Let a fist hang, just short of the boards.')
  const missing = d.word(112, 'no knocker', 'Open the fist. Where does a caller put his hand?')
  const ashamed = d.word(113, 'ashamed', 'Eight faces look down at their feet. Only Tootles sees an answer.')
  const offer = d.word(113, 'Tootles', 'Tootles comes to the front balancing on his left foot.')
  const give = d.word(113, 'gave', 'Fold up the right shoe and catch the edge of the tacked-on leather.')
  const sole = d.word(113, 'sole', 'Peel the oversole away by the toe. Leave the shoe on.')
  const shoe = d.word(113, 'shoe', 'Swing the toe to the middle of the door, heel uppermost.')
  const fix = d.word(113, 'excellent', 'Press the heel to the pin; flatten the sole with one palm.')
  const knock = d.word(113, 'knocker', 'He lets go. The shoe hangs from the brass, ready to be used.')
  const finished = d.cue(114, 'Step back to admire it. Tootles tries the feel of the thinner shoe on the ground.')
  const vent = d.word(115, 'no chimney', 'Peter is looking much higher. The eight heads tip back in succession.')
  const must = d.word(115, 'must', 'Draw the shape of a pot in the air. John straightens his hat.')
  const certain = d.word(116, 'certainly', 'John comes in beside Peter, solemnly pointing up at the ridge.')
  const idea = d.word(116, 'idea', 'Peter’s eyes have come down to the brim. John’s are still looking up.')
  const grab = d.word(116, 'snatched', 'Hook the front brim, lift clear of the crown of John’s head.')
  const punch = d.word(116, 'knocked', 'Brace with one hand; drive the other up through the hollow.')
  const fly = d.word(116, 'bottom', 'Knock the silk end free; it turns a somersault and shows the initials.')
  const mount = d.word(116, 'put', 'Pass the pierced hat across the eaves. Peter goes up with it.')
  const roof = d.word(116, 'roof', 'Skim over the turf, a hand still in the brim, and bed it over the opening.')
  const pleased = d.word(116, 'pleased', 'Withdraw his fingers. John feels for the lost crown with both hands.')
  const thanks = d.word(116, 'thank you', 'Peter swings wide of the chimney. The fire catches.')
  const smoke = d.word(116, 'smoke', 'First puff out of the throat; everyone stretches up towards it.')
  const out = d.word(116, 'come out', 'A steady draught. Peter drops lightly back to his post at the door.')

  const fixSole = (p:number) => ease(p, shoe, knock)
  const lift = (p:number) => ease(p, mount, pleased)
  const h = home(d, p => ({
    knocker:fixSole(p), hat:lift(p), fire:ease(p, roof, thanks), smoke:ease(p, smoke, out),
    blinds:.42 + .11 * peak(p, orders + .033, orders + .072, eyes),
  }))
  const removed = (p:number) => ease(p, sole, shoe)
  const raisedFoot = (p:number) => hold(p, offer, give, sole, shoe)
  d.block(p => {
    const check = hold(p, inspect, cosy, hidden, stride)
    peter.route(p, [111, ...foreman], [claim, .31, 2.78, north], [inspect, -.74, 1.76, -2.42],
      [cosy, -.96, 1.55, north], [hidden, -.96, 1.55, north],
      [stride, -1.32, 1.85, east], [orders, .47, 1.85, east], [111.77, 1.45, 1.85, west],
      [eyes, .13, 1.78, north], [done, ...doorstep], [missing, ...doorstep],
      [ashamed, .57, 1.89, -1.49], [finished, .57, 1.89, -2.19],
      [vent, -.03, 2.32, north], [certain, .29, 2.14, 2.53], [grab, .43, 2.09, 2.35],
      [punch, .47, 2.14, north], [fly, .47, 2.14, north], [mount, .46, 2.2, north, .48])
    const angle = east * ease(lift(p), .11, .44)
    if (p >= mount && p <= pleased) {
      const at = point(h.brim)
      // On reaching roof level, pitch horizontal so even his heels clear
      // the thatch while the hand travels another two metres upstage.
      peter.place(at.x - .12, at.z + .42 * cos(angle) + 1.1 * sin(angle), north,
        at.y - .98 * cos(angle) + .31 * sin(angle), angle)
    } else if (p > pleased) {
      peter.route(p, [pleased, -.12, .3, north, 3.08, east], [thanks, -1.67, 1.89, -1.58, 2.47, .71, .42],
        [smoke, -1.78, 2.08, east, 1.64, .32], [out, -.41, 1.94, 2.19, .14], [116.995, ...doorstep])
    }
    peter.fly(hold(p, fly, mount, smoke, 116.995))
    peter.pose('kneel', .42 * peak(p, eyes, done, missing))
    peter.mood.bend = .24 * check + .13 * peak(p, idea, grab, punch)
    peter.mood.brow = -.63 * hold(p, orders, eyes, missing, offer) - .66 * peak(p, finished, vent, certain)
    peter.mood.smile = .74 * peak(p, 111, claim, inspect) + .51 * ease(p, roof, out)
    peter.watch(h.punches[0], check)
    peter.watch(h.sole, hold(p, orders, eyes, finished, vent))
    peter.watch(vec(0, 2.8, -.8), hold(p, finished, vent, certain, idea))
    peter.watch(john, peak(p, certain, idea, punch))
    peter.watch(h.brim, hold(p, fly, mount, thanks, out))
    const toe = point(h.sole)
    if (p < shoe) {
      tootles.route(p, [claim, ...chorus[0]], [inspect, -1.6, 2.73, 2.14], [missing, -1.6, 2.73, 2.14],
        [offer, -.9, 2.1, north], [shoe, -.9, 2.1, north])
    } else if (p <= knock) {
      tootles.place(toe.x - .14, toe.z + .33, north)
      tootles.stride(.89 * fixSole(p), peak(p, shoe, fix, knock))
    } else tootles.route(p, [knock, -.14, 1.66, north], [finished, -.71, 1.86, -.78], [vent, ...company[0]])
    tootles.mood.bend = .64 * raisedFoot(p) + .12 * peak(p, sole, shoe, fix)
    tootles.mood.lean = -.18 * raisedFoot(p)
    tootles.mood.smile = .56 * peak(p, give, knock, vent)
    tootles.watch(h.sole, hold(p, shoe, fix, finished, vent))
    john.route(p, [claim, ...chorus[6]], [inspect, 1.62, 2.55, -2.37],
      [vent, 1.62, 2.55, -2.37], [must, 1.12, 2.11, -2.43],
      [certain, .89, 1.99, west], [grab, .89, 1.99, west], [fly, 1.32, 2.14, west],
      [pleased, ...company[6]])
    john.mood.brow = .73 * hold(p, grab, punch, smoke, out)
    john.mood.jaw = .41 * peak(p, grab, punch, mount)
    john.mood.tilt = .17 * peak(p, grab, fly, roof)
    crew.forEach((a, i) => {
      if (a === nibs) {
        // He can get to the cord only once Peter has passed the sill.
        a.route(p, [111, ...chorus[i]], [inspect, -1.12, 2.54, 2.66], [stride, -1.12, 2.54, 2.66],
          [orders + .033, -.849, 1.62, north], [eyes, -.849, 1.62, north], [missing, ...company[i]])
        a.watch(h.pulls[0], hold(p, stride, orders, eyes, done))
      } else if (a !== tootles && a !== john) {
        const [x, z, yaw] = company[i]
        a.route(p, [111, ...chorus[i]], [inspect, x, z + .4, yaw],
          [knock, x, z + .4, yaw], [certain, x, z, yaw])
      }
      a.watch(peter)
      a.watch(h.sole, hold(p, eyes, done, knock, finished))
      a.watch(h.vent, ease(p, vent + .023 * i, must))
      a.mood.nod += .58 * peak(p, missing, ashamed, give)
        - .26 * hold(p, vent + .03 * i, must, smoke, out)
      a.mood.brow -= .46 * peak(p, claim, inspect, cosy)
      a.mood.grief = .55 * peak(p, missing, ashamed, shoe)
      a.mood.smile += .34 * peak(p, fix, finished, vent) + .51 * ease(p, thanks, out)
      a.pose('yearn', .37 * peak(p, thanks, smoke, 116.99))
    })
  })
  d.contact(p => {
    peter.hand('right', peter.at('chest', 0, .112, .173), peak(p, 111, claim, inspect), .6)
    for (const [side, sign] of [['left', 1], ['right', -1]] as const) {
      peter.hand(side, peter.at('eye' + (sign > 0 ? 'L' : 'R'), sign * .058, .043, .058),
        hold(p, inspect, cosy, hidden, stride), .18)
      john.hand(side, john.at('head', sign * .096, .121, .019), peak(p, roof, pleased, smoke), .24)
    }
    peter.hand('right', point(h.sole, 0, 0, .023), hold(p, eyes, done, missing, ashamed), .93)
    peter.hand('left', peter.local(.49, 1.4, -.15), peak(p, stride, orders, eyes), .82, .08)
    nibs.hand('right', point(h.pulls[0]), hold(p, orders, orders + .033, eyes, done), .78)
    peter.hand('left', peter.local(.38, 1.72, .16), peak(p, vent, must, certain), .92, .04)

    // At first it belongs to the foot, then to the hand and finally to
    // the heel-pin. Preserve the toe position through both changes.
    const leather = tootles.part('Knocker sole')
    const giveUp = removed(p)
    foot(tootles, -1, [-.173, .465, .37], raisedFoot(p), -1.04)
    const from = tootles.at('footR', 0, -.076, .157)
    const to = from.clone().lerp(point(h.sole), giveUp)
    const old = tootles.part('footR').getWorldQuaternion(new Quaternion())
    const final = h.sole.getWorldQuaternion(new Quaternion())
      .multiply(new Quaternion().setFromEuler(new Euler(-east, north, 0)))
    unpin(leather, from, old, to, old.clone().slerp(final, giveUp))
    leather.visible = fixSole(p) === 0
    tootles.hand('right', to, hold(p, offer, give, knock, finished), .72)
    tootles.hand('left', point(h.sole, 0, .155, 0), peak(p, shoe, fix, finished), .31)

    // Halfway through “bottom” the hat has a real through-hole. At the
    // handoff h.brim carries precisely the same model with the lid out.
    const { at, q } = temples(john)
    const snatch = ease(p, grab, punch)
    const carry = ease(p, fly, mount)
    const up = lift(p)
    hat.visible = up === 0
    hat.position.copy(path(snatch, [0, at], [.46, vec(.73, 1.33, 1.91)], [1, vec(.54, .961, 1.83)]))
    hat.position.lerp(vec(.58, 1.46, 1.78), carry)
    hat.quaternion.copy(q).slerp(new Quaternion(), snatch)
    const airborne = ramp(p, fly, pleased)
    crown.position.copy(point(hat, 0, .166, 0))
    if (p >= fly) {
      crown.position.set(.54 + 1.74 * airborne, 1.127 + 1.21 * airborne - 2.328 * airborne ** 2,
        1.83 + .41 * airborne)
      crown.rotation.set(PI * airborne, 1.85 * airborne, .59 * sin(PI * airborne))
    } else crown.quaternion.copy(hat.quaternion)
    const brim = up > 0 ? h.brim : hat
    peter.hand('right', point(brim.getObjectByName('brim')!), hold(p, idea, grab, pleased, pleased + .063), .82)
    peter.hand('left', point(hat, 0, mix(-.072, .165, ease(p, punch, fly)), 0),
      hold(p, grab, punch, fly, mount), .96)
    john.hand('right', point(hat.getObjectByName('brim')!), peak(p, vent, must, certain), .77)
    john.hand('left', john.local(.34, 1.81, .13), peak(p, must, certain, grab), .92, .03)
    focus.position.copy(point(brim, 0, .2))
  })
}

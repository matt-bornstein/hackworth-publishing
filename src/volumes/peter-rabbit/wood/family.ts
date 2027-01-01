import { Vector3 } from 'three'
import { rabbit, type Rabbit } from '../../../cast/peter-rabbit/rabbits'
import { paint } from '../../../furniture/finishes'
import { sequence, signs } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { at, ease, hold, mix, pulse, turn, u, type Play } from '../play'
import type { Visit } from '../story'
import { cream, draw, joint, origin, sepia } from './ink'
import { crossing, mark, set, sisters } from './marks'

const { sin, cos, PI } = Math

/** A small tortoiseshell on the first page carries the eye from face to
 * face. Both pairs of wings fold about the thorax, not about their tips. */
function tortoiseshell(s: Stage) {
  const insect = joint(s.live, 'A small tortoiseshell')
  // The landing mark is at the feet, leaving the thorax clear of the nose.
  const body = draw(insect, 'Tortoiseshell · legs and antennae', m => {
    m.bead(sepia, origin, [.009, .008, .038], 14, 8)
    m.bead(sepia, [0, 0, .034], .011, 16, 7)
    for (const k of signs) {
      for (const z of [-.011, 0, .011]) {
        m.tube(sepia, [[0, 0, z], [k * .012, -.009, z], [k * .004, -.023, z]], [.0011, .0005], 5)
      }
      m.tube(sepia, [[0, 0, .031], [k * .012, .018, .047], [k * .028, .017, .057]], [.0011, .0005], 5, 7)
      m.bead(sepia, [.028 * k, .017, .057], .002)
    }
  }, [0, .023, 0])
  const wings = signs.map(k => draw(body, 'Scalloped wing', m => {
    const amber = paint('satin', 0xf98c28), sky = paint('satin', 0x7595b5)
    for (const j of signs) {
      const sheet = (u: number, t: number) => {
        const a = (u - .46) * 1.53, r = (.079 + .021 * j + .014 * sin(PI * u) - .003 * cos(31 * u)) * t
        return new Vector3(k * r * cos(a), .019 * t ** 2 + .003 * j, j * (r * sin(a) + .016 * t))
      }
      m.patch(amber, 27, 12, (u, t) => [...sheet(u, t).toArray(), .68 + .46 * t])
      m.tube(sepia, sequence(31, i => sheet(i / 30, .97).toArray()), .0041, 6)
      for (let i = 0; i < 7; i++) {
        const u = (i + .5) / 7
        m.tube(sepia, sequence(7, h => sheet(u, h / 6).toArray()), [.001, .0003], 4)
        m.bead(sky, sheet(u, .88).toArray(), [.005, .002, .004], 8)
        if (i % 2) m.bead(i === 3 ? cream : sepia, sheet(u, .61).toArray(), [.008, .003, .007], 9)
      }
    }
  }))
  return (from: Vector3, to: Vector3, f: number, t: number) => {
    const flight = sin(PI * f)
    insect.position.copy(from).lerp(to, f)
    insect.position.y += flight * (.26 + .073 * sin(8 * t))
    insect.position.z += flight * (.22 + .095 * cos(7.2 * t))
    insect.rotation.set(-.21 - .34 * flight, .52 * sin(t * 3), .18 * cos(t * 2.5))
    wings.forEach((wing, i) => {
      wing.rotation.z = signs[i] * (.49 + (.36 + .35 * flight) * sin(26 * t))
    })
  }
}

export function family(s: Stage, v: Visit): Play {
  s.view(.49, 4.475, .033, 1.089, .895)
  const [flopsy, mopsy, cotton] = sisters.map(name => rabbit(s, name))
  const peter = rabbit(s, 'Peter'), mother = rabbit(s, 'Mrs. Rabbit')
  const insect = tortoiseshell(s)
  const focus = joint(s.live, 'The four in the sun')
  s.follow(v.line, 'Four little Rabbits', focus, 1.356)
  s.follow(v.turn!, 'Home under the fir', joint(s.live, 'The lip of the sand-bank', [0, 0, .32]), 2.26)

  const four = at(1, 'four'), names = at(1, 'names')
  const second = at(2, 'Mopsy'), third = at(2, 'Cotton-tail'), fourth = at(2, 'Peter')
  const appear = at(3, 'Mother'), bank = at(3, 'sand-bank'), arch = at(3, 'root'), top = at(3, 'fir-tree')
  const walk = crossing([-.39, -3.52], [-.25, -1.92], [-.031, -.29], [-.112, .723])
  const nose = (kit: Rabbit) => mark(kit.nose)
  return {
    cues: [
      [1, 'Two noses in the mouth of the burrow; two out on the yellow sand.'],
      [at(1, 'time'), 'Flopsy sees a flicker in the primroses and steps wide to let it by.'],
      [four, 'Mopsy comes out of the shadow first. Cotton-tail peeps past her.'],
      [at(1, 'Rabbits'), 'Peter raises his head from the fallen fir cone.'],
      [names, 'A tortoiseshell balances at the end of Flopsy’s whiskers.'],
      [2, 'Flopsy rises, all ears, as the wings come together.'],
      [second, 'Mopsy receives the bright visitor with her paws tucked up.'],
      [third, 'Cotton-tail turns her head and the little white brush goes up.'],
      [fourth, 'On Peter’s nose! He screws his eyes shut.'],
      [3, 'A flash of amber rises between them; the two at the threshold part.'],
      [appear, 'Mother comes forward in her blue dress, under the low root.'],
      [bank, 'The children turn in upon her in a half-circle.'],
      [arch, 'She stoops to count them, a paw over each pair of ears.'],
      [top, 'Peter watches the butterfly rise up the fluted trunk.'],
    ],
    sample(p, t) {
      const greet = ease(p, 3, bank), lookUp = ease(p, arch, top)
      const flopsyStep = ease(p, at(1, 'time'), 1.692)
      const mopsyStep = ease(p, four, 1.81), cottonStep = ease(p, 1.541, 1.943)
      const part = ease(p, 2.867, 3.218), hop = ease(p, 2.934, 3.445)
      set(flopsy, -1.011 - .062 * flopsyStep, .882 + .589 * flopsyStep,
        -.112 + 1.325 * ease(p, 1.498, names) + .875 * greet)
      set(mopsy, -.528 - .043 * mopsyStep - .184 * part, .178 + .666 * mopsyStep + .25 * part,
        turn(-.55 + 1.296 * ease(p, 2, third), 2.041, greet))
      set(cotton, .108 + .194 * cottonStep + .442 * part, -.109 + .936 * cottonStep + .165 * part,
        turn(.599 - 1.016 * ease(p, 1.958, second) + .792 * ease(p, third, fourth), -1.932, greet))
      set(peter, 1.069 - .78 * hop, 1.552 + .421 * hop, turn(-1.191 - .281 * mopsyStep, -2.78, greet))
      const travel = ease(p, 2.829, 3.438), route = walk(travel)
      set(mother, route.position.x, route.position.z, turn(2.813, route.yaw, ease(p, 2.41, 2.88)) + .2 * greet)

      const flit = pulse(p, 1.77, 2, second)
      flopsy.pose({
        phase: t, coat: 'bare', steps: .592 * flopsyStep / flopsy.stride, hop: hold(p, 1.171, 1.23, 1.58, 1.712),
        lean: .32 * (1 - flopsyStep), ears: .47 * (1 - flopsyStep) + .15 * greet,
        turn: -.69 + .428 * flopsyStep + .45 * flit, pitch: .29 * (1 - flopsyStep) - .34 * greet - .18 * flit,
        liftR: .68 * flit, blink: pulse(p, 2.026, 2.068, 2.098),
      })
      const sniff = pulse(p, 2.036, second, 2.43)
      mopsy.pose({
        phase: t, coat: 'bare', steps: (.667 * mopsyStep + .31 * part) / mopsy.stride,
        hop: hold(p, four, 1.47, 1.749, 1.816) + hold(p, 2.867, 2.914, 3.153, 3.218),
        lean: .129 - .1 * sniff, turn: -.286 * sniff, pitch: -.16 * sniff - .406 * greet,
        liftL: .51 * sniff, liftR: .74 * sniff, blink: pulse(p, 2.197, 2.233, 2.271),
      })
      const twitch = pulse(p, 2.313, 2.566, fourth)
      cotton.pose({
        phase: t, coat: 'bare', steps: (.956 * cottonStep + .473 * part) / cotton.stride,
        hop: hold(p, 1.541, 1.594, 1.892, 1.943) + hold(p, 2.867, 2.914, 3.153, 3.218),
        turn: -.664 * twitch, ears: .51 * twitch, pitch: -.447 * greet - .183 * twitch,
        reachR: .76 * twitch, blink: pulse(p, 2.513, 2.56, 2.604),
      })
      const jump = pulse(p, 2.81, 2.959, 3.17)
      peter.pose({
        phase: t, coat: 'bare', steps: .886 * hop / peter.stride, hop: hold(p, 2.934, 3.05, 3.39, 3.445),
        crouch: .69 * (1 - ease(p, 1.294, 1.966)), lean: .173 * (1 - greet),
        turn: -.082 + .428 * jump + .49 * lookUp, pitch: .352 * (1 - mopsyStep) - .4 * greet - .46 * lookUp,
        ears: .51 * jump, blink: pulse(p, 2.821, 2.921, 3.049), liftL: .86 * jump, liftR: .57 * jump,
      })
      const count = pulse(p, 3.401, arch, 3.99)
      mother.pose({
        phase: t, coat: 'apron', steps: route.distance / mother.stride, hop: hold(p, 2.829, 2.965, 3.352, 3.438),
        lean: .23 * count, pitch: .22 + .165 * count, turn: -.689 * count + .549 * lookUp,
        reachR: .82 * count, reachL: .76 * pulse(p, 3.51, 3.781, 3.999),
      })
      const stops = [
        new Vector3(-1.872, .184, 1.761), nose(flopsy), nose(mopsy), nose(cotton), nose(peter),
        new Vector3(1.157, 1.798, 1.219), new Vector3(.168, 3.674, .461),
      ]
      const arrivals = [1, names, second, third, fourth, 3.297, 4]
      const i = Math.min(stops.length - 2, arrivals.findLastIndex(a => a <= p))
      const f = ease(p, arrivals[i] + (i === 1 ? .178 : .071), arrivals[i + 1])
      insect(stops[i], stops[i + 1], f, t)
      const centre = new Vector3(0, 0, 1.095)
      const named = stops[i].clone().lerp(stops[i + 1], f).setY(0)
      focus.position.copy(centre).lerp(named, mix(0, .91, u(p, 1.716, 2)))
    },
  }
}

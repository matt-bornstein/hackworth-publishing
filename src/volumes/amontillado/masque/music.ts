import { type Group } from 'three'
import { tau } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { at, ease, hold, mix, peak } from '../phrasing'
import { bore, bow, drumR, hairY, holes, piffero, plates, slots, stringAt, tamburello, violin } from './instruments'
import { beat, cycle, LocalPlayer, prop, v } from './motion'

const { sin, cos, atan, floor, max, PI } = Math
const revels = at(4, 'supreme madness'), objection = at(6, 'middle')
const company = at(19, 'engagement'), departure = at(23, 'hurry')

// The three players share the pulse of the forlana, but have different
// attacks and breaths. Pitches are assigned to real strings and holes;
// a cadence lifts the reed and lets the drum and violin finish the bar.
const tune = [6, 5, 4, 5, 6, 6, 8, 9, 10, 9, 8, 7, 6, 4, 3, 1, 2, 4, 6, 6, 7, 5, 4, 3]
function note(b: number) {
  return tune[floor(cycle(b, tune.length))]
}

const orient = (g: Group, x: number, y: number, z: number) => v(x, y, z).applyQuaternion(g.quaternion)
const on = (g: Group, x: number, y: number, z: number) => orient(g, x, y, z).add(g.position)

function strings(s: Stage) {
  const fiddler = new LocalPlayer(s, 'violin', 7.25, -3.95, [4.35, -2.65], .965)
  const fiddle = prop(fiddler.pivot, 'Baroque violin', violin)
  const stick = prop(fiddle, 'Horsehair bow', bow)
  const tangent = (pitch: number) => {
    const i = floor(pitch / 3)
    return atan(-21 * stringAt(i, 0)[0])
  }
  return (t: number, p: number, b: number) => {
    const accent = peak(p, 4, revels, 4.42) + peak(p, 6, objection, 7)
    const sweep = PI * b + .21 * sin(2 * PI * b) + .077 * sin(3.51 * b)
    const beat = sin(b * tau), lift = .066 * beat - .132 * accent
    const player = fiddler
    player.lean(.061 + .021 * cos(sweep), -.083 + .074 * sin(.77 * b), -.052 + .029 * beat)
    player.look(v(.27, 1.526 + .274 * accent, .639), t, -.133 + .043 * cos(sweep))
    player.expression('brow', .111 * sin(sweep) + .169 * accent)
    // Support the lower bout between shirt collar and inclined jaw.
    const jaw = player.at('head', .016, -.095, .049)
    fiddle.rotation.set(.146 + lift, .568 + .069 * cos(.667 * b), -.143 + .024 * beat, 'YXZ')
    fiddle.position.copy(jaw).sub(orient(fiddle, -.052, .009, -.149))
    const pitch = note(b)
    const angle = mix(tangent(note(b - 1)), tangent(pitch), ease(cycle(b), 0, .217))
    // Support line of the four strings in the bow's transverse plane.
    // During a string crossing the hair stays on the two adjacent strings,
    // never at an interpolated position inside the bridge.
    const z = .027 + .0051 * sin(.81 * b)
    let projection = 0
    for (let i = 0; i < 4; ++i) {
      const [x, y] = stringAt(i, z)
      projection = max(projection, y * cos(angle) - x * sin(angle) + .00061 - .000077 * i)
    }
    const h = projection - hairY + .0004
    const stroke = (.272 + (.134 + .034 * accent) * cos(sweep) + .018 * sin(.89 * b)) * (1 - .327 * max(0, -angle))
    stick.rotation.z = angle
    stick.position.set(-cos(angle) * stroke - sin(angle) * h, -sin(angle) * stroke + cos(angle) * h, z)
    player.grip(-1, on(fiddle, ...stick.position.toArray()), {
      forward: orient(fiddle, .127, -.319 - .74 * angle, .91), palm: orient(fiddle, -.271, -.871, -.37),
      pole: v(-.83, -.81, -.6), curl: .972, index: .837,
    })
    const shift = .009 * sin(.71 * b)
    player.grip(1, on(fiddle, .001, .011, .24 + shift), {
      forward: orient(fiddle, -.341, .912, .116), palm: orient(fiddle, .81, -.19, -.053),
      pole: v(-.362, -1, -.386), curl: .71,
    })
    player.finger(1, 1, on(fiddle, .021, .015, .266 + shift), orient(fiddle, 1, 0, 0))
    for (const i of [0, 1, 2] as const) {
      const stop = (n: number) => {
        const [x, y, z] = stringAt(floor(n / 3), .276 - i * .021 + shift)
        return n % 3 === i ? on(fiddle, x, y + .0059, z) : on(fiddle, -.015, y + .019, z)
      }
      const pad = stop(note(b - 1)).lerp(stop(pitch), ease(cycle(b), 0, .177))
      player.finger(1, ([2, 3, 4] as const)[i], pad, orient(fiddle, 0, 1, 0))
    }
    player.finger(1, 5, on(fiddle, -.031, .046, .21 + shift), orient(fiddle, -.5, 1, 0))
  }
}

function winds(s: Stage) {
  const piper = new LocalPlayer(s, 'reed', 7.56, -2.63, [4.35, -2.58], .957)
  const pipe = prop(piper.pivot, 'Boxwood piffero', piffero)
  return (t: number, p: number, b: number) => {
    const inhale = hold(cycle(b, 12), 10.37, 10.85, 11.23, 11.932)
    const face = hold(p, 11, 13.21, 14, 15.73) - hold(p, 19, company, 21, 22.19)
    piper.lean(.032 * cos(b * PI) - .05 * inhale, .117 * face)
    piper.look(v(.176 + .97 * face, 1.362 + .141 * sin(b * .82), 2.4), t, .066 * face)
    piper.expression('speak', .062 + .21 * inhale)
    piper.expression('round', .457 - .32 * inhale + .042 * sin(PI * b))
    pipe.position.copy(piper.at('lips', 0, -.001, .001 + .042 * inhale))
    pipe.position.y -= .065 * inhale
    pipe.rotation.set(-.904 + .278 * inhale + .055 * cos(.7 * b), .137 * face - .122, .053 * sin(.76 * b), 'YXZ')
    for (const k of [1, -1] as const) {
      const start = k === 1 ? 0 : 3, y = holes[start + 1]
      piper.grip(k, on(pipe, k * .032, y, .009), {
        forward: orient(pipe, -.813 * k, .221, .31), palm: orient(pipe, -.3 * k, .058, -.976),
        pole: v(k * .78, -.83, -.59), curl: .813,
      })
      for (const i of [0, 1, 2] as const) {
        const n = start + i
        const sound = (x: number) => +(cycle(note(x), 7) >= 6 - n)
        const up = mix(sound(b - 1), sound(b), ease(cycle(b), .031, .197))
        // The finger pads project different distances below their distal
        // axes. Seat the skin, not the knuckles, on the boxwood.
        const pad = [.0113, .0083, .0103][i]
        piper.finger(k, ([2, 3, 4] as const)[i], on(pipe, k * .005 * up, holes[n],
          bore(holes[n]) + mix(pad, .0193, up)), orient(pipe, k * .325, 0, 1))
      }
    }
  }
}

function percussion(s: Stage) {
  const drummer = new LocalPlayer(s, 'drum', 7.23, -1.22, [4.35, -2.65], .986)
  const frame = prop(drummer.pivot, 'Calfskin tamburello', tamburello)
  const cymbals = Array.from({ length: slots }, () => prop(frame, 'Paired brass zills', plates))
  return (t: number, p: number, b: number) => {
    const flourish = hold(p, 4, revels, 4.286, 4.465) + hold(p, 22.683, 23, departure, 24)
    const strike = cycle(b + .003), roll = cycle(b, 6) > 4
    const beat = roll ? sin(2 * PI * strike) : sin(PI * strike)
    const shake = .021 * sin(12 * PI * b) * flourish
    const rebound = .031 * sin(2 * PI * strike)
    drummer.lean(-.061 * flourish + .041 * sin(t), -.119 * sin(.67 * b), .043 * cos(PI * b))
    drummer.look(v(-.217 + .8 * sin(.171 * b), 1.37 + .463 * flourish, 1.449), t, .101 * sin(.86 * b))
    drummer.expression('smile', .294 + .114 * sin(.72 * b))
    drummer.expression('speak', .33 * flourish * (.51 + .49 * sin(t * 16)))
    frame.rotation.set(-.664 + .23 * flourish + .089 * sin(PI * b), -.314 + .129 * cos(.768 * b),
      .116 + .077 * cos(PI * b), 'YXZ')
    frame.position.set(.086 + shake, 1.169 + rebound + .219 * flourish, .378 - .045 * flourish)
    const handle = orient(frame, drumR, -.0275, 0)
    const grip = drummer.grip(1, frame.position.clone().add(handle), {
      forward: orient(frame, -.33, .373, .862), palm: orient(frame, -.93, -.05, -.371), curl: .93,
    })
    frame.position.copy(grip).sub(handle)
    const hit = on(frame, -.077 + .032 * cos(t * 2.71), .02869 + beat * beat * (roll ? .086 : .169), .009)
    drummer.grip(-1, hit, {
      forward: orient(frame, .731, -.163, .532), palm: orient(frame, 0, -1, 0),
      pole: v(-.54, -.724, -.569), curl: .168 + .059 * beat * beat,
    })
    cymbals.forEach((pair, j) => {
      const a = tau * (j + .5) / slots
      const rattle = sin(46 * strike + j * 2.4) * (.25 + .75 * (1 - strike) ** 5)
      pair.rotation.set(.092 * rattle, a + .27 * sin(9 * b + j), .174 * rattle)
      pair.position.set(drumR * sin(a), -.0274 + .0041 * rattle, drumR * cos(a))
    })
  }
}

export function musicians(s: Stage) {
  const players = [strings(s), winds(s), percussion(s)]
  s.script!.details.push((t, line) => {
    const b = beat(t)
    for (const play of players) play(t, line - 10000, b)
  })
}

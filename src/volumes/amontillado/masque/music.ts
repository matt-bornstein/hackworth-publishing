import type { Group } from 'three'
import { tau } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { bars, measure, quaver, strains, trill } from '../audio/score'
import { at, ease, hold, mix, peak, phase } from '../phrasing'
import { bore, bow, drumR, hairY, holes, piffero, plates, slots, stringAt, tamburello, violin } from './instruments'
import { beat, LocalPlayer, prop, v } from './motion'

const { sin, cos, atan, min, max, PI } = Math
const revels = at(4, 'supreme madness'), objection = at(6, 'middle')
const company = at(19, 'engagement'), departure = at(23, 'hurry')

// Expand the three entrances once in *reading* time. Ties and trills
// belong to one stroke; the stopping hand may change pitch under it.
const measures = strains.flatMap(({ start, first, count }) => bars.slice(first, first + count)
  .map((bar, j) => ({ bar, time: phase(start) + j * measure })))
const voice = (part: number) => measures.flatMap(({ bar, time }) =>
  bar.voices[part].map(n => ({ ...n, time: time + n.i * quaver, duration: n.beats * quaver })))
const strokes = voice(0), reed = voice(3)
const pitches = strokes.flatMap(({ time, pitch, neighbour }) => {
  const course = pitch >= 76 ? 3 : pitch >= 69 ? 2 : 1
  // Trill on the same string: stop E with the little finger over a
  // sounding D on the A course, instead of sawing across to open E.
  return (neighbour ? [neighbour, pitch, neighbour, pitch] : [pitch]).map((n, i) => ({
    ...stopping(course, n), time: time + i * trill,
  }))
})
const strikes = measures.flatMap(({ bar, time }) => bar.drum.map(hit => ({
  time: time + hit.i * quaver, strength: hit.accent / .29,
})))

function sounding<T extends { time: number }>(notes: T[], t: number) {
  const i = notes.findLastIndex(n => n.time <= t)
  const note = notes[max(i, 0)], next = notes[i + 1]
  return { i, note, elapsed: t - note.time, until: next ? next.time - t : Infinity }
}

// G, D, A, E. Use the nut-to-bridge length of this instrument, with
// open A and E and low/high variants of the first three fingers.
function stopping(course: number, pitch: number) {
  const semitones = pitch - (55 + 7 * course)
  const [x, y, z] = stringAt(course, .321 * 2 ** (-semitones / 12))
  return { x, y, z, angle: atan(-21 * stringAt(course, 0)[0]), finger: Math.ceil(semitones / 2) }
}

// Open holes, from the reed (high bit) down to the bell. Fork F and
// B-flat. Shade low D down to C-sharp with a relaxed embouchure.
const vents: Record<number, number> = {
  61: 0, 62: 0, 64: 0b000001, 65: 0b000010, 67: 0b000111, 69: 0b001111, 70: 0b010111, 72: 0b111111,
}

const orient = (g: Group, x: number, y: number, z: number) => v(x, y, z).applyQuaternion(g.quaternion)
const on = (g: Group, x: number, y: number, z: number) => orient(g, x, y, z).add(g.position)

function strings(s: Stage) {
  const fiddler = new LocalPlayer(s, 'violin', 7.25, -3.95, [4.35, -2.65], .965)
  const fiddle = prop(fiddler.pivot, 'Baroque violin', violin)
  const stick = prop(fiddle, 'Horsehair bow', bow)
  const ends = strokes.map(({ accent, beats }, i) => .263 + (i % 2 ? 1 : -1) *
    (.063 + .043 * accent + .017 * min(2, beats - 1)))
  return (t: number, p: number, b: number) => {
    const accent = peak(p, 4, revels, 4.42) + peak(p, 6, objection, 7)
    const { note, i: strokeIndex, elapsed } = sounding(strokes, t)
    const travel = ease(elapsed, 0, note.duration)
    const sweep = PI * (strokeIndex + travel)
    const pulse = sin(b * tau), lift = .066 * pulse - .132 * accent
    const player = fiddler
    player.lean(.061 + .021 * cos(sweep), -.083 + .074 * sin(.77 * b), -.052 + .029 * pulse)
    player.look(v(.27, 1.526 + .274 * accent, .639), t, -.133 + .043 * cos(sweep))
    player.expression('brow', .111 * sin(sweep) + .169 * accent)
    // Support the lower bout between shirt collar and inclined jaw.
    const jaw = player.at('head', .016, -.095, .049)
    fiddle.rotation.set(.146 + lift, .568 + .069 * cos(.667 * b), -.143 + .024 * pulse, 'YXZ')
    fiddle.position.copy(jaw).sub(orient(fiddle, -.052, .009, -.149))
    const attack = sounding(pitches, t)
    const from = pitches[max(0, attack.i - 1)], to = attack.note
    const change = ease(attack.elapsed, 0, .043)
    const angle = mix(from.angle, to.angle, change)
    // Support line of the four strings in the bow's transverse plane.
    // During a string crossing the hair stays on the two adjacent strings,
    // never at an interpolated position inside the bridge.
    const z = .027 + .0051 * sin(.81 * beat(note.time + min(note.duration, elapsed)))
    let projection = 0
    for (let i = 0; i < 4; ++i) {
      const [x, y] = stringAt(i, z)
      projection = max(projection, y * cos(angle) - x * sin(angle) + .00061 - .000077 * i)
    }
    const h = projection - hairY + .0004
    const stroke = mix(ends[strokeIndex - 1] ?? .403, ends[strokeIndex], travel)
    stick.rotation.z = angle
    stick.position.set(-cos(angle) * stroke - sin(angle) * h, -sin(angle) * stroke + cos(angle) * h, z)
    player.grip(-1, on(fiddle, ...stick.position.toArray()), {
      forward: orient(fiddle, .127, -.319 - .74 * angle, .91), palm: orient(fiddle, -.271, -.871, -.37),
      pole: v(-.83, -.81, -.6), curl: .972, index: .837,
    })
    const shift = mix(from.z, to.z, change) * .157 - .043
    const reach = note.pitch === 74 && note.neighbour === 76 ? hold(elapsed, 0, .043, 3 * trill, .32) : 0
    player.grip(1, on(fiddle, .004 + .003 * reach, .023 + .015 * reach, .261 + shift), {
      forward: orient(fiddle, -.341, .912, .116), palm: orient(fiddle, .81, -.19, -.053),
      pole: v(-.362, -1, -.386), curl: .71,
    })
    player.finger(1, 1, on(fiddle, .021, .015, .28 + shift), orient(fiddle, 1, 0, 0))
    for (const i of [0, 1, 2, 3] as const) {
      const padHeight = [.0127, .00965, .0109, .0094][i]
      const stop = ({ x, y, z, finger }: typeof to) => finger === i + 1
        ? on(fiddle, x, y + padHeight, z) : on(fiddle, -.017, .059, .298 - i * .028 + shift)
      const pad = stop(from).lerp(stop(to), change)
      player.finger(1, ([2, 3, 4, 5] as const)[i], pad, orient(fiddle, 0, 1, 0))
    }
  }
}

function winds(s: Stage) {
  const piper = new LocalPlayer(s, 'reed', 7.56, -2.63, [4.35, -2.58], .957)
  const pipe = prop(piper.pivot, 'Boxwood piffero', piffero)
  return (t: number, p: number, b: number) => {
    const { i: index, note, elapsed, until } = sounding(reed, t)
    const inhale = ease(until, 0, .319) * (index < 0 ? 1 : ease(elapsed - note.duration, 0, .175))
    const attack = ease(elapsed, 0, .057)
    const previous = index > 0 ? vents[reed[index - 1].pitch] : 0
    const low = note.pitch === 61 ? attack * (1 - inhale) : 0
    const face = hold(p, 11, 13.21, 14, 15.73) - hold(p, 19, company, 21, 22.19)
    piper.lean(.032 * cos(b * PI) - .05 * inhale, .117 * face)
    piper.look(v(.176 + .97 * face, 1.362 + .141 * sin(b * .82), 2.4), t, .066 * face)
    piper.expression('speak', .062 + .21 * inhale + .041 * low)
    piper.expression('round', .457 - .32 * inhale + .042 * sin(PI * b) - .128 * low)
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
        const n = start + i, bit = 1 << (5 - n)
        const up = mix(previous & bit, vents[note.pitch] & bit, attack) / bit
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
    const { note, elapsed, until } = sounding(strikes, t)
    const recoil = ease(elapsed, 0, .214) * ease(until, 0, .181)
    const impact = note.strength * Math.exp(-elapsed * 8)
    const shake = .021 * sin(12 * PI * b) * flourish * impact
    const rebound = .046 * sin(24 * elapsed) * impact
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
    const hit = on(frame, -.077 + .032 * cos(t * 2.71), .02869 + recoil * (.063 + .106 * note.strength), .009)
    drummer.grip(-1, hit, {
      forward: orient(frame, .731, -.163, .532), palm: orient(frame, 0, -1, 0),
      pole: v(-.54, -.724, -.569), curl: .168 + .059 * recoil,
    })
    cymbals.forEach((pair, j) => {
      const a = tau * (j + .5) / slots
      const rattle = sin(81 * elapsed + j * 2.4) * impact
      pair.rotation.set(.092 * rattle, a + .27 * rattle, .174 * rattle)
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

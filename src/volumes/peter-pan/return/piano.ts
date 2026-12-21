import { homeBar, homeNotes } from '../audio/home'
import { clamp, ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { seat } from '../firsts/room'
import { down, pi, settle, touch, type Room } from './room'

// Bishop's air is transposed to the naturals. White key 0 is A0, not C1.
const pitch = .02356
function ivory(midi: number) {
  const step = [0, 2, 4, 5, 7, 9, 11].indexOf(midi % 12)
  return 6.7 + (7 * Math.floor(midi / 12) - 12 + step - 25.5) * pitch
}

type Stroke = { at: number; x: number }

/** The answering phrase starts in a different bar. Use the actual
 * attacks, not a wrist oscillation or a beat counter advanced per frame. */
function phrase(from: number, to: number, reprise: boolean) {
  const left: Stroke[] = [], right: Stroke[] = []
  for (let i = 0; from + homeBar * i < to; i++) {
    const start = from + homeBar * i, notes = homeNotes(i, reprise)
    for (const { at, key } of notes.right) right.push({ at: start + at, x: ivory(key) })
    for (const { at, key } of notes.left) left.push({ at: start + at, x: ivory(key) })
  }
  const finger = (strokes: Stroke[], t: number) => {
    const now = strokes.findLastIndex(s => s.at <= t + .035)
    const mark = strokes[Math.max(now, 0)], next = strokes[now + 1]
    const end = next?.at ?? to
    const change = ease(t, end - .221, end - .035)
    const x = mix(mark.x, next?.x ?? mark.x, change)
    const pressure = hold(t, mark.at - .035, mark.at + .043, end - .267, end - .207)
    const lift = .009 * (1 - pressure) + .023 * peak(change, 0, .43, 1)
    return { x, pressure, lift }
  }
  return (t: number) => ({
    left: finger(left, clamp(t, from, to)),
    right: finger(right, clamp(t, from, to)),
  })
}

/** The same player is seen from both sides of the opening. The last
 * raised key and the cheek against the box must survive *two* cuts. */
export function piano(d: Direction, n: Room, mary: Performer) {
  const first = d.phase(d.at(35, 'played')), silence = d.phase(43)
  const reprise = d.phase(d.at(64, 'playing again')), finish = d.phase(72)
  const air = phrase(first, silence, false), answer = phrase(reprise, finish, true)
  const instrument = n.piano
  const box = d.at(43, 'head on the box'), tears = d.at(43, 'two tears')
  let onBench = 0, head = 0
  function play(p: number, seated: number, rest: number) {
    onBench = seated
    head = rest
    const t = d.phase(p), quiet = 1 - rest
    mary.pose('piano', seated)
    mary.mood.bend += seated * (.146 + .032 * Math.sin((t - first) * 2 * pi / homeBar) * quiet + .711 * rest)
    mary.mood.lean -= seated * .114 * rest
    mary.mood.shake += .947 * rest
    mary.mood.tilt += .43 * rest
    mary.mood.grief += .38 * rest + .16 * seated
    mary.mood.lids += .56 * rest
    mary.mood.tears = ease(p, box, tears) * (1 - .91 * ease(p, 64, 65))
    mary.watch(vec(6.714, .754, -.32), seated * quiet)
  }
  d.contact((_p, t) => {
    const again = t > (reprise + silence) / 2
    const stroke = (again ? answer : air)(t)
    const playing = onBench * (1 - head)
    const pressure = playing * Math.max(stroke.left.pressure, stroke.right.pressure) *
      ease(t, (again ? reprise : first) - .025, again ? reprise : first) *
      (1 - ease(t, (again ? finish : silence) - .105, again ? finish : silence))
    // A hand moving over to its next note cannot depress the intervening
    // keys. Assign both hammers to the sustained note on a one-hand beat.
    instrument.play(stroke.left.pressure ? stroke.left.x : stroke.right.x,
      stroke.right.pressure ? stroke.right.x : stroke.left.x, pressure)
    if (!onBench) return
    // Keep her weight on the bench. Slide forward only far enough for
    // the turned brow to meet the raised front of the music box. The
    // two hands come off the keyboard separately.
    const temple = mary.at('eyeR', -.039, .023, -.012)
    settle(mary, temple, vec(temple.x, temple.y, -.351), head)
    for (const side of ['left', 'right'] as const) {
      const left = side === 'left', note = stroke[side]
      const key = point(instrument[side])
      key.x = note.x
      key.y += .006 + note.lift
      touch(mary, left ? 'L' : 'R', key, playing, .177 + .13 * note.pressure, down())
      const hand = vec(left ? 6.5 : 6.948, .867, -.429)
      mary.hand(side, hand, ease(head, left ? .013 : .28, 1), .22, .12, down())
    }
  })
  return { play }
}

export function atPiano(d: Direction, n: Room) {
  const mary = d.actor('maryWaiting', 6.7, .2, pi)
  const keys = piano(d, n, mary)
  const head = d.at(43, 'head on the box'), next = d.at(64, 'playing again')
  d.block(p => {
    const rest = hold(p, 43, head, 64, next)
    const rise = ease(p, 71.91, 71.988)
    mary.place(mix(6.7, 6.25, rise), mix(.2, .331, rise), pi + 1.48 * rise, seat(mary, .47) * (1 - rise))
    keys.play(p, 1 - rise, rest)
  })
  return mary
}

import { brass, bronze, ebony, gilt, ivory, paint, rosewood } from '../../../furniture/finishes'
import { front, radial, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { at, ease, hold, mix, peak, phase, turn } from '../phrasing'
import { beat, cycle, here, LocalPlayer, prop, v } from './motion'
import { fan, ribbon } from './ribbons'

const { cos, sin, PI, hypot } = Math
const origin: P = [0, 0, 0]
const madness = at(4, 'supreme madness'), hand = at(4, 'wringing'), midway = at(6, 'middle')
const cloak = at(23, 'drawing'), away = at(23, 'hurry')

type Waypoint = [paragraph: number, x: number, z: number, yaw: number]
type Step = { x: number; z: number; yaw: number }
type Path = (b: number) => Step

function route(...keys: Waypoint[]): Path {
  const track = keys.map(([p, x, z, yaw]) => ({ x, z, yaw, b: beat(phase(p)) }))
  return b => {
    const i = track.findLastIndex(key => key.b <= b)
    if (i < 0) return track[0]
    const a = track[i], next = track[i + 1]
    if (!next) return a
    const t = (b - a.b) / (next.b - a.b), u = ease(t, 0, 1), travel = mix(t, u, .296)
    return { x: mix(a.x, next.x, travel), z: mix(a.z, next.z, travel), yaw: turn(a.yaw, next.yaw, u) }
  }
}

// Keep a supporting shoe stationary in world space while the other swings
// to the *next* mark. The two steps can be sampled independently on a seek.
function step(player: LocalPlayer, b: number, path: Path, width: number, dip: number) {
  const { pivot } = player, current = path(b)
  pivot.position.set(current.x, 0, current.z)
  pivot.rotation.y = current.yaw
  player.plant(k => {
    const within = cycle(b + (k > 0 ? 1 : 0), 2), beat = b - within + .532
    const mark = (q: number) => {
      const { x, z, yaw } = path(q)
      // Open the stance into a transverse step. Compute it at the foot's
      // landing mark, not at the current hip: no scissoring on a fast turn.
      const span = (to: Step) => Math.abs((to.x - x) * cos(yaw) - (to.z - z) * sin(yaw))
      const room = Math.max(width, .079 + .55 * Math.max(span(path(q - 1)), span(path(q + 1))))
      const p = v(x + room * k * cos(yaw), 0, z - room * k * sin(yaw))
      return { p: pivot.worldToLocal(p), yaw: yaw - current.yaw }
    }
    const from = mark(beat), to = mark(beat + 2)
    const u = ease(within, 1.052, 2), amount = ease(from.p.distanceTo(to.p), .018, .27)
    const lift = sin(PI * u) * amount, { x, z } = from.p.lerp(to.p, u)
    return { x, z, lift: .047 * lift, pitch: .247 * lift * cos(PI * u),
      yaw: turn(from.yaw, to.yaw, u) + .116 * k }
  }, dip)
}

/** Opposing figures of a forlana, with a release, a curtsey, a change
 * of direction and a final travelling bow. */
export function dance(s: Stage) {
  const man = new LocalPlayer(s, 'partner', 3.86, -2.65, PI / 2, .959)
  const lady = new LocalPlayer(s, 'dancer', 4.84, -2.65, -PI / 2, .973)
  const brise = fan(lady.pivot)
  const turns = [
    [4, 1.167, .466], [madness, 3.092, .47], [4.296, 4.66, .479], [4.389, 4.763, .759],
    [4.517, 4.968, .754], [4.683, 3.77, .473], [hand, .61, .469], [5.21, -.481, .486],
    [5.69, 2.11, .461], [6, 2.638, .673], [midway, 3.92, .723], [7, 4.129, .465],
    [7.61, 7.921, .467], [8, 8.232, .737], [11, 8.471, .747], [13, 9.213, .476],
    [14, 6.11, .467], [15, 5.15, .484], [16, 5.117, .703], [18, 5.28, .755],
    [19.32, 4.769, .474], [21, 1.424, .476], [21.73, 3.285, .469], [22, 4.385, .676],
    [22.42, 5.59, .481], [23, 8.97, .473], [cloak, 10.382, .482], [away, 11.106, .711], [24, 11.282, .778],
  ].map(([p, a, r]) => ({ b: beat(phase(p)), a, r }))
  const figure = (b: number) => {
    const i = Math.max(0, turns.findLastIndex(mark => mark.b <= b))
    const from = turns[i], to = turns[i + 1] ?? from, t = ease(b, from.b, to.b)
    const a = mix(from.a, to.a, t), r = mix(from.r, to.r, t)
    return { a, r, x: 4.35 + .177 * cos(.182 * b), z: -2.65 + .226 * sin(.142 * b) }
  }
  const half = (k: number): Path => b => {
    const { a, r, x, z } = figure(b)
    return {
      x: x - k * r * sin(a), z: z - k * r * cos(a),
      yaw: a + (k < 0 ? PI : 0) + k * .069 * cos(.81 * b),
    }
  }
  const left = half(1), right = half(-1)
  s.script!.details.push((time, line) => {
    const p = line - 10000, b = beat(time)
    const { a, r, x, z } = figure(b)
    const join = ease(r, .612, .495)
    const bow = peak(p, 4.357, 4.454, 4.548) + peak(p, 8, 10, 12.216) +
      peak(p, 16, 17.57, 19) + peak(p, cloak, 23.879, 24)
    const wave = .5 - .5 * cos(b * tau), rock = sin(PI * b)
    step(man, b, left, .118, .015 + .027 * wave + .052 * bow)
    step(lady, b, right, .108, .013 + .021 * wave + .082 * bow)
    man.lean(.482 * bow, .091 * rock, .051 * rock)
    lady.lean(.191 * bow, .128 * rock, -.057 * rock)
    man.look(man.pivot.worldToLocal(here(lady.bones.eyeR)), time, .041 * rock)
    lady.look(lady.pivot.worldToLocal(here(man.bones.eyeL)), time, -.076 * rock)
    lady.expression('smile', .231 + .12 * sin(b * .723) + .153 * (1 - join))
    const high = hold(p, madness, 4.238, 4.287, 4.339) + hold(p, 7.1, 7.414, 7.474, 7.761)
      + hold(p, 22.474, 22.701, 23, cloak)
    const girth = .186 + .043 * cos(.867 * b)
    const meet = v(x + girth * cos(a), 1.244 + .086 * rock + .406 * high, z - girth * sin(a))
    const offered = man.pivot.worldToLocal(meet.clone())
    const reached = man.grip(1, v(.477, 1.16, .261).lerp(offered, join),
      { palm: v(-.43, .861, .044), curl: .152 + .31 * join })
    const answer = lady.pivot.worldToLocal(man.pivot.localToWorld(reached))
    answer.y += .027
    lady.grip(-1, v(-.376, .94 + .168 * bow, .202).lerp(answer, join),
      { palm: v(.513, -.84, -.045), curl: .147 + .271 * join })
    man.grip(-1, v(-.512 + .469 * bow, 1.138 + .208 * bow + .161 * rock, .212 + .087 * bow),
      { curl: .138, palm: v(.65, -.57, -.474) })
    const fanUp = hold(p, 4.459, 4.573, 4.716, hand) + hold(p, 5.513, 5.91, midway, 6.946) +
      hold(p, 12, 13.231, 14.061, 14.45) + hold(p, 20, 21.28, 21.78, 22.224)
    const swing = sin(11 * time) * fanUp
    const fanHand = v(.428 - .184 * fanUp, 1.063 + .307 * fanUp + .068 * cos(b * PI), .274 + .083 * fanUp)
    brise.handle.position.copy(lady.grip(1, fanHand, { curl: .881, index: .637 }))
    brise.handle.rotation.set(-.338 + .396 * swing, -.341 - .29 * fanUp, -.86 + 1.12 * fanUp - .19 * rock, 'YXZ')
    brise.open(.085 + .764 * fanUp + .147 * (1 - bow))
  })
}

function wand(m: Workshop) {
  const lacquer = paint('lacquer', 0x8f2721)
  m.turn(lacquer, origin, [[-.123, .007], [-.119, .014], [-.097, .016], [-.084, .012], [.053, .013],
    [.069, .018], [.074, .015], [.232, .009], [.264, .016], [.285, .013]], 24)
  for (const h of [-.121, -.083, .054, .074, .229, .249]) m.hoop(gilt, [0, h, 0], h > .2 ? .012 : .015, .00231)
  m.flutes(brass, origin, 13, [[.231, .012, .0011], [.242, .015, .0023], [.251, .014, .0014]], .26)
  radial(7, a => m.at([0, .268, 0], [0, a, 0], () => {
    m.tube(gilt, [[0, 0, .011], [0, .016, .031], [0, .053, .043], [0, .077, .022],
      [0, .073, .014]], [.004, .007, .005, .003], 7, 13)
    m.bead(lacquer, [0, .048, .042], [.0051, .011, .0051], 10, 8)
  }))
  m.turn(bronze, [0, .268, 0], [[.006, .016], [.024, .018], [.082, .011], [.09, .007]], 15)
  m.bead(gilt, [0, .361, 0], .019, 20, 12)
  m.at([0, .391, 0], front, () => m.hoop(brass, origin, .014, .003, 17))
}

export function procession(s: Stage) {
  const dancer = new LocalPlayer(s, 'ribbons', -3.3, -4.38, .15)
  const sceptre = prop(dancer.pivot, 'Processional wand', wand)
  const silk = [0xd53727, 0xf5c05c, 0x207c79, 0xf2dbb3].map((dye, j) =>
    ribbon(s.live, `Flying streamers · ${j + 1}`, dye, .028 + j * .0034))
  const path = route([4, -3.33, -4.38, .15], [madness, -3.26, -2.173, 1.19], [4.336, -3.23, -2.056, 1.563],
    [4.383, -3.3, -2.093, .014], [4.605, -3.39, 2.667, -.04], [4.678, -3.39, 2.697, -1.89],
    [4.737, -3.39, 2.7, -3.09], [5.23, -3.364, -4.702, -3.141], [5.47, -3.372, -6.27, -2.103],
    [5.622, -3.411, -6.15, -.16], [midway, -3.312, -2.177, 1.13], [7.249, -3.224, -1.912, 1.589],
    [7.456, -3.319, -2.292, 3.09], [8, -3.29, -6.789, 3.23], [11.3, -3.258, -6.83, 1.21],
    [13, -3.37, -6.671, .034], [14, -3.481, -.081, -.147], [14.634, -3.453, -.012, -1.462],
    [15.74, -3.427, -.602, -1.858], [18, -3.426, -1.179, -2.939], [19.76, -3.349, -6.967, -3.219],
    [21.163, -3.339, -6.983, -4.983], [21.348, -3.332, -6.811, .171], [22.11, -3.411, 2.211, -.027],
    [22.401, -3.378, 2.175, 2.563], [23, -3.373, -2.441, 2.947], [cloak, -3.345, -3.81, 1.398],
    [away, -3.241, -3.937, 1.726], [24, -3.381, -4.722, 2.557])
  s.script!.details.push((t, line) => {
    const p = line - 10000, b = beat(t)
    const lift = hold(p, 4, madness, 4.256, 4.404) + hold(p, 6, midway, 7.19, 7.388) +
      hold(p, 8, 10, 12, 13.128) + hold(p, 21.727, 22.374, 22.636, 23) + peak(p, 23, away, 24)
    const bounce = sin(tau * b), wave = sin(t * 3.68)
    step(dancer, b, path, .124, .041 + .023 * bounce)
    dancer.lean(.022 + .071 * wave, .191 * sin(PI * b), -.085 * cos(.66 * b))
    dancer.look(v(.526 * sin(t * .49), 1.31 + .369 * lift, 1.921), t, .086 * wave)
    dancer.expression('speak', .044 + lift * (.294 + .162 * sin(19 * t)))
    dancer.expression('smile', .308 + .25 * lift)
    dancer.grip(1, v(.297 + .093 * wave, 1.159 - .083 * bounce, .26 + .13 * cos(b * PI)),
      { palm: v(-.517, .81, 0), curl: .29, index: .04 })
    const arm = v(-.343 + .167 * wave, 1.274 + .342 * lift + .093 * cos(b * PI), .299 + .051 * bounce)
    sceptre.position.copy(dancer.grip(-1, arm, { curl: .944 }))
    sceptre.rotation.set(.227 * bounce, .281 * sin(b), .312 * wave + .118)
    const knot = here(sceptre, 0, .395)
    // Trailing ends stream west; no pole or streamer can enter the
    // principals' path. Knot is fixed to the moving brass eye.
    silk.forEach((draw, j) => {
      const h = j * .846, length = .692 + .077 * j
      draw((u, point) => {
        const beat = t * 6.12 + h - 8.1 * u
        point.copy(knot)
        point.x -= u * (.237 + .186 * lift + .068 * cos(h)) + .088 * u * sin(beat)
        point.y -= u * length * (.91 - .358 * lift) + .087 * u * cos(beat)
        point.z += u * (.168 * sin(h + t * 3.87 - u * 4) + .051 * (j - 1.5))
      }, h + 2.86 * cos(t * 2.74 + h), .6 * h)
    })
  })
}

function cane(m: Workshop) {
  m.turn(rosewood, origin, [[-.909, .007], [-.705, .008], [-.067, .013], [-.034, .015], [.034, .016]], 20)
  m.turn(brass, origin, [[-.92, .0079], [-.901, .009], [-.866, .009]], 17)
  for (const y of [-.088, -.062, -.046, .024]) m.hoop(gilt, [0, y, 0], .014, .0021)
  m.tube(ivory, [[0, .02, 0], [0, .054, 0], [0, .061, -.019], [0, .049, -.046], [0, .028, -.043]],
    [.016, .024, .018, .013, .009], 16, 22)
  m.hoop(ebony, [0, .027, 0], .018, .003)
}

function bouquet(m: Workshop) {
  const rose = paint('satin', 0xae2431), green = paint('satin', 0x607342), cloth = paint('damask', 0x673952)
  radial(9, (a, i) => {
    const r = i === 8 ? 0 : .051
    const x = r * cos(a), z = r * sin(a), y = .128 + .016 * cos(a * 3)
    m.tube(green, [[-.26 * x, -.084, -.26 * z], [.139 * x, 0, .139 * z], [x, y, z]], .0032, 7, 9)
    m.at([x, y, z], [.331 * sin(a), a, -.33 * cos(a)], () => {
      radial(9, (b, j) => m.at(origin, [0, b, 0], () => {
        const colour = j < 2 ? ivory : i % 3 ? rose : paint('satin', 0xe79384)
        const r = j < 4 ? .014 : .022
        const point = (u: number, t: number): P => {
          const w = (u - .5) * .027 * (.44 + .54 * sin(t * PI))
          return [w, t * .029 - w * w * 14, r * t + .003 * cos(3.11 * t) - w * w * 23]
        }
        for (const k of signs) m.patch(colour, 5, 5, (u, t) =>
          [...point(u, t), .65 + .345 * t], false, k < 0)
      }))
      m.bead(gilt, [0, .016, 0], .0054)
    })
  })
  m.turn(cloth, origin, [[-.038, .027], [-.012, .022], [.026, .024], [.051, .032]], 24)
  m.hoop(gilt, [0, .037, 0], .029, .0022)
}

export function promenade(s: Stage) {
  const gentleman = new LocalPlayer(s, 'cloak', 19.5, -5.21, 0)
  const lady = new LocalPlayer(s, 'flowers', 20.263, -5.294, 0)
  const staff = prop(gentleman.pivot, 'Walking stick · carved crook', cane)
  const roses = prop(lady.pivot, 'The nosegay', bouquet)
  const mark = route([4, 19.54, -5.276, .016], [4.237, 19.44, -.282, .008],
    [4.34, 19.424, -.11, .331], [5.397, 19.476, .052, .19], [6.124, 19.419, 4.855, -.018],
    [7.5, 19.413, 4.961, .421], [12, 19.468, 4.793, .079], [13.77, 19.52, 5.808, .125],
    [16, 19.554, 5.851, .313], [21.83, 19.483, 5.784, -.117], [24, 19.51, 5.868, .082])
  const companion: Path = b => {
    const { x, z, yaw } = mark(b)
    return { x: x + .774, z: z - .082, yaw: -.103 - .424 * yaw }
  }
  s.script!.details.push((t, line) => {
    const b = beat(t), p = line - 10000, within = cycle(b, 2), old = b - within + .51
    const admire = hold(p, 4.371, 4.444, 4.487, 4.622) + hold(p, 9.52, 11, 12.23, 13.16)
      + hold(p, 21.44, 21.716, 21.823, 22.184)
    const talk = .5 + .5 * sin(.836 * t)
    step(gentleman, b, mark, .101, .009)
    step(lady, b, companion, .099, .008)
    gentleman.lean(.041, .211 * talk)
    lady.lean(.054 + .138 * admire, -.069 * talk)
    gentleman.look(v(.673, 1.529, .11 + .614 * talk), t, .078 * sin(t))
    lady.look(v(-.644, 1.59, .181).lerp(v(.069, 1.283, .32), admire), t, -.093 * talk)
    gentleman.grip(1, v(.309, 1.18, .287), { curl: .48 })
    const bent = here(gentleman.bones.elbowL).lerp(here(gentleman.bones.handL), .39)
    lady.grip(-1, lady.pivot.worldToLocal(bent).add(v(-.027, .053, -.017)), { curl: .49, palm: v(.487, -1, 0) })
    roses.position.copy(lady.grip(1, v(.274 - .173 * admire, 1.115 + .181 * admire, .314 + .068 * sin(b * PI))))
    roses.rotation.set(-.366 * admire, .431 * cos(b), -.281 + .604 * admire)
    // The ferrule stays planted for the entire support phase.
    const a = mark(old), c = mark(old + 2)
    const lift = ease(within, 1.09, 2)
    const end = v(mix(a.x, c.x, lift) - .358, .003 + .063 * sin(PI * lift) *
      ease(hypot(c.x - a.x, c.z - a.z), .013, .389), mix(a.z, c.z, lift) + .167)
    const ferrule = gentleman.pivot.worldToLocal(end)
    const direction = v(-.316, .915, .166).sub(ferrule).normalize()
    staff.quaternion.setFromUnitVectors(v(0, 1, 0), direction)
    staff.position.copy(gentleman.grip(-1, ferrule.addScaledVector(direction, .92), { curl: .917 }))
  })
}

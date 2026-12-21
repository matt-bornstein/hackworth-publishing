import { ease, hold, peak, point, vec } from '../direction'
import { nurse } from '../firsts/room'
import { dressHat } from './articles'
import { lead } from './lead'
import { eyes, glance, glide, mark, type Air, type Room } from './room'
import { fliers, orbit, turnIn, type Flier } from './round'
import { warning } from './sparks'

const { PI, sin } = Math

export function away(r: Room) {
  const { d, n, peter, john, tink } = r
  d.s.view(.959, 4.268, -.193, -.78, 1.991)
  const mary = d.actor('maryEvening', -.44, 8.38, PI)
  const george = d.actor('georgeEvening', .447, 8.48, PI)
  mark(d, 'Peter Pan', () => eyes(peter), false)
  mark(d, 'The open window', () => vec(0, 1.871, -4.321))
  d.cue(d.start, 'One last turn, still four shadows on the closed curtains. A step sounds far below.')
  const time = d.word(188, 'in time', 'Wendy is looking back towards the door as she passes.')
  const stars = d.word(188, 'little stars', 'Peter sees a dot of light through the seam in the fabric.')
  const gust = d.word(188, 'blew', 'The leaves fly outwards. First the hems and then the whole curtains lift.')
  const open = d.word(188, 'open', 'The free edges slap against the returns; the flood of cold air lifts hair and hems.')
  const smallest = d.word(188, 'smallest', 'Tink is already crossing the inner circle towards the bright point.')
  const call = d.word(189, 'Cave', 'A last flash. Peter alone understands; check the turn hard on the outside foot.')
  const know = d.word(190, 'knew', 'The three children fall in behind him, John closest, Wendy last.')
  const come = d.word(190, 'Come', 'Throw the hand back in command. Tink darts through first.')
  const soar = d.word(190, 'soared', 'Over the polished sill and between the two open casements, both knees trailing.')
  const night = d.word(190, 'night', 'Peter banks up into the moonlight. John has to steady the Sunday brim.')
  const first = d.word(190, 'John', 'John follows through, with one hand still flat against the hat.')
  const second = d.word(190, 'Michael', 'Michael slips out below his brother’s wake, feet still paddling.')
  const third = d.word(190, 'Wendy', 'The last white sleeve catches the moon; now there is no one in the room.')
  const parents = d.word(191, 'Mrs. Darling', 'Mother first across the landing, eyes already searching the room.')
  const run = d.word(191, 'rushed', 'Father and Nana crowd the opening, then fan out either side of her.')
  const gone = d.word(191, 'too late', 'The sight of the empty beds breaks the run. Nana makes straight for the bay.')
  const flown = d.word(191, 'flown', 'He catches at her hand; she can only look into the space beyond the sill.')
  warning(r, gust, call)
  const dog = nurse(d, [190.834, -.136, 8.497, PI, -.806], [parents, -.078, 7.306, PI],
    [run, -.026, 5.792, PI], [191.502, -.162, 3.157, -2.997],
    [gone, -.642, 1.164, -3.077], [flown, -.377, -3.149, PI])
  lead(d, dog)

  // Every body goes through the aperture. A separate incoming lane means
  // even Michael’s scissoring feet cannot catch the preceding nightshirt.
  // Departure ends above the level of the opposite cornice, clear of 27.
  const start: Record<Flier, Air> = {
    peter: [come, -.081, 1.282, -1.92, 2.886, .317, .037],
    tink: [come, -.412, 2.301, -3.276, 3.04, .621, .076],
    john: [come, .787, 1.611, -.683, -2.888, .431, .163],
    michael: [come, -.887, 1.122, .346, 2.928, .623, -.169],
    wendy: [come, .076, 1.735, 1.836, 3.045, .416, .194],
  }
  const pass: Record<Flier, [number, number, number, number]> = {
    // [crossing, lane x, level y, last visible paragraph]
    tink: [190.458, -.523, 2.285, 190.907],
    peter: [soar + .032, -.16, 1.383, 190.979],
    john: [first, .327, 1.376, 191.266],
    michael: [second, -.338, 1.122, 191.396],
    wendy: [third, .144, 1.281, 191.478],
  }
  d.block((p, t) => {
    const sash = ease(p, gust - .039, open + .045)
    const draught = hold(p, gust, open, smallest, 189.74)
    n.door(ease(p, 191.033, 191.224))
    n.window(sash)
    n.curtains(1 - ease(p, gust, smallest), draught * (.87 + .117 * sin(t * 7.27)) + .086 * sash)
    n.fire(.88 - .288 * draught)
    d.s.exposure = 1 + .061 * draught
    for (const who of fliers) {
      const a = r[who], route = start[who]
      const [cross, x, y, dark] = pass[who]
      const incoming = who === 'tink' ? smallest : call
      const trail: Air = [cross - .097, x, y, -3.146, PI, 1.047, .019]
      glide(d, a, p,
        orbit(d, incoming, who), route, trail,
        [cross, x, y, -4.61, PI, 1.127, -.026],
        [cross + .091, x, y + .06, -6.536, PI, 1.196, .051],
        [dark, 4.09 + x * 3.19, 6.037 + y, -16.421, 2.617, .713, -.387])
      if (p < incoming) turnIn(a, orbit(d, p, who))
      a.visible = p < dark
      const level = hold(p, come, trail[0], cross + .098, dark)
      a.fly(1, who === 'peter' ? .119 : who === 'michael' ? .743 - .383 * level : .437 - .293 * level)
      a.mood.wind = .476 + .42 * Math.max(draught, level)
      a.mood.swing = .276 * sin(t * 3 + x * 9)
      a.mood.pupil = 2.186 + .636 * ease(p, gust, open)
      a.mood.smile = .379 - .31 * hold(p, smallest, call, come, soar)
      a.mood.brow = .631 * peak(p, smallest, call, know)
      const glanceBack = who === 'wendy' ? peak(p, 188, time, stars) : 0
      const urgent = peak(p, call, know, come)
      glance(a, vec(0, 2.17, -12.5), [vec(0, 1.318, 5.367), glanceBack],
        [who === 'peter' ? john : peter, urgent], [vec(-.34, 2.62, -6.05), hold(p, stars, gust, smallest, call)])
    }
    peter.mood.twist = -.403 * peak(p, know, come, soar)
    tink.mood.glow = 1.46 - .46 * ease(p, soar, night)
    const arrive = p >= 190.834
    mary.visible = george.visible = dog.root.visible = arrive
    mary.route(p, [190.834, -.427, 8.441, PI, -.79], [191, -.421, 7.357, PI, 0],
      [parents, -.398, 6.763, PI], [run, -.483, 4.364, -3.119],
      [gone, -.396, .529, PI], [flown, -.213, -1.654, 3.106])
    george.route(p, [190.834, .489, 8.54, PI, -.821], [parents, .402, 7.27, PI, 0],
      [run, .459, 5.197, PI], [gone, .443, 1.44, -3.098], [flown, .386, -1.381, -2.815])
    const shock = ease(p, gone, flown)
    const recoil = peak(p, run, gone, flown)
    dog.move(p, { tail: .149 * (1 - shock), bite: .47 * recoil, pitch: -.364 * shock, turn: .191 * recoil })
    const empty = vec(0, 2.217, -5.611)
    glance(mary, empty, [n.wendy.pillow, peak(p, parents, run, gone)])
    glance(george, empty, [n.john.pillow, peak(p, run, gone, flown)])
    mary.mood.grief = .199 * recoil + .552 * shock
    mary.mood.jaw = .381 * shock
    mary.mood.brow = .571 * recoil
    mary.mood.bend = .194 * recoil - .138 * shock
    george.mood.bend = .215 * recoil + .113 * shock
    george.mood.brow = -.527 * recoil
    george.mood.grief = .517 * shock
    george.mood.nod = .157 * shock
  })
  d.contact((p, t) => {
    peter.hand('left', peter.at('armL', .181, -.065, -.412), peak(p, know, come, soar), .39)
    dressHat(r.hat, john, t)
    john.hand('right', point(r.hat, -.088, .011, .087), hold(p, soar, night, first + .059, 191.087), .312)
    const holdFast = ease(p, gone, flown)
    const hand = mary.hand('right', mary.at('hips', -.31, .147, .047), holdFast, .374)
    george.hand('left', hand.clone().add(vec(.021, .013, 0)), holdFast, .759)
    mary.hand('left', mary.at('chest', -.037, .147, .167), holdFast, .24)
  })
}

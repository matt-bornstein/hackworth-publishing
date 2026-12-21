import { Group } from 'three'
import { ease, hold, mix, peak, point, vec, type Direction, type Role } from '../direction'
import { foot } from '../procession/steps'
import { lady, petition, presenter } from './answer'
import { greatBed } from './bed'
import { caps } from './caps'
import { provisions } from './carry'
import { guard } from './guard'
import { builders, east, home, necklace, north, type Place, type Wood } from './people'

// From the farthest seats towards the sill. The door opens inwards; no
// place is reserved for a body in the space behind the open leaf.
const order = [0, 6, 1, 2, 4, 5, 3, 7]
const room:Place[] = [
  [-.89, -.21, 1], [.65, -.36, .11], [-.41, -.36, .81], [.16, -.37, .64],
  [-.21, .12, .92], [.49, .08, .24], [-.2, .62, east], [.26, .52, east],
]
const night:Role[] = ['tootlesNight', 'nibsNight', 'slightlyNight', 'curlyNight', 'twin1Night', 'twin2Night']

export function watch(d:Direction, set:Wood) {
  const { boys, crew, peter, tootles } = builders(d)
  const wendy = d.actor('wendy', ...lady)
  const [x, y, z] = set.perch
  const tink = d.actor('tink', x, z, 1.61, 'idle', y)
  const last = new Group()
  d.s.live.add(last)
  boys.forEach((a, i) => a.look(night[i]))
  const button = necklace(d, wendy)
  const bed = greatBed(d)
  provisions(d)
  d.s.view(.02, 5.74, .03, 1.98, .93)
  d.guide(wendy)
  d.guide(last, 'The fairy path', true, .1)
  d.cue(129, 'What began with Tootles on his knees ends with every boy down beside him.')
  const kneel = d.word(129, 'knees', 'One knee to the ground. For once Peter copies his men.')
  const arms = d.word(129, 'arms', 'Palms up, fingers wide, a fan of outstretched hands on both sides of the doorstep.')
  const ask = d.word(129, 'mother', 'The whole fan inclines towards her. Wait for her rather than one another.')
  const ought = d.word(130, 'Ought', 'Wendy puts a hand exactly where Tootles’s arrow stopped.')
  const shine = d.word(130, 'shining', 'The beginning of a smile and a conspiratorial look at Peter.')
  const little = d.word(130, 'little girl', 'Measure her own small stature against the full height of the door.')
  const experience = d.word(130, 'experience', 'Look inside both hands, empty of qualifications.')
  const nothing = d.word(131, 'matter', 'Without getting up, Peter dismisses the objection with a wave.')
  const only = d.word(131, 'only person', 'He gravely awards himself the vote, then the casting vote.')
  const least = d.word(131, 'least', 'A nudge between the twins. Let them catch themselves at it.')
  const mother = d.word(131, 'motherly', 'Peter draws a wide pair of arms round an imaginary child.')
  const exactly = d.word(132, 'exactly', 'Wendy tries the embrace on for size: a perfect fit.')
  const is = d.word(133, 'It is', 'Heads bob in noisy agreement, the two smallest rising onto their toes.')
  const once = d.word(133, 'once', 'They were quite sure, of course. The line straightens up unbidden.')
  const promise = d.word(134, 'my best', 'The bow in which she accepts the appointment.')
  const inside = d.word(134, 'inside', 'One imperious crook of a finger. Go in first to show them the way.')
  const damp = d.word(134, 'damp', 'An inspection of left and right feet; squeeze the damp toes together.')
  const story = d.word(134, 'story', 'Wendy puts her hands together like a closed book and opens it.')
  const cinderella = d.word(134, 'Cinderella', 'Trace the old glass slipper from heel to toe. This time it is Wendy’s open palm.')
  const inTheyGo = d.cue(135, 'Single file through the open doorway, Tootles first. Fill the two furthest corners.')
  const squeeze = d.word(135, 'squeeze', 'Make room for the next by going down on the floor.')
  const evening = d.word(135, 'evenings', 'One short happy evening; at the end Peter slips back out.')
  const later = d.word(135, 'By and by', 'Change behind the blinds. A glimpse below: all eight heads on a single bolster.')
  const tuck = d.word(135, 'tucked', 'Wendy takes the binding in her right hand and draws up the great patchwork.')
  const quilt = d.word(135, 'great bed', 'One last tuck in the corner. They fall asleep, nearest first.')
  const under = d.word(135, 'under the trees', 'The bed sinks into the ground again, taking the candlelight with it.')
  const alone = d.word(135, 'but she', 'Inside the hut she is the only person left.')
  const sleep = d.word(135, 'slept', 'The pillow brought up through the trees is under her head at last.')
  const post = d.word(135, 'little house', 'Pull the last blind down. The boy on the outside stays awake.')

  const descent = later - .009
  const h = home(d, p => ({
    door:1 - ease(p, evening + .012, later),
    fire:.72 + .28 * hold(p, squeeze, evening, later, alone) + .28 * ease(p, sleep, post),
    blinds:.42 + .58 * ease(p, evening, later) - .49 * hold(p, under, alone, sleep, post),
    smoke:.76 + .24 * ease(p, evening, post),
  }))
  caps(d, boys, p => p < descent ? 1 : undefined)
  const up = (p:number) => hold(p, descent, tuck, under, alone)
  const turn = (p:number) => ease(p, tuck, quilt)
  const entreat = (p:number) => hold(p, kneel, arms, ask, shine)
  d.block((p, t) => {
    bed.sample(up(p), turn(p), t)
    tink.visible = p < inside
    tink.place(x, z, 1.68, y)
    tink.mood.glow = .4 * (1 - ease(p, once, inside))
    tink.watch(wendy)
    if (p < descent) {
      wendy.route(p, [shine, ...lady], [little, .21, 1.63, .67], [nothing, ...lady],
        [inside, ...lady], [damp, .13, .91, -.19], [story, .76, .69, -1.13])
      wendy.watch(peter)
      wendy.watch(tootles, hold(p, only, least, promise, inside))
      wendy.mood.brow = .61 * peak(p, ask, ought, shine)
      wendy.mood.bend = .32 * peak(p, once, promise, inside) + .23 * peak(p, inside, damp, story)
      wendy.mood.tilt = .22 * peak(p, shine, little, experience)
      wendy.mood.smile = .61 * ease(p, ought, shine) - .34 * peak(p, little, experience, nothing)
      wendy.pose('embrace', .86 * peak(p, mother, exactly, is))
    } else if (p < alone) {
      wendy.place(-2.225, point(bed.hem).z + .11, east, bed.g.position.y)
      wendy.pose('kneel')
      wendy.watch(bed.hem)
      wendy.mood.smile = .46
      wendy.mood.nod = .176 * peak(p, tuck, quilt, under)
    } else {
      wendy.place(.62, -.29, east, .12, -east + .072)
      wendy.rest()
      wendy.mood.lids = ease(p, alone, sleep)
      wendy.mood.smile = .21
    }

    // Keep bodies well inside the width of the opening. Alternate who
    // collects the far seat. No one disappears on reaching the threshold.
    order.forEach((i, seat) => {
      const a = crew[i], enter = inTheyGo + seat * .0147
      if (p >= descent) {
        if (i < 6) a.wear(night[i])
        a.visible = p < alone && up(p) > 0
        a.place((seat - 3.5) * .47, 3.53, 0, bed.g.position.y + .444, -east + .034)
        a.rest()
        a.mood.lids = ease(p, tuck + seat * .002, quilt + seat * .002)
        a.mood.smile = .31
        return
      }
      const queue = seat < 3 ? damp : enter - .047
      a.route(p, [queue, ...petition[i]], [enter - .013, .084 + .014 * (i % 2), 2.06, north],
        [enter, .09, 1.19, north], [enter + .011, .09, .49, north], [enter + .026, ...room[seat]])
      a.pose('kneel', hold(p, 129 + i * .017, kneel + i * .014, is, once) + ease(p, enter + .02, enter + .031))
      a.mood.nod = .26 * peak(p, exactly, is, once) + .34 * peak(p, inside, damp, story)
      a.mood.bend = .21 * peak(p, arms, ask, shine) - .17 * peak(p, nothing, only, least)
      a.mood.brow = .34 * peak(p, ask, ought, shine)
      a.mood.tilt = (i % 2 ? -.11 : .11) * peak(p, little, experience, nothing)
      a.mood.smile = .23 + .61 * ease(p, mother, exactly)
      a.watch(wendy)
      a.watch(peter, hold(p, experience, nothing, mother, exactly))
    })
    peter.route(p, [damp, ...presenter], [inTheyGo, -.88, 2.17, east],
      [squeeze, -.57, 2.35, 2.39], [135.108, .1, 1.9, north],
      [135.135, .09, .91, east], [135.153, .09, .91, 0], [evening, .094, 1.54, .54],
      [later, .47, 1.73, north], [post, .47, 1.73, north])
    peter.pose('kneel', hold(p, 129.08, kneel + .08, is, once))
    peter.mood.brow = -.31 * hold(p, experience, nothing, least, mother)
    peter.mood.bend = .15 * peak(p, arms, ask, shine) - .27 * peak(p, nothing, only, least)
    peter.mood.smile = .46 * ease(p, mother, exactly)
    peter.watch(wendy, 1 - ease(p, evening, later))
    peter.watch(h.sole, hold(p, evening, later, sleep, post))
  })
  d.contact(p => {
    if (p < descent) tootles.part('Knocker sole').visible = false
    for (const [i, a] of [...crew, peter].entries()) {
      for (const [side, k] of [['left', 1], ['right', -1]] as const) {
        a.hand(side, a.local(k * (.18 + i * .014), 1.15 + .084 * (i % 3), .48), entreat(p), .09, .05, vec(0, 1, 0))
      }
      foot(a, i % 2 ? -1 : 1, [.138 * (i % 2 ? -1 : 1), .148, .232], peak(p, inside, damp, story), .17)
    }
    peter.hand('right', peter.local(-.43, 1.12, .14), peak(p, experience, nothing, only), .18)
    peter.hand('left', peter.at('chest', .033, .078, .164), peak(p, nothing, only, least), .42)
    peter.hand('left', peter.local(-.08, .96, .32), peak(p, least, mother, exactly), .21)
    crew[4].hand('left', crew[5].at('elbowR'), peak(p, only, least, mother), .43)
    wendy.hand('right', point(button), peak(p, ask, ought, shine), .15)
    wendy.hand('left', wendy.local(.27, 1.77, .13), peak(p, shine, little, experience), .09, .07, vec(0, -1, 0))
    wendy.hand('right', wendy.local(-.27, 1.43, .23), peak(p, promise, inside, damp), .91, .5)
    for (const [side, k] of [['right', -1], ['left', 1]] as const) {
      wendy.hand(side, wendy.local(k * .29, 1.14, .34), peak(p, little, experience, nothing), .11, .11, vec(0, 1, 0))
      const gap = mix(.037, .114, ease(p, story, cinderella))
      wendy.hand(side, wendy.local(k * gap, 1.29, .32), hold(p, damp, story, inTheyGo, squeeze), .21, .07, vec(0, 1, 0))
    }
    // Return to the pantomime from III:112. Work from the actual palm
    // after the book gesture, so she can keep telling it as she turns.
    const shoe = hold(p, story, cinderella, inTheyGo, squeeze)
    const step = d.u(p, cinderella, squeeze)
    const trace = wendy.at('handL').lerp(wendy.at('f33L'), step)
    trace.y += .048 + .026 * Math.sin(step * Math.PI)
    wendy.hand('right', trace, shoe, .77, .041, vec(0, -1, 0))
    wendy.hand('right', point(bed.hem), hold(p, later, tuck, quilt, under), .83)
  })
  const nose = guard(d, peter, h, post)
  d.after(p => {
    const focus = p < descent ? wendy.at('eyeL') : p < alone ? point(bed.hem) : point(nose)
    last.position.copy(focus)
  })
}

import { column } from '../../../world/workshop'
import { ease, hold, mix, peak, point, vec, type Direction, type Hand, type Performer } from '../direction'
import { prop } from '../props'
import { align, asleep, eyes, focus, half, join, piece, seat, type Nursery } from './room'

const { sin, cos } = Math

// Michael's first shirt survives the cut: the end of a stitch at the
// needle's eye, the other end through the folded work, not the wrist.
export function shirt(d: Direction, mary: Performer) {
  const work = prop(d.s, 'sewing'), needle = prop(d.s, 'needle')
  const thread = column(d.s.live, 0xeec588, .00064, 1, 0, 0, 0)
  thread.name = 'A length of beeswaxed silk'
  const stitch = work.getObjectByName('stitch')!
  const eye = needle.getObjectByName('eye')!
  const pocket = piece(work, 'Michael’s first shirt')
  pocket.position.set(.084, .023, .014)
  return (pick: number, sew: number, take: number, drop = 0) => {
    const lap = mary.local(.014, .724 + .108 * sew, .312)
    const chair = vec(2.934, .638, -1.917)
    work.position.copy(chair).lerp(lap, pick).lerp(vec(2.32, .482, -1.996), drop)
    work.rotation.set(-half + .34 * sew, -.55, -.23 + .39 * sew, 'YXZ')
    const lift = .5 - .5 * cos(2 * Math.PI * take)
    const prick = point(stitch)
    const holding = pick * (1 - drop)
    mary.hand('left', point(pocket), holding, .59, .49)
    const tip = point(work, -.046, .017, .012).lerp(prick, sew)
    tip.addScaledVector(vec(-.157, .191, -.049), lift * sew)
    needle.rotation.set(-half * (1 - sew) - 2.47 * sew, -.55, .93 - .43 * sew, 'YXZ')
    align(needle, 'tip', tip)
    mary.hand('right', needle.position, holding, .72, .54)
    join(thread, prick, point(eye))
  }
}

// A child releases the adult, not vice versa. The arm remains against the
// blanket after the fingers open; it must not follow her across the room.
function loosen(mother: Performer, child: Performer, side: Hand, small: Hand, p: number,
  from: number, meet: number, release: number, leave: number, x: number, z: number) {
  const touch = hold(p, from, meet, release, leave)
  const open = ease(p, mix(meet, release, .7), release)
  const point = vec(x, .84 + .036 * touch, z)
  const hand = child.hand(small, point, ease(p, from, meet), .79 - .71 * open, .76 - .69 * open)
  mother.hand(side, hand.add(vec(0, .018 + .061 * open * (1 - touch), .005)), touch, .44, .41)
}

export function nightlights(d: Direction, n: Nursery) {
  d.cue(46, 'John’s hand already inside her right one. No nurse, and consequently no off-duty hand.')
  const next = d.word(46, 'very next night', 'Draw the patterned sheet into its place with her spare fingers.')
  const begin = d.word(46, 'have begun', 'Listen for the kennel, turn an ear to the little boy instead.')
  const beds = d.word(47, 'once more in bed', 'John loses the last of his grip; lower his hand to the cover.')
  const off = d.word(47, 'Nana’s evening off', 'Across the unoccupied stretch of floor to her other two charges.')
  const bathed = d.word(47, 'bathed them', 'Kneel between the beds. A hand to either side.')
  const song = d.word(47, 'sung to them', 'Turn to Wendy to sing the line he liked best.')
  const one = d.word(47, 'one by one', 'The right hand is free first. Wendy’s fingers remain where they fell.')
  const hand = d.word(47, 'let go her hand', 'Michael makes an effort to keep his fist shut.')
  const sleep = d.word(47, 'slid away', 'Even the smallest little finger uncurls; she keeps her hand there after his has fallen.')
  const smile = d.word(48, 'smiled at her fears', 'Collect herself, stand, glance at the window on her way to the fire.')
  const sitting = d.word(48, 'sat down', 'Turn her back to the chair, fold down into it, reach to the arm.')
  const sew = d.word(48, 'to sew', 'Bring the patch into the stronger light; draw one long thread.')
  const birthday = d.word(49, 'his birthday', 'A little smile for the owner of the tiny armhole, and a second stitch.')
  const warm = d.word(49, 'fire was warm', 'Let the last point go in more slowly and not quite come out.')
  const lights = d.word(49, 'three night-lights', 'The bracket goes low; just the three little flames and the fire.')
  const lap = d.word(49, 'sewing lay', 'The work, with the needle safely caught in it, sinks on to her knees.')
  const nod = d.word(49, 'head nodded', 'The first nod wakes her just enough to try to lift her head.')
  const asleepAt = d.word(49, 'was asleep', 'The next is too much. Her head tips gracefully to the left.')
  const over = d.word(49, 'over there', 'Wendy’s and Michael’s paired lights catch their breathing outlines.')
  const here = d.word(49, 'John here', 'John turns half a cheek into his pillow. His light alone answers.')
  const fourth = d.word(49, 'fourth night-light', 'A coal sinks in the grate. There is no little flame beside her.')

  const john = d.actor('john', 2.61, 2.1), wendy = d.actor('wendy', -2.56, -1.18)
  const michael = d.actor('michael', -2.79, .72)
  const mary = d.actor('mary', 3.235, 1.226)
  const sewShirt = shirt(d, mary)
  d.s.view(.8, 4.07, 2.76, 1.14, 1.04)
  focus(d, 'Mrs. Darling · a last verse', false, () => eyes(mary).add(vec(0, .19, 0)))
  focus(d, 'The fourth night-light', true, () => eyes(mary).add(vec(0, .19, 0)))
  n.door(0)
  d.block((p, t) => {
    const lull = hold(p, next, begin, sleep, 48)
    const drowse = ease(p, warm, asleepAt)
    const sinking = ease(p, lights, lap)
    n.john.tuck(.64 + .36 * ease(p, 46, next + .21))
    n.wendy.tuck(1)
    n.michael.tuck(.92 + .08 * ease(p, hand, sleep))
    n.gas(.28 * (1 - ease(p, warm, lights)))
    n.fire(.61 + .26 * ease(p, sew, warm) - .24 * ease(p, here, fourth))
    const pair = peak(p, asleepAt, over, here)
    n.nights(.83 + .13 * pair, .83 + .15 * peak(p, over, here, fourth), .83 + .13 * pair)
    asleep(john, 'john', ease(p, next, beds))
    asleep(wendy, 'wendy', ease(p, bathed, one))
    asleep(michael, 'michael', ease(p, hand, sleep))
    john.mood.tilt += .196 * ease(p, over, here)
    michael.mood.nod = -.064 * peak(p, song, hand, sleep)
    const away = beds + .054
    mary.route(p, [46, 3.235, 1.226, .1], [away, 3.235, 1.226, .1],
      [off, .8, .682, -1.98], [bathed - .036, -1.81, -.197, -half], [bathed, -3.005, -.229, -half],
      [48, -3.005, -.229, -half], [smile, -.52, -.44, 1.88], [sitting, 1.959, -1.028, 2.14],
      [mix(sitting, sew, .48), 2.227, -1.514, -.55], [sew, 2.58, -2.1, -.55, seat(mary, .45)])
    mary.pose('kneel', 1 - ease(p, beds, away) + hold(p, bathed - .059, bathed, 47.91, 48.08))
    mary.pose('sit', ease(p, mix(sitting, sew, .48), sew))
    mary.mood.tilt = .16 * peak(p, begin, beds, off) - .142 * peak(p, bathed, song, hand) + .28 * drowse
    mary.mood.nod = .33 * peak(p, lap, nod, nod + .054) + .48 * ease(p, nod + .041, asleepAt)
    mary.mood.lids = Math.max(.6 * peak(p, lap, nod, nod + .044), ease(p, nod + .019, asleepAt))
    mary.mood.bend = .144 * lull + .074 * sinking
    mary.mood.jaw = lull * (.14 + .102 * sin(t * 2.48))
    mary.mood.smile = .13 + .43 * peak(p, sleep, smile, sitting) + .23 * peak(p, sew, birthday, warm)
    mary.watch(p < begin ? john : p < beds ? n.kennel : p < one ? wendy : p < 48 ? michael :
      p < sitting ? n.latch : vec(2.37, .852, -1.83), 1 - drowse)
  })
  d.contact(p => {
    loosen(mary, john, 'right', 'right', p, 45.85, 46, beds, beds + .048, 3.223, 1.803)
    mary.hand('left', vec(3.443, .73, 1.872), peak(p, 46, next, begin), .49)
    loosen(mary, wendy, 'right', 'right', p, bathed - .031, bathed, one, hand, -3.284, -.825)
    loosen(mary, michael, 'left', 'left', p, bathed - .019, song, sleep, 47.987, -3.383, .442)
    const take = ease(p, sew, birthday) + ease(p, birthday, warm) + ease(p, warm, lights)
    sewShirt(ease(p, sitting, sew), hold(p, sitting, sew, lights, lap), take)
  })
}

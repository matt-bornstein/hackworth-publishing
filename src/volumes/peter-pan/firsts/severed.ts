import { spark } from '../../../world/workshop'
import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { eyes, focus, half, nurse, pi, reach, sleepers, type Nursery } from './room'
import { shadow } from './shadow'
import { cords, drape, fastening } from './silk'
import { shirt } from './lullaby'

const { sin } = Math

export function severed(d: Direction, n: Nursery) {
  d.cue(1, 'The sound that calls a nurse. Mary catches her breath; Peter turns towards the only way out.')
  const bell = d.word(1, 'answer to a bell', 'Two dark ears prick on the landing.')
  const door = d.word(1, 'door opened', 'Both door leaves swing back under the impetus of the returning nurse.')
  const enter = d.word(1, 'Nana entered', 'Trot between them, bonnet trembling. Sight the boy.')
  const growl = d.word(1, 'growled', 'Back legs gathering under her; the growl bares an inch of tooth.')
  const spring = d.word(1, 'sprang', 'Cast herself straight up the middle of the room; strike at the air he leaves.')
  const leap = d.word(1, 'leapt lightly', 'Peter lifts off before completing the turn. The gold light beats him to the sill.')
  const pass = d.word(1, 'window', 'Away with him through the opening. His heels leave something behind.')
  const cry = d.word(1, 'Again', 'The casements meet. Mary cries out for the boy now, not for herself.')
  const afraid = d.word(1, 'distress', 'Rush to the glass. Nana releases the pull and catches the thing falling from the rebate.')
  const dead = d.word(1, 'thought he was killed', 'Mary wheels back from the edge. The dog lifts her head, both heels safe in her mouth.')
  const run = d.word(1, 'ran down', 'Clear the landing and go down the runner, once nearly losing a shoe.')
  const street = d.word(1, 'street', 'A moment later, in the dark below, search the length of the paving.')
  const nothing = d.word(1, 'not there', 'Nothing on the stones. Upstairs the nurse sweeps the rug with her prize.')
  const up = d.word(1, 'looked up', 'Stand quite still below the window, looking up past it.')
  const sky = d.word(1, 'black night', 'A line of light starts far to the left. It is gaining height.')
  const star = d.word(1, 'shooting star', 'A last stroke across the glass and into darkness.')
  const returnAt = d.word(2, 'returned', 'The empty-handed mother comes up the stair. Nana turns to make her report.')
  const found = d.word(2, 'found Nana', 'Slow to a halt on the threshold at the sight of her.')
  const mouth = d.word(2, 'in her mouth', 'The nurse shakes the folds out once. A fringe of fingers spreads on the floor.')
  const trophy = d.word(2, 'boy’s shadow', 'The shape of a whole boy hangs there, toes uppermost.')
  const replay = d.word(2, 'As he leapt', 'See the leap again as Nana saw it, this time very slowly.')
  const close = d.word(2, 'closed it quickly', 'Teeth through the return ring; draw both branches of the cord tight.')
  const late = d.word(2, 'too late', 'The real ankles clear the wood first. The silken pair trail over the sill.')
  const linger = d.word(2, 'not had time', 'Stretch the two dark seams an impossible distance.')
  const slam = d.word(2, 'slam', 'Drive the leaves together across the seam. The pleats strike the wall.')
  const snap = d.word(2, 'snapped it off', 'The last threads recoil into the room and the cut ends slip down the paint.')
  d.cue(3, 'Back in the present. Go down to inspect it without asking Nana to let it go.')
  const check = d.word(3, 'examined', 'Test the edge and pass one of the tiny dark fingers through her own.')
  const ordinary = d.word(3, 'ordinary kind', 'Nothing extraordinary about this, apparently. Let the edge go slack.')

  const mary = d.actor('mary', 1.54, -.93)
  const peter = d.actor('peter', .18, -1.51)
  const tink = d.actor('tink', -.43, -1.88)
  sleepers(d, n)
  const pull = cords(d, n)
  const cloth = shadow(d.s)
  const tear = fastening(d, cloth)
  const sewing = shirt(d, mary)
  const meet = mix(pass, cry, .67)
  const bite = mix(cry, afraid, .68)
  const nana = nurse(d, [1, .04, 6.77, pi], [bell, .04, 6.43, pi],
    [door, .11, 5.95, pi], [enter, .07, 4.58, pi], [growl, -.115, .22, 2.98],
    [spring, -.14, .05, 3.03], [leap, -.08, -1.853, 3.08, .34],
    [pass, .057, -3.647, pi], [meet, .05, -3.58, pi], [cry, .062, -3.572, pi],
    [bite, .05, -3.75, pi], [dead, -.43, -3.32, 1.18],
    [run, -.445, -2.95, .36], [nothing, -.43, -2.61, .56], [4, -.43, -2.61, .56])
  const streak = Array.from({ length: 26 }, (_, i) =>
    spark(d.s.live, 0, 0, 0, i % 4 ? 0xffdfa2 : 0xf6fdff, .43 * (1 - i * .032), .77))
  const memory = (p: number) => p >= replay && p < 3
  // The second telling expands the four inches of action in the rebate.
  // Both tellings traverse exactly the same marks and the same geometry.
  function action(p: number) {
    if (!memory(p)) return p
    if (p < close) return mix(spring, leap, ease(p, replay, close))
    if (p < late) return mix(leap, pass, ease(p, close, late))
    if (p < linger) return mix(pass, meet - .003, ease(p, late, linger))
    if (p < slam) return mix(meet - .003, meet, ease(p, linger, slam))
    if (p < snap) return mix(meet, cry, ease(p, slam, snap))
    return mix(cry, dead, ease(p, snap, 3))
  }
  d.s.view(-1.23, 2.72, .2, -1.89, 1.08)
  focus(d, 'The leap', false, p => p < spring ? eyes(peter).add(vec(0, .17, 0)) :
    p < meet ? vec(0, 1.5, -4.29) : point(nana.jaw, 0, .376, 0))
  focus(d, 'Nana’s trophy', true, p => memory(p) ? vec(.07, 1.01, -4.4) : point(nana.jaw, 0, .17, 0))
  n.nights(.83, .83, .83)
  n.gas(0)
  d.block((p, t) => {
    const q = action(p)
    const leapUp = ease(q, spring, pass)
    const catchAt = ease(q, pass, meet)
    const alarm = peak(q, growl, spring, leap)
    const wrench = peak(q, pass, meet, cry)
    const gust = peak(q, pass, meet, afraid)
    n.door(ease(p, bell, enter))
    n.window(1 - catchAt + .011 * peak(q, meet, cry, bite))
    n.curtains(0, -.77 * gust + .207 * sin(t * 3.2) * (1 - catchAt))
    n.fire(.61 + .24 * catchAt)
    d.s.exposure = 1 - .21 * Number(memory(p)) + .21 * gust
    nana.move(q, {
      crouch: .74 * alarm, rear: .33 * peak(q, spring, leap, pass),
      turn: -.12 * alarm - .14 * wrench + .16 * peak(p, found, mouth, trophy),
      pitch: -.39 * alarm - .29 * wrench - .27 * hold(q, bite, dead, mouth, trophy),
      bite: .62 * alarm + .31 * peak(q, leap, pass, meet) + .27 * peak(q, cry, bite, afraid),
      tail: .19 + .61 * ease(q, afraid, run),
      shake: .34 * peak(p, found, mouth, trophy),
    })
    peter.visible = q < cry
    peter.route(q, [1, .18, -1.51, 1.16], [bell, .18, -1.51, 1.16],
      [enter, .147, -1.71, .06], [growl, .09, -1.81, .13], [spring, .11, -1.84, 1.133],
      [leap, .05, -3.38, 3.07, .79, .364], [pass, .03, -4.768, pi, .987, .283, -.092],
      [meet, -.03, -5.33, pi, 1.126, .53, -.17], [cry, -.19, -7.48, pi, 1.86, .816, -.28])
    peter.fly(leapUp, .64)
    peter.pose('crouch', .48 * alarm)
    peter.mood.brow = -.34 * alarm
    peter.mood.wind = leapUp
    peter.watch(q < enter ? mary : nana.jaw, 1 - leapUp)
    tink.visible = q < pass
    tink.route(q, [1, -.43, -1.88, -1.49, 1.69], [enter, -.28, -1.74, 1.46, 1.49],
      [growl, .36, -2.255, -2.82, 1.88], [leap, -.355, -4.901, pi, 1.56], [pass, -.52, -7.57, pi, 2.8])
    tink.fly(1, .8)
    tink.mood.glow = 1.43 - .43 * leapUp
    const outside = p >= street && p < returnAt
    if (outside) {
      // From directly under the sill she is hidden by the apron. Step
      // off the 131 mm kerb and out into view to trace his flight.
      mary.route(p, [street, 2.17, -6.28, -half, -8.404],
        [street + .029, 1.54, -7.49, -2.55, -8.404], [street + .039, 1.42, -7.765, -2.73, -8.535],
        [nothing, .25, -10.62, -2.84, -8.535], [up, -.713, -13.32, .007, -8.535],
        [star, -.713, -13.32, -2.7, -8.535])
      mary.mood.bend = .58 * (1 - ease(p, nothing, up))
      mary.watch(p < nothing ? vec(-.21, -8.53, -11.07) : vec(0, 2, -4.6))
      mary.mood.nod = -.21 * ease(p, nothing, up)
    } else if (p < returnAt || memory(p)) {
      mary.route(q, [1, 1.54, -.93, -1.96], [spring, 1.46, -.79, -1.79],
        [pass, 1.19, -1.54, -2.74], [afraid, .655, -4.027, 3.08], [dead, .91, -2.99, .1],
        [run - .033, .35, 4.57, -.09], [run, 0, 7.38, 0], [street, .21, 11.6, 0, -2.96])
      mary.watch(q < pass ? peter : vec(-.08, -.74, -6.17), 1 - ease(q, afraid, dead))
      mary.mood.jaw = .76 * peak(q, 1, 1.059, door) + .9 * peak(q, pass, cry, afraid)
      mary.mood.grief = .76 * ease(q, pass, afraid)
      mary.mood.bend = .33 * peak(q, cry, afraid, dead)
      mary.pose('brace', .47 * peak(q, 1, bell, enter))
    } else {
      mary.route(p, [returnAt, .24, 9.44, pi, -1.43], [found, .12, 5.19, pi],
        [mouth, .41, 1.59, -3.08], [trophy, .51, -1.488, -2.55], [check, .412, -1.627, -2.32])
      mary.pose('kneel', ease(p, 3, check))
      mary.mood.tilt = -.23 * peak(p, mouth, trophy, check)
      mary.mood.brow = .58 * peak(p, found, trophy, ordinary)
      mary.mood.bend = .24 * peak(p, 3, check, ordinary)
      mary.watch(nana.jaw)
    }
    const flight = ease(p, sky, 2)
    streak.forEach((sp, i) => {
      const u = flight - .006 * i
      sp.visible = u > 0 && p <= 2
      sp.position.set(-6 + 13 * u, .175 + 3.15 * u + u * (1 - u), -18)
    })
  })
  d.contact((p, t) => {
    const q = action(p)
    sewing(1, 0, 0, 1)
    const grab = hold(q, leap, pass, meet, cry)
    const jaws = point(nana.jaw)
    pull.cast(pull.rest.clone().lerp(jaws, grab))
    const take = ease(q, bite, afraid)
    const strain = ease(q, leap, pass)
    const torn = ease(q, meet, cry)
    const toes = peter.at('footR').lerp(peter.at('footL'), .5)
    toes.y = Math.max(.009, toes.y - .065)
    const caught = reach(q, [leap, toes], [pass, vec(.039, .893, -4.599)],
      [meet, vec(.056, .829, -4.561)], [cry, vec(.06, .758, -4.507)], [bite, jaws])
    const carry = ease(q, afraid, run)
    const checkHand = hold(p, 3, check, ordinary - .044, ordinary + .06)
    const finger = mary.hand('left', mary.local(.079, .892, .416), checkHand, .47, .24)
    cloth.sample(0, .02 + .55 * peak(q, pass, cry, afraid) + .26 * take + .21 * peak(p, found, mouth, trophy), t)
    drape(cloth, caught, mix(pi - .14, pi, strain) + (nana.root.rotation.y - pi + .61) * carry,
      take + .31 * peak(q, leap, meet, bite), ease(q, spring, pass), finger, checkHand)
    tear(name => peter.at(name), strain, torn)
    mary.hand('right', jaws.clone().add(vec(.031, -.11, .025)), checkHand, .31)
    if (q >= cry && q < dead) mary.hand('left', vec(.47, 1.28, -4.472), peak(q, cry, afraid, dead), .1)
  })
}

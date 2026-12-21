import { ease, hold, mix, peak, vec, type Direction } from '../direction'
import { focus, half, seat, type Nursery } from '../firsts/room'
import { ankle } from '../lessons/room'
import { outstretched } from './bed'
import { gaze, up } from './family'
import { ankleMark, mending, workSeat, workStand } from './mending'
import { boy, loose, night, soapRest } from './night'
import { suds } from './suds'

// The first full bite is at “sewed”; then two long pulls, the warning,
// Peter's boast, two more and a locking stitch on “did not cry”.
export function stitches(d: Direction) {
  return [
    d.at(39, 'sewed'), d.at(39, 'foot.'), d.at(40, 'a little'), d.at(41, 'already'),
    d.at(41, 'never cried'), d.at(41, 'clenched'), d.at(41, 'did not cry'),
  ]
}

export function stitch(d: Direction, n: Nursery) {
  const r = night(d, n), { peter: a, wendy: w } = r
  suds(r)
  const bites = stitches(d)
  const start = d.cue(d.start, 'Wendy takes the absence of a mother very much to heart.')
  const cry = d.word(30, 'you were crying', 'She pushes the sheet aside and brings her heels over the edge.')
  const out = d.word(30, 'got out of bed', 'Catch the mattress with one palm; slide down between the beds.')
  const run = d.word(30, 'ran to him', 'Round the footpost and reach for both his shoulders.')
  const protest = d.cue(31, 'Peter intercepts one hand. It is the wrong kind of sympathy.')
  const indignation = d.word(31, 'indignantly', 'Work himself loose and stand very straight.')
  const shadow = d.word(31, 'my shadow', 'Show her the wronged foot and point to the untidy dark patch.')
  const besides = d.word(31, 'Besides', 'An indignant wipe quite inconsistent with his denial.')
  const off = d.cue(32, 'Her hand stays out in astonishment, as if he might put the thing in it.')
  const yes = d.cue(33, 'One small economical nod. His eyes have already gone to the soap.')
  const see = d.cue(34, 'Wendy goes round to his left to see the full extent of the disaster.')
  const draggled = d.word(34, 'draggled', 'Bend down over the crumpled fringe; she can scarcely believe it.')
  const pity = d.word(34, 'awful!', 'Real concern. Refrain from laughing until she has seen the remedy.')
  const smile = d.word(34, 'smiling', 'The little laugh escapes behind her wrist.')
  const soap = d.word(34, 'soap.', 'Touch the bared stamp with one fingertip; he tries to hide it with his heel.')
  const plan = d.cue(35, 'The same hand begins describing a stitch through the air.')
  const sewn = d.word(35, 'sewn on', 'Make a long competent pull on an invisible thread.')
  const what = d.cue(36, 'Peter tries to reproduce the action with entirely the wrong fingers.')
  const ignorant = d.cue(37, 'A minute inspection of his attempt. Her chin comes up.')
  const not = d.cue(38, 'Peter hides the experimenting hand and protests.')
  const triumph = d.cue(39, 'The quick victorious smile is directed downwards, not at him.')
  const offer = d.word(39, 'shall sew', 'Wendy offers a flat palm for the foot.')
  const little = d.word(39, 'little man', 'She pats the air just above his head. He rises to his full height.')
  const tall = d.word(39, 'tall as herself', 'Their eyes meet on the same level. Then she kneels.')
  const fetch = d.word(39, 'got out', 'Ease the work out of its pocket and settle it on the lifted knee.')
  const caseOpen = d.word(39, 'housewife', 'Open the needle book, take the threaded needle and pinch the dark selvedge.')
  d.cue(bites[0], 'Prick the shadow through the outer cord of the bark shoe; let the loose end swing.')
  d.cue(bites[1], 'Second bite further round the heel. Draw it up snug without wrinkling the sole.')
  const warn = d.cue(40, 'Warn him, quite belatedly, and look up with the needle held still.')
  d.cue(bites[2], 'Third bite. He nearly starts, then checks himself.')
  const brave = d.cue(41, 'Peter has never cried. Spread one hand in solemn assurance.')
  d.cue(bites[3], 'Shorter stroke; keep hold of the frayed edge with the other hand.')
  d.cue(bites[4], 'The fifth stitch tightens. Let him look up at the ceiling for the next one.')
  d.cue(bites[5], 'The little teeth come together and stay together. Two fingers press the last crease flat.')
  d.cue(bites[6], 'Double the last loop and pull off the thread. He has not cried.')
  const proper = d.word(41, 'behaving properly', 'Let the foot down. The sole and the edge of the shadow come down together.')
  const crease = d.word(41, 'little creased', 'Pin the needle into the blue square; a ridge still runs right through the shadow.')
  d.s.view(.706, 1.22, -1.262, -.694, .876)
  focus(d, 'Wendy Darling', false, () => w.at('head', 0, .237, 0))
  focus(d, 'Peter’s shadow', true, p => p < fetch ? a.at('head', 0, .247, 0) : a.at('footL', .013, .131, -.026))
  const landing = (p: number) => ease(p, out, 30.791)
  const sewing = (p: number) => hold(p, tall, fetch, proper, crease)
  d.block((p, t) => {
    const side = ease(p, cry, out)
    const deny = peak(p, protest, indignation, shadow)
    const crouch = peak(p, see, draggled, pity) + hold(p, smile + .023, soap, 34.916, plan)
    const proud = peak(p, what, ignorant, not)
    const holding = sewing(p)
    const thread = Math.max(...bites.map(b => peak(t, d.phase(b), d.phase(b) + .457, d.phase(b) + 1.19)))
    const clench = hold(p, bites[4], bites[5], bites[6], proper)
    const worry = peak(p, caseOpen, warn, brave)
    w.route(p, [start, -3.19, -1.18, half, .267], [cry, -3.19, -1.18, half, .267],
      [out, -2.898, -.733, .205, seat(w, .55)], [30.791, -2.794, -.237, 1.153],
      [run, -1.724, -.216, 1.97], [30.996, -1.046, -.657, 1.881],
      [indignation, -1.112, -.612, 1.932], [see, -1.112, -.612, 1.932],
      [draggled, -.613, -.093, 2.466], [smile, -.613, -.093, 2.466],
      [soap, -.501, -.16, 2.351], [plan, -.633, -.111, 2.827],
      [what, -.719, -.188, 2.917], [triumph, -.719, -.188, 2.917],
      [little, -.667, -.387, 2.903], [tall, -.648, -.394, 2.889],
      [fetch, workSeat.x, workSeat.z, 2.968])
    w.pose('sit', 1 - landing(p))
    w.pose('crouch', crouch)
    w.pose('kneel', ease(p, tall, fetch))
    w.mood.bend = .148 * (1 - side) + .26 * peak(p, cry, out, run) + .318 * crouch +
      .107 * proud + .922 * holding - .135 * thread - .071 * worry
    w.mood.smile = -.222 * peak(p, start, cry, indignation) + .582 * peak(p, pity, smile, plan) +
      .472 * peak(p, not, triumph, offer) + .276 * ease(p, proper, crease)
    w.mood.grief = .521 * (1 - ease(p, run, indignation)) + .631 * peak(p, see, pity, smile)
    w.mood.brow = .623 * peak(p, besides, off, see) - .376 * proud - .367 * holding + .3 * worry
    w.mood.nod = -.117 * proud + .16 * peak(p, plan, sewn, what)
    w.mood.tilt = -.17 * peak(p, yes, draggled, pity) + .132 * peak(p, not, triumph, little) + .049 * holding
    w.mood.lean = -.114 * crouch + .037 * thread
    w.mood.twist = .183 * peak(p, plan, sewn, what) - .053 * thread
    w.mood.pupil = 2.93 + .241 * holding
    n.wendy.tuck(.373 * (1 - side))
    gaze(d, p, w, a, [shadow, loose], [off, a], [see, loose], [smile, soapRest], [plan, a],
      [triumph, ankleMark], [offer, a], [fetch, ankleMark], [warn, a], [bites[2], ankleMark], [proper, loose])
    a.route(p, [start, boy.x, boy.z, -1.699], [run, boy.x, boy.z, -1.484],
      [indignation, -.452, -.861, -1.193], [see, -.452, -.861, -1.193],
      [draggled, -.482, -.769, .037], [plan, -.526, -.853, -.168],
      [triumph, -.526, -.853, -.168], [tall, workStand.x, workStand.z, -1.306])
    a.mood.bend = -.165 * deny + .186 * peak(p, indignation, shadow, besides) + .089 * crouch -
      .111 * peak(p, little, tall, fetch) + .092 * holding
    a.mood.tears = .243 * (1 - ease(p, besides, off))
    a.mood.smile = -.318 * deny - .263 * peak(p, smile, soap, plan) - .211 * proud +
      .362 * peak(p, warn, brave, bites[4]) + .282 * clench + .532 * ease(p, proper, crease)
    a.mood.brow = -.713 * deny + .58 * peak(p, plan, what, ignorant) - .68 * peak(p, ignorant, not, offer) +
      .43 * worry - .52 * clench
    a.mood.nod = .242 * peak(p, yes, yes + .327, see) - .133 * clench
    a.mood.tilt = .163 * peak(p, plan, what, ignorant) - .162 * peak(p, little, tall, fetch)
    a.mood.flush = .32 * worry + .51 * clench
    a.mood.lids = .668 * clench
    a.mood.lean = .102 * holding
    a.mood.jaw = .182 * worry * (1 - clench) + .047 * clench
    a.mood.shake = .029 * clench * Math.sin(t * 21)
    gaze(d, p, a, w, [shadow, loose], [besides, w], [yes, soapRest], [plan, w],
      [caseOpen, ankleMark], [warn, w], [bites[3], ankleMark], [bites[4], vec(-.758, 3.738, .291)],
      [bites[6], ankleMark])
  })
  d.contact(p => {
    outstretched(w, half, 1 - ease(p, cry, out))
    const love = hold(p, run, 30.989, protest, indignation)
    w.hand('right', vec(-2.901, .591, -.804), peak(p, cry, out, 30.784), .137)
    w.hand('left', a.at('armR', -.024, .052, .024), love, .347)
    const reaching = w.hand('right', a.at('armL', .017, -.014, .067), love, .302)
    a.hand('left', reaching.add(vec(-.027, .008, 0)), love, .551)
    a.hand('left', a.local(.259, .966, .376), peak(p, indignation, shadow, besides), .73, .036)
    a.hand('right', a.at('eyeR', -.024, -.021, .056), peak(p, besides, 31.923, off), .873)
    w.hand('right', w.local(-.113, 1.047, .43), peak(p, off, off + .431, yes), .17, .126, up())
    w.hand('right', w.at('lips', -.016, -.063, .065), peak(p, pity, smile, soap), .279)
    w.hand('right', soapRest.clone().add(vec(-.039, .038, .039)), peak(p, smile + .058, soap, plan), .86, .043)
    ankle(a, 'L', vec(-.25, .083, -.606), peak(p, smile, soap, plan))
    w.hand('right', w.local(-.218, mix(1.042, 1.589, ease(p, plan, sewn)), .317),
      hold(p, plan, plan + .124, sewn, what), .61, .41)
    a.hand('left', a.local(.192, 1.38, .368), peak(p, what, what + .518, ignorant), .19, .97)
    a.hand('left', a.local(.107, .97, -.18), hold(p, ignorant, not, triumph, offer), .913)
    w.hand('left', w.local(.107, .991, .377), peak(p, triumph, offer, little), .169, .09, up())
    w.hand('right', a.at('head', 0, .302, 0), peak(p, offer, little, tall), .16, .01, vec(0, -1, 0))
    const courage = hold(p, warn, brave, bites[3], bites[5])
    a.hand('left', a.at('chest', .03, .13, .154), courage, .117)
    for (const side of ['left', 'right'] as const) {
      a.hand(side, a.local(side === 'left' ? .289 : -.289, .96, .086),
        hold(p, bites[3], bites[5], bites[6], proper), 1.073)
    }
  })
  mending(r, bites)
}

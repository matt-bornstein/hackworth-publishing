import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { cravat } from './necktie'
import { astride, inArms } from './riders'
import { eyes, focus, half, nurse, pi, seat, type Nursery } from './room'

const { sin, cos } = Math

export function tie(d: Direction, n: Nursery) {
  d.cue(31, 'The rest of the evening returns to George. He has a finger in his collar already.')
  const rush = d.word(32, 'rushed in', 'Describe a straight rush across the middle of the room with the edge of a hand.')
  const shame = d.word(32, 'scorning himself', 'It comes back to cover his eyes. Mary does not interrupt.')
  d.cue(33, 'See Friday before the outburst. George in front of his shaving glass, still quite pleased with himself.')
  const party = d.word(33, 'dressing for the party', 'Button a cuff, look down the new trousers and smooth the satin facing.')
  const neck = d.word(33, 'came to his tie', 'Take up a twist of pale grosgrain and attempt to get it round the collar.')
  const stocks = d.word(33, 'stocks and shares', 'The long end is in the wrong hand. Uncross it and start again.')
  const mastery = d.word(33, 'no real mastery', 'Pull both ends free, narrowly missing his nose.')
  const yieldAt = d.word(33, 'thing yielded', 'Retire to the foot of the double bed. This once the ends do as they are told.')
  const contest = d.word(33, 'without a contest', 'The silk sits beautifully round the knob, obedient to both hands.')
  const swallowed = d.word(33, 'swallowed his pride', 'Pull it off the post. It springs into a crumpled handful.')
  const readyMade = d.word(33, 'made-up tie', 'Reject the easy solution with a glance at the glass and turn on his heel.')
  d.cue(34, 'Clear the dressing passage and start through the bath-room, the crumpled end describing a spiral.')
  const inAt = d.word(34, 'rushing into', 'Through the west opening. The older children jump back.')
  const brute = d.word(34, 'crumpled little brute', 'Stop on the rug. Hold it by the neck for everyone to see.')
  d.cue(35, 'Mary sets Michael on his feet, approaches his father calmly.')
  const yell = d.word(36, 'Matter!', 'An unmistakable shout. All three small heads recoil.')
  const show = d.word(36, 'This tie', 'Hold the culprit up to the light, taking a corner in each hand.')
  const sarcastic = d.word(36, 'dangerously sarcastic', 'Bend to it, with a bow of mock respect.')
  const around = d.word(36, 'round my neck', 'The failed knot in miniature, under his chin.')
  const post = d.word(36, 'Round the bed-post', 'Make another successful turn, this time on the little brass acorn at Michael’s feet.')
  const twenty = d.word(36, 'twenty times', 'There. Easy. Pull the two ends sharply apart.')
  const refuse = d.word(36, 'my neck, no', 'Lift the shaking strip back up to the collar and let it slip.')
  const excuse = d.word(36, 'begs to be excused', 'An elaborate second bow on behalf of the tie.')
  const impress = d.word(37, 'sufficiently impressed', 'Study his wife’s face. It needs a more serious argument.')
  const warn = d.word(37, 'I warn you', 'A warning finger, first for Mary, then for the watching children.')
  const unless = d.word(37, 'unless this tie', 'Hold the silk like evidence in court; touch the bare stud.')
  const dinner = d.word(37, 'go out to dinner', 'One hand out towards the waiting invitation.')
  const office = d.word(37, 'the office again', 'The other points towards the city.')
  const starve = d.word(37, 'starve', 'A hand pressed to the waistcoat. Wendy puts her own hand there too.')
  const streets = d.word(37, 'streets', 'Point dramatically down to the pavement. Michael looks for shelter behind his brother.')
  const offer = d.word(38, 'Let me try', 'Mary holds out a palm just below the crumpled silk.')
  const accept = d.word(38, 'come to ask', 'His fingers open in relief. She takes both ends before the cloth can slip.')
  const cool = d.word(38, 'nice cool hands', 'Fit the band under the collar from behind, the long wing to her right.')
  const knot = d.word(38, 'tied his tie', 'Cross the ends in front. Through, fold back, catch the loop and tighten.')
  const stand = d.word(38, 'children stood', 'A last pull brings the thin wings level. Three solemn faces inches from the result.')
  const fate = d.word(38, 'fate decided', 'Two fingers smooth the little knot; let the hands fall away.')
  const easy = d.word(38, 'so easily', 'George turns his chin sideways as if trying it for fit.')
  const thanks = d.word(38, 'thanked her', 'The merest nod of thanks, already looking round for a new partner.')
  const forget = d.word(38, 'forgot his rage', 'Bend his knees and offer Michael the broad back of his coat.')
  const dance = d.word(38, 'dancing', 'Take both small legs well in hand, spring up and swing into the first turn.')
  const rider = d.word(38, 'on his back', 'Michael catches both shoulders; round again towards the bath-room door.')

  const george = d.actor('georgeWaiting', 2.787, -1.953).look('georgeEvening')
  const mary = d.actor('maryWaiting', 2.388, -2.164).look('maryEvening')
  const wendy = d.actor('wendySchool', -.97, .38)
  const john = d.actor('johnSchool', .395, .39)
  const michael = d.actor('michael', -.412, 1.46)
  const nana = nurse(d, [31, 1.024, -1.583, 1.7])
  const tie = cravat(d)
  const back = (p: number) => ease(p, forget - .012, dance)
  const held = (p: number) => 1 - ease(p, brute, 35.541)
  const loose = mix(knot, stand, .89)
  n.nights(0, 0, 0)
  d.s.view(-.632, 2.804, 1.742, -1.405, 1.166)
  focus(d, 'George Darling · the tie', false, () => eyes(george).add(vec(0, .19, 0)))
  focus(d, 'The fate of the family', true, p =>
    p >= dance ? eyes(michael).add(vec(0, .14, 0)) : eyes(george).add(vec(0, .18, 0)))
  d.block(p => {
    const past = p >= 33
    const lift = back(p)
    nana.root.visible = !past
    nana.move(p, { sleep: .31, turn: -.19 * peak(p, rush, shame, 33) })
    n.window(past ? 0 : 1, 0, past ? 1 : 0)
    n.gas(past ? .7 : 0)
    n.fire(past ? .91 : .45)
    n.bath(past ? .46 : 0)
    michael.visible = wendy.visible = john.visible = past
    if (!past) {
      mary.place(2.388, -2.164, -.55, seat(mary, .45))
      george.place(2.787, -1.953, -.64, seat(george, .45))
      mary.pose('sit')
      george.pose('sit')
      george.pose('sitWeep', peak(p, rush, shame, 33))
      george.mood.grief = .47
      mary.mood.tilt = -.26 * peak(p, rush, shame, 33)
      george.watch(mary)
      mary.watch(george)
      return
    }
    george.wear('georgeEvening')
    mary.wear('maryEvening')
    george.route(p, [33, -5.437, -1.232, half], [stocks, -5.437, -1.232, half],
      [mastery, -5.62, -.884, -1.37], [yieldAt, -5.974, -.546, -1.88],
      [contest, -5.974, -.546, -1.88], [swallowed, -5.832, -.528, -1.42],
      [readyMade, -5.375, .069, .128], [34, -5.304, .953, .133], [inAt, -4.214, 2.431, half],
      [brute, -1.387, 1.605, 1.871], [35, -1.153, 1.267, 1.715],
      [around, -1.391, 1.233, 1.613], [post, -1.663, 1.263, -1.339],
      [twenty, -1.684, 1.189, -1.461], [refuse, -1.129, 1.204, 1.867],
      [impress, -.661, 1.194, 1.684], [warn, -.684, 1.144, 1.704],
      [dinner, -.795, 1.317, .52], [office, -.708, .954, 2.728],
      [starve, -.673, .883, 1.38], [streets, -.661, .92, 2.12],
      [offer, -.533, .949, 1.39], [accept, -.47, .977, 1.43], [thanks, -.47, .977, 1.43],
      [forget, -.484, .863, 1.04], [dance, -.336, .841, 1.22])
    const turn = ease(p, dance, 39)
    if (p > dance) {
      george.place(-.336 + .926 * sin(pi * turn), .841 + .91 * turn,
        1.22 - 3.121 * turn, .031 * sin(3 * pi * turn) ** 2)
      george.stride(1.03 * pi * turn, 1 - .24 * turn)
      george.pose('dance', .63)
    }
    const yellAt = peak(p, yell, show, sarcastic)
    const bend = hold(p, around, post, twenty, refuse)
    const stoop = peak(p, thanks, forget, dance)
    george.pose('crouch', .56 * bend + .82 * stoop)
    george.mood.bend = .22 * bend + .29 * peak(p, show, sarcastic, around) + .39 * peak(p, refuse, excuse, impress) +
      .14 * peak(p, stocks, yieldAt, swallowed) + .26 * stoop + .17 * lift
    george.mood.brow = -.65 * hold(p, mastery, swallowed, accept, cool)
    george.mood.flush = .61 * hold(p, brute, yell, warn, accept)
    george.mood.nod = .12 * peak(p, easy, thanks, forget) - .078 * hold(p, cool, knot, stand, fate)
    george.mood.shake = .21 * peak(p, fate, easy, thanks)
    george.mood.smile = .4 * peak(p, yell, sarcastic, post) + .67 * lift
    george.watch(p < mastery ? vec(-4.76, 1.362, -1.18) : p < swallowed ? n.parents.post :
      p < brute ? vec(-.45, 1.4, 1.39) : p > around && p < refuse ? n.michael.post :
      p < thanks ? mary : michael)
    mary.route(p, [33, -.412, 1.46, .79], [inAt, -.412, 1.46, -1.212],
      [35, -.041, 1.13, -1.47], [impress, .173, 1.061, -1.41],
      [streets, .212, 1.079, -1.53], [accept, .101, 1.064, -1.711], [fate, .101, 1.064, -1.711],
      [thanks, .439, .534, -1.028], [dance, .8, -.073, -.528], [rider, .97, -.17, -.44])
    mary.watch(p < inAt ? michael : george)
    mary.mood.tilt = .193 * peak(p, brute, 35, show)
    mary.mood.bend = .213 * peak(p, brute, 35, show) + .08 * hold(p, offer, cool, stand, fate)
    mary.mood.smile = .109 + .42 * ease(p, knot, thanks)
    wendy.route(p, [33, -.97, .38, -.017], [inAt, -.97, .38, -.017],
      [brute, -1.18, -.126, .056], [around, -1.46, .032, -.14], [warn, -1.28, -.113, .57],
      [cool, -.855, .263, .769], [stand, -.617, .368, .497], [thanks, -.894, .026, .426])
    john.route(p, [33, .395, .39, -.72], [inAt, .395, .39, -.72],
      [brute, .971, .077, -.987], [dinner, .836, .017, -1.162],
      [cool, .14, .112, -.24], [stand, .145, .319, -.49], [forget, .104, -.34, .324])
    for (const a of [john, wendy]) {
      a.watch(george)
      a.mood.lean = (a === john ? -.12 : .13) * peak(p, knot, stand, fate)
      a.mood.bend = -.134 * yellAt + .21 * peak(p, accept, stand, easy)
      a.mood.grief = .34 * peak(p, office, starve, offer)
      a.mood.smile = .51 * ease(p, fate, thanks)
    }
    michael.route(p, [33, -.27, 1.734, -2.314, .573], [brute, -.416, 1.301, 1.764, .59],
      [35.541, -.247, .618, -1.661], [impress, .49, .614, -1.631], [office, .501, .407, -1.28],
      [streets, .957, -.216, -1.34], [knot, .389, -.54, -.633],
      [stand, -.461, -.537, -.016], [fate, -1.336, .267, 1.37],
      [thanks, -1.114, .775, 1.205], [forget, -.814, .667, 1.04])
    if (p > forget) {
      const behind = george.local(0, .771, -.273)
      michael.place(behind.x, behind.z, george.yaw, behind.y * lift)
    }
    michael.pose('sit', Math.max(held(p), lift))
    michael.watch(p < brute ? mary : george)
    michael.mood.grief = .34 * peak(p, dinner, streets, offer)
    michael.mood.smile = .72 * lift
    michael.mood.lean = -.133 * sin(turn * pi)
    michael.mood.bend = .54 * lift
  })
  d.contact((p, t) => {
    const bow = george.part('George tie')
    const visible = p >= 33 && p < loose
    tie.root.visible = visible
    bow.visible = !visible
    if (p < 33) {
      george.hand('right', point(bow, -.04, .012, .017), 1 - ease(p, 31.55, rush), .41)
      george.hand('left', george.local(.29, .986, .441), peak(p, 31.77, rush, shame), .21)
      return
    }
    if (held(p)) inArms(mary, michael, held(p), held(p))
    const tryAt = hold(p, party, neck, stocks, mastery) + hold(p, show, around, around + .024, post) +
      peak(p, twenty, refuse, excuse)
    const postAt = hold(p, mastery, yieldAt, contest, swallowed) + hold(p, around, post, twenty, refuse)
    const transfer = ease(p, offer, accept)
    const fit = ease(p, accept, cool), crossed = ease(p, cool, knot), knotAt = ease(p, knot, loose)
    const lift = peak(p, inAt, brute, 35) + hold(p, warn, unless, dinner, office)
    if (visible) {
      const offered = george.local(-.16, 1.137 + .349 * lift, .314)
      const hand = george.hand('right', offered, 1 - transfer, .961)
      const holdSilk = hand.clone().lerp(offered, transfer)
      tie.fit(holdSilk, bow, t, tryAt + fit, crossed + tryAt * .562, knotAt,
        p < 34 ? n.parents.post : n.michael.post, postAt)
      const straighten = Math.min(1, tryAt + postAt)
      george.hand('right', point(tie.right), straighten, .82)
      george.hand('left', point(tie.left), straighten, .83)
      mary.hand('left', point(tie.right), transfer, .66, .53)
      mary.hand('right', point(tie.left), transfer, .7, .56)
      george.hand('left', point(bow, .024, 0, .008), peak(p, 33, party, neck) + peak(p, warn, unless, dinner), .47)
      const wave = hold(p, impress, warn, office, starve)
      george.hand('left', george.local(.31, 1.334 + .19 * cos(t * 1.47), .428), wave * (1 - peak(p, warn, unless, dinner)), .69, .01)
      george.hand('left', george.at('waist', .044, 0, .199), peak(p, office, starve, streets), .31)
      wendy.hand('right', wendy.at('waist', -.054, .035, .163), peak(p, office, starve, streets), .28)
    } else {
      const release = 1 - ease(p, stand, fate)
      mary.hand('right', point(bow, .036, .004, 0), release, .48, .22)
      mary.hand('left', point(bow, -.036, .004, 0), release, .48, .22)
    }
    astride(george, michael, back(p))
  })
}

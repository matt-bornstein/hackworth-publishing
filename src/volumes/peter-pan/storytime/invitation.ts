import { ease, hold, mix, peak, ramp, vec } from '../direction'
import { breast, ear } from './bed'
import { atKit, bindles } from './bindles'
import { glance, lost, up, type Boy, type Company, type Lost, type Mark } from './company'
import { petition } from './courier'

// Meet the next cut in full flight to the hurdles. Two quite separate
// lanes: the way east to the medicine must stay clear of the six.
export const rush: Record<Boy | 'wendy' | 'peter', Mark> = {
  wendy: [2.501, .924, 2.954], peter: [2.762, -.252, -.19],
  john: [3.313, 1.61, -1.659], michael: [2.947, 2.306, -2.711],
  curly: [-2.093, 3.067, -.04], twin1: [-1.538, 2.587, .062], twin2: [-.806, 2.069, .035],
  tootles: [.776, 1.958, .081], nibs: [1.472, 2.921, .073], slightly: [2.176, 2.253, .169],
}

const leaps: Record<Lost, [lift: number, crest: number, land: number, height: number]> = {
  curly: [98.858, 98.891, 98.926, .212],
  twin1: [98.874, 98.906, 98.941, .174],
  twin2: [98.89, 98.921, 98.955, .149],
  tootles: [98.905, 98.941, 98.984, .231],
  nibs: [98.95, 99.113, 99.659, .317],
  slightly: [98.863, 98.884, 98.916, .108],
}

/** The five drop almost at once. Nibs is so intent on the question that
 * he stays up, as a Neverland child can, until nearly the end of it. */
function spring(c: Company, p: number, name: Lost) {
  const boy = c[name], [lift, crest, land, height] = leaps[name]
  const time = c.d.phase(p)
  const u = p < crest ? ramp(time, c.d.phase(lift), c.d.phase(crest))
    : 1 - ramp(time, c.d.phase(crest), c.d.phase(land))
  const airborne = 1 - (1 - u) ** 2
  const launch = peak(p, lift - .083, lift - .028, lift)
  const thump = peak(p, land, land + .018, land + .053)
  boy.pivot.position.y += height * airborne
  boy.pose('crouch', .41 * launch + .37 * thump)
  boy.pose('jump', airborne)
  boy.mood.nod += .139 * thump - .093 * airborne
  boy.mood.swing += .94 * (launch - thump)
  boy.mood.flush += .57 * airborne
}

export function invitation(c: Company) {
  const { d, set, peter, wendy: w, michael: m, john, curly, twin1, twin2, nibs, slightly, tootles: t, tink } = c
  d.s.view(-2.162, 2.86, .19, .559, 1.063)
  d.follow(w, nibs)
  const looks = d.cue(d.start, 'Six pairs of eyes transfer from the little curtain to Wendy.')
  const equipment = d.word(95, 'now equipped', 'Examine the cloak, the sticks, the white checks on the bundles.')
  const leaving = d.word(95, 'dejected', 'Tootles is almost his old self again. Even his shoulders apologise.')
  const better = d.word(95, 'something nice', 'Curly compares his empty shoulder to Michael’s full one.')
  const notInvited = d.word(95, 'not been invited', 'First Twin draws his brother’s attention to the little band of three.')
  const novelty = d.word(95, 'Novelty', 'Second Twin begins to smile in spite of himself.')
  const melts = d.cue(96, 'Wendy turns about and her face softens.')
  const dear = d.cue(97, 'Hands to them all, eyes on one boy alone.')
  const come = d.word(97, 'all come', 'Include even Slightly at the end of her sweep.')
  const adopt = d.word(97, 'adopt you', 'She finishes with a small beckoning motion for Peter.')
  const special = d.cue(98, 'Peter stops the advance of one foot.')
  const intended = d.word(98, 'Peter', 'Her eyes do not leave his.')
  const each = d.word(98, 'exclusively', 'Hands touch chests: me?')
  const joy = d.word(98, 'jumped', 'Five exultant jumps and one last, rather exceptional leap.')
  const handful = d.cue(99, 'Nibs asks his question in the air; no one else has noticed the difficulty.')
  const count = d.word(99, 'handful', 'Open both hands as if to compare.')
  const landing = d.word(99, 'middle of his jump', 'He comes down with a little double bend of the knees.')
  const easy = d.cue(100, 'Wendy dismisses it with a hand which hesitates half way.')
  const solve = d.word(100, 'thinking it out', 'Walk the available floor of the drawing-room with two fingers.')
  const beds = d.word(100, 'few beds', 'Measure them lengthways.')
  const screen = d.word(100, 'screens', 'Stand the palms up in a zigzag. The beds have vanished.')
  const thursdays = d.word(100, 'first Thursdays', 'One raised finger. An eminently practical solution.')
  const beg = d.cue(101, 'They wheel from Wendy to Peter, each trying to meet his eyes.')
  const certain = d.word(101, 'took it for granted', 'Already the twins have made a place for him.')
  const hardly = d.word(101, 'scarcely cared', 'Slightly counts the bags over his shoulder.')
  const desert = d.word(101, 'desert', 'The Darlings move aside. Peter looks down the aisle to the trees.')
  const yes = d.cue(102, 'The smallest possible movement of assent.')
  const bitter = d.word(102, 'bitter smile', 'Smile only with the mouth. His eyes stay fixed.')
  const run = d.word(102, 'rushed', 'Break ranks and run for the travelling rolls.')
  const mirror = vec(2.846, 1.084, -4.26)

  d.block(p => {
    peter.route(p, [looks, ...petition.peter], [equipment, 3.083, -3.214, -.36],
      [leaving, 2.904, -1.51, -.293], [better, 2.625, -.932, -.882],
      [adopt, 2.461, -.611, -.899], [special, 2.37, -.471, -.81],
      [intended, 2.37, -.471, -.81], [joy, 2.712, -.641, -1.037],
      [beg, 2.712, -.641, -1.037], [certain, 2.712, -.641, -1.42], [desert, ...rush.peter])
    const hurt = hold(p, come, intended, joy, easy)
    peter.mood.smile = .041 - .11 * hurt + .631 * peak(p, yes, bitter, 103)
    peter.mood.grief = .17 + .26 * hurt
    peter.mood.lids = .126 + .31 * peak(p, intended, each, joy)
    peter.mood.brow = -.34 * peak(p, come, intended, each) - .43 * peak(p, hardly, bitter, 103)
    peter.mood.tilt = -.123 * peak(p, leaving, better, novelty) + .161 * peak(p, solve, beds, screen)
    peter.mood.nod = -.106 * hurt + .146 * peak(p, desert, yes + .07, bitter)
    peter.mood.bend = .113 * peak(p, adopt, special, intended) - .139 * peak(p, beg, certain, desert)
    glance(d, p, peter, tink, [equipment, w], [leaving, m], [dear, w], [joy, nibs], [easy, w],
      [beg, t], [hardly, slightly], [desert, vec(1.33, 1.61, 5.71)], [run, w])

    w.route(p, [looks, ...petition.wendy], [equipment, .337, 1.481, 1.81],
      [leaving, .352, 1.511, 2.741], [better, .337, 1.451, -2.191],
      [novelty, .076, 1.33, -2.711], [dear, .048, 1.096, 3.072],
      [come, .098, 1.072, 2.443], [adopt, .24, .903, 2.218],
      [landing, .24, .903, 2.341], [beds, .297, .956, -3.028],
      [beg, .324, 1.025, 2.336], [certain, 1.141, 1.101, 1.936],
      [hardly, 2.231, 1.433, 1.76], [desert, ...rush.wendy])
    const invite = hold(p, melts, dear, adopt, special)
    w.mood.smile = .083 + .49 * hold(p, novelty, dear, handful, solve)
      + .41 * peak(p, beds, thursdays, certain) - .169 * peak(p, yes, bitter, run)
    w.mood.grief = .31 * peak(p, leaving, notInvited, dear)
    w.mood.nod = .157 * peak(p, looks, equipment, leaving) + .124 * peak(p, better, melts, dear)
      + .17 * peak(p, easy, solve, beds) + .145 * peak(p, screen, thursdays, beg)
    w.mood.brow = .281 * invite + .677 * peak(p, landing, easy, solve) - .47 * peak(p, easy, solve, beds)
    w.mood.tilt = .191 * peak(p, leaving, better, novelty) - .124 * peak(p, come, adopt, intended)
      + .14 * peak(p, solve, beds, screen)
    w.mood.bend = .137 * invite - .116 * peak(p, joy, handful, landing)
    w.mood.lids = .56 * peak(p, easy, solve, beds)
    glance(d, p, w, john, [leaving, t], [better, curly], [novelty, twin2], [melts, peter],
      [come, slightly], [adopt, peter], [handful, nibs], [solve, vec(.061, .781, .648)],
      [screen, twin1], [beg, peter], [run, t])
    john.route(p, [looks, ...petition.john], [beg, ...petition.john], [certain, 2.198, 1.871, 1.324],
      [hardly, ...rush.john])
    m.route(p, [looks, ...petition.michael], [beg, ...petition.michael],
      [certain, .673, 2.052, 1.363], [hardly, 1.796, 2.349, 1.538], [desert, ...rush.michael])
    john.mood.bend = .093 * peak(p, dear, come, adopt) - .17 * peak(p, easy, solve, beds)
    john.mood.brow = .47 * peak(p, handful, count, landing) - .37 * peak(p, solve, beds, thursdays)
    john.mood.tilt = -.19 * peak(p, solve, screen, beg)
    m.mood.smile = .14 + .627 * hold(p, come, each, joy, landing)
    m.mood.bend = .17 * peak(p, leaving, better, notInvited)
    m.mood.nod = -.17 * peak(p, joy, handful, count)
    glance(d, p, m, john, [better, curly], [dear, w], [handful, nibs], [easy, w], [beg, peter], [run, t])
    glance(d, p, john, w, [notInvited, twin1], [come, peter], [joy, nibs], [easy, w], [beg, peter], [desert, m])

    const partners = [m, twin2, twin1, w, john, w]
    for (const [i, name] of lost.entries()) {
      const a = c[name], [x, z] = petition[name]
      const plead = Math.atan2(2.71 - x, -.64 - z)
      const [place, kit] = atKit(name)
      const turn = Math.atan2(place - x, kit - z)
      a.route(p, [looks, ...petition[name]], [screen, ...petition[name]],
        [beg, x, z, plead], [hardly, x, z, plead],
        [desert, x, z, mix(plead, turn, name === 'slightly' ? .86 : .16)],
        [yes, x, z, plead], [bitter, x, z, turn], [103, ...rush[name]])
      const hope = ease(p, notInvited, come)
      const me = peak(p, intended, each, joy)
      const ask = peak(p, thursdays, beg + .097, certain)
      a.mood.grief = (.55 - i * .048) * (1 - hope)
      a.mood.smile = .039 + .231 * hope + .514 * hold(p, adopt, each, joy, landing)
        + .38 * ease(p, yes, run)
      a.mood.brow = -.208 * (1 - hope) + .47 * me + .47 * ask
      a.mood.bend = (.101 + i * .021) * (1 - hope) - .146 * me + .186 * ask
      a.mood.tilt = .035 * (i - 3) * (1 - hope)
      a.mood.nod = .168 * me + .084 * (i % 2 ? -1 : 1) * peak(p, beg, certain, hardly)
      spring(c, p, name)
      glance(d, p, a, w, [equipment, partners[i]], [leaving, w], [better, partners[i]],
        [novelty, w], [handful, name === 'nibs' ? w : nibs], [solve, w], [thursdays, peter],
        [hardly, vec(place, .43, kit + .339)], [yes, peter], [run, vec(place, .32, kit)])
    }
    t.mood.nod += .322 * peak(p, equipment, leaving, better)
    curly.mood.lean = -.181 * peak(p, leaving, better, novelty)
    twin1.mood.twist = .33 * peak(p, better, notInvited, novelty)
    twin2.mood.smile += .371 * peak(p, notInvited, novelty, melts)
    nibs.mood.smile -= .38 * peak(p, joy, count, landing)
    nibs.mood.brow += .42 * peak(p, joy, count, landing)
    slightly.mood.twist = -.315 * peak(p, certain, hardly, desert)
    // The curtain remains in Tink's keeping. She adjusts the ribbon and
    // inspects the result in the small mirror before resuming her watch.
    tink.route(p, [looks, 3.04, -3.993, .056, .82],
      [equipment, 2.932, -4.024, -2.171, .82], [better, 2.93, -4.039, -2.017, .82],
      [dear, 3.04, -3.971, -.23, .82], [joy, 3.04, -3.971, -.23, .82],
      [count, 3.041, -3.977, 2.954, .82], [beds, 3.04, -4.032, 2.98, .82])
    const sit = ease(p, beds, thursdays)
    if (sit) {
      tink.pose('sit', sit)
      tink.place(3.04, mix(-4.032, -4.093, sit), mix(2.98, -.11, sit), mix(.82, .862, sit))
    }
    tink.mood.glow = .95 - .41 * ease(p, joy, beds)
    tink.mood.brow = .41 * peak(p, dear, each, joy)
    tink.mood.smile = .34 * peak(p, looks, better, dear) - .19 * peak(p, dear, come, joy)
    glance(d, p, tink, peter, [equipment, mirror], [novelty, w], [joy, nibs], [thursdays, peter])
    set.basin(hold(p, looks, equipment, leaving, better))
  })
  d.contact(p => {
    tink.hand('right', vec(2.891, .946, -4.018), hold(p, looks, equipment, leaving, better), .37)
    tink.hand('left', ear(tink, 1), peak(p, equipment, leaving, better), .49)
    curly.hand('left', curly.at('armL', 0, .016, .056), peak(p, leaving, better, notInvited), .41)
    twin1.hand('left', twin2.at('armR', 0, -.029, .061), peak(p, better, notInvited, novelty), .49)
    w.hand('left', breast(w), peak(p, notInvited, melts, dear), .105)
    const lids = hold(p, beds, screen, thursdays, beg)
    for (const k of [-1, 1]) {
      const side = k > 0 ? 'left' : 'right'
      w.hand(side, w.local(k * .421, 1.16, .313), peak(p, melts, come, adopt), .171, .11, up())
      w.hand(side, w.local(k * .416, 1.083, .326), peak(p, solve, beds, screen), .061)
      w.hand(side, w.local(k * .135, 1.193, .263 + k * .119), lids, .068, .072, vec(0, 0, -1))
      nibs.hand(side, nibs.local(k * .352, 1.326, .322), peak(p, handful, count, landing), .037, .067, up())
    }
    w.hand('right', w.local(-.129, 1.193, mix(.491, .267, ease(p, come, adopt))),
      peak(p, come, adopt, special), .65, .53)
    w.hand('left', w.local(.143, 1.041, .347), peak(p, landing, easy, beds), .092, .123, up())
    w.hand('right', w.grip('left').add(vec(.018, .033, -.048 + .089 * ease(p, easy, solve))),
      peak(p, easy, solve, beds), .66, .073)
    w.hand('right', w.local(-.234, 1.327, .284), peak(p, screen, thursdays, beg), .751, .013)
    for (const [i, name] of lost.entries()) {
      const a = c[name], side = i % 2 ? 'left' : 'right'
      a.hand(side, breast(a), peak(p, intended, each, joy), .186)
      a.hand(side, a.local(i % 2 ? .139 : -.143, 1.199, .554),
        peak(p, thursdays, beg + .047 * i, certain), .143, .114, up())
    }
    peter.hand('left', peter.local(.312, .977, .26), peak(p, desert, yes, run), .18, .144, up())
  })
  bindles(c)
}

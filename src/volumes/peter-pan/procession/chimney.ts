import { ease, hold, mix, peak, point, turn, vec, type Direction } from '../direction'
import { johnny } from './pirates'
import { clasp, east, watch, type Wood } from './steps'

const { PI, sin, cos } = Math

export function chimney(d: Direction, set: Wood) {
  const open = d.cue(d.start, 'By the time he feels the mushroom at the backs of his knees, the captain has quite run out of anger.')
  const sit = d.word(48, 'sat down', 'Settle squarely onto the cap, heels under the knees, both hands idle.')
  const shake = d.word(48, 'quiver', 'An involuntary tremor in the right sleeve. He presses the crook against his knee.')
  const fault = d.word(48, 'would have had me', 'He leans towards Smee: it was luck, not courage, that saved him.')
  const clock = d.word(48, 'swallowed a clock', 'Count out the width of the clock between a good hand and a bad one.')
  const tick = d.word(48, 'tick tick', 'Use the crook as the pendulum, a knock each half second.')
  const ear = d.word(48, 'I hear', 'The other forefinger goes to his ear.')
  const bolt = d.word(48, 'and bolt', 'Spring both hands forward in illustration; the seat is still taking the weight.')
  const laugh = d.word(48, 'laughed', 'The chin goes up but the eyes do not join in the laugh.')
  const day = d.word(49, 'Some day', 'Smee thoughtfully watches the movement of the iron.')
  const stop = d.word(49, 'run down', 'His forefinger slows to a stop.')
  const caught = d.word(49, 'get you', 'Close the two hands. The captain’s left hand begins the journey to his mouth.')
  const dry = d.word(50, 'dry lips', 'Moisten the lower lip, draw in a breath; the word comes out with difficulty.')
  const fear = d.word(50, 'fear', 'He looks past Smee to the edge of the wood.')
  const warm = d.word(51, 'curiously warm', 'Shift his weight to one side; touch the surface beside him.')
  const hot = d.word(51, 'seat is hot', 'Two fingers recoil. Smee looks straight down at the cause.')
  const jump = d.word(51, 'jumped up', 'Send both heels clear of the rim. The captain lands on the far side of the cap.')
  const tongs = d.word(51, 'hammer and tongs', 'Turn round, brush the coat tails apart and check for sparks.')
  const inspect = d.word(52, 'examined', 'One man on each side; inspect the unbroken stem and the edge of the gills.')
  const test = d.word(52, 'solidity', 'Sit back on the heels. Smee slips both hands beneath the brim.')
  const pull = d.word(52, 'pull it up', 'Hook sets the crook beside his left hand; the two take a great purchase.')
  const free = d.word(52, 'came away', 'The plug breaks free with far too little effort; the four grips rise together.')
  const hands = d.word(52, 'their hands', 'Catch the unexpected weight. Tip the underside towards the nearer man.')
  const empty = d.word(52, 'no root', 'Nothing dangling from it! Look underneath before looking at each other.')
  const smoke = d.word(52, 'smoke began', 'Move the cap sideways to see the smoke rising independently of it.')
  const eyes = d.word(52, 'looked at each other', 'A look across the lifted cap; each catches the other reaching the same conclusion.')
  const flue = d.word(52, 'A chimney', 'On one breath the discovery comes to them. Hold the mouth of the flue clear.')
  const below = d.word(53, 'home under the ground', 'Both turn towards the warm column; the bo’sun lowers his head to hear.')
  const custom = d.word(53, 'enemies', 'Turn the broken end to show how it fits so exactly over the hole.')
  const children = d.word(54, 'children’s voices', 'A child’s voice below; hold still lest the little talkers hear them too.')
  const chatter = d.word(54, 'gaily chattering', 'Incline first one ear, then the other, toward the opening.')
  const listen = d.word(54, 'listened grimly', 'Smee’s smile fades. Begin lowering without making a sound.')
  const seal = d.word(54, 'replaced', 'Mate the stem to the ring of bricks. Check the fit before letting go.')
  const around = d.word(54, 'looked around', 'Rise and turn apart; the two halves of the clearing come into view.')
  const holes = d.word(54, 'holes in the seven trees', 'The first dark slit makes sense, and one by one so do the others.')

  const cap = set.mushroom!
  const { x, z } = cap.root.position
  const hook = d.actor('hook', x, z + .49), smee = d.actor('smee', x - .9, z, east)
  const sword = johnny(d, smee)
  const look = watch(d, 'The hot seat'), plume = watch(d, 'The uncovered chimney', true)
  d.s.view(.59, 4.72, x, z, 1.09)
  const finger = (p: number) => peak(p, caught, dry, fear)
  const seated = (p: number) => hold(p, open, sit + .049, hot, jump)
  const move = (p: number) => ease(p, hot, jump + .06)
  const jumpHeight = (p: number) => peak(p, hot + .034, jump, jump + .091)
  const effort = (p: number) => hold(p, inspect, test, seal, around)
  const grip = (p: number) => hold(p, test, pull, seal, around)
  const lift = (p: number) => hold(p, pull, free + .029, listen, seal)
  const aside = (p: number) => hold(p, empty, smoke, chatter, seal)
  const warmAir = (p: number) => hold(p, free, smoke, listen, seal)
  const ears = (p: number) => hold(p, flue, below, chatter, listen)
  const beat = (t: number) => hold(t, d.phase(clock), d.phase(tick), d.phase(bolt), d.phase(laugh))
  const seven = [set.trees.curly, set.trees.tootles, set.trees.twin1, set.trees.peter,
    set.trees.twin2, set.trees.nibs, set.trees.slightly]

  d.block((p, t) => {
    const pressed = seated(p), up = move(p), leap = jumpHeight(p)
    const carry = lift(p), heave = effort(p)
    const tension = peak(p, test, pull, free)
    const dx = .157 * aside(p), dz = -.293 * aside(p)
    const level = .71 * carry + .063 * peak(p, pull, free, hands) - .034 * ears(p)
    const tilt = carry * (-.12 - .185 * peak(p, hands, empty, smoke) + .14 * peak(p, below, custom, children))
    cap.pose(x + dx, level, z + dz, tilt, warmAir(p))
    const shifted = .043 * peak(p, fear, warm, hot)
    const stand = ease(p, seal, holes)
    hook.place(x - shifted + .885 * up + dx, z + .49 * (1 - pressed) * (1 - up) + dz,
      turn(0, -east, ease(p, jump, tongs)) - .49 * stand, .289 * leap)
    hook.pose('sit', pressed)
    hook.pose('jump', leap)
    hook.pose('crouch', heave * (1 - .93 * carry))
    hook.mood.bend = .11 * pressed + .124 * peak(p, shake, fault, clock) + .21 * peak(p, fear, warm, hot) +
      .37 * heave - .14 * carry + .081 * ears(p)
    hook.mood.brow = .49 * peak(p, stop, dry, fear) + .73 * leap + .58 * peak(p, eyes, flue, below)
    hook.mood.grief = .27 * peak(p, sit, shake, clock) + .42 * peak(p, caught, fear, warm)
    hook.mood.lean = .087 * shifted / .043 + .04 * tension
    hook.mood.tilt = -.24 * ears(p)
    hook.mood.nod = -.24 * peak(p, bolt, laugh, day) + .13 * finger(p)
    hook.mood.smile = .25 * peak(p, bolt, laugh, day)
    hook.mood.jaw = .18 * peak(p, bolt, laugh, day) + .08 * finger(p)
    hook.mood.round = .58 * finger(p)
    hook.mood.flush = .49 * ease(p, shake, hot) * (1 - ease(p, tongs, inspect))
    hook.mood.swing = (1 - heave) * leap
    smee.place(x - .9 + dx, z + dz, east + .73 * stand)
    smee.pose('crouch', heave * (1 - .88 * carry))
    // Deepen his stoop as the brim nears the ground: his shorter left
    // reach otherwise misses the underside when the cap first comes free.
    smee.mood.bend = .507 * heave - .339 * carry + .055 * ears(p) + .237 * peak(p, warm, hot, jump)
    smee.mood.twist = .067 * tension
    smee.mood.brow = .37 * peak(p, warm, jump, tongs) + .42 * peak(p, eyes, flue, below)
    smee.mood.tilt = .24 * peak(p, laugh, stop, caught) + .21 * ears(p) * cos(t * 1.05)
    smee.mood.smile = .37 * peak(p, day, stop, dry) + .26 * peak(p, flue, children, listen)
    const trade = hold(p, smoke, eyes, flue, below)
    const count = d.u(p, around, 55)
    const id = Math.min(6, Math.floor(7 * count))
    const near = seven[id], far = seven[6 - id]
    if (p < warm) {
      hook.watch(smee, 1 - ease(p, dry, fear))
      hook.watch(vec(-3.2, 1, -.3), ease(p, dry, fear))
      smee.watch(hook)
    } else if (p < around) {
      const target = point(cap.root, 0, .32)
      target.lerp(vec(x, .14, z), ears(p))
      hook.watch(target, 1 - trade)
      smee.watch(target, 1 - trade)
      hook.watch(smee, trade)
      smee.watch(hook, trade)
    } else {
      hook.watch(vec(near.x, 1.23, near.z))
      smee.watch(vec(far.x, 1.23, far.z))
    }
  })
  d.contact((p, t) => {
    sword()
    const still = seated(p)
    const tickTock = cos(2 * PI * (t - d.phase(tick)))
    if (still) {
      const pendulum = beat(t)
      const quiver = .013 * sin(32 * t) * peak(p, sit, shake, clock)
      const rush = peak(p, ear, bolt, laugh)
      const width = peak(p, fault, clock, tick)
      hook.hand('right', hook.local(-.178 - width * .112 - .095 * pendulum * tickTock,
        .62 + .41 * pendulum + .33 * width + quiver + .24 * rush, .321 + .093 * rush), still)
      hook.hand('left', hook.local(.172 + .148 * width, .62 + .37 * width + .16 * rush, .211 + .259 * rush),
        still, .16)
      hook.hand('left', hook.at('head', .128, .037, .013), peak(p, tick, ear, bolt), .74, -.04)
      hook.hand('left', hook.at('lips', 0, -.032, .043), finger(p), .31, .15)
      hook.hand('left', point(cap.root, .31, .441, .025), peak(p, fear, warm, hot), .11, .08, vec(0, -1, 0))
    }
    const swing = peak(p, day, stop, caught), grasp = peak(p, stop, caught, dry)
    for (const side of [-1, 1]) {
      const hand = side > 0 ? 'left' : 'right'
      const x = side * (.28 - .233 * grasp)
      smee.hand(hand, smee.local(x + .043 * tickTock * (1 - swing), 1.17, .34),
        Math.max(swing, grasp), .65 + .21 * grasp, .09 + .72 * grasp)
    }
    const beatCoat = peak(p, jump, tongs, inspect)
    hook.hand('left', hook.local(.28, .89, -.076), beatCoat, .12)
    const contact = grip(p)
    if (!contact) return
    // The brim's nominal grip is ±.39,.34,0. Spread each pair along the
    // tangent. The iron turns underneath while the other three palms lift.
    const up = vec(0, 1, 0)
    smee.hand('left', point(cap.root, -.383, .34, -.074), contact, .45, .38, up)
    smee.hand('right', point(cap.root, -.383, .34, .074), contact, .45, .38, up)
    hook.hand('left', point(cap.root, .383, .34, .074), contact, .42, .37, up)
    clasp(hook, point(cap.root, .383, .34, -.074), contact, true)
  })
  d.after(p => {
    look(p < hot ? hook : point(cap.root, 0, .57))
    plume(point(cap.root, 0, mix(.51, .74, lift(p))))
  })
}

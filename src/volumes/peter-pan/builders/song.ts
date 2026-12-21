import { pins } from '../cottage'
import { ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { apprentice, cutting, provisions } from './carry'
import { brushwood } from './coppice'
import { singers, smallLoad } from './doctor'
import { timber } from './furniture'
import { bare, builders, east, fallen, home, north, onHead, sleeper, west, type Place } from './people'

export const chorus:Place[] = [
  [-1.29, 2.18, .96], [-1.91, 2.53, 1.32], [1.87, 2.59, -1.32], [-1.6, 3.16, 1.48],
  [-.59, 2.44, 1.03], [.53, 2.44, .42], [1.34, 2.02, -.38], [.04, 1.71, .62],
]
export const foreman:Place = [.89, 3.21, -2.42]

const corners:Place[] = [[-1.93, -.19, east], [1.93, -.19, west], [-2.09, .19, east], [2.09, .19, west]]
const holes:Place[] = [
  [-1.11, 1.58, north], [.86, 1.58, north], [-1.83, -.12, east], [1.83, .12, west], [.12, -1.58, 0],
]

/** Lift on the heel of each post. The two grips on one side start almost
 * together and then separate by over two metres, walking the poles home. */
function post(a:Performer, h:ReturnType<typeof home>, i:number, p:number, start:number, end:number) {
  const grip = point(h.posts[i]), x = i % 2 ? 1 : -1, z = i < 2 ? -1 : 1
  const up = ease(grip.y, .11, 1.01)
  a.place(grip.x + x * mix(.37, .31, up), grip.z + z * mix(.21, .12, up), -x * east)
  a.stride(Math.abs(grip.z), hold(p, start, start + .05, end - .06, end))
  a.pose('kneel', 1 - up)
  a.mood.bend += 1.16 * (1 - ease(grip.y, .09, .57))
  a.watch(grip)
}

export function song(d:Direction) {
  const band = builders(d)
  const { peter, crew, tootles, nibs, slightly, curly, twin1, twin2, john, michael } = band
  const { wendy } = sleeper(d)
  const hat = prop(d.s, 'topper')
  const raisers = [twin1, twin2, nibs, slightly]
  const punchers = [nibs, slightly, twin1, twin2, curly]
  provisions(d)
  timber.forEach(pos => brushwood(d.s.live, true).position.copy(pos))
  brushwood(d.s.live, false).position.copy(smallLoad)
  d.s.view(.13, 5.61, .01, .57, 1.06)
  d.follow(tootles, peter)
  d.cue(94, 'One final pair of blows from the cutting horse. The little room is nearly furnished.')
  const axes = d.word(94, 'axes', 'Tootles leaves the axe in the cut, not on the ground.')
  const stock = d.word(94, 'lay', 'Lay the poles alongside her, hurdles and first few sticks of fuel last.')
  const ifOnly = d.word(95, 'If only', 'Tootles holds up two different lengths of imaginary wall.')
  const peterCall = d.word(96, 'Peter', 'Second Twin nudges the first; a ripple goes through the white sleeve.')
  const move = d.word(96, 'moving', 'Wendy stirs, just her wrist and a little turn of the head.')
  const lips = d.word(97, 'mouth', 'Nibs drops to the level of her mouth. It opens, eyes still closed.')
  const lovely = d.word(97, 'lovely', 'Rock back onto his heels in wonder.')
  const sing = d.word(98, 'sing', 'Peter shushes the company with a forefinger.')
  const invitation = d.word(98, 'Wendy', 'With both hands, coax the first note out of the still face.')
  const begin = d.word(99, 'without', 'A breath under the necklace. The song begins without a lifted lid.')
  const pretty = d.word(100, 'pretty', 'First verse. Draw a house in the air between her hands.')
  const little = d.word(100, 'littlest', 'Bring the fingers almost together; Michael tries it on his own scale.')
  const red = d.word(100, 'red walls', 'The hands become two uprights as Tootles recognises the cut wood.')
  const green = d.word(100, 'mossy green', 'Turn the fingers in to make the pitch of the roof.')
  const joy = d.word(101, 'joy', 'The twins exchange glances. John laughs for the first time tonight.')
  const wood = d.word(101, 'branches', 'Two fingers to the freshly cut ends.')
  const sap = d.word(101, 'sap', 'Display a sticky red fingertip to the others.')
  const moss = d.word(101, 'moss', 'John and Michael gather the first two turves for the roof.')
  const raise = d.word(101, 'rattled', 'All four corner-boys haul the poles apart, pulling on the knots.')
  const frame = d.word(101, 'song', 'Drop each heel in its socket. The first note sends up the back wall.')
  const walls = d.word(102, 'walls', 'A last tug to seat the woven scarlet hurdles.')
  const roof = d.word(102, 'roof', 'Drive the door home; the captain sails up to tamp the green roof.')
  const door = d.word(102, 'door', 'Michael pats the lowest plank to test it. The last course of turf beds in.')
  const mother = d.word(102, 'mother', 'Face the wall, sing straight through the willow to the invisible girl.')
  const more = d.word(102, 'more', 'Put ears to the wall, in five places at once.')
  const greed = d.word(103, 'greedily', 'The voice inside swells. Nobody moves an inch until the next order.')
  const want = d.word(104, 'windows', 'Agree on a height, one arm’s length up, and mark with a thumb.')
  const roses = d.word(104, 'roses', 'A puzzled look at the bare timber.')
  const babies = d.word(104, 'babies', 'Michael nearly drops what he is holding. The other boys wind up.')
  const blow = d.word(105, 'blow', 'Five fists land together on the five actual wickets.')
  const panes = d.word(105, 'windows', 'The wicker breaks inward; the fists come back into daylight.')
  const leaves = d.word(105, 'yellow', 'Catch the dangling pulls and hang the leaves.')
  const blinds = d.word(105, 'blinds', 'A last tug on the toggles. Look underneath for the missing flowers.')
  const doubt = d.word(105, 'roses', 'A silence and five pairs of empty hands.')
  const command = d.word(106, 'Roses', 'Peter points at the earth. No excuses.')
  const grow = d.word(107, 'grow', 'With two fingers and a prodigious effort pull invisible threads upwards.')
  const flower = d.word(107, 'loveliest', 'Leaves, buds, petals. The fingers open with them.')
  const top = d.word(107, 'walls', 'Follow the roses all the way to the eaves.')
  const next = d.cue(108, 'Peter takes the ominous breath which usually precedes an order.')
  const forestall = d.word(109, 'ordering', 'Nibs claps a palm over his own mouth. The others hurry to the doorstep.')
  const chorusIn = d.word(109, 'hurried', 'A second intake of breath, this time from all eight.')
  const proud = d.word(110, 'roses', 'Present the flowers with a flourish, keeping the captain in view.')
  const babes = d.word(110, 'babes', 'Point explicitly at themselves and crowd around the smallest.')
  const doorstep = d.word(110, 'door', 'Michael is exhibited on the doorstep as proof.')
  const made = d.word(110, 'ourselves', 'Eight pairs of arms rock eight imaginary babies in eight different sizes.')
  const before = d.word(110, 'before', 'Unfold, face the captain, wait for him to claim the idea.')

  const build = (p:number) => pins.furniture + (pins.wood - pins.furniture) * ease(p, axes, stock)
    + (pins.frame - pins.wood) * ease(p, raise, frame)
    + (pins.walls - pins.frame) * d.u(p, frame, walls)
    + (pins.door - pins.walls) * ease(p, walls, roof)
    + (pins.roof - pins.door) * ease(p, roof, mother)
  const h = home(d, p => ({
    ...bare, build:build(p), windows:ease(p, blow, blinds), roses:ease(p, grow - .15, top),
    blinds:.42 * ease(p, leaves, blinds),
  }))
  const call = (p:number) => hold(p, lovely, sing, invitation, begin)
  const vertical = (p:number) => hold(p, green, joy, sap, moss)
  const cue = (p:number) => hold(p, begin, pretty, green, joy)
  const summon = (p:number) => hold(p, doubt, command, grow, flower)
  d.block(p => {
    wendy.mood.tilt = .132 * peak(p, peterCall, move, lips)
    wendy.mood.shake = -.17 * peak(p, move, lips, invitation)
    wendy.mood.jaw = .23 * hold(p, lips - .075, lips + .08, invitation, begin)
    wendy.mood.smile = .45 * cue(p) + .46 * hold(p, more, greed, babies, blow)
    wendy.mood.bend = .055 * peak(p, invitation, begin, pretty)
    peter.route(p, [axes, .08, .83, -2.44], [move, .23, .58, -1.94], [invitation, -.12, .43, -2.25],
      [pretty, -.12, .43, -2.25], [joy, .13, .87, -2.74], [sap, .09, 1.57, -2.89],
      [raise, -.19, 2.24, -2.46, .21], [frame, -.9, 2.33, north, .89],
      [walls, .78, 2.06, north, 1.41], [roof, 1.03, 1.72, north, 1.57],
      [door, .19, 1.74, north, 1.83], [mother, -.43, 1.96, north, 1.71],
      [more, -.04, 2.38, north, .25], [greed, .15, 2.68, north],
      [doubt, .41, 2.51, -2.34], [command, .48, 2.73, -2.26],
      [top, -.09, 2.76, north], [forestall, .13, 3.01, north], [proud, ...foreman])
    peter.pose('kneel', hold(p, move, lips, pretty, green))
    peter.fly(hold(p, sap, raise, more, greed), .18)
    peter.mood.brow = .64 * peak(p, lips, lovely, invitation) - .73 * summon(p)
    peter.mood.tilt = -.33 * call(p)
    peter.mood.smile = .7 * vertical(p) + .31 * ease(p, made, before)
    peter.mood.jaw = .36 * peak(p, top, next + .62, chorusIn)
    peter.mood.bend = -.17 * peak(p, top, next, forestall)
    peter.watch(wendy, 1 - ease(p, joy, sap))
    peter.watch(h.threshold, hold(p, sap, raise, top, next))
    peter.watch(michael, ease(p, next, babes))

    // First the three witnesses, then four corner posts and five window
    // bays. Give each corner an unobstructed exit before the walls rise.
    tootles.route(p, [axes + .11, ...singers[0]], [ifOnly, -1.39, .62, 2.16], [joy, -1.39, .62, 2.16],
      [wood, -1.27, 1.34, -.62], [moss, -1.27, 1.34, -.62], [frame, -.31, 1.57, 1.37],
      [walls, -.32, 2.04, north], [roof, -.32, 1.53, north], [mother, -1.78, 2.11, 2.62])
    tootles.pose('kneel', hold(p, joy, wood, wood + .08, sap))
    tootles.mood.bend += .69 * peak(p, joy, wood, sap)
    tootles.pose('yearn', .73 * peak(p, stock, ifOnly, peterCall))
    nibs.route(p, [axes, ...singers[1]], [stock, -.6, -1.54, -1.32], [ifOnly, -1.52, -1.21, -.81],
      [move, -1.12, -.18, 1.28], [begin, -1.12, -.18, 1.28], [red, -1.21, .41, -.53],
      [sap, ...corners[2]])
    nibs.pose('kneel', hold(p, move, lips, sing, invitation))
    nibs.mood.bend = .72 * peak(p, move, lips + .23, lovely)
    nibs.mood.brow = .67 * peak(p, lips, lovely, sing)
    slightly.route(p, [stock, ...singers[2]], [lips, -.37, .82, -2.6], [joy, -.37, .82, -2.6],
      [wood, 1.74, .76, 2.16], [sap, ...corners[3]])
    for (const [i, a] of [twin1, twin2].entries()) {
      a.route(p, [stock, ...singers[i + 4]], [peterCall, (i ? .97 : -1.1), -.36, i ? west : east],
        [joy, (i ? .97 : -1.1), -.36, i ? west : east], [sap, ...corners[i]])
      a.mood.twist = (i ? .34 : -.27) * peak(p, lips, joy, wood)
    }
    curly.route(p, [joy, ...singers[3]], [wood, 1.79, -.76, north], [raise, .11, -2.12, 0],
      [walls, ...holes[4]])
    john.route(p, [lips, ...singers[6]], [pretty, -.13, 1.17, north], [joy, .82, .92, .89],
      [moss, 1.78, 1.28, east], [frame, 2.21, 2.23, -1.83], [door, 1.81, 2.01, -2.67])
    michael.route(p, [sap, ...singers[7]], [moss, .58, 1.19, .28], [frame, .37, 1.58, north],
      [walls, .37, 2.04, north], [roof, .37, 1.56, north], [more, .27, 1.57, north])
    for (const a of [john, michael]) {
      a.pose('kneel', hold(p, sap, moss, raise, frame))
      a.mood.bend = .71 * peak(p, sap, moss, frame)
    }
    for (const [i, a] of raisers.entries()) {
      const into = holes[[2, 3, 0, 1][i]]
      if (p >= moss && p <= frame) post(a, h, i, p, raise, frame)
      else if (p > frame) {
        const x = i % 2 ? 1 : -1, z = i < 2 ? -1 : 1
        a.route(p, [frame, x * 1.75, z * 1.31, -x * east], [walls, x * 1.92, z * 1.49, -x * east],
          [mother, ...into])
      }
      if (p < moss) {
        a.pose('kneel', ease(p, sap, moss))
        a.mood.bend += 1.16 * ease(p, sap, moss)
      }
    }

    punchers.forEach((a, i) => {
      const pull = hold(p, panes, leaves, blinds, doubt)
      const tryRoses = hold(p, command, grow, flower, top)
      const falter = hold(p, roses, babies, babies + .09, blow)
      a.mood.tilt += (i % 2 ? -.16 : .16) * peak(p, mother, more, greed)
      a.mood.bend += .25 * hold(p, mother, more, greed, want) - .19 * falter
      a.mood.twist += .42 * falter - .19 * peak(p, babies, blow, panes)
      a.pose('brace', .51 * peak(p, babies, blow, panes))
      a.pose('kneel', tryRoses)
      a.mood.bend += .32 * tryRoses
      a.watch(h.punches[i], hold(p, mother, more, panes, leaves))
      a.watch(h.pulls[i], pull)
      a.watch(point(h.punches[i], 0, mix(-.93, .63, ease(p, grow, top))), tryRoses)
    })
    // The apparent babies sing over Peter's breath. Even those round the
    // back must run round an actual corner to reach the little doorstep.
    crew.forEach((a, i) => {
      const j = punchers.indexOf(a)
      if (p > next) {
        if (j === 4) a.route(p, [next, ...holes[4]], [forestall, -1.92, -1.53, west],
          [chorusIn, -2.19, .68, 0], [babes, ...chorus[i]])
        else if (j === 2 || j === 3) {
          const sign = j === 2 ? -1 : 1
          a.route(p, [next, ...holes[j]], [chorusIn, 2.21 * sign, 1.51, .23 * sign],
            [babes, ...chorus[i]])
        } else {
          // John, Michael and Tootles are already clear of the sill.
          const from:Place = j < 0 ? [a.x, a.z, a.yaw] : holes[j]
          a.route(p, [next, ...from], [proud, ...chorus[i]])
        }
      }
      a.mood.smile = .68 * vertical(p) + .61 * hold(p, raise, frame, more, greed)
        + .44 * hold(p, flower, top, next, forestall) + .75 * ease(p, chorusIn, proud)
      a.mood.brow += .59 * peak(p, babies, blow, panes) + .53 * peak(p, top, next, forestall)
      a.mood.lean += (i % 2 ? -.11 : .11) * peak(p, babes, made, before)
      a.mood.nod += -.17 * peak(p, made, before, 110.99)
      a.watch(fallen, hold(p, stock, ifOnly, joy, wood))
      a.watch(peter, ease(p, next, proud))
      a.watch(michael, peak(p, proud, doorstep, made))
    })
  })
  cutting(d, tootles, [94.11, axes], 93, axes + .036)
  cutting(d, john, [], 79, 80, apprentice)
  d.contact(p => {
    onHead(hat, john)
    const stir = peak(p, peterCall, move, lovely)
    for (const [side, sign] of [['right', -1], ['left', 1]] as const) {
      const roof = ease(p, red, green)
      const width = .121 * (1 - .83 * peak(p, pretty, little, red)) * (1 - .8 * roof)
      wendy.hand(side, vec(-.29, .36 + .15 * roof, sign * width), cue(p), .19)
      peter.hand(side, peter.local(.18 * sign, 1.06, .39), peak(p, sing, invitation, begin), .14)
      michael.hand(side, michael.local(sign * .056, 1.28, .41), peak(p, pretty, little, red), .18)
    }
    wendy.hand('right', vec(-.18, .24, .26), stir, .17)
    nibs.hand('right', nibs.at('lips', 0, 0, .04), peak(p, lips, lovely, sing), .12)
    peter.hand('right', peter.at('lips', 0, .013, .042), call(p), .87, .03)
    tootles.hand('right', pathToSap(p, wood, sap), hold(p, joy, wood, sap, moss), .73, .11)
    raisers.forEach((a, i) => {
      const side = i === 0 || i === 3 ? 'right' : 'left'
      const post = point(h.posts[i])
      a.hand(side, post, hold(p, sap, moss, frame, frame + .06), .78)
      a.hand(side === 'right' ? 'left' : 'right', post.clone().add(vec(0, .107, 0)),
        hold(p, moss, raise, frame, frame + .03), .66)
    })
    tootles.hand('right', point(h.hinge, .13, .95, .077), hold(p, frame, walls, roof, door), .35)
    michael.hand('left', point(h.hinge, .79, .55, .085), hold(p, frame, walls, door, mother), .23)
    peter.hand('right', vec(mix(1.04, .25, ease(p, roof, door)), mix(2.35, 2.65, ease(p, roof, door)), 1.36),
      hold(p, walls, roof, door, mother), .13, .08, vec(0, -1, 0))
    punchers.forEach((a, i) => {
      const hit = h.punches[i]
      a.hand('right', point(hit), peak(p, greed, want, roses), .71, .06)
      a.hand('right', a.local(-.24, 1.4, .019), hold(p, roses, babies, 104.96, blow), 1)
      a.hand('right', point(hit), hold(p, 104.96, blow, blow + .03, panes), 1)
      a.hand(i % 2 ? 'left' : 'right', point(h.pulls[i]), hold(p, panes, leaves, blinds, doubt), .79)
      const thread = ease(p, grow, top)
      a.hand('right', point(hit, .11, -.91 + .98 * thread, .114),
        hold(p, command, grow, flower, top), .83 * (1 - thread), .46 * (1 - thread))
    })
    peter.hand('right', peter.local(-.14, .77, .42), summon(p), .8, .06)
    nibs.hand('left', nibs.at('lips', 0, 0, .039), peak(p, next, forestall, chorusIn), .23)
    crew.forEach((a, i) => {
      a.hand('right', a.local(-.25, 1.74, .34), peak(p, chorusIn, proud, babes), .79, .07)
      a.hand('right', a.at('chest', -.016, .11, .171), peak(p, proud, babes, doorstep), .18)
      const rock = hold(p, doorstep, made, made + .12, before)
      const radius = .126 + i * .016
      a.hand('left', a.local(-radius, 1.11, .26), rock, .26, .28, vec(0, 1, 0))
      a.hand('right', a.local(radius, 1.29, .31), rock, .18, .14, vec(0, 1, 0))
    })
  })
}

function pathToSap(p:number, wood:number, sap:number) {
  return vec(-1.23, .75, 1.81).lerp(vec(-1.02, 1.21, 1.51), ease(p, wood, sap))
}

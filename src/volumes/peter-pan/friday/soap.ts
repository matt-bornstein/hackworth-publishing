import { clamp, ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { align, focus, half, pi, reach, type Nursery } from '../firsts/room'
import { glide } from '../lessons/room'
import { down, gaze, rotation } from './family'
import { angle, boy, loose, night, offTheFloor, soapRest, weeping } from './night'
import { suds } from './suds'

const { cos, sin } = Math

export function soap(d: Direction, n: Nursery) {
  const r = night(d, n), { peter: a, tink: f, cloth } = r
  const { soap, at: rest } = suds(r)
  const start = d.cue(d.start, 'A hand comes out of the jug. Follow the direction of the fairy’s finger.')
  const box = d.word(7, 'big box', 'She springs out over the spout and points to the keyhole.')
  const drawers = d.word(7, 'chest of drawers', 'Peter discovers a meaning for “box” and sets for a jump.')
  const leap = d.word(7, 'jumped', 'Both feet off the carpet. Grip the knob and pull the tray out on landing.')
  const scatter = d.word(7, 'scattering', 'Left hand first, from deep in the drawer; throw the first stocking clear.')
  const both = d.word(7, 'both hands', 'His right hand follows, a little later, scattering its mate in the opposite direction.')
  const coins = d.word(7, 'ha’pence', 'A shower of small bone buttons follows the linen to the carpet.')
  const find = d.word(7, 'recovered', 'Lift the dark roll by its middle. The fairy darts into the vacated space.')
  const delight = d.word(7, 'delight', 'Bring it to his cheek. The other hand goes back to the tray.')
  const shut = d.word(7, 'shut Tinker Bell', 'Push hard. The stripe of light inside the join disappears almost entirely.')
  const drawer = d.word(7, 'the drawer.', 'He skips backwards, keeping the roll bundled against himself.')
  const never = d.cue(8, 'Make room for his full length on the carpet. Give the roll a little shake.')
  const together = d.word(8, 'brought near', 'Unwind the outline. Press the two little heels together against his heel.')
  const water = d.word(8, 'drops of water', 'Remove one supporting finger, then the other. Wait confidently.')
  const fail = d.word(8, 'they did not', 'Stamp once. Instead of following his foot it slithers away.')
  const appalled = d.word(8, 'appalled', 'Recoil; one lightning glance through the arch towards the bathtub.')
  const remedy = d.word(8, 'soap', 'A flying dash round Michael’s footboard. Take the wet cake from its rack.')
  const bath = d.word(8, 'bathroom', 'Dip into the bath and bank sharply back through the arch, trailing water.')
  const again = d.word(8, 'also failed', 'Two soapy strokes, a short press and a small dismal slip apart.')
  const shudder = d.word(8, 'shudder', 'Let go of the slippery cake. The shiver reaches up to his shoulders.')
  const sit = d.word(8, 'sat on the floor', 'His heels go out in front of him. Drop onto the carpet with a thump.')
  const cry = d.word(8, 'cried', 'The two hands that emptied the chest go to his eyes.')
  d.s.view(-.65, -.096, -2.454, -2.498, 1.109)
  focus(d, 'The big box', false, p => p < find ? point(n.handles[0], 0, .179, 0) : point(cloth.root, 0, .126, 0))
  focus(d, 'Peter Pan', true, () => a.at('head', 0, .26, 0))
  const tray = (p: number) => hold(p, leap, 7.339, 7.854, shut + .018)
  const letGo = 8.784, toss = vec(-.729, .283, -.731)
  const reachHeel = (p: number) => hold(p, 8.187, together, fail, appalled) + hold(p, 8.713, 8.742, letGo, shudder + .051)
  const fall = (p: number) => ease(p, 8.86, sit + .024)
  const grasp = 7.682
  d.block((p, t) => {
    const open = tray(p)
    n.drawer(open)
    const joy = hold(p, 7.623, find, drawer, 8.24)
    const roll = peak(p, coins, grasp, find + .042)
    const unroll = reachHeel(p)
    const dive = hold(p, remedy - .019, remedy, 8.676, 8.696)
    const flit = hold(p, appalled, 8.594, 8.629, remedy) + hold(p, 8.673, 8.691, 8.714, 8.734)
    const shock = hold(p, fail, appalled, remedy, bath)
    const chill = peak(p, again, shudder + .019, sit)
    const leapHeight = sin(pi * ramp(p, drawers, leap))
    a.route(p, [start, -2.354, -2.597, -2.847], [drawers, -2.375, -2.422, -2.411],
      [leap, -2.754, -2.674, pi], [7.339, -2.862, -2.306, pi],
      [scatter, -2.953, -2.332, pi], [both, -2.932, -2.327, pi],
      [grasp, -2.872, -2.382, pi], [delight, -2.796, -2.228, 3.103],
      [7.854, -2.752, -2.273, pi], [shut + .018, -2.752, -2.666, pi],
      [drawer, -2.487, -2.233, 1.883], [never, -2.28, -2.172, 1.371],
      [8.084, -1.611, -2.118, 1.046], [8.186, boy.x, boy.z, -1.699])
    if (leapHeight > .000001) a.pivot.position.y += .298 * leapHeight
    if (p >= appalled) {
      glide(d, a, p, [appalled, boy.x, 0, boy.z, -1.699, 0, 0],
        [8.597, -1.583, 1.054, 1.186, -.63, .769, -.46],
        [8.624, -3.722, .747, 2.417, -half, .639, .22],
        [remedy, -5.411, 0, 2.413, -half, 0, 0],
        [8.677, -5.429, 0, 2.423, -half, 0, 0],
        [8.696, -4.296, .758, 2.413, half, .271, -.055],
        [8.718, -1.94, 1.074, 1.503, 2.313, .451, -.474],
        [8.738, boy.x, 0, boy.z, -1.699, 0, 0])
    }
    a.fly(flit, .479)
    a.pose('crouch', .383 * peak(p, box, drawers, leap) + .303 * peak(p, leap - .011, leap + .011, 7.332) +
      .667 * dive + .437 * peak(p, shudder + .02, 8.89, 8.94))
    a.pose('kneel', unroll)
    a.mood.bend = .454 * roll + .167 * hold(p, leap, scatter, coins, grasp) + 1.113 * unroll +
      .179 * dive + .077 * chill * sin(32.7 * t)
    a.mood.lean = .27 * peak(p, 7.355, 7.419, 7.47) - .23 * peak(p, 7.43, 7.483, 7.549) +
      .037 * chill * cos(29.6 * t)
    a.mood.twist = .35 * peak(p, leap, scatter, both) - .357 * peak(p, scatter, both, coins)
    a.mood.nod = .173 * peak(p, start, box, drawers) - .073 * joy + .141 * peak(p, shudder, 8.835, sit)
    a.mood.smile = .238 + .639 * joy - .566 * shock - .45 * chill
    a.mood.jaw = .307 * peak(p, grasp, delight, drawer) + .49 * shock
    a.mood.round = .632 * shock
    a.mood.brow = .631 * roll + .887 * shock - .284 * dive + .352 * chill
    a.mood.lids = .637 * chill
    a.mood.wind = flit
    a.mood.damp = .229 * ease(p, remedy, bath)
    if (p >= 8.86) weeping(a, fall(p), t, ease(p, sit, cry))
    gaze(d, p, a, f, [box, n.handles[0]], [scatter, n.drawers[0]], [find, a.local(.136, 1.248, .251)],
      [never, loose], [appalled, vec(-4.913, .654, 2.353)], [8.617, rest], [bath, loose])
    const shutIn = ease(p, 7.747, 7.832)
    const fallIn = point(n.drawers[0], 0, -.044, .17)
    glide(d, f, p,
      [start, -2.55, 1.269, -3.302, .823, 0, 0],
      [box, -2.642, 1.378, -3.112, -.726, .221, -.071],
      [drawers, -2.947, .964, -2.852, -.167, .237, .188],
      [leap, -3.353, 1.184, -2.716, 1.48, .534, -.139],
      [both, -3.461, 1.083, -2.37, 1.934, .233, .228],
      [find, -3.046, 1.107, -2.724, -.032, .446, -.43],
      [7.827, fallIn.x, fallIn.y, fallIn.z, .24, 0, 0])
    f.fly(hold(p, start, box, 7.735, 7.827), .524)
    f.pose('crouch', shutIn)
    f.mood.glow = .04 + 1.336 * open + .997 * (1 - ease(p, start, leap))
    f.mood.brow = -.54 * ease(p, delight, shut)
    f.mood.shake = .12 * sin(4 * t) * shutIn
    gaze(d, p, f, a, [box, n.handles[0]], [coins, n.drawers[0]], [delight, a])
  })
  d.contact((p, t) => {
    const grip = hold(p, 7.199, leap, 7.339, 7.383) + hold(p, delight, 7.854, shut + .018, 7.952)
    a.hand('right', point(n.handles[0]), grip, .783)
    f.hand('right', point(n.drawers[0], 0, .013, .343), peak(p, box, drawers, leap), .752, .016)
    const rolled = 1 - ease(p, 8.119, together)
    const lift = ease(p, grasp, 7.753)
    const crease = .181 + .477 * ease(p, water, appalled) + .191 * ease(p, again, shudder)
    cloth.sample(rolled, crease, t)
    const bundle = point(n.drawers[0], 0, -.04, .17)
    const heel = a.at('footL', .017, -.05, -.028)
    const heelOffset = heel.clone().sub(vec(.055, .001, 0).applyQuaternion(rotation(0, angle)))
    const gripRoll = reach(p, [grasp, bundle], [find, vec(-2.973, 1.058, -2.645)],
      [delight, a.at('head', .131, .051, .112)], [drawer, a.local(.151, 1.256, .298)],
      [8.122, a.local(.143, 1.107, .351)], [together, heelOffset],
      [fail, heelOffset], [appalled, loose], [8.718, loose], [8.748, heelOffset], [again, heelOffset], [8.826, loose])
    cloth.root.position.copy(gripRoll)
    const floor = ease(p, 8.121, together)
    const length = 1.27 * (1 - rolled) * (1 - .17 * crease)
    const pitch = -Math.asin(clamp((gripRoll.y - .011) / (length + .035), 0, .987)) * ease(p, 8.111, 8.165)
    cloth.root.rotation.set(pitch, mix(0, angle, floor),
      .095 * lift * (1 - floor) * sin(7.6 * t), 'YXZ')
    const palm = point(cloth.root, 0, .037, 0)
    const catchIt = hold(p, 7.578, grasp, together, water) + hold(p, 8.712, 8.742, again, shudder)
    const left = a.hand('left', palm, catchIt, .624, .547)
    if (p >= grasp && p < 8.12) align(cloth.root, 'fold', left)
    const drawerToFloor = hold(p, 8.095, 8.156, 8.319, water)
    a.hand('right', point(cloth.root, -.055, .019, -.041), drawerToFloor, .465, .153, down())
    const touch = hold(p, remedy - .031, remedy, letGo, 8.831)
    const scrub = hold(p, 8.728, 8.745, again, 8.792)
    const dip = vec(-5.814, .487, 2.316)
    const wet = heel.clone().add(vec(-.01 + .022 * sin(22 * t), .043, .015))
    const hand = reach(p, [remedy, rest], [8.67, dip], [8.68, dip.clone().add(vec(.06, .216, 0))],
      [bath, a.local(-.121, 1.162, .338)], [8.721, a.local(-.154, .96, .348)],
      [8.741, wet], [again, wet], [letGo, toss])
    const carry = a.hand('right', hand, touch, .607, .446)
    const elapsed = t - d.phase(letGo)
    const skid = ramp(elapsed, 0, .842), skip = ramp(elapsed, .226, .65)
    soap.position.copy(p < remedy ? rest : carry)
    if (elapsed > 0) {
      soap.position.lerpVectors(toss, soapRest, 1 - (1 - skid) ** 2)
      soap.position.y = Math.max(soapRest.y, toss.y - 4.905 * elapsed ** 2) +
        .053 * Math.abs(sin(2 * pi * skip)) * (1 - skip)
    }
    soap.rotation.set(.262 * scrub, -.69 * ease(p, remedy, 8.823) + 2 * pi * skid, .154 * scrub * cos(22 * t))
    offTheFloor(a, fall(p))
  })
}

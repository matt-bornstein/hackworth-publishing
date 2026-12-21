import { Euler, Quaternion } from 'three'
import { ease, hold, mix, peak, vec } from '../direction'
import { latch, waiting } from './arrangements'
import { breast } from './bed'
import { glance, half, lost, up, type Boy, type Company, type Mark } from './company'

// A gap between the twins and Nibs lets Tootles come through from the
// bed. The backing of that line, not a blow, is the result of the threat.
export const afterDefence: Record<Boy | 'wendy' | 'peter', Mark> = {
  wendy: [.673, .837, 1.939], john: [1.167, 1.151, 2.051], michael: [.295, 1.247, 2.38],
  curly: [-.832, .672, 1.69], twin1: [-.83, -.388, 1.306], twin2: [.027, -.821, 1.24],
  tootles: [.71, -.314, 1.27], nibs: [1.68, -.604, 1.078], slightly: [2.013, .44, 2.036],
  peter: [2.821, -.416, -1.26],
}

export function defender(c: Company) {
  const { d, set, wendy: w, peter, john, michael: m, tootles: t, twin1, twin2, nibs, curly, slightly, hanger } = c
  d.s.view(2.01, 3.58, .427, .052, 1.081)
  d.follow(w, t)
  const orders = d.cue(d.start, 'The last glimpse of Peter up the shaft, calling to the watch.')
  const watch = d.word(74, 'necessary instructions', 'John and Michael listen at a distance. Nibs looks round at the others.')
  const absence = d.word(74, 'unworthy scene', 'In Peter’s absence the first murmurs pass between the twins.')
  const fear = d.word(74, 'Panic-stricken', 'Wendy loses the exit behind her. Michael reaches for her cuff.')
  const advance = d.word(74, 'advanced', 'Take a pace each, not quite together. Tootles hangs back.')
  const worse = d.cue(75, 'From six mouths a single protest. John stands by Wendy.')
  const before = d.word(75, 'before she came', 'Slightly waves a hand at the whole household.')
  const keep = d.cue(76, 'The twins make a barrier of their linked hands.')
  const prison = d.cue(77, 'Curly closes the imaginary prison with a turn of the fist.')
  const chain = d.cue(78, 'Slightly crosses his wrists, taking the idea from Wendy’s story.')
  const turn = d.cue(79, 'Her eyes search the faces; they pass the willing and find the helpless.')
  const choose = d.word(79, 'which of them', 'Tootles looks behind him to see who else it could be.')
  const call = d.cue(80, 'She names him. He looks down at his own shirt.')
  const appeal = d.word(80, 'appeal', 'Her outstretched hand singles him out beyond the twins.')
  const wonder = d.cue(81, 'Everyone else turns to look at him, even the little boys.')
  const silly = d.word(81, 'silliest', 'His last apologetic duck of the head.')
  const grandly = d.cue(82, 'Straighten. Turn to the weapon lying along the foot of the bed.')
  const respond = d.word(82, 'respond', 'Down on one knee. Find the grip without looking at Wendy.')
  const draw = d.word(82, 'dropped his silliness', 'The guard lifts clear of the rail.')
  const dignity = d.word(82, 'dignity', 'Stand level with the twins; let the point hang clear.')
  const just = d.cue(83, 'Touch his own breast with the free hand, eyes on Nibs.')
  const nobody = d.word(83, 'nobody minds', 'Walk between the parted hands and Nibs.')
  const first = d.word(83, 'the first', 'Plant himself squarely between Wendy and her captors.')
  const gentleman = d.word(83, 'English gentleman', 'Offer them the choice with one open palm.')
  const warn = d.word(83, 'blood him', 'Close it. Bring the guard in close, the point upright.')
  const back = d.cue(84, 'The arm goes back in earnest.')
  const steel = d.word(84, 'hanger', 'Hold it there. No stroke is needed.')
  const noon = d.word(84, 'noon', 'Wendy sees him in a new light.')
  const yieldToHim = d.word(84, 'held back', 'The ring breaks. Curly is the first to give ground.')
  const returns = d.word(84, 'Then Peter', 'Peter drops down his own tree. Everyone looks to him.')
  const saw = d.word(84, 'saw at once', 'His returning glance stops Slightly in mid-appeal.')
  const noHelp = d.word(84, 'no support', 'Peter shuts the door behind him. Tootles lowers his guard.')
  const free = d.word(84, 'keep no girl', 'A passage to the wood, indicated with a hand. Lay the steel back down.')
  const will = d.word(84, 'her will', 'Wendy can stand without his protection now.')
  const door = vec(4.61, 1.34, -2.346), haft = hanger.position.clone(), flat = hanger.quaternion.clone()
  const guard = (p: number) => hold(p, back, steel, noon, returns)
  const grasp = (p: number) => hold(p, respond, draw, 84.818, 84.868)

  d.block(p => {
    set.peter(1 - ease(p, 84.651, 84.764), 1 - ease(p, 84.772, 84.816))
    peter.route(p, [orders, 4.78, -2.35, -half], [watch, 4.78, -2.35, -half, 2.081],
      [returns - .041, 4.78, -2.35, -half, 2.081], [returns + .029, 4.78, -2.35, -half],
      [84.554, 3.22, -2.315, -half], [84.643, 3.318, -2.335, 2.388],
      [84.704, 3.351, -1.96, 1.828], [84.764, 3.83, -2.288, half],
      [84.816, 3.83, -2.288, half], [84.877, 3.401, -1.943, -.85], [will, ...afterDefence.peter])
    peter.visible = peter.y < 1.86
    peter.fly(hold(p, orders, watch, returns - .041, returns + .029), .11)
    peter.pose('brace', .68 * peak(p, returns, returns + .032, returns + .08))
    peter.mood.jaw = .31 * peak(p, orders, watch, absence)
    peter.mood.brow = -.619 * hold(p, returns, saw, noHelp, free)
    peter.mood.shake = -.159 * peak(p, saw, noHelp, 84.732) + .109 * peak(p, noHelp, 84.741, free)
    peter.mood.nod = .126 * peak(p, free, will, 85)
    peter.mood.smile = -.092
    glance(d, p, peter, vec(4.78, 4.99, -2.35), [returns, slightly], [84.627, vec(4.21, .91, -2.319)], [84.832, w])

    w.route(p, [orders, ...waiting.wendy], [fear, .58, .6, 1.114], [worse, .585, .62, -.95],
      [turn, .61, .74, 2.191], [call, .662, .756, 2.985], [first, .673, .837, 3.102],
      [returns, .673, .837, 3.102], [saw, ...afterDefence.wendy])
    w.mood.grief = .128 + .519 * hold(p, advance, keep, appeal, dignity)
    w.mood.brow = .394 * peak(p, fear, worse, keep) + .68 * peak(p, turn, call, wonder)
      + .284 * peak(p, steel, noon, returns)
    w.mood.bend = -.108 * peak(p, advance, worse, before) - .164 * peak(p, prison, chain, turn)
      + .21 * peak(p, call, appeal, silly)
    w.mood.twist = -.381 * peak(p, fear, advance, worse) + .424 * peak(p, prison, turn, choose)
    w.mood.tilt = .14 * peak(p, turn, choose, call) - .183 * peak(p, back, noon, returns)
    w.mood.smile = .047 + .29 * ease(p, noon, noHelp)
    w.mood.tears = .34 * peak(p, turn, appeal, grandly)
    glance(d, p, w, peter, [watch, nibs], [absence, twin1], [advance, slightly], [worse, curly],
      [keep, twin2], [prison, curly], [chain, slightly], [turn, nibs], [choose, t], [returns, door],
      [saw, peter], [free, t], [will, peter])
    john.route(p, [orders, ...waiting.john], [fear, ...waiting.john],
      [worse, 1.016, .756, 1.975], [chain, 1.116, .909, 2.214], [appeal, ...afterDefence.john])
    m.route(p, [orders, ...waiting.michael], [fear, ...waiting.michael],
      [advance, .264, .736, -2.044], [prison, .26, .933, -2.059], [wonder, ...afterDefence.michael])
    glance(d, p, john, door, [fear, slightly], [keep, twin2], [chain, slightly], [call, t], [returns, door], [saw, peter])
    glance(d, p, m, door, [absence, w], [fear, curly], [keep, w], [wonder, t], [noon, w], [returns, door])
    m.mood.grief = .36 + .51 * hold(p, fear, worse, call, nobody)
    m.mood.bend = -.216 * peak(p, before, chain, appeal)
    m.mood.tilt = .136 * peak(p, grandly, draw, just)
    john.mood.brow = -.56 * hold(p, fear, worse, turn, wonder)
    john.mood.nod = -.169 * peak(p, advance, worse, prison)
    john.mood.lean = .16 * peak(p, first, steel, returns)

    curly.route(p, [orders, ...waiting.curly], [fear, ...waiting.curly], [advance, -.72, .54, 1.32],
      [keep, -.373, .618, 1.519], [turn, -.294, .564, 1.479], [call, -.293, .561, 2.383],
      [warn, -.293, .561, 2.383], [noon, -.521, .624, 2.186], [yieldToHim, ...afterDefence.curly])
    twin1.route(p, [orders, ...waiting.twin1], [absence, -.822, -.322, 2.103],
      [fear, -.793, -.314, 1.272], [worse, -.311, -.06, .946], [keep, -.221, -.023, .726],
      [call, -.221, -.023, 1.013], [grandly, -.37, -.147, 1.88], [steel, -.37, -.147, 1.395],
      [returns, ...afterDefence.twin1])
    twin2.route(p, [orders, ...waiting.twin2], [absence, -.279, -.763, -.91],
      [advance, .132, -.472, .297], [keep, .324, -.149, .227], [call, .324, -.149, .227],
      [grandly, .229, -.598, 2.118], [first, .037, -.616, .824],
      [noon, .037, -.616, .824], [returns, ...afterDefence.twin2])
    nibs.route(p, [orders, ...waiting.nibs], [watch, 1.638, -.746, -1.319],
      [fear, 1.687, -.65, -.631], [advance, 1.373, -.41, -.726], [worse, 1.252, -.162, -.7],
      [call, 1.252, -.162, -.7], [grandly, 1.387, -.276, -2.587], [first, 1.544, -.199, -.883],
      [steel, 1.544, -.199, -.883], [returns, 1.68, -.604, -.754], [saw, ...afterDefence.nibs])
    slightly.route(p, [orders, ...waiting.slightly], [fear, ...waiting.slightly], [advance, 2.034, .171, -1.197],
      [worse, 1.876, .321, -1.187], [prison, 1.639, .519, -1.374], [call, 1.639, .519, -1.374],
      [grandly, 1.875, .243, -2.041], [noon, 1.875, .243, -2.041],
      [returns, 2.013, .44, -1.854], [saw, ...afterDefence.slightly])
    const look = [twin1, twin2, twin1, w, slightly, nibs]
    for (const [i, name] of lost.entries()) {
      if (name === 'tootles') continue
      const a = c[name]
      glance(d, p, a, w, [watch, look[i]], [fear, w], [call, t], [draw, haft], [dignity, t],
        [returns, door], [saw, peter], [noHelp, w], [will, peter])
      const press = hold(p, fear, advance, before, turn)
      const retreat = peak(p, steel + i * .012, yieldToHim, returns + .114)
      a.mood.grief = .39 * (1 - press) + .11 * retreat
      a.mood.brow = -.634 * press + .506 * retreat - .21 * peak(p, draw, just, first)
      a.mood.bend = (.125 + .022 * i) * press - .191 * retreat
      a.mood.smile = -.204 * press
      a.mood.lids = .219 * press + .529 * retreat
    }
    curly.mood.twist = .27 * peak(p, keep, prison, chain)
    twin1.mood.tilt = .16 * peak(p, absence, fear, advance)
    twin2.mood.nod = .126 * peak(p, worse, keep, prison)
    slightly.mood.lean = .21 * peak(p, returns, saw, noHelp)
    nibs.mood.tilt = -.25 * peak(p, call, wonder, grandly)

    t.route(p, [orders, ...waiting.tootles], [choose, .93, -1.012, -.113],
      [choose + .29, .93, -1.012, -1.02], [call, .93, -1.012, -.254],
      [grandly, .93, -1.012, -.254], [respond, .779, -1.286, Math.PI],
      [draw, .779, -1.286, Math.PI], [dignity, .822, -.777, .188],
      [just, .822, -.777, .188], [nobody, .794, -.418, -.056], [first, .79, .075, -1.788],
      [gentleman, .79, .075, -2.894], [warn, .79, .075, -3.19], [noon, .79, .075, -3.19],
      [returns, .744, -.091, 2.329], [saw, .744, -.091, 2.329],
      [84.752, .779, -1.286, Math.PI], [84.851, .779, -1.286, Math.PI], [will, ...afterDefence.tootles])
    const crouch = hold(p, respond, 82.473, draw, dignity) + hold(p, noHelp, 84.774, free, 84.911)
    t.pose('kneel', crouch)
    t.mood.grief = .27 * (1 - ease(p, silly, grandly))
    t.mood.smile = .116 * peak(p, wonder, silly, grandly) - .136 * hold(p, grandly, draw, noon, returns)
    t.mood.bend = .194 * peak(p, choose, call, appeal) + .32 * peak(p, wonder, silly, grandly)
      - .119 * hold(p, draw, dignity, steel, returns)
    t.mood.tilt = -.226 * peak(p, turn, choose, call) + .171 * peak(p, appeal, wonder, silly)
    t.mood.nod = -.181 * peak(p, warn, steel, noon)
    t.mood.brow = .726 * peak(p, turn, choose, call) - .64 * hold(p, dignity, first, steel, returns)
    t.mood.twist = .231 * peak(p, just, nobody, first) - .408 * guard(p)
    t.mood.flush = .18 * peak(p, call, wonder, grandly) + .59 * peak(p, first, noon, noHelp)
    glance(d, p, t, w, [before, curly], [chain, slightly], [turn, w], [choose, vec(1.68, 1.24, -3.35)],
      [call, vec(.93, .753, -.84)], [appeal, w], [grandly, haft], [dignity, nibs],
      [nobody, w], [first, curly], [gentleman, twin2], [warn, nibs], [returns, door],
      [saw, peter], [noHelp, haft], [will, peter])
  })

  d.contact(p => {
    const cross = hold(p, before, keep, turn, appeal)
    const joined = twin1.hand('left', vec(.038, .829, .137), cross, .672)
    twin2.hand('right', joined.add(vec(.026, .009, -.01)), cross, .712)
    m.hand('right', w.at('elbowR'), hold(p, fear, advance, before, prison), .78)
    john.hand('left', john.local(.394, 1.198, .39), peak(p, advance, worse, chain), .111)
    w.hand('left', w.local(.278, 1.185, .511), peak(p, choose, appeal, wonder), .131, .061, up())
    nibs.hand('right', nibs.local(-.423, 1.095, .17), peak(p, orders, watch, absence), .431)
    slightly.hand('left', slightly.local(.525, 1.178, .287), peak(p, worse, before, keep), .079)
    curly.hand('right', curly.local(-.063, 1.136, .377), peak(p, keep, prison + .3, chain), .965)
    const irons = hold(p, prison, chain, chain + .44, turn)
    slightly.hand('left', slightly.local(-.133, 1.16, .264), irons, .891)
    slightly.hand('right', slightly.local(.131, 1.181, .356), irons, .856)
    slightly.hand('right', slightly.local(-.216, 1.21, .372), peak(p, returns, saw, noHelp), .166)
    for (const [i, boy] of [curly, twin2, nibs].entries()) {
      const yieldHand = peak(p, steel + .011 * i, noon + .026 * i, returns + .024)
      boy.hand('left', boy.local(.236, 1.263, .287), yieldHand, .11)
    }
    t.hand('left', breast(t), peak(p, dignity, just, first), .173)
    t.hand('left', t.local(.262, 1.191, .44), peak(p, first, gentleman, warn), .212, .15, up())
    t.hand('right', breast(t), peak(p, choose, call, wonder), .349, .026)
    const raised = hold(p, draw, dignity, noHelp, 84.818)
    const check = hold(p, gentleman, warn, noon, returns)
    const threaten = guard(p)
    const aim = t.local(-.309 - .063 * threaten, .927 + .39 * check, .214 - .387 * threaten)
    const take = grasp(p)
    const hand = t.hand('right', haft.clone().lerp(aim, raised), take, .944)
    hanger.position.copy(take === 1 ? hand : haft)
    const high = new Quaternion().setFromEuler(new Euler(mix(1.083, .21, check) - .51 * threaten,
      t.yaw, .73 - .349 * check, 'YXZ'))
    hanger.quaternion.copy(flat).slerp(high, raised)
    peter.hand('right', latch(c), hold(p, 84.726, 84.771, 84.816, 84.87), .882)
    peter.hand('left', peter.local(.407, 1.084, .412), peak(p, 84.828, will, 85), .113, .087, up())
  })
}

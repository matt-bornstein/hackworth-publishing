import { Vector3 as V, type Group } from 'three'
import { baker } from '../../../cast/peter-rabbit/gardener'
import { rabbit } from '../../../cast/peter-rabbit/rabbits'
import { sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { at, ease, hold, mix, pulse, turn, u, type Play } from '../play'
import type { Visit } from '../story'
import { bakehouse } from './bakehouse'
import { basket, umbrella } from './basket'
import { brownLoaf, bun, tray, trayGrip } from './bread'
import { ash, draw, joint, oak, origin } from './ink'
import { market } from './market'
import { between, crossing, mark, set } from './marks'

const { sin, PI } = Math

// The tall baker does not reach through the counter to the little basket.
// A shallow delivery board on two real hand-grips bridges the last span.
function purchase(s: Stage, hamper: Group) {
  const bakerMan = baker(s)
  const board = draw(s.live, 'The baker’s serving board', tray)
  for (const side of signs) joint(board, side > 0 ? 'Left tray grip' : 'Right tray grip', [side * trayGrip, 0, 0])
  const loaf = draw(s.live, 'Brown loaf', brownLoaf)
  const buns = sequence(5, j => draw(s.live, `Currant bun ${j + 1}`, m => bun(m, j)))
  const shelf: P[] = [[-.17, .055, -.038], [0, .055, -.038], [.17, .055, -.038],
    [-.091, .055, -.222], [.091, .055, -.222]]
  const pack: P[] = [[-.17, .089, .104], [0, .089, .128], [.17, .089, .104],
    [-.088, .194, .106], [.091, .194, .105]]

  function pour(piece: Group, from: P, to: P, start: number, end: number, p: number) {
    const slide = ease(p, start, mix(start, end, .48))
    const fall = u(p, mix(start, end, .423), end)
    const onBoard = new V(...from)
    onBoard.z = mix(onBoard.z, .412, slide)
    const tip = board.localToWorld(onBoard), rest = hamper.localToWorld(new V(...to))
    const roll = sin(PI * fall)
    piece.position.copy(tip).lerp(rest, fall)
    piece.position.y = mix(tip.y, rest.y, fall * fall)
    piece.rotation.set(mix(board.rotation.x, 0, fall) + .244 * roll,
      mix(board.rotation.y, hamper.rotation.y, fall), .171 * roll * sin(from[0] * 9))
  }
  return {
    pose(p: number) {
      const offer = hold(p, 6.504, 6.701, 6.958, 7.066)
      const transfer = ease(p, 6.635, 6.781)
      const trayTilt = .559 * hold(p, 6.654, 6.757, 6.941, 7.034)
      board.rotation.set(trayTilt, 0, 0)
      bakerMan.root.position.set(1.32, .015, -2.71)
      bakerMan.root.rotation.y = 0
      const y = 1.87 - .29 * offer + .035 * sin(PI * offer), z = -2.01 + .58 * offer
      bakerMan.pose({
        stroke: offer, trayTilt, turn: -.802 + .516 * ease(p, 6.356, 6.589) + .247 * transfer,
        pitch: .393 + .357 * transfer - .271 * ease(p, 6.959, 7),
        left: new V(1.32 + trayGrip, y, z), right: new V(1.32 - trayGrip, y, z),
      })
    },
    serve(p: number) {
      const left = bakerMan.grip('left'), right = bakerMan.grip('right')
      board.position.copy(left).lerp(right, .5)
      pour(loaf, [.012, .107, .177], [.019, .139, -.083], 6.698, 6.816, p)
      buns.forEach((bun, i) => pour(bun, shelf[i], pack[i], 6.816 + i * .022, 6.906 + i * .021, p))
    },
  }
}

export function shop(s: Stage, v: Visit): Play {
  bakehouse(s)
  market(s)
  s.view(2.2, 4.91, .185, .423, .971)
  const mother = rabbit(s, 'Mrs. Rabbit')
  s.follow(v.line, 'Mrs. Rabbit', mother.head, .669)
  const trug = basket(s.live, 'Mrs. Rabbit’s market basket')
  const brolly = draw(s.live, 'Folded green umbrella', umbrella)
  const goods = purchase(s, trug.root)
  const path = crossing([-1.739, .344], [-1.184, .659], [-.616, .68], [.127, .178], [.753, -.501])
  const start = .157
  const lift = at(6, 'took'), wicker = at(6, 'basket'), silk = at(6, 'umbrella')
  const travel = at(6, 'went'), wood = at(6, 'wood'), shop = at(6, "baker's")
  const pay = at(6, 'bought'), bread = at(6, 'loaf'), five = at(6, 'five'), last = at(6, 'buns')
  const left: P = [.491, .627, .419], right: P = [-.413, .812, .36]
  // A handy fork in the coppice props the folded silk while she stoops.
  draw(s.fixed, 'The forked umbrella rest', m => {
    m.turn(oak, origin, [[-.04, .152], [.19, .139], [.397, .074], [.463, .058]], 17)
    m.disc(ash, [0, .464, 0], .051, .009)
    for (const k of signs) m.tube(oak, [[.02, .249, 0], [.161, .33, k * .084],
      [.284, .392, k * .094], [.376, .519, k * .111]], [.041, .028, .009], 10, 17)
  }, [-2.698, 0, .811])
  s.block(-2.589, .811, .485, .354)
  set(mother, -1.739, .344, start)
  const onSand = mother.root.localToWorld(new V(...left)), onFork = mother.root.localToWorld(new V(...right))
  return {
    cues: [
      [6, 'In the red hood, Mother turns from the fir wood to the things by the forked stump.'],
      [at(6, 'Mrs.'), 'With the left paw she feels for the binding on the basket handle.'],
      [lift, 'Her fingers close on the wrapped grip; the willow comes off the ground.'],
      [wicker, 'The basket swings out to clear the striped skirt.'],
      [silk, 'The right paw frees the green umbrella from the fork and draws it across her apron.'],
      [travel, 'She sets out between the two hazels. The brass ferrule swings back.'],
      [wood, 'Turn out of the shade towards the striped canopy; the baker sees her approach.'],
      [shop, 'She draws up against the serving hatch as the baker lowers his board.'],
      [pay, 'The bow tilts towards her sleeve, leaving the whole basket open.'],
      [bread, 'The scored brown loaf slips over the lip of the board.'],
      [at(6, 'bread'), 'It lands in the folded cloth; the first currant bun rolls after it.'],
      [five, 'The front three, then the two at the back, leave the board in order.'],
      [last, 'The baker levels the empty board and the last bun nestles between the others.'],
    ],
    sample(p, t) {
      const leftUp = ease(p, lift, 6.244), rightUp = ease(p, silk, 6.362)
      const go = ease(p, 6.355, 6.625), arrive = ease(p, 6.534, 6.646)
      const pace = hold(p, 6.35, travel, 6.592, 6.636)
      const step = path(go), yaw = turn(turn(start, step.yaw, ease(p, 6.305, 6.421)), 1.84, arrive)
      set(mother, step.position.x, step.position.z, yaw)
      const swing = pace * sin(tau * step.distance / mother.stride)
      const load = ease(p, 6.81, 6.994)
      const carry = between(left, [.477, .932 + .032 * swing, .406 + .042 * swing], leftUp)
      const crook = between(right, [-.301, 1.014 - .036 * swing, .431 - .034 * swing], rightUp)
      mother.pose({
        phase: t, coat: 'outing', steps: step.distance / mother.stride, hop: pace,
        lean: .287 * pulse(p, 6, lift, 6.31) + .102 * arrive,
        turn: .439 * pulse(p, 6, lift, wicker) - .579 * pulse(p, wicker, silk, travel) +
          .318 * pulse(p, 6.422, wood, 6.631) + .542 * arrive,
        pitch: .412 - .494 * rightUp - .34 * arrive + .606 * ease(p, pay, 6.781),
        ears: .132 * pace, blink: pulse(p, 6.337, 6.354, 6.367) + pulse(p, 6.718, 6.731, 6.741),
        gripL: between([.304, .832, .292], between(carry, [.39, 1.073 - .027 * load, .46], arrive), ease(p, 6.019, lift)),
        gripR: between([-.296, .608, .312], between(crook, [-.371, .956, .292], arrive), ease(p, 6.182, silk)),
      })
      const handle = p < lift ? onSand : mark(mother.left)
      trug.carry(handle, yaw * (1 - arrive), .19 * leftUp + .67 * ease(p, shop, pay))
      brolly.position.copy(p < silk ? onFork : mark(mother.right))
      brolly.rotation.set(-.086 * rightUp, yaw, -.553 - .156 * rightUp + .096 * swing, 'YXZ')
      goods.pose(p)
    },
    finish(p) { goods.serve(p) },
  }
}

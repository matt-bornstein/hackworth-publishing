import { Vector3 as V } from 'three'
import { neighbour } from '../../../cast/peter-rabbit/neighbours'
import { rabbit } from '../../../cast/peter-rabbit/rabbits'
import { paint, tone } from '../../../furniture/finishes'
import { sequence, signs, type P } from '../../../furniture/workshop'
import { Growth, leaves, plant, radial, spiral } from '../../../world/botany/growth'
import { leaf } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { crops, cutting } from '../crops'
import { at, ease, hold, mix, pulse, turn, u, type Play } from '../play'
import type { Visit } from '../story'
import { basket } from './basket'
import { dyke, hedge } from './edges'
import { ash, brass, draw, flax, joint, oak, rose } from './ink'
import { lantern } from './lantern'
import { handcart } from './market'
import { between, crossing, local, mark, set, sisters } from './marks'

const { cos, sin, PI } = Math

/** As on plate 16: the little red cloaks are in a heap out of the way
 * of the thorns, two trugs stand open and the birds have found them. */
function lane(s: Stage) {
  dyke(s, [[-18, -12.39], [-8.76, -6.31], [-3.72, 5.81], [8.75, 19]], -1.766, .895)
  hedge(s, -17, -12.61, -2.437, 1.37)
  hedge(s, -3.66, 5.633, -2.388, 1.16)
  hedge(s, 8.854, 18, -2.521, 1.56)
  const plant = crops(s)
  for (const x of [-12.89, -8.43, -6.76, -3.635, -2.46, -1.123, .081, 1.465, 2.912, 4.32, 5.38, 9.71, 11.432, 12.89]) {
    const z = -.984 + .114 * sin(4 * x), scale = 1.15 + .121 * cos(x * 4)
    plant('bramble', x, z, scale, .19 * sin(3 * x))
    s.block(x, z, 1.33 * scale, .881 * scale)
  }
  handcart(s, -6.674, 9.82)
  lantern(s, 'Hazel lantern at the bend', [-1.871, 2.221, .097], [0, .52, .951])
  for (let j = 0; j < 3; j++) {
    const point = (u: number, v: number): P => {
      const x = (u - .5) * (.376 + .207 * v), z = .486 * v
      const y = .037 + .019 * sin(18 * u + 2 * v) + .012 * sin(9 * v + 2 * u) + .07 * (1 - v) ** 3
      return [x, y, z]
    }
    draw(s.fixed, `${sisters[j]} · scarlet cloak on the verge`, m => {
      m.patch(tone(rose, .83 + j * .149), 36, 23, (u, v) => [...point(u, v), .83 + .1 * cos(29 * u + v), u, v])
      m.tube(flax, sequence(37, i => point(i / 36, .951)), .004, 6)
      for (const k of signs) {
        m.tube(rose, [[0, .09, 0], [.11 * k, .129, -.029], [.037 * k, .147, -.006], [0, .113, .031]], .013, 8, 14)
      }
      m.bead(brass, [0, .108, .029], .014, 15, 8)
    }, [-1.151 - .285 * j, .009 * j, .994 - j * .067], -.257 + .24 * j)
  }
}

function trug(s: Stage, name: string, x: number, z: number, tilt: number) {
  const trug = basket(s.live, name, .698)
  trug.root.position.set(x, 0, z)
  trug.handle.rotation.z = tilt
  for (let i = 0; i < 10; i++) {
    const berry = cutting(trug.root, 'bramble')
    const a = i * spiral, r = .204 * Math.sqrt(i / 10)
    berry.position.set(r * sin(a), .059 + .054 * (1 - i / 10), .77 * r * cos(a))
    berry.rotation.set(.19 * sin(a), a, .414 * cos(a))
    berry.scale.setScalar(1.29)
  }
  return trug.root
}

/** A particular spray overhangs each picking place. Its terminal node is
 * both the stalk attachment and the exact mark for a paw. Recoil belongs
 * to the stripped cane, not to the severed truss of fruit. */
function bramble(s: Stage, id: string, [x, y, z]: P, side: number) {
  const base: P = [x - .308 * side, 0, -.814]
  const stem = (t: number) => new V(.308 * side * t + .103 * sin(4 * PI * t),
    y * t + .647 * sin(t * PI), (z + .814) * (.16 * t + .84 * t ** 2))
  const bough = draw(s.live, `${id} · springing cane`, m => {
    const thorn = paint('satin', 0x985d38)
    m.tube(oak, sequence(36, i => stem(i / 35).toArray()), [.027, .019, .013, .004], 9)
    for (let i = 2; i < 26; i++) {
      const t = i * .036, a = i * spiral, p = stem(t)
      m.tube(thorn, [p.toArray(), p.clone().add(radial(a, .04, .012)).toArray(),
        p.clone().add(radial(a, .045, -.016)).toArray()], [.009, .006, .00031], 7, 6)
    }
    m.bead(ash, stem(1).toArray(), [.0048, .014, .005])
  }, base)
  const g = new Growth()
  for (let i = 1; i < 13; i++) {
    const a = spiral * i, root = stem(.072 * i), end = root.clone().add(radial(a, .121, .044))
    g.sweep([root, end], [.008, .003], 6, 0x919656)
    for (const k of [-1, 0, 1]) leaf(g, 'rose', end, radial(a + 1.12 * k, .151, .089 * sin(a + k)),
      .059, i % 2 ? 0x88a269 : 0xb9c67a, a - k)
  }
  plant(bough, g.finish('Bramble · serrate leaflets'), leaves())
  const tip = joint(bough, `${id} · fruit spur`, stem(1).toArray())
  const fruit = cutting(s.live, 'bramble')
  fruit.name = `${id} · picked blackberries`
  fruit.rotation.x = PI
  return { bough, tip, fruit }
}

function blackbirds(s: Stage, x: number, z: number) {
  const hen = neighbour(s, 'blackbird', 1), cock = neighbour(s, 'blackbird')
  const fly = crossing([x, z + .183], [-.845, 1.958], [-1.732, 1.381], [-2.561, .258])
  return (p: number, t: number) => {
    const peck = pulse(p, 7.141, 7.314, 7.487)
    const go = ease(p, 7.696, 7.941), wing = hold(p, 7.65, 7.709, 7.897, 7.969)
    const hop = hold(p, 7.013, 7.067, 7.473, 7.548), step = ease(p, 7.013, 7.542)
    const path = fly(go)
    hen.root.position.copy(path.position)
    hen.root.position.y = .209 * (1 - go) + .81 * sin(PI * go)
    hen.root.rotation.set(.976 * peck, turn(PI, path.yaw, ease(p, 7.57, 7.711)), 0, 'YXZ')
    hen.pose({ phase: t, pitch: .478 * peck, perch: 1 - ease(p, 7.65, 7.709), wings: wing, call: .277 * peck })
    cock.root.position.set(.36 - .767 * step, 0, 1.853 - .384 * step)
    cock.root.rotation.y = -1.927 + .721 * ease(p, 7.54, 7.821)
    cock.pose({ phase: t, steps: step * 2.7, walk: hop, call: pulse(p, 7.461, 7.603, 7.708),
      turn: -.41 * (1 - step) + .65 * wing, tail: .68 * wing, pitch: -.43 * wing })
  }
}

export function berries(s: Stage, v: Visit): Play {
  lane(s)
  s.view(-.684, 4.45, -.324, .994, .862)
  const [first, next] = [trug(s, 'The first berry basket', -.732, .809, .744),
    trug(s, 'The sisters’ shared trug', .6, .813, -.942)]
  const birds = blackbirds(s, first.position.x, first.position.z)
  const marks = [
    { x: -1.083, z: .628, yaw: 2.073, high: .783, side: 1, trug: first, off: .046, release: 7.718, drop: 7.852 },
    { x: .151, z: .684, yaw: 2.135, high: .834, side: 1, trug: next, off: -.119, release: 7.793, drop: 7.915 },
    { x: 1.032, z: .709, yaw: -2.043, high: .762, side: -1, trug: next, off: .074, release: 7.863, drop: 7.973 },
  ]
  const company = sisters.map((id, i) => {
    const kit = rabbit(s, id)
    const { x, z, yaw, high, side, trug, off } = marks[i]
    set(kit, x, z, yaw)
    const tip = kit.root.localToWorld(new V(.122 * side, high, .221))
    const spray = bramble(s, id, tip.toArray(), side)
    const from = [[-1.348, 1.355], [-.419, 1.337], [.661, 1.451]][i]
    const track = crossing([from[0], from[1]], [x - .147, z + .467], [x, z])
    const landing = trug.localToWorld(new V(off, .282, .024))
    return { kit, track, ...marks[i], ...spray, landing }
  })
  s.follow(v.line, 'The blackberry pickers', company[1].kit.root, 1.262)
  return {
    cues: [
      [7, 'Flopsy runs on ahead; she has seen a ripe truss by the low wall.'],
      [at(7, 'Mopsy'), 'Mopsy checks her step by the open trug.'],
      [at(7, 'Cotton-tail'), 'Cotton-tail comes round behind, following the longest cane.'],
      [at(7, 'who'), 'A blackbird bends from the rim into Flopsy’s basket.'],
      [at(7, 'good'), 'The cock walks closer and calls; the hen lifts her beak.'],
      [at(7, 'went'), 'The last steps down the lane bring them under the sprays.'],
      [at(7, 'lane'), 'Flopsy pulls and the first empty spur whips back. The bird takes wing.'],
      [at(7, 'gather'), 'Mopsy too has a truss, while Cotton-tail stretches above her nose.'],
      [at(7, 'blackberries'), 'The small paw comes away with three ripe berries. The other two lower their pickings.'],
      [7.971, 'Cotton-tail drops her truss into the last space beside her sister’s.'],
    ],
    sample(p, t) {
      birds(p, t)
      company.forEach(({ kit, yaw, side, track, release, drop, bough, tip, fruit, landing }, i) => {
        const start = [7, 7.072, 7.177][i], end = release - .126
        const go = ease(p, start, end), path = track(go)
        const reach = hold(p, end, release - .062, drop, drop + .061)
        const lower = ease(p, release, drop)
        const target = Math.atan2(landing.x - path.position.x, landing.z - path.position.z)
        const glance = turn([1.348, -1.874, -1.337][i], path.yaw, ease(p, start, start + .153))
        const face = turn(glance, yaw, ease(p, end - .145, end))
        set(kit, path.position.x, path.position.z, turn(face, target, lower))
        const pull = hold(p, release - .062, release, release, release + .037)
        const snap = pulse(p, release, release + .041, release + .082)
        bough.rotation.x = .096 * pull - .041 * snap
        const stem = mark(tip)
        const open = landing.clone().add(new V(0, .211, 0))
        const grasp = stem.clone().lerp(open, lower)
        grasp.y += .069 * sin(PI * lower)
        const palm = between([side * .151, .38, .203], local(kit, grasp), reach)
        kit.pose({
          phase: t, coat: 'bare', steps: path.distance / kit.stride, hop: hold(p, start, start + .057, end - .052, end),
          pitch: -.423 * reach + .975 * lower, turn: .32 * side * (1 - go),
          lean: .12 * (1 - go) + .37 * lower, ears: .061 + .31 * lower,
          blink: pulse(p, release, release + .021, release + .047),
          gripL: side === 1 ? palm : undefined, gripR: side === -1 ? palm : undefined,
          reachL: i === 2 ? .918 * reach : 0, reachR: i < 2 ? .681 * reach : 0,
        })
        const paw = mark(side === 1 ? kit.left : kit.right)
        const fall = u(p, drop, drop + .026)
        if (p < release) fruit.position.copy(stem)
        else if (p < drop) fruit.position.copy(paw)
        else fruit.position.copy(open).lerp(landing, fall ** 2)
        fruit.rotation.set(PI - .31 * lower + .137 * fall, .21 * side * lower, mix(0, side * .25, lower))
      })
    },
  }
}

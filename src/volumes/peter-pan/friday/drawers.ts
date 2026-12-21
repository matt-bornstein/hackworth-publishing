import { InstancedMesh, Matrix4, Quaternion } from 'three'
import { oval, sequence, tau, type P } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { ease, hold, peak, point, ramp, vec, type Direction, type Performer } from '../direction'
import { pi, reach, type Nursery } from '../firsts/room'
import { centre, flax, ink, inkBlue, ivory, joint, stitches, work } from '../props/bench'
import { down } from './family'

const { sin, cos } = Math

/** A curved pocket bag under each hanging pinafore. Flip each lining out
 * past the seam in turn. The lip itself stays fixed to the woollen. */
export function pockets(d: Direction, tink: Performer) {
  const bags = sequence(4, i => {
    const g = joint(d.s.live, 'A pocket turned out', 2.69 + .212 * i, 1.132, 4.636)
    work(g, 'Turned pocket · ticking, pinked edge and repair', 'cloth', m => {
      const shape = (u: number, v: number, sign: number): P => {
        const x = u * 2 - 1
        return [x * (48 - 12 * v ** 5), -v * (121 - 22 * x ** 4) + 4 * sin(12 * u + 2 * v),
          (1 - x * x) * (4 + 9 * sin(pi * v)) * sign + 6 * sin(8 * u + 4 * v) + 2.1 * sin(27 * u - 5 * v)]
      }
      for (const k of [-1, 1]) {
        m.patch(ivory, 32, 18, (u, v) => [...shape(u, v, k), .87 + .13 * sin(32 * u + v), 94 * u, 122 * v], false, k > 0)
        m.tube(flax, sequence(25, j => shape((1 + k) / 2, j / 24, k)), 1.4)
        for (let l = 0; l < 8; l++) m.tube(inkBlue, sequence(23, j =>
          shape((l + .47) / 8, j / 22, k)), .58, 5)
        stitches(m, flax, 16, .64, (u, h) => {
          const [x, y, z] = shape(u, .953, k)
          return [x, y, z + k * h]
        })
      }
    })
    return g
  })
  d.contact(p => {
    for (const [i, g] of bags.entries()) {
      const at = 2.36 + .012 * i
      const lift = ease(p, at, at + .009)
      g.rotation.x = lift * 2.26 + .14 * sin(4 * pi * lift)
      const end = point(g, 0, -.096, -.009)
      tink.hand(i % 2 ? 'left' : 'right', end, hold(p, at - .003, at, at + .008, at + .012), .71)
    }
  })
}

function stocking(d: Direction, k: number) {
  const g = joint(d.s.live, k < 0 ? 'One stocking' : 'Its mate')
  // Two folded stockings, the toe inside the welt. Follow the same ripple
  // on the woven ribs, their coloured bands and the visible ends of yarn.
  work(g, 'Hand-knitted stocking · darned heel', 'cloth', m => {
    const at = (a: number, t: number, lift = 0): P => {
      const cuff = .71 + .29 * (1 - Math.abs(2 * t - 1) ** 4)
      const r = 1 + .054 * cos(22 * a + 1.4 * t) + .063 * sin(14 * t + 2 * a)
      return [(42 * r + lift) * cuff * sin(a), (24 * r + lift) * cuff * cos(a) +
        4.1 * sin(t * 11 + a) + 3.6 * t * t, 166 * (t - .5) + 4.5 * sin(5 * a) * t]
    }
    m.patch(ink(0xaab9b5), 89, 35, (u, t) =>
      [...at(u * tau, t), .83 + .12 * cos(22 * tau * u + 1.4 * t), u * 235, 166 * t], true)
    for (const t of [0, .037, .105, .871, .92, .951, .985]) {
      m.tube(t === .92 ? inkBlue : ivory, sequence(91, i => at(i * tau / 91, t, .07)), 1.66, 6, 0, true)
    }
    m.bead(inkBlue, [0, 0, -82], [31, 17.9, 6], 28, 9)
    m.bead(ivory, [0, 0, 81], [31.4, 17.4, 4], 25, 9)
    for (let j = 0; j < 8; j++) {
      m.tube(flax, sequence(23, i => at((i / 22 - .5) * .741, .174 + .018 * j, .68)), 1.27, 5)
    }
  })
  return g
}

/** Peter never stops to pick anything up. Keep the landings, right down
 * to the last bouncing pearl button, through the following five visits. */
export function scatter(d: Direction, n: Nursery, peter: Performer) {
  const tray = n.drawers[0]
  const clothes = [-1, 1].map(k => ({
    k, sock: stocking(d, k), hand: k < 0 ? 'left' as const : 'right' as const,
    release: k < 0 ? 7.409 : 7.486,
    toss: vec(-2.957 + k * .351, 1.064, -2.273),
    land: k < 0 ? vec(-3.74, .029, -2.54) : vec(-1.756, .036, -1.629),
  }))
  const buttons = joint(d.s.live, 'Peter’s ha’pence')
  const pearl = work(buttons, 'Bone button · four piercings', 'pearl', m => {
    const rim = oval(18, 18, 8.96, 13)
    m.mould(ivory, centre, [[-.93, rim], [.93, rim]], false)
    for (const sign of [-1, 1]) {
      const holes = sequence(4, i => oval(2.62, 2.62, 1.291, 4)
        .map(([x, z]): [number, number] => [x + (i % 2 ? 2 : -2), z + (i > 1 ? 2 : -2)]))
      m.face(ivory, [0, sign * .93, 0], rim, sign < 0, undefined, holes)
      m.hoop(ivory, [0, sign * .843, 0], 7.67, .674, 38, 7)
    }
  })
  const source = new InstancedMesh(pearl.geometry, pearl.material, 15)
  source.castShadow = source.receiveShadow = true
  source.name = pearl.name
  buttons.remove(pearl)
  buttons.add(source)
  const rng = random(1414), matrix = new Matrix4(), q = new Quaternion(), unit = vec(1, 1, 1)
  const arc = sequence(source.count, i => ({
    release: 7.507 + .0031 * i, from: vec(-2.981 + .101 * sin(i), 1.101, -2.21),
    land: vec(-2.22 + .929 * rng(), .011, -2.468 + rng() * 1.137), spin: 4 + Math.floor(3 * rng()),
  }))
  function sample(p: number) {
    for (const { k, sock, hand, release, toss, land } of clothes) {
      const stow = point(tray, k * .192, .024, .081)
      const swing = reach(p, [release - .068, stow], [release - .024, vec(-2.96 + k * .179, 1.021, -2.602)], [release, toss])
      const grip = hold(p, release - .095, release - .065, release, release + .037)
      const carry = peter.hand(hand, swing, grip, .642, .52, down())
      const u = ramp(p, release, release + .084)
      const skip = Math.abs(sin(2.44 * pi * ramp(p, release + .084, release + .12))) *
        (1 - ease(p, release + .084, release + .12))
      sock.position.copy(p < release - .065 ? stow : p <= release ? carry : toss.clone().lerp(land, u))
      sock.position.y += 1.36 * u * (1 - u) + .069 * skip
      sock.rotation.set(2 * pi * u, k * (2.71 * u + .327 * skip), k * (pi * u + .253 * skip), 'YXZ')
    }
    const toss = peak(p, 7.48, 7.539, 7.593)
    for (const k of [-1, 1]) {
      peter.hand(k < 0 ? 'left' : 'right', vec(-2.964 + k * .312, 1.156, -2.218), toss, .087, .02, vec(0, 1, 0))
    }
    for (const [i, button] of arc.entries()) {
      const at = point(tray, .147 * cos(i * 3.2), .063, .164 + .038 * sin(i * 3))
      const u = ramp(p, button.release, button.release + .061)
      const bounce = ramp(p, button.release + .061, button.release + .125)
      const x = at.lerp(button.from, ease(p, 7.487, button.release)).lerp(button.land, u)
      const cycle = Math.abs(sin(3 * pi * bounce)) * (1 - bounce)
      x.y += 1.71 * u * (1 - u) + cycle * .136
      q.setFromAxisAngle(unit.clone().normalize(), (button.spin * u + bounce) * tau)
      source.setMatrixAt(i, matrix.compose(x, q, unit))
    }
    source.instanceMatrix.needsUpdate = true
    source.computeBoundingSphere()
  }
  if (d.start === 7) d.contact(sample)
  // A direct entry must not need an earlier frame's hand positions.
  else if (d.start === 1) d.contact(() => sample(1))
  else d.contact(() => sample(9))
}

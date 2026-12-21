import {
  Color, InstancedMesh, Matrix4, MeshPhysicalMaterial, SphereGeometry, type Group,
} from 'three'
import { oval, sequence, tau, type P } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { ease, hold, point, ramp, vec } from '../direction'
import { ink, joint, work } from '../props/bench'
import { soapRest, type Night } from './night'

/** A much used cake, the maker's raised swan almost worn away. Its stamp
 * and bars of remaining soap are curved on both sides; no printed decal. */
function swan(root: Group) {
  const white = ink(0xf5dbaf), high = ink(0xffecc3), low = ink(0xab8558)
  work(root, 'Laundry soap · swan in a laurel oval', 'wax', m => {
    const edge = (r: number) => oval(101 - r * 2, 68 - r * 2, 26 - r, 14)
    m.mould(white, [0, 0, 0], [[-19, edge(9)], [-18, edge(5)], [-15, edge(2)],
      [-8, edge(.62)], [3, edge(0)], [12, edge(1)], [17, edge(5)], [18, edge(9)]])
    m.outline(high, [0, 18, 0], edge(10), 1.13, 7)
    m.outline(low, [0, 17.93, 0], edge(12), .39, 6)
    m.bead(high, [-2, 18, 6], [19, 2, 5.3], 33, 9)
    m.tube(high, [[12, 18.7, 7], [17, 19, 3], [12, 19, -6], [16, 19, -12],
      [21, 19, -12], [23, 19, -9]], [3.54, 2.11, 1.12, 2.61, .23], 8, 24)
    for (let i = 0; i < 4; i++) {
      m.tube(high, [[4, 19, 6], [-12, 20, -3.1 * i], [-22 + i, 19.1, -2.8 * i - 2.3]],
        [1.29, 2.1, .25], 8, 13)
    }
    for (const k of [-1, 1]) {
      for (let j = -3; j <= 3; j++) m.at([k * (34 - .49 * j * j), 18.2, j * 3.78], [0, .627 * k, 0],
        () => m.bead(high, [0, 0, 0], [1.639, .728, 3.017], 10, 6))
    }
    m.tube(low, sequence(49, i => [i - 24, 18.107, 13 + .882 * Math.sin(i * .57)]), .47, 6)
  })
}

export function suds({ d, n, cloth }: Night) {
  const soap = joint(d.s.live, 'Soap from the bathroom')
  swan(soap)
  const slick = new MeshPhysicalMaterial({
    name: 'A film of warm water', color: 0xd6eaff, metalness: .07, roughness: .07,
    transparent: true, opacity: .42, clearcoat: .87, clearcoatRoughness: .045,
    iridescence: 1, iridescenceIOR: 1.41, iridescenceThicknessMinimum: 92, iridescenceThicknessMaximum: 367,
    depthWrite: false,
  })
  const rng = random(314)
  const matrix = new Matrix4(), pearl = new Color()
  const bubbles = new InstancedMesh(new SphereGeometry(1, 13, 9), slick, 104)
  bubbles.name = 'Foam · wet heels'
  bubbles.frustumCulled = false
  d.s.live.add(bubbles)
  const drips = sequence(12, i => ({ origin: i % 2 ? .017 : -.019, birth: 8.699 + i * .0068,
    drop: vec(-.565 + .296 * rng(), .011, -.626 - .441 * rng()), r: .0025 + .00291 * rng() }))
  const seeds = sequence(bubbles.count, () => [rng(), rng(), rng()])
  const beads = sequence(21, i => {
    const a = i * 2.3999, r = .018 + rng() * .02
    return [r * Math.cos(a), .0185, .64 * r * Math.sin(a)] as P
  })
  work(soap, 'Swan · beads of water', 'glass', m => {
    beads.forEach(([x, y, z], i) => m.bead(ink(0xd3edff), [x, y, z], 1.51 + .83 * Math.sin(i), 9, 6))
  })
  const at = point(n.soap, 0, .023, 0)
  if (d.start > 7) {
    soap.position.copy(soapRest)
    soap.rotation.y = -.69
  }
  n.bath(.853)
  d.after((p, t) => {
    const u = ease(p, 8.693, 8.764)
    const heel = point(cloth.root.getObjectByName('heelL')!)
    const contact = 1 - ease(p, 8.76, 8.856)
    const pos = vec(0, 0, 0)
    for (const [i, [a, b, c]] of seeds.entries()) {
      let radius = .0024 + .0063 * c ** 2
      let flat = 0
      if (i < drips.length) {
        const { origin, birth, drop, r } = drips[i]
        const f = ramp(p, birth, birth + .034)
        pos.copy(point(soap, origin, -.011, .018)).lerp(drop, f * f)
        flat = ease(f, .941, 1)
        radius = r * hold(p, birth - .003, birth, birth + .102, birth + .171)
      } else if (i < 56) {
        const a1 = a * tau
        pos.set(b * .051 * Math.sin(a1), .003 + radius * .52, b * .036 * Math.cos(a1)).add(heel)
        radius *= u * (1 - ease(p, 34 + a, 35 + b))
      } else {
        const f = ramp(p, 8.706 + .043 * a, 8.81 + .27 * b)
        pos.copy(soapRest).lerp(heel, contact)
        pos.x += (b - .5) * (.14 + .41 * f)
        pos.z += (a - .5) * (.083 + .38 * f)
        pos.y += .29 * f * f + .028 * f * Math.sin(t * 11 + i)
        radius *= 1.55 * u * (1 - ease(f, .91, 1))
      }
      const r = Math.max(.000003, radius)
      bubbles.setMatrixAt(i, matrix.makeScale(r * (1 + 1.5 * flat), r * (1 - .88 * flat),
        r * (1 + 1.5 * flat)).setPosition(pos))
      bubbles.setColorAt(i, pearl.setRGB(.87 + .22 * a, .91 + .18 * c, .886 + .2 * b))
    }
    bubbles.instanceMatrix.needsUpdate = bubbles.instanceColor!.needsUpdate = true
    bubbles.visible = p > 8.69 && p < 36
  })
  return { soap, at }
}

import { Color, InstancedMesh, Vector3 as V, type Matrix4 } from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { radial as wheel, sequence, tau, type P } from '../../../furniture/workshop'
import { tree } from '../../../world/botany/crown'
import { Growth, leaves, plant, radial, spiral } from '../../../world/botany/growth'
import { leaf } from '../../../world/botany/lamina'
import type { Detail } from '../../../world/boroughs/detail'
import { walkable } from '../../../world/movement'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { nearStand, type Trail } from './ground'
import { ash, cream, frame, granite, impressions, oak, origin, sepia, wash } from './ink'
import type { Visit } from '../story'

const { cos, sin, PI, abs } = Math

// A break on the south-east side gives a view of the field beyond the gate.
// Foreground forks are set individually: none grows on a crossing or step.
const border: P[] = [
  [-15.1, 12, -11.3], [-11.5, 9, -13.7], [-7.4, 11.3, -13], [1.3, 10.6, -12.9],
  [8.8, 9.2, -14.2], [12.4, 9.6, -12.5], [15.7, 11.8, -10.6], [-15.3, 9.8, -4.1],
  [14.7, 8.8, -3.1], [-12.7, 10.8, 2.55], [13.32, 9.8, 3.6], [12.7, 11.7, 7.7],
  [-15.34, 9.8, 9.2], [-13.3, 9.4, 14.9], [-4.3, 10.6, 14.8], [-.61, 12.5, 10.54],
  [2.93, 12, 14.1], [10.2, 11.6, 15.4], [15.2, 9.1, 13.6],
]
const copse: Record<string, P[]> = {
  fir: [
    [-4.72, 10.4, 2.26], [5.02, 10.2, 1.65], [-3.41, 9.6, 6.96], [6.66, 9.2, 5.67],
    [-7.19, 9.46, -1.95], [-6.83, 11.4, -6.48], [7.18, 10.7, -4.96],
    [7.74, 10.4, -.1], [-8.43, 9.25, 6.68], [8.17, 9.72, 10.87],
  ],
  village: [
    [-3.99, 11.4, -1.09], [-1.73, 9.2, -3.85], [-5.87, 9.4, 1.94], [-7.66, 9.91, -5.16],
    [-.16, 9.66, 6.39], [6.3, 10.38, 6.04], [9.42, 10.57, -6.13],
    [-4.37, 9.54, 7.52], [-8.91, 9.47, 3.1], [8.17, 9.72, 10.87],
  ],
  lane: [
    [-3.45, 9.5, -2.65], [3.45, 10.77, -2.24], [-5.33, 10, 3.31], [5.68, 9.3, 4.11],
    [-2.5, 10.34, 6.63], [6.52, 9.74, 7.54], [7.2, 10.6, -5.73], [-1.5, 10.15, -6.58],
    [-8.24, 10.5, -4.02], [8.17, 9.72, 10.87],
  ],
}

/** Behind the walk-up oak and ash are two original silhouettes. A pale
 * trunk remains visible through successive layers of grey-green sprays. */
function highWood(conifer: boolean) {
  const g = new Growth(p => .013 * Math.max(0, p.y - 2)), rng = random(conifer ? 217 : 732)
  const top = conifer ? 11 : 8.8
  const stem = (t: number) => new V(.35 * sin(5 * t), top * t - .28, .33 * sin(2 * t))
  const path = sequence(15, j => stem(j / 14))
  g.sweep(path, path.map((_, i) => i === 0 ? .61 : .39 - .025 * i), 9, 0xb9a48d)
  for (let i = 0; i < 35; i++) {
    const a = spiral * i, t = i / 35, h = .3 + .69 * t
    const p = stem(h), r = (2.5 + 1.1 * rng()) * (conifer ? 1 - .91 * t : 1 - t ** 4)
    const dy = conifer ? -.69 + rng() : .86 + rng() * 1.66
    const branch = [p, p.clone().add(radial(a, .44 * r, .27 * dy)), p.clone().add(radial(a + .07, r, dy))]
    g.sweep(branch, [.147, .084, .022], 4, 0x9c8a79)
    for (let n = 0; n < 14; n++) {
      const u = (n + 1) / 14
      const q = branch[1].clone().lerp(branch[2], u)
      const end = radial(a + 1.31 * sin(4 * n), (.62 + .58 * rng()) * (1 - .4 * u), .98 * rng() - .45)
      const light = new Color(conifer ? 0x829281 : 0xa3ac7b).lerp(new Color(0xced6b4), .53 * rng())
      g.blade(q, end, .39 + .22 * rng(), .37, light, 2, 0, n * 2)
    }
  }
  return g.finish(conifer ? 'Far firs on the ridge' : 'Ash copse on the hill')
}

export function woodland(s: Stage, v: Visit) {
  const rng = random(7641)
  for (const [x, h, z] of [...border, ...copse[v.venue]]) {
    const trunk = tree(s.fixed, x, z, h)
    trunk.position.y = s.heightAt(x, z) - .017
    // The shared geometry is never altered. Apply the paper-and-pencil
    // bark and a softer sap green only to this set's own impressions.
    const tint = new Color(), sap = new Color(.89 + .14 * rng(), .97, 1.52 + .54 * rng())
    trunk.traverse(o => {
      if (!(o instanceof InstancedMesh)) return
      if (!o.instanceColor) {
        o.material = wash('bark')
        o.setColorAt(0, new Color(0xc3a882))
      } else {
        for (let i = 0; i < o.count; i++) {
          o.getColorAt(i, tint)
          o.setColorAt(i, tint.multiply(sap))
        }
      }
    })
    s.block(x, z, .143 * h, .143 * h)
  }
  for (const conifer of [true, false]) {
    const copies = plant(s.fixed, highWood(conifer), leaves(), 63)
    for (let i = 0; i < copies.count; i++) {
      const a = (i + rng()) * tau / copies.count
      const distance = 21.5 + 32 * rng() ** 1.55
      const x = distance * sin(a), z = distance * cos(a), h = .69 + .78 * rng()
      copies.setMatrixAt(i, frame([x, s.heightAt(x, z), z], tau * rng(), [1, h, 1]))
      copies.setColorAt(i, new Color(0xeaefff).multiplyScalar(.86 + .35 * rng()))
    }
  }
}

function cones(m: Detail) {
  m.turn(sepia, origin, [[0, .012], [.026, .033], [.112, .029], [.161, .006]], 17)
  for (let j = 0; j < 45; j++) {
    const a = spiral * j, t = (j + .5) / 45
    const r = .017 + .033 * sin(PI * t)
    m.at([0, .144 * t, 0], [0, a, 0], () => {
      m.patch(tone(oak, .67 + .44 * sin(a * 2) ** 2), 5, 4, (u, v) => {
        const q = u - .5
        return [q * (.014 + .025 * v), .041 * v - .024 * q * q,
          r * (.47 + .69 * v) + .007 * sin(PI * u), .64 + .55 * v, q * r, .14 * t + v * .04]
      })
    })
  }
}

function mushroom(m: Detail) {
  m.turn(cream, origin, [[-.02, .02], [.028, .034], [.112, .019], [.123, .033], [.15, .014], [.187, .025]], 14)
  m.turn(paint('satin', 0xba4c35), origin, [[.143, .081], [.151, .095], [.19, .088],
    [.229, .066], [.245, .039], [.251, .016], [.252, .0001]], 29)
  wheel(33, a => m.rod(cream, radial(a, .018, .174).toArray(), radial(a, .087, .148).toArray(), .005, .0014, 5))
  for (let i = 0; i < 35; i++) {
    const a = i * spiral, t = i / 35
    const d = .0029 + .004 * cos(a * 3) ** 2
    const p = radial(a, .094 * sin(PI * .5 * t), .152 + .1 * cos(PI * .5 * t))
    m.bead(cream, p.toArray(), d, 7, 4)
  }
}

function litter() {
  const g = new Growth()
  for (let i = 0; i < 6; i++) {
    const a = i * spiral, root = radial(a, .089 * i, 0)
    const tip = radial(a + .65, .085 + .01 * i, .021)
    const hue = [0xd79753, 0xdbb259, 0xad8746, 0xbfb570, 0xb4804b, 0xd89450][i]
    leaf(g, i % 2 ? 'oak' : 'ash', root, tip, .031, hue, a)
    g.sweep([root.clone().sub(tip.clone().multiplyScalar(.18)), root], [.002, .001], 4, 0x876a41)
  }
  return g.finish('Beech mast and crinkled oak leaves')
}

export function woodlandFloor(s: Stage, v: Visit, edge: Trail) {
  const rng = random(537)
  const stones: Matrix4[] = [], caps: Matrix4[] = [], fallen: Matrix4[] = [], scatter: Matrix4[] = []
  for (let i = 0; i < 4200; i++) {
    const x = 35 * (rng() - .5), z = 34 * (rng() - .5) + 1, d = edge(x, z)
    if (abs(d) > .96 || !walkable(x, z, s.bounds, s.walls) || nearStand(s, [x, z])) continue
    if (v.beat === 'baker' && x > .1 && x < 7.4 && z < -1 && z > -6.8) continue
    const y = s.heightAt(x, z)
    if (i % 17 === 1 && d > -.09) {
      for (let j = 0; j < 3; j++) caps.push(frame([x + j * .113, y, z + .064 * sin(j * 7)],
        [.22 * cos(i * j), i * j, .12 * cos(j)], .35 + rng() * .81))
    } else if (i % 11 === 0 && d > -.21) {
      fallen.push(frame([x, y + .047, z], [1.51, tau * rng(), 0], .66 + .54 * rng()))
    } else if (i % 4 === 2 && d > -.57) {
      scatter.push(frame([x, y, z], tau * rng(), .76 + .68 * rng()))
    } else {
      const r = (.16 + .67 * rng() ** 2) * (d < -.39 ? .38 : 1)
      stones.push(frame([x, y - .007 * r, z], tau * rng(), [r, r * (.55 + rng()), r * (.72 + rng())]))
    }
  }
  if (v.venue === 'fir') {
    caps.push(frame([-1.89, 0, 1.49], [.016, 0, .22], 1.43), frame([-1.6, 0, 1.45], 0, .76))
    fallen.push(frame([.429, .064, 1.798], [1.54, .783, 0], 1.23))
  }
  const bedding = plant(s.fixed, litter(), leaves(), scatter.length)
  scatter.forEach((m, i) => bedding.setMatrixAt(i, m))
  impressions(s.fixed, 'Red caps at the roots', mushroom, caps)
  impressions(s.fixed, 'Open scales of last winter’s cones', cones, fallen)
  impressions(s.fixed, 'The gravel beside the path', m => {
    m.bead(granite, origin, [.082, .033, .054], 9, 4)
    m.bead(tone(granite, 1.33), [.093, -.006, -.057], [.036, .016, .021], 7, 4)
    m.bead(ash, [-.089, -.004, -.073], [.029, .014, .012], 6, 4)
  }, stones)
}

import { LatheGeometry, MeshPhysicalMaterial, SphereGeometry, Vector2, type Group } from 'three'
import type { Stage } from '../../../world/stage'
import { batch, group, mesh, random, type XYZ } from '../../../world/workshop'
import { stock } from '../materials'
import { rush } from './rush'

const { PI, sin, cos } = Math
const tau = 2 * PI
const widths = [.4, .48]
const polar = (a: number, r: number, h: number): XYZ => [widths[0] * r * sin(a), h, widths[1] * r * cos(a)]

// A lining of moss and down inside a raft of bent twigs. Each bundle
// comes away separately when the abandoned nest breaks up in IX:23.
const lining = [
  [.0001,-.065], [.52,-.059], [.72,-.028], [.86,.013], [.92,.070], [.91,.114],
  [.89,.129], [.83,.14], [.80,.138], [.75,.12], [.64,.077], [.42,.054], [.0001,.05],
]
function bundle(root: Group, index: number, rng: () => number) {
  const stem = group(root), arc = tau / 6, start = arc * index
  stem.name = `Never bird · bundle ${index + 1}`
  const felt = stock('moss', 0xd8c18e, .34, .68)
  const reeds = [0xac7137, 0xedb362, 0xdd9948, 0xffcb7a].map(c => stock('timber', c, .26, .66))
  const hull = new LatheGeometry(lining.map(([r,h]) => new Vector2(r,h)), 28, start, arc)
  const { position, uv } = hull.attributes
  for (let i = 0; i < position.count; i++) {
    const u = uv.getX(i), a = start + arc * u
    const r = lining[i % lining.length][0], ripple = r*r*(.011*sin(9*a)+.009*sin(17*a))
    position.setXYZ(i, ...polar(a, r+ripple, position.getY(i)+ripple*.31))
    uv.setXY(i, (u+index)*.45, uv.getY(i)*.96)
  }
  hull.computeVertexNormals()
  mesh(stem, hull, felt, 0,0,0)

  // Round the gunwale, curl the heavier osiers back on themselves. The
  // bleached ends are long enough to lap over the next bundle's butt.
  for (let i = 0; i < 26; i++) {
    const q = i / 25, offset = rng()*.09, phi = tau*rng()
    const pat = Array.from({length:15}, (_,j) => {
      const t = j/14, a = start + (t*1.24-.18+offset)*arc
      const over = .017*sin(18*a+phi) + .009*sin(41*a+2*phi)
      const r = .58 + .364*sin(q*2.52) + over
      const h = -.047+.193*q + .012*sin(a*6+phi) + .005*sin(19*a) + .032*t**6
      return polar(a,r,h)
    })
    rush(stem, reeds[i%4], .005+rng()*.0067, pat, .68)
  }
  for (let i = 0; i < 17; i++) {
    const a = start + arc * (i+rng()) / 17, d = .06+.11*rng()
    const path: XYZ[] = [
      polar(a-d, .72, -.02), polar(a-d/2,.93,.04), polar(a,.954,.104),
      polar(a+d/3,.902,.154+rng()*.017), polar(a+d/2,.815,.144), polar(a+d,.69,.084),
    ]
    rush(stem, reeds[(i+1)%4], .0027+rng()*.0026, path, .82)
    // Short broken grasses in the bowl; leave the centre clear for eggs.
    const r = .31+.375*rng()
    rush(stem, reeds[1+i%3], .0027, [
      polar(a-.37,r,.045+.10*r**4), polar(a,r+.02,.056+.11*r**4),
      polar(a+.29,r+.06,.067+.10*r**4), polar(a+.48,r+.12,.065+.12*r**4),
    ], .91)
  }
  batch(stem)
  return stem
}

export const eggSeat = (i: number): XYZ => [i ? .044 : -.044, .102, .02]

/** A waterline pivot, not the depth of the moss. Both eggs remain the
 * very same pieces from the first sight of the brood through the rescue. */
export function nest(s: Stage) {
  const root = group(s.live), rng = random(91119)
  root.name = 'Never bird · rush nest'
  const bundles = Array.from({length:6}, (_,i) => bundle(root,i,rng))
  const geo = new SphereGeometry(1, 48, 32)
  const { position, normal } = geo.attributes
  for (let i=0; i<position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
    const width = .039*(1-.147*y)
    position.setXYZ(i, x*width, .052*y, z*width)
    // Gradient of the pear-shaped surface, including both poles.
    normal.setXYZ(i, x, (y*width+.039*.147*(1-y*y))/.052, z)
  }
  geo.normalizeNormals()
  const shell = new MeshPhysicalMaterial({
    name: 'Porcelain white eggshell', color: 0xfff7e6, roughness: .53,
    sheen: .12, sheenColor: 0xede4d3, clearcoat: .14, clearcoatRoughness: .38,
  })
  function egg(i: number) {
    const g = group(root, ...eggSeat(i))
    g.name = `Never bird · egg ${i+1}`
    mesh(g,geo,shell,0,0,0)
    return g
  }
  const eggs: [Group, Group] = [egg(0), egg(1)]
  return { root, eggs, bundles }
}

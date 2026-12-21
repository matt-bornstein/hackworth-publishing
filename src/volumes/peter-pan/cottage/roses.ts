import {
  CatmullRomCurve3, Color, Euler, Matrix4, Mesh, Quaternion, Vector3, type Group, type InstancedMesh,
} from 'three'
import { Workshop, pi, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { casting, clamp, dye, ease, pin, skin, zero } from './joinery'
import { bays } from './windows'

const { sin, cos, abs, floor } = Math
const cane = dye(0x59743b), young = dye(0xa4ba57), foliage = dye(0x76a244)

function sprig(m: Workshop) {
  m.tube(cane, [[0, 0, 0], [.001, .021, .002], [0, .044, .012]], [.002, .0016, .001], 5, 5)
  for (const k of [-1, 0, 1]) m.at(k ? [0, .017, .001] : [0, .044, .012], [.32, .25 * k, k * .937], () => {
    const point = (x: number, t: number, j: number): P => {
      const tooth = j % 2 ? .89 : 1
      const w = .019 * x * tooth * (.036 + .95 * sin(pi * t) ** .62)
      return [w, .056 * t, .009 * sin(4 * t) + .0047 * abs(x) * sin(pi * t) + .14 * k * w]
    }
    m.patch(foliage, 4, 16, (u, t, _, j) => [
      ...point(2 * u - 1, t, j), .61 + .33 * t + .19 * sin(pi * u), u / 2, t / 2,
    ])
    m.tube(young, sequence(9, j => point(0, j / 8, 0)), [.0008, .00024], 4)
  })
  m.tube(dye(0x963e31), [[0, .009, 0], [0, .004, .006], [0, -.001, .007]], [.0023, .0011, .00013], 5)
}

function calyx(m: Workshop) {
  m.bead(cane, [0, 0, .004], [.0115, .0115, .012], 11, 6)
  radial(5, a => {
    m.at(zero, [0, 0, a], () => {
      m.patch(young, 4, 6, (u, v) => [
        .009 * (2 * u - 1) * (1 - v * .98), .004 + .027 * v, .009 * sin(v * pi) - .004 * v + .002 * sin(pi * u),
      ])
    })
  })
  radial(17, (a, j) => {
    const h = .048 + .004 * sin(1.713 * j)
    const tip: P = [.009 * sin(a), .009 * cos(a), h]
    m.rod(dye(0xfab33d), [0, 0, .03], tip, .00064, .00055, 4)
    m.bead(dye(0xffce4d), tip, [.0016, .0014, .0024], 6, 3)
  })
}

// The bud and the open flower have the same seams. Each petal twists
// out of its enclosing cup and its lip turns back, leaving the anthers.
function corolla(m: Workshop, closed: boolean) {
  const petal = dye(0xfff0e5)
  for (let whorl = 0; whorl < 4; ++whorl) {
    const count = 7 - whorl
    radial(count, (angle, j) => {
      const bias = j * 2.73 + whorl * 1.478
      const flare = (6.2 - whorl * 1.44) * .01 * (1 + .084 * sin(bias))
      const reach = .033 + whorl * .007 + .0024 * cos(bias * 2)
      m.patch(petal, 9, 9, (u, t) => {
        const s = u * 2 - 1, wing = 1 - s * s
        const a = angle + whorl * 2.4 + (s * (.49 + .36 * t) + .318 * t) * tau / count
        const rillet = .0012 * sin(14 * s + bias) * t * t
        const lip = (t ** 4) * (.006 * wing + .003 * sin(4 * s + bias))
        const r = closed ? (.018 - whorl * .0021) * (.26 + .8 * sin(pi * t)) + .0009 * s
          : flare * (.124 + .974 * t ** 1.57 - .135 * s * s * t) + lip + rillet
        const z = .002 + (closed ? .06 * t + .004 * wing * t
          : reach * sin(t * 1.97) + (.003 * s + .005 * s * s) * t - lip + rillet)
        return [r * sin(a), r * cos(a), z, .59 + .52 * t + .044 * sin(26 * u + 2 * t), .5 * u, .5 * t]
      })
    })
  }
}

type Sprout = { point: Vector3; q: Quaternion; scale: number; value: Color; when: number }

function growth(copies: InstancedMesh, sites: Sprout[], tinted: boolean, flower?: Mesh) {
  const pose = new Matrix4(), scale = new Vector3()
  if (tinted) sites.forEach((site, i) => copies.setColorAt(i, site.value))
  return (amount: number) => {
    let count = 0
    sites.forEach(({ point, q, when, scale: size }, i) => {
      const u = ease(amount, when, when + .112)
      if (u > 0) count++
      pose.compose(point, q, scale.setScalar(size * (.002 + .998 * u)))
      copies.setMatrixAt(i, pose)
      if (flower) {
        flower.morphTargetInfluences![0] = 1 - ease(amount, when + .052, when + .208)
        copies.setMorphAt(i, flower)
      }
    })
    copies.count = count
    copies.visible = count > 0
    copies.instanceMatrix.needsUpdate = true
    if (copies.morphTexture) copies.morphTexture.needsUpdate = true
    copies.boundingSphere = copies.boundingBox = null
  }
}

export function garden(root: Group) {
  const bushes = pin(root, 'The roses Wendy asked for')
  const rng = random(6170), leaves: Sprout[] = [], flowers: Sprout[] = []
  const bloom = [0xffa0ab, 0xffdfc3, 0xff6d79, 0xffc2a2, 0xfff7e7]
  const stems: ((u: number) => void)[] = []

  for (const [index, { at, yaw, half, span }] of bays.entries()) {
    const wall = pin(bushes, 'Sweetbriar · runners', ...at, yaw)
    wall.updateMatrix()
    function shoot(way: P[], start: number, duration: number, clusters: number, heads: number[], inside = false) {
      const curve = new CatmullRomCurve3(way.map(p => new Vector3(...p)))
      const n = 6 * clusters
      const m = new Workshop()
      m.tube(cane, curve.getPoints(n).map(p => p.toArray()), [.0092, .0067, .005, .003], 8)
      const stem = m.batches.get('satin')!.mesh('satin')
      stem.name = 'Briar · growing tip'
      stem.material = skin('leaf')
      wall.add(stem)
      stems.push(u => {
        const t = clamp((u - start) / duration)
        stem.visible = t > 0
        stem.geometry.setDrawRange(0, floor(t * n) * 8 * 6)
      })
      function site(f: number, spin: Euler, size: number, value: Color) {
        const q = new Quaternion().setFromEuler(spin).premultiply(wall.quaternion)
        return { point: curve.getPoint(f).applyMatrix4(wall.matrix), q, scale: size, value, when: start + duration * f }
      }
      for (let j = 0; j < clusters; j++) {
        const f = (j + .24) / clusters
        const twist = (j % 2 ? 1 : -1) * (.45 + 1.91 * rng())
        leaves.push(site(f, new Euler(.49 * rng(), rng() - .4, twist, 'YXZ'),
          .64 + .51 * rng(), new Color().setRGB(.55 + .45 * f, .61 + .39 * rng(), .58 + .42 * rng())))
      }
      for (const f of heads) {
        const tilt = (inside ? pi : 0) + .79 * (2 * rng() - 1)
        const value = new Color(bloom[floor(rng() * bloom.length)])
        flowers.push(site(f, new Euler(-.63 * rng(), tilt, 1.7 * rng(), 'YXZ'), .58 + .58 * rng(), value))
      }
    }

    for (const k of signs) {
      const foot = k * (half + .034), top = index < 2 ? 1.91 : 1.79
      const start = .062 * rng(), radius = index < 2 ? .023 : .084
      const vine = sequence(15, j => {
        const f = j / 14, y = .063 + (top - .063) * f
        const x = foot + radius * sin(2.6 * j + index) - k * (.28 * f ** 6 + .15 * (1 - f) ** 4)
        return [x, y, .102 + .023 * sin(41 * f) + .041 * sin(pi * f)] as P
      })
      shoot(vine, start, .702, 21, [.21, .465, .67, .862, 1])
      // One sucker doubles back over the sill. Its last bloom actually
      // peeps *into* the room, as in Wendy's verse, not out at the boys.
      const inside = (index % 2 ? -1 : 1) === k
      shoot([vine[4], [foot * .66, .72, .156], [foot * .48, .818, .164],
        [foot * .46, .889, .135], [foot * .57, .924, inside ? -.047 : .157]],
      start + .215, .27, 5, [1], inside)
      if (index < 2) continue
      shoot([vine[3], [foot * 1.7, .541, .089], [span * k * .34, .78, .101],
        [span * k * .426, .935, .077], [span * k * .424, 1.22, .104]],
      start + .159, .434, 12, [.52, .89])
    }
  }
  const sprigs = casting('Sweetbriar · toothed leaflets', skin('leaf'), sprig)(bushes, leaves.length)
  const cups = casting('Sweetbriar · calyx and anthers', skin('leaf'), calyx)(bushes, flowers.length)
  const petals = casting('Climbing roses · unfurling petals', skin('petal'), m => corolla(m, false))(bushes, flowers.length)
  const bud = new Workshop()
  corolla(bud, true)
  const folded = bud.batches.get('satin')!.mesh('satin').geometry.attributes
  petals.geometry.morphAttributes = { position: [folded.position], normal: [folded.normal] }
  const open = new Mesh(petals.geometry, petals.material)
  for (const sites of [leaves, flowers]) sites.sort((a, b) => a.when - b.when)
  const spread = growth(sprigs, leaves, true), cup = growth(cups, flowers, false), unfurl = growth(petals, flowers, true, open)
  let previous = -1
  return (amount: number) => {
    if (amount === previous) return
    previous = amount
    bushes.visible = amount > 0
    for (const grow of stems) grow(amount)
    spread(amount)
    cup(amount)
    unfurl(amount)
  }
}

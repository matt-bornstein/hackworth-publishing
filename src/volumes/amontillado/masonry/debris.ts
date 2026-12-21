import {
  Color, DataTexture, DoubleSide, Euler, InstancedMesh, LinearFilter, Matrix4, MeshStandardMaterial,
  PlaneGeometry, Quaternion, Sphere, Vector3,
} from 'three'
import { pi, sequence, tau, Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { clamp } from '../phrasing'
import { cast } from '../relics/carving'
import { plain, type Finishes } from './finishes'
import { cut } from './stone'

const { cos, sin } = Math

// Coarse dust leaves the joint at the instant of bedding. These veils
// catch the torchlight like the stone itself; no additive light in the dark.
function flour(s: Stage) {
  const n = 64, rng = random(767), data = new Uint8Array(n * n * 4)
  for (let i = 0; i < n * n; i++) {
    const x = (i % n + .5) / 32 - 1, y = (Math.floor(i / n) + .5) / 32 - 1
    const curl = sin(18 * x + 3 * cos(6 * y)) * sin(13 * y - 2 * x)
    const body = clamp(1 - x * x - y * y + curl * .083)
    data[4 * i + 1] = 255 * body ** 2 * (.58 + .22 * curl + .19 * rng())
  }
  const mask = new DataTexture(data, n, n)
  mask.magFilter = mask.minFilter = LinearFilter
  mask.needsUpdate = true
  const mat = new MeshStandardMaterial({
    name: 'Lime flour', color: 0xf6e7ca, roughness: 1, alphaMap: mask,
    side: DoubleSide, depthWrite: false, transparent: true,
  })
  const clouds = new InstancedMesh(new PlaneGeometry(), mat, 7)
  clouds.name = 'Lime flour · puff at the joint'
  clouds.receiveShadow = true
  clouds.boundingSphere = new Sphere(new Vector3(0, 1, .3), 1.5)
  s.live.add(clouds)
  const frame = new Matrix4(), size = new Vector3()
  return (x: number, y: number, span: number, u: number) => {
    clouds.visible = u > 0 && u < 1
    mat.opacity = .247 * sin(pi * u)
    for (let i = 0; i < clouds.count; i++) {
      const spread = .06 + u * (.079 + .024 * i)
      frame.makeRotationY(.84 * cos(i * 2)).scale(size.set(spread * 1.46, spread, 1))
      frame.setPosition(x + (.24 * span + u * .073) * sin(i * 1.58),
        y + .027 + (.086 + .055 * sin(i * 1.932)) * u, .179 + (.109 + .05 * sin(i * 4)) * u)
      clouds.setMatrixAt(i, frame)
    }
    clouds.boundingBox = null
    clouds.instanceMatrix.needsUpdate = true
  }
}

function spall() {
  const m = new Workshop()
  const torn: XY[] = [[.008, .005], [.011, .002], [.007, -.003], [.003, -.006],
    [-.006, -.004], [-.011, -.002], [-.01, .004], [-.006, .007]]
  m.mould(plain, [0, 0, 0], [[0, torn, .63],
    [.002, torn.map(([x, z]): XY => [1.09 * x, .96 * z])],
    [.006, torn.map(([x, z]): XY => [.56 * x - .003, z * .72]), .84],
    [.008, torn.map(([x, z]): XY => [.42 * x - .003, z * .41])]])
  return cast(m, plain, 'Spalled edge · limestone')
}

export function debris(s: Stage, finish: Finishes) {
  const puff = flour(s), rng = random(21520)
  const impacts = sequence(23, i => {
    const { centre, span } = cut(i)
    return { x: centre.x, y: centre.y - .081, span, start: i + .802, duration: .198 }
  })
  impacts.splice(22, 0, { x: -.08, y: 1.914, span: .19, start: 22.417, duration: .083 })
  const chips = impacts.flatMap(({ x, y, span, start, duration }) => sequence(9, j => {
    const size = j < 2 ? .74 + .53 * rng() : .19 + .34 * rng()
    return {
      x: x + span * (rng() - .5) * .93, y, start: start + j * .019 * duration, duration: duration * .76,
      drift: (rng() - .5) * .219, travel: .025 + .289 * rng(), twist: tau * rng(),
      scale: new Vector3(size, size * (.42 + rng()), size * (.62 + rng())),
    }
  }))
  const flakes = new InstancedMesh(spall(), finish.stone, chips.length)
  flakes.name = 'Dislodged chips · heel and bed'
  flakes.castShadow = flakes.receiveShadow = true
  flakes.boundingSphere = new Sphere(new Vector3(0, 1, .3), 1.4)
  chips.forEach((_, i) => flakes.setColorAt(i, new Color(0xffeed8).multiplyScalar(.59 + .41 * rng())))
  s.live.add(flakes)
  const m = new Matrix4(), r = new Euler(), p = new Vector3(), q = new Quaternion()
  let previous = -1
  return (progress: number) => {
    if (progress === previous) return
    previous = progress
    const hit = impacts.find(h => progress > h.start && progress < h.start + h.duration)
    if (hit) puff(hit.x, hit.y, hit.span, (progress - hit.start) / hit.duration)
    else puff(0, 0, 0, 0)
    flakes.count = 0
    for (let i = 0; i < chips.length; i++) {
      const c = chips[i], u = clamp((progress - c.start) / c.duration)
      const fall = clamp(u / .82), bounce = sin(pi * clamp((u - .82) / .18))
      const y = c.y * (1 - fall * fall) + .021 * bounce + .002
      p.set(c.x + c.drift * u, y, .177 + c.travel * u)
      q.setFromEuler(r.set(c.twist * (1 - fall), c.twist + 2 * u, 3.7 * (1 - fall)))
      flakes.setMatrixAt(i, m.compose(p, q, c.scale))
      if (u > 0) flakes.count++
    }
    flakes.visible = flakes.count > 0
    flakes.boundingBox = null
    flakes.instanceMatrix.needsUpdate = true
  }
}

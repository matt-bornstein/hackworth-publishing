import {
  Color, IcosahedronGeometry, InstancedMesh, Matrix4, MeshBasicMaterial, MeshPhysicalMaterial,
  type Object3D, type Vector3,
} from 'three'
import { sequence } from '../../../furniture/workshop'
import { ball, lit, random, spark } from '../../../world/workshop'
import { ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { joint } from '../props/bench'
import { strand } from './filament'

export const wicks = {
  wendy: vec(-3.79, .88, -1.96), john: vec(3.79, .88, 1.32), michael: vec(-3.79, .88, -.06),
}
const { sin, cos, PI } = Math

export function smoke(d: Direction, mark: number, source: Object3D | Vector3, wind = .1) {
  const material = new MeshBasicMaterial({ color: 0xcad2e1, transparent: true, depthWrite: false })
  const thread = strand(d.s.live, 'Last curl from the wick', material, 32)
  const birth = d.phase(mark)
  d.after((_p, t) => {
    const age = t - birth
    const u = ease(age, 0, 1.67), lifting = ease(age, .97, 2.31)
    const base = 'isVector3' in source ? source : point(source)
    const breath = hold(age, 0, .32, 1.18, 2.31)
    thread.mesh.visible = breath > .001
    material.opacity = .14 * breath
    thread.shape((v, out) => {
      const h = .01 + .343 * mix(lifting, u, v)
      out.set(wind * h * h * 2.8 + h * .088 * sin(h * 41 - 3 * age), h,
        h * .081 * cos(h * 32 - 5 * age)).add(base)
    }, v => (.0012 + .007 * v) * (1 - .71 * v ** 5))
  })
}

/** A few of the nearer stars, outside the casements. The two interested
 * ones move together towards the house, blink separately, then freeze. */
export function heavens(d: Direction, gather: number, wink: number, still: number) {
  const rng = random(1904)
  const sparks = sequence(37, i => {
    const x = i === 0 ? -.418 : i === 1 ? .612 : 9 * rng() - 4.5
    const y = i < 2 ? 3.37 + .689 * i : 2.41 + 4.88 * rng()
    const root = joint(d.s.live, i < 2 ? 'A winking star' : 'A glassy eye', x, y, -8.77 - rng() * 9.2)
    spark(root, 0, 0, 0, i % 3 ? 0xe4edff : 0xffd18b, i < 2 ? .576 : .218, .59)
    const white = lit(i % 3 ? 0xe9f4ff : 0xffdbaf, 2.4)
    ball(root, white, .008, .009, .008, 0, 0, 0)
    if (i < 2) {
      ball(root, white, .004, .07, .004, 0, 0, 0)
      ball(root, white, .044, .004, .004, 0, 0, 0)
    }
    return { root, x, y }
  })
  d.block((p, t) => {
    const u = d.u(p, gather, wink)
    for (const [i, { root, x, y }] of sparks.entries()) {
      root.position.x = x * (1 - .43 * u)
      root.position.y = y - .251 * u
      const twinkle = i < 2 ? peak(p, wink - .013 + i * .022, wink + i * .022, wink + .011 + i * .022) : 0
      root.scale.setScalar((.91 + .071 * sin(3 * t + i)) * (1 + u * .39) * (1 - .94 * twinkle) *
        (1 - .47 * d.u(p, wink, still)))
    }
  })
}

/** Gold caught between the lines of the hand and the pads, with a short
 * fall of loose particles when Peter turns the palm towards the light. */
export function dust(d: Direction, peter: Performer) {
  const grit = new InstancedMesh(new IcosahedronGeometry(1, 0), new MeshPhysicalMaterial({
    color: 0xeebb64, metalness: .54, roughness: .16, emissive: 0x9d6834, emissiveIntensity: .61,
    iridescence: .62,
  }), 113)
  grit.frustumCulled = false
  grit.name = 'Dust in the palm of his left hand'
  grit.receiveShadow = true
  d.s.live.add(grit)
  const rng = random(159), matrix = new Matrix4()
  const tint = new Color(), at = vec(0, 0, 0)
  const grains = sequence(grit.count, () => [rng(), rng(), rng(), rng()])
  d.after((p, t) => {
    grit.visible = peter.visible
    const wrist = peter.at('handL'), middle = peter.at('f31L')
    const across = peter.at('f21L').sub(peter.at('f51L'))
    const palm = middle.clone().sub(wrist).cross(across).normalize()
    const scatter = d.start === 1 ? hold(p, 3.818, 3.873, 3.959, 4.074) : 0
    for (const [i, [u, v, r, a]] of grains.entries()) {
      at.lerpVectors(wrist, middle, .24 + .806 * u).addScaledVector(across, (v - .5) * .927)
        .addScaledVector(palm, .0114 + .0041 * r)
      const drift = i % 4 ? 0 : scatter
      const f = (r + .871 * t) % 1
      at.x += drift * f * (a - .5) * .26
      at.y -= .37 * f * f * drift
      at.z += .09 * f * drift
      const flash = (.5 + .5 * sin(5.7 * t + 72 * a)) ** 6
      const size = (.00041 + r * .00136) * (1 + flash + .94 * drift) * (1 - drift * (1 - sin(PI * f)))
      matrix.makeRotationX(3 * v + 12 * drift * f).scale(vec(size, size * .81, size * .69)).setPosition(at)
      grit.setMatrixAt(i, matrix)
      grit.setColorAt(i, tint.setScalar(.745 + 6 * flash))
    }
    grit.instanceMatrix.needsUpdate = true
    grit.instanceColor!.needsUpdate = true
  })
}

import {
  Color, DynamicDrawUsage, InstancedMesh, MeshBasicMaterial, Object3D, OctahedronGeometry, type Vector3,
} from 'three'
import { random } from '../../../world/workshop'
import { clamp, ease, hold, mix, ramp, vec } from '../direction'
import { at as word } from '../time'
import { handFrame } from './articles'
import type { Room } from './room'

const { cos, sin, PI } = Math

/** Facets, not camera-facing dots. A flake tumbling in the draught turns
 * edge-on, and disappears behind the knuckles or a sleeve. */
function grains({ d }: Room, name: string, count: number) {
  const cloud = new InstancedMesh(new OctahedronGeometry(1), new MeshBasicMaterial(), count)
  cloud.name = name
  cloud.instanceMatrix.setUsage(DynamicDrawUsage)
  cloud.frustumCulled = false
  d.s.live.add(cloud)
  const grain = new Object3D(), rng = random(2729 + count)
  const scatter = Array.from({ length: count }, (_, i) => {
    const gold = new Color(0xffb54c).lerp(new Color(0xfff6db), rng())
    cloud.setColorAt(i, gold.multiplyScalar(1.28 + rng() * 1.6))
    return { x: rng() - .5, y: rng() - .5, z: rng() - .5, w: rng(), a: 2 * PI * rng() }
  })
  const draw = (i: number, at: Vector3, size: number, turn: number) => {
    grain.position.copy(at)
    grain.scale.set(size, size * .23, size * 1.66)
    grain.rotation.set(turn, turn * .72, scatter[i].a)
    grain.updateMatrix()
    cloud.setMatrixAt(i, grain.matrix)
  }
  return { cloud, scatter, draw }
}

export function splitLaugh(r: Room, split: number, skip: number, fall: number) {
  const { d, peter } = r
  const { cloud, scatter, draw } = grains(r, 'One laugh · a thousand pieces', 1000)
  d.after((p, t) => {
    cloud.visible = p >= split && p < 61 || p >= 62 && p < 64.995
    if (!cloud.visible) return
    const origin = peter.grip('left').lerp(peter.grip('right'), .5)
    const scene = ease(p, split, skip)
    const end = ease(p, fall, 64.983)
    cloud.count = p < 61 ? scatter.length : p < 63 ? 2 : 1
    for (let i = 0; i < cloud.count; i++) {
      const { x, y, z, w, a } = scatter[i]
      if (p < 61) {
        const u = clamp(scene * (1.4 - w * .3))
        const hop = Math.abs(sin((u * 1.4 + 3.4 * ease(p, skip, 60.96)) * PI + a))
        const at = origin.clone().lerp(vec(-2.63, .95, -.46), u)
        at.addScaledVector(vec(x * 1.52, y * .41 + .21 * hop, z * .55), u)
        draw(i, at, .0021 * w * hold(p, split, split + .037, 60.8 + .12 * w, 61), a + t)
      } else {
        const at = peter.at(i ? 'f23L' : 'f23R')
        at.y += .026 - end * .61
        draw(i, at, .008 * (1 - end) * (i ? hold(p, 62.32, 62.57, 62.85, 63) : ease(p, 62, 62.44)), a + t)
      }
    }
    cloud.instanceMatrix.needsUpdate = true
  })
}

// One breath per child. Leave a little time for the air to cross the
// room, and let the slowest pieces settle into the cloth after the first.
export const puffs = [word(3, 165, 'blew'), word(3, 165, 'each'), word(3, 165, 'with the most')]
export function dust(r: Room) {
  const { d, peter, michael, wendy, john } = r
  if (d.start >= 177) return
  const portion = 114
  const { cloud, scatter, draw } = grains(r, 'Gold on Peter’s palm', 3 * portion)
  d.after((p, t) => {
    cloud.visible = p < 167.6 && peter.visible
    if (!cloud.visible) return
    const origin = peter.grip('left')
    const { palm, forward, across } = handFrame(peter, 'left')
    const shoulders = [wendy, michael, john].map(a => a.at('neck'))
    for (let i = 0; i < scatter.length; i++) {
      const { x, y, z, w, a } = scatter[i]
      const k = Math.floor(i / portion)
      const start = puffs[k] + .008 * w
      const u = ramp(p, start, start + .031 + .012 * w), flight = sin(PI * u)
      const at = origin.clone().addScaledVector(palm, -.012 + .005 * y)
        .addScaledVector(forward, x * .052 - .008).addScaledVector(across, z * .041)
      const radius = (.00078 + .00086 * w) * (1 + 1.85 * flight + .46 * u)
      if (u > 0) {
        // Carry a frozen wake, not a rubber band back to the next breath.
        const target = shoulders[k]
        const toward = target.clone().sub(vec(0, 1.57, .16)).setY(0).normalize()
        const lip = vec(0, 1.56, .16).addScaledVector(toward, .26)
        at.lerp(lip, ease(u, 0, .62)).lerp(target, u)
        at.x += x * (.36 * flight + u * .29) + .054 * flight * sin(13 * u + a)
        at.y += y * u * .38 + flight * (.26 + y * .33) - .15 * u * u
        at.z += z * (.39 * flight + u * .24) + .062 * flight * cos(11 * u + a)
      }
      draw(i, at, radius * (1 - ease(p, 166 + w * .34, 167.3 + w * .3)), a + t * (1.4 + w) + u * 18)
    }
    cloud.instanceMatrix.needsUpdate = true
  })
}

export function warning(r: Room, gust: number, call: number) {
  const { d } = r
  const { cloud, scatter, draw } = grains(r, 'The little stars blow in', 176)
  const moon = d.s.lightAt(-.34, 2.62, -6.05, 0xb9d8ff, 0, 7.6)
  moon.name = 'The smallest star · light through the open casement'
  d.after((p, t) => {
    const flash = hold(p, call - .12, call, 189.62, 190.1)
    moon.intensity = ease(p, gust, gust + .132) * (3.2 + 5.4 * flash)
    cloud.visible = p < 190.92
    if (!cloud.visible) return
    for (let i = 0; i < scatter.length; i++) {
      const { x, y, z, w, a } = scatter[i]
      const u = d.u(p, gust + w * .105, 190.43 + .49 * w)
      const spin = a + 5 * u
      const wind = sin(PI * u)
      const at = vec(1.8 * x + .2 * cos(spin) * wind, 2 + 1.65 * y + .24 * sin(spin) * wind,
        mix(-6.2 + z, -.12 + z * 3, u))
      const size = .001 + .003 * w
      if (!i) at.copy(moon.position)
      draw(i, at, i ? size * wind : .024 + .092 * flash, a + t + 3 * u)
    }
    cloud.instanceMatrix.needsUpdate = true
  })
}

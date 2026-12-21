import * as T from 'three'
import { Growth, plant, radial, turn } from '../../../world/botany/growth'
import type { Stage } from '../../../world/stage'
import { mesh, surface } from '../../../world/workshop'
import { stock } from '../materials'
import { beach, ground, trail, trees, vent, type Site, type Tenant } from './layout'
import { grain } from './woodcraft'

const { abs, cos, hypot, max, sin } = Math
const { smoothstep } = T.MathUtils

// A single bed, not a strip of path floating over another surface. Mix all
// five channels of the two scans *before* the island stock applies water
// and the workshop adds close-up relief. The coarse weights live on the
// terrain; at the margins the actual cavities break the edge of each patch.
function humus(s: Stage, shore: boolean) {
  const bed = stock('earth', 0xffffff, 2.11, shore ? .52 : .26).clone()
  const verge = shore ? stock('sand', 0xffffff, 3.94) : stock('moss')
  const snow = shore ? surface('snow') as T.MeshStandardMaterial : undefined
  bed.vertexColors = true
  const island = bed.onBeforeCompile.bind(bed)
  bed.customProgramCacheKey = () => shore ? 'Neverwood:frost' : 'Neverwood:sward'
  bed.onBeforeCompile = (shader, renderer) => {
    island(shader, renderer)
    Object.assign(shader.uniforms, {
      bankDye: { value: verge.map }, bankTooth: { value: verge.roughnessMap }, bankGrain: { value: verge.normalMap },
    })
    if (snow) Object.assign(shader.uniforms, {
      iceDye: { value: snow.map }, iceTooth: { value: snow.roughnessMap }, iceGrain: { value: snow.normalMap },
    })
    shader.vertexShader = 'attribute vec2 bedMix;\nvarying vec2 vBed;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvBed = bedMix;')
    shader.fragmentShader = `
      varying vec2 vBed;
      uniform sampler2D bankDye, bankTooth, bankGrain;
      ${shore ? 'uniform sampler2D iceDye, iceTooth, iceGrain;' : ''}
    ` + shader.fragmentShader.replace('float panWater =', /* glsl */`
      vec2 bank = vMapUv * ${shore ? '(.53553)' : '2.11'};
      vec2 barkArm = texture2D(bankTooth,bank).rg;
      float shelter = .36*(panArm.r-barkArm.r) + .55*(panRun-.5);
      float turf = smoothstep(.19,.81,vBed.x + shelter);
      panBody = mix(panBody,texture2D(bankDye,bank).rgb,turf);
      panGrain = mix(panGrain,texture2D(bankGrain,bank).rgb*2.-1.,turf);
      panArm = mix(panArm,barkArm,turf);
      ${shore ? `
        vec2 screenIce = vMapUv * .5275;
        float ice = smoothstep(.12,.47,vBed.y + .42*(panPool-.5) - .55*(1.-panArm.r));
        panBody = mix(panBody,texture2D(iceDye,screenIce).rgb * vec3(1.14,1.21,1.32),ice);
        panGrain = mix(panGrain,texture2D(iceGrain,screenIce).rgb*2.-1.,ice);
        panArm = mix(panArm,texture2D(iceTooth,screenIce).rg,ice);
      ` : ''}
      float panWater =`)
  }
  // Extra uniform textures are not properties of the material.
  s.cleanup.push(() => {
    for (const m of [verge, snow]) {
      m?.map?.dispose()
      m?.roughnessMap?.dispose()
      m?.normalMap?.dispose()
    }
  })
  return bed
}

type Opening = Pick<typeof vent, 'radius' | 'x' | 'z'>

// Cut right through the soil, then roll a ring of earth from the lip into
// the surrounding turf. This also seals the corners of the grid cutout.
function lip(parent: T.Group, { x, z, radius }: Opening) {
  const g = new Growth()
  const section = [[-.053, -.006], [0, 0], [.011, .026], [.019, .086], [.009, .203], [-.009, .255]]
  section.forEach(([h, w], j) => {
    for (let i = 0; i <= 96; i++) {
      const a = -turn * i / 96
      const lumps = sin(19 * a) * cos(7 * a + j) + .36 * sin(36 * a)
      const p = radial(a, radius + w, h + (j > 1 ? .004 * lumps : 0))
      g.point(p, 0xfdf0c1, .38 + .13 * j + .097 * lumps, x + p.x, -z - p.z)
    }
    if (j) g.row(97, true)
  })
  const rim = plant(parent, g.finish('Mould · turned through the opening'), grain(radius < .2 ? 'earth' : 'moss'))
  rim.position.set(x, 0, z)
}

// Concentrate samples where feet and roots meet. Beyond the walk, spread
// the grid out across the whole island instead of ending in a vertical cut.
function axis(end: number, aloft: boolean) {
  const n = aloft ? end : end * 8
  const ticks = Array.from({ length: n * 2 + 1 }, (_, i) => (i - n) * end / n)
  for (let i = 1; i <= 48; i++) {
    const d = end + i * .145 + .023 * i ** 2
    ticks.unshift(-d)
    ticks.push(d)
  }
  return ticks
}

export function soil(s: Stage, site: Site, tenants: Tenant[]) {
  const aloft = site === 'canopy', shore = site === 'shore'
  const holes: Opening[] = tenants.map(id => trees[id])
  if (site === 'glade') holes.push(vent)
  for (const hole of holes) lip(s.fixed, hole)

  const u = axis(20, aloft), v = axis(17, aloft), stride = u.length
  const cells = new Int32Array(stride * v.length).fill(-1)
  const vertices: number[] = [], faces: number[] = [], uv: number[] = [], tint: number[] = [], mix: number[] = []
  function point(i: number, j: number) {
    const k = i + j * stride
    if (cells[k] !== -1) return cells[k]
    const x = u[i], z = v[j], y = ground(site, x, z)
    const wear = trail(site, x, z)
    const ripple = .4 * sin(x + .83 * z) + .31 * cos(2.14 * x - .91 * z) + .15 * sin(7.88 * z + 5.36 * x)
    const open = smoothstep(hypot(x, z), 2.66, 6.4)
    const moss = .88 * smoothstep(wear + ripple * .45, .16, 1.46) + .17 * ripple
    const edge = x - beach(z)
    const blend = shore ? smoothstep(edge + ripple, -4.08, -1.8)
      : max(moss, site === 'glade' ? .91 - .76 * open : .11)
    const frost = shore ? (1 - smoothstep(edge, -1.78, -.46)) * (.83 + .27 * ripple) : 0
    const gain = 1.14 + .24 * ripple + .04 * cos(x * 11.7 + z * 9.1)
    const shade = shore ? 1 : 1 - .28 * max(0, blend)
    tint.push(gain * shade, gain, gain * (shore ? 1 : .94))
    mix.push(blend, frost)
    uv.push(x, -z)
    vertices.push(x, aloft ? y - 18 : y, z)
    return cells[k] = vertices.length / 3 - 1
  }
  for (let j = 1; j < v.length; j++) for (let i = 1; i < u.length; i++) {
    const x = (u[i - 1] + u[i]) / 2, z = (v[j - 1] + v[j]) / 2
    if (abs(x) < 7 && abs(z) < 11 && holes.some(h => (x - h.x) ** 2 + (z - h.z) ** 2 < (h.radius + .099) ** 2)) continue
    const a = point(i - 1, j - 1), b = point(i, j - 1), c = point(i - 1, j), d = point(i, j)
    faces.push(a, c, b, c, d, b)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(tint, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setAttribute('bedMix', new T.Float32BufferAttribute(mix, 2))
  g.setIndex(faces)
  g.computeVertexNormals()
  mesh(s.fixed, g, humus(s, shore), 0, 0, 0).name =
    shore ? 'A light fall obliterates the footprints' : 'Earth under moss · the paths of the island'
}

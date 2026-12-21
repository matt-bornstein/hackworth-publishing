import {
  BufferGeometry, DataTexture, Float32BufferAttribute, LinearFilter, LinearMipmapLinearFilter,
  Mesh, MeshPhysicalMaterial, Object3D, RepeatWrapping, RGFormat, SRGBColorSpace, Vector2,
  type Group, type MeshStandardMaterial,
} from 'three'
import { paint } from '../../../furniture/finishes'
import { Workshop, tau, type P } from '../../../furniture/workshop'
import { group, material, put, random } from '../../../world/workshop'

const { abs, cos, max, min, sin } = Math
export const clamp = (v: number) => min(1, max(0, v))
export const centre: P = [0, 0, 0]
export const ink = (hex: number) => paint('satin', hex)

export function mount(parent: Object3D, name: string, y = 0) {
  const root = group(parent, 0, y)
  root.name = name
  return root
}

export function mark(parent: Object3D, name: string, ...at: P) {
  const point = put(parent, new Object3D(), ...at)
  point.name = name
  return point
}

// Draw the chasing, stitching, etc. in millimetres. The workshop's neutral
// paint channel preserves all the colours in one indexed draw per finish.
// Keep linear colour at full precision on the very dark varnish and char.
const patterns = new WeakMap<MeshStandardMaterial, Map<string, BufferGeometry>>()
export function piece(parent: Group, name: string, finish: MeshStandardMaterial, draw: (m: Workshop) => void) {
  let cache = patterns.get(finish)
  if (!cache) patterns.set(finish, cache = new Map())
  let g = cache.get(name)
  if (!g) {
    const m = new Workshop()
    draw(m)
    const b = m.batches.get('satin')!
    g = new BufferGeometry()
    g.name = name
    for (const data of [b.xyz, b.uv]) for (let i = 0; i < data.length; i++) data[i] *= .001
    g.setAttribute('position', new Float32BufferAttribute(b.xyz, 3))
    g.setAttribute('normal', new Float32BufferAttribute(b.normal, 3))
    g.setAttribute('uv', new Float32BufferAttribute(b.uv, 2))
    g.setAttribute('color', new Float32BufferAttribute(b.color, 3))
    g.setIndex(b.indices)
    cache.set(name, g)
  }
  const mesh = new Mesh(g, finish)
  mesh.name = name
  mesh.castShadow = !finish.transparent
  mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

// Size is the repeat in metres. Metal gets the workshop's additional close
// brushing as well. Transparent skins bypass that pass, so the vitreous
// cords and bubbles have their own optical distortion here.
const finishes = {
  wood:    { name: 'Fruitwood · oil-rubbed timber', size: .17, rough: .54, metal: 0, relief: .64 },
  leather: { name: 'Cordovan · tooled hide', size: .084, rough: .66, metal: 0, relief: .86 },
  steel:   { name: 'Honed steel · whetstone tracks', size: .138, rough: .32, metal: .84, relief: .42 },
  bronze:  { name: 'Fire gilt · dark chased grounds', size: .087, rough: .41, metal: .81, relief: .66 },
  linen:   { name: 'Tow · woven flax', size: .052, rough: .91, metal: 0, relief: .91 },
  coals:   { name: 'Crazed pitch · clinker', size: .068, rough: .94, metal: 0, relief: 1.03 },
  wax:     { name: 'Colophony · congealed runs', size: .051, rough: .48, metal: 0, relief: .67 },
  crumbs:  { name: 'Pores · inclusions and dry flecks', size: .044, rough: .95, metal: 0, relief: 1.12 },
  glass:   { name: 'Gather · drawn striae', size: .151, rough: .16, metal: 0, relief: .38 },
}
type Stock = keyof typeof finishes
const n = 256
const tile = (x: number, y: number) => (x & 255) + n * (y & 255)
const byte = (v: number) => Math.round(255 * clamp(v))
const plates = new Map<Stock, Uint8Array[]>()

// Periodic fields at the scale of a hand, with correlated pigment, normal
// and roughness. Only the small CPU plates survive a visit.
function engrave(kind: Stock) {
  const saved = plates.get(kind)
  if (saved) return saved
  const rand = random(1778)
  const albedo = new Uint8Array(n*n*4), arm = new Uint8Array(n*n*4)
  const heights = new Float32Array(n*n), normals = new Uint8Array(n*n*2)
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = tile(i,j), u = i*tau/n, v = j*tau/n
    const grit = rand() - .5
    const cloud = .54*sin(4*u + 2*cos(v) + sin(3*v)) * cos(3*v + u) + .28*sin(7*u - 9*v)
    const spot = cos(21*u + 4*cloud) * sin(19*v - 3*cloud)
    const pits = max(0, (1.5*grit + .37*spot + .2*cloud - .65)*2.9)
    const grain = sin(97*v + 4*cloud + .4*spot) * sin(6*u + 43*v)
    let depth = .067*grit + .12*spot - .33*pits
    let stain = .075*cloud + .11*grit - .28*pits
    let rough = .75 + .14*cloud + .12*grit + .31*pits
    let oxide = 0
    switch (kind) {
      case 'wood': {
        const ring = (.5 + .5*sin(24*v + 4*cloud + cos(7*v + u)))**7
        const pores = max(0, grain + .3*grit - .52)
        depth += .086*grain - .12*ring - .3*pores
        stain += .116*grain - .188*ring - .46*pores
        rough += .19*pores
        break
      }
      case 'steel':
      case 'bronze': {
        const scratch = max(0, sin(42*v + 1.8*cos(u) + .17*cloud) - .966)*23*max(0, cloud + .27)
        const hammer = kind === 'steel' ? .031 : .21
        oxide = clamp(1.7*cloud + .74*spot + .3*grit - .79)
        depth = hammer*spot + .055*grain - .23*scratch - .274*pits + .024*grit
        stain += .06*grain - .16*oxide - .135*scratch
        rough += .14*grain + .35*oxide - .31*scratch
        break
      }
      case 'linen': {
        const warp = cos(45*u + .36*sin(3*v)), weft = cos(51*v + .28*cos(4*u))
        const twill = .5 + .46*sin(15*u + 17*v)
        depth += .27*(warp*twill + weft*(1-twill)) + .08*grain
        stain += depth*.41
        break
      }
      case 'leather':
      case 'coals': {
        const fracture = clamp(1 - 8*abs(sin(11*u + 2*cloud + .47*spot) + .76*cos(16*v - 3*cloud) + .14*grit))
        const crack = fracture*(kind === 'coals' ? 1 : .37)
        depth += .093*grain - .77*crack
        stain += .07*spot - .52*crack
        rough += .22*crack
        break
      }
      case 'wax':
      case 'glass': {
        const stria = sin(17*v + 1.3*cos(2*u) + .9*cloud)
        const bloom = max(0, .7*cloud + .36*spot - .26)
        const glass = kind === 'glass'
        depth = .053*stria + .09*cloud + .008*grit - (glass ? .14 : .65)*pits
        stain = .042*cloud - .15*pits + .018*stria
        rough = .51 + .16*cloud + .1*grit + .58*bloom + .58*pits
        break
      }
      case 'crumbs':
        depth += .21*grit + .1*grain
        stain += .18*grit + .072*spot
        break
    }
    heights[k] = depth
    albedo[4*k] = byte(.933 + stain)
    albedo[4*k+1] = byte(.927 + stain - .14*oxide)
    albedo[4*k+2] = byte(.921 + stain - .22*oxide)
    arm[4*k] = byte(1 + .45*min(0, depth))
    arm[4*k+1] = byte(rough)
    arm[4*k+2] = byte(1 - .76*oxide)
    arm[4*k+3] = albedo[4*k+3] = 255
  }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = heights[tile(i-1,j)] - heights[tile(i+1,j)]
    const y = heights[tile(i,j-1)] - heights[tile(i,j+1)]
    const scale = .5 / Math.hypot(x,y,1), k = 2*tile(i,j)
    normals[k] = byte(.5 + scale*x)
    normals[k+1] = byte(.5 + scale*y)
  }
  const sheets = [albedo, normals, arm]
  plates.set(kind, sheets)
  return sheets
}

export function coat(kind: Stock) {
  return material(`Amontillado · hand props · ${kind}`, () => {
    const { name, size, rough, metal, relief } = finishes[kind]
    const [map, normalMap, arm] = engrave(kind).map((data,i) => {
      const tex = new DataTexture(data, n, n, i === 1 ? RGFormat : undefined)
      tex.name = `${name} · ${['pigment','normal','wear'][i]}`
      if (!i) tex.colorSpace = SRGBColorSpace
      tex.wrapS = tex.wrapT = RepeatWrapping
      tex.anisotropy = 8
      tex.minFilter = LinearMipmapLinearFilter
      tex.magFilter = LinearFilter
      tex.generateMipmaps = tex.needsUpdate = true
      tex.repeat.setScalar(1/size)
      return tex
    })
    const m = new MeshPhysicalMaterial({
      name, vertexColors: true, map, normalMap, normalScale: new Vector2(relief,relief),
      aoMap: arm, roughnessMap: arm, roughness: rough, metalness: metal, metalnessMap: metal ? arm : null,
      clearcoat: kind === 'wax' ? .43 : kind === 'wood' ? .18 : 0, clearcoatRoughness: .29,
    })
    return m
  }) as MeshPhysicalMaterial
}

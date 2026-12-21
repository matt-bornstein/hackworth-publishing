import { Group, type MeshPhysicalMaterial, type Object3D } from 'three'
import type { Paint } from '../../../furniture/finishes'
import { sequence, type P, type Workshop } from '../../../furniture/workshop'
import { material } from '../../../world/workshop'
import { coat, ink, piece } from '../../amontillado/objects/bench'
import { refract } from '../../amontillado/objects/glass'

export { centre, clamp, ink, mark } from '../../amontillado/objects/bench'

// Condense the workshop's palette into one indexed draw per treatment on
// each joint. The scans on the sets are much too large-grained for a nib,
// a rolled thread or a silver coin; use the still-life bench's mm plates.
const grounds = {
  steel: 'steel', brass: 'bronze', oak: 'wood', hide: 'leather', cloth: 'linen',
  satin: 'linen', tar: 'linen', enamel: 'wax', wax: 'wax', paper: 'linen',
  pearl: 'glass', glass: 'glass', slate: 'crumbs', leaf: 'linen',
} as const
type Finish = keyof typeof grounds

function finish(stock: Finish) {
  return material(`peter-pan:prop:${stock}`, () => {
    const m = coat(grounds[stock]).clone()
    m.name = `Barrie · ${stock}`
    switch (stock) {
      case 'oak':
        m.name = 'Quartersawn oak · oil and pumice'
        m.clearcoat = .27
        break
      case 'cloth':
        m.name = 'Woven flax · raised seams'
        break
      case 'paper':
        m.name = 'Laid paper · rag fibres'
        m.normalScale.setScalar(.15)
        m.roughness = .83
        break
      case 'satin':
        m.name = 'Silk satin · woven faille'
        m.sheen = .59
        m.sheenColor.setHex(0x918ca4)
        m.sheenRoughness = .41
        m.normalScale.setScalar(.44)
        m.roughness = .54
        break
      case 'tar':
        m.name = 'Tarred linen · woven canvas under oil'
        m.clearcoat = .68
        m.clearcoatRoughness = .35
        m.roughness = .63
        break
      case 'enamel':
        m.clearcoat = .86
        m.clearcoatRoughness = .087
        m.roughness = .28
        m.normalScale.setScalar(.23)
        break
      case 'leaf':
        m.name = 'plant-veins'
        m.roughness = .64
        m.normalScale.setScalar(.29)
        break
      case 'pearl':
        m.name = 'Shell · iridescent nacre'
        m.iridescence = .51
        m.iridescenceIOR = 1.38
        m.clearcoat = .4
        m.roughness = .32
        break
      case 'glass':
        m.transparent = true
        m.depthWrite = false
        m.opacity = .19
        m.envMapIntensity = 1.31
        refract(m)
        break
    }
    return m
  }) as MeshPhysicalMaterial
}

export const gold = ink(0xeac578), brass = ink(0xb28244), bronze = ink(0x63402a)
export const silver = ink(0xdad9d0), iron = ink(0x475361), blue = ink(0x28374b)
export const ivory = ink(0xf2e6cd), oak = ink(0x965025), flax = ink(0xc4a178)
export const ebony = ink(0x291c1b), inkBlue = ink(0x224369), chalk = ink(0xe4e5d9)

/** Sockets and articulation in metres. Everything inside a drawing is in mm. */
export function joint(parent: Object3D, name: string, x = 0, y = 0, z = 0) {
  const pivot = new Group()
  pivot.name = name
  pivot.position.set(x, y, z)
  parent.add(pivot)
  return pivot
}

export function work(parent: Group, name: string, stock: Finish, draw: (m: Workshop) => void) {
  return piece(parent, name, finish(stock), draw)
}

// Needle enters twice per stitch. Give each return its own pair of buried
// ends, so the raised thread casts tiny broken shadows along the hem.
export function stitches(m: Workshop, thread: Paint, count: number, r: number,
  path: (t: number, lift: number) => P) {
  const arch = [-.67, .54, .81, .54, -.67]
  for (let i = 0; i < count; i++) {
    m.tube(thread, sequence(5, j => path((i + .21*j)/count, r * arch[j])), r, 5)
  }
}

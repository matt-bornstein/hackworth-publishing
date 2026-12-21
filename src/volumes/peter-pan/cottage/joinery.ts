import { DoubleSide, InstancedMesh, MathUtils, MeshPhysicalMaterial, type Group, type MeshStandardMaterial, type Object3D } from 'three'
import { paint, type Paint } from '../../../furniture/finishes'
import { Workshop, pi, sequence, tau, type P } from '../../../furniture/workshop'
import { group, material } from '../../../world/workshop'
import { coat } from '../../amontillado/objects/bench'
import { stock } from '../materials'

export const pins = { furniture: .2, wood: .3, frame: .46, walls: .74, door: .82, roof: 1 } as const
export const zero: P = [0, 0, 0]
export const clamp = (u: number) => MathUtils.clamp(u, 0, 1)
export const ease = MathUtils.smoothstep

export function pin(parent: Object3D, name: string, x = 0, y = 0, z = 0, yaw = 0) {
  const node = group(parent, x, y, z, yaw)
  node.name = name
  return node
}

export const dye = (hex: number) => paint('satin', hex)
export const iron = paint('metal', 0x514536), brass = paint('metal', 0xd49b4c)
export const straw = paint('batiste', 0xd59853), flax = paint('batiste', 0xffdea5)
export const sap = paint('lacquer', 0xe42112)
export const heartwood = dye(0xf5bc86), osier = dye(0xf19d62)

// The scan is the *unpeeled* bark, stained through with scarlet sap.
// Bring up the value under the stain, retaining the knots and dark checks.
export function skin(kind: 'plank' | 'bark' | 'moss' | 'earth' | 'leaf' | 'petal' | 'sap') {
  return material(`Wendy · ${kind}`, () => {
    if (kind === 'sap') {
      const m = coat('wax').clone()
      m.name = 'Wet lacquer · beads of sap'
      m.clearcoat = .96
      m.clearcoatRoughness = .092
      m.roughness = .245
      return m
    }
    if (kind === 'leaf' || kind === 'petal') {
      const rose = kind === 'petal'
      return new MeshPhysicalMaterial({
        name: 'plant-veins', vertexColors: true, side: DoubleSide,
        roughness: rose ? .73 : .58, clearcoat: rose ? .025 : .18, clearcoatRoughness: .36,
        sheen: rose ? .49 : .055, sheenColor: rose ? 0xffaf92 : 0xf0df62, sheenRoughness: .65,
      })
    }
    const m = stock(kind, 0xffffff, { plank: .81, bark: .48, moss: .93, earth: .59 }[kind],
      { plank: .11, bark: .48, moss: .33, earth: .76 }[kind]).clone()
    m.vertexColors = true
    if (kind === 'bark') m.color.setRGB(3.86, 3.15, 2.97)
    if (kind === 'plank') m.color.setRGB(1.7, 1.91, 2.08)
    if (kind === 'moss') m.color.setRGB(1.86, 2.16, 1.78)
    return m
  }) as MeshStandardMaterial
}

// Metre UVs on the scanned faces; Poe's finer-scale plates on the lashings,
// wire and cut hide. Only separate the draws where the actual finish changes.
export function carve(parent: Group, name: string, substrate: MeshStandardMaterial, draw: (m: Workshop) => void) {
  const m = new Workshop()
  draw(m)
  for (const [finish, b] of m.batches) {
    const part = b.mesh('satin')
    part.material = finish === 'metal' ? coat('bronze') : finish === 'lacquer' ? skin('sap')
      : finish === 'batiste' ? coat('linen') : substrate
    part.name = finish === 'satin' ? name : `${name} · ${part.material.name}`
    parent.add(part)
  }
}

export function casting(name: string, finish: MeshStandardMaterial, draw: (m: Workshop) => void) {
  const m = new Workshop()
  draw(m)
  const pattern = m.batches.get('satin')!.mesh('satin').geometry
  pattern.name = name
  return (parent: Group, count: number) => {
    const copies = new InstancedMesh(pattern, finish, count)
    copies.name = name
    copies.castShadow = copies.receiveShadow = true
    parent.add(copies)
    return copies
  }
}

// Split-withy clove hitch. The two ends cross under the last turn.
export function bind(m: Workshop, at: P, r: number, spin: P = zero, turns = 4, cord: Paint = flax) {
  const gauge = Math.min(.0046, r * .132)
  m.at(at, spin, () => {
    m.tube(cord, sequence(24 * turns + 1, i => {
      const t = i / 24, a = t * tau
      return [r * Math.sin(a), (t - turns / 2) * 2 * gauge, r * Math.cos(a)]
    }), gauge, 8, 0, false, .023)
    for (const k of [-1, 1]) m.tube(cord, [
      [-k * r * .7, -gauge * turns, r * .48], [-k * r * .31, -gauge * turns, r + gauge],
      [k * r * .25, gauge * (turns - 1), r + 2 * gauge], [k * r * .4, gauge * turns, r * .72],
      [k * r * .84, -r, r * .79],
    ], [gauge, gauge, gauge * .71], 7, 14)
  })
}

// A small split nail rather than an unbroken row of upholstery dots.
export function tack(m: Workshop, at: P, radius = .007, spin: P = [pi / 2, 0, 0]) {
  m.at(at, spin, () => {
    m.turn(brass, zero, [[0, radius], [radius * .37, radius * .93], [radius * .58, radius * .78]], 12)
    m.rod(iron, [-radius * .62, radius * .55, 0], [radius * .62, radius * .55, 0], radius * .088, radius * .088, 5)
  })
}

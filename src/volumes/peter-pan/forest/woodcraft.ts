import * as T from 'three'
import { paint, type Paint } from '../../../furniture/finishes'
import { Workshop, type P } from '../../../furniture/workshop'
import { plant, pose } from '../../../world/botany/growth'
import { material } from '../../../world/workshop'
import { stock, type Stock } from '../materials'

export const origin: P = [0, 0, 0]
export const willow = paint('veneer', 0xf1d597)
export const wood = paint('veneer')
export const rind = paint('bindings')
export const moss = paint('satin')
export const stone = paint('alabaster')
export const fibre = paint('batiste', 0xe0c893)
export const amber = paint('filament', 0xffc566)
export const skin = (dye: number) => paint('enamel', dye)
export const milk = (dye: number) => paint('lacquer', dye)

// The workshop, the botanical sweeps and the rock faces use the very same
// scans. Keep the unpainted stock shared by other departments untouched.
export function grain(kind: Stock, metres = 1, wet = .17) {
  return material(`Neverwood:${kind}:${metres}:${wet}`, () => {
    const m = stock(kind, 0xffffff, metres, wet).clone()
    m.vertexColors = true
    return m
  })
}

function finish(id: Paint['finish']) {
  switch (id) {
    case 'veneer': return grain('timber', 1.17)
    case 'bindings': return grain('bark')
    case 'satin': return grain('moss', .73, .46)
    case 'alabaster': return grain('slate', 1.82, .47)
    case 'batiste': return grain('linen', .29)
    case 'filament': return material('Neverwood:glow', () => new T.MeshBasicMaterial({
      name: 'Seed light', vertexColors: true, side: T.DoubleSide,
    }))
    case 'enamel': return material('Neverwood:wax', () => new T.MeshPhysicalMaterial({
      name: 'Waxy skin', vertexColors: true, roughness: .49, clearcoat: .29, clearcoatRoughness: .25,
    }))
    case 'lacquer': return material('Neverwood:petal', () => new T.MeshPhysicalMaterial({
      name: 'Translucent veil', vertexColors: true, side: T.DoubleSide, roughness: .72,
      sheen: .25, sheenColor: 0xffdfb1, sheenRoughness: .66,
    }))
    default: throw new Error(`Unknown woodland material: ${id}`)
  }
}

export function frame(x: number, y: number, z: number, angle = 0, size = 1) {
  return pose(new T.Vector3(x, y, z), angle, 0, size)
}

/** One indexed mesh per finish, instanced in the frame of the bough or
 * moving prop. Keep even the small pieces in their own culling group. */
export function make(parent: T.Object3D, name: string, build: (m: Workshop) => void, copies?: T.Matrix4[]) {
  if (copies?.length === 0) return
  const drawing = new Workshop()
  build(drawing)
  for (const [id, b] of drawing.batches) {
    const shape = new T.BufferGeometry()
    shape.name = name
    shape.setAttribute('position', new T.Float32BufferAttribute(b.xyz, 3))
    shape.setAttribute('normal', new T.Float32BufferAttribute(b.normal, 3))
    shape.setAttribute('uv', new T.Float32BufferAttribute(b.uv, 2))
    shape.setAttribute('color', new T.Float32BufferAttribute(b.color, 3))
    shape.setIndex(b.indices)
    const set = plant(parent, shape, finish(id), copies?.length, id !== 'filament')
    copies?.forEach((m, i) => set.setMatrixAt(i, m))
  }
}

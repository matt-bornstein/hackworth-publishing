import {
  Color, DoubleSide, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial,
  RepeatWrapping, Vector3, type Object3D,
} from 'three'
import { paint, type Paint } from '../../../furniture/finishes'
import { tau, type P } from '../../../furniture/workshop'
import { Detail } from '../../../world/boroughs/detail'
import { canvasMap, group, material, random } from '../../../world/workshop'

export const origin: P = [0, 0, 0]
export const oak = paint('veneer', 0xae7b50), ash = paint('veneer', 0xe4bd83)
export const sepia = paint('satin', 0x65432e), cream = paint('satin', 0xffefce)
export const chalk = paint('alabaster', 0xffe8ba), granite = paint('alabaster', 0xabaa99)
export const iron = paint('metal', 0x665342), brass = paint('metal', 0xe7aa55)
export const flax = paint('batiste', 0xfff4dd), rose = paint('batiste', 0xd95349)
export const sage = paint('veneer', 0x729388), lake = paint('veneer', 0x59777c)
export const honey = paint('filament', 0xffb94d)

/** A book of little dry-brush prints. The broad blooms and the tapered pen
 * scratches are printed across the seam; surfaceDetail adds the fine grain.
 * The bole uses the long dimension of the brush along the cambium. */
type Stock = 'bark' | 'sand' | 'stone' | 'enamel' | 'timber' | 'woven'
export function wash(stock: Stock) {
  return material(`Rabbit · ${stock}`, () => {
    const grain = stock === 'bark' || stock === 'timber'
    const linen = stock === 'woven'
    const rng = random(63109 + stock.length)
    const map = canvasMap(768, 768, c => {
      c.fillStyle = '#fffdfa'
      c.fillRect(0, 0, 768, 768)
      c.lineCap = 'round'
      const mark = (width: number, height: number, stroke: () => void) => {
        const x = 768 * rng(), y = 768 * rng()
        for (const a of [x, x < width ? x + 768 : x - 768]) {
          if (a < -width || a > 768 + width) continue
          for (const b of [y, y < height ? y + 768 : y - 768]) {
            if (b < -height || b > 768 + height) continue
            c.save()
            c.translate(a, b)
            if (stock === 'timber') c.rotate(Math.PI / 2)
            stroke()
            c.restore()
          }
        }
      }
      for (let j = 0; j < 900; j++) {
        const r = 2 + 56 * rng() ** 3, angle = rng() * tau
        const pigment = ['#b2876811', '#a8aa770f', '#776b8a11', '#ffe6a619'][j % 4]
        mark(r, r, () => {
          c.beginPath()
          for (let k = 0; k < 17; k++) {
            const a = tau * k / 17, radius = r * (.78 + .2 * Math.sin(5 * a + angle))
            c.lineTo(Math.cos(a) * radius * (grain ? .36 : .97), Math.sin(a) * radius)
          }
          c.closePath()
          c.fillStyle = pigment
          c.fill()
          c.strokeStyle = '#9678610e'
          c.lineWidth = 1
          c.stroke()
        })
      }
      for (let i = 0; i < (grain ? 950 : 5200); i++) {
        const h = grain ? 5 + 92 * rng() ** 2 : 1 + 5 * rng() ** 2
        const d = (grain ? 9 : 3) * (rng() - .5), w = .3 + 1.9 * rng() ** 3
        const shade = i % 3 ? (grain ? '#77533445' : '#93684837') : '#ffffffc4'
        mark(h + 5, h + 5, () => {
          c.beginPath()
          c.moveTo(0, -h)
          c.bezierCurveTo(d, -.3 * h, d * 2, -.4 * h, d, 0)
          c.quadraticCurveTo(-d, h * .77, 0, h)
          c.quadraticCurveTo(-d + w, h * .76, d + w, 0)
          c.quadraticCurveTo(d + w, -.34 * h, 0, -h)
          c.fillStyle = shade
          c.fill()
        })
      }
      if (linen) {
        c.fillStyle = '#98837a16'
        for (let i = 0; i < 768; i += 6) {
          c.fillRect(i, 0, 1, 768)
          c.fillRect(0, i, 768, 1)
        }
      }
    })
    map.name = `Ink and wash · ${stock}`
    map.wrapS = map.wrapT = RepeatWrapping
    return new MeshStandardMaterial({
      name: map.name, map, color: new Color(1.11, 1.115, 1.16),
      vertexColors: true, roughness: stock === 'enamel' ? .58 : .89,
      side: DoubleSide, bumpMap: map, bumpScale: grain ? .008 : .002,
    })
  })
}

type Draw = (m: Detail) => void
const paints = {
  veneer: 'timber', batiste: 'woven', alabaster: 'stone', satin: 'enamel',
} as const

export function joint(parent: Object3D, name: string, at: P = origin, yaw = 0) {
  const g = group(parent, ...at, yaw)
  g.name = name
  return g
}

/** One indexed mesh per stock, in the moving joint's own frame. */
export function draw(parent: Object3D, name: string, make: Draw, at: P = origin, yaw = 0) {
  const g = joint(parent, name, at, yaw)
  const m = new Detail()
  make(m)
  const stocks: Partial<Record<Paint['finish'], ReturnType<typeof material>>> = {}
  for (const key of m.batches.keys()) {
    if (key in paints) stocks[key] = wash(paints[key as keyof typeof paints])
    if (key === 'metal') stocks[key] = material('woodland brass', () => new MeshStandardMaterial({
      name: 'Turned and brushed brass', vertexColors: true, metalness: .61, roughness: .44,
    }))
    if (key === 'filament') stocks[key] = material('woodland wick', () => new MeshStandardMaterial({
      name: 'Lamp flame', vertexColors: true, emissive: 0xffbf73, emissiveIntensity: 2.3,
    }))
    if (key === 'glass') stocks[key] = material('woodland glass', () => new MeshStandardMaterial({
      name: 'Waved crown glass', vertexColors: true, transparent: true, opacity: .21,
      roughness: .17, metalness: .31, depthWrite: false, side: DoubleSide, forceSinglePass: true,
    }))
  }
  m.mount(g, name, stocks)
  for (const o of g.children) if (o instanceof Mesh) o.name = o.geometry.name = name
  return g
}

export function frame(at: P, angle: number | P = 0, scale: number | P = 1) {
  const m = typeof angle === 'number' ? new Matrix4().makeRotationY(angle) :
    new Matrix4().makeRotationFromEuler(new Euler(...angle, 'YXZ'))
  return m.setPosition(...at).scale(typeof scale === 'number' ? new Vector3().setScalar(scale) : new Vector3(...scale))
}

/** The impression list belongs to one sector of the grounds. Make the
 * detailed positive only once, and discard it when the set is released. */
export function impressions(parent: Object3D, name: string, make: Draw, prints: Matrix4[]) {
  if (!prints.length) return
  const master = draw(new Group(), name, make)
  for (const part of master.children) if (part instanceof Mesh) {
    const copies = new InstancedMesh(part.geometry, part.material, prints.length)
    copies.name = name
    copies.castShadow = part.castShadow
    copies.receiveShadow = part.receiveShadow
    prints.forEach((matrix, i) => copies.setMatrixAt(i, matrix))
    parent.add(copies)
  }
}

import {
  DataTexture, DoubleSide, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshPhysicalMaterial,
  RepeatWrapping, SRGBColorSpace, Vector2, type MeshPhysicalMaterialParameters, type Object3D, type SkinnedMesh,
} from 'three'
import type { PortraitFit } from '../portrait'
import { bell, clamp, ease, tau, type Piece } from '../fitting/pattern'

export const claret = 0x942434, saffron = 0xe2a443, gilt = 0xe3af5e, latten = 0xb47a40
export const silk = 0x28232a, linen = 0xeee0c4, bone = 0xc6ad8c
const { abs, sin, cos, hypot, min, max } = Math
type Stock = 'damask' | 'satin' | 'cloth' | 'calf' | 'filigree'
const tiles = new Map<Stock, Uint8Array>()
const bolts = new WeakMap<PortraitFit, Map<Stock, DataTexture>>()

// A winding shoot and pairs of lanceolate leaves between pomegranates.
// Stagger the repeat by half a row and turn the twill inside each figure.
function damask(u: number, v: number) {
  const x = u < .5 ? 2 * u - .5 : 2 * u - 1.5
  const y = (v + (u < .5 ? .5 : 0)) % 1 - .5
  const stem = bell(x, .12 * sin(tau * y), .019)
  const r = hypot(x, y * 2.2)
  const a = Math.atan2(y * 2.2, x)
  const lobe = bell(r, .243 + .047 * cos(8 * a), .024) + .91 * bell(r, .11, .057)
  const seed = bell(r, .173, .04) * max(0, cos(8 * a)) ** 3
  const d = abs(x) - .26, h = abs(y) - .31 + d * .36
  const leaf = bell(h, 0, .043) * bell(d, 0, .151) * (1 - .81 * bell(h, 0, .007))
  const coil = abs(hypot(d + .034, (abs(y) - .42) * 2.2) - .076)
  return clamp(leaf + .72 * bell(coil, 0, .014) + lobe + seed + stem * ease(.31, .35, r))
}

// Authored at roughly a fifth of a millimetre per texel on the figured
// silk. Retain the shared yarn-scale normal and roughness maps underneath.
// All new tiles live in `map`, which is released with the cast template.
const size = 512
function pigment(stock: Stock) {
  const old = tiles.get(stock)
  if (old) return old
  const data = new Uint8Array(size * size * 4)
  let seed = 1778
  const noise = () => ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296 - .5
  const lines = Float32Array.from({ length: size }, noise)
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, a = u * tau, b = v * tau, i = 4 * (x + y * size)
    const mottling = sin(3 * a + sin(7 * b)) * cos(5 * b + sin(4 * a)) + .5 * cos(9 * a + 2 * b)
    const grit = noise(), thread = .6 * lines[y] + .4 * lines[x]
    let value = 235 + 6 * mottling + 14 * grit
    if (stock === 'calf' || stock === 'filigree') {
      // Interrupted creases in glazed calfskin; burin scores and small
      // points of tarnish across the high polish of the bells and rings.
      const leather = stock === 'calf'
      const scratch = max(0, cos((leather ? 14 : 33) * b + (leather ? 2.8 : .17) * sin(4 * a))) ** 14
      value += 29 * grit + 9 * mottling - (leather ? 43 : 24) * scratch * max(0, cos(a * 3 + b))
      value -= 62 * ease(.46, .5, grit) * ease(.32, .8, -mottling)
    } else {
      const figure = stock === 'damask' ? damask(u, v) : 0
      const warp = sin(96 * a + .43 * sin(7 * b)), weft = cos(96 * b + .24 * sin(4 * a))
      const twill = .5 + .5 * sin(32 * (a + b) + .64 * mottling)
      const face = twill + figure * (1 - 2 * twill)
      const slub = 18 * thread + 11 * (warp * face + weft * (1 - face))
      value += slub * (stock === 'cloth' ? 1.32 : .67) - (stock === 'damask' ? 31 - 52 * figure : 0)
    }
    data[i] = min(255, value + 3)
    data[i + 1] = min(255, value)
    data[i + 2] = min(255, value - 4 + 3 * mottling)
    data[i + 3] = 255
  }
  tiles.set(stock, data)
  return data
}

function bolt(f: PortraitFit, stock: Stock) {
  let maps = bolts.get(f)
  if (!maps) bolts.set(f, maps = new Map())
  let map = maps.get(stock)
  if (!map) {
    map = new DataTexture(pigment(stock), size, size)
    map.name = `${f.role} · ${stock}`
    map.colorSpace = SRGBColorSpace
    map.wrapS = map.wrapT = RepeatWrapping
    map.repeat.setScalar(stock === 'damask' ? 9.5 : stock === 'cloth' ? 8 : 14)
    map.magFilter = LinearFilter
    map.minFilter = LinearMipmapLinearFilter
    map.generateMipmaps = map.needsUpdate = true
    map.anisotropy = 8
    maps.set(stock, map)
  }
  return map
}

export function finish(f: PortraitFit, stock: Stock, uptake = 0): MeshPhysicalMaterialParameters {
  const map = bolt(f, stock)
  if (stock === 'filigree') return { map, metalness: .82, roughness: .306, clearcoat: .13, clearcoatRoughness: .29 }
  const { normalMap, roughnessMap } = f.fabric.material
  const wool = stock === 'cloth', leather = stock === 'calf'
  const depth = wool ? .58 : leather ? .143 : .27
  return {
    map, normalMap, roughnessMap, normalScale: new Vector2(depth, depth),
    roughness: wool ? .91 : leather ? .48 : .51,
    sheen: wool ? .25 : leather ? .06 : .42, sheenColor: wool ? 0xd7c4ba : 0xffdfc2,
    sheenRoughness: wool ? .73 : .42, anisotropy: wool || leather ? 0 : .39,
    clearcoat: leather ? .29 : 0, clearcoatRoughness: .32,
    userData: { uptake },
  }
}

export function stitch(f: PortraitFit, name: string, piece: Piece, material: MeshPhysicalMaterialParameters) {
  f.stitch(name, piece, material)
  return f.face.parent!.getObjectByName(name)! as SkinnedMesh
}

// A head or clapper pivot already supplies the rigid transform; don't
// skin a second time. Piece still supplies the same metre-scaled UVs.
export function rigid(parent: Object3D, name: string, cut: Piece, material: MeshPhysicalMaterialParameters) {
  const geometry = cut.geometry({ head: 0 })
  geometry.deleteAttribute('skinWeight')
  geometry.deleteAttribute('skinIndex')
  const m = new Mesh(geometry, new MeshPhysicalMaterial({ name, side: DoubleSide, vertexColors: true, ...material }))
  m.name = name
  m.castShadow = m.receiveShadow = true
  parent.add(m)
  return m
}

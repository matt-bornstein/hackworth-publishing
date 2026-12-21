import {
  DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, SRGBColorSpace, Vector2,
} from 'three'
import { bell, clamp, tau, type Piece } from '../../../cast/fitting/pattern'
import type { PortraitFit } from '../../../cast/portrait'

const { abs, cos, sin, round, hypot, max, min } = Math
export const ivory = 0xefe3c9, gold = 0xe0b05c, pewter = 0xc2bbaa, ink = 0x201a22
export type Weave = 'pomegranate' | 'vine' | 'rib' | 'linen' | 'lace'
const rolls = new Map<Weave, DataTexture>()

// Piece maps ~1.2 m onto the unit square. Jacquard flowers sit above the
// finer twill of the normal/roughness maps. On the veil the ground is *open*:
// two crossing nets, thick picots and opaque sprays every other diamond.
export function pattern(name: Weave) {
  const prior = rolls.get(name)
  if (prior) return prior
  const size = 384, data = new Uint8Array(size * size * 4)
  for (let i = 0; i < size * size; ++i) {
    const u = (i % size) / size, v = Math.floor(i / size) / size
    const x = u - .5, y = v - .5, a = u * tau, b = v * tau
    const slub = .018 * cos(92 * a + .73 * sin(4 * b)) + .016 * sin(84 * b + .5 * cos(5 * a))
    let wash = .93, foil = 0, opacity = 1
    if (name === 'rib') {
      const pin = cos(6 * a)
      wash = .9 + .05 * cos(12 * a + .36 * sin(b)) - .085 * pin
      foil = max(pin, 0) ** 13
    } else if (name === 'linen') {
      wash = .944 + .026 * sin(a) * cos(b) + .029 * cos(16 * a) * cos(20 * b)
    } else {
      const r = hypot(x, y * .75), theta = Math.atan2(y * .75, x)
      const corolla = bell(r, .097 + .038 * sin(7 * theta), .03) + .85 * bell(r, 0, .048)
      const stem = .33 + .082 * cos(b), offset = abs(x) - stem
      const leaf = bell(offset, .053 * sin(4 * b), .04) * sin(2 * b) ** 4
      const arabesque = bell(offset, 0, .009) + .68 * bell(offset, -.032, .007) + leaf
      if (name === 'lace') {
        const mesh = max(abs(cos(6 * (a + b))), abs(cos(6 * (a - b))))
        opacity = clamp((mesh - .91) * 16 + max(0, corolla + arabesque - .25) * 9)
        wash = .82 + .14 * mesh
      } else if (name === 'vine') {
        const scroll = abs(x) - .18 - .109 * sin(2 * b)
        foil = .88 * arabesque + .77 * corolla + .82 * bell(scroll, 0, .009)
        wash = .834 + .044 * cos(2 * b + 4 * a) + .09 * foil
      } else {
        const lobes = bell(r, .226 + .044 * cos(8 * theta), .017)
        const seeds = .6 * bell(r, .192, .064) * max(0, sin(12 * theta)) ** 5
        foil = lobes + .79 * arabesque + corolla + seeds
        wash = .836 + .056 * cos(12 * theta) * sin(19 * r) + .096 * foil
      }
    }
    const value = (extra: number) => min(255, round(255 * (wash + slub + extra * foil)))
    data.set([value(.095), value(.058), value(-.012), round(255 * opacity)], i * 4)
  }
  const map = new DataTexture(data, size, size)
  map.name = `Campo · ${name}`
  map.wrapS = map.wrapT = RepeatWrapping
  map.repeat.setScalar(name === 'lace' ? 16 : name === 'rib' ? 7 : 9)
  map.colorSpace = SRGBColorSpace
  map.magFilter = LinearFilter
  map.minFilter = LinearMipmapLinearFilter
  map.anisotropy = 8
  map.generateMipmaps = map.needsUpdate = true
  rolls.set(name, map)
  return map
}

export function stitch(f: PortraitFit, label: string, piece: Piece, weave: Weave, shine = .26) {
  const { normalMap, roughnessMap } = f.fabric.material
  f.stitch(label, piece, {
    map: pattern(weave), normalMap, roughnessMap, normalScale: new Vector2(.39, .39),
    roughness: .81 - .54 * shine, sheen: shine, sheenColor: ivory, sheenRoughness: .44,
    alphaTest: weave === 'lace' ? .31 : 0, alphaToCoverage: weave === 'lace',
  })
}

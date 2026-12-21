import {
  RepeatWrapping, SRGBColorSpace, Vector2, type MeshPhysicalMaterialParameters,
} from 'three'
import { byte, field, plate, seed } from '../../amontillado/dermis/plate'
import { bell, ease, tau } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'

type Stock = 'cuticle' | 'scale' | 'fin' | 'kelp'
const { abs, cos, sin, atan2, hypot, max } = Math
const size = 512

// Author neutral pigments independently of the clear film. For example
// a worn ray tip has fine white fibres, not a painted blue highlight.
function tile(stock: Stock) {
  const random = seed(6193), grain = field(random)
  const colour = new Uint8Array(4 * size * size), normal = new Uint8Array(colour.length)
  const film = new Uint8Array(colour.length), height = new Float32Array(size * size)
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x, u = x / size, t = y / size
    const a = tau * u, b = tau * t, pin = random() - .5
    const large = grain(u, t, 7), small = grain(u, t, 66, 47), fog = grain(u, t, 21, 16)
    let stain = .94 + .056 * fog + .071 * small, depth = .074 * pin
    let thickness = .51 + .35 * large + .23 * fog + .16 * small
    if (stock === 'scale') {
      // Circuli, broken radii and dark chromatophores in each small plate.
      const r = hypot(2 * u - 1, 1.63 * t - .48), phi = atan2(1.63 * t - .48, 2 * u - 1)
      const ring = cos(r * 97 + 1.8 * fog + .43 * sin(phi * 9))
      const spoke = bell(sin(phi * 13 + r * .66), 0, .22) * ease(.21, .75, r)
      const pigment = ease(.21, .48, small + large * .31)
      stain += .064 * ring - .057 * spoke - .29 * pigment
      depth += .21 * ring - .26 * spoke - .04 * pigment
      thickness += .21 * sin(phi * 6 - r * 2) + .17 * ring
    } else if (stock === 'cuticle') {
      const wrinkle = .46 * cos(32 * a + 6.4 * sin(b * 5)) + .34 * sin(17 * b + 5 * cos(a * 3))
      const spring = cos(a * 5 - b + 3 * large + sin(4 * b))
      depth += .16 * wrinkle + .047 * small
      thickness += .145 * wrinkle + .2 * spring
      stain += .044 * spring - .23 * max(0, pin) ** 3
    } else {
      // Kelp cords and fin rays both run with U but the thicker stipes
      // of the mantle have bladders, lighter edges and broken strands.
      const mantle = stock === 'kelp'
      const fibre = sin((mantle ? 19 : 38) * b + sin(6 * a) + .45 * cos(7 * a + b) + .72 * fog)
      const streak = abs(sin(4 * b + .56 * cos(a * 3)))
      const float = mantle ? ease(.91, 1, streak) * max(0, sin(9 * a + 3 * b)) ** 5 : 0
      stain += .063 * fibre - .16 * streak * streak + .18 * float
      depth += .27 * fibre + .36 * float + .069 * sin(113 * b + 3 * fog)
      thickness += .19 * streak - .17 * fibre
    }
    height[i] = depth
    colour.set([byte(stain), byte(stain + .02 * large), byte(stain - .056 * fog), 255], 4 * i)
    film.set([255, byte(thickness), 255, 255], 4 * i)
  }
  const at = (x: number, y: number) => height[(x + size) % size + size * ((y + size) % size)]
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = at(x - 1, y) - at(x + 1, y), dy = at(x, y - 1) - at(x, y + 1)
    const m = .5 / hypot(dx, dy, 1)
    normal.set([byte(.5 + dx * m), byte(.5 + dy * m), byte(.5 + m), 255], 4 * (x + y * size))
  }
  return { colour, film, normal }
}

const tiles = new Map<Stock, ReturnType<typeof tile>>()
const varnish = new WeakMap<PortraitFit, Map<Stock, MeshPhysicalMaterialParameters>>()

export function film(f: PortraitFit, stock: Stock) {
  let surfaces = varnish.get(f)
  if (!surfaces) varnish.set(f, surfaces = new Map())
  const ready = surfaces.get(stock)
  if (ready) return ready
  let data = tiles.get(stock)
  if (!data) tiles.set(stock, data = tile(stock))
  const map = plate(`${f.role} · ${stock}`, data.colour, size)
  const thickness = plate(`${f.role} · ${stock} lamellae`, data.film, size)
  const normalMap = plate(`${f.role} · ${stock} relief`, data.normal, size)
  map.colorSpace = SRGBColorSpace
  for (const texture of [map, normalMap, thickness]) {
    texture.wrapS = texture.wrapT = RepeatWrapping
    // Scale charts occupy one tile per scute. The other charts use
    // Piece's 1.2 m UVs and a constant physical repeat on both axes.
    texture.repeat.setScalar(stock === 'scale' ? 1 : stock === 'cuticle' ? 3 : 11)
  }
  // The stock cast cache frees base-colour maps on last use. The two
  // custom channels have the same lifetime, even on overlapping visits.
  f.hair.material.addEventListener('dispose', () => { normalMap.dispose(); thickness.dispose() })
  const wing = stock === 'cuticle', mantle = stock === 'kelp'
  const params: MeshPhysicalMaterialParameters = {
    map, normalMap, normalScale: new Vector2().setScalar(wing ? .18 : mantle ? .53 : .36),
    roughness: mantle ? .54 : wing ? .205 : .3, metalness: stock === 'scale' ? .28 : .034,
    iridescence: mantle ? .18 : wing ? .91 : .73, iridescenceIOR: wing ? 1.54 : 1.68,
    iridescenceThicknessMinimum: 119, iridescenceThicknessMaximum: 583, iridescenceThicknessMap: thickness,
    clearcoat: wing ? .56 : .76, clearcoatRoughness: .139, ior: wing ? 1.52 : 1.38,
    userData: { uptake: mantle ? .54 : .23 },
  }
  surfaces.set(stock, params)
  return params
}

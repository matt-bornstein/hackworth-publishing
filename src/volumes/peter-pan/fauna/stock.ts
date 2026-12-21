import {
  DataTexture, DoubleSide, LinearFilter, LinearMipmapLinearFilter, MeshPhysicalMaterial,
  RepeatWrapping, RGFormat, SRGBColorSpace, Vector2, type MeshPhysicalMaterialParameters,
} from 'three'
import { clamp, ease, tau } from '../../../cast/fitting/pattern'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'

const { cos, floor, max, min, sin } = Math
type Tile = 'guard hair' | 'vane' | 'hide' | 'cambric' | 'horn'
export type Stock = Tile | 'nose' | 'brass' | 'moist' | 'cornea'

// The U direction follows the shafts, not the world or the animal's motion.
// Piece charts are 1.2 m square; the repeats below are in millimetres.
const repeats: Record<Tile, [number, number]> = {
  'guard hair': [68, 23], vane: [31, 26], hide: [146, 146], cambric: [57, 57], horn: [43, 37],
}

function pebbles() {
  const rng = random(9137)
  const sites = Array.from({ length: 32 ** 2 }, () => [rng() * .73, rng() * .73, rng()])
  // The difference between nearest two cell distances gives a real cleft
  // at the boundaries. Keep both the random sites and the warp periodic.
  return (u: number, v: number) => {
    const x = 32 * u + .12 * sin(tau * (3*u + 5*v)), y = 32 * v + .15 * cos(tau * (7*u - 3*v))
    let lo = 10, next = 10, stain = 0
    for (let i = floor(x) - 1; i <= floor(x) + 1; i++) for (let j = floor(y) - 1; j <= floor(y) + 1; j++) {
      const [a, b, ink] = sites[(i & 31) + (j & 31) * 32]
      const d = (x-i-a) ** 2 + (y-j-b) ** 2
      if (d < lo) { next = lo; lo = d; stain = ink }
      else next = min(next, d)
    }
    return .61 * ease(0, .146, next-lo) + .27 * stain + .21 * (1-lo)
  }
}

function plate(tile: Tile) {
  const w = 512, h = tile === 'guard hair' ? 1024 : 512
  const pigment = new Uint8Array(w*h*4), grain = new Uint8Array(w*h*2), tooth = new Uint8Array(w*h*2)
  const relief = new Float32Array(w*h), rng = random(49317)
  const cells = pebbles(), lines = Float32Array.from({length: h}, () => rng() - .5)
  const at = (x: number, y: number) => (x & (w-1)) + (y & (h-1))*w
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const i = at(x,y), a = tau*x/w, b = tau*y/h
    const grit = rng()-.5, ripple = sin(a*4+cos(b*6)) * cos(b*9+sin(a*3))
    let height: number
    switch (tile) {
      case 'guard hair': {
        const f = (y + 5.1*sin(2*a+4*b) + 1.3*cos(4*a-12*b) + .36*sin(11*a+26*b))*320/h
        const shaft = (floor(f)+320)%320, radius = (f-floor(f))*2-1
        const tint = lines[3*shaft]
        height = .42*(1-radius*radius) + .4*tint + .11*sin(4*a+shaft*7.7) + .10*ripple
        break
      }
      case 'vane': {
        const barb = 88 * a - 59 * b + .86*ripple
        height = .43 + .23*cos(barb) + .11*sin(2*barb) + .048*cos(a*126+b*99) + .07*ripple
        break
      }
      case 'cambric': {
        const warp = a*94+.48*sin(6*b), weft = b*94+.27*cos(7*a)
        const over = .5+.5*cos(.5*(warp-weft))
        height = .54+.35*(over*cos(warp)+(1-over)*cos(weft)) + .07*(lines[x]+lines[y])
        break
      }
      case 'hide':
        height = cells(x/w, y/h) + .11*ripple - .16*max(0,cos(31*a+sin(18*b)))**15
        break
      case 'horn':
        height = .53 + .11*ripple + .077*cos(83*b+5*sin(4*a)) - .32*max(0,sin(23*b+sin(5*a)))**16
    }
    relief[i] = height + grit*.13
    const value = min(255, (tile === 'guard hair' ? 188 : 205) + 57*height + grit*18)
    pigment.set([value, value-2, value-4, 255], 4*i)
    tooth[2*i+1] = 255 * clamp(.96-.16*height+.076*grit)
  }
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const i = at(x,y)
    grain[2*i] = 255 * clamp(.5+.55*(relief[at(x-1,y)]-relief[at(x+1,y)]))
    grain[2*i+1] = 255 * clamp(.5+.55*(relief[at(x,y-1)]-relief[at(x,y+1)]))
  }
  return { pigment, grain, tooth, w, h }
}

// Only the raw engravings outlive a set. Stage.dispose owns all Three
// resources, including the material shared by the members of a pack.
const plates = new Map<Tile, ReturnType<typeof plate>>()
function textures(tile: Tile, scale=1) {
  let data = plates.get(tile)
  if (!data) plates.set(tile, data = plate(tile))
  const { pigment, grain, tooth, w, h } = data
  const map = new DataTexture(pigment,w,h)
  const normalMap = new DataTexture(grain,w,h,RGFormat), roughnessMap = new DataTexture(tooth,w,h,RGFormat)
  map.colorSpace = SRGBColorSpace
  const [l,d] = repeats[tile]
  for (const t of [map, normalMap, roughnessMap]) {
    t.name = `${tile} · ${t === map ? 'pigment' : t === normalMap ? 'relief' : 'roughness'}`
    t.wrapS = t.wrapT = RepeatWrapping
    t.repeat.set(1200*scale/l, 1200*scale/d)
    t.magFilter = LinearFilter
    t.minFilter = LinearMipmapLinearFilter
    t.anisotropy = 8
    t.generateMipmaps = t.needsUpdate = true
  }
  return {map, normalMap, roughnessMap}
}

function treatment(stock: Stock): MeshPhysicalMaterialParameters {
  switch (stock) {
    case 'guard hair': return { ...textures(stock), normalScale: new Vector2(.46,.46),
      roughness: .79, specularIntensity: .36, anisotropy: .61, anisotropyRotation: Math.PI/2,
      sheen: .16, sheenColor: 0x89736a, sheenRoughness: .53 }
    case 'vane': return { ...textures(stock), normalScale: new Vector2(.33,.33), roughness: .71,
      anisotropy: .47, sheen: .26, sheenColor: 0xd7e4ee, sheenRoughness: .56 }
    case 'cambric': return { ...textures(stock), roughness: .87, normalScale: new Vector2(.44,.44),
      sheen: .14, sheenColor: 0xffeedb, sheenRoughness: .72 }
    case 'hide': return { ...textures(stock), roughness: .69, clearcoat: .2, clearcoatRoughness: .31 }
    case 'nose': return { ...textures('hide',4.6), roughness: .53, clearcoat: .31, clearcoatRoughness: .27 }
    case 'horn': return { ...textures(stock), normalScale: new Vector2(.38,.38), roughness: .56 }
    case 'brass': return { ...textures('horn',.5), normalScale: new Vector2(.16,.16), metalness: .86, roughness:.41 }
    case 'moist': return { ...textures('horn',2), normalScale: new Vector2(.14,.14),
      roughness: .45, clearcoat: .52, clearcoatRoughness: .19 }
    case 'cornea': return { roughness: .3, specularIntensity: .22, clearcoat: 1, clearcoatRoughness: .115, ior: 1.376 }
  }
}

const wardrobe = new WeakMap<Stage, Map<Stock, MeshPhysicalMaterial>>()
export function finish(s: Stage, stock: Stock) {
  let palette = wardrobe.get(s)
  if (!palette) wardrobe.set(s, palette = new Map())
  let material = palette.get(stock)
  if (!material) {
    material = new MeshPhysicalMaterial({
      name: `Neverland · ${stock}`, vertexColors: true, side: DoubleSide, ...treatment(stock),
    })
    palette.set(stock, material)
  }
  return material
}

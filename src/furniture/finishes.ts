import {
  Color, DoubleSide, MeshPhysicalMaterial, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace,
  TextureLoader, type ColorRepresentation, type MeshStandardMaterialParameters, type Texture,
} from 'three'

// Original tileable grain, woven damask, and painted/engraved detail atlases.
// Literal URLs let Vite both fingerprint the artwork and honor a relative base.
const artwork = {
  veneer: new URL('./inlay/veneer.webp', import.meta.url),
  damask: new URL('./inlay/damask.webp', import.meta.url),
  batiste: new URL('./inlay/batiste.webp', import.meta.url),
  alabaster: new URL('./inlay/alabaster.webp', import.meta.url),
  enamel: new URL('./inlay/enamel.webp', import.meta.url),
  bindings: new URL('./inlay/bindings.webp', import.meta.url),
  lotus: new URL('./inlay/lotus.webp', import.meta.url),
}

type Surface = keyof typeof artwork
type Finish = Surface | 'satin' | 'lacquer' | 'metal' | 'prism' | 'filament' | 'glass'
const finishes: Record<Finish, MeshStandardMaterialParameters> = {
  veneer: { roughness: .34, bumpScale: .0013 },
  damask: { roughness: .74, bumpScale: .00091 },
  batiste: { roughness: .87, bumpScale: .00036 },
  alabaster: { roughness: .21 },
  enamel: { roughness: .36, metalness: .13 },
  bindings: { roughness: .49, bumpScale: .00056 },
  lotus: { roughness: .28, side: DoubleSide, emissive: 0xffd8a9, emissiveIntensity: 1.5, bumpScale: .001 },
  satin: { roughness: .51 },
  lacquer: { roughness: .2, metalness: .11 },
  metal: { roughness: .27, metalness: .79 },
  // Bright cut facets, without the offscreen render pass required for transmission.
  prism: { roughness: .065, metalness: .57, flatShading: true, transparent: true, opacity: .77, depthWrite: false },
  glass: { roughness: .09, metalness: .42, transparent: true, opacity: .2, depthWrite: false },
  filament: { roughness: .27, emissive: 0xffcf88, emissiveIntensity: 4.2 },
}

const materials = new Map<Finish, MeshStandardMaterial>()
const textures = new Map<Surface, Texture>()
function surfaceMap(key: Surface) {
  const existing = textures.get(key)
  if (existing) return existing
  const texture = new TextureLoader().load(artwork[key].href)
  texture.colorSpace = SRGBColorSpace
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.anisotropy = 4
  textures.set(key, texture)
  return texture
}

export function material(finish: Finish) {
  const existing = materials.get(finish)
  if (existing) return existing
  const params = { name: `Atelier · ${finish}`, vertexColors: true, ...finishes[finish] }
  const mat = finish === 'damask'
    ? new MeshPhysicalMaterial({ ...params, sheen: .26, sheenColor: 0xffe8c6, sheenRoughness: .64 })
    : finish === 'lacquer'
      ? new MeshPhysicalMaterial({ ...params, clearcoat: .68, clearcoatRoughness: .139 })
      : new MeshStandardMaterial(params)
  materials.set(finish, mat)
  if (typeof document === 'undefined') return mat
  if (finish in artwork) {
    mat.map = surfaceMap(finish as Surface)
    if (finish === 'lotus') mat.emissiveMap = mat.map
    if (finishes[finish].bumpScale) mat.bumpMap = mat.map
  }
  // Reuse the grain's linearized luminance for worn polish and hairline
  // brushing. The blue of the stamped lettering picks out the binding foil.
  if (finish === 'veneer' || finish === 'metal') {
    mat.roughnessMap = surfaceMap('veneer')
    mat.roughness = finish === 'veneer' ? .61 : .47
  } else if (finish === 'bindings') {
    mat.metalnessMap = mat.map
    mat.metalness = .84
  }
  return mat
}

// All colors, including the baked-in recess shading, live on vertices. Even
// different colors of upholstery can therefore share a single draw call.
export type Paint = { finish: Finish; color: Color }
export function paint(finish: Finish, color: ColorRepresentation = 0xffffff): Paint {
  return { finish, color: new Color(color) }
}
export function tone(p: Paint, value: number): Paint {
  return { finish: p.finish, color: p.color.clone().multiplyScalar(value) }
}

export const rosewood = paint('veneer', 0x733928)
export const walnut = paint('veneer', 0x995837)
export const mahogany = paint('veneer', 0xa3482b)
export const satinwood = paint('veneer', 0xdd9f5c)
export const ebony = paint('lacquer', 0x191412)
export const gilt = paint('metal', 0xffcf76)
export const brass = paint('metal', 0xce8640)
export const bronze = paint('metal', 0x73452a)
export const silver = paint('metal', 0xd8d4c4)
export const marble = paint('alabaster')
export const ivory = paint('satin', 0xffedcd)
export const dial = paint('enamel')
export const lit = paint('filament', 0xffedbf)

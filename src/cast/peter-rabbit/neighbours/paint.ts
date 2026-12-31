import {
  DataTexture, DoubleSide, LinearFilter, LinearMipmapLinearFilter, MeshPhysicalMaterial,
  RepeatWrapping, RGFormat, SRGBColorSpace, Vector2,
} from 'three'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { clamp, tau } from '../../fitting/pattern'

type Ground = 'fur' | 'feather' | 'horn' | 'scale'
export type Paint = Ground | 'cornea'
const { sin, cos, floor } = Math

// U follows the cut, not the world. Distances between repeats in mm, on
// Piece's 1.2 m charts. The large markings are painted on the figures.
const repeatMM: Record<Ground, [number, number]> = {
  fur: [39, 24], feather: [24, 18], horn: [17, 17], scale: [19, 19],
}

/** A broken, loaded brush. The hairs part into groups where the brush
 * twists; the dry edge leaves little skips and a darker line of pigment.
 * Integer periods keep the colour and both derivatives seamless. */
function cut(kind: Ground) {
  const n = 512, rng = random(1902)
  const paper = new Float32Array(n*n), colour = new Uint8Array(4*n*n)
  const normal = new Uint8Array(2*n*n), tooth = new Uint8Array(2*n*n)
  const bristles = Float32Array.from({length: 128}, () => rng()-.5)
  const at = (i: number,j: number) => (i & (n-1)) + (j & (n-1))*n
  for (let j=0; j<n; j++) for (let i=0; i<n; i++) {
    const k = at(i,j), a = tau*i/n, b = tau*j/n
    const flower = cos(4*a+sin(5*b)) * sin(7*b+cos(3*a))
    const dry = rng()-.5, tide = sin(2*a-3*b) + .36*sin(9*a+13*b) + .21*flower
    let nib: number
    if (kind === 'fur') {
      const f = j*.25 + .91*tide + .13*sin(8*a-24*b)
      const strand = bristles[floor(f) & 127]
      nib = .51*strand + .35*sin(tau*f+strand) + .14*cos(23*b+3*a)
    } else if (kind === 'feather') {
      const barbs = 88*a-61*b+.5*tide
      nib = .36*cos(barbs)+.23*sin(2*barbs)+.12*cos(3*a+23*b+tide)+.08*cos(99*a+72*b)
    } else if (kind === 'horn') {
      nib = .4*cos(42*b+3*tide)*sin(51*a+sin(12*b)) + .24*cos(9*a+29*b+tide)
    } else {
      nib = .31*cos(29*a+7*b+tide) + .26*sin(31*b+13*a-2*flower)
    }
    const ink = clamp(.49+.53*nib+.21*dry+.14*flower)
    const value = 220+Math.round(35*ink)
    colour.set([value, value-1, value-2-Math.round(2*flower), 255], k*4)
    tooth[k*2+1] = 217+Math.round(38*ink)
    paper[k] = .52*nib+.13*dry+.1*tide
  }
  for (let j=0; j<n; j++) for (let i=0; i<n; i++) {
    const k = at(i,j)
    normal[2*k] = 255*clamp(.5+.42*(paper[at(i-1,j)]-paper[at(i+1,j)]))
    normal[2*k+1] = 255*clamp(.5+.42*(paper[at(i,j-1)]-paper[at(i,j+1)]))
  }
  return { colour, normal, tooth, n }
}

// Reuse the cuts, never a disposed texture or a stage's lighting treatment.
const cuts = new Map<Ground, ReturnType<typeof cut>>()
function grain(kind: Ground) {
  let plate = cuts.get(kind)
  if (!plate) cuts.set(kind, plate = cut(kind))
  const { colour, normal, tooth, n } = plate
  const map = new DataTexture(colour,n,n)
  map.colorSpace = SRGBColorSpace
  const normalMap = new DataTexture(normal,n,n,RGFormat)
  const roughnessMap = new DataTexture(tooth,n,n,RGFormat)
  const [w,h] = repeatMM[kind]
  for (const t of [map,normalMap,roughnessMap]) {
    t.name = `${kind} · ${t===map ? 'broken wash' : t===normalMap ? 'relief' : 'tooth'}`
    t.wrapS = t.wrapT = RepeatWrapping
    t.repeat.set(1200/w,1200/h)
    t.magFilter = LinearFilter
    t.minFilter = LinearMipmapLinearFilter
    t.anisotropy = 8
    t.generateMipmaps = t.needsUpdate = true
  }
  return {map,normalMap,roughnessMap}
}

const palette = new WeakMap<Stage, Map<Paint, MeshPhysicalMaterial>>()
export function paint(s: Stage, kind: Paint) {
  let colours = palette.get(s)
  if (!colours) palette.set(s, colours = new Map())
  let material = colours.get(kind)
  if (material) return material
  const pelt = kind === 'fur', soft = pelt || kind === 'feather'
  const relief = soft ? .31 : .16
  material = new MeshPhysicalMaterial({
    name: `Kitchen garden · ${kind}`, side: DoubleSide, vertexColors: true,
    ...(kind==='cornea'
      ? { roughness:.22, ior:1.37, clearcoat:1, clearcoatRoughness:.11 }
      : { ...grain(kind), normalScale:new Vector2(relief,relief),
        roughness:soft ? .83 : kind==='horn' ? .62 : .47,
        specularIntensity:soft ? .31 : .56, sheen:soft ? .18 : 0,
        sheenColor:pelt ? 0xffe4cc : 0xc4d6e8, sheenRoughness:.68,
        clearcoat:kind==='scale' ? .24 : 0, clearcoatRoughness:.34 }),
  })
  colours.set(kind, material)
  return material
}

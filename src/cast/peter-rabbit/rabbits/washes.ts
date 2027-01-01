import {
  DataTexture, DoubleSide, LinearFilter, LinearMipmapLinearFilter, MeshPhysicalMaterial,
  RepeatWrapping, RGFormat, SRGBColorSpace, Vector2, type Object3D,
} from 'three'
import { clamp, tau } from '../../fitting/pattern'
import { random } from '../../../world/workshop'

const { sin, cos, floor, round } = Math
type Ground = 'sable' | 'twill' | 'kid'
export type Finish = Ground | 'brass' | 'cornea'

// The dispersed tint is on a coarser scale than the grain. In particular,
// the white between the sable strokes mustn't disappear into uniform brown
// as soon as the normal map mipmaps out.
function engrave(stock: Ground) {
  const brush = stock === 'sable', w = 512, h = brush ? 1024 : 512
  const colour = new Uint8Array(w*h*4), slope = new Uint8Array(w*h*2), tooth = new Uint8Array(w*h*2)
  const height = new Float32Array(w*h), rng = random(2081)
  const threads = Float32Array.from({length: 1024}, () => rng()-.5)
  const at = (x: number, y: number) => (x & (w-1)) + w*(y & (h-1))
  const byte = (t: number) => round(255*clamp(t))
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const i = at(x,y), u = tau*x/w, v = tau*y/h, granule = rng()-.5
    const wash = .52*sin(u*4+1.3*cos(5*v)) + .28*cos(7*u-3*v) + .2*sin(v*11+cos(u*13))
    let relief: number, tint: number
    if (brush) {
      // The shafts follow the V direction on all the fitted body panels.
      const line = 162*x/w + 2.36*sin(v*2+u*3) + .72*wash + .21*cos(v*13-u*8)
      const bristle = floor(line), phase = threads[(bristle+162)%162]
      const value = sin((line-bristle)*Math.PI)
      const scratch = (.5+.5*cos(5*v+19*phase))**5
      relief = .24*value + .4*phase + .16*wash - .07*scratch
      tint = .93 + .12*phase + .061*value + .036*wash - .113*scratch*(.72-phase)
    } else if (stock === 'twill') {
      const warp = 78*u + .26*sin(6*v), weft = 78*v + .19*cos(9*u)
      const over = .5+.5*cos((warp-weft)*.5)
      relief = .38*(cos(warp)*over + cos(weft)*(1-over)) + .074*(threads[x]+threads[y])
      tint = .953 + .104*relief + .033*wash
    } else {
      const pore = (.5+.5*cos(49*u+sin(9*v)) * sin(53*v+cos(18*u)))**8
      relief = .14*wash-.31*pore + .12*cos(82*v+wash*9)
      tint = .938+.047*wash-.143*pore
    }
    height[i] = relief + .099*granule
    const pigment = byte(tint + .062*granule)
    colour.set([pigment, pigment-1, pigment-2, 255], 4*i)
    tooth[i*2+1] = byte(.947-.16*relief+.07*granule)
  }
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const i = at(x,y)
    slope[2*i] = byte(.5+.51*(height[at(x-1,y)]-height[at(x+1,y)]))
    slope[2*i+1] = byte(.5+.51*(height[at(x,y-1)]-height[at(x,y+1)]))
  }
  return {colour, slope, tooth, w, h}
}

const plates = new Map<Ground, ReturnType<typeof engrave>>()

function impression(stock: Ground) {
  let plate = plates.get(stock)
  if (!plate) plates.set(stock, plate = engrave(stock))
  const {colour, slope, tooth, w, h} = plate
  const map = new DataTexture(colour,w,h)
  map.colorSpace = SRGBColorSpace
  const normalMap = new DataTexture(slope,w,h,RGFormat), roughnessMap = new DataTexture(tooth,w,h,RGFormat)
  for (const t of [map, normalMap, roughnessMap]) {
    t.name = `${stock} · ${t === map ? 'wash' : t === normalMap ? 'relief' : 'tooth'}`
    t.magFilter = LinearFilter
    t.minFilter = LinearMipmapLinearFilter
    t.wrapS = t.wrapT = RepeatWrapping
    t.anisotropy = 8
    // Piece's UV charts cover 1.2 m.
    if (stock === 'sable') t.repeat.set(14,7)
    else t.repeat.setScalar(stock === 'twill' ? 20 : 13)
    t.generateMipmaps = t.needsUpdate = true
  }
  return {map, normalMap, roughnessMap}
}

function ink(stock: Finish) {
  switch (stock) {
    case 'cornea': return {roughness:.31, specularIntensity:.24, clearcoat:1, clearcoatRoughness:.19}
    case 'brass': return {...impression('kid'), normalScale: new Vector2(.14,.14), roughness:.36, metalness:.63}
    case 'kid': return {...impression(stock), normalScale: new Vector2(.42,.42), roughness:.58,
      clearcoat:.14, clearcoatRoughness:.42}
    case 'twill': return {...impression(stock), normalScale:new Vector2(.36,.36), roughness:.91,
      sheen:.13, sheenColor:0xffedda, sheenRoughness:.75}
    case 'sable': return {...impression(stock), normalScale:new Vector2(.43,.43), roughness:.87,
      specularIntensity:.19, sheen:.19, sheenColor:0xe5ceac, sheenRoughness:.68, clearcoat:.001,
      clearcoatRoughness:.29}
  }
}

// Paper impressions last a scene, like the buffers. Only the raw engraved
// plates above survive a change of set. Wet fur needs its own material, but
// not five more copies of the maps for a family gathered around the table.
const shop = new WeakMap<Object3D, Map<Finish, MeshPhysicalMaterial>>()
export function paints(anchor: Object3D) {
  while (anchor.parent) anchor = anchor.parent
  let palette = shop.get(anchor)
  if (!palette) shop.set(anchor, palette = new Map())
  let pelt: MeshPhysicalMaterial | undefined
  return {
    stock(stock: Finish) {
      let mat = palette.get(stock)
      if (!mat) {
        mat = new MeshPhysicalMaterial({name:`Sand-bank · ${stock}`, vertexColors:true, side:DoubleSide, ...ink(stock)})
        palette.set(stock, mat)
      }
      return stock === 'sable' ? pelt ??= mat.clone() : mat
    },
    damp(wet: number) {
      if (!pelt) return
      pelt.color.setRGB(1-.28*wet,1-.263*wet,1-.222*wet)
      pelt.roughness = .87-.26*wet
      pelt.clearcoat = .001+.31*wet
    },
  }
}

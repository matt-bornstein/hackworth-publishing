import {
  DataTexture, LinearFilter, LinearMipmapLinearFilter, MeshPhysicalMaterial, MeshStandardMaterial,
  RepeatWrapping, SRGBColorSpace, Vector2,
} from 'three'
import { paint, type Paint } from '../../../furniture/finishes'
import { material, random } from '../../../world/workshop'

// The colours are in the vertex stream. Only a change of surface, not a
// change of paint, needs a new batch. Keep the darkest ink warm, even on
// the blackbirds; leave the glints the colour of the untouched paper.
const wash = (hex: number) => paint('satin', hex)
export const paper = wash(0xfff9e6), cream = wash(0xffe6b7), wheat = wash(0xf4c875)
export const honey = wash(0xe9a048), fawn = wash(0xd29b60), toast = wash(0xb27143)
export const sepia = wash(0x744536), ink = wash(0x3d3036), smoke = wash(0x94857c)
export const rose = wash(0xd25952), blush = wash(0xf5ab94), radish = wash(0xdb3f45)
export const blue = wash(0x629bc9), sky = wash(0xbcdce3), indigo = wash(0x38577d)
export const grass = wash(0x9eb85b), pea = wash(0xc1d479), sage = wash(0x7d9b78)
export const pine = wash(0x456c55), moss = wash(0x628441), plum = wash(0x494057)
export const birch = paint('veneer', 0xe3b67c), bark = paint('veneer', 0x9f653e)
export const brass = paint('metal', 0xe6af54), gilt = paint('metal', 0xffdf93)
export const bronze = paint('metal', 0x9d5e35), tin = paint('metal', 0xb6c9c3)
export const berry = paint('lacquer', 0x453657), jet = paint('lacquer', 0x322531)
export const china = paint('lacquer', 0xfff5db), pool = paint('lacquer', 0x78b7c1)

const n = 256
const index = (x: number, y: number) => (x & 255) + n * (y & 255)
const { sin, cos, PI } = Math

/** Damp pigment travels to the edge of a wash as it dries. A warped,
 * periodic field puts a dark tideline around each bloom and leaves
 * granules in the hollows of the cold-pressed sheet. A tile is 14 cm. */
function surface(name: string, stock: Paint['finish']) {
  const foil = stock === 'metal', grain = stock === 'veneer', glazed = stock === 'lacquer'
  const rng = random(1902)
  const tooth = new Float32Array(n*n)
  const tint = new Uint8ClampedArray(n*n*4), relief = new Uint8ClampedArray(tint.length)
  const wear = new Uint8ClampedArray(tint.length)
  const fibre = Float32Array.from({ length: n }, () => rng() - .5)
  for (let y=0; y<n; y++) for (let x=0; x<n; x++) {
    const i = index(x,y), u = x*2*PI/n, v = y*2*PI/n
    const field = sin(3*u + .65*sin(6*v)) + cos(4*v + .8*sin(3*u+v)) + .3*sin(7*u+9*v)
    const fleck = rng()-.5, ridge = Math.max(0, 1 - 6*Math.abs(field-.52+.16*fleck))
    const cut = y + (grain ? 2*field + 4*cos(v+2*u) : .25*field)
    const line = fibre[Math.floor(cut) & 255]
    const h = foil ? line*.045 : grain ? line*.14 - .05*cos(.625*PI*cut)**10
      : .027*sin(53*v+cos(13*u)) * cos(43*u+sin(17*v)) + .025*line
    tooth[i] = h + .068*fleck
    const colour = 244 + 119*tooth[i] - (foil ? 4 : 20)*ridge
    tint[4*i] = colour + field*5
    tint[4*i+1] = colour + field*2
    tint[4*i+2] = colour - field*3 - (grain ? 6 : 0)
    wear[4*i] = 249 + tooth[i]*90
    wear[4*i+1] = 215 - 180*tooth[i] + 16*ridge
    wear[4*i+2] = 255 - 60*ridge
    tint[4*i+3] = wear[4*i+3] = 255
  }
  for (let y=0; y<n; y++) for (let x=0; x<n; x++) {
    const i = 4*index(x,y)
    relief[i] = 128 + 168*(tooth[index(x-1,y)]-tooth[index(x+1,y)])
    relief[i+1] = 128 + 168*(tooth[index(x,y-1)]-tooth[index(x,y+1)])
    relief[i+2] = relief[i+3] = 255
  }
  function sheet(pixels: Uint8ClampedArray, label: string) {
    const t = new DataTexture(new Uint8Array(pixels.buffer),n,n)
    t.name = `${name} · ${label}`
    if (pixels === tint) t.colorSpace = SRGBColorSpace
    t.repeat.setScalar(1/.14)
    t.wrapS = t.wrapT = RepeatWrapping
    t.magFilter = LinearFilter
    t.minFilter = LinearMipmapLinearFilter
    t.generateMipmaps = t.needsUpdate = true
    t.anisotropy = 8
    return t
  }
  const polish = sheet(wear,'polish')
  const options = {
    name, vertexColors:true, map:sheet(tint,'watercolour'), normalMap:sheet(relief,'grain'),
    normalScale:new Vector2(.34,.34), roughnessMap:polish, aoMap:polish,
    metalness:foil ? .73 : 0, metalnessMap:foil ? polish : null,
    roughness:foil ? .54 : glazed ? .42 : grain ? .76 : .96,
  }
  return glazed ? new MeshPhysicalMaterial({...options,clearcoat:.6,clearcoatRoughness:.25})
    : new MeshStandardMaterial(options)
}

export function finish(stock: Paint['finish']) {
  const name = `Flower press · ${stock}`
  return material(name, () => surface(name, stock)) as MeshStandardMaterial
}

import * as T from 'three'
import { material as furniture, paint, tone, type Paint } from '../../../furniture/finishes'
import { Workshop, type P } from '../../../furniture/workshop'
import { canvasMap, material, plane } from '../../../world/workshop'
import { stock, type Stock } from '../materials'

// The same profiles used by the stonecutters in the campo. Only the geometry
// tools cross over; the cutters here take different drawings and stock.
export { cornice, face, frame, panel, rectangle, rim, station } from '../../amontillado/campo/stonework'
export const origin: P = [0,0,0]
export const stone = paint('alabaster',0xfff4db)
export const marble = paint('enamel')
export const stoneware = paint('lotus',0xffe5c1)
export const stucco = paint('satin',0xfffbf2)
export const ash = paint('veneer',0xd3af81)
export const oak = paint('veneer',0x906045)
export const bronze = paint('metal',0x7d5d45)
export const iron = paint('bindings',0x64665d)
export const copper = paint('metal',0x638679)
export const enamel = (color: number) => paint('lacquer',color)
export const putty = enamel(0xe2dec8)
export const glass = paint('glass',0xbad0d3)
export const linen = paint('batiste',0xfffbea)
export const gas = tone(paint('filament',0xffd48b),3.9)

const trades = {
  alabaster: ['limestone',1.26,.19], enamel: ['marble',1.43,.09],
  lotus: ['brick',.94,.1], veneer: ['timber',1.22,.04],
  satin: ['plaster',1.8,0], bindings: ['iron',.86,.35],
  batiste: ['linen',.56,0], prism: ['slate',1.2,.42],
} as const
export const slate = paint('prism',0xabbcc5)

/** The carpenters' surface coordinates are in metres. A stock may already
 * be in use on a costume: never turn on vertex colours on the original. */
export function scan(kind: Stock, width: number, wet = 0) {
  return material(`square:${kind}:${width}:${wet}`,()=>{
    const m = stock(kind,0xffffff,width,wet).clone()
    m.vertexColors = true
    if (kind==='linen') m.side = T.DoubleSide
    return m
  }) as T.MeshStandardMaterial
}

function finish(id: Paint['finish']) {
  if (id in trades) {
    const [kind,width,wet] = trades[id as keyof typeof trades]
    return scan(kind,width,wet)
  }
  return material(`square:${id}`,()=>{
    if (id==='filament') return new T.MeshBasicMaterial({name:'Gas mantle',vertexColors:true,side:T.DoubleSide})
    const m = furniture(id).clone()
    if (id==='glass') {
      m.side = T.DoubleSide
      m.opacity = .165
      m.envMapIntensity = 1.6
    }
    return m
  })
}

/** A whole drawing per finish. Explicit castings also keep small repeated
 * parts in their own culling cell through the static scenery merge. */
export function build(g: T.Object3D, name: string, draw: (m: Workshop)=>void, places?: T.Matrix4[]) {
  if (places?.length===0) return
  const m = new Workshop()
  draw(m)
  for (const [id,b] of m.batches) {
    const geo = b.mesh('satin').geometry, mat = finish(id)
    const part = places ? new T.InstancedMesh(geo,mat,places.length) : new T.Mesh(geo,mat)
    if (part instanceof T.InstancedMesh) places!.forEach((tr,i)=>part.setMatrixAt(i,tr))
    part.castShadow = part.receiveShadow = !mat.transparent && id!=='filament'
    part.name = geo.name = name
    g.add(part)
  }
}

/** A painted sign rather than an interface label. Width and height are
 * those of the lettering board, not a fixed-aspect atlas rectangle. */
export function letters(g:T.Object3D, text:string, [x,y,z]:P, w:number, h:number,
  ground='#193731', ink='#f4d294', yaw=0) {
  const inked = material(`square:print:${text}:${ground}:${ink}:${w/h}`,()=>{
    const height = 256, width = Math.round(Math.min(2048,height*w/h))
    const map = canvasMap(width,height,c=>{
      c.fillStyle = ground
      c.fillRect(0,0,width,height)
      c.lineWidth = 4
      c.strokeStyle = ink
      c.strokeRect(8,8,width-16,height-16)
      c.lineWidth = 1.5
      c.strokeRect(16,16,width-32,height-32)
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillStyle = ink
      c.font = 'bold 148px Georgia, serif'
      c.fillText(text,width/2,137,width*.915)
    })
    return new T.MeshStandardMaterial({name:'Enamel lettering',map,roughness:.46})
  })
  const label = plane(g,inked,w,h,x,y,z)
  label.name = text
  label.rotation.y = yaw
  return label
}

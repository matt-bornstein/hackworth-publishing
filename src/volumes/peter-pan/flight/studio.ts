import * as T from 'three'
import { paint, type Paint } from '../../../furniture/finishes'
import { Workshop, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { material, texture } from '../../../world/workshop'
import { stock, type Stock } from '../materials'

// Shared drawing operations only. In particular, no room, lighting or
// material from the Venetian sets comes with these stone-cutting tools.
export { face, frame, panel, piercing, rectangle, rim, station, vault } from '../../amontillado/campo/stonework'

export const origin: P = [0,0,0]
export const stone = paint('alabaster',0xfff6e7), flint = paint('prism',0xd7e4ed)
export const lime = paint('satin'), tile = paint('enamel',0xc3d5e2)
export const brick = paint('lotus',0xf5b490), iron = paint('bindings',0x829298)
export const plank = paint('lacquer',0xebd7bf), oak = paint('veneer',0xffd8a5)
export const bark = paint('damask'), canvas = paint('batiste',0xfff8e4)
export const hemp = paint('batiste',0xd5aa77), copper = paint('metal',0x65a898)
export const glass = paint('glass',0xf1fcff), glow = paint('filament',0xffce85)
export const dye = (p: Paint, color: number) => paint(p.finish,color)

type Id = Paint['finish']
type Scan = [Stock, metres: number, wet: number]
const scans: Partial<Record<Id,Scan>> = {
  alabaster:['limestone',1.74,.15], prism:['granite',1.58,.61], satin:['plaster',2.26,.13],
  enamel:['slate',2.2,.5], lotus:['brick',1.42,.21], bindings:['iron',.84,.37],
  lacquer:['plank',1.62,.55], veneer:['timber',1.34,.11], damask:['bark',1.15,.24],
  batiste:['linen',.43,.12],
}

function finish(id: Id, scan = scans[id]) {
  return material(`flight:${scan?.join(':') ?? id}`,()=>{
    if (scan) {
      const [name,metres,wet] = scan
      const m = stock(name,0xffffff,metres,wet).clone()
      m.vertexColors = true
      if (name==='linen') m.side = T.DoubleSide
      return m
    }
    if (id==='filament') return new T.MeshBasicMaterial({name:'Lamplight',vertexColors:true,side:T.DoubleSide})
    if (id==='glass') return new T.MeshStandardMaterial({
      name:'Crown glass',vertexColors:true,metalness:.47,envMapIntensity:1.8,roughness:.12,
      transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide,
    })
    return new T.MeshStandardMaterial({
      name:'Spun metal',vertexColors:true,metalness:.78,roughness:.38,
      normalMap:texture('metal-n',true),normalScale:new T.Vector2(.17,.17),
    })
  })
}

// Don't let a single roof make the entire London skyline visible to
// every face of the lamp's shadow cube. Split the impressions, never
// the master geometry, into independently cullable sectors.
function sectors(places?: T.Matrix4[]) {
  if (!places || places.length<4) return [places]
  const parts = new Map<number,T.Matrix4[]>()
  for (const pose of places) {
    const x = pose.elements[12], z = pose.elements[14], r = Math.hypot(x,z)
    const n = r>54?8:r>18?4:1
    const key = n+Math.round(Math.atan2(x,z)*n/(2*Math.PI)+n)%n
    if (!parts.has(key)) parts.set(key,[])
    parts.get(key)!.push(pose)
  }
  return [...parts.values()]
}

/** One indexed draw per trade and sector. Repeat a whole carving (not
 * each nail or leaf on its own), sharing its grain, normals and wear. */
export function make(parent: T.Object3D, name: string, draw: (m: Workshop)=>void,
  places?: T.Matrix4[], finishes: Partial<Record<Id,Scan>> = {}) {
  if (places && !places.length) return
  const m = new Workshop(), parts = sectors(places)
  draw(m)
  for (const [id,b] of m.batches) {
    const g = new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(b.xyz,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(b.normal,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
    g.setAttribute('color',new T.Float32BufferAttribute(b.color,3))
    g.setIndex(b.indices)
    const mat = finish(id,finishes[id])
    for (const poses of parts) {
      const part = poses ? new T.InstancedMesh(g,mat,poses.length) : new T.Mesh(g,mat)
      if (part instanceof T.InstancedMesh) poses!.forEach((pose,i)=>part.setMatrixAt(i,pose))
      part.name = g.name = name
      part.receiveShadow = part.castShadow = !mat.transparent && id!=='filament'
      parent.add(part)
    }
  }
}

/** Radial solids should not imprison the observer behind the empty
 * corners of the circumscribing square. Use short chord envelopes. */
export function roundBlock(s: Stage, x: number, z: number, r: number) {
  const n = Math.max(4,Math.ceil(r/.18))
  for (let i=0;i<n;i++) {
    const w = Math.sqrt(1-(i/n)**2)
    s.block(x,z,2*r*w,2*r*(i+1)/n)
  }
}

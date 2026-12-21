import * as T from 'three'
import { material as cloth, paint, tone, type Paint } from '../../../furniture/finishes'
import { Workshop, front, sequence, type P, type XY } from '../../../furniture/workshop'
import { group, material, texture } from '../../../world/workshop'
import { stock } from '../materials'

// Use the atelier's indexed drawing tools, including their pole-safe patches
// and continuous frames for twisted cord. Here the batches represent different
// trades: a whole building can share one limestone draw, whatever the tint.
export const stone = paint('alabaster',0xfff2d6)
export const istria = paint('enamel',0xfff9eb)
export const verde = paint('enamel',0x62857c)
export const rosso = paint('enamel',0xbf624c)
export const plaster = paint('satin')
export const cotto = paint('lotus',0xf9b890)
export const porphyry = paint('prism',0x907673)
export const oak = paint('veneer',0xc79468)
export const chestnut = paint('veneer',0x915639)
export const iron = paint('bindings',0x605b54)
export const copper = paint('metal',0x78978a)
export const linen = paint('batiste',0xf4dfbb)
export const hemp = paint('batiste',0xa88158)
export const velvet = paint('damask',0x861e2a)
export const indigo = paint('damask',0x21465b)
export const glass = paint('glass',0xecf6fa)
export const candlelight = tone(paint('filament',0xffbc68),3.6)
export const dye = (p: Paint, tint: number) => paint(p.finish,tint)
export const zero: P = [0,0,0]

const rock = {
  alabaster: ['limestone',1.64,.12], enamel: ['marble',1.83,.18],
  satin: ['plaster',2.4,0], lotus: ['brick',1.62,.1], prism: ['granite',1.55,.67],
  veneer: ['timber',1.36,.12], bindings: ['iron',.76,.31],
} as const

// Neither the scans nor the atelier materials may be edited in place.
export function scan(kind: Parameters<typeof stock>[0], metres: number, wet: number) {
  return material(`campo:${kind}:${metres}:${wet}`,()=>{
    const m = stock(kind,0xffffff,metres,wet).clone()
    m.vertexColors = true
    return m
  }) as T.MeshStandardMaterial
}

function finish(id: Paint['finish']) {
  if (id in rock) {
    const [kind,tile,wet] = rock[id as keyof typeof rock]
    return scan(kind,tile,wet)
  }
  return material(`campo:${id}`,()=>{
    if (id==='filament') return new T.MeshBasicMaterial({name:'Candlelight',vertexColors:true,side:T.DoubleSide})
    const m = cloth(id).clone()
    if (id==='glass' || id==='batiste' || id==='damask') m.side = T.DoubleSide
    if (id==='glass') {
      m.opacity = .15
      m.envMapIntensity = 1.42
    }
    if (id==='metal') {
      m.normalMap = texture('metal-n',true)
      m.normalScale.setScalar(.21)
      m.roughness = .54
    }
    return m
  })
}

export function station(parent: T.Group, name: string, x=0, z=0, yaw=0) {
  const location = group(parent,x,0,z,yaw), body = group(location)
  body.name = location.name = name
  return body
}

export function frame(x: number, y=0, z=0, yaw=0, pitch=0, roll=0) {
  return new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,yaw,roll,'YXZ')).setPosition(x,y,z)
}

/** Repeated motifs such as an arched light are cast once, in the coordinate
 * system of their particular frontage. Keep these spatial batches independent
 * even if the stage constructor later merges its smaller static objects. */
export function carve(parent: T.Group, name: string, draw: (m: Workshop)=>void, places?: T.Matrix4[]) {
  if (places && !places.length) return
  const m = new Workshop()
  draw(m)
  for (const [id,b] of m.batches) {
    const g = new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(b.xyz,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(b.normal,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
    g.setAttribute('color',new T.Float32BufferAttribute(b.color,3))
    g.setIndex(b.indices)
    const mat = finish(id)
    const obj = places ? new T.InstancedMesh(g,mat,places.length) : new T.Mesh(g,mat)
    if (obj instanceof T.InstancedMesh) places!.forEach((tr,i)=>obj.setMatrixAt(i,tr))
    obj.name = g.name = name
    obj.castShadow = obj.receiveShadow = !mat.transparent && id!=='filament'
    parent.add(obj)
  }
}

export function rectangle(x: number, y: number, w: number, h: number): XY[] {
  return [[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]]
}

export function vault(x: number, sill: number, spring: number, r: number, rise=r, cuts=24): XY[] {
  return [[x-r,sill],[x+r,sill],...sequence<XY>(cuts+1,i=>
    [x+r*Math.cos(i*Math.PI/cuts),spring+rise*Math.sin(i*Math.PI/cuts)])]
}

/** An upright cutout, walked anticlockwise as seen from local +Z. */
export function face(m: Workshop, p: Paint, z: number, path: XY[], holes: XY[][]=[], back=false) {
  const turn = (points: XY[]) => points.map<XY>(([x,y])=>[x,-y])
  m.at([0,0,z],front,()=>m.face(p,zero,turn(path),back,undefined,holes.map(turn)))
}

type Profile = [outset: number, z: number, shade?: number][]

/** Mitre a carved section around a stone or aperture, from the inner
 * edge towards the outer. Break normals at the fillets, but carry UVs. */
export function rim(m: Workshop, p: Paint, path: XY[], profile: Profile, closed=true) {
  const n = path.length, distance = [0]
  const edges = path.map<XY>(([x,y],i)=>{
    const [u,v] = path[(i+1)%n], d = Math.hypot(u-x,v-y)
    distance.push(distance[i]+d)
    return [(v-y)/d,(x-u)/d]
  })
  const outward = edges.map<XY>(([a,b],i)=>{
    if (!closed && i===0) return edges[0]
    if (!closed && i===n-1) return edges[n-2]
    const [u,v] = edges[(i+n-1)%n], scale = Math.max(.1,1+a*u+b*v)
    return [(u+a)/scale,(v+b)/scale]
  })
  let width = 0
  for (let k=1;k<profile.length;k++) {
    const [a,b] = profile[k-1], [u,v] = profile[k]
    const next = width+Math.hypot(u-a,v-b)
    for (let i=0;i<(closed?n:n-1);i++) {
      m.patch(p,1,1,(_s,t,j,h)=>{
        const l = (i+j)%n, [x,y] = path[l], [dx,dy] = outward[l]
        const [q,z,light] = profile[k+h-1]
        return [x+q*dx,y+q*dy,z,light,distance[i+j],t?next:width]
      },false,true)
    }
    width = next
  }
}

export function panel(m: Workshop, p: Paint, path: XY[], rear: number, front: number, bevel=.008) {
  face(m,p,rear,path,[],true)
  face(m,p,front,path)
  const b = Math.min(bevel,(front-rear)*.38)
  rim(m,p,path,b ? [[0,front],[b,front-b,.95],[b,rear+b,.67],[0,rear,.49]] : [[0,front],[0,rear,.67]])
}

export function piercing(m: Workshop, p: Paint, path: XY[], rear: number, front: number, holes: XY[][]) {
  face(m,p,rear,path,holes,true)
  face(m,p,front,path,holes)
  rim(m,p,path,[[0,front],[0,rear,.68]])
  for (const hole of holes) rim(m,p,hole,[[0,rear,.45],[0,front,.88]])
}

/** Paired coves and a small drip lip; the soffit stays dark. */
export function cornice(m: Workshop, p: Paint, w: number, y: number, z: number, scale: number) {
  const profile: Profile = [[-.04,-.8,.43],[.21,-.77,.6],[.23,-.65],[.39,-.63],
    [.39,-.58],[.51,-.56,.76],[.55,-.43],[.78,-.3],[.78,-.21,.83],
    [.91,-.2,.66],[.96,-.15],[1,-.14],[1,-.018],[.982,0],[-.04,0,.75]]
  m.at([0,y,z],[0,Math.PI/2,0],()=>{
    const end = profile.map<XY>(([d,h])=>[-d*scale,h*scale]).reverse()
    panel(m,p,end,-w/2,w/2,.003)
  })
}

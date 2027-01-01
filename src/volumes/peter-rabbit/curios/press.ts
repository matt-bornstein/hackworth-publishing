import { Group } from 'three'
import { type Paint } from '../../../furniture/finishes'
import { front, oval, pi, sequence, signs, tau, Workshop, type P } from '../../../furniture/workshop'
import { bezel, disc } from '../../amontillado/curios/bench'
import type { Beat } from '../story'
import { bark, birch, brass, bronze, china, cream, finish, gilt, paper } from './wash'

export * from './wash'
export { type Group, type Paint, type Workshop, type P, front, oval, pi, sequence, signs, tau, bezel, disc }
export { plate, wire } from '../../amontillado/curios/bench'
export { type XY, radial, ring } from '../../../furniture/workshop'
export { tone } from '../../../furniture/finishes'
export { ease, hold, peak, ramp, mix } from '../../../cast/interpolation'
export const { sin, cos } = Math
export const cycle = (u: number) => u - Math.floor(u)
export const O: P = [0,0,0]
export const top = 60

type Draw = (m: Workshop) => void
export type Card = [paragraph: number, phrase: string, title: string, joke: string,
  period: number, draw: (press: Press) => (u: number) => void]
export type Drawer = Partial<Record<Beat, Card>>

// The pivots use millimetres. The volume's watercolour brush samples
// object-space positions in metres, so cut the meshes (and UVs) in metres
// and mount each on its pin at the maker's scale.
function bind(m: Workshop, g: Group) {
  for (const [key,batch] of m.batches) {
    for (let i=0; i<batch.xyz.length; i++) batch.xyz[i] /= 1000
    for (let i=0; i<batch.uv.length; i++)
      batch.uv[i] /= key === 'metal' ? (i%2 ? 6000 : 4000) : 1000
    const mesh = batch.mesh(key)
    mesh.scale.setScalar(1000)
    mesh.material = finish(key)
    mesh.name = `${g.name} · ${key}`
    g.add(mesh)
  }
  m.batches.clear()
}

export class Press {
  readonly root: Group
  readonly m = new Workshop()
  constructor(root: Group) {
    this.root = root
    root.scale.setScalar(.001)
  }

  joint(name: string, at: P, draw: Draw, parent = this.root) {
    const g = new Group(), m = new Workshop()
    g.name = name
    g.position.set(...at)
    draw(m)
    bind(m,g)
    parent.add(g)
    return g
  }

  finish() {
    bind(this.m,this.root)
  }

  /** Each little play takes place on a flower press: two boards, a sheaf
   * of watercolour paper and four butterfly nuts through the corners. */
  base(p: Paint, w: number, d: number, corner = 52) {
    const m = this.m
    const edge = (inset: number) => oval(w-2*inset,d-2*inset,corner-inset,9)
    m.mould(bark,O,[[10,edge(9)],[13,edge(2)],[19,edge(0)],[23,edge(4)],[26,edge(6)]])
    m.mould(cream,O,[[26,edge(9)],[42,edge(9)]])
    for (const y of [29,33,36,39]) m.outline(y%2 ? paper : birch,[0,y,0],edge(9),1.2)
    m.mould(p,O,[[42,edge(6)],[45,edge(1)],[51,edge(1)],[56,edge(4)]])
    m.mould(paper,O,[[56,edge(13)],[top,edge(15)]])
    for (const [y,inset] of [[19,1],[47,1],[56,7],[59,21]])
      m.outline(y===47 ? china : gilt,[0,y,0],edge(inset),1.58,6)
    for (const i of signs) for (const j of signs) {
      const x = i*(w/2-43), z = j*(d/2-43)
      m.turn(birch,[x,0,z],[[0,14],[3,17],[6,17],[8,12],[11,13]],20)
      m.at([x,top,z],[0,.6*i*j,0],()=>{
        m.turn(brass,O,[[0,16],[2,17],[4,15],[5,7],[12,7],[14,5]],20)
        for (const k of signs) {
          m.tube(gilt,[[k*4,7,0],[k*13,7,0],[k*19,14,0],[k*17,21,0],[k*11,20,0],[k*4,10,0]],2.7,7,18)
        }
        m.disc(bronze,[0,15,0],4,5,12)
      })
    }
  }
}

/** Slotted rivet, facing along the brass axle (+Z). */
export function pin(m: Workshop, at: P, r = 9) {
  m.at(at,front,()=>{
    m.turn(brass,O,[[0,r],[r*.25,r],[r*.41,r*.75],[r*.48,r*.51]],18)
    m.hoop(gilt,[0,r*.2,0],r*.9,r*.12,18)
    m.rod(bronze,[-r*.57,r*.47,0],[r*.57,r*.47,0],r*.087)
  })
}

export function pillar(m: Workshop, [x,y,z]: P, r: number, p = birch) {
  const h = y-top
  m.at([x,top,z],O,()=>{
    m.turn(p,O,[[0,r*1.75],[7,r*1.8],[13,r*1.28],[h*.31,r],[h*.78,r*.68],[h-17,r],[h,r]],24)
    m.hoop(brass,[0,8,0],r*1.65,2.6)
    m.hoop(brass,[0,h-12,0],r,2.4)
    disc(m,bronze,[0,h,0],r*1.16,r*2.2)
    bezel(m,gilt,[0,h,r*1.09],r,2.3)
  })
}

export function coil(m: Workshop, radius: number, height: number, turns: number) {
  const wire = Math.min(3,height/(turns*2+3))
  m.tube(brass,sequence<P>(turns*21+1, i => [
    radius*sin(tau*i/21), wire+(height-2*wire)*i/(21*turns), radius*cos(tau*i/21),
  ]),wire,8)
  for (const y of [wire,height-wire]) m.bead(gilt,[0,y,radius],wire,10,5)
}

/** Separate tyre and felloe, with a bulge at the foot of each spoke. */
export function wheel(m: Workshop, radius: number, p: Paint) {
  const r = radius
  bezel(m,bark,O,.931*r,.069*r,48)
  bezel(m,p,O,.833*r,.06*r,48)
  for (const k of signs) bezel(m,brass,[0,0,k*.05*r],.891*r,.019*r,48)
  for (let i=0; i<10; i++) m.at(O,[0,0,i*pi/5],()=>{
    m.turn(i%2 ? birch : p,O,[[r*.12,r*.05],[r*.24,r*.032],[r*.36,r*.041],
      [r*.64,r*.023],[r*.77,r*.045],[r*.83,r*.04]],9)
  })
  disc(m,p,O,.174*r,.24*r)
  pin(m,[0,0,.12*r],.124*r)
}

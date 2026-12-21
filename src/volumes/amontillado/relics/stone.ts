import type { MeshStandardMaterial } from 'three'
import { paint, type Paint } from '../../../furniture/finishes'
import { oval, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { material, random } from '../../../world/workshop'
import { stock, type Stock } from '../materials'

export const lime = paint('alabaster',0xfff5e4)

export function weathered(kind: Stock, repeat: number, wet: number) {
  return material(`Ossuary:${kind}:${repeat}:${wet}`,()=>{
    const m = stock(kind,0xffffff,repeat,wet).clone()
    m.vertexColors = true
    return m
  }) as MeshStandardMaterial
}

// Fracture both arrises independently. The inner and outer rings share
// stations so the little spalls continue down the face of the stone.
export function ashlar(m: Workshop, p: Paint, at: P, [w,h,d]: P, seed: number, edge = .009) {
  const rng = random(seed)
  const e = Math.min(h*.18,d*.16,w*.14,edge)
  const path = oval(w,d,e*1.72,2)
  const lower = path.map(()=>.28+.68*rng()), upper = path.map(()=>.32+.62*rng())
  const ring = (erosion: number[], amount: number) => path.map(([x,z],i): XY=>{
    const loss = e*(erosion[i]*amount+.065*rng())
    return [x*(1-2*loss/w),z*(1-2*loss/d)]
  })
  m.mould(p,at,[
    [-h/2,ring(lower,1.34),.54],[-h/2+.5*e,ring(lower,.53),.78],
    [-h/2+e*1.1,ring(lower,.11),.94],[h/2-e,ring(upper,.064),.96],
    [h/2-.3*e,ring(upper,.5),1],[h/2,ring(upper,1.37),.92],
  ])
}

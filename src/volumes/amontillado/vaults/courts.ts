import { tone } from '../../../furniture/finishes'
import { mix, pi, signs, type P } from '../../../furniture/workshop'
import type { Point } from '../../../world/stage'
import { half } from '../../../world/workshop'
import { paving, pier, wall } from './masonry'
import { arch, vault } from './vault'
import { ash, bed, lime, place, type Yard } from './yard'

type Court = {
  xs: number[]; zs: number[]
  spring: number; rise: number
  floor?: number
  through?: Point[]
  specialPiers?: Point[]
}

/** Survey lines pass through the centres of the abaci. Neighbouring
 * cells share one real arch with two faces and a stone intrados. */
export function court(yard: Yard, plan: Court) {
  const { xs,zs,spring,rise,floor=0,through=[],specialPiers=[] } = plan
  const l = xs[0], r = xs.at(-1)!, b = zs[0], f = zs.at(-1)!
  paving(yard,[(l+r)/2,floor,(b+f)/2],r-l,f-b)
  const closes = (x: number, z: number) => !through.some(([u,v])=>Math.hypot(x-u,z-v)<.001)
  const span = (n: number) => Math.round(n*1000)/1000
  for (let i=0;i<xs.length;i++) for (let j=0;j<zs.length;j++) {
    const x = xs[i], z = zs[j]
    const w = span((xs[i+1]??x)-x), d = span((zs[j+1]??z)-z)
    const u = x+w/2, v = z+d/2
    if (!specialPiers.some(([a,b])=>a===x && b===z)) pier(yard,[x,floor,z],spring)
    if (x!==r && z!==f) vault(yard,[u,floor,v],w,d,spring,rise)
    if (x!==r) {
      arch(yard,[u,floor,z],0,w,spring,rise)
      if ((z===b || z===f) && closes(u,z)) {
        wall(yard,[u,floor,z],z===b?0:pi,w,spring+rise)
      }
    }
    if (z!==f) {
      arch(yard,[x,floor,v],half,d,spring,rise)
      if ((x===l || x===r) && closes(x,v)) {
        wall(yard,[x,floor,v],x===l?half:-half,d,spring+rise,j%3===1?'brick':'ashlar')
      }
    }
  }
}

/** The lower portal cuts through the lunette of the larger gallery.
 * Keep the haunches solid above the ring on both sides, never a wall
 * across the approach. The normal jambs are the neighbouring piers. */
export function portal(yard: Yard, at: P, span: number, spring: number, rise: number, top: number) {
  const r = span/2
  const footing = (x: number) => spring+(rise-.095)*Math.sqrt(Math.max(0,1-(x/r)**2))
  arch(yard,at,0,span,spring,rise)
  yard.stamp(`Spandrels · ${span} / ${spring} / ${top}`,place(at),m=>{
    for (const side of signs) m.at([0,0,.241*side],[0,side<0?pi:0,0],()=>{
      m.patch(bed,54,1,(u,v)=>{
        const a = (u-.5)*pi
        const x = (r+.331)*Math.sin(a), y = mix(footing(x),top,v)
        return [x,y,0,.77,x,y]
      })
      for (let j=0;j<5;j++) {
        const n = 7+j%2
        for (let k=0;k<n;k++) {
          const stone = tone(j%3 ? lime : ash,.72+.19*Math.cos(k*31+j))
          m.patch(stone,6,4,(_u,_v,i,l)=>{
            const u = [0,.043,.142,.5,.826,.964,1][i], v = [0,.073,.483,.93,1][l]
            const x = (2*(k+.014+.972*u)/n-1)*(r+.331)
            const y = mix(footing(x)+.025,top,(j+.018+v*.964)/5)
            const lip = Math.min(i,6-i,l,4-l)
            return [x,y,[-.002,.022,.033][lip],.72+.151*lip,x,y]
          })
        }
      }
    })
  })
}

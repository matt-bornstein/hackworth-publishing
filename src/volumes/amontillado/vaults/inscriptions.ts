import { brass, bronze, gilt, tone } from '../../../furniture/finishes'
import { garland } from '../../../furniture/ornament'
import { pi, sequence, signs, type P, type XY } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { rivet, rosette, surround } from '../../../world/boroughs/relief'
import { footprint, ivory, lime, verde, zero, type Yard } from './yard'

const { abs, cos, hypot, sin } = Math
const bowl = (x: number, y: number, w: number, h: number, a: number, b: number) =>
  sequence<XY>(19,i=>[x+w*cos(pi*(a+(b-a)*i/18)),y+h*sin(pi*(a+(b-a)*i/18))])

// A lapidary alphabet for the little bronze inlays. The V and the
// interpunct, rather than a modern U and spaces, belong on these stones.
const post: XY[] = [[0,0],[0,1]]
const loop: XY[] = [[0,1],...bowl(.347,.749,.309,.251,.5,-.5),[0,.498]]
const letters: Record<string, XY[][]> = {
  A:[[[0,0],[.371,1]],[[.371,1],[.739,0]],[[.103,.29],[.623,.29]]],
  B:[post,loop,[[0,.494],...bowl(.377,.247,.319,.247,.5,-.5),[0,0]]],
  C:[bowl(.434,.5,.42,.508,.246,1.754)],
  D:[post,[[0,1],...bowl(.263,.5,.496,.5,.5,-.5),[0,0]]],
  E:[post,[[0,1],[.571,1]],[[0,.54],[.468,.54]],[[0,0],[.613,0]]],
  I:[post],
  L:[post,[[0,0],[.596,0]]],
  M:[post,[[0,1],[.432,.066]],[[.432,.066],[.868,1]],[[.868,1],[.868,0]]],
  N:[post,[[0,1],[.722,0]],[[.722,0],[.722,1]]],
  O:[bowl(.421,.5,.421,.513,0,2)],
  P:[post,loop],
  R:[post,loop,[[.284,.5],[.505,.173],[.624,.041],[.739,0]]],
  S:[[...bowl(.324,.767,.293,.245,.086,.997),[.06,.664],[.18,.589],[.52,.428],
    ...bowl(.334,.222,.31,.234,.251,-.951)]],
  T:[[[0,1],[.705,1]],[[.352,1],[.352,0]]],
  V:[[[0,1],[.36,0]],[[.36,0],[.73,1]]],
  X:[[[0,0],[.681,1]],[[0,1],[.681,0]]],
}

function inlay(m: Detail, path: XY[], height: number) {
  // Fan the foot of a vertical stroke, cut the shoulder, then bevel
  // towards the bright front. A curved stroke has lighter hairlines.
  const pts = path.length===2 ? sequence<XY>(7,i=>{
    const u = [0,.029,.054,.5,.946,.971,1][i]
    return [path[0][0]+u*(path[1][0]-path[0][0]),path[0][1]+u*(path[1][1]-path[0][1])]
  }) : path
  const profile: XY[] = [[-1.34,-.011],[-1.14,.013],[-.86,.032],[.76,.033],[1,.021],[1.23,-.006]]
  m.patch(gilt,profile.length-1,pts.length-1,(_u,_v,i,j)=>{
    const [x,y] = pts[j], [a,b] = pts[Math.max(j-1,0)], [c,d] = pts[Math.min(j+1,pts.length-1)]
    const r = hypot(d-b,c-a), nx = (d-b)/r, ny = (a-c)/r
    const flare = path.length===2 && (j===0 || j===6) ? .061 : 0
    const [u,v] = profile[i], breadth = (.022+.027*abs(nx)+flare)*u
    return [height*(x+nx*breadth),height*(y+ny*breadth),height*v,.6+12*v,height*x,height*y]
  })
}

export function legend(m: Detail, text: string, [x,y,z]: P, width: number, height: number) {
  const step = Array.from(text,c=>c==='·'?.329:Math.max(...letters[c].flat().map(([x])=>x))+.246)
  const total = step.reduce((a,b)=>a+b)
  const h = Math.min(height,width/total)
  let offset = -total*.5
  for (let i=0;i<text.length;i++) {
    const c = text[i]
    if (c==='·') rivet(m,brass,[x+(offset+step[i]/2)*h,y,z],.065*h,8)
    else m.at([x+(offset+.123)*h,y-.5*h,z],zero,()=>{
      for (const path of letters[c]) inlay(m,path,h)
    })
    offset += step[i]
  }
}

export function tablet(yard: Yard, at: P, yaw: number, text: string, date: string) {
  yard.piece(`Marble tablet · ${text} · ${date}`,at,yaw,m=>{
    m.block(lime,[0,0,.018],[1.654,1.049,.092],.013,.057)
    m.block(tone(verde,.29),[0,0,.057],[1.476,.894,.059],.009,.032)
    surround(m,ivory,[0,0,.058],1.411,.826,.112)
    surround(m,bronze,[0,0,.084],1.337,.768,.017,true)
    legend(m,'D·O·M',[0,.237,.0865],.627,.09)
    legend(m,text,[0,.072,.0865],1.158,.132)
    legend(m,date,[0,-.133,.0865],.928,.084)
    garland(m,[0,-.307,.091],.749,brass)
    for (const k of signs) {
      rosette(m,ivory,[.561*k,.244,.089],.069,7)
      for (const j of signs) rivet(m,bronze,[.743*k,.456*j,.124],.019)
    }
  })
  footprint(yard.s,at[0]+.067*sin(yaw),at[2]+.067*cos(yaw),yaw,1.654,.14)
}

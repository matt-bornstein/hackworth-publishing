import { actor, foxtrot } from '../acting'
import type { Stage } from '../stage'
import { contact, group, half } from '../workshop'
import { sin, type Play } from './score'

const couples='Partners on the canvas'

export function dancers(s:Stage,x:number,z:number,color:string) {
  const pair=group(s.live,x,0,z)
  pair.name=couples
  contact(pair,0,.026,0,1.71,1.05)
  actor(s,'guest',-.367,0,half,'dance',{parent:pair,color:'#29242a'})
  actor(s,'lady',.367,0,-half,'dance',{parent:pair,color})
}

/** Floor choreography follows the band. The entries count bars through
 * a particular number, including rests, changes of tempo and dips. */
export function floor(r:Play,...phrases:[from:number,to:number,bars:number][]) {
  const pairs=r.s.live.getObjectsByProperty('name',couples)
  for(const pair of pairs) {
    const {x,z}=pair.position
    r.before(p=>{
      let bars=0
      for(const [a,b,n] of phrases) bars+=n*r.progress(p,a,b)
      foxtrot(pair as import('three').Group,x,z,bars)
    })
  }
}

/** The two partners orbit a common centre. Their inside hands meet
 * between their shoulder lines even on a backwards seek into the turn. */
export function turn(r:Play,man:string,woman:string,a:number,b:number,x:number,z:number,bars:number) {
  const angle=(p:number)=>r.progress(p,a,b)*bars*Math.PI
  for (const [id,k] of [[man,-1],[woman,1]] as const) {
    r.cue(id,(p,g,pose)=>{
      if(p<a||p>=b)return pose
      const t=angle(p)
      g.position.set(x+.363*k*Math.cos(t)+.221*sin(1.46*t),.024,z-.363*k*sin(t)+.233*sin(t*.73))
      g.rotation.y=t-k*half
      return 'dance'
    })
  }
  r.join(man,woman,a,b,p=>{
    const t=angle(p)
    return [x+.221*sin(1.46*t)+.34*sin(t),1.423+.025*sin(t*3),z+.233*sin(t*.73)+.34*Math.cos(t)]
  },'right','left')
}

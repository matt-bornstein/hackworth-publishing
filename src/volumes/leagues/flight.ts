import { ebony, ivory, paint, tone } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { group, put } from '../../world/workshop'
import { eye } from './life'
import { ease, ramp, type Log } from './log'
import { form, zero } from './yard'

// Half-span, torso length, neck rise, bill reach, leg length and plumage.
// The long-winged sea birds bank, the small pigeons beat rapidly, and the
// bustard first runs on its long legs before it springs up from the rocks.
const birds={
  albatross:[1.84,.681,.184,.212,.128,0xf9f3de,0x343235,0xedc292],
  tern:[.446,.259,.092,.068,.051,0xc7cbd1,0x484852,0x1a2028],
  petrel:[.593,.31,.098,.048,.061,0x656566,0x1d2629,0x45372d],
  goose:[.916,.567,.341,.087,.132,0xd2c4b5,0x4e443a,0xbd6635],
  duck:[.427,.312,.157,.074,.087,0xe9d9ba,0x594131,0xb4804c],
  pigeon:[.319,.232,.114,.034,.057,0xf6f4e9,0xd6d9dc,0xb68256],
  woodpigeon:[.382,.297,.145,.036,.064,0x9497a8,0x47495b,0xd49158],
  bustard:[.992,.618,.431,.092,.246,0xad804a,0x564532,0xbea577],
} as const

export function wings(r:Log,kind:keyof typeof birds,launch:number,land:number,beats:number) {
  const [span,body,neck,bill,leg,down,primary,beak]=birds[kind]
  const plumage=paint('satin',down),edge=paint('satin',primary),horn=paint('satin',beak)
  const high=leg+.191*body,breast=.227*body,head=high+neck
  const long=kind==='albatross'||kind==='petrel',webbed=kind==='duck'||kind==='goose'
  const g=group(r.s.live)
  g.name=`Flight · ${kind}`
  g.add(form(`${kind} · trunk and bill`,m=>{
    m.bead(plumage,[0,high,0],[breast,.21*body,.53*body],33,17)
    m.bead(ivory,[0,high-.079*body,.106*body],[.198*body,.159*body,.406*body],23,14)
    m.tube(plumage,[[0,high,.31*body],[0,high+.37*neck,.436*body],[0,head,.52*body]],
      [.179*body,.11*body,.093*body],14,17)
    m.bead(plumage,[0,head,.52*body],[body*.112,body*.119,body*.143],25,15)
    m.bead(edge,[0,head+.054*body,.53*body],[.104*body,.073*body,.117*body],21,10)
    if(webbed)m.bead(horn,[0,head,.62*body+bill*.5],[body*.081,body*.029,.671*bill],18,8)
    else m.tube(horn,[[0,head,.624*body],[0,head,.624*body+bill*.8],[0,head-(long?.04:.008),.624*body+bill]],
      [.052*body,.024*body,.003],13,10)
    for(const k of signs){
      m.at([k*.094*body,head+.017*body,.586*body],[0,k*.973,0],()=>{
        m.bead(ivory,zero,.036*body)
        eye(m,[0,0,.019*body],.027*body,ebony)
      })
      for(let j=0;j<6;j++) {
        const u=j/5
        m.at([k*.099*u*body,high,-.481*body],[.137,k*.24*u,0],()=>
          m.bead(j<4?plumage:edge,zero,[.062*body,.023*body,body*(.233+.094*u)],16,7))
      }
    }
  }))
  const legs=group(g,0,leg,0)
  legs.add(form(`${kind} · feet`,m=>{
    const foot=kind==='tern'||webbed?paint('satin',0xc44a27):horn
    for(const k of signs){
      m.rod(foot,[k*body*.072,.041,0],[k*body*.103,-leg+.009,.021],.014*body)
      for(let j=-1;j<=1;j++)m.rod(foot,[k*body*.103,-leg+.009,.021],[body*(k*.103+j*.046),-leg+.003,.11*body],.013*body,.004*body)
    }
  }))
  r.frame(p=>legs.rotation.x=1.418*(1-ease(p,land-(land-launch)*.22,land)))
  for(const k of signs) {
    const shoulder=group(g,k*.736*breast,high+.075*body,.053*body)
    shoulder.name=`${kind} ${k>0?'left':'right'} wing`
    const wing=put(shoulder,form(`${kind} · feathers`,m=>{
      m.bead(plumage,[.34*span,0,0],[.417*span,.071*body,.184*body],31,13)
      for(let j=0;j<18;j++){
        const u=j/17,x=span*(.052+.778*u),alpha=.337+.67*u*u
        const length=.196*body+.081*span*u*u
        m.at([x,.006-.05*body*u,-.056*body],[0,-alpha,0],()=>{
          m.bead(tone(j<12?plumage:edge,.89+.006*j),[0,0,-.433*length],[span*.045,.022*body,length],21,8)
          m.rod(edge,[0,.009*body,0],[0,.011*body,-1.338*length],.0048*body,.0008)
        })
      }
    }),...zero)
    wing.rotation.z=k<0?Math.PI:0
    r.frame(p=>{
      const flight=ramp(p,launch,land)
      shoulder.rotation.set(0,k*1.35*ease(flight,.74,1),
        k*((long?.197:.579)*Math.sin(Math.PI*2*beats*flight)-.287*ease(flight,.76,1)),'YXZ')
    })
  }
  return g
}
